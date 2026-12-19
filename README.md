# SKNIRO / MONTAVERINA SOFTWARE

官方网站静态站点仓库，已配置支持 **GitHub Pages**（自定义域名：`montaverina.skniro.org`）与本地 **IIS**（`web.config`）。

## 目录结构

- `index.html` — 工作室首页（三语：`中文 / 日本語 / EN`、浅/深色切换）
- `partials/header.html`、`partials/footer.html` — 首页与项目页共用的顶栏与页脚模板
- `scripts/layout.js` — 公共模板加载器（原生 `fetch()`，兼容根目录与子目录）
- `data/catalog.js` — 首页与项目页共用的项目卡片数据源
- `projects/index.html` — 项目与主题列表页
- `projects/yumeiro-pastel/` — Yumeiro Pastel Pop 官网（4K 多层视差）
- `projects/song-of-tomorrow/` — 《明日之歌》官网（含独立 `news.html`、三语正文、公共模板）
- `CNAME` — GitHub Pages 自定义域名配置（`montaverina.skniro.org`）
- `.nojekyll` — 禁用 Jekyll 构建，直接输出静态文件
- `web.config` — 本地 IIS MIME 类型与默认文档配置

## 常见修改

- **修改顶栏 / 页脚**：编辑 `partials/header.html` 或 `partials/footer.html`
- **新增 / 修改项目卡片**：编辑 `data/catalog.js` 中的 `projects` 数组
- **修改《明日之歌》资料 / 资讯**：编辑 `projects/song-of-tomorrow/data/site-data.js`

## GitHub Pages 部署

1. 推送本仓库到 GitHub（例如 `https://github.com/skniro/<repo-name>.git`）。
2. 在仓库 **Settings → Pages** 中将 Source 设为 **Deploy from a branch**，选择 `main` / `/ (root)`。
3. 在 `skniro.org` 的 DNS 解析中添加一条 `CNAME` 记录：
   - 主机记录：`montaverina`
   - 记录值：`skniro.github.io`
4. 生效后在 GitHub Pages 设置中勾选 **Enforce HTTPS**。
