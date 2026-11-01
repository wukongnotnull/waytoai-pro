# Anime camera environment assets

Project assets generated with the built-in imagegen tool:

- `public/motion-prompt/scenes/anime-sky.png`: opaque panoramic sky and mountains.
- `public/motion-prompt/scenes/anime-props.png`: original-alpha atlas with three buildings and three trees. Buildings occupy the upper 56% of the actual sheet. Source rectangles are trimmed once by alpha at load time; the image itself is unmodified.

The owner-provided character sheet was the style reference for both; the sky was an additional color/style reference for the prop atlas. These custom assets are separate from the upstream Motion Prompt code's MIT license.

Sky prompt:

> Create one landscape environment backdrop asset for a camera-motion demo, visually matching the clean contemporary anime illustration rendering of the supplied character turnaround. The reference is STYLE ONLY; do not include any people. Wide panoramic sky painting, airy cobalt to pale cyan blue sky, beautiful soft white cumulus clouds with cool lavender cel shadows, distant blue-green wooded mountains along the LOW bottom fifth, warm clear late-afternoon sunshine. A polished hand-painted anime film background with delicate linework and layered atmospheric perspective, realistic proportions but simplified clean color shapes, harmonious with white T-shirt/black trousers anime character. Composition: sky fills upper 80%, distant low mountain ridge fills lower 20%, lowest edge near-flat atmospheric horizon. No ground, no buildings, no street, no foreground trees, no people, no logos, no text, no frame. This will be a very distant sky layer behind a separate 3D projected urban plaza, so keep the center unobstructed, mountains modest, and cloud shapes varied across a wide panorama. Finished opaque landscape illustration, not a mockup.

Prop atlas prompt:

> Create a production-ready TRANSPARENT sprite atlas for a contemporary hand-painted anime urban plaza, matching the supplied anime male character and the scenic anime sky painting. Six SEPARATE cutout environment assets arranged in a strict THREE COLUMNS by TWO ROWS grid with generous transparent gutters, each entirely contained in its own equal-size cell. NO people, NO sky/background, NO captions, NO ground or cast shadows. Top row, left to right: (1) warm cream five-storey neighborhood apartment building with an unmistakable terracotta pitched tiled roof, narrow balconies, flower boxes, glass windows, detailed pale brickwork and a green striped storefront awning; (2) a pastel sage four-storey corner bookstore/cafe building with a blue-green mansard roof, bay windows, decorative cornice, small wrought-iron balconies, wooden shopfront and an ochre awning, no text; (3) a warm peach six-storey residential building with varied stepped roof terraces, rooftop plants, articulated balconies and a ground-floor shop, no text. All buildings upright, mostly frontal with a subtle visible right side, consistent eye-level game-sprite perspective, full roof and base visible. Bottom row, left to right: (1) a mature spreading deciduous street tree with an irregular asymmetrical leafy canopy, visible organic brown trunk and forks, rich olive greens, sunlit yellow-green leaves and darker cool green shadow clusters; (2) a tall slender ginkgo street tree with distinctive broad fan-shaped crown and golden-green foliage; (3) an elegant compact ornamental maple with a slightly leaning forked trunk, airy irregular crown, fresh varied green leaves. Entire root/base visible, no planter or terrain. Buildings occupy approximately the same height within their cells, trees likewise fill their cells. High-quality clean anime environment illustration with fine contour lines, carefully painted cel shading and textured foliage, visually DISTINCT from simple rectangular towers and circular blob trees. Actual alpha transparency outside all six isolated assets, no checkerboard pattern.

`assets/scene.js` draws these as distant panorama and world-positioned sprites, preserving original camera projection/depth sorting. Ground paving is drawn in projected world coordinates. If images fail, the code-drawn anime palette is retained. The two camera packs use a 640×360 frame; F0 is adapted to 440 for the taller composition. Original technical specifications remain labeled as original; display dimensions and named reference-code headers describe the current frame.

## 简洁示意版（当前使用）

建筑与树木改用`assets/scene.js`中的Canvas绘制：平顶体块、三列四行窗格、低对比侧面；直立树干和窄长树冠。保留动漫天空与人物素材。上文道具atlas保留为历史素材，不再加载。

WebP加载版本：人物 `young-man-six-views.webp` 使用 `cwebp -lossless -exact -m 6`，RGBA逐像素一致；天空 `anime-sky.webp` 使用 `cwebp -q 82 -m 6`。尺寸保持原样，PNG仅作为源素材保留。
