# 眼神素材

`eye-poses-source.webp` 由内置 `image_gen` 根据本仓库 `public/images/portrait/portrait-comic.webp` 生成，并以 quality=98 WebP 保存。1254×1254，3×3 姿态按屏幕方向排列：左上、上、右上 / 左、正前方、右 / 左下、下、右下。未使用参考网站的人物、图集或程序代码。

`python3 scripts/build-eye-atlas.py` 将眼角位置配准、匹配周边肤色，并输出 `public/images/portrait/gaze-atlas.webp`：960×240，无损 WebP。每格 320×80，左右各一张 160×80 眼部贴片。正前方格直接取原头像像素；运行时正前方也直接使用原图。`scripts/test_eye_atlas.py` 校验布局和中心贴片一致性。

运行时选择一个完整姿态，替换眼部区域；不擦除旧虹膜，不移动瞳孔副本，也不在方向姿态间持续混合。眨眼沿用独立闭眼纹理。

生成时使用的完整提示：

```text
Create a precision game animation SPRITE ATLAS using ONLY the EYES of the supplied portrait as the edit target. Output a square image with an exact 3-column by 3-row grid of 9 equally sized square cells, no gaps, no borders, no labels, no text. Each square cell is the EXACT SAME tightly framed close-up of this man's two eyes, silver clear eyeglass frames, eyebrows and nose bridge. Both eyes must be visible in every cell, at EXACTLY the same pixel positions, scale and eye shape across all cells. Fill each cell edge to edge with the same facial closeup, with a little forehead at top, nose at bottom, eyes horizontally centered at 50% cell height, left iris base center at 28% cell width and right iris base center at 72% cell width. Preserve identity, original medium and skin color, eyebrows, eyelids and glasses shape. Change ONLY iris/pupil gaze direction. Pupil directions in image/screen coordinates, in strict reading order: top-left cell BOTH eyes look toward the UPPER LEFT of the image; top-middle BOTH look UP; top-right BOTH UPPER RIGHT; middle-left BOTH LEFT; middle-middle BOTH STRAIGHT AT VIEWER; middle-right BOTH RIGHT; bottom-left BOTH LOWER LEFT; bottom-middle BOTH DOWN; bottom-right BOTH LOWER RIGHT. All eyes open naturally. Make glances clear but anatomically believable. Each eye has exactly ONE crisp round dark-brown iris/pupil, with natural sclera, original eyelid occlusion and one coherent highlight. Absolutely no ghosts, no duplicate iris outlines, no milky halo, no transparent pupils, no smearing, no pasted circles, no skin retouching, no movement of eyeglasses or head between cells. This is a clean photographic eye-pose atlas for an interactive portrait, not a collage or illustration sheet. Highest detail, consistent rigid registration of identical facial anatomy in every frame.
```


## 降低侧视露白

修订时继续使用内置 `image_gen`，输入原九姿态和原头像。按原图缩小注视幅度并校准虹膜比例；右眼开口重新配准为横向比例 .86。`right-eye-look-left.webp` 是在注册完成的右眼左视贴片上单独生成的自然侧视修订，160×80 无损 WebP，由打包脚本覆盖对应格。它保留原眼角/眼镜裁切，减小虹膜偏移并减少右侧露白。

`scripts/test_eye_atlas.py` 在固定眼部采样区约束两侧水平注视的亮白像素面积不超过原图的 1.7 倍，同时继续校验正视贴片逐像素保持原样。此约束与实际 WebGL 放大检查一起使用。

九姿态修订提示：

```text
Edit target: Image 1, the registered 3x3 eye-pose sprite atlas. Image 2 is the original portrait, an anatomy/identity reference. Fix ONLY the unnatural excess of visible white sclera and undersized irises in Image 1. Keep the EXACT 3x3 equally sized square cell layout, framing, registration of eye corners, glasses, brows, nose and skin in ALL cells. Keep square 1254x1254 composition. Do not move or resize the head or eye openings between frames. Make the dark brown iris diameter about 40 to 43 percent of each eye's horizontal inner-corner-to-outer-corner width, matching Image 2: the atlas's left-image iris is currently too small. Keep irises round and naturally occluded by upper and lower eyelids, NOT surrounded by a large full white ring. Reduce the SIDEWAYS and VERTICAL gaze excursions to SUBTLE relaxed glances: iris centres should shift only about 8 to 12 percent of eye-opening width from a forward gaze, rather than rolling into the eye corners. Exposed sclera should look modest and natural, with no broad glaring white wedges, no startled look, no oversize white eyes. Do not widen the eye opening. If needed let the upper lids relax slightly over the irises, as in the original portrait. Preserve clear single irises, pupils and coherent small catchlights, no ghosting or duplicates. Preserve these exact direction identities in screen coordinates: top row both eyes upper-left, up, upper-right; middle row left, straight at viewer, right; bottom row lower-left, down, lower-right. Both eyes look together, no cross-eyed poses. No text, no borders, no gutters. Change only the eye anatomy/gaze extent necessary to match the ORIGINAL portrait's natural proportions; preserve the existing exact consistent facial closeup in all 9 cells.
```

右眼左视局部修订提示：

```text
Precise edit of IMAGE 1 only: one eye closeup. Image 2 is the original man's portrait for natural eye proportions. Keep the EXACT rectangular crop, skin, eyelids, eye-opening shape, eyeglasses and all framing unchanged. The current side glance is too extreme with too much white on the right. Make this a RELAXED mild glance toward IMAGE LEFT, not a wide glaring side-eye: shift the brown iris/pupil toward the middle of the eye opening by roughly 8 percent of opening width (to IMAGE RIGHT from its current position) and slightly downward, and increase the brown iris diameter by about 20 percent so its full round diameter is about 44 percent of the horizontal eye-opening width. Upper/lower eyelids naturally occlude the iris. Preserve exactly one crisp dark-brown iris, pupil and catchlight. The iris must remain recognizably round, not a small squashed dot. Cut the visible bright sclera area by about half compared with Image 1 and retain natural soft eyelid shadows; avoid the large glaring white triangle currently on the right. Do not enlarge the eye opening or change the outer/inner eye corners. Preserve the original photo/portrait style and skin tones. No new reflections, ghosting, duplicates or retouching of anything outside the eyeball. Output the same 2:1 landscape crop with no text or border.
```

## 固定眼皮的微幅眼珠跟随

当前运行时仅采样 atlas 中央正视格的原图眼部，八方向素材保留为历史素材，不再随鼠标切换。`gaze.mjs` 在固定眼裂内部将正视纹理放大 1.65 倍，并通过连续 UV 位移轻移虹膜；原图 1254px 坐标下最大横移 3.2px、纵移 1.4px。眼裂以外始终保留原图，眨眼仍由独立 blink shader 处理。固定眼裂内的虹膜可见面积大于眼白；`gaze.test.js` 覆盖极限方向的面积比例和连续微幅位移，`index.test.js` 覆盖静止鼠标保持、离开恢复及表情期间的眼珠跟随。本轮无新增或重新生成图片。
