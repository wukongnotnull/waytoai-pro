# 眼神素材

`eye-poses-source.webp` 由内置 `image_gen` 根据本仓库 `public/images/portrait/portrait-comic.webp` 生成，并以 quality=98 WebP 保存。1254×1254，3×3 姿态按屏幕方向排列：左上、上、右上 / 左、正前方、右 / 左下、下、右下。未使用参考网站的人物、图集或程序代码。

`python3 scripts/build-eye-atlas.py` 将眼角位置配准、匹配周边肤色，并输出 `public/images/portrait/gaze-atlas.webp`：960×240，无损 WebP。每格 320×80，左右各一张 160×80 眼部贴片。正前方格直接取原头像像素；运行时正前方也直接使用原图。`scripts/test_eye_atlas.py` 校验布局和中心贴片一致性。

运行时选择一个完整姿态，替换眼部区域；不擦除旧虹膜，不移动瞳孔副本，也不在方向姿态间持续混合。眨眼沿用独立闭眼纹理。

生成时使用的完整提示：

```text
Create a precision game animation SPRITE ATLAS using ONLY the EYES of the supplied portrait as the edit target. Output a square image with an exact 3-column by 3-row grid of 9 equally sized square cells, no gaps, no borders, no labels, no text. Each square cell is the EXACT SAME tightly framed close-up of this man's two eyes, silver clear eyeglass frames, eyebrows and nose bridge. Both eyes must be visible in every cell, at EXACTLY the same pixel positions, scale and eye shape across all cells. Fill each cell edge to edge with the same facial closeup, with a little forehead at top, nose at bottom, eyes horizontally centered at 50% cell height, left iris base center at 28% cell width and right iris base center at 72% cell width. Preserve identity, original medium and skin color, eyebrows, eyelids and glasses shape. Change ONLY iris/pupil gaze direction. Pupil directions in image/screen coordinates, in strict reading order: top-left cell BOTH eyes look toward the UPPER LEFT of the image; top-middle BOTH look UP; top-right BOTH UPPER RIGHT; middle-left BOTH LEFT; middle-middle BOTH STRAIGHT AT VIEWER; middle-right BOTH RIGHT; bottom-left BOTH LOWER LEFT; bottom-middle BOTH DOWN; bottom-right BOTH LOWER RIGHT. All eyes open naturally. Make glances clear but anatomically believable. Each eye has exactly ONE crisp round dark-brown iris/pupil, with natural sclera, original eyelid occlusion and one coherent highlight. Absolutely no ghosts, no duplicate iris outlines, no milky halo, no transparent pupils, no smearing, no pasted circles, no skin retouching, no movement of eyeglasses or head between cells. This is a clean photographic eye-pose atlas for an interactive portrait, not a collage or illustration sheet. Highest detail, consistent rigid registration of identical facial anatomy in every frame.
```
