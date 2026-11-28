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


  // ---------- paletas deste vídeo ----------
  const DB = ['#626b78', '#2d323b', '#111318'], DW = ['#ffffff', '#eef0f3', '#b6bcc6'];
  const BSK = ['#f2c39c', '#d3965f', '#9c6236'], CURL = ['#5a463b', '#2a1f1a', '#120c09'], SWT = ['#9be3b4', '#3fa56a', '#1d6a3e'];
  const PANTS = ['#e8e1d2', '#b0a48c', '#73694f'], SOCK = ['#ffffff', '#e4e4e4', '#a9a9a9'], BLANK = ['#ffe58f', '#f2b93b', '#b07a12'];
  const SHEET = ['#ffffff', '#eef3f8', '#b8c6d6'], LEATHER = ['#c98a58', '#8f5530', '#55301a'], PAPER = ['#fffaf0', '#f3e6cc', '#d6c19a'];
  const hx2 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, u) => { const A = hx2(a), B = hx2(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; };

  // ---------- cenário: quarto ----------
  function room(t, S) {
    const d = S.day;
    const wg = X.createLinearGradient(0, -300, 0, 1060);
    wg.addColorStop(0, mix('#3d5a7a', '#fbefd9', d)); wg.addColorStop(1, mix('#253a52', '#ead3ae', d));
    X.fillStyle = wg; X.fillRect(-500, -500, 2080, 1580);
    for (let x = -500; x < 1580; x += 90) { X.fillStyle = `rgba(255,255,255,${.05 + .08 * d})`; X.fillRect(x, -500, 36, 1560); X.fillStyle = `rgba(255,255,255,${.08 + .25 * d})`; X.fillRect(x + 56, -500, 3, 1560); }
    // janela com chuva / sol
    surf(rr(720, 230, 300, 420, 18), 720, 230, 300, 420, WOOD, { spec: false });
    X.save(); X.beginPath(); X.roundRect(742, 252, 256, 376, 8); X.clip();
    const sk = X.createLinearGradient(0, 252, 0, 628); sk.addColorStop(0, mix('#14223a', '#8fd0f7', d)); sk.addColorStop(1, mix('#2c4466', '#e4f5ff', d));
    X.fillStyle = sk; X.fillRect(742, 252, 256, 376);
    if (d < 1) { X.globalAlpha = 1 - d; surf(ell(930, 310, 26, 26), 904, 284, 52, 52, ['#ffffff', '#f3f0dc', '#c9c2a0'], { hatch: false, line: false }); X.globalAlpha = 1; for (let k = 0; k < 14; k++) { X.fillStyle = `rgba(255,255,255,${.6 * (1 - d)})`; X.fillRect(750 + rnd(k * 3.3) * 240, 262 + rnd(k * 5.1) * 160, 3, 3); } }
    if (d > 0) { const sg = X.createRadialGradient(800, 320, 0, 800, 320, 200); sg.addColorStop(0, `rgba(255,240,170,${d})`); sg.addColorStop(1, 'rgba(255,240,170,0)'); X.fillStyle = sg; X.fillRect(742, 252, 256, 376); surf(ell(800, 320, 40 * d, 40 * d), 760, 280, 80, 80, ['#fffbe0', '#ffe066', '#f2a93b'], { hatch: false, line: false }); }
    [[800, 600, 80, '#3a6a4a', '#7cc47a'], [930, 620, 70, '#2f5a3e', '#5aa860']].forEach(([x, y, r, cn, cd]) => { X.fillStyle = mix(cn, cd, d); X.beginPath(); X.arc(x + Math.sin(t * .9 + x) * 4, y, r, 0, TAU); X.fill(); });
    if (S.flash > 0) { X.fillStyle = `rgba(235,245,255,${.8 * S.flash})`; X.fillRect(742, 252, 256, 376); line([900, 252, 870, 330, 900, 340, 850, 450], 6, '#fffde0', S.flash); }
    const rain = S.rain; if (rain > 0) { X.strokeStyle = `rgba(200,225,255,${.55 * Math.min(1, rain)})`; X.lineWidth = 2.5; X.beginPath(); const n = Math.round(26 * rain); for (let k = 0; k < n; k++) { const x = 742 + rnd(k * 1.7) * 280, sp = 900 + rnd(k * 2.3) * 400, y = 252 + ((t * sp + rnd(k * 9.1) * 400) % 420); X.moveTo(x, y); X.lineTo(x - 8, y + 30); } X.stroke(); for (let k = 0; k < 9; k++) { const y = 260 + ((t * 40 + k * 47) % 360); X.fillStyle = `rgba(220,235,255,${.5 * Math.min(1, rain)})`; X.beginPath(); X.ellipse(756 + rnd(k * 4.4) * 230, y, 4, 6, 0, 0, TAU); X.fill(); } }
    X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 6; X.beginPath(); X.moveTo(770, 440); X.quadraticCurveTo(780, 330, 840, 290); X.stroke();
    X.restore();
    surf(rr(860, 252, 14, 376, 5), 860, 252, 14, 376, WOOD, { hatch: false, spec: false, lw: .7 });
    surf(rr(742, 434, 256, 14, 5), 742, 434, 256, 14, WOOD, { hatch: false, spec: false, lw: .7 });
    surf(rr(704, 640, 332, 30, 10), 704, 640, 332, 30, WOOD, { hatch: false });
    // quadrinho na parede com patinha
    surf(rr(580, 300, 124, 104, 10), 580, 300, 124, 104, WOOD, { spec: false, lw: .8 });
    X.fillStyle = mix('#cfe0ea', '#fff6e4', d); X.fillRect(592, 312, 100, 80);
    X.save(); X.translate(642, 358); X.scale(.85, .85); X.fillStyle = '#e8742a'; X.beginPath(); X.ellipse(0, 10, 18, 14, 0, 0, TAU); X.fill(); [[-18, -8], [-6, -18], [6, -18], [18, -8]].forEach(([a, b]) => { X.beginPath(); X.ellipse(a, b, 6, 7, 0, 0, TAU); X.fill(); }); X.restore();
    // feixe de luz (do sol, de cima à esquerda da janela) só de dia
    if (d > 0) { X.save(); X.globalCompositeOperation = 'lighter'; [[0, 1], [1, .7]].forEach(([k, a]) => { X.fillStyle = `rgba(255,214,140,${(.08 + .03 * Math.sin(t * 1.2 + k)) * a * d})`; X.beginPath(); X.moveTo(760 + k * 90, 260); X.lineTo(820 + k * 90, 260); X.lineTo(420 + k * 120, 1180); X.lineTo(220 + k * 120, 1180); X.closePath(); X.fill(); }); X.restore(); }
    // chão
    const fg = X.createLinearGradient(0, 1060, 0, 2100); fg.addColorStop(0, mix('#7d5a3e', '#c98a50', d)); fg.addColorStop(1, mix('#3b2718', '#6e4122', d));
    X.fillStyle = fg; X.fillRect(-500, 1060, 2080, 1300);
    X.strokeStyle = 'rgba(40,22,10,.45)'; X.lineWidth = 3;
    let y = 1060; for (let k = 0; k < 14; k++) { y += 46 + k * 9; X.beginPath(); X.moveTo(-500, y); X.lineTo(1580, y); X.stroke(); for (let j = 0; j < 6; j++) { const x = -400 + ((j * 353 + k * 241) % 2000); X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - 46 - k * 9); X.stroke(); } }
    X.strokeStyle = 'rgba(255,220,170,.12)'; X.lineWidth = 2;
    for (let k = 0; k < 26; k++) { const yy = 1090 + k * 42; X.beginPath(); for (let x = -500; x <= 1580; x += 40) X.lineTo(x, yy + Math.sin(x * .02 + k * 1.3) * 4); X.stroke(); }
    surf(rr(-500, 1036, 2080, 34, 4), -500, 1036, 2080, 34, ['#fffaf0', '#efe4d2', '#c9b89c'], { spec: false, hatch: false });
    shadow(540, 1236, 470, 96, .3);
    surf(ell(540, 1228, 440, 88), 100, 1140, 880, 176, ['#ffb08a', '#e0663f', '#9e3a1c'], { hatch: false, spec: false });
    X.save(); X.setLineDash([14, 12]); X.lineWidth = 4; X.strokeStyle = 'rgba(255,240,220,.8)'; X.beginPath(); X.ellipse(540, 1228, 400, 70, 0, 0, TAU); X.stroke(); X.restore();
    // bolinha de brinquedo
    const bx = 760 + 70 * E.io(p(t, T.mas, 1.2)), br = (bx - 760) / 30;
    shadow(bx, 1196, 34, 8, .3);
    X.save(); X.translate(bx, 1170); X.rotate(br); surf(ell(0, 0, 26, 26), -26, -26, 52, 52, RED, { hatch: false }); line([-26, 0, 26, 0], 5, '#fff6e8'); X.restore();
    // criado-mudo + abajur (esquerda)
    shadow(80, 1070, 100, 14, .32);
    surf(rr(0, 900, 160, 170, 14), 0, 900, 160, 170, WOOD);
    surf(rr(20, 950, 120, 40, 8), 20, 950, 120, 40, WOOD, { hatch: false, spec: false, lw: .7 });
    surf(ell(80, 970, 10, 6), 70, 964, 20, 12, GOLD, { hatch: false, rim: false, lw: .5 });
    surf(() => { X.moveTo(58, 900); X.quadraticCurveTo(40, 840, 80, 820); X.quadraticCurveTo(120, 840, 102, 900); X.closePath(); }, 40, 820, 80, 80, ['#bfe7ff', '#5fb0e0', '#2f6f9a']);
    const glow = 1 - .6 * d;
    const lg = X.createRadialGradient(80, 770, 0, 80, 770, 420); lg.addColorStop(0, `rgba(255,214,130,${.55 * glow})`); lg.addColorStop(1, 'rgba(255,214,130,0)'); X.fillStyle = lg; X.fillRect(-340, 350, 840, 840);
    surf(() => { X.moveTo(30, 820); X.lineTo(130, 820); X.lineTo(110, 720); X.lineTo(50, 720); X.closePath(); }, 30, 720, 100, 100, ['#fffbe6', '#ffe7a8', '#e8b85a'], { hatch: false, rimC: 'rgba(255,255,255,.5)' });
    // cama
    surf(rr(150, 600, 650, 300, 30), 150, 600, 650, 300, WOOD);
    surf(rr(178, 628, 594, 60, 18), 178, 628, 594, 60, WOOD, { hatch: false, spec: false, lw: .7 });
    surf(rr(200, 760, 190, 80, 36), 200, 760, 190, 80, SHEET, { hatch: false }); surf(rr(560, 760, 190, 80, 36), 560, 760, 190, 80, SHEET, { hatch: false });
    surf(rr(140, 830, 670, 60, 22), 140, 830, 670, 60, SHEET, { hatch: false, spec: false });
    surf(rr(140, 866, 670, 150, 26), 140, 866, 670, 150, BLANK);
    X.save(); X.setLineDash([10, 8]); X.strokeStyle = 'rgba(255,250,230,.75)'; X.lineWidth = 3; for (let k = 1; k < 6; k++) { X.beginPath(); X.moveTo(140 + k * 112, 874); X.lineTo(140 + k * 112, 1008); X.stroke(); } X.beginPath(); X.moveTo(150, 940); X.lineTo(800, 940); X.stroke(); X.restore();
    [[170, 1012], [760, 1012]].forEach(([x, y]) => surf(rr(x, y, 26, 40, 6), x, y, 26, 40, WOOD, { hatch: false, spec: false, lw: .8 }));
  }

  // ---------- rapaz ----------
  function boy(t, P) {
    X.save(); X.translate(380, 880);
    shadow(0, 230, 110, 16, .3);
    limb([-40, 40], [-42, 130], [-40, 214], 46, PANTS); limb([36, 40], [38, 130], [36, 214], 46, PANTS);
    surf(ell(-44, 228, 38, 17), -82, 211, 76, 34, SOCK, { hatch: false }); surf(ell(40, 228, 38, 17), 2, 211, 76, 34, SOCK, { hatch: false });
    surf(rr(-86, -24, 172, 84, 38), -86, -24, 172, 84, PANTS);
    X.save(); X.rotate(P.lean * .14);
    const sl = P.slump * 22, br = 1 + P.breath;
    X.save(); X.translate(0, -8); X.scale(1 + (br - 1) * .6, br); X.translate(0, 8);
    const torso = () => { X.moveTo(-78, -8); X.lineTo(78, -8); X.quadraticCurveTo(96, -110, 88, -186 + sl); X.quadraticCurveTo(0, -212 + sl, -88, -186 + sl); X.quadraticCurveTo(-96, -110, -78, -8); X.closePath(); };
    surf(torso, -96, -212, 192, 204, SWT);
    X.save(); X.strokeStyle = 'rgba(220,255,230,.5)'; X.lineWidth = 2.5; for (let k = 0; k < 7; k++) { X.beginPath(); X.moveTo(-70 + k * 23, -30); X.lineTo(-66 + k * 23, -170 + sl); X.stroke(); } X.restore();
    surf(rr(-78, -36, 156, 28, 12), -78, -36, 156, 28, SWT, { hatch: false, spec: false, lw: .8 });
    surf(() => { X.ellipse(0, -192 + sl, 44, 16, 0, 0, TAU); }, -44, -208 + sl, 88, 32, SWT, { hatch: false });
    X.restore();
    limb([-84, -176 + sl], [-114, -90], [-26, -26], 40, SWT);
    surf(ell(-14, -24, 22, 17), -36, -41, 44, 34, BSK, { hatch: false });
    // cabeça
    X.save(); X.translate(0, -272 + sl * 1.3); X.rotate(-P.sad * .08 + P.lean * .1 + P.tilt);
    surf(rr(-15, 48, 30, 42, 10), -15, 48, 30, 42, BSK, { hatch: false, spec: false });
    surf(ell(-62, 6, 13, 19), -75, -13, 26, 38, BSK, { hatch: false, spec: false }); surf(ell(62, 6, 13, 19), 49, -13, 26, 38, BSK, { hatch: false, spec: false });
    surf(ell(0, 4, 60, 70), -60, -66, 120, 140, BSK, { specA: .3 });
    [-30, 30].forEach(x => { const g = X.createRadialGradient(x, 26, 0, x, 26, 22); g.addColorStop(0, `rgba(240,110,100,${.25 + .2 * P.smile})`); g.addColorStop(1, 'rgba(240,110,100,0)'); X.fillStyle = g; X.fillRect(x - 24, 2, 48, 48); });
    const look = P.sad * 4, bl = 1 - P.blink;
    [-24, 24].forEach(x => {
      X.save(); X.translate(x, look); X.scale(1, Math.max(.08, bl * (1 - .2 * P.sad)));
      X.fillStyle = '#1e120b'; X.beginPath(); X.ellipse(0, 0, 8, 10, 0, 0, TAU); X.fill();
      X.fillStyle = '#fff'; X.beginPath(); X.arc(-2.5, -3.5, 3, 0, TAU); X.fill(); X.restore();
      const s = x < 0 ? -1 : 1; line([x + s * 16, -22 + 4 * P.sad - 4 * P.smile, x - s * 4, -25 - 9 * P.sad - 4 * P.smile], 5.5, CURL[2]);
    });
    if (P.tear > 0) { X.save(); X.translate(-26, 14); X.scale(P.tear, P.tear); surf(() => { X.moveTo(0, -10); X.quadraticCurveTo(9, 2, 0, 8); X.quadraticCurveTo(-9, 2, 0, -10); }, -9, -10, 18, 18, ['#ffffff', '#a9dcff', '#4d9be0'], { hatch: false, rim: false, lw: .45 }); X.restore(); }
    line([-2, 8, 7, 20, -3, 24], 3, '#8a5434');
    X.beginPath(); X.moveTo(-17, 42); X.quadraticCurveTo(0, 42 + 16 * P.smile - 10 * P.sad, 17, 42); X.lineWidth = 4; X.strokeStyle = '#6e2f24'; X.lineCap = 'round'; X.stroke();
    // cabelo cacheado
    const CC = [[-58, -24, 22], [-46, -50, 24], [-22, -66, 25], [6, -72, 25], [32, -64, 24], [52, -44, 22], [60, -20, 18], [-60, -4, 15], [-30, -40, 18], [14, -46, 18]];
    CC.forEach(([x, y, r], i) => surf(ell(x, y + Math.sin(t * 2 + i) * 1.2, r, r), x - r, y - r, r * 2, r * 2, CURL, { hatch: false, specA: .35, lw: .8 }));
    X.restore();
    X.restore(); X.restore();
  }
  function boyArmR(t, P) {
    X.save(); X.translate(380, 880); X.rotate(P.lean * .14);
    const sl = P.slump * 22, a = [84, -176 + sl];
    const mk = E.io(P.maskArm), pt = E.io(P.pet);
    let b = [26, -26], m = [114, -90];
    b = [lerp(b[0], 46, mk), lerp(b[1], -150, mk)]; m = [lerp(m[0], 150, mk), lerp(m[1], -60, mk)];
    const pw = Math.sin(t * 5) * 6 * pt;
    b = [lerp(b[0], 140 + pw, pt), lerp(b[1], -46, pt)]; m = [lerp(m[0], 150, pt), lerp(m[1], -130, pt)];
    limb(a, m, b, 40, SWT);
    surf(ell(b[0] + 8, b[1], 22, 17, .3), b[0] - 14, b[1] - 17, 44, 34, BSK, { hatch: false });
    X.restore();
    return [380 + b[0], 880 + b[1]];
  }
  function mask(t, hand) {
    const u = E.back(p(t, T.esconder - .1, .45)) * (1 - E.i(p(t, T.isso - .2, .4)));
    if (u <= 0) return;
    const fx = 380, fy = 612;
    const x = lerp(hand[0], fx + 4, u), y = lerp(hand[1], fy, u);
    line([hand[0], hand[1], x + 6, y + 70], 7, '#8f5530');
    X.save(); X.translate(x, y); X.rotate(Math.sin(t * 3) * .03); X.scale(u, u);
    surf(ell(0, 0, 66, 76), -66, -76, 132, 152, ['#ffffff', '#f6f2ea', '#cfc6b6'], { hatch: false, specA: .7 });
    X.fillStyle = INK; [-24, 24].forEach(ex => { X.beginPath(); X.ellipse(ex, -8, 12, 7, 0, Math.PI, TAU); X.fill(); });
    X.beginPath(); X.moveTo(-30, 26); X.quadraticCurveTo(0, 58, 30, 26); X.lineWidth = 6; X.strokeStyle = INK; X.lineCap = 'round'; X.stroke();
    [-38, 38].forEach(cx => { X.fillStyle = 'rgba(255,120,120,.45)'; X.beginPath(); X.ellipse(cx, 18, 14, 9, 0, 0, TAU); X.fill(); });
    X.restore();
  }

  // ---------- cachorro preto e branco ----------
  function dogHead(t, P) {
    surf(ell(34, -36, 22, 36, .45), 12, -72, 44, 72, DB, { hatch: false, spec: false, rimC: 'rgba(160,190,230,.5)' });
    surf(ell(0, 0, 68, 62), -68, -62, 136, 124, DB, { rimC: 'rgba(160,190,230,.55)', specA: .35 });
    surf(() => { X.moveTo(-8, -62); X.quadraticCurveTo(10, -30, -14, 8); X.lineTo(-40, 6); X.quadraticCurveTo(-28, -30, -18, -60); X.closePath(); }, -40, -62, 50, 70, DW, { hatch: false, line: false, rim: false });
    surf(() => X.ellipse(-62, 20, 52, 34, .1, 0, TAU), -114, -14, 104, 68, DW, { hatch: false });
    if (P.happy > 0) { X.save(); X.translate(-70, 44); X.scale(P.happy, P.happy); surf(() => { X.moveTo(-14, -4); X.lineTo(14, -4); X.quadraticCurveTo(16, 30, 0, 30); X.quadraticCurveTo(-16, 30, -14, -4); }, -16, -4, 32, 34, ['#ffb0b8', '#f0707e', '#c0404e'], { hatch: false, lw: .6 }); X.restore(); }
    X.beginPath(); X.moveTo(-104, 24); X.quadraticCurveTo(-84, 46, -56, 34); X.lineWidth = 3.5; X.strokeStyle = INK; X.stroke();
    const ns = 1 + P.sniff;
    X.save(); X.translate(-110, 6); X.scale(ns, ns); surf(ell(0, 0, 16, 12), -16, -12, 32, 24, ['#6a5048', '#2a1c16', '#0c0806'], { hatch: false, rim: false, specA: .8, lw: .7 }); X.restore();
    X.save(); X.translate(-30, -14); X.scale(1, Math.max(.08, 1 - P.blink));
    X.fillStyle = '#f0e6d8'; X.beginPath(); X.arc(0, 0, 13, 0, TAU); X.fill();
    X.fillStyle = '#3b2412'; X.beginPath(); X.arc(-1, 1, 10, 0, TAU); X.fill(); X.fillStyle = '#7a4a22'; X.beginPath(); X.arc(0, 2, 6, 0, TAU); X.fill();
    X.fillStyle = '#fff'; X.beginPath(); X.arc(-4, -4, 4, 0, TAU); X.fill(); X.beginPath(); X.arc(3, 4, 1.8, 0, TAU); X.fill(); X.restore();
    X.fillStyle = '#d99a5a'; X.beginPath(); X.ellipse(-30, -36, 8, 5, -.2, 0, TAU); X.fill();
    X.save(); X.translate(14, -50); X.rotate(-.5 - P.perk * .45 + Math.sin(t * 2.2) * .05);
    surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(40, -6, 40, 52); X.quadraticCurveTo(30, 70, 14, 52); X.quadraticCurveTo(-4, 24, 0, 0); X.closePath(); }, 0, -6, 40, 76, DB, { hatch: false, rimC: 'rgba(160,190,230,.5)' });
    X.restore();
  }
  function collar(t) {
    surf(rr(-52, -12, 104, 24, 12), -52, -12, 104, 24, ['#a8e6ff', '#2f9ad6', '#145a86'], { hatch: false });
    X.save(); X.translate(-10, 20); X.rotate(Math.sin(t * 3) * .25); surf(ell(0, 6, 12, 12), -12, -6, 24, 24, GOLD, { hatch: false, specA: .9, lw: .6 }); X.restore();
  }
  function dogSit(t, x, y, P) {
    X.save(); X.translate(x, y);
    shadow(14, 4, 128 * (1 - .3 * P.air), 22, .34 * (1 - .5 * P.air));
    X.translate(0, -P.air * P.airH); X.scale(1 + P.sq * .1, 1 - P.sq * .12);
    X.save(); X.translate(96, -62); X.rotate(Math.sin(t * P.wagF) * P.wag - .35);
    surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(52, -10, 70, -72); X.quadraticCurveTo(80, -96, 62, -92); X.quadraticCurveTo(40, -32, -8, -24); X.closePath(); }, -8, -96, 88, 96, DB, { hatch: false });
    surf(ell(64, -84, 12, 12), 52, -96, 24, 24, DW, { hatch: false, rim: false, lw: .6 });
    X.restore();
    surf(ell(52, -64, 74, 64), -22, -128, 148, 128, DB, { rimC: 'rgba(160,190,230,.5)' });
    surf(ell(30, -8, 44, 14), -14, -22, 88, 28, DW, { hatch: false, spec: false });
    surf(() => X.ellipse(0, -134, 68, 112, -.28, 0, TAU), -68, -246, 136, 224, DB, { rimC: 'rgba(160,190,230,.5)' });
    surf(() => X.ellipse(-38, -160, 38, 76, -.3, 0, TAU), -76, -236, 76, 152, DW, { line: false, hatch: false });
    surf(rr(-10, -132, 32, 130, 16), -10, -132, 32, 130, DW, { spec: false });
    surf(rr(-58, -132, 34, 132, 17), -58, -132, 34, 132, DW);
    surf(ell(-44, -6, 30, 13), -74, -19, 60, 26, DW, { hatch: false, spec: false }); surf(ell(4, -6, 26, 12), -22, -18, 52, 24, DW, { hatch: false, spec: false });
    X.save(); X.lineWidth = 2.5; X.strokeStyle = INK; [-52, -44, -36].forEach(k => { X.beginPath(); X.moveTo(k, -12); X.lineTo(k, -2); X.stroke(); }); X.restore();
    X.save(); X.translate(-26, -206); X.rotate(.15); collar(t); X.restore();
    X.save(); X.translate(-14, -262 - 6 * P.look); X.rotate(-.1 * P.look + P.tilt + Math.sin(t * 1.4) * .02); dogHead(t, P); X.restore();
    X.restore();
  }
  function dogLie(t, x, y, P) {                                  // deitado na cama, cabeça no colo
    X.save(); X.translate(x, y); X.scale(1 + P.sq * .08, 1 - P.sq * .1);
    shadow(20, 2, 170, 18, .3);
    X.save(); X.translate(150, -40); X.rotate(Math.sin(t * P.wagF) * P.wag * .8 - .9);
    surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(52, -10, 70, -72); X.quadraticCurveTo(80, -96, 62, -92); X.quadraticCurveTo(40, -32, -8, -24); X.closePath(); }, -8, -96, 88, 96, DB, { hatch: false });
    X.restore();
    const br = 1 + .025 * Math.sin(t * 2.4);
    surf(ell(96, -50, 72, 50 * br), 24, -100, 144, 100, DB, { rimC: 'rgba(160,190,230,.5)' });
    surf(ell(20, -52, 120, 54 * br), -100, -106, 240, 108, DB, { rimC: 'rgba(160,190,230,.5)' });
    surf(ell(-62, -40, 50, 38), -112, -78, 100, 76, DW, { hatch: false });
    surf(rr(-170, -26, 120, 26, 13), -170, -26, 120, 26, DW, { hatch: false }); surf(rr(-150, -10, 110, 24, 12), -150, -10, 110, 24, DW, { hatch: false });
    X.save(); X.translate(-92, -70); X.rotate(-.6); collar(t); X.restore();
    X.save(); X.translate(-126, -40); X.rotate(-.42 + Math.sin(t * 1.1) * .02); dogHead(t, P); X.restore();
    X.restore();
  }

  // ---------- efeitos ----------
  function bubble(t) {
    const a = T.diga - .08, b = T.nada;
    if (t < a || t > b + .3) return;
    const s = t < b ? E.back(p(t, a, .4)) : 1 - E.i(p(t, b, .25));
    X.save(); X.translate(590, 520); X.scale(s, s);
    surf(() => { X.roundRect(-120, -70, 240, 124, 52); X.moveTo(-70, 50); X.lineTo(-120, 110); X.lineTo(-30, 52); }, -120, -70, 240, 180, ['#ffffff', '#f6f8fb', '#cbd6e2'], { hatch: false });
    for (let k = 0; k < 3; k++) { const j = Math.max(0, Math.sin((t - a) * 9 - k * .9)) * 12; surf(ell(-50 + k * 50, -6 - j, 14, 14), -64 + k * 50, -20 - j, 28, 28, ['#a9b6c6', '#6f7f93', '#3e4b5c'], { hatch: false, rim: false, lw: .6 }); }
    X.restore();
  }
  function ring(t, x, y, t0, r0, r1, col) { const u = p(t, t0, .7); if (u <= 0 || u >= 1) return; X.save(); X.globalAlpha = 1 - u; X.lineWidth = 10 * (1 - u) + 2; X.strokeStyle = col; X.beginPath(); X.arc(x, y, lerp(r0, r1, E.o(u)), 0, TAU); X.stroke(); X.restore(); }
  function magnifier(t) {
    const u = p(t, T.pequenas - .2, 1.6); if (u <= 0 || u >= 1) return;
    const s = Math.min(E.back(p(u, 0, .2)), 1 - E.i(p(u, .85, .15))), x = lerp(300, 470, E.io(u)), y = 600 + Math.sin(u * TAU) * 20;
    X.save(); X.translate(x, y); X.scale(s, s); X.rotate(-.5);
    surf(rr(-14, 70, 28, 120, 12), -14, 70, 28, 120, LEATHER, { hatch: false });
    X.save(); X.beginPath(); X.arc(0, 0, 70, 0, TAU); X.fillStyle = 'rgba(200,235,255,.28)'; X.fill(); X.restore();
    X.save(); X.globalAlpha = .7; X.lineWidth = 9; X.strokeStyle = '#fff'; X.lineCap = 'round'; X.beginPath(); X.arc(0, 0, 50, Math.PI * 1.05, Math.PI * 1.4); X.stroke(); X.restore();
    X.lineWidth = 16; X.strokeStyle = '#b9bec4'; X.beginPath(); X.arc(0, 0, 72, 0, TAU); X.stroke(); X.lineWidth = 6; X.strokeStyle = '#eef1f4'; X.beginPath(); X.arc(-2, -2, 72, Math.PI, Math.PI * 1.6); X.stroke();
    X.lineWidth = LW; X.strokeStyle = INK; X.beginPath(); X.arc(0, 0, 80, 0, TAU); X.stroke(); X.beginPath(); X.arc(0, 0, 64, 0, TAU); X.stroke();
    X.restore();
  }
  function badge(t, x, y, t0, kind) {
    const s = E.back(p(t, t0 - .1, .45)); if (s <= 0) return;
    const out = 1 - p(t, T.mas - .1, .35); if (out <= 0) return;
    X.save(); X.translate(x, y + Math.sin(t * 2 + x) * 4); X.scale(s * out, s * out);
    shadow(0, 54, 40, 8, .25);
    surf(ell(0, 0, 46, 46), -46, -46, 92, 92, ['#ffffff', '#eef6fb', '#b9cfde'], { hatch: false });
    X.lineWidth = 5; X.strokeStyle = INK; X.lineCap = 'round'; X.lineJoin = 'round';
    if (kind === 0) { X.beginPath(); X.arc(0, 0, 24, 0, TAU); X.stroke(); X.fillStyle = INK; X.beginPath(); X.arc(-8, -6, 3.5, 0, TAU); X.arc(8, -6, 3.5, 0, TAU); X.fill(); X.beginPath(); X.arc(0, 4, 11, .3, Math.PI - .3); X.stroke(); }
    if (kind === 1) { X.beginPath(); for (let k = -24; k <= 24; k += 2) X.lineTo(k, Math.sin(k * .5 + t * 8) * (14 - Math.abs(k) * .45)); X.stroke(); }
    if (kind === 2) { [-1, 1].forEach(sg => { X.save(); X.scale(sg, 1); X.fillStyle = '#ff9a9a'; X.beginPath(); X.moveTo(4, -12); X.quadraticCurveTo(26, -16, 24, 12); X.quadraticCurveTo(22, 26, 6, 20); X.closePath(); X.fill(); X.stroke(); X.restore(); }); X.beginPath(); X.moveTo(0, -26); X.lineTo(0, -6); X.stroke(); }
    const c = E.back(p(t, t0 + .15, .3));
    if (c > 0) { X.save(); X.translate(32, 30); X.scale(c, c); surf(ell(0, 0, 17, 17), -17, -17, 34, 34, ['#b6f0b0', '#45b84f', '#1f7a2a'], { hatch: false, lw: .7 }); line([-7, 0, -2, 6, 8, -6], 4, '#fff'); X.restore(); }
    X.restore();
  }
  function book(t) {
    const s = E.back(p(t, T.pesquisas - .1, .5)) * (1 - E.i(p(t, T.identificar - .1, .4)));
    if (s <= 0) return;
    X.save(); X.translate(700 + 120 * p(t, T.identificar - .1, .4), 520 + Math.sin(t * 1.6) * 8); X.scale(s * .85, s * .85); X.rotate(-.04);
    shadow(0, 150, 200, 20, .2);
    surf(rr(-200, -120, 400, 250, 16), -200, -120, 400, 250, LEATHER);
    X.save(); X.setLineDash([8, 7]); X.strokeStyle = 'rgba(255,230,200,.7)'; X.lineWidth = 3; X.beginPath(); X.roundRect(-188, -108, 376, 226, 12); X.stroke(); X.restore();
    surf(() => { X.moveTo(0, -104); X.quadraticCurveTo(-90, -120, -180, -100); X.lineTo(-180, 104); X.quadraticCurveTo(-90, 90, 0, 112); X.closePath(); }, -180, -120, 180, 232, PAPER, { hatch: false });
    const fl = p(t, T.mostram - .1, .5);
    surf(() => { X.moveTo(0, -104); X.quadraticCurveTo(90, -120, 180, -100); X.lineTo(180, 104); X.quadraticCurveTo(90, 90, 0, 112); X.closePath(); }, 0, -120, 180, 232, PAPER, { hatch: false });
    // página esquerda: gráfico de barras crescendo
    [[-150, .5, '#5fb0e0'], [-110, .75, '#f2b93b'], [-70, 1, '#e0663f']].forEach(([bx, h, c], i) => { const g = E.back(p(t, T.mostram + i * .15, .4)) * 120 * h; surf(rr(bx, 80 - g, 28, Math.max(1, g), 5), bx, 80 - g, 28, Math.max(1, g), [c, c, c], { hatch: false, rim: false, spec: false, lw: .6 }); });
    line([-160, 82, -30, 82], 3, INK);
    // página direita: focinho + ondas de cheiro
    X.save(); X.translate(90, 10); surf(ell(-10, 0, 34, 24), -44, -24, 68, 48, DB, { hatch: false, lw: .7 }); surf(ell(-36, -4, 12, 9), -48, -13, 24, 18, ['#6a5048', '#2a1c16', '#0c0806'], { hatch: false, rim: false, lw: .6 });
    for (let k = 0; k < 3; k++) { X.beginPath(); for (let s2 = 0; s2 < 20; s2++) X.lineTo(-60 - s2 * 4, -20 + k * 20 + Math.sin(s2 * .7 + t * 5 + k) * 5); X.lineWidth = 3; X.strokeStyle = ['#5fb0e0', '#45b84f', '#e0663f'][k]; X.stroke(); } X.restore();
    for (let k = 0; k < 4; k++) line([24, -80 + k * 14, 160, -80 + k * 14], 3, 'rgba(60,40,20,.35)');
    if (fl > 0 && fl < 1) { const w = 180 * Math.cos(fl * Math.PI); X.save(); X.globalAlpha = .95; surf(() => { X.moveTo(0, -104); X.quadraticCurveTo(w * .5, -130, w, -100); X.lineTo(w, 104); X.quadraticCurveTo(w * .5, 90, 0, 112); X.closePath(); }, Math.min(0, w), -130, Math.abs(w) + 1, 242, PAPER, { hatch: false, spec: false }); X.restore(); }
    line([0, -104, 0, 112], 3, 'rgba(60,40,20,.5)');
    X.restore();
  }
  function ribbon(t, t0, col, k, nose) {
    const u = E.o(p(t, t0, 1.1)); if (u <= 0) return;
    const fade = 1 - p(t, T.ouseja, .5); if (fade <= 0) return;
    const st = E.io(p(t, T.estamos, .6));
    const a = [420 + k * 14, 720 + k * 40], b = nose, N = 60;
    X.save(); X.globalAlpha = fade; X.beginPath();
    for (let i = 0; i <= N * u; i++) {
      const s = i / N, x = lerp(a[0], b[0], s), y = lerp(a[1], b[1], s) - Math.sin(s * Math.PI) * (90 + k * 30);
      const amp = 14 * Math.sin(s * Math.PI) * (1 + st), w = st > 0 ? (Math.sin(s * 40 + t * 10) > 0 ? 1 : -1) * st : 0;
      X.lineTo(x, y + Math.sin(s * 14 - t * 6 + k) * amp * (1 - st) + w * amp);
    }
    X.lineCap = 'round'; X.lineJoin = 'round';
    X.lineWidth = 16; X.strokeStyle = 'rgba(255,255,255,.35)'; X.stroke();
    X.lineWidth = 8; X.strokeStyle = st > 0 ? mix(col, '#ff6a2a', st) : col; X.stroke();
    X.restore();
  }
  function exclam(t, x, y) {
    const s = E.back(p(t, T.errada - .1, .4)) * (1 - E.i(p(t, T.piores - .4, .3))); if (s <= 0) return;
    X.save(); X.translate(x, y + Math.sin(t * 6) * 4); X.scale(s, s);
    surf(ell(0, 0, 44, 44), -44, -44, 88, 88, ['#ffffff', '#f6f8fb', '#cbd6e2'], { hatch: false });
    surf(rr(-9, -30, 18, 38, 9), -9, -30, 18, 38, RED, { hatch: false, rim: false, lw: .6 }); surf(ell(0, 22, 9, 9), -9, 13, 18, 18, RED, { hatch: false, rim: false, lw: .6 });
    X.restore();
  }
  function yarn(t) {
    const a = T.entender - .1, s = E.back(p(t, a, .45)) * (1 - E.i(p(t, T.talvez + .4, .4))); if (s <= 0) return;
    const m = E.io(p(t, T.perceber3 - .1, 1.1)), N = 140;
    X.save(); X.translate(560, 660 + Math.sin(t * 2) * 6); X.scale(s, s); X.rotate((1 - m) * Math.sin(t * 3) * .1 + (1 - m) * t * .3);
    X.beginPath();
    for (let i = 0; i <= N; i++) {
      const q = i / N * TAU;
      const hx = 16 * Math.pow(Math.sin(q), 3) * 5.2, hy = -(13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q)) * 5.2;
      const tx = Math.sin(q * 3 + 1) * 60 + Math.cos(q * 7) * 26, ty = Math.cos(q * 4) * 52 + Math.sin(q * 9 + 2) * 22;
      X.lineTo(lerp(tx, hx, m), lerp(ty, hy, m));
    }
    X.lineCap = 'round'; X.lineJoin = 'round';
    X.lineWidth = 16 + LW * 2; X.strokeStyle = INK; X.stroke();
    X.lineWidth = 16; X.strokeStyle = mix('#ff8fb1', '#ee3a52', m); X.stroke();
    X.lineWidth = 5; X.strokeStyle = 'rgba(255,255,255,.6)'; X.save(); X.translate(-3, -3); X.stroke(); X.restore();
    X.restore();
    if (m > .95) for (let k = 0; k < 6; k++) { const u = p(t, T.diferente + k * .05, .7); sparkle(560 + Math.cos(k * 1.05) * (90 + 80 * u), 660 + Math.sin(k * 1.05) * (90 + 80 * u), .9 * Math.sin(u * Math.PI), 1); }
  }
  function heartsUp(t, t0, cx, cy) {
    for (let k = 0; k < 8; k++) { const s0 = t0 + k * .3, u = p(t, s0, 2.2); if (u <= 0 || u >= 1) continue; heart(cx + (k % 2 ? 1 : -1) * (20 + k * 14) + Math.sin(t * 3 + k) * 16, cy - 380 * E.o(u), (.7 + .15 * (k % 3)) * E.back(p(t, s0, .35)), 1 - p(u, .75, .25)); }
  }
  // ---------- chamada final (coordenadas de tela) ----------
  function comment(t) {
    const s = E.back(p(t, T.agora - .05, .5)) * (1 - E.i(p(t, T.ja - .2, .35))); if (s <= 0) return;
    X.save(); X.translate(540, 380 + 40 * (1 - E.o(p(t, T.agora - .05, .5)))); X.scale(s, s);
    X.fillStyle = 'rgba(20,10,0,.25)'; X.beginPath(); X.roundRect(-402, -72, 820, 166, 40); X.fill();
    surf(rr(-410, -84, 820, 160, 40), -410, -84, 820, 160, ['#ffffff', '#f7f9fc', '#d2dbe6'], { hatch: false, specA: .4 });
    surf(ell(-330, -4, 44, 44), -374, -48, 88, 88, ['#e6ebf1', '#b8c3d0', '#7d8a9a'], { hatch: false, lw: .8 });
    X.fillStyle = '#ffffff'; X.beginPath(); X.arc(-330, -16, 15, 0, TAU); X.fill(); X.beginPath(); X.ellipse(-330, 24, 26, 18, 0, Math.PI, TAU); X.fill();
    X.font = "800 46px 'Inter Tight', sans-serif"; X.textBaseline = 'middle'; X.textAlign = 'left'; X.fillStyle = INK;
    const txt = 'O meu faz isso!', n = Math.floor(txt.length * p(t, T.conta, .7)); X.fillText(txt.slice(0, n), -262, -4);
    heart(330, -4, .9 + .12 * Math.sin(t * 7), 1);
    X.restore();
  }
  function cta(t) {
    const items = [[T.compartilha, 'compartilha', 0], [T.segue, 'segue', 1], [T.link, 'link na bio', 2], [T.grupo, 'grupo', 3]];
    const gone = 1 - E.i(p(t, ctxEnd - .25, .25));
    items.forEach(([t0, lab, k]) => {
      const s = E.back(p(t, t0 - .1, .45)) * gone; if (s <= 0) return;
      const x = 195 + k * 230, y = 1070 + Math.sin(t * 2.2 + k) * 6;
      X.save(); X.translate(x, y); X.scale(s, s);
      shadow(0, 86, 60, 10, .3);
      const on = k === 1 ? p(t, T.segue + .35, .2) : 0;
      surf(ell(0, 0, 70, 70), -70, -70, 140, 140, k === 1 ? (on > .5 ? ['#c9f5c4', '#45b84f', '#1f7a2a'] : ['#9fdcff', '#2f9ad6', '#145a86']) : ['#ffffff', '#eef3f8', '#b8c6d6'], { hatch: false, specA: .6 });
      X.lineWidth = 6; X.strokeStyle = k === 1 ? '#ffffff' : INK; X.lineCap = 'round'; X.lineJoin = 'round'; X.fillStyle = k === 1 ? '#fff' : INK;
      if (k === 0) { X.beginPath(); X.moveTo(-30, 2); X.lineTo(30, -26); X.lineTo(10, 30); X.lineTo(0, 8); X.closePath(); X.stroke(); X.beginPath(); X.moveTo(0, 8); X.lineTo(30, -26); X.stroke(); }
      if (k === 1) { if (on > .5) { X.beginPath(); X.moveTo(-24, 0); X.lineTo(-6, 18); X.lineTo(26, -18); X.stroke(); } else { X.beginPath(); X.moveTo(-26, 0); X.lineTo(26, 0); X.moveTo(0, -26); X.lineTo(0, 26); X.stroke(); } }
      if (k === 2) { [-1, 1].forEach(sg => { X.save(); X.rotate(-.7); X.beginPath(); X.roundRect(sg * 14 - 16, -11, 32, 22, 11); X.stroke(); X.restore(); }); }
      if (k === 3) { [[-22, 8, 13], [22, 8, 13], [0, -6, 16]].forEach(([a, b, r]) => { X.beginPath(); X.arc(a, b - r, r * .6, 0, TAU); X.stroke(); X.beginPath(); X.arc(a, b + r * .9, r, Math.PI, TAU); X.stroke(); }); }
      X.font = "800 30px 'Inter Tight', sans-serif"; X.textAlign = 'center'; X.textBaseline = 'middle';
      X.lineWidth = 7; X.strokeStyle = 'rgba(20,12,6,.85)'; X.strokeText(lab, 0, 112); X.fillStyle = '#ffffff'; X.fillText(lab, 0, 112);
      X.restore();
      if (k === 1) ring(t, x, y, T.segue + .35, 70, 150, '#45b84f');
    });
    // seta apontando pra cima (link na bio)
    const a = E.o(p(t, T.link + .2, .4)) * gone; if (a > 0) { const yy = 930 - 20 * Math.abs(Math.sin(t * 5)); X.save(); X.globalAlpha = a; line([655, yy, 655, yy - 70], 10, '#ffffff'); line([630, yy - 46, 655, yy - 72, 680, yy - 46], 10, '#ffffff'); X.restore(); }
  }
  function title(t) {
    const t0 = T.entrar - .2, s = E.back(p(t, t0, .45)); if (s <= 0) return;
    X.save(); X.translate(540, 380 - 50 * (1 - E.o(p(t, t0, .45)))); X.scale(s, s); X.rotate(.012);
    X.fillStyle = 'rgba(40,25,10,.25)'; X.beginPath(); X.roundRect(-410, -76, 830, 166, 26); X.fill();
    surf(rr(-420, -86, 840, 164, 26), -420, -86, 840, 164, ['#fffdf6', '#fbf1dc', '#e8d4ad'], { hatch: false, specA: .4 });
    const txt = 'amor de cachorro', n = Math.floor(txt.length * p(t, T.entrar, .9)), shown = txt.slice(0, n);
    X.font = "800 84px 'Inter Tight', sans-serif"; X.textAlign = 'left'; X.textBaseline = 'middle';
    const full = X.measureText(txt).width, w = X.measureText(shown).width, x0 = -full / 2;
    X.fillStyle = INK; X.fillText(shown, x0, -10);
    if (Math.floor(t * 2.4) % 2 === 0 || n < txt.length) { X.fillStyle = '#e8742a'; X.fillRect(x0 + w + 6, -50, 8, 80); }
    const ul = E.o(p(t, T.entrar + .8, .4)); if (ul > 0) line([x0, 44, x0 + full * ul, 44], 9, '#e8742a');
    X.restore();
  }
  let ctxEnd = 68;

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d'); ctxEnd = ctx.b - ctx.a;
      const R = i => ctx.rel(i);
      Object.assign(T, {
        cachorro: R(4), perceber: R(6), triste: R(10), mesmo: R(11), chorar: R(17), E: R(18), diga: R(29), nada: R(31), os: R(32), pequenas: R(36),
        expressao: R(40), voz: R(46), respira: R(53), mas: R(56), pesquisas: R(62), mostram: R(63), identificar: R(68), olfato: R(71),
        respiracao: R(77), suor: R(81), estamos: R(83), ouseja: R(85), esconder: R(91), cachorro2: R(97), perceber2: R(99), errada: R(104),
        isso: R(105), piores: R(115), ele: R(117), chega: R(119), perto: R(120), coloca: R(121), cabeca: R(123), colo: R(126), fica: R(128),
        ele2: R(132), entender: R(135), tristeza: R(140), perceber3: R(143), diferente: R(147), talvez: R(148), companhia: R(154), especial: R(160),
        ele3: R(161), lado: R(172), agora: R(173), conta: R(175), ja: R(184), compartilha: R(185), animais: R(192), segue: R(193), link: R(200),
        entrar: R(204), grupo: R(207), favorito: R(211)
      });
      KEYS.push(
        [.3, 3.0, 560, 860, 1.08],
        [T.mesmo - .1, T.chorar - .2, 390, 640, 1.8],
        [T.E - .1, T.diga - .4, 500, 740, 1.25],
        [T.os - .2, T.pequenas - .3, 380, 590, 1.6],
        [T.mas - .1, T.mas + .7, 540, 900, 1.0],
        [T.pesquisas - .4, T.pesquisas + .4, 600, 620, 1.25],
        [T.identificar - .2, T.olfato, 770, 880, 2.0],
        [T.respiracao - 1.0, T.respiracao + .2, 600, 800, 1.15],
        [T.ouseja - .1, T.esconder - .2, 400, 660, 1.6],
        [T.cachorro2 - .2, T.perceber2, 640, 820, 1.2],
        [T.isso - .1, T.isso + 1.3, 540, 820, 1.05],
        [T.ele - .1, T.perto + .3, 560, 840, 1.2],
        [T.coloca, T.fica, 480, 820, 1.45],
        [T.ele2 - .1, T.entender, 520, 760, 1.35],
        [T.talvez - .1, T.companhia + .4, 600, 760, 1.15],
        [T.ele3 - .1, T.lado, 540, 900, 1.0],
        [T.agora, ctxEnd, 540, 940, 1.06]
      );
      const S = [
        [T.cachorro, 'pop', .18], [T.chorar - .5, 'shimmer', .12], [T.diga, 'pop', .25], [T.nada, 'click', .3], [T.os - .2, 'whoosh', .15], [T.pequenas - .2, 'swish', .15],
        [T.expressao, 'blip', .22], [T.voz, 'blip', .22], [T.respira, 'blip', .22], [T.mas, 'whoosh', .22], [T.pesquisas, 'pop', .25], [T.mostram, 'swish', .2],
        [T.identificar - .2, 'whoosh', .15], [T.olfato, 'swish', .1], [T.olfato + .35, 'swish', .1], [T.respiracao, 'shimmer', .15], [T.suor, 'shimmer', .15], [T.estamos, 'zap', .12],
        [T.esconder, 'pop', .2], [T.errada, 'pop2', .3], [T.piores, 'boom', .14], [T.chega - .2, 'swish', .2], [T.perto, 'thud', .25], [T.cabeca, 'pop', .12],
        [T.entender, 'pop', .2], [T.diferente, 'ding', .25], [T.companhia, 'shimmer', .25], [T.especial, 'pop', .15], [T.ele3, 'whoosh', .15], [T.agora, 'notif', .25],
        [T.compartilha, 'pop', .22], [T.segue, 'pop', .22], [T.segue + .35, 'click', .25], [T.link, 'pop', .22], [T.grupo, 'pop', .22]
      ];
      for (let k = 0; k < 16; k += 2) S.push([T.entrar + k / 16 * .9, 'key', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v));
    },
    seek(t) {
      const [cx, cy, z] = cam(t);
      LW = 4.2 / z * Math.min(z, 1.2);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#20324a'; X.fillRect(0, 0, 1080, 1920);
      X.setTransform(z, 0, 0, z, 540 - cx * z, 960 - cy * z);
      const happy = E.io(p(t, T.companhia - .2, .8)), day = E.io(p(t, T.companhia - .3, 1.6));
      const flash = Math.max(Math.sin(p(t, T.piores - .05, .25) * Math.PI), .7 * Math.sin(p(t, T.piores + .45, .2) * Math.PI));
      const rain = (1 + E.io(p(t, T.isso, 1.5)) * (1 - E.io(p(t, T.ele, 2)))) * (1 - E.io(p(t, T.talvez, 1.2)));
      room(t, { day, flash, rain });
      // humores do rapaz
      const B = {
        sad: 1 - happy, slump: (.35 + .65 * E.io(p(t, T.isso, .8))) * (1 - happy), smile: happy, lean: .2 * happy, tilt: 0,
        blink: blinkAt(t, [1.2, 7.2, 12.4, 19.0, 27.0, 34.5, 44.0, 52.5, 59.4, 64.0]),
        tear: E.back(p(t, T.mesmo + .2, .9)) * (1 - E.i(p(t, T.nada + .6, .4))),
        breath: .012 * Math.sin(t * 2.4) + .05 * Math.max(0, Math.sin((t - T.respira) * 4)) * (t > T.respira - .2 && t < T.respira + 1.4 ? 1 : 0),
        maskArm: p(t, T.esconder - .3, .4) * (1 - p(t, T.isso - .2, .4)), pet: p(t, T.companhia - .4, .7)
      };
      boy(t, B);
      // cachorro
      const hop = p(t, T.chega - .05, T.perto + .05 - T.chega), ant = p(t, T.chega - .3, .25), onBed = t >= T.perto;
      const D = {
        air: hop > 0 && hop < 1 ? Math.sin(hop * Math.PI) : 0, airH: 140, sq: Math.sin(ant * Math.PI) * .8 + Math.max(0, Math.sin(p(t, T.perto, .3) * Math.PI)) * .7,
        perk: E.back(p(t, T.cachorro - .05, .3)), look: E.io(p(t, T.perceber, .5)), tilt: .32 * Math.sin(p(t, T.perceber2 - .1, 1.6) * Math.PI),
        wag: .16 + .22 * E.io(p(t, T.fica, .5)) + .1 * happy, wagF: 9, blink: blinkAt(t, [2.6, 6.0, 15.5, 21.0, 31.5, 38.0, 47.0, 55.0, 62.0]),
        sniff: (t > T.olfato - .1 && t < T.ouseja) ? .12 * Math.abs(Math.sin(t * 14)) : 0, happy: E.back(p(t, T.companhia, .4))
      };
      const nose = [880 - 14 - 110, 1160 - 262 + 6];
      if (!onBed) dogSit(t, lerp(880, 640, E.io(hop)), lerp(1160, 900, E.io(hop)), D);
      else dogLie(t, 640, 900, D);
      const hand = boyArmR(t, B);
      mask(t, hand);
      // efeitos no mundo
      bubble(t);
      magnifier(t);
      ring(t, 380, 612, T.expressao, 80, 170, '#ffffff');
      badge(t, 240, 410, T.expressao, 0); badge(t, 380, 380, T.voz, 1); badge(t, 520, 410, T.respira, 2);
      book(t);
      ribbon(t, T.respiracao - .2, '#7cc8ff', 0, nose); ribbon(t, T.suor - .2, '#7fe08a', 1, nose);
      exclam(t, 866, 760);
      yarn(t);
      heartsUp(t, T.especial - .3, 520, 780);
      // luz geral
      X.setTransform(1, 0, 0, 1, 0, 0);
      const night = 1 - day;
      if (night > 0) { X.fillStyle = `rgba(30,55,110,${(.14 + .1 * E.io(p(t, T.isso, 1.2)) * (1 - E.io(p(t, T.ele, 1.5)))) * night})`; X.fillRect(0, 0, 1080, 1920); }
      if (flash > 0) { X.fillStyle = `rgba(230,240,255,${.22 * flash})`; X.fillRect(0, 0, 1080, 1920); }
      if (day > 0) { const g = X.createRadialGradient(800, 300, 0, 800, 300, 1500); g.addColorStop(0, `rgba(255,200,120,${.14 * day})`); g.addColorStop(1, 'rgba(255,200,120,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 1920); }
      const vg = X.createRadialGradient(540, 860, 500, 540, 860, 1300); vg.addColorStop(0, 'rgba(20,14,10,0)'); vg.addColorStop(1, `rgba(20,14,10,${.3 + .1 * night})`); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      comment(t);
      cta(t);
      title(t);
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
