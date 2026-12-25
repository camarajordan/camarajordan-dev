(function () {
  'use strict';

  const site = window.CamaraSite = window.CamaraSite || {};

        const projects = [
        {
          id: 'energia-datalake',
          archived: false,
          caseStudy: true,
          year: '2026/1',
          title: 'Energia & Clima — Data Lake Medalhão (AWS) + Estudo de Caso',
          area: 'Big Data Analytics & AWS',
          stack: 'Python, BigQuery, PySpark, AWS S3, AWS Glue, Amazon Athena, Apache Parquet',
          status: 'Concluído',
          resumo: 'Data Lake acadêmico na AWS que integra dados públicos do ONS, INMET e IBGE em camadas Bronze, Silver e Gold para análise do sistema elétrico brasileiro.',
          problema: 'Integrar nove anos de dados de carga, geração, hidrologia e clima, vindos de fontes com formatos e granularidades diferentes, dentro dos limites do ambiente acadêmico em nuvem.',
          raciocinio: 'A leitura em fluxo, em memória, do BigQuery para o S3 reduz a dependência de disco local; a curadoria em Parquet particionado concentra as consultas analíticas na camada Gold.',
          processo: [
            'Cópia direta dos dados do ONS para S3 e leitura em fluxo dos dados climáticos do INMET via BigQuery para a camada Bronze; inclusão da dimensão geográfica do IBGE.',
            'Transformação com PySpark no AWS Glue: padronização de tipos e fuso horário, agregação climática diária e escrita em Parquet particionado na Silver.',
            'Construção do modelo dimensional Gold no Athena com backfill histórico e cargas iterativas.'
          ],
          entregas: 'Camada analítica Gold com dimensões e fatos de clima, carga, geração, hidrologia e eficiência hidrelétrica, reutilizada na etapa de modelagem preditiva.',
          evidencias: [
            {
              src: './assets/energia-clima-modelo-powerbi.png',
              alt: 'Modelo semântico Power BI com dimensões de tempo, localização e usina relacionadas aos fatos de clima, carga, geração, hidrologia e eficiência hidrelétrica.',
              caption: '01 — Modelo analítico Gold apresentado na entrega do projeto.'
            },
            {
              src: './assets/energia-clima-dashboard-bigdata.png',
              alt: 'Dashboard de análise integrada de energia e clima com filtros de período e subsistema, indicadores de carga, temperatura e vento, além de gráficos de vazão e balanço hídrico.',
              caption: '02 — Dashboard Power BI entregue para explorar as relações entre clima e operação elétrica.'
            }
          ],
          github: 'https://github.com/camarajordan/projeto-puc-energia-clima-2026',
          demo: null
        },
        {
          id: 'energia-ml',
          archived: false,
          caseStudy: true,
          year: '2026/2',
          title: 'Energia & Clima — Modelagem Preditiva (ML) + Estudo de Caso',
          area: 'Machine Learning',
          stack: 'Python, scikit-learn, HistGradientBoosting, Séries Temporais, AWS Athena',
          status: 'Concluído',
          equipe: 'Projeto acadêmico desenvolvido em equipe; esta página reúne artefatos coletivos sem atribuir autoria individual a cada etapa.',
          resumo: 'Continuação da arquitetura do Eixo 4: análise preditiva de carga diária nos quatro subsistemas elétricos, integrando dados públicos do ONS, INMET e IBGE de 2016 a 2024.',
          problema: 'Avaliar quanto histórico recente, calendário e variáveis meteorológicas contribuem para previsões de carga sem vazamento temporal.',
          raciocinio: 'Separar treino e teste cronologicamente evita vazamento temporal; comparar modelos com e sem defasagens ajuda a distinguir o peso do histórico recente e do clima.',
          processo: [
            'Consumo da camada Gold do Data Lake, com séries diárias de carga do ONS e variáveis climáticas do INMET.',
            'Engenharia de atributos de calendário, clima e defasagens; comparação entre regressão linear, Random Forest e Gradient Boosting.',
            'Ajuste e retreino até 2023, com teste cronológico em 2024, análise de resíduos e ablação de grupos de variáveis.'
          ],
          entregas: 'No teste de 2024 (1.464 dias), o Gradient Boosting obteve MAPE de 2,20%, ante 4,48% da referência semanal. Os gráficos mostram o erro, a previsão por subsistema e os efeitos das variáveis.',
          evidencias: [
            {
              src: './assets/energia-clima-comparacao-modelos.png',
              alt: 'Gráfico de barras compara cinco modelos no teste de 2024; Gradient Boosting tem menor MAPE, de 2,20%, contra 4,48% da referência semanal.',
              caption: '01 — Comparação do erro percentual médio no período de teste de 2024.'
            },
            {
              src: './assets/energia-clima-gradient-boosting-2024.png',
              alt: 'Quatro gráficos de séries temporais com carga elétrica real e prevista pelo Gradient Boosting nos subsistemas SE, S, NE e N ao longo de 2024.',
              caption: '02 — Carga real e prevista nos quatro subsistemas durante 2024.'
            },
            {
              src: './assets/energia-clima-importancia-variaveis.png',
              alt: 'Gráfico de importância das variáveis: carga do dia anterior e carga de sete dias antes são as mais relevantes; temperatura também contribui.',
              caption: '03 — Importância por permutação: variação do MAPE ao embaralhar cada variável.'
            },
            {
              src: './assets/energia-clima-resposta-temperatura.png',
              alt: 'Curvas do Gradient Boosting mostram aumento não linear da carga prevista conforme a temperatura média aumenta nos quatro subsistemas.',
              caption: '04 — Resposta aprendida pelo modelo à temperatura média em cada subsistema.'
            }
          ],
          apresentacao: {
            url: 'https://energiaclimapuc2026.z15.web.core.windows.net/',
            titulo: 'Apresentação interativa do projeto — 14 slides'
          },
          github: 'https://github.com/Tecnologia-em-Banco-de-Dados-PUC-Minas/eixo5_equipe2_20262',
          githubLabel: 'Repositório da equipe →',
          demo: 'https://energiaclimapuc2026.z15.web.core.windows.net/'
        },
        {
          id: 'eixo3-bi',
          archived: false,
          caseStudy: true,
          year: '2025/1',
          title: 'Grupo Petrópolis — Data Warehouse & Business Intelligence',
          area: 'BI & Dashboards',
          stack: 'Power BI, Modelagem Dimensional (Constelação), ETL',
          status: 'Concluído',
          equipe: 'Projeto acadêmico desenvolvido em equipe; este estudo apresenta artefatos coletivos.',
          resumo: 'Data Warehouse e dashboards para analisar vendas, participação de mercado, investimentos em mídia e desempenho de marcas do Grupo Petrópolis.',
          problema: 'Relacionar os recortes de vendas e participação de mercado com os investimentos por fabricante, período, área e meio de comunicação.',
          raciocinio: 'Separar os fatos Nielsen e Monitor, conectados por dimensões de análise, permite comparar resultados sem misturar as granularidades das fontes.',
          processo: [
            'Modelagem dimensional com FATO_NIELSEN e FATO_MONITOR e dimensões de produto, área, período, fabricante, canal, categoria e investimento.',
            'Integração e preparação das fontes de vendas/participação de mercado Nielsen e investimentos Monitor.',
            'Construção do relatório Power BI com páginas de vendas, investimentos e desempenho de marca.'
          ],
          entregas: 'PBIX com página inicial e três páginas analíticas: vendas e participação de mercado, investimentos e desempenho de marca.',
          evidencias: [
            {
              src: './assets/petropolis-modelo-dimensional.png',
              alt: 'Diagrama do modelo dimensional com as tabelas FATO_NIELSEN e FATO_MONITOR relacionadas às dimensões de produto, área, período, fabricante, canal, categoria e investimento.',
              caption: '01 — Modelo dimensional entregue para integrar os fatos Nielsen e Monitor.'
            },
            {
              src: './assets/petropolis-dashboard-vendas.png',
              alt: 'Página de vendas do dashboard Grupo Petrópolis com filtros por UF, família e segmento, indicadores de vendas e participação por fabricante e canal.',
              caption: '02 — Vendas e participação de mercado por fabricante e canal.'
            },
            {
              src: './assets/petropolis-dashboard-investimentos.png',
              alt: 'Página de investimentos do dashboard Grupo Petrópolis com filtros por UF, família e segmento, mapa regional e séries de investimento ao longo do tempo.',
              caption: '03 — Investimentos por fabricante, período, região e meio.'
            },
            {
              src: './assets/petropolis-dashboard-marcas.png',
              alt: 'Página de desempenho de marca do dashboard Grupo Petrópolis com filtros por UF, família, segmento e fabricante e métricas de participação e retorno.',
              caption: '04 — Desempenho de marcas e relação entre vendas e investimento.'
            }
          ],
          github: null,
          demo: null
        },
        {
          id: 'eixo3-saude',
          archived: false,
          caseStudy: true,
          year: '2025/2',
          title: 'Saúde — BI Operacional da UPA de Lagoa Santa',
          area: 'TI em Saúde',
          stack: 'Power BI, Indicadores Operacionais, Análise de Processos',
          status: 'Concluído',
          equipe: 'Projeto acadêmico desenvolvido em equipe; este estudo apresenta artefatos coletivos.',
          resumo: 'Projeto de Business Intelligence para apoiar a gestão operacional de uma UPA em Lagoa Santa. A proposta inicial considerava duas unidades; a entrega final concentra o painel em uma.',
          problema: 'A fragmentação dos registros operacionais dificultava acompanhar indicadores como reincidência e tempo entre triagem e atendimento.',
          raciocinio: 'O modelo documentado organiza atendimentos em uma tabela fato e dimensões de risco, tempo, faixa etária, tipo de atendimento e nível de atenção, permitindo recortes operacionais sem substituir a avaliação assistencial.',
          processo: [
            'Diagnóstico extensionista e levantamento de necessidades operacionais; a proposta comparativa foi reduzida a uma unidade na entrega final.',
            'Modelagem dimensional com uma fato de atendimentos e dimensões de classificação de risco, tempo, faixa etária, tipo de atendimento e nível de atenção.',
            'Construção de relatório Power BI com as páginas Visão Geral e Média Tempo.'
          ],
          entregas: 'PBIX com duas páginas de acompanhamento operacional e modelo dimensional documentado.',
          evidencias: [
            {
              src: './assets/eixo3-saude-modelo-dimensional.png',
              alt: 'Diagrama dimensional do projeto de saúde: fato de atendimentos relacionada às dimensões de classificação de risco, tempo, faixa etária, tipo de atendimento e nível de atenção.',
              caption: '01 — Modelo dimensional documentado na etapa de modelagem.'
            }
          ],
          github: null,
          demo: null
        },
        {
          id: 'olist',
          archived: false,
          caseStudy: true,
          year: '2024/1',
          title: 'Olist — Análise de Vendas com SQL e Power BI',
          area: 'Dados & SQL',
          stack: 'SQL, MySQL na Azure, Power BI, CSV',
          status: 'Concluído',
          equipe: 'Projeto acadêmico desenvolvido em equipe; este estudo apresenta artefatos coletivos.',
          resumo: 'Análise do conjunto público de e-commerce da Olist (2016–2018), com carga e transformação de oito bases CSV em MySQL na Azure e dashboards no Power BI.',
          problema: 'Organizar tabelas relacionadas de pedidos, itens, pagamentos, produtos, clientes, vendedores e avaliações para explorar vendas, pagamentos e logística.',
          raciocinio: 'A tentativa de importação automática apresentou demora e erros; a equipe passou a definir o esquema e carregar as bases com SQL. Na revisão do PBIX, a contagem de pedidos entregues aparece como 108.070, acima das 99.441 linhas do CSV de pedidos. A página evita tratar esse agregado como validado.',
          processo: [
            'Definição do esquema relacional e criação de oito tabelas a partir dos CSVs públicos do Kaggle.',
            'Carga no MySQL hospedado na Azure e renomeação de tabelas e colunas com comandos SQL.',
            'Conexão do Power BI ao banco e criação de duas páginas: Análise Geral e Feedback/Status.'
          ],
          entregas: 'Documentação do projeto, scripts SQL de captura e transformação e relatório Power BI com duas páginas. A distribuição de status exibida abaixo foi recontada diretamente no CSV original, preservando o grão de um registro por pedido.',
          evidencias: [
            {
              src: './assets/olist-arquitetura.png',
              alt: 'Diagrama original do projeto: dados do Kaggle seguem por SQL para o MySQL na Azure, passam por processamento SQL e são apresentados no Power BI.',
              caption: '01 — Arquitetura descrita na entrega final.'
            },
            {
              src: './assets/olist-dashboard-original.jpeg',
              alt: 'Captura original da página Análise Geral do Power BI, com filtros de categoria, indicadores, pagamentos e estados.',
              caption: '02 — Painel entregue; seus agregados não são tratados como métricas auditadas.'
            },
            {
              src: './assets/olist-status-pedidos.svg',
              alt: 'Distribuição dos 99.441 pedidos do CSV original por status: 96.478 entregues, 1.107 enviados, 625 cancelados, 609 indisponíveis, 314 faturados, 301 em processamento, cinco criados e dois aprovados.',
              caption: '03 — Contagem recalculada sobre o arquivo de pedidos, sem multiplicação por itens ou pagamentos.'
            }
          ],
          github: 'https://github.com/camarajordan/tratamento-de-dados-olist',
          demo: null
        },
        {
          id: 'eixo2-bd',
          archived: false,
          caseStudy: true,
          year: '2024/2',
          title: 'Sistema de Gestão de Vendas — Modelagem Relacional (Eixo 2)',
          area: 'Dados & SQL',
          stack: 'MySQL, SQL, DDL, DML, Google Colab, Pandas, SQLAlchemy, LaTeX',
          status: 'Concluído',
          equipe: 'Projeto acadêmico desenvolvido em equipe; esta página reúne artefatos coletivos sem atribuir autoria individual a cada etapa.',
          resumo: 'Modelagem de um sistema de gestão de varejo que organiza clientes, funcionários, vendas, itens, produtos, localidades, modalidades de pagamento e contas a receber em oito tabelas.',
          problema: 'A proposta buscava reduzir a fragmentação entre áreas de compras, estoque e vendas. A implementação relacional entregue concentra o escopo em vendas, itens, clientes, funcionários, produtos, localidades e recebíveis.',
          raciocinio: 'O diagrama conceitual e o DDL foram comparados para separar a intenção do modelo das regras efetivamente implementadas. Assim, a página não presume que toda relação desenhada esteja garantida por uma constraint no banco.',
          processo: [
            'Levantamento do minimundo de varejo, requisitos e elaboração dos modelos conceitual e lógico.',
            'Implementação física em MySQL com oito tabelas e scripts SQL de criação e população.',
            'Elaboração de consultas para vendas, modalidades e recebíveis, além de notebook de importação e consulta no Google Colab.'
          ],
          entregas: 'A entrega final reúne diagrama entidade-relacionamento, scripts DDL/DML, consultas SQL e notebook de importação. Na revisão do DDL, não encontrei constraints CHECK; ARECEBER.ID_CLIENTE_FK não tem FK declarada e PRODUTOS.VALOR usa DECIMAL(10,0). Por isso, não apresento a integridade referencial nem a precisão monetária como completas.',
          evidencias: [
            {
              src: './assets/eixo2-modelo-conceitual.jpeg',
              alt: 'Diagrama conceitual entregue para o sistema de vendas, com localidades, clientes, funcionários, vendas, contas a receber, modalidades, itens de saída e produtos.',
              caption: '01 — Modelo conceitual da entrega final, extraído do PDF do projeto.'
            }
          ],
          github: 'https://github.com/camarajordan/ProjetoEixo2',
          githubLabel: 'Material de apoio do eixo →',
          demo: null
        },
        {
          id: 'combustiveis-anp',
          archived: false,
          caseStudy: true,
          year: '2023/1',
          title: 'Combustíveis — ETL e Análise Comparativa de Preços (ANP)',
          area: 'Dados & SQL',
          stack: 'Python, Pandas, PostgreSQL, SQLAlchemy, Power BI',
          status: 'Concluído',
          equipe: 'Projeto acadêmico desenvolvido em equipe; este estudo reúne artefatos coletivos.',
          resumo: 'Pipeline de tratamento de dados públicos da ANP e comparação de preços de combustíveis por produto, período, região e estado.',
          problema: 'Comparar preços de venda de diferentes combustíveis sem confundir diferenças de período, cobertura de postos e volume de registros.',
          raciocinio: 'A revisão do PBIX encontrou cartões que somam preços, embora a apresentação os descreva como médias. A comparação deste estudo foi recalculada com os CSVs originais. A janela disponível é jan–fev de 2018 e de 2020, insuficiente para atribuir variações à greve de maio de 2018 ou aos lockdowns de 2020.',
          processo: [
            'Leitura de quatro CSVs públicos da ANP, referentes a janeiro e fevereiro de 2018 e 2020.',
            'Pipeline em Python/Pandas para selecionar e harmonizar colunas, seguido de carga no PostgreSQL.',
            'Inspeção automatizada do PBIX: uma página com cartões, gráficos por região e estado e treemap por bandeira; comparação refeita como média mensal por combustível.'
          ],
          entregas: 'No recorte comparável, diesel, diesel S10 e gasolina tiveram quedas médias entre 2,6% e 3,7%; etanol variou +1,1% e GNV +15,2%.',
          evidencias: [
            {
              src: './assets/combustiveis-variacao-precos.svg',
              alt: 'Gráfico recalculado a partir dos CSVs da ANP: diesel −2,8%, diesel S10 −2,6%, etanol +1,1%, gasolina −3,7% e GNV +15,2%, comparando as médias de janeiro e fevereiro de 2018 com os mesmos meses de 2020.',
              caption: '01 — Variação das médias mensais por combustível no recorte comparável.'
            }
          ],
          github: 'https://github.com/franceschettirm/puc-minas-proj-app-dados',
          githubLabel: 'Repositório do projeto →',
          demo: null
        },

        /* 6 PROJETOS EM PREPARAÇÃO / ARQUIVO WEB (OCULTOS POR PADRÃO) */
        {
          id: 'dashboard-hospitalar',
          archived: true,
          caseStudy: false,
          year: 'em prep.',
          title: 'Dashboard Hospitalar — dados sintéticos',
          area: 'TI em Saúde',
          stack: 'Dados Sintéticos, BI & Dashboards',
          status: 'Em preparação',
          resumo: 'Dashboard demonstrativo para gestão hospitalar planejado com dados 100% sintéticos.',
          problema: 'Demonstrar indicadores assistenciais e operacionais preservando privacidade por meio de dados artificiais.',
          raciocinio: 'Usar dados sintéticos permite demonstrar indicadores sem depender de registros de pacientes; o projeto segue identificado como em preparação.',
          processo: [
            'Definição de indicadores hospitalares.',
            'Geração de base sintética controlada.',
            'Montagem do painel demonstrativo.'
          ],
          entregas: 'Protótipo em preparação.',
          github: null,
          demo: null
        },
        {
          id: 'ti-web',
          archived: true,
          caseStudy: false,
          year: '2020/2',
          title: 'Trabalho Interdisciplinar — Aplicações Web',
          area: 'Web & Sistemas',
          stack: 'Aplicações Web',
          status: 'Em preparação',
          resumo: 'Projeto acadêmico interdisciplinar histórico relacionado a aplicações Web.',
          problema: 'Registro da base prática inicial em desenvolvimento Web.',
          raciocinio: 'Manter o item como registro histórico evita apresentá-lo como uma entrega Web ativa.',
          processo: [
            'Definição de escopo acadêmico.',
            'Construção de protótipo Web.',
            'Mantido no arquivo histórico.'
          ],
          entregas: 'Arquivo acadêmico.',
          github: null,
          demo: null
        },
        {
          id: 'portal-games',
          archived: true,
          caseStudy: false,
          year: '2022/2',
          title: 'Portal de Games — trabalho prático',
          area: 'Web & Sistemas',
          stack: 'HTML, CSS, JavaScript',
          status: 'Em preparação',
          resumo: 'Atividade prática de desenvolvimento de interfaces Web em front-end puro.',
          problema: 'Construção de interface responsiva sem frameworks.',
          raciocinio: 'Manter HTML, CSS e JavaScript sem frameworks é coerente com o objetivo didático de praticar os fundamentos da Web.',
          processo: [
            'Estruturação em HTML semântico.',
            'Estilização em CSS puro.',
            'Interações básicas em JavaScript.'
          ],
          entregas: 'Mantido no arquivo web.',
          github: null,
          demo: null
        },
        {
          id: 'pageswift-site',
          archived: true,
          caseStudy: false,
          year: 'arquivo',
          title: 'pageswift.github.io',
          area: 'Web & Sistemas',
          stack: 'HTML, CSS, GitHub Pages',
          status: 'Publicado',
          resumo: 'Projeto público publicado no repositório pageswift.github.io.',
          problema: 'Publicação estática leve como demonstração ativa.',
          raciocinio: 'Usar páginas estáticas é coerente com o destino de publicação no GitHub Pages.',
          processo: [
            'Geração de páginas estáticas.',
            'Publicação via GitHub Pages.',
            'Mantido no arquivo web.'
          ],
          entregas: 'Página publicada em pageswift.github.io.',
          github: 'https://github.com/camarajordan/pageswift.github.io',
          demo: 'https://pageswift.github.io/',
        },
        {
          id: 'pageswift-repo',
          archived: true,
          caseStudy: false,
          year: 'arquivo',
          title: 'Pageswift',
          area: 'Web & Sistemas',
          stack: 'Web & Sistemas',
          status: 'Arquivo',
          resumo: 'Repositório público base associado à publicação pageswift.github.io.',
          problema: 'Organização de código-fonte estático.',
          raciocinio: 'Separar o repositório-fonte do repositório de publicação distingue a implementação do site publicado.',
          processo: [
            'Estruturação do repositório.',
            'Integração com publicação estática.',
            'Mantido no arquivo web.'
          ],
          entregas: 'Repositório público no GitHub.',
          github: 'https://github.com/camarajordan/Pageswift',
          demo: null
        },
        {
          id: 'ignite',
          archived: true,
          caseStudy: false,
          year: 'arquivo',
          title: 'Ignite',
          area: 'Web & Sistemas',
          stack: 'Swift, CSS, JavaScript',
          status: 'Arquivo',
          resumo: 'Repositório público de um gerador de sites estáticos para desenvolvedores Swift.',
          problema: 'Exploração de geração estática em Swift com front-end leve.',
          raciocinio: 'Separar a geração em Swift da apresentação em HTML, CSS e JavaScript mantém o gerador e o site em camadas distintas.',
          processo: [
            'Configuração do gerador em Swift.',
            'Customização de CSS e JavaScript.',
            'Mantido como referência no arquivo web.'
          ],
          entregas: 'Repositório público no GitHub.',
          github: 'https://github.com/camarajordan/Ignite',
          demo: null
        }
      ];

  const areas = ['Todos', 'Dados & SQL', 'BI & Dashboards', 'Cloud & AWS', 'Machine Learning', 'TI em Saúde', 'Web & Sistemas'];
  const catalogState = { area: 'Todos', search: '', showArchived: false, expandedId: null };
  const filterStrip = document.getElementById('filterStrip');
  const searchInput = document.getElementById('searchInput');
  const archiveCheckbox = document.getElementById('archiveCheckbox');
  const catalogBody = document.getElementById('catalogBody');
  const caseSheet = document.getElementById('caseSheet');
  const resumeSheet = document.getElementById('resumeSheet');

  document.querySelectorAll('.plate-trigger').forEach(trigger => {
    trigger.addEventListener('keydown', function (event) {
      if (event.key === ' ') event.preventDefault();
      else if (event.key === 'Enter') {
        event.preventDefault();
        trigger.click();
      }
    });
    trigger.addEventListener('keyup', function (event) {
      if (event.key !== ' ') return;
      event.preventDefault();
      trigger.click();
    });
  });

  function renderFilters() {
    filterStrip.innerHTML = areas.map(area => {
      const active = catalogState.area === area ? 'filter-item is-active' : 'filter-item';
      return `<button type="button" class="${active}" data-area="${area}">${area}</button>`;
    }).join('');
  }

  function renderCatalog() {
    const query = catalogState.search.trim().toLowerCase();
    const visible = projects.filter(project => {
      if (!catalogState.showArchived && project.archived) return false;
      if (catalogState.area !== 'Todos' && project.area !== catalogState.area) return false;
      return !query || `${project.title} ${project.area} ${project.stack} ${project.year} ${project.resumo}`.toLowerCase().includes(query);
    });

    if (!visible.length) {
      catalogBody.innerHTML = '<tr><td colspan="4" style="padding: 18px 0; color: var(--ink-light); font-size: 13px;">Nenhum projeto encontrado.</td></tr>';
      return;
    }

    catalogBody.innerHTML = visible.map(project => {
      const expanded = catalogState.expandedId === project.id;
      const status = project.archived ? `<span class="row-status">(${project.status})</span>` : '';
      let markup =
        `<tr class="cat-row">` +
        `<td class="col-year">${project.year}</td>` +
        `<td><button type="button" class="cat-toggle-btn" aria-expanded="${expanded}" data-toggle-row="${project.id}">${project.title}</button>${status}</td>` +
        `<td class="col-area">${project.area}</td>` +
        `<td class="col-action">${expanded ? '( fechar )' : '( detalhes )'}</td></tr>`;

      if (expanded) {
        let links = `<button type="button" data-open-case="${project.id}">abrir folha completa →</button>`;
        if (project.github) links += `<a href="${project.github}" target="_blank" rel="noopener noreferrer">github →</a>`;
        if (project.demo) links += `<a href="${project.demo}" target="_blank" rel="noopener noreferrer">demo →</a>`;
        markup +=
          `<tr class="cat-detail-row"><td colspan="4">` +
          `<div class="inline-detail-grid"><div><div class="inline-detail-label">Resumo</div><div>${project.resumo}</div></div>` +
          `<div><div class="inline-detail-label">Tecnologias</div><div>${project.stack}</div></div></div>` +
          `<div class="inline-detail-links">${links}</div></td></tr>`;
      }
      return markup;
    }).join('');
  }

  filterStrip.addEventListener('click', function (event) {
    const button = event.target.closest('[data-area]');
    if (!button) return;
    catalogState.area = button.dataset.area;
    catalogState.expandedId = null;
    renderFilters();
    renderCatalog();
  });

  searchInput.addEventListener('input', function (event) {
    catalogState.search = event.target.value;
    renderCatalog();
  });

  archiveCheckbox.addEventListener('change', function (event) {
    catalogState.showArchived = event.target.checked;
    const expanded = projects.find(project => project.id === catalogState.expandedId);
    if (!catalogState.showArchived && expanded && expanded.archived) catalogState.expandedId = null;
    renderCatalog();
  });

  catalogBody.addEventListener('click', function (event) {
    if (event.target.closest('[data-open-case]') || event.target.closest('a')) return;
    const button = event.target.closest('button[data-toggle-row]');
    if (!button) return;
    const id = button.dataset.toggleRow;
    catalogState.expandedId = catalogState.expandedId === id ? null : id;
    renderCatalog();
  });

  function closeSheets() {
    if (caseSheet.open) caseSheet.close();
    if (resumeSheet.open) resumeSheet.close();
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]);
  }

  function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    const units = ['KB', 'MB', 'GB'];
    let size = bytes / 1024;
    let unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
      size /= 1024;
      unit += 1;
    }
    return `${size.toFixed(size >= 10 ? 0 : 1)} ${units[unit]}`;
  }

  function openCase(id) {
    const project = projects.find(item => item.id === id);
    if (!project) return;
    const downloads = site.projectDownloads && site.projectDownloads[project.id] || [];
    if (project.caseStudy && downloads.length === 0) {
      console.error(`Missing downloads manifest for case study: ${project.id}`);
    }
    document.getElementById('caseRef').textContent = `${project.caseStudy ? 'Estudo de Caso' : 'Detalhamento'} · ${project.area}`;
    const steps = project.processo.map((step, index) =>
      `<li><span class="sheet-step-num">0${index + 1}.</span><span>${step}</span></li>`
    ).join('');
    let externalLinks = '';
    if (project.github) externalLinks += `<a href="${project.github}" target="_blank" rel="noopener noreferrer">${project.githubLabel || 'GitHub (@camarajordan) →'}</a>`;
    if (project.demo) externalLinks += ` &nbsp;&nbsp; <a href="${project.demo}" target="_blank" rel="noopener noreferrer">${project.apresentacao ? 'Apresentação interativa →' : 'Demonstração →'}</a>`;
    const evidence = (project.evidencias || []).map(item =>
      `<figure class="case-figure">` +
        `<div class="case-figure-image"><img src="${item.src}" alt="${item.alt}" loading="lazy"></div>` +
        `<figcaption>${item.caption}</figcaption>` +
      `</figure>`
    ).join('');
    const presentation = project.apresentacao
      ? `<details class="case-presentation">` +
          `<summary>${project.apresentacao.titulo}</summary>` +
          `<div class="case-presentation-frame"><iframe src="${project.apresentacao.url}" title="${project.apresentacao.titulo}" loading="lazy" allow="fullscreen"></iframe></div>` +
          `<p class="case-presentation-fallback">Se a apresentação não carregar aqui, <a href="${project.apresentacao.url}" target="_blank" rel="noopener noreferrer">abra em uma nova aba</a>.</p>` +
        `</details>`
      : '';
    const downloadItems = downloads.map(item => {
      const href = escapeHtml(item.href);
      const fileName = escapeHtml(item.fileName);
      const linkAttributes = item.external
        ? 'target="_blank" rel="noopener noreferrer"'
        : `download="${fileName}"`;
      const size = Number.isFinite(item.size) ? ` · ${formatFileSize(item.size)}` : '';
      return `<li><a class="case-download-link" href="${href}" ${linkAttributes}>` +
        `<span class="case-download-copy">` +
          `<span class="case-download-type">${escapeHtml(item.kind)}</span>` +
          `<span class="case-download-title">${escapeHtml(item.label)}</span>` +
          `<span class="case-download-meta">${fileName}${size}</span>` +
        `</span>` +
        `<span class="case-download-action">${item.external ? 'baixar ZIP ↗' : 'baixar ↓'}</span>` +
      `</a></li>`;
    }).join('');
    const downloadsSection = downloads.length
      ? `<section class="case-section case-downloads" id="case-downloads" aria-labelledby="case-downloads-heading">` +
          `<h3 id="case-downloads-heading" class="case-section-title">Arquivos para inspeção</h3>` +
          `<p class="case-summary">Entregas e materiais visuais deste período. Bases brutas não foram adicionadas; dependências específicas só serão incluídas se forem necessárias para abrir algum PBIX.</p>` +
          `<ul class="case-download-list">${downloadItems}</ul>` +
        `</section>`
      : '';

    document.getElementById('caseContent').innerHTML =
      `<div class="case-layout">` +
        `<nav class="case-nav" aria-label="Navegação do estudo de caso">` +
          `<a href="#case-brief"><span class="case-nav-number">001</span><span>The Brief</span></a>` +
          `<a href="#case-thinking"><span class="case-nav-number">002</span><span>The Thinking</span></a>` +
          `<a href="#case-making"><span class="case-nav-number">003</span><span>The Making</span></a>` +
          `<a href="#case-result"><span class="case-nav-number">004</span><span>The Result</span></a>` +
        `</nav>` +
        `<article class="case-story">` +
          `<header class="case-intro">` +
            `<h2 id="caseTitle" class="sheet-title">${project.title}</h2>` +
            `<div class="sheet-meta">${project.area} · ${project.year} · ${project.status}</div>` +
            (project.equipe ? `<p class="case-credit">${project.equipe}</p>` : '') +
          `</header>` +
          `<section class="case-section" id="case-brief" aria-labelledby="case-brief-heading">` +
            `<h3 id="case-brief-heading" class="case-section-title">The Brief</h3>` +
            `<p class="case-summary"><strong>Escopo.</strong> ${project.resumo}</p>` +
            `<p class="case-summary">${project.problema}</p>` +
          `</section>` +
          `<section class="case-section" id="case-thinking" aria-labelledby="case-thinking-heading">` +
            `<h3 id="case-thinking-heading" class="case-section-title">The Thinking</h3>` +
            `<p class="case-summary">${project.raciocinio}</p>` +
          `</section>` +
          `<section class="case-section" id="case-making" aria-labelledby="case-making-heading">` +
            `<h3 id="case-making-heading" class="case-section-title">The Making</h3>` +
            `<ol class="sheet-steps">${steps}</ol>` +
          `</section>` +
          `<section class="case-section" id="case-result" aria-labelledby="case-result-heading">` +
            `<h3 id="case-result-heading" class="case-section-title">The Result</h3>` +
            `<p class="case-summary">${project.entregas}</p>` +
            (evidence ? `<div class="case-gallery" aria-label="Evidências visuais do estudo">${evidence}</div>` : '') +
            presentation +
            `<p class="case-stack"><strong>Stack.</strong> ${project.stack}</p>` +
          `</section>` +
          downloadsSection +
          `<div class="sheet-footer"><div>${externalLinks}</div><button type="button" id="closeCaseBottom">( fechar )</button></div>` +
        `</article>` +
      `</div>`;

    document.getElementById('closeCaseBottom').addEventListener('click', closeSheets);
    if (resumeSheet.open) resumeSheet.close();
    if (!caseSheet.open) caseSheet.showModal();
    caseSheet.scrollTop = 0;
  }

  function openResume() {
    if (caseSheet.open) caseSheet.close();
    if (!resumeSheet.open) resumeSheet.showModal();
    resumeSheet.scrollTop = 0;
  }

  document.addEventListener('click', function (event) {
    const trigger = event.target.closest('[data-open-case]');
    if (trigger) openCase(trigger.dataset.openCase);
  });

  ['openResumeNav', 'openResumeHero', 'openResumeAbout'].forEach(id => {
    document.getElementById(id).addEventListener('click', openResume);
  });
  document.getElementById('closeCaseBtn').addEventListener('click', closeSheets);
  document.getElementById('closeResumeBtn').addEventListener('click', closeSheets);
  document.getElementById('printResumeBtn').addEventListener('click', () => window.print());

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    document.querySelectorAll('dialog[closedby="any"]').forEach(dialog => {
      let start = null;
      const outside = (x, y, rect) => x < rect.left || x > rect.right || y < rect.top || y > rect.bottom;
      dialog.addEventListener('pointerdown', event => {
        start = event.target === dialog ? { x: event.clientX, y: event.clientY } : null;
      });
      dialog.addEventListener('pointerup', event => {
        if (!start) return;
        const bounds = dialog.getBoundingClientRect();
        const beganOutside = outside(start.x, start.y, bounds);
        start = null;
        if (beganOutside && outside(event.clientX, event.clientY, bounds) && dialog.open) dialog.close();
      });
      dialog.addEventListener('pointercancel', () => { start = null; });
    });
  }

  const topbar = document.getElementById('topbar');
  const hero = document.getElementById('heroPaper');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => topbar.classList.toggle('is-scrolled', !entry.isIntersecting));
    }, { rootMargin: '-80px 0px 0px 0px' });
    observer.observe(hero);
  }

  renderFilters();
  renderCatalog();
  site.app = { openCase, openResume, closeSheets };
})();
