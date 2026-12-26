# Combustíveis — ETL e Análise Comparativa de Preços (ANP)

> **Status:** Dossiê de contexto e plano de narrativa/embed da Etapa 1 (nenhuma edição feita em `index.html`, `scripts/` ou `styles/`).  
> **Origem:** Projeto acadêmico desenvolvido em equipe na PUC Minas — Curso de Tecnologia em Banco de Dados (EAD), Eixo 1 (2023/1).

---

## Metadados do Projeto

| Campo | Valor |
| :--- | :--- |
| **ID no portfólio** | `combustiveis-anp` |
| **Título** | Combustíveis — ETL e Análise Comparativa de Preços (ANP) |
| **Período** | `2023/1` (Eixo 1 — Desenvolvimento de Aplicação para Tratamento de Dados) |
| **Área** | `Dados & SQL` |
| **Stack** | `Python, Pandas, PostgreSQL, SQLAlchemy, Power BI` |
| **Status** | Concluído (entregue em 2023/1; auditado para publicação no portfólio) |
| **Tipo de dados** | 100% públicos (ANP — Série Histórica de Preços de Combustíveis) |
| **Repositório público** | https://github.com/franceschettirm/puc-minas-proj-app-dados |

---

## Arquivos-Fonte Originais (somente referência — sem cópia binária)

Nenhum arquivo binário (`.docx`, `.pptx`, `.pbix`, `.zip`) foi copiado para esta pasta. Todos permanecem nos caminhos originais abaixo:

| Artefato | Caminho relativo no repositório | Tamanho | Papel no projeto |
| :--- | :--- | :--- | :--- |
| **Documentação (Etapa 5)** | `downloads/2023-1/636896_entrega_da_tarefa_da_etapa_5/t1_8837329_Documentação do Projeto.docx` | 106.615 bytes (7 págs.) | Dicionário de dados, arquitetura (Fig. 1), metodologia, ETL e descrição do dashboard |
| **Dashboard Power BI (Etapa 5)** | `downloads/2023-1/636896_entrega_da_tarefa_da_etapa_5/t1_8837330_Tarefa 5.pbix` | 3.040.662 bytes | Modelo semântico (`dados_combustiveis_spec`) e 6 visuais em 1 página (1280×720) |
| **Apresentação Final (Etapa 6)** | `downloads/2023-1/636877_entrega_da_tarefa_da_etapa_6/t1_8971928_ANÁLISE DE DADOS DE PREÇOS DE COMBUSTÍVEIS.pptx` | 6.194.569 bytes (7 slides) | Síntese executiva, conclusões apresentadas na época e próximos passos em nuvem |
| **Código-fonte ETL (inspeção)** | `downloads/2023-1/codigo-fonte-para-inspecao.zip` | 4.552 bytes | Scripts `etapa-1/main.py`, `etapa-2/main.py`, `README.md` e `requirements.txt` (credenciais redigidas) |
| **Evidência recalculada (já no site)** | `assets/combustiveis-variacao-precos.svg` | — | Gráfico SVG auditado comparando médias de jan–fev/2018 vs. jan–fev/2020 por combustível |

---

## Sumário Executivo dos 4 Achados de Auditoria

A revisão técnica dos artefatos originais revelou quatro pontos que fundamentam a narrativa honesta do estudo de caso:

1. **Bug na carga da tabela especializada (`etapa-2/main.py`):** o script calcula a média em `tabela_agregada`, mas grava o DataFrame granular `df` na tabela `dados_combustiveis_spec` (`df.to_sql(...)` em vez de `tabela_agregada.to_sql(...)`).
2. **Soma de preços unitários no Power BI (`Tarefa 5.pbix`):** os 3 gráficos usam `Sum(valor de venda)` — com eixo regional formatado em bilhões — e a apresentação trata os resultados como médias. Como a tabela manteve o grão linha-a-linha, a soma reflete o volume de registros coletados, não o preço na bomba. Além disso, não há slicer de `produto` na página (misturando `R$/litro` e `R$/m³`).
3. **Janela temporal insuficiente para atribuição causal:** os 4 CSVs efetivamente lidos correspondem a **janeiro e fevereiro de 2018 e de 2020** (`["2018", "2020"] × ["01", "02"]`), antecedendo tanto a greve dos caminhoneiros (maio/2018) quanto o início dos lockdowns da Covid-19 no Brasil (março/2020).
4. **Bug inócuo de sobrescrita em `Valor de Compra`:** o código executa `df[compra] = df[venda].apply(...)`, mas a coluna é descartada na camada SoT por ter ~70% de valores nulos.

---

## Documentos desta Pasta

1. [`01-documentacao-e-slides.md`](./01-documentacao-e-slides.md) — Extração fiel da documentação (`.docx`, 7 págs.) e dos 7 slides da apresentação (`.pptx`).
2. [`02-etl-e-auditoria-codigo.md`](./02-etl-e-auditoria-codigo.md) — Fluxo do código ETL (`codigo-fonte-para-inspecao.zip`), dependências e auditoria técnica.
3. [`03-estrutura-pbix.md`](./03-estrutura-pbix.md) — Raio-X estrutural de `Tarefa 5.pbix`, os 6 visuais, limitações da inspeção estática e números recalculados.
4. [`PLANO_NARRATIVA_E_EMBED.md`](./PLANO_NARRATIVA_E_EMBED.md) — Plano detalhado nos 4 capítulos (`The Brief`, `The Thinking`, `The Making`, `The Result`), inventário de visuais e recomendação de *Publish to web* via Microsoft 365 E5 Developer.
