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
  },
  "olist": {
    "id": "olist",
    "archived": false,
    "caseStudy": true,
    "plate": "./assets/plates/olist.svg",
    "year": "2024/1",
    "title": "Olist — Análise de Vendas com SQL e Power BI",
    "area": "Dados & SQL",
    "stack": "SQL, MySQL na Azure, Power BI, CSV",
    "status": "Concluído",
    "equipe": "Projeto acadêmico desenvolvido em equipe; este estudo reúne artefatos coletivos.",
    "resumo": "Análise do conjunto público de e-commerce da Olist (2016 a 2018), com ingestão e padronização de oito bases CSV em MySQL na Azure e painel de duas páginas no Power BI.",
    "artigo": [
      {
        "id": "sec-abertura",
        "titulo": "1) Por que analisar vendas de um marketplace brasileiro?",
        "paragrafos": [
          "No Eixo 1 de Tecnologia em Banco de Dados na PUC Minas (2024/1), nossa equipe escolheu o conjunto público de e-commerce da Olist no Kaggle para montar uma aplicação completa de tratamento e visualização de dados. A plataforma conecta pequenos lojistas a grandes marketplaces no Brasil, e o recorte de 2016 a 2018 reúne pedidos, itens, pagamentos, logística e avaliações em um mesmo ecossistema.",
          "Trabalhamos com oito dos nove arquivos CSV disponíveis sob licença CC BY-NC-SA 4.0, deixando de fora de propósito a tabela de tradução de categorias para o inglês. Também mantivemos o escopo em um panorama macro das vendas nacionais, sem aprofundar nichos específicos como cosméticos ou eletrônicos."
        ],
        "figuras": [
          {
            "src": "./assets/olist-dashboard-original.jpeg",
            "alt": "Captura original da página Análise Geral do Power BI entregue na Etapa 6, com filtro de categoria, volume mensal de compras, vendedores ativos, tempo médio de entrega, ticket médio, formas de pagamento e mapa por estado.",
            "caption": "Visão geral da página Análise Geral entregue no Power BI (Etapa 6), reunindo volume mensal, vendedores, tempo de entrega, ticket médio, pagamentos e mapa por estado."
          }
        ]
      },
      {
        "id": "sec-ingestao",
        "titulo": "2) Da nuvem no Azure MySQL à carga manual dos oito CSVs",
        "paragrafos": [
          "Como o trabalho era em grupo, um banco local impediria que todos acessassem e modificassem as tabelas ao mesmo tempo. Provisionamos um servidor Azure Database for MySQL 8.0 (tier B1ms, 1 vCore, 2 GiB de RAM e 20 GiB de armazenamento) e conectamos as estações da equipe pelo MySQL Workbench.",
          "A primeira tentativa com o Table Data Import Wizard esbarrou em lentidão e vários erros de importação. Migramos então para scripts SQL manuais: criamos cada tabela com tipos ajustados ao conteúdo (como CHAR(32) para os identificadores de 32 caracteres em vez de VARCHAR(255)) e fizemos a carga com LOAD DATA LOCAL INFILE."
        ],
        "figurasEsquerda": [
          {
            "src": "./assets/olist-arquitetura.png",
            "alt": "Diagrama original do projeto: dados do Kaggle seguem por SQL para o servidor Azure MySQL, passam por processamento SQL e são apresentados no Power BI.",
            "caption": "Arquitetura documentada na entrega final: extração do Kaggle, carga e processamento via SQL no Azure MySQL e apresentação no Power BI."
          }
        ],
        "posEsquerda": [
          "Ao tentar declarar chaves estrangeiras durante a criação inicial, surgiram erros de referência a tabelas ainda não criadas; decidimos manter as chaves primárias na carga e deixar as chaves estrangeiras para uma etapa posterior."
        ],
        "lado": {
          "codigo": {
            "titulo": "query_captura_dados.sql (trechos)",
            "html": "<span class=\"tok-cmt\">-- Definição manual de tipos e chaves primárias</span>\n<span class=\"tok-kw\">CREATE TABLE</span> olist_orders_dataset (\n  order_id <span class=\"tok-fn\">CHAR</span>(<span class=\"tok-num\">32</span>) <span class=\"tok-kw\">PRIMARY KEY</span>,\n  customer_id <span class=\"tok-fn\">CHAR</span>(<span class=\"tok-num\">32</span>),\n  order_status <span class=\"tok-fn\">VARCHAR</span>(<span class=\"tok-num\">255</span>),\n  order_purchase_timestamp <span class=\"tok-fn\">TIMESTAMP</span>,\n  order_approved_at <span class=\"tok-fn\">TIMESTAMP</span>,\n  order_delivered_carrier_date <span class=\"tok-fn\">TIMESTAMP</span>,\n  order_delivered_customer_date <span class=\"tok-fn\">TIMESTAMP</span>,\n  order_estimated_delivery_date <span class=\"tok-fn\">TIMESTAMP</span>\n);\n\n<span class=\"tok-kw\">CREATE TABLE</span> olist_order_items_dataset (\n  order_id <span class=\"tok-fn\">CHAR</span>(<span class=\"tok-num\">32</span>),\n  order_item_id <span class=\"tok-fn\">INT</span>,\n  product_id <span class=\"tok-fn\">CHAR</span>(<span class=\"tok-num\">32</span>),\n  seller_id <span class=\"tok-fn\">CHAR</span>(<span class=\"tok-num\">32</span>),\n  shipping_limit_date <span class=\"tok-fn\">TIMESTAMP</span>,\n  price <span class=\"tok-fn\">DECIMAL</span>(<span class=\"tok-num\">10</span>,<span class=\"tok-num\">2</span>),\n  freight_value <span class=\"tok-fn\">DECIMAL</span>(<span class=\"tok-num\">10</span>,<span class=\"tok-num\">2</span>),\n  <span class=\"tok-kw\">PRIMARY KEY</span> (order_id, order_item_id)\n);\n\n<span class=\"tok-cmt\">-- Carga direta do CSV no Azure MySQL</span>\n<span class=\"tok-kw\">LOAD DATA LOCAL INFILE</span> <span class=\"tok-str\">'/caminho/local/olist_orders_dataset.csv'</span>\n<span class=\"tok-kw\">INTO TABLE</span> olist_orders_dataset\n<span class=\"tok-kw\">FIELDS TERMINATED BY</span> <span class=\"tok-str\">','</span>\n<span class=\"tok-kw\">ENCLOSED BY</span> <span class=\"tok-str\">'\"'</span>\n<span class=\"tok-kw\">LINES TERMINATED BY</span> <span class=\"tok-str\">'\\n'</span>\n<span class=\"tok-kw\">IGNORE</span> <span class=\"tok-num\">1</span> <span class=\"tok-kw\">ROWS</span>;",
            "caption": "Trechos do script SQL no repositório do projeto: definição manual de tipos e carga direta do CSV com LOAD DATA LOCAL INFILE."
          }
        }
      },
      {
        "id": "sec-padronizacao",
        "titulo": "3) Padronização das oito tabelas e tradução de colunas em SQL",
        "paragrafos": [
          "Como os arquivos publicados pela Olist no Kaggle já vieram organizados e normalizados em oito tabelas relacionadas, nossa etapa de limpeza e transformação concentrou-se em traduzir e padronizar os nomes de tabelas e colunas para português no schema olistcsv.",
          "Executamos os comandos RENAME TABLE e ALTER TABLE ... RENAME COLUMN diretamente no Azure MySQL para transformar nomes como olist_orders_dataset e olist_order_payments_dataset em Pedidos, Pagamentos_Pedidos, Itens_Pedidos, Produtos, Clientes, Vendedores, Analises_Pedidos e Geolocalizacao."
        ],
        "figurasEsquerda": [
          {
            "src": "./assets/olist-esquema-dados.png",
            "alt": "Esquema original das oito bases CSV do Kaggle com as chaves de relacionamento order_id, customer_id, product_id, seller_id e zip_code_prefix.",
            "caption": "Figura 1 do relatório final: esquema original das oito bases do Kaggle e suas chaves de relacionamento (order_id, customer_id, product_id, seller_id e zip_code_prefix)."
          }
        ],
        "lado": {
          "codigo": {
            "titulo": "Query Alter Table.sql (trechos)",
            "html": "<span class=\"tok-kw\">USE</span> olistcsv;\n\n<span class=\"tok-cmt\">-- Ajustando nome da tabela de pedidos e suas colunas</span>\n<span class=\"tok-kw\">RENAME TABLE</span> olist_orders_dataset <span class=\"tok-kw\">TO</span> Pedidos;\n\n<span class=\"tok-kw\">ALTER TABLE</span> Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> order_id <span class=\"tok-kw\">TO</span> ID_Pedido;\n<span class=\"tok-kw\">ALTER TABLE</span> Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> customer_id <span class=\"tok-kw\">TO</span> ID_Cliente;\n<span class=\"tok-kw\">ALTER TABLE</span> Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> order_status <span class=\"tok-kw\">TO</span> Status_Pedido;\n<span class=\"tok-kw\">ALTER TABLE</span> Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> order_purchase_timestamp <span class=\"tok-kw\">TO</span> Data_Hora_de_Compra_Pedido;\n<span class=\"tok-kw\">ALTER TABLE</span> Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> order_approved_at <span class=\"tok-kw\">TO</span> Data_Aprovacao_Pedido;\n<span class=\"tok-kw\">ALTER TABLE</span> Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> order_delivered_carrier_date <span class=\"tok-kw\">TO</span> Data_Entrega_Transportadora;\n<span class=\"tok-kw\">ALTER TABLE</span> Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> order_delivered_customer_date <span class=\"tok-kw\">TO</span> Data_Entrega_Cliente;\n<span class=\"tok-kw\">ALTER TABLE</span> Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> order_estimated_delivery_date <span class=\"tok-kw\">TO</span> Data_Estimada_de_Entrega_Pedido;\n\n<span class=\"tok-cmt\">-- Ajustando nome da tabela de pagamentos e suas colunas</span>\n<span class=\"tok-kw\">RENAME TABLE</span> olist_order_payments_dataset <span class=\"tok-kw\">TO</span> Pagamentos_Pedidos;\n\n<span class=\"tok-kw\">ALTER TABLE</span> Pagamentos_Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> order_id <span class=\"tok-kw\">TO</span> ID_Pedido;\n<span class=\"tok-kw\">ALTER TABLE</span> Pagamentos_Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> payment_sequential <span class=\"tok-kw\">TO</span> Pagamento_Sequencial;\n<span class=\"tok-kw\">ALTER TABLE</span> Pagamentos_Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> payment_type <span class=\"tok-kw\">TO</span> Tipo_de_Pagamento;\n<span class=\"tok-kw\">ALTER TABLE</span> Pagamentos_Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> payment_installments <span class=\"tok-kw\">TO</span> Parcelamento_de_Pagamento;\n<span class=\"tok-kw\">ALTER TABLE</span> Pagamentos_Pedidos <span class=\"tok-kw\">RENAME COLUMN</span> payment_value <span class=\"tok-kw\">TO</span> Valor_Pagamento;",
            "caption": "Trecho do script de transformação executado no MySQL para padronizar nomes de tabelas e colunas em português antes da visualização."
          }
        }
      },
      {
        "id": "sec-painel",
        "titulo": "4) Duas páginas no Power BI alimentadas por consultas SQL",
        "paragrafos": [
          "A visualização foi o primeiro contato da equipe com o Power BI. Após configurar a autenticação e instalar o MySQL Connector para acessar o servidor na Azure, optamos por gerar tabelas resumidas via consultas SQL (como QtdPedidos, QtdTipoPagamento, QtdVendedores, TempoMédioEntrega, TicketMédio, QtdStatus e Titulo_comentario_da_revisao) em vez de importar o banco bruto inteiro para o relatório.",
          "O arquivo DashboardOlistcsv.pbix organiza o painel em duas páginas (1280 x 720) conectadas por um menu lateral e um filtro por categoria de produto no topo:"
        ],
        "bullets": [
          "Análise Geral: acompanha os meses com maior volume de compras, quantidade de vendedores ativos (3.095), tempo médio de entrega (17 dias), ticket médio, formas de pagamento (cartão de crédito, boleto, voucher e cartão de débito) e mapa de vendas por estado, com destaque para São Paulo, Minas Gerais e Paraná.",
          "Feedback/Status: reúne a distribuição dos status de pedidos, o mapa regional e uma nuvem de palavras com os títulos das avaliações dos clientes, evidenciando termos recorrentes como recomendo, Ótimo, produto, bom e Excelente."
        ],
        "figuras": [
          {
            "src": "./assets/olist-dashboard-feedback.jpeg",
            "alt": "Captura original da página Feedback/Status do Power BI entregue na Etapa 6, com gráfico de barras de status dos pedidos, mapa estadual e nuvem de palavras dos títulos das avaliações dos clientes.",
            "caption": "Segunda página entregue no relatório final (Feedback/Status): barras de status de pedidos, mapa estadual e nuvem de palavras dos títulos de avaliação."
          }
        ]
      },
      {
        "id": "sec-proximos-passos",
        "titulo": "5) Próximos passos",
        "paragrafos": [
          "A entrega original de 2024/1 está preservada aqui como foi construída pela equipe. Na conclusão do relatório final, registramos caminhos naturais para evoluir o estudo:"
        ],
        "bullets": [
          "Desdobrar a visão macro em recortes micro por segmento, como cosméticos, vestuário e eletrônicos.",
          "Consolidar o modelo relacional no MySQL com chaves estrangeiras e consultas analíticas mais elaboradas.",
          "Publicar uma versão interativa do painel sobre os dados públicos da Olist via Publish to web (Microsoft 365 E5 Developer)."
        ]
      }
    ],
    "embedPowerBI": {
      "titulo": "Painel interativo (Power BI) — espaço reservado",
      "url": null,
      "nota": "Espaço reservado para o futuro embed sob demanda via Publish to web (Microsoft 365 E5 Developer). Enquanto o painel interativo não é publicado, o arquivo original t1_11703006_DashboardOlistcsv.pbix segue disponível na seção de downloads abaixo."
    },
    "github": "https://github.com/camarajordan/olist-vendas-sql-bi",
    "githubLabel": "Repositório do projeto →",
    "demo": null
  },
  "eixo2-bd": {
    "id": "eixo2-bd",
    "archived": false,
    "caseStudy": true,
    "plate": "./assets/plates/eixo2-bd.svg",
    "year": "2024/2",
    "title": "Sistema de Gestão de Vendas — Modelagem Relacional (Eixo 2)",
    "area": "Dados & SQL",
    "stack": "MySQL, SQL, DDL, DML, DBeaver, Google Colab, Python, Pandas, SQLAlchemy",
    "status": "Concluído",
    "equipe": "Projeto acadêmico desenvolvido em equipe; este estudo reúne artefatos coletivos.",
    "resumo": "Modelagem conceitual, lógica e física de um sistema de gestão de varejo em MySQL com oito tabelas, 36 requisitos funcionais, consultas SQL no DBeaver e espelhamento em Python no Google Colab.",
    "artigo": [
      {
        "id": "sec-abertura",
        "titulo": "1) Por que modelar um sistema de gestão de vendas do zero?",
        "paragrafos": [
          "No segundo eixo de Tecnologia em Banco de Dados na PUC Minas (2024/2), nossa equipe precisava projetar e implementar um banco de dados relacional do zero. Escolhemos o cenário de um pequeno comércio varejista de vestuário (SGV, Sistema de Gerência Varejista) para reunir em uma única base os cadastros que costumam ficar espalhados em planilhas: clientes, funcionários, produtos, vendas e recebíveis.",
          "A proposta conceitual menciona compras de mercadorias e contas a pagar como parte da rotina de loja, mas o banco físico entregue concentra o escopo em vendas, itens vendidos, cadastros de apoio, modalidades de pagamento e contas a receber (oito tabelas MySQL populadas com dados sintéticos)."
        ],
        "figuras": [
          {
            "src": "./assets/eixo2-modelo-relacional.jpg",
            "alt": "Diagrama do modelo de implementação relacional do SGV no DBeaver com as oito tabelas: ARECEBER, MODALIDADE, VENDAS, CLIENTES, LOCALIDADES, FUNCIONARIOS, ITENS_SAIDA e PRODUTOS.",
            "caption": "Visão geral do modelo relacional entregue na Etapa 5 (DBeaver), reunindo as oito tabelas do schema bd_pmg_arrecad."
          }
        ]
      },
      {
        "id": "sec-modelagem",
        "titulo": "2) Do minimundo e 36 requisitos às 8 tabelas no MySQL",
        "paragrafos": [
          "Partimos de um minimundo de varejo e mapeamos 36 requisitos funcionais (Q1 a Q36) divididos entre Operador, Gerente, RH e Diretoria. Cada consulta desejada ajudou a definir as oito entidades do diagrama conceitual e seus relacionamentos.",
          "Na passagem para o MySQL (engine InnoDB), LOCALIDADES passou a atender tanto CLIENTES quanto FUNCIONARIOS por meio do CEP único. A tabela VENDAS centraliza data, valores bruto, desconto e líquido, e se conecta aos itens da compra e ao controle financeiro."
        ],
        "figurasEsquerda": [
          {
            "src": "./assets/eixo2-modelo-conceitual.jpeg",
            "alt": "Diagrama Entidade Relacional (DER) conceitual do SGV com oito entidades: localidade, cliente, funcionário, venda, a receber, modalidade, itens de saída e produtos.",
            "caption": "Figura 1 do relatório final: diagrama conceitual (DER) que serviu de base para o modelo lógico e os scripts DDL."
          }
        ],
        "posEsquerda": [
          "Nos relacionamentos de detalhe, ITENS_SAIDA e ARECEBER usam chaves estrangeiras com ON UPDATE CASCADE e ON DELETE CASCADE a partir de VENDAS."
        ],
        "lado": {
          "codigo": {
            "titulo": "CRIACAO_OBJETOS_SISTEMA_VENDAS.sql (trecho)",
            "html": "<span class=\"tok-cmt\">-- bd_pmg_arrecad.ITENS_SAIDA definition</span>\n\n<span class=\"tok-kw\">CREATE</span> <span class=\"tok-kw\">TABLE</span> `ITENS_SAIDA` (\n  `ID_ITENS_SAIDA` <span class=\"tok-fn\">int</span>(<span class=\"tok-num\">11</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span> <span class=\"tok-kw\">AUTO_INCREMENT</span>,\n  `ID_PRODUTO_FK` <span class=\"tok-fn\">int</span>(<span class=\"tok-num\">11</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  `QUANTIDADE` <span class=\"tok-fn\">int</span>(<span class=\"tok-num\">11</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  `DESCONTO` <span class=\"tok-fn\">decimal</span>(<span class=\"tok-num\">10</span>,<span class=\"tok-num\">2</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  `VALOR_UNITARIO` <span class=\"tok-fn\">decimal</span>(<span class=\"tok-num\">10</span>,<span class=\"tok-num\">2</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  `VALOR_TOTAL` <span class=\"tok-fn\">decimal</span>(<span class=\"tok-num\">10</span>,<span class=\"tok-num\">2</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  `ID_VENDA` <span class=\"tok-fn\">int</span>(<span class=\"tok-num\">11</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  <span class=\"tok-kw\">PRIMARY</span> <span class=\"tok-kw\">KEY</span> (`ID_ITENS_SAIDA`),\n  <span class=\"tok-kw\">KEY</span> `ITENS_SAIDA_PRODUTOS_FK` (`ID_PRODUTO_FK`),\n  <span class=\"tok-kw\">KEY</span> `ITENS_SAIDA_VENDAS_FK` (`ID_VENDA`),\n  <span class=\"tok-kw\">CONSTRAINT</span> `ITENS_SAIDA_PRODUTOS_FK` <span class=\"tok-kw\">FOREIGN</span> <span class=\"tok-kw\">KEY</span> (`ID_PRODUTO_FK`) <span class=\"tok-kw\">REFERENCES</span> `PRODUTOS` (`ID_PRODUTO`) <span class=\"tok-kw\">ON</span> <span class=\"tok-kw\">UPDATE</span> <span class=\"tok-kw\">CASCADE</span>,\n  <span class=\"tok-kw\">CONSTRAINT</span> `ITENS_SAIDA_VENDAS_FK` <span class=\"tok-kw\">FOREIGN</span> <span class=\"tok-kw\">KEY</span> (`ID_VENDA`) <span class=\"tok-kw\">REFERENCES</span> `VENDAS` (`ID_VENDAS`) <span class=\"tok-kw\">ON</span> <span class=\"tok-kw\">DELETE</span> <span class=\"tok-kw\">CASCADE</span> <span class=\"tok-kw\">ON</span> <span class=\"tok-kw\">UPDATE</span> <span class=\"tok-kw\">CASCADE</span>\n) <span class=\"tok-kw\">ENGINE</span>=InnoDB <span class=\"tok-kw\">DEFAULT</span> <span class=\"tok-kw\">CHARSET</span>=utf8;\n\n<span class=\"tok-cmt\">-- bd_pmg_arrecad.VENDAS definition</span>\n\n<span class=\"tok-kw\">CREATE</span> <span class=\"tok-kw\">TABLE</span> `VENDAS` (\n  `ID_VENDAS` <span class=\"tok-fn\">int</span>(<span class=\"tok-num\">11</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span> <span class=\"tok-kw\">AUTO_INCREMENT</span>,\n  `DATA_VENDA` <span class=\"tok-fn\">date</span> <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  `VALOR_BRUTO` <span class=\"tok-fn\">decimal</span>(<span class=\"tok-num\">10</span>,<span class=\"tok-num\">2</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  `VALOR_DESCONTO` <span class=\"tok-fn\">decimal</span>(<span class=\"tok-num\">10</span>,<span class=\"tok-num\">2</span>) <span class=\"tok-kw\">DEFAULT</span> <span class=\"tok-kw\">NULL</span>,\n  `VALOR_LIQUIDO` <span class=\"tok-fn\">decimal</span>(<span class=\"tok-num\">10</span>,<span class=\"tok-num\">2</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  `ID_CLIENTE_FK` <span class=\"tok-fn\">int</span>(<span class=\"tok-num\">11</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  `ID_FUNCIONARIO_FK` <span class=\"tok-fn\">int</span>(<span class=\"tok-num\">11</span>) <span class=\"tok-kw\">NOT</span> <span class=\"tok-kw\">NULL</span>,\n  <span class=\"tok-kw\">PRIMARY</span> <span class=\"tok-kw\">KEY</span> (`ID_VENDAS`),\n  <span class=\"tok-kw\">KEY</span> `VENDAS_CLIENTES_FK` (`ID_CLIENTE_FK`),\n  <span class=\"tok-kw\">KEY</span> `VENDAS_FUNCIONARIOS_FK` (`ID_FUNCIONARIO_FK`),\n  <span class=\"tok-kw\">CONSTRAINT</span> `VENDAS_CLIENTES_FK` <span class=\"tok-kw\">FOREIGN</span> <span class=\"tok-kw\">KEY</span> (`ID_CLIENTE_FK`) <span class=\"tok-kw\">REFERENCES</span> `CLIENTES` (`ID_CLIENTE`) <span class=\"tok-kw\">ON</span> <span class=\"tok-kw\">UPDATE</span> <span class=\"tok-kw\">CASCADE</span>,\n  <span class=\"tok-kw\">CONSTRAINT</span> `VENDAS_FUNCIONARIOS_FK` <span class=\"tok-kw\">FOREIGN</span> <span class=\"tok-kw\">KEY</span> (`ID_FUNCIONARIO_FK`) <span class=\"tok-kw\">REFERENCES</span> `FUNCIONARIOS` (`ID_FUNCIONARIO`) <span class=\"tok-kw\">ON</span> <span class=\"tok-kw\">UPDATE</span> <span class=\"tok-kw\">CASCADE</span>\n) <span class=\"tok-kw\">ENGINE</span>=InnoDB <span class=\"tok-kw\">DEFAULT</span> <span class=\"tok-kw\">CHARSET</span>=utf8;",
            "caption": "Trecho do script DDL entregue na Etapa 4: ITENS_SAIDA e VENDAS com chaves primárias, estrangeiras e regras de cascata no MySQL."
          }
        }
      },
      {
        "id": "sec-consultas",
        "titulo": "3) Consultas SQL para acompanhar produtos, equipe e recebíveis",
        "paragrafos": [
          "Com o banco populado com dados sintéticos de loja de vestuário (camisas, bermuda, jaquetas, clientes e equipe fictícios), traduzimos os requisitos do relatório em consultas SQL executadas no DBeaver:"
        ],
        "bullets": [
          "Financeiro por modalidade: comparação entre valor vendido e valor recebido em Boleto, Cartão de Crédito e Dinheiro/Pix (Q9).",
          "Catálogo e equipe: ranking de produtos mais vendidos (Q14), total de itens por vendedor (Q19) e faturamento bruto por atendente (Q20).",
          "Rotina operacional e CRUD: subconsultas com IN para clientes por CEP e vendas a prazo, agregações de caixa e testes de INSERT, UPDATE e DELETE registrados com capturas Antes e Depois."
        ],
        "figurasEsquerda": [
          {
            "src": "./assets/eixo2-dbeaver-modalidade.png",
            "alt": "Captura original do DBeaver com a consulta de valores recebidos por modalidade e a grade de resultados: Boleto com 2.612 vendido e 0 recebido, Cartão de Crédito com 457 vendido e 457 recebido, e Dinheiro/Pix com 586 vendido e 586 recebido.",
            "caption": "Execução registrada em Querys_Etapa4.pdf (DBeaver): totais vendido e recebido por modalidade de pagamento."
          }
        ],
        "lado": {
          "codigo": {
            "titulo": "QUERYS_FUNCOES.sql (Q9 e Q14)",
            "html": "<span class=\"tok-cmt\">-- Visualizar valores recebidos por modalidade</span>\n<span class=\"tok-kw\">select</span> A.Nome <span class=\"tok-kw\">as</span> <span class=\"tok-str\">'Modalidade'</span>,\n<span class=\"tok-fn\">SUM</span>(B.VALOR) <span class=\"tok-kw\">as</span> <span class=\"tok-str\">'Vendido'</span>,\n<span class=\"tok-fn\">SUM</span>(B.VALOR_PAGO) <span class=\"tok-kw\">as</span> <span class=\"tok-str\">'Recebido'</span>\n<span class=\"tok-kw\">from</span> MODALIDADE A <span class=\"tok-kw\">inner</span> <span class=\"tok-kw\">join</span> ARECEBER B <span class=\"tok-kw\">on</span> (A.ID_MODALIDADE = B.ID_MODALIDADE)\n<span class=\"tok-kw\">GROUP</span> <span class=\"tok-kw\">by</span> A.NOME\n\n<span class=\"tok-cmt\">-- Visualizar lista de produtos mais vendidos</span>\n<span class=\"tok-kw\">SELECT</span> P.NOME_PRODUTO <span class=\"tok-kw\">AS</span> Produto, <span class=\"tok-fn\">SUM</span>(ISD.QUANTIDADE) <span class=\"tok-kw\">AS</span> Total_Vendido\n<span class=\"tok-kw\">FROM</span> ITENS_SAIDA ISD\n<span class=\"tok-kw\">JOIN</span> PRODUTOS P <span class=\"tok-kw\">ON</span> ISD.ID_PRODUTO_FK = P.ID_PRODUTO\n<span class=\"tok-kw\">GROUP</span> <span class=\"tok-kw\">BY</span> P.NOME_PRODUTO\n<span class=\"tok-kw\">ORDER</span> <span class=\"tok-kw\">BY</span> Total_Vendido <span class=\"tok-kw\">DESC</span>;",
            "caption": "Consultas SQL entregues na Etapa 4 para cruzar modalidades de pagamento com recebíveis e ranquear produtos por quantidade vendida."
          }
        }
      },
      {
        "id": "sec-colab",
        "titulo": "4) Levando o MySQL para Python e Pandas no Google Colab",
        "paragrafos": [
          "Na Etapa 5, conectamos o banco MySQL remoto (bd_pmg_arrecad) a um notebook no Google Colab usando SQLAlchemy e PyMySQL. O notebook descobria as oito tabelas pelo catálogo do banco e exportava cada uma para CSV com pd.read_sql.",
          "A partir desses DataFrames, a equipe espelhou em Python as consultas de SELECT, JOIN, GROUP BY, subconsultas e operações de INSERT, UPDATE e DELETE feitas em SQL. Ao lado está a tradução da consulta de modalidades da seção anterior com pd.merge e groupby."
        ],
        "lado": {
          "codigo": {
            "titulo": "NOTEBOOK_IMPORTAR_NO_COLAB_GRUPO4.ipynb (trechos)",
            "html": "<span class=\"tok-cmt\"># Importando as tabelas como arquivo CSV para o notebook</span>\n<span class=\"tok-kw\">for</span> table_name <span class=\"tok-kw\">in</span> table_names:\n    query = <span class=\"tok-str\">f\"SELECT * FROM {table_name}\"</span>  <span class=\"tok-cmt\"># Consulta SQL para selecionar todos os dados da tabela</span>\n    df = pd.<span class=\"tok-fn\">read_sql</span>(query, engine)  <span class=\"tok-cmt\"># Ler os dados para um DataFrame do pandas</span>\n    df.<span class=\"tok-fn\">to_csv</span>(<span class=\"tok-str\">f\"{table_name}.csv\"</span>, index=<span class=\"tok-kw\">False</span>)  <span class=\"tok-cmt\"># Salvar o DataFrame como um arquivo CSV</span>\n    <span class=\"tok-fn\">print</span>(<span class=\"tok-str\">f\"Tabela '{table_name}' salva como '{table_name}.csv'\"</span>)\n\n<span class=\"tok-cmt\"># select A.Nome as 'Modalidade', SUM(B.VALOR) as 'Vendido', SUM(B.VALOR_PAGO) as 'Recebido'</span>\n<span class=\"tok-cmt\"># from MODALIDADE A inner join ARECEBER B on (A.ID_MODALIDADE = B.ID_MODALIDADE)</span>\n<span class=\"tok-cmt\"># GROUP by A.NOME</span>\nmerged_data = pd.<span class=\"tok-fn\">merge</span>(\n    modalidade,  <span class=\"tok-cmt\"># DataFrame da tabela MODALIDADE</span>\n    aReceber,  <span class=\"tok-cmt\"># DataFrame da tabela ARECEBER</span>\n    on=<span class=\"tok-str\">\"ID_MODALIDADE\"</span>,  <span class=\"tok-cmt\"># Coluna de ligação para o JOIN</span>\n    how=<span class=\"tok-str\">\"inner\"</span>  <span class=\"tok-cmt\"># Tipo de join (INNER JOIN)</span>\n)\n\nresultado = merged_data.<span class=\"tok-fn\">groupby</span>(<span class=\"tok-str\">\"NOME\"</span>).<span class=\"tok-fn\">agg</span>(\n    Vendido=(<span class=\"tok-str\">\"VALOR\"</span>, <span class=\"tok-str\">\"sum\"</span>),  <span class=\"tok-cmt\"># Soma dos valores da coluna VALOR</span>\n    Recebido=(<span class=\"tok-str\">\"VALOR_PAGO\"</span>, <span class=\"tok-str\">\"sum\"</span>)  <span class=\"tok-cmt\"># Soma dos valores da coluna VALOR_PAGO</span>\n).<span class=\"tok-fn\">reset_index</span>()",
            "caption": "Trechos do notebook entregue na Etapa 5: extração das tabelas do MySQL para CSV e espelhamento da consulta Q9 em Pandas (credenciais de conexão omitidas na versão publicada)."
          }
        }
      },
      {
        "id": "sec-proximos-passos",
        "titulo": "5) Próximos passos",
        "paragrafos": [
          "A entrega original de 2024/2 está preservada aqui para documentar como o projeto foi construído. Na conclusão do relatório final, a equipe registrou que o trabalho abriu caminho para evoluções naturais:"
        ],
        "bullets": [
          "Expandir o modelo para cobrir compras de mercadorias, controle de estoque e contas a pagar, completando a visão inicial do SGV.",
          "Adicionar regras de integridade, views analíticas e rotinas automatizadas diretamente no MySQL.",
          "Conectar uma camada de BI sobre o banco relacional para acompanhar vendas, equipe e recebíveis fora do DBeaver."
        ]
      }
    ],
    "github": "https://github.com/camarajordan/sgv-modelagem-relacional",
    "githubLabel": "Repositório do projeto →",
    "demo": null
  },
  "energia-datalake": {
    "id": "energia-datalake",
    "archived": false,
    "caseStudy": true,
    "plate": "./assets/plates/energia-datalake.svg",
    "year": "2026/1",
    "title": "Energia & Clima — Data Lake Medalhão (AWS) + Estudo de Caso",
    "area": "Big Data Analytics & AWS",
    "stack": "Python, BigQuery, PySpark, AWS S3, AWS Glue, Amazon Athena, Apache Parquet, Power BI",
    "status": "Concluído",
    "equipe": "Projeto acadêmico desenvolvido em equipe na PUC Minas (Eixo 4, 2026/1); este estudo reúne artefatos coletivos.",
    "resumo": "Data Lake em Arquitetura Medalhão na AWS que integra nove anos de dados públicos do ONS, INMET e IBGE (2016 a 2024) em camadas Bronze, Silver e Gold até o painel no Power BI.",
    "artigo": [
      {
        "id": "sec-abertura",
        "titulo": "1) Por que cruzar clima e operação elétrica na AWS?",
        "paragrafos": [
          "No quarto eixo de Tecnologia em Banco de Dados na PUC Minas (2026/1), nossa equipe precisava construir uma arquitetura de Big Data Analytics em nuvem usando dados públicos reais. Escolhemos o setor elétrico brasileiro e colocamos o Operador Nacional do Sistema Elétrico (ONS) como cliente fictício para responder a uma pergunta prática: como o desempenho dos reservatórios, as vazões e as variáveis climáticas influenciam a geração e a demanda de energia no país?",
          "Embora o planejamento inicial citasse cinco anos (2020 a 2024), o pipeline consolidado integrou nove anos de séries públicas do ONS, INMET e IBGE (2016 a 2024). Coleta em tempo real e modelagem preditiva ficaram fora desta entrega; os modelos de previsão de carga entraram na etapa seguinte, no Eixo 5."
        ],
        "figuras": [
          {
            "src": "./assets/energia-clima-dashboard-bigdata.png",
            "alt": "Dashboard de análise integrada de energia e clima entregue na Etapa 5 com cartões de Carga Total (221,19 Mi), Temperatura Média (23,75) e Velocidade Média do Vento (1,95), filtros de data e Estado/Subsistema, série de carga e temperatura, aporte hídrico, balanço hídrico e tabela regional.",
            "caption": "Visão geral do painel entregue na Etapa 5 (Etapa 5.pbix, página Geral), conectando as camadas do Data Lake AWS ao Power BI."
          }
        ]
      },
      {
        "id": "sec-bronze-silver",
        "titulo": "2) Ingestão multi-cloud na Bronze e limpeza Lean Silver no AWS Glue",
        "paragrafos": [
          "Organizamos o bucket no Amazon S3 em camadas (bronze/, silver/ e gold/) e separamos uma pasta metadata/dicionarios/ para os dicionários oficiais das fontes. Na ingestão (bronze/ingestao.py), espelhamos cinco conjuntos Parquet do bucket público do ONS direto entre buckets S3 e trouxemos os diretórios municipais do IBGE e o inventário de estações meteorológicas.",
          "Para os microdados horários do INMET, evitamos os cabeçalhos ruidosos dos CSVs originais consumindo a tabela tratada no Google BigQuery (basedosdados.br_inmet_bdmep.microdados). Como o AWS CloudShell tem apenas 1 GB de disco local e pouca RAM, o script lê cada ano via Apache Arrow em memória (to_arrow()), grava em io.BytesIO(), envia direto ao S3 e chama gc.collect() antes do próximo ciclo."
        ],
        "figurasEsquerda": [
          {
            "src": "./assets/energia-clima-arquitetura-medalhao.png",
            "alt": "Diagrama original da Figura 1 do relatório: fontes ONS e INMET alimentando o AWS Glue, gravando nas camadas Bronze, Silver e Gold do Amazon S3, consultadas pelo Amazon Athena e exibidas no Power BI.",
            "caption": "Arquitetura do pipeline desenhada no relatório final (Figura 1, pág. 8), unindo ONS e INMET até o consumo no Power BI."
          }
        ],
        "posEsquerda": [
          "Na camada Silver, o job PySpark silver/silver_glue.py adota o conceito Lean Silver: filtra só as colunas úteis, converte vírgula decimal para ponto, transforma TIME em STRING, ajusta UTC para America/Sao_Paulo e agrega os registros horários para diários em Parquet Snappy particionado por year e month. O job bronze_to_silver rodou em 2 minutos e 18 segundos (pico de 22% de CPU e 11% de memória), seguido pelo Crawler_Silver."
        ],
        "lado": {
          "codigo": {
            "titulo": "silver/silver_glue.py (trecho)",
            "html": "<span class=\"tok-cmt\"># Constrói timestamp local a partir de data + hora (UTC)</span>\ndata_col = F.<span class=\"tok-fn\">to_date</span>(F.<span class=\"tok-fn\">col</span>(<span class=\"tok-str\">\"data\"</span>).<span class=\"tok-fn\">cast</span>(<span class=\"tok-str\">\"string\"</span>))\nhora_str = F.<span class=\"tok-fn\">regexp_replace</span>(F.<span class=\"tok-fn\">col</span>(<span class=\"tok-str\">\"hora\"</span>).<span class=\"tok-fn\">cast</span>(<span class=\"tok-str\">\"string\"</span>), <span class=\"tok-str\">r\"\\s*UTC\\s*\"</span>, <span class=\"tok-str\">\"\"</span>)\nhora_ts  = F.<span class=\"tok-fn\">to_timestamp</span>(\n    F.<span class=\"tok-fn\">concat_ws</span>(<span class=\"tok-str\">\" \"</span>, F.<span class=\"tok-fn\">date_format</span>(data_col, <span class=\"tok-str\">\"yyyy-MM-dd\"</span>), hora_str),\n    <span class=\"tok-str\">\"yyyy-MM-dd HH:mm:ss\"</span>,\n)\n\ndf = (\n    df.<span class=\"tok-fn\">withColumn</span>(<span class=\"tok-str\">\"event_timestamp_utc\"</span>, hora_ts)\n      .<span class=\"tok-fn\">withColumn</span>(<span class=\"tok-str\">\"event_timestamp_local\"</span>, F.<span class=\"tok-fn\">from_utc_timestamp</span>(<span class=\"tok-str\">\"event_timestamp_utc\"</span>, TIMEZONE))\n      .<span class=\"tok-fn\">withColumn</span>(<span class=\"tok-str\">\"event_date\"</span>, F.<span class=\"tok-fn\">to_date</span>(<span class=\"tok-str\">\"event_timestamp_local\"</span>))\n)\n\n<span class=\"tok-cmt\"># Agrega horário para diário por estação</span>\ndf = (\n    df.<span class=\"tok-fn\">filter</span>(F.<span class=\"tok-fn\">col</span>(<span class=\"tok-str\">\"event_timestamp_local\"</span>).<span class=\"tok-fn\">isNotNull</span>())\n      .<span class=\"tok-fn\">groupBy</span>(<span class=\"tok-str\">\"id_estacao\"</span>, <span class=\"tok-str\">\"event_date\"</span>)\n      .<span class=\"tok-fn\">agg</span>(\n          F.<span class=\"tok-fn\">sum</span>(<span class=\"tok-str\">\"precipitacao_total\"</span>).<span class=\"tok-fn\">alias</span>(<span class=\"tok-str\">\"precipitacao_total\"</span>),\n          F.<span class=\"tok-fn\">avg</span>(<span class=\"tok-str\">\"radiacao_global\"</span>).<span class=\"tok-fn\">alias</span>(<span class=\"tok-str\">\"radiacao_global\"</span>),\n          F.<span class=\"tok-fn\">avg</span>(<span class=\"tok-str\">\"temperatura_bulbo_hora\"</span>).<span class=\"tok-fn\">alias</span>(<span class=\"tok-str\">\"temperatura_media\"</span>),\n          F.<span class=\"tok-fn\">max</span>(<span class=\"tok-str\">\"temperatura_bulbo_hora\"</span>).<span class=\"tok-fn\">alias</span>(<span class=\"tok-str\">\"temperatura_maxima\"</span>),\n          F.<span class=\"tok-fn\">min</span>(<span class=\"tok-str\">\"temperatura_bulbo_hora\"</span>).<span class=\"tok-fn\">alias</span>(<span class=\"tok-str\">\"temperatura_minima\"</span>),\n          F.<span class=\"tok-fn\">avg</span>(<span class=\"tok-str\">\"vento_velocidade\"</span>).<span class=\"tok-fn\">alias</span>(<span class=\"tok-str\">\"vento_velocidade_media\"</span>),\n      )\n      .<span class=\"tok-fn\">withColumn</span>(<span class=\"tok-str\">\"timezone\"</span>, F.<span class=\"tok-fn\">lit</span>(TIMEZONE))\n)",
            "caption": "Trecho de process_inmet_microdados em silver/silver_glue.py: conversão de UTC para America/Sao_Paulo e agregação diária antes da escrita em Parquet Snappy."
          }
        }
      },
      {
        "id": "sec-gold-athena",
        "titulo": "3) Constelação de fatos na Gold e backfill anual no Athena",
        "paragrafos": [
          "Na camada Gold (db_energia_clima_puc), modelamos uma Constelação de Fatos no Amazon Athena com três dimensões (gold_dim_tempo, gold_dim_localizacao e gold_dim_usina), quatro fatos operacionais e climáticos (gold_fato_clima, gold_fato_geracao, gold_fato_hidrologia e gold_fato_carga) e duas tabelas analíticas avançadas: gold_fato_eficiencia_hidro e gold_bridge_clima_geracao, que pivota geração eólica, solar, hidrelétrica e térmica por estado."
        ],
        "bullets": [
          "Limite de 100 partições: como nove anos mensais somam 108 partições, o Athena recusa criar todas de uma só vez em um único CTAS.",
          "Padrão Subquery Wrapper: o script gold/backfill_carga_historica.py cria cada tabela fato com CTAS filtrado em 2016 e depois executa INSERT INTO iterativos para cada ano de 2017 a 2024.",
          "Leitura rápida: com Parquet Snappy particionado, as consultas sobre os nove anos rodaram entre 1,0 e 5,6 segundos no editor do Athena."
        ],
        "figurasEsquerda": [
          {
            "src": "./assets/energia-clima-athena-queries.png",
            "alt": "Captura do editor de consultas do Amazon Athena exibindo consultas SELECT e INSERT INTO na camada Gold concluídas entre 1,02 e 5,68 segundos.",
            "caption": "Histórico de execuções no Amazon Athena (pág. 19 do relatório): SELECTs em torno de 1 segundo e INSERT INTOs anuais em cerca de 5 segundos."
          }
        ],
        "lado": {
          "codigo": {
            "titulo": "gold/scripts/08_gold_fato_eficiencia_hidro.sql (trecho)",
            "html": "<span class=\"tok-kw\">CREATE TABLE</span> db_energia_clima_puc.gold_fato_eficiencia_hidro\n<span class=\"tok-kw\">WITH</span> (\n    format              = <span class=\"tok-str\">'PARQUET'</span>,\n    parquet_compression = <span class=\"tok-str\">'SNAPPY'</span>,\n    external_location   = <span class=\"tok-str\">'s3://projeto-puc-energia-clima-2026-v2/gold/fato_eficiencia_hidro/'</span>,\n    partitioned_by      = <span class=\"tok-fn\">ARRAY</span>[<span class=\"tok-str\">'year'</span>, <span class=\"tok-str\">'month'</span>]\n) <span class=\"tok-kw\">AS</span>\n<span class=\"tok-kw\">SELECT</span>\n    h.event_date,\n    h.nom_subsistema,\n    h.val_vazaoturbinada_total,\n    h.val_vazaoafluente_total,\n    h.val_vazaodefluente_total,\n    h.val_volumeutilcon_medio,\n    g.val_geracao_hidro_mwmed,\n    <span class=\"tok-cmt\">-- Produtividade hídrica (MWmed por m³/s turbinado)</span>\n    <span class=\"tok-kw\">CASE</span>\n        <span class=\"tok-kw\">WHEN</span> h.val_vazaoturbinada_total &gt; <span class=\"tok-num\">0</span>\n        <span class=\"tok-kw\">THEN</span> g.val_geracao_hidro_mwmed / h.val_vazaoturbinada_total\n        <span class=\"tok-kw\">ELSE NULL</span>\n    <span class=\"tok-kw\">END AS</span> eficiencia_mwmed_por_m3s,\n    h.year,\n    h.month\n<span class=\"tok-kw\">FROM</span> hidrologia_agregada h\n<span class=\"tok-kw\">LEFT JOIN</span> geracao_hidro g\n    <span class=\"tok-kw\">ON</span>  h.event_date     = g.event_date\n    <span class=\"tok-kw\">AND</span> h.nom_subsistema = g.nom_subsistema;",
            "caption": "CTAS da tabela gold_fato_eficiencia_hidro no Amazon Athena, calculando a eficiência hidrelétrica em Parquet Snappy particionado por ano e mês."
          }
        },
        "posFiguras": [
          {
            "src": "./assets/energia-clima-modelo-powerbi.png",
            "alt": "Modelo semântico Power BI com as dimensões gold_dim_tempo, gold_dim_localizacao e gold_dim_usina relacionadas aos fatos de clima, geração, hidrologia, eficiência hidrelétrica e carga.",
            "caption": "Modelo semântico da camada Gold importado no Power BI (Figura 14 do relatório), preservando a Constelação de Fatos criada no Athena."
          }
        ]
      },
      {
        "id": "sec-observabilidade-painel",
        "titulo": "4) Observabilidade, custos na nuvem e leitura no Power BI",
        "paragrafos": [
          "Acompanhamos o comportamento do Data Lake pelo Amazon CloudWatch. Ao final das cargas, o bucket S3 reunia cerca de 19.240 objetos (aproximadamente 11,06 GB) e o custo total do mês analisado foi de US$ 4,52. A maior parte da despesa ficou concentrada no AWS Glue e no CloudWatch durante a fase de desenvolvimento, enquanto S3 e Athena tiveram impacto marginal.",
          "Com a Gold pronta, conectamos o Power BI via conector ODBC do Amazon Athena (AthenaPUC). O arquivo t1_17192419_Etapa 5.pbix traz uma capa (Principal) e o painel Geral em 1280 × 720 organizado em quatro leituras diretas:"
        ],
        "bullets": [
          "Cartões e filtros no topo: Carga Total (221,19 Mi), Temperatura Média (23,75 °C) e Velocidade Média do Vento (1,95 km/h), com segmentadores de período (01/02/2016 a 30/09/2024) e Estado/Subsistema.",
          "Carga e temperatura ao longo do tempo: série anual mostrando crescimento gradual da demanda elétrica nos anos recentes com temperatura média relativamente estável.",
          "Aporte e balanço hídrico: alta do aporte hídrico entre 2021 e 2023 (pico de 60 Mi em 2023) e saldo negativo expressivo no balanço hídrico em 2022 (-2838 Mil).",
          "Tabela regional: comparação de radiação solar, vento e temperaturas mínima, média e máxima entre regiões, destacando o potencial fotovoltaico do Nordeste."
        ],
        "lado": {
          "figuras": [
            {
              "src": "./assets/energia-clima-finops-aws.png",
              "alt": "Painel de gerenciamento de custos da AWS (Figura 11) mostrando mês atual de US$ 4,52, previsão de US$ 4,54 e gráfico de barras empilhadas por serviço: Glue, S3, CloudWatch, Athena, Key Management Service e Outros.",
              "caption": "Painel de custos da AWS registrado na entrega (Figura 11, pág. 20): US$ 4,52 no mês analisado, concentrados em Glue e CloudWatch."
            }
          ]
        }
      },
      {
        "id": "sec-proximos-passos",
        "titulo": "5) Próximos passos",
        "paragrafos": [
          "A entrega original de 2026/1 está preservada aqui e a camada Gold construída neste projeto já serviu como base direta para a frente de Machine Learning do Eixo 5 (Energia & Clima: Modelagem Preditiva). Como desdobramentos naturais, mapeamos:"
        ],
        "bullets": [
          "Reaproveitar a camada Gold em novos modelos preditivos além da carga diária, incluindo geração hidrelétrica e reservatórios.",
          "Automatizar a ingestão incremental para incorporar dados posteriores a 2024 sem reprocessar todo o histórico.",
          "Publicar uma versão interativa do painel Power BI em ambiente dedicado de demonstração."
        ]
      }
    ],
    "embedPowerBI": {
      "titulo": "Painel interativo (Power BI) — espaço reservado",
      "url": null,
      "nota": "Espaço reservado para o futuro embed sob demanda via Publish to web (Microsoft 365 E5 Developer). Enquanto a publicação interativa não está ativa, os arquivos originais t1_17192419_Etapa 5.pbix, EIXO4.pbix e EIXO4.pbit seguem disponíveis na seção de downloads abaixo."
    },
    "github": "https://github.com/camarajordan/energia-clima-datalake-aws",
    "githubLabel": "Repositório do projeto →",
    "demo": null
  },
  "energia-ml": {
    "id": "energia-ml",
    "archived": false,
    "caseStudy": true,
    "plate": "./assets/plates/energia-ml.svg",
    "year": "2026/2",
    "title": "Energia & Clima — Modelagem Preditiva (ML) + Estudo de Caso",
    "area": "Machine Learning",
    "stack": "Python, scikit-learn, HistGradientBoosting, Séries Temporais, AWS Athena",
    "status": "Concluído",
    "equipe": "Projeto acadêmico desenvolvido em equipe na PUC Minas (Eixo 5, 2026/2); este estudo reúne artefatos coletivos.",
    "resumo": "Continuação do Data Lake do Eixo 4: previsão diária de carga elétrica nos quatro subsistemas do SIN com dados públicos do ONS, INMET e IBGE (2016 a 2024) e comparação entre Regressão Linear, Random Forest e Gradient Boosting.",
    "artigo": [
      {
        "id": "sec-abertura",
        "titulo": "1) Por que prever a carga elétrica diária com dados de clima?",
        "paragrafos": [
          "No quinto eixo de Tecnologia em Banco de Dados na PUC Minas (2026/2), nossa equipe deu continuidade ao Data Lake Energia & Clima construído no semestre anterior na AWS (db_energia_clima_puc, com 2,56 milhões de registros públicos de ONS, INMET e IBGE entre 2016 e 2024). A pergunta central foi prática: quanto o histórico recente, o calendário e a temperatura ajudam a prever a carga elétrica diária nos quatro subsistemas do Brasil?",
          "Como recorte de escopo, concentramos os modelos na previsão diária de demanda elétrica (val_cargaenergiamwmed, em MWmed) voltada à programação de curto prazo (D+1). A hipótese de geração hidrelétrica (H2, ligada a vazão e reservatórios) ficou fora desta frente experimental, e partimos de um baseline mensal (modelo2.py, só tendência e mês) antes de migrar para a escala diária com clima."
        ],
        "figuras": [
          {
            "src": "./assets/energia-ml-mapa-brasil.png",
            "alt": "Mapa do Brasil por subsistema elétrico em 2024: painel (a) mostra sensibilidade térmica entre 14 °C e 32 °C (+14,8% no SE/CO, +9,6% no S, +2,4% no NE e +1,8% no N) e carga média; painel (b) compara o MAPE do Gradient Boosting frente à Regressão Linear em cada subsistema.",
            "caption": "Panorama nacional em 2024 nos quatro subsistemas do SIN: sensibilidade térmica e queda do erro percentual (MAPE) com o Gradient Boosting frente à Regressão Linear."
          }
        ]
      },
      {
        "id": "sec-preparacao",
        "titulo": "2) Preparando a base diária no Athena sem vazamento temporal",
        "paragrafos": [
          "A primeira abordagem da equipe (modelo2.py) agregava a carga por mês usando apenas tendência temporal e dummies de mês. Na validação de 2023 a 2024, médias mensais apagaram ondas de calor e feriados e subestimaram a demanda recente (MAPE entre 7,09% no Sul e 16,09% no Norte). Passamos então para a granularidade diária em preparacao.py, cruzando os 13.152 registros de gold_fato_carga com 1,70 milhão de leituras do INMET no Amazon Athena.",
          "Na própria query SQL, filtramos 1.005 leituras fora da faixa plausível de sensores e mantivemos LEFT JOIN para preservar 1.084 ocorrências subsistema-dia sem estação meteorológica, sem quebrar a sequência do calendário. Em Python, adicionamos feriados nacionais e pontos facultativos (como Carnaval) e defasagens estritamente causais por subsistema, sempre olhando apenas para o passado."
        ],
        "bullets": [
          "Treino inicial de 2016 a 2022 (10.200 registros) e validação em 2023 (1.460 registros) para selecionar hiperparâmetros sem tocar em 2024.",
          "Retreinamento em 2016 a 2023 (11.660 registros com lags) para incorporar o comportamento mais recente antes da avaliação final.",
          "Teste holdout cronológico em todo o ano bissexto de 2024 (1.464 dias nos quatro subsistemas), sem embaralhamento."
        ],
        "lado": {
          "codigo": {
            "titulo": "comparacao_modelos/preparacao.py (trecho)",
            "html": "<span class=\"tok-kw\">def</span> <span class=\"tok-fn\">criar_defasagens</span>(df):\n    df = df.<span class=\"tok-fn\">sort_values</span>([<span class=\"tok-str\">\"id_subsistema\"</span>, <span class=\"tok-str\">\"event_date\"</span>]).<span class=\"tok-fn\">copy</span>()\n    g_carga = df.<span class=\"tok-fn\">groupby</span>(<span class=\"tok-str\">\"id_subsistema\"</span>)[<span class=\"tok-str\">\"val_cargaenergiamwmed\"</span>]\n    g_temp = df.<span class=\"tok-fn\">groupby</span>(<span class=\"tok-str\">\"id_subsistema\"</span>)[<span class=\"tok-str\">\"temp_media\"</span>]\n\n    df[<span class=\"tok-str\">\"carga_lag_1\"</span>] = g_carga.<span class=\"tok-fn\">shift</span>(<span class=\"tok-num\">1</span>)\n    df[<span class=\"tok-str\">\"carga_lag_7\"</span>] = g_carga.<span class=\"tok-fn\">shift</span>(<span class=\"tok-num\">7</span>)\n    df[<span class=\"tok-str\">\"carga_media_7d\"</span>] = g_carga.<span class=\"tok-fn\">transform</span>(\n        <span class=\"tok-kw\">lambda</span> s: s.<span class=\"tok-fn\">shift</span>(<span class=\"tok-num\">1</span>).<span class=\"tok-fn\">rolling</span>(<span class=\"tok-num\">7</span>, min_periods=<span class=\"tok-num\">7</span>).<span class=\"tok-fn\">mean</span>()\n    )\n    df[<span class=\"tok-str\">\"temp_media_lag_1\"</span>] = g_temp.<span class=\"tok-fn\">shift</span>(<span class=\"tok-num\">1</span>)\n    df[<span class=\"tok-str\">\"temp_media_3d\"</span>] = g_temp.<span class=\"tok-fn\">transform</span>(\n        <span class=\"tok-kw\">lambda</span> s: s.<span class=\"tok-fn\">rolling</span>(<span class=\"tok-num\">3</span>, min_periods=<span class=\"tok-num\">1</span>).<span class=\"tok-fn\">mean</span>()\n    )\n    <span class=\"tok-kw\">return</span> df.<span class=\"tok-fn\">dropna</span>(\n        subset=[<span class=\"tok-str\">\"carga_lag_1\"</span>, <span class=\"tok-str\">\"carga_lag_7\"</span>, <span class=\"tok-str\">\"carga_media_7d\"</span>]\n    ).<span class=\"tok-fn\">reset_index</span>(drop=<span class=\"tok-kw\">True</span>)\n\n<span class=\"tok-cmt\"># Divisão estritamente cronológica (modo=\"2024\")</span>\nanos = df[<span class=\"tok-str\">\"event_date\"</span>].dt.year\ntreino = df[anos &lt;= <span class=\"tok-num\">2022</span>].<span class=\"tok-fn\">copy</span>()\nvalidacao = df[anos == <span class=\"tok-num\">2023</span>].<span class=\"tok-fn\">copy</span>()\nteste = df[anos == <span class=\"tok-num\">2024</span>].<span class=\"tok-fn\">copy</span>()",
            "caption": "Defasagens causais por subsistema e corte cronológico em preparacao.py: nenhum dado futuro entra nos lags ou na busca de hiperparâmetros."
          }
        }
      },
      {
        "id": "sec-modelos",
        "titulo": "3) Comparando Regressão Linear, Random Forest e Gradient Boosting",
        "paragrafos": [
          "Como o Sudeste/Centro-Oeste consome cerca de 44,5 mil MWmed e o Norte cerca de 7,8 mil MWmed, encapsulamos o alvo em escala logarítmica com TransformedTargetRegressor (np.log e np.exp) nos modelos em árvore e na regressão com defasagens. Isso equilibra o erro relativo entre subsistemas de portes muito distintos.",
          "Sobre o mesmo teste de 2024, avaliamos cinco abordagens: Regressão Linear diária sem histórico (8,19%), regra semanal carga_lag_7 (4,48%), Random Forest com 400 árvores paralelas (3,09%), Regressão Linear log-log com defasagens (2,77%) e HistGradientBoostingRegressor (2,20%, MAE de 424,74 MWmed, RMSE de 691,18 MWmed e R² de 0,9978).",
          "O Gradient Boosting venceu nos quatro subsistemas (1,86% no NE, 1,96% no N, 1,98% no SE e 2,99% no S). Além de generalizar melhor (1,57% no treino contra 2,20% no teste, enquanto o Random Forest saltou de 1,17% para 3,09%), tratou nativamente os valores ausentes do INMET sem depender de imputação pela mediana."
        ],
        "lado": {
          "codigo": {
            "titulo": "comparacao_modelos/02_gradient_boosting.py (trecho)",
            "html": "<span class=\"tok-kw\">def</span> <span class=\"tok-fn\">com_log</span>(modelo):\n    <span class=\"tok-kw\">return</span> <span class=\"tok-fn\">TransformedTargetRegressor</span>(\n        regressor=modelo, func=np.log, inverse_func=np.exp\n    )\n\n<span class=\"tok-kw\">def</span> <span class=\"tok-fn\">gradient_boosting</span>(colunas: <span class=\"tok-fn\">list</span>[<span class=\"tok-fn\">str</span>], **params) -&gt; Pipeline:\n    cats = [c <span class=\"tok-kw\">for</span> c <span class=\"tok-kw\">in</span> colunas <span class=\"tok-kw\">if</span> c <span class=\"tok-kw\">in</span> CATEGORICAS]\n    nums = [c <span class=\"tok-kw\">for</span> c <span class=\"tok-kw\">in</span> colunas <span class=\"tok-kw\">if</span> c <span class=\"tok-kw\">not in</span> CATEGORICAS]\n    prep = <span class=\"tok-fn\">ColumnTransformer</span>(\n        [\n            (<span class=\"tok-str\">\"cat\"</span>, <span class=\"tok-fn\">OrdinalEncoder</span>(\n                handle_unknown=<span class=\"tok-str\">\"use_encoded_value\"</span>,\n                unknown_value=<span class=\"tok-num\">-1</span>,\n            ), cats),\n            (<span class=\"tok-str\">\"num\"</span>, <span class=\"tok-str\">\"passthrough\"</span>, nums),\n        ],\n        verbose_feature_names_out=<span class=\"tok-kw\">False</span>,\n    )\n    hgb = <span class=\"tok-fn\">HistGradientBoostingRegressor</span>(\n        categorical_features=<span class=\"tok-fn\">list</span>(<span class=\"tok-fn\">range</span>(<span class=\"tok-fn\">len</span>(cats))) <span class=\"tok-kw\">if</span> cats <span class=\"tok-kw\">else</span> <span class=\"tok-kw\">None</span>,\n        random_state=SEED,\n        **params,\n    )\n    <span class=\"tok-kw\">return</span> <span class=\"tok-fn\">Pipeline</span>([(<span class=\"tok-str\">\"prep\"</span>, prep), (<span class=\"tok-str\">\"reg\"</span>, <span class=\"tok-fn\">com_log</span>(hgb))])",
            "caption": "Pipeline vencedor em 02_gradient_boosting.py, selecionado em 2023 com learning_rate=0.03, max_iter=400, max_leaf_nodes=15 e min_samples_leaf=10."
          }
        },
        "posFiguras": [
          {
            "src": "./assets/energia-ml-comparacao-3d.png",
            "alt": "Comparação em 3D das superfícies aprendidas nos dias úteis de 2024 no Sudeste/Centro-Oeste: (a) plano rígido da Regressão Linear, (b) degraus do Random Forest e (c) superfície adaptativa do Gradient Boosting, com hastes verticais vermelhas indicando os resíduos.",
            "caption": "Ajuste em 3D sobre dias úteis de 2024 no Sudeste/Centro-Oeste: plano rígido da Regressão Linear, patamares do Random Forest e superfície contínua do Gradient Boosting (com destaque para o outlier pós-feriado de 08/01/2024 à direita)."
          },
          {
            "src": "./assets/energia-ml-zoom-carnaval-verao.png",
            "alt": "Zoom diário de fevereiro e março de 2024 comparando carga real do ONS com Regressão Linear, Random Forest e Gradient Boosting: no painel principal (SE) destacam-se a queda do Carnaval (10 a 14/02) e a onda de calor de março; abaixo, os quatro subsistemas.",
            "caption": "Recorte crítico de fevereiro e março de 2024: o Gradient Boosting acompanha a queda no Carnaval e as ondas de calor de março nos quatro subsistemas, enquanto a Regressão Linear sem histórico fica estagnada."
          }
        ]
      },
      {
        "id": "sec-variaveis",
        "titulo": "4) O que explica a previsão: histórico, calendário e o calor acima de 24 °C",
        "paragrafos": [
          "Para validar as hipóteses da Etapa 1 (H1, H3, H4 e H5), combinamos importância por permutação e estudo de ablação no teste de 2024. O histórico recente ancora o nível da curva, mas calendário e clima são decisivos quando o padrão sai da rotina."
        ],
        "bullets": [
          "Inércia recente (H3): embaralhar carga_lag_1 aumenta o MAPE em 19,03 pontos percentuais e carga_lag_7 em 5,33 p.p.; sem defasagens, o Gradient Boosting ainda mantém 3,79% (contra 5,41% no Random Forest e 8,19% na Regressão Linear, confirmando H4).",
          "Calendário e feriados (H3): dia_semana (+3,24 p.p.) e feriado (+0,33 p.p.) separam dias úteis, fins de semana e eventos como o Carnaval; remover esse bloco eleva o MAE em 84,5% (para 783,73 MWmed).",
          "Variáveis climáticas do INMET (H1): temp_max (+0,51 p.p.) e temp_media (+0,29 p.p.) corrigem extremos térmicos; retirar o clima faz o MAE subir 34,4% (para 570,90 MWmed) e o RMSE crescer 37,8% (para 952,18 MWmed)."
        ],
        "figuras": [
          {
            "src": "./assets/energia-ml-ablacao-receita.png",
            "alt": "Três painéis da análise de variáveis em 2024: (a) estudo de ablação em MAE (completo 425 MWmed, sem clima 571, sem calendário 784, sem lags 632), (b) importância por permutação comparando Gradient Boosting e Random Forest, e (c) decomposição aditiva real em 12/03/2024 no SE (41,36 + 3,76 + 4,09 = 49,21 mil MWmed previstos contra 49,39 reais).",
            "caption": "Estudo de ablação (H1/H3/H4), importância por permutação comparando Gradient Boosting e Random Forest (H5) e decomposição aditiva da previsão em 12/03/2024 no Sudeste."
          }
        ],
        "posParagrafos": [
          "Ao variar apenas a temperatura média nos dias úteis de 2024 e manter o restante constante, o modelo revela o comportamento não linear da refrigeração: até cerca de 22 °C a carga varia pouco, mas acima de 24 °C acelera fortemente (+14,8% no Sudeste/Centro-Oeste e +9,6% no Sul entre 14 °C e 32 °C, contra +2,4% no Nordeste e +1,8% no Norte). Na onda de calor de 12/03/2024 (31,3 °C no SE), o componente térmico somou +4,09 mil MWmed e levou a previsão a 49,21 mil MWmed frente aos 49,39 mil MWmed reais (diferença de 0,36%)."
        ],
        "posFiguras": [
          {
            "src": "./assets/energia-ml-efeito-ar-condicionado.png",
            "alt": "Quatro painéis isolando o efeito da temperatura no Sudeste em 2024: (a) amostra completa misturada, (b) estratificação entre dias úteis e fins de semana/feriados, (c) ajuste linear vs. não linear acima de 24 °C nos dias úteis e (d) curvas de resposta parcial nos quatro subsistemas (+14,8% SE, +9,6% S, +2,4% NE, +1,8% N).",
            "caption": "Isolando o efeito do calor: separar rotina semanal de dias úteis revela o disparo não linear acima de 24 °C e a diferença entre os quatro subsistemas."
          }
        ]
      },
      {
        "id": "sec-proximos-passos",
        "titulo": "5) Próximos passos",
        "paragrafos": [
          "A entrega original de 2026/2 está preservada aqui como foi publicada no repositório da equipe e apresentada na reunião geral da disciplina (os 14 slides interativos seguem recolhidos logo abaixo). A partir do diagnóstico de resíduos da Etapa 5 e do plano de otimização da Etapa 6 (Otimizacao.md), a equipe mapeou quatro frentes de evolução:"
        ],
        "bullets": [
          "Sinalizar dias úteis cuja referência de sete dias atrás foi feriado (feriado_lag_7 e carga_lag_14_util), caso observado em 08/01/2024 frente ao feriado de 01/01/2024, além de emendas de feriados.",
          "Incluir variáveis termodinâmicas como graus-dia de resfriamento acima de 24 °C (CDD_24) e de aquecimento abaixo de 18 °C (HDD_18) para refinar o ajuste no Sul e em ondas de calor consecutivas.",
          "Avaliar arquitetura híbrida (tendência linear para novos tetos estruturais somada a Gradient Boosting nos resíduos) com retreinamento em janela deslizante (walk-forward), acompanhando saltos como o do Norte em 2024.",
          "Materializar uma tabela diária limpa na camada Gold (gold_carga_clima_subsistema_diario), adicionar Feature Store temporal e monitorar drift por subsistema antes de estender os modelos para geração solar, eólica e hidrelétrica (H2)."
        ]
      }
    ],
    "apresentacao": {
      "url": "https://energiaclimapuc2026.z15.web.core.windows.net/",
      "titulo": "Apresentação interativa do projeto (14 slides)"
    },
    "github": "https://github.com/camarajordan/energia-clima-ml-previsao",
    "githubLabel": "Repositório do projeto →",
    "demo": "https://energiaclimapuc2026.z15.web.core.windows.net/"
  },
  "eixo3-bi": {
    "id": "eixo3-bi",
    "archived": false,
    "caseStudy": true,
    "plate": "./assets/plates/eixo3-bi.svg",
    "year": "2025/1",
    "title": "Grupo Petrópolis — Data Warehouse & Business Intelligence",
    "area": "BI & Dashboards",
    "stack": "Power BI, DAX, Power Query, SQL Server, Python, Pandas, Modelagem Dimensional",
    "status": "Concluído",
    "equipe": "Projeto acadêmico desenvolvido em equipe; este estudo reúne artefatos coletivos.",
    "resumo": "Data Warehouse em esquema constelação e painel Power BI para cruzar vendas e participação de mercado (Nielsen) com investimentos em mídia (Monitor) do Grupo Petrópolis.",
    "artigo": [
      {
        "id": "sec-abertura",
        "titulo": "1) Por que cruzar vendas da Nielsen com investimentos em mídia?",
        "paragrafos": [
          "No terceiro eixo de Tecnologia em Banco de Dados na PUC Minas (2025/1), nossa equipe atuou em uma disciplina extensionista voltada ao Grupo Petrópolis, com foco nas equipes de inteligência de mercado, vendas, marketing e trade (especialmente na operação de Boituva, SP). A pergunta prática era direta: como reunir vendas, participação de mercado e investimentos publicitários em um só lugar para acompanhar o retorno das ações no setor cervejeiro?",
          "O painel entregue trabalha sobre bases consolidadas do Discover (Nielsen), atualizadas até fevereiro de 2025, e do Monitor, atualizadas até janeiro de 2025, concentrando os comparativos principais em quatro fabricantes de referência (Ambev, Grupo Petrópolis, Heineken e Cervejaria Cidade Imperial). O escopo não inclui integração em tempo real via API nem custos internos de fábrica ou ERP."
        ],
        "figuras": [
          {
            "src": "./assets/petropolis-dashboard-vendas.png",
            "alt": "Página de Análise de Vendas e Participação de Mercado do Grupo Petrópolis no Power BI, com filtros por UF, família e segmento, indicadores totais, rosca de share e gráficos por fabricante, canal e ano.",
            "caption": "Visão geral da página de Vendas e Participação de Mercado entregue no Power BI, com filtros por UF, família e segmento."
          }
        ]
      },
      {
        "id": "sec-arquitetura-modelo",
        "titulo": "2) Da arquitetura de ETL ao esquema constelação",
        "paragrafos": [
          "Desenhamos a arquitetura em três camadas: coleta das bases Discover e Monitor (por exportação Excel/CSV ou automação Python), transformação em ETL com Pandas e tabelas auxiliares de DePara para padronizar nomes e o formato Mês-Ano antes da carga no SQL Server (dbProjetoBI), e camada analítica no Power BI com ajustes finais no Power Query.",
          "Durante a construção, o modelo evoluiu de uma proposta inicial de estrela única (FATO_ROI) para um esquema constelação com duas tabelas fato (FATO_NIELSEN com 154.737 linhas e FATO_MONITOR com 44.231 linhas). Separar os dois fatos evita misturar granularidades diferentes (vendas por canal versus investimentos por meio e veículo), mantendo quatro dimensões conformadas em comum: DIM_AREA, DIM_FABRICANTE, DIM_PERIODO e DIM_PRODUTO."
        ],
        "figurasEsquerda": [
          {
            "src": "./assets/petropolis-arquitetura.png",
            "alt": "Diagrama de arquitetura de BI entregue na Etapa 3 com três colunas: Coleta e Integração dos Dados, Transformação em ETL (Pandas, Power Query, SQL Server Data Mart Star Schema) e Visualização e Análise no Power BI.",
            "caption": "Arquitetura de BI entregue na Etapa 3: coleta de dados, ETL com Pandas e Power Query, Data Mart no SQL Server e visualização no Power BI."
          }
        ],
        "posEsquerda": [
          "Na Etapa 5 também incluímos a dimensão DIM_AREA para separar adequadamente o estado (UF) do recorte regional da Nielsen (Area)."
        ],
        "lado": {
          "codigo": {
            "titulo": "Power Query M (DIM_PERIODO em dbProjetoBI)",
            "html": "<span class=\"tok-kw\">let</span>\n    Fonte = Sql.<span class=\"tok-fn\">Database</span>(<span class=\"tok-str\">\"localhost\\SQLEXPRESS\"</span>, <span class=\"tok-str\">\"dbProjetoBI\"</span>),\n    dbo_DIM_PERIODO = Fonte{[Schema=<span class=\"tok-str\">\"dbo\"</span>,Item=<span class=\"tok-str\">\"DIM_PERIODO\"</span>]}[Data],\n    #<span class=\"tok-str\">\"Texto em Maiúscula\"</span> = Table.<span class=\"tok-fn\">TransformColumns</span>(dbo_DIM_PERIODO,{{<span class=\"tok-str\">\"Mes\"</span>, Text.Upper, <span class=\"tok-kw\">type</span> text}}),\n    #<span class=\"tok-str\">\"Texto em Minúscula\"</span> = Table.<span class=\"tok-fn\">TransformColumns</span>(#<span class=\"tok-str\">\"Texto em Maiúscula\"</span>,{{<span class=\"tok-str\">\"Mes\"</span>, Text.Lower, <span class=\"tok-kw\">type</span> text}}),\n    #<span class=\"tok-str\">\"Colunas Removidas\"</span> = Table.<span class=\"tok-fn\">RemoveColumns</span>(#<span class=\"tok-str\">\"Texto em Minúscula\"</span>,{<span class=\"tok-str\">\"AnoMovel\"</span>})\n<span class=\"tok-kw\">in</span>\n    #<span class=\"tok-str\">\"Colunas Removidas\"</span>",
            "caption": "Trecho real do Power Query M extraído do arquivo GrupoPetropolis_BI.pbix: conexão ao SQL Server local, padronização do mês em minúsculas e remoção da coluna AnoMovel."
          }
        },
        "posFiguras": [
          {
            "src": "./assets/petropolis-modelo-dimensional.png",
            "alt": "Diagrama do modelo dimensional constelação com as tabelas FATO_NIELSEN e FATO_MONITOR conectadas às dimensões DIM_PRODUTO, DIM_AREA, DIM_PERIODO, DIM_FABRICANTE, DIM_CANAL, DIM_CATEGORIA e DIM_INVESTIMENTO.",
            "caption": "Modelo constelação com nove tabelas e onze relacionamentos M:1 ativos integrando os fatos Nielsen e Monitor."
          }
        ]
      },
      {
        "id": "sec-vendas-investimentos",
        "titulo": "3) Vendas, participação de mercado e distribuição de investimentos",
        "paragrafos": [
          "Organizamos o relatório Power BI em quatro páginas (Home, Vendas, Investimento e Desempenho de Marca), ligadas por uma barra superior de ícones. As duas primeiras páginas analíticas compartilham os filtros de UF, Família e Segmento para guiar a leitura do resultado comercial até a alocação de mídia:"
        ],
        "bullets": [
          "Página de Vendas: reúne totais em valor e volume (litros), equilíbrio entre share de valor e share de volume, ranking dos quatro fabricantes, volume por canal e evolução anual.",
          "Página de Investimentos: destaca o total investido e o ranking entre Heineken, Ambev, Grupo Petrópolis e Cervejaria Cidade Imperial.",
          "Recorte geográfico e de mídia: apresenta o mapa regional, a curva anual de investimentos e o ranking dos onze meios cadastrados (liderados por TV Aberta, Display Desktop, TV por Assinatura, Rádio e OOH)."
        ],
        "figuras": [
          {
            "src": "./assets/petropolis-dashboard-investimentos.png",
            "alt": "Página de Desempenho de Investimentos do Grupo Petrópolis no Power BI com filtros por UF, família e segmento, cartão de investimento total, ranking por fabricante, mapa regional, curva anual e gráfico de colunas por meio.",
            "caption": "Página de Desempenho de Investimentos no Power BI: ranking por fabricante, mapa regional, curva anual e distribuição por meio."
          }
        ]
      },
      {
        "id": "sec-marcas-dax",
        "titulo": "4) Desempenho de marca e medidas DAX no Power BI",
        "paragrafos": [
          "A terceira página (Desempenho de Marca) cruza as duas tabelas fato no nível de família de produto. Além dos filtros de UF, família e segmento, ela inclui seletores próprios de Fabricante e Período (jan/24 a jan/25) para comparar a variação recente de participação e o investimento por marca."
        ],
        "bullets": [
          "Comparativo Dez/24 e Jan/25: dois rankings lado a lado mostram as Top 10 famílias pela medida shareMarca, calculada sobre o volume em litros.",
          "Evolução e retorno: colunas empilhadas acompanham o investimento mensal por família, enquanto o gráfico combinado coloca vendas em valor (VendasValor) junto ao investimento (ValorInvestido).",
          "Meio e veículo: o treemap final destaca os Top 20 veículos dentro de cada meio de comunicação."
        ],
        "lado": {
          "codigo": {
            "titulo": "DAX (GrupoPetropolis_BI.pbix)",
            "html": "<span class=\"tok-cmt\">-- Participação de volume por família de produto</span>\nshareMarca =\n<span class=\"tok-fn\">DIVIDE</span>(\n    <span class=\"tok-fn\">SUM</span>(FATO_NIELSEN[VendasLT]),\n    <span class=\"tok-fn\">CALCULATE</span>(<span class=\"tok-fn\">SUM</span>(FATO_NIELSEN[VendasLT]), <span class=\"tok-fn\">ALL</span>(DIM_PRODUTO[Familia]))\n)\n\n<span class=\"tok-cmt\">-- Rótulo dinâmico da última competência da base Nielsen</span>\nDataAtualizacaoNielsen =\n<span class=\"tok-kw\">VAR</span> PeriodosNielsen =\n    <span class=\"tok-fn\">CALCULATETABLE</span>(\n        <span class=\"tok-fn\">VALUES</span>(DIM_PERIODO[ChavePeriodo]),\n        FATO_NIELSEN\n    )\n<span class=\"tok-kw\">VAR</span> ChaveMax = <span class=\"tok-fn\">MAXX</span>(PeriodosNielsen, DIM_PERIODO[ChavePeriodo])\n<span class=\"tok-kw\">VAR</span> AnoMax = <span class=\"tok-fn\">INT</span>(ChaveMax / <span class=\"tok-num\">100</span>)\n<span class=\"tok-kw\">VAR</span> MesMax = ChaveMax - (AnoMax * <span class=\"tok-num\">100</span>)\n<span class=\"tok-kw\">RETURN</span>\n<span class=\"tok-str\">\"Números Nielsen atualizados até: \"</span> &amp; <span class=\"tok-fn\">FORMAT</span>(<span class=\"tok-fn\">DATE</span>(AnoMax, MesMax, <span class=\"tok-num\">1</span>), <span class=\"tok-str\">\"mmm-yy\"</span>)",
            "caption": "Medidas DAX reais extraídas do modelo tabular do .pbix. As variantes shareMarca_Valor e DataAtualizacaoMonitor seguem a mesma lógica."
          }
        },
        "posFiguras": [
          {
            "src": "./assets/petropolis-dashboard-marcas.png",
            "alt": "Página de Análise de Desempenho de Marca no Power BI com filtros por UF, família, segmento e fabricante, dois gráficos de barras Top 10 (Dez/24 e Jan/25), colunas empilhadas de investimento por família, gráfico combinado de vendas versus investimento e treemap por meio e veículo.",
            "caption": "Página de Análise de Desempenho de Marca: share Top 10 (Dez/24 vs. Jan/25), investimento mensal por família, retorno de vendas sobre investimento e treemap por meio e veículo."
          }
        ]
      },
      {
        "id": "sec-proximos-passos",
        "titulo": "5) Próximos passos",
        "paragrafos": [
          "A entrega original de 2025/1 está preservada aqui para documentar como o projeto foi construído. Na documentação executiva e na apresentação final, a equipe registrou os passos naturais de evolução:"
        ],
        "bullets": [
          "Automatizar a coleta recorrente da plataforma Discover (Nielsen) e da base Monitor em Python, reduzindo etapas manuais de exportação em Excel.",
          "Publicar o modelo no Power BI Service com controle de acesso por papéis (RLS) para as equipes de marketing, marcas e trade.",
          "Ampliar os indicadores temporais com médias móveis e acompanhamento contínuo de ROI por campanha e região."
        ]
      }
    ],
    "embedPowerBI": {
      "titulo": "Painel interativo (Power BI) — espaço reservado",
      "url": null,
      "nota": "Espaço reservado para o futuro embed sob demanda via Publish to web (Microsoft 365 E5 Developer). Enquanto a publicação interativa não é ativada, o arquivo original GrupoPetropolis_BI.pbix segue disponível na seção de downloads abaixo."
    },
    "github": "https://github.com/camarajordan/grupo-petropolis-dw-bi",
    "demo": null,
    "githubLabel": "Repositório do projeto →"
  },
  "eixo3-saude": {
    "id": "eixo3-saude",
    "archived": false,
    "caseStudy": true,
    "plate": "./assets/plates/eixo3-saude.svg",
    "year": "2025/2",
    "title": "Saúde — BI Operacional da UPA de Lagoa Santa",
    "area": "TI em Saúde",
    "stack": "Power BI, Power Query (M), DAX, Modelagem Dimensional (Star Schema), SharePoint",
    "status": "Concluído",
    "equipe": "Projeto acadêmico desenvolvido em equipe; este estudo reúne artefatos coletivos.",
    "resumo": "Projeto extensionista de Business Intelligence para apoiar a gestão operacional da UPA de Lagoa Santa (Hospital Lindouro Avelar), com modelagem dimensional, ETL em Power Query M e painel Power BI em duas páginas.",
    "artigo": [
      {
        "id": "sec-abertura",
        "titulo": "1) Por que levar Business Intelligence para a rotina da UPA?",
        "paragrafos": [
          "No semestre 2025/2, a disciplina extensionista da PUC Minas nos conectou à Secretaria Municipal de Saúde de Lagoa Santa. No diagnóstico inicial, vimos que os registros operacionais já existiam, mas chegavam em relatórios diários de Excel enviados pelo setor de Informação e Logística, o que dificultava acompanhar filas, picos de demanda e a priorização do Protocolo de Manchester.",
          "A proposta começou comparando duas unidades (Lagoa Santa e Mariana), mas a entrega final concentrou o ETL e o painel na UPA de Lagoa Santa (Hospital Lindouro Avelar) sobre a base de 2024 (cerca de 81 mil atendimentos). Taxa de ocupação de leitos em tempo real e controle de negativas de internação ficaram fora desta versão."
        ],
        "figuras": [
          {
            "src": "./assets/eixo3-saude-dashboard-visao-geral.png",
            "alt": "Captura original da página Visão Geral do painel Power BI da UPA de Lagoa Santa: cartões com 81 Mil atendimentos, 6,72 Mil por mês, 110 por dia e 61 min de espera média; colunas mensais; rosca por especialidade com Clínica Médica em 62,72%; e barras horizontais por classificação de risco em escala logarítmica.",
            "caption": "Visão geral do painel entregue na Etapa 7 (página Visão Geral), extraída diretamente de Etapa7.pdf (pág. 14)."
          }
        ]
      },
      {
        "id": "sec-modelagem",
        "titulo": "2) Do levantamento de requisitos ao Star Schema de atendimentos",
        "paragrafos": [
          "Na entrevista com a gestão local, mapeamos as metas da unidade (7.500 atendimentos por mês e 90% dentro dos prazos do Protocolo de Manchester) e o comportamento da demanda, que tem picos de 200 a 230 atendimentos por dia entre 06h e 09h e entre 18h e 21h.",
          "No DBDesignerWeb, começamos na Etapa 4 com um esquema enxuto em volta de fato_atendimentos (cinco dimensões). Na Etapa 5, o modelo foi adaptado às colunas reais recebidas da Secretaria, chegando ao Star Schema com f_metricas conectada a d_atendimentos, d_calendario, d_medicos, d_classificacao, d_CID e d_paciente."
        ],
        "figurasEsquerda": [
          {
            "src": "./assets/eixo3-saude-star-schema.jpg",
            "alt": "Diagrama Star Schema consolidado na Figura 4 do relatório final, com f_metricas no centro relacionada às dimensões d_classificacao, d_medicos, d_paciente, d_CID, d_calendario e d_atendimentos.",
            "caption": "Figura 4 do relatório final: modelagem Star Schema adaptada aos dados recebidos de Lagoa Santa."
          }
        ],
        "posEsquerda": [
          "O primeiro rascunho da Etapa 4 (ao lado) segue preservado na pasta de downloads e na ficha técnica do projeto."
        ],
        "lado": {
          "codigo": {
            "titulo": "DBDesignerWeb ProjetoSaude.txt (Etapa 4, trecho)",
            "html": "<span class=\"tok-cmt\">// Schema inicial modelado na Etapa 4</span>\n<span class=\"tok-kw\">dim_classificacao_risco</span> {\n  id_classificacao <span class=\"tok-fn\">int pk</span>\n  nivel <span class=\"tok-fn\">varchar</span>(<span class=\"tok-num\">20</span>)\n  cor <span class=\"tok-fn\">varchar</span>(<span class=\"tok-num\">20</span>)\n  prioridade <span class=\"tok-fn\">int</span>\n}\n\n<span class=\"tok-kw\">dim_tempo</span> {\n  id_tempo <span class=\"tok-fn\">int pk</span>\n  ano <span class=\"tok-fn\">integer</span>\n  mes <span class=\"tok-fn\">integer</span>\n  semana <span class=\"tok-fn\">integer</span>\n  dia <span class=\"tok-fn\">integer</span>\n  hora <span class=\"tok-fn\">integer</span>\n}\n\n<span class=\"tok-kw\">fato_atendimentos</span> {\n  id_tipo_atendimento <span class=\"tok-fn\">integer</span> &gt;* dim_tipo_atendimento.id_tipo_atendimento\n  id_classificacao <span class=\"tok-fn\">integer</span> &gt;* dim_classificacao_risco.id_classificacao\n  id_tempo <span class=\"tok-fn\">integer</span> &gt;* dim_tempo.id_tempo\n  id_faixa_etaria <span class=\"tok-fn\">integer</span> &gt;* dim_faixa_etaria.id_faixa_etaria\n  id_nivel_atencao <span class=\"tok-fn\">integer</span> &gt;* dim_nivel_atencao.id_nivel_atencao\n  tempo_espera_minutos <span class=\"tok-fn\">decimal</span>\n  tempo_internacao_horas <span class=\"tok-fn\">decimal</span>\n  quantidade_atendimentos <span class=\"tok-fn\">integer</span>\n  mortalidade <span class=\"tok-fn\">int</span>\n}",
            "caption": "Trecho fiel de t1_15292536_DBDesignerWeb ProjetoSaude.txt, entregue na Etapa 4."
          }
        }
      },
      {
        "id": "sec-etl",
        "titulo": "3) ETL em Power Query M: do SharePoint ao grão de diagnóstico",
        "paragrafos": [
          "As planilhas .xlsx de atendimento ficavam em uma pasta compartilhada no SharePoint da equipe. Para não consolidar arquivos na mão, escrevemos o fluxo de extração e transformação em linguagem M direto no Power Query:"
        ],
        "bullets": [
          "Extração: conexão via SharePoint.Files, filtro na pasta f_atendimentos e combinação das abas \"Planilha\" com Table.Combine.",
          "Datas e limpeza: substituição de \".\" por \"/\" nos seis campos de data e remoção de espaços e caracteres ocultos com Text.Trim e Text.Clean.",
          "CID e Manchester: expansão de múltiplos códigos CID na mesma célula em linhas separadas e divisão de CID e Protocolo Manchester em código e descrição.",
          "Privacidade: exclusão de colunas desnecessárias ou sensíveis (como nome do paciente e dados de transporte) antes do carregamento."
        ],
        "lado": {
          "codigo": {
            "titulo": "Power Query M (seção 8.3 de Etapa 6/7)",
            "html": "<span class=\"tok-kw\">let</span>\n  SiteURL = <span class=\"tok-str\">\"https://sgapucminasbr.sharepoint.com/sites/team_sga_2419_2025_2_8562101\"</span>,\n  Fonte = <span class=\"tok-fn\">SharePoint.Files</span>(SiteURL, [ApiVersion = <span class=\"tok-num\">15</span>]),\n  CaminhoPasta = <span class=\"tok-fn\">Table.SelectRows</span>(\n    Fonte,\n    <span class=\"tok-kw\">each</span> <span class=\"tok-fn\">Text.Contains</span>([Folder Path], <span class=\"tok-str\">\"f_atendimentos\"</span>)\n  ),\n  SomenteExcel = <span class=\"tok-fn\">Table.SelectRows</span>(CaminhoPasta, <span class=\"tok-kw\">each</span> <span class=\"tok-fn\">Text.EndsWith</span>([Name], <span class=\"tok-str\">\".xlsx\"</span>)),\n\n  <span class=\"tok-cmt\">// Padronização de datas e expansão de múltiplos CIDs</span>\n  #<span class=\"tok-str\">\"Valor Substituído\"</span> = <span class=\"tok-fn\">Table.ReplaceValue</span>(\n    CombinaTudo, <span class=\"tok-str\">\".\"</span>, <span class=\"tok-str\">\"/\"</span>, Replacer.ReplaceText,\n    {<span class=\"tok-str\">\"Data Senha\"</span>, <span class=\"tok-str\">\"Data Triagem\"</span>, <span class=\"tok-str\">\"Data.Nasc.\"</span>, <span class=\"tok-str\">\"Data Recepcao\"</span>, <span class=\"tok-str\">\"DataMedico\"</span>, <span class=\"tok-str\">\"Data Alta\"</span>}\n  ),\n  #<span class=\"tok-str\">\"CID Expandido\"</span> = <span class=\"tok-fn\">Table.ExpandListColumn</span>(\n    <span class=\"tok-fn\">Table.TransformColumns</span>(\n      #<span class=\"tok-str\">\"Valor Substituído\"</span>,\n      {<span class=\"tok-str\">\"CID\"</span>, <span class=\"tok-kw\">each if</span> _ <span class=\"tok-kw\">is text then</span>\n        <span class=\"tok-fn\">Text.Split</span>(<span class=\"tok-fn\">Text.Replace</span>(<span class=\"tok-fn\">Text.Replace</span>(_, <span class=\"tok-str\">\"#(lf)\"</span>, <span class=\"tok-str\">\";\"</span>), <span class=\"tok-str\">\"#(cr)\"</span>, <span class=\"tok-str\">\";\"</span>), <span class=\"tok-str\">\";\"</span>)\n        <span class=\"tok-kw\">else</span> {}, <span class=\"tok-kw\">type list</span>}\n    ), <span class=\"tok-str\">\"CID\"</span>\n  ),\n  #<span class=\"tok-str\">\"Dividir Protocolo\"</span> = <span class=\"tok-fn\">Table.SplitColumn</span>(\n    #<span class=\"tok-str\">\"Dividir CID\"</span>, <span class=\"tok-str\">\"Protocolo Manchester\"</span>,\n    <span class=\"tok-fn\">Splitter.SplitTextByEachDelimiter</span>({<span class=\"tok-str\">\" - \"</span>}, QuoteStyle.Csv, <span class=\"tok-kw\">false</span>),\n    {<span class=\"tok-str\">\"Protocolo Manchester\"</span>, <span class=\"tok-str\">\"Descricao Prot. Manchester\"</span>}\n  )",
            "caption": "Trechos transcritos da seção 8.3 de Etapa 6.pdf e Etapa7.pdf: leitura no SharePoint, ajuste de datas e separação de CID e Protocolo de Manchester."
          }
        }
      },
      {
        "id": "sec-painel",
        "titulo": "4) Duas páginas no Power BI: volume, Manchester e dispersão de espera",
        "paragrafos": [
          "O arquivo Lagoa Santa Final.pbix (1280 x 720) usa o tema SantaCasa_Distinct_Green, cores do Protocolo de Manchester, navegação lateral, três filtros dropdown (Class. de Risco, Especialidade e Médico), seletor de período e botão Limpar Filtros."
        ],
        "bullets": [
          "Visão Geral: cartões de 81 mil atendimentos, 6,72 mil/mês, 110/dia e 61 min de espera média; colunas mensais com pico em março (7.714) e vale em julho (5.418); rosca por especialidade com Clínica Médica em 62,72%; e barras horizontais em escala logarítmica para exibir 113 emergências ao lado de 52.338 casos pouco urgentes.",
          "Média Tempo: linha mensal mostrando queda de 87 min em janeiro para 49 min em outubro; barras por classificação confirmando a priorização (14 min em Muito Urgente e 17 min em Emergência contra 70 min em Pouco Urgente e 106 min em Não Urgente); e dispersão em dupla escala logarítmica para localizar outliers por médico e especialidade.",
          "Medidas e perfilamento DAX: os visuais consomem a tabela #Medidas, apoiada por consultas na DAX Query View para inspecionar nulos, média, mediana, desvio padrão e quartis de tempo de espera e de atendimento."
        ],
        "lado": {
          "codigo": {
            "titulo": "DAXQueries/Query 7.dax e Query 6.dax (PBIX)",
            "html": "<span class=\"tok-cmt\">// Query 7.dax — definição da medida principal</span>\n<span class=\"tok-kw\">DEFINE</span>\n  <span class=\"tok-kw\">MEASURE</span> <span class=\"tok-str\">'#Medidas'</span>[Média de Tempo de Espera (mm)] =\n    <span class=\"tok-fn\">AVERAGE</span>(f_metricas[TEMPO DE ESPERA (mm)])\n\n<span class=\"tok-kw\">EVALUATE</span>\n  <span class=\"tok-fn\">SUMMARIZECOLUMNS</span>(\n    <span class=\"tok-str\">\"Média de Tempo de Espera (mm)\"</span>, [Média de Tempo de Espera (mm)]\n  )\n\n<span class=\"tok-cmt\">// Query 6.dax — resumo estatístico (trecho)</span>\n<span class=\"tok-kw\">EVALUATE</span>\n  <span class=\"tok-fn\">ROW</span>(\n    <span class=\"tok-str\">\"Count\"</span>, <span class=\"tok-fn\">COUNT</span>(<span class=\"tok-str\">'f_metricas'</span>[TEMPO DE ESPERA (mm)]),\n    <span class=\"tok-str\">\"Null Count\"</span>, <span class=\"tok-fn\">COUNTROWS</span>(<span class=\"tok-str\">'f_metricas'</span>) - <span class=\"tok-fn\">COUNT</span>(<span class=\"tok-str\">'f_metricas'</span>[TEMPO DE ESPERA (mm)]),\n    <span class=\"tok-str\">\"Median\"</span>, <span class=\"tok-fn\">MEDIAN</span>(<span class=\"tok-str\">'f_metricas'</span>[TEMPO DE ESPERA (mm)]),\n    <span class=\"tok-str\">\"Mean\"</span>, <span class=\"tok-fn\">AVERAGE</span>(<span class=\"tok-str\">'f_metricas'</span>[TEMPO DE ESPERA (mm)]),\n    <span class=\"tok-str\">\"StdDev\"</span>, <span class=\"tok-fn\">STDEV.P</span>(<span class=\"tok-str\">'f_metricas'</span>[TEMPO DE ESPERA (mm)]),\n    <span class=\"tok-str\">\"P25\"</span>, <span class=\"tok-fn\">PERCENTILE.INC</span>(<span class=\"tok-str\">'f_metricas'</span>[TEMPO DE ESPERA (mm)], <span class=\"tok-num\">0.25</span>),\n    <span class=\"tok-str\">\"P75\"</span>, <span class=\"tok-fn\">PERCENTILE.INC</span>(<span class=\"tok-str\">'f_metricas'</span>[TEMPO DE ESPERA (mm)], <span class=\"tok-num\">0.75</span>)\n  )",
            "caption": "Consultas DAX extraídas diretamente de Lagoa Santa Final.pbix (pasta DAXQueries/)."
          }
        },
        "posFiguras": [
          {
            "src": "./assets/eixo3-saude-dashboard-media-tempo.png",
            "alt": "Captura original da página Média Tempo do painel Power BI da UPA de Lagoa Santa: linha mensal de espera de 87 min em janeiro a 49 min em outubro, gráfico de dispersão por médico e especialidade em dupla escala logarítmica e barras de tempo médio por classificação de risco.",
            "caption": "Página 2 do painel entregue (Média Tempo), extraída de Etapa7.pdf (pág. 14): note as linhas de referência em 60 min e 469 atendimentos na dispersão logarítmica."
          }
        ]
      },
      {
        "id": "sec-proximos-passos",
        "titulo": "5) Próximos passos",
        "paragrafos": [
          "A entrega original de 2025/2 está preservada aqui como foi construída. A partir do levantamento feito com a gestão de Lagoa Santa, a evolução natural do projeto envolve:"
        ],
        "bullets": [
          "Integrar taxa de ocupação de leitos e negativas de internação com dados de SUSFÁCIL e SISREG.",
          "Evoluir das planilhas no SharePoint para uma base estruturada (conector PostgreSQL previsto na arquitetura) com atualização agendada e perfis de acesso no Power BI Service / Microsoft Fabric.",
          "Expandir a visão comparativa para outras unidades e acompanhar continuamente a meta de 90% dos atendimentos dentro dos prazos do Protocolo de Manchester."
        ]
      }
    ],
    "embedPowerBI": {
      "titulo": "Painel interativo (Power BI) — espaço reservado",
      "url": null,
      "nota": "Espaço reservado para o futuro embed sob demanda via Publish to web (Microsoft 365 E5 Developer) com base anonimizada/sintética. O arquivo original Lagoa Santa Final.pbix segue disponível na seção de downloads abaixo."
    },
    "github": "https://github.com/camarajordan/upa-lagoa-santa-bi-saude",
    "demo": null,
    "githubLabel": "Repositório do projeto →"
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
  ],
  "olist": [
    {
      "href": "https://github.com/camarajordan/olist-vendas-sql-bi/releases/download/v1.0.0/Etapa-5-e-6.docx",
      "label": "Etapa 6 — t1_11703003_Etapa 5 e 6.docx",
      "fileName": "Etapa-5-e-6.docx",
      "kind": "Entrega da etapa",
      "size": 979276,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/olist-vendas-sql-bi/releases/download/v1.0.0/Apresentacao1.pptx",
      "label": "Etapa 6 — t1_11703004_Apresentação1.pptx",
      "fileName": "Apresentacao1.pptx",
      "kind": "Entrega da etapa",
      "size": 5711366,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/olist-vendas-sql-bi/releases/download/v1.0.0/DashboardOlistcsv.pbix",
      "label": "Etapa 6 — t1_11703006_DashboardOlistcsv.pbix",
      "fileName": "DashboardOlistcsv.pbix",
      "kind": "Entrega da etapa",
      "size": 198478,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/olist-vendas-sql-bi/releases/download/v1.0.0/Analise-de-Dados-Mercadologicos-como-Ferramenta-Organizacional.docx",
      "label": "Etapa 1 — t1_10901985_Análise de Dados Mercadológicos como Ferramenta Organizacional.docx",
      "fileName": "Analise-de-Dados-Mercadologicos-como-Ferramenta-Organizacional.docx",
      "kind": "Entrega da etapa",
      "size": 222465,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/olist-vendas-sql-bi/releases/download/v1.0.0/Analise-de-Dados-Mercadologicos-como-Ferramenta-Organizacional-1.docx",
      "label": "Etapa 1 — t2_10902039_Análise de Dados Mercadológicos como Ferramenta Organizacional-1.docx",
      "fileName": "Analise-de-Dados-Mercadologicos-como-Ferramenta-Organizacional-1.docx",
      "kind": "Entrega da etapa",
      "size": 222561,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/olist-vendas-sql-bi/releases/download/v1.0.0/Analise-de-Dados-Mercadologicos-como-Ferramenta-Organizacional-2.docx",
      "label": "Etapa 1 — t3_10902067_Análise de Dados Mercadológicos como Ferramenta Organizacional-2.docx",
      "fileName": "Analise-de-Dados-Mercadologicos-como-Ferramenta-Organizacional-2.docx",
      "kind": "Entrega da etapa",
      "size": 222542,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/olist-vendas-sql-bi/releases/download/v1.0.0/Analise-de-Dados-Mercadologicos-como-Ferramenta-Organizacional-3.docx",
      "label": "Etapa 1 — t4_10902095_Análise de Dados Mercadológicos como Ferramenta Organizacional-3.docx",
      "fileName": "Analise-de-Dados-Mercadologicos-como-Ferramenta-Organizacional-3.docx",
      "kind": "Entrega da etapa",
      "size": 222581,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/olist-vendas-sql-bi/releases/download/v1.0.0/Brazilian-E-Commerce-Public-Dataset-by-Olist.pbix",
      "label": "PBIX adicional — Brazilian E-Commerce Public Dataset by Olist.pbix",
      "fileName": "Brazilian-E-Commerce-Public-Dataset-by-Olist.pbix",
      "kind": "PBIX adicional",
      "size": 38188127,
      "external": true
    }
  ],
  "eixo2-bd": [
    {
      "href": "https://github.com/camarajordan/sgv-modelagem-relacional/releases/download/v1.0.0/Projeto-e-Desenvolvimento-de-Sistema-de-Banco-de-Dados-Relacional.pdf",
      "label": "Etapa 3 — t1_12630180_Projeto e Desenvolvimento de Sistema de Banco de Dados Relacional.pdf",
      "fileName": "Projeto-e-Desenvolvimento-de-Sistema-de-Banco-de-Dados-Relacional.pdf",
      "kind": "Entrega da etapa",
      "size": 461875,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/sgv-modelagem-relacional/releases/download/v1.0.0/Projeto-BD-SGV.pdf",
      "label": "Etapa 1 — t1_12239020_Projeto BD SGV.pdf",
      "fileName": "Projeto-BD-SGV.pdf",
      "kind": "Entrega da etapa",
      "size": 115216,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/sgv-modelagem-relacional/releases/download/v1.0.0/Projeto-e-Desenvolvimento-de-Sistema-de-Banco-de-Dados-Relacional-4.pdf",
      "label": "Etapa 2 — t1_12485562_Projeto e Desenvolvimento de Sistema de Banco de Dados Relacional-4.pdf",
      "fileName": "Projeto-e-Desenvolvimento-de-Sistema-de-Banco-de-Dados-Relacional-4.pdf",
      "kind": "Entrega da etapa",
      "size": 401740,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/sgv-modelagem-relacional/releases/download/v1.0.0/Projeto-e-Desenvolvimento-de-Sistema-de-Banco-de-Dados-Relacional_ETAPA4.docx",
      "label": "Etapa 4 — t1_12853968_Projeto e Desenvolvimento de Sistema de Banco de Dados Relacional_ETAPA4.docx",
      "fileName": "Projeto-e-Desenvolvimento-de-Sistema-de-Banco-de-Dados-Relacional_ETAPA4.docx",
      "kind": "Entrega da etapa",
      "size": 334393,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/sgv-modelagem-relacional/releases/download/v1.0.0/CRIACAO_OBJETOS_SISTEMA_VENDAS.sql",
      "label": "Etapa 4 — t1_12853969_CRIACAO_OBJETOS_SISTEMA_VENDAS.sql",
      "fileName": "CRIACAO_OBJETOS_SISTEMA_VENDAS.sql",
      "kind": "Entrega da etapa",
      "size": 4696,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/sgv-modelagem-relacional/releases/download/v1.0.0/POPULACAO_BANCO_SISTEMA-VENDAS.sql",
      "label": "Etapa 4 — t1_12853970_POPULACAO_BANCO_SISTEMA-VENDAS.sql",
      "fileName": "POPULACAO_BANCO_SISTEMA-VENDAS.sql",
      "kind": "Entrega da etapa",
      "size": 4956,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/sgv-modelagem-relacional/releases/download/v1.0.0/QUERYS_FUNCOES.sql",
      "label": "Etapa 4 — t1_12853971_QUERYS_FUNCOES.sql",
      "fileName": "QUERYS_FUNCOES.sql",
      "kind": "Entrega da etapa",
      "size": 5258,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/sgv-modelagem-relacional/releases/download/v1.0.0/NOTEBOOK_IMPORTAR_NO_COLAB_GRUPO4-para-inspecao.ipynb",
      "label": "Notebook para inspeção — t1_13022220_NOTEBOOK_IMPORTAR_NO_COLAB_GRUPO4-para-inspecao.ipynb",
      "fileName": "NOTEBOOK_IMPORTAR_NO_COLAB_GRUPO4-para-inspecao.ipynb",
      "kind": "Notebook redigido",
      "size": 24225,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/sgv-modelagem-relacional/releases/download/v1.0.0/Projeto-e-Desenvolvimento-de-Sistema-de-Banco-de-Dados-Relacional_FINAL.pdf",
      "label": "Etapa 5 — t1_13022222_Projeto e Desenvolvimento de Sistema de Banco de Dados Relacional_FINAL.pdf",
      "fileName": "Projeto-e-Desenvolvimento-de-Sistema-de-Banco-de-Dados-Relacional_FINAL.pdf",
      "kind": "Entrega da etapa",
      "size": 581219,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/sgv-modelagem-relacional/releases/download/v1.0.0/Querys_Etapa4.pdf",
      "label": "Etapa 5 — t1_13022225_Querys_Etapa4.pdf",
      "fileName": "Querys_Etapa4.pdf",
      "kind": "Entrega da etapa",
      "size": 851277,
      "external": true
    }
  ],
  "energia-datalake": [
    {
      "href": "https://github.com/camarajordan/energia-clima-datalake-aws/releases/download/v1.0.0/Analise-Integrada-de-Dados-Climaticos-e-Eletricos-Utilizando-Big-Data-Analytics.pdf",
      "label": "Etapa 3 — t1_16777591_Análise Integrada de Dados Climáticos e Elétricos Utilizando Big Data Analytics.pdf",
      "fileName": "Analise-Integrada-de-Dados-Climaticos-e-Eletricos-Utilizando-Big-Data-Analytics.pdf",
      "kind": "Entrega da etapa",
      "size": 989490,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/energia-clima-datalake-aws/releases/download/v1.0.0/Analise-Integrada-de-Dados-Climaticos-e-Eletricos-Utilizando-Big-Data-Analytics-3.pdf",
      "label": "Etapa 4 — t1_17004422_Análise Integrada de Dados Climáticos e Elétricos Utilizando Big Data Analytics (3).pdf",
      "fileName": "Analise-Integrada-de-Dados-Climaticos-e-Eletricos-Utilizando-Big-Data-Analytics-3.pdf",
      "kind": "Entrega da etapa",
      "size": 1193159,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/energia-clima-datalake-aws/releases/download/v1.0.0/Analise-Integrada-de-Dados-Climaticos-e-Eletricos-Utilizando-Big-Data-Analytics-2.pdf",
      "label": "Etapa 5 — t1_17192416_Análise Integrada de Dados Climáticos e Elétricos Utilizando Big Data Analytics.pdf",
      "fileName": "Analise-Integrada-de-Dados-Climaticos-e-Eletricos-Utilizando-Big-Data-Analytics-2.pdf",
      "kind": "Entrega da etapa",
      "size": 3416050,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/energia-clima-datalake-aws/releases/download/v1.0.0/Etapa-5.pbix",
      "label": "Etapa 5 — t1_17192419_Etapa 5.pbix",
      "fileName": "Etapa-5.pbix",
      "kind": "Entrega da etapa",
      "size": 76488852,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/energia-clima-datalake-aws/releases/download/v1.0.0/EIXO4.pbix",
      "label": "PBIX adicional — EIXO4.pbix",
      "fileName": "EIXO4.pbix",
      "kind": "PBIX/PBIT adicional",
      "size": 67609318,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/energia-clima-datalake-aws/releases/download/v1.0.0/EIXO4.pbit",
      "label": "Template Power BI — EIXO4.pbit",
      "fileName": "EIXO4.pbit",
      "kind": "PBIX/PBIT adicional",
      "size": 22837,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/projeto-puc-energia-clima-2026/archive/refs/heads/main.zip",
      "label": "Código-fonte completo — repositório do Eixo 4",
      "fileName": "projeto-puc-energia-clima-2026-main.zip",
      "kind": "ZIP do GitHub",
      "size": null,
      "external": true
    }
  ],
  "energia-ml": [
    {
      "href": "https://github.com/camarajordan/energia-clima-ml-previsao/releases/download/v1.0.0/websnappr20260824-819869-w9sbmg.png",
      "label": "Etapa 1 — t1_17817691_websnappr20260824-819869-w9sbmg.png",
      "fileName": "websnappr20260824-819869-w9sbmg.png",
      "kind": "Entrega da etapa",
      "size": 524178,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/projeto-puc-energia-clima-2026/archive/refs/heads/main.zip",
      "label": "Código-fonte do Data Lake — ZIP do GitHub",
      "fileName": "projeto-puc-energia-clima-2026-main.zip",
      "kind": "ZIP do GitHub",
      "size": null,
      "external": true
    },
    {
      "href": "https://github.com/Tecnologia-em-Banco-de-Dados-PUC-Minas/eixo5_equipe2_20262/archive/refs/heads/main.zip",
      "label": "Código e artefatos da equipe — ZIP do GitHub",
      "fileName": "eixo5_equipe2_20262-main.zip",
      "kind": "ZIP do GitHub",
      "size": null,
      "external": true
    }
  ],
  "eixo3-bi": [
    {
      "href": "https://github.com/camarajordan/grupo-petropolis-dw-bi/releases/download/v1.0.0/Grupo-Petropolis---Estrategias-de-Maximizacao-2.docx",
      "label": "Etapa 5 — t1_14154584_Grupo Petrópolis - Estratégias de Maximização-2.docx",
      "fileName": "Grupo-Petropolis---Estrategias-de-Maximizacao-2.docx",
      "kind": "Entrega da etapa",
      "size": 213087,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/grupo-petropolis-dw-bi/releases/download/v1.0.0/Grupo-Petropolis---Estrategias-de-Maximizacao-1.docx",
      "label": "Etapa 6 — t1_14319500_Grupo Petrópolis - Estratégias de Maximização (1).docx",
      "fileName": "Grupo-Petropolis---Estrategias-de-Maximizacao-1.docx",
      "kind": "Entrega da etapa",
      "size": 243260,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/grupo-petropolis-dw-bi/releases/download/v1.0.0/GrupoPetropolis_BI.pbix",
      "label": "Etapa 6 — t1_14319501_GrupoPetropolis_BI.pbix",
      "fileName": "GrupoPetropolis_BI.pbix",
      "kind": "Entrega da etapa",
      "size": 3001853,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/grupo-petropolis-dw-bi/releases/download/v1.0.0/BI-Fabricante-de-Bebidas-GP.pptx",
      "label": "Etapa 7 — t1_14399608_BI Fabricante de Bebidas GP.pptx",
      "fileName": "BI-Fabricante-de-Bebidas-GP.pptx",
      "kind": "Entrega da etapa",
      "size": 2153215,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/grupo-petropolis-dw-bi/releases/download/v1.0.0/TemplateProjetoExtensao.docx",
      "label": "Etapa 7 — t1_14399609_TemplateProjetoExtensão.docx",
      "fileName": "TemplateProjetoExtensao.docx",
      "kind": "Entrega da etapa",
      "size": 51534,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/grupo-petropolis-dw-bi/releases/download/v1.0.0/Grupo-Petropolis---Analise-Estrategica-de-Vendas-2.docx",
      "label": "Etapa 3 — t1_13764289_Grupo Petrópolis - Análise Estratégica de Vendas-2.docx",
      "fileName": "Grupo-Petropolis---Analise-Estrategica-de-Vendas-2.docx",
      "kind": "Entrega da etapa",
      "size": 270856,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/grupo-petropolis-dw-bi/releases/download/v1.0.0/ArquiteturaBI.atualizado.png",
      "label": "Etapa 3 — t1_13764290_ArquiteturaBI.atualizado.png",
      "fileName": "ArquiteturaBI.atualizado.png",
      "kind": "Entrega da etapa",
      "size": 301571,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/grupo-petropolis-dw-bi/releases/download/v1.0.0/Grupo-Petropolis---Estrategias-de-Maximizacao.docx",
      "label": "Etapa 3 — t2_13764799_Grupo Petrópolis - Estratégias de Maximização.docx",
      "fileName": "Grupo-Petropolis---Estrategias-de-Maximizacao.docx",
      "kind": "Entrega da etapa",
      "size": 271605,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/grupo-petropolis-dw-bi/releases/download/v1.0.0/ArquiteturaBI.jpeg",
      "label": "Etapa 3 — t2_13764800_ArquiteturaBI.jpeg",
      "fileName": "ArquiteturaBI.jpeg",
      "kind": "Entrega da etapa",
      "size": 97870,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/grupo-petropolis-dw-bi/releases/download/v1.0.0/Grupo-Petropolis---Estrategias-de-Maximizacao-1-2.docx",
      "label": "Etapa 4 — t1_13878709_Grupo Petrópolis - Estratégias de Maximização-1.docx",
      "fileName": "Grupo-Petropolis---Estrategias-de-Maximizacao-1-2.docx",
      "kind": "Entrega da etapa",
      "size": 276524,
      "external": true
    }
  ],
  "eixo3-saude": [
    {
      "href": "https://github.com/camarajordan/upa-lagoa-santa-bi-saude/releases/download/v1.0.0/Etapa-2-grupo-20h.docx",
      "label": "Etapa 2 — t1_15044467_Etapa 2 grupo 20h.docx",
      "fileName": "Etapa-2-grupo-20h.docx",
      "kind": "Entrega da etapa",
      "size": 58689,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/upa-lagoa-santa-bi-saude/releases/download/v1.0.0/Etapa-5.docx",
      "label": "Etapa 5 — t1_15485221_Etapa 5.docx",
      "fileName": "Etapa-5.docx",
      "kind": "Entrega da etapa",
      "size": 1165157,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/upa-lagoa-santa-bi-saude/releases/download/v1.0.0/Etapa-6.pdf",
      "label": "Etapa 6 — t1_15588706_Etapa 6.pdf",
      "fileName": "Etapa-6.pdf",
      "kind": "Entrega da etapa",
      "size": 689223,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/upa-lagoa-santa-bi-saude/releases/download/v1.0.0/Lagoa-Santa-Final.pbix",
      "label": "Etapa 6 — t1_15588709_Lagoa Santa Final.pbix",
      "fileName": "Lagoa-Santa-Final.pbix",
      "kind": "Entrega da etapa",
      "size": 38901774,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/upa-lagoa-santa-bi-saude/releases/download/v1.0.0/Etapa7.pdf",
      "label": "Etapa 7 — t1_15733549_Etapa7.pdf",
      "fileName": "Etapa7.pdf",
      "kind": "Entrega da etapa",
      "size": 1073278,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/upa-lagoa-santa-bi-saude/releases/download/v1.0.0/ETAPA-1-Grupo-20H.docx",
      "label": "Etapa 1 — t1_14935665_ETAPA 1, Grupo 20H.docx",
      "fileName": "ETAPA-1-Grupo-20H.docx",
      "kind": "Entrega da etapa",
      "size": 43615,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/upa-lagoa-santa-bi-saude/releases/download/v1.0.0/Convite_para_parceria.pdf",
      "label": "Etapa 1 — t1_14935666_Convite_para_parceria.pdf",
      "fileName": "Convite_para_parceria.pdf",
      "kind": "Entrega da etapa",
      "size": 104891,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/upa-lagoa-santa-bi-saude/releases/download/v1.0.0/Etapa4.docx",
      "label": "Etapa 4 — t1_15292535_Etapa4.docx",
      "fileName": "Etapa4.docx",
      "kind": "Entrega da etapa",
      "size": 543574,
      "external": true
    },
    {
      "href": "https://github.com/camarajordan/upa-lagoa-santa-bi-saude/releases/download/v1.0.0/DBDesignerWeb-ProjetoSaude.txt",
      "label": "Etapa 4 — t1_15292536_DBDesignerWeb ProjetoSaude.txt",
      "fileName": "DBDesignerWeb-ProjetoSaude.txt",
      "kind": "Entrega da etapa",
      "size": 993,
      "external": true
    }
  ]
};
