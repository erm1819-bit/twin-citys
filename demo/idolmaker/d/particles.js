(function () {
  var hero = document.getElementById("hero");
  var cv = document.getElementById("dots");
  if (!hero || !cv) return;
  var g = cv.getContext("2d");
  var still = function () { return (window.IM && (IM.reduced || IM.lowPower)) || matchMedia("(prefers-reduced-motion: reduce)").matches; };
  var logo = new Image();
  var W = 0, H = 0, dpr = 1, N = 0, hx, hy, x, y, vx, vy, tone, sz, bucket, order, counts, pos;
  var LX = 0, LY = 0, LW = 0, LH = 0;
  var ptr = { x: -9999, y: -9999, px: -9999, py: -9999, on: false, last: -9999 };
  var t0 = 0, running = false, visible = true, raf = 0, ready = false;
  var TONES = 4, SPEEDS = 8, NB = TONES * SPEEDS, styles = [];

  (function () {
    var rest = [251, 247, 240], hot = [225, 16, 42];
    for (var s = 0; s < SPEEDS; s++) {
      var k = s / (SPEEDS - 1);
      for (var t = 0; t < TONES; t++) {
        var l = 0.42 + 0.58 * (t / (TONES - 1));
        var r = Math.round(rest[0] + (hot[0] - rest[0]) * k), gg = Math.round(rest[1] + (hot[1] - rest[1]) * k), b = Math.round(rest[2] + (hot[2] - rest[2]) * k);
        styles[s * TONES + t] = "rgba(" + r + "," + gg + "," + b + "," + Math.min(1, l + k * 0.4).toFixed(3) + ")";
      }
    }
  })();

  function build() {
    if (!logo.naturalWidth) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    var phone = W < 700;
    var ar = logo.naturalWidth / logo.naturalHeight;
    var hd = hero.querySelector(".hero-in h1"), hr = hero.getBoundingClientRect();
    var bottom = hd ? hd.getBoundingClientRect().top - hr.top - (phone ? 28 : 40) : H * 0.55;
    var band = Math.max(90, bottom - 20);
    LW = Math.min(W * (phone ? 0.86 : 0.62), 1080); LH = LW / ar;
    if (LH > band * 0.8) { LH = band * 0.8; LW = LH * ar; }
    LX = (W - LW) / 2; LY = 20 + (band - LH) * 0.55;
    var off = document.createElement("canvas"); off.width = Math.ceil(W); off.height = Math.ceil(H);
    var o = off.getContext("2d");
    o.drawImage(logo, LX, LY, LW, LH);
    var data = o.getImageData(0, 0, off.width, off.height).data, ow = off.width;
    var target = phone ? 9000 : 22000;
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4 && phone) target = 7000;
    hx = new Float32Array(target); hy = new Float32Array(target); x = new Float32Array(target); y = new Float32Array(target);
    vx = new Float32Array(target); vy = new Float32Array(target); tone = new Uint8Array(target); sz = new Float32Array(target);
    bucket = new Uint8Array(target); order = new Uint32Array(target); counts = new Uint32Array(NB + 1); pos = new Uint32Array(NB);
    var i = 0, guard = 0, keep = still();
    while (i < target && guard++ < target * 80) {
      var px = LX + Math.random() * LW, py = LY + Math.random() * LH;
      if (data[((py | 0) * ow + (px | 0)) * 4 + 3] > 128) {
        hx[i] = px; hy[i] = py;
        x[i] = keep ? px : px + (Math.random() - 0.5) * W * 1.2;
        y[i] = keep ? py : py + (Math.random() - 0.5) * H * 1.2;
        var light = 1 - ((px - LX) / LW * 0.55 + (py - LY) / LH * 0.45);
        light = Math.max(0, Math.min(1, light)) * (0.7 + Math.random() * 0.3);
        tone[i] = Math.min(TONES - 1, Math.round(light * (TONES - 1)));
        sz[i] = Math.random() < 0.08 ? 2 : (phone ? 1.2 : 1.5);
        i++;
      }
    }
    N = i; ready = true; t0 = performance.now();
    if (keep) draw(-9999, -9999, 0, 0, false); else start();
  }

  function draw(mx, my, mvx, mvy, simulate, k) {
    k = k || 1;
    var R = Math.max(70, Math.min(W, H) * 0.17) * (k < 1 ? 0.7 : 1), R2 = R * R, i, s;
    for (i = 0; i <= NB; i++) counts[i] = 0;
    for (i = 0; i < N; i++) {
      if (simulate) {
        var dx = x[i] - mx, dy = y[i] - my, d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          var d = Math.sqrt(d2) || 1, f = 1 - d / R; f = f * f * 2.6 * k;
          vx[i] += dx / d * f - dy / d * f * 0.7 + mvx * f * 0.12;
          vy[i] += dy / d * f + dx / d * f * 0.7 + mvy * f * 0.12;
        }
        vx[i] += (hx[i] - x[i]) * 0.012; vy[i] += (hy[i] - y[i]) * 0.012;
        vx[i] *= 0.9; vy[i] *= 0.9; x[i] += vx[i]; y[i] += vy[i];
      }
      s = Math.min(SPEEDS - 1, ((vx[i] * vx[i] + vy[i] * vy[i]) * 0.03 * (SPEEDS - 1)) | 0);
      bucket[i] = s * TONES + tone[i];
      counts[bucket[i] + 1]++;
    }
    for (i = 1; i <= NB; i++) counts[i] += counts[i - 1];
    for (i = 0; i < NB; i++) pos[i] = counts[i];
    for (i = 0; i < N; i++) order[pos[bucket[i]]++] = i;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    for (var b = 0; b < NB; b++) {
      var a = counts[b], z = counts[b + 1];
      if (a === z) continue;
      g.fillStyle = styles[b];
      for (var k = a; k < z; k++) { var j = order[k]; g.fillRect(x[j], y[j], sz[j], sz[j]); }
    }
  }

  function frame(t) {
    raf = 0;
    if (!running) return;
    var mx = ptr.x, my = ptr.y, mvx = ptr.x - ptr.px, mvy = ptr.y - ptr.py;
    ptr.px = ptr.x; ptr.py = ptr.y;
    var k = 1;
    if (t - ptr.last > 2200) {
      var c = ((t - t0) % 9000 - 5200) / 3400;
      if (c > 0 && c < 1) {
        var R = Math.max(70, Math.min(W, H) * 0.17);
        mx = LX - R * 0.5 + (LW + R) * c; my = LY + LH * 0.5 + Math.sin(c * Math.PI * 2) * LH * 0.3;
        mvx = (LW + R) / 3400 * 16; mvy = Math.cos(c * Math.PI * 2) * 3; k = 0.55;
      } else { mx = -9999; my = -9999; }
    } else if (!ptr.on) { mx = -9999; my = -9999; }
    draw(mx, my, mvx, mvy, true, k);
    raf = requestAnimationFrame(frame);
  }
  function start() { if (still() || !ready || !visible || document.hidden) return; running = true; if (!raf) raf = requestAnimationFrame(frame); }
  function stop() { running = false; if (raf) { cancelAnimationFrame(raf); raf = 0; } }

  function at(cx, cy) {
    var r = hero.getBoundingClientRect();
    if (ptr.x < -9000) { ptr.px = cx - r.left; ptr.py = cy - r.top; }
    ptr.x = cx - r.left; ptr.y = cy - r.top; ptr.on = true; ptr.last = performance.now();
  }
  hero.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") at(e.clientX, e.clientY); });
  hero.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { ptr.on = false; ptr.x = ptr.px = -9999; } });
  hero.addEventListener("touchstart", function (e) { var t = e.touches[0]; ptr.x = -9999; at(t.clientX, t.clientY); }, { passive: true });
  hero.addEventListener("touchmove", function (e) { var t = e.touches[0]; at(t.clientX, t.clientY); }, { passive: true });
  hero.addEventListener("touchend", function () { ptr.on = false; ptr.x = ptr.px = -9999; }, { passive: true });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; visible ? start() : stop(); }).observe(hero);
  }
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (hero.clientWidth !== W || Math.abs(hero.clientHeight - H) > 120) { stop(); build(); } }, 150);
  });
  var mq = matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener && mq.addEventListener("change", function () { stop(); build(); });

  logo.onload = build;
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (ready) { stop(); build(); } });
  logo.src = cv.getAttribute("data-logo");
})();
