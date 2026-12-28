/* Gerado automaticamente por scripts/sync_projects.py — nao editar manualmente. */
window.CamaraSite = window.CamaraSite || {};
window.CamaraSite.syncedProjects = {
  "combustiveis-anp": {
    "id": "combustiveis-anp",
    "archived": false,
    "caseStudy": true,
    "plate": "./assets/plates/combustiveis-anp.svg",
    "year": "2023/1",
    "title": "Combustíveis — ETL e Análise Comparativa de Preços (ANP)",
    "area": "Dados & SQL",
    "stack": "Python, Pandas, PostgreSQL, SQLAlchemy, Power BI",
    "status": "Concluído",
    "equipe": "Projeto acadêmico desenvolvido em equipe; este estudo reúne artefatos coletivos.",
    "resumo": "Primeiro projeto real de ETL da graduação: pipeline em Python e PostgreSQL sobre dados públicos da ANP com painel comparativo no Power BI.",
    "artigo": [
      {
        "id": "sec-abertura",
        "titulo": "1) Por que preços de combustíveis?",
        "paragrafos": [
          "No primeiro semestre de Tecnologia em Banco de Dados na PUC Minas (2023/1), nossa equipe precisava construir a primeira aplicação real de tratamento de dados. Escolhemos a série histórica pública da ANP por ser um tema que todo mundo sente no bolso: quanto o preço na bomba muda entre regiões, estados e bandeiras?",
          "Trabalhamos com quatro arquivos CSV da ANP referentes a 2018 e 2020 (janeiro e fevereiro de cada ano), deixando de fora a coluna Valor de Compra por concentrar cerca de 70% de valores nulos."
        ],
        "figuras": [
          {
            "src": "./assets/combustiveis-dashboard-original.png",
            "alt": "Captura original do painel Power BI entregue na Etapa 5: três cartões superiores (Valor de Venda 2018, Valor de Venda 2020 e Diferença), gráficos de colunas por região e estado e treemap por bandeira.",
            "caption": "Visão geral do painel entregue na Etapa 5 (Power BI), reunindo os seis visuais montados pela equipe em 2023/1."
          }
        ]
      },
      {
        "id": "sec-pipeline",
        "titulo": "2) Como levamos os CSVs da ANP até o PostgreSQL",
        "paragrafos": [
          "Baixamos os arquivos mensais da ANP no Portal de Dados Abertos (separados por ponto e vírgula, com 16 colunas originais) e desenhamos um fluxo em camadas no PostgreSQL: dados brutos na tabela SoR, base limpa na SoT e uma tabela final para leitura no Power BI.",
          "Em Python com Pandas e SQLAlchemy, o script lia as credenciais de um config.yaml e criava o banco automaticamente via sqlalchemy_utils. Depois de concatenar os quatro períodos (2018-01, 2018-02, 2020-01 e 2020-02) em dados_combustiveis_sor, trocava vírgula por ponto, convertia para float32 e gravava sete colunas em dados_combustiveis_sot."
        ],
        "figurasEsquerda": [
          {
            "src": "./assets/combustiveis-arquitetura-original.png",
            "alt": "Diagrama original da documentação da Etapa 5: base CSV da ANP, extração para desenvolvimento, carga SoR, agregação por estado, bandeira e produto, carga SoT e dashboard.",
            "caption": "Arquitetura desenhada na documentação da Etapa 5. Na prática, usamos PostgreSQL local em vez de banco em nuvem."
          }
        ],
        "posEsquerda": [
          "Na etapa final do etapa-2/main.py, agrupamos os dados por região, estado, produto, bandeira e período para calcular o preço médio e preparamos a tabela dados_combustiveis_spec para exportação ao Power BI."
        ],
        "lado": {
          "codigo": {
            "titulo": "etapa-2/main.py (trecho final)",
            "html": "<span class=\"tok-cmt\"># Agregação por região, estado, produto, bandeira e período</span>\ntabela_agregada = (\n    df.<span class=\"tok-fn\">groupby</span>([\n        <span class=\"tok-str\">\"regiao\"</span>, <span class=\"tok-str\">\"estado\"</span>, <span class=\"tok-str\">\"produto\"</span>,\n        <span class=\"tok-str\">\"bandeira\"</span>, <span class=\"tok-str\">\"periodo\"</span>\n    ])[<span class=\"tok-str\">\"valor de venda\"</span>]\n    .<span class=\"tok-fn\">mean</span>()\n    .<span class=\"tok-fn\">reset_index</span>()\n)\n\nTB_SPEC = <span class=\"tok-str\">\"dados_combustiveis_spec\"</span>\ndf.<span class=\"tok-fn\">to_sql</span>(TB_SPEC, con=engine, if_exists=<span class=\"tok-str\">\"replace\"</span>, index=<span class=\"tok-kw\">False</span>)",
            "caption": "Trecho do pipeline Python entregue para carga da tabela dados_combustiveis_spec no PostgreSQL."
          }
        }
      },
      {
        "id": "sec-painel",
        "titulo": "3) Como organizamos o painel no Power BI",
        "paragrafos": [
          "Exportamos dados_combustiveis_spec do PostgreSQL em CSV e importamos o arquivo no Power BI. A página única (1280 × 720) foi pensada para responder três perguntas em sequência:"
        ],
        "bullets": [
          "Cartões de 2018, 2020 e Diferença: mostram o comparativo entre os dois anos logo no topo esquerdo.",
          "Colunas agrupadas por região e por estado: comparam os dois períodos nas cinco regiões e nas 27 UFs.",
          "Treemap por bandeira: distribui as 70 bandeiras da amostra, com destaque para bandeira branca, Petrobras Distribuidora, Ipiranga e Raízen."
        ],
        "posEsquerda": [
          "Na apresentação final da disciplina (Etapa 6), a equipe demonstrou esse arquivo ao vivo e registrou nos slides quedas de 20% no geral e 24% na gasolina, levantando a hipótese do lockdown. Toda a entrega original está preservada nos downloads ao final desta página."
        ],
        "lado": {
          "figuras": [
            {
              "src": "./assets/combustiveis-zoom-cartoes.png",
              "alt": "Zoom nos três cartões superiores do dashboard original: Valor de Venda 2018, Valor de Venda 2020 e Diferença.",
              "caption": "Cartões no topo do painel entregue na Etapa 5: Valor de Venda 2018, Valor de Venda 2020 e Diferença."
            }
          ]
        }
      },
      {
        "id": "sec-proximos-passos",
        "titulo": "4) Próximos passos",
        "paragrafos": [
          "A entrega original de 2023/1 está preservada intacta aqui para documentar fielmente como o projeto foi construído. Na apresentação final (Etapa 6), a equipe mapeou a evolução natural da arquitetura:"
        ],
        "bullets": [
          "Substituir o PostgreSQL local pelo AWS Redshift para maior escalabilidade.",
          "Executar o script Python no AWS Glue com orquestração via AWS Step Functions para automatizar coleta e tratamento.",
          "Explorar a camada de visualização com Amazon QuickSight.",
          "Ampliar a série histórica em uma futura versão para cobrir períodos completos."
        ]
      }
    ],
    "embedPowerBI": {
      "titulo": "Painel interativo (Power BI) — espaço reservado",
      "url": null,
      "nota": "Espaço reservado para o futuro embed sob demanda via Publish to web (Microsoft 365 E5 Developer). Enquanto a refatoração não é publicada, o arquivo original Tarefa 5.pbix segue disponível na seção de downloads abaixo."
    },
    "github": "https://github.com/camarajordan/anp-combustiveis-etl",
    "githubLabel": "Repositório do projeto →",
    "demo": null
  }
};
window.CamaraSite.syncedDownloads = {
  "combustiveis-anp": [
    {
      "href": "https://github.com/camarajordan/anp-combustiveis-etl/releases/download/v1.0.0/Etapa1-Relatorio.pdf",
      "label": "Etapa 1 — Relatório inicial",
      "fileName": "Etapa1-Relatorio.pdf",
      "kind": "Entrega da etapa",
      "size": 120259,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/anp-combustiveis-etl/releases/download/v1.0.0/Etapa2-Tratamento-de-Dados.docx",
      "label": "Etapa 2 — Desenvolvimento de aplicação para tratamento de dados",
      "fileName": "Etapa2-Tratamento-de-Dados.docx",
      "kind": "Entrega da etapa",
      "size": 129404,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/anp-combustiveis-etl/releases/download/v1.0.0/Etapa3-Tratamento-de-Dados.docx",
      "label": "Etapa 3 — Desenvolvimento de aplicação para tratamento de dados",
      "fileName": "Etapa3-Tratamento-de-Dados.docx",
      "kind": "Entrega da etapa",
      "size": 133961,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/anp-combustiveis-etl/releases/download/v1.0.0/Etapa4-Tratamento-de-Dados.docx",
      "label": "Etapa 4 — Desenvolvimento de aplicação para tratamento de dados",
      "fileName": "Etapa4-Tratamento-de-Dados.docx",
      "kind": "Entrega da etapa",
      "size": 135338,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/anp-combustiveis-etl/releases/download/v1.0.0/Etapa5-Documentacao-do-Projeto.docx",
      "label": "Etapa 5 — Documentação do projeto",
      "fileName": "Etapa5-Documentacao-do-Projeto.docx",
      "kind": "Entrega da etapa",
      "size": 106615,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/anp-combustiveis-etl/releases/download/v1.0.0/Etapa5-Tarefa5.pbix",
      "label": "Etapa 5 — Painel Power BI (Tarefa 5.pbix)",
      "fileName": "Etapa5-Tarefa5.pbix",
      "kind": "Painel Power BI",
      "size": 3040662,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/anp-combustiveis-etl/releases/download/v1.0.0/Etapa6-Apresentacao-Precos-Combustiveis.pptx",
      "label": "Etapa 6 — Apresentação final (preços de combustíveis)",
      "fileName": "Etapa6-Apresentacao-Precos-Combustiveis.pptx",
      "kind": "Apresentação final",
      "size": 6194569,
      "external": true
    }
  ]
};
