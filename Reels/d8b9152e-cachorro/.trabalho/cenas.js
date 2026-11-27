// Cachorro — estilo Animação Premium (Canvas 2D, um mundo só, câmera que anda). Tudo função de t.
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

  // ---------- cenário ----------
  function room(t, light) {
    const wg = X.createLinearGradient(0, -300, 0, 1060); wg.addColorStop(0, '#fbf0dc'); wg.addColorStop(1, '#ead3ae');
    X.fillStyle = wg; X.fillRect(-500, -500, 2080, 1580);
    for (let x = -500; x < 1580; x += 84) { X.fillStyle = 'rgba(214,170,112,.17)'; X.fillRect(x, -500, 34, 1560); X.fillStyle = 'rgba(255,255,255,.4)'; X.fillRect(x + 50, -500, 4, 1560); }
    // janela (esquerda, de onde vem a luz)
    surf(rr(50, 230, 270, 400, 18), 50, 230, 270, 400, WOOD, { spec: false });
    X.save(); X.beginPath(); X.roundRect(72, 252, 226, 356, 8); X.clip();
    const sk = X.createLinearGradient(0, 252, 0, 608); sk.addColorStop(0, '#bfe4fb'); sk.addColorStop(1, '#eaf7ff'); X.fillStyle = sk; X.fillRect(72, 252, 226, 356);
    const sun = X.createRadialGradient(110, 300, 0, 110, 300, 160); sun.addColorStop(0, 'rgba(255,246,190,.95)'); sun.addColorStop(1, 'rgba(255,246,190,0)'); X.fillStyle = sun; X.fillRect(72, 252, 226, 356);
    [[230, 560, 70, '#7cc47a'], [170, 590, 60, '#5aa860'], [280, 600, 50, '#4b9450']].forEach(([x, y, r, c]) => { X.fillStyle = c; X.beginPath(); X.arc(x + Math.sin(t * .8 + x) * 3, y, r, 0, TAU); X.fill(); });
    X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 7; X.beginPath(); X.moveTo(100, 420); X.quadraticCurveTo(110, 320, 170, 280); X.stroke();
    X.restore();
    surf(rr(178, 252, 14, 356, 5), 178, 252, 14, 356, WOOD, { hatch: false, spec: false, lw: .7 });
    surf(rr(72, 424, 226, 14, 5), 72, 424, 226, 14, WOOD, { hatch: false, spec: false, lw: .7 });
    surf(rr(36, 618, 298, 30, 10), 36, 618, 298, 30, WOOD, { hatch: false });
    // quadro de cortiça (direita)
    surf(rr(752, 244, 260, 214, 14), 752, 244, 260, 214, WOOD, { spec: false });
    X.save(); X.beginPath(); X.roundRect(772, 264, 220, 174, 6); X.clip();
    const cg = X.createLinearGradient(772, 264, 900, 438); cg.addColorStop(0, CORK[0]); cg.addColorStop(1, CORK[2]); X.fillStyle = cg; X.fillRect(772, 264, 220, 174);
    for (let i = 0; i < 160; i++) { X.fillStyle = `rgba(${rnd(i) > .5 ? '120,80,40' : '255,235,190'},.35)`; X.fillRect(772 + rnd(i * 3.1) * 220, 264 + rnd(i * 7.7) * 174, 2.5, 2.5); }
    X.restore(); X.lineWidth = LW * .8; X.strokeStyle = INK; X.beginPath(); X.roundRect(772, 264, 220, 174, 6); X.stroke();
    postit(800, 290, 66, '#ffe46b', -.06, '', 1); postit(912, 300, 62, '#a8e29a', .08, '', 1);
    // feixes de luz na diagonal
    X.save(); X.globalCompositeOperation = 'lighter';
    [[0, 1], [1, .75], [2, .6]].forEach(([k, a]) => {
      const sh = .5 + .5 * Math.sin(t * 1.1 + k * 2);
      X.fillStyle = `rgba(255,214,140,${(.07 + .03 * sh) * a * light})`;
      X.beginPath(); X.moveTo(90 + k * 70, 260); X.lineTo(150 + k * 70, 260); X.lineTo(760 + k * 90, 1180); X.lineTo(560 + k * 90, 1180); X.closePath(); X.fill();
    });
    X.restore();
    // rodapé + chão de madeira
    const fg = X.createLinearGradient(0, 1060, 0, 2100); fg.addColorStop(0, '#c98a50'); fg.addColorStop(1, '#6e4122');
    X.fillStyle = fg; X.fillRect(-500, 1060, 2080, 1300);
    X.strokeStyle = 'rgba(70,38,16,.45)'; X.lineWidth = 3;
    let y = 1060; for (let k = 0; k < 14; k++) { y += 46 + k * 9; X.beginPath(); X.moveTo(-500, y); X.lineTo(1580, y); X.stroke(); for (let j = 0; j < 6; j++) { const x = -400 + ((j * 397 + k * 211) % 2000); X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - 46 - k * 9); X.stroke(); } }
    X.strokeStyle = 'rgba(255,220,170,.16)'; X.lineWidth = 2;
    for (let k = 0; k < 26; k++) { const yy = 1090 + k * 42; X.beginPath(); for (let x = -500; x <= 1580; x += 40) X.lineTo(x, yy + Math.sin(x * .02 + k) * 4); X.stroke(); }
    for (let k = 0; k < 7; k++) { X.fillStyle = 'rgba(80,44,18,.4)'; X.beginPath(); X.ellipse(-100 + rnd(k * 9) * 1300, 1110 + rnd(k * 4.4) * 500, 10, 5, 0, 0, TAU); X.fill(); }
    surf(rr(-500, 1036, 2080, 34, 4), -500, 1036, 2080, 34, ['#fffaf0', '#efe4d2', '#c9b89c'], { spec: false, hatch: false });
    // tapete
    shadow(540, 1236, 480, 100, .25);
    surf(ell(540, 1226, 450, 92), 90, 1134, 900, 184, ['#9fd9cf', '#5fb0a5', '#2f7a72'], { hatch: false, spec: false });
    X.save(); X.setLineDash([14, 12]); X.lineWidth = 4; X.strokeStyle = 'rgba(255,248,230,.8)'; X.beginPath(); X.ellipse(540, 1226, 410, 74, 0, 0, TAU); X.stroke(); X.restore();
    // mesinha com caneca (esquerda) e vaso de planta (direita)
    shadow(70, 1066, 70, 12, .3);
    surf(rr(58, 880, 22, 186, 6), 58, 880, 22, 186, WOOD, { hatch: false, spec: false, lw: .8 });
    surf(ell(70, 872, 82, 22), -12, 850, 164, 44, WOOD);
    surf(rr(30, 820, 50, 50, 10), 30, 820, 50, 50, ['#ffffff', '#f0e6da', '#c4b4a0'], { lw: .8 });
    X.lineWidth = LW * .8; X.strokeStyle = INK; X.beginPath(); X.ellipse(84, 845, 12, 14, 0, -1.3, 1.3); X.stroke();
    for (let k = 0; k < 3; k++) { const u = ((t * .5 + k / 3) % 1); X.save(); X.globalAlpha = .5 * Math.sin(u * Math.PI); X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.lineCap = 'round'; X.beginPath(); for (let s = 0; s < 8; s++) { const yy = 810 - u * 90 - s * 9; X.lineTo(55 + k * 8 - 8 + Math.sin(yy * .08 + t * 2 + k) * 7, yy); } X.stroke(); X.restore(); }
    // planta
    shadow(1000, 1076, 70, 12, .3);
    const sw = Math.sin(t * 1.2) * .03;
    [[-.7, 150, '#4f9e57'], [-.3, 190, '#62b46a'], [.15, 200, '#4f9e57'], [.55, 160, '#73c27a'], [.9, 120, '#62b46a']].forEach(([a, L, c], i) => {
      X.save(); X.translate(1000, 990); X.rotate(a + sw * (i % 2 ? 1 : -1));
      surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-34, -L * .5, 0, -L); X.quadraticCurveTo(34, -L * .5, 0, 0); }, -34, -L, 68, L, [c, c, '#2e6b37'], { hatch: false, lw: .7 });
      line([0, -6, 0, -L + 10], 3, 'rgba(225,255,210,.7)'); X.restore();
    });
    surf(() => { X.moveTo(948, 980); X.lineTo(1052, 980); X.lineTo(1040, 1076); X.lineTo(960, 1076); X.closePath(); }, 948, 980, 104, 96, ['#ffb48a', '#e5784a', '#a94c25']);
  }
  function postit(x, y, s, col, rot, txt, sc) {
    if (sc <= 0) return;
    X.save(); X.translate(x + s / 2, y + s / 2); X.rotate(rot); X.scale(sc, sc); X.translate(-s / 2, -s / 2);
    X.fillStyle = 'rgba(40,25,10,.25)'; X.fillRect(5, 7, s, s);
    surf(() => { X.moveTo(0, 0); X.lineTo(s, 0); X.lineTo(s, s - 14); X.lineTo(s - 14, s); X.lineTo(0, s); X.closePath(); }, 0, 0, s, s, ['#ffffff', col, col], { hatch: false, rim: false, lw: .6 });
    X.fillStyle = 'rgba(0,0,0,.15)'; X.beginPath(); X.moveTo(s, s - 14); X.lineTo(s - 14, s - 14); X.lineTo(s - 14, s); X.closePath(); X.fill();
    if (txt) { X.fillStyle = INK; X.font = `800 ${txt.length > 2 ? 15 : 40}px 'Inter Tight', sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(txt, s / 2, s / 2 + 4); }
    surf(ell(s / 2, 6, 7, 7), s / 2 - 7, -1, 14, 14, ['#ffd1c8', '#e0453a', '#8e1d16'], { hatch: false, lw: .6 });
    X.restore();
  }
  function sofaBack() {
    shadow(420, 1000, 330, 30, .35);
    [[180, 975], [650, 975]].forEach(([x, y]) => surf(rr(x, y, 26, 44, 6), x, y, 26, 44, WOOD, { hatch: false, spec: false, lw: .8 }));
    surf(rr(140, 640, 560, 300, 60), 140, 640, 560, 300, SOFA);
    surf(rr(178, 662, 244, 214, 42), 178, 662, 244, 214, SOFA, { lw: .8 });
    surf(rr(420, 662, 244, 214, 42), 420, 662, 244, 214, SOFA, { lw: .8 });
    X.save(); X.setLineDash([9, 8]); X.strokeStyle = 'rgba(230,255,250,.55)'; X.lineWidth = 3; X.beginPath(); X.roundRect(192, 676, 216, 186, 34); X.roundRect(434, 676, 216, 186, 34); X.stroke(); X.restore();
    surf(rr(160, 860, 520, 120, 32), 160, 860, 520, 120, SOFA);
    surf(rr(100, 740, 104, 250, 48), 100, 740, 104, 250, SOFA);
  }
  function sofaArmR() { surf(rr(636, 740, 104, 250, 48), 636, 740, 104, 250, SOFA); }

  // ---------- pessoa ----------
  function woman(t, P) {
    X.save(); X.translate(360, 880);
    shadow(0, 238, 110, 16, .3);
    limb([-40, 40], [-42, 140], [-40, 222], 46, JEANS); limb([36, 40], [38, 140], [36, 222], 46, JEANS);
    surf(ell(-44, 236, 42, 18), -86, 218, 84, 36, SHOE, { hatch: false }); surf(ell(40, 236, 42, 18), -2, 218, 84, 36, SHOE, { hatch: false });
    surf(rr(-84, -24, 168, 84, 38), -84, -24, 168, 84, JEANS);
    X.save(); X.rotate(P.lean * .16);
    const sl = P.slump * 22;
    // cabelo comprido atrás
    X.save(); X.translate(0, -270 + sl * 1.3);
    surf(rr(-84, -70, 168, 200, 70), -84, -70, 168, 200, HAIR, { spec: false });
    X.restore();
    // tronco (moletom)
    const torso = () => { X.moveTo(-74, -8); X.lineTo(74, -8); X.quadraticCurveTo(90, -110, 82, -186 + sl); X.quadraticCurveTo(0, -214 + sl, -82, -186 + sl); X.quadraticCurveTo(-90, -110, -74, -8); X.closePath(); };
    surf(torso, -90, -214, 180, 206, HOOD);
    X.save(); X.lineWidth = LW * .8; X.strokeStyle = INK; X.beginPath(); X.moveTo(-46, -24); X.lineTo(-34, -82); X.lineTo(34, -82); X.lineTo(46, -24); X.stroke();
    X.setLineDash([7, 7]); X.strokeStyle = 'rgba(255,230,210,.8)'; X.lineWidth = 2.5; X.beginPath(); X.moveTo(-40, -28); X.lineTo(-30, -76); X.lineTo(30, -76); X.lineTo(40, -28); X.moveTo(-70, -16); X.lineTo(70, -16); X.stroke(); X.restore();
    surf(ell(0, -190 + sl, 56, 20), -56, -210 + sl, 112, 40, HOOD, { hatch: false });
    [-16, 16].forEach(d => { line([d, -184 + sl, d + Math.sin(t * 1.5 + d) * 3, -130 + sl], 4, '#fff4ea'); surf(rr(d - 4 + Math.sin(t * 1.5 + d) * 3, -132 + sl, 8, 16, 3), d - 4, -132 + sl, 8, 16, GOLD, { hatch: false, rim: false, lw: .5 }); });
    // braço esquerdo (mãos no colo)
    limb([-78, -176 + sl], [-110, -90], [-26, -26], 38, HOOD);
    surf(ell(-14, -24, 22, 17), -36, -41, 44, 34, SKIN, { hatch: false });
    // cabeça
    X.save(); X.translate(0, -272 + sl * 1.3); X.rotate(-P.sad * .1 + P.lean * .12);
    surf(rr(-14, 50, 28, 40, 10), -14, 50, 28, 40, SKIN, { hatch: false, spec: false });
    surf(ell(-62, 6, 13, 19), -75, -13, 26, 38, SKIN, { hatch: false, spec: false }); surf(ell(62, 6, 13, 19), 49, -13, 26, 38, SKIN, { hatch: false, spec: false });
    surf(ell(0, 0, 60, 72), -60, -72, 120, 144, SKIN, { specA: .35 });
    [-30, 30].forEach(x => { const g = X.createRadialGradient(x, 24, 0, x, 24, 22); g.addColorStop(0, `rgba(255,120,120,${.35 + .2 * P.smile})`); g.addColorStop(1, 'rgba(255,120,120,0)'); X.fillStyle = g; X.fillRect(x - 24, 0, 48, 48); });
    const look = P.sad * 4, bl = 1 - P.blink;
    [-24, 24].forEach(x => {
      X.save(); X.translate(x, 0 + look); X.scale(1, Math.max(.08, bl * (1 - .25 * P.sad)));
      X.fillStyle = '#2a1a12'; X.beginPath(); X.ellipse(0, 0, 8, 10, 0, 0, TAU); X.fill();
      X.fillStyle = '#fff'; X.beginPath(); X.arc(-2.5, -3.5, 3, 0, TAU); X.fill(); X.restore();
      const s = x < 0 ? -1 : 1; line([x + s * 16, -24 + 4 * P.sad - 4 * P.smile, x - s * 4, -27 - 9 * P.sad - 4 * P.smile], 4.5, HAIR[2]);
    });
    line([-2, 6, 6, 18, -3, 22], 3, '#b8735a');
    X.beginPath(); X.moveTo(-16, 40); X.quadraticCurveTo(0, 40 + 16 * P.smile - 11 * P.sad, 16, 40); X.lineWidth = 4; X.strokeStyle = '#8a3b2e'; X.lineCap = 'round'; X.stroke();
    if (P.tear > 0 && P.tear < 1) { const ty = 6 + 56 * E.i(P.tear); X.save(); X.globalAlpha = 1 - p(P.tear, .8, .2); surf(() => { X.moveTo(-36, ty - 14); X.quadraticCurveTo(-26, ty, -36, ty + 6); X.quadraticCurveTo(-46, ty, -36, ty - 14); }, -46, ty - 14, 20, 20, ['#ffffff', '#9fd4ff', '#4d9be0'], { hatch: false, rim: false, lw: .5 }); X.restore(); }
    surf(() => { X.moveTo(-66, -4); X.quadraticCurveTo(-72, -84, 0, -86); X.quadraticCurveTo(72, -84, 66, -4); X.quadraticCurveTo(46, -52, 4, -46); X.quadraticCurveTo(-34, -52, -66, -4); X.closePath(); }, -72, -86, 144, 86, HAIR, { hatch: false });
    surf(ell(0, -96, 32, 27), -32, -123, 64, 54, HAIR);
    X.save(); X.globalAlpha = .45; line([-40, -60, -10, -76, 20, -74], 5, '#f1c79f'); X.restore();
    X.restore();
    X.restore(); X.restore();
  }
  function womanArmR(t, P) {                                   // braço direito: colo → cabeça do cachorro → abraço
    X.save(); X.translate(360, 880); X.rotate(P.lean * .16);
    const sl = P.slump * 22, a = [78, -176 + sl];
    const r = E.io(P.reach), hug = E.io(P.hug);
    const b = [lerp(lerp(26, 196, r), 214, hug), lerp(lerp(-26, -40, r), -22, hug)];
    const m = [lerp(110, 150, r), lerp(-90, -140, r)];
    limb(a, m, b, 38, HOOD);
    surf(ell(b[0] + 10, b[1], 22, 17, .3), b[0] - 12, b[1] - 17, 44, 34, SKIN, { hatch: false });
    X.restore();
  }

  // ---------- cachorro ----------
  function dog(t, x, y, P) {
    X.save(); X.translate(x, y);
    shadow(14, 4, 128 * (1 - .3 * P.air), 22, .34 * (1 - .5 * P.air));
    X.translate(0, -P.air * 110); X.scale(1 + P.sq * .1, 1 - P.sq * .12);
    X.save(); X.translate(96, -62); X.rotate(Math.sin(t * P.wagF) * P.wag - .35);
    surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(52, -10, 70, -72); X.quadraticCurveTo(80, -96, 62, -92); X.quadraticCurveTo(40, -32, -8, -24); X.closePath(); }, -8, -96, 88, 96, DOG, { hatch: false });
    X.restore();
    surf(ell(52, -64, 74, 64), -22, -128, 148, 128, DOG);
    surf(ell(30, -8, 44, 14), -14, -22, 88, 28, DOGL, { hatch: false, spec: false });
    surf(() => X.ellipse(0, -134, 68, 112, -.28, 0, TAU), -68, -246, 136, 224, DOG);
    surf(() => X.ellipse(-40, -156, 34, 72, -.3, 0, TAU), -74, -228, 68, 144, DOGL, { line: false, hatch: false });
    surf(rr(-10, -132, 32, 130, 16), -10, -132, 32, 130, DOGD, { spec: false });
    surf(rr(-58, -132, 34, 132, 17), -58, -132, 34, 132, DOG);
    surf(ell(-44, -6, 30, 13), -74, -19, 60, 26, DOGL, { hatch: false, spec: false }); surf(ell(4, -6, 26, 12), -22, -18, 52, 24, DOGL, { hatch: false, spec: false });
    X.save(); X.lineWidth = 2.5; X.strokeStyle = INK; [-52, -44, -36].forEach(k => { X.beginPath(); X.moveTo(k, -12); X.lineTo(k, -2); X.stroke(); }); X.restore();
    // cabeça
    const rest = E.io(P.rest);
    const hx = lerp(-14, -118, rest), hy = lerp(-262, -214, rest) - 6 * P.look, hr = lerp(-.1 * P.look, -.26, rest) + Math.sin(t * 1.4) * .02;
    // coleira
    X.save(); X.translate(lerp(-26, -64, rest), lerp(-206, -190, rest)); X.rotate(lerp(.15, -.25, rest));
    surf(rr(-52, -12, 104, 24, 12), -52, -12, 104, 24, RED, { hatch: false });
    X.save(); X.translate(-10, 20); X.rotate(Math.sin(t * 3) * .25); surf(ell(0, 6, 12, 12), -12, -6, 24, 24, GOLD, { hatch: false, specA: .9, lw: .6 }); X.restore();
    X.restore();
    X.save(); X.translate(hx, hy); X.rotate(hr);
    surf(ell(34, -38, 22, 34, .3), 12, -72, 44, 68, DOGD, { hatch: false, spec: false });
    surf(ell(0, 0, 68, 62), -68, -62, 136, 124, DOG);
    surf(() => X.ellipse(-62, 20, 52, 34, .1, 0, TAU), -114, -14, 104, 68, DOGL, { hatch: false });
    if (P.happy > 0) { X.save(); X.translate(-70, 44); X.scale(P.happy, P.happy); surf(() => { X.moveTo(-14, -4); X.lineTo(14, -4); X.quadraticCurveTo(16, 30, 0, 30); X.quadraticCurveTo(-16, 30, -14, -4); }, -16, -4, 32, 34, ['#ffb0b8', '#f0707e', '#c0404e'], { hatch: false, lw: .6 }); X.restore(); }
    X.beginPath(); X.moveTo(-104, 24); X.quadraticCurveTo(-84, 46, -56, 34); X.lineWidth = 3.5; X.strokeStyle = INK; X.stroke();
    surf(ell(-110, 6, 16, 12), -126, -6, 32, 24, ['#6a5048', '#2a1c16', '#0c0806'], { hatch: false, rim: false, specA: .7, lw: .7 });
    X.save(); X.translate(-30, -14); X.scale(1 + P.glint * .25, Math.max(.08, 1 - P.blink) * (1 + P.glint * .25));
    X.fillStyle = '#2a170c'; X.beginPath(); X.arc(0, 0, 12, 0, TAU); X.fill(); X.fillStyle = '#6b3d1c'; X.beginPath(); X.arc(1, 2, 7, 0, TAU); X.fill();
    X.fillStyle = '#fff'; X.beginPath(); X.arc(-4, -5, 4.5, 0, TAU); X.fill(); X.beginPath(); X.arc(4, 4, 2, 0, TAU); X.fill(); X.restore();
    line([-46, -34 - 4 * P.look, -20, -38 - 6 * P.look], 4, DOGD[2]);
    X.save(); X.translate(16, -46); X.rotate(-.15 - P.perk * .55 + Math.sin(t * 2.2) * .05);
    surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(46, 8, 42, 72); X.quadraticCurveTo(28, 96, 6, 72); X.quadraticCurveTo(-12, 30, 0, 0); X.closePath(); }, -12, 0, 58, 96, DOGD);
    X.restore();
    X.restore();
    X.restore();
  }

  // ---------- efeitos ----------
  function bubble(t) {
    const a = T.dizer - .05, b = T.palavra;
    if (t < a || t > b + .45) return;
    const s = t < b ? E.back(p(t, a, .4)) : 1 + .35 * E.o(p(t, b, .2)), al = t < b ? 1 : 1 - p(t, b, .18);
    X.save(); X.translate(720, 660); X.scale(s, s); X.globalAlpha = al;
    surf(() => { X.roundRect(-110, -66, 220, 120, 50); X.moveTo(30, 50); X.lineTo(60, 100); X.lineTo(66, 48); }, -110, -66, 220, 166, ['#ffffff', '#f6f8fb', '#cbd6e2'], { hatch: false });
    for (let k = 0; k < 3; k++) { const j = Math.max(0, Math.sin((t - a) * 9 - k * .9)) * 12; surf(ell(-46 + k * 46, -6 - j, 13, 13), -59 + k * 46, -19 - j, 26, 26, ['#a9b6c6', '#6f7f93', '#3e4b5c'], { hatch: false, rim: false, lw: .6 }); }
    X.restore();
    if (t >= b) { const u = p(t, b, .45); for (let k = 0; k < 9; k++) { const an = k / 9 * TAU, r0 = 80 + 150 * E.o(u); line([720 + Math.cos(an) * r0, 650 + Math.sin(an) * r0, 720 + Math.cos(an) * (r0 + 30 * (1 - u)), 650 + Math.sin(an) * (r0 + 30 * (1 - u))], 6, '#ffd24a', 1 - u); } }
  }
  function ring(t, x, y, t0, r0, r1, col) { const u = p(t, t0, .7); if (u <= 0 || u >= 1) return; X.save(); X.globalAlpha = 1 - u; X.lineWidth = 10 * (1 - u) + 2; X.strokeStyle = col; X.beginPath(); X.arc(x, y, lerp(r0, r1, E.o(u)), 0, TAU); X.stroke(); X.restore(); }
  function badge(t, x, y, t0, kind) {
    const s = E.back(p(t, t0 - .1, .45)); if (s <= 0) return;
    const out = 1 - p(t, T.cool0 - .2, .4); if (out <= 0) return;
    X.save(); X.translate(x, y + Math.sin(t * 2 + x) * 4); X.scale(s * out, s * out);
    shadow(0, 54, 40, 8, .25);
    surf(ell(0, 0, 46, 46), -46, -46, 92, 92, ['#ffffff', '#eef6fb', '#b9cfde'], { hatch: false });
    X.lineWidth = 5; X.strokeStyle = INK; X.lineCap = 'round';
    if (kind === 0) { X.beginPath(); X.moveTo(-26, 0); X.quadraticCurveTo(0, -24, 26, 0); X.quadraticCurveTo(0, 24, -26, 0); X.stroke(); X.fillStyle = '#3f86c9'; X.beginPath(); X.arc(0, 0, 9, 0, TAU); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(-3, -3, 3, 0, TAU); X.fill(); }
    if (kind === 1) { for (let k = 0; k < 3; k++) { X.beginPath(); X.arc(-20, 0, 10 + k * 12, -.8, .8); X.stroke(); } }
    if (kind === 2) { X.beginPath(); X.arc(0, -14, 9, 0, TAU); X.stroke(); X.beginPath(); X.moveTo(-16, 22); X.quadraticCurveTo(0, -6, 16, 22); X.stroke(); }
    const c = E.back(p(t, t0 + .15, .3));
    if (c > 0) { X.save(); X.translate(32, 30); X.scale(c, c); surf(ell(0, 0, 17, 17), -17, -17, 34, 34, ['#b6f0b0', '#45b84f', '#1f7a2a'], { hatch: false, lw: .7 }); line([-7, 0, -2, 6, 8, -6], 4, '#fff'); X.restore(); }
    X.restore();
  }
  function waves(t) { const t0 = T.tom; for (let k = 0; k < 3; k++) { const u = p(t, t0 + k * .2, .9); if (u <= 0 || u >= 1) continue; X.save(); X.globalAlpha = 1 - u; X.lineWidth = 6; X.strokeStyle = '#ffffff'; X.lineCap = 'round'; X.beginPath(); X.arc(330, 620, 40 + 110 * u, Math.PI * .8, Math.PI * 1.2); X.stroke(); X.strokeStyle = INK; X.lineWidth = 2; X.stroke(); X.restore(); } }
  function cloud(t) {
    const s = E.back(p(t, T.desanimado - .05, .5)) * (1 - E.i(p(t, T.bem, .45)));
    if (s <= 0) return;
    X.save(); X.translate(372 + Math.sin(t * .9) * 8, 396); X.scale(s, s);
    const cp = () => { X.arc(-50, 10, 38, 0, TAU); X.moveTo(70, 0); X.arc(0, -12, 52, 0, TAU); X.moveTo(98, 14); X.arc(56, 12, 40, 0, TAU); X.moveTo(110, 30); X.roundRect(-80, 8, 168, 42, 21); };
    surf(cp, -90, -64, 186, 114, ['#eef2f6', '#b6c2cf', '#7d8b9b'], { hatch: false });
    for (let k = 0; k < 6; k++) { const u = (t * 1.6 + k / 6) % 1; line([-50 + k * 22, 60 + u * 110, -54 + k * 22, 74 + u * 110], 4, '#7fb6e6', (1 - u) * .9); }
    X.restore();
  }
  function bulb(t) {
    const s = E.back(p(t, T.sabe - .05, .45)) * (1 - E.i(p(t, T.ele2 + .2, .35)));
    if (s <= 0) return;
    const on = p(t, T.interessante - .03, .12), x = 690, y = 560 + Math.sin(t * 2.4) * 6;
    X.save(); X.translate(x, y); X.scale(s, s);
    if (on > 0) {
      const g = X.createRadialGradient(0, 0, 0, 0, 0, 230); g.addColorStop(0, `rgba(255,232,120,${.55 * on})`); g.addColorStop(1, 'rgba(255,232,120,0)'); X.fillStyle = g; X.fillRect(-230, -230, 460, 460);
      for (let k = 0; k < 12; k++) { const an = k / 12 * TAU + t * .4, L = 40 + 20 * Math.sin(t * 6 + k); line([Math.cos(an) * 92, Math.sin(an) * 92, Math.cos(an) * (92 + L * on), Math.sin(an) * (92 + L * on)], 7, '#ffd24a'); }
    }
    surf(rr(-24, 56, 48, 44, 8), -24, 56, 48, 44, ['#f4f4f4', '#b9bec4', '#6d737a'], { hatch: false, lw: .8 });
    for (let k = 0; k < 3; k++) line([-24, 64 + k * 12, 24, 70 + k * 12], 3.5, '#5d636a');
    surf(rr(-12, 100, 24, 14, 6), -12, 100, 24, 14, ['#777', '#444', '#222'], { hatch: false, rim: false, lw: .7 });
    surf(() => { X.arc(0, 0, 66, Math.PI * .78, Math.PI * .22); X.lineTo(22, 56); X.lineTo(-22, 56); X.closePath(); }, -66, -66, 132, 122, on > .5 ? ['#fffbe0', '#ffe98a', '#f5c33c'] : GLASS, { hatch: false, specA: .8 });
    line([-14, 50, -14, 16, -6, 2, 6, 2, 14, 16, 14, 50], 4, on > .5 ? '#ff9a1f' : '#8a6d4a');
    X.save(); X.globalAlpha = .8; X.lineWidth = 8; X.strokeStyle = '#fff'; X.lineCap = 'round'; X.beginPath(); X.arc(0, 0, 48, Math.PI * 1.1, Math.PI * 1.45); X.stroke(); X.restore();
    X.restore();
    ring(t, x, y, T.interessante, 70, 230, '#ffd24a');
    for (let k = 0; k < 6; k++) { const u = p(t, T.interessante + k * .06, .7); sparkle(x + Math.cos(k * 1.1) * (90 + 90 * u), y + Math.sin(k * 1.1) * (90 + 90 * u), .9 * Math.sin(u * Math.PI), 1); }
  }
  function hearts(t) {
    for (let k = 0; k < 8; k++) { const t0 = T.amor + k * .32, u = p(t, t0, 2.2); if (u <= 0 || u >= 1) continue; heart(560 + (k % 2 ? 1 : -1) * (20 + k * 12) + Math.sin(t * 3 + k) * 16, 830 - 380 * E.o(u), (.7 + .15 * (k % 3)) * E.back(p(t, t0, .35)), 1 - p(u, .75, .25)); }
  }
  const PAWS = [[350, 1188, -.25], [462, 1160, -.12], [600, 1188, .1], [716, 1160, .22]];
  function paws(t) {
    PAWS.forEach(([x, y, r], k) => {
      const t0 = T.paw0 + k * .16, u = p(t, t0, .22); if (t < t0) return;
      const s = lerp(1.5, 1, E.o(u)), sh = u < 1 ? Math.sin(u * 40) * 3 * (1 - u) : 0;
      X.save(); X.translate(x + sh, y); X.rotate(r); X.scale(s, s * .55); X.globalAlpha = Math.min(1, u * 3);
      surf(ell(0, 14, 30, 24), -30, -10, 60, 48, ['#8a5a3a', '#5a3422', '#2e190e'], { hatch: false, lw: .8 });
      [[-30, -20], [-11, -36], [11, -36], [30, -20]].forEach(([a, b]) => surf(ell(a, b, 11, 13), a - 11, b - 13, 22, 26, ['#8a5a3a', '#5a3422', '#2e190e'], { hatch: false, lw: .8 }));
      X.restore();
    });
  }
  function title(t) {                                          // nome do assunto digitado no fim (coordenadas de tela)
    const t0 = T.so - .1, s = E.back(p(t, t0, .5)); if (s <= 0) return;
    X.save(); X.translate(540, 360 - 60 * (1 - E.o(p(t, t0, .5)))); X.scale(s, s); X.rotate(-.015);
    X.fillStyle = 'rgba(40,25,10,.25)'; X.beginPath(); X.roundRect(-430, -86, 870, 182, 26); X.fill();
    surf(rr(-440, -96, 880, 180, 26), -440, -96, 880, 180, ['#fffdf6', '#fbf1dc', '#e8d4ad'], { hatch: false, specA: .4 });
    const txt = 'quatro patinhas', n = Math.floor(txt.length * p(t, T.so + .05, 1.0)), shown = txt.slice(0, n);
    X.font = "800 92px 'Inter Tight', sans-serif"; X.textAlign = 'left'; X.textBaseline = 'middle';
    const full = X.measureText(txt).width, w = X.measureText(shown).width, x0 = -full / 2;
    X.fillStyle = INK; X.fillText(shown, x0, -8);
    if (Math.floor(t * 2.4) % 2 === 0 || n < txt.length) { X.fillStyle = '#e8742a'; X.fillRect(x0 + w + 6, -52, 8, 88); }
    const ul = E.o(p(t, T.so + .9, .45)); if (ul > 0) line([x0, 52, x0 + full * ul, 52], 9, '#e8742a');
    X.restore();
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d');
      const R = i => ctx.rel(i);
      Object.assign(T, {
        cachorro: R(4), perceber: R(6), triste: R(10), dizer: R(14), palavra: R(17), isso: R(18), atentos: R(25), expressao: R(28),
        tom: R(31), voz: R(34), mudanca: R(38), comport: R(41), E: R(42), desanimado: R(50), aproximar: R(54), encostar: R(56),
        ficar: R(63), sabe: R(68), interessante: R(73), ele2: R(74), motivo: R(79), tristeza: R(82), perceber2: R(84), bem: R(89),
        amor: R(93), sincero: R(95), palavra2: R(100), so: R(101), quatro: R(103), patinhas: R(104)
      });
      T.cool0 = T.E; T.paw0 = T.quatro - .1;
      // câmera: [início, fim, cx, cy, zoom]
      KEYS.push(
        [.2, 3.2, 590, 860, 1.1],
        [T.dizer - .6, T.dizer + .2, 640, 800, 1.15],
        [T.isso - .1, T.atentos - .2, 800, 900, 2.0],
        [T.expressao - .45, T.expressao + .2, 420, 640, 1.65],
        [T.voz, T.comport, 400, 660, 1.6],
        [T.E - .2, T.desanimado - .1, 540, 880, 1.0],
        [T.aproximar - .3, T.encostar + .4, 600, 880, 1.2],
        [T.ficar - .2, T.sabe, 580, 860, 1.25],
        [T.sabe - .1, T.interessante, 620, 760, 1.15],
        [T.ele2 - .1, T.motivo - .15, 880, 380, 2.3],
        [T.perceber2 - .3, T.bem - .1, 480, 800, 1.3],
        [T.amor - .4, T.palavra2, 500, 830, 1.65],
        [T.so - .5, T.quatro + .2, 540, 960, 1.0],
        [T.patinhas, ctx.b - ctx.a, 540, 940, 1.04]
      );
      const S = [
        [T.cachorro, 'pop', .2], [T.triste, 'drop', .18], [T.dizer, 'pop', .28], [T.palavra, 'pop2', .32], [T.isso - .1, 'whoosh', .18], [T.atentos, 'shimmer', .18],
        [T.expressao - .45, 'whoosh', .15], [T.expressao, 'blip', .22], [T.voz, 'blip', .2], [T.comport, 'tick', .22], [T.E - .2, 'whoosh', .18], [T.desanimado, 'swish', .18],
        [T.aproximar, 'swish', .2], [T.aproximar + .5, 'thud', .22], [T.encostar + .3, 'pop', .12], [T.sabe, 'pop', .2], [T.interessante, 'shimmer', .28], [T.interessante, 'ding', .22],
        [T.ele2 - .1, 'whoosh', .16], [T.motivo, 'stamp', .22], [T.tristeza, 'pop', .18], [T.perceber2 - .3, 'whoosh', .15], [T.bem, 'shimmer', .25], [T.amor, 'pop', .14], [T.amor + .64, 'pop', .12],
        [T.so - .1, 'pop', .2], [T.so - .5, 'whoosh', .15]
      ];
      PAWS.forEach((_, k) => S.push([T.paw0 + k * .16, 'stamp', .16]));
      for (let k = 0; k < 15; k += 2) S.push([T.so + .05 + k / 15, 'key', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v));
    },
    seek(t) {
      const [cx, cy, z] = cam(t);
      LW = 4.2 / z * Math.min(z, 1.2);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#e9d6b4'; X.fillRect(0, 0, 1080, 1920);
      X.setTransform(z, 0, 0, z, 540 - cx * z, 960 - cy * z);
      // humores
      const sadOut = E.io(p(t, T.bem, .6));
      const W = {
        sad: 1 - sadOut, slump: (.3 + .7 * E.io(p(t, T.mudanca, .6))) * (1 - sadOut), smile: sadOut,
        lean: .15 * E.io(p(t, T.bem, .6)) + .85 * E.io(p(t, T.amor - .2, .8)), blink: blinkAt(t, [1.5, 6.9, 12.0, 17.2, 24.6, 30.2]),
        tear: p(t, T.triste, 1.6), reach: p(t, T.bem - .1, .6), hug: p(t, T.amor - .2, .8)
      };
      const hop = p(t, T.aproximar - .05, .55), ant = p(t, T.aproximar - .3, .25);
      const dx = lerp(850, 690, E.io(hop)), dy = lerp(1150, 1140, hop);
      const D = {
        air: Math.sin(hop * Math.PI) * (hop > 0 && hop < 1 ? 1 : 0), sq: Math.sin(ant * Math.PI) * .8 + Math.max(0, Math.sin(p(t, T.aproximar + .5, .25) * Math.PI)) * .7,
        perk: E.back(p(t, T.cachorro - .05, .3)) * (1 - .6 * p(t, T.encostar, .4)), look: E.io(p(t, T.perceber, .5)),
        rest: p(t, T.encostar - .1, .6), wag: .18 + .2 * E.io(p(t, T.ficar, .5)) + .1 * sadOut, wagF: 9,
        blink: blinkAt(t, [2.5, 5.2, 10.4, 15.0, 19.6, 26.0, 31.0]), glint: Math.sin(p(t, T.atentos - .05, .8) * Math.PI), happy: E.back(p(t, T.bem, .4))
      };
      const light = 1 - .65 * E.io(p(t, T.cool0, 1.2)) * (1 - sadOut);
      room(t, light);
      // post-its novos no quadro
      postit(818, 362, 64, '#ffb3c7', .1, '?', E.back(p(t, T.motivo - .05, .35)));
      postit(906, 372, 66, '#9fd6ff', -.08, 'por quê?', E.back(p(t, T.tristeza - .05, .35)));
      sofaBack();
      woman(t, W);
      sofaArmR();
      cloud(t);
      dog(t, dx, dy, D);
      womanArmR(t, W);
      bubble(t);
      ring(t, 360, 600, T.expressao, 80, 170, '#ffffff'); ring(t, 360, 600, T.expressao + .12, 80, 200, '#ffd24a');
      waves(t);
      badge(t, 560, 470, T.expressao, 0); badge(t, 560, 600, T.voz, 1); badge(t, 560, 730, T.comport, 2);
      if (D.glint > 0) sparkle(dx - 14 - 30 - 4, dy - 262 - 14 - 22, D.glint * .9, D.glint);
      bulb(t);
      if (sadOut > 0 && sadOut < 1) for (let k = 0; k < 7; k++) sparkle(372 + Math.cos(k) * 90 * (1 + sadOut), 400 + Math.sin(k * 1.7) * 50, Math.sin(sadOut * Math.PI) * .8, 1 - sadOut);
      hearts(t);
      paws(t);
      // luz do ambiente: fria na tristeza, quente no fim
      X.setTransform(1, 0, 0, 1, 0, 0);
      const cool = E.io(p(t, T.cool0, 1.2)) * (1 - sadOut);
      if (cool > 0) { X.fillStyle = `rgba(60,95,160,${.2 * cool})`; X.fillRect(0, 0, 1080, 1920); }
      if (sadOut > 0) { const g = X.createRadialGradient(300, 300, 0, 300, 300, 1400); g.addColorStop(0, `rgba(255,190,110,${.16 * sadOut})`); g.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 1920); }
      const vg = X.createRadialGradient(540, 860, 500, 540, 860, 1300); vg.addColorStop(0, 'rgba(30,20,10,0)'); vg.addColorStop(1, 'rgba(30,20,10,.28)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      title(t);
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
