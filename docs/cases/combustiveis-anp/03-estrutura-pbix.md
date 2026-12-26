# 03 — Estrutura do `.pbix` e Valores Recalculados

**Fonte:** `downloads/2023-1/636896_entrega_da_tarefa_da_etapa_5/t1_8837330_Tarefa 5.pbix`  
**Inspeção:** leitura direta da estrutura interna do pacote ZIP/PBIX (`Version`, `Metadata`, `Settings`, `DiagramLayout` e `Report/Layout`).

---

## 1. Metadados do Arquivo

| Propriedade | Valor encontrado |
| :--- | :--- |
| **Versão do formato PBIX** | `1.28` |
| **Origem / Release** | `CreatedFrom: Cloud` (`2023.05`) |
| **Modo de armazenamento** | Import (`DataModel` embarcado com `3.032.771` bytes ≈ 2,89 MB) |
| **Tema** | `AccessibleTidal` (base `CY23SU04`) |
| **Tabelas no diagrama** | 1 tabela: `dados_combustiveis_spec` |
| **Páginas no relatório** | 1 página: `Page 1` (`1280 × 720` px) |
| **Filtros de relatório / página** | Nenhum (`[]`) |

---

## 2. Inventário dos 6 Visuais (`Page 1` — 1280×720)

| # | Tipo (`visualType`) | Posição `(x, y, L×A)` | Campos / Projeções | Agregação / Detalhes |
| :---: | :--- | :---: | :--- | :--- |
| **1** | `card` | `(0, 0, 320×182)` | Medida `dados_combustiveis_spec.Valor de Venda 2018` | `labelDisplayUnits: 1D`, fonte 30pt, com borda |
| **2** | `card` | `(320, 0, 320×182)` | Medida `dados_combustiveis_spec.Valor de Venda 2020` | `labelDisplayUnits: 1D`, fonte 30pt, com borda |
| **3** | `card` | `(0, 182, 640×98)` | Medida `dados_combustiveis_spec.Diferença` | `labelDisplayUnits: 1D`, fonte 30pt, negrito, com borda |
| **4** | `clusteredColumnChart` | `(639, 0, 640×280)` | Eixo: `regiao` / Série: `periodo.Year` / Y: `valor de venda` | **`Sum` (`Function: 0`)**, eixo Y em **bilhões** (`labelDisplayUnits: 1000000000D`), título oculto |
| **5** | `clusteredColumnChart` | `(0, 280, 1280×203)` | Eixo: `estado` / Série: `periodo.Year` / Y: `valor de venda` | **`Sum` (`Function: 0`)**, título oculto |
| **6** | `treemap` | `(0, 483, 1280×238)` | Grupo: `bandeira` / Valores: `valor de venda` | **`Sum` (`Function: 0`)**, título oculto |

---

## 3. Achados da Auditoria do `.pbix`

1. **Agregação por soma (`Sum`) em vez de média (`Average`):**
   - Nos 3 gráficos (colunas por região, colunas por estado e treemap por bandeira), a projeção de `valor de venda` usa explicitamente `Function: 0` (`Sum`).
   - O gráfico regional confirma a escala inflada ao configurar o eixo de valores em **bilhões** (`1000000000D`).
   - Como `dados_combustiveis_spec` recebeu registros linha-a-linha em vez da tabela agregada (bug em `etapa-2/main.py`), somar preços unitários transforma o gráfico em um proxy do volume de coletas, não do preço praticado na bomba.
2. **Ausência de filtro por combustível (`produto`):**
   - Não existe slicer nem filtro de relatório/página/visual para `produto`.
   - Com isso, combustíveis medidos em unidades diferentes (`R$/litro` para gasolina, etanol e diesel vs. `R$/m³` para GNV) são agregados juntos.
3. **Títulos ocultos:**
   - Todos os 3 gráficos e treemap estão com `vcObjects.title.show = false`, dificultando a leitura imediata de métrica, unidade e janela temporal.
4. **Inspeção profunda do modelo via `pbixray` (DAX, Power Query M e volume de linhas):**
   - **Shape real da tabela `dados_combustiveis_spec`:** **`1.682.302` linhas × `7` colunas** (provando que o modelo recebeu a base granular e não a tabela agregada).
   - **Contagem de linhas por `periodo`:**
     - `2018-01-01`: `469.833`
     - `2018-02-01`: `493.169` *(total 2018: **`963.002`** linhas)*
     - `2020-01-01`: `496.663`
     - `2020-02-01`: **`222.637`** *(total 2020: **`719.300`** linhas — queda de `−25,3%` no volume de registros!)*
   - **Contagem de linhas por `produto`:** `GASOLINA` (`508.751`), `ETANOL` (`449.495`), `DIESEL S10` (`409.882`), `DIESEL` (`271.092`), `GNV` (`27.499`), `GASOLINA ADITIVADA` (`15.583`).
   - **Medidas DAX literais extraídas:**
     ```dax
     Valor de Venda 2018 = CALCULATE(SUM(dados_combustiveis_spec[valor de venda]), YEAR(dados_combustiveis_spec[periodo]) = 2018)
     Valor de Venda 2020 = CALCULATE(SUM(dados_combustiveis_spec[valor de venda]), YEAR(dados_combustiveis_spec[periodo]) = 2020)
     Diferença = [Valor de Venda 2020] - [Valor de Venda 2018]
     ```
   - **Power Query M extraído:**
     ```powerquery
     let
         Source = Csv.Document(File.Contents("E:\Downloads\dados_combustiveis_spec.csv"),[Delimiter=",", Columns=7, Encoding=65001, QuoteStyle=QuoteStyle.None]),
         #"Promoted Headers" = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
         #"Changed Type" = Table.TransformColumnTypes(#"Promoted Headers",{{"regiao", type text}, {"estado", type text}, {"revenda", type text}, {"produto", type text}, {"valor de venda", Int64.Type}, {"bandeira", type text}, {"periodo", type date}})
     in
         #"Changed Type"
     ```
     > **Achado extra crítico:** `{"valor de venda", Int64.Type}` converteu strings decimais em **inteiros** (perdendo o separador decimal), o que somado a `SUM` sobre 1,68M linhas explica os cartões exibidos em `word/media/image2.png` do `.docx`: **`2.440.807.527`** (2018), **`1.942.450.152`** (2020) e **`−498.357.375`** (diferença = **`−20,42%`**, origem exata do `−20%` no Slide 5!).
   - **Captura original recuperada:** `word/media/image2.png` dentro do `.docx` da Etapa 5 é o print nítido do dashboard original, salvo em `assets/combustiveis-dashboard-original.png`.

---

## 4. Comparação Auditada (Recálculo nos CSVs Originais da ANP)

Valores já auditados e renderizados em `assets/combustiveis-variacao-precos.svg`:

- **Janela comparável:** Janeiro e Fevereiro de 2018 vs. Janeiro e Fevereiro de 2020.
- **Método:** Média simples das médias mensais, apenas para combustíveis presentes nos quatro arquivos. Comparação descritiva, sem atribuição causal.

| Combustível | Variação (Jan–Fev/2018 → Jan–Fev/2020) |
| :--- | :---: |
| **Diesel** | `−2,8%` |
| **Diesel S10** | `−2,6%` |
| **Etanol** | `+1,1%` |
| **Gasolina** | `−3,7%` |
| **GNV** | `+15,2%` |

*(Compare com os números não auditados da apresentação original no Slide 5: `−20%` no geral e `−24%` na gasolina.)*
