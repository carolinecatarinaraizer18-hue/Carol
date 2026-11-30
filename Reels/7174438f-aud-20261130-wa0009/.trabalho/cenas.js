// Pet — estilo Animação Premium (Canvas 2D): quarto à noite, rapaz e cachorro preto e branco. Tudo função de t.
const FILME = (() => {
  const INK = '#1E1612', TAU = Math.PI * 2;
  let X, T = {}, LW = 4;
  // paletas [claro, médio, escuro]
  const DOG = ['#f6c07c', '#d8924a', '#9a5a26'], DOGL = ['#fff0d6', '#f4d1a0', '#d2a26c'], DOGD = ['#d49558', '#a86a32', '#70421c'];
  const SKIN = ['#ffe0c8', '#f4bf9c', '#d9926c'], HAIR = ['#8a5a3c', '#5a3622', '#33190d'], HOOD = ['#ffa877', '#ee7442', '#b8491f'];
  const JEANS = ['#8fb6e0', '#4f7fb5', '#2e527e'], SOFA = ['#8fd3c8', '#4fa39a', '#2b6a64'], WOOD = ['#e3a368', '#b77339', '#7a4620'];
  const SHOE = ['#ffffff', '#e6e2da', '#b5aea2'], RED = ['#ff7d6e', '#e0453a', '#9e231c'], GOLD = ['#fff1a8', '#f2c33d', '#b07d12'];
  const CORK = ['#e9c08a', '#cf9f62', '#a9773e'], GLASS = ['#f4fbff', '#cfe6f6', '#9cc3dd'];

  // ---------- ferramentas de acabamento ----------
  const ell = (x, y, rx, ry, r = 0) => () => X.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), r, 0, TAU);
  const rr = (x, y, w, h, r) => () => X.roundRect(x, y, w, h, r);
  function surf(path, x, y, w, h, c, o = {}) {
    X.save();
    X.beginPath(); path();
    const g = X.createLinearGradient(x, y, x + w * .55, y + h);
    g.addColorStop(0, c[0]); g.addColorStop(.5, c[1]); g.addColorStop(1, c[2]);
    X.fillStyle = g; X.fill();
    X.save(); X.clip();
    if (o.hatch !== false && w > 30) {                       // hachura fina só do lado da sombra
      X.save(); X.beginPath(); X.rect(x + w * .6, y, w * .5, h * 1.05); X.rect(x, y + h * .74, w, h * .3); X.clip();
      X.strokeStyle = 'rgba(30,22,18,.13)'; X.lineWidth = 1.6; X.beginPath();
      for (let k = -h; k < w + h; k += 9) { X.moveTo(x + k, y + h); X.lineTo(x + k + h * .7, y); }
      X.stroke(); X.restore();
    }
    if (o.rim !== false) {                                    // luz de borda quente (lado oposto à luz)
      const d = Math.max(3, Math.min(w, h) * .07);
      X.save(); X.translate(-d, -d); X.beginPath(); path(); X.lineWidth = d * 1.8; X.strokeStyle = o.rimC || 'rgba(255,196,120,.55)'; X.stroke(); X.restore();
    }
    if (o.spec !== false) {                                   // brilho especular
      const sx = x + w * .3, sy = y + h * .24, r = Math.min(w, h) * .34;
      const rg = X.createRadialGradient(sx, sy, 0, sx, sy, r * 1.3);
      rg.addColorStop(0, `rgba(255,255,255,${o.specA || .55})`); rg.addColorStop(1, 'rgba(255,255,255,0)');
      X.fillStyle = rg; X.beginPath(); X.ellipse(sx, sy, r * 1.3, r * .75, -.5, 0, TAU); X.fill();
    }
    X.restore();
    if (o.line !== false) { X.beginPath(); path(); X.lineWidth = (o.lw || 1) * LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.lineCap = 'round'; X.stroke(); }
    X.restore();
  }
  function shadow(x, y, rx, ry, a = .28) {
    X.save(); X.translate(x, y); X.scale(1, ry / rx);
    const g = X.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(45,28,16,${a})`); g.addColorStop(1, 'rgba(45,28,16,0)');
    X.fillStyle = g; X.beginPath(); X.arc(0, 0, rx, 0, TAU); X.fill(); X.restore();
  }
  function limb(a, m, b, w, c) {                              // braço/perna: traço grosso com volume e contorno
    const path = () => { X.beginPath(); X.moveTo(a[0], a[1]); X.quadraticCurveTo(m[0], m[1], b[0], b[1]); };
    X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
    path(); X.lineWidth = w + LW * 2; X.strokeStyle = INK; X.stroke();
    path(); X.lineWidth = w; X.strokeStyle = c[1]; X.stroke();
    X.save(); X.translate(w * .17, w * .17); path(); X.lineWidth = w * .5; X.strokeStyle = c[2]; X.globalAlpha = .45; X.stroke(); X.restore();
    X.save(); X.translate(-w * .17, -w * .17); path(); X.lineWidth = w * .28; X.strokeStyle = c[0]; X.globalAlpha = .7; X.stroke(); X.restore();
    X.restore();
  }
  function line(pts, w, col, a = 1) { X.save(); X.globalAlpha = a; X.beginPath(); X.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) X.lineTo(pts[i], pts[i + 1]); X.lineWidth = w; X.strokeStyle = col; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.restore(); }
  function sparkle(x, y, s, a = 1, col = '#fff6c8') {
    if (s <= 0 || a <= 0) return; X.save(); X.globalAlpha = a; X.translate(x, y); X.scale(s, s);
    X.beginPath(); X.moveTo(0, -22); X.quadraticCurveTo(3, -3, 22, 0); X.quadraticCurveTo(3, 3, 0, 22); X.quadraticCurveTo(-3, 3, -22, 0); X.quadraticCurveTo(-3, -3, 0, -22);
    X.fillStyle = col; X.fill(); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke(); X.restore();
  }
  function heart(x, y, s, a = 1) {
    if (s <= 0 || a <= 0) return; X.save(); X.globalAlpha = a; X.translate(x, y); X.scale(s, s);
    const hp = () => { X.moveTo(0, 18); X.bezierCurveTo(-34, -4, -26, -34, 0, -16); X.bezierCurveTo(26, -34, 34, -4, 0, 18); X.closePath(); };
    surf(hp, -30, -32, 60, 50, RED, { hatch: false, lw: .8 }); X.restore();
  }
  const blinkAt = (t, L) => { for (const b of L) { const u = (t - b) / .16; if (u >= 0 && u < 1) return Math.sin(u * Math.PI); } return 0; };

  // ---------- câmera ----------
  const KEYS = [];   // [t0, t1, cx, cy, z]
  function cam(t) {
    let c = [540, 900, 1];
    for (const k of KEYS) { const u = E.io(p(t, k[0], k[1] - k[0])); if (t >= k[0]) c = [lerp(c[0], k[2], u), lerp(c[1], k[3], u), lerp(c[2], k[4], u)]; }
    return [c[0] + Math.sin(t * .7) * 6, c[1] + Math.cos(t * .55) * 5, c[2] * (1 + .006 * Math.sin(t * .9))];
  }


  // ---------- paletas ----------
  const PUG = ['#f6d7a6', '#dcae6c', '#9a6e34'], PUGD = ['#5a5048', '#2a221c', '#0f0b08'], DAL = ['#ffffff', '#f2f2f0', '#c6c4bd'];
  const BSK2 = ['#c98e62', '#9c623a', '#62381c'], AFRO = ['#4a3a32', '#241a14', '#0e0906'], JKT = ['#9fe0b0', '#3f9e64', '#1f5e3a'];
  const DENIM = ['#8fb6e0', '#4f7fb5', '#2e527e'], WHITE = ['#ffffff', '#eef1f5', '#c3cad4'], PLUSH = ['#ffd6c8', '#f0a08a', '#b8604a'];
  const mix = (a, b, u) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; };
  const FLOOR = 1160;
  function path(t, K) { let x = K[0][2], dist = 0, mov = false; for (const [a, b, x0, x1] of K) { if (t >= a) { const u = cl((t - a) / (b - a)), e = E.io(u); x = lerp(x0, x1, e); dist += Math.abs(x1 - x0) * e; if (u > 0 && u < 1) mov = true; } } return [x, mov, dist]; }
  const face = (t, L) => { let f = L[0][1]; for (const [a, v] of L) if (t >= a) f = v; return f; };
  function txt(s, x, y, size, col = INK, al = 'center') { X.font = `800 ${size}px 'Inter Tight', sans-serif`; X.textAlign = al; X.textBaseline = 'middle'; X.fillStyle = col; X.fillText(s, x, y); }

  // ---------- mundo: praça | laboratório ----------
  function world(t) {
    // praça
    const sg = X.createLinearGradient(0, -400, 0, 1060); sg.addColorStop(0, '#8fd0f7'); sg.addColorStop(1, '#e8f7ff');
    X.fillStyle = sg; X.fillRect(-600, -500, 2100, 1560);
    [[200, 260, 1], [900, 200, .8], [1300, 320, .9]].forEach(([x, y, s], i) => { const xx = x + ((t * 10 + i * 200) % 300) - 150; X.save(); X.translate(xx, y); X.scale(s, s); X.fillStyle = '#fff'; X.beginPath(); X.arc(-40, 0, 36, 0, TAU); X.arc(0, -14, 48, 0, TAU); X.arc(44, 0, 34, 0, TAU); X.fill(); X.restore(); });
    // árvores ao fundo
    [[-60, 1.1], [1080, 1], [1360, .85]].forEach(([x, s], i) => { X.save(); X.translate(x, 1060); X.scale(s, s); surf(rr(-22, -300, 44, 300, 14), -22, -300, 44, 300, WOOD, { spec: false }); [[0, -380, 130], [-90, -310, 90], [90, -300, 95], [0, -470, 90]].forEach(([a, b, r], k) => surf(ell(a + Math.sin(t * .8 + k + i) * 3, b, r, r * .9), a - r, b - r, r * 2, r * 1.8, ['#9fe08a', '#4fa857', '#2a6b33'], { hatch: k === 0 })); X.restore(); });
    // grama + caminho
    const gg = X.createLinearGradient(0, 1060, 0, 2100); gg.addColorStop(0, '#8fd07a'); gg.addColorStop(1, '#3f7a3a'); X.fillStyle = gg; X.fillRect(-600, 1060, 2100, 1300);
    X.fillStyle = '#e8d6b0'; X.beginPath(); X.moveTo(-600, 1120); X.quadraticCurveTo(600, 1100, 1500, 1130); X.lineTo(1500, 1240); X.quadraticCurveTo(600, 1210, -600, 1240); X.closePath(); X.fill();
    for (let k = 0; k < 70; k++) { const x = -560 + rnd(k * 2.1) * 2000, yy = 1070 + rnd(k * 5.3) * 520; if (yy > 1110 && yy < 1245) continue; line([x, yy, x - 4, yy - 16 - Math.sin(t * 2 + k) * 3], 3, 'rgba(40,100,40,.5)'); }
    // banco
    shadow(260, 1070, 200, 14, .3);
    surf(rr(80, 860, 360, 26, 10), 80, 860, 360, 26, WOOD, { spec: false }); surf(rr(80, 900, 360, 26, 10), 80, 900, 360, 26, WOOD, { spec: false });
    surf(rr(70, 960, 380, 28, 10), 70, 960, 380, 28, WOOD, { spec: false });
    [[100], [400]].forEach(([x]) => surf(rr(x, 860, 20, 200, 6), x, 860, 20, 200, ['#888', '#555', '#2a2a2a'], { hatch: false, spec: false, lw: .7 }));
    // poste de luz
    line([1180, 1060, 1180, 520], 12, '#3a3f45'); surf(ell(1180, 510, 34, 26), 1146, 484, 68, 52, ['#fffbe6', '#ffe7a8', '#e8b85a'], { hatch: false });
    // laboratório
    const x0 = 1700;
    let g = X.createLinearGradient(0, -300, 0, 1060); g.addColorStop(0, '#f3f7fb'); g.addColorStop(1, '#d7e3ee');
    X.fillStyle = g; X.fillRect(x0, -500, 1500, 1560);
    X.strokeStyle = 'rgba(140,170,200,.35)'; X.lineWidth = 2; for (let x = x0; x < x0 + 1500; x += 70) { X.beginPath(); X.moveTo(x, 640); X.lineTo(x, 1060); X.stroke(); } for (let y = 640; y < 1060; y += 70) { X.beginPath(); X.moveTo(x0, y); X.lineTo(x0 + 1500, y); X.stroke(); }
    surf(rr(x0 - 30, -500, 40, 1560, 6), x0 - 30, -500, 40, 1560, ['#fffaf0', '#efe4d2', '#c9b89c'], { hatch: false, spec: false });
    // prateleira com frascos
    surf(rr(x0 + 80, 470, 520, 22, 8), x0 + 80, 470, 520, 22, WOOD, { spec: false });
    [[120, '#7fd0f0'], [210, '#9ad13a'], [300, '#f0954a'], [390, '#f06a8a'], [480, '#f2c33d']].forEach(([dx, c], i) => { const x = x0 + dx, gl = .5 + .5 * Math.sin(t * 3 + i); surf(() => { X.moveTo(x - 12, 370); X.lineTo(x + 12, 370); X.lineTo(x + 12, 400); X.lineTo(x + 34, 466); X.lineTo(x - 34, 466); X.lineTo(x - 12, 400); X.closePath(); }, x - 34, 370, 68, 96, GLASS, { hatch: false, specA: .8 }); X.save(); X.beginPath(); X.moveTo(x - 24, 436); X.lineTo(x + 24, 436); X.lineTo(x + 32, 464); X.lineTo(x - 32, 464); X.closePath(); X.fillStyle = c; X.globalAlpha = .8; X.fill(); X.restore(); if (t > T.fascinante - .1 && t < T.em + .5) sparkle(x + 10, 360 - 20 * gl, .5 * gl, 1); });
    // bancada + microscópio
    surf(rr(x0 + 60, 820, 560, 30, 8), x0 + 60, 820, 560, 30, ['#e6ebf1', '#b8c3d0', '#7d8a9a'], { spec: false });
    surf(rr(x0 + 80, 850, 520, 210, 8), x0 + 80, 850, 520, 210, ['#d5f0ea', '#8fc8bc', '#4f8a80'], { spec: false });
    X.save(); X.translate(x0 + 470, 820); surf(rr(-50, -14, 100, 14, 5), -50, -14, 100, 14, ['#555', '#333', '#111'], { hatch: false, spec: false, lw: .7 }); surf(rr(-10, -150, 24, 140, 8), -10, -150, 24, 140, ['#f4f4f4', '#b9bec4', '#6d737a'], { hatch: false }); X.save(); X.translate(4, -150); X.rotate(-.5); surf(rr(-14, -90, 30, 100, 10), -14, -90, 30, 100, ['#f4f4f4', '#b9bec4', '#6d737a'], { hatch: false }); X.restore(); surf(rr(-40, -70, 70, 10, 4), -40, -70, 70, 10, ['#555', '#333', '#111'], { hatch: false, spec: false, lw: .6 }); X.restore();
    // quadro "EXPERIMENTO"
    surf(rr(x0 + 760, 330, 300, 170, 12), x0 + 760, 330, 300, 170, WHITE, { hatch: false, spec: false });
    X.save(); X.lineWidth = 4; X.strokeStyle = '#2f6aa0'; X.beginPath(); X.moveTo(x0 + 790, 460); X.lineTo(x0 + 860, 420); X.lineTo(x0 + 920, 440); X.lineTo(x0 + 1020, 360); X.stroke(); X.restore();
    txt('cão × pelúcia', x0 + 910, 360, 28, '#2f6aa0');
    // chão do lab
    const fg = X.createLinearGradient(0, 1060, 0, 2100); fg.addColorStop(0, '#c8d4de'); fg.addColorStop(1, '#6c7a88'); X.fillStyle = fg; X.fillRect(x0, 1060, 1500, 1300);
    X.strokeStyle = 'rgba(60,80,100,.25)'; X.lineWidth = 2; for (let k = 0; k < 14; k++) { const y = 1080 + k * k * 9 + k * 30; X.beginPath(); X.moveTo(x0, y); X.lineTo(x0 + 1500, y); X.stroke(); }
    surf(rr(x0, 1036, 1500, 34, 4), x0, 1036, 1500, 34, ['#fffaf0', '#efe4d2', '#c9b89c'], { spec: false, hatch: false });
    // câmera gravando
    X.save(); X.translate(x0 + 1020, 1160); line([0, 0, -40, -320], 6, '#3a3f45'); line([0, 0, 40, -320], 6, '#3a3f45'); line([0, 0, 0, -320], 6, '#3a3f45');
    surf(rr(-70, -420, 140, 100, 16), -70, -420, 140, 100, ['#777', '#333', '#111'], { hatch: false }); surf(ell(-82, -370, 34, 34), -116, -404, 68, 68, ['#9fdcff', '#2f6f9a', '#0e2f4a'], { hatch: false, specA: .9 });
    if (Math.floor(t * 2) % 2 === 0) { X.fillStyle = '#e0453a'; X.beginPath(); X.arc(40, -400, 9, 0, TAU); X.fill(); }
    X.restore();
  }

  // ---------- moça (perfil) ----------
  function woman(t, x, P) {
    X.save(); X.translate(x, FLOOR); X.scale(P.f, 1);
    shadow(0, 4, 90, 14, .3);
    const ph = P.ph, a = Math.sin(ph) * .42 * P.walk, bob = -Math.abs(Math.cos(ph)) * 8 * P.walk;
    X.translate(-P.push * 18, bob);
    const leg = (s, dark) => { const aa = a * s; limb([0, -250], [Math.sin(aa) * 120 + 8, -130], [Math.sin(aa) * 230, -22], 46, dark ? ['#5f93a9', '#245a72', '#103446'] : DENIM); surf(ell(Math.sin(aa) * 230 + 20, -12, 36, 15), Math.sin(aa) * 230 - 16, -27, 72, 30, WHITE, { hatch: false }); };
    leg(-1, true);
    X.save(); X.translate(0, -250); X.rotate(P.bend);
    surf(rr(-62, -224, 124, 244, 40), -62, -224, 124, 244, JKT);
    X.save(); X.lineWidth = 3; X.strokeStyle = 'rgba(220,255,230,.6)'; X.beginPath(); X.moveTo(40, -220); X.lineTo(40, 16); X.stroke(); X.setLineDash([7, 7]); X.strokeStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.roundRect(-40, -120, 70, 60, 10); X.stroke(); X.restore();
    if (P.hold) heldItem(t, P.hold, 70, -150);
    X.save(); X.translate(4, -286); X.rotate(P.headR);
    surf(rr(-14, 18, 28, 40, 10), -14, 18, 28, 40, BSK2, { hatch: false, spec: false });
    // cabelo crespo (atrás)
    [[-40, -40, 54], [-10, -66, 56], [30, -60, 46], [-54, 0, 40], [-30, 20, 34]].forEach(([a2, b, r], k) => surf(ell(a2, b + Math.sin(t * 2 + k) * 1.5, r, r), a2 - r, b - r, r * 2, r * 2, AFRO, { hatch: false, specA: .25, lw: .8 }));
    surf(ell(0, -10, 56, 62), -56, -72, 112, 124, BSK2, { specA: .3 });
    surf(() => { X.moveTo(50, -18); X.quadraticCurveTo(74, -4, 52, 8); X.closePath(); }, 48, -18, 26, 26, BSK2, { hatch: false, spec: false, rim: false, lw: .8 });
    const g2 = X.createRadialGradient(28, 12, 0, 28, 12, 20); g2.addColorStop(0, 'rgba(255,110,110,.4)'); g2.addColorStop(1, 'rgba(255,110,110,0)'); X.fillStyle = g2; X.fillRect(6, -8, 44, 40);
    X.save(); X.translate(28, -18); X.scale(1, Math.max(.08, 1 - P.blink)); X.fillStyle = '#1e120b'; X.beginPath(); X.ellipse(0, 0, 7, 9, 0, 0, TAU); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(-2, -3, 2.6, 0, TAU); X.fill(); X.restore();
    line([18, -36, 40, -38], 4.5, AFRO[2]);
    X.beginPath(); X.moveTo(32, 22); X.quadraticCurveTo(44, 30, 52, 20); X.lineWidth = 3.5; X.strokeStyle = '#6e2f24'; X.lineCap = 'round'; X.stroke();
    surf(ell(-8, -76, 52, 34), -60, -110, 104, 68, AFRO, { hatch: false, specA: .25, lw: .8 });
    X.restore();
    X.restore();
    leg(1, false);
    X.restore();
  }
  function wShoulder(x, P) { const r = P.bend, sx = Math.sin(r) * 190, sy = -Math.cos(r) * 190; return [x + P.f * (4 + sx - P.push * 18), FLOOR - 250 + sy]; }
  function wArm(t, x, P, target, off = 0) {
    const s = wShoulder(x, P); s[0] += off * P.f;
    let h = [s[0] + P.f * 10, s[1] + 160];
    if (target) h = [lerp(h[0], target[0], target[2]), lerp(h[1], target[1], target[2])];
    const m = [lerp(s[0], h[0], .5) - P.f * 22, lerp(s[1], h[1], .5) + 10];
    limb(s, m, h, 34, JKT); surf(ell(h[0], h[1], 18, 16), h[0] - 18, h[1] - 16, 36, 32, BSK2, { hatch: false });
  }
  function heldItem(t, kind, x, y) {
    const s = kind.s; if (s <= 0) return;
    X.save(); X.translate(x, y); X.scale(s, s);
    if (kind.k === 'gato') { surf(ell(0, 10, 56, 40), -56, -30, 112, 80, ['#ffd09a', '#f0954a', '#a8521a']); surf(ell(46, -30, 34, 30), 12, -60, 68, 60, ['#ffd09a', '#f0954a', '#a8521a']); [[30, -58], [62, -56]].forEach(([a, b]) => surf(() => { X.moveTo(a - 12, b + 6); X.lineTo(a, b - 22); X.lineTo(a + 12, b + 6); X.closePath(); }, a - 12, b - 22, 24, 28, ['#ffd09a', '#f0954a', '#a8521a'], { hatch: false, spec: false, rim: false, lw: .7 })); X.fillStyle = INK; X.beginPath(); X.arc(40, -32, 4, 0, TAU); X.arc(60, -32, 4, 0, TAU); X.fill(); line([-56, 10, -90, -20 + Math.sin(t * 4) * 10], 10, '#f0954a'); }
    if (kind.k === 'bebe') { surf(ell(0, 10, 64, 44), -64, -34, 128, 88, ['#cfe8ff', '#8fc0f0', '#4f80b0']); surf(ell(44, -26, 32, 30), 12, -56, 64, 60, ['#ffe6d2', '#f5c3a0', '#d8916a']); X.lineWidth = 3; X.strokeStyle = INK; X.beginPath(); X.arc(40, -28, 5, .2, Math.PI - .2); X.arc(58, -28, 5, .2, Math.PI - .2); X.stroke(); X.fillStyle = 'rgba(255,120,120,.5)'; X.beginPath(); X.arc(56, -16, 7, 0, TAU); X.fill(); }
    X.restore();
  }

  // ---------- cachorro genérico (pug / dálmata), perfil olhando pra direita ----------
  function dog(t, x, P, C) {
    X.save(); X.translate(x, FLOOR + 12); X.scale(P.f, 1);
    shadow(0, 2, C.rx * 1.2 * (1 - .3 * P.air), 16, .32 * (1 - .5 * P.air));
    X.translate(P.shake ? Math.sin(t * 50) * 4 * P.shake : 0, -P.air * 80);
    const ph = P.ph, sw = Math.sin(ph) * .55 * P.walk, sit = E.io(P.sit), legH = C.legH;
    const legs = [[-C.rx * .62, -1, true], [C.rx * .7, 1, true], [-C.rx * .48, 1, false], [C.rx * .84, -1, false]];
    const legPaint = (lx, s, back) => { X.save(); X.translate(lx, -legH); const paw = !back && lx > 0 && P.paw > 0 ? -1.3 * Math.abs(Math.sin(t * 12)) * P.paw : 0; X.rotate(sw * s + paw); surf(rr(-C.lw / 2, 0, C.lw, legH, C.lw / 2), -C.lw / 2, 0, C.lw, legH, back ? C.dark : C.main, { hatch: false, spec: false }); X.restore(); };
    legs.forEach(([lx, s, back]) => back && legPaint(lx, s, true));
    X.save(); X.translate(-C.rx * .8, -legH); X.rotate(-sit * .4 - P.push * .15); X.translate(C.rx * .8, legH);
    // rabo
    X.save(); X.translate(-C.rx * .95, -legH - C.ry * .7); X.rotate(Math.sin(t * P.wagF) * P.wag);
    if (C.curl) surf(() => { X.arc(-6, -14, 18, 0, TAU); }, -24, -32, 36, 36, C.main, { hatch: false, spec: false }); else { X.rotate(-.8); surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-14, -40, -4, -90); X.quadraticCurveTo(4, -94, 8, -86); X.quadraticCurveTo(6, -40, 14, -4); X.closePath(); }, -14, -94, 28, 94, C.main, { hatch: false, spec: false }); }
    X.restore();
    surf(ell(0, -legH - C.ry * .55, C.rx, C.ry), -C.rx, -legH - C.ry * 1.55, C.rx * 2, C.ry * 2, C.main, { specA: .45 });
    if (C.spots) { X.save(); X.beginPath(); X.ellipse(0, -legH - C.ry * .55, C.rx, C.ry, 0, 0, TAU); X.clip(); X.fillStyle = '#1e1e22'; for (let k = 0; k < 16; k++) { X.beginPath(); X.ellipse(-C.rx + rnd(k * 3.7) * C.rx * 2, -legH - C.ry * 1.4 + rnd(k * 5.9) * C.ry * 1.8, 9 + rnd(k) * 7, 7 + rnd(k * 2) * 5, rnd(k * 4), 0, TAU); X.fill(); } X.restore(); }
    if (C.wrinkle) { X.save(); X.strokeStyle = 'rgba(120,80,30,.4)'; X.lineWidth = 3; for (let k = 0; k < 3; k++) { X.beginPath(); X.arc(C.rx * .5, -legH - C.ry * .4 + k * 10, 20, -1, .4); X.stroke(); } X.restore(); }
    X.restore();
    legs.forEach(([lx, s, back]) => !back && legPaint(lx, s, false));
    // coleira
    X.save(); X.translate(C.rx * .92, -legH - C.ry * 1.2); X.rotate(.45); surf(rr(-11, -26, 22, 52, 10), -11, -26, 22, 52, C.collar, { hatch: false }); surf(ell(16, 2, 9, 9), 7, -7, 18, 18, GOLD, { hatch: false, specA: .9, lw: .6 }); X.restore();
    // cabeça
    X.save(); X.translate(C.rx * 1.12 + P.push * 18, -legH - C.ry * 1.55 - sit * 26); X.rotate(P.headR + Math.sin(t * 1.5) * .02);
    surf(ell(0, 0, C.hr, C.hr * .92), -C.hr, -C.hr * .92, C.hr * 2, C.hr * 1.84, C.main, { specA: .4 });
    if (C.spots) { X.fillStyle = '#1e1e22'; [[-14, -20, 8], [10, 18, 6], [-26, 14, 7]].forEach(([a, b, r]) => { X.beginPath(); X.arc(a, b, r, 0, TAU); X.fill(); }); }
    const sn = C.snout;
    surf(() => { X.moveTo(C.hr * .4, -C.hr * .35); X.quadraticCurveTo(C.hr * .4 + sn, -C.hr * .3, C.hr * .45 + sn, C.hr * .1); X.quadraticCurveTo(C.hr * .4 + sn, C.hr * .55 + P.bark * 12, C.hr * .4, C.hr * .5); X.closePath(); }, C.hr * .4, -C.hr * .35, sn + 10, C.hr * .9, C.mask || C.light, { hatch: false });
    if (P.bark > 0) { X.fillStyle = '#7a2a2a'; X.beginPath(); X.moveTo(C.hr * .5, C.hr * .32); X.quadraticCurveTo(C.hr * .5 + sn * .6, C.hr * .5 + P.bark * 18, C.hr * .45 + sn, C.hr * .26); X.closePath(); X.fill(); }
    surf(ell(C.hr * .45 + sn, -C.hr * .02, 11, 9), C.hr * .45 + sn - 11, -C.hr * .02 - 9, 22, 18, ['#6a5048', '#2a1c16', '#0c0806'], { hatch: false, rim: false, specA: .8, lw: .6 });
    X.save(); X.translate(C.hr * .3, -C.hr * .25); X.scale(1, Math.max(.08, 1 - P.blink)); X.fillStyle = '#2a170c'; X.beginPath(); X.arc(0, 0, C.eye, 0, TAU); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(-C.eye * .35, -C.eye * .35, C.eye * .38, 0, TAU); X.fill(); X.restore();
    line([C.hr * .12, -C.hr * .55 + 8 * P.grump, C.hr * .5, -C.hr * .5 - 6 * P.grump + 6 * P.grump * 2 - 6 * P.grump], 4.5, C.dark[2]);
    if (P.grump > .3) line([C.hr * .1, -C.hr * .64, C.hr * .5, -C.hr * .44], 5, C.dark[2], P.grump);
    X.save(); X.translate(-C.hr * .25, -C.hr * .6); X.rotate(C.earR + Math.sin(t * 2.4) * .08);
    surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-C.ear * .8, C.ear * .1, -C.ear * .6, C.ear * 1.2); X.quadraticCurveTo(-C.ear * .2, C.ear * 1.5, 0, C.ear * 1.1); X.quadraticCurveTo(C.ear * .3, C.ear * .5, 0, 0); X.closePath(); }, -C.ear, 0, C.ear * 1.4, C.ear * 1.5, C.earC, { hatch: false, spec: false });
    X.restore();
    X.restore();
    X.restore();
  }
  const CPUG = { rx: 86, ry: 46, legH: 46, lw: 22, hr: 54, snout: 16, eye: 11, ear: 26, earR: -.2, curl: true, wrinkle: true, main: PUG, light: PUG, dark: ['#c49a5a', '#9a6e34', '#5e3e14'], mask: PUGD, earC: PUGD, collar: RED };
  const CDAL = { rx: 120, ry: 46, legH: 110, lw: 24, hr: 48, snout: 62, eye: 9, ear: 34, earR: .2, curl: false, spots: true, main: DAL, light: DAL, dark: ['#e6e6e2', '#c6c4bd', '#8a8880'], earC: ['#5a5a60', '#2a2a30', '#0e0e12'], collar: ['#a8e6ff', '#2f9ad6', '#145a86'] };

  // ---------- pelúcia ----------
  function plush(t, x, wob) {
    X.save(); X.translate(x, FLOOR + 6); X.rotate(Math.sin(t * 30) * .08 * wob);
    shadow(0, 0, 70, 10, .3);
    surf(ell(0, -40, 66, 38), -66, -78, 132, 76, PLUSH);
    [[-40], [40]].forEach(([lx]) => surf(rr(lx - 12, -20, 24, 26, 10), lx - 12, -20, 24, 26, PLUSH, { hatch: false, spec: false }));
    surf(ell(60, -86, 38, 34), 22, -120, 76, 68, PLUSH);
    surf(ell(46, -120, 14, 22, -.3), 32, -142, 28, 44, ['#f0a08a', '#c8705a', '#8a3a28'], { hatch: false, spec: false, lw: .7 });
    X.save(); X.setLineDash([5, 5]); X.strokeStyle = 'rgba(120,40,30,.6)'; X.lineWidth = 2.5; X.beginPath(); X.moveTo(-50, -40); X.lineTo(50, -40); X.stroke(); X.restore();
    surf(ell(74, -92, 7, 7), 67, -99, 14, 14, ['#555', '#222', '#000'], { hatch: false, rim: false, specA: .9, lw: .4 });
    surf(ell(96, -80, 8, 6), 88, -86, 16, 12, ['#555', '#222', '#000'], { hatch: false, rim: false, lw: .4 });
    X.restore();
  }

  // ---------- efeitos ----------
  function ring(t, x, y, t0, r0, r1, col) { const u = p(t, t0, .7); if (u <= 0 || u >= 1) return; X.save(); X.globalAlpha = 1 - u; X.lineWidth = 8 * (1 - u) + 2; X.strokeStyle = col; X.beginPath(); X.arc(x, y, lerp(r0, r1, E.o(u)), 0, TAU); X.stroke(); X.restore(); }
  function greenHeart(t, x, y, t0, t1) { const s = E.back(p(t, t0 - .1, .45)) * (1 - E.i(p(t, t1, .3))); if (s <= 0) return; X.save(); X.translate(x, y + Math.sin(t * 3) * 5); X.scale(s * (1 + .08 * Math.sin(t * 10)), s * (1 + .08 * Math.sin(t * 10))); const hp = () => { X.moveTo(0, 30); X.bezierCurveTo(-56, -6, -42, -56, 0, -26); X.bezierCurveTo(42, -56, 56, -6, 0, 30); X.closePath(); }; surf(hp, -50, -54, 100, 84, ['#c9f5a0', '#6fc23a', '#2f6e12'], { hatch: false, specA: .7 }); const q = p(t, T.ciumes - .1, .3); if (q > 0) { X.save(); X.translate(62, -46); X.scale(q, q); surf(ell(0, 0, 26, 26), -26, -26, 52, 52, WHITE, { hatch: false, lw: .7 }); txt('?', 0, 2, 38); X.restore(); } X.restore(); }
  function stampTxt(t, t0, t1, label, col, y = 520) { const s = p(t, t0 - .05, .25); if (s <= 0) return; const out = 1 - E.i(p(t, t1, .3)); if (out <= 0) return; X.save(); X.translate(540, y); X.rotate(-.1); const k = lerp(1.6, 1, E.o(s)) * out; X.scale(k, k); X.globalAlpha = .93; X.lineWidth = 10; X.strokeStyle = col; X.beginPath(); X.roundRect(-260, -66, 520, 132, 22); X.stroke(); X.lineWidth = 4; X.beginPath(); X.roundRect(-244, -50, 488, 100, 16); X.stroke(); txt(label, 0, 4, 70, col); X.restore(); }
  function bond(t, a, b, t0, t1) {
    const u = E.o(p(t, t0, .9)); if (u <= 0) return; const out = 1 - p(t, t1, .5); if (out <= 0) return;
    const threat = Math.sin(p(t, T.ameaca - .2, 1.0) * Math.PI), N = 50;
    const pt = s => [lerp(a[0], b[0], s), lerp(a[1], b[1], s) + Math.sin(s * Math.PI) * 60 + Math.sin(s * 20 + t * 30) * 10 * threat];
    X.save(); X.globalAlpha = out; X.lineCap = 'round'; X.beginPath(); for (let i = 0; i <= N * u; i++) { const q = pt(i / N); X.lineTo(q[0], q[1]); }
    const glow = E.o(p(t, T.vinculo - .1, .5)); X.lineWidth = 20; X.strokeStyle = `rgba(255,226,120,${.2 + .35 * glow})`; X.stroke();
    X.lineWidth = 7 + LW; X.strokeStyle = INK; X.stroke(); X.lineWidth = 7; X.strokeStyle = '#f7cf4a'; X.stroke(); X.restore();
    [a, b].forEach(q => heart(q[0], q[1], .5 + .06 * Math.sin(t * 6), out * u));
    if (threat > 0) { const m = pt(.5); const zx = m[0] + 160 * (1 - threat), zy = m[1] - 220; line([zx + 60, zy - 120, zx, zy - 40, zx + 40, zy - 30, zx - 20, zy + 60], 10, '#ffd24a'); line([zx + 60, zy - 120, zx, zy - 40, zx + 40, zy - 30, zx - 20, zy + 60], 3, INK); }
  }
  function steam(t, x, y, a) { if (a <= 0) return; for (let k = 0; k < 3; k++) { const u = (t * 1.5 + k / 3) % 1; X.save(); X.globalAlpha = a * Math.sin(u * Math.PI); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(x + (k - 1) * 30 + Math.sin(u * 6) * 8, y - u * 90, 14 + 10 * u, 0, TAU); X.fill(); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke(); X.restore(); } }
  function angry(t, x, y, a) { if (a <= 0) return; X.save(); X.globalAlpha = a; X.translate(x, y); X.scale(.8 + .1 * Math.sin(t * 12), .8 + .1 * Math.sin(t * 12)); [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy]) => { X.save(); X.translate(dx * 14, dy * 14); X.rotate(Math.atan2(dy, dx)); X.beginPath(); X.moveTo(0, -8); X.quadraticCurveTo(10, 0, 0, 8); X.lineWidth = 7; X.strokeStyle = '#e0453a'; X.lineCap = 'round'; X.stroke(); X.restore(); }); X.restore(); }
  function warn(t, x, y, t0, t1) { const s = E.back(p(t, t0 - .05, .45)) * (1 - E.i(p(t, t1, .3))); if (s <= 0) return; X.save(); X.translate(x, y); X.scale(s, s); shadow(0, 110, 90, 12, .25); surf(() => { X.moveTo(0, -100); X.lineTo(104, 80); X.lineTo(-104, 80); X.closePath(); }, -104, -100, 208, 180, ['#fff3a0', '#ffd24a', '#c89212'], { hatch: false, lw: 1.2 }); surf(rr(-10, -40, 20, 70, 10), -10, -40, 20, 70, ['#555', '#222', '#000'], { hatch: false, rim: false, spec: false, lw: .5 }); surf(ell(0, 52, 11, 11), -11, 41, 22, 22, ['#555', '#222', '#000'], { hatch: false, rim: false, spec: false, lw: .5 }); X.restore(); }
  function brokenHeart(t, x, y, t0, t1) { const s = E.back(p(t, t0 - .1, .45)) * (1 - E.i(p(t, t1, .3))); if (s <= 0) return; const cr = E.o(p(t, t0 + .3, .4)); X.save(); X.translate(x, y); X.scale(s * 1.3, s * 1.3); [-1, 1].forEach(sg => { X.save(); X.translate(sg * 8 * cr, 0); X.rotate(sg * .12 * cr); X.beginPath(); if (sg < 0) { X.moveTo(0, 18); X.bezierCurveTo(-34, -4, -26, -34, 0, -16); X.lineTo(-6, -4); X.lineTo(4, 4); X.lineTo(-4, 12); } else { X.moveTo(0, 18); X.bezierCurveTo(34, -4, 26, -34, 0, -16); X.lineTo(-6, -4); X.lineTo(4, 4); X.lineTo(-4, 12); } X.closePath(); X.fillStyle = '#e0453a'; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.restore(); }); X.restore(); }
  function sign(t, x, y) { const s = E.back(p(t, T.pode2 - .1, .45)) * (1 - E.i(p(t, T.se - .1, .3))); if (s <= 0) return; X.save(); X.translate(x, y + Math.sin(t * 3) * 4); X.scale(s, s); X.rotate(-.05); line([0, 60, 0, 200], 8, '#8f5530'); surf(rr(-170, -50, 340, 110, 14), -170, -50, 340, 110, PAPER, { hatch: false }); txt('AUTORIZADO?', 0, 6, 40, INK); const st = p(t, T.autorizacao - .05, .25); if (st > 0) { X.save(); X.translate(110, -40); X.rotate(-.25); X.scale(lerp(1.6, 1, E.o(st)), lerp(1.6, 1, E.o(st))); X.lineWidth = 6; X.strokeStyle = '#2f9a4a'; X.beginPath(); X.arc(0, 0, 40, 0, TAU); X.stroke(); txt('OK', 0, 2, 32, '#2f9a4a'); X.restore(); } X.restore(); }
  const PAPER = ['#fffaf0', '#f3e6cc', '#d6c19a'];

  // ---------- camada de tela ----------
  function card(cx, cy, w, h, r, c) { X.fillStyle = 'rgba(20,10,0,.25)'; X.beginPath(); X.roundRect(cx - w / 2 + 8, cy - h / 2 + 10, w, h, r); X.fill(); surf(rr(cx - w / 2, cy - h / 2, w, h, r), cx - w / 2, cy - h / 2, w, h, c || ['#ffffff', '#f7f9fc', '#d2dbe6'], { hatch: false, specA: .4 }); }
  function overlay(t) {
    // experimento (prancheta)
    let s = E.back(p(t, T.experimento - .1, .45)) * (1 - E.i(p(t, T.demonstrassem, .35)));
    if (s > 0) { X.save(); X.translate(540, 330); X.scale(s, s); card(0, 0, 640, 130, 30, ['#fff8e6', '#ffeeb8', '#e8cf7a']); surf(rr(-280, -40, 60, 80, 8), -280, -40, 60, 80, WOOD, { hatch: false, spec: false, lw: .7 }); X.fillStyle = '#fff'; X.fillRect(-272, -26, 44, 58); for (let k = 0; k < 3; k++) line([-266, -14 + k * 16, -236, -14 + k * 16], 3, 'rgba(60,60,60,.5)'); txt('EXPERIMENTO', 40, 2, 56); X.restore(); }
    // gráfico
    s = E.back(p(t, T.esses - .1, .5)) * (1 - E.i(p(t, T.isso - .2, .35)));
    if (s > 0) {
      X.save(); X.translate(540, 470); X.scale(s, s); card(0, 0, 760, 420, 36);
      const bars = [[-220, T.brinquedo2, .95, PLUSH, 'pelúcia'], [0, T.outros, .3, ['#c9f0ff', '#5fb0e0', '#2f6f9a'], 'balde'], [220, T.objetos, .22, ['#ffe58f', '#f2b93b', '#b07a12'], 'livro']];
      bars.forEach(([bx, t0, h, c, lab], i) => { const g = E.back(p(t, t0 - .2, .6)) * 250 * h; surf(rr(bx - 60, 130 - g, 120, Math.max(1, g), 14), bx - 60, 130 - g, 120, Math.max(1, g), c, { hatch: false }); txt(lab, bx, 168, 32); });
      line([-330, 132, 330, 132], 4, INK);
      if (t > T.brinquedo2 + .3) sparkle(-220, 130 - 250 * .95 - 30, .8 + .1 * Math.sin(t * 6), 1);
      X.restore();
    }
    // comentário
    s = E.back(p(t, T.agora - .05, .45)) * (1 - E.i(p(t, T.pode2 - .2, .35)));
    if (s > 0) { X.save(); X.translate(540, 320); X.scale(s, s); card(0, 0, 800, 150, 40); surf(ell(-330, 0, 44, 44), -374, -44, 88, 88, ['#e6ebf1', '#b8c3d0', '#7d8a9a'], { hatch: false, lw: .8 }); X.fillStyle = '#fff'; X.beginPath(); X.arc(-330, -12, 15, 0, TAU); X.fill(); X.beginPath(); X.ellipse(-330, 28, 26, 18, 0, Math.PI, TAU); X.fill(); const tx = 'Aqui só com autorização!', n = Math.floor(tx.length * p(t, T.conta, .9)); txt(tx.slice(0, n), -262, 0, 40, INK, 'left'); heart(330, 0, .85 + .1 * Math.sin(t * 7), 1); X.restore(); }
    // botões
    const items = [[T.segue, 'segue', 0], [T.link, 'link na bio', 1], [T.grupo, 'grupo', 2]];
    const gone = 1 - E.i(p(t, T.voce3 - .2, .35));
    items.forEach(([t0, lab, k]) => {
      const ss = E.back(p(t, t0 - .1, .45)) * gone; if (ss <= 0) return;
      const x = 270 + k * 270, y = 380 + Math.sin(t * 2.2 + k) * 6;
      X.save(); X.translate(x, y); X.scale(ss, ss);
      const on = k === 0 ? p(t, T.segue + .35, .2) : 0;
      surf(ell(0, 0, 76, 76), -76, -76, 152, 152, k === 0 ? (on > .5 ? ['#c9f5c4', '#45b84f', '#1f7a2a'] : ['#9fdcff', '#2f9ad6', '#145a86']) : ['#ffffff', '#eef3f8', '#b8c6d6'], { hatch: false, specA: .6 });
      X.lineWidth = 7; X.strokeStyle = k === 0 ? '#fff' : INK; X.lineCap = 'round'; X.lineJoin = 'round';
      if (k === 0) { if (on > .5) { X.beginPath(); X.moveTo(-26, 0); X.lineTo(-6, 20); X.lineTo(28, -20); X.stroke(); } else { X.beginPath(); X.moveTo(-28, 0); X.lineTo(28, 0); X.moveTo(0, -28); X.lineTo(0, 28); X.stroke(); } }
      if (k === 1) { X.save(); X.rotate(-.7); [-1, 1].forEach(sg => { X.beginPath(); X.roundRect(sg * 15 - 17, -12, 34, 24, 12); X.stroke(); }); X.restore(); }
      if (k === 2) { [[-24, 8, 14], [24, 8, 14], [0, -8, 17]].forEach(([a, b, r]) => { X.beginPath(); X.arc(a, b - r, r * .6, 0, TAU); X.stroke(); X.beginPath(); X.arc(a, b + r * .9, r, Math.PI, TAU); X.stroke(); }); }
      X.font = "800 32px 'Inter Tight', sans-serif"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 7; X.strokeStyle = 'rgba(20,12,6,.85)'; X.strokeText(lab, 0, 118); X.fillStyle = '#fff'; X.fillText(lab, 0, 118);
      X.restore();
      if (k === 0) ring(t, x, y, T.segue + .35, 76, 160, '#45b84f');
    });
    // marque alguém
    s = E.back(p(t, T.marque - .05, .45)) * (1 - E.i(p(t, T.entre2 - .2, .3)));
    if (s > 0) { X.save(); X.translate(540, 330); X.scale(s, s); X.rotate(.02); card(0, 0, 640, 130, 65, ['#9fdcff', '#2f9ad6', '#145a86']); const tx = '@amiga do pug', n = Math.floor(tx.length * p(t, T.alguem, .8)); txt(tx.slice(0, n), 0, 2, 54, '#ffffff'); X.restore(); }
    // título final
    const t0 = T.entre2 - .1; s = E.back(p(t, t0, .45));
    if (s > 0) {
      X.save(); X.translate(540, 330 - 50 * (1 - E.o(p(t, t0, .45)))); X.scale(s, s); X.rotate(-.012);
      X.fillStyle = 'rgba(40,25,10,.25)'; X.beginPath(); X.roundRect(-430, -76, 870, 166, 26); X.fill();
      surf(rr(-440, -86, 880, 164, 26), -440, -86, 880, 164, ['#fffdf6', '#fbf1dc', '#e8d4ad'], { hatch: false, specA: .4 });
      const tx = 'ciúme de 4 patas', n = Math.floor(tx.length * p(t, T.entre2 + .1, 1.1)), shown = tx.slice(0, n);
      X.font = "800 82px 'Inter Tight', sans-serif"; X.textAlign = 'left'; X.textBaseline = 'middle';
      const full = X.measureText(tx).width, w = X.measureText(shown).width, x0 = -full / 2;
      X.fillStyle = INK; X.fillText(shown, x0, -10);
      if (Math.floor(t * 2.4) % 2 === 0 || n < tx.length) { X.fillStyle = '#e8742a'; X.fillRect(x0 + w + 6, -50, 8, 80); }
      const ul = E.o(p(t, T.entre2 + 1.3, .4)); if (ul > 0) line([x0, 42, x0 + full * ul, 42], 9, '#6fc23a');
      X.restore();
    }
  }

  // ---------- câmera ----------
  const CK = [];
  function cam2(t) { let c = [520, 930, 1.05]; for (const k of CK) { const u = E.io(p(t, k[0], k[1] - k[0])); if (t >= k[0]) c = [lerp(c[0], k[2], u), lerp(c[1], k[3], u), lerp(c[2], k[4], u)]; } return [c[0] + Math.sin(t * .7) * 6, c[1] + Math.cos(t * .55) * 5, c[2] * (1 + .006 * Math.sin(t * .9))]; }
  let ctxEnd = 83;

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d'); ctxEnd = ctx.b - ctx.a;
      const R = i => ctx.rel(i);
      Object.assign(T, {
        carinho: R(3), imediatamente: R(12), meio: R(16), sera: R(17), ciumes: R(23), ciencia: R(25), fascinante: R(28), em: R(31), experimento: R(33),
        demonstrassem: R(39), brinquedo: R(45), resultado: R(50), surpreendente: R(52), muitos: R(53), empurrar: R(56), tocar: R(59), brinq3: R(61), colocar: R(65),
        esses: R(69), frequentes: R(73), brinquedo2: R(82), outros: R(86), objetos: R(87), isso: R(88), ciume: R(98), ameaca: R(105), vinculo: R(107),
        E: R(111), atencao: R(119), animal: R(122), pessoa: R(126), mas: R(130), cuidado: R(131), possessivo: R(135), amor: R(140), importante: R(142),
        compartilhar: R(147), agora: R(153), conta: R(155), pode2: R(161), autorizacao: R(171), se: R(173), segue: R(178), link: R(184), grupo: R(190),
        voce3: R(195), carinho3: R(199), crise: R(207), marque: R(210), alguem: R(211), entre2: R(217)
      });
      CK.push(
        [.2, T.meio, 560, 930, 1.12],
        [T.sera - .1, T.ciumes, 600, 860, 1.4],
        [T.ciencia - .1, T.fascinante + .3, 2100, 760, 1.15],
        [T.experimento - .2, T.demonstrassem, 2300, 900, 1.05],
        [T.muitos - .2, T.muitos + .6, 2260, 940, 1.3],
        [T.esses - .2, T.esses + .6, 2300, 860, .85],
        [T.isso - .2, T.isso + .6, 2280, 930, 1.15],
        [T.E - .1, T.E + .6, 2220, 900, 1.25],
        [T.mas - .1, T.cuidado + .5, 560, 900, 1.05],
        [T.agora - .2, T.agora + .6, 560, 860, .85],
        [T.voce3 - .2, T.voce3 + .7, 600, 930, 1.15],
        [T.marque - .2, T.marque + .6, 580, 880, .88]
      );
      const S = [
        [T.carinho, 'pop', .12], [T.imediatamente, 'whoosh', .18], [T.meio, 'thud', .22], [T.ciumes, 'pop2', .25], [T.ciencia - .1, 'whoosh', .2], [T.fascinante, 'shimmer', .22],
        [T.experimento, 'pop', .22], [T.demonstrassem, 'rec', .15], [T.surpreendente, 'stamp', .3], [T.empurrar, 'thud', .25], [T.tocar, 'tick', .2], [T.tocar + .3, 'tick', .2],
        [T.colocar, 'pop', .2], [T.esses, 'whoosh', .15], [T.brinquedo2, 'riser', .15], [T.outros, 'blip', .15], [T.objetos, 'blip', .15], [T.isso, 'whoosh', .15],
        [T.ameaca, 'zap', .2], [T.vinculo, 'shimmer', .2], [T.animal, 'pop', .2], [T.pessoa, 'pop', .2], [T.mas - .1, 'whoosh', .2], [T.cuidado, 'pop', .25], [T.amor, 'snap', .2],
        [T.compartilhar, 'shimmer', .22], [T.agora, 'notif', .25], [T.pode2, 'pop', .2], [T.autorizacao, 'stamp', .28], [T.segue, 'pop', .22], [T.segue + .35, 'click', .25],
        [T.link, 'pop', .22], [T.grupo, 'pop', .22], [T.voce3 - .2, 'whoosh', .15], [T.crise, 'boom', .14], [T.marque, 'notif', .2], [T.entre2, 'pop', .2]
      ];
      for (let k = 0; k < 16; k += 2) S.push([T.entre2 + .1 + k / 16 * 1.1, 'key', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v));
    },
    seek(t) {
      const [cx, cy, z] = cam2(t);
      LW = 4.2 / z * Math.min(z, 1.2);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#cfe6f0'; X.fillRect(0, 0, 1080, 1920);
      X.setTransform(z, 0, 0, z, 540 - cx * z, 960 - cy * z);
      world(t);
      const lab = t > T.ciencia && t < T.mas;
      const bl = blinkAt(t, [2.4, 9.0, 14.0, 21.0, 30.0, 38.0, 46.0, 55.0, 63.0, 71.0, 79.0]);
      if (!lab) {
        // ----- praça -----
        const sharing = t > T.importante - .3 && t < T.agora + 6;
        const ending = t > T.voce3 - .3;
        const wx = 420;
        const petD = sharing || ending ? 1 : (t < T.sera + 1.5 ? 1 : 0);
        const W = { f: 1, ph: 0, walk: 0, bend: .45 * petD, headR: .25 * petD, blink: bl, push: 0, hold: null };
        // dálmata
        const dalX = 830 + 30 * E.io(p(t, T.meio - .2, .4)) * (sharing || ending ? 0 : 1);
        const DD = { f: -1, ph: 0, walk: 0, sit: 1, air: 0, wag: .3, wagF: 8, headR: .1 + .1 * Math.sin(t), blink: blinkAt(t, [3.4, 12.0, 26.0, 57.0]), grump: 0, bark: 0, paw: 0, push: 0, shake: 0 };
        // pug
        const [px, pm, pd] = path(t, [[T.imediatamente - .1, T.meio, 120, 620], [T.importante - .4, T.compartilhar - .4, 620, 230], [T.voce3, T.voce3 + .8, 230, 620]]);
        const fPug = (sharing && pm && t < T.agora) ? -1 : 1;
        const P = { f: fPug, ph: pd / 26, walk: pm ? 1 : 0, sit: pm ? 0 : 1, air: 0, wag: .3 + .2 * Math.sin(t), wagF: 10, headR: -.1, blink: blinkAt(t, [6.2, 16.0, 52.0, 60.0]), grump: t > T.meio - .3 && t < T.sera + 2 ? 1 : (ending ? 1 : 0), bark: ending && t > T.crise - .4 ? Math.abs(Math.sin(t * 9)) : 0, paw: 0, push: Math.sin(p(t, T.meio - .3, .6) * Math.PI), shake: ending && t > T.crise - .3 && t < T.marque ? 1 : 0 };
        woman(t, wx, W);
        dog(t, dalX, DD, CDAL);
        dog(t, px, P, CPUG);
        const dalHead = [dalX - 120 * 1.12 - 10, FLOOR - 110 - 46 * 1.55 - 26 - 30];
        const pugHead = [px + fPug * 86 * 1.12, FLOOR - 46 - 46 * 1.55 - 26 - 20];
        if (petD) wArm(t, wx, W, [dalHead[0], dalHead[1] + Math.sin(t * 10) * 6, 1]);
        if (sharing) wArm(t, wx, W, [pugHead[0] + 20, pugHead[1] - 30 + Math.sin(t * 10 + 1) * 6, E.io(p(t, T.compartilhar - .6, .6))], -20);
        greenHeart(t, px + 20, FLOOR - 260, T.sera, T.ciencia - .2);
        warn(t, 760, 560, T.cuidado, T.importante - .2); brokenHeart(t, 960, 640, T.amor - .3, T.importante - .1);
        if (sharing) for (let k = 0; k < 7; k++) { const s0 = T.compartilhar + k * .35, u = p(t, s0, 2.2); if (u <= 0 || u >= 1) continue; heart(560 + (k % 2 ? 1 : -1) * (40 + k * 18), 880 - 360 * E.o(u), .7 * E.back(p(t, s0, .35)), 1 - p(u, .75, .25)); }
        sign(t, 300 + 110, 760);
        if (ending) { steam(t, px + 60, FLOOR - 230, P.shake); angry(t, px + 110, FLOOR - 230, P.shake); }
      } else {
        // ----- laboratório -----
        const wx = 2150;
        const petting = t > T.demonstrassem - .4;
        const holdK = t > T.animal - .3 && t < T.mas ? { k: t > T.pessoa - .2 ? 'bebe' : 'gato', s: E.back(p(t, (t > T.pessoa - .2 ? T.pessoa : T.animal) - .2, .4)) } : null;
        const W = { f: 1, ph: 0, walk: 0, bend: holdK ? 0 : .45 * E.io(p(t, T.demonstrassem - .4, .5)) * (1 - E.io(p(t, T.isso - .5, .5))) , headR: .2, blink: bl, push: Math.sin(p(t, T.empurrar - .1, .6) * Math.PI), hold: holdK };
        const plushX = 2400;
        const [px, pm, pd] = path(t, [[T.em, T.em + .01, 2560, 2560], [T.muitos, T.empurrar - .1, 2560, 2300], [T.colocar - .4, T.colocar + .2, 2300, 2280]]);
        const fPug = t > T.tocar - .3 && t < T.colocar - .4 ? 1 : -1;
        const P = { f: fPug, ph: pd / 26, walk: pm ? 1 : 0, sit: pm ? 0 : 1, air: 0, wag: .2, wagF: 10, headR: 0, blink: blinkAt(t, [18.0, 33.0, 41.0]), grump: t > T.E ? 1 : (t > T.demonstrassem && t < T.esses ? .7 : 0), bark: 0, paw: fPug > 0 ? Math.sin(p(t, T.tocar - .1, 1.0) * Math.PI) : 0, push: Math.sin(p(t, T.empurrar - .2, .6) * Math.PI), shake: 0 };
        plush(t, plushX, Math.sin(p(t, T.tocar, 1.0) * Math.PI));
        woman(t, wx, W);
        dog(t, px, P, CPUG);
        if (W.bend > .05 && !holdK) wArm(t, wx, W, [plushX + 50, FLOOR - 120 + Math.sin(t * 9) * 5, 1]);
        if (holdK) wArm(t, wx, W, [wx + 70, FLOOR - 420, 1]);
        const pugHead = [px + fPug * 96, FLOOR - 140];
        bond(t, [wx + 20, FLOOR - 400], [px - 40, FLOOR - 120], T.isso - .1, T.E - .3);
        if (t > T.E) { steam(t, px, FLOOR - 230, 1); angry(t, px + 60, FLOOR - 220, 1); }
        if (t > T.colocar - .1 && t < T.esses) for (let k = 0; k < 3; k++) line([px - 40 + k * 40, FLOOR - 250, px - 40 + k * 40, FLOOR - 280 - 10 * Math.sin(t * 10 + k)], 6, INK);
        if (t > T.ciume && t < T.E) { const s = E.back(p(t, T.ciume - .1, .4)); X.save(); X.translate(2240, 560); X.scale(s, s); surf(ell(0, 0, 50, 50), -50, -50, 100, 100, ['#ffffff', '#eef6fb', '#b9cfde'], { hatch: false }); greenHeartMini(); X.restore(); }
      }
      // luz
      X.setTransform(1, 0, 0, 1, 0, 0);
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(30,20,10,0)'); vg.addColorStop(1, 'rgba(30,20,10,.24)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      stampTxt(t, T.surpreendente, T.muitos + .4, 'RESULTADO', '#d23a2e');
      overlay(t);
    }
  };
  function greenHeartMini() { const hp = () => { X.moveTo(0, 20); X.bezierCurveTo(-36, -4, -28, -36, 0, -18); X.bezierCurveTo(28, -36, 36, -4, 0, 20); X.closePath(); }; surf(hp, -34, -36, 68, 56, ['#c9f5a0', '#6fc23a', '#2f6e12'], { hatch: false, lw: .7 }); }
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
