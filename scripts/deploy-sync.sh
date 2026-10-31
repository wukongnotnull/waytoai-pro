#!/usr/bin/env bash
# Official Deploy sync that a timeout cannot half-update.
#
# Do not rsync --delete straight into $DEPLOY_PATH. A 33MB first-time CJK-font
# dist from GitHub-hosted runners (often US) to Tencent Cloud can exceed a
# 15-minute job budget. Run 33486380486 was cancelled at 16m9s: --delete had
# already rewritten HTML and removed old hashed assets, so the live site 404'd.
#
# Stage the new tree in $HOME (ubuntu cannot create siblings under root-owned
# /var/www, and cannot replace the live directory entry there). After the
# staged tree is complete, publish into the existing ubuntu-owned docroot
# with local rsync. A timeout or cancel during the WAN transfer leaves
# production untouched. Keep the staging tree after publish so later deploys
# only send files whose checksums changed.
set -euo pipefail

# Inspect the actual payload before any SSH or rsync, including manual runs.
node scripts/check-artifact-safety.mjs dist

: "${DEPLOY_HOST:?DEPLOY_HOST is required}"
: "${DEPLOY_USER:?DEPLOY_USER is required}"
: "${DEPLOY_PATH:?DEPLOY_PATH is required}"

STAGE_NAME=waytoai-pro.next
SSH_OPTS=(
  -o StrictHostKeyChecking=yes
  -o UserKnownHostsFile="${HOME}/.ssh/known_hosts"
)

remote() {
  ssh "${SSH_OPTS[@]}" \
    "${DEPLOY_USER}@${DEPLOY_HOST}" \
    "DEPLOY_PATH=$(printf '%q' "$DEPLOY_PATH") STAGE_NAME=$(printf '%q' "$STAGE_NAME") bash -s"
}

remote <<'REMOTE'
set -euo pipefail
live="$DEPLOY_PATH"
stage="$HOME/$STAGE_NAME"
if [ ! -d "$live" ]; then
  echo "live docroot missing: $live" >&2
  exit 1
fi
mkdir -p "$stage"
REMOTE

# --delete is safe against the staging directory only. If this transfer is
# cancelled, nginx is still serving the previous complete tree.
# --checksum ignores CI artifact mtimes so unchanged hashed fonts are skipped.
# --skip-compress avoids zlib on files that are already compressed.
rsync -avz --checksum --delete \
  --skip-compress=gz/zip/z/bz2/7z/jpg/jpeg/png/gif/webp/woff/woff2 \
  -e "ssh ${SSH_OPTS[*]}" \
  ./dist/ \
  "${DEPLOY_USER}@${DEPLOY_HOST}:~/${STAGE_NAME}/"

remote <<'REMOTE'
set -euo pipefail
live="$DEPLOY_PATH"
stage="$HOME/$STAGE_NAME"
if [ ! -f "$stage/index.html" ]; then
  echo "refusing to publish: staged tree is missing index.html" >&2
  exit 1
fi
# New hashed assets first so later HTML updates cannot 404. No --delete.
rsync -a --exclude='*.html' "$stage/" "$live/"
# Then HTML and any remaining files. --delete-after drops stale hashed
# assets only once the new tree is already in place.
rsync -a --delete --delete-after "$stage/" "$live/"
# Keep $stage so the next WAN rsync can skip unchanged hashed fonts.
REMOTE
