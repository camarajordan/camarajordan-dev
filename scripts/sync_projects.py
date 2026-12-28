#!/usr/bin/env python3
"""Sincroniza estudos de caso a partir dos repositorios verdade no GitHub.

Usa apenas stdlib do Python 3. Em GitHub Actions utiliza PORTFOLIO_SYNC_TOKEN
ou GITHUB_TOKEN via REST API; localmente utiliza o launcher gh do plugin.
"""

from __future__ import annotations

import base64
import json
import os
import shutil
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT / "projects.manifest.json"
ASSETS_DIR = ROOT / "assets"
PLATES_DIR = ASSETS_DIR / "plates"
OUT_JS = ROOT / "scripts" / "synced-projects.js"

PLUGIN_GH = "/Users/jordanc./.gemini/config/plugins/github/skills/github/scripts/gh"
REQUIRED_FIELDS = ("id", "title", "area", "stack", "year", "resumo", "artigo")


def get_token() -> str | None:
    return os.environ.get("PORTFOLIO_SYNC_TOKEN") or os.environ.get("GITHUB_TOKEN")


def find_gh() -> str:
    env_gh = os.environ.get("GH_BIN")
    if env_gh:
        return env_gh
    if Path(PLUGIN_GH).exists():
        return PLUGIN_GH
    found = shutil.which("gh")
    if found:
        return found
    raise RuntimeError("Nenhum token (PORTFOLIO_SYNC_TOKEN/GITHUB_TOKEN) nem CLI gh encontrado.")


def gh_api(endpoint: str):
    token = get_token()
    if token:
        url = f"https://api.github.com/{endpoint.lstrip('/')}"
        req = urllib.request.Request(
            url,
            headers={
                "Authorization": f"Bearer {token}",
                "Accept": "application/vnd.github+json",
                "User-Agent": "camarajordan-portfolio-sync",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            if exc.code == 404:
                return None
            raise RuntimeError(f"Erro HTTP {exc.code} ao consultar {endpoint}: {exc.read().decode('utf-8', 'ignore')}") from exc

    gh_bin = find_gh()
    proc = subprocess.run(
        [gh_bin, "api", endpoint],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        if "404" in proc.stderr or "Not Found" in proc.stderr:
            return None
        raise RuntimeError(f"Erro ao executar gh api {endpoint}: {proc.stderr.strip()}")
    return json.loads(proc.stdout)


def decode_github_content(payload: dict) -> bytes:
    if payload.get("encoding") == "base64" and "content" in payload:
        return base64.b64decode(payload["content"])
    sha = payload.get("sha")
    if not sha:
        raise RuntimeError("Resposta sem content base64 e sem sha.")
    raise RuntimeError("Conteudo exige leitura por blob sha.")


def fetch_blob(repo: str, sha: str) -> bytes:
    blob = gh_api(f"repos/{repo}/git/blobs/{sha}")
    if not blob or blob.get("encoding") != "base64":
        raise RuntimeError(f"Falha ao baixar blob {sha} de {repo}.")
    return base64.b64decode(blob["content"])


def sync_project(entry: dict) -> tuple[dict, list[dict] | None]:
    project_id = entry["id"]
    repo = entry["repo"]
    branch = entry.get("branch", "main")

    meta = gh_api(f"repos/{repo}/contents/portfolio/case.json?ref={branch}")
    if not meta:
        raise RuntimeError(f"portfolio/case.json nao encontrado em {repo}@{branch}.")

    raw_json = decode_github_content(meta).decode("utf-8")
    if "·" in raw_json:
        raise RuntimeError(f"Caractere proibido '·' encontrado em {repo}/portfolio/case.json.")

    data = json.loads(raw_json)
    missing = [field for field in REQUIRED_FIELDS if not data.get(field)]
    if missing:
        raise RuntimeError(f"Campos obrigatorios ausentes em {repo}/portfolio/case.json: {missing}")
    if data["id"] != project_id:
        raise RuntimeError(f"id divergente em {repo}/portfolio/case.json: esperado {project_id}, obtido {data['id']}")

    # Sync portfolio/assets -> assets/
    assets_list = gh_api(f"repos/{repo}/contents/portfolio/assets?ref={branch}")
    asset_count = 0
    if isinstance(assets_list, list):
        ASSETS_DIR.mkdir(parents=True, exist_ok=True)
        for item in assets_list:
            if item.get("type") != "file":
                continue
            name = item["name"]
            if "/" in name or ".." in name:
                continue
            blob_bytes = fetch_blob(repo, item["sha"])
            (ASSETS_DIR / name).write_bytes(blob_bytes)
            asset_count += 1

    # Sync optional portfolio/plate.svg -> assets/plates/<id>.svg
    plate_meta = gh_api(f"repos/{repo}/contents/portfolio/plate.svg?ref={branch}")
    plate_synced = False
    if isinstance(plate_meta, dict) and plate_meta.get("type") == "file":
        PLATES_DIR.mkdir(parents=True, exist_ok=True)
        plate_bytes = decode_github_content(plate_meta) if plate_meta.get("content") else fetch_blob(repo, plate_meta["sha"])
        (PLATES_DIR / f"{project_id}.svg").write_bytes(plate_bytes)
        plate_synced = True

    downloads = data.pop("downloads", None)
    print(f"[OK] {project_id} <- {repo}@{branch} ({asset_count} assets, plate={'sim' if plate_synced else 'nao'}, downloads={len(downloads) if isinstance(downloads, list) else 0})")
    return data, downloads


def main() -> int:
    if not MANIFEST_PATH.exists():
        raise RuntimeError(f"Manifesto nao encontrado: {MANIFEST_PATH}")

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    synced_projects: dict[str, dict] = {}
    synced_downloads: dict[str, list[dict]] = {}

    enabled = [p for p in manifest.get("projects", []) if p.get("enabled")]
    for entry in enabled:
        proj, dls = sync_project(entry)
        synced_projects[entry["id"]] = proj
        if isinstance(dls, list):
            synced_downloads[entry["id"]] = dls

    js_lines = [
        "/* Gerado automaticamente por scripts/sync_projects.py — nao editar manualmente. */",
        "window.CamaraSite = window.CamaraSite || {};",
        f"window.CamaraSite.syncedProjects = {json.dumps(synced_projects, ensure_ascii=False, indent=2)};",
        f"window.CamaraSite.syncedDownloads = {json.dumps(synced_downloads, ensure_ascii=False, indent=2)};",
        "",
    ]
    OUT_JS.write_text("\n".join(js_lines), encoding="utf-8")
    print(f"[DONE] Gerado {OUT_JS.relative_to(ROOT)} com {len(synced_projects)} projeto(s) sincronizado(s).")
    import generate_project_pages
    generate_project_pages.main()
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        sys.exit(1)
