/* Six-view character supplied by the site owner; transparent extraction via imagegen.
   The image is a separate custom asset, not covered by the upstream code's MIT license. */
(function (g) {
  'use strict';
  var image = new Image(), loaded = false;
  var requested = false;
  function ensureImage() {
    if (!requested) { requested = true; image.src = '/motion-prompt/characters/young-man-six-views.webp'; }
  }
  // Front, left three-quarter, left profile, back, right profile, right three-quarter.
  // Rectangles retain full hair and shoes; all share the same ground baseline.
  var views = [[8,40,288,942], [302,40,272,942], [574,40,172,942], [758,40,290,942], [1058,40,170,942], [1236,40,288,942]];
  var angles = [0, Math.PI / 4, Math.PI / 2, Math.PI, -Math.PI / 2, -Math.PI / 4];
  function viewAt(angle) {
    var best = 0, distance = Infinity;
    angles.forEach(function (a, i) {
      var d = Math.abs(Math.atan2(Math.sin(angle - a), Math.cos(angle - a)));
      if (d < distance) { best = i; distance = d; }
    });
    return best;
  }
  var ready = new Promise(function (resolve) {
    image.onload = function () { loaded = true; resolve(true); };
    image.onerror = function () { resolve(false); };
  });
  function draw(ctx, scale, options) {
    ensureImage();
    if (!loaded) return false;
    var o = options || {}, rect = views[viewAt(o.viewAngle || 0)];
    var height = 1.79, width = height * rect[2] / rect[3];
    ctx.save();
    // Existing scene sprites use meters with Y up; bitmap pixels use Y down.
    if (o.walk) ctx.translate(0, Math.abs(Math.sin(o.walk * 2)) * 0.018);
    ctx.scale(1, -1);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(image, rect[0], rect[1], rect[2], rect[3], -width / 2, -height, width, height);
    ctx.restore();
    return true;
  }
  var portraitMasks = {};
  function portrait(ctx, options) {
    ensureImage();
    if (!loaded) return false;
    var o = options, rect = views[0], amount = Math.max(0, Math.min(1, o.amount));
    var width = o.height * rect[2] / rect[3], left = o.x - width / 2;
    var key = o.shade + '/' + o.light, masks = portraitMasks[key];
    if (!masks) {
      masks = [o.shade, o.light].map(function (color) {
        var layer = document.createElement('canvas'); layer.width = rect[2]; layer.height = rect[3];
        var k = layer.getContext('2d');
        k.drawImage(image, rect[0], rect[1], rect[2], rect[3], 0, 0, rect[2], rect[3]);
        k.globalCompositeOperation = 'source-in'; k.fillStyle = color; k.fillRect(0, 0, layer.width, layer.height);
        return layer;
      });
      portraitMasks[key] = masks;
    }
    ctx.save();
    var opacity = ctx.globalAlpha;
    ctx.imageSmoothingEnabled = true;
    if (amount > 0) {
      ctx.globalAlpha = opacity * amount;
      for (var i = 0; i < 8; i++) {
        var angle = i * Math.PI / 4;
        ctx.drawImage(masks[1], left + Math.cos(angle) * 3.5, o.y + Math.sin(angle) * 3.5, width, o.height);
      }
    }
    ctx.globalAlpha = opacity;
    ctx.drawImage(image, rect[0], rect[1], rect[2], rect[3], left, o.y, width, o.height);
    if (amount > 0) {
      ctx.globalAlpha = opacity * .82 * amount;
      ctx.drawImage(masks[0], left, o.y, width, o.height);
    }
    ctx.restore();
    return true;
  }
  var photoLooks = {}, photoLayer;
  function photoLook(style) {
    if (photoLooks[style]) return photoLooks[style];
    var rect = views[0], layer = document.createElement('canvas');
    layer.width = rect[2]; layer.height = rect[3];
    var k = layer.getContext('2d');
    k.drawImage(image, rect[0], rect[1], rect[2], rect[3], 0, 0, layer.width, layer.height);
    var pixels = k.getImageData(0, 0, layer.width, layer.height), data = pixels.data;
    for (var i = 0; i < data.length; i += 4) {
      var r = data[i], g = data[i + 1], b = data[i + 2], l = .2126 * r + .7152 * g + .0722 * b;
      var color = [r, g, b];
      if (style === 'gray') { var v = (l - 140) * 1.25 + 140; color = [v, v, v]; }
      if (style === 'blue') color = [r * .3, g * .38, b * .58];
      if (style === 'gold') color = [r * 1.08 + 12, g * .94 + 6, b * .7];
      if (style === 'high') color = [r * .55 + 110, g * .55 + 110, b * .55 + 110];
      if (style === 'low') color = [r * .22, g * .25, b * .32];
      if (style === 'silhouette') color = [34, 37, 45];
      if (style === 'film') color = [r * .84 + 242 * .16, g * .84 + 221 * .16, b * .84 + 190 * .16];
      if (style === 'duo' || style === 'teal') {
        var t = Math.pow(l / 255, 1.4), dark = style === 'duo' ? [31, 42, 92] : [20, 63, 67];
        var light = style === 'duo' ? [255, 159, 178] : [255, 146, 72];
        color = dark.map(function (c, j) { return c + (light[j] - c) * t; });
      }
      for (var j = 0; j < 3; j++) data[i + j] = color[j];
    }
    k.putImageData(pixels, 0, 0);
    photoLooks[style] = layer;
    return layer;
  }
  // The original photographic demonstrations share one front-facing subject.
  function photo(ctx, o) {
    ensureImage();
    if (!loaded) return false;
    var rect = views[0], width = o.height * rect[2] / rect[3], left = o.x - width / 2;
    if (o.mask) { ctx.drawImage(image, rect[0], rect[1], rect[2], rect[3], left, o.y, width, o.height); return true; }
    if (!photoLayer) { photoLayer = document.createElement('canvas'); photoLayer.width = 576; photoLayer.height = 324; }
    var k = photoLayer.getContext('2d');
    k.clearRect(0, 0, 576, 324); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over';
    k.drawImage(image, rect[0], rect[1], rect[2], rect[3], left, o.y, width, o.height);
    if (o.style && o.amount > 0) {
      // Blend once into the original alpha, avoiding doubled translucent edges.
      k.globalCompositeOperation = 'source-atop'; k.globalAlpha = o.amount;
      k.drawImage(photoLook(o.style), left, o.y, width, o.height);
    }
    if (o.overlayOnly) {
      k.clearRect(0, 0, 576, 324); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over';
      k.save(); o.paint(k); k.restore();
      k.globalCompositeOperation = 'destination-in'; k.drawImage(image, rect[0], rect[1], rect[2], rect[3], left, o.y, width, o.height);
    } else if (o.paint) { k.save(); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = o.paintAlpha; o.paint(k); k.restore(); }
    k.globalCompositeOperation = 'source-over'; k.globalAlpha = 1;
    if (o.M) {
      // Map a small triangle mesh through the same fisheye function as the street.
      function triangle(sx, sy, w, h, p, q, r) {
        var a = (q[0] - p[0]) / w, b = (q[1] - p[1]) / w;
        var c = (r[0] - p[0]) / h, d = (r[1] - p[1]) / h;
        ctx.save(); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); ctx.closePath(); ctx.clip();
        ctx.transform(a, b, c, d, p[0] - a * sx - c * sy, p[1] - b * sx - d * sy); ctx.drawImage(photoLayer, 0, 0); ctx.restore();
      }
      for (var y = 0; y < 324; y += 40.5) for (var x = 0; x < 576; x += 48) {
        var p = o.M(x, y), q = o.M(x + 48, y), r = o.M(x, y + 40.5), s = o.M(x + 48, y + 40.5);
        triangle(x, y, 48, 40.5, p, q, r); triangle(x + 48, y + 40.5, -48, -40.5, s, r, q);
      }
    } else {
      ctx.save(); if (o.overlayOnly) ctx.globalAlpha *= o.paintAlpha;
      ctx.drawImage(photoLayer, 0, 0); ctx.restore();
    }
    return true;
  }
  g.MP_CHARACTER = { ready: ready, draw: draw, portrait: portrait, photo: photo, viewAt: viewAt };
})(window);
