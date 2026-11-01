/* WayToAI adaptation of Motion Prompt (MIT, Shohei Ohtaki).
   Localized names/meanings/asks come from the upstream catalog.
   Original detailed specifications remain in English. */
(function () {
  'use strict';
  var locale = document.documentElement.lang;
  var key = locale === 'zh-TW' ? 'zh-Hant' : locale === 'zh-CN' ? 'zh-Hans' : 'en';
  var catalog = window.MP_CATALOG;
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
    element.codeUrl = '/motion-prompt/code/' + element.ref + '.txt';
    ['name', 'meaning', 'ask', 'summary', 'spec', 'use'].forEach(function (field) {
      if (element[field]) element[field][locale] = element[field][locale] || element[field][key] || element[field].en;
    });
  });
  window.MP_PROMPT = function (element, packTitle, lang) {
    if (element.renderer === 'dom') {
      return [element.ask[lang], element.name.en + ' / ' + packTitle,
        '', element.meaning[lang], '',
        'Demo: ' + location.origin + location.pathname + '#' + element.ref,
        'Working HTML/CSS/JS: ' + location.origin + element.codeUrl,
        'MIT © 2026 Seokwoooo',
        lang === 'en' ? 'Preserve the interaction and easing, adapt the colors, text and state to my project. Keep the MIT attribution.' : '保留交互、节奏与缓动，按项目调整颜色、文字和状态，并保留 MIT 署名。'
      ].join('\n');
    }
    var english = lang === 'en';
    var base = location.origin + '/motion-prompt/';
    var demo = location.origin + location.pathname + '#' + element.ref;
    var character = /^(camera|camera2)$/.test(element.pack) ? (english ? 'Use the supplied six-view character in this demo; select the nearest view from the camera angle. ' : lang === 'zh-TW' ? '使用展示頁提供的六視角人物，依鏡頭方向切換最接近的視角。' : '使用展示页提供的六视角人物，按镜头方向切换最接近的视角。') + '\nCharacter image: ' + base + 'characters/young-man-six-views.webp\nCharacter helper: ' + base + 'assets/character.js\nAnime environment: ' + base + 'assets/scene.js\nSky image: ' + base + 'scenes/anime-sky.webp\nBuildings and upright trees: schematic Canvas shapes in the environment helper.\nFrame: 640×360 (16:9)' : '';
    return [
      (english ? 'Please use ' : lang === 'zh-TW' ? '請使用 ' : '请使用 ') + element.name[lang] + ' (' + element.name.en + ') — Motion Prompt',
      packTitle, '', element.meaning[lang], '', element.ask[lang], '',
      'Original specification (English):',
      element.spec.en.map(function (line) { return '- ' + line; }).join('\n'), '',
      'Demo: ' + demo,
      'Reference code: ' + location.origin + element.codeUrl,
      'Shared helper: ' + base + 'api/v1/kit/' + element.pack + '.js', '', character, '',
      english ? 'Keep the reference timing and easing; adapt text, colors and assets to my project.' : lang === 'zh-TW' ? '保留參考動作的節奏與緩動參數，依我的需求調整文字、顏色和素材。' : '保留参考动作的节奏与缓动参数，按我的需求调整文字、颜色和素材。'
    ].join('\n');
  };
})();
