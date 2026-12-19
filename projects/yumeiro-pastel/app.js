/* Yumeiro Pastel Pop official site: scroll-driven 2.5D stage */
(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  const SHOT = params.has('screenshot');
  const RM = params.has('reducedMotion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(pointer: fine)').matches && !RM && !SHOT;
  const root = document.documentElement;

  /* ---------------- i18n ---------------- */
  const I18N = {
    en: {
      'meta.title': "Yumeiro Pastel Pop · Pure-SVG Ren'Py 8 UI Kit & VN Template",
      'meta.desc': "Yumeiro Pastel Pop is a production-ready Ren'Py 8.x (1920×1080) visual novel UI kit and modular AVG template in a crisp Japanese pastel macaron pop style, with a built-in Visual Dev Editor and tri-lingual docs.",
      'cover.line': "Pure-SVG Ren'Py 8 UI Kit & Visual Novel Template",
      'cta.itch': 'Get it on itch.io',
      'ui.prev': 'Previous screenshot',
      'ui.next': 'Next screenshot',
      'b1.h': 'Every screen your players touch, already drawn',
      'b1.p': 'A two-page title menu, dialogue with Classic, Touch or Hide quick menus, choice cards, a 5×4 save grid with notes, a backlog that replays voices, and a full preferences suite down to a per-character voice mixer.',
      'b2.h': 'Extras that reward finishing the story',
      'b2.p': 'Switch on a CG gallery with a fullscreen viewer, a music room, scene replays, an interactive flowchart with SVG connectors, achievements with toast popups and a credits roll. Each module turns on or off in one JSON file.',
      'b3.h': "Restyle it inside Ren'Py, then ship it locked",
      'b3.p': 'Open Options in dev mode and the Visual Dev Editor lets you toggle modules, preview #HEX color overrides live and save them back to game/config. The manual and credits are plain Markdown in English, Japanese and Chinese, and one script bakes everything into read-only code for release.',
      'b4.h': 'Start your pastel visual novel today',
      'b4.p': "A ready-to-run Ren'Py 8.x project at 1920×1080 with a playable test flow, the modular AVGTemplate v2.0.0 core and the YumeiroPastel SVG theme. The base template is open source.",
      'cta.included': "What's included",
      'cta.start': 'Quick start',
      'cta.shots': 'All screenshots',
      'cta.github': 'Open-source base on GitHub',
      'ui.close': 'Close',
      'inc.h': "What's in Yumeiro Pastel Pop",
      'qs.h': 'Quick start',
      'shot.menu': 'Title menu', 'shot.choice': 'Dialogue & choices', 'shot.save': 'Save / Load',
      'shot.options': 'Options + Dev Editor', 'shot.manual': 'Markdown manual', 'shot.gallery': 'CG gallery',
      'shot.music': 'Music room', 'shot.memories': 'Scene memories', 'shot.flow': 'Flowchart',
      'shot.achievements': 'Achievements', 'shot.records': 'Extras hub',
      'inc.body': `
<h3>Crisp Pure-SVG UI system</h3>
<ul>
<li>Hand-crafted pastel macaron cards, pills, sliders, media icons and flowchart connectors, rendered cleanly at 1920×1080 with zero blurry scaling.</li>
<li>Custom title background (<code>gui/main_menu.png</code>) and centered logo (<code>gui/logo.png</code>), with optional background sync across every sub-screen.</li>
</ul>
<h3>Complete commercial-grade VN screens</h3>
<ul>
<li>Two-page main menu with clean pagination.</li>
<li>Dialogue and choices with a three-mode quick menu (Classic, mobile-friendly Touch, Hide), plus a configurable top-left story HUD and a floating side quick bar.</li>
<li>5×4 Save / Load with custom save notes and quick slots.</li>
<li>Dialogue backlog (history) with one-click voice replay.</li>
<li>Full preferences suite: Basic, Text 1 and Text 2 (live window opacity preview and real-time typewriter speed replay), Audio, a per-character voice mixer (avatar, volume slider and sample voice button), Keyboard, Mouse, Touch, System and optional Steam integration.</li>
</ul>
<h3>Configurable extras hub</h3>
<ul>
<li>CG gallery with fullscreen viewer, music room, scene memories (replay), interactive flowchart with SVG connectors, achievements with toast popups, and credits.</li>
<li>Data-driven manual and credits: edit plain Markdown files (<code>manual.md</code> / <code>credits.md</code>), no Python required.</li>
</ul>
<h3>Built-in Visual Dev Editor (dev_mode)</h3>
<ul>
<li>Toggle extra modules, UI widgets, Steam and i18n directly inside Options.</li>
<li>Live-preview custom #HEX color overrides and visual parameters, then save back to <code>game/config/*.json</code> and <code>*.md</code>.</li>
<li>The release script (<code>tools/prepare_release.ps1</code>) bakes configs into read-only code (<code>dev_mode = False</code>) and strips raw <code>game/config/**</code> files from distribution packages.</li>
</ul>
<h3>Tri-lingual ready (ZH / JA / EN)</h3>
<ul>
<li>Multi-language support enabled out of the box, with an optional toggle if you are building a single-language game.</li>
<li>Live-synced tri-lingual <code>manual.md</code> / <code>credits.md</code> and full developer guides in English, Japanese and Simplified Chinese.</li>
</ul>
<h3>In the package</h3>
<ul>
<li>Ready-to-run Ren'Py 8.x project (<code>YumeiroPastel</code>) with a playable test flow.</li>
<li>Modular <code>AVGTemplate v2.0.0</code> core plus the <code>YumeiroPastel</code> SVG theme.</li>
<li>Data-driven <code>game/config/features.json</code>, <code>theme.json</code>, <code>manual.{md,ja.md,en.md}</code> and <code>credits.{md,ja.md,en.md}</code>.</li>
<li>Release baking and lint scripts: <code>tools/prepare_release.ps1</code> and <code>tools/bake_config.py</code>.</li>
<li>Developer documentation in three languages: <code>DEV_GUIDE.md</code>, <code>DEV_GUIDE.ja.md</code>, <code>DEV_GUIDE.en.md</code>.</li>
</ul>`,
      'qs.body': `
<div class="step"><b>Launch</b><p>Open the project folder in the Ren'Py 8.x Launcher and click <strong>Launch Project</strong>.</p></div>
<div class="step"><b>Customize</b><p>Open Options and use the Dev Editor tabs on the right, or edit <code>game/config/*.json</code> and <code>*.md</code> directly.</p></div>
<div class="step"><b>Make it yours</b><p>Replace <code>game/gui/main_menu.png</code> and <code>game/gui/logo.png</code>, then write your story in <code>game/script.rpy</code>.</p></div>
<div class="step"><b>Release</b><p>Compile, lint and bake your release build with one command:</p></div>
<pre><code>.\\tools\\prepare_release.ps1 -Clean -Distribute</code></pre>
<p>The base template is open source: <a href="https://github.com/skniro/Project-Lyra-AVG-Template" target="_blank" rel="noopener">skniro/Project-Lyra-AVG-Template</a>.</p>`,
    },
    ja: {
      'meta.title': "Yumeiro Pastel Pop · ピュアSVG Ren'Py 8 UIキット & ノベルゲームテンプレート",
      'meta.desc': "パステルマカロン風の Ren'Py 8.x（1920×1080）向けピュアSVG UIキット＆モジュール式AVGテンプレート。Visual Dev Editor と日英中3言語ドキュメント標準搭載。",
      'cover.line': 'ピュアSVGで描く Ren\'Py 8 UIキット & ノベルゲームテンプレート',
      'cta.itch': 'itch.io で入手',
      'ui.prev': '前のスクリーンショット',
      'ui.next': '次のスクリーンショット',
      'b1.h': 'プレイヤーが触れる画面は、もう全部そろっています',
      'b1.p': '2ページのタイトルメニュー、Classic・Touch・Hide を切り替えられるクイックメニュー付きの会話画面、選択肢カード、メモ付き5×4セーブ、ボイス再生できるバックログ、キャラ別ボイスミキサーまで入った設定画面。',
      'b2.h': '最後まで遊んだ人に、ごほうびのおまけを',
      'b2.p': 'フルスクリーン表示のCGギャラリー、音楽鑑賞、回想、SVGでつながるフローチャート、トースト通知つきの実績、スタッフロール。どのモジュールもJSONひとつでオン・オフできます。',
      'b3.h': 'Ren\'Pyの中で見た目を整えて、そのまま固めて出荷',
      'b3.p': 'dev mode で設定画面を開けば、Visual Dev Editor でモジュールの切り替えや #HEX カラーのライブプレビューができ、game/config に書き戻せます。マニュアルとクレジットは日英中のMarkdown。リリース時はスクリプトひとつで読み取り専用コードに焼き込みます。',
      'b4.h': 'パステルなノベルゲームを、今日から',
      'b4.p': 'テストプレイ付きですぐ動く Ren\'Py 8.x プロジェクト(1920×1080)、モジュール式の AVGTemplate v2.0.0 コア、そして YumeiroPastel SVG テーマ。ベーステンプレートはオープンソースです。',
      'cta.included': '収録内容',
      'cta.start': 'クイックスタート',
      'cta.shots': 'スクリーンショット',
      'cta.github': 'GitHubのオープンソース版',
      'ui.close': '閉じる',
      'inc.h': 'Yumeiro Pastel Pop の収録内容',
      'qs.h': 'クイックスタート',
      'shot.menu': 'タイトルメニュー', 'shot.choice': '会話と選択肢', 'shot.save': 'セーブ / ロード',
      'shot.options': '設定 + Dev Editor', 'shot.manual': 'Markdownマニュアル', 'shot.gallery': 'CGギャラリー',
      'shot.music': '音楽鑑賞', 'shot.memories': '回想', 'shot.flow': 'フローチャート',
      'shot.achievements': '実績', 'shot.records': 'おまけハブ',
      'inc.body': `
<h3>くっきりピュアSVGのUIシステム</h3>
<ul>
<li>手作りのパステルマカロン風カード、ピル、スライダー、メディアアイコン、フローチャートの線。1920×1080でもぼやけません。</li>
<li>タイトル背景(<code>gui/main_menu.png</code>)と中央ロゴ(<code>gui/logo.png</code>)を差し替え可能。背景を全サブ画面に同期するオプションつき。</li>
</ul>
<h3>商用クオリティのノベル画面一式</h3>
<ul>
<li>ページ送りできる2ページ構成のメインメニュー。</li>
<li>3モードのクイックメニュー(Classic、スマホ向け Touch、Hide)つきの会話と選択肢。左上のストーリーHUDとサイドのフローティングクイックバーも設定可能。</li>
<li>メモとクイックスロットつきの5×4セーブ / ロード。</li>
<li>ワンクリックでボイスを再生できるバックログ。</li>
<li>充実の設定画面:基本、テキスト1・2(ウィンドウ不透明度のライブプレビューと文字送り速度のリアルタイム再生)、オーディオ、キャラ別ボイスミキサー(アバター、音量スライダー、サンプルボイス)、キーボード、マウス、タッチ、システム、Steam連携(任意)。</li>
</ul>
<h3>設定できるおまけハブ</h3>
<ul>
<li>フルスクリーンビューア付きCGギャラリー、音楽鑑賞、回想、SVGコネクタのインタラクティブなフローチャート、トースト通知つきの実績、クレジット。</li>
<li>マニュアルとクレジットはMarkdown(<code>manual.md</code> / <code>credits.md</code>)を書くだけ。Pythonは不要です。</li>
</ul>
<h3>内蔵 Visual Dev Editor(dev_mode)</h3>
<ul>
<li>おまけモジュール、UIウィジェット、Steam、多言語対応を設定画面からそのまま切り替え。</li>
<li>#HEXカラーや見た目のパラメータをライブプレビューし、<code>game/config/*.json</code> と <code>*.md</code> に保存。</li>
<li>リリーススクリプト(<code>tools/prepare_release.ps1</code>)が設定を読み取り専用コード(<code>dev_mode = False</code>)に焼き込み、配布パッケージから <code>game/config/**</code> の元ファイルを除外します。</li>
</ul>
<h3>3言語対応(中 / 日 / 英)</h3>
<ul>
<li>最初から多言語対応。単一言語のゲームならオフにもできます。</li>
<li>3言語で同期した <code>manual.md</code> / <code>credits.md</code> と、英語・日本語・簡体字中国語の開発者ガイド。</li>
</ul>
<h3>パッケージ内容</h3>
<ul>
<li>テストプレイつきですぐ動く Ren'Py 8.x プロジェクト(<code>YumeiroPastel</code>)。</li>
<li>モジュール式 <code>AVGTemplate v2.0.0</code> コアと <code>YumeiroPastel</code> SVGテーマ。</li>
<li>データ駆動の <code>game/config/features.json</code>、<code>theme.json</code>、<code>manual.{md,ja.md,en.md}</code>、<code>credits.{md,ja.md,en.md}</code>。</li>
<li>リリース焼き込み & Lintスクリプト:<code>tools/prepare_release.ps1</code> と <code>tools/bake_config.py</code>。</li>
<li>3言語の開発者ドキュメント:<code>DEV_GUIDE.md</code>、<code>DEV_GUIDE.ja.md</code>、<code>DEV_GUIDE.en.md</code>。</li>
</ul>`,
      'qs.body': `
<div class="step"><b>起動</b><p>Ren'Py 8.x ランチャーでプロジェクトフォルダを開き、<strong>プロジェクトを起動</strong>をクリック。</p></div>
<div class="step"><b>カスタマイズ</b><p>設定画面を開いて右側の Dev Editor タブを使うか、<code>game/config/*.json</code> と <code>*.md</code> を直接編集。</p></div>
<div class="step"><b>自分の作品に</b><p><code>game/gui/main_menu.png</code> と <code>game/gui/logo.png</code> を差し替え、<code>game/script.rpy</code> に物語を書きます。</p></div>
<div class="step"><b>リリース</b><p>コマンドひとつでコンパイル、Lint、焼き込みまで:</p></div>
<pre><code>.\\tools\\prepare_release.ps1 -Clean -Distribute</code></pre>
<p>ベーステンプレートはオープンソース:<a href="https://github.com/skniro/Project-Lyra-AVG-Template" target="_blank" rel="noopener">skniro/Project-Lyra-AVG-Template</a></p>`,
    },
    zh: {
      'meta.title': "Yumeiro Pastel Pop · 纯 SVG Ren'Py 8 UI 套件与视觉小说模板",
      'meta.desc': "Yumeiro Pastel Pop 是专为 Ren'Py 8.x（1920×1080）打造的日式粉彩马卡龙纯 SVG 视觉小说 UI 套件与模块化 AVG 模板，内置可视化 Dev Editor 与三语文档。",
      'cover.line': '纯 SVG 打造的 Ren\'Py 8 UI 套件与视觉小说模板',
      'cta.itch': '在 itch.io 获取',
      'ui.prev': '上一张截图',
      'ui.next': '下一张截图',
      'b1.h': '玩家会碰到的每个界面，都已经画好了',
      'b1.p': '两页式标题菜单，可切换 Classic、Touch、Hide 三种快捷菜单的对话界面，选项卡片，带备注的 5×4 存档，可一键重播语音的回顾记录，以及细到角色语音混音器的完整设置界面。',
      'b2.h': '给通关玩家的满满附加内容',
      'b2.p': '可全屏查看的 CG 鉴赏、音乐鉴赏、剧情回想、用 SVG 连线的互动流程图、带弹窗提示的成就，以及制作人员名单。每个模块都能在一个 JSON 文件里开关。',
      'b3.h': '在 Ren\'Py 里直接改样式，发布时一键锁定',
      'b3.p': '在 dev mode 下打开设置，Visual Dev Editor 可以切换模块、实时预览 #HEX 配色并写回 game/config。说明书和制作名单是中日英三语的 Markdown，发布时一个脚本就能把一切烘焙成只读代码。',
      'b4.h': '今天就开始你的粉彩视觉小说',
      'b4.p': '开箱即用、带可玩测试流程的 Ren\'Py 8.x 项目（1920×1080），模块化的 AVGTemplate v2.0.0 核心，以及 YumeiroPastel SVG 主题。基础模板完全开源。',
      'cta.included': '包含内容',
      'cta.start': '快速上手',
      'cta.shots': '全部截图',
      'cta.github': 'GitHub 开源基础模板',
      'ui.close': '关闭',
      'inc.h': 'Yumeiro Pastel Pop 包含什么',
      'qs.h': '快速上手',
      'shot.menu': '标题菜单', 'shot.choice': '对话与选项', 'shot.save': '存档 / 读档',
      'shot.options': '设置 + Dev Editor', 'shot.manual': 'Markdown 说明书', 'shot.gallery': 'CG 鉴赏',
      'shot.music': '音乐鉴赏', 'shot.memories': '剧情回想', 'shot.flow': '流程图',
      'shot.achievements': '成就', 'shot.records': '附加内容中心',
      'inc.body': `
<h3>清晰锐利的纯 SVG UI 系统</h3>
<ul>
<li>手工绘制的粉彩马卡龙卡片、胶囊按钮、滑块、媒体图标和流程图连线，在 1920×1080 下依然清晰，缩放不发糊。</li>
<li>可自定义标题背景（<code>gui/main_menu.png</code>）和居中 Logo（<code>gui/logo.png</code>），并可选择将背景同步到所有子界面。</li>
</ul>
<h3>完整的商业级视觉小说界面</h3>
<ul>
<li>两页式主菜单，分页清爽。</li>
<li>对话与选项，配三种快捷菜单模式（Classic、适合手机的 Touch、Hide），以及可配置的左上角剧情 HUD 和侧边悬浮快捷栏。</li>
<li>5×4 存档 / 读档，支持自定义存档备注和快速存档位。</li>
<li>对话回顾记录，一键重播语音。</li>
<li>完整设置界面：基础、文本 1 与文本 2（窗口透明度实时预览、打字机速度实时回放）、音频、角色语音混音器（头像、音量滑块、试听按钮）、键盘、鼠标、触屏、系统，以及可选的 Steam 集成。</li>
</ul>
<h3>可配置的附加内容中心</h3>
<ul>
<li>带全屏查看器的 CG 鉴赏、音乐鉴赏、剧情回想、SVG 连线的互动流程图、带弹窗提示的成就，以及制作人员名单。</li>
<li>数据驱动的说明书与制作名单：只需编辑 Markdown 文件（<code>manual.md</code> / <code>credits.md</code>），无需写 Python。</li>
</ul>
<h3>内置 Visual Dev Editor（dev_mode）</h3>
<ul>
<li>直接在设置界面中开关附加模块、UI 组件、Steam 与多语言。</li>
<li>实时预览自定义 #HEX 配色与视觉参数，并保存回 <code>game/config/*.json</code> 和 <code>*.md</code>。</li>
<li>发布脚本（<code>tools/prepare_release.ps1</code>）会把配置烘焙成只读代码（<code>dev_mode = False</code>），并从发行包中剔除 <code>game/config/**</code> 原始文件。</li>
</ul>
<h3>三语就绪（中 / 日 / 英）</h3>
<ul>
<li>默认开启多语言支持，制作单语言游戏时也可关闭。</li>
<li>三语实时同步的 <code>manual.md</code> / <code>credits.md</code>，以及英语、日语、简体中文的完整开发指南。</li>
</ul>
<h3>包内文件</h3>
<ul>
<li>开箱即用的 Ren'Py 8.x 项目（<code>YumeiroPastel</code>），附可玩测试流程。</li>
<li>模块化 <code>AVGTemplate v2.0.0</code> 核心 + <code>YumeiroPastel</code> SVG 主题。</li>
<li>数据驱动的 <code>game/config/features.json</code>、<code>theme.json</code>、<code>manual.{md,ja.md,en.md}</code>、<code>credits.{md,ja.md,en.md}</code>。</li>
<li>发布烘焙与检查脚本：<code>tools/prepare_release.ps1</code> 和 <code>tools/bake_config.py</code>。</li>
<li>三语开发文档：<code>DEV_GUIDE.md</code>、<code>DEV_GUIDE.ja.md</code>、<code>DEV_GUIDE.en.md</code>。</li>
</ul>`,
      'qs.body': `
<div class="step"><b>启动</b><p>在 Ren'Py 8.x 启动器中打开项目文件夹，点击<strong>启动项目</strong>。</p></div>
<div class="step"><b>自定义</b><p>打开设置，使用右侧的 Dev Editor 标签页，或直接编辑 <code>game/config/*.json</code> 和 <code>*.md</code>。</p></div>
<div class="step"><b>换成你的作品</b><p>替换 <code>game/gui/main_menu.png</code> 和 <code>game/gui/logo.png</code>，然后在 <code>game/script.rpy</code> 中编写你的故事。</p></div>
<div class="step"><b>发布</b><p>一条命令完成编译、检查与烘焙：</p></div>
<pre><code>.\\tools\\prepare_release.ps1 -Clean -Distribute</code></pre>
<p>基础模板已开源：<a href="https://github.com/skniro/Project-Lyra-AVG-Template" target="_blank" rel="noopener">skniro/Project-Lyra-AVG-Template</a></p>`,
    },
  };

  let lang = 'en';
  const setLang = (next) => {
    lang = I18N[next] ? next : 'en';
    const dict = I18N[lang];
    root.lang = lang === 'zh' ? 'zh-CN' : lang;
    if (dict['meta.title']) document.title = dict['meta.title'];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['meta.desc']) metaDesc.setAttribute('content', dict['meta.desc']);
    const prevBtn = document.getElementById('shot-prev');
    const nextBtn = document.getElementById('shot-next');
    if (prevBtn) prevBtn.setAttribute('aria-label', dict['ui.prev'] || 'Previous screenshot');
    if (nextBtn) nextBtn.setAttribute('aria-label', dict['ui.next'] || 'Next screenshot');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = dict[el.dataset.i18n] ?? I18N.en[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = dict[el.dataset.i18nHtml] ?? I18N.en[el.dataset.i18nHtml];
    });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (shotDialog.open) showShot(shotIndex);
    try { localStorage.setItem('yp-lang', lang); } catch (_) { /* ignore */ }
  };

  /* ---------------- stage refs ---------------- */
  const scenes = [...document.querySelectorAll('.scene')];
  const N = scenes.length;
  const HOLD = 1;
  const TRANS = 0.6;
  const TOTAL = N * HOLD + (N - 1) * TRANS;
  const holdStart = (i) => i * (HOLD + TRANS);
  const holdEnd = (i) => holdStart(i) + HOLD;
  const center = (i) => (i === 0 ? 0 : i === N - 1 ? holdStart(i) + 0.65 : holdStart(i) + 0.5);

  const sceneData = scenes.map((el) => ({
    el,
    fx: Number(el.dataset.fx || 0),
    planes: [...el.querySelectorAll('.plane')].map((p) => ({
      el: p,
      depth: p.dataset.depth,
      anchor: p.dataset.anchor || 'none',
      right: false,
    })),
    active: false,
  }));
  // Mark right-anchored near layers so their exit push travels outward.
  sceneData[2].planes.forEach((p) => { if (p.depth === 'near') p.right = true; });

  const beats = [...document.querySelectorAll('.beat')].map((el) => ({ el, i: Number(el.dataset.beat), on: false }));
  const coverTitle = document.getElementById('cover-title');
  const wipe = document.getElementById('wipe');
  const header = document.getElementById('site-header');
  const loader = document.getElementById('stage-loader');
  const track = document.getElementById('scroll-track');

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ramp = (v, a, b) => clamp((v - a) / (b - a), 0, 1);
  const smooth = (v, a, b) => { const t = ramp(v, a, b); return t * t * (3 - 2 * t); };
  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  let vw = innerWidth, vh = innerHeight, portrait = vh > vw;
  let wipeH = 0;
  const measure = () => {
    vw = innerWidth; vh = innerHeight; portrait = vh > vw;
    wipeH = wipe.getBoundingClientRect().height || (Math.max(vw, vh * 16 / 9) * 1.16 * 1986 / 3840);
    fitItch();
  };

  /* ---------------- scroll state ---------------- */
  const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
  let target = 0;
  let current = 0;
  const readScroll = () => { target = clamp(scrollY / maxScroll(), 0, 1) * TOTAL; };

  let mx = 0, my = 0, pmx = 0, pmy = 0;
  if (FINE) {
    addEventListener('pointermove', (e) => {
      pmx = (e.clientX / vw) * 2 - 1;
      pmy = (e.clientY / vh) * 2 - 1;
    }, { passive: true });
  }

  /* ---------------- render ---------------- */
  const planeTransform = (p, s, sd) => {
    if (RM) return portrait && sd.fx ? `translate3d(${sd.fx}%,0,0)` : 'none';
    let tx = portrait ? sd.fx : 0;
    let ty = 0;
    let sc = 1;
    if (p.depth === 'scene') {
      ty = -s * 2.4;
      sc = 1 + 0.025 * (clamp(s, -1.2, 1.2) + 1.2);
      tx += mx * 0.45; ty += my * 0.3;
    } else if (p.depth === 'mid') {
      ty = -s * 6;
      sc = 1 + 0.07 * Math.max(0, s);
      tx -= mx * 0.9; ty -= my * 0.45;
    } else {
      ty = -s * 15;
      sc = 1 + 0.2 * Math.max(0, s);
      if (p.right) tx += Math.max(0, s) * 6;
      tx -= mx * 1.8; ty -= my * 0.9;
    }
    // Asymmetric edge clamp: bottom-anchored layers may tuck outward freely but only travel 3.2% inward.
    if (p.anchor === 'bottom') ty = Math.max(ty, -3.2);
    return `translate3d(${tx.toFixed(3)}%, ${ty.toFixed(3)}%, 0) scale(${sc.toFixed(4)})`;
  };

  const setActive = (sd, on) => {
    if (sd.active === on) return;
    sd.active = on;
    sd.el.classList.toggle('is-active', on);
    if (!on) {
      sd.el.style.clipPath = '';
      sd.el.style.opacity = '';
      sd.planes.forEach((p) => { p.el.style.transform = ''; });
    }
  };

  const render = (U) => {
    // which transition (if any) is in progress
    let tIdx = -1, t = 0;
    for (let k = 0; k < N - 1; k++) {
      if (U > holdEnd(k) && U < holdStart(k + 1)) { tIdx = k; t = (U - holdEnd(k)) / TRANS; break; }
    }

    for (let i = 0; i < N; i++) {
      const sd = sceneData[i];
      const lo = i === 0 ? -Infinity : holdEnd(i - 1);
      const hi = i === N - 1 ? Infinity : holdStart(i + 1);
      const on = U > lo && U < hi || (i === 0 && U <= 0) || (i === N - 1 && U >= TOTAL);
      setActive(sd, on);
      if (!on) continue;
      const s = clamp(U - center(i), -1.3, 1.3);
      sd.planes.forEach((p) => { p.el.style.transform = planeTransform(p, s, sd); });

      if (tIdx >= 0 && tIdx === i - 1) {
        // incoming scene: revealed strictly below the opaque spine of the rising cloud band
        if (RM) {
          sd.el.style.opacity = String(t);
          sd.el.style.clipPath = '';
        } else {
          const e = easeInOut(t);
          const cy = (vh + wipeH / 2) * (1 - e) + (-wipeH / 2) * e;
          sd.el.style.clipPath = `inset(${cy.toFixed(1)}px 0 0 0)`;
          sd.el.style.opacity = '';
        }
      } else {
        sd.el.style.clipPath = '';
        sd.el.style.opacity = '';
      }
    }

    // cloud wipe band
    if (tIdx >= 0 && !RM) {
      const e = easeInOut(t);
      const cy = (vh + wipeH / 2) * (1 - e) + (-wipeH / 2) * e;
      wipe.classList.add('is-active');
      wipe.style.transform = `translate(-50%, ${(cy - wipeH / 2).toFixed(1)}px) scaleX(${tIdx % 2 ? -1 : 1})`;
    } else {
      wipe.classList.remove('is-active');
    }

    // cover title (mid-depth drift + fade)
    const s0 = U - center(0);
    const coverA = 1 - smooth(s0, 0.08, 0.7);
    coverTitle.style.opacity = coverA.toFixed(3);
    coverTitle.style.transform = RM ? 'none' : `translate3d(${(-mx * 0.6).toFixed(2)}vw, ${(-s0 * 16 - my * 0.4).toFixed(2)}vh, 0)`;

    // copy beats
    for (const b of beats) {
      let a;
      if (b.i === 0) a = coverA;
      else if (b.i === N - 1) a = ramp(U, holdStart(b.i) - 0.02, holdStart(b.i) + 0.18);
      else a = ramp(U, holdStart(b.i) - 0.02, holdStart(b.i) + 0.18) * (1 - ramp(U, holdEnd(b.i) - 0.18, holdEnd(b.i) + 0.02));
      b.el.style.opacity = a.toFixed(3);
      b.el.style.setProperty('--by', RM ? '0px' : `${((1 - a) * 18).toFixed(1)}px`);
      const on = a > 0.01;
      if (on !== b.on) {
        b.on = on;
        b.el.classList.toggle('is-on', on);
      }
      if (b.el.tagName === 'ARTICLE') b.el.inert = a < 0.5;
    }

    // corner header
    const showHeader = U > 0.1;
    header.classList.toggle('is-on', showHeader);
    header.inert = !showHeader;
  };

  let rafPending = false;
  const tick = () => {
    rafPending = false;
    mx += (pmx - mx) * 0.08;
    my += (pmy - my) * 0.08;
    if (SHOT || RM) current = target;
    else current += (target - current) * 0.14;
    if (Math.abs(target - current) < 0.0005) current = target;
    render(current);
    if (Math.abs(target - current) > 0.0005 || (FINE && (Math.abs(pmx - mx) > 0.001 || Math.abs(pmy - my) > 0.001))) schedule();
  };
  const schedule = () => { if (!rafPending) { rafPending = true; requestAnimationFrame(tick); } };

  addEventListener('scroll', () => { readScroll(); schedule(); }, { passive: true });
  addEventListener('resize', () => { measure(); readScroll(); schedule(); });
  if (FINE) addEventListener('pointermove', schedule, { passive: true });

  /* ---------------- itch embed fit ---------------- */
  const itchWrap = document.getElementById('itch-wrap');
  function fitItch() {
    const beat = itchWrap.closest('.beat');
    const pad = portrait ? 38 : 16;
    const avail = Math.min((beat.clientWidth || vw * 0.88) - pad, vw - 36);
    const k = Math.min(1, avail / 552);
    itchWrap.style.transform = k < 1 ? `scale(${k.toFixed(3)})` : '';
    itchWrap.style.marginBottom = k < 1 ? `${(-167 * (1 - k) + 19).toFixed(1)}px` : '';
  }

  /* ---------------- scroll jumps ---------------- */
  const scrollToU = (U) => {
    const y = (U / TOTAL) * maxScroll();
    scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
  };
  document.getElementById('wordmark').addEventListener('click', (e) => { e.preventDefault(); scrollToU(0); });

  /* ---------------- dialogs ---------------- */
  const openDialog = (dlg) => {
    if (!dlg.open) dlg.showModal();
    root.classList.add('dlg-open');
  };
  document.querySelectorAll('dialog').forEach((dlg) => {
    dlg.addEventListener('close', () => {
      if (!document.querySelector('dialog[open]')) root.classList.remove('dlg-open');
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => dlg.close()));
  });
  document.querySelectorAll('[data-open]').forEach((b) => {
    b.addEventListener('click', () => openDialog(document.getElementById(b.dataset.open)));
  });

  const SHOTS = [
    ['screenshot0003', 'shot.menu'], ['screenshot0007', 'shot.choice'], ['screenshot0016', 'shot.save'],
    ['screenshot0006', 'shot.options'], ['screenshot0008', 'shot.manual'], ['screenshot0009', 'shot.gallery'],
    ['screenshot0010', 'shot.music'], ['screenshot0011', 'shot.memories'], ['screenshot0012', 'shot.flow'],
    ['screenshot0013', 'shot.achievements'], ['screenshot0017', 'shot.records'],
  ];
  const shotDialog = document.getElementById('dlg-shots');
  const shotImg = document.getElementById('shot-img');
  const shotCap = document.getElementById('shot-caption');
  const shotCounter = document.getElementById('shot-counter');
  const strip = document.getElementById('shot-strip');
  let shotIndex = 0;
  SHOTS.forEach(([id, key], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<img src="./assets/shots/${id}-thumb.webp" alt="" width="640" height="360" loading="lazy">`;
    b.addEventListener('click', () => showShot(i));
    b.dataset.key = key;
    strip.appendChild(b);
  });
  function showShot(i) {
    shotIndex = (i + SHOTS.length) % SHOTS.length;
    const [id, key] = SHOTS[shotIndex];
    const label = I18N[lang][key] || I18N.en[key];
    shotImg.src = `./assets/shots/${id}.webp`;
    shotImg.alt = label;
    shotCap.textContent = label;
    if (shotCounter) shotCounter.textContent = `${shotIndex + 1} / ${SHOTS.length}`;
    [...strip.children].forEach((b, j) => {
      b.setAttribute('aria-current', String(j === shotIndex));
      b.setAttribute('aria-label', I18N[lang][SHOTS[j][1]] || '');
    });
    strip.children[shotIndex].scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  document.getElementById('shot-prev').addEventListener('click', () => showShot(shotIndex - 1));
  document.getElementById('shot-next').addEventListener('click', () => showShot(shotIndex + 1));
  shotDialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showShot(shotIndex - 1);
    if (e.key === 'ArrowRight') showShot(shotIndex + 1);
  });
  document.querySelectorAll('[data-shot]').forEach((b) => {
    b.addEventListener('click', () => {
      const i = SHOTS.findIndex(([id]) => id === b.dataset.shot);
      openDialog(shotDialog);
      showShot(Math.max(0, i));
    });
  });

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------------- boot ---------------- */
  const waitImg = (img, ms = 12000) => new Promise((res) => {
    if (img.complete && img.naturalWidth > 0) return res();
    const done = () => { clearTimeout(to); res(); };
    const to = setTimeout(done, ms);
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  });

  const boot = async () => {
    let saved = null;
    try { saved = localStorage.getItem('yp-lang'); } catch (_) { /* ignore */ }
    const navLang = (navigator.language || 'en').slice(0, 2);
    setLang(params.get('lang') || (SHOT ? 'en' : saved || (I18N[navLang] ? navLang : 'en')));

    if (SHOT) loader.style.display = 'none';
    measure();

    const pParam = params.get('p');
    if (pParam != null) {
      const p = clamp(Number(pParam) || 0, 0, 1);
      scrollTo(0, p * maxScroll());
      target = current = p * TOTAL;
    } else {
      readScroll();
      current = target;
    }
    render(current);

    // Gate on visible layers (Beat 0 normally, or whatever ?p shows).
    const visibleImgs = [...document.querySelectorAll('.scene.is-active img, .beat.is-on img, .wipe.is-active img')];
    await Promise.all(visibleImgs.map((img) => waitImg(img)));
    await waitImg(wipe.querySelector('img'), 6000);
    measure();
    render(current);

    if (SHOT) {
      try { await document.fonts.ready; } catch (_) { /* ignore */ }
      fitItch();
      render(current);
      requestAnimationFrame(() => requestAnimationFrame(() => { document.body.id = 'screenshot-ready'; }));
    } else {
      try { await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]); } catch (_) { /* ignore */ }
      loader.classList.add('is-done');
      // warm-decode remaining 4K plates
      document.querySelectorAll('.plane img').forEach((img) => { if (img.decode) img.decode().catch(() => {}); });
    }
  };

  boot();
})();
