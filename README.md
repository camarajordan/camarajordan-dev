# Jordan Câmara — portfólio editorial

Portfólio profissional estático, modular e sem etapa de build. A versão `0.1.0` apresenta projetos de Engenharia de Dados, BI, Cloud/AWS e Machine Learning em uma interface editorial com temas papel e escuro.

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
├── assets/                  # Imagens das texturas dos blocos ativos
├── docs/                    # Sistema visual, backlog e versionamento
├── scripts/                 # Papel, tema e interações da página
├── styles/                  # Tokens, base e componentes
│   └── variants/            # Espaço para experimentos CSS imutáveis
├── CHANGELOG.md
└── index.html
```

Documentação: [sistema visual](docs/DESIGN_SYSTEM.md), [backlog](docs/BACKLOG.md) e [versionamento](docs/VERSIONING.md).

## Privacidade e LGPD

Este repositório público não deve conter dados pessoais identificáveis, dados reais de pacientes ou outras informações privadas. Datasets e demonstrações devem usar exclusivamente dados sintéticos ou devidamente anonimizados. Antes de publicar alterações, verifique arquivos e histórico para evitar exposição de dados pessoais ou segredos.
