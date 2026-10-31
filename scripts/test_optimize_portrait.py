import importlib.util
import unittest
from pathlib import Path
from PIL import Image

spec = importlib.util.spec_from_file_location('portrait', Path(__file__).with_name('optimize-portrait.py'))
portrait = importlib.util.module_from_spec(spec)
spec.loader.exec_module(portrait)


class PortraitMatteTest(unittest.TestCase):
    def test_removes_white_matte_without_moving_foreground_or_erasing_shirt(self):
        image = Image.new('RGB', (100, 100), 'white')
        for y in range(20, 70):
            for x in range(35, 65):
                image.putpixel((x, y), (30, 25, 20))
            image.putpixel((34, y), (225, 225, 225))
        result = portrait.transparent_portrait(image)
        self.assertEqual(result.size, image.size)
        self.assertEqual(result.getpixel((34, 40))[3], 0)
        self.assertEqual(result.getpixel((45, 40)), (30, 25, 20, 255))
        self.assertEqual(result.getpixel((50, 85))[3], 255)

    def test_clears_enclosed_background_between_hairs_but_keeps_highlights(self):
        image = Image.new('RGB', (100, 100), 'white')
        for y in range(10, 70):
            for x in range(30, 70):
                image.putpixel((x, y), (30, 25, 20))
        # This white island cannot be reached by the outside flood fill.
        for y in range(18, 24):
            for x in range(45, 51):
                image.putpixel((x, y), (250, 250, 250))
        image.putpixel((60, 21), (170, 165, 160))
        image.putpixel((50, 55), (250, 250, 250))
        result = portrait.transparent_portrait(image)
        self.assertEqual(result.getpixel((48, 21))[3], 0)
        self.assertEqual(result.getpixel((60, 21)), (170, 165, 160, 255))
        self.assertEqual(result.getpixel((50, 55))[3], 255)


if __name__ == '__main__':
    unittest.main()
