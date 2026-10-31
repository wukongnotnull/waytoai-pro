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


if __name__ == '__main__':
    unittest.main()
