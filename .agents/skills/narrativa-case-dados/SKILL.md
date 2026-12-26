---
name: narrativa-case-dados
description: >-
  Estrutura e escreve estudos de caso de Dados, BI, SQL, Cloud e Machine Learning
  para o portfólio camarajordan.dev em fluxo natural de artigo (estilo Valerie Junk),
  fiéis ao que foi originalmente construído, com entrevista prévia, layout em 2 colunas
  e largura total, blocos de código reais e embed opcional de Power BI sob demanda.
  Use sempre ao planejar, revisar ou redigir a apresentação de qualquer projeto do portfólio.
---

# Narrativa de Estudos de Caso de Dados — `camarajordan.dev`

Use esta skill sempre que for planejar, entrevistar o autor, revisar ou redigir a página de qualquer projeto do portfólio.

Referência complementar: `docs/GUIA_NARRATIVA_E_EMBED.md` (análise detalhada das referências e guia de *Publish to web* com Microsoft 365 E5 Developer).

---

## Regra 1 — Entrevista e fatos reais antes de redigir

Nunca invente narrativa nem redija o texto inteiro antes de confirmar os fatos reais:

1. Inspecione primeiro os artefatos reais do projeto (`downloads/`, scripts Python/SQL, `.pbix`, `.pptx`, `.docx`, entrada atual em `scripts/app.js` e imagens em `assets/`).
2. Antes de escrever a versão final do texto, faça uma entrevista rápida com o usuário (ou aproveite o fluxo de `/grill-me` / `brainstorming`) cobrindo:
   - Qual pergunta prática ou incômodo real motivou o projeto?
   - O que foi deixado de fora de propósito (escopo, janela de tempo, métricas descartadas)?
   - Quais 3 a 4 etapas ou escolhas de construção merecem um recorte visual ou trecho de código próprio?
3. Nunca invente métricas, resultados ou autoria individual em projetos feitos em equipe.
4. **Fidelidade ao que foi feito originalmente:** publique cada projeto fielmente como foi construído e entregue na época. **Não** inclua seções de auditoria, caça a bugs ou recálculos que corrijam a entrega original — eventuais refatorações ficarão para uma etapa futura separada, para mostrar a evolução profissional ao longo do tempo.

---

## Regra 2 — Fluxo natural de artigo (sem gavetas genéricas)

**Não** use rótulos fixos de design gráfico como `The Brief`, `The Thinking`, `The Making` ou `The Result`. Escreva como um artigo técnico curto e gostoso de ler:

1. **Abertura humana + recorte de escopo:** 2–3 linhas diretas em primeira pessoa explicando por que o projeto existe e 1 frase honesta dizendo o que ele **não** cobre.
2. **Visão geral cedo:** 1 imagem do todo (tela principal ou arquitetura completa) para situar o leitor.
3. **3 a 4 blocos numerados com títulos específicos daquele projeto (`1)`, `2)`, `3)`):** descreva como o projeto foi construído e o que foi entregue (ex.: *"2) Como levamos os CSVs até o PostgreSQL"*). Em cada bloco siga o ritmo:
   - **Etapa ou escolha** → **Raciocínio curto (2–3 parágrafos)** → **Recorte visual ou bloco de código real** (legenda curta explicando o que observar).
   - Se houver embed interativo, inclua 2–3 dicas curtas do tipo *"Teste clicar em X para filtrar Y"*.
4. **Fechamento direto:** subseção **Próximos passos** (como desenhado no próprio projeto) + embed Power BI recolhido por padrão ou espaço reservado (`loading="lazy"`, somente dados públicos/sintéticos) + downloads no rodapé.

---

## Regra 3 — Filtro anti-clichê, zero `·` e código real

- **Proibido o uso de `·` (ponto mediano / interpunct):** não use `·` em nenhum lugar do site, títulos, metadados, rodapés, legendas ou gráficos (é um marcador forte de texto gerado por IA). Use numeração simples `1)`, `2)`, `3)` nos títulos das seções (referência `valeriejunk.nl/profit-and-loss-statement-in-power-bi/`) e separadores naturais como `, `, ` / `, `|` ou parênteses.
- **Proibido SVG artificial (código ou gráfico com cara de IA):** nunca crie SVGs infográficos simulando código Python, SQL, DAX ou Power Query M, nem gráficos sintéticos recalculados que não existiam na entrega original. Use **blocos de código reais** (`<pre><code>` em fundo escuro com destaque de sintaxe sóbrio). Imagens ficam reservadas para **prints reais, recortes focados e diagramas originais** do projeto.
- **Proibido clichês:** aberturas genéricas (*"No cenário atual orientado a dados..."*, *"Este projeto visa demonstrar..."*), adjetivos vazios (*"robusto"*, *"inovador"*, *"solução completa"*), listas secas de ferramentas sem motivo e excesso de travessões (`—`).
- **Proibido adicionar auditoria ou correções não pedidas:** não reescreva o projeto com tom de auditoria nem crie seções do tipo *"O que encontrei ao auditar depois"*. Descreva com transparência o que foi feito na época; a versão refatorada vem depois em projeto separado.
- Parágrafos curtos (2–4 linhas), leitura leve e direta.

---

## Regra 4 — Layout editorial 2 colunas + largura total e QA

- **Alternância visual (referência Valerie Junk):** em desktop, combine blocos **lado a lado** (texto curto à esquerda + recorte focado ou bloco de código real à direita, empilhando no mobile) com imagens em **largura total** abaixo do texto quando o visual for largo (dashboards completos, séries temporais, gráficos comparativos). Nunca empurre todas as imagens para o final separadas do texto.
- Toda seção técnica deve indicar qual recorte visual ou bloco de código a acompanha (zoom de gráfico, recorte de painel, trecho real de código ou diagrama original).
- Ao implementar alterações na página, revise no navegador (Chrome DevTools ou browser QA) o ritmo de leitura, contraste claro/escuro e visualização em mobile (`375px`).
- Respeite as regras de privacidade e LGPD antes de publicar qualquer imagem, texto ou embed (especialmente no *Publish to web* do Power BI, que expõe o modelo semântico inteiro).
