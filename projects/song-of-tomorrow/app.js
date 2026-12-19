/* 《明日之歌 · Song of Tomorrow》官网交互脚本（支持 zh / ja / en 动态切换） */
(() => {
  'use strict';

  const D = window.SOT_DATA;
  const L = window.SotLayout;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pick = (v) => L.pick(v);

  /* ---------------- Hero Key Visual Slideshow ---------------- */
  const slidesEl = document.getElementById('heroSlides');
  const switchEl = document.getElementById('heroSwitchers');
  let slideIdx = 0;
  let slideTimer = null;

  const renderHero = () => {
    if (!slidesEl || !switchEl) return;
    slidesEl.innerHTML = D.heroVisuals.map((v, i) => `
      <img class="hero-slide ${i === slideIdx ? 'is-active' : ''}" src="${v.src}" alt="${pick(v.label)}" width="1920" height="1080" style="object-position:${v.pos}">`).join('');
    switchEl.innerHTML = D.heroVisuals.map((v, i) => `
      <button type="button" class="hero-dot ${i === slideIdx ? 'is-active' : ''}" role="tab" aria-selected="${i === slideIdx}" data-slide="${i}">KV ${String(i + 1).padStart(2, '0')}</button>`).join('');
    switchEl.querySelectorAll('.hero-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        showSlide(Number(btn.dataset.slide));
        if (slideTimer) { clearInterval(slideTimer); startSlides(); }
      });
    });
  };

  const showSlide = (i) => {
    slideIdx = (i + D.heroVisuals.length) % D.heroVisuals.length;
    [...slidesEl.children].forEach((img, j) => img.classList.toggle('is-active', j === slideIdx));
    [...switchEl.children].forEach((btn, j) => {
      btn.classList.toggle('is-active', j === slideIdx);
      btn.setAttribute('aria-selected', String(j === slideIdx));
    });
  };
  const startSlides = () => {
    if (RM) return;
    slideTimer = setInterval(() => showSlide(slideIdx + 1), 6500);
  };
  renderHero();
  startSlides();

  /* Gentle windborne sunlit motes on hero canvas */
  const canvas = document.getElementById('heroMotes');
  if (canvas && !RM) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener('resize', resize);
    const motes = Array.from({ length: 28 }, () => ({
      x: Math.random() * (w || 1280),
      y: Math.random() * (h || 720),
      r: 1.5 + Math.random() * 2.8,
      vx: 0.18 + Math.random() * 0.35,
      vy: -0.15 - Math.random() * 0.25,
      a: 0.25 + Math.random() * 0.45,
      color: Math.random() > 0.45 ? '#fff3d4' : '#9ee7f5',
    }));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.x += m.vx; m.y += m.vy;
        if (m.x > w + 10) m.x = -10;
        if (m.y < -10) m.y = h + 10;
        ctx.globalAlpha = m.a;
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------------- Dynamic Section Renderers ---------------- */
  let charIdx = 0;
  let gIdx = 0;

  const catLabel = (catKey) => {
    if (catKey === 'notice' || catKey === '公告') return L.t('cat.notice') || '公告';
    if (catKey === 'visual' || catKey === '视觉') return L.t('cat.visual') || '视觉';
    if (catKey === 'steam' || catKey === 'Steam') return L.t('cat.steam') || 'Steam';
    return catKey;
  };

  const renderNews = () => {
    if (D.news.length) {
      const latest = D.news[0];
      const td = document.getElementById('tickerDate');
      const tt = document.getElementById('tickerTitle');
      const tk = document.getElementById('heroTicker');
      if (td) td.textContent = latest.date;
      if (tt) tt.textContent = pick(latest.title);
      if (tk) tk.href = `./news.html#${latest.id}`;
    }
    const list = document.getElementById('newsPreview');
    if (list) {
      list.innerHTML = D.news.slice(0, 4).map((n) => `
        <a class="news-row" href="./news.html#${n.id}">
          <span class="news-date">${n.date}</span>
          <span class="news-cat" data-cat="${n.category}">${catLabel(n.category)}</span>
          <span class="news-title">${pick(n.title)}</span>
          <span class="news-arrow" aria-hidden="true">→</span>
        </a>`).join('');
    }
  };

  const renderLore = () => {
    const themeStrip = document.getElementById('themeStrip');
    if (themeStrip && D.themes) {
      themeStrip.innerHTML = D.themes.map((t) => `
        <article class="theme-card">
          <span>${t.key}</span>
          <strong>${pick(t.title)}</strong>
          <p>${pick(t.desc)}</p>
        </article>`).join('');
    }
    const worldGrid = document.getElementById('worldGrid');
    if (worldGrid && D.world) {
      worldGrid.innerHTML = D.world.map((w) => `
        <article class="world-card">
          <span class="w-tag">${w.tag}</span>
          <h4>${pick(w.title)}</h4>
          <p>${pick(w.desc)}</p>
        </article>`).join('');
    }
    const chapterGrid = document.getElementById('chapterGrid');
    if (chapterGrid && D.chapters) {
      chapterGrid.innerHTML = D.chapters.map((ch) => `
        <article class="chapter-card">
          <div class="chapter-top">
            <span class="chapter-code">${ch.code}</span>
            <span class="chapter-place">${pick(ch.place)}</span>
          </div>
          <h4>${pick(ch.title)}</h4>
          <p>${pick(ch.desc)}</p>
        </article>`).join('');
    }
  };

  const charTabs = document.getElementById('charTabs');
  const charStage = document.getElementById('charStage');

  const renderCharStage = () => {
    const c = D.characters[charIdx];
    const name = pick(c.name);
    const tags = Array.isArray(c.tags) ? c.tags : (c.tags[L.getLang()] || c.tags.zh || []);
    [...charTabs.children].forEach((b, j) => {
      b.classList.toggle('is-active', j === charIdx);
      b.setAttribute('aria-selected', String(j === charIdx));
    });
    charStage.innerHTML = `
      <div class="char-portrait-wrap">
        <img src="${c.portrait}" alt="${name}" width="${c.id === 'elias' ? 680 : 900}" height="${c.id === 'elias' ? 1330 : 1167}">
      </div>
      <div class="char-info">
        <p class="char-sub" style="color:${c.accent}">${pick(c.sub)}</p>
        <h3 class="char-name">${name}${c.en && L.getLang() !== 'en' ? ` <small>${c.en}</small>` : ''}</h3>
        ${c.profile ? `<p class="char-profile">${pick(c.profile)}</p>` : ''}
        ${c.cv && pick(c.cv) ? `<div class="char-cv"><span>CV</span><span>${pick(c.cv)}</span></div>` : ''}
        <p class="char-quote">${pick(c.quote)}</p>
        <p class="char-bio">${pick(c.bio)}</p>
        <div class="char-tags">${tags.map((t) => `<span class="char-tag">${t}</span>`).join('')}</div>
      </div>`;
  };

  const renderCharacters = () => {
    if (charTabs) {
      charTabs.innerHTML = D.characters.map((c, i) => {
        const n = pick(c.name);
        const label = c.en && L.getLang() !== 'en' ? `${n} · ${c.en}` : n;
        return `<button type="button" class="char-tab ${i === charIdx ? 'is-active' : ''}" role="tab" aria-selected="${i === charIdx}" data-char="${i}">${label}</button>`;
      }).join('');
      charTabs.querySelectorAll('.char-tab').forEach((b) => {
        b.addEventListener('click', () => {
          charIdx = Number(b.dataset.char);
          renderCharStage();
        });
      });
      renderCharStage();
    }
    const subCharGrid = document.getElementById('subCharGrid');
    if (subCharGrid && D.subCharacters) {
      subCharGrid.innerHTML = D.subCharacters.map((s) => {
        const n = pick(s.name);
        return `
          <article class="subchar-card" style="--sc-accent:${s.color}">
            <div class="subchar-head">
              <h4>${n}</h4>
              <span>${L.getLang() === 'en' ? '' : s.en}</span>
            </div>
            <p class="subchar-meta">${pick(s.meta)}</p>
            <p class="subchar-role">${pick(s.role)}</p>
            <p class="subchar-desc">${pick(s.desc)}</p>
          </article>`;
      }).join('');
    }
  };

  /* ---------------- Gallery & Lightbox ---------------- */
  const galGrid = document.getElementById('galGrid');
  const dlg = document.getElementById('galDlg');
  const dlgImg = document.getElementById('galDlgImg');
  const dlgTitle = document.getElementById('galDlgTitle');
  const dlgCounter = document.getElementById('galDlgCounter');
  const dlgDesc = document.getElementById('galDlgDesc');

  const showGal = (i) => {
    gIdx = (i + D.gallery.length) % D.gallery.length;
    const g = D.gallery[gIdx];
    const title = pick(g.title);
    dlgImg.src = g.src;
    dlgImg.alt = title;
    dlgTitle.textContent = title;
    if (dlgCounter) dlgCounter.textContent = `${gIdx + 1} / ${D.gallery.length}`;
    if (dlgDesc) dlgDesc.textContent = pick(g.desc);
  };

  const renderGallery = () => {
    if (!galGrid) return;
    galGrid.innerHTML = D.gallery.map((g, i) => `
      <button type="button" class="gal-card" data-g="${i}">
        <img src="${g.thumb}" alt="${pick(g.title)}" width="900" height="506">
        <div class="gal-cap"><strong>${pick(g.title)}</strong><span>${pick(g.desc)}</span></div>
      </button>`).join('');
    galGrid.querySelectorAll('.gal-card').forEach((b) => {
      b.addEventListener('click', () => { showGal(Number(b.dataset.g)); dlg.showModal(); });
    });
    if (dlg && dlg.open) showGal(gIdx);
  };

  if (dlg) {
    document.getElementById('galPrev').addEventListener('click', () => showGal(gIdx - 1));
    document.getElementById('galNext').addEventListener('click', () => showGal(gIdx + 1));
    document.getElementById('galDlgClose').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') showGal(gIdx - 1);
      if (e.key === 'ArrowRight') showGal(gIdx + 1);
    });
  }

  /* ---------------- Spec Table & Steam URL wiring ---------------- */
  const renderSpecs = () => {
    const tbl = document.getElementById('specTable');
    if (tbl) {
      tbl.innerHTML = D.specs.map(([k, v]) => `<tr><th>${pick(k)}</th><td>${pick(v)}</td></tr>`).join('');
    }
    const mainBtn = document.getElementById('steamMainBtn');
    if (mainBtn) {
      if (D.steamUrl) {
        mainBtn.href = D.steamUrl;
        mainBtn.target = '_blank';
        mainBtn.rel = 'noopener';
        mainBtn.removeAttribute('aria-disabled');
        mainBtn.textContent = L.t('steam.btnLive');
      } else {
        mainBtn.textContent = L.t('steam.btnSoon');
      }
    }
  };

  const renderLightboxLabels = () => {
    const prevBtn = document.getElementById('galPrev');
    const nextBtn = document.getElementById('galNext');
    if (prevBtn) prevBtn.setAttribute('aria-label', L.t('dlg.prev'));
    if (nextBtn) nextBtn.setAttribute('aria-label', L.t('dlg.next'));
  };

  const renderAll = () => {
    renderNews();
    renderLore();
    renderCharacters();
    renderGallery();
    renderSpecs();
    renderLightboxLabels();
    // Update hero alt text without resetting slide timer
    if (slidesEl) {
      [...slidesEl.children].forEach((img, i) => {
        if (D.heroVisuals[i]) img.alt = pick(D.heroVisuals[i].label);
      });
    }
  };

  L.onLang(renderAll);
  L.ready.then(renderAll);
  renderAll();
})();
