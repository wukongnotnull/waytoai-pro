#!/usr/bin/env bash
# Atomic official Deploy sync.
#
# Do not rsync --delete straight into $DEPLOY_PATH. A 33MB first-time CJK-font
# dist from GitHub-hosted runners (often US) to Tencent Cloud can exceed a
# 15-minute job budget. Run 33486380486 was cancelled at 16m9s: --delete had
# already rewritten HTML and removed old hashed assets, so the live site 404'd.
#
# Stage the new tree in $HOME (ubuntu cannot create siblings under root-owned
# /var/www), then `mv --exchange` with the live docroot so nginx's
# `root /var/www/waytoai-pro` always names a complete tree. A timeout or cancel
# during rsync leaves production untouched.
set -euo pipefail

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
live_dev=$(stat -c "%d" "$live")
home_dev=$(stat -c "%d" "$HOME")
if [ "$live_dev" != "$home_dev" ]; then
  echo "refusing to stage: \$HOME and $live are on different filesystems; mv --exchange would fail and a copy would not be atomic" >&2
  exit 1
fi
mkdir -p "$stage"
REMOTE

# --delete is safe against the staging directory only. If this transfer is
# cancelled, nginx is still serving the previous complete tree.
rsync -avz --delete \
  -e "ssh ${SSH_OPTS[*]}" \
  ./dist/ \
  "${DEPLOY_USER}@${DEPLOY_HOST}:~/${STAGE_NAME}/"

remote <<'REMOTE'
set -euo pipefail
live="$DEPLOY_PATH"
stage="$HOME/$STAGE_NAME"
if [ ! -f "$stage/index.html" ]; then
  echo "refusing to swap: staged tree is missing index.html" >&2
  exit 1
fi
if ! mv --exchange "$live" "$stage"; then
  echo "mv --exchange failed; live docroot is unchanged" >&2
  exit 1
fi
rm -rf "$stage"
REMOTE
