# Sistema visual — v0.2.0

Este documento descreve somente os recursos presentes nesta versão.

## Paleta & Tema

O tema `paper` usa papel algodão em `#eae5da`, tinta em `#181715` e acento azul-acinzentado em `#4e6d8a`. O tema `dark` usa fundo `#121110`, tinta `#e7e3da` e acento `#89aac9`. Cores de texto, hairlines, superfícies e baixo-relevo acompanham o tema por propriedades CSS. A preferência inicial respeita o sistema operacional e pode ser alternada entre papel e escuro.

## Tipografia

Toda a interface usa Helvetica Neue, Helvetica e Arial como fallbacks. Não há Google Fonts nem fontes monoespaçadas. O hero apresenta uma única frase em caixa normal, com acabamento letterpress Paul Allen em tinta e sombra. Cantos são quadrados: o sistema não usa `border-radius`.

## Superfícies & Materiais

- Papel de algodão 300g gerado proceduralmente em canvas, com variações de polpa, granulação e fibras; a textura do tema inativo só é criada quando necessária.
- Baixo-relevo seco aplicado ao nome no hero e, quando a área do rodapé se aproxima da tela, ao colofão. A luz e a sombra direcionais do nome permanecem intactas neste experimento.
- Pranchas técnicas com papel quadriculado de 20px e baixo-relevo.
- Marca-texto em SVG azul nos títulos da seção de projetos e amarelo nos filtros ativos.
- As pranchas da home usam capturas, gráficos e diagramas extraídos das entregas; não há visualizações ilustrativas substituindo esses materiais.

## Componentes

A página contém navegação superior, hero, projetos selecionados, catálogo de 13 projetos com busca e filtros, tabela da PUC Minas, seção sobre e contato, colofão e folhas editoriais nativas para estudos de caso e currículo. Os estudos de caso usam quatro capítulos com navegação lateral no desktop e em grade no celular, seguidos por uma lista de arquivos para inspeção ao final. Evidências visuais usam figuras originais em placas brancas sem moldura; demonstrações externas podem ser abertas em uma área incorporada, recolhida por padrão, com link alternativo.

No hover, as pranchas perdem a borda e o baixo-relevo; o título indica a interação. O foco de teclado mantém o contorno azul visível. Metadados e subtítulos usam tinta de contraste integral, sem esmaecimento.

## Acessibilidade & Performance

Há link para pular ao conteúdo, foco visível, controles de teclado, rótulos semânticos, estados `aria-expanded` e conteúdo dinâmico anunciado. As folhas usam `<dialog>` com `showModal()` e `close()`, com fallback de light-dismiss quando o navegador não oferece esse recurso. O tema inicial é aplicado por script síncrono para evitar flash; scripts principais são deferidos. A textura do rodapé e seu baixo-relevo são adiados com `IntersectionObserver`; animações são reduzidas conforme a preferência do sistema.
