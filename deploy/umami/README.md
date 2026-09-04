# Self-hosted Umami

Operational analytics for [waytoai.cn](https://waytoai.cn). The dashboard is
`https://analytics.waytoai.cn`. Volumes stay in Docker — never under
`/var/www/waytoai-pro`, which `rsync --delete` replaces on every deploy.

Default first login is `admin` / `umami`. Change that password immediately.
Leave public share links off.

## 1. DNS

`A` (and `AAAA` if you have IPv6) for `analytics.waytoai.cn` → the same host
as `waytoai.cn` (`118.25.83.245`).

## 2. Secrets on the server

```bash
cd /home/ubuntu/umami   # or …/waytoai-pro/deploy/umami
cp .env.example .env
# fill UMAMI_DB_PASSWORD and UMAMI_APP_SECRET — do not commit .env
docker compose up -d
```

`.env` is gitignored (`deploy/umami/.env`).

## 3. Nginx + certificate

Apply `deploy/nginx/waytoai-pro.conf` with [docs/deploy.md §1.1](../../docs/deploy.md#11-安装--重装-nginx-配置).
That file now includes the `analytics.waytoai.cn` server blocks.

Issue a **separate** cert. Do not run `certbot --nginx` (it rewrites the vhost):

```bash
sudo certbot certonly --webroot -w /var/www/html \
  -d analytics.waytoai.cn \
  --email 1390128154@qq.com --agree-tos --no-eff-email
sudo systemctl reload nginx
```

Certificate paths in the vhost:

- `/etc/letsencrypt/live/analytics.waytoai.cn/fullchain.pem`
- `/etc/letsencrypt/live/analytics.waytoai.cn/privkey.pem`

## 4. First login and website

1. Open `https://analytics.waytoai.cn` and sign in.
2. Change the default admin password.
3. Settings → Websites → add `https://waytoai.cn`.
4. Copy the Website ID.
5. Confirm public share / share links stay off.

## 5. IP / privacy checklist

Umami may use the client IP ephemerally to hash a visitor id or attach a
coarse region. After this image is running:

1. In Settings, disable any option that stores or displays raw IP.
2. Do not turn on features that persist raw addresses.
3. Keep the site privacy page (`/privacy`) aligned with what this version
   actually does: no raw IP retention, ops overview only, no ad profiles.

## 6. Site build (GitHub Actions)

Set repository **variable** `PUBLIC_UMAMI_WEBSITE_ID` to the Website ID
(public in HTML; a variable is enough). CI passes it into `astro build`.
Empty/unset ⇒ loader omitted (PRs and forks stay clean).

Redeploy `main` after the variable is set.

## 7. Verify

- Visit `https://waytoai.cn`, then confirm a pageview in the logged-in dashboard.
- A localhost / preview build must not report (hostname gate).
- Logged-out `https://analytics.waytoai.cn` must not show stats.
- `rsync` of `dist/` must not remove the Docker volume.
