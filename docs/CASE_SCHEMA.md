# Contrato de Dados dos Estudos de Caso — `portfolio/case.json` (v1.0)

> **Status:** congelado ao final da Fase 1 (28/12/2026) como contrato oficial para a Fase 2 (**7 Repositórios Verdade** + `scripts/sync_projects.py`).

Cada repositório de projeto deverá expor uma pasta `portfolio/` contendo:
- `portfolio/case.json` — metadados e narrativa estruturada no formato abaixo.
- `portfolio/assets/` — imagens originais referenciadas no artigo e a prancha SVG standalone (`plate`).
- Binários pesados (`.pbix`, `.pptx`, `.docx`, `.pdf`) ficam nos **GitHub Releases** do repositório e são referenciados em `downloads[]` com `"external": true`.

---

## 1. Estrutura do `portfolio/case.json`

| Campo | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Sim | Slug único do projeto (ex.: `combustiveis-anp`, `energia-datalake`). |
| `archived` | `boolean` | Sim | `false` para os 7 estudos ativos; `true` para itens de arquivo. |
| `caseStudy` | `boolean` | Sim | `true` quando possui narrativa completa em fluxo de artigo. |
| `year` | `string` | Sim | Período acadêmico ou ano (ex.: `"2026/1"`). |
| `title` | `string` | Sim | Título editorial exibido no card e na folha do estudo de caso. |
| `area` | `string` | Sim | Categoria do filtro (`Dados & SQL`, `BI & Dashboards`, `Cloud & AWS`, `Machine Learning`, `TI em Saúde`, `Web & Sistemas`). |
| `stack` | `string` | Sim | Lista de tecnologias separadas por vírgula. |
| `status` | `string` | Sim | Ex.: `"Concluído"`, `"Publicado"`. |
| `equipe` | `string` | Não | Nota discreta de autoria coletiva/acadêmica exibida abaixo do título. |
| `resumo` | `string` | Sim | 1–2 frases diretas usadas na expansão inline do catálogo e na busca. |
| `plate` | `string` | Sim (ativos) | Caminho relativo da prancha SVG standalone (ex.: `"./assets/plates/combustiveis-anp.svg"`). |
| `artigo` | `Section[]` | Sim (ativos) | Lista ordenada de seções da narrativa em fluxo de artigo (numeradas `1)`, `2)`, `3)`...). |
| `embedPowerBI` | `object` | Não | Slot de embed sob demanda do Power BI (`titulo`, `url` opcional, `dicas[]` opcional, `nota` quando `url` ausente). |
| `apresentacao` | `object` | Não | Apresentação externa incorporada sob demanda (`titulo`, `url`). |
| `github` | `string \| null` | Sim | URL do repositório verdade no GitHub (ou `null` enquanto privado/não publicado). |
| `githubLabel` | `string` | Não | Rótulo opcional do link no rodapé do case. |
| `demo` | `string \| null` | Sim | URL de demonstração externa (ou `null`). |
| `downloads` | `Download[]` | Não | Lista de artefatos para inspeção (Release assets ou links diretos). |

### Formato de `artigo[]` (`Section`)

```json
{
  "id": "sec-abertura",
  "titulo": "1) Pergunta ou decisão real",
  "paragrafos": ["Texto curto e direto em primeira pessoa."],
  "bullets": ["Item opcional objetivo."],
  "subtituloBullets": "Subtítulo opcional da lista",
  "figuras": [
    {
      "src": "./assets/exemplo.png",
      "alt": "Descrição fiel para leitores de tela.",
      "caption": "Legenda curta com origem e contexto."
    }
  ],
  "figurasEsquerda": [],
  "posEsquerda": [],
  "lado": {
    "codigo": {
      "titulo": "caminho/do/arquivo.py (trecho)",
      "html": "<span class=\"tok-kw\">SELECT</span> ..."
    },
    "figuras": []
  },
  "posParagrafos": [],
  "posFiguras": []
}
```

- Quando `lado` está presente, a seção renderiza em **2 colunas** (texto à esquerda, código/figura à direita) e empilha em 1 coluna abaixo de `860px`.
- Quando `lado` está ausente, a seção renderiza em coluna editorial de leitura (`max-width: 68ch`) + figuras em largura total.

### Formato de `downloads[]` (`Download`)

```json
{
  "href": "https://github.com/camarajordan/anp-combustiveis-etl/releases/download/v1.0.0/Tarefa5.pbix",
  "label": "Etapa 5 — Tarefa 5.pbix",
  "fileName": "Tarefa5.pbix",
  "kind": "Entrega da etapa",
  "size": 3040662,
  "external": true
}
```

---

## 2. Exemplo Mínimo Válido

```json
{
  "id": "exemplo-etl",
  "archived": false,
  "caseStudy": true,
  "year": "2026/2",
  "title": "Projeto Exemplo — Pipeline ETL",
  "area": "Dados & SQL",
  "stack": "Python, SQL, PostgreSQL",
  "status": "Concluído",
  "resumo": "Pipeline em Python e PostgreSQL para consolidar dados públicos.",
  "plate": "./assets/plates/exemplo-etl.svg",
  "artigo": [
    {
      "id": "sec-abertura",
      "titulo": "1) Qual problema motivou este pipeline?",
      "paragrafos": [
        "Explicação direta do problema real e do recorte do que ficou de fora."
      ]
    }
  ],
  "github": null,
  "demo": null,
  "downloads": []
}
```

---

## 3. Regras Editoriais Obrigatórias

1. **Zero `·` (interpunct/ponto médio)** em títulos, parágrafos, legendas, SVGs ou readouts.
2. **Sem rótulos fixos de agência** (`The Brief`, `The Thinking`, `The Making`, `The Result`). Use seções numeradas `1)`, `2)`, `3)` específicas de cada projeto.
3. **Código real em `<pre><code>`**, nunca simulado em SVG.
4. **Fidelidade à entrega original:** documentar o que foi construído e deixar evoluções para posts/versões futuras do repositório.
5. **Nome do autor:** sempre `Jordan Câmara`.
6. **Privacidade:** nunca incluir dados reais sensíveis (pacientes, CPFs, prontuários, credenciais) em `case.json`, `assets/` ou GitHub Releases públicos.
