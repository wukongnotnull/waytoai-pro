#!/usr/bin/env bash
# 从霞鹜文楷完整 TTF 切出使命/愿景用字子集。
# 依赖：pyftsubset (fonttools)、woff2_compress (brew install woff2)
# 输入：把完整 Regular TTF 放到 /tmp/wenkai-subset/（或改下方路径）
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/fonts"
SRC="${WENKAI_SRC_DIR:-/tmp/wenkai-subset}"

SC_TEXT='畅学AI，之道致力于为职场赋能成为职场精英的智能伙伴掌控未来从开始。'
TC_TEXT='暢學AI，之道致力於為職場賦能成為職場精英的智慧夥伴掌控未來從開始。'

mkdir -p "$OUT"
tmpdir=$(mktemp -d)
trap 'rm -rf "$tmpdir"' EXIT

pyftsubset "$SRC/LXGWWenKai-Regular.ttf" \
  --text="$SC_TEXT" --layout-features='' --no-hinting --desubroutinize \
  --output-file="$tmpdir/lxgw-wenkai-sc-quote.ttf"

pyftsubset "$SRC/LXGWWenKaiTC-Regular.ttf" \
  --text="$TC_TEXT" --layout-features='' --no-hinting --desubroutinize \
  --output-file="$tmpdir/lxgw-wenkai-tc-quote.ttf"

(cd "$tmpdir" && woff2_compress lxgw-wenkai-sc-quote.ttf && woff2_compress lxgw-wenkai-tc-quote.ttf)
cp "$tmpdir"/lxgw-wenkai-*-quote.woff2 "$OUT/"
ls -lh "$OUT"/lxgw-wenkai-*-quote.woff2
