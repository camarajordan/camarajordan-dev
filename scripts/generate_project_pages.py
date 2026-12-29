#!/usr/bin/env python3
"""
Gera páginas HTML dedicadas em projetos/<slug>/index.html para todos os
projetos do portfólio camarajordan.dev e atualiza sitemap.xml.

Usa apenas stdlib do Python 3. Pode ser executado isoladamente ou chamado
automaticamente ao final de scripts/sync_projects.py.
"""

from __future__ import annotations

import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SYNCED_JS = ROOT / "scripts" / "synced-projects.js"
PROJECTS_DATA_JS = ROOT / "scripts" / "projects-data.js"
OUT_BASE = ROOT / "projetos"
SITEMAP_PATH = ROOT / "sitemap.xml"

CACHE_VER = "20261228b"

SLUGS = {
    "eixo3-saude": "upa-lagoa-santa",
    "energia-datalake": "energia-clima-aws",
    "energia-ml": "energia-clima-ml",
    "olist": "olist-vendas-bi",
    "eixo2-bd": "sgv-modelagem-relacional",
    "combustiveis-anp": "combustiveis-anp",
    "eixo3-bi": "grupo-petropolis-bi",
    "dashboard-hospitalar": "dashboard-hospitalar",
    "ti-web": "ti-web",
    "portal-games": "portal-games",
    "pageswift-site": "pageswift-site",
    "pageswift-repo": "pageswift-repo",
    "ignite": "ignite",
}

CATALOG_FALLBACK_META = {
    "dashboard-hospitalar": {
        "title": "Dashboard Hospitalar",
        "area": "TI em Saúde",
        "resumo": "Painel de indicadores hospitalares construído com dados 100% sintéticos ou anonimizados.",
        "caseStudy": False,
    },
    "ti-web": {
        "title": "TI — Desenvolvimento Web (2020–2021)",
        "area": "Web & Sistemas",
        "resumo": "Aplicações web em HTML, CSS, JavaScript e PHP com foco em CRUD e persistência em banco relacional.",
        "caseStudy": False,
    },
    "portal-games": {
        "title": "Portal de Games — API Pública",
        "area": "Web & Sistemas",
        "resumo": "Interface web consumindo API pública de jogos com filtros e catálogo dinâmico.",
        "caseStudy": False,
    },
    "pageswift-site": {
        "title": "pageswift.github.io",
        "area": "Web & Sistemas",
        "resumo": "Site público publicado via GitHub Pages para experimentos com Swift na web.",
        "caseStudy": False,
    },
    "pageswift-repo": {
        "title": "Pageswift",
        "area": "Web & Sistemas",
        "resumo": "Repositório público de experimentos com páginas em Swift.",
        "caseStudy": False,
    },
    "ignite": {
        "title": "Ignite",
        "area": "Web & Sistemas",
        "resumo": "Repositório público de um gerador de sites estáticos para desenvolvedores Swift.",
        "caseStudy": False,
    },
}

FEATURED_ORDER = [
    "eixo3-saude",
    "energia-datalake",
    "energia-ml",
    "olist",
    "eixo2-bd",
    "combustiveis-anp",
    "eixo3-bi",
]


def load_synced_projects() -> dict[str, dict]:
    raw = SYNCED_JS.read_text(encoding="utf-8")
    m = re.search(
        r"window\.CamaraSite\.syncedProjects\s*=\s*(\{.*?\});\s*window\.CamaraSite\.syncedDownloads",
        raw,
        re.S,
    )
    if not m:
        raise RuntimeError("Não foi possível ler syncedProjects em scripts/synced-projects.js")
    return json.loads(m.group(1))


def build_page_html(project_id: str, slug: str, meta: dict) -> str:
    title = meta["title"]
    area = meta["area"]
    resumo = meta["resumo"]
    is_case = bool(meta.get("caseStudy", False))
    ref_label = f"{'Estudo de Caso' if is_case else 'Projeto'} / {area}"
    canonical = f"https://camarajordan.dev/projetos/{slug}/"

    esc_title = html.escape(title, quote=True)
    esc_desc = html.escape(resumo, quote=True)
    esc_ref = html.escape(ref_label, quote=True)

    extra_css = (
        f'\n  <link rel="stylesheet" href="../../styles/upa-dashboard.css?v={CACHE_VER}">'
        if project_id == "eixo3-saude"
        else ""
    )
    extra_js = (
        f'\n  <script defer src="../../scripts/upa-dashboard.js?v={CACHE_VER}"></script>'
        if project_id == "eixo3-saude"
        else ""
    )

    return f"""<!DOCTYPE html>
<html lang="pt-BR" data-theme="paper">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{esc_title} — Jordan Câmara</title>
  <meta name="description" content="{esc_desc}">
  <meta name="color-scheme" content="light dark">
  <link rel="canonical" href="{canonical}">
  <link rel="icon" type="image/svg+xml" href="../../assets/favicon.svg">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="{esc_title} — Jordan Câmara">
  <meta property="og:description" content="{esc_desc}">
  <meta property="og:url" content="{canonical}">
  <meta property="og:image" content="https://camarajordan.dev/assets/og-cover.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{esc_title} — Jordan Câmara">
  <meta name="twitter:description" content="{esc_desc}">
  <meta name="twitter:image" content="https://camarajordan.dev/assets/og-cover.png">
  <script>
    try {{
      const savedScheme = localStorage.getItem('color-scheme');
      document.documentElement.dataset.theme = savedScheme === 'dark'
        ? 'dark'
        : savedScheme === 'light'
          ? 'paper'
          : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'paper';
    }} catch (error) {{
      document.documentElement.dataset.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'paper';
    }}
  </script>
  <link rel="stylesheet" href="../../styles/tokens.css">
  <link rel="stylesheet" href="../../styles/base.css">
  <link rel="stylesheet" href="../../styles/components.css?v={CACHE_VER}">{extra_css}
</head>
<body id="topo">
  <a href="#projectPageRoot" class="skip-link visually-hidden">Pular para o conteúdo principal</a>

  <header class="topbar is-scrolled" id="topbar">
    <div class="wrap topbar-inner">
      <a href="../../index.html" class="brand-link">Jordan Câmara</a>
      <nav class="topbar-nav" aria-label="Navegação principal">
        <a href="../../index.html#projetos">Projetos</a>
        <a href="../../index.html#faculdade">Faculdade</a>
        <a href="../../index.html#sobre">Sobre</a>
        <a href="../../index.html#curriculo">Currículo</a>
        <button type="button" id="themeToggleTop">( escuro )</button>
      </nav>
    </div>
  </header>

  <main class="project-page-main">
    <div class="wrap">
      <div class="project-breadcrumb">
        <a href="../../index.html#projetos">← Voltar aos projetos</a>
        <span>{esc_ref}</span>
      </div>
      <div id="projectPageRoot" data-project-id="{project_id}">
        <div class="case-layout case-layout--article">
          <article class="case-story">
            <header class="case-intro">
              <h1 class="sheet-title">{esc_title}</h1>
              <p class="case-summary">{esc_desc}</p>
            </header>
          </article>
        </div>
      </div>
    </div>
  </main>

  <footer class="site-footer">
    <canvas id="footerDebossCanvas" class="footer-deboss-canvas" role="img" aria-label="Jordan Câmara prensado em baixo-relevo seco no papel carvão"></canvas>
    <div class="wrap footer-inner">
      <span>© 2026 Jordan Câmara. HTML, CSS e JavaScript puro</span>
      <nav class="footer-links" aria-label="Links de contato">
        <a href="https://github.com/camarajordan" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/camarajordan" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://camarajordan.dev" target="_blank" rel="noopener noreferrer">camarajordan.dev</a>
        <a href="mailto:jordanmachadocamara@gmail.com">E-mail</a>
        <a href="#topo">( voltar ao topo ↑ )</a>
      </nav>
    </div>
  </footer>

  <script defer src="../../scripts/paper.js?v={CACHE_VER}"></script>
  <script defer src="../../scripts/theme.js?v={CACHE_VER}"></script>
  <script defer src="../../scripts/project-downloads.js?v={CACHE_VER}"></script>
  <script defer src="../../scripts/synced-projects.js?v={CACHE_VER}"></script>
  <script defer src="../../scripts/projects-data.js?v={CACHE_VER}"></script>{extra_js}
  <script defer src="../../scripts/case-renderer.js?v={CACHE_VER}"></script>
  <!-- 100% privacy-first analytics -->
  <script async data-hostname="camarajordan.dev" src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
  <script async data-extensions="pdf,csv,docx,xlsx,pptx,zip,doc,xls,pbix" src="https://scripts.simpleanalyticscdn.com/auto-events.js"></script>
  <noscript><img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt="" referrerpolicy="no-referrer-when-downgrade" /></noscript>
</body>
</html>
"""


def write_sitemap() -> None:
    urls = [
        ("https://camarajordan.dev/", "1.0"),
        ("https://camarajordan.dev/demos/upa-lagoa-santa.html", "0.8"),
    ]
    for pid in FEATURED_ORDER:
        slug = SLUGS[pid]
        urls.append((f"https://camarajordan.dev/projetos/{slug}/", "0.9"))

    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for loc, prio in urls:
        lines += [
            "  <url>",
            f"    <loc>{loc}</loc>",
            "    <lastmod>2026-12-28</lastmod>",
            "    <changefreq>monthly</changefreq>",
            f"    <priority>{prio}</priority>",
            "  </url>",
        ]
    lines.append("</urlset>")
    text = "\n".join(lines) + "\n"
    assert "·" not in text
    SITEMAP_PATH.write_text(text, encoding="utf-8")


def main() -> int:
    synced = load_synced_projects()
    all_meta = dict(CATALOG_FALLBACK_META)
    for pid, data in synced.items():
        all_meta[pid] = {
            "title": data["title"],
            "area": data["area"],
            "resumo": data["resumo"],
            "caseStudy": data.get("caseStudy", True),
        }

    OUT_BASE.mkdir(parents=True, exist_ok=True)
    for pid, slug in SLUGS.items():
        meta = all_meta[pid]
        page_dir = OUT_BASE / slug
        page_dir.mkdir(parents=True, exist_ok=True)
        out_html = build_page_html(pid, slug, meta)
        assert "·" not in out_html, f"Interpunct encontrado em {slug}!"
        (page_dir / "index.html").write_text(out_html, encoding="utf-8")

    write_sitemap()
    print(f"[OK] Geradas {len(SLUGS)} páginas em projetos/<slug>/index.html + sitemap.xml atualizado.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
