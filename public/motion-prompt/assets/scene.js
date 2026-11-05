/* Anime environment for the camera examples. Perspective/depth stay in the original packs. */
(function (g) {
  'use strict';
  var image = new Image(), loaded = false, cache = new Map();
  var requested = false;
  var skyReady = new Promise(function (resolve) {
    image.onload = function () { loaded = true; resolve(true); };
    image.onerror = function () { resolve(false); };
  });
  var ready = skyReady;
  function polygon(k, points, color) {
    k.fillStyle = color; k.beginPath();
    points.forEach(function (p, i) { if (i) k.lineTo(p[0], p[1]); else k.moveTo(p[0], p[1]); });
    k.closePath(); k.fill();
  }
  function backdrop(k, w, h, camera, options, project) {
    if (!requested) { requested = true; image.src = '/motion-prompt/scenes/anime-sky.webp'; }
    var o = options || {}, horizon = project(camera, camera.x, 0, camera.z + 10000).y;
    horizon = Math.max(-h * 4, Math.min(h * 4, horizon));
    k.save();
    var sky = k.createLinearGradient(0, -h, 0, h);
    sky.addColorStop(0, '#4285c3'); sky.addColorStop(.55, '#afd9e5'); sky.addColorStop(1, '#fff1d4');
    k.fillStyle = o.sky || sky; k.fillRect(-w * 4, -h * 5, w * 8, h * 10);
    if (loaded && !o.sky) {
      var sourceW = image.naturalWidth || 2172, sourceH = image.naturalHeight || 724;
      var sourceCrop = o.mountains === false ? sourceH * .76 : sourceH;
      var dh = h * 1.15, dw = Math.max(w * 1.5, dh * sourceW / sourceCrop);
      var shift = Math.sin(camera.yaw || 0) * w * .25;
      k.drawImage(image, 0, 0, sourceW, sourceCrop, -dw / 2 + shift, horizon - dh + 3, dw, dh);
    }
    if (o.grid !== false) {
      var ground = k.createLinearGradient(0, horizon, 0, h * 1.8);
      ground.addColorStop(0, '#e8e3d6'); ground.addColorStop(.55, '#e5d8c3'); ground.addColorStop(1, '#cbbb9f');
      k.fillStyle = ground; k.fillRect(-w * 4, horizon, w * 8, h * 6);
      k.strokeStyle = 'rgba(127,113,94,.3)'; k.lineWidth = .8;
      var z0 = Math.floor(camera.z / 3) * 3, x0 = Math.floor(camera.x / 3) * 3;
      function line(a, b) {
        var p = project(camera, a[0], 0, a[1]), q = project(camera, b[0], 0, b[1]);
        if (p.z < .25 || q.z < .25) return;
        k.moveTo(p.x, p.y); k.lineTo(q.x, q.y);
      }
      k.beginPath();
      for (var z = z0 + 3; z < z0 + 100; z += 3) line([x0 - 80, z], [x0 + 80, z]);
      for (var x = x0 - 60; x <= x0 + 60; x += 3) line([x, z0 + 3], [x, z0 + 100]);
      k.stroke();
      // Broad inlaid plaza bands emphasize dolly/parallax without a technical wire grid.
      [12, 30, 54].forEach(function (offset) {
        var z = Math.floor(camera.z / 60) * 60 + offset;
        if (z - camera.z < 1) z += 60;
        var points = [[x0-80,z],[x0+80,z],[x0+80,z+.5],[x0-80,z+.5]].map(function (p) { var q=project(camera,p[0],0,p[1]);return [q.x,q.y]; });
        polygon(k, points, 'rgba(255,248,227,.45)');
      });
    }
    k.restore();
  }
  function sprite(k, key, width, height, paint) {
    var canvas = cache.get(key);
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.width = Math.ceil(width * 64); canvas.height = Math.ceil(height * 64);
      var c = canvas.getContext('2d');
      c.translate(canvas.width / 2, canvas.height); c.scale(64, -64);
      paint(c); cache.set(key, canvas);
    }
    k.save(); k.scale(1, -1); k.drawImage(canvas, -width/2, -height, width, height); k.restore();
    return true;
  }
  // Restrained upright street trees: a vertical trunk and narrow, tapered crown.
  function tree(k, scale, h, variant) {
    var width = h * .44;
    return sprite(k, 'tree:'+h, width, h, function (c) {
      c.fillStyle = '#9a9482'; c.fillRect(-h*.023,0,h*.046,h*.68);
      polygon(c, [[0,h],[-h*.12,h*.86],[-h*.2,h*.57],[-h*.17,h*.36],[0,h*.3],[h*.17,h*.36],[h*.2,h*.57],[h*.12,h*.86]], '#9eae92');
      polygon(c, [[0,h],[0,h*.3],[h*.17,h*.36],[h*.2,h*.57],[h*.12,h*.86]], '#8f9f86');
      c.strokeStyle = '#aebba1'; c.lineWidth = h*.012;
      c.beginPath(); c.moveTo(-h*.07,h*.48); c.lineTo(-h*.1,h*.65); c.lineTo(-h*.04,h*.84); c.stroke();
    });
  }
  // Simple flat-roof blocks provide depth and parallax cues without decorative detail.
  function building(k, scale, w, h, variant) {
    return sprite(k, 'building:'+w+':'+h, w*1.2, h+.15, function (c) {
      var left=-w/2, side=w*.12;
      c.fillStyle='#dedfd6'; c.fillRect(left,0,w,h);
      polygon(c, [[w/2,0],[w/2+side,.12],[w/2+side,h+.1],[w/2,h]], '#bfc8c1');
      polygon(c, [[left,h],[w/2,h],[w/2+side,h+.1],[left+side,h+.1]], '#ecebe1');
      var rows=4, cols=3, gap=w/(cols+1), floor=h/(rows+1);
      c.fillStyle='#b1c4c7';
      for(var row=1;row<=rows;row++)for(var col=1;col<=cols;col++){
        c.fillRect(left+gap*col-gap*.2,floor*row,gap*.4,floor*.38);
      }
    });
  }
  var hudWords = [
    ['窓まで','距窗口','距視窗','Window'], ['通過','已穿过','已穿過','Passed'],
    ['静か','安静','安靜','Quiet'], ['大音量','高音量','高音量','Loud'],
    ['HANDHELD','手持','手持'], ['STEADICAM','稳定器','穩定器'],
    ['FOLLOW','跟随','跟隨'], ['LOCKED','固定','固定'], ['FREEZE','定格','定格'],
    ['NO CUT','连续拍摄','連續拍攝'], ['CUTAWAY','切出镜头','切出鏡頭'],
    ['INSERT','插入镜头','插入鏡頭'], ['SHOT','镜头','鏡頭'],
    ['TAKE','拍摄','拍攝'], ['MORPH','变形','變形'], ['SCENE','场景','場景'],
    ['BULLET','子弹时间','子彈時間'], ['DAY','天数','天數'],
    ['WIDE','全景','全景'], ['ECU','大特写','大特寫'], ['CU','特写','特寫'],
    ['POV','主观视角','主觀視角'], ['OTS','过肩','過肩']
  ];
  function hud(value) {
    if (!value) return value;
    var lang = document.documentElement && document.documentElement.lang || 'en';
    var english = /^en/.test(lang), column = lang === 'zh-TW' ? 2 : 1;
    hudWords.forEach(function (word) {
      if (english && !word[3]) return;
      value = value.split(word[0]).join(english ? word[3] : word[column]);
    });
    return value;
  }
  g.MP_SCENE = { ready: ready, hud: hud, backdrop: backdrop, tree: tree, building: building };
})(window);
