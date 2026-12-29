(function () {
  'use strict';

  const site = window.CamaraSite = window.CamaraSite || {};

  // Paletas exatas amostradas das capturas originais do Power BI
  const PBI_BLUE = '#1E50AA';
  const PBI_BLUE_ACTIVE = '#12377A';

  const PBI_RISCO_COLORS = {
    Vermelho: '#C10621',
    Azul: '#2774D3',
    Laranja: '#FA7F0F',
    Branco: '#B3B3B3',
    Amarelo: '#F9BB1F',
    Verde: '#197E14'
  };

  const PBI_DONUT_COLORS = {
    'CLÍNICA MÉDICA': '#1E50AA',
    'PEDIATRIA': '#2EACDF',
    'CIRURGIA GERAL': '#166852',
    'ORTOPEDIA E TRAUMATOLOGIA': '#54C30F'
  };

  const PBI_DONUT_LEGEND_LABELS = {
    'CLÍNICA MÉDICA': 'CLÍNICA MÉDICA',
    'PEDIATRIA': 'PEDIATRIA',
    'CIRURGIA GERAL': 'CIRURGIA GERAL',
    'ORTOPEDIA E TRAUMATOLOGIA': 'ORTOPEDIA E TRAU...'
  };

  const PBI_SCATTER_SPEC = {
    'CIRURGIA GERAL': { color: '#F4A261', shape: 'square', label: 'CIRURGIA GERAL' },
    'CLÍNICA MÉDICA': { color: '#1E50AA', shape: 'circle', label: 'CLÍNICA MÉDICA' },
    'ORTOPEDIA E TRAUMATOLOGIA': { color: '#2EACDF', shape: 'diamond', label: 'ORTOPEDIA' },
    'PEDIATRIA': { color: '#54C30F', shape: 'triangle', label: 'PEDIATRIA' }
  };

  const SCATTER_ORDER = [
    'CIRURGIA GERAL',
    'CLÍNICA MÉDICA',
    'ORTOPEDIA E TRAUMATOLOGIA',
    'PEDIATRIA'
  ];

  function fmtInt(n) {
    return Math.round(n).toLocaleString('pt-BR');
  }

  function fmtDec(n, digits) {
    return Number(n).toLocaleString('pt-BR', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  }

  function fmtKpiCount(n) {
    if (n >= 10000) return `${Math.round(n / 1000)} Mil`;
    if (n >= 1000) return `${fmtDec(n / 1000, 2)} Mil`;
    return fmtInt(n);
  }

  function fmtDonutValue(n) {
    if (n >= 1000) return `${Math.round(n / 1000)} Mil`;
    return fmtInt(n);
  }

  function esc(v) {
    return String(v).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[ch]);
  }

  function shapePath(shape, cx, cy, r) {
    if (shape === 'square') {
      return `<rect x="${(cx - r).toFixed(2)}" y="${(cy - r).toFixed(2)}" width="${(r * 2).toFixed(2)}" height="${(r * 2).toFixed(2)}"`;
    }
    if (shape === 'diamond') {
      const d = r * 1.28;
      return `<polygon points="${cx.toFixed(2)},${(cy - d).toFixed(2)} ${(cx + d).toFixed(2)},${cy.toFixed(2)} ${cx.toFixed(2)},${(cy + d).toFixed(2)} ${(cx - d).toFixed(2)},${cy.toFixed(2)}"`;
    }
    if (shape === 'triangle') {
      const h = r * 1.32;
      return `<polygon points="${cx.toFixed(2)},${(cy - h).toFixed(2)} ${(cx + h).toFixed(2)},${(cy + r).toFixed(2)} ${(cx - h).toFixed(2)},${(cy + r).toFixed(2)}"`;
    }
    return `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r.toFixed(2)}"`;
  }

  function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function arcPath(cx, cy, rOuter, rInner, startAngle, endAngle) {
    const sweep = Math.min(endAngle - startAngle, 359.999);
    const ea = startAngle + sweep;
    const p1 = polarToCartesian(cx, cy, rOuter, ea);
    const p2 = polarToCartesian(cx, cy, rOuter, startAngle);
    const p3 = polarToCartesian(cx, cy, rInner, startAngle);
    const p4 = polarToCartesian(cx, cy, rInner, ea);
    const largeArc = sweep > 180 ? 1 : 0;
    return [
      `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
      `A ${rOuter} ${rOuter} 0 ${largeArc} 0 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
      `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
      `A ${rInner} ${rInner} 0 ${largeArc} 1 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
      'Z'
    ].join(' ');
  }

  function pillBadgeSvg(cx, cy, text, opts) {
    const o = opts || {};
    const fs = o.fontSize || 9.2;
    const padX = o.padX || 4.5;
    const h = o.height || 14.5;
    const estW = Math.max(18, text.length * (fs * 0.56) + padX * 2);
    const fill = o.fill || 'rgba(210, 214, 218, 0.85)';
    const textColor = o.color || '#1E1E1E';
    const x = cx - estW / 2;
    const y = cy - h / 2;
    return (
      `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${estW.toFixed(1)}" height="${h.toFixed(1)}" rx="3.2" fill="${fill}" />` +
      `<text x="${cx.toFixed(1)}" y="${(cy + fs * 0.34).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="${o.weight || 500}" fill="${textColor}">${esc(text)}</text>`
    );
  }

  function logoHospitalSvg() {
    // Cruz arredondada em 4 pétalas (azul royal superior/direita, ciano esquerda/inferior)
    return `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="21" y="4" width="22" height="24" rx="5" fill="#1E50AA" />
        <rect x="36" y="21" width="24" height="22" rx="5" fill="#1E50AA" />
        <rect x="4" y="21" width="24" height="22" rx="5" fill="#2EACDF" />
        <rect x="21" y="36" width="22" height="24" rx="5" fill="#2EACDF" />
        <path d="M23 23H41V41H23V23Z" fill="#FFFFFF" />
        <path d="M23 23H33C38.5 23 41 25.5 41 31V41H31C25.5 41 23 38.5 23 33V23Z" fill="#2EACDF" fill-opacity="0.18" />
        <path d="M23 23H41V41C31 41 23 33 23 23Z" fill="#FFFFFF" />
        <path d="M23 21H32C38.6 21 43 25.4 43 32V41" stroke="#1E50AA" stroke-width="4" stroke-linecap="round" opacity="0" />
        <rect x="23" y="23" width="18" height="18" rx="2" fill="#FFFFFF" />
        <path d="M21 21H31C37.627 21 43 26.373 43 33V43" stroke="#1E50AA" stroke-width="4.5" stroke-linejoin="round" fill="none" />
        <path d="M43 43H33C26.373 43 21 37.627 21 31V21" stroke="#2EACDF" stroke-width="4.5" stroke-linejoin="round" fill="none" />
      </svg>
    `;
  }

  function iconVisaoGeralSvg() {
    return `
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2.5" fill="#89C9CF" stroke="#3D6B73" stroke-width="1.6" />
        <path d="M8.5 7.5v9M15.5 7.5v9M8.5 12h7" stroke="#2F5961" stroke-width="2.1" stroke-linecap="square" />
      </svg>
    `;
  }

  function iconMediaTempoSvg() {
    return `
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="16.5" cy="6.5" r="3.5" fill="#D5DCE2" stroke="#5E6870" stroke-width="1.4" />
        <path d="M16.5 4.8v1.9l1.3.9" stroke="#5E6870" stroke-width="1.2" stroke-linecap="round" />
        <path d="M6.5 15.5a5 5 0 0 1 10 0" fill="#A2ABB3" stroke="#5E6870" stroke-width="1.4" />
        <rect x="3" y="15.5" width="18" height="3" rx="1" fill="#8C969F" stroke="#5E6870" stroke-width="1.2" />
      </svg>
    `;
  }

  function iconCalendarSvg() {
    return `
      <svg class="upa-date-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" stroke-width="1.2" />
        <path d="M2 6h12M5 1.8v2.4M11 1.8v2.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
      </svg>
    `;
  }

  function mountUpaDashboard(container, options) {
    if (!container) return;
    const opts = options || {};
    const dataUrl = opts.dataUrl || './data/upa-lagoa-santa-cube.json';

    container.innerHTML = `<div class="upa-dash"><div class="upa-empty">Carregando painel interativo anonimizado...</div></div>`;

    fetch(dataUrl)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => initWithData(container, data, opts))
      .catch(err => {
        console.error('Erro ao carregar cubo da UPA:', err);
        container.innerHTML = `<div class="upa-dash"><div class="upa-empty">Não foi possível carregar os dados anonimizados (${esc(err.message)}).</div></div>`;
      });
  }

  function initWithData(container, data, opts) {
    const state = {
      page: 'geral',
      monthStart: 0,
      monthEnd: 11,
      monthClick: null,
      risco: null,
      esp: null,
      medico: null
    };

    const root = document.createElement('div');
    root.className = 'upa-dash';

    const tooltip = document.createElement('div');
    tooltip.className = 'upa-tooltip';
    tooltip.setAttribute('role', 'status');
    tooltip.setAttribute('aria-hidden', 'true');

    container.innerHTML = '';
    container.appendChild(root);

    function getRiscoColor(riscoObj) {
      return PBI_RISCO_COLORS[riscoObj.cor] || riscoObj.color;
    }

    function getDonutColor(espObj) {
      return PBI_DONUT_COLORS[espObj.key] || espObj.color;
    }

    function getScatterSpec(espObj) {
      return PBI_SCATTER_SPEC[espObj.key] || {
        color: espObj.color,
        shape: espObj.shape,
        label: espObj.key
      };
    }

    function showTooltip(event, html) {
      tooltip.innerHTML = html;
      tooltip.classList.add('is-visible');
      positionTooltip(event);
    }

    function positionTooltip(event) {
      const pad = 12;
      const w = tooltip.offsetWidth || 180;
      const h = tooltip.offsetHeight || 64;
      let left = event.clientX + pad;
      let top = event.clientY - h - 8;
      if (left + w > window.innerWidth - 8) left = event.clientX - w - pad;
      if (top < 8) top = event.clientY + pad;
      tooltip.style.left = `${Math.max(8, left)}px`;
      tooltip.style.top = `${Math.max(8, top)}px`;
    }

    function hideTooltip() {
      tooltip.classList.remove('is-visible');
    }

    function matchesFilters(row, ignoreKey) {
      const [m, r, e, d] = row;
      if (m < state.monthStart || m > state.monthEnd) return false;
      if (ignoreKey !== 'month' && state.monthClick !== null && m !== state.monthClick) return false;
      if (ignoreKey !== 'risco' && state.risco !== null && r !== state.risco) return false;
      if (ignoreKey !== 'esp' && state.esp !== null && e !== state.esp) return false;
      if (ignoreKey !== 'medico' && state.medico !== null && d !== state.medico) return false;
      return true;
    }

    function computeAggregates() {
      let total = 0;
      let wCount = 0;
      let wSum = 0;

      const byMonth = Array.from({ length: 12 }, () => ({ atend: 0, wCount: 0, wSum: 0 }));
      const byEsp = data.especialidades.map(() => ({ atend: 0, wCount: 0, wSum: 0 }));
      const byRisco = data.riscos.map(() => ({ atend: 0, wCount: 0, wSum: 0 }));
      const byMed = new Map();

      for (let i = 0; i < data.rows.length; i += 1) {
        const row = data.rows[i];
        const [m, r, e, d, atend, wc, ws] = row;

        if (matchesFilters(row, null)) {
          total += atend;
          wCount += wc;
          wSum += ws;
        }
        if (matchesFilters(row, 'month')) {
          byMonth[m].atend += atend;
          byMonth[m].wCount += wc;
          byMonth[m].wSum += ws;
        }
        if (matchesFilters(row, 'esp')) {
          byEsp[e].atend += atend;
          byEsp[e].wCount += wc;
          byEsp[e].wSum += ws;
        }
        if (matchesFilters(row, 'risco')) {
          byRisco[r].atend += atend;
          byRisco[r].wCount += wc;
          byRisco[r].wSum += ws;
        }
        if (matchesFilters(row, 'medico')) {
          let item = byMed.get(d);
          if (!item) {
            item = { id: d, atend: 0, wCount: 0, wSum: 0 };
            byMed.set(d, item);
          }
          item.atend += atend;
          item.wCount += wc;
          item.wSum += ws;
        }
      }

      let activeMonths = 0;
      let activeDays = 0;
      if (state.monthClick !== null) {
        activeMonths = 1;
        activeDays = data.meses[state.monthClick].days;
      } else {
        for (let m = state.monthStart; m <= state.monthEnd; m += 1) {
          activeMonths += 1;
          activeDays += data.meses[m].days;
        }
      }

      const avgMonth = activeMonths > 0 ? total / activeMonths : 0;
      const avgDay = activeDays > 0 ? total / activeDays : 0;
      const avgWait = wCount > 0 ? wSum / wCount : 0;

      const medList = Array.from(byMed.values())
        .filter(item => item.atend > 0 && item.wCount > 0)
        .map(item => ({
          id: item.id,
          nome: data.medicos[item.id].nome,
          esp: data.medicos[item.id].esp,
          atend: item.atend,
          wait: item.wSum / item.wCount
        }));

      return {
        total,
        wCount,
        avgMonth,
        avgDay,
        avgWait,
        activeMonths,
        activeDays,
        byMonth,
        byEsp,
        byRisco,
        medList
      };
    }

    function clearFilters() {
      state.monthStart = 0;
      state.monthEnd = 11;
      state.monthClick = null;
      state.risco = null;
      state.esp = null;
      state.medico = null;
      render();
    }

    function toggleFilter(key, value) {
      state[key] = state[key] === value ? null : value;
      if (key === 'esp' && state.esp !== null && state.medico !== null) {
        if (data.medicos[state.medico].esp !== state.esp) {
          state.medico = null;
        }
      }
      render();
    }

    function buildActiveChips() {
      const chips = [];
      if (state.monthStart !== 0 || state.monthEnd !== 11) {
        chips.push({
          label: `Período: ${data.meses[state.monthStart].short} a ${data.meses[state.monthEnd].short}`,
          action: () => { state.monthStart = 0; state.monthEnd = 11; render(); }
        });
      }
      if (state.monthClick !== null) {
        chips.push({
          label: `Mês: ${data.meses[state.monthClick].name}`,
          action: () => { state.monthClick = null; render(); }
        });
      }
      if (state.risco !== null) {
        chips.push({
          label: `Risco: ${data.riscos[state.risco].label}`,
          action: () => { state.risco = null; render(); }
        });
      }
      if (state.esp !== null) {
        chips.push({
          label: `Especialidade: ${data.especialidades[state.esp].short}`,
          action: () => { state.esp = null; render(); }
        });
      }
      if (state.medico !== null) {
        chips.push({
          label: `Médico: ${data.medicos[state.medico].nome}`,
          action: () => { state.medico = null; render(); }
        });
      }
      return chips;
    }

    function buildSidebar(chips) {
      const medOptions = data.medicos
        .filter(m => state.esp === null || m.esp === state.esp)
        .map(m => `<option value="${m.id}"${state.medico === m.id ? ' selected' : ''}>${esc(m.nome)}</option>`)
        .join('');

      const monthOptsStart = data.meses
        .map((m, i) => `<option value="${i}"${state.monthStart === i ? ' selected' : ''}>${esc(m.short)}/${data.meta.ano}</option>`)
        .join('');

      const monthOptsEnd = data.meses
        .map((m, i) => `<option value="${i}"${state.monthEnd === i ? ' selected' : ''}>${esc(m.short)}/${data.meta.ano}</option>`)
        .join('');

      const riscoOpts = data.riscos
        .map((r, i) => `<option value="${i}"${state.risco === i ? ' selected' : ''}>${esc(r.label)}</option>`)
        .join('');

      const espOpts = data.especialidades
        .map((e, i) => `<option value="${i}"${state.esp === i ? ' selected' : ''}>${esc(e.short)}</option>`)
        .join('');

      const leftPct = (state.monthStart / 11) * 100;
      const widthPct = ((state.monthEnd - state.monthStart) / 11) * 100;

      return `
        <aside class="upa-sidebar" aria-label="Navegação e filtros do painel">
          <div class="upa-brand">
            <div class="upa-brand-mark">${logoHospitalSvg()}</div>
            <div class="upa-brand-text" aria-label="Hospital Lindouro Avelar">
              <span class="upa-brand-line upa-brand-line--cyan">Hospital</span>
              <span class="upa-brand-line upa-brand-line--royal">Lindouro</span>
              <span class="upa-brand-line upa-brand-line--royal">Avelar</span>
            </div>
          </div>

          <nav class="upa-nav" role="tablist" aria-label="Páginas do painel">
            <button type="button" role="tab" aria-selected="${state.page === 'geral'}" class="upa-nav-btn${state.page === 'geral' ? ' is-active' : ''}" data-upa-page="geral" data-simple-event="switch_upa_tab" data-simple-event-tab="geral">
              ${iconVisaoGeralSvg()}
              <span>Visão Geral</span>
            </button>
            <button type="button" role="tab" aria-selected="${state.page === 'tempo'}" class="upa-nav-btn${state.page === 'tempo' ? ' is-active' : ''}" data-upa-page="tempo" data-simple-event="switch_upa_tab" data-simple-event-tab="tempo">
              ${iconMediaTempoSvg()}
              <span>Média Tempo</span>
            </button>
          </nav>

          <div class="upa-period-box" role="group" aria-label="Filtro de período em 2024">
            <div class="upa-period-inputs">
              <div class="upa-date-field">
                <select class="upa-date-select" id="upaMonthStart" aria-label="Mês inicial">${monthOptsStart}</select>
                ${iconCalendarSvg()}
              </div>
              <div class="upa-date-field">
                <select class="upa-date-select" id="upaMonthEnd" aria-label="Mês final">${monthOptsEnd}</select>
                ${iconCalendarSvg()}
              </div>
            </div>
            <div class="upa-range-slider">
              <div class="upa-range-track">
                <div class="upa-range-fill" id="upaRangeFill" style="left:${leftPct.toFixed(2)}%;width:${widthPct.toFixed(2)}%"></div>
              </div>
              <input type="range" class="upa-range-input" id="upaRangeStart" min="0" max="11" step="1" value="${state.monthStart}" aria-label="Início do período" />
              <input type="range" class="upa-range-input" id="upaRangeEnd" min="0" max="11" step="1" value="${state.monthEnd}" aria-label="Fim do período" />
            </div>
          </div>

          <div class="upa-filters">
            <label class="upa-slicer-card">
              <span class="upa-slicer-label">Class. de Risco</span>
              <select class="upa-select" id="upaRisco">
                <option value="">Todos</option>
                ${riscoOpts}
              </select>
            </label>

            <label class="upa-slicer-card">
              <span class="upa-slicer-label">Especialidade</span>
              <select class="upa-select" id="upaEsp">
                <option value="">Todos</option>
                ${espOpts}
              </select>
            </label>

            <label class="upa-slicer-card">
              <span class="upa-slicer-label">Médico</span>
              <select class="upa-select" id="upaMedico">
                <option value="">Todos</option>
                ${medOptions}
              </select>
            </label>

            <button type="button" class="upa-clear-btn" id="upaClearBtn"${chips.length === 0 ? ' disabled' : ''}>
              Limpar Filtros
            </button>
          </div>
        </aside>
      `;
    }

    function buildMonthlyBarsSvg(agg) {
      const W = 740;
      const H = 200;
      const padL = 10;
      const padR = 10;
      const padT = 26;
      const padB = 26;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const maxVal = Math.max(1, ...agg.byMonth.map(b => b.atend));
      const slot = plotW / 12;
      const barW = slot * 0.72;

      const bars = agg.byMonth.map((b, i) => {
        const inRange = i >= state.monthStart && i <= state.monthEnd;
        const h = inRange ? (b.atend / maxVal) * plotH : 0;
        const x = padL + i * slot + (slot - barW) / 2;
        const y = padT + plotH - h;
        const isSelected = state.monthClick === i;
        const isDimmed = !inRange || (state.monthClick !== null && !isSelected);
        const avgW = b.wCount > 0 ? b.wSum / b.wCount : 0;
        const pct = agg.total > 0 ? (b.atend / agg.total) * 100 : 0;
        const tip = `<strong>${esc(data.meses[i].name)} / ${data.meta.ano}</strong>Atendimentos: ${fmtInt(b.atend)}<br>Fatia do período: ${fmtDec(pct, 1)}%<br>Espera média: ${fmtDec(avgW, 1)} min`;
        const monthLower = data.meses[i].name.toLowerCase();
        return `
          <g class="upa-interactive${isDimmed ? ' is-dimmed' : ''}" data-upa-month="${i}" data-upa-tip="${esc(tip)}">
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" fill="${isSelected ? PBI_BLUE_ACTIVE : PBI_BLUE}" />
            ${inRange && b.atend > 0 ? pillBadgeSvg(x + barW / 2, Math.max(10, y - 11), fmtInt(b.atend), { fontSize: 9.2, height: 14.5 }) : ''}
            <text x="${(x + barW / 2).toFixed(1)}" y="${(H - 8).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="${isSelected ? '700' : '400'}" fill="${inRange ? '#333333' : '#9AA3AD'}">${esc(monthLower)}</text>
          </g>
        `;
      }).join('');

      return `
        <svg class="upa-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Quantidade de atendimentos por mês">
          ${bars}
        </svg>
      `;
    }

    function buildDonutMarkup(agg) {
      const espTotal = agg.byEsp.reduce((s, e) => s + e.atend, 0);
      if (espTotal === 0) {
        return `<div class="upa-empty">Sem dados para os filtros selecionados.</div>`;
      }

      const cx = 148;
      const cy = 108;
      const rOut = 68;
      const rIn = 40;
      let cursor = 0;

      const slices = [];
      const callouts = [];

      data.especialidades.forEach((e, i) => {
        const val = agg.byEsp[i].atend;
        if (val <= 0) return;
        const startA = cursor;
        const sweep = (val / espTotal) * 360;
        const endA = startA + sweep;
        const midA = startA + sweep / 2;
        cursor = endA;

        const color = getDonutColor(e);
        const pct = (val / espTotal) * 100;
        const avgW = agg.byEsp[i].wCount > 0 ? agg.byEsp[i].wSum / agg.byEsp[i].wCount : 0;
        const isSelected = state.esp === i;
        const isDimmed = state.esp !== null && !isSelected;
        const pathD = arcPath(cx, cy, rOut, rIn, startA, endA);
        const tip = `<strong>${esc(e.short)}</strong>Atendimentos: ${fmtInt(val)} (${fmtDec(pct, 2)}%)<br>Espera média: ${fmtDec(avgW, 1)} min`;

        slices.push(
          `<path d="${pathD}" fill="${color}" class="upa-interactive${isDimmed ? ' is-dimmed' : ''}${isSelected ? ' is-selected' : ''}" data-upa-esp="${i}" data-upa-tip="${esc(tip)}" />`
        );

        const pStart = polarToCartesian(cx, cy, rOut, midA);
        const pElbow = polarToCartesian(cx, cy, rOut + 9, midA);
        const isRight = Math.sin((midA * Math.PI) / 180) >= 0;

        callouts.push({
          idx: i,
          isRight,
          isDimmed,
          pStart,
          pElbow,
          y: pElbow.y,
          valText: fmtDonutValue(val),
          pctText: `(${fmtDec(pct, 2)}%)`,
          singleLine: pct >= 50 || pct < 10
        });
      });

      // Resolve colisão vertical nos callouts de cada lado
      function spreadSide(list) {
        list.sort((a, b) => a.y - b.y);
        const minGap = 24;
        for (let i = 1; i < list.length; i += 1) {
          if (list[i].y - list[i - 1].y < minGap) {
            list[i].y = list[i - 1].y + minGap;
          }
        }
        const maxY = 196;
        for (let i = list.length - 1; i >= 0; i -= 1) {
          if (list[i].y > maxY) list[i].y = maxY;
          if (i > 0 && list[i].y - list[i - 1].y < minGap) {
            list[i - 1].y = list[i].y - minGap;
          }
        }
        const minY = 16;
        if (list.length && list[0].y < minY) {
          const shift = minY - list[0].y;
          list.forEach(c => { c.y += shift; });
        }
      }

      spreadSide(callouts.filter(c => !c.isRight));
      spreadSide(callouts.filter(c => c.isRight));

      const calloutsSvg = callouts.map(c => {
        const endX = c.isRight ? c.pElbow.x + 10 : c.pElbow.x - 10;
        const textX = c.isRight ? endX + 4 : endX - 4;
        const anchor = c.isRight ? 'start' : 'end';
        const op = c.isDimmed ? '0.28' : '1';
        const label = c.singleLine
          ? `<text x="${textX.toFixed(1)}" y="${(c.y + 3).toFixed(1)}" text-anchor="${anchor}" font-size="9.2" fill="#3D434A" opacity="${op}">${esc(c.valText)} ${esc(c.pctText)}</text>`
          : (
            `<text x="${textX.toFixed(1)}" y="${(c.y - 2).toFixed(1)}" text-anchor="${anchor}" font-size="9.2" fill="#3D434A" opacity="${op}">${esc(c.valText)}</text>` +
            `<text x="${textX.toFixed(1)}" y="${(c.y + 9).toFixed(1)}" text-anchor="${anchor}" font-size="9" fill="#4A4D52" opacity="${op}">${esc(c.pctText)}</text>`
          );
        return (
          `<polyline points="${c.pStart.x.toFixed(1)},${c.pStart.y.toFixed(1)} ${c.pElbow.x.toFixed(1)},${c.y.toFixed(1)} ${endX.toFixed(1)},${c.y.toFixed(1)}" fill="none" stroke="#B0B7BF" stroke-width="0.9" opacity="${op}" />` +
          label
        );
      }).join('');

      const legend = data.especialidades.map((e, i) => {
        const color = getDonutColor(e);
        const isSelected = state.esp === i;
        const isDimmed = state.esp !== null && !isSelected;
        const lbl = PBI_DONUT_LEGEND_LABELS[e.key] || e.short;
        return `
          <li>
            <button type="button" class="upa-legend-btn${isSelected ? ' is-active' : ''}${isDimmed ? ' is-dimmed' : ''}" data-upa-esp="${i}">
              <span class="upa-legend-dot" style="background:${color}"></span>
              <span class="upa-legend-name">${esc(lbl)}</span>
            </button>
          </li>
        `;
      }).join('');

      return `
        <div class="upa-donut-layout">
          <div class="upa-donut-legend-wrap">
            <div class="upa-donut-legend-title">Especialidade</div>
            <ul class="upa-donut-legend">${legend}</ul>
          </div>
          <svg class="upa-svg" viewBox="0 0 322 216" role="img" aria-label="Quantidade de atendimentos por especialidade">
            ${slices.join('')}
            ${calloutsSvg}
          </svg>
        </div>
      `;
    }

    function buildManchesterBars(agg, mode) {
      const W = 430;
      const H = 224;
      const padL = 104;
      const padR = 46;
      const padT = 8;
      const padB = 34;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      const items = data.riscos.map((r, i) => {
        const b = agg.byRisco[i];
        const avgW = b.wCount > 0 ? b.wSum / b.wCount : 0;
        return {
          idx: i,
          label: r.label,
          color: getRiscoColor(r),
          atend: b.atend,
          avgW
        };
      });

      const isCount = mode === 'count';
      if (isCount) {
        items.sort((a, b) => a.atend - b.atend);
      } else {
        // Ordem crescente fiel à captura da Página 2 (MUITO URGENTE 14 no topo até NÃO URGENTE 106)
        items.sort((a, b) => a.avgW - b.avgW);
      }

      const maxLog = isCount ? 5.0 : 2.18;
      const ticks = isCount ? [1, 100, 10000] : [1, 10, 100];
      const axisTitle = isCount ? 'Quantidade de Atendimentos' : 'Média de Tempo de Espera (min)';

      const toW = val => {
        if (val <= 0) return 0;
        return Math.max(0, Math.min(plotW, (Math.log10(Math.max(1, val)) / maxLog) * plotW));
      };

      const gridSvg = ticks.map(t => {
        const gx = padL + toW(t);
        return (
          `<line x1="${gx.toFixed(1)}" y1="${padT}" x2="${gx.toFixed(1)}" y2="${padT + plotH}" stroke="#E5E9EF" stroke-width="1" stroke-dasharray="2 3" />` +
          `<text x="${gx.toFixed(1)}" y="${(padT + plotH + 14).toFixed(1)}" text-anchor="middle" font-size="9" fill="#606770">${t >= 1000 ? fmtInt(t) : t}</text>`
        );
      }).join('');

      const rowStep = plotH / items.length;
      const barH = Math.min(21, rowStep * 0.7);

      const barsSvg = items.map((it, rowIdx) => {
        const val = isCount ? it.atend : it.avgW;
        const bw = toW(val);
        const cy = padT + rowIdx * rowStep + rowStep / 2;
        const by = cy - barH / 2;
        const isSelected = state.risco === it.idx;
        const isDimmed = state.risco !== null && !isSelected;
        const share = agg.total > 0 ? (it.atend / agg.total) * 100 : 0;
        const tip = isCount
          ? `<strong>${esc(it.label)}</strong>Atendimentos: ${fmtInt(it.atend)} (${fmtDec(share, 2)}%)<br>Espera média: ${fmtDec(it.avgW, 1)} min`
          : `<strong>${esc(it.label)}</strong>Espera média: ${fmtDec(it.avgW, 1)} min<br>Atendimentos: ${fmtInt(it.atend)}`;

        const textVal = isCount ? fmtInt(it.atend) : String(Math.round(it.avgW));
        const inside = isCount && bw / plotW >= 0.74;
        const estPillW = Math.max(20, textVal.length * 5.2 + 9);
        const pillCx = inside
          ? padL + bw - estPillW / 2 - 4
          : padL + bw + estPillW / 2 + 5;
        const pillFill = inside ? 'rgba(235, 238, 242, 0.72)' : 'rgba(210, 214, 218, 0.85)';

        return `
          <g class="upa-interactive${isDimmed ? ' is-dimmed' : ''}" data-upa-risco="${it.idx}" data-upa-tip="${esc(tip)}">
            <text x="${(padL - 8).toFixed(1)}" y="${(cy + 3.2).toFixed(1)}" text-anchor="end" font-size="9" font-weight="${isSelected ? '700' : '500'}" fill="${isSelected ? '#1E50AA' : '#5C636A'}">${esc(it.label)}</text>
            <rect x="${padL}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${barH.toFixed(1)}" fill="${it.color}"${isSelected ? ' stroke="#111820" stroke-width="1.2"' : ''} />
            ${val > 0 ? pillBadgeSvg(pillCx, cy, textVal, { fontSize: 8.8, height: 13.5, padX: 4, fill: pillFill }) : ''}
          </g>
        `;
      }).join('');

      return `
        <svg class="upa-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(axisTitle)} por classificação de risco">
          ${gridSvg}
          ${barsSvg}
          <text x="${(padL + plotW / 2).toFixed(1)}" y="${H - 4}" text-anchor="middle" font-size="10" font-weight="600" fill="#252423">${esc(axisTitle)}</text>
        </svg>
      `;
    }

    function buildMonthlyLineSvg(agg) {
      const W = 740;
      const H = 196;
      const padL = 26;
      const padR = 26;
      const padT = 26;
      const padB = 28;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      const vals = agg.byMonth.map((b, i) => ({
        i,
        inRange: i >= state.monthStart && i <= state.monthEnd && b.wCount > 0,
        val: b.wCount > 0 ? b.wSum / b.wCount : 0,
        atend: b.atend
      }));
      const activeVals = vals.filter(v => v.inRange);
      if (!activeVals.length) {
        return `<div class="upa-empty">Sem dados para o período selecionado.</div>`;
      }

      const rawMin = Math.min(...activeVals.map(v => v.val));
      const rawMax = Math.max(...activeVals.map(v => v.val));
      const span = Math.max(10, rawMax - rawMin);
      const minVal = Math.max(0, rawMin - span * 0.25);
      const maxVal = rawMax + span * 0.22;

      const slot = plotW / 12;
      const toX = idx => padL + idx * slot + slot / 2;
      const toY = v => padT + plotH - ((v - minVal) / (maxVal - minVal)) * plotH;

      const pts = activeVals.map(v => `${toX(v.i).toFixed(1)},${toY(v.val).toFixed(1)}`);

      const nodes = vals.map(v => {
        const x = toX(v.i);
        const monthLower = data.meses[v.i].name.toLowerCase();
        if (!v.inRange) {
          return `<text x="${x.toFixed(1)}" y="${(H - 8).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#A0AAB5">${esc(monthLower)}</text>`;
        }
        const y = toY(v.val);
        const isSelected = state.monthClick === v.i;
        const isDimmed = state.monthClick !== null && !isSelected;

        // Alterna rótulo abaixo nos vales ou no início descendo forte, igual ao Power BI
        const prev = vals[v.i - 1];
        const next = vals[v.i + 1];
        const placeBelow =
          (v.i === activeVals[0].i && next && next.inRange && next.val < v.val) ||
          (prev && prev.inRange && next && next.inRange && v.val <= prev.val && v.val <= next.val);
        const labelY = placeBelow
          ? Math.min(padT + plotH + 2, y + 16)
          : Math.max(11, y - 15);

        const tip = `<strong>${esc(data.meses[v.i].name)} / ${data.meta.ano}</strong>Espera média: ${fmtDec(v.val, 1)} min<br>Atendimentos: ${fmtInt(v.atend)}`;
        return `
          <g class="upa-interactive${isDimmed ? ' is-dimmed' : ''}" data-upa-month="${v.i}" data-upa-tip="${esc(tip)}">
            <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="transparent" />
            ${isSelected ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.8" fill="${PBI_BLUE}" stroke="#FFFFFF" stroke-width="1.5" />` : ''}
            ${pillBadgeSvg(x, labelY, String(Math.round(v.val)), { fontSize: 9.2, height: 14.5 })}
            <text x="${x.toFixed(1)}" y="${(H - 8).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="${isSelected ? '700' : '400'}" fill="#333333">${esc(monthLower)}</text>
          </g>
        `;
      }).join('');

      return `
        <svg class="upa-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Média de tempo de espera por mês">
          <polyline points="${pts.join(' ')}" fill="none" stroke="${PBI_BLUE}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" />
          ${nodes}
        </svg>
      `;
    }

    function buildScatterSvg(agg) {
      const list = agg.medList;
      if (!list.length) {
        return `<div class="upa-empty">Sem médicos para os filtros selecionados.</div>`;
      }

      const W = 456;
      const H = 216;
      const padL = 48;
      const padR = 14;
      const padT = 10;
      const padB = 34;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      // Eixo X log10(10..1000 min), Eixo Y log10(1..10000 atendimentos)
      const xMin = 1;
      const xMax = 3;
      const yMin = 0;
      const yMax = 4;

      const toX = w => padL + ((Math.max(xMin, Math.min(xMax, Math.log10(Math.max(10, w)))) - xMin) / (xMax - xMin)) * plotW;
      const toY = a => padT + plotH - ((Math.max(yMin, Math.min(yMax, Math.log10(Math.max(1, a)))) - yMin) / (yMax - yMin)) * plotH;

      const avgMedAtend = list.reduce((s, m) => s + m.atend, 0) / list.length;
      const avgWaitX = toX(agg.avgWait);
      const avgAtendY = toY(avgMedAtend);

      const xTicks = [10, 100, 1000].map(t => {
        const tx = toX(t);
        return (
          `<line x1="${tx.toFixed(1)}" y1="${padT}" x2="${tx.toFixed(1)}" y2="${padT + plotH}" stroke="#E5E9EF" stroke-width="1" stroke-dasharray="2 3" />` +
          `<text x="${tx.toFixed(1)}" y="${padT + plotH + 13}" text-anchor="middle" font-size="8.8" fill="#5C636A">${t}</text>`
        );
      }).join('');

      const yTicks = [1, 10, 100, 1000, 10000].map(t => {
        const ty = toY(t);
        return (
          `<line x1="${padL}" y1="${ty.toFixed(1)}" x2="${W - padR}" y2="${ty.toFixed(1)}" stroke="#F0F3F6" stroke-width="0.9" />` +
          `<text x="${padL - 6}" y="${(ty + 3).toFixed(1)}" text-anchor="end" font-size="8.8" fill="#5C636A">${t >= 1000 ? fmtInt(t) : t}</text>`
        );
      }).join('');

      const dots = list.map(m => {
        const e = data.especialidades[m.esp];
        const spec = getScatterSpec(e);
        const cx = toX(m.wait);
        const cy = toY(m.atend);
        const isSelected = state.medico === m.id;
        const isDimmed = state.medico !== null && !isSelected;
        const r = isSelected ? 5.6 : 3.8;
        const tip = `<strong>${esc(m.nome)}</strong>${esc(e.short)}<br>Atendimentos: ${fmtInt(m.atend)}<br>Espera média: ${fmtDec(m.wait, 1)} min`;
        return `${shapePath(spec.shape, cx, cy, r)} fill="${spec.color}" fill-opacity="${isDimmed ? '0.2' : '0.92'}" stroke="${isSelected ? '#111820' : '#2B3440'}" stroke-width="${isSelected ? '1.5' : '0.65'}" class="upa-interactive${isDimmed ? ' is-dimmed' : ''}" data-upa-medico="${m.id}" data-upa-tip="${esc(tip)}" />`;
      }).join('');

      // Legenda clicável em 1 linha na ordem fiel ao Power BI
      const espByKey = new Map(data.especialidades.map((e, i) => [e.key, { e, i }]));
      const legendItems = SCATTER_ORDER
        .map(key => espByKey.get(key))
        .filter(Boolean)
        .map(({ e, i }) => {
          const spec = getScatterSpec(e);
          const isSelected = state.esp === i;
          const isDimmed = state.esp !== null && !isSelected;
          return `
            <button type="button" class="upa-scatter-legend-btn${isSelected ? ' is-active' : ''}${isDimmed ? ' is-dimmed' : ''}" data-upa-esp="${i}">
              <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">${shapePath(spec.shape, 6, 6, 4.1)} fill="${spec.color}" stroke="#2B3440" stroke-width="0.4" /></svg>
              <span>${esc(spec.label)}</span>
            </button>
          `;
        }).join('');

      return `
        <div class="upa-scatter-legend">${legendItems}</div>
        <svg class="upa-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dispersão de médicos por espera média e volume">
          ${xTicks}
          ${yTicks}
          <line x1="${avgWaitX.toFixed(1)}" y1="${padT}" x2="${avgWaitX.toFixed(1)}" y2="${padT + plotH}" stroke="#767676" stroke-width="1.8" stroke-dasharray="5 4" />
          <line x1="${padL}" y1="${avgAtendY.toFixed(1)}" x2="${W - padR}" y2="${avgAtendY.toFixed(1)}" stroke="#767676" stroke-width="1.8" stroke-dasharray="5 4" />
          ${dots}
          <text x="${(avgWaitX - 5).toFixed(1)}" y="${(padT + plotH - 5).toFixed(1)}" text-anchor="end" font-size="8.8" font-weight="600" fill="#252423">${Math.round(agg.avgWait)}</text>
          <text x="${(padL + 3).toFixed(1)}" y="${Math.max(padT + 9, avgAtendY - 5).toFixed(1)}" font-size="8.8" font-weight="600" fill="#252423">${Math.round(avgMedAtend)}</text>
          <text x="${(padL + plotW / 2).toFixed(1)}" y="${H - 4}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#252423">Média Minutos de Espera (min)</text>
          <text transform="rotate(-90)" x="${-(padT + plotH / 2)}" y="11" text-anchor="middle" font-size="9.5" font-weight="600" fill="#252423">Quantidade de Atendimentos</text>
        </svg>
      `;
    }

    function render() {
      const agg = computeAggregates();
      const chips = buildActiveChips();
      const activeBar = chips.length
        ? `<div class="upa-active-bar">${chips.map((c, idx) => `<button type="button" class="upa-chip" data-upa-chip="${idx}">${esc(c.label)} <span aria-hidden="true">×</span></button>`).join('')}</div>`
        : '';

      const tipTotal = `<strong>Total de Atendimentos</strong>${fmtInt(agg.total)} registros únicos no recorte`;
      const tipMonth = `<strong>Média de Atendimentos Mês</strong>${fmtDec(agg.avgMonth, 1)} por mês (${agg.activeMonths} ${agg.activeMonths === 1 ? 'mês' : 'meses'})`;
      const tipDay = `<strong>Média Atendimentos Dia</strong>${fmtDec(agg.avgDay, 1)} por dia (${agg.activeDays} dias de ${data.meta.ano})`;
      const tipWait = `<strong>Média de Tempo de Espera</strong>${fmtDec(agg.avgWait, 2)} minutos no recorte`;

      const kpisHtml = state.page === 'geral'
        ? `
          <div class="upa-kpis">
            <div class="upa-kpi" data-upa-tip="${esc(tipTotal)}">
              <div class="upa-kpi-label">Total de Atendimentos</div>
              <div class="upa-kpi-value" id="upaKpiTotal">${fmtKpiCount(agg.total)}</div>
            </div>
            <div class="upa-kpi" data-upa-tip="${esc(tipMonth)}">
              <div class="upa-kpi-label">Média de Atendimentos Mês</div>
              <div class="upa-kpi-value">${fmtKpiCount(agg.avgMonth)}</div>
            </div>
            <div class="upa-kpi" data-upa-tip="${esc(tipDay)}">
              <div class="upa-kpi-label">Média Atendimentos Dia</div>
              <div class="upa-kpi-value">${fmtInt(agg.avgDay)}</div>
            </div>
            <div class="upa-kpi" data-upa-tip="${esc(tipWait)}">
              <div class="upa-kpi-label">Média de Tempo de Espera</div>
              <div class="upa-kpi-value" id="upaKpiWait">${Math.round(agg.avgWait)}</div>
            </div>
          </div>
        `
        : `
          <div class="upa-kpis upa-kpis--3">
            <div class="upa-kpi" data-upa-tip="${esc(tipMonth)}">
              <div class="upa-kpi-label">Média de Atendimentos Mês</div>
              <div class="upa-kpi-value">${fmtKpiCount(agg.avgMonth)}</div>
            </div>
            <div class="upa-kpi" data-upa-tip="${esc(tipWait)}">
              <div class="upa-kpi-label">Média de Tempo de Espera (min)</div>
              <div class="upa-kpi-value" id="upaKpiWait">${Math.round(agg.avgWait)}</div>
            </div>
            <div class="upa-kpi" data-upa-tip="${esc(tipDay)}">
              <div class="upa-kpi-label">Média Atendimentos Dia</div>
              <div class="upa-kpi-value">${fmtInt(agg.avgDay)}</div>
            </div>
          </div>
        `;

      const pageBody = state.page === 'geral'
        ? `
          <div class="upa-card">
            <h4 class="upa-card-title">Quantidade de Atendimentos</h4>
            <div class="upa-svg-wrap">${buildMonthlyBarsSvg(agg)}</div>
          </div>

          <div class="upa-chart-row">
            <div class="upa-card">
              <h4 class="upa-card-title">Quantidade de Atendimentos por Especialidade</h4>
              ${buildDonutMarkup(agg)}
            </div>
            <div class="upa-card">
              <h4 class="upa-card-title">Quantidade de Atendimentos por Classificação</h4>
              <div class="upa-svg-wrap">${buildManchesterBars(agg, 'count')}</div>
            </div>
          </div>
        `
        : `
          <div class="upa-card">
            <h4 class="upa-card-title">Média de Tempo de Espera</h4>
            <div class="upa-svg-wrap">${buildMonthlyLineSvg(agg)}</div>
          </div>

          <div class="upa-chart-row upa-chart-row--tempo">
            <div class="upa-card">
              <h4 class="upa-card-title">Média Tempo de Espera por Especialidade</h4>
              <div class="upa-svg-wrap">${buildScatterSvg(agg)}</div>
            </div>
            <div class="upa-card">
              <h4 class="upa-card-title">Média de tempo por Classificação</h4>
              <div class="upa-svg-wrap">${buildManchesterBars(agg, 'wait')}</div>
            </div>
          </div>
        `;

      const footerLink = opts.fullscreenUrl
        ? `<a href="${esc(opts.fullscreenUrl)}" target="_blank" rel="noopener noreferrer">Abrir em tela cheia ↗</a>`
        : '';

      root.innerHTML = `
        <div class="upa-dash-grid">
          ${buildSidebar(chips)}
          <div class="upa-main">
            ${kpisHtml}
            ${activeBar}
            ${pageBody}
          </div>
        </div>
        <div class="upa-footer">
          <span>${esc(data.meta.fonte)} | 172 médicos sintéticos | 0% deriva nos indicadores</span>
          ${footerLink}
        </div>
      `;

      // Manter tooltip dentro do root (funciona no top-layer de <dialog>)
      root.appendChild(tooltip);
      hideTooltip();

      // Eventos de navegação
      root.querySelectorAll('[data-upa-page]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.page = btn.dataset.upaPage;
          render();
        });
      });

      // Selects e dual-range slider sincronizados
      const ms = root.querySelector('#upaMonthStart');
      const me = root.querySelector('#upaMonthEnd');
      const rs = root.querySelector('#upaRangeStart');
      const re = root.querySelector('#upaRangeEnd');
      const rf = root.querySelector('#upaRangeFill');

      function updateSliderUi(sVal, eVal) {
        if (rf) {
          rf.style.left = `${(sVal / 11) * 100}%`;
          rf.style.width = `${((eVal - sVal) / 11) * 100}%`;
        }
        if (ms) ms.value = String(sVal);
        if (me) me.value = String(eVal);
      }

      if (ms && me) {
        ms.addEventListener('change', () => {
          const val = Number(ms.value);
          state.monthStart = val;
          if (state.monthEnd < val) state.monthEnd = val;
          state.monthClick = null;
          render();
        });
        me.addEventListener('change', () => {
          const val = Number(me.value);
          state.monthEnd = val;
          if (state.monthStart > val) state.monthStart = val;
          state.monthClick = null;
          render();
        });
      }

      if (rs && re) {
        rs.addEventListener('input', () => {
          let val = Number(rs.value);
          if (val > state.monthEnd) {
            val = state.monthEnd;
            rs.value = String(val);
          }
          state.monthStart = val;
          state.monthClick = null;
          updateSliderUi(state.monthStart, state.monthEnd);
        });
        rs.addEventListener('change', () => render());

        re.addEventListener('input', () => {
          let val = Number(re.value);
          if (val < state.monthStart) {
            val = state.monthStart;
            re.value = String(val);
          }
          state.monthEnd = val;
          state.monthClick = null;
          updateSliderUi(state.monthStart, state.monthEnd);
        });
        re.addEventListener('change', () => render());
      }

      const selRisco = root.querySelector('#upaRisco');
      if (selRisco) selRisco.addEventListener('change', () => {
        state.risco = selRisco.value === '' ? null : Number(selRisco.value);
        render();
      });

      const selEsp = root.querySelector('#upaEsp');
      if (selEsp) selEsp.addEventListener('change', () => {
        state.esp = selEsp.value === '' ? null : Number(selEsp.value);
        if (state.esp !== null && state.medico !== null && data.medicos[state.medico].esp !== state.esp) {
          state.medico = null;
        }
        render();
      });

      const selMed = root.querySelector('#upaMedico');
      if (selMed) selMed.addEventListener('change', () => {
        state.medico = selMed.value === '' ? null : Number(selMed.value);
        render();
      });

      const clearBtn = root.querySelector('#upaClearBtn');
      if (clearBtn) clearBtn.addEventListener('click', clearFilters);

      root.querySelectorAll('[data-upa-chip]').forEach(btn => {
        btn.addEventListener('click', () => {
          const chip = chips[Number(btn.dataset.upaChip)];
          if (chip) chip.action();
        });
      });

      // Cross-filtering por clique
      root.querySelectorAll('[data-upa-month]').forEach(el => {
        el.addEventListener('click', () => toggleFilter('monthClick', Number(el.dataset.upaMonth)));
      });
      root.querySelectorAll('[data-upa-esp]').forEach(el => {
        el.addEventListener('click', () => toggleFilter('esp', Number(el.dataset.upaEsp)));
      });
      root.querySelectorAll('[data-upa-risco]').forEach(el => {
        el.addEventListener('click', () => toggleFilter('risco', Number(el.dataset.upaRisco)));
      });
      root.querySelectorAll('[data-upa-medico]').forEach(el => {
        el.addEventListener('click', () => toggleFilter('medico', Number(el.dataset.upaMedico)));
      });

      // Tooltips
      root.querySelectorAll('[data-upa-tip]').forEach(el => {
        el.addEventListener('pointerenter', ev => showTooltip(ev, el.dataset.upaTip));
        el.addEventListener('pointermove', ev => positionTooltip(ev));
        el.addEventListener('pointerleave', hideTooltip);
      });
    }

    render();
  }

  site.mountUpaDashboard = mountUpaDashboard;
})();
