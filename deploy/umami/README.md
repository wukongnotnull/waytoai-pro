# Self-hosted Umami

Operational analytics for [waytoai.cn](https://waytoai.cn). The dashboard is
`https://analytics.waytoai.cn`. Volumes stay in Docker — never under
`/var/www/waytoai-pro`, which `rsync --delete` replaces on every deploy.

Default first login is `admin` / `umami`. Change that password immediately.
Leave public share links off.

## 1. DNS

`A` (and `AAAA` if you have IPv6) for `analytics.waytoai.cn` → the same host
as `waytoai.cn` (`118.25.83.245`).

## 2. Secrets and Compose

Only `/home/ubuntu/umami`. Do not put compose or `.env` under
`/var/www/waytoai-pro` (the next static deploy deletes that tree).

```bash
mkdir -p /home/ubuntu/umami
# copy docker-compose.yml and .env.example from this repo's deploy/umami/
cd /home/ubuntu/umami
cp .env.example .env
# fill UMAMI_DB_PASSWORD and UMAMI_APP_SECRET — do not commit .env
docker compose up -d
```

`.env` is gitignored (`deploy/umami/.env`). Port `3000` is bound on localhost
only. Umami must never live under `/var/www/waytoai-pro`.

## 3. Certificate, then nginx

Issue the cert **before** installing the analytics `:443` server. Apex `:80`
is already `default_server` and serves ACME from `/var/www/html`, so this
works with today's live vhost. The new vhost names
`/etc/letsencrypt/live/analytics.waytoai.cn/…`; `nginx -t` fails if those
files are missing.

```bash
sudo certbot certonly --webroot -w /var/www/html \
  -d analytics.waytoai.cn \
  --email 1390128154@qq.com --agree-tos --no-eff-email
```

Do not run `certbot --nginx` (it rewrites the vhost).

Then apply `deploy/nginx/waytoai-pro.conf` with
[docs/deploy.md §1.1](../../docs/deploy.md#11-安装--重装-nginx-配置).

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
coarse region. Collector nginx access logs are off. After this image is
running:

1. In Settings, disable any option that stores or displays raw IP.
2. Do not turn on features that persist raw addresses.
3. Keep the site privacy page (`/privacy`) aligned with what this version
   actually does: Umami reports do not store raw IPs; collector access logs
   are off; ops overview only; no ad profiles.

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
