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


if __name__ == '__main__':
    unittest.main()
