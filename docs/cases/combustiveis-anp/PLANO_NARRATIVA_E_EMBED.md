# Plano de Narrativa e Embed — `combustiveis-anp`

> **Alinhamento:** segue [`docs/GUIA_NARRATIVA_E_EMBED.md`](../../GUIA_NARRATIVA_E_EMBED.md) e [`docs/DESIGN_SYSTEM.md`](../../DESIGN_SYSTEM.md).  
> **Status:** aguardando aprovação antes de editar `index.html`, `scripts/app.js`, `scripts/project-downloads.js` ou `styles/`.

---

## 1. Arquitetura Narrativa nos 4 Capítulos (Fórmula Híbrida)

### Capítulo `001` — `The Brief` *(Valerie Junk + Vidi Corp)*
- **Abertura humana e direta (2–3 linhas):**
  - Entender como o preço dos combustíveis varia entre estados, regiões e bandeiras ajuda a responder uma pergunta concreta: *quanto do preço na bomba vem de dinâmica regional e quanto reflete choques econômicos?*
  - Este projeto acadêmico (Eixo 1, PUC Minas, 2023/1) construiu um pipeline ETL em Python + PostgreSQL e um painel comparativo no Power BI sobre dados públicos da ANP.
- **Escopo honesto em 1 frase (o que cobre e o que fica fora):**
  - **Cobre:** comparação descritiva de preços de venda por combustível, região, estado e bandeira sobre os 4 CSVs disponíveis da ANP (**jan–fev/2018 vs. jan–fev/2020**).
  - **Fica fora:** não permite medir o impacto da greve dos caminhoneiros (maio/2018) nem dos *lockdowns* da Covid-19 (março/2020), pois ambos ocorreram depois da janela coletada; a coluna `Valor de Compra` também foi descartada por ter ~70% de valores nulos.

### Capítulo `002` — `The Thinking` *(Kerry Kolosko — narrativa de laboratório)*
- **O ponto cego encontrado na auditoria:**
  - A apresentação final da época reportava quedas de **`−20%` no preço médio geral** e **`−24%` na gasolina**, atribuídas à pandemia.
  - Ao auditar o código ETL e a estrutura do `.pbix` para o portfólio, surgiram **3 problemas encadeados**:
    1. **Bug na tabela Spec (`main.py`):** o script calcula a média em `tabela_agregada`, mas grava o DataFrame granular `df` em `dados_combustiveis_spec`.
    2. **Soma no lugar de média no Power BI:** os 3 gráficos usam `Sum(valor de venda)` — com eixo regional em bilhões — e não há filtro de combustível na tela (misturando `R$/litro` e `R$/m³`). Somar preços unitários transforma o gráfico em proxy do **volume de registros coletados**.
    3. **Janela temporal desalinhada:** `jan–fev/2018` e `jan–fev/2020` antecedem os eventos usados como hipótese causal.
- **Evidência visual logo abaixo do texto:**
  - Print do painel original (`combustiveis-dashboard-original.png`) mostrando o comportamento de soma/escala em bilhões *(quando capturado)*.
  - Gráfico recalculado direto dos CSVs da ANP (`assets/combustiveis-variacao-precos.svg`) com legenda objetiva: *"Média simples das médias mensais por combustível no recorte comparável (jan–fev/2018 vs. jan–fev/2020)."*

### Capítulo `003` — `The Making` *(Valerie Junk + Vidi Corp)*
- **Construção em 4 passos curtos e escaneáveis:**
  1. **Ingestão SoR:** leitura de 4 CSVs públicos da ANP (`sep=";"`) e carga bruta na tabela `dados_combustiveis_sor` no PostgreSQL.
  2. **Limpeza e harmonização SoT:** padronização decimal (`,` → `.`), descarte de `Valor de Compra` (~70% nulos), seleção de 7 colunas e carga em `dados_combustiveis_sot`.
  3. **Modelagem e visualização no Power BI:** criação da página com 3 cartões comparativos (2018, 2020, diferença), 2 gráficos de colunas (região e estado) e 1 treemap (bandeira).
  4. **Auditoria e recálculo:** revisão automatizada do `main.py` e do `Report/Layout` do `.pbix`, seguida de recálculo das médias mensais diretamente sobre os CSVs originais.
- **Walkthrough — que decisão cada visual responde:**
  - **Cartões (2018, 2020 e Δ%):** variação rápida do combustível selecionado entre os dois períodos.
  - **Colunas por região e estado:** onde estão as maiores diferenças regionais de preço na bomba.
  - **Treemap por bandeira:** quais bandeiras aparecem com maior concentração/preço médio no recorte filtrado.
- **Guia rápido para o embed interativo (se publicado na Opção C):**
  - *"1. Escolha um único combustível no filtro (evite misturar `R$/litro` com GNV em `R$/m³`)."*
  - *"2. Clique em uma região para filtrar os estados correspondentes."*
  - *"3. Clique em uma bandeira no treemap para comparar sua média frente ao restante do período."*

### Capítulo `004` — `The Result` *(Kerry Kolosko + Valerie Junk)*
- **Números auditados (sem atribuição causal):**
  - No recorte comparável (`jan–fev/2018` vs. `jan–fev/2020`):
    - Diesel: **`−2,8%`**
    - Diesel S10: **`−2,6%`**
    - Gasolina: **`−3,7%`**
    - Etanol: **`+1,1%`**
    - GNV: **`+15,2%`**
- **Subseção "Limitações & Próximas melhorias":**
  - Corrigir `tabela_agregada.to_sql("dados_combustiveis_spec", ...)` no `main.py` e evitar `df[compra] = df[venda]`.
  - Substituir `Sum` por `AVERAGE` nas medidas/visuais e adicionar slicer obrigatório de `produto` com título explícito da unidade (`R$/litro` ou `R$/m³`).
  - Ampliar a série histórica para **2018 e 2020 completos** (incluindo maio/2018 e mar–dez/2020) antes de testar hipóteses causais de greve ou pandemia.
  - Evoluir a orquestração e armazenamento para nuvem (conforme proposto no Slide 6: AWS Glue + Step Functions + Redshift/Athena + QuickSight ou Power BI Service).
- **Embed interativo recolhido por padrão (`<details>`):**
  - Mantém o print em alta resolução visível imediatamente.
  - Injeta `<iframe src="https://app.powerbi.com/view?r=..." loading="lazy" allowfullscreen="true" title="Combustíveis ANP — Painel Revisado">` apenas ao expandir.
  - Sempre exibe link alternativo **"Abrir painel em nova aba →"** e mantém os downloads originais no rodapé da folha.

---

## 2. Inventário de Visuais e Capturas Necessárias

| Arquivo (em `assets/`) | Origem | Status | Onde entra na narrativa |
| :--- | :--- | :---: | :--- |
| `combustiveis-variacao-precos.svg` | Recálculo dos CSVs ANP | **Já existe** | `The Thinking` / `The Result` (gráfico auditado por combustível) |
| `combustiveis-arquitetura-original.png` | Extrair Figura 1 (p. 4) do `.docx` | **Pendente** | `The Making` (fluxo SoR → SoT → Agregação → Dashboard) |
| `combustiveis-dashboard-original.png` | Print 1280×720 do `Tarefa 5.pbix` original | **Pendente** | `The Thinking` (evidência visual do "antes": soma em bilhões / sem filtro de produto) |
| `combustiveis-dashboard-revisado.png` | Print 1280×720 do `.pbix` revisado *(se Opção C)* | **Pendente** | `The Result` (capa estática do embed antes do clique) |

---

## 3. Recomendação de Publicação Power BI (*Publish to Web* via Microsoft 365 E5 Developer)

Os dados do `Tarefa 5.pbix` são **100% públicos (ANP)** — portanto, tecnicamente seguros para *Publish to web* quanto à LGPD (desde que conferido que não há nenhuma tabela oculta inesperada ao abrir no Desktop).

### Comparativo das 3 opções

| Opção | Vantagem | Risco / Desvantagem | Recomendação |
| :--- | :--- | :--- | :---: |
| **A — Publicar o `.pbix` original como está** | Mais rápida; zero retrabalho no Power BI Desktop | Recrutadores que abrirem o embed sem ler todo o texto verão valores em **bilhões** e mistura de `R$/litro` com `R$/m³`, passando impressão negativa à primeira vista | Não recomendada |
| **B — Corrigir o `.pbix` e publicar só o corrigido** | Experiência interativa limpa, precisa e orientada à decisão | Se não houver print do original, perde-se a evidência visual que torna a auditoria do `The Thinking` memorável | Parcial |
| **C — "Antes" em print estático + "Depois" no embed interativo sob demanda** | Preserva o `.pbix` original intocado nos downloads (integridade acadêmica), prova o achado visualmente em `The Thinking` e entrega um painel interativo correto em `The Result` | Exige 15–20 min no Power BI Desktop para gerar `combustiveis-anp-revisado.pbix` e publicar no tenant E5 | **Recomendada** |

### 4 ajustes cirúrgicos para o `combustiveis-anp-revisado.pbix` (Opção C)
1. Inspecionar as 3 medidas DAX (`Valor de Venda 2018`, `Valor de Venda 2020`, `Diferença`) no Power BI Desktop e garantir que usam `AVERAGE` (não `SUM`).
2. Trocar `Sum(valor de venda)` por `Average(valor de venda)` nos 2 gráficos de colunas e no treemap.
3. Adicionar um **slicer de `produto`** (seleção única recomendada, padrão `GASOLINA`) para impedir a mistura de `R$/litro` com `R$/m³`.
4. Ativar **títulos claros** em cada visual indicando métrica e janela (`Jan–Fev 2018 vs. Jan–Fev 2020`), mantendo o modo **Import** e conferindo que há apenas a tabela pública ANP antes de publicar.

### Passo a passo operacional no E5 Developer
1. Acessar `https://app.powerbi.com` com a conta admin do tenant **Microsoft 365 E5 Developer**.
2. **Configurações (engrenagem) → Portal de administração → Configurações de locatário → Exportação e compartilhamento → Publicar na Web:** ativar e selecionar *Permitir códigos existentes e novos*.
3. Publicar `combustiveis-anp-revisado.pbix` no workspace (modo **Import**).
4. **Arquivo → Inserir relatório → Publicar na Web (público)** → copiar o link `https://app.powerbi.com/view?r=...`.
5. No site (`camarajordan.dev`), manter o `<iframe>` **recolhido por padrão** dentro de `<details>`, com `loading="lazy"`, print estático acima e link em nova aba como fallback caso o tenant E5 de 90 dias expire futuramente.

---

## 4. Decisões Pendentes para Aprovação (antes da Fase 2)

1. **Opção de embed:** aprova a **Opção C** ("antes" em print estático + "depois" no embed sob demanda), prefere a Opção A ou prefere seguir sem embed por enquanto?
2. **Extração da Figura 1 do `.docx`:** quer que a extração de `assets/combustiveis-arquitetura-original.png` seja feita logo no início da Fase 2?
3. **Prints e URL do embed:** se aprovar a Opção C, você abrirá o `.pbix` no Power BI Desktop para gerar os prints (`original` e `revisado`), ajustar as medidas e me enviar a URL `app.powerbi.com/view?r=...` para embutirmos?
