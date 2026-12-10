// Exploded view, live: the real 3D model of the PC, moved by scroll. Falls back to the picture sequence if anything fails.
import * as THREE from 'three';
import { GLTFLoader } from './vendor/three/loaders/GLTFLoader.js';
import { DRACOLoader } from './vendor/three/loaders/DRACOLoader.js';
import { RoomEnvironment } from './vendor/three/environments/RoomEnvironment.js';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement, track = document.getElementById('track'), pin = document.getElementById('pin'), canvas = document.getElementById('gl');
const tagEls = [].slice.call(document.querySelectorAll('#tags .tag'));
// label order on the page -> part group in the model
const ORDER = ['glass', 'gpu', 'psu', 'cooler', 'ram', 'cpu', 'ssd', 'board'];
// how far each part travels (metres, model space: x left/right, y up, z toward the viewer) and when it leaves
const OFF = { glass: [-1.12, 0, 0], gpu: [-0.86, -0.02, 0], cooler: [-0.58, 0.03, 0], ram: [-0.45, 0.1, 0], cpu: [-0.36, 0, 0], ssd: [-0.36, -0.06, 0], board: [-0.22, 0, 0], psu: [-0.62, 0, 0], shell: [0, 0, 0] };
const OFF_TALL = { glass: [-0.4, 0.02, 0.1], gpu: [-0.36, -0.03, 0.02], cooler: [-0.27, 0.2, 0], ram: [-0.16, 0.33, 0], cpu: [-0.13, 0.16, 0], ssd: [-0.14, -0.05, 0], board: [-0.07, 0, 0], psu: [-0.36, 0, 0.14], shell: [0, 0, 0] };
const DELAY = { glass: 0, gpu: 0.1, psu: 0.16, cooler: 0.22, ram: 0.28, cpu: 0.34, ssd: 0.34, board: 0.42, shell: 0.4 };
const ease = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const seg = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));

function start() {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return fail(); }
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  const cam = new THREE.PerspectiveCamera(23, 1, 0.05, 30);
  const key = new THREE.DirectionalLight(0xfff1dd, 3.6); key.position.set(-1.6, 2.6, 2.2); key.castShadow = true; key.shadow.mapSize.setScalar(innerWidth < 760 ? 1024 : 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.004;
  Object.assign(key.shadow.camera, { left: -1.7, right: 0.7, top: 1.0, bottom: -0.6, near: 0.5, far: 8 }); key.shadow.radius = 5; scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x6fd8ff, 1.4); rim.position.set(1.8, 1.2, -1.6); scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xcfe0ff, 0x20242c, 0.7));
  // a soft pool of lit floor that fades into the page background
  const fc = document.createElement('canvas'); fc.width = fc.height = 256; const fx = fc.getContext('2d'), fg = fx.createRadialGradient(128, 128, 10, 128, 128, 128); fg.addColorStop(0, '#fff'); fg.addColorStop(0.3, '#8a8a8a'); fg.addColorStop(0.75, '#000'); fg.addColorStop(1, '#000'); fx.fillStyle = fg; fx.fillRect(0, 0, 256, 256);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(3.4, 64), new THREE.MeshStandardMaterial({ color: 0x4d5868, roughness: 0.42, metalness: 0.05, transparent: true, alphaMap: new THREE.CanvasTexture(fc), envMapIntensity: 0.5 })); floor.rotation.x = -Math.PI / 2; floor.position.x = -0.45; floor.receiveShadow = true; scene.add(floor);
  const rig = new THREE.Group(); scene.add(rig);

  const draco = new DRACOLoader(); draco.setDecoderPath('vendor/three/draco/');
  const loader = new GLTFLoader(); loader.setDRACOLoader(draco);
  loader.load('media/inside/arca.glb', gltf => {
    const model = gltf.scene, G = {}, anchors = {};
    model.traverse(o => {
      if (!o.isMesh) return; o.castShadow = true; o.receiveShadow = true; const m = o.material;
      if (m && m.name && /glass/i.test(m.name)) { m.transparent = true; m.opacity = 0.3; m.color.set(0xbfd6ea); m.roughness = 0.04; m.metalness = 0; m.envMapIntensity = 1.6; m.depthWrite = false; o.castShadow = false; o.renderOrder = 2; }
      if (m && m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) > 0) { m.toneMapped = false; m.emissiveIntensity = 1.6; }
      else if (m && !/glass/i.test(m.name)) m.envMapIntensity = 1.25;
      if (m && m.name === 'pcb') { m.color.set(0x161a26); m.roughness = 0.38; } if (m && m.name === 'pcb_gpu') { m.color.set(0x10131a); m.roughness = 0.38; }
    });
    rig.add(model);
    for (const n in OFF) { const g = model.getObjectByName(n); if (!g) return fail(); G[n] = g; g.userData.home = g.position.clone(); const b = new THREE.Box3().setFromObject(g); anchors[n] = g.worldToLocal(b.getCenter(new THREE.Vector3())); }
    const floorY = new THREE.Box3().setFromObject(model).min.y; floor.position.y = floorY - 0.002;
    draco.dispose();

    let W = 0, H = 0, tall = false, cur = { turn: 1, k: 0, back: 0 }, px = 0, py = 0, tx = 0, ty = 0, last = performance.now(), seen = true, first = true;
    const v = new THREE.Vector3(), tg = new THREE.Vector3();
    function size() { W = pin.clientWidth; H = pin.clientHeight; tall = W / H < 1.2; renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.setSize(W, H, false); cam.aspect = W / H;
      cam.fov = tall ? 30 : 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(39.6 / 2)) / Math.max(cam.aspect, 1.3)) * 180 / Math.PI; cam.updateProjectionMatrix(); }
    function prog() { const max = track.offsetHeight - innerHeight; return max > 0 ? Math.min(1, Math.max(0, (scrollY - track.offsetTop) / max)) : 0; }
    function frame(now) {
      requestAnimationFrame(frame); if (!seen || document.hidden) { last = now; return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now; const p = still ? 0.7 : prog();
      // where scroll says we should be
      const goalTurn = p < 0.5 ? 1 - ease(seg(p, 0, 0.16)) : ease(seg(p, 0.8, 0.96)), goalK = p < 0.6 ? seg(p, 0.1, 0.58) : p < 0.78 ? 1 : 1 - seg(p, 0.78, 0.93), closing = p >= 0.78 ? 1 : 0;
      // ...and a soft chase toward it, so the motion never steps
      const a = first ? 1 : 1 - Math.exp(-dt * 7); first = false; cur.turn += (goalTurn - cur.turn) * a; cur.k += (goalK - cur.k) * a; cur.back += (closing - cur.back) * a; px += (tx - px) * a * 0.6; py += (ty - py) * a * 0.6;
      const ec = ease(cur.k), off = tall ? OFF_TALL : OFF;
      rig.rotation.y = THREE.MathUtils.degToRad(52) * cur.turn;
      for (const n in G) { const d = DELAY[n], e = cur.back > 0.5 ? ec : ease((cur.k - d * 0.6) / (1 - d * 0.6)), o = off[n], h = G[n].userData.home, bob = n === 'shell' ? 0 : Math.sin(now / 900 + d * 20) * 0.006 * ec;
        G[n].position.set(h.x + o[0] * e, h.y + o[1] * e + bob, h.z + o[2] * e); }
      if (tall) { tg.set(-0.17 * ec, 0.2 - 0.07 * ec, 0); const dist = 2.35 + 0.75 * ec; cam.position.set(tg.x - 0.4 * dist + px * 0.5, tg.y + 0.5 + 0.1 * ec - py * 0.25, tg.z + 0.917 * dist); }
      else { tg.set(-0.52 * ec, 0.21, 0); const dist = 1.95 + 0.33 * ec; cam.position.set(tg.x - 0.4 * dist + px * 0.55, tg.y + 0.62 + 0.08 * ec - py * 0.3, tg.z + 0.917 * dist); }
      cam.lookAt(tg); renderer.render(scene, cam);
      // labels ride on the real parts
      for (let i = 0; i < ORDER.length; i++) { const n = ORDER[i]; v.copy(anchors[n]); G[n].localToWorld(v); v.project(cam); tagEls[i].style.transform = 'translate(' + ((v.x * 0.5 + 0.5) * W).toFixed(1) + 'px,' + ((-v.y * 0.5 + 0.5) * H).toFixed(1) + 'px)'; }
    }
    // a little look-around: the scene leans with the pointer, or with a sideways drag on a phone
    addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
    let sx = null; canvas.addEventListener('touchstart', e => { sx = e.touches[0].clientX - tx * 160; }, { passive: true }); canvas.addEventListener('touchmove', e => { if (sx !== null) tx = Math.max(-1, Math.min(1, (e.touches[0].clientX - sx) / 160)); }, { passive: true });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { seen = es[0].isIntersecting; }).observe(pin);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); fail(); });
    addEventListener('resize', size); size();
    window.__arcaLive = true; root.classList.add('live'); window.dispatchEvent(new Event('resize')); requestAnimationFrame(frame);
  }, undefined, fail);
}
function fail() { if (window.__arcaFallback) window.__arcaFallback(); }
if (still || window.__arcaNoGL) { /* the page's own picture sequence handles it */ } else start();
