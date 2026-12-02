// Shared 3D soda can for the "flavor spin" and "comes apart" effects. Ola is a made-up brand.
export const FLAVORS = [
  { key: 'guava', name: 'Guava', note: 'Pink guava, a little lime.', bg: '#e8546f', deep: '#b62f4b', label: '#fbe3e8', ink: '#a8243f', flesh: '#ff7d95', rind: '#cfe07a', stat: 228 },
  { key: 'mango', name: 'Mango', note: 'Ripe Haden mango, nothing else.', bg: '#f5a11f', deep: '#c86a00', label: '#fff1cf', ink: '#b85c00', flesh: '#ffb629', rind: '#e2562b', stat: 60 },
  { key: 'passion', name: 'Passion fruit', note: 'Maracuyá, tart and bright.', bg: '#7a44a3', deep: '#4f2473', label: '#efe2f7', ink: '#58287e', flesh: '#f7c531', rind: '#4a1f6b', stat: 30 },
  { key: 'lime', name: 'Coconut lime', note: 'Coconut water and Key lime.', bg: '#4fa864', deep: '#2a7340', label: '#e6f5e4', ink: '#256b38', flesh: '#c9ee7c', rind: '#3d9a4c', stat: 29 }
];

const FONT = '-apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif';

// A round fruit slice drawn on a canvas. Used for the floating fruit and for the cut faces.
export function sliceCanvas(f, size = 256) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'), r = size / 2;
  g.translate(r, r);
  g.fillStyle = f.rind; g.beginPath(); g.arc(0, 0, r * 0.98, 0, 7); g.fill();
  g.fillStyle = '#fff8ea'; g.beginPath(); g.arc(0, 0, r * 0.9, 0, 7); g.fill();
  const grad = g.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 0.84);
  grad.addColorStop(0, f.flesh); grad.addColorStop(1, f.flesh); g.fillStyle = grad;
  g.beginPath(); g.arc(0, 0, r * 0.84, 0, 7); g.fill();
  if (f.key === 'lime' || f.key === 'mango') {            // citrus-style segments
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = size * 0.022;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * r * 0.84, Math.sin(a) * r * 0.84); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(0, 0, r * 0.09, 0, 7); g.fill();
  } else {                                                // seeded fruit: guava, passion fruit
    g.fillStyle = f.key === 'passion' ? '#2a1638' : '#f6e3b4';
    for (let ring = 0; ring < 2; ring++) for (let i = 0; i < (ring ? 12 : 6); i++) {
      const a = i * Math.PI * 2 / (ring ? 12 : 6) + ring * 0.3, d = r * (ring ? 0.56 : 0.28);
      g.save(); g.translate(Math.cos(a) * d, Math.sin(a) * d); g.rotate(a); g.beginPath(); g.ellipse(0, 0, r * 0.075, r * 0.045, 0, 0, 7); g.fill(); g.restore();
    }
  }
  g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(-r * 0.3, -r * 0.34, r * 0.3, r * 0.16, -0.7, 0, 7); g.fill();
  return c;
}

function labelCanvas(f) {
  const W = 2048, H = 1024, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const bgd = g.createLinearGradient(0, 0, 0, H); bgd.addColorStop(0, f.label); bgd.addColorStop(1, '#ffffff'); g.fillStyle = bgd; g.fillRect(0, 0, W, H);
  // wave band along the bottom
  g.fillStyle = f.bg; g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W; x += 8) g.lineTo(x, 760 + Math.sin(x / W * Math.PI * 8) * 46);
  g.lineTo(W, H); g.closePath(); g.fill();
  g.fillStyle = f.deep; g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W; x += 8) g.lineTo(x, 880 + Math.sin(x / W * Math.PI * 8 + 1.4) * 34);
  g.lineTo(W, H); g.closePath(); g.fill();
  const slice = sliceCanvas(f, 300);
  for (const cx of [512, 1536]) {                         // the front face, twice around the can
    g.drawImage(slice, cx + 150, 560, 250, 250); g.drawImage(slice, cx - 420, 640, 170, 170);
    g.fillStyle = f.ink; g.textAlign = 'center';
    g.font = `900 400px ${FONT}`; g.fillText('ola', cx, 470);
    g.font = `700 78px ${FONT}`; g.fillText(f.name.toUpperCase(), cx, 590);
    g.font = `500 38px ${FONT}`; g.fillText('MIAMI SPARKLING  ·  REAL FRUIT', cx, 660);
    g.fillStyle = '#fff'; g.font = `600 34px ${FONT}`; g.fillText('12 FL OZ (355 mL)', cx, 975);
  }
  for (const cx of [0, 1024, 2048]) {                     // side panels between the faces
    g.fillStyle = f.ink; g.textAlign = 'center'; g.font = `600 26px ${FONT}`;
    ['SPARKLING WATER, ' + f.name.toUpperCase(), 'JUICE, LIME, SEA SALT.', 'NO ADDED SUGAR.', '', 'CANNED IN MIAMI, FL'].forEach((t, i) => g.fillText(t, cx, 250 + i * 40));
    for (let i = 0; i < 34; i++) { g.fillRect(cx - 100 + i * 6, 500, (i * 7 % 3) + 1.5, 110); }
  }
  return c;
}

// A soft studio "room" for reflections, painted on a canvas so no extra files are needed.
export function makeEnv(THREE, renderer) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 512); sky.addColorStop(0, '#f4f4f4'); sky.addColorStop(0.45, '#9a9a9a'); sky.addColorStop(0.55, '#3a3a3a'); sky.addColorStop(1, '#1c1c1c');
  g.fillStyle = sky; g.fillRect(0, 0, 1024, 512);
  g.filter = 'blur(10px)'; g.fillStyle = '#ffffff';
  g.fillRect(90, 110, 150, 230); g.fillRect(560, 90, 60, 280); g.fillRect(800, 130, 130, 190); g.fillRect(380, 60, 90, 60);
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  const pm = new THREE.PMREMGenerator(renderer); const env = pm.fromEquirectangular(t).texture; t.dispose(); pm.dispose();
  return env;
}

export function labelTextures(THREE, renderer) {
  return FLAVORS.map(f => { const t = new THREE.CanvasTexture(labelCanvas(f)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t; });
}

// One can: aluminium shell turned on a lathe, a printed sleeve over it, a lid with a pull tab.
export function makeCan(THREE, map, clip) {
  const can = new THREE.Group(), extra = clip ? { clippingPlanes: clip, clipShadows: true } : {};
  const metal = new THREE.MeshStandardMaterial({ color: 0xd9dadc, roughness: 0.2, metalness: 1, side: THREE.DoubleSide, ...extra });
  const prof = [[0, -1.72], [0.5, -1.74], [0.7, -1.82], [0.78, -1.86], [0.84, -1.84], [0.9, -1.76], [1, -1.6], [1, 1.42], [0.985, 1.52], [0.9, 1.7], [0.865, 1.76], [0.865, 1.82], [0.885, 1.86], [0.87, 1.875], [0.84, 1.86], [0.82, 1.79], [0.6, 1.775], [0, 1.775]]
    .map(p => new THREE.Vector2(p[0], p[1]));
  can.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 96), metal));
  const sleeve = new THREE.MeshPhysicalMaterial({ map, roughness: 0.3, metalness: 0.55, clearcoat: 0.7, clearcoatRoughness: 0.18, ...extra });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.004, 1.004, 3.0, 96, 1, true), sleeve); body.position.y = -0.09; can.add(body);
  const tab = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.025, 32), metal); tab.scale.set(1, 1, 1.7); tab.position.set(0, 1.81, -0.1); can.add(tab);
  const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), metal); rivet.position.set(0, 1.8, 0.18); can.add(rivet);
  return { group: can, body, sleeve, metal };
}

export function softShadow(THREE) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(0,0,0,.42)'); r.addColorStop(0.6, 'rgba(0,0,0,.12)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.scale.y = 0.5; return m;
}
