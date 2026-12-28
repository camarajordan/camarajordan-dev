# Sistema visual — v0.3.0

Este documento descreve os recursos presentes nesta versão (`camarajordan.dev`, Fase 1 concluída).

## Paleta & Tema

O tema `paper` usa papel algodão em `#eae5da`, tinta principal em `#181715`, texto secundário `--ink-mid` em `#4e4b45`, rótulos `--ink-light` em `#5c5850` (contraste WCAG AA ≥ 4.5:1) e acento azul-acinzentado em `#4e6d8a`. O tema `dark` usa fundo `#121110`, tinta `#e7e3da`, `--ink-mid` em `#b2ada2`, `--ink-light` em `#9b968c` e acento `#89aac9`.

A preferência inicial respeita o sistema operacional e pode ser alternada entre papel e escuro. As seções `.light-section` permanecem em papel claro em ambos os temas, carregando explicitamente o marca-texto amarelo calibrado para papel e a textura clara mesmo quando a página abre em modo escuro.

## Tipografia

Toda a interface usa `Helvetica Neue`, `Helvetica` e `Arial` como fallbacks (com fonte monoespaçada apenas nos blocos reais de `<pre><code>` dentro dos estudos de caso). O hero apresenta:
- Nome `Jordan Câmara` e 4 especialidades prensados em baixo-relevo seco (blind deboss) no topo do papel.
- Título principal grande `"Uma coleção de / coisas que fiz."` em Helvetica Neue com acabamento letterpress (`v3.2`).
- Faixa marquee horizontal contínua de borda a borda (`@keyframes hero-marquee`, track duplicado deslocando `-50%`) alternando duas frases curtas com o monograma vetorial `ĉ` (`assets/logo-c-hat.svg`) como separador.

Cantos são quadrados (`border-radius: 0`).

## Superfícies & Materiais

- **Papel de algodão 300g** gerado proceduralmente em canvas, com variações de polpa, granulação e fibras.
- **Baixo-relevo seco (blind deboss)** aplicado no hero e, via `IntersectionObserver`, no colofão do rodapé.
- **Padrão poroso risográfico (`matRiso`) sem costura:** gerado em canvas (`360×240`) com wrap toroidal 3×3 e aplicado ao bloco ativo do diagrama Medalhão com borda `--accent` (sem linha de emenda em qualquer escala ou tema).
- **Pranchas técnicas editoriais na home (`001`–`005`) + catálogo de 7 SVGs standalone em `assets/plates/`:**
  - `energia-datalake.svg`, `energia-ml.svg`, `eixo3-bi.svg`, `eixo3-saude.svg`, `olist.svg`, `eixo2-bd.svg` e `combustiveis-anp.svg`.
  - Todos os SVGs standalone são 100% autocontidos, com grade de `20px`, dados reais de cada projeto e bloco focal com filtro vetorial `feTurbulence` (`risoGrain`) sem costura.
- **Marca-texto orgânico `v3.2` em SVG:** azul nos títulos de `[Projetos Selecionados]` e amarelo nos filtros ativos e na aba ativa do Medalhão, com versões calibradas para `paper` e `dark`.

## Componentes

A página contém barra superior fixa (após rolagem), hero prensado, 5 projetos selecionados com pranchas editoriais (sendo `001` o diagrama Medalhão interativo com leitura técnica real e zero interpuncts), catálogo completo de 13 projetos com filtros/busca/expansão inline, tabela da PUC Minas, seção sobre e contato, colofão e folhas editoriais nativas (`<dialog>`) para os 7 estudos de caso e o currículo imprimível.

Os estudos de caso seguem fluxo natural de artigo (conforme `docs/GUIA_NARRATIVA_E_EMBED.md` e `.agents/skills/narrativa-case-dados/SKILL.md`), com **todas as capturas e evidências visuais originais preservadas**, blocos reais de `<pre><code>`, área reservada/recolhida para embed Power BI sob demanda e lista de downloads ao final.

## Acessibilidade & Performance

Há link para pular ao conteúdo, foco visível azul, suporte completo de teclado nos gatilhos `.plate-trigger`, nos estágios do Medalhão (`Enter`, `Space`, `ArrowLeft`, `ArrowRight`) e nas folhas `<dialog>`, rótulos semânticos, estados `aria-expanded`/`aria-selected` e conteúdo dinâmico anunciado (`aria-live="polite"`). Contraste de textos secundários e rótulos calibrado para WCAG AA (≥ 4.5:1) em ambos os temas.
