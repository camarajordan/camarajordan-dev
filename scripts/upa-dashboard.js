(function () {
  'use strict';

  const site = window.CamaraSite = window.CamaraSite || {};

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
      const d = r * 1.25;
      return `<polygon points="${cx.toFixed(2)},${(cy - d).toFixed(2)} ${(cx + d).toFixed(2)},${cy.toFixed(2)} ${cx.toFixed(2)},${(cy + d).toFixed(2)} ${(cx - d).toFixed(2)},${cy.toFixed(2)}"`;
    }
    if (shape === 'triangle') {
      const h = r * 1.3;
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

    function hasActiveFilters() {
      return (
        state.monthStart !== 0 ||
        state.monthEnd !== 11 ||
        state.monthClick !== null ||
        state.risco !== null ||
        state.esp !== null ||
        state.medico !== null
      );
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
        .map((m, i) => `<option value="${i}"${state.monthStart === i ? ' selected' : ''}>${esc(m.short)}</option>`)
        .join('');

      const monthOptsEnd = data.meses
        .map((m, i) => `<option value="${i}"${state.monthEnd === i ? ' selected' : ''}>${esc(m.short)}</option>`)
        .join('');

      const riscoOpts = data.riscos
        .map((r, i) => `<option value="${i}"${state.risco === i ? ' selected' : ''}>${esc(r.label)}</option>`)
        .join('');

      const espOpts = data.especialidades
        .map((e, i) => `<option value="${i}"${state.esp === i ? ' selected' : ''}>${esc(e.short)}</option>`)
        .join('');

      return `
        <aside class="upa-sidebar" aria-label="Navegação e filtros do painel">
          <div class="upa-brand">
            <div class="upa-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5V4z" fill="#1B4F9C"/>
              </svg>
            </div>
            <div>
              <div class="upa-brand-name">${esc(data.meta.unidade)}</div>
              <div class="upa-brand-sub">${esc(data.meta.subtitulo)} (${data.meta.ano})</div>
            </div>
          </div>

          <nav class="upa-nav" role="tablist" aria-label="Páginas do painel">
            <button type="button" role="tab" aria-selected="${state.page === 'geral'}" class="upa-nav-btn${state.page === 'geral' ? ' is-active' : ''}" data-upa-page="geral">
              <span>Visão Geral</span>
            </button>
            <button type="button" role="tab" aria-selected="${state.page === 'tempo'}" class="upa-nav-btn${state.page === 'tempo' ? ' is-active' : ''}" data-upa-page="tempo">
              <span>Média Tempo</span>
            </button>
          </nav>

          <div class="upa-filters">
            <div class="upa-field">
              <span class="upa-field-label">Período (2024)</span>
              <div class="upa-period-row">
                <select class="upa-select" id="upaMonthStart" aria-label="Mês inicial">${monthOptsStart}</select>
                <select class="upa-select" id="upaMonthEnd" aria-label="Mês final">${monthOptsEnd}</select>
              </div>
            </div>

            <label class="upa-field">
              <span class="upa-field-label">Class. de Risco</span>
              <select class="upa-select" id="upaRisco">
                <option value="">Todos</option>
                ${riscoOpts}
              </select>
            </label>

            <label class="upa-field">
              <span class="upa-field-label">Especialidade</span>
              <select class="upa-select" id="upaEsp">
                <option value="">Todos</option>
                ${espOpts}
              </select>
            </label>

            <label class="upa-field">
              <span class="upa-field-label">Médico (sintético)</span>
              <select class="upa-select" id="upaMedico">
                <option value="">Todos (${state.esp === null ? data.medicos.length : data.medicos.filter(m => m.esp === state.esp).length})</option>
                ${medOptions}
              </select>
            </label>

            <button type="button" class="upa-clear-btn" id="upaClearBtn"${chips.length === 0 ? ' disabled' : ''}>
              Limpar Filtros${chips.length > 0 ? ` (${chips.length})` : ''}
            </button>
          </div>
        </aside>
      `;
    }

    function buildMonthlyBarsSvg(agg) {
      const W = 700;
      const H = 192;
      const padL = 18;
      const padR = 14;
      const padT = 26;
      const padB = 26;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const maxVal = Math.max(1, ...agg.byMonth.map(b => b.atend));
      const slot = plotW / 12;
      const barW = slot * 0.62;

      const bars = agg.byMonth.map((b, i) => {
        const inRange = i >= state.monthStart && i <= state.monthEnd;
        const h = inRange ? (b.atend / maxVal) * plotH : 0;
        const x = padL + i * slot + (slot - barW) / 2;
        const y = padT + plotH - h;
        const isSelected = state.monthClick === i;
        const isDimmed = !inRange || (state.monthClick !== null && !isSelected);
        const avgW = b.wCount > 0 ? b.wSum / b.wCount : 0;
        const pct = agg.total > 0 ? (b.atend / agg.total) * 100 : 0;
        const tip = `<strong>${esc(data.meses[i].name)} / 2024</strong>Atendimentos: ${fmtInt(b.atend)}<br>Fatia do período: ${fmtDec(pct, 1)}%<br>Espera média: ${fmtDec(avgW, 1)} min`;
        return `
          <g class="upa-interactive${isDimmed ? ' is-dimmed' : ''}" data-upa-month="${i}" data-upa-tip="${esc(tip)}">
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" fill="${isSelected ? '#0F3268' : '#1B4F9C'}" />
            ${inRange && b.atend > 0 ? `<text x="${(x + barW / 2).toFixed(1)}" y="${Math.max(12, y - 5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="${isSelected ? '700' : '500'}" fill="#24313E">${fmtInt(b.atend)}</text>` : ''}
            <text x="${(x + barW / 2).toFixed(1)}" y="${(H - 8).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="${isSelected ? '700' : '400'}" fill="#4A5866">${data.meses[i].short}</text>
          </g>
        `;
      }).join('');

      return `
        <svg class="upa-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Quantidade de atendimentos por mês">
          <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#C2CCD6" stroke-width="1" />
          ${bars}
        </svg>
      `;
    }

    function buildDonutMarkup(agg) {
      const espTotal = agg.byEsp.reduce((s, e) => s + e.atend, 0);
      if (espTotal === 0) {
        return `<div class="upa-empty">Sem dados para os filtros selecionados.</div>`;
      }

      const cx = 80;
      const cy = 80;
      const rOut = 68;
      const rIn = 40;
      let cursor = 0;

      const paths = data.especialidades.map((e, i) => {
        const val = agg.byEsp[i].atend;
        if (val <= 0) return '';
        const sweep = (val / espTotal) * 360;
        const pathD = arcPath(cx, cy, rOut, rIn, cursor, cursor + sweep);
        cursor += sweep;
        const pct = (val / espTotal) * 100;
        const avgW = agg.byEsp[i].wCount > 0 ? agg.byEsp[i].wSum / agg.byEsp[i].wCount : 0;
        const isSelected = state.esp === i;
        const isDimmed = state.esp !== null && !isSelected;
        const tip = `<strong>${esc(e.short)}</strong>Atendimentos: ${fmtInt(val)} (${fmtDec(pct, 2)}%)<br>Espera média: ${fmtDec(avgW, 1)} min`;
        return `<path d="${pathD}" fill="${e.color}" class="upa-interactive${isDimmed ? ' is-dimmed' : ''}${isSelected ? ' is-selected' : ''}" data-upa-esp="${i}" data-upa-tip="${esc(tip)}" />`;
      }).join('');

      const centerVal = state.esp !== null ? agg.byEsp[state.esp].atend : espTotal;
      const centerSub = state.esp !== null ? `${fmtDec((centerVal / espTotal) * 100, 1)}%` : 'total';

      const legend = data.especialidades.map((e, i) => {
        const val = agg.byEsp[i].atend;
        const pct = espTotal > 0 ? (val / espTotal) * 100 : 0;
        const isSelected = state.esp === i;
        const isDimmed = state.esp !== null && !isSelected;
        return `
          <li>
            <button type="button" class="upa-legend-btn${isSelected ? ' is-active' : ''}${isDimmed ? ' is-dimmed' : ''}" data-upa-esp="${i}">
              <span class="upa-legend-dot" style="background:${e.color}"></span>
              <span class="upa-legend-name">${esc(e.short)}</span>
              <span class="upa-legend-val">${fmtDec(pct, 1)}%</span>
            </button>
          </li>
        `;
      }).join('');

      return `
        <div class="upa-donut-layout">
          <svg class="upa-svg" viewBox="0 0 160 160" role="img" aria-label="Atendimentos por especialidade">
            ${paths}
            <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="14" font-weight="700" fill="#16202A">${fmtKpiCount(centerVal)}</text>
            <text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="9.5" fill="#566370">${centerSub}</text>
          </svg>
          <ul class="upa-donut-legend">${legend}</ul>
        </div>
      `;
    }

    function buildManchesterBars(agg, mode) {
      const items = data.riscos.map((r, i) => {
        const b = agg.byRisco[i];
        const avgW = b.wCount > 0 ? b.wSum / b.wCount : 0;
        return {
          idx: i,
          label: r.label,
          color: r.color,
          atend: b.atend,
          avgW
        };
      });

      if (mode === 'count') {
        items.sort((a, b) => a.atend - b.atend);
        const maxLog = 5; // 10^5 = 100.000
        const rows = items.map(it => {
          const pct = it.atend > 0 ? Math.min(100, (Math.log10(Math.max(1, it.atend)) / maxLog) * 100) : 0;
          const isSelected = state.risco === it.idx;
          const isDimmed = state.risco !== null && !isSelected;
          const share = agg.total > 0 ? (it.atend / agg.total) * 100 : 0;
          const tip = `<strong>${esc(it.label)}</strong>Atendimentos: ${fmtInt(it.atend)} (${fmtDec(share, 2)}%)<br>Espera média: ${fmtDec(it.avgW, 1)} min`;
          return `
            <button type="button" class="upa-hbar-row${isSelected ? ' is-active' : ''}${isDimmed ? ' is-dimmed' : ''}" data-upa-risco="${it.idx}" data-upa-tip="${esc(tip)}">
              <span class="upa-hbar-label">${esc(it.label)}</span>
              <span class="upa-hbar-track"><span class="upa-hbar-fill" style="width:${pct.toFixed(1)}%;background:${it.color};display:block"></span></span>
              <span class="upa-hbar-value">${fmtInt(it.atend)}</span>
            </button>
          `;
        }).join('');
        return `
          <div class="upa-hbars">${rows}</div>
          <div class="upa-axis-ticks" aria-hidden="true"><span>1</span><span>10</span><span>100</span><span>1.000</span><span>10.000</span><span>100.000</span></div>
        `;
      }

      // Modo tempo médio de espera (escala logarítmica 1..1000 min)
      items.sort((a, b) => b.avgW - a.avgW);
      const maxLog = 3; // 10^3 = 1000 min
      const rows = items.map(it => {
        const pct = it.avgW > 0 ? Math.min(100, (Math.log10(Math.max(1, it.avgW)) / maxLog) * 100) : 0;
        const isSelected = state.risco === it.idx;
        const isDimmed = state.risco !== null && !isSelected;
        const tip = `<strong>${esc(it.label)}</strong>Espera média: ${fmtDec(it.avgW, 1)} min<br>Atendimentos: ${fmtInt(it.atend)}`;
        return `
          <button type="button" class="upa-hbar-row${isSelected ? ' is-active' : ''}${isDimmed ? ' is-dimmed' : ''}" data-upa-risco="${it.idx}" data-upa-tip="${esc(tip)}">
            <span class="upa-hbar-label">${esc(it.label)}</span>
            <span class="upa-hbar-track"><span class="upa-hbar-fill" style="width:${pct.toFixed(1)}%;background:${it.color};display:block"></span></span>
            <span class="upa-hbar-value">${Math.round(it.avgW)} min</span>
          </button>
        `;
      }).join('');
      return `
        <div class="upa-hbars">${rows}</div>
        <div class="upa-axis-ticks" aria-hidden="true"><span>1 min</span><span>10</span><span>100</span><span>1.000 min</span></div>
      `;
    }

    function buildMonthlyLineSvg(agg) {
      const W = 700;
      const H = 188;
      const padL = 34;
      const padR = 18;
      const padT = 26;
      const padB = 26;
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

      const maxVal = Math.max(20, Math.ceil(Math.max(...activeVals.map(v => v.val)) * 1.15 / 10) * 10);
      const minVal = 0;
      const slot = plotW / 12;

      const toX = idx => padL + idx * slot + slot / 2;
      const toY = v => padT + plotH - ((v - minVal) / (maxVal - minVal)) * plotH;

      const pts = activeVals.map(v => `${toX(v.i).toFixed(1)},${toY(v.val).toFixed(1)}`);
      const areaPts = [
        `${toX(activeVals[0].i).toFixed(1)},${(padT + plotH).toFixed(1)}`,
        ...pts,
        `${toX(activeVals[activeVals.length - 1].i).toFixed(1)},${(padT + plotH).toFixed(1)}`
      ].join(' ');

      const avgY = toY(agg.avgWait);

      const dots = vals.map(v => {
        if (!v.inRange) {
          return `<text x="${toX(v.i).toFixed(1)}" y="${(H - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="#A0AAB5">${data.meses[v.i].short}</text>`;
        }
        const x = toX(v.i);
        const y = toY(v.val);
        const isSelected = state.monthClick === v.i;
        const isDimmed = state.monthClick !== null && !isSelected;
        const tip = `<strong>${esc(data.meses[v.i].name)} / 2024</strong>Espera média: ${fmtDec(v.val, 1)} min<br>Atendimentos: ${fmtInt(v.atend)}`;
        return `
          <g class="upa-interactive${isDimmed ? ' is-dimmed' : ''}" data-upa-month="${v.i}" data-upa-tip="${esc(tip)}">
            <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isSelected ? 6 : 4.2}" fill="${isSelected ? '#0F3268' : '#1B4F9C'}" stroke="#FFFFFF" stroke-width="1.5" />
            <text x="${x.toFixed(1)}" y="${Math.max(12, y - 9).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#16202A">${Math.round(v.val)}</text>
            <text x="${x.toFixed(1)}" y="${(H - 8).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="${isSelected ? '700' : '400'}" fill="#4A5866">${data.meses[v.i].short}</text>
          </g>
        `;
      }).join('');

      return `
        <svg class="upa-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Média de tempo de espera por mês">
          <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#C2CCD6" stroke-width="1" />
          <line x1="${padL}" y1="${avgY.toFixed(1)}" x2="${W - padR}" y2="${avgY.toFixed(1)}" stroke="#8C99A6" stroke-width="1" stroke-dasharray="4 3" />
          <text x="${padL - 5}" y="${(avgY + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="#566370">${Math.round(agg.avgWait)}</text>
          <polygon points="${areaPts}" fill="#1B4F9C" fill-opacity="0.08" />
          <polyline points="${pts.join(' ')}" fill="none" stroke="#1B4F9C" stroke-width="2" />
          ${dots}
        </svg>
      `;
    }

    function buildScatterSvg(agg) {
      const list = agg.medList;
      if (!list.length) {
        return `<div class="upa-empty">Sem médicos para os filtros selecionados.</div>`;
      }

      const W = 470;
      const H = 250;
      const padL = 44;
      const padR = 16;
      const padT = 16;
      const padB = 34;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      // Eixo X log10(10..1000 min), Eixo Y log10(1..10000 atendimentos)
      const xMin = 1; // log10(10)
      const xMax = 3; // log10(1000)
      const yMin = 0; // log10(1)
      const yMax = 4; // log10(10000)

      const toX = w => padL + ((Math.max(xMin, Math.min(xMax, Math.log10(Math.max(10, w)))) - xMin) / (xMax - xMin)) * plotW;
      const toY = a => padT + plotH - ((Math.max(yMin, Math.min(yMax, Math.log10(Math.max(1, a)))) - yMin) / (yMax - yMin)) * plotH;

      const avgMedAtend = list.reduce((s, m) => s + m.atend, 0) / list.length;
      const avgWaitX = toX(agg.avgWait);
      const avgAtendY = toY(avgMedAtend);

      const xTicks = [10, 100, 1000].map(t => {
        const tx = toX(t);
        return `
          <line x1="${tx.toFixed(1)}" y1="${padT}" x2="${tx.toFixed(1)}" y2="${padT + plotH}" stroke="#ECEFF3" stroke-width="1" />
          <text x="${tx.toFixed(1)}" y="${padT + plotH + 14}" text-anchor="middle" font-size="9" fill="#566370">${t}</text>
        `;
      }).join('');

      const yTicks = [1, 10, 100, 1000, 10000].map(t => {
        const ty = toY(t);
        return `
          <line x1="${padL}" y1="${ty.toFixed(1)}" x2="${W - padR}" y2="${ty.toFixed(1)}" stroke="#ECEFF3" stroke-width="1" />
          <text x="${padL - 6}" y="${(ty + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="#566370">${t >= 1000 ? fmtInt(t) : t}</text>
        `;
      }).join('');

      const dots = list.map(m => {
        const e = data.especialidades[m.esp];
        const cx = toX(m.wait);
        const cy = toY(m.atend);
        const isSelected = state.medico === m.id;
        const isDimmed = state.medico !== null && !isSelected;
        const r = isSelected ? 5.6 : 4;
        const tip = `<strong>${esc(m.nome)}</strong>${esc(e.short)}<br>Atendimentos: ${fmtInt(m.atend)}<br>Espera média: ${fmtDec(m.wait, 1)} min`;
        return `${shapePath(e.shape, cx, cy, r)} fill="${e.color}" fill-opacity="${isDimmed ? '0.2' : '0.88'}" stroke="${isSelected ? '#111820' : '#FFFFFF'}" stroke-width="${isSelected ? '1.6' : '0.7'}" class="upa-interactive${isDimmed ? ' is-dimmed' : ''}" data-upa-medico="${m.id}" data-upa-tip="${esc(tip)}" />`;
      }).join('');

      const legend = data.especialidades.map(e => `
        <span class="upa-scatter-legend-item">
          <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">${shapePath(e.shape, 6, 6, 4)} fill="${e.color}" /></svg>
          <span>${esc(e.short)}</span>
        </span>
      `).join('');

      return `
        <div class="upa-scatter-legend">${legend}</div>
        <svg class="upa-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dispersão de médicos por espera média e volume em escala logarítmica">
          ${xTicks}
          ${yTicks}
          <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#C2CCD6" stroke-width="1" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#C2CCD6" stroke-width="1" />
          <line x1="${avgWaitX.toFixed(1)}" y1="${padT}" x2="${avgWaitX.toFixed(1)}" y2="${padT + plotH}" stroke="#6B7785" stroke-width="1" stroke-dasharray="4 3" />
          <line x1="${padL}" y1="${avgAtendY.toFixed(1)}" x2="${W - padR}" y2="${avgAtendY.toFixed(1)}" stroke="#6B7785" stroke-width="1" stroke-dasharray="4 3" />
          <text x="${(avgWaitX + 3).toFixed(1)}" y="${padT + plotH - 4}" font-size="8.5" font-weight="600" fill="#4A5866">${Math.round(agg.avgWait)}m</text>
          <text x="${padL + 4}" y="${Math.max(padT + 9, avgAtendY - 4).toFixed(1)}" font-size="8.5" font-weight="600" fill="#4A5866">${Math.round(avgMedAtend)}</text>
          ${dots}
          <text x="${padL + plotW / 2}" y="${H - 4}" text-anchor="middle" font-size="9.5" fill="#4A5866">Média minutos de espera (escala log)</text>
          <text transform="rotate(-90)" x="${-(padT + plotH / 2)}" y="11" text-anchor="middle" font-size="9.5" fill="#4A5866">Atendimentos (log)</text>
        </svg>
      `;
    }

    function render() {
      const agg = computeAggregates();
      const chips = buildActiveChips();
      const activeBar = chips.length
        ? chips.map((c, idx) => `<button type="button" class="upa-chip" data-upa-chip="${idx}">${esc(c.label)} <span aria-hidden="true">×</span></button>`).join('')
        : `<span class="upa-active-bar-hint">Clique em qualquer barra, fatia, mês ou ponto do gráfico para filtrar os demais indicadores.</span>`;

      const kpisHtml = state.page === 'geral'
        ? `
          <div class="upa-kpis">
            <div class="upa-kpi">
              <div class="upa-kpi-label">Total de Atendimentos</div>
              <div class="upa-kpi-value" id="upaKpiTotal">${fmtKpiCount(agg.total)}</div>
              <div class="upa-kpi-sub">${fmtInt(agg.total)} únicos</div>
            </div>
            <div class="upa-kpi">
              <div class="upa-kpi-label">Média de Atendimentos Mês</div>
              <div class="upa-kpi-value">${fmtKpiCount(agg.avgMonth)}</div>
              <div class="upa-kpi-sub">${agg.activeMonths} ${agg.activeMonths === 1 ? 'mês' : 'meses'}</div>
            </div>
            <div class="upa-kpi">
              <div class="upa-kpi-label">Média Atendimentos Dia</div>
              <div class="upa-kpi-value">${fmtInt(agg.avgDay)}</div>
              <div class="upa-kpi-sub">${agg.activeDays} dias de 2024</div>
            </div>
            <div class="upa-kpi">
              <div class="upa-kpi-label">Média de Tempo de Espera</div>
              <div class="upa-kpi-value" id="upaKpiWait">${Math.round(agg.avgWait)} min</div>
              <div class="upa-kpi-sub">${fmtDec(agg.avgWait, 2)} min exatos</div>
            </div>
          </div>
        `
        : `
          <div class="upa-kpis upa-kpis--3">
            <div class="upa-kpi">
              <div class="upa-kpi-label">Média de Atendimentos Mês</div>
              <div class="upa-kpi-value">${fmtKpiCount(agg.avgMonth)}</div>
              <div class="upa-kpi-sub">${fmtInt(agg.total)} no recorte</div>
            </div>
            <div class="upa-kpi">
              <div class="upa-kpi-label">Média de Tempo de Espera</div>
              <div class="upa-kpi-value" id="upaKpiWait">${Math.round(agg.avgWait)} min</div>
              <div class="upa-kpi-sub">${fmtDec(agg.avgWait, 2)} min exatos</div>
            </div>
            <div class="upa-kpi">
              <div class="upa-kpi-label">Média Atendimentos Dia</div>
              <div class="upa-kpi-value">${fmtInt(agg.avgDay)}</div>
              <div class="upa-kpi-sub">${agg.activeDays} dias de 2024</div>
            </div>
          </div>
        `;

      const pageBody = state.page === 'geral'
        ? `
          <div class="upa-card">
            <div class="upa-card-head">
              <h4 class="upa-card-title">Quantidade de Atendimentos (2024)</h4>
              <span class="upa-card-hint">Clique em um mês para filtrar</span>
            </div>
            <div class="upa-svg-wrap">${buildMonthlyBarsSvg(agg)}</div>
          </div>

          <div class="upa-chart-row">
            <div class="upa-card">
              <div class="upa-card-head">
                <h4 class="upa-card-title">Atendimentos por Especialidade</h4>
              </div>
              ${buildDonutMarkup(agg)}
            </div>
            <div class="upa-card">
              <div class="upa-card-head">
                <h4 class="upa-card-title">Atendimentos por Classificação (Manchester)</h4>
                <span class="upa-card-hint">Escala logarítmica</span>
              </div>
              ${buildManchesterBars(agg, 'count')}
            </div>
          </div>
        `
        : `
          <div class="upa-card">
            <div class="upa-card-head">
              <h4 class="upa-card-title">Média de Tempo de Espera por Mês (min)</h4>
              <span class="upa-card-hint">Linha tracejada indica a média do recorte</span>
            </div>
            <div class="upa-svg-wrap">${buildMonthlyLineSvg(agg)}</div>
          </div>

          <div class="upa-chart-row upa-chart-row--tempo">
            <div class="upa-card">
              <div class="upa-card-head">
                <h4 class="upa-card-title">Espera x Volume por Médico (sintético)</h4>
                <span class="upa-card-hint">${agg.medList.length} médicos no recorte</span>
              </div>
              <div class="upa-svg-wrap">${buildScatterSvg(agg)}</div>
            </div>
            <div class="upa-card">
              <div class="upa-card-head">
                <h4 class="upa-card-title">Média de Tempo por Classificação</h4>
                <span class="upa-card-hint">Escala logarítmica</span>
              </div>
              ${buildManchesterBars(agg, 'wait')}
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
            <div class="upa-active-bar">${activeBar}</div>
            ${kpisHtml}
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

      // Eventos de navegação e filtros
      root.querySelectorAll('[data-upa-page]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.page = btn.dataset.upaPage;
          render();
        });
      });

      const ms = root.querySelector('#upaMonthStart');
      const me = root.querySelector('#upaMonthEnd');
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
