/* WayToAI adaptation of Motion Prompt (MIT, Shohei Ohtaki).
   Localized names/meanings/asks come from the upstream catalog.
   Detailed translations are injected for the current route at build time. */
(function () {
  'use strict';
  var locale = document.documentElement.lang;
  var key = locale === 'zh-TW' ? 'zh-Hant' : locale === 'zh-CN' ? 'zh-Hans' : 'en';
  var catalog = window.MP_CATALOG;
  var detailNode = document.getElementById && document.getElementById('mp-detail-messages');
  var details = detailNode ? JSON.parse(detailNode.textContent) : {};
  var guideNode = document.getElementById && document.getElementById('mp-detail-guides');
  var guides = guideNode ? JSON.parse(guideNode.textContent) : {};
  var guideUiNode = document.getElementById && document.getElementById('mp-guide-ui');
  var guideUi = guideUiNode ? JSON.parse(guideUiNode.textContent) : {};
  if (!catalog.prepared) {
  catalog.packs.forEach(function (pack) {
    pack.title[locale] = pack.title[locale] || pack.title[key] || pack.title.en;
    pack.categories.forEach(function (category) { category[locale] = category[locale] || category[key] || category.en; });
  });
  var merged = { motion2: 'motion', camera2: 'camera', lp2: 'lp' };
  var groups = {}, groupForPack = {};
  catalog.groups = [];
  catalog.packs.forEach(function (pack) {
    var id = merged[pack.pack] || pack.pack;
    groupForPack[pack.pack] = id;
    if (!groups[id]) {
      groups[id] = { pack: id, title: pack.title, count: 0, categories: [] };
      catalog.groups.push(groups[id]);
    }
    var group = groups[id];
    group.count += pack.count;
    pack.categories.forEach(function (category) {
      if (!group.categories.some(function (item) { return item.slug === category.slug; })) group.categories.push(category);
    });
  });
  catalog.groupForPack = groupForPack;
  catalog.elements.forEach(function (element) {
    if (element.renderer !== 'dom') {
      element.width = /^(camera|camera2)$/.test(element.pack) ? 640 : 576;
      element.height = /^(camera|camera2)$/.test(element.pack) ? 360 : 324;
    }
    element.group = groupForPack[element.pack];
    element.ref = element.pack + '--' + element.slug;
    element.codeUrl = element.codeUrl || '/motion-prompt/code/' + element.ref + '.txt';
    // Display provenance independently of the component-specific prompt contract.
    var lucian = element.pack === 'web-motion';
    element.provenance = element.source ? {
      repo: element.source.repo, url: element.source.url,
      license: element.license, licenseUrl: element.licenseUrl
    } : element.originalStudy ? {
      repo: 'WayToAI', url: element.codeUrl, reference: element.originalStudy.reference,
      license: element.license, licenseUrl: element.licenseUrl
    } : {
      repo: lucian ? 'Seokwoooo/lucian-uxui-prompt' : 'showheyohtaki/motion-prompt',
      url: lucian ? 'https://github.com/Seokwoooo/lucian-uxui-prompt/tree/7e339faa1cc5e87496cb7ce556a5b22aadbe76f8' : 'https://github.com/showheyohtaki/motion-prompt/tree/7819d3879eb7d5a1475c11c001bedffb5cab64af',
      license: lucian ? 'MIT © 2026 Seokwoooo' : 'MIT © 2026 Shohei Ohtaki',
      licenseUrl: lucian ? '/motion-prompt/lucian/LICENSE.txt' : '/motion-prompt/LICENSE.txt'
    };
    element.guide = guides[element.id];
    if (element.pack === 'photo' && element.id !== '108') element.appearanceNote = element.id === '097' ? guideUi.backlightingNote : guideUi.photoCharacterNote;
    ['name', 'meaning', 'ask', 'summary', 'spec', 'use'].forEach(function (field) {
      if (details[element.id] && details[element.id][field]) element[field][locale] = details[element.id][field];
      if (element[field]) element[field][locale] = element[field][locale] || element[field][key] || element[field].en;
    });
  });
  }
  // Prompt labels share the route language; identifiers, URLs and attribution stay intact.
  var promptLabels = {
    'zh-CN': { please: '请使用 ', spec: '动作规格：', demo: '动态示例：', code: '参考代码：', working: '完整 HTML/CSS/JavaScript 代码：', helper: '公共辅助代码：', character: '人物图片：', characterHelper: '人物辅助代码：', environment: '动漫环境辅助代码：', sky: '天空图片：', buildings: '建筑与挺拔树木：由环境辅助代码中的 Canvas 示意图形绘制。', frame: '画面：640×360（16:9）', characterAsk: '使用展示页提供的六视角人物，按镜头方向切换最接近的视角。', adapt: '保留参考动作的节奏与缓动参数，按我的需求调整文字、颜色和素材。', domAdapt: '保留交互、节奏与缓动，按项目调整颜色、文字和状态，并保留 MIT 署名。' },
    'zh-TW': { please: '請使用 ', spec: '動作規格：', demo: '動態範例：', code: '參考程式碼：', working: '完整 HTML/CSS/JavaScript 程式碼：', helper: '共用輔助程式碼：', character: '人物圖片：', characterHelper: '人物輔助程式碼：', environment: '動漫環境輔助程式碼：', sky: '天空圖片：', buildings: '建築與挺拔樹木：由環境輔助程式碼中的 Canvas 示意圖形繪製。', frame: '畫面：640×360（16:9）', characterAsk: '使用展示頁提供的六視角人物，依鏡頭方向切換最接近的視角。', adapt: '保留參考動作的節奏與緩動參數，依我的需求調整文字、顏色和素材。', domAdapt: '保留互動、節奏與緩動，依專案調整顏色、文字和狀態，並保留 MIT 署名。' },
    en: { please: 'Please use ', spec: 'Motion specification:', demo: 'Demo: ', code: 'Reference code: ', working: 'Working HTML/CSS/JavaScript: ', helper: 'Shared helper: ', character: 'Character image: ', characterHelper: 'Character helper: ', environment: 'Anime environment: ', sky: 'Sky image: ', buildings: 'Buildings and upright trees: schematic Canvas shapes in the environment helper.', frame: 'Frame: 640×360 (16:9)', characterAsk: 'Use the supplied six-view character in this demo; select the nearest view from the camera angle.', adapt: 'Keep the reference timing and easing; adapt text, colors and assets to my project.', domAdapt: 'Preserve the interaction and easing, adapt the colors, text and state to my project. Keep the MIT attribution.' }
  };
  window.MP_PROMPT = function (element, packTitle, lang) {
    var labels = promptLabels[lang] || promptLabels.en;
    var base = location.origin + '/motion-prompt/';
    var demo = location.origin + location.pathname + '#' + element.ref;
    if (element.originalStudy) {
      var originalLabels = {
        'zh-CN': ['原生 Canvas 2D；运行时无需依赖。保留原生键盘控制、暂停及减少动态。', '灵感参考：', '实现版本（SHA-256）：'],
        'zh-TW': ['原生 Canvas 2D；執行時無需依賴。保留原生鍵盤控制、暫停及減少動態。', '靈感參考：', '實作版本（SHA-256）：'],
        en: ['Use native Canvas 2D with no runtime dependencies. Keep native keyboard controls, pause and reduced motion.', 'Inspiration: ', 'Implementation SHA-256: ']
      }[lang] || [];
      return [element.ask[lang], originalLabels[0], '', labels.spec, element.spec[lang].map(function (step) { return '- ' + step; }).join('\n'), '',
        labels.demo + demo, labels.code + location.origin + element.codeUrl, originalLabels[1] + element.originalStudy.reference,
        originalLabels[2] + element.originalStudy.version, element.license, location.origin + element.licenseUrl].join('\n');
    }
    if (element.source) {
      var cn = lang === 'zh-CN', tw = lang === 'zh-TW';
      var inspect = cn ? '先检查目标项目的框架、样式、主题和现有组件，再适配此示例。保留交互、键盘操作、减少动态支持及许可证。' : tw ? '先檢查目標專案的框架、樣式、主題和現有元件，再適配此範例。保留互動、鍵盤操作、減少動態支援及授權。' : 'Inspect the target framework, styling, theme and existing components first, then adapt this example. Preserve interaction, keyboard access, reduced motion and licenses.';
      return [element.ask[lang], '', inspect, '', labels.spec, element.spec[lang].map(function (s) { return '- ' + s; }).join('\n'), '',
        (cn ? '安装依赖：' : tw ? '安裝依賴：' : 'Install dependencies:'), element.install,
        (cn ? '示例用法（完整状态逻辑见参考代码）：' : tw ? '範例用法（完整狀態邏輯見參考程式碼）：' : 'Usage (complete state logic in reference files):'), element.usage,
        '', labels.demo + demo, labels.code + location.origin + element.codeUrl,
        (cn ? '来源：' : tw ? '來源：' : 'Source: ') + element.source.repo + '\n' + element.source.url,
        (cn ? '固定版本：' : tw ? '固定版本：' : 'Pinned commit: ') + element.source.upstreamRef,
        element.attribution + ' · ' + element.license, location.origin + element.licenseUrl,
        cn ? '演示使用本地预览宿主与样式；集成时使用参考代码内的完整文件，勿把预览 iframe 当作产品组件。' : tw ? '示範使用本地預覽宿主與樣式；整合時使用參考程式碼內的完整檔案，勿把預覽 iframe 當作產品元件。' : 'The demo uses a local preview host and styles. Use the complete reference files for integration; the preview iframe is not the product component.'
      ].join('\n');
    }
    if (element.guide) return [element.guide.prompt, '', labels.demo + demo, labels.working + location.origin + element.codeUrl, 'MIT © 2026 Seokwoooo'].join('\n');
    var spec = element.spec[lang] || element.spec.en;
    var lines = [labels.please + element.name[lang] + (lang === 'en' ? '' : ' (' + element.name.en + ')') + ' — Motion Prompt', packTitle];
    // DOM descriptions may also be their full specification; copy that prose once.
    if (spec.indexOf(element.meaning[lang]) < 0) lines.push('', element.meaning[lang]);
    if (element.appearanceNote) lines.push('', element.appearanceNote);
    lines.push('', element.ask[lang], '', labels.spec,
      spec.map(function (line) { return '- ' + line; }).join('\n'), '',
      labels.demo + demo,
      (element.renderer === 'dom' ? labels.working : labels.code) + location.origin + element.codeUrl);
    if (element.renderer === 'dom') lines.push('MIT © 2026 Seokwoooo', '', labels.domAdapt);
    else {
      lines.push(labels.helper + base + 'api/v1/kit/' + element.pack + '.js');
      if (element.pack === 'photo' && element.id !== '108') lines.push(labels.character + base + 'characters/young-man-six-views.webp', labels.characterHelper + base + 'assets/character.js');
      if (/^(camera|camera2)$/.test(element.pack)) lines.push('', labels.characterAsk,
        labels.character + base + 'characters/young-man-six-views.webp',
        labels.characterHelper + base + 'assets/character.js',
        labels.environment + base + 'assets/scene.js', labels.sky + base + 'scenes/anime-sky.webp',
        labels.buildings, labels.frame);
      lines.push('', labels.adapt);
    }
    return lines.join('\n');
  };
})();
