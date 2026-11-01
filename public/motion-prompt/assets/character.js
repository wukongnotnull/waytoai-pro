/* Six-view character supplied by the site owner; transparent extraction via imagegen.
   The image is a separate custom asset, not covered by the upstream code's MIT license. */
(function (g) {
  'use strict';
  var image = new Image(), loaded = false;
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
  g.MP_CHARACTER = { ready: ready, draw: draw, viewAt: viewAt };
  image.src = '/motion-prompt/characters/young-man-six-views.webp';
})(window);
