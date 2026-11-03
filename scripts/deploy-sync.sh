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

timing_started=$SECONDS
timing_phase=
timing_phase_started=$SECONDS
timing_remote_log=$(mktemp)
timing_row() {
  if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then
    printf '| %s | %s | %s | %s |\n' "$1" "$2" "$3" "$4" >> "$GITHUB_STEP_SUMMARY" || true
  fi
}
timing_record() {
  printf 'DEPLOY_TIMING scope=runner phase=%s seconds=%s exit_code=%s\n' "$1" "$2" "$3"
  timing_row runner "$1" "$2" "$3"
}
timing_begin() { timing_phase=$1; timing_phase_started=$SECONDS; }
timing_end() {
  timing_record "$timing_phase" "$((SECONDS - timing_phase_started))" 0
  timing_phase=
}
timing_finish() {
  local status=$?
  trap - EXIT
  if [ -n "$timing_phase" ]; then
    timing_record "$timing_phase" "$((SECONDS - timing_phase_started))" "$status"
  fi
  # Only controlled timing records become summary rows; do not copy SSH output.
  while IFS= read -r line; do
    if [[ "$line" =~ ^DEPLOY_TIMING\ scope=server\ phase=(assets|final)\ seconds=([0-9]+)\ exit_code=([0-9]+)$ ]]; then
      timing_row server "${BASH_REMATCH[1]}" "${BASH_REMATCH[2]}" "${BASH_REMATCH[3]}"
    fi
  done < "$timing_remote_log"
  timing_record total "$((SECONDS - timing_started))" "$status"
  rm -f "$timing_remote_log"
  exit "$status"
}
trap timing_finish EXIT
trap 'exit 143' TERM
trap 'exit 130' INT
if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then
  printf '\n## Deployment timing\n\n| Host | Phase | Seconds | Exit code |\n| --- | --- | ---: | ---: |\n' >> "$GITHUB_STEP_SUMMARY" || true
fi

# Inspect the actual payload before any SSH or rsync, including manual runs.
timing_begin artifact_check
node scripts/check-artifact-safety.mjs dist
timing_end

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

timing_begin ssh_prepare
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
timing_end

# --delete is safe against the staging directory only. If this transfer is
# cancelled, nginx is still serving the previous complete tree.
# --checksum ignores CI artifact mtimes so unchanged hashed fonts are skipped.
# --skip-compress avoids zlib on files that are already compressed.
# wan_sync includes SSH setup, checksum comparison and bytes on the wire.
# --stats supplies transfer bytes and file-list timings without another scan.
timing_begin wan_sync
rsync -avz --checksum --delete --stats \
  --skip-compress=gz/zip/z/bz2/7z/jpg/jpeg/png/gif/webp/woff/woff2 \
  -e "ssh ${SSH_OPTS[*]}" \
  ./dist/ \
  "${DEPLOY_USER}@${DEPLOY_HOST}:~/${STAGE_NAME}/"
timing_end

timing_begin remote_publish
remote <<'REMOTE' | tee "$timing_remote_log"
set -euo pipefail
live="$DEPLOY_PATH"
stage="$HOME/$STAGE_NAME"
if [ ! -f "$stage/index.html" ]; then
  echo "refusing to publish: staged tree is missing index.html" >&2
  exit 1
fi
publish_phase=assets
publish_started=$SECONDS
publish_record() {
  printf 'DEPLOY_TIMING scope=server phase=%s seconds=%s exit_code=%s\n' "$publish_phase" "$((SECONDS - publish_started))" "$1"
}
publish_finish() {
  local status=$?
  trap - EXIT
  if [ -n "$publish_phase" ]; then publish_record "$status"; fi
  exit "$status"
}
trap publish_finish EXIT
trap 'exit 143' TERM
trap 'exit 130' INT
# New hashed assets first so later HTML updates cannot 404. No --delete.
rsync -a --exclude='*.html' "$stage/" "$live/"
publish_record 0
publish_phase=final
publish_started=$SECONDS
# Then HTML and any remaining files. --delete-after drops stale hashed
# assets only once the new tree is already in place.
rsync -a --delete --delete-after "$stage/" "$live/"
publish_record 0
publish_phase=
# Keep $stage so the next WAN rsync can skip unchanged hashed fonts.
REMOTE
timing_end
