# 部署指南（Ubuntu + GitHub Actions）

静态站由 Vite 构建为 `dist/`，通过 GitHub Actions 同步到服务器。

多语言静态路径（目录页不要尾斜杠；Nginx 把 `/vole/` 301 到 `/vole`，再用 `$uri/index.html` 出页）：

| 语言 | 首页 | Chrono Bee |
|------|------|------------|
| 简体中文（默认） | `/` | `/chronobee` |
| 繁体中文 | `/zh-TW` | `/zh-TW/chronobee` |
| English | `/en` | `/en/chronobee` |

| 项 | 值 |
|----|-----|
| 域名 | `https://waytoai.cn`（`www.waytoai.cn` 同步） |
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

# Nginx 站点配置（证书由 Certbot 接管后会改写本文件）
sudo tee /etc/nginx/sites-available/waytoai-pro >/dev/null <<'EOF'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name waytoai.cn www.waytoai.cn;

    root /var/www/waytoai-pro;
    index index.html;

    # Directory pages live at …/index.html. Keep /vole, not /vole/.
    location ~ ^(.+)/$ {
        return 301 $1$is_args$args;
    }

    location / {
        try_files $uri $uri/index.html =404;
    }

    # 可选：较长缓存静态资源
    location /assets/ {
        try_files $uri =404;
        expires 7d;
        add_header Cache-Control "public";
    }
}
EOF

sudo ln -sfn /etc/nginx/sites-available/waytoai-pro /etc/nginx/sites-enabled/waytoai-pro
# 若存在默认站点且冲突，可禁用：
sudo rm -f /etc/nginx/sites-enabled/default

sudo nginx -t && sudo systemctl reload nginx
```

防火墙若开启，需放行 80 与 443：

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable   # 仅在尚未启用时执行
```

腾讯云安全组也需放行 **TCP 80 / 443**。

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

---

## 3. 流水线说明

工作流文件：`.github/workflows/ci-cd.yml`

| 事件 | 行为 |
|------|------|
| PR → `main` | `npm ci` → `npm test` → `npm run build` |
| push → `main` | 同上，再通过 `rsync --delete` 同步 `dist/` 到 `/var/www/waytoai-pro/` |

缺少 `SSH_PRIVATE_KEY` 时，CI 仍可通过，**Deploy** 任务会失败。

---

## 4. 首次上线检查清单

1. [x] 服务器已装 Nginx，目录属主为 `ubuntu`
2. [x] 部署公钥已写入 `authorized_keys`
3. [x] GitHub Secret `SSH_PRIVATE_KEY` 已配置
4. [x] 将含 workflow 的提交合并进 `main`
5. [x] Actions 中 **CI/CD** 全绿
6. [x] 打开站点与 `/design-system.html` 确认页面
7. [x] 域名 `waytoai.cn` / `www` 已绑 HTTPS

---

## 5. 域名与 HTTPS（已配置）

DNS（阿里云/万网）：`waytoai.cn`、`www.waytoai.cn` → `A` → `118.25.83.245`。

证书申请（续期提醒发到下方邮箱；系统另有 `certbot.timer` 自动续期）：

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx \
  -d waytoai.cn \
  -d www.waytoai.cn \
  --email 1390128154@qq.com \
  --agree-tos \
  --no-eff-email \
  --redirect
```

- 证书路径：`/etc/letsencrypt/live/waytoai.cn/`
- 当前有效期至约 **2026-10-25**（自动续期一般在到期前 ~30 天）
- 手动干跑续期：`sudo certbot renew --dry-run`
- 正式站：https://waytoai.cn/
