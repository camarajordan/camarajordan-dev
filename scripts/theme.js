(function () {
  'use strict';

  const site = window.CamaraSite = window.CamaraSite || {};
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="color-scheme"]');
  const buttons = document.querySelectorAll('#themeToggle, #themeToggleTop');
  const preference = window.matchMedia('(prefers-color-scheme: dark)');

  function readStoredTheme() {
    try {
      const value = localStorage.getItem('color-scheme');
      return value === 'dark' || value === 'light' ? value : null;
    } catch (error) {
      return null;
    }
  }

  function systemTheme() {
    return preference.matches ? 'dark' : 'light';
  }

  function paint(theme, colorScheme) {
    const dark = theme === 'dark';
    const mode = dark ? 'dark' : 'paper';
    root.dataset.theme = mode;
    buttons.forEach(button => {
      button.textContent = dark ? '( papel )' : '( escuro )';
    });
    meta.content = colorScheme || 'light dark';
    site.paper.setTheme(mode);
    if (typeof site.paper.getRisoUrl === 'function') {
      const risoUrl = site.paper.getRisoUrl(mode);
      document.querySelectorAll('#matRisoImg, [data-riso-img]').forEach(image => {
        image.setAttribute('href', risoUrl);
      });
    }
  }

  function choose(theme) {
    const storedValue = theme === 'dark' ? 'dark' : 'light';
    try {
      if (storedValue === systemTheme()) localStorage.removeItem('color-scheme');
      else localStorage.setItem('color-scheme', storedValue);
    } catch (error) {
      // Theme selection still works for this page when storage is unavailable.
    }
    paint(storedValue, storedValue);
  }

  buttons.forEach(button => {
    button.addEventListener('click', function () {
      choose(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  });

  window.addEventListener('storage', function (event) {
    if (event.key !== 'color-scheme') return;
    const stored = event.newValue === 'dark' || event.newValue === 'light';
    paint(event.newValue === 'dark' ? 'dark' : event.newValue === 'light' ? 'paper' : systemTheme(), stored ? event.newValue : 'light dark');
  });

  preference.addEventListener('change', function (event) {
    if (readStoredTheme()) return;
    paint(event.matches ? 'dark' : 'paper', 'light dark');
  });

  site.theme = { apply: paint };
  const savedTheme = readStoredTheme();
  paint(savedTheme === 'dark' || (!savedTheme && root.dataset.theme === 'dark') ? 'dark' : 'paper', savedTheme || 'light dark');
})();
