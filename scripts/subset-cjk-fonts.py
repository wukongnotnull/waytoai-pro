#!/usr/bin/env python3
"""Subset the Noto CJK faces the site actually ships.

@fontsource's chinese-simplified / chinese-traditional files are about
1.1–1.5 MB per weight. Pages only need the code points that appear under
src/ (tests excluded). This writes woff2 next to src/styles/fonts/cjk/
and keeps the original family names so the CSS font stack still matches.
JSON source copy is included. Localized Motion Prompt JSON reuses the page's
supplemental faces; shared fonts add only their remaining locale gaps.

Requires fonttools and brotli (pip install fonttools brotli).
Run from the repo root: npm run fonts:subset
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
NODE_MODULES = ROOT / "node_modules" / "@fontsource"
OUT_DIR = SRC / "styles" / "fonts" / "cjk"

# (package, source woff2, output name)
FACES = [
    ("noto-sans-sc", "noto-sans-sc-chinese-simplified-400-normal.woff2", "noto-sans-sc-400.woff2"),
    ("noto-sans-sc", "noto-sans-sc-chinese-simplified-500-normal.woff2", "noto-sans-sc-500.woff2"),
    ("noto-sans-sc", "noto-sans-sc-chinese-simplified-700-normal.woff2", "noto-sans-sc-700.woff2"),
    ("noto-serif-sc", "noto-serif-sc-chinese-simplified-400-normal.woff2", "noto-serif-sc-400.woff2"),
    ("noto-serif-sc", "noto-serif-sc-chinese-simplified-600-normal.woff2", "noto-serif-sc-600.woff2"),
    ("noto-sans-tc", "noto-sans-tc-chinese-traditional-400-normal.woff2", "noto-sans-tc-400.woff2"),
    ("noto-sans-tc", "noto-sans-tc-chinese-traditional-500-normal.woff2", "noto-sans-tc-500.woff2"),
    ("noto-sans-tc", "noto-sans-tc-chinese-traditional-700-normal.woff2", "noto-sans-tc-700.woff2"),
    ("noto-serif-tc", "noto-serif-tc-chinese-traditional-400-normal.woff2", "noto-serif-tc-400.woff2"),
    ("noto-serif-tc", "noto-serif-tc-chinese-traditional-600-normal.woff2", "noto-serif-tc-600.woff2"),
]

TEXT_SUFFIXES = {".js", ".mjs", ".astro", ".css", ".html", ".svg", ".json"}
MOTION_PROMPT_JSON = ("detail-translations.json", "detail-guides.json", "detail-guide-ui.json")


def collect_text(exclude: set[Path] | None = None) -> str:
    """Code points at or above U+2E80 in src/, excluding tests and this output dir."""
    chars: set[str] = set()
    for path in SRC.rglob("*"):
        if not path.is_file():
            continue
        if exclude and path in exclude:
            continue
        if "cjk" in path.parts and path.parent == OUT_DIR:
            continue
        if path.suffix not in TEXT_SUFFIXES:
            continue
        if path.name.endswith(".test.js"):
            continue
        text = path.read_text(encoding="utf-8")
        if path.suffix == ".json":
            text = json.dumps(json.loads(text), ensure_ascii=False)
        for ch in text:
            if ord(ch) >= 0x2E80:
                chars.add(ch)
    return "".join(sorted(chars))


def motion_prompt_chars(locale: str) -> set[str]:
    """Page-owned JSON is localized and already has dedicated supplemental faces."""
    chars: set[str] = set()
    for name in MOTION_PROMPT_JSON:
        data = json.loads((SRC / "site" / "motion-prompt" / name).read_text(encoding="utf-8"))
        entries = [data] if any(key in data for key in ("zh-CN", "zh-TW", "en")) else data.values()
        for entry in entries:
            if isinstance(entry, dict) and locale in entry:
                text = json.dumps(entry[locale], ensure_ascii=False)
                chars.update(ch for ch in text if ord(ch) >= 0x2E80)
    return chars


def subset_one(src: Path, dest: Path, text: str) -> None:
    font = TTFont(src)
    font.recalcTimestamp = False
    options = Options()
    options.recalc_timestamp = False
    options.flavor = "woff2"
    options.desubroutinize = True
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.notdef_outline = True
    options.recommended_glyphs = True
    options.hinting = True
    subsetter = Subsetter(options=options)
    subsetter.populate(text=text)
    subsetter.subset(font)
    dest.parent.mkdir(parents=True, exist_ok=True)
    font.save(dest)
    font.close()


def main() -> int:
    if not NODE_MODULES.exists():
        print("node_modules/@fontsource is missing; run npm ci first", file=sys.stderr)
        return 1
    page_json = {SRC / "site" / "motion-prompt" / name for name in MOTION_PROMPT_JSON}
    shared_chars = set(collect_text(exclude=page_json))
    page_chars = {"sc": motion_prompt_chars("zh-CN"), "tc": motion_prompt_chars("zh-TW")}
    print(f"subsetting {len(shared_chars)} shared code points plus locale JSON gaps")
    for package, source_name, dest_name in FACES:
        src = NODE_MODULES / package / "files" / source_name
        dest = OUT_DIR / dest_name
        if not src.exists():
            print(f"missing {src}", file=sys.stderr)
            return 1
        family = package.rsplit("-", 1)[-1]
        weight = dest_name.removesuffix(".woff2").rsplit("-", 1)[-1]
        supplement_name = f"guide-serif-{family}-400.woff2" if "serif" in package else f"detail-{family}-{weight}.woff2"
        supplement_path = ROOT / "public" / "motion-prompt" / "fonts" / supplement_name
        with TTFont(supplement_path) as supplement:
            supplemental_chars = {chr(cp) for cp in supplement.getBestCmap()}
        # Do not remove shared source glyphs merely because this one page owns them too.
        extra_chars = page_chars[family] - shared_chars - supplemental_chars
        text = "".join(sorted(shared_chars | extra_chars))
        before = src.stat().st_size
        subset_one(src, dest, text)
        after = dest.stat().st_size
        print(f"{dest_name}: {before} -> {after} ({len(extra_chars)} JSON gaps)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
