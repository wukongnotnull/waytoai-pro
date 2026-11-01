# Six-view scene character

`young-man-six-views.png` is a custom site asset based on the owner-provided 青年男性六视角角色转面图.png. The character illustration is separate from the original Motion Prompt code's MIT license. Do not describe the image itself as an upstream MIT asset.

The built-in imagegen tool extracted the white backdrop into real alpha transparency. Final prompt:

> Use case: background-extraction. Edit target: the supplied six-view turnaround sheet. Remove ONLY the white background and floor shadows, output real alpha transparency. Preserve all six complete male figures, their exact left-to-right order (front, left three-quarter, left profile, back, right profile, right three-quarter), identity, glasses, short black hair, white T-shirt, black trousers, white shoes, original illustration style, proportions and standing poses. Keep a single horizontal row with all heads and shoes fully visible, no added labels, no new views, no extra objects. Leave transparent space between figures so each can be used as a sprite. Project asset: character turnaround sprite sheet for existing camera-motion Canvas demos.

The original alpha is retained. `assets/character.js` selects source rectangles at draw time, uses a 1.79-meter height and ground-level anchor in the existing Y-up scene, and chooses the nearest of six camera-relative views. The supplied sheet is a static turnaround; camera movement, actor translation/jump timing and slight walking bob are retained, but limb articulation remains the supplied standing pose. Loading failures preserve the upstream vector figure. Both camera packs and optional downloadable kits share this layer; asset loading refreshes paused canvases too.

WebP加载版本：人物 `young-man-six-views.webp` 使用 `cwebp -lossless -exact -m 6`，RGBA逐像素一致；天空 `anime-sky.webp` 使用 `cwebp -q 82 -m 6`。尺寸保持原样，PNG仅作为源素材保留。
