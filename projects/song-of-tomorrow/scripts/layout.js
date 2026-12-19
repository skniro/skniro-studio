/* Shared header/footer template loader & tri-lingual i18n controller for Song of Tomorrow */
window.SotLayout = (() => {
  'use strict';

  const SUPPORTED = ['zh', 'ja', 'en'];
  const params = new URLSearchParams(location.search);
  const listeners = new Set();

  const pick = (v, l = lang) => {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[l] ?? v.zh ?? v.en ?? v.ja ?? '';
  };

  const getInitialLang = () => {
    const q = params.get('lang');
    if (SUPPORTED.includes(q)) return q;
    try {
      const s = localStorage.getItem('sot-lang');
      if (SUPPORTED.includes(s)) return s;
    } catch (_) { /* ignore */ }
    return 'zh';
  };

  let lang = getInitialLang();
  let pageKind = 'home';

  const t = (key) => {
    const ui = window.SOT_DATA?.ui;
    if (!ui) return '';
    return (ui[lang] && ui[lang][key]) ?? (ui.zh && ui.zh[key]) ?? '';
  };

  const renderTemplate = (tpl, vars) =>
    tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));

  const applyTranslations = () => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    const titleKey = pageKind === 'news' ? 'meta.newsTitle' : 'meta.title';
    const descKey = pageKind === 'news' ? 'meta.newsDesc' : 'meta.desc';
    const titleVal = t(titleKey);
    if (titleVal) document.title = titleVal;
    const metaDesc = document.querySelector('meta[name="description"]');
    const descVal = t(descKey);
    if (metaDesc && descVal) metaDesc.setAttribute('content', descVal);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = t(el.dataset.i18n);
      if (v) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const v = t(el.dataset.i18nHtml);
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll('.sot-lang-btn').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  };

  const setLang = (next) => {
    lang = SUPPORTED.includes(next) ? next : 'zh';
    try { localStorage.setItem('sot-lang', lang); } catch (_) { /* ignore */ }
    applyTranslations();
    listeners.forEach((fn) => fn(lang));
  };

  const onLang = (fn) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  };

  const bindLangButtons = (scope = document) => {
    scope.querySelectorAll('.sot-lang-btn').forEach((b) => {
      if (b.dataset.bound === '1') return;
      b.dataset.bound = '1';
      b.addEventListener('click', () => setLang(b.dataset.lang));
    });
  };

  const bindHeader = (headerSlot, page) => {
    const nav = headerSlot?.querySelector('#sotNav');
    const burger = headerSlot?.querySelector('#burgerBtn');
    const drawer = headerSlot?.querySelector('#mobileDrawer');

    if (nav) {
      if (page === 'news') {
        nav.classList.add('is-scrolled');
        const active = nav.querySelector('.sot-menu a[data-nav="newsPage"]');
        if (active) active.classList.add('is-active');
      } else {
        const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 40);
        addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        const navLinks = [...nav.querySelectorAll('.sot-menu a[data-nav]')].filter((a) => a.dataset.nav !== 'newsPage');
        const obs = new IntersectionObserver((entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            const id = en.target.id;
            navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === id));
          });
        }, { rootMargin: '-40% 0px -50% 0px' });
        ['top', 'news', 'story', 'character', 'gallery', 'spec'].forEach((id) => {
          const el = document.getElementById(id);
          if (el) obs.observe(el);
        });
      }
    }

    if (burger && drawer) {
      burger.addEventListener('click', () => {
        const open = drawer.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', String(open));
      });
      drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }));
    }

    const steamUrl = window.SOT_DATA?.steamUrl;
    if (steamUrl) {
      const link = headerSlot?.querySelector('#navSteamLink');
      if (link) {
        link.href = steamUrl;
        link.target = '_blank';
        link.rel = 'noopener';
      }
    }

    bindLangButtons(headerSlot || document);
  };

  const bindFooter = (footerSlot, backMode) => {
    if (!footerSlot) return;
    footerSlot.querySelectorAll('[data-footer-only="integrated"]').forEach((el) => {
      if (backMode === 'integrated') el.removeAttribute('hidden');
      else el.remove();
    });
  };

  const loadSlot = async (slot, file, vars) => {
    if (!slot) return null;
    const res = await fetch(`${vars.ROOT}${file}`);
    if (!res.ok) throw new Error(`Failed to load ${file}: ${res.status}`);
    slot.innerHTML = renderTemplate(await res.text(), vars);
    return slot;
  };

  const ready = (async () => {
    const headerSlot = document.getElementById('new-header');
    const footerSlot = document.getElementById('new-footer');
    const root = (headerSlot?.dataset.root || footerSlot?.dataset.root || './').replace(/\/?$/, '/');
    pageKind = headerSlot?.dataset.page || 'home';
    const pagePrefix = headerSlot?.dataset.prefix ?? (pageKind === 'news' ? './index.html' : '');
    const vars = { ROOT: root, PAGE_PREFIX: pagePrefix };

    await Promise.all([
      loadSlot(headerSlot, 'partials/header.html', vars),
      loadSlot(footerSlot, 'partials/footer.html', vars),
    ]);

    bindHeader(headerSlot, pageKind);
    bindFooter(footerSlot, footerSlot?.dataset.back || '');
    applyTranslations();
    document.dispatchEvent(new CustomEvent('sot:layout-ready'));
    return { lang };
  })().catch((err) => {
    console.error('[SotLayout]', err);
  });

  return { ready, getLang: () => lang, setLang, onLang, t, pick };
})();
