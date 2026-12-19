// Shared i18n helper for SKNIRO MONTAVERINA SOFTWARE subpages
window.SkniroUI = (() => {
  const params = new URLSearchParams(location.search);
  const SUPPORTED = ['zh', 'ja', 'en'];

  const getInitialLang = () => {
    const q = params.get('lang');
    if (SUPPORTED.includes(q)) return q;
    try {
      const s = localStorage.getItem('skniro-lang');
      if (SUPPORTED.includes(s)) return s;
    } catch (_) { /* ignore */ }
    return 'zh';
  };

  let lang = getInitialLang();
  const listeners = new Set();

  const applyDict = (dict) => {
    const pack = dict[lang] || dict.zh;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = pack[el.dataset.i18n] ?? dict.zh[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const v = pack[el.dataset.i18nHtml] ?? dict.zh[el.dataset.i18nHtml];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  };

  const init = (dict, onChange) => {
    if (onChange) listeners.add(onChange);
    const update = () => {
      applyDict(dict);
      listeners.forEach((fn) => fn(lang));
    };
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.addEventListener('click', () => {
        lang = SUPPORTED.includes(b.dataset.lang) ? b.dataset.lang : 'zh';
        try { localStorage.setItem('skniro-lang', lang); } catch (_) { /* ignore */ }
        update();
      });
    });
    update();
  };

  return { init, getLang: () => lang };
})();
