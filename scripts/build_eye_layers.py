#!/usr/bin/env python3
"""Register generated repairs under original pixels and an authored SVG aperture.

Image generation makes missing texture only; this deterministic packaging step
keeps the portrait, eyelid margins and visible iris pixels from the original.
"""
import json
import math
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageStat, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'assets/portrait/layers'
DEST = ROOT / 'public/images/portrait'
CENTRES = [(508, 546), (716, 545)]
RADII = [16.5, 16.5]
PATCH = (160, 80)
SCALE = 8


def svg_aperture():
    """Rasterize the two cubic contours from the editable source SVG."""
    image = Image.new('L', (320*SCALE, 80*SCALE))
    draw = ImageDraw.Draw(image)
    for side, path in enumerate(ET.parse(SOURCE/'aperture.svg').getroot().findall('{*}path')):
        tokens = re.findall(r'[MCZ]|-?\d+(?:\.\d+)?', path.attrib['d'])
        points, i = [], 0
        while i < len(tokens):
            command = tokens[i]
            i += 1
            if command == 'M':
                current = (float(tokens[i]), float(tokens[i+1]))
                points.append(current)
                i += 2
            elif command == 'C':
                values = list(map(float, tokens[i:i+6]))
                i += 6
                start = current
                c1, c2, end = values[:2], values[2:4], values[4:]
                for step in range(1, 33):
                    t = step/32
                    points.append(tuple((1-t)**3*start[k]+3*(1-t)**2*t*c1[k]+3*(1-t)*t*t*c2[k]+t**3*end[k] for k in range(2)))
                current = end
            elif command != 'Z':
                raise ValueError(f'Unsupported SVG command: {command}')
        translate = list(map(float, re.findall(r'-?\d+(?:\.\d+)?', path.attrib.get('transform', 'translate(0 0)'))))
        tx, ty = translate
        draw.polygon([((x+tx)*SCALE, (y+ty)*SCALE) for x, y in points], fill=255)
    return image.resize((320, 80), Image.Resampling.LANCZOS)


def circle_alpha(radius):
    image = Image.new('L', (160*SCALE, 80*SCALE))
    ImageDraw.Draw(image).ellipse(((80-radius)*SCALE, (40-radius)*SCALE, (80+radius)*SCALE, (40+radius)*SCALE), fill=255)
    return image.resize(PATCH, Image.Resampling.LANCZOS)


def visible_area(alpha, aperture, dx, dy):
    moved = alpha.transform(PATCH, Image.Transform.AFFINE, (1, 0, -dx, 0, 1, -dy), resample=Image.Resampling.BILINEAR)
    return ImageStat.Stat(ImageChops.multiply(moved, aperture)).sum[0]/255


def build():
    original = Image.open(DEST/'portrait-comic.webp').convert('RGB')
    material = Image.open(SOURCE/'sclera-texture.png').convert('RGB')
    generated = Image.open(SOURCE/'iris-generated.png').convert('RGBA')
    aperture = svg_aperture()
    irises = Image.new('RGBA', (320, 80))
    sclera = Image.new('RGB', (320, 80))
    alphas, masks = [], []
    for side, ((cx, cy), radius) in enumerate(zip(CENTRES, RADII)):
        box = (cx-80, cy-40, cx+80, cy+40)
        photo = original.crop(box)
        clean = material.crop((side*material.width//2, 0, (side+1)*material.width//2, material.height)).resize(PATCH, Image.Resampling.LANCZOS)
        mask = aperture.crop((side*160, 0, side*160+160, 80))
        alpha = circle_alpha(radius)
        # Normalize each complete generated iris; use it only behind the lids.
        half = generated.crop((side*generated.width//2, 0, (side+1)*generated.width//2, generated.height))
        bounds = half.getchannel('A').point(lambda x: 255 if x>16 else 0).getbbox()
        if bounds is None:
            raise ValueError('Generated iris has no alpha foreground')
        diameter = round(radius*2)
        disc = half.crop(bounds).resize((diameter, diameter), Image.Resampling.LANCZOS)
        iris = Image.new('RGBA', PATCH)
        iris.alpha_composite(disc, (80-diameter//2, 40-diameter//2))
        inner = Image.new('L', PATCH)
        ImageDraw.Draw(inner).ellipse((70, 30, 90, 50), fill=255)
        target = ImageStat.Stat(photo, inner).mean
        source = ImageStat.Stat(iris.convert('RGB'), inner).mean
        corrected = Image.merge('RGB', [channel.point([min(255, round(v*t/max(s, 1))) for v in range(256)]) for channel, t, s in zip(iris.convert('RGB').split(), target, source)])
        # Preserve every visible original iris pixel, not a regenerated look-alike.
        visible = mask.filter(ImageFilter.MinFilter(3))
        iris = Image.composite(photo, corrected, visible).convert('RGBA')
        iris.putalpha(alpha)
        # Preserve the original sclera outside the hole left by the original iris.
        white_region = ImageChops.multiply(mask, ImageChops.invert(alpha))
        # Match each row to the actually visible original sclera. This prevents
        # a circular colour step where the missing iris was repaired.
        profiles = []
        for sample_x in [58,102]:
            profile = Image.new('RGB',(1,80))
            for row_y in range(80):
                profile.putpixel((0,row_y),photo.getpixel((sample_x,max(35,min(47,row_y)))))
            profiles.append(profile.filter(ImageFilter.GaussianBlur(2)))
        for y in range(80):
            left_white, right_white = [profile.getpixel((0,y)) for profile in profiles]
            row = clean.crop((0,y,160,y+1))
            source_row = ImageStat.Stat(row).mean
            for x in range(160):
                weight = max(0,min(1,(x-58)/44))
                target = [a+(b-a)*weight for a,b in zip(left_white,right_white)]
                pixel = row.getpixel((x,0))
                clean.putpixel((x,y),tuple(max(0,min(255,round(v+a-b))) for v,a,b in zip(pixel,target,source_row)))
        base = Image.composite(clean, photo, ImageChops.multiply(alpha.filter(ImageFilter.MaxFilter(3)), mask))
        # Alpha-matte the original visible iris against the repaired base.
        # Solving foreground RGB avoids a pale sclera fringe on the cutout.
        for y in range(80):
            for x in range(160):
                amount = alpha.getpixel((x,y))/255
                visibility = visible.getpixel((x,y))/255
                if amount>0 and visibility>0:
                    old = iris.getpixel((x,y))
                    observed, background = photo.getpixel((x,y)), base.getpixel((x,y))
                    matte = [max(0,min(255,(v-(1-amount)*b)/amount)) for v,b in zip(observed,background)]
                    iris.putpixel((x,y),tuple(round(a+(b-a)*visibility) for a,b in zip(old[:3],matte))+(old[3],))
        irises.paste(iris, (side*160, 0))
        sclera.paste(base, (side*160, 0))
        alphas.append(alpha)
        masks.append(mask)

    baselines = [visible_area(a, m, 0, 0) for a, m in zip(alphas, masks)]
    # The user permits normal lid occlusion. Keep the artwork and iris size
    # fixed, but no longer constrain translation to constant visible iris area.
    motion_limits = [[round(12*math.cos(i*2*math.pi/32),5),round(4*math.sin(i*2*math.pi/32),5)] for i in range(32)]
    for name, image in [('eye-iris.webp', irises), ('eye-sclera.webp', sclera), ('eye-aperture.webp', aperture)]:
        image.save(DEST/name, 'WEBP', lossless=True, method=6)
        print(name, image.size, (DEST/name).stat().st_size)
    metadata = {'patch': [160, 80], 'centres': CENTRES, 'radii': RADII, 'maxMotion': [12, 4], 'motionLimits': motion_limits, 'visibleIrisArea': baselines}
    (ROOT/'src/components/portrait/eye-layer-calibration.json').write_text(json.dumps(metadata, indent=2)+'\n')
    print('Motion bounds:', min(p[0] for p in motion_limits), max(p[0] for p in motion_limits), min(p[1] for p in motion_limits), max(p[1] for p in motion_limits))


if __name__ == '__main__':
    build()
