/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — exemplo do estilo Cinema 3D (/cgimotion). Licença pessoal e intransferível. */
// Cena do kit (estilos/ANIMACAO.md): objeto { init(raiz, ctx), seek(t) } — t = segundos desde o começo da cena, tudo determinístico.
// Usar na Máquina (.trabalho/cenas.js):  window.CENA = { filme(ctx) { KIT.cena(MINHA_CENA, ctx); } };
// Ajudantes do kit: cl, lerp, p(t,a,d), E.o/o5/io/i/s/back/el, rnd(semente), add(pai,html), sv(pai,tag,attrs), pathPts(d,passo), cue(t,som,vol), fr(t).
// CINEMA 3D — "O tempo não volta. Cada grão é uma chance. Use bem."  (ampulheta de latão, nogueira e vidro; luz de cinema)
window.EXEMPLO = (() => {
  const W = 1080, H = 1920, RW = 810, RH = 1440; let R, scene, cam, top, bot, stream, grains, dust, caps = [], keyL, glassM;
  const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  function bulbProfile() { const pts = []; for (let i = 0; i <= 60; i++) { const y = -2.3 + i * 4.6 / 60, a = Math.abs(y) / 2.3; const r = .13 + 1.32 * Math.pow(Math.sin(Math.min(1, a * 1.08) * Math.PI / 2), 1.6) * (a > .92 ? Math.sqrt(Math.max(0, 1 - (a - .92) / .08 * .55)) : 1); pts.push([r, y]); } return pts; }
  const rAt = y => { const a = Math.abs(y) / 2.3; return .13 + 1.32 * Math.pow(Math.sin(Math.min(1, a * 1.08) * Math.PI / 2), 1.6); };
  function sandPile(level, up) { // monte de areia dentro do bulbo: superfície côncava (em cima) ou cone (embaixo)
    const pts = []; if (up) { const yTop = .15 + level * 1.95; for (let i = 0; i <= 24; i++) { const y = .12 + (yTop - .12) * i / 24; pts.push([Math.max(.001, rAt(y) - .03), y]); } const r0 = rAt(yTop) - .03; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([Math.max(.001, r0 * (1 - u)), yTop - .35 * level * u * u * (1 - u * .3)]); } }
    else { const h = .1 + level * 1.5, base = -2.12; pts.push([.001, base]); for (let i = 0; i <= 20; i++) { const y = base + (h * .55) * i / 20; pts.push([Math.max(.001, rAt(y) - .03), y]); } const r1 = rAt(base + h * .55) - .03; for (let i = 0; i <= 14; i++) { const u = i / 14; pts.push([Math.max(.001, r1 * (1 - u)), base + h * .55 + h * .45 * Math.sin(u * Math.PI / 2)]); } }
    return lathe(pts, 48);
  }
  return {
    init(root) {
      const cv = add(root, `<canvas width="${RW}" height="${RH}" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>`);
      R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(RW, RH, false);
      R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0; R.outputColorSpace = THREE.SRGBColorSpace;
      scene = new THREE.Scene(); scene.background = new THREE.Color('#07080b'); scene.fog = new THREE.Fog('#07080b', 18, 40);
      const env = new THREE.Scene(); env.add(new THREE.Mesh(new THREE.SphereGeometry(30, 16, 8), new THREE.MeshBasicMaterial({ color: '#0d0f14', side: THREE.BackSide })));
      [[-10, 9, 6, 6, 9, 3.2, '#ffd9a8'], [12, 6, -8, 3, 10, 1.4, '#a9c8ff'], [0, 14, -2, 12, 2, 1.0, '#ffffff']].forEach(([x, y, z, a, b, k, c]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(a, b), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); });
      scene.environment = new THREE.PMREMGenerator(R).fromScene(env, .02).texture;
      // mesa de nogueira
      const wc = document.createElement('canvas'); wc.width = 512; wc.height = 512; const wx = wc.getContext('2d'); wx.fillStyle = '#3a2416'; wx.fillRect(0, 0, 512, 512); for (let i = 0; i < 140; i++) { wx.strokeStyle = `rgba(${20 + rnd(i) * 40},${12 + rnd(i * 2) * 20},${6 + rnd(i * 3) * 10},${.25 + rnd(i * 4) * .35})`; wx.lineWidth = 1 + rnd(i * 5) * 3; wx.beginPath(); const y = rnd(i * 7) * 512; wx.moveTo(0, y); for (let x = 0; x <= 512; x += 32) wx.lineTo(x, y + Math.sin(x * .01 + i) * 6 + (rnd(i + x) - .5) * 3); wx.stroke(); }
      const wt = new THREE.CanvasTexture(wc); wt.colorSpace = THREE.SRGBColorSpace; wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(3, 3); wt.anisotropy = 8;
      const table = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshPhysicalMaterial({ map: wt, roughness: .38, clearcoat: .5, clearcoatRoughness: .3 })); table.rotation.x = -Math.PI / 2; table.position.y = -2.85; table.receiveShadow = true; scene.add(table);
      // ampulheta
      const hg = new THREE.Group(); scene.add(hg); this.hg = hg;
      const walnut = new THREE.MeshPhysicalMaterial({ map: wt, color: '#9a6a48', roughness: .35, clearcoat: .7, clearcoatRoughness: .2 });
      const brass = new THREE.MeshPhysicalMaterial({ color: '#c9a25a', metalness: 1, roughness: .22 });
      const cap = y => { const g = lathe([[0, -.22], [1.95, -.22], [2.05, -.16], [2.08, 0], [2.05, .16], [1.95, .22], [0, .22]], 64); const m = new THREE.Mesh(g, walnut); m.position.y = y; m.castShadow = m.receiveShadow = true; hg.add(m); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.62, .05, 12, 64), brass); ring.rotation.x = Math.PI / 2; ring.position.y = y + (y > 0 ? -.24 : .24); hg.add(ring); };
      cap(2.62); cap(-2.62);
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4, post = new THREE.Mesh(lathe([[0, -2.4], [.1, -2.4], [.1, -2.2], [.075, -2.0], [.075, 2.0], [.1, 2.2], [.1, 2.4], [0, 2.4]], 24), brass); post.position.set(1.7 * Math.cos(a), 0, 1.7 * Math.sin(a)); post.castShadow = true; hg.add(post); }
      glassM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0, roughness: .04, transmission: 1, thickness: .15, ior: 1.5, transparent: true, opacity: 1, specularIntensity: 1, envMapIntensity: 1.4 });
      const bulb = new THREE.Mesh(lathe(bulbProfile(), 72), glassM); hg.add(bulb);
      const sandM = new THREE.MeshPhysicalMaterial({ color: '#e2b46e', roughness: .9, sheen: .5, sheenColor: '#fff0c8', side: THREE.DoubleSide });
      top = new THREE.Mesh(sandPile(1, true), sandM); bot = new THREE.Mesh(sandPile(0, false), sandM); top.castShadow = bot.castShadow = true; hg.add(top, bot); this.sandM = sandM;
      stream = new THREE.Mesh(new THREE.CylinderGeometry(.016, .016, 1, 10), sandM); hg.add(stream);
      grains = new THREE.InstancedMesh(new THREE.SphereGeometry(.014, 6, 5), sandM, 140); hg.add(grains);
      // poeira no feixe de luz
      const dg = new THREE.BufferGeometry(), dp = new Float32Array(400 * 3); for (let i = 0; i < 400; i++) { dp[i * 3] = -6 + rnd(i) * 12; dp[i * 3 + 1] = -2.5 + rnd(i * 2) * 9; dp[i * 3 + 2] = -5 + rnd(i * 3) * 10; } dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); this.dp0 = dp.slice();
      const sc = document.createElement('canvas'); sc.width = sc.height = 32; const sx = sc.getContext('2d'), sg = sx.createRadialGradient(16, 16, 0, 16, 16, 16); sg.addColorStop(0, 'rgba(255,236,200,1)'); sg.addColorStop(1, 'rgba(255,236,200,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 32, 32);
      dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: .07, map: new THREE.CanvasTexture(sc), transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(dust);
      // luzes: chave quente (spot), recorte frio, preenchimento baixo
      keyL = new THREE.SpotLight('#ffd7a6', 220, 40, .42, .55, 1.6); keyL.position.set(-7, 11, 7); keyL.target.position.set(0, -.5, 0); keyL.castShadow = true; keyL.shadow.mapSize.set(2048, 2048); keyL.shadow.bias = -.0004; keyL.shadow.radius = 6; scene.add(keyL, keyL.target);
      const rim = new THREE.SpotLight('#9cc3ff', 140, 40, .5, .6, 1.6); rim.position.set(7, 6, -8); rim.target.position.set(0, 0, 0); scene.add(rim, rim.target);
      scene.add(new THREE.AmbientLight('#20242c', .6));
      cam = new THREE.PerspectiveCamera(40, RW / RH, .1, 100);
      const cap2 = add(root, '<div class="abs" style="left:60px;right:60px;top:1372px;text-align:center;font:500 46px Inter;color:#f4efe6;letter-spacing:.32em;text-transform:uppercase;text-shadow:0 2px 18px rgba(0,0,0,.6)"></div>'); if (window.KIT) cap2.style.display = 'none';   // na Máquina a legenda é a do motor
      caps = [[.4, 3.3, 'O tempo não volta.'], [3.5, 5.0, 'Cada grão'], [5.0, 6.8, 'é uma <span style="color:#e8c27a">chance</span>.'], [7.0, 10.4, 'Use bem.']].map(([a, b, h]) => ({ a, b, el: add(cap2, `<div class="abs" style="left:0;right:0;top:0">${h}</div>`) }));
      add(root, '<div class="abs" style="left:0;right:0;top:1180px;height:740px;pointer-events:none;background:linear-gradient(rgba(5,6,9,0),rgba(5,6,9,.72) 30%,rgba(5,6,9,.8))"></div>'); cap2.parentNode.appendChild(cap2);
      add(root, '<div class="abs" style="inset:0;pointer-events:none;background:radial-gradient(ellipse 75% 60% at 50% 45%,transparent 55%,rgba(0,0,0,.55))"></div>');
      [[.2, 'riser', .2], [3.45, 'whoosh', .25], [3.9, 'shimmer', .2], [6.95, 'impact', .3], [7.1, 'ding', .25], [9.4, 'shimmer', .2]].forEach(([t, n, v]) => cue(t, n, v));
      return document.fonts.load('500 46px Inter').then(() => true);
    },
    seek(t) {
      // areia: o tempo passa
      const lv = 1 - .5 * (t / 10.3); top.geometry.dispose(); top.geometry = sandPile(lv, true); bot.geometry.dispose(); bot.geometry = sandPile(1 - lv, false);
      const yTop = .14, yBot = -2.12 + (.1 + (1 - lv) * 1.5); stream.scale.y = Math.max(.01, yTop - yBot); stream.position.y = (yTop + yBot) / 2;
      const m = new THREE.Matrix4(); for (let i = 0; i < 140; i++) { const ph = ((t * 1.3 + i / 140) % 1), y = lerp(yTop, yBot, ph * ph), a = rnd(i) * 6.28, r = .012 + .03 * ph * rnd(i * 3); m.makeTranslation(r * Math.cos(a + t), y, r * Math.sin(a + t)); grains.setMatrixAt(i, m); } grains.instanceMatrix.needsUpdate = true;
      // poeira
      const pos = dust.geometry.attributes.position.array; for (let i = 0; i < 400; i++) { pos[i * 3] = this.dp0[i * 3] + Math.sin(t * .3 + i) * .4; pos[i * 3 + 1] = this.dp0[i * 3 + 1] + ((t * .12 + rnd(i * 9)) % 1) * .8; } dust.geometry.attributes.position.needsUpdate = true;
      // câmera: dolly lento → close na garganta → sobe pro herói
      let P, L;
      if (t < 3.4) { const u = E.io(p(t, 0, 3.4)); P = [lerp(-4.5, -3.2, u), lerp(1.2, .7, u), lerp(15.5, 11.5, u)]; L = [0, lerp(.1, 0, u), 0]; }
      else if (t < 6.9) { const u = E.io(p(t, 3.4, 3.5)); const a = lerp(-.5, .15, u); P = [3.4 * Math.sin(a), lerp(.35, .1, u), 3.4 * Math.cos(a)]; L = [0, lerp(-.15, -.45, u), 0]; }
      else { const u = E.io(p(t, 6.9, 3.4)); P = [lerp(2.5, 5.5, u), lerp(1.2, 4.2, u), lerp(10.5, 12.5, u)]; L = [0, lerp(-.9, -1.4, u), 0]; }
      cam.position.set(...P); cam.lookAt(...L); cam.fov = t >= 3.4 && t < 6.9 ? 32 : 40; cam.updateProjectionMatrix();
      keyL.intensity = 220 + 80 * E.o(p(t, 6.95, 1.2));
      R.render(scene, cam);
      caps.forEach(c => { const o = t < c.a || t >= c.b ? 0 : Math.min(E.s(p(t, c.a, .6)), 1 - p(t, c.b - .3, .3)); c.el.style.opacity = o.toFixed(3); c.el.style.filter = `blur(${(4 * (1 - E.s(p(t, c.a, .6)))).toFixed(1)}px)`; });
    }
  };
})();
