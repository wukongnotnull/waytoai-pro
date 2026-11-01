# 自然嘟嘴哼唱素材

生成方式：内置 image_gen，identity-preserve 编辑。参考：public/images/portrait/comic-singing-closed.webp。
项目输出：public/images/portrait/comic-singing-pucker.webp，1254×1254 透明 WebP，cwebp -q 88 -resize 1254 1254 -metadata none。
运行时使用一张纹理作连续局部变形，独立驱动嘴、眼睛和脸颊，避免逐音节混合两张嘴型造成重影。

## 提示词

Use case: identity-preserve. Edit target: supplied smiling portrait, pixel-registered animation texture. Change only the facial expression into joyful PUCKERED-LIP HUMMING: lips softly pushed forward and rounded into a SMALL relaxed 'oo' shape, tiny dark rounded opening at most, NO teeth, NO wide open mouth, NO grin-stretched mouth. This is gentle natural humming/whistling-like singing, not a kiss aimed at the viewer, not a duck face. Keep a warm happy twinkle in the eyes, slightly raised smiling cheeks, relaxed smiling brows; expressive but tasteful and believable. Keep the exact person, head position, forward-facing pose, scale, eye/nose/glasses positions, glasses frames, hairstyle, ears, face contour, neck, white shirt, original light-comic illustration style and square composition. No movement of head, no zoom, no tilt. Preserve transparent background. No text, no music notes, no butterfly, no props. One portrait only. Precise registration matters: all features other than the small puckered lips must stay aligned with the input for seamless WebGL animation.
