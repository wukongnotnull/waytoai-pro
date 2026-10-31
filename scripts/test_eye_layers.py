import json
import hashlib
import unittest
from pathlib import Path
from PIL import Image, ImageChops, ImageStat

ROOT = Path(__file__).resolve().parents[1]
LAYERS = ROOT / 'public/images/portrait'


class EyeLayersTest(unittest.TestCase):
    def test_registered_layers_and_transparent_iris(self):
        with Image.open(LAYERS / 'eye-iris.webp') as iris, Image.open(LAYERS / 'eye-sclera.webp') as sclera, Image.open(LAYERS / 'eye-aperture.webp') as mask:
            for image in [iris, sclera, mask]:
                self.assertEqual(image.size, (320, 80))
            # Golden geometry: moving the iris must never repaint lids or resize its alpha.
            self.assertEqual(hashlib.sha256(iris.getchannel('A').tobytes()).hexdigest(), '9f412120f4657b51240b1a62c5e8bb75e539f162667581e73c8a87550feafcfe')
            self.assertEqual(hashlib.sha256(mask.convert('L').tobytes()).hexdigest(), 'ad6dce2ed150b0c8722c0d1355eeca12c1c9632fb2e4f51190ada3a5c1f14743')
            self.assertEqual(iris.mode, 'RGBA')
            self.assertEqual(iris.getpixel((0, 0))[3], 0)
            for x in [80, 240]:
                self.assertEqual(iris.getpixel((x, 40))[3], 255)
                self.assertGreater(mask.convert('L').getpixel((x, 40)), 250)
                # The fold, brows and lower surrounding skin must be protected.
                self.assertEqual(mask.convert('L').getpixel((x, 16)), 0)
                self.assertEqual(mask.convert('L').getpixel((x, 65)), 0)

    def test_neutral_composite_preserves_original_iris_and_sclera(self):
        with Image.open(LAYERS / 'eye-iris.webp') as iris, Image.open(LAYERS / 'eye-sclera.webp') as sclera, Image.open(LAYERS / 'eye-aperture.webp') as mask, Image.open(LAYERS / 'portrait-comic.webp') as face:
            metadata = json.loads((ROOT / 'src/components/portrait/eye-layer-calibration.json').read_text())
            rebuilt = Image.alpha_composite(sclera.convert('RGBA'), iris.convert('RGBA')).convert('RGB')
            for side, (x, y) in enumerate(metadata['centres']):
                original = face.convert('RGB').crop((x-80, y-40, x+80, y+40))
                patch = rebuilt.crop((side*160, 0, side*160+160, 80))
                aperture = mask.convert('L').crop((side*160, 0, side*160+160, 80))
                error = ImageStat.Stat(ImageChops.difference(original, patch), aperture).mean
                self.assertLess(max(error), 3, f'eye {side} neutral reconstruction: {error}')

    def test_sclera_has_no_dark_circular_iris_residue(self):
        with Image.open(LAYERS / 'eye-sclera.webp') as image:
            pixels = image.convert('RGB')
            for x in [80, 240]:
                for y in [37, 40, 43]:
                    left, right = pixels.getpixel((x-22, y)), pixels.getpixel((x+22, y))
                    centre = pixels.getpixel((x, y))
                    expected = [(a+b)/2 for a,b in zip(left,right)]
                    self.assertLess(max(abs(a-b) for a,b in zip(centre,expected)), 25)

    def test_motion_allows_natural_occlusion_without_losing_the_iris(self):
        from build_eye_layers import visible_area
        with Image.open(LAYERS / 'eye-iris.webp') as iris, Image.open(LAYERS / 'eye-aperture.webp') as mask:
            meta = json.loads((ROOT / 'src/components/portrait/eye-layer-calibration.json').read_text())
            limits = meta['motionLimits']
            samples = []
            for index, start in enumerate(limits):
                end = limits[(index+1) % len(limits)]
                for phase in [0, .25, .5, .75]:
                    point = [a+(b-a)*phase for a,b in zip(start,end)]
                    samples.extend([[x*amount for x in point] for amount in [.25,.5,.75,1]])
            for direction in samples:
                for side in range(2):
                    alpha = iris.getchannel('A').crop((side*160, 0, side*160+160, 80))
                    aperture = mask.convert('L').crop((side*160, 0, side*160+160, 80))
                    baseline = visible_area(alpha, aperture, 0, 0)
                    area = visible_area(alpha, aperture, *direction)
                    self.assertGreaterEqual(area, baseline*.75, (side, direction, area/baseline))
                    self.assertLessEqual(area, baseline*1.10, (side, direction, area/baseline))


if __name__ == '__main__':
    unittest.main()
