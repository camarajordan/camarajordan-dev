# Jordan Câmara — Portfólio (`camarajordan.dev`)

Portfólio profissional estático, modular e sem etapa de build. A versão `1.0.0` reúne estudos de caso de **TI em Saúde**, **Engenharia de Dados**, **BI & Dashboards**, **Cloud (AWS)** e **Machine Learning**, com sincronização automática a partir dos repositórios verdade de cada projeto.

## Links

- **Produção (GitHub Pages):** [https://camarajordan.github.io/camarajordan-dev/](https://camarajordan.github.io/camarajordan-dev/)
- **Painel interativo anonimizado (UPA Lagoa Santa):** [https://camarajordan.github.io/camarajordan-dev/demos/upa-lagoa-santa.html](https://camarajordan.github.io/camarajordan-dev/demos/upa-lagoa-santa.html)

## Executar localmente

Na raiz do repositório, inicie um servidor HTTP:

```sh
python3 -m http.server 8000
```

Abra `http://127.0.0.1:8000` no navegador.

## Arquitetura (Single Source of Truth)

- Cada estudo de caso possui um **repositório verdade** próprio no GitHub (`projects.manifest.json`).
- O script `scripts/sync_projects.py` (executado manualmente ou via `.github/workflows/sync-portfolio.yml`) importa `portfolio/case.json`, `portfolio/plate.svg` e `portfolio/assets/` para `scripts/synced-projects.js` e `assets/`.
- Apenas a **entrega final (documento executivo)** de cada projeto fica disponível para download direto; demais arquivos intermediários, apresentações e painéis `.pbix` podem ser solicitados via WhatsApp `(31) 97160-1204`.

## Estrutura

```text
.
├── .github/workflows/       # Sincronização automática multi-repo
├── assets/                  # Capturas, gráficos, pranchas SVG, favicon e capa OG
├── data/                    # Cubo JSON agregado e anonimizado (UPA Lagoa Santa)
├── demos/                   # Demonstração interativa standalone (UPA Lagoa Santa)
├── docs/                    # Sistema visual, backlog, schema e versionamento
├── scripts/                 # Papel, tema, sync, cubo UPA e dashboard interativo
├── styles/                  # Tokens, base, componentes e dashboard UPA
├── 404.html
├── CHANGELOG.md
├── index.html
├── projects.manifest.json
├── robots.txt
└── sitemap.xml
```

## Privacidade e LGPD

O painel interativo da UPA de Lagoa Santa consome exclusivamente um cubo JSON agregado (`data/upa-lagoa-santa-cube.json`, `77,6 KB`) gerado a partir de base anonimizada em conformidade com **ISO/IEC 20889:2018**, **LGPD (Lei nº 13.709/2018, Arts. 11 e 12)** e **HIPAA Safe Harbor**: zero registros de pacientes, 172 médicos sintéticos e 0% de deriva nos indicadores. Nenhum `.pbix` bruto, dado pessoal identificável ou segredo está publicado neste repositório ou em Releases públicas.
