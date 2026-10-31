# Registered eye layers

本次按用户明确授权制作独立虹膜、眼白底图及眼皮遮罩，并接入首页。生成使用内置 `image_gen`，没有使用 API/CLI 后备模式。

## 最终文件

- `public/images/portrait/eye-iris.webp`：320×80 RGBA，两格 160×80，完整虹膜透明层。
- `public/images/portrait/eye-sclera.webp`：320×80 RGB，原虹膜位置的干净眼白底图。其余原眼白保留原图像素。
- `public/images/portrait/eye-aperture.webp`：320×80 遮罩。白色是眼睛开口；黑色保护原图眼皮、双眼皮、眼角、眼镜和皮肤。合成的顶层原图使用其反相遮挡。
- `aperture.svg`：沿四倍放大原图标定的可编辑三次曲线路径；不由生成模型重画眼皮。
- `iris-generated.png` / `sclera-texture.png`：选用的内置图像生成原始结果。早期产生圆形残影的整脸眼白修订未选用。
- `src/components/portrait/eye-layer-calibration.json`：原图中心、虹膜尺寸与 32 个方向的共同安全位移。

原图为 `public/images/portrait/portrait-comic.webp`（1254×1254）。虹膜中心标定为 (508,546)、(716,545)，半径 16.5 原图像素。可见纹理使用原图，生成纹理只修补眼皮后方的缺失部分。包装时做 alpha matting 去掉切边白晕；眼白纹理按原图两侧眼白的平滑颜色剖面校准。遮罩范围外不参与任何眼部合成。

## 重建与验证

```sh
python3 scripts/build_eye_layers.py
PYTHONDONTWRITEBYTECODE=1 python3 scripts/test_eye_layers.py
npm test -- --maxWorkers=2
npm run test:i18n-dist
```

位移只改变虹膜层的位置，不改变其尺寸、透明轮廓、眼皮或双眼皮。用户已明确允许固定眼皮造成正常遮挡变化，因此可见黑白比例会随视线变化；不再沿用此前 ±2% 的恒定可见面积限制。素材测试改为保护虹膜 alpha 与眼皮遮罩的像素几何，并验证整个移动范围内虹膜仍有至少 75% 的正视可见面积，避免极端裁切或消失。

## 当前跟随范围

鼠标距离响应采用 tanh(距离×6)，保留平滑缓动。横向极限为 ±12、纵向为 ±4 原图像素，方向连续插值。上下跟随比原恒定面积方案明显，眼皮、双眼皮和眼珠实际尺寸均不变；眼珠向上看时会被原上眼皮正常遮住一部分。纯水平不再加入纵向补偿。

## 最终使用的生成提示词

输入参考图均为上述原头像。

### 透明虹膜（transparent_background=true）

Use case: background-extraction / precise-object-edit. Production asset for the supplied exact man's interactive portrait. Make ONE transparent PNG asset containing TWO complete circular irises/pupils ONLY, matching the original photograph's very dark brown irises, realistic subtle radial pigment and same tiny coherent catchlights. Left iris belongs to screen-left eye; right iris belongs to screen-right eye. Restore the small iris portions hidden behind lids as continuous dark-brown iris texture. Both are full circles viewed straight-on, not tilted, not elliptical. Equal diameter, horizontal arrangement, centres exactly at 25% and 75% of canvas width, vertically 50%. Circle diameter exactly 30% of canvas width; landscape 2:1 canvas. Outside both discs fully transparent alpha; no white sclera ring, no eyelid, no eyebrow, no eyelashes, no skin, no glasses, no labels, no shadows outside circles. Keep dark iris-to-pupil ratio of reference (small dark pupil within dark brown iris). This is calibrated game texture extraction/reconstruction, not a new face or eye illustration. Avoid enlarged black pupil, bright orange irises, excessive highlights.

### 无圆形残影的眼白材质（transparent_background=false）

Technical texture generation. Reference image supplies ONLY sclera colour, not composition. Generate a WIDE 4:1 texture atlas with TWO equal rectangular seamless swatches side by side. These are TEXTURE SWATCHES OF SCLERA MATERIAL, NOT portraits of eyes. Every pixel is natural softly shaded off-white pinkish human sclera tissue, subtle tiny capillaries, smooth gentle grey shadow along upper edge, slightly pink warmer lateral edges. Left half for the reference man's left eye, right half for his right eye. No eye shapes, no eyelids, no skin, no glasses, no iris, no pupil, NO CIRCLES OR ROUND FEATURES of any kind, NO disk/contact lens/cloudy cataract/round shadow, NO catchlights, NO white dots, no lines separating the halves, no borders, no text. Avoid pure glaring white; use the reference's dim grey-pink ivory eye whites. Uniform continuous sclera across the entire rectangle. This is a compositing clean background to be clipped by a separate exact eyelid mask, not an illustration of eyeballs.
