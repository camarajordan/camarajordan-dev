---
name: narrativa-case-dados
description: >-
  Estrutura e escreve estudos de caso de Dados, BI, SQL, Cloud e Machine Learning
  para o portfólio camarajordan.dev em fluxo natural de artigo (estilo Valerie Junk +
  Kerry Kolosko + Vidi Corp), com entrevista prévia, blocos de decisão pareados com
  recortes visuais, honestidade técnica e embed opcional de Power BI sob demanda.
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
   - Quais 3 a 4 decisões, erros encontrados ou achados de auditoria merecem um recorte visual próprio?
3. Nunca invente métricas, resultados ou autoria individual em projetos feitos em equipe.

---

## Regra 2 — Fluxo natural de artigo (sem gavetas genéricas)

**Não** use rótulos fixos de design gráfico como `The Brief`, `The Thinking`, `The Making` ou `The Result`. Escreva como um artigo técnico curto e gostoso de ler:

1. **Abertura humana + recorte de escopo:** 2–3 linhas diretas em primeira pessoa explicando por que o projeto existe e 1 frase honesta dizendo o que ele **não** cobre.
2. **Visão geral cedo:** 1 imagem do todo (tela principal ou arquitetura completa) para situar o leitor.
3. **3 a 4 blocos com títulos específicos daquele projeto:** use perguntas ou decisões reais (ex.: *"O erro que encontrei ao auditar o painel original (soma vs. média)"*). Em cada bloco siga o ritmo:
   - **Pergunta ou decisão** → **Raciocínio curto (2–3 parágrafos)** → **Recorte visual focado logo abaixo** (legenda curta explicando o que observar).
   - Se houver embed interativo, inclua 2–3 dicas curtas do tipo *"Teste clicar em X para filtrar Y"*.
4. **Fechamento honesto:** subseção **Limitações & Próximas melhorias** (gancho para futuros posts no Medium) + embed Power BI recolhido por padrão (`loading="lazy"`, somente dados públicos/sintéticos) + downloads no rodapé.

---

## Regra 3 — Filtro anti-clichê e honestidade radical

- **Proibido:** aberturas genéricas (*"No cenário atual orientado a dados..."*, *"Este projeto visa demonstrar..."*), adjetivos vazios (*"robusto"*, *"inovador"*, *"solução completa"*), listas secas de ferramentas sem explicar o motivo da escolha e excesso de travessões (`—`).
- **Obrigatório:** tratar achados de auditoria (grão duplicado, soma vs. média, janela temporal curta, falta de constraints) como **evidência de maturidade técnica**, mostrando o problema e como você corrigiu ou recalculou.
- Parágrafos curtos (2–4 linhas), leitura leve e direta.

---

## Regra 4 — Pareamento texto + visual + QA

- Toda seção técnica deve indicar qual **recorte visual** a acompanha (zoom de gráfico, captura de erro/antes-depois, trecho de pipeline/SQL ou diagrama limpo). Nunca empurre todas as imagens para o final separadas do texto.
- Ao implementar alterações na página, revise no navegador (Chrome DevTools) o ritmo de leitura, contraste claro/escuro e visualização em mobile (`375px`).
- Respeite as regras de privacidade e LGPD antes de publicar qualquer imagem, texto ou embed (especialmente no *Publish to web* do Power BI, que expõe o modelo semântico inteiro).
