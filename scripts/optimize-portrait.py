#!/usr/bin/env python3
"""Export transparent WebP portraits without changing calibrated coordinates.

Requires Pillow with WebP support. Run from the repository root:
  python3 scripts/optimize-portrait.py /path/to/portrait-playground-source/dist/assets

The source PNGs remain in the supplied directory; outputs go to public/images/portrait.
The mask matches the original canvas flood fill and WebGL bust crop, preserving
the white shirt and enclosed highlights in the glasses.
"""

import math
import sys
from collections import deque
from pathlib import Path

from PIL import Image, ImageFilter


def transparent_portrait(image):
    image = image.convert('RGBA')
    width, height = image.size
    pixels = bytearray(image.tobytes())
    visited = bytearray(width * height)
    queue = deque()

    def add(index):
        if not 0 <= index < width * height or visited[index]:
            return
        visited[index] = 1
        x, y = index % width, index // width
        garment = y / height > .70 + .70 * (x / width - .5) ** 2
        offset = index * 4
        if not garment and min(pixels[offset:offset + 3]) > 210 and max(pixels[offset:offset + 3]) - min(pixels[offset:offset + 3]) < 35:
            pixels[offset + 3] = 0
            queue.append(index)

    for x in range(width):
        add(x)
        add((height - 1) * width + x)
    for y in range(height):
        add(y * width)
        add(y * width + width - 1)
    # White background can be enclosed by crossing hair strands. Seed these
    # crown-only islands too; leave face/glasses and grey hair highlights alone.
    for y in range(math.ceil(height * .30)):
        for x in range(width):
            index = y * width + x
            color = pixels[index * 4:index * 4 + 3]
            if min(color) > 235 and max(color) - min(color) < 18:
                add(index)
    while queue:
        index = queue.popleft()
        if index % width:
            add(index - 1)
        if index % width < width - 1:
            add(index + 1)
        add(index - width)
        add(index + width)

    # Undo the white matte only within two pixels of the extracted silhouette.
    # Nearby darker foreground estimates preserve thin hair without moving it.
    extracted = Image.frombytes('RGBA', (width, height), bytes(pixels))
    edge = extracted.getchannel('A').filter(ImageFilter.MinFilter(5)).tobytes()
    foreground = extracted.convert('RGB').filter(ImageFilter.MinFilter(5)).tobytes()
    for index in range(width * height):
        offset = index * 4
        if not pixels[offset + 3] or edge[index] == 255:
            continue
        x, y = index % width, index // width
        if y / height > .70 + .70 * (x / width - .5) ** 2:
            continue
        color = pixels[offset:offset + 3]
        dark = min(foreground[index * 3:index * 3 + 3])
        alpha = max(0, min(1, (255 - min(color)) / max(1, 255 - dark)))
        pixels[offset + 3] = round(pixels[offset + 3] * alpha)
        if alpha > 0:
            for channel in range(3):
                pixels[offset + channel] = round(max(0, min(255, (color[channel] - 255 * (1 - alpha)) / alpha)))

    # Bake the original shader's circular bust crop into the alpha channel.
    for y in range(height):
        original_y = -.04 + (y + .5) / height * .98
        if original_y <= .55:
            continue
        for x in range(width):
            original_x = .01 + (x + .5) / width * .98
            radius = math.hypot(original_x - .5, original_y - .54)
            t = max(0, min(1, (radius - .397) / .004))
            offset = (y * width + x) * 4 + 3
            pixels[offset] = round(pixels[offset] * (1 - t * t * (3 - 2 * t)))
    return Image.frombytes('RGBA', (width, height), bytes(pixels))


if __name__ == '__main__':
    source = Path(sys.argv[1])
    output = Path(__file__).resolve().parents[1] / 'public/images/portrait'
    output.mkdir(parents=True, exist_ok=True)
    names = ['portrait-comic', 'comic-angry', 'comic-shock', 'comic-ouch', 'comic-dizzy']
    for name in names:
        original = source / f'{name}.png'
        target = output / f'{name}.webp'
        with Image.open(original) as image:
            transparent_portrait(image).save(target, 'WEBP', quality=90, method=6)
        print(f'{name}: {original.stat().st_size:,} → {target.stat().st_size:,} bytes')
