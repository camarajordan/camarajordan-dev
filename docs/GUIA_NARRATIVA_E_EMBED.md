# Guia de Narrativa & Embedding de Power BI — `camarajordan.dev`

> Documento de referência para a revisão **projeto por projeto** dos estudos de caso do portfólio, consolidando a análise de três referências (`kerrykolosko.com`, `valeriejunk.nl` e `vidi-corp.com`) e o guia técnico de publicação de `.pbix` via **Microsoft 365 E5 Developer**.
>
> **Status:** referência salva sem alterações em `index.html`, `scripts/` ou `styles/`.

---

## 1. Síntese das 3 Referências Analisadas

| Referência | Posts analisados | Força principal | O que adotar no portfólio | O que evitar |
| :--- | :--- | :--- | :--- | :--- |
| **Kerry Kolosko** (`kerrykolosko.com`) | *A matter of scatter*, *Reasons to avoid gradient backgrounds on Power BI reports*, *On Patterns and Textures* | Narrativa investigativa / de laboratório | Abrir com o problema/ponto cego real; alternar texto curto e imagem a cada 1–2 parágrafos; escada progressiva de tentativas; rigor com limitações e acessibilidade | Textos longos sem subtítulos escaneáveis (ex.: *A matter of scatter* tem ~5,8k caracteres com apenas 1 `H1`) |
| **Valerie Junk** (`valeriejunk.nl`) | *Google Analytics Dashboard in Power BI*, *Creating a dark and light mode report*, *Dashboard Development Canvas*, *Power BI Dashboard Portfolio* | Leitura leve, humana e orientada a decisão | Abertura pessoal pela curiosidade/dor real; subtítulos em forma de pergunta; parágrafos curtos (2–3 linhas); justificar cada KPI por uma decisão concreta; seção final de **Limitações** | Elementos promocionais no meio da narrativa |
| **Vidi Corp** (`vidi-corp.com`) | *Shopify Analytics Dashboards*, *QuickBooks Online Power BI Dashboards*, *6 Ways to Share a Report in Power BI* (+ inspeção HTML) | Alinhamento de escopo e embed funcional | Declarar logo no início o que o dashboard responde **e o que NÃO cobre**; guia rápido de interação (*"clique em X para filtrar Y"*); embed `app.powerbi.com/view?r=...` com dados anonimizados e `loading="lazy"` | Textos longos de SEO/venda repetitivos (~17k caracteres) e excesso de CTAs comerciais |

### Detalhamento rápido do que funcionou em cada site

1. **Kerry Kolosko — honestidade técnica e cadência visual**
   - Em *A matter of scatter*, abre imediatamente com um erro comum (*"a common blind spot..."*) e mostra **13 imagens** ao longo do texto comparando a evolução: *Core Visual → high-density sampling (3.500 pontos vs. 60.000) → Deneb → Datashader*.
   - Em *On Patterns and Textures*, usa **16 imagens** e trata acessibilidade e riscos com seriedade técnica.
   - Isso casa diretamente com as auditorias reais que você já faz em `scripts/app.js` (ex.: grão de pedidos no Olist, soma vs. média na ANP, validação temporal no ML).

2. **Valerie Junk — facilidade de leitura e foco na decisão**
   - Estrutura cada post em perguntas diretas (`Why build...?`, `Which KPIs to use?`, `Insights into post performance`, `User source & distribution`).
   - Traduz número em decisão prática: *"10.000 usuários por mês parece ótimo, mas se saem em 3 segundos o conteúdo não bate com a expectativa."*
   - Em *Creating a dark and light mode report*, fecha explicitamente com **Limitations** e **Final Thoughts**, passando credibilidade sem parecer vendedora.

3. **Vidi Corp — transparência de escopo e embed real**
   - Explica logo de cara o que o dashboard **não inclui** (*"what Shopify dashboards don't include"*), evitando expectativa errada.
   - Orienta o usuário sobre o que testar clicando no painel interativo.
   - No código-fonte de `/shopify-analytics-dashboards/`, os 2 `<iframe>` reais usam:
     - URL pública `https://app.powerbi.com/view?r=...` (*Publish to web*);
     - `title="Shopify Anonimized"` (dados anonimizados);
     - `loading="lazy"` e `allowfullscreen="true"`.

---

## 2. Modelo de Narrativa do `camarajordan.dev` (Fluxo Natural de Artigo)

> **Decisão atualizada:** não usar rótulos fixos de design gráfico (`The Brief / The Thinking / The Making / The Result`). Estudos de caso de Dados, BI e Engenharia funcionam muito melhor como **artigos curtos e diretos** (inspirados em Valerie Junk + Kerry Kolosko + Vidi Corp), onde **cada texto anda colado na imagem correspondente**.

### Estrutura recomendada para cada projeto

1. **Abertura humana + recorte do que ficou fora** *(Valerie Junk + Vidi Corp)*
   - 2–3 linhas em primeira pessoa contando qual pergunta real ou incômodo motivou o projeto.
   - 1 frase objetiva deixando claro o que o projeto cobre **e o que não está incluído** (ex.: janela temporal limitada, escopo acadêmico, proposta reduzida).

2. **Visão geral logo no início** *(Valerie Junk)*
   - 1 imagem do todo (arquitetura completa ou tela principal do dashboard) para situar o leitor antes de entrar nos detalhes.

3. **3 a 4 blocos com títulos específicos daquele projeto** *(Valerie Junk + Kerry Kolosko)*
   - Em vez de títulos genéricos iguais em todos os cases, use **perguntas ou decisões reais** (ex.: *"O erro que encontrei ao auditar o painel original (soma vs. média)"* ou *"Por que separei os fatos Nielsen e Monitor"*).
   - Dentro de cada bloco, siga o ritmo: **Pergunta/Decisão → 2–3 parágrafos curtos explicando o porquê → Recorte visual focado logo abaixo** (zoom de um gráfico, print de auditoria, diagrama de camada ou trecho de código).
   - Quando houver embed interativo do Power BI, adicione 2–3 dicas curtas do tipo *"Teste clicar em X para filtrar Y"* *(Vidi Corp)*.

4. **Fechamento honesto** *(Kerry Kolosko + Valerie Junk)*
   - Subseção **Limitações & Próximas melhorias**: o que você descobriu na revisão ou faria diferente hoje (gancho natural para posts futuros no Medium).
   - Área recolhida de **embed Power BI sob demanda** (quando elegível) + **lista de downloads** no rodapé.

---

## 3. Power BI *Publish to Web* com Microsoft 365 E5 Developer

### Resposta direta: funciona?
**Sim.** A assinatura gratuita do **Microsoft 365 Developer Program (E5)** inclui licença **Power BI Pro** e concede direitos de **Global / Fabric Administrator** no seu próprio tenant. Isso permite habilitar e usar **Publish to web (public)** sem pagar US$ 14/mês e sem depender do TI da PUC Minas.

### Passo a passo para habilitar e gerar o `<iframe>`
1. Acesse **`https://app.powerbi.com`** com a conta admin do seu tenant **E5 Developer**.
2. Vá em **Configurações (engrenagem)** → **Portal de administração** (*Admin portal*).
3. Em **Configurações de locatário** (*Tenant settings*) → **Exportação e compartilhamento** (*Export and sharing settings*):
   - Localize **Publicar na Web** (*Publish to web*).
   - Ative **Habilitado**.
   - Em *Escolher como os códigos de inserção funcionam*, selecione **Permitir códigos existentes e novos**.
   - Aplique para toda a organização (ou grupo específico).
4. Publique o `.pbix` no Power BI Service (modo **Import**, com dados fechados/estáticos).
5. Abra o relatório publicado → **Arquivo** → **Inserir relatório** → **Publicar na Web (público)** → confirme o aviso de acesso público → copie o link/código `<iframe>`.

### Padrão técnico recomendado no `camarajordan.dev`
- **Nunca carregue o `<iframe>` aberto no carregamento inicial da página:** mantenha o print em alta resolução visível de imediato (rápido e resiliente).
- Coloque um botão **"Abrir painel interativo (Power BI)"** (área recolhida por padrão, exatamente como previsto em `docs/DESIGN_SYSTEM.md`):
  - Ao abrir, injeta o `<iframe src="https://app.powerbi.com/view?r=..." loading="lazy" allowfullscreen="true" title="...">` dentro de um container `aspect-ratio: 16 / 10; width: 100%; border: 0;`.
  - Sempre inclua um link alternativo **"Abrir painel em nova aba →"** e mantenha o botão de download do `.pbix`.

### Riscos e proteções obrigatórias
1. **Renovação de 90 dias do E5 Developer:** o tenant renova automaticamente enquanto a Microsoft detectar atividade de desenvolvimento no ambiente. Mesmo assim, **o print em alta resolução + download garantem que o portfólio continue completo** caso o tenant expire algum dia.
2. **LGPD — exposição total do modelo semântico:** no *Publish to web*, **qualquer pessoa com o link consegue inspecionar todas as tabelas e colunas do modelo**, mesmo as que não estão visíveis nos gráficos.
3. **Sem Row-Level Security (RLS):** não suporta RLS nem autenticação por usuário.

### Classificação dos `.pbix` atuais do repositório

| Projeto / `.pbix` | Origem dos dados | Pode usar *Publish to web*? | Ação recomendada antes do embed |
| :--- | :--- | :--- | :--- |
| **Olist** (`DashboardOlistcsv.pbix` / `Brazilian E-Commerce...pbix`) | Dataset público Kaggle | **Sim** | Revisar a contagem de pedidos (99.441 vs. 108.070) ou publicar já com a nota de auditoria no texto |
| **Energia & Clima — Eixo 4** (`Etapa 5.pbix` / `EIXO4.pbix`) | Dados públicos ONS / INMET / IBGE | **Sim** | Escolher a versão final consolidada e validar modo Import |
| **Combustíveis — ANP** (`Tarefa 5.pbix`) | CSVs públicos ANP | **Sim** | Se possível, corrigir cartões de soma→média antes de publicar (ou sinalizar explicitamente no `The Thinking`) |
| **Grupo Petrópolis — Eixo 3** (`GrupoPetropolis_BI.pbix`) | Nielsen / Monitor (acadêmico) | **Revisar antes** | Checar todas as tabelas ocultas, nomes e origem dos dados no modelo antes de expor publicamente |
| **UPA Lagoa Santa — Eixo 3 Saúde** (`Lagoa Santa Final.pbix`) | Saúde operacional (extensão) | **NÃO publicar sem auditoria** | Validar 100% que não há nenhum registro real, nome, CPF ou prontuário no modelo — ideal substituir por **base 100% sintética** |
| **Dashboard Hospitalar (futuro)** | 100% sintético | **Sim** | Já nasce seguro para *Publish to web* desde a criação |

---

## 4. Checklist para a Revisão Projeto a Projeto

Quando formos revisar cada estudo de caso um por um (usando a skill local `.agents/skills/narrativa-case-dados/SKILL.md`):
- [ ] **Entrevista / fatos reais primeiro:** ler fontes (`downloads/`, `.pbix`, scripts) e confirmar o motivo real, o que ficou fora e as 3–4 decisões principais antes de redigir.
- [ ] **Abertura humana + escopo:** pergunta real + 1 frase objetiva dizendo o que o projeto não cobre.
- [ ] **Visão geral cedo:** 1 figura do todo antes de entrar nos recortes.
- [ ] **Blocos específicos com imagem pareada:** 3–4 títulos reais do projeto (sem rótulos genéricos `The Brief / The Thinking / The Making / The Result`), cada um seguido pelo seu recorte visual.
- [ ] **Fechamento honesto:** números auditados + *Limitações & Próximas melhorias*.
- [ ] **Filtro anti-clichê:** sem aberturas genéricas de IA, sem adjetivos vazios, sem excesso de travessões.
- [ ] **Embed Power BI (se aplicável):** dados 100% públicos/sintéticos? Carregado sob demanda com `loading="lazy"` + fallback de print e link em nova aba?
- [ ] **Privacidade:** zero nomes/matrículas de colegas ou dados reais sensíveis no texto e nos anexos públicos.
