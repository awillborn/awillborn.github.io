// Expand/collapse project descriptions (no jQuery needed)
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.down-arrow-link').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var id = link.parentElement.id;
      var panel = document.getElementById(id + '-content');
      if (panel) panel.style.display = (panel.style.display === 'block') ? 'none' : 'block';
    });
  });
});

// Soft shimmering pastel colours in the header banner
(function () {
  function start() {
    var canvas = document.getElementById('my-canvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var colors = [
      [255, 182, 170],  // coral pink
      [255, 220, 150],  // apricot
      [170, 225, 200],  // mint
      [160, 200, 255],  // sky
      [205, 180, 255],  // lilac
      [255, 170, 215]   // rose
    ];
    var blobs = colors.map(function (c, i) {
      return {
        c: c,
        x: Math.random(), y: Math.random(),
        r: 0.35 + Math.random() * 0.3,
        sx: 0.00025 + Math.random() * 0.0004,
        sy: 0.0002 + Math.random() * 0.0004,
        p: i * 1.7
      };
    });
    var w, h, dpr;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      var size = Math.max(w, h);
      blobs.forEach(function (b) {
        var x = (0.5 + 0.5 * Math.sin(t * b.sx + b.p)) * w;
        var y = (0.5 + 0.5 * Math.cos(t * b.sy + b.p * 1.3)) * h;
        var r = b.r * size * (0.9 + 0.1 * Math.sin(t * 0.0006 + b.p));
        var g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(' + b.c.join(',') + ',0.55)');
        g.addColorStop(1, 'rgba(' + b.c.join(',') + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });
      ctx.globalCompositeOperation = 'source-over';
      if (!reduce) requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
