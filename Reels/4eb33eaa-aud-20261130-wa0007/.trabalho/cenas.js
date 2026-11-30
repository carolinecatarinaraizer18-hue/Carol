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
  const DCH = ['#f6b06a', '#c9692b', '#7e3716'], DCHL = ['#ffd9a8', '#f0ad6c', '#c27a3e'];
  const WSK = ['#ffe6d2', '#f5c3a0', '#d8916a'], RHAIR = ['#ff9a6a', '#d4532a', '#8a2a12'], YSW = ['#ffe58f', '#f2b93b', '#b07a12'];
  const TEAL = ['#7fb3c9', '#2f6f8a', '#173f52'], WHITE = ['#ffffff', '#eef1f5', '#c3cad4'];
  const mix = (a, b, u) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; };
  const FLOOR = 1160;

  // ---------- trajetos (tempo → posição) ----------
  function path(t, K) {                       // K: [[t0,t1,x0,x1],...] em ordem; devolve [x, movendo, distância percorrida]
    let x = K[0][2], dist = 0, mov = false;
    for (const [a, b, x0, x1] of K) { if (t >= a) { const u = cl((t - a) / (b - a)), e = E.io(u); x = lerp(x0, x1, e); dist += Math.abs(x1 - x0) * e; if (u > 0 && u < 1) mov = true; } }
    return [x, mov, dist];
  }
  const face = (t, L) => { let f = L[0][1]; for (const [a, v] of L) if (t >= a) f = v; return f; };

  // ---------- casa em corte ----------
  function house(t, S) {
    // sala (esquerda): papel listrado verde-água
    let g = X.createLinearGradient(0, 200, 0, 1060); g.addColorStop(0, '#d7efe8'); g.addColorStop(1, '#b9ddd2');
    X.fillStyle = g; X.fillRect(-600, -400, 1600, 1460);
    for (let x = -600; x < 1000; x += 80) { X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(x, -400, 30, 1460); X.fillStyle = 'rgba(70,140,125,.12)'; X.fillRect(x + 48, -400, 4, 1460); }
    // cozinha (direita): parede creme + azulejos
    g = X.createLinearGradient(0, 200, 0, 1060); g.addColorStop(0, '#fff4df'); g.addColorStop(1, '#f1ddbb');
    X.fillStyle = g; X.fillRect(1000, -400, 1800, 1460);
    X.fillStyle = '#e8f3f7'; X.fillRect(1260, 620, 560, 200);
    X.strokeStyle = 'rgba(120,160,180,.45)'; X.lineWidth = 2; for (let x = 1260; x <= 1820; x += 56) { X.beginPath(); X.moveTo(x, 620); X.lineTo(x, 820); X.stroke(); } for (let y = 620; y <= 820; y += 50) { X.beginPath(); X.moveTo(1260, y); X.lineTo(1820, y); X.stroke(); }
    // feixe de luz (de cima à esquerda) pela janela da cozinha
    X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = `rgba(255,214,140,${.08 + .03 * Math.sin(t * 1.2)})`; X.beginPath(); X.moveTo(1440, 440); X.lineTo(1620, 440); X.lineTo(1900, 1160); X.lineTo(1640, 1160); X.closePath(); X.fill(); X.restore();
    // pilar entre os cômodos
    surf(rr(984, 160, 36, 900, 6), 984, 160, 36, 900, ['#fffaf0', '#efe4d2', '#c9b89c'], { hatch: false, spec: false });
    // chão
    const fg = X.createLinearGradient(0, 1060, 0, 2100); fg.addColorStop(0, '#d09358'); fg.addColorStop(1, '#6e4122');
    X.fillStyle = fg; X.fillRect(-600, 1060, 3400, 1300);
    X.strokeStyle = 'rgba(70,38,16,.45)'; X.lineWidth = 3;
    let y = 1060; for (let k = 0; k < 14; k++) { y += 46 + k * 9; X.beginPath(); X.moveTo(-600, y); X.lineTo(2800, y); X.stroke(); for (let j = 0; j < 9; j++) { const x = -500 + ((j * 389 + k * 233) % 3300); X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - 46 - k * 9); X.stroke(); } }
    X.strokeStyle = 'rgba(255,220,170,.14)'; X.lineWidth = 2;
    for (let k = 0; k < 24; k++) { const yy = 1090 + k * 42; X.beginPath(); for (let x = -600; x <= 2800; x += 40) X.lineTo(x, yy + Math.sin(x * .02 + k * 1.7) * 4); X.stroke(); }
    surf(rr(-600, 1036, 3400, 34, 4), -600, 1036, 3400, 34, ['#fffaf0', '#efe4d2', '#c9b89c'], { spec: false, hatch: false });
    // --- sala: quadros, sofá, abajur de chão
    [[160, 330, 150, 110, '#7cc47a'], [340, 300, 110, 150, '#f2b93b']].forEach(([x, yy, w, h, c]) => { surf(rr(x, yy, w, h, 8), x, yy, w, h, WOOD, { spec: false, lw: .8 }); X.fillStyle = '#fffaf0'; X.fillRect(x + 12, yy + 12, w - 24, h - 24); X.fillStyle = c; X.beginPath(); X.arc(x + w / 2, yy + h / 2 + 6, Math.min(w, h) * .24, 0, TAU); X.fill(); });
    shadow(330, 1068, 260, 20, .3);
    surf(rr(80, 760, 500, 230, 50), 80, 760, 500, 230, ['#ffb59a', '#e8714c', '#a8432a']);
    surf(rr(110, 880, 440, 110, 30), 110, 880, 440, 110, ['#ffb59a', '#e8714c', '#a8432a']);
    surf(rr(60, 840, 80, 190, 36), 60, 840, 80, 190, ['#ffb59a', '#e8714c', '#a8432a']); surf(rr(520, 840, 80, 190, 36), 520, 840, 80, 190, ['#ffb59a', '#e8714c', '#a8432a']);
    surf(rr(160, 800, 130, 100, 28), 160, 800, 130, 100, YSW, { hatch: false, lw: .8 });
    [[100, 1020], [540, 1020]].forEach(([x, yy]) => surf(rr(x, yy, 22, 40, 6), x, yy, 22, 40, WOOD, { hatch: false, spec: false, lw: .8 }));
    // abajur de chão (perto da porta)
    shadow(965, 1066, 60, 10, .3);
    line([965, 1060, 965, 640], 8, '#3b3b3b');
    surf(ell(965, 1056, 40, 10), 925, 1046, 80, 20, ['#888', '#444', '#222'], { hatch: false, rim: false, lw: .6 });
    const lamp = S.lamp;
    if (lamp > 0) { const lg = X.createRadialGradient(965, 600, 0, 965, 600, 520); lg.addColorStop(0, `rgba(255,220,140,${.5 * lamp})`); lg.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = lg; X.fillRect(445, 80, 1040, 1040); }
    surf(() => { X.moveTo(915, 640); X.lineTo(1015, 640); X.lineTo(995, 560); X.lineTo(935, 560); X.closePath(); }, 915, 560, 100, 80, lamp > .5 ? ['#fffbe6', '#ffe7a8', '#e8b85a'] : ['#fffaf0', '#f0e2c8', '#c9b48e'], { hatch: false });
    // porta da rua (sala)
    door(760, 600, 180, 460, S.frontDoor, 'rua');
    // --- cozinha: armários, bancada, janela, tigela
    surf(rr(1260, 400, 160, 200, 12), 1260, 400, 160, 200, ['#bfe7df', '#6fb8a8', '#3a7d70']); surf(rr(1660, 400, 160, 200, 12), 1660, 400, 160, 200, ['#bfe7df', '#6fb8a8', '#3a7d70']);
    [[1340, 500], [1740, 500]].forEach(([x, yy]) => surf(rr(x - 6, yy, 12, 40, 6), x - 6, yy, 12, 40, GOLD, { hatch: false, rim: false, lw: .6 }));
    surf(rr(1430, 410, 220, 200, 12), 1430, 410, 220, 200, WOOD, { spec: false });
    X.save(); X.beginPath(); X.roundRect(1448, 428, 184, 164, 6); X.clip(); const sk = X.createLinearGradient(0, 428, 0, 592); sk.addColorStop(0, '#9fd8fb'); sk.addColorStop(1, '#e8f7ff'); X.fillStyle = sk; X.fillRect(1448, 428, 184, 164);
    X.fillStyle = '#7cc47a'; X.beginPath(); X.arc(1500 + Math.sin(t) * 3, 590, 60, 0, TAU); X.fill(); X.fillStyle = '#5aa860'; X.beginPath(); X.arc(1600, 600, 55, 0, TAU); X.fill();
    X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 6; X.beginPath(); X.moveTo(1470, 520); X.quadraticCurveTo(1480, 460, 1520, 440); X.stroke(); X.restore();
    surf(rr(1534, 428, 12, 164, 4), 1534, 428, 12, 164, WOOD, { hatch: false, spec: false, lw: .6 });
    shadow(1530, 1066, 300, 18, .3);
    surf(rr(1260, 840, 560, 220, 10), 1260, 840, 560, 220, ['#bfe7df', '#6fb8a8', '#3a7d70']);
    [1400, 1540, 1680].forEach(x => { X.lineWidth = LW * .7; X.strokeStyle = INK; X.beginPath(); X.moveTo(x, 850); X.lineTo(x, 1050); X.stroke(); surf(rr(x - 26, 900, 10, 34, 5), x - 26, 900, 10, 34, GOLD, { hatch: false, rim: false, lw: .5 }); });
    surf(rr(1244, 812, 592, 34, 10), 1244, 812, 592, 34, WOOD, { spec: false });
    // fruteira + planta na bancada
    surf(ell(1330, 800, 46, 16), 1284, 784, 92, 32, ['#ffffff', '#e9eef3', '#b7c2cf'], { hatch: false, lw: .8 });
    [[1310, 780, '#e0453a'], [1340, 774, '#f2b93b'], [1362, 784, '#7cc47a']].forEach(([x, yy, c]) => surf(ell(x, yy, 18, 18), x - 18, yy - 18, 36, 36, [c, c, '#5a2a10'], { hatch: false, lw: .7 }));
    surf(() => { X.moveTo(1740, 812); X.lineTo(1790, 812); X.lineTo(1784, 760); X.lineTo(1746, 760); X.closePath(); }, 1740, 760, 50, 52, ['#ffb48a', '#e5784a', '#a94c25'], { hatch: false, lw: .8 });
    [[-.5, 70], [0, 90], [.5, 70]].forEach(([a, L]) => { X.save(); X.translate(1765, 760); X.rotate(a + Math.sin(t * 1.3 + a) * .05); surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-16, -L * .5, 0, -L); X.quadraticCurveTo(16, -L * .5, 0, 0); }, -16, -L, 32, L, ['#73c27a', '#4f9e57', '#2e6b37'], { hatch: false, lw: .6 }); X.restore(); });
    // tigela do cachorro
    shadow(1880, 1150, 60, 10, .3); surf(() => { X.moveTo(1830, 1124); X.lineTo(1930, 1124); X.lineTo(1916, 1150); X.lineTo(1844, 1150); X.closePath(); }, 1830, 1124, 100, 26, RED, { hatch: false });
    // porta do banheiro
    door(1960, 620, 170, 440, S.bathDoor, 'wc');
  }
  function door(x, y, w, h, o, kind) {
    surf(rr(x - 16, y - 16, w + 32, h + 16, 8), x - 16, y - 16, w + 32, h + 16, ['#fffaf0', '#efe4d2', '#c9b89c'], { spec: false, hatch: false });
    X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip();
    if (kind === 'rua') { const g = X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#9fd8fb'); g.addColorStop(.6, '#dff3ff'); g.addColorStop(.6, '#7cc47a'); g.addColorStop(1, '#4f9e57'); X.fillStyle = g; }
    else { X.fillStyle = '#cfe6f0'; }
    X.fillRect(x, y, w, h);
    if (kind === 'wc') { X.strokeStyle = 'rgba(90,140,160,.4)'; X.lineWidth = 2; for (let k = 0; k < 9; k++) { X.beginPath(); X.moveTo(x, y + k * 50); X.lineTo(x + w, y + k * 50); X.stroke(); } }
    X.restore();
    const pw = w * (1 - .82 * E.io(o));
    surf(rr(x, y, pw, h, 6), x, y, Math.max(pw, 30), h, kind === 'rua' ? ['#7fd0f0', '#2f9ad6', '#145a86'] : WHITE, { spec: o < .5 });
    if (pw > 60) {
      X.save(); X.lineWidth = LW * .7; X.strokeStyle = 'rgba(30,22,18,.5)'; X.beginPath(); X.roundRect(x + pw * .14, y + 40, pw * .72, 150, 8); X.roundRect(x + pw * .14, y + 240, pw * .72, 180, 8); X.stroke(); X.restore();
      surf(ell(x + pw - 26, y + h * .52, 10, 10), x + pw - 36, y + h * .52 - 10, 20, 20, GOLD, { hatch: false, rim: false, lw: .6 });
      if (kind === 'wc') { surf(rr(x + pw / 2 - 40, y + 70, 80, 60, 10), x + pw / 2 - 40, y + 70, 80, 60, ['#ffffff', '#dff0ff', '#9cc3dd'], { hatch: false, lw: .7 }); X.fillStyle = INK; X.font = "800 30px 'Inter Tight', sans-serif"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('WC', x + pw / 2, y + 102); }
      if (kind === 'rua') { surf(rr(x + pw / 2 - 40, y + 60, 80, 90, 30), x + pw / 2 - 40, y + 60, 80, 90, GLASS, { hatch: false, lw: .7 }); }
    }
    if (kind === 'rua') { shadow(x + w / 2, 1100, 120, 14, .2); surf(rr(x + 10, 1078, w - 20, 34, 10), x + 10, 1078, w - 20, 34, ['#e8c590', '#c29a5e', '#8a6534'], { hatch: false, spec: false, lw: .8 }); }
  }

  // ---------- moça (perfil, olhando pra direita; f = ±1) ----------
  function woman(t, x, P) {
    if (P.alpha <= 0) return;
    X.save(); X.globalAlpha = P.alpha; X.translate(x, FLOOR); X.scale(P.f * P.sc, P.sc);
    shadow(0, 4, 90, 14, .3);
    const ph = P.ph, a = Math.sin(ph) * .42 * P.walk, bob = -Math.abs(Math.cos(ph)) * 8 * P.walk;
    X.translate(0, bob);
    const leg = (s, dark) => { const aa = a * s; limb([0, -250], [Math.sin(aa) * 120 + 8, -130], [Math.sin(aa) * 230, -22], 46, dark ? ['#5f93a9', '#245a72', '#103446'] : TEAL); surf(ell(Math.sin(aa) * 230 + 20, -12, 36, 15), Math.sin(aa) * 230 - 16, -27, 72, 30, WHITE, { hatch: false }); };
    leg(-1, true);
    // braço de trás
    limb([-4, -440], [-Math.sin(a) * -70 - 10, -360], [Math.sin(a) * 90, -282], 34, ['#e8c86a', '#c4931f', '#7e5a0c']);
    X.save(); X.translate(0, -250); X.rotate(P.bend);
    // rabo de cavalo
    X.save(); X.translate(-46, -320); X.rotate(.5 + Math.sin(ph) * .25 * P.walk + Math.sin(t * 2) * .05);
    surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-30, 40, -10, 130); X.quadraticCurveTo(10, 150, 18, 120); X.quadraticCurveTo(26, 50, 14, 0); X.closePath(); }, -30, 0, 56, 150, RHAIR, { hatch: false });
    X.restore();
    // tronco
    surf(rr(-62, -224, 124, 240, 40), -62, -224, 124, 240, YSW);
    X.save(); X.strokeStyle = 'rgba(255,250,220,.6)'; X.lineWidth = 2.5; for (let k = 0; k < 6; k++) { X.beginPath(); X.moveTo(-48 + k * 19, -200); X.lineTo(-48 + k * 19, 0); X.stroke(); } X.restore();
    surf(rr(-64, -14, 128, 26, 10), -64, -14, 128, 26, YSW, { hatch: false, spec: false, lw: .8 });
    // cabeça (perfil)
    X.save(); X.translate(4, -286); X.rotate(P.headR);
    surf(rr(-14, 18, 28, 40, 10), -14, 18, 28, 40, WSK, { hatch: false, spec: false });
    surf(() => { X.ellipse(0, -10, 58, 64, 0, 0, TAU); }, -58, -74, 116, 128, WSK, { specA: .3 });
    surf(() => { X.moveTo(52, -20); X.quadraticCurveTo(76, -6, 54, 6); X.closePath(); }, 50, -20, 26, 26, WSK, { hatch: false, spec: false, rim: false, lw: .8 });
    surf(ell(-10, -8, 12, 17), -22, -25, 24, 34, WSK, { hatch: false, spec: false });
    const g2 = X.createRadialGradient(30, 12, 0, 30, 12, 20); g2.addColorStop(0, 'rgba(255,120,120,.45)'); g2.addColorStop(1, 'rgba(255,120,120,0)'); X.fillStyle = g2; X.fillRect(8, -8, 44, 40);
    X.save(); X.translate(30, -18); X.scale(1, Math.max(.08, 1 - P.blink)); X.fillStyle = '#2a1a12'; X.beginPath(); X.ellipse(0, 0, 7, 9, 0, 0, TAU); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(-2, -3, 2.6, 0, TAU); X.fill(); X.restore();
    line([20, -36, 42, -38], 4.5, RHAIR[2]);
    X.beginPath(); X.moveTo(34, 22); X.quadraticCurveTo(44, 28 + 4 * P.smile, 52, 20); X.lineWidth = 3.5; X.strokeStyle = '#8a3b2e'; X.lineCap = 'round'; X.stroke();
    surf(() => { X.moveTo(-60, 10); X.quadraticCurveTo(-74, -80, 0, -78); X.quadraticCurveTo(58, -80, 56, -38); X.quadraticCurveTo(20, -52, 6, -40); X.quadraticCurveTo(-8, -20, -20, 10); X.quadraticCurveTo(-40, 26, -60, 10); X.closePath(); }, -74, -80, 132, 106, RHAIR, { hatch: false });
    X.save(); X.globalAlpha *= .5; line([-40, -50, -10, -66, 20, -66], 5, '#ffd1b0'); X.restore();
    X.restore();
    X.restore();
    leg(1, false);
    X.restore();
  }
  // ombro da moça no mundo (para o braço da frente)
  function wShoulder(x, P) { const bob = -Math.abs(Math.cos(P.ph)) * 8 * P.walk; const r = P.bend, sx = Math.sin(r) * 190, sy = -Math.cos(r) * 190; return [x + P.f * P.sc * (4 + sx), FLOOR + P.sc * (bob - 250 + sy)]; }
  function wArm(t, x, P, target) {
    if (P.alpha <= 0) return;
    const s = wShoulder(x, P), a = Math.sin(P.ph) * .42 * P.walk;
    let h = [s[0] + P.f * (-Math.sin(a) * 90 + 10), s[1] + 160];
    if (target) h = [lerp(h[0], target[0], target[2]), lerp(h[1], target[1], target[2])];
    const m = [lerp(s[0], h[0], .5) - P.f * 22, lerp(s[1], h[1], .5) + 10];
    X.save(); X.globalAlpha = P.alpha;
    limb(s, m, h, 34, YSW); surf(ell(h[0], h[1], 18, 16), h[0] - 18, h[1] - 16, 36, 32, WSK, { hatch: false });
    X.restore();
    return h;
  }

  // ---------- salsicha (perfil, olhando pra direita) ----------
  function dachs(t, x, P) {
    X.save(); X.translate(x, FLOOR + 14); X.scale(P.f, 1);
    shadow(0, 2, 170 * (1 - .3 * P.air), 16, .32 * (1 - .5 * P.air));
    X.translate(0, -P.air * 90);
    const ph = P.ph, sw = Math.sin(ph) * .5 * P.walk, lie = E.io(P.lie), sit = E.io(P.sit) * (1 - lie);
    // pernas
    const legs = [[-90, -1, true], [100, 1, true], [-70, 1, false], [120, -1, false]];
    const legH = 56 * (1 - lie);
    legs.forEach(([lx, s, back]) => { if (!back) return; X.save(); X.translate(lx, -50 - (lx < 0 ? 0 : 0)); X.rotate(sw * s); if (legH > 4) surf(rr(-12, 0, 24, legH, 12), -12, 0, 24, legH, ['#b8642a', '#8a4318', '#5a2a0c'], { hatch: false, spec: false }); X.restore(); });
    X.save(); X.translate(-110, -60); X.rotate(-sit * .3); X.translate(110, 60);
    X.translate(0, lie * 44);
    // rabo
    X.save(); X.translate(-150, -96); X.rotate(-.9 + Math.sin(t * P.wagF) * P.wag);
    surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-16, -40, -6, -90); X.quadraticCurveTo(2, -96, 8, -88); X.quadraticCurveTo(6, -40, 16, -4); X.closePath(); }, -16, -96, 32, 96, DCH, { hatch: false, spec: false });
    X.restore();
    // corpo comprido
    const br = 1 + .02 * Math.sin(t * 2.6);
    surf(ell(0, -92, 160, 50 * br), -160, -142, 320, 100, DCH, { specA: .45 });
    surf(() => X.ellipse(70, -70, 80, 26, .05, 0, Math.PI), -10, -70, 160, 26, DCHL, { hatch: false, line: false, rim: false });
    X.restore();
    legs.forEach(([lx, s, back]) => { if (back) return; X.save(); X.translate(lx, -50); X.rotate(sw * s); if (legH > 4) { surf(rr(-13, 0, 26, legH, 13), -13, 0, 26, legH, DCH, { hatch: false, spec: false }); surf(ell(6, legH - 2, 18, 9), -12, legH - 11, 36, 18, DCHL, { hatch: false, spec: false, lw: .7 }); } X.restore(); });
    // pata arranhando a porta
    if (P.scratch > 0) { const up = Math.abs(Math.sin(t * 16)) * P.scratch; X.save(); X.translate(150, -60); X.rotate(-1.2 * up - .2 * P.scratch); surf(rr(-12, 0, 24, 60, 12), -12, 0, 24, 60, DCH, { hatch: false, spec: false }); X.restore(); }
    // coleira
    X.save(); X.translate(140, -112 + lie * 40); X.rotate(.5); surf(rr(-12, -30, 24, 60, 10), -12, -30, 24, 60, ['#b6f0b0', '#45b84f', '#1f7a2a'], { hatch: false }); surf(ell(18, 0, 10, 10), 8, -10, 20, 20, GOLD, { hatch: false, specA: .9, lw: .6 }); X.restore();
    // cabeça
    X.save(); X.translate(170, -140 + lie * 70 - sit * 30); X.rotate(P.headR + lie * .15 + Math.sin(t * 1.5) * .02);
    surf(ell(0, 0, 50, 44), -50, -44, 100, 88, DCH, { specA: .4 });
    surf(() => { X.moveTo(20, -26); X.quadraticCurveTo(100, -18, 108, 12); X.quadraticCurveTo(96, 34 + P.mouth * 14, 30, 30); X.closePath(); }, 20, -26, 88, 60, DCH, { hatch: false });
    if (P.mouth > 0) { X.fillStyle = '#7a2a2a'; X.beginPath(); X.moveTo(40, 24); X.quadraticCurveTo(80, 30 + P.mouth * 18, 100, 18); X.lineTo(96, 16); X.quadraticCurveTo(70, 22, 40, 22); X.fill(); }
    surf(ell(106, 4, 12, 10), 94, -6, 24, 20, ['#6a5048', '#2a1c16', '#0c0806'], { hatch: false, rim: false, specA: .8, lw: .6 });
    if (P.happy > 0) { X.save(); X.translate(66, 32); X.scale(P.happy, P.happy); surf(() => { X.moveTo(-10, -2); X.lineTo(10, -2); X.quadraticCurveTo(12, 26, 0, 26); X.quadraticCurveTo(-12, 26, -10, -2); }, -12, -2, 24, 28, ['#ffb0b8', '#f0707e', '#c0404e'], { hatch: false, lw: .5 }); X.restore(); }
    const closed = Math.max(P.blink, P.sleep);
    X.save(); X.translate(16, -12); if (closed > .6) { X.lineWidth = 4; X.strokeStyle = INK; X.beginPath(); X.arc(0, -2, 9, .2, Math.PI - .2); X.stroke(); } else { X.scale(1, Math.max(.08, 1 - closed)); X.fillStyle = '#2a170c'; X.beginPath(); X.arc(0, 0, 11, 0, TAU); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(-4, -4, 4, 0, TAU); X.fill(); X.beginPath(); X.arc(3, 3, 1.8, 0, TAU); X.fill(); } X.restore();
    line([4, -32 - 6 * P.worry, 26, -30 + 4 * P.worry], 4, DCH[2]);
    X.save(); X.translate(-14, -30); X.rotate(.3 - P.perk * .4 + Math.sin(t * 2.4 + P.walk * ph) * .1);
    surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-46, 6, -40, 80); X.quadraticCurveTo(-24, 104, 0, 80); X.quadraticCurveTo(14, 30, 0, 0); X.closePath(); }, -46, 0, 60, 104, ['#d6823e', '#a0501c', '#5e2a0c']);
    X.restore();
    X.restore();
    X.restore();
  }

  // ---------- efeitos ----------
  function qmark(t) {
    const t0 = T.motivo - .05; if (t < t0) return;
    const fall = E.i(p(t, t0, .5)), out = 1 - E.i(p(t, T.os - .2, .35)); if (out <= 0) return;
    let yy = lerp(-200, 520, fall); const bt = t - (t0 + .5); if (bt > 0) yy -= Math.abs(Math.sin(bt * 6)) * 60 * Math.exp(-bt * 3);
    const sq = bt > 0 && bt < .12 ? .2 : 0, x = 1950;
    X.save(); X.translate(x, yy); X.scale(out * (1 + sq), out * (1 - sq)); X.rotate(Math.sin(t * 2) * .06);
    X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
    const qp = () => { X.beginPath(); X.moveTo(-50, -60); X.quadraticCurveTo(-50, -120, 10, -120); X.quadraticCurveTo(66, -120, 60, -70); X.quadraticCurveTo(56, -30, 10, -10); X.lineTo(10, 30); };
    qp(); X.lineWidth = 46 + LW * 2; X.strokeStyle = INK; X.stroke(); qp(); X.lineWidth = 46; X.strokeStyle = '#8fd0f7'; X.stroke();
    qp(); X.lineWidth = 14; X.strokeStyle = 'rgba(255,255,255,.8)'; X.save(); X.translate(-8, -8); X.stroke(); X.restore(); X.restore();
    surf(ell(10, 78, 26, 26), -16, 52, 52, 52, ['#e6f6ff', '#8fd0f7', '#3d8fc4'], { hatch: false, specA: .9 });
    X.restore();
    if (t > T.surpreender) for (let k = 0; k < 7; k++) { const u = p(t, T.surpreender + k * .04, .7); sparkle(x + Math.cos(k * .9) * (100 + 90 * u), 520 + Math.sin(k * .9) * (80 + 70 * u), .9 * Math.sin(u * Math.PI), 1); }
  }
  function bond(t, a, b) {
    const u = E.o(p(t, T.criam - .1, .9)); if (u <= 0) return;
    const out = 1 - p(t, T.estar + .2, .6); if (out <= 0) return;
    const tight = E.io(p(t, T.fortes - .1, .5)), glow = .5 + .5 * Math.sin(t * 6), bow = E.back(p(t, T.fortes + .1, .45));
    const sag = lerp(140, 10, tight), N = 50;
    const pt = s => [lerp(a[0], b[0], s), lerp(a[1], b[1], s) + Math.sin(s * Math.PI) * sag + Math.sin(s * 12 - t * 4) * 6 * (1 - tight)];
    X.save(); X.globalAlpha = out; X.lineCap = 'round';
    X.beginPath(); for (let i = 0; i <= N * u; i++) { const q = pt(i / N); X.lineTo(q[0], q[1]); }
    X.lineWidth = 20; X.strokeStyle = `rgba(255,226,120,${.25 + .2 * glow})`; X.stroke();
    X.lineWidth = 7 + LW; X.strokeStyle = INK; X.stroke(); X.lineWidth = 7; X.strokeStyle = '#f7cf4a'; X.stroke();
    if (bow > 0) { const m = pt(.5); X.save(); X.translate(m[0], m[1]); X.scale(bow, bow); [-1, 1].forEach(s => surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(s * 40, -40, s * 50, 0); X.quadraticCurveTo(s * 40, 30, 0, 0); }, -50, -40, 100, 70, GOLD, { hatch: false, lw: .7 })); surf(ell(0, 0, 10, 10), -10, -10, 20, 20, GOLD, { hatch: false, lw: .7 }); X.restore(); }
    X.restore();
    [a, b].forEach(q => heart(q[0], q[1], .55 + .08 * Math.sin(t * 6), out * u));
    if (t > T.humanos) for (let k = 0; k < 5; k++) { const w = p(t, T.humanos + k * .08, .8), q = pt(.15 + k * .17); sparkle(q[0], q[1] - 30 - 40 * w, .7 * Math.sin(w * Math.PI), 1); }
  }
  function badge(t, x, y, t0, kind, endT) {
    const s = E.back(p(t, t0 - .1, .45)) * (1 - E.i(p(t, endT, .35))); if (s <= 0) return;
    X.save(); X.translate(x, y + Math.sin(t * 2 + x) * 4); X.scale(s, s);
    shadow(0, 56, 42, 8, .25);
    surf(ell(0, 0, 50, 50), -50, -50, 100, 100, ['#ffffff', '#eef6fb', '#b9cfde'], { hatch: false });
    X.lineWidth = 5; X.strokeStyle = INK; X.lineJoin = 'round'; X.lineCap = 'round';
    if (kind === 0) { surf(() => { X.moveTo(0, -30); X.lineTo(26, -20); X.quadraticCurveTo(26, 18, 0, 32); X.quadraticCurveTo(-26, 18, -26, -20); X.closePath(); }, -26, -30, 52, 62, ['#a8e6ff', '#2f9ad6', '#145a86'], { hatch: false, lw: .8 }); line([-10, 0, -2, 9, 12, -8], 5, '#fff'); }
    if (kind === 1) { surf(ell(-12, -8, 12, 12), -24, -20, 24, 24, WSK, { hatch: false, lw: .7 }); surf(ell(14, -2, 12, 9), 2, -11, 24, 18, DCH, { hatch: false, lw: .7 }); surf(rr(-34, 10, 68, 18, 8), -34, 10, 68, 18, ['#ffb59a', '#e8714c', '#a8432a'], { hatch: false, lw: .7 }); }
    if (kind === 2) heart(0, 4, .95, 1);
    const c = E.back(p(t, t0 + .15, .3));
    if (c > 0 && kind !== 2) { X.save(); X.translate(34, 32); X.scale(c, c); surf(ell(0, 0, 17, 17), -17, -17, 34, 34, ['#b6f0b0', '#45b84f', '#1f7a2a'], { hatch: false, lw: .7 }); line([-7, 0, -2, 6, 8, -6], 4, '#fff'); X.restore(); }
    X.restore();
  }
  function ball(t, from) {
    const t0 = T.brinc - .2; if (t < t0 || t > T.mas2) return;
    const u = p(t, t0, .55), x0 = from[0], y0 = from[1], x1 = 1140, y1 = FLOOR - 10;
    let x, y;
    if (u < 1) { x = lerp(x0, x1, u); y = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 220; }
    else { const b = t - t0 - .55; x = x1 - 40 * (1 - Math.exp(-b * 2)); y = y1 - Math.abs(Math.sin(b * 7)) * 90 * Math.exp(-b * 2.5); }
    shadow(x, FLOOR, 30, 7, .3);
    X.save(); X.translate(x, y); X.rotate(-t * 8); surf(ell(0, 0, 24, 24), -24, -24, 48, 48, ['#d8ffa0', '#9ad13a', '#5a8a12'], { hatch: false }); X.lineWidth = 3; X.strokeStyle = '#fff'; X.beginPath(); X.arc(-30, 0, 26, -.8, .8); X.stroke(); X.restore();
  }
  function treat(t, from, to) {
    const t0 = T.petisco - .5; const u = p(t, t0, .5); if (u <= 0 || u >= 1) return;
    const x = lerp(from[0], to[0], u), y = lerp(from[1], to[1], u) - Math.sin(u * Math.PI) * 120;
    X.save(); X.translate(x, y); X.rotate(u * 9); X.scale(.9, .9);
    const bp = () => { X.roundRect(-30, -9, 60, 18, 9); [-30, 30].forEach(s => { X.moveTo(s + 12, -10); X.arc(s, -10, 12, 0, TAU); X.moveTo(s + 12, 10); X.arc(s, 10, 12, 0, TAU); }); };
    surf(bp, -42, -22, 84, 44, ['#fff3d6', '#e8c590', '#a8834a'], { hatch: false, lw: .8 });
    X.restore();
  }
  function warn(t) {
    const s = E.back(p(t, T.mas2 - .05, .45)) * (1 - E.i(p(t, T.desesp + .3, .3))); if (s <= 0) return;
    const st = p(t, T.atencao2, .25), sh = st > 0 && st < 1 ? Math.sin(st * 40) * 6 * (1 - st) : 0;
    X.save(); X.translate(1330 + sh, 500); X.scale(s * (1 + .2 * Math.sin(st * Math.PI)), s * (1 + .2 * Math.sin(st * Math.PI)));
    shadow(0, 110, 90, 12, .25);
    surf(() => { X.moveTo(0, -100); X.lineTo(104, 80); X.lineTo(-104, 80); X.closePath(); }, -104, -100, 208, 180, ['#fff3a0', '#ffd24a', '#c89212'], { hatch: false, lw: 1.2 });
    surf(rr(-10, -40, 20, 70, 10), -10, -40, 20, 70, ['#555', '#222', '#000'], { hatch: false, rim: false, spec: false, lw: .5 }); surf(ell(0, 52, 11, 11), -11, 41, 22, 22, ['#555', '#222', '#000'], { hatch: false, rim: false, spec: false, lw: .5 });
    X.restore();
  }
  function anxiety(t, dx, df) {
    const a = E.o(p(t, T.desesp - .1, .4)) * (1 - E.i(p(t, T.agora + .1, .4))); if (a <= 0) return;
    const hx = dx + df * 170, hy = FLOOR - 130;
    X.save(); X.globalAlpha = a;
    for (let k = 0; k < 3; k++) { const an = -1.2 + k * .5, j = Math.sin(t * 20 + k) * 4; line([hx + df * Math.cos(an) * 70, hy - 60 + Math.sin(an) * 70 + j, hx + df * Math.cos(an) * 100, hy - 60 + Math.sin(an) * 100 + j], 6, INK); }
    for (let k = 0; k < 2; k++) { const u = (t * 1.4 + k * .5) % 1; X.save(); X.translate(hx - df * 60 - k * 20, hy - 80 + u * 60); X.globalAlpha = a * (1 - u); surf(() => { X.moveTo(0, -12); X.quadraticCurveTo(9, 2, 0, 8); X.quadraticCurveTo(-9, 2, 0, -12); }, -9, -12, 18, 20, ['#ffffff', '#a9dcff', '#4d9be0'], { hatch: false, rim: false, lw: .5 }); X.restore(); }
    X.restore();
  }
  function splitLine(t, a, b) {
    const u = E.o(p(t, T.sinal - .1, .5)); if (u <= 0) return;
    const br = E.o(p(t, T.separacao, .6)), out = 1 - p(t, T.agora, .3); if (out <= 0) return;
    const m = [lerp(a[0], b[0], .5), lerp(a[1], b[1], .5)];
    X.save(); X.globalAlpha = out; X.setLineDash([18, 14]); X.lineWidth = 7; X.strokeStyle = '#e0453a'; X.lineCap = 'round';
    if (br <= 0) { X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); X.stroke(); }
    else { const d = 50 * br; X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(m[0] - 14, m[1] + d); X.moveTo(m[0] + 14, m[1] - d); X.lineTo(b[0], b[1]); X.stroke(); X.setLineDash([]); line([m[0] - 20, m[1] - 20, m[0] + 4, m[1] - 4, m[0] - 8, m[1] + 6, m[0] + 20, m[1] + 22], 6, '#e0453a', 1 - br); }
    X.restore();
  }
  function wallShadow(t, wx, P) {
    const a = E.o(p(t, T.cachorro2 - .3, .5)) * (1 - E.i(p(t, T.comenta - .1, .4))); if (a <= 0 || P.alpha <= 0) return;
    const m = E.io(p(t, T.sombra - .1, .6)), sx = wx - 260 + Math.sin(t * 1.3) * 6;
    X.save(); X.globalAlpha = a * .5; X.fillStyle = '#163238';
    if (m < 1) { X.save(); X.globalAlpha *= (1 - m); X.beginPath(); X.ellipse(sx, 330, 60, 68, 0, 0, TAU); X.roundRect(sx - 70, 395, 140, 230, 44); X.roundRect(sx - 52, 610, 44, 130, 18); X.roundRect(sx + 8, 610, 44, 130, 18); X.fill(); X.restore(); }
    if (m > 0) { X.save(); X.globalAlpha *= m; X.translate(sx + 40, 640); X.scale(-1.5 * m, 1.5 * m); X.beginPath(); X.ellipse(0, -60, 160, 56, 0, 0, TAU); X.ellipse(170, -110, 56, 48, 0, 0, TAU); X.ellipse(250, -96, 50, 26, 0, 0, TAU); X.ellipse(150, -70, 30, 70, .2, 0, TAU); X.roundRect(-120, -20, 26, 70, 12); X.roundRect(100, -20, 26, 70, 12); X.ellipse(-170, -110, 12, 50, -.5, 0, TAU); X.fill(); X.restore(); }
    X.restore();
  }
  function zzz(t, x, y) { const a = p(t, T.deixa, .3) * (1 - p(t, T.comenta + .4, .3)); if (a <= 0) return; X.save(); X.font = "800 46px 'Inter Tight', sans-serif"; X.textAlign = 'center'; for (let k = 0; k < 3; k++) { const u = (t * .7 + k / 3) % 1; X.globalAlpha = a * Math.sin(u * Math.PI); X.lineWidth = 6; X.strokeStyle = INK; X.strokeText('z', x + u * 60 + k * 10, y - u * 120); X.fillStyle = '#fff'; X.fillText('z', x + u * 60 + k * 10, y - u * 120); } X.restore(); }

  // ---------- camada de tela (chamada final) ----------
  function card(cx, cy, w, h, r) { X.fillStyle = 'rgba(20,10,0,.25)'; X.beginPath(); X.roundRect(cx - w / 2 + 8, cy - h / 2 + 10, w, h, r); X.fill(); surf(rr(cx - w / 2, cy - h / 2, w, h, r), cx - w / 2, cy - h / 2, w, h, ['#ffffff', '#f7f9fc', '#d2dbe6'], { hatch: false, specA: .4 }); }
  function txt(s, x, y, size, col = INK, al = 'center') { X.font = `800 ${size}px 'Inter Tight', sans-serif`; X.textAlign = al; X.textBaseline = 'middle'; X.fillStyle = col; X.fillText(s, x, y); }
  function overlay(t) {
    // comentário + raças
    let s = E.back(p(t, T.comenta - .05, .45)) * (1 - E.i(p(t, T.E3 - .1, .35)));
    if (s > 0) {
      X.save(); X.translate(540, 300); X.scale(s, s); card(0, 0, 780, 150, 40);
      surf(ell(-320, 0, 44, 44), -364, -44, 88, 88, ['#e6ebf1', '#b8c3d0', '#7d8a9a'], { hatch: false, lw: .8 });
      X.fillStyle = '#fff'; X.beginPath(); X.arc(-320, -12, 15, 0, TAU); X.fill(); X.beginPath(); X.ellipse(-320, 28, 26, 18, 0, Math.PI, TAU); X.fill();
      const tx = 'O meu é salsicha!', n = Math.floor(tx.length * p(t, T.raca, .7)); txt(tx.slice(0, n), -250, 0, 46, INK, 'left'); heart(320, 0, .85 + .1 * Math.sin(t * 7), 1);
      X.restore();
      const names = ['Salsicha', 'Vira-lata', 'Poodle', 'Pug', 'Golden', 'Shih-tzu', 'Border', 'Spitz'];
      const off = 900 - 520 * E.o(p(t, T.raca - .1, 1.4)) - (t - T.raca) * 60;
      names.forEach((nm, k) => { const ss = E.back(p(t, T.raca - .1 + k * .07, .4)) * s; if (ss <= 0) return; const x = off + k * 250, y = 450 + (k % 2) * 84; X.save(); X.translate(x, y); X.scale(ss, ss); X.font = "800 36px 'Inter Tight', sans-serif"; const w = X.measureText(nm).width + 60; surf(rr(-w / 2, -32, w, 64, 32), -w / 2, -32, w, 64, k === 0 ? ['#ffd9a8', '#f0ad6c', '#c27a3e'] : ['#ffffff', '#eef3f8', '#b8c6d6'], { hatch: false, lw: .8 }); txt(nm, 0, 2, 36); X.restore(); });
    }
    // link na bio
    s = E.back(p(t, T.link - .1, .45)) * (1 - E.i(p(t, T.trocar - .15, .3)));
    if (s > 0) {
      X.save(); X.translate(540, 330); X.scale(s, s);
      X.fillStyle = 'rgba(20,10,0,.25)'; X.beginPath(); X.roundRect(-262, -48, 540, 110, 55); X.fill();
      surf(rr(-270, -58, 540, 110, 55), -270, -58, 540, 110, ['#9fdcff', '#2f9ad6', '#145a86'], { hatch: false, specA: .6 });
      X.save(); X.translate(-190, -2); X.rotate(-.7); X.lineWidth = 7; X.strokeStyle = '#fff'; [-1, 1].forEach(sg => { X.beginPath(); X.roundRect(sg * 15 - 17, -12, 34, 24, 12); X.stroke(); }); X.restore();
      txt('link na bio', 30, 0, 52, '#ffffff');
      const yy = -110 - 16 * Math.abs(Math.sin(t * 5)); line([0, yy, 0, yy - 60], 10, '#ffffff'); line([-26, yy - 36, 0, yy - 62, 26, yy - 36], 10, '#ffffff');
      X.restore();
    }
    // grupos por raça
    const G = [[270, T.grupos, ['#c9692b', '#c9692b', '#c9692b'], 'Salsicha'], [540, T.caes, ['#f2f2f2', '#f2f2f2', '#f2f2f2'], 'Poodle'], [810, T.separados, ['#2d323b', '#2d323b', '#2d323b'], 'Labrador']];
    const gEnd = 1 - E.i(p(t, ctxEnd - .2, .2));
    G.forEach(([x, t0, cols, nm], i) => {
      const ss = E.back(p(t, t0 - .1, .45)) * gEnd; if (ss <= 0) return;
      X.save(); X.translate(x, 520 + Math.sin(t * 2 + i) * 6); X.scale(ss * .8, ss * .8);
      shadow(0, 100, 80, 12, .3);
      surf(ell(0, 0, 100, 100), -100, -100, 200, 200, ['#ffffff', '#eef6fb', '#b9cfde'], { hatch: false });
      [[-40, 16], [40, 16], [0, -28]].forEach(([a, b], k) => { surf(ell(a, b, 30, 28), a - 30, b - 28, 60, 56, [mix(cols[k], '#ffffff', .4), cols[k], mix(cols[k], '#000000', .4)], { hatch: false, lw: .7 }); X.fillStyle = INK; X.beginPath(); X.arc(a - 9, b - 4, 4, 0, TAU); X.arc(a + 9, b - 4, 4, 0, TAU); X.fill(); X.beginPath(); X.ellipse(a, b + 10, 7, 5, 0, 0, TAU); X.fill(); });
      X.restore();
      X.save(); X.translate(x, 630); X.scale(ss, ss); X.font = "800 32px 'Inter Tight', sans-serif"; X.textAlign = 'center'; X.lineWidth = 7; X.strokeStyle = 'rgba(20,12,6,.85)'; X.strokeText(nm, 0, 0); X.fillStyle = '#fff'; X.fillText(nm, 0, 0); X.restore();
    });
    // trocando experiências: balõezinhos entre os grupos
    if (t > T.trocar) for (let k = 0; k < 4; k++) { const u = p(t, T.trocar + k * .3, .6); if (u <= 0 || u >= 1) continue; const a = 270 + (k % 2) * 270, b = a + 270, x = lerp(a, b, u), y = 420 - Math.sin(u * Math.PI) * 60; X.save(); X.translate(x, y); X.scale(.8 * Math.sin(u * Math.PI) + .2, .8 * Math.sin(u * Math.PI) + .2); surf(() => { X.roundRect(-36, -26, 72, 48, 20); X.moveTo(-10, 20); X.lineTo(-20, 38); X.lineTo(6, 22); }, -36, -26, 72, 64, k % 2 ? ['#ffd9a8', '#f0ad6c', '#c27a3e'] : ['#c9f5c4', '#7fd08a', '#3f8f4a'], { hatch: false, lw: .7 }); X.fillStyle = INK; [-14, 0, 14].forEach(d => { X.beginPath(); X.arc(d, -2, 4, 0, TAU); X.fill(); }); X.restore(); }
    // título final
    const t0 = T.trocar - .1; s = E.back(p(t, t0, .45));
    if (s > 0) {
      X.save(); X.translate(540, 300 - 50 * (1 - E.o(p(t, t0, .45)))); X.scale(s, s); X.rotate(-.012);
      X.fillStyle = 'rgba(40,25,10,.25)'; X.beginPath(); X.roundRect(-430, -76, 870, 166, 26); X.fill();
      surf(rr(-440, -86, 880, 164, 26), -440, -86, 880, 164, ['#fffdf6', '#fbf1dc', '#e8d4ad'], { hatch: false, specA: .4 });
      const tx = 'sua sombra de 4 patas', n = Math.floor(tx.length * p(t, T.trocar + .1, 1.0)), shown = tx.slice(0, n);
      X.font = "800 74px 'Inter Tight', sans-serif"; X.textAlign = 'left'; X.textBaseline = 'middle';
      const full = X.measureText(tx).width, w = X.measureText(shown).width, x0 = -full / 2;
      X.fillStyle = INK; X.fillText(shown, x0, -10);
      if (Math.floor(t * 2.4) % 2 === 0 || n < tx.length) { X.fillStyle = '#e8742a'; X.fillRect(x0 + w + 6, -48, 8, 76); }
      const ul = E.o(p(t, T.trocar + 1.0, .4)); if (ul > 0) line([x0, 40, x0 + full * ul, 40], 9, '#e8742a');
      X.restore();
    }
  }
  let ctxEnd = 42;

  // ---------- câmera própria ----------
  const CK = [];
  function cam2(t) {
    let c = [1150, 925, 1];
    for (const k of CK) { const u = E.io(p(t, k[0], k[1] - k[0])); if (t >= k[0]) c = [lerp(c[0], k[2], u), lerp(c[1], k[3], u), lerp(c[2], k[4], u)]; }
    return [c[0] + Math.sin(t * .7) * 6, c[1] + Math.cos(t * .55) * 5, c[2] * (1 + .006 * Math.sin(t * .9))];
  }

  let WK, DK, WF, DF;
  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d'); ctxEnd = ctx.b - ctx.a;
      const R = i => ctx.rel(i);
      Object.assign(T, {
        cachorro: R(5), segue: R(7), inteira: R(10), ate: R(11), banheiro: R(16), mas: R(17), motivo: R(19), surpreender: R(25), os: R(26),
        criam: R(32), vinculos: R(33), fortes: R(35), humanos: R(38), estar: R(41), perto: R(42), seguranca: R(47), companhia: R(48), carinho: R(50),
        E: R(51), aprendem: R(56), dono: R(60), atencao: R(63), brinc: R(64), petisco: R(68), mas2: R(69), atencao2: R(70), desesp: R(74), sai: R(79),
        perto2: R(81), sinal: R(86), ansiedade: R(88), separacao: R(90), agora: R(91), cachorro2: R(95), sombra: R(99), deixa: R(102), paz: R(104),
        comenta: R(105), raca: R(107), E3: R(110), link: R(114), grupos: R(119), caes: R(121), separados: R(122), trocar: R(126), tutores: R(130)
      });
      // trajetos
      WK = [[0, T.ate + .6, 1150, 2045], [T.os + .1, T.os + .9, 2045, 1620], [T.E, T.E + 1.4, 1620, 1460], [T.mas2 + .7, T.perto2 - .9, 1460, 850], [T.agora + .1, T.agora + .9, 850, 690]];
      DK = [[.4, T.ate + .9, 950, 1880], [T.E + .3, T.E + 1.6, 1880, 1250], [T.desesp - .3, T.perto2 - .3, 1250, 960]];
      WF = [[0, 1], [T.os + .1, -1], [T.os + .9, 1], [T.E, -1], [T.agora + 1.0, 1]];
      DF = [[0, 1], [T.os + .1, -1], [T.dono, 1], [T.desesp - .3, -1]];
      CK.push(
        [0, T.ate + .8, 1900, 925, 1.05],
        [T.mas, T.motivo + .3, 1930, 840, 1.2],
        [T.os, T.criam, 1850, 905, 1.3],
        [T.E - .1, T.E + 1.2, 1400, 930, 1.2],
        [T.mas2 + .6, T.perto2 - .6, 920, 930, 1.2],
        [T.agora, T.cachorro2, 650, 905, 1.1],
        [T.comenta - .3, T.comenta + .5, 640, 880, .82]
      );
      const S = [
        [T.cachorro, 'pop', .15], [T.banheiro, 'click', .3], [T.motivo + .45, 'thud', .25], [T.surpreender, 'shimmer', .2], [T.os + .05, 'click', .2],
        [T.vinculos, 'shimmer', .18], [T.fortes + .1, 'pop', .2], [T.humanos, 'ding', .2], [T.seguranca, 'blip', .22], [T.companhia, 'blip', .22], [T.carinho, 'pop', .22],
        [T.E - .1, 'whoosh', .18], [T.atencao, 'pop', .12], [T.brinc - .2, 'swish', .2], [T.brinc + .35, 'thud', .15], [T.petisco, 'pop2', .22],
        [T.mas2, 'pop', .2], [T.atencao2, 'stamp', .28], [T.sai, 'click', .25], [T.desesp + .2, 'tick', .12], [T.desesp + .5, 'tick', .12], [T.separacao, 'snap', .25],
        [T.agora + .05, 'click', .22], [T.sombra - .1, 'shimmer', .2], [T.deixa, 'swish', .12], [T.comenta, 'notif', .25], [T.link, 'pop', .25],
        [T.grupos, 'pop', .2], [T.caes, 'pop', .2], [T.separados, 'pop', .2], [T.trocar, 'pop', .15]
      ];
      for (let k = 0; k < 20; k += 2) S.push([T.trocar + .1 + k / 20, 'key', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v));
    },
    seek(t) {
      const [cx, cy, z] = cam2(t);
      LW = 4.2 / z * Math.min(z, 1.2);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#cfe6dc'; X.fillRect(0, 0, 1080, 1920);
      X.setTransform(z, 0, 0, z, 540 - cx * z, 960 - cy * z);
      const bath = E.io(p(t, T.ate + .4, .3)) * (1 - E.io(p(t, T.banheiro + .05, .25))) + E.io(p(t, T.os - .2, .3)) * (1 - E.io(p(t, T.os + .9, .3)));
      const front = E.io(p(t, T.perto2 - 1.0, .3)) * (1 - E.io(p(t, T.perto2 - .05, .25))) + E.io(p(t, T.agora - .2, .3)) * (1 - E.io(p(t, T.agora + 1.0, .3)));
      house(t, { bathDoor: bath, frontDoor: front, lamp: E.io(p(t, T.agora + .6, .4)) });
      const [wx, wm, wd] = path(t, WK), [dx, dm, dd] = path(t, DK);
      const inBath = t > T.banheiro - .15 && t < T.os - .1, outside = t > T.perto2 - .5 && t < T.agora;
      const wAlpha = inBath || outside ? 0 : 1 - Math.max(p(t, T.banheiro - .45, .3) * (t < T.os ? 1 : 0), p(t, T.perto2 - .8, .3) * (t < T.agora ? 1 : 0));
      const smile = 1 - .6 * (t > T.mas2 && t < T.agora ? 1 : 0);
      const bend = .55 * Math.sin(p(t, T.atencao - .5, 1.1) * Math.PI) + .35 * Math.sin(p(t, T.petisco - .8, .8) * Math.PI);
      const W = { f: face(t, WF), sc: 1, ph: wd / 70, walk: wm ? 1 : 0, bend, headR: bend * .3, blink: blinkAt(t, [2.0, 9.6, 14.8, 21.8, 31.8, 37.0]), smile, alpha: Math.max(0, wAlpha) };
      // salsicha
      const hops = [Math.sin(p(t, T.brinc - .1, .4) * Math.PI), Math.sin(p(t, T.agora + .2, .4) * Math.PI), Math.sin(p(t, T.agora + .7, .4) * Math.PI), Math.sin(p(t, T.carinho - .1, .4) * Math.PI)];
      const scratch = p(t, T.perto2, .2) * (1 - p(t, T.agora - .1, .2));
      const Dg = {
        f: face(t, DF), ph: dd / 34, walk: dm ? 1 : 0, air: Math.max(...hops), sit: dm || scratch > 0 ? 0 : (t > T.ate + .9 && t < T.os + .4 ? 1 : 0),
        lie: p(t, T.deixa - .2, .5) * (1 - p(t, T.comenta + 1.2, .4)), sleep: p(t, T.deixa, .3) * (1 - p(t, T.comenta + 1.2, .4)),
        headR: -.2 * Math.sin(p(t, T.cachorro - .1, .8) * Math.PI) + (scratch > 0 ? -.25 : 0), perk: E.back(p(t, T.cachorro - .05, .3)),
        wag: scratch > 0 ? .1 : .3 + .2 * Math.max(...hops), wagF: 10, blink: blinkAt(t, [3.0, 12.6, 19.6, 28.0]), mouth: Math.sin(p(t, T.petisco - .1, .45) * Math.PI),
        happy: (t > T.atencao && t < T.mas2) || (t > T.agora + .2 && t < T.deixa) ? 1 : 0, worry: E.io(p(t, T.mas2 + .5, .4)) * (1 - E.io(p(t, T.agora, .4))), scratch
      };
      wallShadow(t, wx, W);
      woman(t, wx, W);
      dachs(t, dx, Dg);
      // braço da frente: carinho / jogar bola / petisco
      const dogHead = [dx + Dg.f * 210, FLOOR - 120];
      let tgt = null;
      const pet = Math.sin(p(t, T.atencao - .5, 1.1) * Math.PI); if (pet > .05) tgt = [dogHead[0] - Dg.f * 50, dogHead[1] - 50 + Math.sin(t * 12) * 6, pet];
      const thr = Math.sin(p(t, T.brinc - .4, .5) * Math.PI); if (thr > .05) tgt = [wx + W.f * 80, FLOOR - 470, thr];
      const giv = Math.sin(p(t, T.petisco - .8, .8) * Math.PI); if (giv > .05) tgt = [dogHead[0] + 40 * W.f, dogHead[1] - 120, giv];
      const hand = wArm(t, wx, W, tgt) || [wx, FLOOR - 300];
      // efeitos do mundo
      qmark(t);
      const wChest = [wx + W.f * 10, FLOOR - 400], dChest = [dx + Dg.f * 60, FLOOR - 120];
      bond(t, wChest, dChest);
      badge(t, 1700, 450, T.seguranca, 0, T.E - .2); badge(t, 1850, 420, T.companhia, 1, T.E - .2); badge(t, 2000, 450, T.carinho, 2, T.E - .2);
      ball(t, [wx + W.f * 80, FLOOR - 470]);
      treat(t, [dogHead[0] + 40 * W.f, FLOOR - 240], [dogHead[0] + Dg.f * 60, dogHead[1] + 10]);
      warn(t);
      anxiety(t, dx, Dg.f);
      splitLine(t, [dx + Dg.f * 200, FLOOR - 170], [850, 740]);
      zzz(t, dx + Dg.f * 200, FLOOR - 160);
      // luz e vinheta
      X.setTransform(1, 0, 0, 1, 0, 0);
      const worry = Dg.worry; if (worry > 0) { X.fillStyle = `rgba(60,90,150,${.12 * worry})`; X.fillRect(0, 0, 1080, 1920); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(30,20,10,0)'); vg.addColorStop(1, 'rgba(30,20,10,.26)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      overlay(t);
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
