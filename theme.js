(() => {
  'use strict';

  const config = window.DotasConfig;
  const key = config.storageNamespace + '.theme';
  const valid = ['light', 'dark', 'system'];
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = valid.includes(config.defaultTheme) ? config.defaultTheme : 'light';

  try {
    const saved = localStorage.getItem(key);
    if (valid.includes(saved)) preference = saved;
  } catch {
    // The current page can keep its preference when browser storage is disabled.
  }

  function resolved() {
    return preference === 'system' ? (media.matches ? 'dark' : 'light') : preference;
  }

  function apply() {
    document.documentElement.dataset.dotasTheme = resolved();
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement)
      .getPropertyValue('--brand-navy').trim() || '#142D50';
  }

  function set(value) {
    if (!valid.includes(value)) return false;
    preference = value;
    try { localStorage.setItem(key, value); } catch {}
    apply();
    return true;
  }

  media.addEventListener('change', () => {
    if (preference === 'system') apply();
  });
  window.DotasTheme = Object.freeze({ getPreference: () => preference, getTheme: resolved, set });
  apply();
})();
