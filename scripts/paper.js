(function () {
  'use strict';

  const site = window.CamaraSite = window.CamaraSite || {};
  const root = document.documentElement;
  const cache = { paper: null, dark: null };
  const risoCache = { paper: null, dark: null };
  let footerVisible = false;
  let currentTheme = root.dataset.theme === 'dark' ? 'dark' : 'paper';

  function randomFrom(seed) {
    let value = seed >>> 0;
    return function () {
      value |= 0;
      value = (value + 0x6D2B79F5) | 0;
      let next = Math.imul(value ^ (value >>> 15), 1 | value);
      next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
      return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeCottonPaper(theme) {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Canvas 2D context unavailable for cotton paper.');

    const isDark = theme === 'dark';
    const random = randomFrom(isDark ? 918273 : 421907);
    context.fillStyle = isDark ? '#191817' : '#eae5da';
    context.fillRect(0, 0, size, size);

    for (let index = 0; index < 42; index++) {
      const x = random() * size;
      const y = random() * size;
      const radius = 45 + random() * 115;
      const warm = random() > 0.5;
      const alpha = isDark ? 0.016 + random() * 0.018 : 0.022 + random() * 0.024;
      const color = isDark
        ? warm ? `rgba(54, 51, 46, ${alpha})` : `rgba(10, 10, 9, ${alpha})`
        : warm ? `rgba(255, 250, 238, ${alpha})` : `rgba(196, 186, 168, ${alpha})`;

      for (let offsetX = -size; offsetX <= size; offsetX += size) {
        for (let offsetY = -size; offsetY <= size; offsetY += size) {
          const centerX = x + offsetX;
          const centerY = y + offsetY;
          if (centerX + radius < 0 || centerX - radius > size || centerY + radius < 0 || centerY - radius > size) continue;
          const gradient = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
          gradient.addColorStop(0, color);
          gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
          context.fillStyle = gradient;
          context.beginPath();
          context.arc(centerX, centerY, radius, 0, Math.PI * 2);
          context.fill();
        }
      }
    }

    const image = context.getImageData(0, 0, size, size);
    const pixels = image.data;
    const amplitude = isDark ? 6.5 : 8;
    for (let index = 0; index < pixels.length; index += 4) {
      const noise = (random() + random() - 1) * amplitude;
      pixels[index] = Math.max(0, Math.min(255, pixels[index] + noise));
      pixels[index + 1] = Math.max(0, Math.min(255, pixels[index + 1] + noise * 0.96));
      pixels[index + 2] = Math.max(0, Math.min(255, pixels[index + 2] + noise * 0.88));
    }
    context.putImageData(image, 0, 0);

    context.lineCap = 'round';
    for (let index = 0; index < 420; index++) {
      const x = random() * size;
      const y = random() * size;
      const length = 5 + random() * 18;
      const angle = random() * Math.PI * 2;
      const bend = (random() - 0.5) * 8;
      const endX = x + Math.cos(angle) * length;
      const endY = y + Math.sin(angle) * length;
      const controlX = (x + endX) / 2 - Math.sin(angle) * bend;
      const controlY = (y + endY) / 2 + Math.cos(angle) * bend;
      const lightFiber = random() > 0.45;
      const alpha = isDark ? 0.025 + random() * 0.04 : 0.03 + random() * 0.055;
      context.strokeStyle = isDark
        ? lightFiber ? `rgba(130, 125, 116, ${alpha})` : `rgba(8, 8, 7, ${alpha})`
        : lightFiber ? `rgba(255, 253, 246, ${alpha})` : `rgba(150, 138, 118, ${alpha})`;
      context.lineWidth = 0.4 + random() * 0.55;

      for (let offsetX = -size; offsetX <= size; offsetX += size) {
        for (let offsetY = -size; offsetY <= size; offsetY += size) {
          if (
            Math.max(x + offsetX, endX + offsetX) < -10 ||
            Math.min(x + offsetX, endX + offsetX) > size + 10 ||
            Math.max(y + offsetY, endY + offsetY) < -10 ||
            Math.min(y + offsetY, endY + offsetY) > size + 10
          ) continue;
          context.beginPath();
          context.moveTo(x + offsetX, y + offsetY);
          context.quadraticCurveTo(controlX + offsetX, controlY + offsetY, endX + offsetX, endY + offsetY);
          context.stroke();
        }
      }
    }
    return { canvas, url: canvas.toDataURL('image/png') };
  }

  function ensurePaper(theme) {
    const key = theme === 'dark' ? 'dark' : 'paper';
    if (!cache[key]) cache[key] = makeCottonPaper(key);
    return cache[key];
  }

  function makeRisoTexture(theme) {
    const isDark = theme === 'dark';
    const width = 360;
    const height = 240;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable for risograph texture.');
    const random = randomFrom(isDark ? 184761 : 619483);

    ctx.fillStyle = isDark ? '#dfd9cf' : '#242321';
    ctx.fillRect(0, 0, width, height);

    // 28 manchas radiais suaves com wrap toroidal 3x3 (zero costura)
    for (let index = 0; index < 28; index++) {
      const x = random() * width;
      const y = random() * height;
      const radius = 24 + random() * 48;
      const tone = isDark ? 'rgba(42, 39, 34, 0.032)' : 'rgba(240, 235, 225, 0.026)';
      for (let ox = -width; ox <= width; ox += width) {
        for (let oy = -height; oy <= height; oy += height) {
          const cx = x + ox;
          const cy = y + oy;
          if (cx + radius < 0 || cx - radius > width || cy + radius < 0 || cy - radius > height) continue;
          const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
          gradient.addColorStop(0, tone);
          gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // 3.400 micro-poros com wrap toroidal nas bordas
    for (let index = 0; index < 3400; index++) {
      const x = random() * width;
      const y = random() * height;
      const radius = 0.22 + random() * 0.65;
      ctx.fillStyle = random() > 0.2
        ? (isDark ? 'rgba(49, 45, 39, 0.10)' : 'rgba(239, 234, 223, 0.085)')
        : (isDark ? 'rgba(255, 252, 244, 0.18)' : 'rgba(10, 10, 9, 0.18)');
      const nearEdge = x < radius || x > width - radius || y < radius || y > height - radius;
      if (!nearEdge) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      } else {
        for (let ox = -width; ox <= width; ox += width) {
          for (let oy = -height; oy <= height; oy += height) {
            const cx = x + ox;
            const cy = y + oy;
            if (cx + radius < 0 || cx - radius > width || cy + radius < 0 || cy - radius > height) continue;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    return canvas.toDataURL('image/png');
  }

  function getRisoUrl(theme) {
    const key = theme === 'dark' ? 'dark' : 'paper';
    if (!risoCache[key]) risoCache[key] = makeRisoTexture(key);
    return risoCache[key];
  }

  function drawTrackedText(context, text, centerX, y, tracking) {
    const letters = Array.from(text);
    const widths = letters.map(letter => context.measureText(letter).width);
    const total = widths.reduce((sum, width) => sum + width, 0) + tracking * Math.max(0, letters.length - 1);
    let x = centerX - total / 2;
    letters.forEach((letter, index) => {
      context.fillText(letter, x, y);
      x += widths[index] + tracking;
    });
  }

  function renderDeboss(canvas, paper, theme, lettering) {
    if (!canvas || !paper) return;
    const bounds = canvas.getBoundingClientRect();
    const width = Math.max(320, Math.round(bounds.width));
    const height = Math.max(150, Math.round(bounds.height));
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Canvas 2D context unavailable for blind deboss.');

    context.save();
    context.scale(ratio, ratio);
    context.fillStyle = context.createPattern(paper.canvas, 'repeat');
    context.fillRect(0, 0, width, height);
    context.restore();

    const reliefCanvas = document.createElement('canvas');
    reliefCanvas.width = pixelWidth;
    reliefCanvas.height = pixelHeight;
    const reliefContext = reliefCanvas.getContext('2d', { willReadFrequently: true });
    if (!reliefContext) throw new Error('Canvas 2D context unavailable for deboss relief.');
    reliefContext.fillStyle = '#fff';
    reliefContext.fillRect(0, 0, pixelWidth, pixelHeight);
    reliefContext.save();
    reliefContext.scale(ratio, ratio);
    reliefContext.filter = `blur(${Math.max(0.7, 0.85 * ratio).toFixed(2)}px)`;
    reliefContext.fillStyle = '#000';
    lettering(reliefContext, width, height);
    reliefContext.restore();

    const paperImage = context.getImageData(0, 0, pixelWidth, pixelHeight);
    const pixels = paperImage.data;
    const relief = reliefContext.getImageData(0, 0, pixelWidth, pixelHeight).data;
    const step = Math.max(1, Math.round(ratio));
    const dark = theme === 'dark';
    const shadow = dark ? 0.22 : 0.17;
    const highlight = dark ? 0.16 : 0.22;
    const depth = dark ? 0.025 : 0.011;

    for (let y = step; y < pixelHeight - step; y++) {
      const row = y * pixelWidth;
      for (let x = step; x < pixelWidth - step; x++) {
        const index = (row + x) * 4;
        const value = relief[index];
        const left = relief[(row + x - step) * 4];
        const right = relief[(row + x + step) * 4];
        const up = relief[((y - step) * pixelWidth + x) * 4];
        const down = relief[((y + step) * pixelWidth + x) * 4];
        if (value === 255 && left === 255 && right === 255 && up === 255 && down === 255) continue;
        const gradient = right - left + down - up;
        const pressed = (255 - value) / 255;
        const ambient = 1 - pressed * depth;
        const edgeLight = gradient > 0 ? gradient * highlight : 0;
        const edgeShadow = gradient < 0 ? gradient * shadow : 0;
        pixels[index] = Math.max(0, Math.min(255, pixels[index] * ambient + edgeShadow + edgeLight * 1.04));
        pixels[index + 1] = Math.max(0, Math.min(255, pixels[index + 1] * ambient + edgeShadow * 1.04 + edgeLight * 1.01));
        pixels[index + 2] = Math.max(0, Math.min(255, pixels[index + 2] * ambient + edgeShadow * 1.12 + edgeLight * 0.94));
      }
    }
    context.putImageData(paperImage, 0, 0);
  }

  function drawHero(theme) {
    const paper = ensurePaper(theme);
    const heroForeground = document.querySelector('.hero-foreground');
    const fgHeight = heroForeground ? heroForeground.getBoundingClientRect().height : 180;
    renderDeboss(document.getElementById('heroDebossCanvas'), paper, theme, function (context, width, height) {
      const mobile = width < 640;
      const maxWidth = width * (mobile ? 0.94 : 0.96);
      let nameSize = Math.min(width * 0.145, mobile ? 68 : 174);
      const tracking = nameSize * -0.03;
      context.font = `300 ${nameSize}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
      const measured = context.measureText('Jordan Câmara').width + tracking * 12;
      nameSize *= Math.min(1, maxWidth / measured);
      context.font = `300 ${nameSize}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
      context.textBaseline = 'middle';
      context.textAlign = 'left';
      const nameY = nameSize * (mobile ? 0.94 : 0.72);
      drawTrackedText(context, 'Jordan Câmara', width / 2, nameY, nameSize * -0.03);
      const specialtySize = mobile
        ? Math.max(22, Math.min(28, width * 0.065))
        : Math.max(22, Math.min(34, width * 0.028));
      const specialties = [['engenharia', 'de dados'], ['bi &', 'dashboards'], ['cloud', 'aws'], ['machine', 'learning']];
      const startY = nameY + nameSize * 0.76;
      const rowGap = specialtySize * (mobile ? 2.8 : 1.35);
      const columns = mobile ? 2 : 4;
      context.font = `300 ${specialtySize}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
      context.textAlign = 'center';
      specialties.forEach((pair, index) => {
        const column = mobile ? index % 2 : index;
        const row = mobile ? Math.floor(index / 2) : 0;
        const x = width / columns * (column + 0.5);
        const y = startY + row * rowGap;
        context.fillText(pair[0], x, y);
        context.fillText(pair[1], x, y + specialtySize * 1.12);
      });

      // Frase central prensada em baixo-relevo seco no vão livre do Hero
      const specialtiesBottom = startY + (mobile ? rowGap : 0) + specialtySize * 1.8;
      const bottomLimit = height - fgHeight - (mobile ? 18 : 26);
      const availableGap = bottomLimit - specialtiesBottom;
      if (availableGap >= (mobile ? 90 : 110)) {
        const line1 = 'Uma coleção de';
        const line2 = 'coisas que fiz.';
        let statementSize = mobile
          ? Math.min(width * 0.088, availableGap * 0.27, 42)
          : Math.min(width * 0.052, availableGap * 0.28, 74);
        const stmtTrackingFactor = -0.024;
        const maxLineWidth = width * (mobile ? 0.88 : 0.78);
        context.font = `300 ${statementSize}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
        const w1 = context.measureText(line1).width + statementSize * stmtTrackingFactor * (line1.length - 1);
        const w2 = context.measureText(line2).width + statementSize * stmtTrackingFactor * (line2.length - 1);
        const widest = Math.max(w1, w2);
        if (widest > maxLineWidth) statementSize *= maxLineWidth / widest;
        const stmtTracking = statementSize * stmtTrackingFactor;
        const lineHeight = statementSize * 1.12;
        const blockCenterY = specialtiesBottom + availableGap * 0.48;
        context.font = `300 ${statementSize}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
        context.textAlign = 'left';
        context.textBaseline = 'middle';
        drawTrackedText(context, line1, width / 2, blockCenterY - lineHeight / 2, stmtTracking);
        drawTrackedText(context, line2, width / 2, blockCenterY + lineHeight / 2, stmtTracking);
      }
    });
  }

  function drawFooter() {
    const paper = ensurePaper('dark');
    renderDeboss(document.getElementById('footerDebossCanvas'), paper, 'dark', function (context, width, height) {
      let size = Math.min(width * 0.145, 174);
      context.font = `300 ${size}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
      const tracking = size * -0.03;
      const textWidth = context.measureText('Jordan Câmara').width + tracking * 12;
      size *= Math.min(1, width * 0.96 / textWidth);
      context.font = `300 ${size}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
      context.textBaseline = 'middle';
      context.textAlign = 'left';
      drawTrackedText(context, 'Jordan Câmara', width / 2, height / 2, size * -0.03);
    });
  }

  function applyBackgrounds(theme) {
    const active = ensurePaper(theme);
    const hasLightSection = document.querySelector('.light-section') !== null;
    if (hasLightSection && !cache.paper) ensurePaper('paper');
    const light = cache.paper ? `url("${cache.paper.url}")` : 'none';
    const dark = cache.dark ? `url("${cache.dark.url}")` : 'none';
    const activeImage = `url("${active.url}")`;
    root.style.setProperty('--paper-image', activeImage);
    document.body.style.backgroundImage = activeImage;
    document.getElementById('topbar').style.backgroundImage = activeImage;
    document.getElementById('caseSheet').style.backgroundImage = activeImage;
    document.getElementById('resumeSheet').style.backgroundImage = activeImage;
    document.querySelectorAll('.light-section').forEach(section => section.style.setProperty('--paper-image', light));
    document.querySelectorAll('.site-footer').forEach(section => section.style.setProperty('--paper-image', dark));
  }

  function applyRisoTextures(theme) {
    const url = getRisoUrl(theme);
    document.querySelectorAll('#matRisoImg, [data-riso-img]').forEach(image => {
      image.setAttribute('href', url);
    });
  }

  function setTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'paper';
    ensurePaper(currentTheme);
    applyBackgrounds(currentTheme);
    applyRisoTextures(currentTheme);
    drawHero(currentTheme);
    if (footerVisible) drawFooter();
  }

  site.paper = {
    init: setTheme,
    setTheme,
    getRisoUrl,
    redraw: function () {
      drawHero(currentTheme);
      if (footerVisible) drawFooter();
    }
  };

  const footer = document.querySelector('.site-footer');
  if ('IntersectionObserver' in window && footer) {
    const observer = new IntersectionObserver(function (entries) {
      if (!entries.some(entry => entry.isIntersecting) || footerVisible) return;
      footerVisible = true;
      ensurePaper('dark');
      applyBackgrounds(currentTheme);
      drawFooter();
      observer.disconnect();
    }, { rootMargin: '300px 0px' });
    observer.observe(footer);
  } else if (footer) {
    footerVisible = true;
    ensurePaper('dark');
  }

  let resizeTimer;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => site.paper.redraw(), 120);
  });
})();
