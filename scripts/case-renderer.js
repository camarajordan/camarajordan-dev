(function () {
  'use strict';

  const site = window.CamaraSite = window.CamaraSite || {};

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

  function resolveAsset(src, assetBase) {
    if (!src) return '';
    if (/^(?:https?:)?\/\//i.test(src) || src.startsWith('data:')) return src;
    if (src.startsWith('./')) return `${assetBase}${src.slice(2)}`;
    if (src.startsWith('/')) return src;
    return `${assetBase}${src}`;
  }

  function renderCaseStudy(container, projectId, options) {
    if (!container) return;
    const opts = options || {};
    const assetBase = typeof opts.assetBase === 'string' ? opts.assetBase : '../../';
    const homeUrl = typeof opts.homeUrl === 'string' ? opts.homeUrl : `${assetBase}index.html`;

    const project = typeof site.getProjectById === 'function'
      ? site.getProjectById(projectId)
      : (site.projects || []).find(item => item.id === projectId);

    if (!project) {
      container.innerHTML =
        `<div class="case-layout case-layout--article"><p class="case-summary">Projeto não encontrado. <a href="${homeUrl}#projetos">Voltar aos projetos →</a></p></div>`;
      return;
    }

    const downloads = (site.syncedDownloads && site.syncedDownloads[project.id])
      || (site.projectDownloads && site.projectDownloads[project.id])
      || [];

    const steps = (project.processo || []).map((step, index) =>
      `<li><span class="sheet-step-num">0${index + 1}.</span><span>${step}</span></li>`
    ).join('');

    let externalLinks = '';
    if (project.github) externalLinks += `<a href="${project.github}" target="_blank" rel="noopener noreferrer">${project.githubLabel || 'GitHub (@camarajordan) →'}</a>`;
    if (project.demo) externalLinks += ` &nbsp;&nbsp; <a href="${project.demo}" target="_blank" rel="noopener noreferrer">${project.apresentacao ? 'Apresentação interativa →' : 'Demonstração →'}</a>`;

    const renderParagraphs = value => {
      if (!value) return '';
      const list = Array.isArray(value) ? value : [value];
      return list.map(text => `<p class="case-summary">${text}</p>`).join('');
    };

    const renderBullets = (list, heading) => {
      if (!Array.isArray(list) || !list.length) return '';
      const title = heading ? `<h4 class="case-subheading">${heading}</h4>` : '';
      return `${title}<ul class="case-bullets">${list.map(item => `<li>${item}</li>`).join('')}</ul>`;
    };

    const renderCodeBlock = block => {
      if (!block || !block.html) return '';
      const header = block.titulo ? `<div class="case-code-header">${block.titulo}</div>` : '';
      const caption = block.caption ? `<figcaption>${block.caption}</figcaption>` : '';
      return `<figure class="case-code-block">${header}<pre><code>${block.html}</code></pre>${caption}</figure>`;
    };

    const renderEvidences = list => {
      if (!list || !list.length) return '';
      const items = list.map(item =>
        `<figure class="case-figure">` +
          `<div class="case-figure-image"><img src="${resolveAsset(item.src, assetBase)}" alt="${escapeHtml(item.alt || '')}" loading="lazy"></div>` +
          `<figcaption>${item.caption || ''}</figcaption>` +
        `</figure>`
      ).join('');
      return `<div class="case-gallery" aria-label="Evidências visuais do estudo">${items}</div>`;
    };

    const allEvidence = project.evidencias || [];
    const briefEvidence = renderEvidences(allEvidence.filter(item => item.chapter === 'brief'));
    const thinkingEvidence = renderEvidences(allEvidence.filter(item => item.chapter === 'thinking'));
    const makingEvidence = renderEvidences(allEvidence.filter(item => item.chapter === 'making'));
    const resultEvidence = renderEvidences(allEvidence.filter(item => !item.chapter || item.chapter === 'result'));

    const presentation = project.apresentacao
      ? `<details class="case-presentation">` +
          `<summary>${project.apresentacao.titulo}</summary>` +
          `<div class="case-presentation-frame"><iframe src="${project.apresentacao.url}" title="${escapeHtml(project.apresentacao.titulo)}" loading="lazy" allow="fullscreen"></iframe></div>` +
          `<p class="case-presentation-fallback">Se a apresentação não carregar aqui, <a href="${project.apresentacao.url}" target="_blank" rel="noopener noreferrer">abra em uma nova aba</a>.</p>` +
        `</details>`
      : '';

    const hasInteractiveUpa = project.id === 'eixo3-saude' && typeof site.mountUpaDashboard === 'function';
    const embedPowerBI = hasInteractiveUpa
      ? `<div class="upa-embed-wrapper" id="case-embed-slot">` +
          `<div class="upa-embed-header">` +
            `<div>` +
              `<p class="upa-embed-label">Demonstração interativa (Web)</p>` +
              `<p class="upa-embed-title">Painel operacional anonimizado (ISO/IEC 20889:2018)</p>` +
            `</div>` +
            `<a class="upa-embed-fullscreen-link" href="${assetBase}demos/upa-lagoa-santa.html" target="_blank" rel="noopener noreferrer" data-simple-event="open_upa_fullscreen">Abrir em tela cheia ↗</a>` +
          `</div>` +
          `<p class="upa-embed-note">Versão web interativa alimentada pelo cubo agregado da base 100% anonimizada (zero registros de pacientes, 172 médicos sintéticos e 0% de deriva nos KPIs). O modelo Power BI original em Power Query M e DAX segue documentado acima e no repositório.</p>` +
          `<div id="upaInteractiveMount"></div>` +
        `</div>`
      : project.embedPowerBI
        ? (project.embedPowerBI.url
            ? `<details class="case-presentation">` +
                `<summary>${project.embedPowerBI.titulo}</summary>` +
                (Array.isArray(project.embedPowerBI.dicas) && project.embedPowerBI.dicas.length
                  ? `<ul class="case-bullets">${project.embedPowerBI.dicas.map(tip => `<li>${tip}</li>`).join('')}</ul>`
                  : '') +
                `<div class="case-presentation-frame"><iframe src="${project.embedPowerBI.url}" title="${escapeHtml(project.embedPowerBI.titulo)}" loading="lazy" allowfullscreen="true"></iframe></div>` +
                `<p class="case-presentation-fallback">Se o painel não carregar aqui, <a href="${project.embedPowerBI.url}" target="_blank" rel="noopener noreferrer">abra em uma nova aba →</a></p>` +
              `</details>`
            : `<div class="case-embed-slot" id="case-embed-slot">` +
                `<p class="case-embed-slot-label">Embed Power BI</p>` +
                `<p class="case-embed-slot-title">${project.embedPowerBI.titulo}</p>` +
                `<p class="case-embed-slot-note">${project.embedPowerBI.nota}</p>` +
              `</div>`)
        : '';

    const downloadItems = downloads.map(item => {
      const fileName = escapeHtml(item.fileName);
      const size = Number.isFinite(item.size) ? ` (${formatFileSize(item.size)})` : '';
      if (item.requestOnly || !item.href) {
        const waText = encodeURIComponent(`Olá Jordan, gostaria de solicitar o arquivo "${item.fileName}" do projeto "${project.title}".`);
        const waHref = `https://wa.me/5531971601204?text=${waText}`;
        return `<li><div class="case-download-row case-download-row--request">` +
          `<span class="case-download-copy">` +
            `<span class="case-download-type">${escapeHtml(item.kind)}</span>` +
            `<span class="case-download-title">${escapeHtml(item.label)}</span>` +
            `<span class="case-download-meta">${fileName}${size}</span>` +
          `</span>` +
          `<a class="case-download-request" href="${waHref}" target="_blank" rel="noopener noreferrer">Solicitar via WhatsApp (31) 97160-1204 ↗</a>` +
        `</div></li>`;
      }
      const href = escapeHtml(item.href);
      const linkAttributes = item.external
        ? 'target="_blank" rel="noopener noreferrer"'
        : `download="${fileName}"`;
      const isZip = /\.zip$/i.test(item.fileName || '');
      const actionLabel = item.external ? (isZip ? 'baixar ZIP ↗' : 'baixar ↗') : 'baixar ↓';
      return `<li><a class="case-download-link case-download-link--primary" href="${href}" ${linkAttributes}>` +
        `<span class="case-download-copy">` +
          `<span class="case-download-type">${escapeHtml(item.kind)}</span>` +
          `<span class="case-download-title">${escapeHtml(item.label)}</span>` +
          `<span class="case-download-meta">${fileName}${size}</span>` +
        `</span>` +
        `<span class="case-download-action">${actionLabel}</span>` +
      `</a></li>`;
    }).join('');

    const downloadsSection = downloads.length
      ? `<section class="case-section case-downloads" id="case-downloads" aria-labelledby="case-downloads-heading">` +
          `<h3 id="case-downloads-heading" class="case-section-title">Arquivos para inspeção</h3>` +
          `<p class="case-summary">Apenas a entrega final (documento executivo) fica disponível para download direto. Os demais arquivos intermediários, apresentações e painéis .pbix podem ser solicitados via WhatsApp (31) 97160-1204.</p>` +
          `<ul class="case-download-list">${downloadItems}</ul>` +
        `</section>`
      : '';

    const hasArtigo = Array.isArray(project.artigo) && project.artigo.length > 0;
    const sectionsMarkup = hasArtigo
      ? project.artigo.map((sec, idx) => {
          const isLast = idx === project.artigo.length - 1;
          const tail = isLast ? `${embedPowerBI}${presentation}<p class="case-stack"><strong>Stack.</strong> ${project.stack}</p>` : '';
          if (sec.lado) {
            return `<section class="case-section" id="${sec.id}" aria-labelledby="${sec.id}-heading">` +
              `<div class="case-split">` +
                `<div class="case-split-main">` +
                  `<h2 id="${sec.id}-heading" class="case-section-title">${sec.titulo}</h2>` +
                  renderParagraphs(sec.paragrafos) +
                  renderBullets(sec.bullets, sec.subtituloBullets) +
                  renderEvidences(sec.figurasEsquerda) +
                  renderParagraphs(sec.posEsquerda) +
                `</div>` +
                `<div class="case-split-side">` +
                  (sec.lado.codigo ? renderCodeBlock(sec.lado.codigo) : '') +
                  renderEvidences(sec.lado.figuras) +
                `</div>` +
              `</div>` +
              (sec.posParagrafos ? `<div class="case-prose">${renderParagraphs(sec.posParagrafos)}</div>` : '') +
              renderEvidences(sec.posFiguras) +
              tail +
            `</section>`;
          }
          return `<section class="case-section" id="${sec.id}" aria-labelledby="${sec.id}-heading">` +
            `<div class="case-prose">` +
              `<h2 id="${sec.id}-heading" class="case-section-title">${sec.titulo}</h2>` +
              renderParagraphs(sec.paragrafos) +
              renderBullets(sec.bullets, sec.subtituloBullets) +
            `</div>` +
            renderEvidences(sec.figuras) +
            (sec.posParagrafos ? `<div class="case-prose">${renderParagraphs(sec.posParagrafos)}</div>` : '') +
            renderEvidences(sec.posFiguras) +
            tail +
          `</section>`;
        }).join('')
      : `<section class="case-section" id="case-brief">` +
          `<p class="case-summary"><strong>Escopo.</strong> ${project.resumo}</p>` +
          renderParagraphs(project.problema) +
          (project.escopoFora ? `<p class="case-summary"><strong>O que fica fora.</strong> ${project.escopoFora}</p>` : '') +
          briefEvidence +
        `</section>` +
        `<section class="case-section" id="case-thinking">` +
          renderParagraphs(project.raciocinio) +
          renderBullets(project.raciocinioDetalhes, null) +
          thinkingEvidence +
        `</section>` +
        `<section class="case-section" id="case-making">` +
          `<ol class="sheet-steps">${steps}</ol>` +
          renderBullets(project.walkthrough, 'O que cada visual responde') +
          makingEvidence +
        `</section>` +
        `<section class="case-section" id="case-result">` +
          renderParagraphs(project.entregas) +
          resultEvidence +
          renderBullets(project.limitacoes, 'Limitações e próximas melhorias') +
          embedPowerBI +
          presentation +
          `<p class="case-stack"><strong>Stack.</strong> ${project.stack}</p>` +
        `</section>`;

    const order = site.featuredCaseOrder || [];
    const curIdx = order.indexOf(project.id);
    let pagerHtml = '';
    if (curIdx !== -1 && typeof site.getProjectUrl === 'function') {
      const prevId = curIdx > 0 ? order[curIdx - 1] : null;
      const nextId = curIdx < order.length - 1 ? order[curIdx + 1] : null;
      const prevProj = prevId ? site.getProjectById(prevId) : null;
      const nextProj = nextId ? site.getProjectById(nextId) : null;
      pagerHtml =
        `<nav class="project-pager" aria-label="Navegação entre estudos de caso">` +
          `<div>${prevProj ? `<a class="project-pager-link" href="${site.getProjectUrl(prevId, assetBase)}"><span class="project-pager-dir">← Projeto anterior</span><span class="project-pager-title">${escapeHtml(prevProj.title)}</span></a>` : ''}</div>` +
          `<a class="project-pager-home" href="${homeUrl}#projetos">Todos os projetos</a>` +
          `<div class="project-pager-next">${nextProj ? `<a class="project-pager-link" href="${site.getProjectUrl(nextId, assetBase)}"><span class="project-pager-dir">Próximo projeto →</span><span class="project-pager-title">${escapeHtml(nextProj.title)}</span></a>` : ''}</div>` +
        `</nav>`;
    } else {
      pagerHtml =
        `<nav class="project-pager" aria-label="Voltar aos projetos">` +
          `<a class="project-pager-home" href="${homeUrl}#projetos">← Voltar para todos os projetos</a>` +
        `</nav>`;
    }

    container.innerHTML =
      `<div class="case-layout${hasArtigo ? ' case-layout--article' : ''}">` +
        `<article class="case-story">` +
          `<header class="case-intro">` +
            `<h1 id="caseTitle" class="sheet-title">${project.title}</h1>` +
            `<div class="sheet-meta">${project.area}, ${project.year} (${project.status})</div>` +
            (project.equipe ? `<p class="case-credit">${project.equipe}</p>` : '') +
          `</header>` +
          sectionsMarkup +
          downloadsSection +
          `<div class="sheet-footer"><div>${externalLinks}</div><a href="${homeUrl}#projetos">← voltar aos projetos</a></div>` +
          pagerHtml +
        `</article>` +
      `</div>`;

    if (hasInteractiveUpa) {
      const mount = document.getElementById('upaInteractiveMount');
      if (mount) {
        site.mountUpaDashboard(mount, {
          dataUrl: `${assetBase}data/upa-lagoa-santa-cube.json`,
          fullscreenUrl: `${assetBase}demos/upa-lagoa-santa.html`
        });
      }
    }
  }

  site.renderCaseStudy = renderCaseStudy;

  const autoRoot = document.getElementById('projectPageRoot');
  if (autoRoot && autoRoot.dataset.projectId) {
    renderCaseStudy(autoRoot, autoRoot.dataset.projectId, {
      assetBase: '../../',
      homeUrl: '../../index.html'
    });
  }
})();
