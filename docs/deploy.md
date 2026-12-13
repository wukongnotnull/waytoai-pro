# 部署指南（Ubuntu + GitHub Actions）

静态站由 Astro 构建为 `dist/`，通过 GitHub Actions 同步到服务器。

## 发布产物防泄漏

`npm run build` 在 Astro 构建结束时清理 `.DS_Store`、`._*`、`Thumbs.db` 和
`.gitkeep`，随后检查最终产物；`scripts/deploy-sync.sh` 在任何 SSH/rsync 前对
实际 `dist/` 再检查一次。也可手动运行 `npm run check:artifact`。

检查拒绝隐藏文件（根目录 `.well-known` 例外）、工程目录与配置、源组件、源码映射
及其注释（含内联映射）、常见备份/归档和私钥文件、符号链接，以及常见 GitHub、AWS、
OpenAI 凭据、私钥标记和长字面量秘密赋值。错误仅报告路径及风险类别，不打印秘密。
这是有限模式检查，不能证明不存在任何秘密；不检查 DMG、图片或字体的二进制内部。
现有公开下载不变；将来新增 ZIP 等归档需先确认发布用途，再有针对性调整策略，
不要关闭整项检查。命中时定位源文件、移除风险并重建；若真实秘密曾公开，应另外轮换。

设计系统仅由 `npm run dev` 注册在 `/design-system.html`，构建和 preview 不提供该页面，
生产产物不包含其专用脚本和样式。正常公开 HTML/CSS/JS 仍可被浏览器保存和分析。

发布本次防护需要两个独立步骤（下列步骤需获得部署授权后执行）：

1. 按 §1.1 备份并安装新的 Nginx 配置，执行 `nginx -t` 通过后 reload。
   配置关闭目录索引，在通用路由前拒绝隐藏文件、工程路径、映射/备份等敏感文件及
   设计系统旧地址；保留 ACME challenge、正常静态资源和 DMG 下载。
2. 通过正常 CI 发布新的 `dist/`。既有本机 `rsync --delete --delete-after` 会删除
   旧 `/design-system.html`（文件或目录）以及不再生成的旧专用资源和杂文件；
   不要只覆盖新文件而保留旧文件，也不要手工删除整个线上目录。

完成后运行 `npm run smoke:deploy`，要求公开页面直接返回 200、语言路径与下载正常，
敏感路径及设计系统地址返回 403/404（重定向不算通过）。不存在的路径返回 404 不能
单独证明拦截规则已安装，仍需核对服务器配置并执行 `nginx -t`。
仓库中的配置修改不会自动应用到 Nginx，未部署时不能声称线上防护已生效。

本地有 Nginx 时可先运行 `node scripts/test-nginx-safety.mjs /absolute/path/to/nginx`，
它使用临时目录和回环端口，向测试目录植入敏感文件，验证即使文件存在也无法下载。
不连接或修改生产服务器。

多语言静态路径（目录页不要尾斜杠；Nginx 把 `/vole/` 301 到 `/vole`，再用 `$uri/index.html` 出页）：

| 语言 | 首页 | Chrono Bee |
|------|------|------------|
| 简体中文（默认） | `/` | `/chronobee` |
| 繁体中文 | `/zh-TW` | `/zh-TW/chronobee` |
| English | `/en` | `/en/chronobee` |

| 项 | 值 |
|----|-----|
| 域名 | `https://waytoai.cn`（`www.waytoai.cn` 301 到 apex） |
| 主机 | `118.25.83.245` |
| SSH 用户 | `ubuntu` |
| 站点目录 | `/var/www/waytoai-pro` |
| 触发 | push / merge 到 `main`（CI 通过后自动部署） |
| SSL 提醒邮箱 | `1390128154@qq.com`（Let’s Encrypt 账户通知） |

---

## 1. 服务器一次性初始化

用你现有的登录方式 SSH 进机器后执行：

```bash
# 安装 Nginx（若已安装可跳过）
sudo apt update
sudo apt install -y nginx

# 站点目录，并交给 ubuntu 用户写入（供 rsync 部署）
sudo mkdir -p /var/www/waytoai-pro
sudo chown -R ubuntu:ubuntu /var/www/waytoai-pro
```

Nginx 站点配置**不再内联在本文档里**。权威版本是仓库中的
[`deploy/nginx/waytoai-pro.conf`](../deploy/nginx/waytoai-pro.conf)，
安装步骤见 [§1.1](#11-安装--重装-nginx-配置)。

防火墙若开启，需放行 80 与 443：

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable   # 仅在尚未启用时执行
```

腾讯云安全组也需放行 **TCP 80 / 443**。

### 1.1 安装 / 重装 Nginx 配置

唯一权威副本：`deploy/nginx/waytoai-pro.conf`。服务器上的
`/etc/nginx/sites-available/waytoai-pro` 必须与它逐字一致；两者不一致就是 bug，
以仓库为准。下面这套命令**幂等**，首次初始化和事后修复漂移都用它。

> **2026-09-01 已按 §1.1 装上当时的缓存和头部。2026-09-05 仓库把
> `frame-ancestors` 扩到 `https://analytics.waytoai.cn`（热图预览要嵌站点）；
> 线上要再跑一遍下面命令才生效。** 缓存策略：
> `/assets/`（文件名带内容哈希，URL 天然不可变）→
> `public, max-age=31536000, immutable`；HTML（每次部署原地覆盖）→ `no-cache`，
> 允许缓存但每次必须回源校验；图片图标（文件名手写，同样原地覆盖）→
> `public, max-age=86400`。同文件用 `gzip_vary` / `gzip_types` 补上 css /
> JS / JSON / SVG / XML（不要再写 `gzip on`：Ubuntu 默认 `nginx.conf` 已有，
> 重复则 `nginx -t` 失败）。并在 `location /` 与 `location /assets/` 重复写入 `nosniff`、
> `Referrer-Policy`、HSTS、`Permissions-Policy`（关掉 camera / geolocation /
> microphone / payment / usb / interest-cohort / browsing-topics 等本站不用的
> 能力；保留 clipboard-write，灵感绘与 Vole 的复制按钮要用）与这条 CSP：
> `frame-ancestors 'self' https://analytics.waytoai.cn; object-src 'none'; base-uri 'self'; form-action 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://analytics.waytoai.cn; frame-src 'none'; worker-src 'none'; media-src 'self'`
> （nginx 的 `add_header` 不跨层继承）。`script-src` / `style-src` /
> `default-src` 故意不写：产品页有内联 `<script>`，页脚、会员弹窗和
> design-system 有 `style="…"`，收紧它们需要 nonce 或 hash 改造。
> 仓库改了不等于线上改了（§1.2 就是这么翻的车），
> 跑完下面这套命令才生效。

2026-11-03：仓库配置在现有 `location /` 中增加 `charset utf-8;`，让参考代码和
许可证等纯文本响应声明UTF-8，避免浏览器按默认编码显示乱码。本次正常发布已获
用户授权；实际安装与运行验证结果追加到 [issue #84](https://github.com/wukongnotnull/waytoai-pro/issues/84)。
按本节安装、执行`nginx -t`并reload，CI发布站点文件不会更新Nginx配置。应用后检查
`/motion-prompt/code/web-motion--underline-styles.txt` 的响应头包含
`Content-Type: text/plain; charset=utf-8`，并在浏览器核对正文。构建产物中的
Motion Prompt `.txt` 同时带UTF-8 BOM，供静态preview及其他未声明charset的服务器
识别编码；浏览器若沿用旧缓存，强制刷新一次。

```bash
# ── 本机（仓库根目录）：把权威配置送到服务器临时目录 ────────────────────
scp deploy/nginx/waytoai-pro.conf ubuntu@118.25.83.245:/tmp/waytoai-pro.conf

# ── 服务器：先备份，再看差异 ──────────────────────────────────────────
ssh ubuntu@118.25.83.245

sudo cp -a /etc/nginx/sites-available/waytoai-pro \
  "/etc/nginx/sites-available/waytoai-pro.bak.$(date +%Y%m%d%H%M%S)"

# 看看现网与仓库差在哪（不论漂移是谁造成的，都在这里现形）
sudo diff -u /etc/nginx/sites-available/waytoai-pro /tmp/waytoai-pro.conf || true

# ── 服务器：安装并校验 ────────────────────────────────────────────────
sudo install -o root -g root -m 0644 /tmp/waytoai-pro.conf \
  /etc/nginx/sites-available/waytoai-pro
sudo ln -sfn /etc/nginx/sites-available/waytoai-pro \
  /etc/nginx/sites-enabled/waytoai-pro
sudo rm -f /etc/nginx/sites-enabled/default

# nginx -t 不过就不要 reload。&& 保证这一点。
sudo nginx -t && sudo systemctl reload nginx
```

`nginx -t` 失败时**不会**动到线上：旧的 worker 继续按旧配置服务。回滚：

```bash
LATEST_BAK=$(ls -1t /etc/nginx/sites-available/waytoai-pro.bak.* | head -1)
echo "rolling back to ${LATEST_BAK}"
sudo cp -a "$LATEST_BAK" /etc/nginx/sites-available/waytoai-pro
sudo nginx -t && sudo systemctl reload nginx
sudo systemctl status nginx --no-pager
```

改完在本机验证（`/chronobee` 必须 200，`/chronobee/` 必须 301 回无斜杠）：

```bash
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://waytoai.cn/chronobee
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://waytoai.cn/chronobee/
npm run smoke:deploy
```

### 1.2 Nginx 配置漂移（文档改了，服务器没改）

**已经发生过一次。** 提交 `3b3596f`（2026-08-15，把目录 URL 改成无尾斜杠）
连带更新了当时内联在本文档里的 nginx 配置——补上 `location ~ ^(.+)/$`、把
`try_files $uri $uri/` 换成 `try_files $uri $uri/index.html`。但这套命令
**从来没有在服务器上执行过**。线上一直跑着 `3b3596f` 之前的那份配置
（后来只是叠加了 certbot 写入的 SSL 指令）。后果不是 500，而是静默的 SEO 退化：

- `$uri/` 让 nginx 走默认的目录探测，`/chronobee` → 301 → `/chronobee/`；
- 而 `src/i18n/paths.js` 生成的 canonical、hreflang、`og:url`、`sitemap.xml`
  全部指向**无斜杠**那一版；
- 于是每一条规范 URL 都躺在 301 后面，Google 会丢弃 hreflang 标注，
  zh-CN / zh-TW / en 三语簇就此散架。

因为配置没有进版本库、部署后也没有任何校验，这个问题存活了几个月。
**改文档不等于改服务器。** 把配置装到机器上是一步必须人工执行的操作
（[§1.1](#11-安装--重装-nginx-配置)），流水线不会替你做；装完用
`npm run smoke:deploy` 确认它真的生效了。现在两道防线都补上了：
`deploy/nginx/waytoai-pro.conf`（版本化，且不再内联进本文档，避免出现
第二份会各自漂移的副本）+ `scripts/smoke-deploy.mjs`（每次部署后跑）。

**另一条独立的风险：别让 certbot 的 nginx 安装器碰 vhost。**
`certbot --nginx … --redirect` 确实会就地重写
`/etc/nginx/sites-available/waytoai-pro`（线上那份文件里 `listen`、`ssl_*`、
`if ($host = …)` 几行都带着 `# managed by Certbot` 标记）。这次的 301 不是它
造成的，但它有改写配置的能力，没必要留这个口子。证书路径已经写死在配置文件里，
用 `certonly` 只签证书、不装配置：

```bash
sudo certbot certonly --nginx -d waytoai.cn -d www.waytoai.cn
sudo systemctl reload nginx
```

自动续期（`certbot.timer`）走的也是 `certonly` 语义，不重写 vhost，安全。
但只要执行过任何带 `--nginx` 安装器的 certbot 命令，就回到 [§1.1](#11-安装--重装-nginx-配置)
重装一遍配置，并跑 `npm run smoke:deploy` 确认。

> 注意：`deploy/nginx/waytoai-pro.conf` 把 `https://www.waytoai.cn/*` 301 到
> apex 域名，线上已按这份配置运行——www 不再与 apex 构成重复内容，
> 和只认 apex 的 `SITE_ORIGIN` 一致。这条合并策略是可以反悔的：删掉那个 www
> server 块，www 就回到直接出页。冒烟测试里这一项是**警告**而非失败，
> 留的就是这个余地。

---

## 2. 部署专用 SSH 密钥

**不要**把个人日常登录私钥放到 GitHub。单独生成一对部署密钥：

```bash
# 在你本机执行（不要提交生成的文件到仓库）
ssh-keygen -t ed25519 -C "github-actions-waytoai-pro" -f ./waytoai-pro-deploy -N ""
```

### 2.1 公钥放到服务器

```bash
# 本机把公钥装到服务器（或手动追加内容到服务器 ~/.ssh/authorized_keys）
ssh-copy-id -i ./waytoai-pro-deploy.pub ubuntu@118.25.83.245
```

手动方式：把 `waytoai-pro-deploy.pub` 的整行追加到服务器 `/home/ubuntu/.ssh/authorized_keys`，并保证：

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
```

### 2.2 私钥放到 GitHub Secrets

1. 打开仓库 → **Settings** → **Secrets and variables** → **Actions**
2. **New repository secret**
3. Name：`SSH_PRIVATE_KEY`
4. Value：本机 `waytoai-pro-deploy` **私钥文件全文**（含 `BEGIN` / `END` 行）

本机验证免密登录：

```bash
ssh -i ./waytoai-pro-deploy ubuntu@118.25.83.245 'echo ok && ls /var/www/waytoai-pro'
```

验证通过后，可删除本机临时密钥文件，或妥善离线保管；GitHub 里已保存私钥即可供 Actions 使用。

### 2.3 服务器主机公钥放到 GitHub Secrets（`SSH_KNOWN_HOSTS`）

流水线过去在每次部署时用 `ssh-keyscan` 现抓主机公钥再写进 `known_hosts`，
然后打开 `StrictHostKeyChecking=yes`。抓来的密钥没有任何校验，所以这个 strict
其实是装饰品——每一次运行都是一次「首次信任」。现在改成从 Secret 读取固定的
主机公钥，**Secret 缺失就直接失败**，不再静默降级。

```bash
# 1. 本机取主机公钥（就是要存进 Secret 的那一行）
ssh-keyscan -t ed25519 118.25.83.245

# 2. 算出它的指纹
ssh-keyscan -t ed25519 118.25.83.245 2>/dev/null | ssh-keygen -lf -
```

第 2 步的指纹必须和服务器上自己报的一致才算可信。用**控制台**或已有的可信
SSH 会话，在服务器上执行：

```bash
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

两边指纹对上之后，把**第 1 步的完整输出**存为仓库 Secret：

1. 仓库 → **Settings** → **Secrets and variables** → **Actions**
2. **New repository secret**
3. Name：`SSH_KNOWN_HOSTS`
4. Value：`ssh-keyscan` 输出的整行（`118.25.83.245 ssh-ed25519 AAAA…`）

服务器重装或轮换主机密钥后，这个 Secret 要重新走一遍上面的流程，
否则部署会以「host key verification failed」失败——这是预期行为。

---

## 3. 流水线说明

工作流文件：`.github/workflows/ci-cd.yml`

按影响范围选择测试和浏览器验收，详见 [CI/CD 分层验收与耗时](ci-cd.md)。`Test & Build` 汇总所有选中检查，失败或意外跳过会阻止部署。

| 事件 | 行为 |
|------|------|
| PR → `main` | 判断范围；纯文档只检查差异，独立产品跑站点测试与构建/三语断言，Motion 或共享改动追加完整测试与并行浏览器验收 |
| push → `main` | 优先晋级同一已合并 PR 的已验收产物；无法匹配时正常验收。需要发布且汇总通过后执行产物体检 → `scripts/deploy-sync.sh`（先 rsync 到 `~/waytoai-pro.next`，再本机 rsync 写入已有的 `/var/www/waytoai-pro`）→ 线上冒烟测试；纯文档不部署 |
| 手动运行 | 无基线时保守全量；支持 `full_validation`、`expected_sha`、`source_run`，仅 main 验收通过后部署 |

流水线里的几处安全约束：

| 机制 | 作用 |
|------|------|
| `permissions: contents: read` | 工作流令牌按最小权限收敛，不再继承仓库默认权限 |
| `.nvmrc` + `node-version-file` | 本机与 CI 用同一个 Node 版本（Vitest 4 要求 ≥ 20.19） |
| 产物体检 | 开始同步前确认 `dist/index.html` 存在且非空、文件数达标、三语入口齐全；不达标直接中止，**不碰服务器** |
| Deploy 超时 45 分钟 | 首次带 Noto CJK woff/woff2 的产物约 33MB。GitHub-hosted runner（多为美国）SSH 到腾讯云时，15 分钟不够：run 33486380486 在 16m9s 被取消，当时还是直接 `rsync --delete` 进文档根，首页引用的 hashed CSS/JS 404。45 分钟覆盖冷传输 + 产物下载 + 冒烟 |
| 安全同步 | `scripts/deploy-sync.sh`：WAN 上的 `rsync --delete` **只打暂存目录** `~/waytoai-pro.next`（`/var/www` 属 root，ubuntu 建不了同级目录，也不能改那个目录项）。用 `--checksum` 忽略 CI artifact 的假 mtime，并对 woff/woff2/png/jpg/webp 等已压缩文件 `--skip-compress`。整树传完并确认 `index.html` 存在后，在服务器本机 rsync 进已有的 `/var/www/waytoai-pro`（ubuntu 对该目录有写权限）：先非 HTML，再 `--delete-after` 清掉旧 hashed 文件。超时或取消停在 WAN rsync 时，线上仍是上一版。发布成功后**留下**暂存目录，下次只传校验和变化的文件 |
| `SSH_KNOWN_HOSTS` | 固定主机公钥，取代每次现抓的 `ssh-keyscan`（见 [§2.3](#23-服务器主机公钥放到-github-secretsssh_known_hosts)） |
| `npm run smoke:deploy` | 同步完成后打线上，校验规范 URL 真的返回 200（见 [§3.1](#31-部署后冒烟测试)） |

缺少 `SSH_PRIVATE_KEY` 或 `SSH_KNOWN_HOSTS` 时，CI 仍可通过，**Deploy** 任务会失败。

### 3.1 部署后冒烟测试

`scripts/smoke-deploy.mjs`，本机随时可跑（只发 GET/HEAD，对线上无副作用）：

```bash
npm run smoke:deploy
# 或指向别的环境
node scripts/smoke-deploy.mjs --base https://waytoai.cn
```

URL 清单直接从线上 `sitemap.xml` 读取（它由 `src/seo/sitemap.js` 在构建时生成），
所以新增页面自动纳入检查，脚本不需要跟着页面注册表改。脚本里的 `CORE_PATHS`
只是一条下限，防止 sitemap 被截断时检查变得毫无意义。

检查项：

| 检查 | 级别 |
|------|------|
| `sitemap.xml` 可达、条数达标、覆盖三语核心页 | 失败 |
| `sitemap.xml` 里所有 `<loc>` 都是无尾斜杠形式 | 失败 |
| 每条规范 URL 直接返回 200（**不是** 301） | 失败 |
| `/chronobee/` 301 回 `/chronobee`（证明 nginx 那个 location 块还在） | 失败 |
| `robots.txt` 可达且声明了 sitemap | 失败 |
| `www.waytoai.cn` 301 到 apex | 警告 |

**冒烟失败会让工作流变红，但不会自动回滚，这是刻意的。** 到这一步新树已经
写入线上文档根，而这类失败的成因几乎总在服务器侧（nginx vhost 漂移），
不在产物里——再切回旧 `dist/` 既治不了 301，还会把好内容换成旧内容，纯属帮倒忙。
发布成功后脚本会留下 `~/waytoai-pro.next` 给下次增量 rsync，所以仍然没有便宜的
整树回滚点。超时或取消则不同：它们发生在暂存 rsync 期间时，线上文档根不会被删到一半。
所以这里的定位是**告警**：红色构建 + 指名道姓的报错（哪条 URL、期望什么、
实际什么、去改哪个文件），把人导向 [§1.1](#11-安装--重装-nginx-配置) 的真正修复动作。
网络抖动会重试三次，只有稳定的错误状态才判失败。

---

## 4. 首次上线检查清单

1. [x] 服务器已装 Nginx，目录属主为 `ubuntu`
2. [x] 部署公钥已写入 `authorized_keys`
3. [x] GitHub Secret `SSH_PRIVATE_KEY` 已配置
4. [x] 将含 workflow 的提交合并进 `main`
5. [x] Actions 中 **CI/CD** 全绿
6. [x] 打开站点与 `/design-system.html` 确认页面
7. [x] 域名 `waytoai.cn` / `www` 已绑 HTTPS
8. [ ] GitHub Secret `SSH_KNOWN_HOSTS` 已配置（[§2.3](#23-服务器主机公钥放到-github-secretsssh_known_hosts)）——**未配置则 Deploy 必失败**
9. [ ] 线上 vhost 已与仓库副本对齐（[§1.1](#11-安装--重装-nginx-配置)）——2026-09-01 重装过缓存/`nosniff`/HSTS；**2026-09-05 还需再跑 §1.1**，把 `frame-ancestors` 扩到 `https://analytics.waytoai.cn`，热图预览才能嵌 `waytoai.cn`
10. [x] `npm run smoke:deploy` 全绿

---

## 5. 域名与 HTTPS（已配置）

DNS（阿里云/万网）：`waytoai.cn`、`www.waytoai.cn` → `A` → `118.25.83.245`。

证书当初是这样签的——**留作存档，不要再照抄执行**：

```bash
# ⚠️ 历史命令。--nginx 安装器 + --redirect 会就地重写 vhost，
#    改用下面的 certonly。（那次无尾斜杠 301 的成因与它无关，见 §1.2。）
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx \
  -d waytoai.cn -d www.waytoai.cn \
  --email 1390128154@qq.com \
  --agree-tos --no-eff-email --redirect
```

今后重新签发一律用 `certonly`——只签证书，不碰 vhost
（HTTPS 跳转和证书路径都已固化在 `deploy/nginx/waytoai-pro.conf` 里）：

```bash
sudo certbot certonly --nginx -d waytoai.cn -d www.waytoai.cn
sudo systemctl reload nginx
npm run smoke:deploy   # 本机跑，确认 vhost 没被动过
```

- 证书路径：`/etc/letsencrypt/live/waytoai.cn/`
- 当前有效期至约 **2026-10-25**（自动续期一般在到期前 ~30 天）
- 手动干跑续期：`sudo certbot renew --dry-run`
- 正式站：https://waytoai.cn/

---

## 6. Umami（analytics.waytoai.cn）

自建运营概览，不进静态文档根。权威步骤见
[`deploy/umami/README.md`](../deploy/umami/README.md)。摘要：

1. DNS：`analytics.waytoai.cn` → 与 apex 同一台主机。
2. 只在 `/home/ubuntu/umami` 放 Compose 与 `.env`（不要放进 `/var/www/waytoai-pro`），`docker compose up -d`。
3. **先**用现有 apex `:80` webroot 签证书：`certbot certonly --webroot -w /var/www/html -d analytics.waytoai.cn`。不要 `certbot --nginx`。证书文件不存在时，新 vhost 会让 `nginx -t` 失败。
4. 再按 [§1.1](#11-安装--重装-nginx-配置) 装上含 `analytics.waytoai.cn` 的仓库 nginx（采集 vhost 已 `access_log off`）。
5. 首次登录改掉默认 `admin` / `umami` 密码；创建网站 `https://waytoai.cn`；关闭公开分享。
6. 按 README 的 IP 清单确认报表不存原始 IP，再把 Website ID 写入 GitHub Actions 变量 `PUBLIC_UMAMI_WEBSITE_ID`，重新部署站点。
7. 验收：未登录看不到报表；真实访问 `waytoai.cn` 后仪表盘有 PV；`curl -sI https://waytoai.cn` 的 CSP 含 `analytics.waytoai.cn`。

## Motion Prompt 专用预览

Motion Prompt三语HTML页使用`$motion_prompt_frames`映射，仅允许嵌入`https://waytoai.cn/motion-prompt/lucian/previews/`和`https://waytoai.cn/motion-prompt/components/previews/`两个目录。其他页面及资源仍为`frame-src 'none'`。该功能发布需按§1.1安装权威Nginx配置，再验证三语页面的响应头；iframe限制并未扩大至全站。


组件预览运行在`allow-scripts`不透明origin沙箱，Inter字体为锁定字节内嵌data URL。`$motion_prompt_fonts`只对`/motion-prompt/components/previews/[a-z0-9-]+.html`（可带查询）放行`font-src 'self' data:`，其他响应仍为`font-src 'self'`。不添加`allow-same-origin`，不允许任意同源目录或外站iframe。

**安装顺序**：PR CI通过并普通合并后，按§1.1将已审查权威配置备份安装，`nginx -t`成功才reload；配置和预期旧版本摘要不一致时先调查，不覆盖并发变更。静态产物由现有CI/CD发布。`npm run smoke:deploy`现在精确检查三语父页的两个目录、组件预览的data字体、Lucian和普通页面/资源的限制。该检查不能代替浏览器真实预览、交互与字体加载验收。2026-11-02线上故障证明HTTP200和仅本地预览不足以验证Nginx策略已生效。

## wukong-animation 示范片视频

`/wukong-animation` 落地页的示范片视频与封面不进仓库、不进 `dist/`，放在站点目录之外的
`/var/www/waytoai-media/wukong-animation/{videos,posters}/`，CI 的 `rsync --delete` 不会触及。
Nginx 用 `location ^~ /media/wukong-animation/` 只提供 `videos/*.mp4` 与 `posters/*.jpg`，
其余返回 404；页面 CSP 为 `media-src 'self'`，Permissions-Policy 允许本站 `fullscreen` 与
`picture-in-picture`，原生播放器的全屏和画中画才可用。

视频由 wukong-animation 仓库生成（1080p，H.264 crf 26，AAC 128k，faststart）：

```bash
# 在 wukong-animation 仓库
node tools/build-gallery-site.mjs [风格id…]
ssh ubuntu@118.25.83.245 'sudo install -d -o ubuntu -g ubuntu /var/www/waytoai-media/wukong-animation'
rsync -av --checksum dist/gallery-site/videos dist/gallery-site/posters ubuntu@118.25.83.245:/var/www/waytoai-media/wukong-animation/

# 在本仓库：风格有增减时刷新清单并提交
node scripts/import-wukong-animation-showcase.mjs /path/to/wukong-animation
```

上线顺序：先上传媒体并按 §1.1 应用 Nginx 配置，再合并页面；否则页面视频会 404。
