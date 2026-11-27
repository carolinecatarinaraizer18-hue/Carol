/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — exemplo do estilo Blocos de Montar (/blocos). Licença pessoal e intransferível. */
// Cena do kit (estilos/ANIMACAO.md): objeto { init(raiz, ctx), seek(t) } — t = segundos desde o começo da cena, tudo determinístico.
// Usar na Máquina (.trabalho/cenas.js):  window.CENA = { filme(ctx) { KIT.cena(MINHA_CENA, ctx); } };
// Ajudantes do kit: cl, lerp, p(t,a,d), E.o/o5/io/i/s/back/el, rnd(semente), add(pai,html), sv(pai,tag,attrs), pathPts(d,passo), cue(t,som,vol), fr(t).
// BLOCOS DE MONTAR — "Todo negócio começa pequeno. Um bloco por dia… até virar a sua loja."
window.EXEMPLO = (() => {
  const W = 1080, H = 1920; let R, scene, cam, bricks = [], caps = [];
  const COL = { red: '#d4352b', white: '#f3f2ec', blue: '#2c62c6', yel: '#f4c21c', green: '#2f9d4b', dgreen: '#23733a', brown: '#7b4a2a', gray: '#8c9097', dgray: '#4a4e55', glass: '#8fd0ff' };
  const mats = {}; const M = (k, o = {}) => mats[k + JSON.stringify(o)] || (mats[k + JSON.stringify(o)] = new THREE.MeshPhysicalMaterial(Object.assign({ color: COL[k] || k, roughness: .28, clearcoat: .6, clearcoatRoughness: .25, envMapIntensity: .55 }, o)));
  function RBox(w, h, d, r, s = 4) { const g = new THREE.BoxGeometry(w, h, d, s, s, s), pos = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(); const ix = w / 2 - r, iy = h / 2 - r, iz = d / 2 - r; for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); c.set(cl(v.x, -ix, ix), cl(v.y, -iy, iy), cl(v.z, -iz, iz)); n.subVectors(v, c); if (n.lengthSq() > 1e-9) n.normalize().multiplyScalar(r); v.copy(c).add(n); pos.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
  const geoC = {}; const G = (w, h, d) => geoC[[w, h, d]] || (geoC[[w, h, d]] = RBox(w - .04, h - .02, d - .04, .055));
  const STUD = new THREE.CylinderGeometry(.3, .3, .18, 24), STUDT = new THREE.CylinderGeometry(.3, .3, .18, 24);
  // peça: w x d studs, altura h (1.2 tijolo, .4 placa); studs em cima (a menos que tile)
  function piece(w, d, h, col, x, y, z, t0, o = {}) {
    const g = new THREE.Group(); const m = M(col, o.mat || {});
    const b = new THREE.Mesh(G(w, h, d), m); b.castShadow = b.receiveShadow = true; g.add(b);
    if (!o.tile) for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) { const s = new THREE.Mesh(STUD, m); s.position.set(i - (w - 1) / 2, h / 2 + .09, j - (d - 1) / 2); s.castShadow = true; g.add(s); }
    if (o.print) { const tm = new THREE.Mesh(new THREE.PlaneGeometry(w - .3, h - .14), new THREE.MeshPhysicalMaterial({ map: o.print, transparent: true, roughness: .3, clearcoat: .5 })); tm.position.set(0, 0, d / 2 + .002); g.add(tm); }
    g.position.set(x, y + h / 2, z); scene.add(g); const B = { g, x, y: y + h / 2, z, t0, rot: o.rot || 0 }; bricks.push(B); return B;
  }
  function printTex(txt) { const c = document.createElement('canvas'); c.width = 512; c.height = 160; const x = c.getContext('2d'); x.fillStyle = '#d4352b'; x.font = '700 118px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 256, 86); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  function build() {
    // base verde 20x20 (sem animação)
    const bp = new THREE.Mesh(RBox(22, .4, 22, .06, 2), M('green')); bp.position.y = -.2; bp.receiveShadow = true; scene.add(bp);
    const sI = new THREE.InstancedMesh(STUD, M('green'), 22 * 22); let k = 0; const mm = new THREE.Matrix4(); for (let i = 0; i < 22; i++) for (let j = 0; j < 22; j++) { mm.makeTranslation(i - 10.5, .09, j - 10.5); sI.setMatrixAt(k++, mm); } sI.receiveShadow = sI.castShadow = true; scene.add(sI);
    const L = 1.2; // altura do tijolo
    // 1º tijolo (vermelho) — o começo pequeno
    piece(4, 1, L, 'red', -2, 0, 2.5, .05);
    // paredes: frente z=2.5 (x -4..3), fundo z=-2.5, lados x=-3.5/3.5. aberturas: porta x -3..-2 (camadas 0-2), vitrine x 0..2 (camadas 1-2)
    const T0 = [3.1, 3.85, 4.6, 5.3];
    const lay = (Ly, col, list, t) => list.forEach(([w, d, x, z], i) => piece(w, d, L, col, x, Ly * L, z, t + i * .055));
    lay(0, 'red', [[2, 1, 1, 2.5], [2, 1, 3, 2.5], [1, 4, -3.5, 0], [1, 4, 3.5, 0], [4, 1, -2, -2.5], [4, 1, 2, -2.5]], T0[0]);
    lay(1, 'white', [[1, 1, -3.5, 2.5], [2, 1, -.5, 2.5], [1, 1, 3.5, 2.5], [1, 4, -3.5, -.5], [1, 4, 3.5, -.5], [4, 1, -1, -2.5], [2, 1, 2, -2.5], [1, 1, -3.5, 1.5], [1, 1, 3.5, 1.5]], T0[1]);
    lay(2, 'white', [[1, 1, -3.5, 2.5], [2, 1, -.5, 2.5], [1, 1, 3.5, 2.5], [1, 4, -3.5, 0], [1, 4, 3.5, 0], [4, 1, -2, -2.5], [4, 1, 2, -2.5]], T0[2]);
    lay(3, 'white', [[4, 1, -2, 2.5], [4, 1, 2, 2.5], [1, 4, -3.5, -.5], [1, 4, 3.5, -.5], [4, 1, -1, -2.5], [2, 1, 2, -2.5], [1, 1, -3.5, 1.5], [1, 1, 3.5, 1.5]], T0[3]);
    // vidro da vitrine e porta (peças sem studs)
    piece(3, .3, 2 * L, 'glass', 1.5 - .5, L, 2.4, 7.85, { tile: true, mat: { transmission: .6, transparent: true, opacity: .55, roughness: .05, thickness: .2 } });
    piece(2, .3, 3 * L, 'brown', -2.5, 0, 2.4, 7.95, { tile: true });
    // telhado: placas azuis em 2 ondas + toldo listrado + placa LOJA
    const RT = 4 * L; [[8, 3, 0, 1.5], [8, 3, 0, -1.5]].forEach(([w, d, x, z], i) => piece(w, d, .4, 'blue', x, RT, z, 6.5 + i * .35));
    [[4, 2, -2, 0], [4, 2, 2, 0]].forEach(([w, d, x, z], i) => piece(w, d, .4, 'blue', x, RT + .4, z, 7.15 + i * .12));
    for (let i = 0; i < 4; i++) piece(1, 2, .4, i % 2 ? 'white' : 'red', -.0 + i - .0 - .5 + 0, 2 * L + .4 + .0, 3.3, 7.45 + i * .06);
    piece(4, 1, L, 'white', 1.0, RT + .8, 2.5, 7.75, { tile: true, print: printTex('LOJA') });
    // árvore de peças redondas + poste
    const cyl = (r, h, col, x, y, z, t0) => { const g = new THREE.Group(); const m = M(col); const c = new THREE.Mesh(new THREE.CylinderGeometry(r - .02, r - .02, h - .02, 32), m); c.castShadow = c.receiveShadow = true; g.add(c); const s = new THREE.Mesh(STUD, m); s.position.y = h / 2 + .09; g.add(s); g.position.set(x, y + h / 2, z); scene.add(g); bricks.push({ g, x, y: y + h / 2, z, t0, rot: 0 }); };
    [0, 1, 2].forEach(i => cyl(.5, L, 'brown', -6.5, i * L, 1.5, 8.2 + i * .07));
    [[1.6, 3.6, 8.45], [1.25, 4.0, 8.55], [.9, 4.4, 8.65], [.5, 4.8, 8.75]].forEach(([r, y, t0]) => cyl(r, .4, 'dgreen', -6.5, y, 1.5, t0));
    [[1.45, 3.2, 8.4]].forEach(([r, y, t0]) => cyl(r, .4, 'green', -6.5, y, 1.5, t0));
    [0, 1, 2, 3].forEach(i => cyl(.25, L, 'dgray', 6, i * L, 3.5, 8.9 + i * .05)); cyl(.6, .4, 'yel', 6, 4 * L, 3.5, 9.15);
  }
  // câmera em trilho
  const KEYS = [[0, [-.4, 4.2, 14.2], [-2, .7, 2.5]], [2.9, [.8, 4.6, 13.2], [-1.8, .8, 2.3]], [3.4, [2.5, 6.5, 17.5], [-1, 1.4, 1.4]], [6.4, [7, 10, 24], [0, 2.2, 0]], [10.3, [13.5, 12.5, 27.5], [-1.3, 2.4, 0]]];
  function camAt(t) { let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++; const [a, pa, la] = KEYS[i], [b, pb, lb] = KEYS[i + 1], u = E.io(cl((t - a) / (b - a))); return [pa.map((v, k) => lerp(v, pb[k], u)), la.map((v, k) => lerp(v, lb[k], u))]; }
  return {
    init(root) {
      add(root, '<div class="abs" style="inset:0;background:linear-gradient(#f6efe2,#e9dccb)"></div>');
      const cv = add(root, `<canvas width="${W}" height="${H}" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>`);
      R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true, alpha: true }); R.setPixelRatio(1); R.setSize(W, H, false);
      R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .82; R.outputColorSpace = THREE.SRGBColorSpace;
      scene = new THREE.Scene();
      // reflexos de estúdio (softboxes) via PMREM
      const env = new THREE.Scene(); const room = new THREE.Mesh(new THREE.BoxGeometry(40, 30, 40), new THREE.MeshBasicMaterial({ color: '#c9c3b8', side: THREE.BackSide })); env.add(room);
      [[0, 14, 0, 30, 1, 30, 3.5], [-18, 6, 6, 1, 12, 16, 2.2], [18, 8, -4, 1, 10, 12, 1.6]].forEach(([x, y, z, a, b, c, k]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k * .96) })); m.position.set(x, y, z); env.add(m); });
      const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(env, .04).texture;
      scene.add(new THREE.HemisphereLight('#fff8ee', '#b8c9b0', .55));
      const key = new THREE.DirectionalLight('#fff2df', 2.2); key.position.set(-8, 16, 10); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 }); key.shadow.radius = 4; key.shadow.bias = -.0004; scene.add(key);
      const rim = new THREE.DirectionalLight('#dfe9ff', .8); rim.position.set(10, 8, -12); scene.add(rim);
      cam = new THREE.PerspectiveCamera(40, W / H, .1, 300);
      build();
      const cap = add(root, '<div class="abs" style="left:0;right:0;top:1330px;display:flex;justify-content:center"></div>'); if (window.KIT) cap.style.display = 'none';   // na Máquina a legenda é a do motor
      const tile = h => `<div style="position:relative;padding:22px 44px 26px;background:#f4c21c;border-radius:18px;box-shadow:0 10px 0 #c99a10,0 22px 34px rgba(60,40,10,.28);font:700 64px Fredoka;color:#2a241c;letter-spacing:.01em;white-space:nowrap">${[0, 1, 2, 3].map(i => `<i style="position:absolute;top:-14px;left:calc(${10 + i * 24}% + 4px);width:48px;height:18px;border-radius:9px 9px 3px 3px;background:#f4c21c;box-shadow:inset 0 -5px 0 #d9a915"></i>`).join('')}${h}</div>`;
      caps = [[.2, 1.6, 'Todo negócio'], [1.6, 3.05, 'começa pequeno.'], [3.1, 4.7, 'Um bloco'], [4.7, 6.45, 'por dia…'], [6.5, 8.3, 'até virar'], [8.3, 10.4, 'a sua <span style="color:#d4352b">loja</span>.']].map(([a, b, h]) => ({ a, b, el: add(cap, `<div class="abs" style="left:50%;top:0;transform:translateX(-50%)">${tile(h)}</div>`) }));
      bricks.forEach(b => cue(b.t0 + .38, 'snap', .12 + rnd(b.t0) * .08)); cue(.43, 'thud', .4); cue(3.05, 'whoosh', .25); cue(6.45, 'whoosh', .25); cue(7.75 + .38, 'pop', .35); cue(9.3, 'shimmer', .3);
      return document.fonts.load('700 64px Fredoka').then(() => true);
    },
    seek(t) {
      bricks.forEach(b => { const fall = .38, u = cl((t - b.t0) / fall); if (t < b.t0) { b.g.visible = false; return; } b.g.visible = true; const yy = b.y + 7 * (1 - u * u) * (u < 1 ? 1 : 0); const st = t - b.t0 - fall, bounce = st > 0 ? .1 * Math.exp(-st * 14) * Math.sin(st * 32) : 0; b.g.position.set(b.x, yy + Math.max(0, bounce), b.z); b.g.rotation.y = (1 - u) * .25; b.g.rotation.z = st > 0 ? .02 * Math.exp(-st * 12) * Math.sin(st * 30) : 0; });
      const [p0, l0] = camAt(t); cam.position.set(...p0); cam.lookAt(...l0); cam.updateMatrixWorld();
      R.render(scene, cam);
      caps.forEach(c => { const u = p(t, c.a, .3), o = t < c.a || t >= c.b ? 0 : Math.min(1, 1 - p(t, c.b - .1, .1)); c.el.style.opacity = o.toFixed(2); c.el.style.transform = `translateX(-50%) translateY(${(-60 * (1 - E.back(u, 2.2))).toFixed(1)}px)`; });
    }
  };
})();
