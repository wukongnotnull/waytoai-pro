#!/usr/bin/env python3
"""Register generated eye poses to the original portrait and pack a lossless atlas.

Requires Pillow. Run python3 scripts/build-eye-atlas.py from the repository root.
The source is a 3x3 grid in screen direction order: NW N NE / W rest E / SW S SE.
"""
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageStat

ROOT = Path(__file__).resolve().parents[1]
PATCH = (160, 80)
# Source eye canthi registered to the original eye corners, not moving irises.
EYES = [(509, 547, 83, 219, .78, .78), (714, 545, 322, 220, .86, .78)]


def build_atlas():
    source = Image.open(ROOT / 'assets/portrait/eye-poses-source.webp').convert('RGB')
    original = Image.open(ROOT / 'public/images/portrait/portrait-comic.webp').convert('RGB')
    if source.width != source.height or source.width % 3:
        raise ValueError('Eye source must be an equally divided square 3x3 grid')
    size = source.width // 3
    atlas = Image.new('RGB', (PATCH[0] * 2 * 3, PATCH[1] * 3))
    ring = Image.new('L', PATCH)
    ImageDraw.Draw(ring).ellipse((20, 12, 140, 68), fill=255)
    hole = Image.new('L', PATCH)
    ImageDraw.Draw(hole).ellipse((26, 19, 134, 61), fill=255)
    ring = ImageChops.subtract(ring, hole)
    for side, (tx, ty, sx, sy, scale_x, scale_y) in enumerate(EYES):
        reference = original.crop((tx - 80, ty - 40, tx + 80, ty + 40))
        def patch(cell):
            x, y = cell % 3 * size, cell // 3 * size
            frame = source.crop((x, y, x + size, y + size))
            return frame.transform(PATCH, Image.Transform.AFFINE,
                (1 / scale_x, 0, sx - 80 / scale_x, 0, 1 / scale_y, sy - 40 / scale_y),
                resample=Image.Resampling.BICUBIC)
        generated = patch(4)
        target_mean = ImageStat.Stat(reference, ring).mean
        source_mean = ImageStat.Stat(generated, ring).mean
        corrections = [round(a - b) for a, b in zip(target_mean, source_mean)]
        for cell in range(9):
            eye = reference if cell == 4 else patch(cell)
            if cell != 4:
                eye = Image.merge('RGB', [channel.point([max(0, min(255, value + shift)) for value in range(256)])
                    for channel, shift in zip(eye.split(), corrections)])
            atlas.paste(eye, (cell % 3 * PATCH[0] * 2 + side * PATCH[0], cell // 3 * PATCH[1]))
    # Registered local refinement for the right eye's relaxed left glance.
    with Image.open(ROOT / 'assets/portrait/right-eye-look-left.webp') as refined:
        if refined.size != PATCH:
            raise ValueError('Refined eye patch must be 160x80')
        atlas.paste(refined.convert('RGB'), (PATCH[0], PATCH[1]))
    output = ROOT / 'public/images/portrait/gaze-atlas.webp'
    atlas.save(output, 'WEBP', lossless=True, method=6)
    print(f'{output}: {atlas.width}x{atlas.height}, {output.stat().st_size:,} bytes')


if __name__ == '__main__':
    build_atlas()
