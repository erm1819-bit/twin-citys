// Draws the seven Cubano layers for effects/lab/pulls.html and saves them as transparent WebP files.
// Run: node tools/cubano_art.js   (needs playwright; writes effects/lab/media/cubano-1..7.webp)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const OUT = path.join(__dirname, '..', 'effects', 'lab', 'media');
const TMP = process.env.CUB_TMP || '/tmp/cubano';
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const R = (a, b) => a + rnd() * (b - a);

// shared filters: grain = baked surface relief, rough = organic edges, soft = contact shadow
const defs = (extra = '') => `<defs>
<filter id="grain" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".45" numOctaves="3" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale="1.25" lighting-color="#fff" result="l"><feDistantLight azimuth="240" elevation="58"/></feDiffuseLighting><feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope="1.2"/><feFuncG type="linear" slope="1.2"/><feFuncB type="linear" slope="1.2"/></feComponentTransfer><feBlend in="SourceGraphic" in2="l2" mode="multiply" result="b"/><feComposite in="b" in2="SourceAlpha" operator="in"/></filter>
<filter id="fine" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="9" result="n"/><feDiffuseLighting in="n" surfaceScale=".45" lighting-color="#fff" result="l"><feDistantLight azimuth="240" elevation="62"/></feDiffuseLighting><feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope="1.16"/><feFuncG type="linear" slope="1.16"/><feFuncB type="linear" slope="1.16"/></feComponentTransfer><feBlend in="SourceGraphic" in2="l2" mode="multiply" result="b"/><feComposite in="b" in2="SourceAlpha" operator="in"/></filter>
<filter id="rough" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9"/></filter>
<filter id="rough2" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="8" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter>
<filter id="b2"><feGaussianBlur stdDeviation="2"/></filter><filter id="b5"><feGaussianBlur stdDeviation="5"/></filter><filter id="b10" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
${extra}</defs>`;
const shadow = (y, w = 520, o = .34) => `<ellipse cx="300" cy="${y}" rx="${w / 2}" ry="13" fill="#2a1206" opacity="${o}" filter="url(#b10)"/>`;

function topBread() {
  const top = 'M72 10 H528 C566 10 590 34 590 66 C590 100 566 124 528 124 H72 C34 124 10 100 10 66 C10 34 34 10 72 10Z';
  let marks = '';
  for (let i = 0; i < 9; i++) { const x = 78 + i * 57; marks += `<path d="M${x} 4 C${x - 14} 40 ${x - 30} 86 ${x - 44} 132" stroke="#5e2f0e" stroke-width="11" stroke-linecap="round" opacity=".62" filter="url(#b2)"/><path d="M${x + 8} 6 C${x - 6} 42 ${x - 22} 88 ${x - 36} 132" stroke="#ffe2a8" stroke-width="2.5" opacity=".45"/>`; }
  return defs(`<linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cf86"/><stop offset=".45" stop-color="#e2a04a"/><stop offset="1" stop-color="#b96e26"/></linearGradient>
<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8702a"/><stop offset=".6" stop-color="#96531b"/><stop offset="1" stop-color="#6f3a10"/></linearGradient><clipPath id="c"><path d="${top}"/></clipPath>`) +
    shadow(160) +
    `<g filter="url(#grain)"><path d="${top}" transform="translate(0 30)" fill="url(#s)"/><rect x="10" y="66" width="580" height="32" fill="url(#s)"/></g>
<path d="M30 140 Q300 158 570 140 L566 146 Q300 164 34 146Z" fill="#f3dfb4" opacity=".9"/>
<g filter="url(#grain)"><path d="${top}" fill="url(#t)"/></g>
<g clip-path="url(#c)">${marks}<ellipse cx="250" cy="26" rx="230" ry="16" fill="#fff6dc" opacity=".55" filter="url(#b5)"/><path d="M10 96 Q300 150 590 96 V140 H10Z" fill="#7a3f12" opacity=".28" filter="url(#b5)"/></g>
<path d="${top}" fill="none" stroke="#fff0c8" stroke-width="1.5" opacity=".35"/>`;
}

function pickles() {
  let s = defs(`<radialGradient id="p" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#e3eeb0"/><stop offset=".55" stop-color="#b9d072"/><stop offset=".8" stop-color="#8fb24a"/><stop offset="1" stop-color="#5f8a2c"/></radialGradient>`) + shadow(112, 500, .28);
  for (let i = 0; i < 7; i++) {
    const x = 74 + i * 75, y = 56 + (i % 2 ? 13 : -7), rot = R(-10, 10);
    let rim = ''; const n = 22; for (let k = 0; k <= n; k++) { const a = k / n * Math.PI * 2, rr = k % 2 ? 1 : .93; rim += (k ? 'L' : 'M') + (Math.cos(a) * 46 * rr).toFixed(1) + ' ' + (Math.sin(a) * 30 * rr).toFixed(1); }
    let seeds = ''; for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2 + i; seeds += `<ellipse cx="${(Math.cos(a) * 17).toFixed(1)}" cy="${(Math.sin(a) * 10.5).toFixed(1)}" rx="4.2" ry="2.4" transform="rotate(${(a * 57.3).toFixed(0)} ${(Math.cos(a) * 17).toFixed(1)} ${(Math.sin(a) * 10.5).toFixed(1)})" fill="#f2f4cf" stroke="#93b055" stroke-width=".8"/>`; }
    s += `<g transform="translate(${x} ${y}) rotate(${rot.toFixed(1)})"><path d="${rim}Z" transform="translate(0 9)" fill="#3f6a1c"/><path d="${rim}Z" transform="translate(0 5)" fill="#4f7c24"/><path d="${rim}Z" fill="url(#p)" filter="url(#fine)"/><ellipse rx="30" ry="18.5" fill="#d9e8a2" opacity=".55"/><ellipse rx="30" ry="18.5" fill="none" stroke="#a5c260" stroke-width="1.2"/>${seeds}<path d="M-34 -10 Q-16 -25 12 -24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7" filter="url(#b2)"/><ellipse cx="18" cy="12" rx="9" ry="3" fill="#fff" opacity=".35" filter="url(#b2)"/></g>`;
  }
  return s;
}

function mustard() {
  const d = 'M36 62 q32 -52 66 0 t66 0 t66 0 t66 0 t66 0 t66 0 t66 0 t40 -6';
  return defs(`<linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdf52"/><stop offset=".5" stop-color="#f2bd1c"/><stop offset="1" stop-color="#c98f08"/></linearGradient>`) + shadow(104, 500, .24) +
    `<path d="${d}" fill="none" stroke="#a97403" stroke-width="27" stroke-linecap="round" transform="translate(0 7)"/>
<path d="${d}" fill="none" stroke="#f2bd1c" stroke-width="27" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="#ffd640" stroke-width="17" stroke-linecap="round" transform="translate(0 -3)"/>
<path d="${d}" fill="none" stroke="#fff6c2" stroke-width="5" stroke-linecap="round" transform="translate(-1 -8)" opacity=".85" filter="url(#b2)"/>`;
}

function swiss() {
  const top = 'M40 12 H560 C576 12 588 22 588 36 V96 C588 110 576 120 560 120 H40 C24 120 12 110 12 96 V36 C12 22 24 12 40 12Z';
  let holes = '';
  [[84, 48, 17, 11], [150, 92, 12, 8], [214, 44, 22, 13], [286, 84, 15, 9], [350, 40, 12, 8], [408, 88, 21, 12], [470, 46, 16, 10], [536, 82, 13, 8], [118, 76, 7, 5], [320, 56, 6, 4], [500, 100, 7, 4]].forEach(([x, y, a, b]) => {
    holes += `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#b98f2a"/><ellipse cx="${x}" cy="${y + b * .28}" rx="${a * .88}" ry="${b * .7}" fill="#e3c463"/><path d="M${x - a} ${y} A${a} ${b} 0 0 1 ${x + a} ${y}" fill="none" stroke="#8e6a16" stroke-width="2" opacity=".6"/><path d="M${x - a * .9} ${y + b * .5} A${a} ${b} 0 0 0 ${x + a * .9} ${y + b * .5}" fill="none" stroke="#fff8d6" stroke-width="1.6" opacity=".8"/>`;
  });
  // melted front edge with drips
  let edge = 'M12 96 V112 '; let x = 12; while (x < 588) { const w = R(26, 60), dd = rnd() > .62 ? R(12, 26) : R(2, 7); edge += `Q${x + w * .5} ${118 + dd} ${Math.min(588, x + w)} 112 `; x += w; } edge += 'V96Z';
  return defs(`<linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3bf"/><stop offset=".6" stop-color="#f5df8c"/><stop offset="1" stop-color="#e6c65c"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c65c"/><stop offset="1" stop-color="#c39a2c"/></linearGradient><clipPath id="c"><path d="${top}"/></clipPath>`) + shadow(138, 540, .28) +
    `<path d="${edge}" fill="url(#s)" transform="translate(0 4)"/><path d="${top}" fill="url(#t)" filter="url(#fine)"/>
<g clip-path="url(#c)">${holes}<path d="M30 22 Q300 6 570 22" fill="none" stroke="#fff" stroke-width="9" opacity=".6" filter="url(#b5)"/><path d="M12 108 H588" stroke="#fffbe0" stroke-width="2.5" opacity=".7"/></g>`;
}

function ham() {
  let s = defs(`<linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9c3c9"/><stop offset=".6" stop-color="#ee99a6"/><stop offset="1" stop-color="#d9788a"/></linearGradient>`) + shadow(134, 540, .3);
  // three thin slices laid in loose folds, back to front
  for (let row = 0; row < 2; row++) {
    const y0 = 18 + row * 30, x0 = 14 + (row % 2) * 10, x1 = 586 - ((row + 1) % 2) * 10, n = 4 + row;
    let topE = `M${x0} ${y0 + 20} `, botE = '', folds = '', hi = '';
    for (let i = 0; i < n; i++) { const xa = x0 + (x1 - x0) * i / n, xb = x0 + (x1 - x0) * (i + 1) / n, up = R(8, 16); topE += `Q${(xa + xb) / 2} ${y0 + 20 - up * 2} ${xb} ${y0 + 20 + R(-3, 3)} `; }
    const yb = y0 + 66;
    for (let i = n; i > 0; i--) { const xa = x0 + (x1 - x0) * i / n, xb = x0 + (x1 - x0) * (i - 1) / n, dn = R(10, 22); botE += `Q${(xa + xb) / 2} ${yb + dn * 2} ${xb} ${yb + R(-4, 4)} `;
      folds += `<path d="M${xb + 2} ${y0 + 18} C${xb + 12} ${y0 + 36} ${xb - 6} ${y0 + 52} ${xb + 4} ${yb + 6}" fill="none" stroke="#b34f66" stroke-width="7" opacity=".3" filter="url(#b2)"/>`;
      hi += `<path d="M${(xa + xb) / 2 - 14} ${y0 + 22} Q${(xa + xb) / 2} ${y0 + 12} ${(xa + xb) / 2 + 16} ${y0 + 22}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5" filter="url(#b2)"/>`; }
    const d = topE + `L${x1} ${yb} ` + botE + 'Z';
    s += `<g filter="url(#rough2)"><path d="${d}" transform="translate(0 6)" fill="#a94a5f"/><path d="${d}" fill="url(#h)" filter="url(#fine)"/><path d="${d}" fill="none" stroke="#fde3e6" stroke-width="3.5"/>${folds}${hi}</g>`;
  }
  return s;
}

function pork() {
  let s = defs(`<linearGradient id="k1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d59a62"/><stop offset=".5" stop-color="#a5622f"/><stop offset="1" stop-color="#623213"/></linearGradient><linearGradient id="k2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b87340"/><stop offset=".5" stop-color="#824722"/><stop offset="1" stop-color="#48230c"/></linearGradient><linearGradient id="k3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c08c"/><stop offset=".5" stop-color="#c08a56"/><stop offset="1" stop-color="#7c4a22"/></linearGradient>`) + shadow(128, 530, .34);
  const P = [], N = 80;
  for (let i = 0; i < N; i++) { const big = i % 4 === 0; P.push([14 + (i / N) * 496 + R(-16, 16), R(12, 78), big ? R(70, 104) : R(50, 84), big ? R(30, 40) : R(16, 24), R(-24, 24)]); }
  P.sort((a, b) => a[1] - b[1]).forEach(([x, y, w, h, r], i) => {
    const d = `M0 ${h * .5} C${w * .05} ${h * .02} ${w * .4} ${-h * .12} ${w * .62} ${h * .08} C${w * .9} ${h * .1} ${w * 1.04} ${h * .5} ${w * .9} ${h * .84} C${w * .6} ${h * 1.12} ${w * .2} ${h} 0 ${h * .5}Z`;
    let fib = ''; const nf = h > 20 ? 4 : 2; for (let k = 0; k < nf; k++) { const fy = h * (.28 + k * .5 / nf); fib += `<path d="M${w * .1} ${fy} Q${w * .5} ${fy - 4} ${w * .88} ${fy + 2}" fill="none" stroke="${k % 2 ? '#3d1c08' : '#f0c896'}" stroke-width="1.3" opacity=".5"/>`; }
    s += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r.toFixed(0)})" filter="url(#rough2)"><path d="${d}" transform="translate(0 4)" fill="#2e1406"/><path d="${d}" fill="url(#k${1 + i % 3})" filter="url(#grain)"/>${fib}<path d="M${w * .16} ${h * .22} Q${w * .42} ${h * .02} ${w * .68} ${h * .18}" fill="none" stroke="#fff3d6" stroke-width="${h > 20 ? 3.5 : 2.2}" stroke-linecap="round" opacity=".6" filter="url(#b2)"/></g>`;
  });
  return s;
}

function bottomBread() {
  const top = 'M72 10 H528 C566 10 590 32 590 62 C590 94 566 116 528 116 H72 C34 116 10 94 10 62 C10 32 34 10 72 10Z';
  const inner = 'M76 20 H524 C556 20 576 38 576 62 C576 88 556 106 524 106 H76 C44 106 24 88 24 62 C24 38 44 20 76 20Z';
  let air = ''; for (let i = 0; i < 46; i++) { const x = R(46, 554), y = R(28, 98), a = R(3, 11); air += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${a.toFixed(1)}" ry="${(a * .55).toFixed(1)}" fill="#c9a260" opacity="${R(.35, .7).toFixed(2)}"/><path d="M${(x - a).toFixed(0)} ${(y + 1).toFixed(0)} a${a.toFixed(1)} ${(a * .55).toFixed(1)} 0 0 0 ${(a * 2).toFixed(1)} 0" fill="none" stroke="#fffaf0" stroke-width="1" opacity=".7"/>`; }
  return defs(`<linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d6"/><stop offset="1" stop-color="#f0d49a"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf8a3a"/><stop offset=".5" stop-color="#a6601f"/><stop offset="1" stop-color="#6f3a10"/></linearGradient><clipPath id="c"><path d="${inner}"/></clipPath>`) + shadow(158, 560, .42) +
    `<g filter="url(#grain)"><path d="${top}" transform="translate(0 32)" fill="url(#s)"/><rect x="10" y="62" width="580" height="34" fill="url(#s)"/></g>
<path d="${top}" fill="#dc9a48" filter="url(#grain)"/><path d="${inner}" fill="url(#t)" filter="url(#grain)"/>
<g clip-path="url(#c)">${air}<path d="M60 40 Q200 24 330 34 T540 36" fill="none" stroke="#ffe680" stroke-width="16" opacity=".4" filter="url(#b5)"/><path d="M60 30 Q300 14 540 30" fill="none" stroke="#fff" stroke-width="7" opacity=".5" filter="url(#b5)"/></g>
<path d="${inner}" fill="none" stroke="#b97a30" stroke-width="2" opacity=".5"/>`;
}

const LAYERS = [[topBread, 176], [pickles, 126], [mustard, 118], [swiss, 152], [ham, 146], [pork, 140], [bottomBread, 176]];
(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 600, height: 200 }, deviceScaleFactor: 2.4 });
  for (let i = 0; i < LAYERS.length; i++) {
    const [fn, h] = LAYERS[i];
    await pg.setContent(`<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 ${h}" width="600" height="${h}" style="display:block">${fn()}</svg>`);
    const png = path.join(TMP, `cubano-${i + 1}.png`);
    await pg.locator('svg').screenshot({ path: png, omitBackground: true });
    execSync(`ffmpeg -loglevel error -y -i ${png} -c:v libwebp -quality 92 ${path.join(OUT, `cubano-${i + 1}.webp`)}`);
    console.log(i + 1, h);
  }
  await b.close();
})();
