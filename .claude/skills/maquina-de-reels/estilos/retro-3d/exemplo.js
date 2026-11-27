/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — exemplo do estilo Retrô 3D (/retro3d). Licença pessoal e intransferível. */
// Cena do kit (estilos/ANIMACAO.md): objeto { init(raiz, ctx), seek(t) } — t = segundos desde o começo da cena, tudo determinístico.
// Usar na Máquina (.trabalho/cenas.js):  window.CENA = { filme(ctx) { KIT.cena(MINHA_CENA, ctx); } };
// Ajudantes do kit: cl, lerp, p(t,a,d), E.o/o5/io/i/s/back/el, rnd(semente), add(pai,html), sv(pai,tag,attrs), pathPts(d,passo), cue(t,som,vol), fr(t).
// RETRÔ 3D — cutscene de game antigo: "Dia 1. Cidade grande. Uma mochila. Um plano. Agora é a vez dele."
window.EXEMPLO = (() => {
  const RW = 270, RH = 480; let R, scene, cam, q, qx, hero = {}, bus, caps = [], title;
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const L = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c, flatShading: true }, o));
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (r1, r2, h, m, s = 6) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, s), m);
  function facade(base, win, lit) { return tex(32, 64, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { x.fillStyle = rnd(i * 7 + j * 13 + base.length) < lit ? '#f3d27a' : win; x.fillRect(2 + i * 8, 3 + j * 8, 5, 5); } x.fillStyle = 'rgba(0,0,0,.15)'; for (let j = 0; j < 8; j++) x.fillRect(0, 8 + j * 8, w, 1); }); }
  function building(x, z, w, h, d, base, win, lit) { const t = facade(base, win, lit); t.repeat.set(w / 4, h / 8); const m = [L('#fff', { map: t }), L('#fff', { map: t }), L(base), L(base), L('#fff', { map: t }), L('#fff', { map: t })]; const b = box(w, h, d, m); b.position.set(x, h / 2, z); scene.add(b); return b; }
  function makeHero() {
    const g = new THREE.Group(), skin = L('#e0a87c'), jacket = L('#c8413a'), jeans = L('#36507e'), shoe = L('#2a2a2a'), hair = L('#2b1d16'), bag = L('#3f7d4e');
    const face = tex(16, 16, (x) => { x.fillStyle = '#e0a87c'; x.fillRect(0, 0, 16, 16); x.fillStyle = '#2b1d16'; x.fillRect(0, 0, 16, 4); x.fillStyle = '#1b1b1b'; x.fillRect(4, 7, 2, 2); x.fillRect(10, 7, 2, 2); x.fillStyle = '#b5704f'; x.fillRect(7, 9, 2, 2); x.fillStyle = '#8a3b2b'; x.fillRect(6, 12, 4, 1); });
    const head = box(.5, .55, .48, [skin, skin, hair, skin, L('#fff', { map: face }), hair]); head.position.y = 1.72; g.add(head); hero.head = head;
    const hr = box(.54, .16, .52, hair); hr.position.set(0, 2.02, -.02); g.add(hr);
    const torso = box(.66, .78, .38, jacket); torso.position.y = 1.08; g.add(torso);
    const zip = box(.04, .7, .02, L('#e9e2d0')); zip.position.set(0, 1.08, .2); g.add(zip);
    const pack = box(.5, .62, .26, bag); pack.position.set(0, 1.12, -.32); g.add(pack); const flap = box(.52, .16, .28, L('#2f6440')); flap.position.set(0, 1.4, -.32); g.add(flap);
    const limb = (r, h, m, x, y) => { const piv = new THREE.Group(); piv.position.set(x, y, 0); const c = cyl(r, r * .85, h, m); c.position.y = -h / 2; piv.add(c); g.add(piv); return piv; };
    hero.armL = limb(.11, .7, jacket, -.42, 1.44); hero.armR = limb(.11, .7, jacket, .42, 1.44);
    [hero.armL, hero.armR].forEach(a => { const hd = box(.16, .16, .16, skin); hd.position.y = -.76; a.add(hd); });
    hero.legL = limb(.14, .72, jeans, -.17, .7); hero.legR = limb(.14, .72, jeans, .17, .7);
    [hero.legL, hero.legR].forEach(l => { const s = box(.24, .14, .36, shoe); s.position.set(0, -.74, .06); l.add(s); });
    const sh = new THREE.Mesh(new THREE.CircleGeometry(.55, 10), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .35 })); sh.rotation.x = -Math.PI / 2; sh.position.y = .02; g.add(sh);
    hero.g = g; scene.add(g);
  }
  function makeBus() {
    const g = new THREE.Group(), side = tex(64, 16, (x) => { x.fillStyle = '#e4b528'; x.fillRect(0, 0, 64, 16); x.fillStyle = '#26323f'; for (let i = 0; i < 7; i++) x.fillRect(3 + i * 8.6, 3, 7, 6); x.fillStyle = '#2f6fb0'; x.fillRect(0, 11, 64, 2); });
    const b = box(6.2, 2.1, 1.9, [L('#e4b528'), L('#e4b528'), L('#d8a91f'), L('#555'), L('#fff', { map: side }), L('#fff', { map: side })]); b.position.y = 1.35; g.add(b);
    const wsh = box(.05, 1.0, 1.6, L('#26323f')); wsh.position.set(-3.11, 1.75, 0); g.add(wsh);
    [[-2, .95], [2, .95], [-2, -.95], [2, -.95]].forEach(([x, z]) => { const w = cyl(.42, .42, .3, L('#1e1e1e'), 8); w.rotation.x = Math.PI / 2; w.position.set(x, .42, z); g.add(w); });
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 2.4), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .3 })); sh.rotation.x = -Math.PI / 2; sh.position.y = .02; g.add(sh);
    bus = g; scene.add(g);
  }
  return {
    init(root) {
      add(root, '<div class="abs" style="inset:0;background:#000"></div>');
      q = add(root, `<canvas width="${RW}" height="${RH}" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>`); qx = q.getContext('2d', { willReadFrequently: true });
      const gl = document.createElement('canvas'); gl.width = RW; gl.height = RH;
      R = new THREE.WebGLRenderer({ canvas: gl, antialias: false, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.SRGBColorSpace;
      scene = new THREE.Scene(); scene.background = new THREE.Color('#a9c6dd'); scene.fog = new THREE.Fog('#c9d6df', 22, 70);
      scene.add(new THREE.AmbientLight('#ffffff', 1.25)); const sun = new THREE.DirectionalLight('#fff1d6', 1.6); sun.position.set(5, 10, 6); scene.add(sun);
      const road = tex(32, 32, (x) => { x.fillStyle = '#4a4c52'; x.fillRect(0, 0, 32, 32); for (let i = 0; i < 60; i++) { x.fillStyle = rnd(i) > .5 ? '#53555c' : '#43454b'; x.fillRect(rnd(i * 3) * 32, rnd(i * 5) * 32, 1, 1); } x.fillStyle = '#e8d06a'; x.fillRect(0, 15, 14, 2); }); road.repeat.set(30, 1);
      const rd = new THREE.Mesh(new THREE.PlaneGeometry(120, 6), L('#fff', { map: road })); rd.rotation.x = -Math.PI / 2; rd.position.set(0, 0, 3.6); scene.add(rd);
      const walk = tex(16, 16, (x) => { x.fillStyle = '#9b9a95'; x.fillRect(0, 0, 16, 16); x.fillStyle = '#86857f'; x.fillRect(0, 0, 16, 1); x.fillRect(0, 0, 1, 16); }); walk.repeat.set(60, 6);
      const sw = new THREE.Mesh(new THREE.PlaneGeometry(120, 12), L('#fff', { map: walk })); sw.rotation.x = -Math.PI / 2; sw.position.set(0, .01, -5.4); scene.add(sw);
      const curb = box(120, .2, .3, L('#c9c7c0')); curb.position.set(0, .1, .6); scene.add(curb);
      // a torre (destino) e a cidade
      building(0, -14, 9, 34, 6, '#6f8597', '#2b3a4a', .25); const door = box(2.4, 3, .2, L('#2a2e35')); door.position.set(0, 1.5, -10.95); scene.add(door); const awn = box(4, .3, 1.4, L('#b23a34')); awn.position.set(0, 3.4, -10.4); scene.add(awn);
      [[-9, -13, 7, 18, '#b58a64'], [9.5, -13, 8, 22, '#8a6f62'], [-17, -14, 7, 26, '#7e8a6e'], [18, -15, 8, 14, '#a07a5a'], [-5, 14, 8, 12, '#9a8a74'], [8, 15, 10, 16, '#7b8694']].forEach(([x, z, w, h, c], i) => building(x, z, w, h, 6, c, '#2b3a4a', .2 + i * .04));
      // ponto de ônibus, postes, árvores
      const pole = cyl(.06, .06, 2.6, L('#555'), 6); pole.position.set(2.2, 1.3, .3); scene.add(pole); const sign = box(.7, .5, .06, L('#2f6fb0')); sign.position.set(2.2, 2.45, .3); scene.add(sign);
      for (let i = -3; i <= 3; i++) { const lp = cyl(.07, .09, 4, L('#3a3a40'), 6); lp.position.set(i * 9 + 6.5, 2, .3); scene.add(lp); const tr = cyl(0, .9, 2.2, L('#3f7a3e'), 6); tr.position.set(i * 9 + 4.5, 2.6, -1.2); scene.add(tr); const tk = cyl(.12, .14, 1.4, L('#6b4a2c'), 5); tk.position.set(i * 9 + 4.5, .7, -1.2); scene.add(tk); }
      const sw2 = new THREE.Mesh(new THREE.PlaneGeometry(120, 14), L('#fff', { map: walk })); sw2.rotation.x = -Math.PI / 2; sw2.position.set(0, .01, 13.6); scene.add(sw2); const curb2 = box(120, .2, .3, L('#c9c7c0')); curb2.position.set(0, .1, 6.6); scene.add(curb2);
      makeHero(); makeBus();
      cam = new THREE.PerspectiveCamera(48, RW / RH, .1, 120);
      title = add(root, '<div class="abs" style="left:0;right:0;top:300px;text-align:center;font:800 96px Inter;color:#fff;letter-spacing:.12em;text-shadow:4px 4px 0 #000,-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000;opacity:0">DIA 1</div>');
      const cap = add(root, '<div class="abs" style="left:70px;right:70px;top:1300px"></div>'); if (window.KIT) cap.style.display = 'none';   // na Máquina a legenda é a do motor
      caps = [[1.1, 3.35, 'Cidade grande.'], [3.45, 5.1, 'Uma mochila.'], [5.1, 6.85, 'Um plano.'], [6.9, 10.4, 'Agora é a vez dele.']].map(([a, b, h]) => ({ a, b, h, el: add(cap, `<div class="abs" style="left:0;right:0;top:0;padding:22px 30px;background:rgba(6,10,24,.72);border:4px solid #e8e8f0;border-radius:6px;font:700 52px Inter;color:#fff;text-shadow:3px 3px 0 #000;text-align:center"></div>`) }));
      [[.6, 'riser', .2], [.75, 'whoosh', .3], [1.1, 'blip', .3], [3.4, 'cut', .3], [3.5, 'blip', .25], [5.1, 'blip', .25], [6.85, 'cut', .3], [6.95, 'blip', .25], [7.4, 'thud', .15], [7.85, 'thud', .15], [8.3, 'thud', .15], [8.75, 'thud', .15], [9.6, 'ding', .3]].forEach(([t, n, v]) => cue(t, n, v));
      return true;
    },
    seek(t) {
      // ônibus sai e revela o herói
      const bu = E.i(p(t, .6, 2.2)); bus.position.set(1.5 - 30 * bu, 0, 2.5);
      // herói: parado de frente → vira pra torre → anda até ela
      const turn = E.io(p(t, 3.45, .5)), walkU = p(t, 7.1, 3.2), stepPh = (t - 7.1) * 6.3;
      hero.g.rotation.y = Math.PI * turn; hero.g.position.set(0, 0, -6.2 * walkU);
      const sw = t > 7.1 ? Math.sin(stepPh) * .55 : 0, br = Math.sin(t * 2.2) * .02;
      hero.legL.rotation.x = sw; hero.legR.rotation.x = -sw; hero.armL.rotation.x = -sw * .8 + br; hero.armR.rotation.x = sw * .8 - br; hero.g.position.y = t > 7.1 ? Math.abs(Math.sin(stepPh)) * .06 : br * .5;
      hero.head.rotation.x = t > 3.6 && t < 7.1 ? -.35 * E.io(p(t, 3.9, .6)) : 0;
      // câmera de cutscene (cortes secos)
      if (t < 3.4) { const u = E.io(p(t, 0, 3.4)); cam.position.set(lerp(5.5, 4.2, u), lerp(2.0, 1.8, u), lerp(10.5, 8.5, u)); cam.lookAt(lerp(-1, 0, u), 1.4, 0); }
      else if (t < 6.9) { const u = E.io(p(t, 3.4, 3.5)); cam.position.set(lerp(.55, .45, u), lerp(1.1, 1.0, u), lerp(4.2, 3.6, u)); cam.lookAt(lerp(-.3, -.25, u), lerp(2.5, 3.3, u), -12); }
      else { const u = E.io(p(t, 6.9, 3.4)); const hz = hero.g.position.z; cam.position.set(lerp(.9, .7, u), lerp(1.6, 1.8, u), hz + lerp(10, 8.5, u)); cam.lookAt(lerp(-.2, -.1, u), lerp(1.18, .68, u), hz - 6); }
      cam.updateMatrixWorld(); R.render(scene, cam);
      // 15 bits com pontilhado ordenado, depois ampliação suave (bilinear)
      qx.drawImage(R.domElement, 0, 0); const id = qx.getImageData(0, 0, RW, RH), d = id.data;
      for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) { const i = (y * RW + x) * 4, b = (BAY[(y & 3) * 4 + (x & 3)] / 16 - .5) * 8; for (let k = 0; k < 3; k++) d[i + k] = Math.max(0, Math.min(255, Math.round((d[i + k] + b) / 8) * 8)); }
      qx.putImageData(id, 0, 0);
      title.style.opacity = (p(t, .9, .2) * (1 - p(t, 3.1, .25))).toFixed(2);
      caps.forEach(c => { const on = t >= c.a && t < c.b; c.el.style.display = on ? '' : 'none'; if (on) c.el.textContent = c.h.slice(0, Math.ceil((t - c.a) * 30)); });
    }
  };
})();
