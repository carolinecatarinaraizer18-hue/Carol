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
  const GD = ['#ffe3a6', '#e6b25a', '#a46e24'], GDL = ['#fff6e2', '#f7deb0', '#cfa56c'];
  const MSK = ['#f4cfae', '#d9a27a', '#a36a44'], MHAIR = ['#5a463b', '#33261e', '#160e09'], BLUE = ['#a8d4ff', '#3f86c9', '#1d4f80'];
  const GREYP = ['#9aa3ad', '#5d6670', '#33393f'], WHITE = ['#ffffff', '#eef1f5', '#c3cad4'];
  const mix = (a, b, u) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; };
  const FLOOR = 1160;
  function path(t, K) { let x = K[0][2], dist = 0, mov = false; for (const [a, b, x0, x1] of K) { if (t >= a) { const u = cl((t - a) / (b - a)), e = E.io(u); x = lerp(x0, x1, e); dist += Math.abs(x1 - x0) * e; if (u > 0 && u < 1) mov = true; } } return [x, mov, dist]; }
  const face = (t, L) => { let f = L[0][1]; for (const [a, v] of L) if (t >= a) f = v; return f; };
  function txt(s, x, y, size, col = INK, al = 'center') { X.font = `800 ${size}px 'Inter Tight', sans-serif`; X.textAlign = al; X.textBaseline = 'middle'; X.fillStyle = col; X.fillText(s, x, y); }

  // ---------- mundo: casa | quintal | rua | escritório ----------
  function world(t, S) {
    const dk = S.dusk;
    // céu de fora (atrás de tudo)
    const sg = X.createLinearGradient(0, -300, 0, 1060); sg.addColorStop(0, mix('#8fd0f7', '#f7a05a', dk)); sg.addColorStop(1, mix('#e4f5ff', '#ffd9a0', dk));
    X.fillStyle = sg; X.fillRect(760, -500, 1800, 1560);
    if (dk > 0) { const sun = X.createRadialGradient(1700, 700, 0, 1700, 700, 260); sun.addColorStop(0, `rgba(255,220,140,${dk})`); sun.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = sun; X.fillRect(1440, 440, 520, 520); }
    // nuvens
    [[1100, 320, 1], [1800, 240, .8], [2200, 380, .9]].forEach(([x, y, s], i) => { const xx = x + ((t * 12 + i * 200) % 300) - 150; X.save(); X.translate(xx, y); X.scale(s, s); X.fillStyle = mix('#ffffff', '#ffe2c4', dk); X.beginPath(); X.arc(-40, 0, 36, 0, TAU); X.arc(0, -14, 48, 0, TAU); X.arc(44, 0, 34, 0, TAU); X.fill(); X.restore(); });
    // casa (interior)
    let g = X.createLinearGradient(0, 0, 0, 1060); g.addColorStop(0, '#fbe9d2'); g.addColorStop(1, '#eccfa6');
    X.fillStyle = g; X.fillRect(-600, -500, 1360, 1560);
    for (let x = -600; x < 760; x += 84) { X.fillStyle = 'rgba(214,160,100,.15)'; X.fillRect(x, -500, 34, 1560); X.fillStyle = 'rgba(255,255,255,.4)'; X.fillRect(x + 52, -500, 4, 1560); }
    // janela da sala (luz muda ao longo do dia)
    surf(rr(60, 280, 260, 340, 16), 60, 280, 260, 340, WOOD, { spec: false });
    X.save(); X.beginPath(); X.roundRect(80, 300, 220, 300, 6); X.clip();
    const wg = X.createLinearGradient(0, 300, 0, 600); wg.addColorStop(0, mix('#8fd0f7', '#f78a4a', S.light)); wg.addColorStop(1, mix('#e4f5ff', '#ffd08a', S.light)); X.fillStyle = wg; X.fillRect(80, 300, 220, 300);
    X.fillStyle = mix('#7cc47a', '#8a9a50', S.light); X.beginPath(); X.arc(140, 600, 70, 0, TAU); X.arc(260, 610, 60, 0, TAU); X.fill();
    if (S.bus > 0 && S.bus < 1) { const bx = lerp(340, 20, S.bus); surf(rr(bx - 80, 500, 160, 70, 14), bx - 80, 500, 160, 70, ['#ffe58f', '#f2b93b', '#b07a12'], { hatch: false, lw: .7 }); X.fillStyle = '#bfe6ff'; for (let k = 0; k < 3; k++) X.fillRect(bx - 66 + k * 46, 512, 34, 24); }
    X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = 6; X.beginPath(); X.moveTo(100, 420); X.quadraticCurveTo(110, 340, 160, 310); X.stroke();
    X.restore();
    surf(rr(182, 300, 14, 300, 5), 182, 300, 14, 300, WOOD, { hatch: false, spec: false, lw: .7 });
    surf(rr(40, 612, 300, 28, 10), 40, 612, 300, 28, WOOD, { hatch: false });
    // feixe de luz da janela
    X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = mix('#3a2a10', '#4a2410', S.light).replace('rgb', 'rgba').replace(')', `,${.5 + .1 * Math.sin(t)})`); X.beginPath(); X.moveTo(90, 300); X.lineTo(300, 300); X.lineTo(640, 1160); X.lineTo(320, 1160); X.closePath(); X.fill(); X.restore();
    // relógio de parede
    clock(t, 420, 360, 70, S.clockH);
    // calendário
    calendar(t, 560, 300);
    // piso de madeira da casa
    const fg = X.createLinearGradient(0, 1060, 0, 2100); fg.addColorStop(0, '#d09358'); fg.addColorStop(1, '#6e4122');
    X.fillStyle = fg; X.fillRect(-600, 1060, 1360, 1300);
    X.strokeStyle = 'rgba(70,38,16,.45)'; X.lineWidth = 3; let y = 1060;
    for (let k = 0; k < 14; k++) { y += 46 + k * 9; X.beginPath(); X.moveTo(-600, y); X.lineTo(760, y); X.stroke(); for (let j = 0; j < 4; j++) { const x = -500 + ((j * 389 + k * 233) % 1250); X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - 46 - k * 9); X.stroke(); } }
    surf(rr(-600, 1036, 1360, 34, 4), -600, 1036, 1360, 34, ['#fffaf0', '#efe4d2', '#c9b89c'], { spec: false, hatch: false });
    // cama do cachorro
    shadow(250, 1176, 170, 20, .3);
    surf(ell(250, 1160, 160, 46), 90, 1114, 320, 92, ['#bfe7df', '#6fb8a8', '#3a7d70']);
    surf(ell(250, 1150, 120, 26), 130, 1124, 240, 52, ['#e8f7f3', '#c9e9e1', '#8fc4b6'], { hatch: false, spec: false });
    // quintal: grama
    const gg = X.createLinearGradient(0, 1060, 0, 2100); gg.addColorStop(0, '#8fd07a'); gg.addColorStop(1, '#3f7a3a');
    X.fillStyle = gg; X.fillRect(760, 1060, 760, 1300);
    for (let k = 0; k < 60; k++) { const x = 770 + rnd(k * 2.1) * 740, yy = 1070 + rnd(k * 5.3) * 500; line([x, yy, x - 4, yy - 16 - Math.sin(t * 2 + k) * 3], 3, 'rgba(40,100,40,.5)'); }
    // rua + calçada
    X.fillStyle = '#d6d0c4'; X.fillRect(1520, 1060, 900, 60);
    const rg = X.createLinearGradient(0, 1120, 0, 2100); rg.addColorStop(0, '#6c727a'); rg.addColorStop(1, '#3a3f45'); X.fillStyle = rg; X.fillRect(1520, 1120, 900, 1300);
    X.fillStyle = '#f2e6b8'; for (let x = 1540; x < 2420; x += 120) X.fillRect(x, 1240, 70, 12);
    // cerca + portão
    for (let x = 780; x < 1520; x += 46) { if (x > 1330 && x < 1500) continue; surf(() => { X.moveTo(x, 1070); X.lineTo(x, 900); X.lineTo(x + 16, 880); X.lineTo(x + 32, 900); X.lineTo(x + 32, 1070); X.closePath(); }, x, 880, 32, 190, WHITE, { hatch: false, spec: false, lw: .7 }); }
    surf(rr(760, 940, 760, 16, 6), 760, 940, 760, 16, WHITE, { hatch: false, spec: false, lw: .7 });
    gate(t, 1340, S.gate);
    // porta de casa
    door(760, 600, 170, 460, S.door);
    // escritório (bem à direita)
    office(t, S);
  }
  function clock(t, x, y, r, h) {
    shadow(x + 6, y + 10, r + 6, r + 6, .2);
    surf(ell(x, y, r, r), x - r, y - r, r * 2, r * 2, ['#ffffff', '#f3efe6', '#c9bfa8'], { hatch: false, lw: 1.1 });
    X.save(); X.translate(x, y);
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line([Math.sin(a) * r * .78, -Math.cos(a) * r * .78, Math.sin(a) * r * .9, -Math.cos(a) * r * .9], k % 3 ? 3 : 6, INK); }
    const ha = h / 12 * TAU, ma = (h % 1) * TAU;
    line([0, 0, Math.sin(ha) * r * .5, -Math.cos(ha) * r * .5], 8, INK); line([0, 0, Math.sin(ma) * r * .74, -Math.cos(ma) * r * .74], 5, '#e0453a');
    surf(ell(0, 0, 7, 7), -7, -7, 14, 14, GOLD, { hatch: false, rim: false, lw: .5 });
    X.restore();
  }
  function calendar(t, x, y) {
    X.save(); X.translate(x, y); X.rotate(.03);
    surf(rr(0, 0, 170, 190, 14), 0, 0, 170, 190, ['#ffffff', '#f7f4ee', '#cfc6b6'], { hatch: false });
    surf(() => { X.moveTo(0, 14); X.arcTo(0, 0, 14, 0, 14); X.lineTo(156, 0); X.arcTo(170, 0, 170, 14, 14); X.lineTo(170, 46); X.lineTo(0, 46); X.closePath(); }, 0, 0, 170, 46, RED, { hatch: false, spec: false, lw: .8 });
    for (let k = 0; k < 10; k++) { const cx = 22 + (k % 5) * 31, cy = 76 + Math.floor(k / 5) * 52; X.fillStyle = 'rgba(30,22,18,.12)'; X.beginPath(); X.roundRect(cx - 12, cy - 14, 24, 28, 5); X.fill(); const c = E.back(p(t, T.aprender - .1 + k * .1, .3)); if (c > 0) { X.save(); X.translate(cx, cy); X.scale(c, c); line([-9, 0, -3, 7, 10, -9], 5, '#2f9a4a'); X.restore(); } }
    X.restore();
  }
  function gate(t, x, o) {
    const w = 160, h = 190, pw = w * (1 - .8 * E.io(o));
    surf(rr(x - 10, 860, 16, 210, 5), x - 10, 860, 16, 210, ['#888', '#555', '#2a2a2a'], { hatch: false, spec: false, lw: .7 }); surf(rr(x + w - 6, 860, 16, 210, 5), x + w - 6, 860, 16, 210, ['#888', '#555', '#2a2a2a'], { hatch: false, spec: false, lw: .7 });
    X.save(); X.lineWidth = 6; X.strokeStyle = '#3a3f45'; X.lineCap = 'round';
    X.beginPath(); X.rect(x + 6, 880, pw, 180); X.stroke(); for (let k = 1; k < 6; k++) { X.beginPath(); X.moveTo(x + 6 + pw * k / 6, 880); X.lineTo(x + 6 + pw * k / 6, 1060); X.stroke(); }
    X.restore();
    if (o < .1) { surf(rr(x + pw - 14, 950, 28, 30, 6), x + pw - 14, 950, 28, 30, GOLD, { hatch: false, lw: .6 }); X.lineWidth = 5; X.strokeStyle = '#b07d12'; X.beginPath(); X.arc(x + pw, 950, 10, Math.PI, TAU); X.stroke(); }
  }
  function door(x, y, w, h, o) {
    surf(rr(x - 14, y - 16, w + 28, h + 16, 8), x - 14, y - 16, w + 28, h + 16, ['#fffaf0', '#efe4d2', '#c9b89c'], { spec: false, hatch: false });
    X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip(); const g = X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#bfe6ff'); g.addColorStop(.62, '#e8f7ff'); g.addColorStop(.62, '#8fd07a'); g.addColorStop(1, '#4f9e57'); X.fillStyle = g; X.fillRect(x, y, w, h); X.restore();
    const pw = w * (1 - .82 * E.io(o));
    surf(rr(x, y, pw, h, 6), x, y, Math.max(pw, 30), h, ['#ffb59a', '#e0663f', '#9e3a1c'], { spec: o < .5 });
    if (pw > 60) { X.save(); X.lineWidth = LW * .7; X.strokeStyle = 'rgba(30,22,18,.5)'; X.beginPath(); X.roundRect(x + pw * .15, y + 40, pw * .7, 150, 8); X.roundRect(x + pw * .15, y + 240, pw * .7, 180, 8); X.stroke(); X.restore(); surf(ell(x + pw - 24, y + h * .52, 10, 10), x + pw - 34, y + h * .52 - 10, 20, 20, GOLD, { hatch: false, rim: false, lw: .6 }); }
  }
  function office(t, S) {
    const x0 = 2500;
    let g = X.createLinearGradient(0, -300, 0, 1060); g.addColorStop(0, '#dfe9f2'); g.addColorStop(1, '#b9cadb');
    X.fillStyle = g; X.fillRect(x0 - 40, -500, 1500, 1560);
    surf(rr(x0 - 60, -500, 40, 1560, 6), x0 - 60, -500, 40, 1560, ['#fffaf0', '#efe4d2', '#c9b89c'], { hatch: false, spec: false });
    // janelão com prédios
    surf(rr(x0 + 520, 260, 420, 420, 16), x0 + 520, 260, 420, 420, ['#cfd6de', '#8f9aa6', '#5a6470'], { spec: false });
    X.save(); X.beginPath(); X.roundRect(x0 + 540, 280, 380, 380, 6); X.clip();
    const sk = X.createLinearGradient(0, 280, 0, 660); sk.addColorStop(0, '#8fd0f7'); sk.addColorStop(1, '#e4f5ff'); X.fillStyle = sk; X.fillRect(x0 + 540, 280, 380, 380);
    [[30, 300, 90], [130, 220, 80], [220, 340, 100], [320, 260, 70]].forEach(([bx, bh, bw], i) => { X.fillStyle = ['#5f7d99', '#4a6a88', '#6f8faa', '#55738f'][i]; X.fillRect(x0 + 540 + bx, 660 - bh, bw, bh); X.fillStyle = 'rgba(255,240,180,.8)'; for (let r = 0; r < bh / 34 - 1; r++) for (let c = 0; c < 3; c++) if (rnd(i * 31 + r * 7 + c) > .4) X.fillRect(x0 + 552 + bx + c * (bw / 3.2), 680 - bh + r * 34, 12, 16); });
    X.restore();
    surf(rr(x0 + 724, 280, 12, 380, 4), x0 + 724, 280, 12, 380, ['#cfd6de', '#8f9aa6', '#5a6470'], { hatch: false, spec: false, lw: .6 });
    clock(t, x0 + 260, 360, 60, S.officeH);
    const fg = X.createLinearGradient(0, 1060, 0, 2100); fg.addColorStop(0, '#9aa8b6'); fg.addColorStop(1, '#4c5866'); X.fillStyle = fg; X.fillRect(x0 - 40, 1060, 1500, 1300);
    surf(rr(x0 - 40, 1036, 1500, 34, 4), x0 - 40, 1036, 1500, 34, ['#fffaf0', '#efe4d2', '#c9b89c'], { spec: false, hatch: false });
    // mesa + monitor
    shadow(x0 + 420, 1166, 260, 18, .3);
    surf(rr(x0 + 200, 820, 460, 34, 10), x0 + 200, 820, 460, 34, WOOD, { spec: false });
    [[x0 + 220], [x0 + 616]].forEach(([lx]) => surf(rr(lx, 854, 24, 306, 8), lx, 854, 24, 306, ['#888', '#555', '#2a2a2a'], { hatch: false, spec: false, lw: .7 }));
    surf(rr(x0 + 380, 600, 240, 160, 14), x0 + 380, 600, 240, 160, ['#555', '#2a2a2a', '#111'], { hatch: false });
    X.fillStyle = '#9fd8ff'; X.fillRect(x0 + 394, 614, 212, 132);
    for (let k = 0; k < 5; k++) { const w = 60 + ((k * 37 + Math.floor(t * 6)) % 100); X.fillStyle = 'rgba(30,60,100,.5)'; X.fillRect(x0 + 408, 628 + k * 22, w, 10); }
    surf(rr(x0 + 490, 760, 20, 60, 4), x0 + 490, 760, 20, 60, ['#888', '#555', '#2a2a2a'], { hatch: false, spec: false, lw: .6 });
    surf(() => { X.moveTo(x0 + 250, 820); X.lineTo(x0 + 300, 820); X.lineTo(x0 + 296, 770); X.lineTo(x0 + 254, 770); X.closePath(); }, x0 + 250, 770, 50, 50, ['#ffffff', '#eef1f5', '#c3cad4'], { hatch: false, lw: .7 });
    for (let k = 0; k < 2; k++) { const u = (t * .5 + k / 2) % 1; X.save(); X.globalAlpha = .5 * Math.sin(u * Math.PI); line([x0 + 270 + k * 10, 760 - u * 60, x0 + 276 + k * 10 + Math.sin(u * 8) * 6, 730 - u * 60], 4, '#fff'); X.restore(); }
  }

  // ---------- rapaz (perfil) ----------
  function man(t, x, P) {
    if (P.alpha <= 0) return;
    X.save(); X.globalAlpha = P.alpha; X.translate(x, FLOOR); X.scale(P.f, 1);
    shadow(0, 4, 90, 14, .3);
    const ph = P.ph, a = Math.sin(ph) * .42 * P.walk, bob = -Math.abs(Math.cos(ph)) * 8 * P.walk;
    X.translate(0, bob);
    const leg = (s, dark) => { const aa = a * s; limb([0, -250], [Math.sin(aa) * 120 + 8, -130], [Math.sin(aa) * 230, -22], 48, dark ? ['#7a838d', '#454d56', '#24292e'] : GREYP); surf(ell(Math.sin(aa) * 230 + 20, -12, 38, 15), Math.sin(aa) * 230 - 18, -27, 76, 30, ['#8a5a3a', '#5a3422', '#2e190e'], { hatch: false }); };
    leg(-1, true);
    limb([-4, -450], [-10, -370], [Math.sin(a) * 90 + P.type * 120, -290 - P.type * 60], 36, ['#7fb0de', '#2f6aa0', '#173f66']);
    X.save(); X.translate(0, -250);
    surf(rr(-66, -232, 132, 250, 40), -66, -232, 132, 250, BLUE);
    X.save(); X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 3; X.beginPath(); X.moveTo(30, -224); X.lineTo(30, 10); X.stroke(); [-180, -120, -60].forEach(yy => { X.fillStyle = '#fff'; X.beginPath(); X.arc(38, yy, 4, 0, TAU); X.fill(); }); X.restore();
    surf(() => { X.moveTo(-10, -232); X.lineTo(30, -232); X.lineTo(44, -206); X.lineTo(14, -214); X.closePath(); }, -10, -232, 54, 26, WHITE, { hatch: false, spec: false, lw: .7 });
    X.save(); X.translate(4, -296); X.rotate(P.headR);
    surf(rr(-15, 18, 30, 44, 10), -15, 18, 30, 44, MSK, { hatch: false, spec: false });
    surf(ell(0, -10, 58, 66), -58, -76, 116, 132, MSK, { specA: .3 });
    surf(() => { X.moveTo(52, -20); X.quadraticCurveTo(78, -4, 54, 8); X.closePath(); }, 50, -20, 28, 28, MSK, { hatch: false, spec: false, rim: false, lw: .8 });
    surf(ell(-12, -8, 12, 17), -24, -25, 24, 34, MSK, { hatch: false, spec: false });
    // barba
    surf(() => { X.moveTo(-30, -2); X.quadraticCurveTo(-30, 52, 18, 54); X.quadraticCurveTo(52, 50, 58, 14); X.quadraticCurveTo(44, 26, 30, 22); X.quadraticCurveTo(8, 20, -6, 0); X.closePath(); }, -30, -2, 88, 56, MHAIR, { hatch: false, specA: .2 });
    X.save(); X.translate(30, -20); X.scale(1, Math.max(.08, 1 - P.blink)); X.fillStyle = '#1e120b'; X.beginPath(); X.ellipse(0, 0, 7, 9, 0, 0, TAU); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(-2, -3, 2.6, 0, TAU); X.fill(); X.restore();
    line([18, -40, 44, -40 - 4 * P.smile], 6, MHAIR[2]);
    X.beginPath(); X.moveTo(32, 30); X.quadraticCurveTo(44, 34 + 8 * P.smile, 54, 26); X.lineWidth = 4; X.strokeStyle = '#f4cfae'; X.lineCap = 'round'; X.stroke();
    surf(() => { X.moveTo(-60, 0); X.quadraticCurveTo(-70, -84, 4, -84); X.quadraticCurveTo(62, -82, 58, -40); X.quadraticCurveTo(30, -56, 10, -50); X.quadraticCurveTo(-20, -44, -34, -10); X.quadraticCurveTo(-46, 10, -60, 0); X.closePath(); }, -70, -84, 132, 94, MHAIR, { hatch: false });
    X.restore();
    X.restore();
    leg(1, false);
    limb([4, -450], [20, -370], [Math.sin(-a) * 90 + 10 + P.type * 140, -290 - P.type * 40 + Math.sin(t * 18) * 6 * P.type], 36, BLUE);
    surf(ell(Math.sin(-a) * 90 + 10 + P.type * 140, -290 - P.type * 40, 18, 16), Math.sin(-a) * 90 - 8 + P.type * 140, -306 - P.type * 40, 36, 32, MSK, { hatch: false });
    X.restore();
  }

  // ---------- golden (perfil, olhando pra direita) ----------
  function golden(t, x, P) {
    X.save(); X.translate(x, FLOOR + 12); X.scale(P.f, 1);
    shadow(0, 2, 150 * (1 - .3 * P.air), 18, .32 * (1 - .5 * P.air));
    X.translate(0, -P.air * 110);
    X.rotate(P.spin);
    const ph = P.ph, sw = Math.sin(ph) * .55 * P.walk, lie = E.io(P.lie), sit = E.io(P.sit) * (1 - lie), legH = 96 * (1 - lie * .85);
    const legs = [[-80, -1, true], [90, 1, true], [-60, 1, false], [110, -1, false]];
    legs.forEach(([lx, s, back]) => { if (!back) return; X.save(); X.translate(lx, -legH); X.rotate(sw * s); surf(rr(-14, 0, 28, legH, 14), -14, 0, 28, legH, ['#d9a04a', '#a8722a', '#6e4614'], { hatch: false, spec: false }); X.restore(); });
    X.save(); X.translate(-100, -legH); X.rotate(-sit * .45); X.translate(100, legH);
    // rabo felpudo
    X.save(); X.translate(-128, -legH - 50); X.rotate(-.6 + Math.sin(t * P.wagF) * P.wag);
    for (let k = 0; k < 5; k++) { X.save(); X.rotate(-.3 + k * .15); surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-60, -20 - k * 4, -100 + k * 6, -70); X.quadraticCurveTo(-60, -10, 0, 12); X.closePath(); }, -100, -74, 100, 86, k % 2 ? GD : GDL, { hatch: false, spec: false, lw: .7 }); X.restore(); }
    X.restore();
    surf(ell(0, -legH - 46, 126, 56), -126, -legH - 102, 252, 112, GD, { specA: .45 });
    X.save(); X.strokeStyle = 'rgba(120,70,20,.35)'; X.lineWidth = 3; for (let k = 0; k < 7; k++) { X.beginPath(); X.moveTo(-90 + k * 28, -legH - 20); X.quadraticCurveTo(-84 + k * 28, -legH - 4, -94 + k * 28, -legH + 4); X.stroke(); } X.restore();
    X.restore();
    legs.forEach(([lx, s, back]) => { if (back) return; X.save(); X.translate(lx, -legH); X.rotate(sw * s); surf(rr(-15, 0, 30, legH, 15), -15, 0, 30, legH, GD, { hatch: false, spec: false }); surf(ell(8, legH - 2, 22, 10), -14, legH - 12, 44, 20, GDL, { hatch: false, spec: false, lw: .7 }); X.restore(); });
    // peito felpudo
    surf(() => X.ellipse(96, -legH - 30, 44, 56, .3, 0, TAU), 52, -legH - 86, 88, 112, GDL, { hatch: false, line: false });
    // coleira
    X.save(); X.translate(122, -legH - 84 + lie * 30); X.rotate(.45); surf(rr(-14, -34, 28, 68, 12), -14, -34, 28, 68, RED, { hatch: false }); surf(ell(20, 4, 11, 11), 9, -7, 22, 22, GOLD, { hatch: false, specA: .9, lw: .6 }); X.restore();
    // cabeça
    X.save(); X.translate(150, -legH - 130 + lie * 60 - sit * 40); X.rotate(P.headR + lie * .1 + Math.sin(t * 1.5) * .02);
    surf(ell(0, 0, 62, 56), -62, -56, 124, 112, GD, { specA: .4 });
    surf(() => { X.moveTo(24, -20); X.quadraticCurveTo(104, -10, 108, 18); X.quadraticCurveTo(100, 44 + P.mouth * 14, 30, 38); X.closePath(); }, 24, -20, 84, 64, GDL, { hatch: false });
    if (P.mouth > 0 || P.happy > 0) { const o = Math.max(P.mouth, P.happy * .6); X.fillStyle = '#7a2a2a'; X.beginPath(); X.moveTo(44, 32); X.quadraticCurveTo(80, 38 + o * 20, 102, 24); X.lineTo(98, 22); X.quadraticCurveTo(70, 30, 44, 30); X.fill(); }
    surf(ell(106, 10, 13, 11), 93, -1, 26, 22, ['#6a5048', '#2a1c16', '#0c0806'], { hatch: false, rim: false, specA: .8, lw: .6 });
    if (P.happy > 0) { X.save(); X.translate(72, 44); X.scale(P.happy, P.happy); surf(() => { X.moveTo(-12, -2); X.lineTo(12, -2); X.quadraticCurveTo(14, 30, 0, 30); X.quadraticCurveTo(-14, 30, -12, -2); }, -14, -2, 28, 32, ['#ffb0b8', '#f0707e', '#c0404e'], { hatch: false, lw: .5 }); X.restore(); }
    const closed = Math.max(P.blink, P.sleep);
    X.save(); X.translate(20, -14); if (closed > .6) { X.lineWidth = 4; X.strokeStyle = INK; X.beginPath(); X.arc(0, -2, 10, .2, Math.PI - .2); X.stroke(); } else { X.scale(1, Math.max(.08, 1 - closed)); X.fillStyle = '#2a170c'; X.beginPath(); X.arc(0, 0, 12, 0, TAU); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(-4, -4, 4.5, 0, TAU); X.fill(); X.beginPath(); X.arc(4, 4, 2, 0, TAU); X.fill(); } X.restore();
    line([6, -36, 30, -38], 4, GD[2]);
    X.save(); X.translate(-16, -34); X.rotate(.25 - P.perk * .5 + Math.sin(t * 2.4 + P.walk * ph) * .1);
    surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-50, 4, -46, 70); X.quadraticCurveTo(-28, 96, 0, 76); X.quadraticCurveTo(16, 30, 0, 0); X.closePath(); }, -50, 0, 66, 96, ['#e8b05a', '#bf8030', '#7a4c14']);
    X.restore();
    X.restore();
    X.restore();
  }

  // ---------- efeitos ----------
  function badge(t, x, y, t0, t1, kind) {
    const s = E.back(p(t, t0 - .1, .45)) * (1 - E.i(p(t, t1, .35))); if (s <= 0) return;
    X.save(); X.translate(x, y + Math.sin(t * 2 + x) * 4); X.scale(s, s);
    shadow(0, 56, 42, 8, .25);
    surf(ell(0, 0, 50, 50), -50, -50, 100, 100, ['#ffffff', '#eef6fb', '#b9cfde'], { hatch: false });
    X.lineWidth = 5; X.strokeStyle = INK; X.lineCap = 'round'; X.lineJoin = 'round';
    if (kind === 'sol') { surf(ell(0, 0, 18, 18), -18, -18, 36, 36, ['#fff3a0', '#ffd24a', '#e09a12'], { hatch: false, lw: .7 }); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + t; line([Math.cos(a) * 24, Math.sin(a) * 24, Math.cos(a) * 32, Math.sin(a) * 32], 4, '#e09a12'); } }
    if (kind === 'som') { X.fillStyle = INK; X.beginPath(); X.ellipse(-12, 14, 9, 7, -.3, 0, TAU); X.fill(); X.beginPath(); X.moveTo(-4, 12); X.lineTo(-4, -22); X.lineTo(16, -14); X.stroke(); }
    if (kind === 'onibus') { surf(rr(-28, -18, 56, 34, 8), -28, -18, 56, 34, ['#ffe58f', '#f2b93b', '#b07a12'], { hatch: false, lw: .7 }); X.fillStyle = '#bfe6ff'; X.fillRect(-22, -12, 18, 12); X.fillRect(2, -12, 18, 12); X.fillStyle = INK; X.beginPath(); X.arc(-14, 18, 6, 0, TAU); X.arc(14, 18, 6, 0, TAU); X.fill(); }
    if (kind === 'carro') { surf(() => { X.moveTo(-30, 10); X.lineTo(-26, -6); X.lineTo(-12, -18); X.lineTo(12, -18); X.lineTo(24, -6); X.lineTo(30, 10); X.closePath(); }, -30, -18, 60, 28, RED, { hatch: false, lw: .7 }); X.fillStyle = INK; X.beginPath(); X.arc(-16, 12, 7, 0, TAU); X.arc(16, 12, 7, 0, TAU); X.fill(); }
    if (kind === 'passo') { X.fillStyle = INK; X.beginPath(); X.ellipse(-8, 6, 9, 16, -.2, 0, TAU); X.ellipse(12, -10, 8, 14, .2, 0, TAU); X.fill(); }
    if (kind === 'chave') { X.beginPath(); X.arc(-12, 0, 12, 0, TAU); X.stroke(); X.beginPath(); X.moveTo(0, 0); X.lineTo(28, 0); X.moveTo(20, 0); X.lineTo(20, 10); X.stroke(); }
    X.restore();
  }
  function bang(t, x, y, t0, t1) { const s = E.back(p(t, t0 - .1, .4)) * (1 - E.i(p(t, t1, .3))); if (s <= 0) return; X.save(); X.translate(x, y + Math.sin(t * 6) * 4); X.scale(s, s); const g = X.createRadialGradient(0, 0, 0, 0, 0, 120); g.addColorStop(0, 'rgba(255,220,110,.6)'); g.addColorStop(1, 'rgba(255,220,110,0)'); X.fillStyle = g; X.fillRect(-120, -120, 240, 240); surf(rr(-14, -60, 28, 80, 14), -14, -60, 28, 80, GOLD, { hatch: false, specA: .9 }); surf(ell(0, 46, 15, 15), -15, 31, 30, 30, GOLD, { hatch: false, specA: .9 }); X.restore(); for (let k = 0; k < 6; k++) { const u = p(t, t0 + k * .05, .7); sparkle(x + Math.cos(k * 1.05) * (70 + 70 * u), y + Math.sin(k * 1.05) * (70 + 70 * u), .8 * Math.sin(u * Math.PI), 1); } }
  function waves(t, x, y, t0, t1, dir, col = '#ffffff') { if (t < t0 || t > t1) return; for (let k = 0; k < 4; k++) { const u = ((t - t0) * 1.2 + k / 4) % 1; X.save(); X.globalAlpha = Math.sin(u * Math.PI) * Math.min(1, (t1 - t) * 3); X.lineWidth = 7; X.strokeStyle = col; X.lineCap = 'round'; X.beginPath(); X.arc(x + dir * 260 * (1 - u), y, 30 + 60 * (1 - u), dir > 0 ? Math.PI * .7 : -Math.PI * .3, dir > 0 ? Math.PI * 1.3 : Math.PI * .3); X.stroke(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke(); X.restore(); } }
  function meter(t, x, y) { const s = E.back(p(t, T.audicao - .1, .4)) * (1 - E.i(p(t, T.como - .1, .3))); if (s <= 0) return; const lvl = E.o(p(t, T.extremamente - .1, .9)); X.save(); X.translate(x, y); X.scale(s, s); surf(rr(-50, -150, 100, 300, 24), -50, -150, 100, 300, ['#ffffff', '#eef3f8', '#b8c6d6'], { hatch: false }); for (let k = 0; k < 8; k++) { const on = k / 8 < lvl * (.92 + .08 * Math.sin(t * 20)); X.fillStyle = on ? ['#45b84f', '#45b84f', '#7fd08a', '#f2c33d', '#f2c33d', '#f0954a', '#e0453a', '#e0453a'][k] : 'rgba(30,22,18,.12)'; X.beginPath(); X.roundRect(-32, 118 - k * 34, 64, 26, 8); X.fill(); } X.restore(); }
  function car(t) { const u = p(t, T.motor - .5, 1.2); if (u <= 0) return; const x = lerp(2500, 1760, E.o(u)), bob = Math.sin(t * 20) * 2 * (1 - u); X.save(); X.translate(x, 1186 + bob); shadow(0, 30, 150, 16, .35); surf(() => { X.moveTo(-150, 10); X.lineTo(-140, -50); X.lineTo(-80, -60); X.lineTo(-40, -110); X.lineTo(60, -110); X.lineTo(110, -56); X.lineTo(150, -46); X.lineTo(156, 10); X.closePath(); }, -156, -110, 312, 120, RED); surf(() => { X.moveTo(-30, -60); X.lineTo(-6, -98); X.lineTo(50, -98); X.lineTo(86, -60); X.closePath(); }, -30, -98, 116, 38, GLASS, { hatch: false, lw: .7 }); [-90, 96].forEach(wx => { X.save(); X.translate(wx, 10); X.rotate(-t * 10 * (1 - u)); surf(ell(0, 0, 32, 32), -32, -32, 64, 64, ['#555', '#222', '#000'], { hatch: false, rim: false, lw: .8 }); surf(ell(0, 0, 14, 14), -14, -14, 28, 28, ['#eee', '#aaa', '#666'], { hatch: false, rim: false, lw: .6 }); line([0, -12, 0, 12], 3, '#555'); X.restore(); }); surf(ell(150, -26, 10, 8), 140, -34, 20, 16, ['#fff9d0', '#ffe066', '#e0a012'], { hatch: false, rim: false, lw: .6 }); X.restore(); if (u >= 1 && t < T.mas) waves(t, 1700, 1130, T.motor + .7, T.barulho, -1, '#ffe8a0'); }
  function steps(t) { const pts = [[1700, 1110], [1620, 1080], [1540, 1110], [1460, 1080]]; pts.forEach(([x, y], k) => { const t0 = T.barulho - .1 + k * .2, u = p(t, t0, .2); if (u <= 0) return; const a = 1 - p(t, T.mas, .4); X.save(); X.globalAlpha = a; X.translate(x, y); X.scale(lerp(1.5, 1, u), lerp(1.5, 1, u) * .5); surf(() => X.ellipse(0, 0, 16, 30, 0, 0, TAU), -16, -30, 32, 60, ['#8a5a3a', '#5a3422', '#2e190e'], { hatch: false, lw: .7 }); X.restore(); ring(t, x, y - 10, t0, 10, 60, '#ffffff'); }); }
  function ring(t, x, y, t0, r0, r1, col) { const u = p(t, t0, .7); if (u <= 0 || u >= 1) return; X.save(); X.globalAlpha = 1 - u; X.lineWidth = 8 * (1 - u) + 2; X.strokeStyle = col; X.beginPath(); X.arc(x, y, lerp(r0, r1, E.o(u)), 0, TAU); X.stroke(); X.restore(); }
  function scent(t) { const a = E.o(p(t, T.cheiro - .3, .8)) * (1 - E.i(p(t, T.agora - .2, .5))); if (a <= 0) return; const fade = 1 - .75 * E.io(p(t, T.intensidade, 3.2)); for (let k = 0; k < 6; k++) { X.save(); X.globalAlpha = a * fade * .65; X.beginPath(); for (let s = 0; s < 40; s++) { const x = 80 + s * 16, y = 760 + k * 60 + Math.sin(s * .4 + t * 2 + k) * 24; s ? X.lineTo(x, y) : X.moveTo(x, y); } X.lineWidth = 16; X.strokeStyle = ['#a8e6c8', '#c9f0a0', '#9fd8ff'][k % 3]; X.lineCap = 'round'; X.stroke(); X.restore(); } }
  function hourglass(t, x, y) { const s = E.back(p(t, T.especie - .1, .45)) * (1 - E.i(p(t, T.agora - .2, .35))); if (s <= 0) return; const sand = E.io(p(t, T.relogio - .2, 3)); X.save(); X.translate(x, y); X.scale(s, s); X.rotate(Math.sin(t * 1.4) * .04); surf(rr(-70, -120, 140, 20, 8), -70, -120, 140, 20, WOOD, { hatch: false, spec: false }); surf(rr(-70, 100, 140, 20, 8), -70, 100, 140, 20, WOOD, { hatch: false, spec: false }); const gp = () => { X.moveTo(-54, -100); X.lineTo(54, -100); X.quadraticCurveTo(54, -30, 8, 0); X.quadraticCurveTo(54, 30, 54, 100); X.lineTo(-54, 100); X.quadraticCurveTo(-54, 30, -8, 0); X.quadraticCurveTo(-54, -30, -54, -100); X.closePath(); }; X.save(); X.beginPath(); gp(); X.clip(); X.fillStyle = 'rgba(200,235,255,.45)'; X.fillRect(-60, -100, 120, 200); X.fillStyle = '#a8e6c8'; const top = lerp(60, 0, sand), bot = lerp(0, 60, sand); X.fillRect(-60, -top - 4, 120, top); X.fillRect(-60, 100 - bot, 120, bot); if (sand > 0 && sand < 1) X.fillRect(-3, -4, 6, 104); X.restore(); X.beginPath(); gp(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke(); X.save(); X.globalAlpha = .7; line([-38, -80, -30, -30], 6, '#fff'); X.restore(); X.restore(); }
  function stamp(t) { const t0 = T.comprovado - .05, s = p(t, t0, .25); if (s <= 0) return; const out = 1 - E.i(p(t, T.agora - .1, .3)); if (out <= 0) return; X.save(); X.translate(540, 520); X.rotate(-.12); X.scale(lerp(1.6, 1, E.o(s)) * out, lerp(1.6, 1, E.o(s)) * out); X.globalAlpha = .92; X.lineWidth = 10; X.strokeStyle = '#d23a2e'; X.beginPath(); X.roundRect(-250, -70, 500, 140, 22); X.stroke(); X.lineWidth = 4; X.beginPath(); X.roundRect(-234, -54, 468, 108, 16); X.stroke(); txt('HIPÓTESE ?', 0, 4, 78, '#d23a2e'); X.restore(); }
  function papers(t) { const a = p(t, T.resolvendo - .1, .3) * (1 - p(t, T.seu - .2, .3)); if (a <= 0) return; for (let k = 0; k < 6; k++) { const u = (t * .6 + k / 6) % 1, x = 3090 + Math.sin(k * 2 + t) * 80, y = 760 - u * 400; X.save(); X.globalAlpha = a * Math.sin(u * Math.PI); X.translate(x, y); X.rotate(u * 6 + k); surf(rr(-30, -38, 60, 76, 4), -30, -38, 60, 76, ['#ffffff', '#f3f3f3', '#c9c9c9'], { hatch: false, rim: false, spec: false, lw: .6 }); for (let l = 0; l < 4; l++) line([-20, -24 + l * 14, 18, -24 + l * 14], 3, 'rgba(60,60,60,.4)'); X.restore(); } }
  function confetti(t, x, y, t0) { if (t < t0) return; for (let k = 0; k < 26; k++) { const u = p(t, t0 + rnd(k) * .3, 2.2); if (u <= 0 || u >= 1) continue; const a = rnd(k * 3.3) * Math.PI - Math.PI, v = 260 + rnd(k * 7.1) * 260, cx = x + Math.cos(a) * v * u, cy = y + Math.sin(a) * v * u + 420 * u * u; X.save(); X.globalAlpha = 1 - u * u; X.translate(cx, cy); X.rotate(u * 12 + k); X.fillStyle = ['#e0453a', '#f2c33d', '#45b84f', '#2f9ad6', '#f0954a'][k % 5]; X.fillRect(-8, -5, 16, 10); X.restore(); } }
  function heartsUp(t, t0, cx, cy, n = 8) { for (let k = 0; k < n; k++) { const s0 = t0 + k * .28, u = p(t, s0, 2.2); if (u <= 0 || u >= 1) continue; heart(cx + (k % 2 ? 1 : -1) * (20 + k * 14) + Math.sin(t * 3 + k) * 16, cy - 380 * E.o(u), (.7 + .15 * (k % 3)) * E.back(p(t, s0, .35)), 1 - p(u, .75, .25)); } }

  // ---------- camada de tela ----------
  function card(cx, cy, w, h, r, c) { X.fillStyle = 'rgba(20,10,0,.25)'; X.beginPath(); X.roundRect(cx - w / 2 + 8, cy - h / 2 + 10, w, h, r); X.fill(); surf(rr(cx - w / 2, cy - h / 2, w, h, r), cx - w / 2, cy - h / 2, w, h, c || ['#ffffff', '#f7f9fc', '#d2dbe6'], { hatch: false, specA: .4 }); }
  function faceIcon(x, y, r, big, dog) { surf(ell(x, y, r, r), x - r, y - r, r * 2, r * 2, dog ? GD : MSK, { hatch: false }); if (dog) { surf(ell(x - r * .85, y - r * .1, r * .3, r * .55, .3), x - r * 1.15, y - r * .65, r * .6, r * 1.1, ['#e8b05a', '#bf8030', '#7a4c14'], { hatch: false, spec: false, lw: .7 }); surf(ell(x + r * .85, y - r * .1, r * .3, r * .55, -.3), x + r * .55, y - r * .65, r * .6, r * 1.1, ['#e8b05a', '#bf8030', '#7a4c14'], { hatch: false, spec: false, lw: .7 }); } X.fillStyle = INK; X.beginPath(); X.arc(x - r * .32, y - r * .18, r * .1, 0, TAU); X.arc(x + r * .32, y - r * .18, r * .1, 0, TAU); X.fill(); X.beginPath(); if (big) { X.moveTo(x - r * .5, y + r * .15); X.quadraticCurveTo(x, y + r * .95, x + r * .5, y + r * .15); X.closePath(); X.fillStyle = '#7a2a2a'; X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke(); X.fillStyle = '#f0707e'; X.beginPath(); X.ellipse(x, y + r * .55, r * .2, r * .14, 0, 0, TAU); X.fill(); } else { X.moveTo(x - r * .25, y + r * .35); X.quadraticCurveTo(x, y + r * .45, x + r * .25, y + r * .35); X.lineWidth = 4; X.strokeStyle = INK; X.stroke(); } }
  function overlay(t) {
    // comparação: você × ele
    let s = E.back(p(t, T.paraVoce - .1, .45)) * (1 - E.i(p(t, T.agora2 - .2, .35)));
    if (s > 0) {
      X.save(); X.translate(540, 420); X.scale(s, s);
      card(-210, 0, 380, 300, 34); faceIcon(-210, -30, 70, false, false); txt('você', -210, 100, 42);
      const s2 = E.back(p(t, T.paraEle - .1, .45));
      if (s2 > 0) { X.save(); X.translate(210, 0); X.scale(s2, s2); card(0, 0, 380, 300, 34, ['#fff8e6', '#ffeeb8', '#e8cf7a']); faceIcon(0, -30, 80 + 6 * Math.sin(t * 6), true, true); txt('ele', 0, 100, 42); X.restore(); }
      const cr = E.back(p(t, T.melhor - .1, .45)); if (cr > 0) { X.save(); X.translate(210, -150); X.scale(cr, cr); surf(() => { X.moveTo(-50, 20); X.lineTo(-56, -30); X.lineTo(-24, -6); X.lineTo(0, -44); X.lineTo(24, -6); X.lineTo(56, -30); X.lineTo(50, 20); X.closePath(); }, -56, -44, 112, 64, GOLD, { hatch: false, specA: .8 }); X.restore(); }
      X.restore();
    }
    // comentário
    s = E.back(p(t, T.agora2 - .05, .45)) * (1 - E.i(p(t, T.se2 - .1, .35)));
    if (s > 0) { X.save(); X.translate(540, 330); X.scale(s, s); card(0, 0, 800, 150, 40); surf(ell(-330, 0, 44, 44), -374, -44, 88, 88, ['#e6ebf1', '#b8c3d0', '#7d8a9a'], { hatch: false, lw: .8 }); X.fillStyle = '#fff'; X.beginPath(); X.arc(-330, -12, 15, 0, TAU); X.fill(); X.beginPath(); X.ellipse(-330, 28, 26, 18, 0, Math.PI, TAU); X.fill(); const tx = 'O meu fica maluco!', n = Math.floor(tx.length * p(t, T.conta2, .8)); txt(tx.slice(0, n), -262, 0, 44, INK, 'left'); heart(330, 0, .85 + .1 * Math.sin(t * 7), 1); X.restore(); }
    // botões
    const items = [[T.segue, 'segue', 0], [T.link, 'link na bio', 1], [T.grupo, 'grupo', 2]];
    const gone = 1 - E.i(p(t, T.legenda - .1, .35));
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
    // título final
    const t0 = T.como2 - .1; s = E.back(p(t, t0, .45));
    if (s > 0) {
      X.save(); X.translate(540, 330 - 50 * (1 - E.o(p(t, t0, .45)))); X.scale(s, s); X.rotate(-.012);
      X.fillStyle = 'rgba(40,25,10,.25)'; X.beginPath(); X.roundRect(-430, -76, 870, 166, 26); X.fill();
      surf(rr(-440, -86, 880, 164, 26), -440, -86, 880, 164, ['#fffdf6', '#fbf1dc', '#e8d4ad'], { hatch: false, specA: .4 });
      const tx = 'a melhor hora do dia', n = Math.floor(tx.length * p(t, T.como2 + .1, 1.4)), shown = tx.slice(0, n);
      X.font = "800 76px 'Inter Tight', sans-serif"; X.textAlign = 'left'; X.textBaseline = 'middle';
      const full = X.measureText(tx).width, w = X.measureText(shown).width, x0 = -full / 2;
      X.fillStyle = INK; X.fillText(shown, x0, -10);
      if (Math.floor(t * 2.4) % 2 === 0 || n < tx.length) { X.fillStyle = '#e8742a'; X.fillRect(x0 + w + 6, -48, 8, 76); }
      const ul = E.o(p(t, T.como2 + 1.6, .4)); if (ul > 0) line([x0, 40, x0 + full * ul, 40], 9, '#e8742a');
      X.restore();
    }
  }

  // ---------- câmera ----------
  const CK = [];
  function cam2(t) { let c = [300, 930, 1.15]; for (const k of CK) { const u = E.io(p(t, k[0], k[1] - k[0])); if (t >= k[0]) c = [lerp(c[0], k[2], u), lerp(c[1], k[3], u), lerp(c[2], k[4], u)]; } return [c[0] + Math.sin(t * .7) * 6, c[1] + Math.cos(t * .55) * 5, c[2] * (1 + .006 * Math.sin(t * .9))]; }
  let DK, DF, MK, MF, ctxEnd = 89;

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d'); ctxEnd = ctx.b - ctx.a;
      const R = i => ctx.rel(i);
      Object.assign(T, {
        chegando: R(11), casa: R(13), abrir: R(18), portao: R(20), explicacao: R(22), impressionante: R(26), audicao: R(35), extremamente: R(36), sensivel: R(37),
        reconhecer: R(40), sons: R(41), como: R(43), motor: R(45), carro: R(48), barulho: R(52), passos: R(55), mas: R(56), incrivel: R(65), aprender: R(68), rotina: R(71),
        costuma: R(74), horario: R(80), associar: R(84), iluminacao: R(87), sons2: R(88), acontecimentos: R(93), momento: R(97), chegada: R(100), existe: R(101), hipotese: R(104),
        intensidade: R(114), cheiro: R(116), especie: R(123), relogio: R(125), embora: R(127), comprovado: R(132), agora: R(133), trabalhando: R(139), resolvendo: R(140),
        vivendo: R(143), seu: R(146), antecipando: R(150), felizes: R(155), sua: R(159), chegada2: R(161), paraVoce: R(162), paraEle: R(175), melhor: R(180),
        agora2: R(183), conta2: R(185), maluco: R(190), felicidade: R(192), se2: R(196), segue: R(200), link: R(206), grupo: R(212), legenda: R(216) + .9, paraVoce2: R(217),
        chegada3: R(223), paraEle2: R(224), melhor2: R(229), como2: R(233)
      });
      DK = [[T.chegando + .5, T.portao - .2, 260, 640], [T.chegada2 - .2, T.chegada2 + .5, 640, 560]];
      DF = [[0, 1], [T.maluco - .1, 1]];
      MK = [[T.agora + 1.0, T.agora + 1.01, 2780, 2780], [T.sua - .4, T.chegada2 + .3, 940, 760]];
      CK.push(
        [.2, 3.0, 320, 940, 1.2],
        [T.chegando + .3, T.portao - .3, 820, 940, .98],
        [T.explicacao, T.impressionante, 720, 900, 1.3],
        [T.audicao - .3, T.audicao + .4, 840, 860, 1.6],
        [T.como - .2, T.motor + .4, 1640, 940, 1.0],
        [T.mas - .1, T.mas + .7, 520, 700, 1.25],
        [T.costuma - .2, T.horario, 440, 560, 1.5],
        [T.associar - .1, T.iluminacao, 300, 720, 1.1],
        [T.existe - .2, T.cheiro, 380, 860, 1.0],
        [T.agora - .1, T.agora + 1.0, 2800, 920, 1.1],
        [T.seu - .3, T.seu + .7, 600, 920, 1.15],
        [T.paraVoce - .2, T.paraVoce + .6, 640, 880, .8],
        [T.agora2 - .2, T.agora2 + .6, 620, 880, .82],
        [T.legenda - .1, T.legenda + 1.0, 660, 960, 1.2],
        [T.como2 - .2, T.como2 + .8, 640, 880, .82]
      );
      const S = [
        [T.chegando, 'pop', .15], [T.casa, 'swish', .18], [T.portao, 'click', .2], [T.impressionante, 'shimmer', .22], [T.audicao - .3, 'whoosh', .15], [T.extremamente, 'blip', .2],
        [T.como - .2, 'whoosh', .15], [T.motor, 'riser', .14], [T.barulho, 'tick', .18], [T.barulho + .2, 'tick', .18], [T.barulho + .4, 'tick', .18], [T.barulho + .6, 'tick', .18],
        [T.mas - .1, 'whoosh', .18], [T.incrivel, 'shimmer', .18], [T.aprender, 'tick', .15], [T.horario, 'ding', .2], [T.iluminacao, 'shimmer', .15], [T.sons2, 'blip', .2], [T.acontecimentos, 'blip', .2],
        [T.chegada, 'ding', .22], [T.cheiro, 'swish', .15], [T.especie, 'pop', .2], [T.comprovado, 'stamp', .3], [T.agora - .1, 'whoosh', .2], [T.trabalhando, 'key', .1], [T.trabalhando + .2, 'key', .1],
        [T.resolvendo, 'swish', .15], [T.seu - .3, 'whoosh', .2], [T.felizes, 'shimmer', .2], [T.chegada2 - .3, 'click', .25], [T.chegada2, 'pop2', .3], [T.paraVoce, 'pop', .2], [T.paraEle, 'pop', .22],
        [T.melhor, 'ding', .22], [T.agora2, 'notif', .25], [T.maluco, 'spin', .2], [T.segue, 'pop', .22], [T.segue + .35, 'click', .25], [T.link, 'pop', .22], [T.grupo, 'pop', .22],
        [T.legenda, 'whoosh', .15], [T.paraEle2, 'shimmer', .2], [T.melhor2, 'pop', .15], [T.como2, 'pop', .2]
      ];
      for (let k = 0; k < 20; k += 2) S.push([T.como2 + .1 + k / 20 * 1.4, 'key', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v));
    },
    seek(t) {
      const [cx, cy, z] = cam2(t);
      LW = 4.2 / z * Math.min(z, 1.2);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#f3e3c8'; X.fillRect(0, 0, 1080, 1920);
      X.setTransform(z, 0, 0, z, 540 - cx * z, 960 - cy * z);
      const light = E.io(p(t, T.iluminacao - .2, 1.2)) * (1 - E.io(p(t, T.existe, 1))) + E.io(p(t, T.seu, 2)) * .6;
      const dusk = E.io(p(t, T.paraVoce2 - .5, 2));
      const clockH = 2 + 4 * E.io(p(t, T.costuma, 2.2)) + 3 * E.io(p(t, T.seu, 4)) + t * .02;
      world(t, { dusk, light: Math.min(1, light), clockH, bus: p(t, T.acontecimentos - .2, 1.4), gate: 0, door: E.io(p(t, T.chegada2 - .4, .3)) * (1 - E.io(p(t, T.paraVoce + .4, .4))), officeH: 3 + t * .05 });
      const [dx, dm, dd] = path(t, DK);
      const hops = [0, 1, 2, 3].map(k => Math.sin(p(t, T.chegada2 + k * .45, .42) * Math.PI)).concat([0, 1, 2].map(k => Math.sin(p(t, T.maluco + k * .5, .45) * Math.PI)));
      const D = {
        f: face(t, DF), ph: dd / 40, walk: dm ? 1 : 0, air: Math.max(...hops) * .9,
        lie: 1 - p(t, T.chegando, .4), sleep: 1 - p(t, T.chegando - .2, .2), sit: dm ? 0 : (t > T.portao && t < T.chegada2 - .3 ? 1 : 0),
        spin: t > T.maluco && t < T.maluco + 1.5 ? Math.sin(p(t, T.maluco, 1.5) * Math.PI) * .35 * Math.sin(t * 14) : 0,
        headR: -.15 * Math.sin(p(t, T.audicao - .2, 2) * Math.PI) - .2 * Math.sin(p(t, T.momento, 1.4) * Math.PI), perk: Math.max(E.back(p(t, T.chegando - .05, .3)) * (1 - p(t, T.explicacao, .5)), Math.sin(p(t, T.audicao - .1, 4.5) * Math.PI)),
        wag: .1 + .3 * p(t, T.chegando, .5) + .3 * E.io(p(t, T.felizes, .5)), wagF: 9 + 6 * p(t, T.felizes, .5), blink: blinkAt(t, [8.0, 14.4, 23.6, 31.5, 40.0, 46.2, 57.0, 64.0, 76.0, 84.0]),
        mouth: 0, happy: E.back(p(t, T.chegada2, .4))
      };
      golden(t, dx, D);
      // rapaz: escritório e depois em casa
      const atOffice = t > T.agora - .5 && t < T.seu, atHome = t > T.sua - .4;
      if (atOffice) { man(t, 2780, { f: 1, ph: 0, walk: 0, type: 1, headR: .05 * Math.sin(t * 3), blink: blinkAt(t, [51.0, 53.6]), smile: 0, alpha: 1 }); papers(t); }
      if (atHome) { const [mx, mm, md] = path(t, MK); const bend = 0; man(t, mx, { f: -1, ph: md / 70, walk: mm ? 1 : 0, type: 0, headR: .25 * E.io(p(t, T.chegada2 + .4, .5)), blink: blinkAt(t, [62.0, 70.0, 82.0]), smile: 1, alpha: E.o(p(t, T.sua - .4, .3)) }); }
      // efeitos
      for (let k = 0; k < 3; k++) { const u = (t * .7 + k / 3) % 1, a = (1 - p(t, T.chegando - .2, .3)); if (a > 0) { X.save(); X.globalAlpha = a * Math.sin(u * Math.PI); X.font = "800 46px 'Inter Tight', sans-serif"; X.lineWidth = 6; X.strokeStyle = INK; X.strokeText('z', 400 + u * 60 + k * 10, 1000 - u * 120); X.fillStyle = '#fff'; X.fillText('z', 400 + u * 60 + k * 10, 1000 - u * 120); X.restore(); } }
      bang(t, 760, 760, T.impressionante, T.audicao - .3);
      waves(t, dx + 120, 900, T.audicao, T.como - .1, 1);
      meter(t, 1000, 760);
      badge(t, 940, 600, T.sons, T.como - .1, 'carro'); badge(t, 1060, 640, T.sons + .15, T.como - .1, 'passo');
      car(t); steps(t);
      bang(t, 520, 560, T.incrivel, T.costuma - .3);
      badge(t, 160, 760, T.iluminacao, T.existe - .2, 'sol'); badge(t, 300, 800, T.sons2, T.existe - .2, 'som'); badge(t, 440, 760, T.acontecimentos, T.existe - .2, 'onibus');
      if (t > T.chegada - .1 && t < T.existe + .3) ring(t, 420, 360, T.chegada, 70, 180, '#ffd24a');
      scent(t); hourglass(t, 560, 760);
      heartsUp(t, T.chegada2, 660, 900, 10); confetti(t, 660, 860, T.chegada2);
      if (t > T.felizes - .2 && t < T.sua) for (let k = 0; k < 5; k++) { const u = p(t, T.felizes + k * .08, .8); sparkle(dx + 120 + Math.cos(k * 1.3) * (90 + 60 * u), 920 + Math.sin(k * 1.3) * (60 + 50 * u), .8 * Math.sin(u * Math.PI), 1); }
      heartsUp(t, T.paraEle2, 640, 880, 8);
      // luz
      X.setTransform(1, 0, 0, 1, 0, 0);
      if (dusk > 0) { const g = X.createRadialGradient(900, 500, 0, 900, 500, 1500); g.addColorStop(0, `rgba(255,170,90,${.2 * dusk})`); g.addColorStop(1, 'rgba(255,170,90,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 1920); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(30,20,10,0)'); vg.addColorStop(1, 'rgba(30,20,10,.26)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      stamp(t);
      overlay(t);
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
