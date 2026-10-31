import unittest
from pathlib import Path
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]


class EyeAtlasTest(unittest.TestCase):
    def test_atlas_layout_and_original_centre_eyes(self):
        path = ROOT / 'public/images/portrait/gaze-atlas.webp'
        with Image.open(path) as atlas, Image.open(ROOT / 'public/images/portrait/portrait-comic.webp') as face:
            self.assertEqual(atlas.size, (960, 240))
            self.assertLess(path.stat().st_size, 300000)
            for side, (x, y) in enumerate([(509, 547), (714, 545)]):
                original = face.convert('RGB').crop((x - 80, y - 40, x + 80, y + 40))
                centre = atlas.convert('RGB').crop((320 + side * 160, 80, 480 + side * 160, 160))
                self.assertIsNone(ImageChops.difference(original, centre).getbbox())

    def test_side_glances_do_not_expose_excessive_sclera(self):
        with Image.open(ROOT / 'public/images/portrait/gaze-atlas.webp') as image:
            atlas = image.convert('RGB')
            def white_area(pose, side):
                x, y = pose % 3 * 320 + side * 160 + 80, pose // 3 * 80 + 40
                eye = atlas.crop((x - 43, y - 10, x + 44, y + 11))
                pixels = eye.load()
                return sum(min(pixels[x, y]) > 170 and max(pixels[x, y]) - min(pixels[x, y]) < 55
                    for y in range(eye.height) for x in range(eye.width))
            for side in range(2):
                natural = white_area(4, side)
                for pose in [3, 5]:
                    self.assertLessEqual(white_area(pose, side), natural * 1.7,
                        f'eye {side}, pose {pose}: side glance exposes too much white compared with the original')


if __name__ == '__main__':
    unittest.main()
