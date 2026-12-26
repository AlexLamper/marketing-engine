// The bookcase of "De Bijbel vanaf nul": a leather Bible whose cover opens like a cupboard door, wooden
// shelves inside and 66 leather books (Alex, 26 Dec 2026: real objects, no flat green shapes). three.js,
// software WebGL in CI: one shadow light, no environment maps. Everything is set from the state per frame.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const CREAM = '#f1e9d8';
const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

function woodTex(base, dark, seed, vertical) {
  return tex(canvas(1024, 1024, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h); if (vertical) { g.translate(w, 0); g.rotate(Math.PI / 2); }
    for (let i = 0; i < 420; i++) { const y = rnd(seed + i) * h, a = 6 + rnd(seed + i * 3) * 22, p = rnd(seed + i * 5) * 6.3, f = .002 + rnd(seed + i * 7) * .005;
      g.strokeStyle = dark; g.globalAlpha = .05 + rnd(seed + i * 11) * .2; g.lineWidth = .6 + rnd(seed + i * 13) * 3.2; g.beginPath();
      for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * f + p) * a); g.stroke(); }
    g.globalAlpha = 1; }));
}
// leather: light and dark pores and creases, multiplied with the colour of the book
const leather = () => canvas(512, 512, (g, w, h) => {
  g.fillStyle = '#d9d9d9'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5200; i++) { const x = rnd(i) * w, y = rnd(i + 9e3) * h, r = 1 + rnd(i + 2e4) * 4.4, v = rnd(i + 3e4) > .5 ? 255 : 60; g.fillStyle = `rgba(${v},${v},${v},${.05 + rnd(i + 4e4) * .13})`; g.beginPath(); g.ellipse(x, y, r, r * .6, rnd(i + 5e4) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 60; i++) { g.strokeStyle = 'rgba(30,30,30,.13)'; g.lineWidth = .7 + rnd(i) * 1.3; g.beginPath(); let x = rnd(i + 70) * w, y = rnd(i + 80) * h; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (rnd(i * 7 + k) - .5) * 80; y += (rnd(i * 9 + k) - .5) * 80; g.lineTo(x, y); } g.stroke(); }
});

// [leather, light?] natural book colours
const SKIN = ['#6a231d', '#46301f', '#25402f', '#8b5330', '#cdb98d', '#392a25', '#7c3b22', '#5a2a35', '#d8c8a2', '#36493f', '#a0693c', '#4c1d1a'];
export const isLight = c => ['#cdb98d', '#d8c8a2'].includes(c);

// a book standing with its rounded spine to the viewer: w wide, h high, d deep
function bookGeo(w, h, d, bulge) {
  const s = new THREE.Shape(), r = Math.min(.06, w * .12); s.moveTo(-w / 2, -d); s.lineTo(w / 2, -d); s.lineTo(w / 2, -bulge);
  s.quadraticCurveTo(w / 2, -r * .2, w * .3, bulge * .55); s.quadraticCurveTo(0, bulge * 1.25, -w * .3, bulge * .55); s.quadraticCurveTo(-w / 2, -r * .2, -w / 2, -bulge); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: h - .04, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2, curveSegments: 7 });
  g.rotateX(-Math.PI / 2);   // shape y (depth) -> z towards the viewer is negative y: flip
  g.scale(1, 1, -1); g.translate(0, .02, 0); const ix = g.index; if (!ix) { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i += 3) { for (const a of [p, u]) { const n = a.itemSize; for (let k = 0; k < n; k++) { const q = a.array[(i + 1) * n + k]; a.array[(i + 1) * n + k] = a.array[(i + 2) * n + k]; a.array[(i + 2) * n + k] = q; } } } }
  g.computeVertexNormals(); return g;
}
const spineTex = (name, w, h, light) => tex(canvas(160, Math.round(160 * h / w), (g, W, H) => {
  const ink = light ? '#4a2a18' : CREAM; g.strokeStyle = g.fillStyle = ink; g.globalAlpha = .9;
  for (const y of [.05, .95]) { g.lineWidth = 5; g.beginPath(); g.moveTo(8, H * y); g.lineTo(W - 8, H * y); g.stroke(); g.lineWidth = 2; g.beginPath(); g.moveTo(8, H * (y + (y < .5 ? .018 : -.018))); g.lineTo(W - 8, H * (y + (y < .5 ? .018 : -.018))); g.stroke(); }
  g.globalAlpha = 1; g.translate(W / 2, H / 2); g.rotate(-Math.PI / 2); g.textAlign = 'center'; g.textBaseline = 'middle';
  let s = 92; g.font = `700 ${s}px Lora`; const m = g.measureText(name).width, max = H * .7; if (m > max) { s *= max / m; g.font = `700 ${s}px Lora`; } g.fillText(name, 0, 4);
}));

/** heroIds: books that can come to the front ({ index: leather }); gospels: [index, words] books shown side by side by thickness. */
export function makeKast(parent, names, rows, { heroIds = { 39: '#7c3b22', 2: '#25402f' }, gospels = [] } = {}) {
  const mk = (z, alpha) => { const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha }); r.setPixelRatio(.8); r.setSize(1080, 1920); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
    Object.assign(r.domElement.style, { position: 'absolute', left: 0, top: 0, zIndex: z }); parent.appendChild(r.domElement); return r; };
  const R = mk(1, false), R2 = mk(3, true); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#120c08'); scene.fog = new THREE.Fog('#120c08', 46, 78);
  const cam = new THREE.PerspectiveCamera(34, 1080 / 1920, 1, 120);
  const hemi = new THREE.HemisphereLight('#ffe9cf', '#2a180c', .75); scene.add(hemi);
  const key = new THREE.SpotLight('#ffdcae', 1900, 0, .62, .75, 1.75); key.position.set(-11, 15, 25); key.target.position.set(0, -1, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .03; key.shadow.camera.near = 10; key.shadow.camera.far = 60; key.shadow.radius = 5; scene.add(key, key.target);
  const rim = new THREE.PointLight('#8fe8cc', 60, 0, 1.8); rim.position.set(12, 6, 8); scene.add(rim);
  const L = leather(), leatherT = tex(L), leatherB = tex(L, false);
  // the room: a table and a dark wall that fades
  const table = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), new THREE.MeshStandardMaterial({ map: (() => { const t = woodTex('#5b3a23', '#1d0f07', 900); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(5, 3.4); t.offset.set(.27, .1); return t; })(), roughness: .95 })); table.rotation.x = -Math.PI / 2; table.position.set(0, -6.72, 0); table.receiveShadow = true; scene.add(table);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), new THREE.MeshStandardMaterial({ color: '#3a2a20', roughness: 1 })); wall.position.set(0, 10, -14); wall.receiveShadow = true; scene.add(wall);
  // ---- the Bible as a cupboard
  const W = 10.7, H = 11.7, D = 2.3, bible = new THREE.Group(); scene.add(bible);
  const wood = woodTex('#7a4d2c', '#2a1408', 40), woodV = woodTex('#6f4527', '#2a1408', 90, true), backT = woodTex('#4a2d19', '#160a04', 200, true);
  const M = (o) => new THREE.MeshStandardMaterial(o), add = (g, m, x, y, z, p = bible) => { const e = new THREE.Mesh(g, m); e.position.set(x, y, z); e.castShadow = e.receiveShadow = true; p.add(e); return e; };
  const pages = tex(canvas(64, 256, (g, w, h) => { g.fillStyle = '#e9dcbd'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(110,80,40,${.08 + rnd(i) * .22})`; g.fillRect(rnd(i + 50) * w, 0, 1, h); } })); pages.repeat.set(4, 1);
  const hide = M({ color: '#4a2418', map: leatherT, bumpMap: leatherB, bumpScale: 1.6, roughness: .52 });
  const big = leatherT.clone(); big.repeat.set(2.2, 2.2); big.needsUpdate = true; const bigB = leatherB.clone(); bigB.repeat.set(2.2, 2.2); bigB.needsUpdate = true; hide.map = big; hide.bumpMap = bigB;
  // RoundedBox uv runs 0..1 per side, so the repeat above gives the pore size
  add(new RoundedBoxGeometry(W + .5, H + .5, .34, 4, .14), hide, 0, 0, -D - .1);                     // back cover
  add(new RoundedBoxGeometry(.42, H + .5, D + .55, 4, .2), hide, -W / 2 - .12, 0, -D / 2 + .02);        // spine
  const pg = M({ map: pages, roughness: .95 }); add(new THREE.BoxGeometry(.22, H, D), pg, W / 2 - .02, 0, -D / 2); add(new THREE.BoxGeometry(W, .2, D), pg, 0, H / 2 - .02, -D / 2); add(new THREE.BoxGeometry(W, .2, D), pg, 0, -H / 2 + .02, -D / 2);
  const woodM = M({ map: wood, roughness: .5 }), woodVM = M({ map: woodV, roughness: .5 });
  add(new THREE.BoxGeometry(W - .3, H - .2, .12), M({ map: backT, roughness: .8 }), 0, 0, -D + .1);
  for (const x of [-1, 1]) add(new THREE.BoxGeometry(.24, H - .22, D - .12), woodVM, x * (W / 2 - .22), 0, -D / 2 + .04);
  add(new THREE.BoxGeometry(W - .4, .22, D - .12), woodM, 0, H / 2 - .2, -D / 2 + .04);
  const inW = W - .76, pitch = (H - .42) / rows.length, floorY = r => H / 2 - .3 - pitch * (r + 1) + .06;
  rows.forEach((_, r) => { const s = add(new RoundedBoxGeometry(W - .42, .2, D - .1, 3, .05), woodM, 0, floorY(r) - .1, -D / 2 + .06); });
  // front cover on its hinge
  const hinge = new THREE.Group(); hinge.position.set(-W / 2 - .2, 0, .12); bible.add(hinge);
  add(new RoundedBoxGeometry(W + .55, H + .5, .32, 4, .14), hide, W / 2 + .18, 0, .1, hinge);
  add(new THREE.PlaneGeometry(W + .1, H), M({ color: '#e5d6b4', roughness: 1 }), W / 2 + .18, 0, -.075, hinge).rotation.y = Math.PI;
  const front = tex(canvas(1060, 1170, (g, w, h) => { g.strokeStyle = g.fillStyle = CREAM; g.lineWidth = 6; g.strokeRect(70, 70, w - 140, h - 140); g.lineWidth = 2; g.strokeRect(86, 86, w - 172, h - 172);
    for (const [x, y] of [[70, 70], [w - 70, 70], [70, h - 70], [w - 70, h - 70]]) { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-13, -13, 26, 26); g.restore(); }
    g.fillRect(w / 2 - 19, 230, 38, 390); g.fillRect(w / 2 - 125, 338, 250, 38); g.font = '700 172px Lora'; g.textAlign = 'center'; g.fillText('BIJBEL', w / 2, 880); }));
  const foil = add(new THREE.PlaneGeometry(W - .1, H - .1), M({ map: front, transparent: true, roughness: .34, metalness: .25, color: '#fff' }), W / 2 + .22, 0, .268, hinge); foil.castShadow = false;
  const glow = new THREE.PointLight('#ffd9a0', 0, 0, 1.6); glow.position.set(3.4, 0, -1.2); bible.add(glow);
  // ---- the books
  const geoCache = {}, books = names.map((n, i) => {
    const r = rows.findIndex(([a, b]) => i >= a && i < b), [a, b] = rows[r], slot = inW / (b - a), w = slot - .035, h = pitch * (.7 + rnd(i + 3) * .16), d = 1.55, c = SKIN[Math.floor(rnd(i * 3 + 1.7) * SKIN.length)], lt = isLight(c);
    const g = new THREE.Group(); g.position.set(-inW / 2 + slot * (i - a + .5), floorY(r), -.62 - rnd(i + 40) * .1); bible.add(g);
    const m = M({ color: c, map: leatherT, roughness: .56, emissive: '#2dbe98', emissiveIntensity: 0 }), key_ = `${w.toFixed(3)}|${h.toFixed(3)}`;
    const body = add(geoCache[key_] ??= bookGeo(w, h, d, .13), m, 0, 0, 0, g);
    // raised bands on the spine and the foil title, on a curve that follows the spine
    const curve = (hh, off, W0 = w * .92) => { const p = new THREE.PlaneGeometry(W0, hh, 8, 1), q = p.attributes.position; for (let k = 0; k < q.count; k++) { const u = q.getX(k) / (w / 2); q.setZ(k, .135 * (1 - u * u) + off + .004); } p.computeVertexNormals(); return p; };
    const bm = M({ color: new THREE.Color(c).multiplyScalar(.62), roughness: .5 }); for (const y of [.105, .895]) { const e = add(curve(.05, .03), bm, 0, h * y, 0, g); e.castShadow = false; }
    const tm = M({ map: spineTex(n, w, h, lt), transparent: true, roughness: .4, metalness: .15, emissive: '#fff', emissiveIntensity: .0 }), title = add(curve(h * .98, .022), tm, 0, h / 2, 0, g); title.castShadow = false;
    return { g, m, tm, bm, c: new THREE.Color(c), base: g.position.clone(), h, w, i, col: c, name: n, tilt: (rnd(i + 77) - .5) * .02 };
  });
  // ---- a book in the hand: its own light layer above the blurred shelf
  const s2 = new THREE.Scene(), cam2 = new THREE.PerspectiveCamera(34, 1080 / 1920, 1, 90); cam2.position.set(0, 0, 30);
  s2.add(new THREE.HemisphereLight('#fff0dc', '#3a2415', 1.15)); const k2 = new THREE.DirectionalLight('#ffe2ba', 3.1); k2.position.set(-6, 8, 14); s2.add(k2); const r2 = new THREE.DirectionalLight('#9df0d6', .9); r2.position.set(9, 2, -3); s2.add(r2);
  const hero = (i, nr, col) => { const w = 5.6, h = 8, d = 1.5, g = new THREE.Group(), lt = isLight(col), ink = lt ? '#4a2a18' : CREAM, hm = M({ color: col, map: big, bumpMap: bigB, bumpScale: 1.4, roughness: .5 }); s2.add(g);
    for (const z of [d / 2, -d / 2]) add(new RoundedBoxGeometry(w, h, .2, 4, .08), hm, 0, 0, z, g);
    const sp = add(new THREE.CylinderGeometry(d / 2 + .1, d / 2 + .1, h, 24, 1, false, Math.PI, Math.PI), hm, -w / 2 + .1, 0, 0, g); sp.scale.x = .55;
    for (const y of [-.36, -.12, .12, .36]) { const e = add(new THREE.CylinderGeometry(d / 2 + .16, d / 2 + .16, .2, 24, 1, false, Math.PI, Math.PI), hm, -w / 2 + .1, h * y, 0, g); e.scale.x = .58; }
    add(new THREE.BoxGeometry(w - .35, h - .3, d - .12), pg, -.02, 0, 0, g);
    const f = tex(canvas(840, 1200, (q, W, H) => { q.strokeStyle = q.fillStyle = ink; q.lineWidth = 6; q.strokeRect(58, 58, W - 116, H - 116); q.lineWidth = 2; q.strokeRect(74, 74, W - 148, H - 148); q.textAlign = 'center'; q.textBaseline = 'middle';
      q.font = '700 380px Lora'; q.fillText(nr, W / 2, 440); q.fillRect(W / 2 - 90, 690, 180, 6); let s = 142; q.font = `700 ${s}px Lora`; const m = q.measureText(names[i]).width; if (m > 640) { s *= 640 / m; q.font = `700 ${s}px Lora`; } q.fillText(names[i], W / 2, 830); }));
    add(new THREE.PlaneGeometry(w - .04, h - .04), M({ map: f, transparent: true, roughness: .36, metalness: .2 }), 0, 0, d / 2 + .104, g); g.visible = false; return g; };
  const heroes = Object.fromEntries(Object.entries(heroIds).map(([i, c]) => [i, hero(+i, String(+i + 1), c)]));
  // four books upright, as thick as they are long (words)
  const GH = 8.4, gTotal = gospels.reduce((n, g) => n + g.words, 0), row4 = new THREE.Group(); s2.add(row4); let gx = -4.7;
  const stand = gospels.map((g, n) => { const gap = .28, w = (9.4 - gap * (gospels.length - 1)) * g.words / gTotal, o = new THREE.Group(); o.position.set(gx + w / 2, -4.6, 0); gx += w + gap; row4.add(o);
    const m = M({ color: g.col, map: leatherT, roughness: .5 }); add(bookGeo(w, GH, 2.4, .22), m, 0, 0, 0, o);
    const c4 = (hh, off, y, mat) => { const p4 = new THREE.PlaneGeometry(w * .92, hh, 10, 1), q = p4.attributes.position; for (let k = 0; k < q.count; k++) { const u = q.getX(k) / (w / 2); q.setZ(k, .23 * (1 - u * u) + off); } p4.computeVertexNormals(); add(p4, mat, 0, y, 0, o); };
    const bm = M({ color: new THREE.Color(g.col).multiplyScalar(.6), roughness: .5 }); for (const y of [.1, .9]) c4(.16, .06, GH * y, bm);
    const tm = M({ map: spineTex(g.name, w, GH, isLight(g.col)), transparent: true, roughness: .4 }); c4(GH * .98, .04, GH / 2, tm);
    return { o, m, tm, bm, c: new THREE.Color(g.col), x: o.position.x, w }; });
  const v = new THREE.Vector3(), green = new THREE.Color('#2dbe98');
  return { books, pitch,
    /** s: { open 0..1.., peek, land, shake:[x,y,r], pull (0 = Bible on the table, 1 = shelf fills the picture), sway, zoom, look, light, books: i -> {in, y, z, br, glow, s}, hero: {i,k,age} } */
    draw(s) {
      const e = s.pull; bible.position.set(s.shake[0], (1 - e) * (s.land * 0) + (1 - s.land) * 5 + s.shake[1], 0); bible.rotation.set((1 - e) * -.04, (1 - e) * (.34 + (1 - s.land) * .5), s.shake[2] + (1 - s.land) * -.16);
      hinge.rotation.y = -(s.open * 2.25 + s.peek); hinge.visible = s.open < .995; glow.intensity = s.glow * 120;
      const dist = 47 + (33.2 - 47) * e - s.zoom * 9; cam.position.set(s.look[0] * .75 + s.sway * 2.2, .6 + (1 - e) * 2.2 + s.look[1] * .75 + s.sway * .5, dist); cam.lookAt(s.look[0], (1 - e) * .9 + s.look[1] + -.75 * e, 0);
      key.intensity = 1900 * s.light; hemi.intensity = .75 * s.light; rim.intensity = 60 * s.light;
      for (const b of books) { const q = s.books(b.i); b.g.visible = q.in > .01; if (!b.g.visible) continue; b.g.position.set(b.base.x, b.base.y + q.y + (1 - Math.min(1, q.in)) * .5, b.base.z + q.z + (1 - Math.min(1, q.in)) * 3.2); b.g.scale.setScalar(q.s || 1); b.g.rotation.z = b.tilt + (1 - Math.min(1, q.in)) * .25;
        b.m.color.copy(b.c).multiplyScalar(q.br); b.bm.color.copy(b.c).multiplyScalar(q.br * .62); b.tm.color.setScalar(Math.min(1.25, .12 + q.br * .9)); b.m.emissiveIntensity = q.glow * .035; }
      R.domElement.style.visibility = 'visible'; if (s.shelf !== false) R.render(scene, cam);
      // hero: one book, or a list of { i, k, age, x, sc }; four: k per standing book + pick (the one that steps forward)
      const hs = [].concat(s.hero || []); row4.visible = !!s.four;
      R2.domElement.style.visibility = hs.length || s.four ? 'visible' : 'hidden'; for (const i in heroes) heroes[i].visible = hs.some(h => h.i == i);
      for (const h of hs) { const g = heroes[h.i], b = books[h.i], k = h.k, c = Math.min(1, k); v.copy(b.g.position).project(cam); const u = 30 * Math.tan(17 * Math.PI / 180), sx = v.x * u * 1080 / 1920, sy = v.y * u;
        g.position.set(sx * (1 - c) + (h.x || 0) * c, (sy + .6) * (1 - c) + .75, 0); g.scale.setScalar((.2 + .74 * k + h.age * .012) * (h.sc || 1)); g.rotation.set(.04 * c, 1.45 * (1 - c) + .36 * (h.x > 0 ? -1 : 1) - h.age * .07, -.05 * c + (h.rz || 0)); }
      if (s.four) stand.forEach((e, n) => { const k = s.four.k[n], up = n === s.four.i ? s.four.pick : 0, dim = 1 - .72 * (n === s.four.i ? 0 : s.four.pick); e.o.position.set(e.x, -4.6 + (1 - k) * 14, up * 3); e.o.rotation.z = (1 - Math.min(1, k)) * .3; e.o.visible = k > 0; e.m.color.copy(e.c).multiplyScalar(dim); e.tm.color.setScalar(dim); e.bm.color.copy(e.c).multiplyScalar(.6 * dim); });
      if (hs.length || s.four) R2.render(s2, cam2);
    } };
}
