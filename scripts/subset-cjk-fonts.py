#!/usr/bin/env python3
"""Subset the Noto CJK faces the site actually ships.

@fontsource's chinese-simplified / chinese-traditional files are about
1.1–1.5 MB per weight. Pages only need the code points that appear under
src/ (tests excluded). This writes woff2 next to src/styles/fonts/cjk/
and keeps the original family names so the CSS font stack still matches.

Requires fonttools and brotli (pip install fonttools brotli).
Run from the repo root: npm run fonts:subset
"""

from __future__ import annotations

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

TEXT_SUFFIXES = {".js", ".mjs", ".astro", ".css", ".html", ".svg"}


def collect_text() -> str:
    """Code points at or above U+2E80 in src/, excluding tests and this output dir."""
    chars: set[str] = set()
    for path in SRC.rglob("*"):
        if not path.is_file():
            continue
        if "cjk" in path.parts and path.parent == OUT_DIR:
            continue
        if path.suffix not in TEXT_SUFFIXES:
            continue
        if path.name.endswith(".test.js"):
            continue
        text = path.read_text(encoding="utf-8")
        for ch in text:
            if ord(ch) >= 0x2E80:
                chars.add(ch)
    return "".join(sorted(chars))


def subset_one(src: Path, dest: Path, text: str) -> None:
    font = TTFont(src)
    options = Options()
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


def main() -> int:
    if not NODE_MODULES.exists():
        print("node_modules/@fontsource is missing; run npm ci first", file=sys.stderr)
        return 1
    text = collect_text()
    print(f"subsetting {len(text)} code points")
    for package, source_name, dest_name in FACES:
        src = NODE_MODULES / package / "files" / source_name
        dest = OUT_DIR / dest_name
        if not src.exists():
            print(f"missing {src}", file=sys.stderr)
            return 1
        before = src.stat().st_size
        subset_one(src, dest, text)
        after = dest.stat().st_size
        print(f"{dest_name}: {before} -> {after}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
