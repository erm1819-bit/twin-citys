#!/usr/bin/env python3
"""Homepage 'Every part, on display' breakdown (CAFETAL espresso machine, made-up brand).

Inserts one self-contained section (markup, styles, script) right after the drive
section in index.html and es/index.html, between <!-- brk:start --> and <!-- brk:end -->.
Frames live in media/brk/: m-00..m-70.webp (turn, shell off, machinery spread; every 2nd render frame)
and c-00..c-15.webp (cup slides in on the assembled machine).
Run from the repo root:  python3 tools/breakdown.py   (or --remove)
"""
import re, sys, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
N_MAIN, N_CUP = 71, 16

# Where each part sits in the fully spread frame (0-1 of the 16:9 image), and which side its label goes.
ANCH = [
    ('boiler', 0.640, 0.300, 'r'),
    ('coil',   0.490, 0.372, 'l'),
    ('wand',   0.800, 0.450, 'r'),
    ('board',  0.345, 0.560, 'l'),
    ('group',  0.428, 0.617, 'l'),
    ('pump',   0.765, 0.780, 'r'),
    ('pf',     0.405, 0.862, 'l'),
]

T = {
 'en': dict(
   aria='Every part, on display', label='Product breakdown',
   h='Every part, on display.',
   p='Watch brands open up their watches on screen to show the gears inside. We did the same with an espresso machine. Keep scrolling.',
   h2='Back together, cup in place.',
   p2='This machine is made up, built in 3D for this page. Yours would be the real thing.',
   cta='Get a free homepage concept', href='/start/?effect=Breakdown',
   readout='CAFETAL · made-up brand',
   parts=[('Copper boiler', 'Holds the heat between orders'),
          ('Heating coil', 'Brings the water to 93 °C'),
          ('Steam wand', 'Milk for the cortadito'),
          ('Control board', 'Keeps the temperature steady'),
          ('Brew head', 'Spreads water evenly over the coffee'),
          ('Pump', 'Pushes water through at 9 bars'),
          ('Walnut portafilter', 'Holds the pressed coffee')]),
 'es': dict(
   aria='Cada pieza, a la vista', label='El producto por dentro',
   h='Cada pieza, a la vista.',
   p='Las marcas de relojes abren sus relojes en pantalla para mostrar el mecanismo. Hicimos lo mismo con una cafetera. Sigue bajando.',
   h2='Armada otra vez, con la taza lista.',
   p2='Esta cafetera es inventada, hecha en 3D para esta página. La tuya sería la de verdad.',
   cta='Pide tu concepto gratis', href='/es/empezar/?effect=Breakdown',
   readout='CAFETAL · marca inventada',
   parts=[('Caldera de cobre', 'Guarda el calor entre pedidos'),
          ('Resistencia', 'Calienta el agua a 93 °C'),
          ('Vaporizador', 'Leche para el cortadito'),
          ('Placa de control', 'Mantiene la temperatura estable'),
          ('Grupo', 'Reparte el agua pareja sobre el café'),
          ('Bomba', 'Empuja el agua a 9 bares'),
          ('Portafiltro de nogal', 'Sostiene el café prensado')]),
}

CSS = r"""
<style>
.brk { position: relative; height: 720svh; background: #0d0d0e; color: #ece8e0; }
@supports not (height: 100svh) { .brk { height: 720vh; } }
.brk__pin { position: sticky; top: 0; height: var(--pin-h, 100svh); overflow: hidden; background: #0d0d0e; }
.brk__cv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.brk__copy { position: absolute; left: max(var(--gutter), env(safe-area-inset-left, 0px)); top: max(92px, calc(env(safe-area-inset-top, 0px) + 84px)); max-width: 430px; transition: opacity .5s ease, transform .5s ease; }
.brk__copy .label { color: #9c968b; }
.brk__copy h2 { margin: 12px 0 0; font-family: var(--font-display); font-weight: 300; font-size: clamp(28px, 3.6vw, 48px); letter-spacing: .01em; line-height: 1.04; text-wrap: balance; }
.brk__copy p { margin: 14px 0 0; color: #b5afa4; font-size: 15px; line-height: 1.7; max-width: 40ch; }
.brk__copy--end { opacity: 0; transform: translateY(14px); pointer-events: none; }
.brk.is-open .brk__copy--start, .brk.is-end .brk__copy--start { opacity: 0; transform: translateY(-14px); pointer-events: none; }
.brk.is-end .brk__copy--end { opacity: 1; transform: none; pointer-events: auto; }
.brk__cta { display: inline-flex; align-items: center; min-height: 44px; margin-top: 18px; padding: 0 22px; border: 1px solid rgba(236, 232, 224, .5); border-radius: 999px; color: #ece8e0; text-decoration: none; font-size: 14px; letter-spacing: .02em; transition: background .25s ease, color .25s ease; }
.brk__cta:hover, .brk__cta:focus-visible { background: #ece8e0; color: #111; }
.brk__readout { position: absolute; left: max(var(--gutter), env(safe-area-inset-left, 0px)); bottom: max(22px, calc(env(safe-area-inset-bottom, 0px) + 16px)); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: #8a857c; }
.brk__readout b { font-weight: 400; color: #ece8e0; margin-left: 12px; }
.brk__tags { position: absolute; inset: 0; pointer-events: none; }
.brk__tag { position: absolute; left: 0; top: 0; opacity: 0; transition: opacity .35s ease; }
.brk.is-open .brk__tag { opacity: 1; }
.brk__tag i { position: absolute; left: -9px; top: -9px; width: 18px; height: 18px; border-radius: 50%; border: 1px solid #ece8e0; background: rgba(13, 13, 14, .55); font-style: normal; font-size: 12px; line-height: 16px; text-align: center; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
.brk__tag s { position: absolute; top: 0; height: 1px; background: rgba(236, 232, 224, .55); text-decoration: none; }
.brk__tag span { position: absolute; top: -10px; white-space: nowrap; font-size: 13px; line-height: 1.35; text-shadow: 0 1px 2px rgba(0,0,0,.9), 0 0 12px rgba(0,0,0,.85); }
.brk__tag span b { display: block; font-weight: 500; color: #ece8e0; }
.brk__tag span em { display: block; font-style: normal; color: #c4beb3; font-size: 12px; }
.brk__tag[data-side="l"] span { text-align: right; }
.brk__list { display: none; }
@media (max-width: 760px) {
  .brk__copy { right: max(var(--gutter), env(safe-area-inset-right, 0px)); max-width: none; top: max(114px, calc(env(safe-area-inset-top, 0px) + 106px)); }
  .brk__copy h2 { font-size: 28px; }
  .brk__cta { min-height: 44px; height: auto; padding: 10px 20px; line-height: 1.3; }
  .brk__copy p { font-size: 14px; }
  .brk__tag s, .brk__tag span { display: none; }
  .brk__list { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6px 14px; position: absolute; left: max(16px, env(safe-area-inset-left, 0px)); right: max(16px, env(safe-area-inset-right, 0px)); bottom: max(52px, calc(env(safe-area-inset-bottom, 0px) + 46px)); margin: 0; padding: 0; list-style: none; font-size: 12px; line-height: 1.3; opacity: 0; transition: opacity .35s ease; }
  .brk.is-open .brk__list { opacity: 1; }
  .brk__list li { display: flex; gap: 8px; min-width: 0; }
  .brk__list li i { flex: none; width: 16px; height: 16px; border-radius: 50%; border: 1px solid #ece8e0; font-style: normal; font-size: 10px; line-height: 14px; text-align: center; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
  .brk__list li b { font-weight: 500; }
}
.brk.is-still { height: auto; }
.brk.is-still .brk__pin { position: relative; }
@media (prefers-reduced-motion: reduce) { .brk__copy, .brk__tag, .brk__list { transition: none; } }
</style>
"""

JS = r"""
<script>
(function () {
  var sec = document.getElementById('brk'); if (!sec || !document.createElement('canvas').getContext) return;
  var cv = sec.querySelector('.brk__cv'), ctx = cv.getContext('2d'), pin = sec.querySelector('.brk__pin');
  var tags = [].slice.call(sec.querySelectorAll('.brk__tag')), count = sec.querySelector('.brk__readout b');
  var NM = __NM__, NC = __NC__, IW = 1920, IH = 1080;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var main = [], cup = [], started = false, cur = -1, W = 0, H = 0, dpr = 1, geo = null, edge = null;
  function src(k, i) { return 'media/brk/' + k + '-' + (i < 10 ? '0' : '') + i + '.webp'; }
  function load(list, k, n, first) {
    for (var i = 0; i < n; i++) (function (i) {
      var im = new Image(); im.decoding = 'async';
      im.onload = function () { im.ok = true; if (first && i === first.i) first.cb(im); else if (started) paint(true); };
      im.src = (sec.dataset.base || '') + src(k, i); list[i] = im;
    })(i);
  }
  function sample(im) {
    try {
      var c = document.createElement('canvas'); c.width = 8; c.height = 8; var x = c.getContext('2d');
      x.drawImage(im, 0, 0, 8, 8); var d = x.getImageData(0, 0, 8, 8).data;
      function row(r) { var s = [0, 0, 0]; for (var i = 0; i < 8; i++) for (var j = 0; j < 3; j++) s[j] += d[(r * 8 + i) * 4 + j] / 8; return 'rgb(' + s.map(Math.round).join(',') + ')'; }
      edge = [row(0), row(7)];
    } catch (e) { edge = ['#151516', '#0b0b0c']; }
  }
  function size() {
    var r = pin.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    var s, narrow = W / H < 1.15;
    var top = 64; // keep the top part clear of the menu bar
    if (!narrow) s = Math.max(W / IW, (H - top) / IH); else s = Math.min(W / (IW * 0.53), (H * 0.56) / IH);
    var dw = IW * s, dh = IH * s, cx = narrow ? 0.575 : 0.5;
    var x = Math.min(0, Math.max(W - dw, W / 2 - cx * dw)); if (dw < W) x = (W - dw) / 2;
    var y = narrow ? H * 0.40 - dh * 0.18 : Math.max(H - dh, Math.min(top, (H - dh) / 2 + top));
    geo = { s: s, x: x, y: y, w: dw, h: dh, narrow: narrow };
    placeTags(); cur = -1; paint(true);
  }
  function placeTags() {
    tags.forEach(function (t) {
      var ax = +t.dataset.x, ay = +t.dataset.y, side = t.dataset.side;
      var px = geo.x + ax * geo.w, py = geo.y + ay * geo.h;
      t.style.transform = 'translate(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px)';
      var line = t.querySelector('s'), lab = t.querySelector('span');
      var gap = Math.max(40, Math.min(150, (side === 'r' ? geo.x + 0.8 * geo.w - px : px - (geo.x + 0.27 * geo.w))));
      if (side === 'r') { line.style.left = '10px'; line.style.width = gap + 'px'; lab.style.left = (gap + 18) + 'px'; lab.style.right = 'auto'; }
      else { line.style.left = (-10 - gap) + 'px'; line.style.width = gap + 'px'; lab.style.right = (gap + 18) + 'px'; lab.style.left = 'auto'; }
    });
  }
  function frameAt(p) {
    // 0-.20 turn · .20-.42 split · .42-.56 hold (labels) · .56-.76 back together · .76-.88 cup slides in · .88-1 hold
    function seg(a, b) { return Math.min(1, Math.max(0, (p - a) / (b - a))); }
    // turn · shell comes off · machinery in place · machinery spreads · labels · back together · cup
    if (p < 0.14) return ['m', Math.round(seg(0, 0.14) * 18)];
    if (p < 0.30) return ['m', 18 + Math.round(seg(0.14, 0.26) * 21)];
    if (p < 0.60) return ['m', 39 + Math.round(seg(0.30, 0.46) * 31)];
    if (p < 0.78) return ['m', 70 - Math.round(seg(0.60, 0.78) * 52)];
    return ['c', Math.round(seg(0.78, 0.88) * (NC - 1))];
  }
  function pick(list, i) { if (list[i] && list[i].ok) return list[i]; for (var d = 1; d < 64; d++) { if (list[i - d] && list[i - d].ok) return list[i - d]; if (list[i + d] && list[i + d].ok) return list[i + d]; } return null; }
  function paint(force) {
    if (!geo) return;
    var p = still ? 0.5 : prog(), f = still ? ['m', 70] : frameAt(p), key = f[0] + f[1];
    sec.classList.toggle('is-open', still || (p > 0.44 && p < 0.61));
    sec.classList.toggle('is-end', !still && p > 0.80);
    if (count) count.textContent = (still || (p > 0.44 && p < 0.61)) ? tags.length + ' / ' + tags.length : '';
    if (key === cur && !force) return;
    var im = pick(f[0] === 'm' ? main : cup, f[1]); if (!im) return; cur = key;
    if (!edge) sample(im);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = edge[1]; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = edge[0]; ctx.fillRect(0, 0, W, geo.y + 2);
    ctx.drawImage(im, geo.x, geo.y, geo.w, geo.h);
    if (geo.y > 0) {
      var g = ctx.createLinearGradient(0, geo.y, 0, geo.y + 40); g.addColorStop(0, edge[0]); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, geo.y, W, 40);
      g = ctx.createLinearGradient(0, geo.y + geo.h - 40, 0, geo.y + geo.h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, edge[1]); ctx.fillStyle = g; ctx.fillRect(0, geo.y + geo.h - 40, W, 40);
    }
  }
  function prog() { var r = sec.getBoundingClientRect(), t = r.height - window.innerHeight; return t > 0 ? Math.min(1, Math.max(0, -r.top / t)) : 0; }
  var ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; paint(false); }); } }
  function start() {
    if (started) return; started = true;
    if (still) { sec.classList.add('is-still'); load(main, 'm', NM, null); size(); }
    else { load(main, 'm', NM, null); load(cup, 'c', NC, null); size(); window.addEventListener('scroll', onScroll, { passive: true }); }
    window.addEventListener('resize', function () { size(); }, { passive: true });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); start(); } }, { rootMargin: '150% 0px' });
    io.observe(sec);
  } else start();
})();
</script>
"""

def block(lang):
    t = T[lang]
    tags = ''.join(
        '<div class="brk__tag" data-x="%s" data-y="%s" data-side="%s"><i>%d</i><s></s><span><b>%s</b><em>%s</em></span></div>'
        % (x, y, side, n + 1, t['parts'][n][0], t['parts'][n][1]) for n, (_, x, y, side) in enumerate(ANCH))
    lis = ''.join('<li><i>%d</i><span><b>%s</b></span></li>' % (n + 1, p[0]) for n, p in enumerate(t['parts']))
    base = '/'
    html = f"""<!-- brk:start -->
{CSS.strip()}
  <section class="brk" id="brk" aria-label="{t['aria']}" data-base="{base}">
    <div class="brk__pin">
      <canvas class="brk__cv" aria-hidden="true"></canvas>
      <div class="brk__tags" aria-hidden="true">{tags}</div>
      <div class="brk__copy brk__copy--start">
        <p class="label">{t['label']}</p>
        <h2>{t['h']}</h2>
        <p>{t['p']}</p>
      </div>
      <div class="brk__copy brk__copy--end">
        <h2>{t['h2']}</h2>
        <p>{t['p2']}</p>
        <a class="brk__cta" href="{t['href']}">{t['cta']}&nbsp;→</a>
      </div>
      <ol class="brk__list" aria-label="{t['aria']}">{lis}</ol>
      <p class="brk__readout">{t['readout']}<b></b></p>
    </div>
  </section>
{JS.replace('__NM__', str(N_MAIN)).replace('__NC__', str(N_CUP)).strip()}
<!-- brk:end -->"""
    return html

def apply(path, lang, remove=False):
    s = path.read_text()
    s = re.sub(r'\n?<!-- brk:start -->.*?<!-- brk:end -->\n?', '\n', s, flags=re.S)
    if not remove:
        anchor = '<section class="offer"'
        i = s.index(anchor)
        s = s[:i] + block(lang) + '\n\n  ' + s[i:]
    path.write_text(s)

if __name__ == '__main__':
    rm = '--remove' in sys.argv
    apply(ROOT / 'index.html', 'en', rm)
    apply(ROOT / 'es' / 'index.html', 'es', rm)
    print('removed' if rm else 'inserted')
