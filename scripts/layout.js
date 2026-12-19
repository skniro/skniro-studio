/* Shared header/footer template loader for SKNIRO MONTAVERINA SOFTWARE
 * Inspired by D:\skniro\web2 master.html / master2.html partial loading pattern,
 * using native fetch() with zero jQuery dependency and IIS subfolder-safe paths.
 */
window.SkniroLayout = (() => {
  'use strict';

  const htmlEl = document.documentElement;
  const params = new URLSearchParams(location.search);

  const applyTheme = (mode) => htmlEl.classList.toggle('dark', mode === 'dark');
  const initTheme = () => {
    const q = params.get('theme');
    if (q === 'dark' || q === 'light') return applyTheme(q);
    try {
      applyTheme(localStorage.getItem('skniro-theme') === 'dark' ? 'dark' : 'light');
    } catch (_) {
      applyTheme('light');
    }
  };
  initTheme();

  const renderTemplate = (tpl, vars) =>
    tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));

  const bindHeader = (headerEl, activeKey, extras) => {
    if (!headerEl) return;

    // Optional extra nav links (e.g., data-extra="sot" on projects/index.html)
    const extraSet = new Set((extras || '').split(',').map((s) => s.trim()).filter(Boolean));
    headerEl.querySelectorAll('[data-extra-only]').forEach((el) => {
      if (extraSet.has(el.dataset.extraOnly)) el.removeAttribute('hidden');
      else el.remove();
    });

    // Current page indicator
    if (activeKey) {
      headerEl.querySelectorAll('.desktop-nav [data-nav-key]').forEach((a) => {
        if (a.dataset.navKey === activeKey) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    }

    // Scrolled glass bar
    const updateHeader = () => headerEl.classList.toggle('is-scrolled', window.scrollY > 20);
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    // Theme toggle
    const themeBtn = headerEl.querySelector('#themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const isDark = htmlEl.classList.toggle('dark');
        try { localStorage.setItem('skniro-theme', isDark ? 'dark' : 'light'); } catch (_) { /* ignore */ }
      });
    }

    // Mobile drawer
    const mobileBtn = headerEl.querySelector('#mobileMenuBtn');
    const mobileMenu = headerEl.querySelector('#mobileMenu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => {
        const open = mobileMenu.classList.toggle('is-open');
        mobileBtn.setAttribute('aria-expanded', String(open));
      });
      mobileMenu.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          mobileMenu.classList.remove('is-open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  };

  const bindFooter = (footerEl, footerMode) => {
    if (!footerEl) return;
    const extended = footerMode === 'extended';
    footerEl.querySelectorAll('[data-footer-only="extended"]').forEach((el) => {
      if (extended) el.removeAttribute('hidden');
      else el.remove();
    });
  };

  const loadSlot = async (slot, file, vars) => {
    if (!slot) return null;
    const res = await fetch(`${vars.ROOT}${file}`);
    if (!res.ok) throw new Error(`Failed to load ${file}: ${res.status}`);
    const html = renderTemplate(await res.text(), vars);
    slot.innerHTML = html;
    return slot.firstElementChild;
  };

  const ready = (async () => {
    const headerSlot = document.getElementById('new-header');
    const footerSlot = document.getElementById('new-footer');
    const root = (headerSlot?.dataset.root || footerSlot?.dataset.root || './').replace(/\/?$/, '/');
    const homeHref = headerSlot?.dataset.home || (root === './' ? '#home' : root);
    const vars = { ROOT: root, HOME_HREF: homeHref };

    const [headerEl, footerEl] = await Promise.all([
      loadSlot(headerSlot, 'partials/header.html', vars),
      loadSlot(footerSlot, 'partials/footer.html', vars),
    ]);

    bindHeader(headerEl, headerSlot?.dataset.nav || '', headerSlot?.dataset.extra || '');
    bindFooter(footerEl, footerSlot?.dataset.footer || '');
    document.dispatchEvent(new CustomEvent('skniro:layout-ready'));
    return { headerEl, footerEl };
  })().catch((err) => {
    console.error('[SkniroLayout]', err);
  });

  return { ready };
})();
