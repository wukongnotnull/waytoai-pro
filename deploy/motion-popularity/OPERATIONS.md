# Motion Prompt 热门数据任务

本目录提供可审查的部署文件，仓库构建不会安装或启用服务。需要另外在生产机应用。静态页面发布、Nginx 配置应用和小时任务启用是三个独立步骤；仅发布页面不会开始后台导出。

## 数据与已核实的接口

现有 `deploy/umami/docker-compose.yml` 固定 `ghcr.io/umami-software/umami:3.3.1`。官方 tag `v3.3.1` 已解析到不可变提交 **`ca661c7057984aa98ed4f7083d84dae2f65bfcb0`**。以下核实针对该版本，不套用新版 Cloud API：

- [登录 route](https://github.com/umami-software/umami/blob/ca661c7057984aa98ed4f7083d84dae2f65bfcb0/src/app/api/auth/login/route.ts)：`POST /api/auth/login`，JSON `{username,password}`，成功响应提供 `token`；需要二次验证的响应不视为导出成功。
- [认证](https://github.com/umami-software/umami/blob/ca661c7057984aa98ed4f7083d84dae2f65bfcb0/src/lib/auth.ts)：后续请求使用 `Authorization: Bearer <token>`。账户须有该站点 events 区域的查看权限。
- [event-data route](https://github.com/umami-software/umami/blob/ca661c7057984aa98ed4f7083d84dae2f65bfcb0/src/app/api/websites/%5BwebsiteId%5D/event-data/route.ts)及 [SQL 查询](https://github.com/umami-software/umami/blob/ca661c7057984aa98ed4f7083d84dae2f65bfcb0/src/queries/sql/events/getEventData.ts)：`GET /api/websites/<websiteId>/event-data?startAt=<毫秒>&endAt=<毫秒>&event=motion-copy&page=1&pageSize=500`。响应为 `{data,count,page,pageSize}`；data 中每项含 `websiteId,eventId,eventName,eventProperties`。先按完整事件 ID 分页，再返回该事件全部属性，因此不会把 ref 与 kind 拆到不同页。
- [过滤参数](https://github.com/umami-software/umami/blob/ca661c7057984aa98ed4f7083d84dae2f65bfcb0/src/lib/params.ts)：`event=motion-copy` 默认精确匹配。[常量](https://github.com/umami-software/umami/blob/ca661c7057984aa98ed4f7083d84dae2f65bfcb0/src/lib/constants.ts)确认 `dataType:1` 表示字符串。[数据库层](https://github.com/umami-software/umami/blob/ca661c7057984aa98ed4f7083d84dae2f65bfcb0/src/lib/db.ts)将 BigInt JSON 序列化为 number，分页总数按安全整数验证。

浏览器仅在正式域名成功复制后发送 `motion-copy`，属性 `{ref,kind}`；kind 为 `prompt` 或 `code`。每日去重由浏览器模块完成，导出器按实际收到的有效事件计数，不声称能抵御主动清除存储或伪造请求。后台不按 URL、语言、访客或会话过滤，因此三语合并统计。窗口是导出开始时刻向前精确 30×24 小时（包含两个端点），不是自然月。

导出器每次读取当前静态发布目录的三个 catalog，并只输出已知 ref。过期/未知 ref、缺失或非字符串 ref/kind、不支持的 kind、窗口外的属性不计入。API 响应结构、时间、站点身份、分页总量不合法时任务失败；重复事件 ID 或分页总数变化也拒绝发布，避免静默漏计/重计。

公开文件只含 `{version:1,generatedAt:<本次窗口终点的ISO时间>,windowDays:30,scores:{ref:非负整数}}`。已知 ref 全部列出；真实空结果为全部 0。仓库的 bootstrap 为 `generatedAt:null,scores:{}`，仅表示统计积累中，不是假历史快照。导出器不会生成 null 时间，也不回填历史次数。

## 主机目录与权限

| 路径 | 内容与权限 |
| --- | --- |
| `/opt/waytoai-motion-popularity/scripts/motion-sorting/popularity.mjs` | 只读导出程序，root 管理；不依赖 npm 包 |
| `/etc/motion-popularity.env` | root:root、0600；systemd 读取，包含专用账户密码 |
| `/var/lib/motion-popularity/popularity.json` | 运行时聚合快照；独立于静态发布，Nginx 可读 |
| `/var/www/waytoai-pro/motion-prompt/assets/*-catalog.js` 等 | 当前发布目录；任务每小时重新读取，未来每日新增自动进入白名单 |

不得把密码、登录响应、token、原始事件或环境文件放进 `/var/www/waytoai-pro`、Git、前端或日志。服务只需以 `motion-popularity` 身份写运行时目录。快照同目录写临时文件、fsync 后 rename 替换；鉴权、网络、格式及写入失败返回非零，保持原文件。单请求最多 15 秒，整个 API 拉取最多 120 秒；最多 1000 页/500000 事件，超出时明确失败，不发布截断排行。

## 安装准备（尚未执行）

前提：Ubuntu 上现有 Umami 3.3.1 正常运行，静态页面已经发布；Node.js 22 或以上位于 `/usr/bin/node`。若 Node 在别处，先调整 service 的 ExecStart。为任务准备一个能查看生产 Website 的专用只读 Umami 账户，填入该 Website UUID；不要使用默认 admin 密码。需要二次验证的交互登录账户不适用于此密码登录任务。

以下命令从包含本功能的仓库根目录执行。创建账户只做一次；若账户已存在，检查其身份后跳过 useradd。

```bash
node --version
sudo useradd --system --user-group --no-create-home \
  --shell /usr/sbin/nologin motion-popularity
sudo install -d -o root -g root -m 0755 \
  /opt/waytoai-motion-popularity/scripts/motion-sorting
sudo install -o root -g root -m 0644 scripts/motion-sorting/popularity.mjs \
  /opt/waytoai-motion-popularity/scripts/motion-sorting/popularity.mjs
sudo install -d -o motion-popularity -g motion-popularity -m 0755 \
  /var/lib/motion-popularity
sudo install -o root -g root -m 0600 \
  deploy/motion-popularity/motion-popularity.env.example /etc/motion-popularity.env
sudoedit /etc/motion-popularity.env
```

填写 `UMAMI_WEBSITE_ID`、`UMAMI_USERNAME`、`UMAMI_PASSWORD`，保留 `UMAMI_BASE_URL=http://127.0.0.1:3000` 使用现有本机服务。远程接口只允许 HTTPS；禁止在 URL 内嵌密码。环境文件是 systemd EnvironmentFile 格式，不是 shell 脚本；含空格或特殊字符的值按 systemd 规则加引号，不使用 shell 插值。不要把真实配置粘贴到 issue。

保留 `MOTION_CATALOG_ROOT=/var/www/waytoai-pro`，导出器会读取其 `motion-prompt/assets/{catalog,lucian-catalog,components-catalog}.js`；也支持开发仓库根目录下的 `public/motion-prompt/assets/`。不要复制固定一版 catalog 到 `/opt` 作为生产白名单。若发布过程中读取到不完整 catalog，任务保持旧快照，下次正常发布完成后再导出。

```bash
sudo install -o root -g root -m 0644 \
  deploy/motion-popularity/motion-popularity.service /etc/systemd/system/
sudo install -o root -g root -m 0644 \
  deploy/motion-popularity/motion-popularity.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemd-analyze verify /etc/systemd/system/motion-popularity.service \
  /etc/systemd/system/motion-popularity.timer
sudo systemctl start motion-popularity.service
sudo systemctl status motion-popularity.service --no-pager
sudo journalctl -u motion-popularity.service -n 20 --no-pager
```

先检查首次任务 exit status 为 0、目标文件的 generatedAt 是本次时间、scores 仅有当前 catalog ref。没有实际复制时应为 0，不手改为演示热度。此时 timer 尚未启用。

## 应用公开路由，再启用小时任务

按 [部署文档 Nginx 安装步骤](../../docs/deploy.md#11-安装--重装-nginx-配置)应用完整的 `deploy/nginx/waytoai-pro.conf`，保持它为唯一来源；不要单独手改生产配置。应用前须确认该文档中的证书和现有站点前提已满足。

```bash
sudo install -o root -g root -m 0644 deploy/nginx/waytoai-pro.conf \
  /etc/nginx/sites-available/waytoai-pro
sudo nginx -t
sudo systemctl reload nginx
curl -fsS -D /tmp/motion-popularity-headers \
  https://waytoai.cn/motion-prompt/popularity.json
cat /tmp/motion-popularity-headers
```

精确路由 `/motion-prompt/popularity.json` 先读独立的 `/var/lib/motion-popularity/popularity.json`；文件尚不存在时读静态发布的空 bootstrap。两种响应都应为 JSON、`Cache-Control: no-cache`、`X-Content-Type-Options: nosniff`。其他 `/motion-popularity/*` URL 不映射运行时目录。已有快照优先于每次发布带来的 bootstrap，因此 `rsync --delete` 不会清空累计结果。文件存在但不可读、内容损坏或超时过期时，前端显示明确不可用/过期状态并按名称排序；运维应修复文件权限或任务，不用空快照掩盖故障。

首次导出和公开路由检查通过后，再启用：

```bash
sudo systemctl enable --now motion-popularity.timer
systemctl list-timers motion-popularity.timer --all
```

`OnCalendar=hourly` 每整点执行；`Persistent=true` 在恢复服务后补一次错过的触发。同一个 oneshot 正在执行时不会并行启动第二份。前端快照超过 2 小时会显示过期并名称回退，因此连续失败应及时检查 journal；无需等待用户复制失败才排查。

## 更新、诊断与回退

- 日常静态发布无需重装任务或同步 catalog；生产白名单始终读取当前发布。仅导出程序变更时更新 `/opt` 的单个 `.mjs`，再手动启动 service 验证。升级 Umami 时先重新核对上述锁定接口和数据类型，再修改本实现与证据。
- 鉴权失败：检查环境中的 Website UUID、专用账户权限、密码及二次验证响应；密码修改会使原 token 失效，任务每次重新登录。不要为了排查把密码或 API 响应写到 journal。
- 超时/分页异常/上游限额：旧快照仍在；检查 Umami 与数据量，修复后 `sudo systemctl start motion-popularity.service`。脚本没有自动无限重试。上游排序同时间事件的分页若重复，任务会拒绝发布，需排查或重试，不能忽略重复继续发布。
- 停用：`sudo systemctl disable --now motion-popularity.timer`，保留快照供故障排查；超过 2 小时前端会明确按名称回退。恢复已审核的上一版 `.mjs` 后手动运行确认，再启用 timer。恢复旧 Nginx 配置须再次 `nginx -t` 后 reload。

## 本地验证与边界

`npx vitest run scripts/motion-sorting/popularity.test.js src/nginx-headers.test.js` 覆盖真实 loopback HTTP 鉴权/分页及可控失败，测试数据只存在临时目录，不发布为真实统计。`node scripts/test-nginx-safety.mjs /absolute/path/to/nginx` 用真实 Nginx 检查 bootstrap、运行时优先级、no-cache 和运行时兄弟文件不可访问；也保留原有站点私有文件防护检查。

本次实现未登录生产 Umami、未读取真实复制数据、未安装 service、未启用 timer、未重载生产 Nginx；本地验证不能证明上述线上步骤已完成。实际运行结果记录在对应实施计划与验证记录中。
