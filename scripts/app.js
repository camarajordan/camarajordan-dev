(function () {
  'use strict';

  const site = window.CamaraSite = window.CamaraSite || {};
  const projects = site.projects || [];
  const getProjectUrl = site.getProjectUrl || (id => `./projetos/${id}/`);

  const areas = ['Todos', 'Dados & SQL', 'BI & Dashboards', 'Cloud & AWS', 'Machine Learning', 'TI em Saúde', 'Web & Sistemas'];
  const catalogState = { area: 'Todos', search: '', showArchived: false, expandedId: null };
  const filterStrip = document.getElementById('filterStrip');
  const searchInput = document.getElementById('searchInput');
  const archiveCheckbox = document.getElementById('archiveCheckbox');
  const catalogBody = document.getElementById('catalogBody');
  const resumeSheet = document.getElementById('resumeSheet');

  function openProjectUrl(id, event) {
    const url = getProjectUrl(id, './');
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey)) {
      window.open(url, '_blank', 'noopener');
      return;
    }
    window.location.href = url;
  }

  document.querySelectorAll('.plate-trigger').forEach(trigger => {
    trigger.setAttribute('role', 'link');
    trigger.addEventListener('click', function (event) {
      if (event.target.closest('a')) return;
      const id = trigger.dataset.openCase;
      if (id) openProjectUrl(id, event);
    });
    trigger.addEventListener('keydown', function (event) {
      if (event.key === ' ') event.preventDefault();
      else if (event.key === 'Enter') {
        event.preventDefault();
        const id = trigger.dataset.openCase;
        if (id) openProjectUrl(id, event);
      }
    });
    trigger.addEventListener('keyup', function (event) {
      if (event.key !== ' ') return;
      event.preventDefault();
      const id = trigger.dataset.openCase;
      if (id) openProjectUrl(id, event);
    });
  });

  function renderFilters() {
    if (!filterStrip) return;
    filterStrip.innerHTML = areas.map(area => {
      const active = catalogState.area === area ? 'filter-item is-active' : 'filter-item';
      return `<button type="button" class="${active}" data-area="${area}">${area}</button>`;
    }).join('');
  }

  function renderCatalog() {
    if (!catalogBody) return;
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
        let links = `<a class="catalog-project-link" href="${getProjectUrl(project.id, './')}">abrir página do projeto →</a>`;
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

  if (filterStrip) {
    filterStrip.addEventListener('click', function (event) {
      const button = event.target.closest('[data-area]');
      if (!button) return;
      catalogState.area = button.dataset.area;
      catalogState.expandedId = null;
      renderFilters();
      renderCatalog();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', function (event) {
      catalogState.search = event.target.value;
      renderCatalog();
    });
  }

  if (archiveCheckbox) {
    archiveCheckbox.addEventListener('change', function (event) {
      catalogState.showArchived = event.target.checked;
      const expanded = projects.find(project => project.id === catalogState.expandedId);
      if (!catalogState.showArchived && expanded && expanded.archived) catalogState.expandedId = null;
      renderCatalog();
    });
  }

  if (catalogBody) {
    catalogBody.addEventListener('click', function (event) {
      if (event.target.closest('[data-open-case]') || event.target.closest('a')) return;
      const row = event.target.closest('tr.cat-row');
      if (!row) return;
      const button = row.querySelector('button[data-toggle-row]');
      if (!button) return;
      const id = button.dataset.toggleRow;
      catalogState.expandedId = catalogState.expandedId === id ? null : id;
      renderCatalog();
    });
  }

  function closeSheets() {
    if (resumeSheet && resumeSheet.open) resumeSheet.close();
  }

  function openResume() {
    if (!resumeSheet) return;
    if (!resumeSheet.open) resumeSheet.showModal();
    resumeSheet.scrollTop = 0;
  }

  ['openResumeNav', 'openResumeHero', 'openResumeAbout'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openResume);
  });
  const closeResumeBtn = document.getElementById('closeResumeBtn');
  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeSheets);
  const printResumeBtn = document.getElementById('printResumeBtn');
  if (printResumeBtn) printResumeBtn.addEventListener('click', () => window.print());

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
  if ('IntersectionObserver' in window && topbar && hero) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => topbar.classList.toggle('is-scrolled', !entry.isIntersecting));
    }, { rootMargin: '-80px 0px 0px 0px' });
    observer.observe(hero);
  }

  function initMedallion() {
    const stages = Array.from(document.querySelectorAll('.m-stage'));
    const stageLinks = Array.from(document.querySelectorAll('.m-link'));
    const readout = document.getElementById('medallionReadout');
    if (!readout || !stages.length || !stageLinks.length) return;

    let activeStage = 'schema';
    const stageOrder = ['origem', 'etl', 'schema', 'manchester', 'painel'];
    const stageSpecs = {
      origem: {
        k1: 'Origem & Volume', v1: 'Relatórios Excel (SharePoint) — cerca de 81 mil atendimentos (2024)',
        k2: 'Unidade', v2: 'UPA de Lagoa Santa (Hospital Lindouro Avelar)',
        k3: 'Rotina', v3: 'Consolidação direta da pasta do setor de Informação',
        k4: 'Recorte', v4: 'Ocupação de leitos em tempo real ficou fora desta versão'
      },
      etl: {
        k1: 'Camada & Linguagem', v1: 'Power Query (M) — leitura automatizada do SharePoint',
        k2: 'Granularidade', v2: 'Linha por atendimento e diagnóstico (CID)',
        k3: 'Tratamento', v3: 'Tipagem, limpeza de colunas e unificação de planilhas',
        k4: 'Ganho Operacional', v4: 'Elimina consolidação manual de arquivos .xlsx diários'
      },
      schema: {
        k1: 'Tabela Fato', v1: 'f_metricas (volume de atendimentos e tempos de espera)',
        k2: 'Dimensões (6)', v2: 'd_classificacao, d_calendario, d_medicos, d_CID, d_paciente, d_atendimentos',
        k3: 'Evolução', v3: 'Adaptado do rascunho de 5 dimensões (Etapa 4) às colunas reais',
        k4: 'Objetivo', v4: 'Consultas rápidas no Power BI sem duplicidade'
      },
      manchester: {
        k1: 'Protocolo', v1: 'Classificação de Risco de Manchester (cores e prioridades)',
        k2: 'Metas Locais', v2: '7.500 atendimentos/mês e 90% dentro dos prazos',
        k3: 'Picos de Demanda', v3: '200 a 230 atendimentos/dia (06h–09h e 18h–21h)',
        k4: 'Espera Média', v4: '61 min na base consolidada de 2024'
      },
      painel: {
        k1: 'Estrutura', v1: 'Power BI (2 páginas, 1280 x 720): Visão Geral e Média de Tempo',
        k2: 'Especialidade Líder', v2: 'Clínica Médica (62,72% do volume anual)',
        k3: 'Filtros', v3: 'Classificação de Risco, Especialidade, Médico e Período',
        k4: 'Indicadores', v4: '81 mil/ano, 6,72 mil/mês, 110/dia e 61 min de espera média'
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
        `<div><strong>${spec.k1}</strong>${spec.v1}</div>` +
        `<div><strong>${spec.k2}</strong>${spec.v2}</div>` +
        `<div><strong>${spec.k3}</strong>${spec.v3}</div>` +
        `<div><strong>${spec.k4}</strong>${spec.v4}</div>`;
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
        const currentIndex = stageOrder.indexOf(link.dataset.stage);
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          const next = stageOrder[(currentIndex + 1) % stageOrder.length];
          selectStage(next);
          const nextBtn = stageLinks.find(btn => btn.dataset.stage === next);
          if (nextBtn) nextBtn.focus();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          const prev = stageOrder[(currentIndex - 1 + stageOrder.length) % stageOrder.length];
          selectStage(prev);
          const prevBtn = stageLinks.find(btn => btn.dataset.stage === prev);
          if (prevBtn) prevBtn.focus();
        }
      });
    });

    if (site.paper && typeof site.paper.getRisoUrl === 'function') {
      const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'paper';
      const url = site.paper.getRisoUrl(theme);
      document.querySelectorAll('#matRisoImg, [data-riso-img]').forEach(image => {
        image.setAttribute('href', url);
      });
    }

    renderMedallion();
  }

  initMedallion();
  renderFilters();
  renderCatalog();
  if (window.location.hash === '#curriculo') openResume();

  site.app = { openResume, closeSheets };
})();
