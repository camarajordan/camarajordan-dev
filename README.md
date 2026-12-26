# Jordan Câmara — portfólio editorial

Portfólio profissional estático, modular e sem etapa de build. A versão `0.2.0` reúne estudos de caso de Engenharia de Dados, BI, Cloud/AWS e Machine Learning, com entregas selecionadas para inspeção.

## Executar localmente

Na raiz do repositório, inicie um servidor HTTP:

```sh
python3 -m http.server
```

Abra `http://localhost:8000` no navegador. Os arquivos locais e as imagens SVG precisam ser servidos por HTTP para funcionar corretamente.

## Estrutura

```text
.
├── .github/ISSUE_TEMPLATE/  # Modelos de experimento e bug
├── assets/                  # Capturas, gráficos e diagramas dos projetos
├── docs/                    # Sistema visual, backlog e versionamento
├── downloads/               # Entregas selecionadas organizadas por período
├── scripts/                 # Papel, tema e interações da página
├── styles/                  # Tokens, base e componentes
│   └── variants/            # Espaço para experimentos CSS imutáveis
├── CHANGELOG.md
└── index.html
```

Documentação: [sistema visual](docs/DESIGN_SYSTEM.md), [backlog](docs/BACKLOG.md) e [versionamento](docs/VERSIONING.md).

## Design system

Uma interface editorial inspirada em papel impresso: textura procedural sutil, tipografia sem serifa e detalhes de baixo-relevo, sem cantos arredondados.

| Tema | Fundo | Tinta | Acento |
| --- | --- | --- | --- |
| Papel | `#eae5da` | `#181715` | `#4e6d8a` |
| Escuro | `#121110` | `#e7e3da` | `#89aac9` |

- **Tipografia:** Helvetica Neue, Helvetica e Arial; textos de apoio mantêm contraste e opacidade integral.
- **Materiais:** papel de algodão com textura procedural, pranchas quadriculadas e baixo-relevo seco.
- **Destaques:** marca-texto azul em títulos e amarelo nos itens ativos; sem textura de crayon.
- **Estudos de caso:** leitura contínua em coluna única, no formato de artigo, sem navegação lateral nem rótulos fixos de capítulo.
- **Acessibilidade:** foco visível, navegação por teclado, suporte a movimento reduzido e preferência de tema do sistema.

Veja os detalhes e tokens em [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).

## Privacidade e LGPD

Antes de tornar o repositório público, não inclua dados pessoais identificáveis, dados reais de pacientes ou outras informações privadas. Datasets e demonstrações públicas devem usar exclusivamente dados sintéticos ou devidamente anonimizados. Antes de publicar alterações, verifique arquivos e histórico para evitar exposição de dados pessoais ou segredos.
