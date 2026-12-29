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

CACHE_VER = "20261229a"
UPDATED_ISO = "2026-12-29"
UPDATED_BR = "29/12/2026"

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


def resolve_asset(src: str, asset_base: str = "../../") -> str:
    if not src:
        return ""
    if re.match(r"^(?:https?:)?//", src, re.I) or src.startswith("data:"):
        return src
    if src.startswith("./"):
        return f"{asset_base}{src[2:]}"
    if src.startswith("/"):
        return src
    return f"{asset_base}{src}"


def _render_paragraphs(value) -> str:
    if not value:
        return ""
    items = value if isinstance(value, list) else [value]
    return "".join(f'<p class="case-summary">{text}</p>' for text in items)


def _render_bullets(items, heading: str | None = None) -> str:
    if not isinstance(items, list) or not items:
        return ""
    title = f'<h4 class="case-subheading">{heading}</h4>' if heading else ""
    lis = "".join(f"<li>{item}</li>" for item in items)
    return f'{title}<ul class="case-bullets">{lis}</ul>'


def _render_code_block(block: dict | None) -> str:
    if not block or not block.get("html"):
        return ""
    header = f'<div class="case-code-header">{block["titulo"]}</div>' if block.get("titulo") else ""
    caption = f'<figcaption>{block["caption"]}</figcaption>' if block.get("caption") else ""
    return f'<figure class="case-code-block">{header}<pre><code>{block["html"]}</code></pre>{caption}</figure>'


def _render_figures(items) -> str:
    if not isinstance(items, list) or not items:
        return ""
    figs = []
    for item in items:
        src = html.escape(resolve_asset(item.get("src", ""), "../../"), quote=True)
        alt = html.escape(item.get("alt", ""), quote=True)
        cap = item.get("caption", "")
        figs.append(
            f'<figure class="case-figure">'
            f'<div class="case-figure-image"><img src="{src}" alt="{alt}" loading="lazy"></div>'
            f"<figcaption>{cap}</figcaption>"
            f"</figure>"
        )
    return f'<div class="case-gallery" aria-label="Evidências visuais do estudo">{"".join(figs)}</div>'


def render_static_article_html(project_id: str, slug: str, meta: dict, all_meta: dict[str, dict]) -> str:
    esc_title = html.escape(meta["title"], quote=True)
    esc_desc = html.escape(meta["resumo"], quote=True)
    artigo = meta.get("artigo") or []
    if not artigo:
        return f"""        <div class="case-layout case-layout--article">
          <article class="case-story">
            <header class="case-intro">
              <h1 class="sheet-title">{esc_title}</h1>
              <p class="case-summary">{esc_desc}</p>
            </header>
          </article>
        </div>"""

    meta_parts = [p for p in [meta.get("area"), meta.get("year")] if p]
    meta_line = ", ".join(meta_parts)
    if meta.get("status"):
        meta_line = f"{meta_line} ({meta['status']})" if meta_line else str(meta["status"])
    equipe_html = f'<p class="case-credit">{meta["equipe"]}</p>' if meta.get("equipe") else ""

    sections = []
    for idx, sec in enumerate(artigo):
        is_last = idx == len(artigo) - 1
        tail = ""
        if is_last:
            if project_id == "eixo3-saude":
                tail += (
                    '<div class="upa-embed-wrapper" id="case-embed-slot">'
                    '<div class="upa-embed-header">'
                    '<div><p class="upa-embed-label">Demonstração interativa (Web)</p>'
                    '<p class="upa-embed-title">Painel operacional anonimizado (ISO/IEC 20889:2018)</p></div>'
                    '<a class="upa-embed-fullscreen-link" href="../../demos/upa-lagoa-santa.html" target="_blank" rel="noopener noreferrer" data-simple-event="open_upa_fullscreen">Abrir em tela cheia ↗</a>'
                    '</div>'
                    '<p class="upa-embed-note">Versão web interativa alimentada pelo cubo agregado da base 100% anonimizada (zero registros de pacientes, 172 médicos sintéticos e 0% de deriva nos KPIs). O modelo Power BI original em Power Query M e DAX segue documentado acima e no repositório.</p>'
                    '<div id="upaInteractiveMount"></div>'
                    '</div>'
                )
            if meta.get("stack"):
                tail += f'<p class="case-stack"><strong>Stack.</strong> {meta["stack"]}</p>'

        sec_id = html.escape(sec.get("id", f"sec-{idx+1}"), quote=True)
        sec_title = sec.get("titulo", "")
        lado = sec.get("lado")
        if lado:
            side_html = ""
            if lado.get("codigo"):
                side_html += _render_code_block(lado["codigo"])
            side_html += _render_figures(lado.get("figuras"))
            post_prose = (
                f'<div class="case-prose">{_render_paragraphs(sec.get("posParagrafos"))}</div>'
                if sec.get("posParagrafos")
                else ""
            )
            sections.append(
                f'<section class="case-section" id="{sec_id}" aria-labelledby="{sec_id}-heading">'
                f'<div class="case-split">'
                f'<div class="case-split-main">'
                f'<h2 id="{sec_id}-heading" class="case-section-title">{sec_title}</h2>'
                f'{_render_paragraphs(sec.get("paragrafos"))}'
                f'{_render_bullets(sec.get("bullets"), sec.get("subtituloBullets"))}'
                f'{_render_figures(sec.get("figurasEsquerda"))}'
                f'{_render_paragraphs(sec.get("posEsquerda"))}'
                f"</div>"
                f'<div class="case-split-side">{side_html}</div>'
                f"</div>"
                f"{post_prose}"
                f'{_render_figures(sec.get("posFiguras"))}'
                f"{tail}"
                f"</section>"
            )
        else:
            post_prose = (
                f'<div class="case-prose">{_render_paragraphs(sec.get("posParagrafos"))}</div>'
                if sec.get("posParagrafos")
                else ""
            )
            sections.append(
                f'<section class="case-section" id="{sec_id}" aria-labelledby="{sec_id}-heading">'
                f'<div class="case-prose">'
                f'<h2 id="{sec_id}-heading" class="case-section-title">{sec_title}</h2>'
                f'{_render_paragraphs(sec.get("paragrafos"))}'
                f'{_render_bullets(sec.get("bullets"), sec.get("subtituloBullets"))}'
                f"</div>"
                f'{_render_figures(sec.get("figuras"))}'
                f"{post_prose}"
                f'{_render_figures(sec.get("posFiguras"))}'
                f"{tail}"
                f"</section>"
            )

    ext_links = ""
    if meta.get("github"):
        gh_url = html.escape(meta["github"], quote=True)
        gh_label = meta.get("githubLabel") or "GitHub (@camarajordan) →"
        ext_links += f'<a href="{gh_url}" target="_blank" rel="noopener noreferrer">{gh_label}</a>'
    if meta.get("demo"):
        demo_url = html.escape(meta["demo"], quote=True)
        ext_links += f' &nbsp;&nbsp; <a href="{demo_url}" target="_blank" rel="noopener noreferrer">Demonstração →</a>'

    pager_html = '<nav class="project-pager" aria-label="Voltar aos projetos"><a class="project-pager-home" href="../../index.html#projetos">← Voltar para todos os projetos</a></nav>'
    if project_id in FEATURED_ORDER:
        cur_idx = FEATURED_ORDER.index(project_id)
        prev_id = FEATURED_ORDER[cur_idx - 1] if cur_idx > 0 else None
        next_id = FEATURED_ORDER[cur_idx + 1] if cur_idx < len(FEATURED_ORDER) - 1 else None
        prev_html = ""
        if prev_id and prev_id in all_meta:
            p_slug = SLUGS[prev_id]
            p_title = html.escape(all_meta[prev_id]["title"], quote=True)
            prev_html = f'<a class="project-pager-link" href="../../projetos/{p_slug}/"><span class="project-pager-dir">← Projeto anterior</span><span class="project-pager-title">{p_title}</span></a>'
        next_html = ""
        if next_id and next_id in all_meta:
            n_slug = SLUGS[next_id]
            n_title = html.escape(all_meta[next_id]["title"], quote=True)
            next_html = f'<a class="project-pager-link" href="../../projetos/{n_slug}/"><span class="project-pager-dir">Próximo projeto →</span><span class="project-pager-title">{n_title}</span></a>'
        pager_html = (
            '<nav class="project-pager" aria-label="Navegação entre estudos de caso">'
            f"<div>{prev_html}</div>"
            '<a class="project-pager-home" href="../../index.html#projetos">Todos os projetos</a>'
            f'<div class="project-pager-next">{next_html}</div>'
            "</nav>"
        )

    return (
        '<div class="case-layout case-layout--article">'
        '<article class="case-story">'
        '<header class="case-intro">'
        f'<h1 id="caseTitle" class="sheet-title">{meta["title"]}</h1>'
        f'<div class="sheet-meta">{meta_line}</div>'
        f"{equipe_html}"
        f'<p class="case-summary">{meta["resumo"]}</p>'
        f'<p class="case-updated" style="font-size:12px;opacity:0.7;margin-top:8px;"><time datetime="{UPDATED_ISO}">Atualizado em {UPDATED_BR}</time></p>'
        "</header>"
        f'{"".join(sections)}'
        f'<div class="sheet-footer"><div>{ext_links}</div><a href="../../index.html#projetos">← voltar aos projetos</a></div>'
        f"{pager_html}"
        "</article>"
        "</div>"
    )


def build_json_ld(meta: dict, canonical: str, is_case: bool) -> str:
    payload = {
        "@context": "https://schema.org",
        "@type": "TechArticle" if is_case else "CreativeWork",
        "headline" if is_case else "name": meta["title"],
        "description": meta["resumo"],
        "url": canonical,
        "inLanguage": "pt-BR",
        "dateModified": UPDATED_ISO,
        "author": {
            "@type": "Person",
            "name": "Jordan Câmara",
            "url": "https://camarajordan.dev/",
        },
        "publisher": {
            "@type": "Person",
            "name": "Jordan Câmara",
            "url": "https://camarajordan.dev/",
        },
        "image": "https://camarajordan.dev/assets/og-cover.png",
    }
    if is_case and meta.get("area"):
        payload["articleSection"] = meta["area"]
    if meta.get("stack"):
        payload["keywords"] = meta["stack"]
    if meta.get("github"):
        payload["codeRepository"] = meta["github"]
    raw_json = json.dumps(payload, ensure_ascii=False, indent=2).replace("</", "<\\/")
    return f'  <script type="application/ld+json">\n{raw_json}\n  </script>'


def build_page_html(project_id: str, slug: str, meta: dict, all_meta: dict[str, dict]) -> str:
    title = meta["title"]
    area = meta["area"]
    resumo = meta["resumo"]
    is_case = bool(meta.get("caseStudy", False))
    ref_label = f"{'Estudo de Caso' if is_case else 'Projeto'} / {area}"
    canonical = f"https://camarajordan.dev/projetos/{slug}/"

    esc_title = html.escape(title, quote=True)
    esc_desc = html.escape(resumo, quote=True)
    esc_ref = html.escape(ref_label, quote=True)
    json_ld = build_json_ld(meta, canonical, is_case)
    static_body = render_static_article_html(project_id, slug, meta, all_meta)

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
{json_ld}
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
{static_body}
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
  <script async data-hostname="camarajordan.dev" data-detect-404="true" src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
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
            f"    <lastmod>{UPDATED_ISO}</lastmod>",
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
        merged = dict(data)
        merged["caseStudy"] = data.get("caseStudy", True)
        all_meta[pid] = merged

    OUT_BASE.mkdir(parents=True, exist_ok=True)
    for pid, slug in SLUGS.items():
        meta = all_meta[pid]
        page_dir = OUT_BASE / slug
        page_dir.mkdir(parents=True, exist_ok=True)
        out_html = build_page_html(pid, slug, meta, all_meta)
        assert "·" not in out_html, f"Interpunct encontrado em {slug}!"
        (page_dir / "index.html").write_text(out_html, encoding="utf-8")

    write_sitemap()
    print(f"[OK] Geradas {len(SLUGS)} páginas em projetos/<slug>/index.html + sitemap.xml atualizado.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
