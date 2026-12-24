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
          area: 'Cloud & AWS',
          stack: 'Python, AWS S3, AWS Glue, Amazon Athena, Apache Parquet',
          status: 'Publicado',
          resumo: 'Data Lake em nuvem na AWS estruturado em camadas Bronze, Silver e Gold para análise integrada de geração energética e dados climáticos.',
          problema: 'Consolidar séries históricas de geração energética e registros climáticos (INMET/BigQuery) em formatos heterogêneos, preservando rastreabilidade dos dados brutos e reduzindo custo de leitura analítica.',
          processo: [
            'Ingestão automatizada em Python gravando os arquivos originais imutáveis na camada Bronze (Amazon S3) particionados por data.',
            'Saneamento, padronização de tipos, deduplicação e conversão para formato colunar Apache Parquet na camada Silver via AWS Glue.',
            'Construção de tabelas agregadas na camada Gold catalogadas no Glue Data Catalog para consultas SQL diretas no Amazon Athena.'
          ],
          entregas: 'Data Lake particionado em nuvem pronto para painéis analíticos e alimentação direta do projeto de Machine Learning.',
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
          stack: 'Python, Séries Temporais, Engenharia de Atributos',
          status: 'Publicado',
          resumo: 'Modelagem preditiva aplicada a séries temporais de energia e clima como continuação direta da camada Gold do Data Lake.',
          problema: 'Prever o comportamento energético frente a variações climáticas sazonais garantindo separação cronológica rigorosa sem vazamento de dados.',
          processo: [
            'Leitura das tabelas agregadas da camada Gold do Data Lake Medalhão.',
            'Criação de variáveis sazonais e defasagens temporais em Python.',
            'Treinamento e validação respeitando a ordem temporal da série (treino vs. validação temporal).'
          ],
          entregas: 'Pipeline preditivo reproduzível comparando série real e prevista com métricas de erro documentadas.',
          github: 'https://github.com/camarajordan/eixo5_equipe2_20262',
          demo: null
        },
        {
          id: 'eixo3-bi',
          archived: false,
          caseStudy: true,
          year: '2025/1–2',
          title: 'Operações — Data Warehouse & Business Intelligence + Estudo de Caso',
          area: 'BI & Dashboards',
          stack: 'Data Warehouse, Modelagem Dimensional, Star Schema, ETL, SQL',
          status: 'Concluído',
          resumo: 'Projeto de Business Intelligence com modelagem dimensional em esquema estrela, integração ETL e camada analítica.',
          problema: 'Unificar múltiplas fontes operacionais em um Data Warehouse consistente para acompanhamento de indicadores gerenciais.',
          processo: [
            'Definição da granularidade da tabela fato central (FATO_OPERACOES) e métricas prioritárias.',
            'Modelagem das dimensões DIM_TEMPO, DIM_CLIENTE, DIM_PRODUTO e DIM_LOCAL com chaves substitutas (SK).',
            'Implementação das rotinas ETL e construção da camada visual de acompanhamento.'
          ],
          entregas: 'Modelo dimensional em esquema estrela documentado e painéis analíticos estruturados.',
          github: null,
          demo: null
        },
        {
          id: 'olist',
          archived: false,
          caseStudy: false,
          year: 's/d',
          title: 'E-commerce Olist — Pipeline de Tratamento de Dados',
          area: 'Dados & SQL',
          stack: 'Python, SQL, Limpeza de Dados, Validação de Chaves',
          status: 'Publicado',
          resumo: 'Pipeline de limpeza, deduplicação, padronização de chaves e validação de pedidos e entregas do dataset público Olist.',
          problema: 'Garantir integridade referencial e consistência de datas entre pedidos, itens, pagamentos e avaliações antes da análise de SLA.',
          processo: [
            'Auditoria de chaves e registros nulos nos arquivos CSV originais da Olist.',
            'Deduplicação e padronização de timestamps em Python e SQL.',
            'Geração de base analítica validada para análise de prazo real versus estimado.'
          ],
          entregas: 'Scripts reproduzíveis de tratamento e consultas SQL estruturadas.',
          github: 'https://github.com/camarajordan/tratamento-de-dados-olist',
          demo: null
        },
        {
          id: 'eixo2-bd',
          archived: false,
          caseStudy: false,
          year: '2024/2',
          title: 'Sistema Relacional — Modelagem e SQL (Eixo 2)',
          area: 'Dados & SQL',
          stack: 'SQL, Modelagem Relacional, 3FN, DDL, DML, LaTeX',
          status: 'Concluído',
          resumo: 'Modelagem conceitual, lógica e física de um sistema de banco de dados relacional normalizado em 3FN com documentação em LaTeX.',
          problema: 'Projetar um banco de dados relacional íntegro, sem redundâncias e com regras claras de domínio.',
          processo: [
            'Levantamento de requisitos e desenho do Modelo Entidade-Relacionamento.',
            'Normalização até a 3ª Forma Normal com restrições PK, FK e CHECK.',
            'Implementação dos scripts SQL DDL/DML e documentação técnica em LaTeX.'
          ],
          entregas: 'Esquema relacional testado em SQL e dicionário de dados em LaTeX.',
          github: 'https://github.com/camarajordan/ProjetoEixo2',
          demo: null
        },
        {
          id: 'eixo1-dados',
          archived: false,
          caseStudy: false,
          year: '2024/1',
          title: 'Eixo 1 — Aplicação para Tratamento de Dados',
          area: 'Dados & SQL',
          stack: 'Tratamento de Dados, Visualização Exploratória',
          status: 'Concluído',
          resumo: 'Aplicação acadêmica para ingestão, limpeza e visualização exploratória de dados tabulares.',
          problema: 'Estruturar o primeiro fluxo prático de saneamento de dados brutos e análise descritiva.',
          processo: [
            'Identificação de inconsistências em bases tabulares.',
            'Rotina de padronização e tratamento de colunas.',
            'Geração de visualizações exploratórias.'
          ],
          entregas: 'Aplicação funcional para tratamento e exploração de dados.',
          github: null,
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
  const stages = Array.from(document.querySelectorAll('.m-stage'));
  const stageLinks = Array.from(document.querySelectorAll('.m-link'));
  const readout = document.getElementById('medallionReadout');
  const caseSheet = document.getElementById('caseSheet');
  const resumeSheet = document.getElementById('resumeSheet');
  let activeStage = 'silver';

  const stageSpecs = {
    fontes: {
      camada: '01 Fontes (INMET / BigQuery)', formato: 'CSV e JSON públicos',
      particao: 'Lote por data de extração', servicos: 'Python ingest · APIs',
      qualidade: 'Validação de schema e integridade na entrada'
    },
    bronze: {
      camada: '02 Bronze (Raw)', formato: 'Arquivos originais imutáveis',
      particao: 'ano=YYYY/mes=MM/dia=DD/', servicos: 'Amazon S3 (raw)',
      qualidade: 'Preservação integral para auditoria e reprocessamento'
    },
    silver: {
      camada: '03 Silver (Curated)', formato: 'Apache Parquet (colunar)',
      particao: 'ano=YYYY/mes=MM/ (Snappy)', servicos: 'AWS Glue · Python',
      qualidade: 'Tipagem estrita, nulos tratados e deduplicação'
    },
    gold: {
      camada: '04 Gold (Analytics)', formato: 'Parquet particionado / SQL',
      particao: 'ano=YYYY/regiao=UF/', servicos: 'Amazon Athena · Glue Catalog',
      qualidade: 'Agregações de negócio e chaves temporais consistentes'
    },
    consumo: {
      camada: '05 Consumo BI/ML', formato: 'Views SQL e feature tables',
      particao: 'Leitura direta via partições Gold', servicos: 'Athena · BI · Python ML',
      qualidade: 'Pronto para painéis gerenciais e modelo preditivo 2026/2'
    }
  };

  function renderMedallion() {
    const spec = stageSpecs[activeStage];
    stages.forEach(stage => stage.classList.toggle('is-active', stage.dataset.stage === activeStage));
    stageLinks.forEach(link => {
      const selected = link.dataset.stage === activeStage;
      link.classList.toggle('is-active', selected);
      link.setAttribute('aria-selected', String(selected));
      link.tabIndex = selected ? 0 : -1;
    });
    readout.innerHTML =
      `<div><strong>Camada &amp; Formato</strong>${spec.camada} — ${spec.formato}</div>` +
      `<div><strong>Particionamento</strong>${spec.particao}</div>` +
      `<div><strong>Serviços AWS</strong>${spec.servicos}</div>` +
      `<div><strong>Regra de Qualidade</strong>${spec.qualidade}</div>`;
  }

  function selectStage(stage) {
    if (!stageSpecs[stage]) return;
    activeStage = stage;
    renderMedallion();
  }

  stages.forEach(stage => {
    stage.addEventListener('click', () => selectStage(stage.dataset.stage));
    stage.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      selectStage(stage.dataset.stage);
    });
  });

  stageLinks.forEach(link => {
    link.addEventListener('click', () => selectStage(link.dataset.stage));
    link.addEventListener('keydown', function (event) {
      const index = stageLinks.indexOf(link);
      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % stageLinks.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + stageLinks.length) % stageLinks.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = stageLinks.length - 1;
      else return;
      event.preventDefault();
      const next = stageLinks[nextIndex];
      selectStage(next.dataset.stage);
      next.focus();
    });
  });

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

  function openCase(id) {
    const project = projects.find(item => item.id === id);
    if (!project) return;
    document.getElementById('caseRef').textContent = `${project.caseStudy ? 'Estudo de Caso' : 'Detalhamento'} · ${project.area}`;
    const steps = project.processo.map((step, index) =>
      `<li><span class="sheet-step-num">0${index + 1}.</span><span>${step}</span></li>`
    ).join('');
    let externalLinks = '';
    if (project.github) externalLinks += `<a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub (@camarajordan) →</a>`;
    if (project.demo) externalLinks += ` &nbsp;&nbsp; <a href="${project.demo}" target="_blank" rel="noopener noreferrer">Demonstração →</a>`;

    document.getElementById('caseContent').innerHTML =
      `<h2 id="caseTitle" class="sheet-title">${project.title}</h2>` +
      `<div class="sheet-meta">${project.area} · ${project.year} · ${project.status}</div>` +
      `<div class="sheet-block"><h3 class="sheet-label">Problema</h3><p>${project.problema}</p></div>` +
      `<div class="sheet-block"><h3 class="sheet-label">Processo</h3><ol class="sheet-steps">${steps}</ol></div>` +
      `<div class="sheet-block"><h3 class="sheet-label">Arquitetura &amp; Entregas</h3><p>${project.entregas}</p></div>` +
      `<div class="sheet-block"><h3 class="sheet-label">Stack</h3><p>${project.stack}</p></div>` +
      `<div class="sheet-footer"><div>${externalLinks}</div><button type="button" id="closeCaseBottom">( fechar )</button></div>`;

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

  renderMedallion();
  renderFilters();
  renderCatalog();
  site.app = { openCase, openResume, closeSheets };
})();
