/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — exemplo do estilo Explicador 3D (/explicador3d). Licença pessoal e intransferível. */
// Cena do kit (estilos/ANIMACAO.md): objeto { init(raiz, ctx), seek(t) } — t = segundos desde o começo da cena, tudo determinístico.
// Usar na Máquina (.trabalho/cenas.js):  window.CENA = { filme(ctx) { KIT.cena(MINHA_CENA, ctx); } };
// Ajudantes do kit: cl, lerp, p(t,a,d), E.o/o5/io/i/s/back/el, rnd(semente), add(pai,html), sv(pai,tag,attrs), pathPts(d,passo), cue(t,som,vol), fr(t).
// EXPLICADOR 3D — "Por que o avião não cai? A asa empurra o ar pra baixo… e o ar empurra a asa pra cima."
window.EXEMPLO = (() => {
  const W = 1080, H = 1920; let R, scene, cam, plane, clouds = [], setB, foil, parts, lines = [], arrowsDown = [], lift, caps = [], lbl;
  const clay = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: .42, clearcoat: .35, clearcoatRoughness: .4 }, o));
  function naca(n = 60, c = 1, m = .04, pp = .4, th = .14) { const up = [], lo = []; for (let i = 0; i <= n; i++) { const b = i / n * Math.PI, x = (1 - Math.cos(b)) / 2; const yt = 5 * th * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4); const yc = x < pp ? m / pp ** 2 * (2 * pp * x - x * x) : m / (1 - pp) ** 2 * (1 - 2 * pp + 2 * pp * x - x * x); up.push([x * c, (yc + yt) * c]); lo.push([x * c, (yc - yt) * c]); } return { up, lo }; }
  function foilShape(c) { const { up, lo } = naca(60, c); const s = new THREE.Shape(); s.moveTo(up[0][0] - c / 2, up[0][1]); up.forEach(([x, y]) => s.lineTo(x - c / 2, y)); for (let i = lo.length - 1; i >= 0; i--) s.lineTo(lo[i][0] - c / 2, lo[i][1]); return s; }
  function buildPlane() {
    const g = new THREE.Group(), white = clay('#f4f1ea'), coral = clay('#ff6b4a'), navy = clay('#1f2a44', { roughness: .2, clearcoat: .8 }), gray = clay('#c9cdd3');
    const prof = []; for (let i = 0; i <= 40; i++) { const y = -4.2 + i * 8.4 / 40; let r; if (y < -2.6) r = .32 + (y + 4.2) / 1.6 * .62; else if (y < 2.6) r = .94 + .06 * Math.sin((y + 2.6) / 5.2 * Math.PI); else { const u = (y - 2.6) / 1.6; r = Math.sqrt(Math.max(0, 1 - u * u)) * .98; } prof.push(new THREE.Vector2(Math.max(r, .001), y)); }
    const fus = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), white); fus.rotation.z = -Math.PI / 2; g.add(fus);
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(.985, .985, 6.2, 40, 1, true, -.35, .7), coral); stripe.rotation.z = -Math.PI / 2; stripe.rotation.x = Math.PI / 2 + .2; stripe.position.x = -.3; stripe.scale.set(1.004, 1, 1.004); g.add(stripe);
    for (let i = 0; i < 9; i++) { const w = new THREE.Mesh(new THREE.CapsuleGeometry(.13, .12, 6, 12), navy); w.position.set(-2.4 + i * .55, .32, .93); w.rotation.x = Math.PI / 2; w.scale.set(1, 1, .5); g.add(w); const w2 = w.clone(); w2.position.z = -.93; g.add(w2); }
    const ck = new THREE.Mesh(new THREE.SphereGeometry(.6, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2.4), navy); ck.position.set(3.4, .25, 0); ck.rotation.z = -1.0; ck.scale.set(1, .7, 1.25); g.add(ck);
    const ext = (c, span, taper, sweep, mat) => { const geo = new THREE.ExtrudeGeometry(foilShape(c), { depth: span, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 3, curveSegments: 8 }); const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const z = pos.getZ(i) / span, k = 1 - taper * z; pos.setX(i, pos.getX(i) * k - sweep * z); pos.setY(i, pos.getY(i) * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, mat); };
    [1, -1].forEach(sd => { const wg = ext(2.4, 5.6, .55, 1.3, white); wg.position.set(.2, -.35, sd > 0 ? .7 : -.7); if (sd < 0) wg.scale.z = -1; wg.rotation.x = sd * .06; g.add(wg); const tip = new THREE.Mesh(new THREE.CapsuleGeometry(.12, .5, 6, 12), coral); tip.position.set(-1.2, -.05, sd * 6.3); g.add(tip);
      const eng = new THREE.Mesh(new THREE.CapsuleGeometry(.36, 1.1, 8, 20), gray); eng.rotation.z = Math.PI / 2; eng.position.set(.3, -.85, sd * 2.4); g.add(eng); const intake = new THREE.Mesh(new THREE.CircleGeometry(.26, 20), navy); intake.position.set(1.18, -.85, sd * 2.4); intake.rotation.y = Math.PI / 2; g.add(intake);
      const hs = ext(1.2, 2.0, .5, .6, white); hs.position.set(-3.6, .1, sd > 0 ? .25 : -.25); if (sd < 0) hs.scale.z = -1; g.add(hs); });
    const finS = new THREE.Shape(); finS.moveTo(-1.1, 0); finS.lineTo(.2, 0); finS.lineTo(-.55, 1.9); finS.lineTo(-1.25, 1.9); finS.closePath();
    const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finS, { depth: .16, bevelEnabled: true, bevelThickness: .05, bevelSize: .06, bevelSegments: 3 }), coral); fin.position.set(-3.0, .55, -.08); g.add(fin);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g;
  }
  function cloud(x, y, z, s) { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1 }); [[0, 0, 0, 1], [1.1, -.2, .2, .8], [-1.0, -.25, -.1, .75], [.4, .45, 0, .7], [-.4, .35, .3, .6], [1.8, -.35, 0, .5], [-1.7, -.4, .1, .5]].forEach(([a, b, c, r]) => { const sp = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), m); sp.position.set(a, b, c); sp.scale.y = .85; g.add(sp); }); g.position.set(x, y, z); g.scale.setScalar(s); scene.add(g); clouds.push({ g, x, y, z, s }); }
  function buildSetB() {
    setB = new THREE.Group(); setB.position.set(0, 100, 0); scene.add(setB);
    const gc = document.createElement('canvas'); gc.width = 4; gc.height = 256; const gx = gc.getContext('2d'), gr = gx.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#6fb6e6'); gr.addColorStop(1, '#eef7fc'); gx.fillStyle = gr; gx.fillRect(0, 0, 4, 256); const gt = new THREE.CanvasTexture(gc); gt.colorSpace = THREE.SRGBColorSpace; const bg = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshBasicMaterial({ map: gt, toneMapped: false })); bg.position.z = -8; setB.add(bg);
    const c = 7.5, geo = new THREE.ExtrudeGeometry(foilShape(c), { depth: 1.6, bevelEnabled: true, bevelThickness: .12, bevelSize: .12, bevelSegments: 4, curveSegments: 10 });
    foil = new THREE.Mesh(geo, [clay('#ff8a3d'), clay('#f4f1ea')]); foil.position.z = -.8; foil.castShadow = true; setB.add(foil);
    // linhas de corrente + partículas de ar
    const { up, lo } = naca(60, c); const surf = (arr, x) => { const xx = x + c / 2; if (xx <= 0 || xx >= c) return null; let i = 0; while (i < arr.length - 1 && arr[i + 1][0] < xx) i++; const a = arr[i], b = arr[i + 1] || a, u = (xx - a[0]) / ((b[0] - a[0]) || 1); return a[1] + (b[1] - a[1]) * u; };
    const Y0 = [2.6, 1.7, .95, -.55, -1.3, -2.2];
    this.paths = Y0.map(y0 => { const pts = []; for (let i = 0; i <= 70; i++) { const x = -9 + i * 18 / 70; let y = y0; const near = Math.exp(-Math.abs(y0) * .55); if (y0 > 0) { const s = surf(up, x); if (s !== null) y = Math.max(y0, s + .35 + (y0 - .95)) ; y += .5 * near * Math.exp(-((x + .5) ** 2) / 8); } else { const s = surf(lo, x); if (s !== null) y = Math.min(y0, s - .3 + (y0 + .55)); } if (x > c / 2) y -= .32 * (x - c / 2) * (.5 + near); pts.push(new THREE.Vector3(x, y, .9)); } return new THREE.CatmullRomCurve3(pts); });
    this.paths.forEach((cv, k) => { const tube = new THREE.Mesh(new THREE.TubeGeometry(cv, 120, .03, 6), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .55 })); setB.add(tube); lines.push(tube); });
    parts = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.09, .42, 4, 10), clay('#3f9be0'), this.paths.length * 9); setB.add(parts);
    // setas: ar descendo atrás da asa; sustentação pra cima
    const arrow = (len, col, rad = .22) => { const g = new THREE.Group(), m = clay(col); const sh = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 20), m); sh.position.y = len / 2; const hd = new THREE.Mesh(new THREE.ConeGeometry(rad * 2.4, rad * 3.2, 24), m); hd.position.y = len + rad * 1.6; g.add(sh, hd); g.traverse(o => o.castShadow = true); return g; };
    [[4.6, -.6], [5.6, -1.0], [6.6, -1.4]].forEach(([x, y], i) => { const a = arrow(1.2, '#3f9be0', .14); a.rotation.z = Math.PI; a.position.set(x, y, .9); setB.add(a); arrowsDown.push(a); });
    lift = arrow(2.4, '#ffc93c', .32); lift.position.set(-.4, -4.4, 1.2); setB.add(lift);
  }
  const shotA = (t, k) => { // avião sobre as nuvens
    plane.position.set(0, .3 * Math.sin(t * 1.4) + k * 3.2, 0); plane.rotation.set(.06 * Math.sin(t * .9), 0, .05 + k * .32); };
  return {
    init(root) {
      const cv = add(root, `<canvas width="${W}" height="${H}" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>`);
      R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .9; R.outputColorSpace = THREE.SRGBColorSpace;
      scene = new THREE.Scene();
      const bgc = document.createElement('canvas'); bgc.width = 4; bgc.height = 256; const bx = bgc.getContext('2d'), gg = bx.createLinearGradient(0, 0, 0, 256); gg.addColorStop(0, '#3f8fd6'); gg.addColorStop(.6, '#8cc8ee'); gg.addColorStop(1, '#ffe2bf'); bx.fillStyle = gg; bx.fillRect(0, 0, 4, 256); const bt = new THREE.CanvasTexture(bgc); bt.colorSpace = THREE.SRGBColorSpace; this.skyTex = bt; scene.background = bt;
      const env = new THREE.Scene(); env.add(new THREE.Mesh(new THREE.SphereGeometry(30, 16, 8), new THREE.MeshBasicMaterial({ color: '#9fcdea', side: THREE.BackSide }))); const sunP = new THREE.Mesh(new THREE.SphereGeometry(6, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3.6, 3) })); sunP.position.set(12, 18, 10); env.add(sunP); scene.environment = new THREE.PMREMGenerator(R).fromScene(env, .04).texture;
      scene.add(new THREE.HemisphereLight('#e8f4ff', '#f3d6b0', .9));
      const key = new THREE.DirectionalLight('#fff0d8', 2.3); key.position.set(8, 14, 10); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); key.shadow.bias = -.0005; key.shadow.radius = 5; scene.add(key); scene.add(key.target);
      this.key = key;
      plane = buildPlane(); scene.add(plane);
      for (let i = 0; i < 14; i++) cloud(-30 + rnd(i * 3) * 60, -5 - rnd(i * 7) * 4, -14 + rnd(i * 5) * 26, 1.4 + rnd(i) * 1.8);
      buildSetB.call(this);
      cam = new THREE.PerspectiveCamera(45, W / H, .1, 400);
      const cap = add(root, '<div class="abs" style="left:40px;right:40px;top:1335px;text-align:center;font:800 72px Inter;color:#fff;letter-spacing:-.02em;text-shadow:4.0px 0.0px 0 #14213d,3.7px 1.5px 0 #14213d,2.8px 2.8px 0 #14213d,1.5px 3.7px 0 #14213d,-0.0px 4.0px 0 #14213d,-1.5px 3.7px 0 #14213d,-2.8px 2.8px 0 #14213d,-3.7px 1.5px 0 #14213d,-4.0px -0.0px 0 #14213d,-3.7px -1.5px 0 #14213d,-2.8px -2.8px 0 #14213d,-1.5px -3.7px 0 #14213d,0.0px -4.0px 0 #14213d,1.5px -3.7px 0 #14213d,2.8px -2.8px 0 #14213d,3.7px -1.5px 0 #14213d,0 10px 26px rgba(10,25,50,.45)"></div>'); if (window.KIT) cap.style.display = 'none';   // na Máquina a legenda é a do motor
      caps = [[.2, 1.6, 'Por que o avião'], [1.6, 3.25, 'não cai?'], [3.3, 5.0, 'A asa empurra'], [5.0, 6.85, 'o ar pra baixo…'], [6.9, 8.5, 'e o ar empurra'], [8.5, 10.4, 'a asa <span style="color:#ffc93c">pra cima</span>.']].map(([a, b, h]) => ({ a, b, el: add(cap, `<div class="abs" style="left:0;right:0;top:0">${h}</div>`) }));
      lbl = add(root, '<div class="abs" style="left:0;top:0;font:800 46px Inter;color:#1f2a44;background:#ffc93c;padding:10px 22px;border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.18);opacity:0;white-space:nowrap">sustentação</div>');
      this.lblAr = add(root, '<div class="abs" style="left:0;top:0;font:800 42px Inter;color:#fff;background:#3f9be0;padding:8px 20px;border-radius:14px;opacity:0;white-space:nowrap">ar</div>');
      [[.1, 'whoosh', .3], [1.6, 'swish', .2], [3.0, 'zoomin', .35], [3.3, 'cut', .3], [3.6, 'swish', .25], [5.1, 'pop2', .3], [5.35, 'pop2', .25], [5.6, 'pop2', .25], [6.95, 'riser', .3], [7.4, 'impact', .35], [7.6, 'pop', .3], [8.45, 'whoosh', .35], [9.3, 'shimmer', .25]].forEach(([t, n, v]) => cue(t, n, v));
      return document.fonts.load('800 70px Inter').then(() => true);
    },
    seek(t) {
      const inB = t >= 3.3 && t < 8.45;
      scene.background = this.skyTex;
      // nuvens passando (avião voando)
      const climb = E.io(p(t, 8.45, 1.8));
      clouds.forEach((c, i) => { const x = ((c.x - t * 6 + 30) % 60 + 60) % 60 - 30; c.g.position.set(x, c.y - climb * 4 * (1 + i % 3 * .3), c.z); });
      if (!inB) {
        shotA(t, t > 8.45 ? climb : 0);
        if (t < 3.3) { const u = E.io(p(t, 0, 3.0)), z = E.i(p(t, 2.55, .75)); cam.position.set(lerp(15, 12, u) - 9 * z, lerp(5.5, 4, u) - 2.6 * z, lerp(20, 18.5, u) - 9.5 * z); cam.lookAt(lerp(-.2, -.3, z), lerp(.2, -.3, z), lerp(0, 3.6, z)); }
        else { const u = E.io(p(t, 8.45, 1.85)); cam.position.set(lerp(15, 13, u), lerp(-5, -3, u) + climb * 2.6, lerp(18, 21, u)); cam.lookAt(0, plane.position.y + .6, 0); }
        this.key.position.set(8, 14, 10); this.key.target.position.set(0, 0, 0);
      } else {
        const rise = E.o(p(t, 7.35, .9)) * 1.2 + .06 * Math.sin(t * 3) * p(t, 7.35, .9);
        foil.position.y = rise; const dr = E.io(p(t, 3.3, 5.1));
        cam.position.set(lerp(1.2, 1.6, dr), 100 + lerp(.2, .9, dr) + rise * .4, lerp(30, 28, dr)); cam.lookAt(lerp(1.3, 1.5, dr), 100 - .6 + rise * .5, 0);
        this.key.position.set(6, 112, 12); this.key.target.position.set(0, 100, 0);
        // partículas correndo nas linhas (em cima mais rápido)
        const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), s3 = new THREE.Vector3(1, 1, 1); let k = 0;
        const vis = p(t, 3.45, .5);
        this.paths.forEach((cv, li) => { const spd = li < 3 ? .26 : .19; for (let j = 0; j < 9; j++) { const u = ((t - 3.3) * spd + j / 9) % 1, P = cv.getPointAt(u), T = cv.getTangentAt(u); q.setFromUnitVectors(up, T); s3.setScalar(vis * (u < .05 ? u / .05 : u > .95 ? (1 - u) / .05 : 1)); m.compose(new THREE.Vector3(P.x, P.y + rise * (Math.abs(P.x) < 4 ? .5 : 0), P.z), q, s3); parts.setMatrixAt(k++, m); } });
        parts.instanceMatrix.needsUpdate = true;
        lines.forEach(l => l.material.opacity = .5 * vis);
        arrowsDown.forEach((a, i) => { const s = E.back(p(t, 5.05 + i * .25, .35)); a.scale.setScalar(Math.max(.001, s)); a.position.y = [-.6, -1.0, -1.4][i] - .25 * ((t * 2 + i * .3) % 1); });
        const ls = E.back(p(t, 7.0, .45)); lift.scale.setScalar(Math.max(.001, ls)); lift.position.y = -4.6 + E.o(p(t, 7.0, .6)) * 1.6 + rise * .6;
      }
      cam.updateMatrixWorld(); R.render(scene, cam);
      // rótulos presos ao 3D
      const proj = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
      if (inB) { const [lx, ly] = proj(-.4, 100 - 2.6 + foil.position.y * .6, 1.2); lbl.style.transform = `translate(${(lx + 60).toFixed(0)}px, ${(ly - 150).toFixed(0)}px) scale(${E.back(p(t, 7.45, .35)).toFixed(3)})`; lbl.style.opacity = p(t, 7.45, .15).toFixed(2); const [ax, ay] = proj(5.6, 100 - 2.3, .9); this.lblAr.style.transform = `translate(${(ax - 150).toFixed(0)}px, ${(ay + 10).toFixed(0)}px) scale(${E.back(p(t, 5.5, .3)).toFixed(3)})`; this.lblAr.style.opacity = (p(t, 5.5, .15) * (1 - p(t, 6.9, .2))).toFixed(2); }
      else { lbl.style.opacity = 0; this.lblAr.style.opacity = 0; }
      caps.forEach(c => { const u = p(t, c.a, .22), o = t < c.a || t >= c.b ? 0 : Math.min(E.o(u), 1 - p(t, c.b - .1, .1)); c.el.style.opacity = o.toFixed(3); c.el.style.transform = `scale(${(.92 + .08 * E.back(u)).toFixed(3)})`; });
    }
  };
})();
