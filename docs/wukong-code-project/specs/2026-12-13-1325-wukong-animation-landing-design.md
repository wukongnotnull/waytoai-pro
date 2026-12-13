# wukong-animation 产品落地页与示范片视频

2026-12-13。用户要求在本站新建 wukong-animation 产品落地页并展示示范片，视频传到网站服务器的独立目录。按仓库授权默认通过。issue #123，关联 wukongnotnull/wukong-animation#184。

## 问题与目标

- wukong-animation 有 138 个内置风格，每个风格一支示范片，但只能自己安装渲染后才能看到动态效果。
- 目标：`/wukong-animation`（三语）介绍产品、给出安装入口，并按分类在线播放全部示范片。

## 架构与组件边界

- 页面：沿用产品落地页模式（`src/site/wukong-animation/build-landing.js` + `chrome.js`，注册到 `registry.js`、`product-pages.js`、`asset-urls.js`、`ds-css.js`），皮肤 `src/styles/ds/skins/wukong-animation-landing.css`，文案 `src/i18n/<locale>/wukong-animation-landing.js`。首页入口不在本次范围：首页「作品」卡片要求每张配一段动态叙事插图（spotlight-stories），另行处理。
- 风格清单：`src/site/wukong-animation/showcase.json`，由 `scripts/import-wukong-animation-showcase.mjs <wukong-animation 仓库路径>` 从对方 `plugin/catalog.json` 生成（id、order、category、三语名称；繁体名用已锁定的 `opencc-js` 由简体转换），记录来源提交。不手改。
- 视频与封面不进仓库、不进 `dist/`：服务器目录 `/var/www/waytoai-media/wukong-animation/{videos,posters}/<id>.{mp4,jpg}`，在站点目录 `/var/www/waytoai-pro` 之外，CI 的 `rsync --delete` 不会触及。nginx 新增 `location ^~ /media/wukong-animation/` 指向该目录。
- 视频文件由 wukong-animation 仓库 `tools/build-gallery-site.mjs` 产出（1080p、H.264 crf 26、AAC 128k、faststart），维护者用 rsync 上传；本仓库只引用 URL。

## 接口、数据与行为

- 视频 URL：`/media/wukong-animation/videos/<id>.mp4`，封面 `/media/wukong-animation/posters/<id>.jpg`（同源）。
- 页面结构：hero（标题、说明、「看示范片」与 GitHub 按钮）→ 特点三条 → 示范片区 `id="showcase"`（分类目录锚点 + 按分类分节，每个风格一张卡片 `id="style-<id>"`，`<video controls preload="none" playsinline poster=… src=…>`，不自动播放）→ 安装 `id="install"`（Claude Code 三行命令，其他工具链接仓库 README）→ FAQ `id="faq"` → 结尾 CTA。
- 示范片卡片标题按页面语言显示风格名；风格总数从清单计算，不写死在文案里。
- SEO：SoftwareApplication 与 FAQPage 结构化数据，`/og/wukong-animation.png` 分享图，进入 sitemap。

## 约束、兼容性与非目标

- nginx：`location /` 与 `/assets/` 的 CSP 把 `media-src 'none'` 改为 `media-src 'self'`（两处保持同一份指令表）；Permissions-Policy 的 `fullscreen`、`picture-in-picture` 由 `()` 改为 `(self)`，否则原生播放器不能全屏。媒体用 `location ^~ /media/wukong-animation/` 内嵌正则 location，只提供 `videos/<id>.mp4`、`posters/<id>.jpg`（id 为小写字母、数字、连字符），其余 404；设 `Cache-Control: public, max-age=86400`（文件名不带哈希，替换后最多一天可见）、nosniff、HSTS。nginx 原生支持 Range，可拖动进度。
- 不引入第三方 CDN 或播放器库；页面不加内联脚本。
- 非目标：视频转码与上传自动化进 CI、竖屏版本、首页入口。
- 新增文案用字需重新生成 CJK 字体子集（`npm run fonts:subset`）。
- 部署顺序：先上传媒体并应用 nginx（需授权），再合并页面；未上传前页面视频会 404。

## 错误处理与运维

- 新增或改动风格：wukong-animation 侧重做视频后 `rsync -av dist/gallery-site/{videos,posters} ubuntu@<主机>:/var/www/waytoai-media/wukong-animation/`，再在本仓库重新运行导入脚本并提交清单。写入 `docs/deploy.md`。
- 浏览器不支持或视频加载失败时显示原生控件与封面，不影响页面其余部分。

## 验收标准与测试

1. 页面在三语下各有一个 h1，含 `showcase`、`install`、`faq` 锚点，清单里每个风格有一张卡片，视频与封面 URL 正确、`preload="none"`，没有 `<script`（结构化数据除外）与 `autoplay`。（单元测试）
2. 清单 138 项、id 唯一、分类都有三语名称。（单元测试）
3. registry、sitemap、og-image 计数与 `assert-i18n-dist` 同步更新。（定向测试）
4. nginx 配置含媒体 location 与 `media-src 'self'`。（`nginx-headers.test.js`）
5. `npm run build` 通过；本地预览三语页面、桌面与手机宽度，视频可播放（视频从服务器加载）。
