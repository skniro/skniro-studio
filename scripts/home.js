/* SKNIRO MONTAVERINA SOFTWARE — Editorial Homepage Script */
(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const htmlEl = document.documentElement;
  const params = new URLSearchParams(location.search);

  /* =========================================================================
   * 3. SUBTLE DRIFTING FIVE-COLOR SAKURA PETALS CANVAS
   * ========================================================================= */
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas && !reducedMotion) {
    const ctx = heroCanvas.getContext('2d');
    const PETAL_COLORS = ['#E65C3A', '#E87A96', '#4E9F57', '#E5972B', '#6048A3'];
    let petals = [];
    let w = 0, h = 0;

    const resize = () => {
      const rect = heroCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      heroCanvas.width = Math.max(1, Math.round(w * dpr));
      heroCanvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = () => ({
      x: Math.random() * (w || 1280),
      y: Math.random() * (h || 720),
      r: 5 + Math.random() * 6,
      vy: 0.25 + Math.random() * 0.45,
      vx: -0.25 + Math.random() * 0.5,
      rot: Math.random() * Math.PI * 2,
      vrot: -0.015 + Math.random() * 0.03,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      alpha: 0.16 + Math.random() * 0.16,
      sway: Math.random() * Math.PI * 2,
    });
    resize();
    petals = Array.from({ length: 24 }, spawn);
    window.addEventListener('resize', resize);

    let tick = 0;
    const loop = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, w, h);
      for (const p of petals) {
        p.x += p.vx + Math.sin(tick + p.sway) * 0.22;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        if (p.x > w + 20) p.x = -20;
        if (p.x < -20) p.x = w + 20;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, p.r);
        ctx.bezierCurveTo(-p.r * 0.8, p.r * 0.2, -p.r * 0.9, -p.r * 0.7, -p.r * 0.35, -p.r);
        ctx.lineTo(0, -p.r * 0.58);
        ctx.lineTo(p.r * 0.35, -p.r);
        ctx.bezierCurveTo(p.r * 0.9, -p.r * 0.7, p.r * 0.8, p.r * 0.2, 0, p.r);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* =========================================================================
   * 4. I18N DICTIONARY (ZH / JA / EN)
   * ========================================================================= */
  const I18N = {
    zh: {
      'meta.title': 'SKNIRO MONTAVERINA SOFTWARE · 游戏主题与独立游戏子工作室',
      'meta.desc': 'SKNIRO（MONTAVERINA SOFTWARE）是专注于游戏界面主题、模块化视觉小说框架与独立游戏合作的子工作室。旗下包含 Yumeiro Pastel Pop、Project Lyra AVG Template 与合作伙伴计划作品《明日之歌》。',
      'nav.home': '首页', 'nav.projects': '项目与主题', 'nav.sot': '明日之歌', 'nav.partners': '合作伙伴', 'nav.studio': '关于我们',
      'nav.main': '主站',
      'hero.h1': '描绘世界，<br>启迪故事。',
      'spot.tag': '合作伙伴计划 · 末世公路视觉小说', 'spot.title': '《明日之歌》',
      'spot.desc': '战后四十年，流浪机械师伊莱亚斯与歌唱人偶艾莉娅（LRY-07）的五章公路旅程。世界观、角色档案与 2K 宣传图已上线。',
      'spot.cta': '进入作品官网',
      'proj.h': '项目与主题',
      'proj.p': '收录工作室已发布的 UI 主题、开源核心框架及合作伙伴计划作品，后续新主题将持续在此更新。',
      'f.all': '全部', 'f.theme': 'UI 主题', 'f.template': '开源框架', 'f.partner': '合作伙伴计划',
      'proj.moreBtn': '进入项目与主题库',
      'cta.open': '查看详情', 'cta.repo': '访问 GitHub', 'cta.itch': 'itch.io',
      'st.1k': '已发布 UI 主题', 'st.1v': '1 套', 'st.2k': '开源核心框架', 'st.3k': '合作伙伴计划', 'st.3v': '明日之歌', 'st.4k': '内置多语言',
      'part.k': 'SKNIRO 合作伙伴计划', 'part.h': '《明日之歌》',
      'part.cta1': '进入《明日之歌》官网'
    },
    ja: {
      'meta.title': 'SKNIRO MONTAVERINA SOFTWARE · ゲームUIテーマ・協力スタジオ',
      'meta.desc': 'SKNIRO MONTAVERINA SOFTWARE は、ピュアSVGのゲームUIテーマ、モジュール式 Ren\'Py 8 基盤、インディーゲーム協力開発に特化したサブスタジオです。',
      'nav.home': 'ホーム', 'nav.projects': 'プロジェクト', 'nav.sot': '明日之歌', 'nav.partners': 'パートナー', 'nav.studio': 'スタジオ',
      'nav.main': 'メインサイト',
      'hero.h1': '世界を描き、<br>物語を奏でる。',
      'spot.tag': 'パートナーシップ · 終末ロードトリップ系ノベル', 'spot.title': '《明日之歌》',
      'spot.desc': '戦後40年、整備士イライアスと歌唱アンドロイドのアリア（LRY-07）の全5章の旅。世界観・キャラ・先行2Kビジュアルを公開中。',
      'spot.cta': '公式サイトを見る',
      'proj.h': 'プロジェクト・テーマ',
      'proj.p': '公開済みのUIテーマ、オープンソース基盤、パートナー作品を収録。新テーマも順次追加します。',
      'f.all': 'すべて', 'f.theme': 'UIテーマ', 'f.template': 'オープンソース', 'f.partner': 'パートナー',
      'proj.moreBtn': 'プロジェクト一覧へ',
      'cta.open': '詳細を見る', 'cta.repo': 'GitHub へ', 'cta.itch': 'itch.io',
      'st.1k': '公開UIテーマ', 'st.1v': '1 件', 'st.2k': 'オープンソース基盤', 'st.3k': 'パートナー作品', 'st.3v': '明日之歌', 'st.4k': '標準対応言語',
      'part.k': 'SKNIRO パートナーシップ', 'part.h': '《明日之歌》',
      'part.cta1': '公式サイトを開く'
    },
    en: {
      'meta.title': 'SKNIRO MONTAVERINA SOFTWARE · Game UI Themes & Sub-Studio',
      'meta.desc': "SKNIRO MONTAVERINA SOFTWARE is a sub-studio focused on pure-SVG Ren'Py 8 UI themes, modular visual novel frameworks, and Partner Program showcase sites.",
      'nav.home': 'Home', 'nav.projects': 'Projects', 'nav.sot': 'Song of Tomorrow', 'nav.partners': 'Partners', 'nav.studio': 'About',
      'nav.main': 'Main Site',
      'hero.h1': 'Painting worlds,<br>Inspiring stories.',
      'spot.tag': 'Partner Program · Post-War Road-Trip VN', 'spot.title': 'Song of Tomorrow',
      'spot.desc': 'Forty years after the war, Elias and singing android Aria (LRY-07) travel through a five-chapter story. Worldbuilding, cast & 2K visuals are live.',
      'spot.cta': 'Open game site',
      'proj.h': 'Projects & Themes',
      'proj.p': 'Browse released UI themes, our open-source core framework, and Partner Program titles. New themes will keep arriving here.',
      'f.all': 'All', 'f.theme': 'UI Themes', 'f.template': 'Open Source', 'f.partner': 'Partner Program',
      'proj.moreBtn': 'Open project catalog',
      'cta.open': 'View details', 'cta.repo': 'GitHub', 'cta.itch': 'itch.io',
      'st.1k': 'Released UI Themes', 'st.1v': '1 Kit', 'st.2k': 'Open-Source Core', 'st.3k': 'Partner Title', 'st.3v': 'Song of Tomorrow', 'st.4k': 'Built-in Languages',
      'part.k': 'SKNIRO Partner Program', 'part.h': 'Song of Tomorrow',
      'part.cta1': 'Open Song of Tomorrow site'
    },
  };

  const PILLARS = {
    story: {
      color: '#E65C3A', sub: 'Story',
      label: { zh: '叙事', ja: '物語', en: 'Story' },
      title: { zh: '服务于故事的界面语言', ja: '物語を引き立てるUI設計', en: 'Interfaces built around story' },
      desc: {
        zh: '好的界面不抢走剧本的光彩，而是自然托举角色与情绪。无论是对话节奏、选项留白还是流程图回溯，都围绕沉浸阅读体验打磨。',
        ja: '良いUIはシナリオの邪魔をせず、キャラクターと感情を静かに支えます。会話のテンポや選択肢の余白まで丁寧に設計します。',
        en: 'Great interfaces never compete with the script. Dialogue pacing, choice margins and route flowcharts all serve uninterrupted reading.',
      },
      items: {
        zh: ['三种对话快捷菜单模式（Classic / Touch / Hide）', '带备注与快速存档位的 5×4 存档管理', '一键重播语音的对话回顾记录'],
        ja: ['3モードのクイックメニュー（Classic / Touch / Hide）', 'メモとクイックスロット対応の 5×4 セーブ画面', 'ワンクリックでボイス再生できるバックログ'],
        en: ['Three quick-menu modes (Classic / Touch / Hide)', '5×4 save slots with notes and quick saves', 'Dialogue backlog with one-click voice replay'],
      },
    },
    art: {
      color: '#E87A96', sub: 'Visual',
      label: { zh: '视觉', ja: '視覚', en: 'Visual' },
      title: { zh: '零发糊纯 SVG 矢量美术', ja: 'ぼやけないピュアSVG表現', en: 'Crisp pure-SVG vector craft' },
      desc: {
        zh: '所有卡片、按钮、滑块、图标与连接线均以纯 SVG 矢量绘制，在 1920×1080 与高分屏下依然锐利，并支持实时覆写主题色。',
        ja: 'カード・ボタン・スライダー・アイコン・接続線まで全てピュアSVG。高解像度でもくっきり表示でき、配色の上書きにも柔軟です。',
        en: 'Cards, pills, sliders, media icons and flowchart connectors are pure SVG, staying razor-sharp at 1920×1080 and ready for live #HEX theming.',
      },
      items: {
        zh: ['统一色彩系统与可替换背景/Logo 槽位', 'CG 鉴赏、音乐室与成就视觉组件齐备', '主题风格彼此独立，便于扩展新系列'],
        ja: ['統一カラーシステムと差し替え可能な背景・ロゴ', 'CGギャラリー・音楽鑑賞・実績UIを標準装備', '新テーマを横展開しやすい分離設計'],
        en: ['Unified tokens with swappable background & logo slots', 'CG gallery, music room and achievement cards included', 'Clean theme separation ready for new visual lines'],
      },
    },
    atmosphere: {
      color: '#4E9F57', sub: 'Atmosphere',
      label: { zh: '氛围', ja: '空気', en: 'Atmosphere' },
      title: { zh: '贴合世界观的整体调性', ja: '世界観になじむ空気感', en: 'Cohesive world atmosphere' },
      desc: {
        zh: '从明快清透的粉彩马卡龙，到《明日之歌》的废土海滨黄昏，我们让每一个展示页与主题系统都忠实于作品本身的气质。',
        ja: '柔らかなパステルマカロンから《明日之歌》の夕暮れの海辺まで、作品本来の雰囲気に寄り添う表現を大切にします。',
        en: 'From bright pastel macaron pop to the golden coastal dusk of Song of Tomorrow, every system matches the mood of its world.',
      },
      items: {
        zh: ['可选全子界面背景同步与窗口透明度预览', '中日英三语字形与排版统一校准', '支持浅色/深色主题与减弱动态模式'],
        ja: ['サブ画面への背景同期と透明度プレビュー対応', '日中英3言語の書体・組みバランス調整', 'ライト/ダーク切替とモーション軽減対応'],
        en: ['Optional sub-screen background sync & opacity preview', 'Balanced ZH / JA / EN typography across screens', 'Light/dark mode and reduced-motion friendly'],
      },
    },
    gameplay: {
      color: '#E5972B', sub: 'Interaction',
      label: { zh: '交互', ja: '体験', en: 'Interaction' },
      title: { zh: '开箱即用的商业级交互', ja: 'すぐ使える商用クオリティの操作', en: 'Ready-to-ship VN interactions' },
      desc: {
        zh: '内置九标签设置套件、角色独立语音混音器与可视化流程图，让玩家调整阅读速度、音量与回顾分支都顺手自然。',
        ja: '9タブ設定画面、キャラ別ボイスミキサー、インタラクティブなフローチャートを備え、快適なプレイ体験を実現します。',
        en: 'Full nine-tab preferences, per-character voice mixer and interactive route flowchart make every player adjustment effortless.',
      },
      items: {
        zh: ['实时打字机速度回放与窗口透明度预览', '可选 Steam 集成、成就弹窗与回想系统', '支持 Markdown 编写说明书与制作名单'],
        ja: ['文字送り速度のリアルタイム再生と透明度確認', 'Steam連携（任意）・実績トースト・回想機能', 'Markdownで編集できるマニュアルとクレジット'],
        en: ['Live typewriter speed replay & opacity preview', 'Optional Steam integration, achievement toasts & replay', 'Markdown-driven manual.md and credits.md'],
      },
    },
    tech: {
      color: '#6048A3', sub: 'Engineering',
      label: { zh: '技术', ja: '技術', en: 'Engineering' },
      title: { zh: '三层解耦与一键烘焙发布', ja: '3層分離とワンコマンド配布', en: 'Three-layer core & baked builds' },
      desc: {
        zh: '基于开源 Project Lyra AVG Template（core / theme / config）架构，开发期可视化调参，发布时通过脚本自动烘焙为只读代码。',
        ja: 'オープンソースの Project Lyra（core / theme / config）を基盤に、開発時はGUIで調整し、出荷時は自動で読み取り専用コードに焼き込みます。',
        en: 'Built on open-source Project Lyra (core / theme / config): edit visually in dev_mode, then bake into read-only release builds with one script.',
      },
      items: {
        zh: ['dev_mode 可视化编辑并写回 JSON / Markdown', 'prepare_release.ps1 自动 Lint 并剔除原始配置', '本地 IIS / 静态托管零依赖部署'],
        ja: ['dev_mode でGUI編集し JSON / Markdown へ保存', 'prepare_release.ps1 が自動Lint・元設定を除外', 'ローカルIISや静的ホスティングで簡単公開'],
        en: ['Visual Dev Editor saves straight back to JSON / Markdown', 'prepare_release.ps1 lints, bakes and strips raw configs', 'Zero-dependency static bundle ready for local IIS'],
      },
    },
  };

  let lang = 'zh';
  let filter = 'all';
  let activePillar = 'story';

  const renderProjects = () => {
    const grid = document.getElementById('projectsGrid');
    const d = I18N[lang];
    const list = window.SKNIRO_CATALOG.projects.filter((p) => filter === 'all' || p.category === filter);

    const cards = list.map((p) => {
      const href = p.isExternal ? p.href : `./projects/${p.href.replace(/^\.\//, '')}`;
      const cover = p.cover.replace(/^\.\.\//, './');
      const extAttr = p.isExternal ? ' target="_blank" rel="noopener"' : '';
      const primary = p.isExternal ? d['cta.repo'] : d['cta.open'];
      const extra = p.external
        ? `<a class="text-link" href="${p.external.url}" target="_blank" rel="noopener">${d[p.external.labelKey] || 'itch.io'} ↗</a>`
        : '';
      return `
        <article class="proj-card">
          <a class="proj-media" href="${href}"${extAttr}>
            <img src="${cover}" alt="${p.title[lang] || p.title.zh}" width="${p.coverW || 960}" height="${p.coverH || 540}" loading="lazy">
          </a>
          <div class="proj-accent" style="background:${p.accent}"></div>
          <div class="proj-head-row">
            <a class="proj-title" href="${href}"${extAttr}>${p.title[lang] || p.title.zh}</a>
            <span class="proj-tag">${p.tag[lang] || p.tag.zh}</span>
          </div>
          <p class="proj-desc">${p.summary[lang] || p.summary.zh}</p>
          <div class="proj-foot">
            <span class="proj-meta">${p.meta.join(' · ')}</span>
            <div class="proj-actions">
              ${extra}
              <a class="text-link" href="${href}"${extAttr}>${primary} →</a>
            </div>
          </div>
        </article>`;
    }).join('');

    grid.innerHTML = cards;
  };

  const renderPillar = (key) => {
    const panel = document.getElementById('pillarDetailPanel');
    if (!panel) return;
    activePillar = PILLARS[key] ? key : 'story';
    const p = PILLARS[activePillar];
    document.querySelectorAll('.sakura-petal-btn').forEach((el) => {
      const on = el.dataset.pillar === activePillar;
      el.classList.toggle('is-active', on);
      el.classList.toggle('is-dimmed', !on);
    });
    document.querySelectorAll('[data-pillar-btn]').forEach((b) => {
      b.setAttribute('aria-selected', String(b.dataset.pillarBtn === activePillar));
    });
    const dot = document.getElementById('centerPetalDot');
    if (dot) dot.setAttribute('fill', p.color);
    panel.style.borderLeftColor = p.color;
    const sub = document.getElementById('pillarSubLabel');
    if (sub) { sub.style.color = p.color; sub.textContent = p.sub; }
    const titleEl = document.getElementById('pillarTitle');
    if (titleEl) titleEl.textContent = p.title[lang];
    const descEl = document.getElementById('pillarDesc');
    if (descEl) descEl.textContent = p.desc[lang];
    const listEl = document.getElementById('pillarHighlights');
    if (listEl) listEl.innerHTML = p.items[lang].map((it) => `<li>${it}</li>`).join('');
  };

  const setLang = (next) => {
    lang = I18N[next] ? next : 'zh';
    const d = I18N[lang];
    htmlEl.lang = lang === 'zh' ? 'zh-CN' : lang;
    if (d['meta.title']) document.title = d['meta.title'];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && d['meta.desc']) metaDesc.setAttribute('content', d['meta.desc']);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = d[el.dataset.i18n] ?? I18N.zh[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const v = d[el.dataset.i18nHtml] ?? I18N.zh[el.dataset.i18nHtml];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-petal-label]').forEach((el) => {
      el.textContent = PILLARS[el.dataset.petalLabel].label[lang];
    });
    document.querySelectorAll('[data-petal-tab]').forEach((el) => {
      el.textContent = PILLARS[el.dataset.petalTab].label[lang];
    });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    renderProjects();
    renderPillar(activePillar);
    try { localStorage.setItem('skniro-lang', lang); } catch (_) { /* ignore */ }
  };

  const bindLangButtons = () => {
    document.querySelectorAll('.lang-btn').forEach((b) => {
      if (b.dataset.bound === '1') return;
      b.dataset.bound = '1';
      b.addEventListener('click', () => setLang(b.dataset.lang));
    });
  };
  bindLangButtons();
  document.querySelectorAll('.filter-tab').forEach((b) => {
    b.addEventListener('click', () => {
      filter = b.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach((t) => t.setAttribute('aria-selected', String(t === b)));
      renderProjects();
    });
  });
  document.querySelectorAll('.sakura-petal-btn').forEach((el) => {
    el.addEventListener('click', () => renderPillar(el.dataset.pillar));
    el.addEventListener('mouseenter', () => renderPillar(el.dataset.pillar));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); renderPillar(el.dataset.pillar); } });
  });
  document.querySelectorAll('[data-pillar-btn]').forEach((b) => b.addEventListener('click', () => renderPillar(b.dataset.pillarBtn)));

  let savedLang = null;
  try { savedLang = localStorage.getItem('skniro-lang'); } catch (_) { /* ignore */ }
  const initialLang = params.get('lang') || savedLang || 'zh';
  setLang(initialLang);

  // Re-apply language & bind buttons once shared header/footer partials finish loading
  if (window.SkniroLayout?.ready) {
    window.SkniroLayout.ready.then(() => {
      bindLangButtons();
      setLang(lang);
    });
  } else {
    document.addEventListener('skniro:layout-ready', () => {
      bindLangButtons();
      setLang(lang);
    }, { once: true });
  }
})();
