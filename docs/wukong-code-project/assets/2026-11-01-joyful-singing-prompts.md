# 欢快唱歌表情素材

生成方式：内置 image_gen 工具，identity-preserve 编辑；未使用 CLI/API fallback。
输入：public/images/portrait/portrait-comic.webp。
项目资产：public/images/portrait/comic-singing-open.webp、public/images/portrait/comic-singing-closed.webp。
输出均保留透明度，使用 cwebp -q 86 -resize 1254 1254 -metadata none 转换为与原头像同尺寸的 WebP；运行时只混合脸部区域，头发、衣服和头像轮廓沿用原图。

## 张口帧提示词

Use case: identity-preserve. Edit target: the supplied portrait. Asset type: pixel-registered facial expression texture for a WebGL avatar. Produce ONE square portrait in the EXACT framing, head position, scale, forward-facing camera, eye and glasses positions, hairstyle, clothes, identity and light comic-rendered style of the input. Change ONLY the facial expression to HAPPY SINGING: a clearly joyful relaxed smile, raised cheeks, smiling softly narrowed eyes and relaxed brows, mouth naturally OPEN mid-song showing a little upper teeth and dark mouth interior. He is enjoying humming a happy tune; not surprised, not laughing loudly, not yelling. The joyful expression must be legible at small avatar size. Keep the nose, ears, glasses rims, head silhouette and neck as stationary as possible, no head tilt and no gaze change. Preserve the original transparent cutout. No text, no music notes, no butterfly, no props, no layout changes. Exact same single-person composition as reference; no collage. This is an animation expression frame, so alignment with the original matters more than embellishment.

## 收口帧提示词

输入为已生成的张口帧。

Use case: identity-preserve. Edit target: the supplied HAPPY SINGING portrait, a pixel-registered animation frame. Change ONLY the mouth from the open singing vowel into a smaller, almost closed cheerful smiling mouth, as if humming between syllables: lips gently together, corners raised in a warm smile, NO dark open mouth cavity, no teeth necessary. Keep the smiling cheeks and smiling eyes and happy brows EXACTLY unchanged. Keep exact original head and facial feature positions, eyes, nose, glasses, hairstyle, ears, face outline, neck, white shirt, identity, lighting, style and same square framing. No head movement, no expression loss: he must still look visibly HAPPY, not neutral. Preserve the transparent background. ONE portrait, no text, no notes or props. This second frame will crossfade with the supplied open-mouth frame, so preserve all non-mouth pixels and registration as precisely as possible.
