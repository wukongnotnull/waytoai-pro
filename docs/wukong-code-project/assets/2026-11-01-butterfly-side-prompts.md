# 蝴蝶侧身停栖素材

工具：内置 image_gen，透明侧身派生；未使用 CLI fallback。
参考：/Users/wukong/Downloads/蓝紫轻漫画蝴蝶.png。
项目输出：public/images/portrait/butterfly-side.webp，320×320 透明 WebP，cwebp -q 87 -resize 320 320 -metadata none。
足部主接触点按生成图约 78% / 92% 校准；CSS 围绕该点以 .86 比例显示，保证触点不随轻微停栖呼吸变形移动。

## 提示词

Use case: identity-preserve / precise-object-edit. Input image is the design and art-style reference for ONE blue-lavender butterfly. Create the SAME butterfly as a true SIDE-PROFILE PERCHED sprite, facing RIGHT. Its paired wings are folded together upright over the back, seen as a mostly single layered side silhouette, NOT front-facing symmetrical spread wings. Keep the delicate blue-violet outer edges, pearly pale lavender and cream wing panels, fine veins, scalloped borders and elegant little lower-wing tails of the reference, in the same light-comic hand-painted illustration style. Show a slim horizontal-to-slightly-diagonal furry body, small side-view head at the right, antennae curving gently forward/up and thin little legs beneath the body naturally gripping an IMPLIED horizontal edge. There must be no actual edge, letter, branch, flower, shadow floor, background or text in the image; isolate the entire butterfly on true transparency. Square composition, full butterfly including antennae and feet visible, wings rising into the upper half, feet near x=55%, y=82% of the square so it can stand on a letter. Natural quiet resting pose, folded wings, anatomically plausible, not a flat compressed frontal butterfly. Preserve the recognizable blue-purple visual identity. One butterfly only, no collage, no duplicate views.

生成器实际接触点与初始提示位置不同，因此消费侧按实际足部校准，未用其他图像编辑工具修改生成内容。
