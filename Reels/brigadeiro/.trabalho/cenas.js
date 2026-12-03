// Brigadeiro de panela — Animação Premium (Canvas 2D). Um mundo só, câmera que anda:
// bancada de mármore (gancho / prato) · fogão com panela de cobre (azulejo menta) · mesa com papel de parede rosado (mãos, pedestal) · parede vermelha (CTA).
// Tudo é função de t (seek determinístico).
const FILME = (() => {
  const INK = '#1E1612', TAU = Math.PI * 2, RED = '#E53935';
  let X, T = {}, TT = 0, LW = 4, DUR = 33, V = { x0: 0, y0: 0, x1: 1080, y1: 1920 };
  // paletas [claro, médio, escuro]
  const WOOD = ['#e8aa6c', '#b9763c', '#7a4620'], WOODL = ['#f3c58e', '#d39a5c', '#9a6430'];
  const STEEL = ['#fbfcfd', '#bfc6ce', '#6f7882'], DARK = ['#6a6e76', '#33363c', '#141518'], IRON = ['#615a54', '#2e2a27', '#0f0d0c'];
  const REDP = ['#ff8a80', '#E53935', '#9e1c19'], GOLD = ['#fff1a8', '#f2c33d', '#b07d12'];
  const CREAM = ['#fffdf6', '#fbf0d8', '#e6d0a6'], COPPER = ['#ffd2a6', '#d9824a', '#86401b'];
  const MINT = ['#e6fbf3', '#a8e5cf', '#5ba78b'], ROSE = ['#ffe8ee', '#f5b4c4', '#c97089'];
  const SKIN = ['#ffe2cc', '#f2b48e', '#c27650'], GREEN = ['#a8eec0', '#2fae6a', '#137043'];
  const BUTTER = ['#fffbd6', '#f8de72', '#c9a433'], CHOC = ['#a2643c', '#5e2c14', '#2a1006'];
  const MILK = '#f5e2b6', CHOCC = '#5b2a12';
  const SPRK = ['#3b1a0a', '#5a2a12', '#7a4222', '#2a1206', '#8a5530'];

  // ---------- utilidades ----------
  const hx = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mix = (a, b, u) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
  const mixP = (A, B, u) => A.map((c, i) => mix(c, B[i], u));
  const tri = c => [mix(c, '#ffffff', .35), c, mix(c, '#140804', .5)];
  const ell = (x, y, rx, ry, r = 0) => () => X.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), r, 0, TAU);
  const rr = (x, y, w, h, r) => () => X.roundRect(x, y, w, h, r);
  const poly = pts => () => { X.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) X.lineTo(pts[i], pts[i + 1]); X.closePath(); };
  const vis = (x0, y0, x1, y1) => x1 > V.x0 && x0 < V.x1 && y1 > V.y0 && y0 < V.y1;
  const FONT = (s, w = 800) => `${w} ${s}px 'Inter Tight','Inter','Noto Color Emoji',sans-serif`;
  const bump = (t, t0, d) => Math.sin(Math.PI * p(t, t0, d));

  // ---------- acabamento ----------
  function surf(path, x, y, w, h, c, o = {}) {
    X.save();
    if (o.alpha !== undefined) X.globalAlpha *= o.alpha;
    X.beginPath(); path();
    const g = X.createLinearGradient(x, y, x + w * .55, y + h);
    g.addColorStop(0, c[0]); g.addColorStop(.5, c[1]); g.addColorStop(1, c[2]);
    X.fillStyle = g; X.fill();
    X.save(); X.clip();
    if (o.hatch !== false && w > 30 && h > 20) {
      X.save(); X.beginPath(); X.rect(x + w * .62, y, w * .5, h * 1.05); X.rect(x, y + h * .76, w, h * .3); X.clip();
      X.strokeStyle = 'rgba(30,22,18,.13)'; X.lineWidth = 1.6; X.beginPath();
      for (let k = -h; k < w + h; k += 9) { X.moveTo(x + k, y + h); X.lineTo(x + k + h * .7, y); }
      X.stroke(); X.restore();
    }
    if (o.rim !== false) {
      const d = Math.max(3, Math.min(w, h) * .07);
      X.save(); X.translate(-d, -d); X.beginPath(); path(); X.lineWidth = d * 1.8; X.strokeStyle = o.rimC || 'rgba(255,196,120,.55)'; X.stroke(); X.restore();
    }
    if (o.spec !== false) {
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
  function line(pts, w, col, a = 1) { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.beginPath(); X.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) X.lineTo(pts[i], pts[i + 1]); X.lineWidth = w; X.strokeStyle = col; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.restore(); }
  function sparkle(x, y, s, a = 1, col = '#fff6c8') {
    if (s <= 0 || a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    X.beginPath(); X.moveTo(0, -22); X.quadraticCurveTo(3, -3, 22, 0); X.quadraticCurveTo(3, 3, 0, 22); X.quadraticCurveTo(-3, 3, -22, 0); X.quadraticCurveTo(-3, -3, 0, -22);
    X.fillStyle = col; X.fill(); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke(); X.restore();
  }
  function ring(t, x, y, t0, r0, r1, col, d = .7) { const u = p(t, t0, d); if (u <= 0 || u >= 1) return; X.save(); X.globalAlpha *= 1 - u; X.lineWidth = 12 * (1 - u) + 2; X.strokeStyle = col; X.beginPath(); X.arc(x, y, lerp(r0, r1, E.o(u)), 0, TAU); X.stroke(); X.restore(); }
  function rays(x, y, r0, r1, n, rot, a, col = '255,220,110') {
    if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(rot);
    for (let k = 0; k < n; k++) { const a0 = k / n * TAU, w = TAU / n * .28; X.fillStyle = `rgba(${col},${a * (k % 2 ? .45 : .8)})`; X.beginPath(); X.moveTo(Math.cos(a0 - w * .3) * r0, Math.sin(a0 - w * .3) * r0); X.lineTo(Math.cos(a0 - w) * r1, Math.sin(a0 - w) * r1); X.lineTo(Math.cos(a0 + w) * r1, Math.sin(a0 + w) * r1); X.lineTo(Math.cos(a0 + w * .3) * r0, Math.sin(a0 + w * .3) * r0); X.closePath(); X.fill(); }
    X.restore();
  }
  function glow(x, y, r, col, a) { if (a <= 0) return; const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, r * 2, r * 2); }
  function txt(s, x, y, size, o = {}) {
    X.save(); let sz = size; X.font = FONT(sz, o.w);
    if (o.maxW) { const w = X.measureText(s).width; if (w > o.maxW) { sz = size * o.maxW / w; X.font = FONT(sz, o.w); } }
    X.textAlign = o.align || 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round';
    if (o.sw) { X.lineWidth = o.sw; X.strokeStyle = o.stroke || INK; X.strokeText(s, x, y); }
    if (o.inner) { X.lineWidth = o.inner[1]; X.strokeStyle = o.inner[0]; X.strokeText(s, x, y); }
    X.fillStyle = o.fill || INK; X.fillText(s, x, y); X.restore();
  }
  function steam(x, y, h, t, n = 3, a = .55, spread = 26) {
    for (let k = 0; k < n; k++) {
      const u = (t * .55 + k / n) % 1; X.save(); X.globalAlpha *= a * Math.sin(u * Math.PI); X.strokeStyle = '#ffffff'; X.lineWidth = 10 - 4 * u; X.lineCap = 'round'; X.beginPath();
      for (let s = 0; s < 10; s++) { const yy = y - u * h - s * h * .06; X.lineTo(x + (k - (n - 1) / 2) * spread + Math.sin(yy * .05 + t * 2.4 + k) * 10, yy); }
      X.stroke(); X.restore();
    }
  }
  function heart(x, y, s, a) {
    if (a <= 0 || s <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    surf(() => { X.moveTo(0, 30); X.bezierCurveTo(-60, -6, -36, -52, 0, -22); X.bezierCurveTo(36, -52, 60, -6, 0, 30); X.closePath(); }, -44, -46, 88, 76, ['#ff9a9a', '#ef4f5a', '#a81c2c'], { hatch: false, specA: .8 });
    X.restore();
  }
  function snowflake(x, y, s, a) { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.lineCap = 'round'; for (const [w, c] of [[9, INK], [4, '#ffffff']]) { X.strokeStyle = c; X.lineWidth = w; for (let k = 0; k < 3; k++) { X.rotate(Math.PI / 3); X.beginPath(); X.moveTo(-s, 0); X.lineTo(s, 0); X.moveTo(s * .6, 0); X.lineTo(s * .85, -s * .2); X.moveTo(s * .6, 0); X.lineTo(s * .85, s * .2); X.moveTo(-s * .6, 0); X.lineTo(-s * .85, -s * .2); X.moveTo(-s * .6, 0); X.lineTo(-s * .85, s * .2); X.stroke(); } } X.restore(); }

  // ---------- brigadeiro, granulado, forminha ----------
  function sprinkles(x, y, r, n, seed, a = 1) {
    if (a <= 0) return; X.save(); X.globalAlpha *= a;
    for (let k = 0; k < n; k++) {
      const an = rnd(k * 3.1 + seed) * TAU, d = Math.sqrt(rnd(k * 7.3 + seed)) * .93, px = x + Math.cos(an) * d * r, py = y + Math.sin(an) * d * r;
      const L = r * .15 * (1 - d * .35), W = Math.max(2, r * .055);
      X.save(); X.translate(px, py); X.rotate(rnd(k * 1.7 + seed) * 3.2);
      X.fillStyle = SPRK[k % SPRK.length]; X.beginPath(); X.roundRect(-L / 2, -W / 2, L, W, W / 2); X.fill();
      X.fillStyle = 'rgba(255,225,190,.5)'; X.fillRect(-L / 2 + W * .4, -W / 2 + 1, L - W * .8, Math.max(1, W * .25));
      X.restore();
    }
    X.restore();
  }
  function brig(x, y, r, o = {}) {
    const c = o.col || CHOC;
    if (!o.noShadow) shadow(x, y + r * .9, r * 1.1, r * .18, .32);
    const path = () => { const n = 36; for (let i = 0; i <= n; i++) { const a = i / n * TAU, rb = r * (1 + .025 * Math.sin(a * 5 + (o.seed || 0)) + (o.drip ? .0 : 0)); const px = x + Math.cos(a) * rb * (o.sx || 1), py = y + Math.sin(a) * rb * (o.sy || 1) * (Math.sin(a) > 0 ? .92 : 1); i ? X.lineTo(px, py) : X.moveTo(px, py); } X.closePath(); };
    surf(path, x - r, y - r, r * 2, r * 2, c, { specA: o.matte ? .15 : .6, hatch: !o.noHatch, lw: o.lw || 1 });
    if (o.coat !== 0) { X.save(); X.beginPath(); path(); X.clip(); sprinkles(x, y, r * (o.sx || 1), Math.round((o.n || 60) * (o.coat === undefined ? 1 : o.coat)), o.seed || 1); X.restore(); }
    if (!o.matte) { X.save(); X.globalAlpha = .85; const g = X.createRadialGradient(x - r * .38, y - r * .42, 0, x - r * .38, y - r * .42, r * .38); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.beginPath(); X.ellipse(x - r * .38, y - r * .42, r * .38, r * .24, -.6, 0, TAU); X.fill(); X.restore(); }
    X.save(); X.beginPath(); path(); X.clip(); X.lineWidth = r * .08; X.strokeStyle = 'rgba(255,170,120,.35)'; X.beginPath(); X.arc(x + r * .1, y + r * .1, r * .95, -.2, 1.3); X.stroke(); X.restore();
  }
  function cup(x, y, w, h, col = ROSE) {   // forminha de papel plissada (topo em y)
    const top = w / 2, bot = w * .36;
    const path = () => { X.moveTo(x - top, y); for (let k = 0; k <= 12; k++) X.lineTo(x - top + k * w / 12, y + (k % 2 ? 6 : 0)); X.lineTo(x + bot, y + h); X.lineTo(x - bot, y + h); X.closePath(); };
    surf(path, x - top, y, w, h, col, { spec: false, lw: .9 });
    X.save(); X.beginPath(); path(); X.clip(); for (let k = 1; k < 12; k++) { const xx = x - top + k * w / 12; line([xx, y, lerp(x - bot, x + bot, k / 12), y + h], 2, k % 2 ? 'rgba(255,255,255,.55)' : 'rgba(120,40,60,.25)'); } X.restore();
  }

  // ---------- câmera ----------
  let PRY = 100, RC = 850;
  const KEYS = [], SHK = [], PUN = [];
  function cam(t) {
    let c = [KEYS[0][2], KEYS[0][3], KEYS[0][4]];
    for (const k of KEYS) { const u = E.io(p(t, k[0], k[1] - k[0])); if (t >= k[0]) c = [lerp(c[0], k[2], u), lerp(c[1], k[3], u), lerp(c[2], k[4], u)]; }
    let z = c[2] * (1 + .006 * Math.sin(t * .9));
    for (const [t0, a] of PUN) z *= 1 + a * bump(t, t0, .28);
    let sx = Math.sin(t * .7) * 5, sy = Math.cos(t * .55) * 4;
    for (const [t0, a, d] of SHK) { const u = p(t, t0, d); if (u > 0 && u < 1) { sx += Math.sin(t * 83) * a * (1 - u); sy += Math.cos(t * 71) * a * (1 - u); } }
    return [c[0], c[1], z, sx, sy];
  }

  // ---------- cenário ----------
  const ZA = -700, ZB = 1300, ZC = 2500, ZD = 3700, ZE = 4900, ZF = 6300;   // fogão | bancada | mesa | pedestal | CTA
  function mintTiles(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#dcf6eb'); g.addColorStop(1, '#a3d8c3');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    const s = 100, xa = Math.floor(x0 / s) * s, ya = Math.floor(y0 / s) * s;
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    X.lineWidth = 3; X.beginPath(); X.strokeStyle = 'rgba(255,255,255,.7)';
    for (let y = ya; y < y1; y += s) for (let x = xa; x < x1; x += s) { X.moveTo(x + 9, y + s - 14); X.lineTo(x + 9, y + 9); X.lineTo(x + s - 14, y + 9); }
    X.stroke(); X.beginPath(); X.strokeStyle = 'rgba(30,100,80,.2)';
    for (let y = ya; y < y1; y += s) for (let x = xa; x < x1; x += s) { X.moveTo(x + s - 7, y + 12); X.lineTo(x + s - 7, y + s - 7); X.lineTo(x + 12, y + s - 7); }
    X.stroke(); X.beginPath(); X.strokeStyle = '#fff7f2'; X.lineWidth = 5;
    for (let y = ya; y < y1; y += s) { X.moveTo(x0, y); X.lineTo(x1, y); } for (let x = xa; x < x1; x += s) { X.moveTo(x, y0); X.lineTo(x, y1); }
    X.stroke();
    X.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) { const sh = .5 + .5 * Math.sin(t * 1.1 + k * 2); X.fillStyle = `rgba(255,236,200,${(.07 + .03 * sh)})`; X.beginPath(); X.moveTo(-200 + k * 170, 0); X.lineTo(-90 + k * 170, 0); X.lineTo(900 + k * 230, 1500); X.lineTo(640 + k * 230, 1500); X.closePath(); X.fill(); X.beginPath(); X.moveTo(1500 + k * 170, 0); X.lineTo(1610 + k * 170, 0); X.lineTo(2500 + k * 230, 1400); X.lineTo(2260 + k * 230, 1400); X.closePath(); X.fill(); }
    X.restore();
  }
  function roseWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#fde4ea'); g.addColorStop(1, '#f3c0cd'); X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    const s = 120;
    for (let x = Math.floor(x0 / s) * s; x < x1; x += s) { X.fillStyle = 'rgba(236,150,172,.33)'; X.fillRect(x, y0, s / 2, y1 - y0); X.fillStyle = 'rgba(255,255,255,.6)'; X.fillRect(x + s / 2 + 8, y0, 4, y1 - y0); X.fillRect(x + s - 12, y0, 4, y1 - y0); }
    // florzinhas do papel de parede
    for (let y = Math.floor(y0 / 180) * 180; y < y1; y += 180) for (let x = Math.floor(x0 / s) * s; x < x1; x += s) { const ox = x + s * .25, oy = y + ((x / s) % 2 ? 90 : 0); X.fillStyle = 'rgba(255,255,255,.55)'; for (let k = 0; k < 5; k++) { X.beginPath(); X.arc(ox + Math.cos(k * 1.256) * 8, oy + Math.sin(k * 1.256) * 8, 6, 0, TAU); X.fill(); } X.fillStyle = 'rgba(232,140,90,.6)'; X.beginPath(); X.arc(ox, oy, 4, 0, TAU); X.fill(); }
    X.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) { const sh = .5 + .5 * Math.sin(t * 1.2 + k * 2); X.fillStyle = `rgba(255,230,200,${.08 + .04 * sh})`; [ZC + 80, ZD + 140].forEach(bx => { X.beginPath(); X.moveTo(bx + k * 160, 0); X.lineTo(bx + 110 + k * 160, 0); X.lineTo(bx + 900 + k * 220, 1300); X.lineTo(bx + 660 + k * 220, 1300); X.closePath(); X.fill(); }); }
    X.restore();
  }
  function ctaWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#f45a52'); g.addColorStop(.55, RED); g.addColorStop(1, '#b3201d');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    // bolinhas (poá) em diagonal, girando devagar
    const s = 110;
    for (let y = Math.floor(y0 / s) * s; y < y1 + s; y += s) for (let x = Math.floor(x0 / s) * s; x < x1 + s; x += s) { const ox = x + ((y / s) % 2 ? s / 2 : 0) + 18 * Math.sin(t * .6), oy = y + 10 * Math.cos(t * .5); X.fillStyle = 'rgba(255,215,205,.16)'; X.beginPath(); X.arc(ox, oy, 16, 0, TAU); X.fill(); X.fillStyle = 'rgba(120,10,10,.12)'; X.beginPath(); X.arc(ox + 4, oy + 5, 16, 0, TAU); X.fill(); }
    glow(ZE + 540, 700, 700, '255,200,180', .22 + .05 * Math.sin(t * 1.5));
    X.restore();
  }
  function pillar(x) { if (!vis(x - 40, V.y0, x + 40, V.y1)) return; surf(rr(x - 26, V.y0 - 20, 52, V.y1 - V.y0 + 40, 4), x - 26, V.y0, 52, V.y1 - V.y0, ['#ffffff', '#f1ebe2', '#bcb2a3'], { hatch: false, spec: false }); }
  function marble(x0, x1, y, h) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, y, x1, y + h)) return;
    surf(rr(x0 - 10, y, x1 - x0 + 20, h, 6), x0, y, x1 - x0, h, ['#ffffff', '#ece8e2', '#b9b1a5'], { spec: false, hatch: false });
    X.save(); X.beginPath(); X.rect(x0, y, x1 - x0, h); X.clip(); X.strokeStyle = 'rgba(140,130,140,.35)'; X.lineWidth = 2; for (let k = 0; k < 5; k++) { X.beginPath(); for (let x = x0; x <= x1; x += 30) X.lineTo(x, y + 8 + k * 11 + Math.sin(x * .017 + k * 2.3) * 7 + Math.sin(x * .05) * 2); X.stroke(); } X.restore();
    line([x0, y + 4, x1, y + 4], 4, 'rgba(255,255,255,.95)');
    X.fillStyle = 'rgba(40,20,8,.25)'; X.fillRect(x0, y + h, x1 - x0, 14);
  }
  function cabinetsMint(x0, x1, y0, y1) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, y0, x1, y1)) return;
    const g = X.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#8fd0b8'); g.addColorStop(1, '#4e957c'); X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    const dw = 300;
    for (let x = Math.floor(x0 / dw) * dw; x < x1; x += dw) {
      surf(rr(x + 14, y0 + 18, dw - 28, y1 - y0 - 36, 14), x + 14, y0 + 18, dw - 28, y1 - y0 - 36, MINT, { spec: false, specA: .2 });
      X.save(); X.lineWidth = 3; X.strokeStyle = 'rgba(40,110,85,.45)'; X.beginPath(); X.roundRect(x + 42, y0 + 48, dw - 84, y1 - y0 - 96, 10); X.stroke(); X.restore();
      surf(ell(x + dw / 2, y0 + 50, 14, 14), x + dw / 2 - 14, y0 + 36, 28, 28, GOLD, { hatch: false, lw: .7, specA: .9 });
    }
  }
  function floorCheck(x0, x1, y) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, y, x1, V.y1)) return;
    X.save(); X.beginPath(); X.rect(x0, y, x1 - x0, V.y1 - y + 20); X.clip();
    X.fillStyle = '#f3e6d0'; X.fillRect(x0, y, x1 - x0, V.y1 - y + 20);
    const s = 110; X.fillStyle = '#6b3a22';
    for (let r = 0; r < 12; r++) for (let x = Math.floor(x0 / s) * s; x < x1; x += s) if (((x / s) + r) % 2 === 0) X.fillRect(x, y + r * s * .5, s, s * .5);
    const g = X.createLinearGradient(0, y, 0, y + 300); g.addColorStop(0, 'rgba(40,20,8,.35)'); g.addColorStop(1, 'rgba(40,20,8,0)'); X.fillStyle = g; X.fillRect(x0, y, x1 - x0, 300);
    X.restore();
  }
  function table(x0, x1, y) {     // mesa de madeira: tampo + frente em tábuas até o chão
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, y - 120, x1, V.y1)) return;
    surf(rr(x0 - 10, y - 110, x1 - x0 + 20, 120, 4), x0, y - 110, x1 - x0, 120, ['#f6c896', '#d99a5e', '#b07038'], { spec: false, hatch: false, line: false });
    X.save(); X.beginPath(); X.rect(x0, y - 110, x1 - x0, 120); X.clip(); X.strokeStyle = 'rgba(120,60,20,.3)'; X.lineWidth = 2.5; for (let k = 0; k < 6; k++) { X.beginPath(); for (let x = x0; x <= x1; x += 30) X.lineTo(x, y - 100 + k * 19 + Math.sin(x * .011 + k * 1.9) * 5); X.stroke(); } X.restore();
    line([x0, y - 110, x1, y - 110], 4, 'rgba(130,70,30,.5)');
    surf(rr(x0 - 10, y + 10, x1 - x0 + 20, V.y1 - y + 20, 0), x0, y + 10, x1 - x0, 300, WOOD, { spec: false, hatch: false, line: false });
    X.save(); X.beginPath(); X.rect(x0, y + 10, x1 - x0, V.y1 - y); X.clip();
    for (let x = Math.floor(x0 / 180) * 180; x < x1; x += 180) { line([x, y + 10, x, V.y1], 4, 'rgba(70,35,12,.5)'); line([x + 5, y + 10, x + 5, V.y1], 2, 'rgba(255,210,160,.3)'); for (let k = 0; k < 3; k++) { X.strokeStyle = 'rgba(90,45,15,.25)'; X.lineWidth = 2; X.beginPath(); for (let yy = y + 10; yy < V.y1; yy += 30) X.lineTo(x + 40 + k * 45 + Math.sin(yy * .02 + k + x) * 6, yy); X.stroke(); } X.fillStyle = 'rgba(90,45,15,.35)'; X.beginPath(); X.ellipse(x + 120, y + 260 + (x % 360 ? 200 : 0), 12, 20, 0, 0, TAU); X.fill(); }
    const g = X.createLinearGradient(0, y + 10, 0, y + 120); g.addColorStop(0, 'rgba(40,20,5,.45)'); g.addColorStop(1, 'rgba(40,20,5,0)'); X.fillStyle = g; X.fillRect(x0, y + 10, x1 - x0, 110);
    X.restore();
    line([x0, y + 10, x1, y + 10], LW * 1.2, INK); line([x0, y + 4, x1, y + 4], 4, 'rgba(255,225,180,.8)');
    // gavetas com puxador
    for (let x = Math.floor(x0 / 400) * 400; x < x1; x += 400) { surf(rr(x + 30, y + 60, 340, 200, 14), x + 30, y + 60, 340, 200, WOODL, { spec: false, specA: .2 }); surf(rr(x + 150, y + 140, 100, 20, 10), x + 150, y + 140, 100, 20, GOLD, { hatch: false, lw: .7, specA: .9 }); }
    // panos de prato xadrez pendurados na borda
    [ZC + 110, ZD + 700].forEach((tx, k) => { if (tx + 240 < x0 || tx > x1) return; X.save(); X.translate(tx, y - 6); X.rotate(Math.sin(TT * 1.3 + k) * .012);
      const pth = () => { X.moveTo(0, 0); X.lineTo(230, 0); X.quadraticCurveTo(240, 200, 226, 400); X.lineTo(6, 410); X.quadraticCurveTo(-10, 200, 0, 0); X.closePath(); };
      X.fillStyle = 'rgba(40,20,5,.3)'; X.save(); X.translate(10, 12); X.beginPath(); pth(); X.fill(); X.restore();
      X.save(); X.beginPath(); pth(); X.clip(); X.fillStyle = '#ffffff'; X.fillRect(-20, 0, 280, 420); X.fillStyle = k ? 'rgba(46,174,106,.5)' : 'rgba(229,57,53,.5)'; for (let j = 0; j < 9; j++) { X.fillRect(j * 30 - 10, 0, 15, 420); X.fillRect(-20, j * 46, 280, 23); }
      const g = X.createLinearGradient(0, 0, 230, 0); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(60,20,20,.25)'); X.fillStyle = g; X.fillRect(-20, 0, 280, 420); X.restore();
      X.beginPath(); pth(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
      for (let j = 0; j < 12; j++) line([12 + j * 18, 408, 12 + j * 18, 428], 3, INK);
      X.restore(); });
  }
  function jar(x, y, w, h, fill, label) {
    shadow(x + w / 2, y + h, w * .6, 8, .25);
    surf(rr(x, y, w, h, 18), x, y, w, h, ['#ffffff', '#e8f4f0', '#a8c4bc'], { hatch: false, specA: .7, lw: .8 });
    X.save(); X.beginPath(); X.roundRect(x + 6, y + h * .3, w - 12, h * .66, 12); X.clip(); X.fillStyle = fill; X.fillRect(x, y, w, h); if (fill === '#4a2210') sprinkles(x + w / 2, y + h * .65, w * .55, 30, 9); X.restore();
    surf(rr(x - 4, y - 18, w + 8, 24, 8), x - 4, y - 18, w + 8, 24, COPPER, { hatch: false, spec: false, lw: .7 });
    X.save(); X.globalAlpha = .65; line([x + 14, y + 20, x + 14, y + h - 16], 7, '#ffffff'); X.restore();
    if (label) { surf(rr(x + 12, y + h * .42, w - 24, 30, 6), x + 12, y + h * .42, w - 24, 30, CREAM, { hatch: false, spec: false, rim: false, lw: .5 }); txt(label, x + w / 2, y + h * .42 + 15, 15, { maxW: w - 30 }); }
  }
  function plant(x, y, t, s = 1) {
    X.save(); X.translate(x, y); X.scale(s, s);
    const sw = Math.sin(t * 1.2) * .05;
    [[-.9, 120, '#4f9e57'], [-.4, 150, '#62b46a'], [.05, 165, '#4f9e57'], [.5, 135, '#73c27a'], [.95, 105, '#62b46a']].forEach(([a, L, c], i) => {
      X.save(); X.translate(0, -60); X.rotate(a + sw * (i % 2 ? 1 : -1));
      surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-28, -L * .5, 0, -L); X.quadraticCurveTo(28, -L * .5, 0, 0); }, -28, -L, 56, L, [c, c, '#2e6b37'], { hatch: false, lw: .7 });
      line([0, -6, 0, -L + 10], 3, 'rgba(225,255,210,.7)'); X.restore();
    });
    surf(poly([-46, -64, 46, -64, 36, 0, -36, 0]), -46, -64, 92, 64, ['#ffd0dc', '#ee8fa8', '#b4536e']);
    X.restore();
  }
  function shelf(x0, x1, y) { surf(rr(x0, y, x1 - x0, 22, 8), x0, y, x1 - x0, 22, WOODL, { spec: false, hatch: false }); [x0 + 40, x1 - 40].forEach(x => surf(poly([x - 8, y + 22, x + 8, y + 22, x + 8, y + 70, x - 8, y + 44]), x - 8, y + 22, 16, 48, GOLD, { hatch: false, spec: false, lw: .7 })); shadow((x0 + x1) / 2, y + 30, (x1 - x0) * .5, 10, .2); }

  // ---------- fogão ----------
  const PX = 690, PR = 290, BY = 1030, BR = 270, BRY = 40;
  function knob(x, y, r, ang, hl) {
    shadow(x + 4, y + r * .9, r * 1.1, 8, .35);
    surf(ell(x, y, r, r), x - r, y - r, r * 2, r * 2, STEEL, { hatch: false, specA: .9 });
    for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; line([x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78, x + Math.cos(a) * r * .95, y + Math.sin(a) * r * .95], 2, 'rgba(60,70,80,.4)'); }
    surf(ell(x, y, r * .62, r * .62), x - r * .62, y - r * .62, r * 1.24, r * 1.24, DARK, { hatch: false, rim: false, lw: .7, specA: .4 });
    line([x, y, x + Math.cos(ang) * r * .82, y + Math.sin(ang) * r * .82], r * .2, hl ? RED : '#e9eef2');
    if (hl) glow(x, y, r * 1.8, '90,170,255', hl * .45);
  }
  function flame(x, y, h, w, t, k) {
    const f = 1 + .16 * Math.sin(t * 23 + k * 1.7) + .08 * Math.sin(t * 37 + k), hh = h * f, tip = Math.sin(t * 11 + k) * w * .35;
    const pth = () => { X.moveTo(x - w, y); X.quadraticCurveTo(x - w * 1.1, y - hh * .55, x + tip, y - hh); X.quadraticCurveTo(x + w * 1.1, y - hh * .55, x + w, y); X.quadraticCurveTo(x, y + w * .7, x - w, y); X.closePath(); };
    const g = X.createLinearGradient(0, y, 0, y - hh); g.addColorStop(0, '#163fae'); g.addColorStop(.45, '#3d8bff'); g.addColorStop(1, 'rgba(190,235,255,.9)');
    X.beginPath(); pth(); X.fillStyle = g; X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(16,30,80,.8)'; X.stroke();
    X.fillStyle = 'rgba(230,250,255,.8)'; X.beginPath(); X.ellipse(x, y - hh * .25, w * .35, hh * .22, 0, 0, TAU); X.fill();
  }
  function flameLevel(t) { return E.back(p(t, T.fogo - .02, .25)) * lerp(1, .42, E.io(p(t, T.baixo - .05, .35))) * (1 - E.i(p(t, T.despeja - .1, .3))); }
  function stoveBack(t) {
    if (!vis(60, 1000, 1330, 1900)) return;
    shadow(690, 1850, 660, 24, .35);
    surf(rr(110, 1110, 1160, 740, 24), 110, 1110, 1160, 740, STEEL, { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(110, 1110, 1160, 740, 24); X.clip(); for (let k = 0; k < 40; k++) line([110 + k * 30, 1110, 110 + k * 30, 1850], 2, k % 3 ? 'rgba(255,255,255,.22)' : 'rgba(60,70,80,.08)'); X.restore();
    surf(rr(96, 1076, 1188, 44, 12), 96, 1076, 1188, 44, ['#ffffff', '#d5dbe1', '#7b858f'], { hatch: false, specA: .9 });
    // queimador da esquerda (vazio) com grade de ferro
    surf(ell(275, 1078, 92, 14), 183, 1064, 184, 28, IRON, { hatch: false, spec: false, rim: false, lw: .8 });
    surf(rr(190, 1050, 170, 14, 6), 190, 1050, 170, 14, IRON, { hatch: false, spec: false, rim: false, lw: .8 }); [215, 335].forEach(x => surf(rr(x - 7, 1050, 14, 30, 5), x - 7, 1050, 14, 30, IRON, { hatch: false, spec: false, rim: false, lw: .8 }));
    // queimador principal
    surf(ell(PX, 1080, 158, 18), PX - 158, 1062, 316, 36, IRON, { hatch: false, spec: false, rim: false, lw: .8 });
    // painel
    surf(rr(130, 1128, 1120, 122, 16), 130, 1128, 1120, 122, ['#454a51', '#24272c', '#0d0e10'], { hatch: false, specA: .2 });
    const kOn = p(t, T.fogo - .05, .15), ang = -Math.PI / 2 - 1.1 * E.back(p(t, T.fogo - .08, .2)) + 2.2 * E.back(p(t, T.baixo - .06, .3)) - 1.1 * E.io(p(t, T.despeja, .3)) * 0;
    [[290, 0], [470, 0], [910, 0], [1090, 0]].forEach(([x]) => knob(x, 1189, 34, -Math.PI / 2, 0));
    knob(PX, 1189, 46, ang, kOn * (1 - p(t, T.despeja, .3)));
    const lab = p(t, T.fogo - .1, .3);
    X.save(); X.globalAlpha = .45 + .55 * lab;
    txt('ALTO', PX - 118, 1170, 24, { fill: '#ffb38a', w: 800 });
    const lb = p(t, T.baixo - .05, .25);
    X.save(); if (lb > 0) { X.shadowColor = 'rgba(110,190,255,.95)'; X.shadowBlur = 18 * lb; }
    txt('BAIXO', PX + 124, 1170, lb > 0 ? 24 + 6 * lb : 24, { fill: lb > 0 ? mix('#cfe6ff', '#6cc0ff', lb) : '#cfe6ff' });
    X.restore();
    // ícones de chama do indicador
    [[PX - 118, 1210, 1.0, '#ff8a4a'], [PX + 124, 1210, .55, '#6cc0ff']].forEach(([x, y, s, c]) => { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = c; X.beginPath(); X.moveTo(-10, 12); X.quadraticCurveTo(-14, -4, 0, -20); X.quadraticCurveTo(14, -4, 10, 12); X.quadraticCurveTo(0, 18, -10, 12); X.fill(); X.restore(); });
    X.restore();
    ring(t, PX + 124, 1190, T.baixo, 20, 110, '#6cc0ff', .55);
    // porta do forno
    surf(rr(150, 1270, 1080, 540, 22), 150, 1270, 1080, 540, STEEL, { specA: .35 });
    shadow(690, 1326, 440, 10, .3);
    [300, 1080].forEach(x => surf(rr(x - 14, 1284, 28, 36, 6), x - 14, 1284, 28, 36, STEEL, { hatch: false, spec: false, lw: .7 }));
    surf(rr(260, 1280, 860, 30, 15), 260, 1280, 860, 30, ['#ffffff', '#c4ccd4', '#69727c'], { hatch: false, specA: 1 });
    X.save(); X.beginPath(); X.roundRect(250, 1350, 880, 380, 24); X.clip();
    const ig = X.createLinearGradient(0, 1350, 0, 1730); ig.addColorStop(0, '#2b2a2e'); ig.addColorStop(1, '#0e0d10'); X.fillStyle = ig; X.fillRect(250, 1350, 880, 380);
    line([260, 1560, 1120, 1560], 5, 'rgba(120,120,130,.6)');
    X.globalAlpha = .4; X.strokeStyle = '#ffffff'; X.lineCap = 'round'; X.lineWidth = 16; X.beginPath(); X.moveTo(320, 1700); X.lineTo(470, 1380); X.stroke(); X.lineWidth = 7; X.beginPath(); X.moveTo(380, 1710); X.lineTo(530, 1390); X.stroke();
    X.restore();
    X.lineWidth = LW * 1.1; X.strokeStyle = INK; X.beginPath(); X.roundRect(250, 1350, 880, 380, 24); X.stroke();
    surf(rr(130, 1812, 1120, 34, 10), 130, 1812, 1120, 34, DARK, { hatch: false, spec: false });
  }
  function burnerFront(t) {
    const fl = flameLevel(t); if (fl <= 0) return;
    glow(PX, 1060, 260, '90,160,255', .35 * fl);
    for (let k = 0; k < 11; k++) { const a = Math.PI * (.08 + .84 * k / 10), x = PX + Math.cos(a) * 150, y = 1084 + Math.sin(a) * 14; flame(x, y, 46 * fl, 11 + 3 * fl, t, k); }
    // grades de ferro por cima
    [PX - 210, PX + 210].forEach(x => surf(rr(x - 9, 1040, 18, 42, 6), x - 9, 1040, 18, 42, IRON, { hatch: false, spec: false, rim: false, lw: .8 }));
  }
  function grateMain() {
    surf(rr(PX - 260, 1040, 520, 16, 7), PX - 260, 1040, 520, 16, IRON, { hatch: false, spec: false, rim: false, lw: .8 });
    [PX - 210, PX + 210].forEach(x => surf(rr(x - 9, 1040, 18, 42, 6), x - 9, 1040, 18, 42, IRON, { hatch: false, spec: false, rim: false, lw: .8 }));
  }

  // ---------- panela de cobre ----------
  function potGeneric(cx, rc, rx, ry, h, inside, o = {}) {
    const by = rc + h, br = rx * .93, bry = ry * .4;
    const body = () => { X.moveTo(cx - rx, rc); X.lineTo(cx - br, by); X.ellipse(cx, by, br, bry, 0, Math.PI, 0, true); X.lineTo(cx + rx, rc); X.ellipse(cx, rc, rx, ry, 0, 0, Math.PI, false); X.closePath(); };
    // alças laterais
    [-1, 1].forEach(d => { X.save(); X.lineCap = 'round'; X.beginPath(); X.moveTo(cx + d * (rx - 6), rc + h * .18); X.quadraticCurveTo(cx + d * (rx + rx * .2), rc + h * .2, cx + d * (rx - 4), rc + h * .5); X.lineWidth = rx * .085 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = rx * .085; X.strokeStyle = '#e39a62'; X.stroke(); X.lineWidth = rx * .025; X.strokeStyle = 'rgba(255,235,210,.8)'; X.stroke(); X.restore(); });
    // interior
    X.save(); X.beginPath(); X.ellipse(cx, rc, rx - 4, ry - 3, 0, 0, TAU); X.clip();
    const g = X.createLinearGradient(cx - rx, rc - ry, cx + rx, rc + ry); g.addColorStop(0, '#6e3014'); g.addColorStop(.55, '#b8612f'); g.addColorStop(1, '#f0a878'); X.fillStyle = g; X.fillRect(cx - rx, rc - ry, rx * 2, ry * 2);
    X.save(); X.globalAlpha = .4; line([cx - rx * .5, rc - ry * .7, cx + rx * .3, rc - ry * .86], ry * .08, '#ffd9b8'); X.restore();
    if (inside) inside();
    X.restore();
    // corpo de cobre com faixas
    surf(body, cx - rx, rc, rx * 2, h + ry, COPPER, { specA: .4, hatch: true });
    X.save(); X.beginPath(); body(); X.clip();
    [[.12, .55, 'rgba(255,235,215,.55)'], [.2, .1, 'rgba(255,255,255,.7)'], [.7, .25, 'rgba(120,50,20,.25)'], [.84, .5, 'rgba(255,200,150,.35)']].forEach(([u, w, c]) => { X.fillStyle = c; X.fillRect(cx - rx + rx * 2 * u, rc, rx * 2 * w * .12, h + ry * 1.5); });
    X.restore();
    // aro
    X.save(); X.beginPath(); X.ellipse(cx, rc, rx, ry, 0, 0, TAU); X.lineWidth = Math.max(6, rx * .05) + LW * 1.6; X.strokeStyle = INK; X.stroke(); X.lineWidth = Math.max(6, rx * .05); X.strokeStyle = '#eaa56f'; X.stroke(); X.lineWidth = Math.max(2, rx * .014); X.strokeStyle = 'rgba(255,240,220,.9)'; X.beginPath(); X.ellipse(cx, rc, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.75); X.stroke(); X.restore();
    // rebites
    [-1, 1].forEach(d => [0, 1].forEach(j => surf(ell(cx + d * (rx - rx * .05), rc + h * (.2 + j * .26), rx * .018 + 2, rx * .018 + 2), cx - 4, rc, 8, 8, STEEL, { hatch: false, spec: false, rim: false, lw: .5 })));
  }
  // estado da massa
  const DUMP = [];
  function massaState(t) {
    let lv = .5 * E.io(p(t, T.condensado - .02, T.uma2 - T.condensado - .1));
    const bt = E.io(p(t, T.manteiga + .35, .8)); lv += .06 * bt;
    let cocoa = 0; DUMP.forEach(d => { const u = E.o(p(t, d + .14, .25)); lv += .035 * u; cocoa += u / 4; });
    lv -= .05 * E.io(p(t, T.mexendo, 5));
    const mixU = E.io(p(t, T.mexendo - .2, 1.0));
    let col = mix(MILK, '#f4d27e', .3 * bt);
    col = mix(col, CHOCC, cocoa * (.12 + .88 * mixU));
    const thick = E.io(p(t, T.segredo, 4));
    return { lv, col, cocoa, mixU, thick, sy: RC + lerp(120, 25, lv) };
  }
  function trailPts(sy) { const pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40; pts.push([PX - 215 + 430 * u, sy + (-34 + 46 * Math.sin(u * Math.PI) - 8 * u) * PRY / 100]); } return pts; }
  function massaInside(t, m) {
    if (m.lv <= .001) return;
    const sy = m.sy, rx = PR * lerp(.9, .98, m.lv), ry = PRY * .9;
    const c = m.col, G = tri(c);
    const g = X.createLinearGradient(PX - rx, sy - ry, PX + rx * .4, sy + ry); g.addColorStop(0, G[0]); g.addColorStop(.5, G[1]); g.addColorStop(1, G[2]);
    X.fillStyle = g; X.beginPath(); X.ellipse(PX, sy, rx, ry, 0, Math.PI, TAU); X.lineTo(PX + PR + 30, RC + PRY + 40); X.lineTo(PX - PR - 30, RC + PRY + 40); X.closePath(); X.fill();
    X.lineWidth = LW * .8; X.strokeStyle = 'rgba(30,22,18,.6)'; X.beginPath(); X.ellipse(PX, sy, rx, ry, 0, Math.PI * 1.02, Math.PI * 1.98); X.stroke();
    // redemoinhos de mexer
    const stir = p(t, T.mexendo - .2, .2) * (1 - p(t, T.parar + .5, .4));
    for (let k = 0; k < 4; k++) { const a0 = -t * 6 * stir - t * .3 + k * 1.6; X.strokeStyle = k % 2 ? 'rgba(255,240,220,.45)' : 'rgba(40,15,5,.25)'; X.lineWidth = 5; X.beginPath(); X.ellipse(PX, sy + 10, rx * (.75 - k * .15), ry * (.75 - k * .15), 0, a0, a0 + 1.9); X.stroke(); }
    // pó de chocolate em montinhos (antes de misturar)
    DUMP.forEach((d, k) => { const u = E.back(p(t, d + .14, .25)) * (1 - m.mixU); if (u <= 0) return; const x = PX - 90 + k * 60, y = sy - 6 + (k % 2) * 16; X.save(); X.globalAlpha = u > 1 ? 1 : u; surf(ell(x, y, 50 * u, 22 * u), x - 50, y - 22, 100, 44, ['#a26a44', '#7a4424', '#4a2410'], { hatch: false, rim: false, spec: false, lw: .5 }); for (let j = 0; j < 8; j++) { X.fillStyle = 'rgba(60,25,10,.5)'; X.fillRect(x - 36 + rnd(j + k * 9) * 72, y - 12 + rnd(j * 3 + k) * 20, 3, 3); } X.restore(); });
    // manteiga derretendo
    const bm = p(t, T.manteiga + .28, 1.4);
    if (bm > 0 && bm < 1) { X.save(); X.globalAlpha = 1 - bm; X.fillStyle = 'rgba(255,224,110,.85)'; X.beginPath(); X.ellipse(PX + 50, sy + 2, 40 + 120 * E.o(bm), 14 + 30 * E.o(bm), 0, 0, TAU); X.fill(); X.restore(); const cs = 1 - E.io(bm); if (cs > 0) surf(rr(PX + 50 - 36 * cs, sy - 30 * cs, 72 * cs, 44 * cs, 8 * cs), PX + 14, sy - 30, 72, 44, BUTTER, { hatch: false, lw: .6, specA: .9 }); }
    // brilho especular da massa
    X.save(); X.globalAlpha = .55 + .3 * m.thick; X.strokeStyle = '#ffffff'; X.lineCap = 'round'; X.lineWidth = 9; X.beginPath(); X.ellipse(PX - 30, sy - 4, rx * .62, ry * .5, 0, Math.PI * 1.1, Math.PI * 1.45); X.stroke(); X.lineWidth = 5; X.beginPath(); X.ellipse(PX - 20, sy, rx * .45, ry * .35, 0, Math.PI * 1.15, Math.PI * 1.35); X.stroke(); X.restore();
    // bolhas
    const bub = p(t, T.fogo + .4, .5) * (1 - p(t, T.despeja, .3));
    if (bub > 0) for (let k = 0; k < 9; k++) { const sp = .7 + rnd(k) * .6, u = (t * sp + rnd(k * 5.1)) % 1, cyc = Math.floor(t * sp + rnd(k * 5.1)); const bx = PX + (rnd(k * 3 + cyc) - .5) * rx * 1.5, by = sy + (rnd(k * 7 + cyc) - .5) * ry * 1.1; if (u < .8) { const r = 4 + 12 * E.o(u / .8) * (k % 3 ? 1 : 1.6); X.save(); X.globalAlpha = bub; surf(ell(bx, by, r, r * .7), bx - r, by - r, r * 2, r * 1.4, tri(mix(c, '#ffffff', .15)), { hatch: false, rim: false, lw: .5, specA: .9 }); X.restore(); } else { X.save(); X.globalAlpha = bub * (1 - (u - .8) / .2); X.strokeStyle = 'rgba(255,230,210,.8)'; X.lineWidth = 3; X.beginPath(); X.ellipse(bx, by, 22 * (u - .6), 10 * (u - .6), 0, 0, TAU); X.stroke(); X.restore(); } }
    // o caminho da colher (massa desgruda e mostra o fundo)
    const hu = E.io(p(t, T.passa - .05, T.desgruda - T.passa + .25));
    if (hu > 0 && t < T.despeja) {
      const pts = trailPts(sy), n = Math.max(1, Math.ceil(hu * 40)), hk = hu * 40 + 8 * p(t, T.desgruda + .15, .6);
      const W = 64 * (PRY / 100) * (1 - .12 * E.io(p(t, T.isso, 1.2)));
      const ws = []; for (let k = 0; k <= n; k++) ws.push(W * E.o(cl((hk - k) / 7)) * E.o(cl((k + 1) / 4)) * (1 + .16 * (rnd(k * 3.7) - .5)));
      const top = k => pts[k][1] - ws[k] * .44, bot = k => pts[k][1] + ws[k] * .3;
      const groove = () => { X.beginPath(); X.moveTo(pts[0][0], top(0)); for (let k = 1; k <= n; k++) X.lineTo(pts[k][0], top(k)); for (let k = n; k >= 0; k--) X.lineTo(pts[k][0], bot(k)); X.closePath(); };
      const edge = (f) => { X.beginPath(); X.moveTo(pts[0][0], f(0)); for (let k = 1; k <= n; k++) X.lineTo(pts[k][0], f(k)); };
      X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
      groove(); X.fillStyle = '#b2612d'; X.fill();
      X.save(); groove(); X.clip();
      for (let k = 0; k < 6; k++) { const q = pts[Math.min(n, 4 + k * 6)]; if (!q) break; line([q[0] - 30, q[1] - 2, q[0] + 26, q[1] - 4], 3, 'rgba(255,205,160,.28)'); }
      edge(top); X.lineWidth = W * .55; X.strokeStyle = 'rgba(28,9,2,.38)'; X.stroke();
      edge(top); X.lineWidth = W * .26; X.strokeStyle = 'rgba(28,9,2,.55)'; X.stroke();
      edge(bot); X.lineWidth = W * .14; X.strokeStyle = 'rgba(28,9,2,.3)'; X.stroke();
      X.restore();
      edge(top); X.lineWidth = LW * .9; X.strokeStyle = INK; X.stroke();
      edge(bot); X.lineWidth = LW * .6; X.strokeStyle = 'rgba(30,22,18,.7)'; X.stroke();
      // dobras de massa irregulares nas bordas
      const lip = mix(c, '#ffffff', .12);
      const ridge = (f, dy, wf) => { X.beginPath(); for (let k = 0; k <= n; k++) { const yy = f(k) + dy * ws[k] + Math.sin(k * 1.9) * ws[k] * .03; k ? X.lineTo(pts[k][0], yy) : X.moveTo(pts[k][0], yy); } };
      [[top, -.06, .2], [bot, .06, .16]].forEach(([f, dy, wf]) => {
        ridge(f, dy + .03, wf); X.lineWidth = W * wf + 4; X.strokeStyle = 'rgba(25,8,2,.35)'; X.stroke();
        ridge(f, dy, wf); X.lineWidth = W * wf; X.strokeStyle = lip; X.stroke();
        ridge(f, dy - wf * .35, wf); X.lineWidth = Math.max(2, W * wf * .22); X.strokeStyle = 'rgba(255,232,210,.5)'; X.stroke(); });
      for (let k = 3; k < n; k += 7) { const w = ws[k]; if (w < 8) continue; const x = pts[k][0] + (rnd(k) - .5) * 10, yy = top(k) - w * .1; X.fillStyle = lip; X.beginPath(); X.ellipse(x, yy, w * .22, w * .1, 0, 0, TAU); X.fill(); X.strokeStyle = 'rgba(255,232,210,.5)'; X.lineWidth = 3; X.beginPath(); X.ellipse(x, yy, w * .16, w * .06, 0, Math.PI * 1.15, Math.PI * 1.8); X.stroke(); }
      X.restore();
      const sh = p(t, T.fundo - .05, .6); if (sh > 0 && sh < 1) { const k = Math.round(sh * 40); sparkle(pts[k][0], pts[k][1] - 4, .9 * Math.sin(sh * Math.PI)); }
    }
  }
  function woodSpoon(tx, ty, ang, len, sc = 1) {
    X.save(); X.translate(tx, ty); X.rotate(ang); X.scale(sc, sc);
    surf(rr(-13, -len, 26, len - 30, 13), -13, -len, 26, len, WOODL, { hatch: false, specA: .5 });
    X.save(); X.beginPath(); X.roundRect(-13, -len, 26, len - 30, 13); X.clip(); X.strokeStyle = 'rgba(120,64,24,.35)'; X.lineWidth = 2; X.beginPath(); for (let y = -len; y < -30; y += 14) X.lineTo(Math.sin(y * .05) * 5, y); X.stroke(); X.restore();
    surf(ell(0, -10, 38, 54), -38, -64, 76, 108, WOODL, { specA: .5 });
    surf(ell(0, -12, 24, 36), -24, -48, 48, 72, WOOD, { hatch: false, rim: false, lw: .5, specA: .3 });
    X.restore();
  }
  function spoonMain(t, m) {
    const inA = E.back(p(t, T.mexendo - .35, .35)), outA = E.i(p(t, T.desgruda + .55, .35));
    if (inA <= 0 || outA >= 1) return;
    const sy = m.sy; let tx, ty;
    const stirU = (t - (T.mexendo - .2)) * 6.5, amp = 1 - p(t, T.parar + .4, .5);
    tx = PX + Math.cos(stirU) * 150 * amp; ty = sy + 6 + Math.sin(stirU) * 46 * amp;
    // passa a colher atravessando
    const pre = E.io(p(t, T.quando, .45)), hu = E.io(p(t, T.passa - .05, T.desgruda - T.passa + .25)), pts = trailPts(sy);
    if (pre > 0) { const st = pts[0]; tx = lerp(tx, st[0], pre); ty = lerp(ty, st[1], pre) - 30 * pre * (1 - p(t, T.passa - .1, .1)); }
    if (hu > 0) { const k = Math.min(40, Math.floor(hu * 40)); tx = pts[k][0]; ty = pts[k][1]; }
    const ang = .72 + Math.sin(stirU) * .1 * amp;
    const ex = (1 - inA) * -500 - outA * 700;
    // esteira na massa
    X.save(); X.globalAlpha = .8; X.strokeStyle = mix(m.col, '#ffffff', .3); X.lineWidth = 6; X.beginPath(); X.ellipse(tx, ty + 6, 46, 16, 0, 0, Math.PI); X.stroke(); X.restore();
    woodSpoon(tx + 0 * ex, ty + ex, ang, 560);
    X.save(); X.fillStyle = m.col; X.beginPath(); X.ellipse(tx, ty + 14, 44, 16, 0, 0, Math.PI); X.fill(); X.restore();
  }
  function stirArrows(t) {
    const a = p(t, T.mexendo - .1, .3) * (1 - p(t, T.parar + .45, .3)); if (a <= 0) return;
    for (let k = 0; k < 2; k++) {
      const a0 = -t * 3.2 + k * Math.PI, a1 = a0 + 1.9, rx = PR + 60, ry = PRY + 46, cy = RC + 10;
      X.save(); X.globalAlpha = a; X.lineCap = 'round';
      X.beginPath(); X.ellipse(PX, cy, rx, ry, 0, a0, a1); X.lineWidth = 22; X.strokeStyle = INK; X.stroke(); X.lineWidth = 13; X.strokeStyle = '#ffffff'; X.stroke();
      const ex = PX + Math.cos(a1) * rx, ey = cy + Math.sin(a1) * ry, dx = -Math.sin(a1) * rx, dy = Math.cos(a1) * ry, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      X.beginPath(); X.moveTo(ex + ux * 34, ey + uy * 34); X.lineTo(ex - uy * 24, ey + ux * 24); X.lineTo(ex + uy * 24, ey - ux * 24); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
      X.restore();
    }
  }
  function potMain(t) {
    if (t > T.despeja + .5 || !vis(300, 600, 1100, 1120)) return;
    const land = p(t, T.panela - .26, .26), sq = bump(t, T.panela, .3);
    if (land <= 0) return;
    const dy = -260 * (1 - E.i(land));
    const m = massaState(t);
    shadow(PX, 1060, 300 * (.4 + .6 * land), 22, .4 * land);
    X.save(); X.translate(PX, BY + BRY); X.scale(1 + sq * .07, 1 - sq * .09); X.translate(-PX, -(BY + BRY) + dy);
    potGeneric(PX, RC, PR, PRY, BY - RC, () => massaInside(t, m));
    X.restore();
    if (land >= 1) { spoonMain(t, m); stirArrows(t); }
    if (t > T.panela && t < T.panela + .6) for (let k = 0; k < 6; k++) { const u = p(t, T.panela, .5); X.save(); X.globalAlpha = .6 * (1 - u); X.fillStyle = '#ffffff'; X.beginPath(); X.ellipse(PX + (k - 2.5) * 110 * (1 + u), 1072 - 20 * u, 30 + 30 * u, 12, 0, 0, TAU); X.fill(); X.restore(); }
    // vapor
    const st = p(t, T.fogo + 1, .8); if (st > 0) steam(PX, RC - 40, 220, t, 3, .5 * st, 90);
    // FUNDO: etiqueta apontando o fundo aparecendo
    const fa = E.back(p(t, T.fundo - .08, .35)) * (1 - E.i(p(t, T.ta - .15, .25)));
    if (fa > 0) { const pts = trailPts(m.sy), q = pts[20]; X.save(); X.translate(q[0] + 4, q[1] - 66); X.scale(fa, fa); X.translate(0, Math.sin(t * 6) * 4);
      surf(rr(-82, -62, 164, 50, 25), -82, -62, 164, 50, ['#ffffff', '#fff6ea', '#e6d2b4'], { hatch: false, lw: .7, specA: .4 }); txt('FUNDO', 0, -36, 30, { fill: '#8a4520' });
      X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(-14, -14); X.lineTo(14, -14); X.lineTo(0, 10); X.closePath(); X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.restore(); ring(t, q[0], q[1], T.fundo, 20, 120, '#ffe2b0', .6); }
  }

  // ---------- ingredientes ----------
  function pourer(lx, ly, tilt, mirror, drawBody) { X.save(); X.translate(lx, ly); if (mirror) X.scale(-1, 1); X.rotate(-tilt); drawBody(); X.restore(); }
  function stream(x0, y0, x1, y1, w, col, a, t) {
    if (a <= 0) return; X.save(); X.globalAlpha *= a;
    const pth = () => { X.beginPath(); X.moveTo(x0, y0); X.bezierCurveTo(x0 - 6, y0 + 50, x1 + Math.sin(t * 9) * 4, (y0 + y1) / 2, x1, y1); };
    X.lineCap = 'round'; pth(); X.lineWidth = w + LW * 1.6; X.strokeStyle = INK; X.stroke(); pth(); X.lineWidth = w; X.strokeStyle = col; X.stroke();
    X.save(); X.translate(-w * .22, 0); pth(); X.lineWidth = w * .26; X.strokeStyle = 'rgba(255,255,255,.75)'; X.stroke(); X.restore();
    X.save(); X.translate(w * .25, 0); pth(); X.lineWidth = w * .18; X.strokeStyle = 'rgba(80,40,10,.18)'; X.stroke(); X.restore();
    X.restore();
    X.save(); X.globalAlpha *= a; for (let k = 0; k < 4; k++) { const u = (t * 2.4 + k / 4) % 1; X.fillStyle = col; X.strokeStyle = INK; X.lineWidth = 2; X.beginPath(); X.ellipse(x1 + (k - 1.5) * 22 * u * 2, y1 - 4, w * .7 * (1 - u) + 6, 6 + 4 * (1 - u), 0, 0, TAU); X.fill(); X.stroke(); } X.restore();
  }
  function canBody(open) {
    // lata: bico (canto da tampa) na origem, corpo para a direita/baixo
    surf(rr(0, 10, 170, 210, 12), 0, 10, 170, 210, STEEL, { specA: .7 });
    X.save(); X.beginPath(); X.roundRect(0, 10, 170, 210, 12); X.clip();
    const lg = X.createLinearGradient(0, 0, 170, 0); lg.addColorStop(0, '#fffaf0'); lg.addColorStop(.5, '#fbeed6'); lg.addColorStop(1, '#d9c4a0'); X.fillStyle = lg; X.fillRect(0, 50, 170, 140);
    X.fillStyle = '#E53935'; X.fillRect(0, 54, 170, 24); X.fillStyle = '#3b7dd8'; X.fillRect(0, 168, 170, 18);
    X.restore();
    txt('LEITE', 85, 104, 30, { fill: '#3b7dd8' }); txt('CONDENSADO', 85, 138, 21, { maxW: 150, fill: INK });
    for (let k = 0; k < 3; k++) line([6, 26 + k * 7, 164, 26 + k * 7], 2, 'rgba(80,90,100,.35)');
    line([20, 60, 20, 200], 8, 'rgba(255,255,255,.55)');
    surf(ell(85, 10, 85, 16), 0, -6, 170, 32, ['#ffffff', '#cfd6dd', '#7c8691'], { hatch: false, rim: false, lw: .8 });
    X.fillStyle = '#f6e7c4'; X.beginPath(); X.ellipse(85, 10, 72, 12, 0, 0, TAU); X.fill();
    // tampa aberta (dobrada para trás)
    X.save(); X.translate(150, 10); X.rotate(-1.9 * open); surf(ell(-70, 0, 70, 13), -140, -13, 140, 26, STEEL, { hatch: false, rim: false, lw: .7, specA: .9 }); X.restore();
  }
  function cocoaTin(x, y, s) {
    X.save(); X.translate(x, y); X.scale(s, s);
    shadow(0, 100, 90, 10, .3);
    surf(rr(-75, -95, 150, 195, 14), -75, -95, 150, 195, ['#a0663e', '#6a3418', '#2e1206'], { specA: .5 });
    X.save(); X.beginPath(); X.roundRect(-75, -95, 150, 195, 14); X.clip(); X.fillStyle = '#fbf0d8'; X.fillRect(-75, -40, 150, 96); X.fillStyle = RED; X.fillRect(-75, 40, 150, 16); X.restore();
    txt('CHOCOLATE', 0, -18, 22, { maxW: 130, fill: '#5e2c14' }); txt('EM PÓ', 0, 14, 26, { fill: '#5e2c14' });
    surf(ell(0, -95, 75, 14), -75, -109, 150, 28, ['#c8875c', '#7a3e1e', '#3a1a0b'], { hatch: false, rim: false, lw: .8 });
    X.fillStyle = '#5a2a12'; X.beginPath(); X.ellipse(0, -95, 62, 9, 0, 0, TAU); X.fill();
    X.restore();
  }
  function ingredients(t) {
    if (t < T.lata - .6 || t > T.cento + 1.2) return;
    const m = massaState(t), sY = m.sy;
    // 1) lata de leite condensado
    { const a = E.back(p(t, T.lata - .12, .4)), out = E.i(p(t, T.uma2 - .1, .35)), tilt = 1.95 * E.io(p(t, T.leite - .25, .32)) * (1 - E.io(p(t, T.uma2 - .2, .25)));
      if (a > 0 && out < 1) { const lx = 770 + 520 * (1 - a) + 700 * out, ly = 640 - 200 * out;
        stream(lx, ly + 4, lx - 26, sY, 36, '#f6e6bf', p(t, T.condensado - .04, .08) * (1 - p(t, T.uma2 - .22, .08)), t);
        pourer(lx, ly, tilt, false, () => canBody(p(t, T.lata + .1, .25)));
        ring(t, lx + 85, ly + 110, T.lata, 60, 190, '#ffffff', .5); } }
    // 2) colher com manteiga
    { const a = E.back(p(t, T.colher - .1, .4)), out = E.i(p(t, T.manteiga + .4, .35)), tip = E.io(p(t, T.manteiga - .12, .16)) * (1 - E.io(p(t, T.manteiga + .25, .2)));
      if (a > 0 && out < 1) { const bx = 790 + 520 * (1 - a) + 700 * out, by = 700 - 120 * out;
        X.save(); X.translate(bx, by); X.rotate(.55 * tip - .08);
        surf(rr(30, -10, 250, 20, 10), 30, -10, 250, 20, STEEL, { hatch: false, specA: .9 });
        surf(ell(0, 0, 58, 36), -58, -36, 116, 72, STEEL, { hatch: false, specA: .9 });
        X.fillStyle = 'rgba(80,90,100,.35)'; X.beginPath(); X.ellipse(0, 4, 42, 24, 0, 0, TAU); X.fill();
        if (t < T.manteiga - .02) surf(rr(-32, -58, 64, 50, 8), -32, -58, 64, 50, BUTTER, { hatch: false, specA: .9 });
        X.restore(); }
      const f = p(t, T.manteiga - .02, .3); if (f > 0 && f < 1) { const x = lerp(790, PX + 50, f), y = lerp(650, sY - 10, E.i(f)); X.save(); X.translate(x, y); X.rotate(f * 2.4); surf(rr(-32, -25, 64, 50, 8), -32, -25, 64, 50, BUTTER, { hatch: false, specA: .9 }); X.restore(); }
      if (t > T.manteiga + .27 && t < T.manteiga + .9) { ring(t, PX + 50, sY, T.manteiga + .27, 20, 140, '#fff3b0', .5); for (let k = 0; k < 6; k++) { const u = p(t, T.manteiga + .27, .45); X.save(); X.globalAlpha = 1 - u; X.fillStyle = '#f7e9c6'; X.strokeStyle = INK; X.lineWidth = 2; X.beginPath(); X.arc(PX + 50 + Math.cos(k * 1.05 - 2.8) * 90 * u, sY - 10 - Math.sin(k * .5 + .5) * 90 * Math.sin(u * Math.PI), 9 * (1 - u) + 3, 0, TAU); X.fill(); X.stroke(); X.restore(); } } }
    // 3) chocolate em pó: lata + colher medidora, 4 vezes
    { const a = E.back(p(t, T.quatro - .1, .4)), out = E.i(p(t, T.cento + .25, .4));
      if (a > 0 && out < 1) {
        cocoaTin(960 + 420 * (1 - a) + 600 * out, 640, 1);
        DUMP.forEach((d, k) => {
          const u = p(t, d - .2, .42); if (u <= 0 || u >= 1 || out > 0) return;
          const go = E.io(cl(u / .4)), back = E.io(cl((u - .62) / .38)), x = lerp(lerp(960, 770, go), 960, back), y = lerp(lerp(520, 690, go), 520, back) - 90 * Math.sin(go * Math.PI) * (1 - back);
          const flip = Math.sin(cl((u - .4) / .3) * Math.PI) * 2.3;
          X.save(); X.translate(x, y); X.rotate(-flip);
          surf(rr(20, -9, 190, 18, 9), 20, -9, 190, 18, ['#ff9b93', RED, '#9e1c19'], { hatch: false, specA: .8 });
          surf(ell(0, 0, 46, 28), -46, -28, 92, 56, STEEL, { hatch: false, specA: .9 });
          if (u < .5) surf(ell(0, -14, 36, 20), -36, -34, 72, 40, ['#a26a44', '#7a4424', '#4a2410'], { hatch: false, rim: false, spec: false, lw: .5 });
          X.restore();
          if (u > .45) for (let j = 0; j < 22; j++) { const v = (u - .45) / .55 - j * .012; if (v <= 0 || v >= 1) continue; X.fillStyle = j % 3 ? '#7a4424' : '#a26a44'; X.beginPath(); X.arc(770 + Math.sin(j * 4.1) * 30 * v, lerp(690, sY, v * v), 4 + rnd(j) * 4, 0, TAU); X.fill(); }
        });
        // contagem 1-2-3-4
        DUMP.forEach((d, k) => { const s = p(t, d - .02, .25), nx = DUMP[k + 1]; const gone = nx !== undefined ? p(t, nx - .02, .08) : p(t, T.po + .5, .3); if (s <= 0 || gone >= 1) return;
          X.save(); X.translate(640, 470); X.globalAlpha = 1 - gone; const sc = E.back(s) * (1 + .1 * bump(t, d, .2)); X.scale(sc, sc); X.rotate(-.08 + k * .05);
          surf(ell(0, 0, 76, 76), -76, -76, 152, 152, CREAM, { hatch: false, specA: .5, lw: 1 }); txt(String(k + 1), 0, 6, 104, { fill: RED, sw: 10, stroke: INK });
          X.restore();
          for (let j = 0; j < 4; j++) { const on = t > DUMP[j] - .02; surf(ell(588 + j * 35, 576, 11, 11), 577 + j * 35, 565, 22, 22, on ? REDP : CREAM, { hatch: false, spec: false, rim: false, lw: .6, alpha: 1 - gone }); } });
        // nuvem de pó
        const cu = p(t, T.po - .08, 1.1); if (cu > 0 && cu < 1) for (let k = 0; k < 14; k++) { const an = k / 14 * TAU, r = 40 + 230 * E.o(cu) * (.6 + .4 * rnd(k)); X.save(); X.globalAlpha = .8 * (1 - cu); surf(ell(PX + Math.cos(an) * r, sY - 60 + Math.sin(an) * r * .4 - 80 * cu, 56 + 40 * cu, 40 + 30 * cu), PX - 56, sY - 100, 112, 80, ['#d8b49a', '#a8785a', '#7a4c30'], { hatch: false, rim: false, spec: false, line: k % 3 === 0, lw: .5 }); X.restore(); }
        // selo 50% cacau
        const s = p(t, T.cinquenta - .04, .2); if (s > 0) {
          const sc = lerp(2, 1, E.o(s)) * (1 + .05 * bump(t, T.cento, .25));
          X.save(); X.translate(880, 410); X.rotate(-.16 + Math.sin(t * 1.5) * .02); X.scale(sc, sc);
          shadow(6, 12, 120, 120, .3);
          const sp = () => { for (let i = 0; i <= 44; i++) { const an = i / 44 * TAU, r = i % 2 ? 108 : 120; i ? X.lineTo(Math.cos(an) * r, Math.sin(an) * r) : X.moveTo(Math.cos(an) * r, Math.sin(an) * r); } X.closePath(); };
          surf(sp, -120, -120, 240, 240, ['#c98a5c', '#6a3418', '#2e1206'], { hatch: false, specA: .45 });
          X.save(); X.setLineDash([9, 7]); X.strokeStyle = 'rgba(255,230,200,.85)'; X.lineWidth = 4; X.beginPath(); X.arc(0, 0, 90, 0, TAU); X.stroke(); X.restore();
          txt('50%', 0, -14, 70, { fill: '#ffffff', sw: 8, stroke: INK }); txt('CACAU', 0, 42, 32, { fill: '#ffd58a' });
          X.restore(); ring(t, 880, 410, T.cinquenta, 120, 240, '#ffd58a', .5);
        }
      } }
  }
  // caderno de receita (checklist)
  const ITENS = [['Leite condensado', 'condensado'], ['1 col. manteiga', 'manteiga'], ['4 col. chocolate', 'po'], ['50% cacau', 'cinquenta']];
  function notebook(t) {
    const a = E.back(p(t, T.anota - .05, .45)), out = E.i(p(t, T.fogo - .3, .35)); if (a <= 0 || out >= 1 || !vis(60, 340, 420, 820)) return;
    X.save(); X.translate(240 - 500 * out, 380); X.rotate(-.035 + Math.sin(t * 1.3) * .008); X.scale(a, a); X.translate(-240, -380);
    // barbante e prego
    line([240, 330, 150, 392], 3, '#8a6a4a'); line([240, 330, 330, 392], 3, '#8a6a4a'); surf(ell(240, 330, 9, 9), 231, 321, 18, 18, STEEL, { hatch: false, lw: .6 });
    X.fillStyle = 'rgba(30,60,50,.25)'; X.beginPath(); X.roundRect(102, 396, 290, 400, 12); X.fill();
    surf(rr(92, 384, 290, 400, 12), 92, 384, 290, 400, CREAM, { specA: .35 });
    for (let k = 0; k < 7; k++) line([104, 480 + k * 44, 370, 480 + k * 44], 2, 'rgba(110,170,200,.35)');
    line([132, 398, 132, 776], 2, 'rgba(229,57,53,.4)');
    for (let k = 0; k < 7; k++) { const x = 120 + k * 38; X.save(); X.lineCap = 'round'; X.beginPath(); X.ellipse(x, 388, 8, 16, 0, Math.PI * 1.1, Math.PI * 2.9); X.lineWidth = 9; X.strokeStyle = INK; X.stroke(); X.lineWidth = 5; X.strokeStyle = '#d8dee4'; X.stroke(); X.restore(); }
    txt('BRIGADEIRO', 240, 436, 34, { fill: RED, maxW: 250 });
    const ul = E.o(p(t, T.anota + .1, .5)); if (ul > 0) { X.save(); X.lineCap = 'round'; X.beginPath(); for (let k = 0; k <= 20 * ul; k++) X.lineTo(120 + k * 12, 460 + Math.sin(k * 1.4) * 3); X.lineWidth = 4; X.strokeStyle = RED; X.stroke(); X.restore(); }
    ITENS.forEach(([s, key], k) => {
      const y = 506 + k * 66, tc = T[key], done = p(t, tc - .02, .25);
      surf(rr(110, y - 17, 34, 34, 8), 110, y - 17, 34, 34, ['#ffffff', '#f6f1e6', '#d8ccb4'], { hatch: false, spec: false, rim: false, lw: .7 });
      if (done > 0) { const u = E.o(done), b = 1 + .4 * bump(t, tc, .3); X.save(); X.translate(127, y); X.scale(b, b); line([-12, -2, -12 + 9 * cl(u * 2), -2 + 10 * cl(u * 2)], 7, RED); if (u > .5) line([-3, 8, -3 + 22 * cl(u * 2 - 1), 8 - 26 * cl(u * 2 - 1)], 7, RED); X.restore(); }
      X.save(); X.globalAlpha = done > 0 ? 1 : .55; txt(s, 156, y + 1, 26, { align: 'left', maxW: 214 }); X.restore();
    });
    // lápis escrevendo
    const pw = p(t, T.anota, .7); if (pw < 1) { const px = 120 + 240 * E.o(pw), py = 458; X.save(); X.translate(px, py); X.rotate(-.7 + Math.sin(t * 30) * .05);
      surf(rr(-8, -150, 16, 130, 4), -8, -150, 16, 130, GOLD, { hatch: false, spec: false, lw: .6 }); surf(poly([-8, -20, 8, -20, 0, 2]), -8, -20, 16, 22, WOODL, { hatch: false, spec: false, rim: false, lw: .6 }); surf(rr(-8, -170, 16, 22, 4), -8, -170, 16, 22, ROSE, { hatch: false, spec: false, rim: false, lw: .6 }); X.restore(); }
    X.restore();
    ITENS.forEach(([, key], k) => ring(t, 127 - 500 * out, 506 + k * 66, T[key], 10, 60, RED, .45));
  }
  function timer(t) {
    const a = E.back(p(t, T.isso - .05, .45)), out = E.i(p(t, T.despeja - .2, .3)); if (a <= 0 || out >= 1) return;
    const x = 930, y = 560;
    X.save(); X.translate(x + 500 * out, y); X.scale(a, a); X.rotate(Math.sin(t * 20) * .02 * (t > T.dez ? 1 : 0));
    shadow(0, 130, 110, 12, .3);
    surf(rr(-22, -148, 44, 34, 10), -22, -148, 44, 34, STEEL, { hatch: false });
    surf(ell(0, 0, 128, 128), -128, -128, 256, 256, MINT, { specA: .7, lw: 1.1 });
    surf(ell(0, 0, 100, 100), -100, -100, 200, 200, CREAM, { hatch: false, specA: .4 });
    const sw = E.io(p(t, T.dez - .1, T.minutos - T.dez + .45));
    X.fillStyle = 'rgba(229,57,53,.25)'; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 96, -Math.PI / 2, -Math.PI / 2 + TAU * sw / 6); X.closePath(); X.fill();
    for (let k = 0; k < 12; k++) { const an = k / 12 * TAU - Math.PI / 2; line([Math.cos(an) * 80, Math.sin(an) * 80, Math.cos(an) * 94, Math.sin(an) * 94], k % 3 ? 3 : 6, INK); }
    const n = Math.round(10 * sw);
    txt(String(n), 0, -6, 84, { fill: RED });
    txt('MIN', 0, 52, 26, { fill: INK });
    const an = -Math.PI / 2 + TAU * sw / 6; line([0, 0, Math.cos(an) * 84, Math.sin(an) * 84], 7, INK);
    surf(ell(0, 0, 12, 12), -12, -12, 24, 24, REDP, { hatch: false, lw: .6 });
    X.restore();
    ring(t, x, y, T.minutos + .3, 130, 260, RED, .6);
  }

  // ---------- 1. gancho: brigadeiros que deram errado (bancada, origem ZB) ----------
  function hookPlate(t) {
    if (t > T.anota + 1 || !vis(ZB + 100, 800, ZB + 1000, 1200)) return;
    X.save(); X.translate(ZB, 0);
    const pop = E.back(p(t, -.2, .4));
    shadow(540, 1090, 360, 22, .35);
    X.save(); X.translate(540, 1070); X.scale(pop, pop); X.translate(-540, -1070);
    surf(ell(540, 1060, 330, 62), 210, 998, 660, 124, ['#ffffff', '#f6e8ec', '#c7a3ae'], { hatch: false, specA: .7 });
    X.save(); X.strokeStyle = 'rgba(200,120,140,.6)'; X.lineWidth = 4; X.beginPath(); X.ellipse(540, 1056, 260, 44, 0, 0, TAU); X.stroke(); X.restore();
    // duro e rachado (opaco, acinzentado)
    brig(390, 960, 108, { col: ['#a08070', '#6a4a3c', '#3a2620'], matte: true, n: 26, seed: 3 });
    X.save(); X.lineWidth = LW * .9; X.strokeStyle = INK; X.lineCap = 'round'; [[-60, -50, 1], [20, -80, -1], [50, 10, 1]].forEach(([dx, dy, d]) => { X.beginPath(); X.moveTo(390 + dx, 960 + dy); for (let s = 1; s < 5; s++) X.lineTo(390 + dx + s * 14 * d, 960 + dy + s * 12 + (s % 2 ? -8 : 6)); X.stroke(); }); X.restore();
    for (let k = 0; k < 5; k++) { X.save(); X.translate(300 + k * 40, 1065 + (k % 2) * 8); X.rotate(k); surf(poly([-8, -5, 7, -7, 9, 5, -6, 7]), -9, -7, 18, 14, ['#a08070', '#6a4a3c', '#3a2620'], { hatch: false, rim: false, spec: false, lw: .5 }); X.restore(); }
    // mole escorrendo
    const dr = .5 + .5 * Math.sin(t * 2.2);
    surf(() => { X.moveTo(560, 1050); X.bezierCurveTo(560, 980, 600, 930, 700, 930); X.bezierCurveTo(800, 930, 846, 990, 850, 1040); X.bezierCurveTo(856, 1060, 870, 1074, 870, 1100 + 20 * dr); X.quadraticCurveTo(858, 1116 + 20 * dr, 848, 1096 + 10 * dr); X.quadraticCurveTo(836, 1074, 800, 1076); X.bezierCurveTo(720, 1086, 620, 1088, 580, 1074); X.quadraticCurveTo(540, 1070, 560, 1050); X.closePath(); }, 556, 930, 314, 170, ['#9a5a34', '#5e2c14', '#2e1206'], { specA: .8 });
    sprinkles(700, 990, 120, 22, 5);
    surf(ell(866, 1120 + 34 * ((t * .8) % 1), 9, 13), 857, 1100, 18, 26, CHOC, { hatch: false, rim: false, lw: .5, alpha: 1 - (t * .8) % 1 });
    X.restore();
    // X vermelho
    const xs = p(t, T.errado - .04, .18);
    if (xs > 0) { const s = lerp(1.7, 1, E.o(xs)), a1 = cl(xs * 2), a2 = cl(xs * 2 - 1); X.save(); X.translate(560, 990); X.scale(s, s);
      const L = (ax, ay, bx, by, u) => { if (u <= 0) return; const ex = lerp(ax, bx, u), ey = lerp(ay, by, u); line([ax, ay, ex, ey], 64, INK); line([ax, ay, ex, ey], 48, RED); line([ax - 6, ay - 8, lerp(ax, bx, u * .92) - 6, lerp(ay, by, u * .92) - 8], 10, 'rgba(255,190,180,.8)'); };
      L(-290, -150, 290, 130, E.o(a1)); L(290, -150, -290, 130, E.o(a2)); X.restore(); ring(t, 560, 990, T.errado, 140, 420, RED, .6); }
    X.restore();
  }
  // bancada: decoração da parede (prateleira com potes e planta)
  function benchDecor(t) {
    if (!vis(ZB, 300, ZC, 760)) return;
    X.save(); X.translate(ZB, 0);
    shelf(120, 960, 560);
    jar(170, 420, 110, 140, '#4a2210', 'GRANULADO'); jar(310, 440, 100, 120, '#f5e2b6', 'AÇÚCAR'); jar(440, 452, 90, 108, '#6a3418', 'CACAU');
    plant(860, 560, t, .9);
    // forminhas empilhadas
    for (let k = 0; k < 4; k++) cup(640, 500 + k * 8, 110, 52, k % 2 ? ROSE : ['#fff2d8', '#f0cf98', '#c39a5e']);
    X.restore();
  }

  // ---------- 5. prato untado e esfriar (bancada) ----------
  function plateScene(t) {
    if (t < T.despeja - .8 || t > T.unta + 1 || !vis(ZB, 500, ZC, 1200)) return;
    X.save(); X.translate(ZB, 0);
    const cx = 540, cy = 1040;
    shadow(cx, cy + 50, 380, 24, .35);
    surf(ell(cx, cy, 350, 82), cx - 350, cy - 82, 700, 164, ['#ffffff', '#eaf7f2', '#9ccab8'], { hatch: false, specA: .7 });
    X.save(); X.strokeStyle = 'rgba(80,160,130,.6)'; X.lineWidth = 5; X.beginPath(); X.ellipse(cx, cy - 4, 280, 60, 0, 0, TAU); X.stroke(); X.restore();
    // brilho da manteiga (untado)
    const un = p(t, T.prato - .1, .3);
    if (un > 0) { X.save(); X.globalAlpha = .55 * un; X.fillStyle = 'rgba(255,226,120,.6)'; X.beginPath(); X.ellipse(cx, cy - 4, 270, 56, 0, 0, TAU); X.fill(); X.restore(); }
    const sw = p(t, T.untado - .08, .6); if (sw > 0 && sw < 1) { X.save(); X.beginPath(); X.ellipse(cx, cy, 350, 82, 0, 0, TAU); X.clip(); X.globalCompositeOperation = 'lighter'; const xx = lerp(cx - 420, cx + 420, sw); X.fillStyle = 'rgba(255,240,190,.7)'; X.beginPath(); X.moveTo(xx - 30, cy - 90); X.lineTo(xx + 50, cy - 90); X.lineTo(xx - 10, cy + 90); X.lineTo(xx - 90, cy + 90); X.closePath(); X.fill(); X.restore(); }
    for (let k = 0; k < 6; k++) { const u = p(t, T.untado + k * .07, .55); sparkle(cx - 280 + k * 112, cy - 40 + (k % 2) * 50, .7 * Math.sin(u * Math.PI)); }
    // massa no prato
    const f = E.o(p(t, T.despeja + .15, T.espera - T.despeja - .2)), cool = E.io(p(t, T.esfriar - .1, .8));
    if (f > 0) { const rx = 260 * Math.sqrt(f), ry = 54 * Math.sqrt(f), h = 30 * f;
      surf(() => { X.ellipse(cx, cy - 6, rx, ry, 0, 0, Math.PI); X.lineTo(cx - rx, cy - 6 - h * .3); X.ellipse(cx, cy - 6 - h, rx * .96, ry * .9, 0, Math.PI, TAU); X.closePath(); }, cx - rx, cy - h - ry, rx * 2, ry * 2 + h, mixP(['#a2643c', '#6a3418', '#2e1206'], ['#8a5434', '#5a2c16', '#2a1006'], cool), { specA: .7 - .3 * cool, hatch: false });
      X.save(); X.globalAlpha = .7 - .3 * cool; X.strokeStyle = '#ffffff'; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); X.ellipse(cx - 30, cy - 10 - h, rx * .6, ry * .45, 0, Math.PI * 1.1, Math.PI * 1.5); X.stroke(); X.restore();
      // vapor que diminui
      const sa = (1 - cool) * p(t, T.despeja + .5, .3); if (sa > 0) steam(cx, cy - 70, 300, t, 4, .75 * sa, 90);
      if (cool > 0) steam(cx, cy - 70, 120 * (1 - cool * .6), t, 2, .25 * (1 - cool), 80);
    }
    // panela despejando
    const inA = E.o(p(t, T.despeja - .25, .4)), outA = E.i(p(t, T.espera - .15, .4));
    if (inA > 0 && outA < 1) {
      const lx = 470 - 700 * (1 - inA) - 800 * outA, ly = 780 - 100 * outA, tilt = .9 * E.io(p(t, T.despeja - .05, .3)) * (1 - outA);
      stream(lx + 4, ly + 10, cx - 30, cy - 20, 40, '#6a3418', p(t, T.despeja + .1, .1) * (1 - p(t, T.espera - .25, .1)), t);
      X.save(); X.translate(lx, ly); X.rotate(tilt); X.translate(-lx, -ly);
      potGeneric(lx - 175, ly, 175, 62, 135, () => { X.fillStyle = '#5e2c14'; X.fillRect(lx - 360, ly - 70, 370, 150); X.globalAlpha = .7; line([lx - 250, ly - 16, lx - 100, ly - 30], 8, '#c08060'); }, {});
      X.restore();
    }
    // termômetro + floco de gelo (esfriar)
    const ta = E.back(p(t, T.espera - .1, .4)), tout = E.i(p(t, T.unta - .15, .3));
    if (ta > 0 && tout < 1) {
      X.save(); X.translate(900 + 400 * tout, 640); X.scale(ta, ta); X.rotate(.06 + Math.sin(t * 1.4) * .02);
      shadow(0, 200, 60, 8, .25);
      surf(rr(-34, -190, 68, 340, 34), -34, -190, 68, 340, ['#ffffff', '#eef4f8', '#aebfcc'], { hatch: false, specA: .9 });
      for (let k = 0; k < 8; k++) line([10, -150 + k * 34, 24, -150 + k * 34], 3, INK);
      const lvl = lerp(-150, 60, cool);
      X.save(); X.beginPath(); X.roundRect(-12, -170, 24, 290, 12); X.clip(); X.fillStyle = 'rgba(200,220,235,.6)'; X.fillRect(-12, -170, 24, 290); X.fillStyle = mix('#E53935', '#3b8be0', cool); X.fillRect(-12, lvl, 24, 300); X.restore();
      X.lineWidth = 3; X.strokeStyle = INK; X.beginPath(); X.roundRect(-12, -170, 24, 290, 12); X.stroke();
      surf(ell(0, 160, 46, 46), -46, 114, 92, 92, tri(mix('#E53935', '#3b8be0', cool)), { hatch: false, specA: .9 });
      X.restore();
      const sf = E.back(p(t, T.esfriar - .08, .35)) * (1 - tout); if (sf > 0) { const fx = 700 + 400 * tout, fy = 720; glow(fx, fy, 110 * sf, '170,215,255', .8); surf(ell(fx, fy, 62 * sf, 62 * sf), fx - 62, fy - 62, 124, 124, ['#eaf6ff', '#a9d6ff', '#5c9fe0'], { hatch: false, specA: .7 }); X.save(); X.translate(fx, fy); X.rotate(t * .8); X.translate(-fx, -fy); snowflake(fx, fy, 44 * sf, 1); X.restore(); }
      ring(t, 700, 720, T.esfriar, 40, 170, '#bfe3ff', .6);
    }
    X.restore();
  }

  // ---------- 6. mãos untadas enrolando (mesa, origem ZC) ----------
  function hand(x, y, s, rot, flip, shine, t) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(flip ? -s : s, s);
    // manga dobrada clara (camiseta creme), pele contínua do pulso aos dedos
    surf(poly([-66, 168, 66, 168, 100, 940, -100, 940]), -100, 168, 200, 772, ['#ffffff', '#f1e9dc', '#c4b294'], { specA: .3 });
    const G = () => { const g = X.createLinearGradient(-90, -210, 80, 190); g.addColorStop(0, '#ffe6d2'); g.addColorStop(.45, '#f4b994'); g.addColorStop(1, '#bf7350'); return g; };
    const F = [[-46, 118, -.16, -10], [-15, 138, -.04, -4], [16, 132, .05, 5], [44, 106, .17, 11]];
    const fingerPath = (fx, L, a, cx_) => () => { X.moveTo(fx * .8, 20); X.quadraticCurveTo(fx + Math.sin(a) * L * .55, -50 - Math.cos(a) * L * .45, fx + Math.sin(a) * L + cx_, -58 - Math.cos(a) * L); };
    const thumb = () => { X.moveTo(-34, 50); X.quadraticCurveTo(-92, 10, -104, -58); };
    const curl = Math.sin(t * 2.3) * 2;
    // 1) contorno de tinta dos dedos
    X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
    F.forEach(([fx, L, a, cx_], k) => { X.beginPath(); fingerPath(fx, L, a, cx_ + curl)(); X.lineWidth = (k === 3 ? 26 : 30) + LW * 2; X.strokeStyle = INK; X.stroke(); });
    X.beginPath(); thumb(); X.lineWidth = 34 + LW * 2; X.strokeStyle = INK; X.stroke();
    X.restore();
    // 2) palma + pulso numa peça só
    const palm = () => { X.moveTo(-64, -50); X.quadraticCurveTo(0, -74, 64, -48); X.quadraticCurveTo(82, 20, 56, 84); X.quadraticCurveTo(46, 120, 46, 176); X.lineTo(-46, 176); X.quadraticCurveTo(-46, 120, -58, 86); X.quadraticCurveTo(-86, 10, -64, -50); X.closePath(); };
    X.beginPath(); palm(); X.fillStyle = G(); X.fill();
    X.save(); X.beginPath(); palm(); X.clip(); X.save(); X.beginPath(); X.rect(20, -80, 90, 270); X.clip(); X.strokeStyle = 'rgba(120,50,30,.12)'; X.lineWidth = 1.6; X.beginPath(); for (let k = -200; k < 200; k += 9) { X.moveTo(k, 190); X.lineTo(k + 160, -80); } X.stroke(); X.restore();
    X.translate(-4, -4); X.beginPath(); palm(); X.lineWidth = 8; X.strokeStyle = 'rgba(255,214,170,.5)'; X.stroke(); X.restore();
    X.beginPath(); palm(); X.lineWidth = LW * .95; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    // 3) pele dos dedos por cima (cobre a junção: mão contínua)
    X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = G();
    F.forEach(([fx, L, a, cx_], k) => { X.beginPath(); fingerPath(fx, L, a, cx_ + curl)(); X.lineWidth = k === 3 ? 26 : 30; X.strokeStyle = G(); X.stroke();
      X.save(); X.translate(-5, 0); X.beginPath(); fingerPath(fx, L * .92, a, cx_ + curl)(); X.lineWidth = 6; X.strokeStyle = 'rgba(255,240,228,.55)'; X.stroke(); X.restore();
      const tx = fx + Math.sin(a) * L + cx_ + curl, ty = -58 - Math.cos(a) * L;
      X.save(); X.translate(tx, ty + 10); X.rotate(a + (cx_ + curl) / L); X.fillStyle = 'rgba(255,232,226,.95)'; X.beginPath(); X.ellipse(0, 0, 8.5, 11, 0, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(150,80,60,.7)'; X.stroke(); X.fillStyle = 'rgba(255,255,255,.8)'; X.beginPath(); X.ellipse(-2, -3, 3, 4, 0, 0, TAU); X.fill(); X.restore();
      // dobras das falanges
      [.45, .72].forEach(q => { const px = fx + Math.sin(a) * L * q + (cx_ + curl) * q * q, py = -58 - Math.cos(a) * L * q + 40 * (1 - q); line([px - 9, py, px + 9, py - 1], 2.5, 'rgba(150,80,55,.45)'); }); });
    X.beginPath(); thumb(); X.lineWidth = 34; X.strokeStyle = G(); X.stroke();
    X.save(); X.translate(-104, -50); X.rotate(-.5); X.fillStyle = 'rgba(255,232,226,.95)'; X.beginPath(); X.ellipse(0, 0, 9, 12, 0, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(150,80,60,.7)'; X.stroke(); X.restore();
    X.restore();
    // linhas da palma, bochecha rosada
    X.save(); X.lineCap = 'round'; X.strokeStyle = 'rgba(160,85,55,.5)'; X.lineWidth = 3; X.beginPath(); X.moveTo(-48, -20); X.quadraticCurveTo(0, -34, 54, -24); X.moveTo(-50, 8); X.quadraticCurveTo(-10, 0, 34, 22); X.moveTo(-30, 22); X.quadraticCurveTo(-22, 60, -6, 88); X.stroke(); X.restore();
    glow(10, 40, 70, '255,130,130', .16);
    // manga dobrada (barra virada)
    surf(rr(-74, 160, 148, 40, 18), -74, 160, 148, 40, ['#ffffff', '#fbf6ee', '#d8ccb6'], { hatch: false, spec: false, lw: .9 });
    X.save(); X.setLineDash([8, 7]); line([-60, 182, 60, 182], 3, 'rgba(150,120,90,.7)'); X.restore();
    // brilho de manteiga
    if (shine > 0) { X.save(); X.globalAlpha = shine; X.beginPath(); palm(); X.clip(); X.fillStyle = 'rgba(255,236,150,.32)'; X.fillRect(-100, -100, 200, 290); X.strokeStyle = 'rgba(255,255,255,.95)'; X.lineCap = 'round'; X.lineWidth = 11; X.beginPath(); X.moveTo(-44, 60); X.quadraticCurveTo(-54, -10, -18, -46); X.stroke(); X.lineWidth = 5; X.beginPath(); X.moveTo(22, 64); X.quadraticCurveTo(48, 24, 46, -24); X.stroke(); X.restore();
      X.save(); X.globalAlpha = shine * .8; F.forEach(([fx, L, a]) => { const px = fx + Math.sin(a) * L * .6 - 6, py = -58 - Math.cos(a) * L * .6 + 16; line([px, py + 16, px + 2, py - 16], 5, '#ffffff'); }); X.restore(); }
    X.restore();
  }
  const CUPX = [200, 370, 540, 710, 880], CUPY = 1180;
  function rollScene(t) {
    if (t < T.unta - 1 || t > T.fica + 1 || !vis(ZC, 300, ZD, 1300)) return;
    X.save(); X.translate(ZC, 0);
    // parede: prateleira com potes e relógio... (fundo da mesa)
    shelf(560, 1000, 430); jar(600, 296, 96, 134, '#4a2210', 'GRANULADO'); jar(730, 316, 90, 114, '#f8de72', 'MANTEIGA'); plant(920, 430, t, .8);
    const bx = 780, by = 990;
    // bolinha: enrola → cai na tigela → sai coberta → forminha
    const roll0 = T.enrola - .05, toBowl = p(t, T.passa2 - .05, .35), hop = p(t, T.granulado + .3, .35);
    const coat = E.io(p(t, T.granulado - .25, .5));
    const ballVisible = t > roll0;
    let bxp = 540, byp = 700, br = 58 * E.back(p(t, roll0, .35));
    if (toBowl > 0) { bxp = lerp(540, bx, toBowl); byp = lerp(700, by - 40, toBowl) - 160 * Math.sin(toBowl * Math.PI); }
    if (toBowl >= 1) { const rl = Math.sin((t - T.passa2 - .3) * 9) * 40 * (1 - p(t, T.granulado + .2, .2)); bxp = bx + rl; byp = by - 40; }
    if (hop > 0) { bxp = lerp(bx, CUPX[2], hop); byp = lerp(by - 40, CUPY - 46, hop) - 180 * Math.sin(hop * Math.PI); }
    // mãos
    const showA = E.back(p(t, T.unta - .15, .45)), toRoll = E.io(p(t, T.enrola - .3, .3)), leave = E.i(p(t, T.passa2 - .1, .35));
    const shine = E.o(p(t, T.unta - .05, .45)) * (.75 + .25 * bump(t, T.manteiga2 - .05, .5));
    if (showA > 0 && leave < 1) {
      X.save(); X.beginPath(); X.rect(-600, -1000, 2300, 2000); X.clip();
      const rollX = t > T.enrola ? Math.sin((t - T.enrola) * 13) * 34 : 0;
      // mão de baixo (direita)
      { const x = lerp(760, 590, toRoll) - rollX * toRoll + 600 * leave, y = lerp(620 + 500 * (1 - showA), 832, toRoll) + 300 * leave, r = lerp(.12, -Math.PI / 2, toRoll); hand(x, y, .9, r, false, shine, t); }
      // mão de cima (esquerda)
      { const x = lerp(320, 490, toRoll) + rollX * toRoll - 700 * leave, y = lerp(620 + 500 * (1 - showA), 566, toRoll) - 500 * leave, r = lerp(-.12, Math.PI / 2, toRoll); hand(x, y, .9, r, true, shine, t); }
      if (ballVisible && toBowl <= 0) { brig(bxp, byp, br, { seed: 4, n: 50, coat: 0, noShadow: true }); X.save(); X.globalAlpha = .6; X.strokeStyle = 'rgba(255,220,190,.8)'; X.lineWidth = 4; X.beginPath(); X.ellipse(bxp, byp, br * .7, br * .3, (t - roll0) * 8, 0, Math.PI); X.stroke(); X.restore(); }
      X.restore();
    }
    // manteigueira
    shadow(160, 1095, 120, 12, .3);
    surf(ell(160, 1080, 120, 26), 40, 1054, 240, 52, ['#ffffff', '#e6f5ef', '#9ccab8'], { hatch: false, specA: .7 });
    const cut = 1 - .3 * p(t, T.manteiga2 - .2, .3);
    surf(rr(100, 1020, 120 * cut, 54, 8), 100, 1020, 120, 54, BUTTER, { hatch: false, specA: .9 });
    surf(poly([150, 1002, 320, 960, 324, 972, 156, 1018]), 150, 960, 174, 58, STEEL, { hatch: false, lw: .7 });
    // tigela de granulado
    shadow(bx, by + 96, 200, 16, .3);
    surf(ell(bx, by, 170, 40), bx - 170, by - 40, 340, 80, ['#8a5530', '#5a2a12', '#2a1206'], { hatch: false, rim: false, spec: false });
    X.save(); X.beginPath(); X.ellipse(bx, by, 162, 34, 0, 0, TAU); X.clip(); X.scale(1, .22); sprinkles(bx, by / .22, 165, 110, 21); X.restore();
    // fileira de forminhas
    CUPX.forEach((x, k) => {
      const s = E.back(p(t, T.granulado + .05 + (k > 2 ? k - 1 : k) * .07, .35)); if (s <= 0) return;
      X.save(); X.translate(x, CUPY + 30); X.scale(s, s); X.translate(-x, -CUPY - 30);
      shadow(x, CUPY + 32, 70, 9, .3);
      cup(x, CUPY - 20, 120, 52, k % 2 ? ['#fff2d8', '#f0cf98', '#c39a5e'] : ROSE);
      if (k !== 2) brig(x, CUPY - 46, 50, { seed: k * 7 + 1, n: 40, noShadow: true });
      X.restore();
    });
    // bolinha atrás da borda da tigela quando está dentro
    const inBowl = toBowl >= .9 && hop < .15;
    if (ballVisible && br > 0 && hop < 1) {
      if (inBowl) { X.save(); X.beginPath(); X.rect(bx - 200, by - 200, 400, 200); X.clip(); }
      const ang = (t - roll0) * 8;
      brig(bxp, byp, br, { seed: 4, n: 50, coat, noShadow: inBowl });
      if (coat < .5) { X.save(); X.globalAlpha = .5 * (1 - coat * 2); X.strokeStyle = 'rgba(255,220,190,.7)'; X.lineWidth = 4; X.beginPath(); X.ellipse(bxp, byp, br * .7, br * .3, ang, 0, Math.PI); X.stroke(); X.restore(); }
      if (inBowl) X.restore();
    }
    if (hop >= 1) { brig(CUPX[2], CUPY - 46, 50, { seed: 4, n: 40, noShadow: true }); }
    // frente da tigela
    surf(() => { X.moveTo(bx - 170, by); X.quadraticCurveTo(bx - 160, by + 110, bx, by + 112); X.quadraticCurveTo(bx + 160, by + 110, bx + 170, by); X.ellipse(bx, by, 170, 40, 0, 0, Math.PI, false); X.closePath(); }, bx - 170, by, 340, 112, ROSE, { specA: .5 });
    X.save(); X.setLineDash([2, 14]); X.lineCap = 'round'; line([bx - 140, by + 50, bx + 140, by + 50], 6, 'rgba(255,255,255,.8)'); X.restore();
    ring(t, bx, by - 30, T.granulado, 40, 200, '#ffe0b0', .5);
    // faíscas: manteiga e bolinha pronta
    for (let k = 0; k < 6; k++) { const u = p(t, T.manteiga2 + k * .06, .6); sparkle(300 + k * 100, 560 + Math.sin(k * 2) * 80, .8 * Math.sin(u * Math.PI)); }
    if (t > T.bolinhas) for (let k = 0; k < 5; k++) { const u = p(t, T.bolinhas + k * .05, .5); sparkle(540 + Math.cos(k * 1.3) * (90 + 60 * u), 700 + Math.sin(k * 1.3) * (80 + 40 * u), .7 * Math.sin(u * Math.PI)); }
    ring(t, 540, 700, T.bolinhas, 60, 200, '#ffffff', .5);
    X.restore();
  }

  // ---------- 7. brigadeiro perfeito (pedestal, origem ZD) ----------
  function heroScene(t) {
    if (t < T.fica - 1 || t > T.entra + 1 || !vis(ZD, 300, ZE, 1300)) return;
    X.save(); X.translate(ZD, 0);
    // bokeh
    for (let k = 0; k < 10; k++) { const x = 80 + rnd(k * 3.3) * 920, y = 320 + rnd(k * 7.1) * 500 + Math.sin(t * .8 + k) * 12; X.fillStyle = `rgba(255,255,255,${.18 + .1 * Math.sin(t * 1.3 + k)})`; X.beginPath(); X.arc(x, y, 30 + rnd(k) * 40, 0, TAU); X.fill(); }
    // pedestal de cerâmica menta
    shadow(540, 1112, 260, 18, .35);
    surf(poly([470, 1010, 610, 1010, 640, 1100, 440, 1100]), 440, 1010, 200, 90, MINT, { specA: .5 });
    surf(ell(540, 1100, 130, 18), 410, 1082, 260, 36, MINT, { hatch: false, spec: false });
    surf(ell(540, 1000, 360, 52), 180, 948, 720, 104, MINT, { hatch: false, specA: .8 });
    X.save(); X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = 5; X.beginPath(); X.ellipse(540, 994, 300, 38, 0, Math.PI * 1.1, Math.PI * 1.7); X.stroke(); X.restore();
    // brigadeiros menores no pedestal
    [[260, 960, 54, 11], [820, 960, 54, 13]].forEach(([x, y, r, s]) => { cup(x, y + 6, 130, 34, ROSE); brig(x, y - 22, r, { seed: s, n: 40, noShadow: true }); });
    // herói
    const sq = p(t, T.macio - .08, .9), squish = sq > 0 && sq < 1 ? Math.sin(sq * Math.PI * 3) * (1 - sq) * .12 : 0;
    const lit = p(t, T.brilhante - .05, .4);
    glow(540, 720, 520, '255,226,160', .55 * lit);
    rays(540, 720, 250, 600, 18, t * .3, .45 * lit);
    const bite = E.o(p(t, T.derrete - .1, .25));
    X.save(); X.translate(540, 960); X.scale(1 + squish, 1 - squish); X.translate(-540, -960);
    cup(540, 860, 420, 120, ['#fff2d8', '#f0cf98', '#c39a5e']);
    const cx = 540, cy = 720, r = 220;
    const bc = [cx + 170, cy - 170], bR = 120 * bite;
    X.save();
    if (bite > 0) { X.beginPath(); X.rect(0, 0, 1080, 1920); X.moveTo(bc[0] + bR, bc[1]); X.arc(bc[0], bc[1], bR, 0, TAU, true); X.clip('evenodd'); }
    brig(cx, cy, r, { seed: 17, n: 170, noShadow: true, lw: 1.1 });
    X.restore();
    if (bite > 0) {
      // interior macio (face da mordida)
      X.save(); X.beginPath(); X.arc(cx, cy, r * .99, 0, TAU); X.clip(); X.beginPath(); X.arc(bc[0] - 26, bc[1] + 26, bR, 0, TAU); X.clip(); X.beginPath(); X.rect(0, 0, 1080, 1920); X.moveTo(bc[0] + bR, bc[1]); X.arc(bc[0], bc[1], bR, 0, TAU, true); X.clip('evenodd');
      const g = X.createRadialGradient(bc[0] - 40, bc[1] + 40, 10, bc[0] - 40, bc[1] + 40, bR + 30); g.addColorStop(0, '#8a4a26'); g.addColorStop(1, '#4a1e0a'); X.fillStyle = g; X.fillRect(bc[0] - 200, bc[1] - 200, 400, 400);
      X.strokeStyle = 'rgba(255,220,190,.55)'; X.lineWidth = 6; X.beginPath(); X.arc(bc[0], bc[1], bR + 12, Math.PI * .55, Math.PI * 1.05); X.stroke();
      X.restore();
      // borda recortada (dentinhos)
      X.save(); X.beginPath(); X.arc(cx, cy, r * 1.02, 0, TAU); X.clip(); X.lineWidth = LW; X.strokeStyle = INK; X.beginPath(); for (let k = 0; k <= 10; k++) { const an = Math.PI * .45 + k / 10 * Math.PI * .75, rr_ = bR + (k % 2 ? 6 : 0); k ? X.lineTo(bc[0] + Math.cos(an) * rr_, bc[1] + Math.sin(an) * rr_) : X.moveTo(bc[0] + Math.cos(an) * rr_, bc[1] + Math.sin(an) * rr_); } X.stroke(); X.restore();
      // gota derretendo
      const dr = p(t, T.derrete + .1, 1.2); const dx = bc[0] - 70, dy = bc[1] + 80;
      surf(() => { X.moveTo(dx - 16, dy); X.quadraticCurveTo(dx - 18, dy + 40 + 60 * dr, dx, dy + 52 + 70 * dr); X.quadraticCurveTo(dx + 18, dy + 40 + 60 * dr, dx + 16, dy); X.closePath(); }, dx - 18, dy, 36, 120, ['#a2643c', '#6a3418', '#3a1608'], { hatch: false, rim: false, lw: .7, specA: .9 });
    }
    // brilho que passa
    const gl = p(t, T.brilhante - .05, .6); if (gl > 0 && gl < 1) { X.save(); X.beginPath(); X.arc(cx, cy, r, 0, TAU); X.clip(); X.globalCompositeOperation = 'lighter'; const xx = lerp(cx - r - 120, cx + r + 120, gl); X.fillStyle = 'rgba(255,240,210,.5)'; X.beginPath(); X.moveTo(xx - 40, cy - r); X.lineTo(xx + 40, cy - r); X.lineTo(xx - 60, cy + r); X.lineTo(xx - 140, cy + r); X.closePath(); X.fill(); X.restore(); }
    X.restore();
    // brilho especular forte e faíscas
    if (lit > 0) { X.save(); X.globalAlpha = lit; const g2 = X.createRadialGradient(cx - 90, cy - 100, 0, cx - 90, cy - 100, 70); g2.addColorStop(0, 'rgba(255,255,255,1)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g2; X.beginPath(); X.ellipse(cx - 90, cy - 100, 80, 46, -.6, 0, TAU); X.fill(); X.restore();
      for (let k = 0; k < 8; k++) { const u = (t * .7 + k / 8) % 1; sparkle(cx + Math.cos(k * .8 + 2) * (260 + 30 * u), cy + Math.sin(k * .8 + 2) * 230 - 40 * u, .9 * Math.sin(u * Math.PI) * lit); } }
    ring(t, cx, cy, T.brilhante, r, r + 200, '#ffe2a0', .6);
    ring(t, cx, cy, T.macio, r, r + 120, '#ffffff', .5);
    // corações
    if (t > T.boca - .1) for (let k = 0; k < 9; k++) { const u = p(t, T.boca - .1 + k * .09, 1.3); if (u <= 0 || u >= 1) continue; heart(cx + (k % 2 ? 1 : -1) * (120 + rnd(k) * 200) + Math.sin(u * 6 + k) * 20, cy + 40 - 380 * E.o(u), (.6 + rnd(k * 2) * .6) * E.back(cl(u * 3)), 1 - E.i(u)); }
    // macio: rótulo que balança
    const ml = E.back(p(t, T.macio - .05, .4)) * (1 - E.i(p(t, T.brilhante - .2, .25)));
    if (ml > 0) { X.save(); X.translate(330, 440); X.scale(ml, ml); X.rotate(-.12 + Math.sin(t * 5) * .05); surf(rr(-110, -40, 220, 80, 40), -110, -40, 220, 80, ['#ffffff', '#ffeef2', '#f2bccb'], { hatch: false, lw: 1, specA: .4 }); txt('macio', 0, 2, 46, { fill: '#a23b58' }); X.restore(); }
    X.restore();
  }

  // ---------- 8. CTA (parede vermelha, origem ZE) ----------
  function phone(t) {
    X.save(); X.translate(560, 985); X.scale(.9, .9); X.rotate(.04 + Math.sin(t * 1.4) * .012);
    shadow(10, 300, 190, 18, .4);
    surf(rr(-180, -290, 360, 640, 52), -180, -290, 360, 640, DARK, { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.clip();
    X.fillStyle = '#f1e9dd'; X.fillRect(-160, -270, 320, 600);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,160,130,.18)'; X.beginPath(); X.arc(-160 + rnd(k) * 320, -260 + rnd(k * 3) * 600, 6, 0, TAU); X.fill(); }
    const hg = X.createLinearGradient(0, -270, 0, -170); hg.addColorStop(0, '#2fbf6a'); hg.addColorStop(1, '#178a46'); X.fillStyle = hg; X.fillRect(-160, -270, 320, 100);
    surf(ell(-106, -218, 30, 30), -136, -248, 60, 60, ['#ffffff', '#f2f2f2', '#c8c8c8'], { hatch: false, lw: .6 });
    txt('🍫', -106, -218, 30);
    txt('Grupo de Receitas', -64, -232, 24, { align: 'left', fill: '#ffffff', maxW: 210 }); txt('3.104 membros', -64, -200, 17, { align: 'left', fill: 'rgba(255,255,255,.85)', w: 600, maxW: 200 });
    const B = [[T.grupo, -1, 'Receita nova! 🍫', -126], [T.receitas, -1, 'Brigadeiro de panela 😍', -58], [T.whats - .1, 1, 'Quero!!', 10], [T.link, 1, 'Entrei! 🙌', 78]];
    B.forEach(([t0, side, s, y]) => { const a = E.back(p(t, t0 - .05, .35)); if (a <= 0) return; X.save(); const bx = side < 0 ? -142 : 142; X.translate(bx, y); X.scale(a, a); X.font = FONT(21, 700); const w = Math.min(260, X.measureText(s).width + 34); const x0 = side < 0 ? 0 : -w;
      X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.roundRect(x0 + 3, -22, w, 48, 18); X.fill(); X.fillStyle = side < 0 ? '#ffffff' : '#d4f8c9'; X.beginPath(); X.roundRect(x0, -25, w, 48, 18); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.35)'; X.stroke();
      txt(s, x0 + 17, 0, 21, { align: 'left', w: 700, maxW: w - 28 }); X.restore(); });
    // digitando...
    if (t > T.link + .4) { X.save(); X.fillStyle = '#ffffff'; X.beginPath(); X.roundRect(-142, 120, 90, 40, 16); X.fill(); [0, 1, 2].forEach(k => { X.fillStyle = '#8a8a8a'; X.beginPath(); X.arc(-120 + k * 22, 140 - 5 * Math.max(0, Math.sin(t * 8 - k)), 6, 0, TAU); X.fill(); }); X.restore(); }
    const press = bump(t, T.whats, .25), ba = E.back(p(t, T.grupo + .1, .4));
    if (ba > 0) { X.save(); X.translate(0, 220); X.scale(ba * (1 - .08 * press), ba * (1 - .08 * press)); surf(rr(-132, -34, 264, 68, 34), -132, -34, 264, 68, ['#7fe0a4', '#25a85c', '#11703b'], { hatch: false, lw: .9 }); txt('ENTRAR NO GRUPO', 0, 2, 24, { fill: '#ffffff', maxW: 226 }); X.restore(); }
    X.restore();
    ring(t, 0, 220, T.whats, 30, 150, '#ffffff', .5);
    X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.stroke();
    surf(rr(-50, -284, 100, 20, 10), -50, -284, 100, 20, DARK, { hatch: false, spec: false, rim: false, lw: .5 });
    X.save(); X.globalAlpha = .3; X.strokeStyle = '#ffffff'; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-130, 280); X.lineTo(110, -250); X.stroke(); X.restore();
    // balão de conversa verde genérico
    const ic = E.back(p(t, T.grupo - .1, .45)); if (ic > 0) { X.save(); X.translate(-190, -230); X.scale(ic, ic); X.rotate(Math.sin(t * 2.2) * .06);
      shadow(4, 66, 56, 10, .3); surf(ell(0, 0, 60, 60), -60, -60, 120, 120, GREEN, { hatch: false, specA: .7, lw: 1.1 });
      surf(() => { X.moveTo(-32, -22); X.quadraticCurveTo(-32, -36, -16, -36); X.lineTo(16, -36); X.quadraticCurveTo(32, -36, 32, -22); X.lineTo(32, 6); X.quadraticCurveTo(32, 20, 16, 20); X.lineTo(-6, 20); X.lineTo(-24, 36); X.lineTo(-20, 20); X.quadraticCurveTo(-32, 20, -32, 6); X.closePath(); }, -32, -36, 64, 72, ['#ffffff', '#f4fff6', '#cfe9d6'], { hatch: false, rim: false, lw: .7 });
      [-13, 0, 13].forEach((dx, k) => { X.fillStyle = '#1f9d55'; X.beginPath(); X.arc(dx, -8 - 4 * Math.max(0, Math.sin(t * 8 - k)), 5, 0, TAU); X.fill(); });
      const nb = E.back(p(t, T.receitas, .3)); if (nb > 0) { X.save(); X.translate(46, -46); X.scale(nb, nb); surf(ell(0, 0, 22, 22), -22, -22, 44, 44, REDP, { hatch: false, lw: .7 }); txt('+1', 0, 1, 20, { fill: '#ffffff' }); X.restore(); }
      X.restore(); }
    X.restore();
  }
  function arrowR(x, y, s, rot) { if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); surf(poly([-50, -16, 10, -16, 10, -40, 56, 0, 10, 40, 10, 16, -50, 16]), -50, -40, 106, 80, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: 1.1 }); X.restore(); }
  function ctaCard1(t) {
    const a = E.back(p(t, T.entra - .05, .45));
    X.save(); X.translate(540, 500); X.rotate(-.02 + Math.sin(t * 1.2) * .006); X.scale(a, a); X.translate(-540, -500);
    X.fillStyle = 'rgba(60,8,8,.3)'; X.beginPath(); X.roundRect(102, 342, 880, 360, 34); X.fill();
    surf(rr(90, 330, 880, 360, 34), 90, 330, 880, 360, CREAM, { specA: .35 });
    txt('Entra no grupo de receitas', 530, 400, 54, { fill: INK, maxW: 800 });
    { const u = E.o(p(t, T.whats - .05, .25)), b = 1 + .08 * bump(t, T.whats - .02, .3); X.save(); X.translate(530, 482); X.scale(b, b); X.globalAlpha *= .22 + .78 * u; txt('no WhatsApp', 0, 0, 84, { fill: mix('#9a8a80', RED, u), maxW: 800 }); X.restore(); }
    const pa = E.o(p(t, T.link - .05, .3)), pul = 1 + .08 * bump(t, T.bio, .3) + .1 * bump(t, T.link - .05, .3);
    { X.save(); X.translate(470, 600); X.scale(pul, pul); X.globalAlpha *= .25 + .75 * pa; surf(rr(-220, -46, 440, 92, 46), -220, -46, 440, 92, pa > .5 ? REDP : ['#d8c8c0', '#b8a49a', '#8a766c'], { hatch: false, lw: 1 }); txt('👉 link na bio', 0, 2, 46, { fill: '#ffffff', maxW: 390 }); X.restore(); }
    const ar = E.back(p(t, T.bio - .08, .35)); arrowR(790 + 10 * Math.abs(Math.sin(t * 6)), 590, ar * .8, -.55);
    if (t > T.bio) ring(t, 800, 585, T.bio, 20, 90, '#E53935', .5);
    X.restore();
  }
  function ctaCounter(t) {
    // bancada de madeira com brigadeiros dos lados do celular
    surf(rr(-40, 1180, 1160, 800, 0), -40, 1180, 1160, 400, WOOD, { spec: false, hatch: false, line: false });
    X.save(); X.beginPath(); X.rect(-40, 1180, 1160, 800); X.clip(); for (let k = 0; k < 6; k++) { X.strokeStyle = 'rgba(90,45,15,.3)'; X.lineWidth = 2.5; X.beginPath(); for (let x = -40; x < 1120; x += 30) X.lineTo(x, 1200 + k * 40 + Math.sin(x * .013 + k * 2) * 6); X.stroke(); } X.restore();
    line([-40, 1180, 1120, 1180], LW * 1.2, INK); line([-40, 1186, 1120, 1186], 4, 'rgba(255,225,180,.8)');
    // tábua com fileira de brigadeiros (primeiro plano)
    shadow(530, 1640, 470, 22, .4);
    surf(rr(80, 1560, 900, 70, 35), 80, 1560, 900, 70, WOODL, { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(80, 1560, 900, 70, 35); X.clip(); X.strokeStyle = 'rgba(120,64,24,.35)'; X.lineWidth = 2.5; for (let k = 0; k < 3; k++) { X.beginPath(); for (let x = 80; x <= 980; x += 20) X.lineTo(x, 1576 + k * 18 + Math.sin(x * .02 + k * 1.7) * 5); X.stroke(); } X.restore();
    [210, 370, 530, 690, 850].forEach((x, k) => { const a = E.back(p(t, T.entra + .3 + k * .08, .4)); if (a <= 0) return; const bob = Math.sin(t * 2.2 + k) * 4; X.save(); X.translate(x, 1560); X.scale(a, a); X.translate(-x, -1560); cup(x, 1500, 140, 56, k % 2 ? ['#fff2d8', '#f0cf98', '#c39a5e'] : ROSE); brig(x, 1462 + bob, 60, { seed: 30 + k, n: 44, noShadow: true }); X.restore(); });
  }
  function ctaShelf(t) {
    const a0 = T.produtos;
    const card = 1 + .05 * bump(t, a0, .3);
    X.save(); X.translate(540, 430); X.scale(card, card); X.rotate(.015); X.translate(-540, -430);
    X.fillStyle = 'rgba(60,8,8,.3)'; X.beginPath(); X.roundRect(102, 342, 880, 190, 30); X.fill();
    surf(rr(90, 330, 880, 190, 30), 90, 330, 880, 190, CREAM, { specA: .35 });
    txt('Produtos de cozinha', 530, 388, 58, { maxW: 800 });
    const l2 = E.o(p(t, T.que - .05, .3)); if (l2 > 0) { X.save(); X.globalAlpha *= l2; X.font = FONT(46); const w1 = X.measureText('que eu uso ').width, w2 = X.measureText('→ link na bio').width, x0 = 530 - (w1 + w2) / 2; txt('que eu uso ', x0, 466, 46, { align: 'left' }); txt('→ link na bio', x0 + w1, 466, 46, { align: 'left', fill: RED }); X.restore(); }
    X.restore();
    // prateleira de madeira com utensílios
    shelf(110, 970, 930);
    const pop = (x, t0, draw) => { const s = E.back(p(t, t0 - .05, .45)); if (s <= 0) return; const wob = .05 * Math.sin(t * 2 + x) * Math.exp(-(t - t0) * 0) * .4 + .25 * Math.exp(-(t - t0) * 3) * Math.sin((t - t0) * 9); X.save(); X.translate(x, 930); X.scale(s, s); X.rotate(wob * .4); draw(); X.restore(); };
    pop(270, a0 - .32, () => { shadow(0, 2, 170, 12, .3); X.save(); X.translate(-270, -930); potGeneric(270, 790, 150, 46, 120, () => { X.fillStyle = '#5e2c14'; X.fillRect(100, 740, 340, 140); X.save(); X.globalAlpha = .7; line([180, 790, 300, 778], 6, '#c08060'); X.restore(); }); X.restore(); });
    pop(540, a0 - .1, () => { shadow(0, 2, 80, 10, .3); surf(poly([-62, -150, 62, -150, 52, 0, -52, 0]), -62, -150, 124, 150, ['#ffffff', '#cfe9df', '#7cb4a0'], { specA: .6 }); [[-24, -.18], [8, .05], [34, .22]].forEach(([dx, r]) => { X.save(); X.translate(dx, -130); X.rotate(r); surf(rr(-9, -170, 18, 180, 9), -9, -170, 18, 180, WOODL, { hatch: false, spec: false, lw: .8 }); surf(ell(0, -180, 22, 32), -22, -212, 44, 64, WOODL, { hatch: false, lw: .8 }); X.restore(); }); surf(poly([-62, -150, 62, -150, 52, 0, -52, 0]), -62, -100, 124, 100, ['#ffffff', '#cfe9df', '#7cb4a0'], { specA: .4, hatch: false }); });
    pop(800, T.cozinha, () => { shadow(0, 2, 110, 10, .3); for (let k = 0; k < 6; k++) { X.save(); X.translate(0, -k * 14); cup(0, -50, 170, 50, k % 2 ? ROSE : ['#fff2d8', '#f0cf98', '#c39a5e']); X.restore(); } brig(0, -150, 52, { seed: 23, n: 40, noShadow: true }); });
    for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; sparkle(160 + k * 150, 620 + (k % 2) * 160 - 50 * u, .7 * Math.sin(u * Math.PI) * p(t, a0, .4)); }
  }
  function ctaF(t) {
    if (!vis(ZE - 60, 200, ZF, 1600)) return;
    X.save(); X.translate(ZE, 0);
    ctaCounter(t);
    const out1 = E.io(p(t, T.produtos - .28, .3));
    if (out1 < 1) {
      X.save(); X.translate(-1150 * out1, 0); X.globalAlpha *= 1 - .4 * out1;
      [[170, 1150, 9], [930 - 30, 1150, 13]].forEach(([x, y, s], k) => { const a = E.back(p(t, T.entra + .2 + k * .12, .4)); if (a <= 0) return; X.save(); X.translate(x, y); X.scale(a, a); X.translate(-x, -y); cup(x, y - 10, 130, 44, ROSE); brig(x, y - 44, 56, { seed: s, n: 40 }); X.restore(); });
      { const ps = E.back(p(t, T.entra + .05, .45)); if (ps > 0) { X.save(); X.translate(560, 985); X.scale(ps, ps); X.rotate(.25 * (1 - E.o(p(t, T.entra + .05, .45)))); X.translate(-560, -985); phone(t); X.restore(); } }
      ctaCard1(t);
      X.restore();
    }
    const in2 = E.io(p(t, T.produtos - .28, .3));
    if (in2 > 0) {
      X.save(); X.translate(1150 * (1 - in2), 0);
      ctaShelf(t);
      // @ digitado com cursor e sublinhado
      const nm = E.back(p(t, T.que - .25, .35));
      if (nm > 0) {
        X.save(); X.translate(540, 1100); X.scale(nm, nm);
        X.fillStyle = 'rgba(60,8,8,.3)'; X.beginPath(); X.roundRect(-382, -62, 780, 132, 28); X.fill();
        surf(rr(-390, -70, 780, 132, 28), -390, -70, 780, 132, ['#ffffff', '#fffaf0', '#efe2c8'], { hatch: false, specA: .4 });
        const s = '@receitandoia', n = Math.floor(s.length * p(t, T.que, Math.max(.3, T.bio2 - T.que - .1))), sh = s.slice(0, n);
        X.font = FONT(76); X.textAlign = 'left'; X.textBaseline = 'middle';
        const full = X.measureText(s).width, w = X.measureText(sh).width, x0 = -full / 2;
        X.fillStyle = INK; X.fillText(sh, x0, -8);
        if (Math.floor(t * 2.4) % 2 === 0 || n < s.length) { X.fillStyle = RED; X.fillRect(x0 + w + 6, -46, 8, 76); }
        const ul = E.o(p(t, T.bio2 - .05, .4)); if (ul > 0) line([x0, 40, x0 + full * ul, 40], 9, RED);
        X.restore();
        if (t > T.bio2) for (let k = 0; k < 6; k++) { const u = (t - T.bio2) * 1.4 + k / 6; sparkle(540 + Math.cos(k * 1.05 + t) * 430, 1100 + Math.sin(k * 1.05 + t) * 100, .6 * (.6 + .4 * Math.sin(u * 5))); }
      }
      X.restore();
    }
    X.restore();
  }

  // ---------- textos de tela ----------
  function hookText(t) {
    const out = p(t, T.ponto - .2, .3); if (out >= 1) return;
    const lines = [['VOCÊ TÁ FAZENDO', 370, 80, '#ffffff', -.02], ['BRIGADEIRO', 478, 112, '#ffffff', 0], ['ERRADO!', 622, 150, RED, -.05]];
    lines.forEach(([s, y, sz, col, rot], k) => {
      const u = p(t, -.16 - (2 - k) * .02, .38);
      let sc = lerp(1.3, 1, E.o(u));
      if (k === 2) sc *= 1 + .14 * bump(t, T.errado - .03, .24);
      const shv = (k === 2 && t > T.errado - .03 && t < T.errado + .45) ? Math.sin(t * 90) * 6 * (1 - p(t, T.errado, .45)) : 0;
      X.save(); X.globalAlpha = cl(u * 2.4 + .1) * (1 - out); X.translate(540 + shv, y - 240 * E.i(out)); X.rotate(rot + (k === 2 ? Math.sin(t * 3) * .012 : 0)); X.scale(sc, sc);
      X.save(); X.globalAlpha *= .35; txt(s, 6, 10, sz, { fill: INK, maxW: 760 }); X.restore();
      txt(s, 0, 0, sz, { fill: col, sw: 22, stroke: INK, inner: k === 2 ? ['#ffffff', 10] : null, maxW: 760 });
      X.restore();
    });
  }
  function target(t) {
    const a = E.back(p(t, T.ponto - .07, .35)), out = E.i(p(t, T.anota - .12, .3)); if (a <= 0 || out >= 1) return;
    const s = a * (1 - out), pul = 1 + .07 * bump(t, T.ponto - .03, .3) + .025 * Math.sin(t * 7);
    X.save(); X.translate(540, 600); X.scale(s * pul, s * pul);
    X.save(); X.rotate(t * 1.2); X.setLineDash([16, 14]); X.lineWidth = 6; X.strokeStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.arc(0, 0, 175, 0, TAU); X.stroke(); X.restore();
    [[150, REDP], [114, ['#ffffff', '#fbeff0', '#d8b8bc']], [78, REDP], [42, ['#ffffff', '#fbeff0', '#d8b8bc']]].forEach(([r, c], k) => surf(ell(0, 0, r, r), -r, -r, r * 2, r * 2, c, { hatch: false, spec: k === 0, rim: k === 0, lw: k ? .7 : 1.1 }));
    txt('?', 0, 4, 120 * (1 + .1 * Math.sin(t * 9)), { fill: '#ffffff', sw: 16, stroke: INK });
    X.restore();
    const la = E.back(p(t, T.ponto - .05, .3)) * (1 - out);
    if (la > 0) { X.save(); X.translate(540, 380); X.scale(la, la); txt('O PONTO', 0, 0, 120, { fill: '#ffffff', sw: 22, stroke: INK, maxW: 760 }); X.restore(); }
    ring(t, 540, 600, T.ponto + .15, 150, 380, '#ffffff', .6);
  }
  function padlock(x, y, s, open) {
    X.save(); X.translate(x, y); X.scale(s, s);
    X.save(); X.translate(28, -40); X.rotate(-.9 * open); X.translate(-28, 40 + 0);
    X.translate(0, -34 * open); X.lineCap = 'round'; X.beginPath(); X.moveTo(-28, -40); X.lineTo(-28, -70); X.arc(0, -70, 28, Math.PI, 0); X.lineTo(28, -40); X.lineWidth = 24; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#d3dae0'; X.stroke(); X.lineWidth = 4; X.strokeStyle = '#ffffff'; X.beginPath(); X.moveTo(-32, -50); X.lineTo(-32, -72); X.stroke();
    X.restore();
    surf(rr(-56, -46, 112, 96, 18), -56, -46, 112, 96, GOLD, { specA: .8 });
    surf(() => { X.arc(0, -6, 13, 0, TAU); }, -13, -19, 26, 26, DARK, { hatch: false, rim: false, spec: false, lw: .6 }); surf(poly([-6, 0, 6, 0, 9, 26, -9, 26]), -9, 0, 18, 26, DARK, { hatch: false, rim: false, spec: false, lw: .6 });
    X.restore();
  }
  function segredoText(t) {
    const a = E.back(p(t, T.segredo - .1, .4)), out = E.i(p(t, T.ta - .2, .3)); if (a <= 0 || out >= 1) return;
    const open = E.back(p(t, T.segredo + .3, .35));
    X.save(); X.translate(540, 420 + Math.sin(t * 2) * 5 - 200 * out); X.scale(a, a); X.globalAlpha = 1 - out;
    rays(-300, 0, 70, 220, 14, t * .5, .5 * p(t, T.segredo + .3, .3));
    padlock(-300, 22, 1.15, open);
    X.save(); X.globalAlpha *= .35; txt('SEGREDO', 86, 10, 118, { fill: INK, maxW: 600 }); X.restore();
    txt('SEGREDO', 80, 0, 118, { fill: '#FFD54A', sw: 22, stroke: INK, inner: ['#5e2c14', 8], maxW: 600 });
    const sh = p(t, T.segredo + .4, .7); if (sh > 0 && sh < 1) { X.save(); X.globalCompositeOperation = 'lighter'; X.font = FONT(118); X.textAlign = 'center'; X.textBaseline = 'middle'; const xx = lerp(-250, 420, sh); const g = X.createLinearGradient(xx - 60, 0, xx + 60, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillText('SEGREDO', 80, 0); X.restore(); }
    for (let k = 0; k < 5; k++) { const u = (t * .8 + k / 5) % 1; sparkle(-120 + k * 120, -80 + (k % 2) * 160 - 30 * u, .6 * Math.sin(u * Math.PI)); }
    X.restore();
  }
  function pontoStamp(t) {
    const s = p(t, T.ponto2 - .05, .2), out = E.i(p(t, T.isso - .12, .25)); if (s <= 0 || out >= 1) return;
    const sc = lerp(1.4, 1, E.o(s)) * (1 + .04 * bump(t, T.ponto2 + .15, .25)) * (1 - out);
    const shv = t < T.ponto2 + .5 ? Math.sin(t * 80) * 6 * (1 - p(t, T.ponto2, .5)) : 0;
    const x = 540, y = 545;
    if (s >= 1) { rays(x, y, 170, 260, 16, t * .4, .45 * (1 - out), '255,240,170'); for (let k = 0; k < 12; k++) { const u = p(t, T.ponto2 + .1 + (k % 3) * .05, .5), an = k / 12 * TAU + .2; if (u > 0 && u < 1) line([x + Math.cos(an) * (190 + 110 * u), y + Math.sin(an) * (190 + 110 * u), x + Math.cos(an) * (215 + 160 * u), y + Math.sin(an) * (215 + 160 * u)], 9, '#fff3a0', 1 - u); } }
    X.save(); X.translate(x + shv, y); X.rotate(-.12); X.scale(sc, sc);
    shadow(8, 16, 180, 180, .35);
    const sp = () => { for (let i = 0; i <= 52; i++) { const an = i / 52 * TAU, r = i % 2 ? 160 : 174; i ? X.lineTo(Math.cos(an) * r, Math.sin(an) * r) : X.moveTo(Math.cos(an) * r, Math.sin(an) * r); } X.closePath(); };
    surf(sp, -174, -174, 348, 348, GREEN, { hatch: false, specA: .5, lw: 1.2 });
    X.save(); X.setLineDash([12, 9]); X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 5; X.beginPath(); X.arc(0, 0, 136, 0, TAU); X.stroke(); X.restore();
    txt('PONTO', 0, -52, 70, { fill: '#ffffff', sw: 10, stroke: INK, maxW: 250 });
    txt('CERTO', 0, 20, 58, { fill: '#fff59a', sw: 9, stroke: INK, maxW: 230 });
    X.save(); X.translate(0, 86); line([-34, 0, -10, 22, 36, -26], 22, INK); line([-34, 0, -10, 22, 36, -26], 12, '#ffffff'); X.restore();
    X.restore();
    ring(t, x, y, T.ponto2, 170, 420, '#a8eec0', .7);
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d');
      DUR = ctx.b - ctx.a;
      const R = i => Math.max(0, ctx.rel(i));
      Object.assign(T, {
        voce: R(0), errado: R(4), problema: R(7), ponto: R(10), anota: R(11), panela: R(13), lata: R(15), leite: R(17), condensado: R(18),
        uma2: R(19), colher: R(20), manteiga: R(22), quatro: R(24), colheres: R(25), chocolate: R(27), po: R(29), cinquenta: R(30), cento: R(32),
        fogo: R(33), baixo: R(34), mexendo: R(35), parar: R(37), segredo: R(39), quando: R(40), passa: R(42), colher2: R(44), desgruda: R(48),
        fundo: R(50), panela2: R(52), ta: R(53), ponto2: R(55), isso: R(56), dez: R(59), minutos: R(60), despeja: R(61), prato: R(63), untado: R(64),
        espera: R(66), esfriar: R(67), unta: R(68), mao: R(70), manteiga2: R(72), enrola: R(73), bolinhas: R(75), passa2: R(77), granulado: R(79),
        fica: R(80), macio: R(81), brilhante: R(82), derrete: R(84), boca: R(86), entra: R(87), grupo: R(89), receitas: R(91), whats: R(93),
        link: R(95), bio: R(98), produtos: R(101), cozinha: R(103), que: R(104), tambem: R(107), bio2: R(110)
      });
      DUMP.push(T.quatro + .02, T.colheres + .14, T.chocolate - .12, T.chocolate + .22);
      // câmera: [início, fim, cx, cy, zoom]
      KEYS.push(
        [0, .01, ZB + 540, 900, 1.2],
        [.01, T.anota - .1, ZB + 540, 905, 1.26],
        [T.anota - .1, T.anota + .42, 565, 880, .92],
        [T.anota + .42, T.fogo - .2, 585, 868, .95],
        [T.fogo - .2, T.fogo + .2, 690, 980, 1.12],
        [T.mexendo - .2, T.parar + .3, 690, 950, 1.16],
        [T.segredo - .12, T.segredo + .35, 690, 790, 1.42],
        [T.segredo + .35, T.ta, 690, 795, 1.48],
        [T.isso - .05, T.isso + .4, 700, 800, 1.1],
        [T.isso + .4, T.despeja - .25, 700, 795, 1.14],
        [T.despeja - .25, T.despeja + .2, ZB + 540, 900, 1.0],
        [T.despeja + .2, T.unta - .2, ZB + 540, 895, 1.05],
        [T.unta - .2, T.unta + .25, ZC + 540, 925, 1.0],
        [T.unta + .25, T.fica - .2, ZC + 540, 925, 1.03],
        [T.fica - .2, T.fica + .25, ZD + 540, 770, 1.25],
        [T.fica + .25, T.entra - .3, ZD + 540, 760, 1.32],
        [T.entra - .3, T.entra + .12, ZE + 540, 960, 1.0],
        [T.entra + .12, DUR, ZE + 540, 958, 1.015]
      );
      PUN.push([T.voce, .04], [T.errado, .08], [T.ponto, .04], [T.panela, .05], [T.cinquenta, .04], [T.segredo + .3, .03], [T.ponto2, .07], [T.granulado, .03], [T.brilhante, .04], [T.bio, .03]);
      SHK.push([T.errado, 14, .4], [T.panela, 9, .3], [T.cinquenta, 6, .25], [T.ponto2, 10, .35], [T.derrete, 5, .25]);
      const S = [
        [0, 'impact', .22], [T.errado, 'stamp', .3], [T.errado + .02, 'thud', .2], [T.ponto - .07, 'pop', .2], [T.ponto + .15, 'ding', .2],
        [T.anota - .1, 'whoosh', .2], [T.anota + .05, 'pop', .18], [T.anota + .15, 'giz', .12], [T.panela - .05, 'drop', .22], [T.panela, 'thud', .3],
        [T.lata - .1, 'pop', .2], [T.lata + .12, 'snap', .2], [T.condensado, 'drop', .2], [T.colher, 'swish', .14], [T.manteiga + .27, 'drop', .2],
        [T.po - .05, 'whoosh', .15], [T.cinquenta, 'stamp', .28], [T.cento, 'pop2', .14],
        [T.fogo - .2, 'whoosh', .16], [T.fogo, 'click', .32], [T.fogo + .04, 'zap', .1], [T.baixo, 'click', .28], [T.mexendo - .3, 'pop', .16], [T.mexendo, 'swish', .14], [T.parar - .2, 'swish', .12],
        [T.segredo - .12, 'zoomin', .2], [T.segredo, 'shimmer', .25], [T.segredo + .3, 'click', .3], [T.passa, 'swish', .18], [T.desgruda, 'swish', .14], [T.fundo, 'shimmer', .2], [T.fundo + .02, 'pop2', .14],
        [T.ponto2, 'stamp', .34], [T.ponto2 + .05, 'ding', .22],
        [T.isso - .05, 'whoosh', .16], [T.isso, 'pop', .18], [T.minutos + .3, 'ding', .22],
        [T.despeja - .25, 'whoosh', .18], [T.despeja + .12, 'drop', .18], [T.untado, 'shimmer', .2], [T.espera, 'pop', .16], [T.esfriar - .08, 'shimmer', .18],
        [T.unta - .2, 'whoosh', .18], [T.unta, 'pop', .18], [T.manteiga2, 'shimmer', .2], [T.enrola, 'pop', .18], [T.enrola + .05, 'spin', .18], [T.bolinhas, 'ding', .18], [T.passa2, 'swish', .16], [T.passa2 + .32, 'drop', .16], [T.granulado, 'shimmer', .2],
        [T.fica - .2, 'whoosh', .18], [T.macio, 'spin', .2], [T.brilhante, 'shimmer', .3], [T.derrete, 'snap', .28], [T.boca, 'pop2', .2],
        [T.entra - .3, 'whoosh', .2], [T.entra, 'pop', .2], [T.grupo - .1, 'notif', .25], [T.receitas, 'pop2', .16], [T.whats, 'click', .25],
        [T.link, 'pop', .2], [T.bio, 'ding', .25], [T.produtos - .3, 'whoosh', .18], [T.produtos, 'pop', .2], [T.produtos + .2, 'pop2', .16],
        [T.cozinha, 'pop', .18], [T.bio2, 'ding', .22]
      ];
      ITENS.forEach(([, k]) => S.push([T[k] + .05, 'tick', .14]));
      DUMP.forEach(d => S.push([d + .1, 'tick', .14]));
      for (let k = 0; k < 6; k++) S.push([T.dez - .1 + k * .17, 'tick', .1]);
      for (let k = 0; k < 13; k += 2) S.push([T.que + k / 13 * (T.bio2 - T.que - .1), 'key', .08]);
      for (let k = 0; k < 5; k++) S.push([T.granulado + .05 + (k > 2 ? k - 1 : k) * .07, 'pop', .07]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v * (['impact', 'stamp', 'thud', 'shatter', 'snap', 'boom'].includes(n) ? .5 : .63)));
    },
    seek(t) {
      TT = t;
      const cu = E.io(p(t, T.segredo - .12, .5)) * (1 - E.io(p(t, T.isso - .05, .45))); PRY = lerp(100, 190, cu); RC = 850 - (PRY - 100);
      const [cx, cy, z, sx, sy] = cam(t);
      LW = 4.2 / z * Math.min(z, 1.2);
      V = { x0: cx - 560 / z, x1: cx + 560 / z, y0: cy - 980 / z, y1: cy + 980 / z };
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#a3d8c3'; X.fillRect(0, 0, 1080, 1920);
      X.setTransform(z, 0, 0, z, 540 - cx * z + sx, 960 - cy * z + sy);
      // paredes
      mintTiles(Math.max(V.x0, ZA - 2000), V.y0, Math.min(V.x1, ZC), V.y1, t);
      roseWall(Math.max(V.x0, ZC), V.y0, Math.min(V.x1, ZE), V.y1, t);
      ctaWall(Math.max(V.x0, ZE - 12), V.y0, V.x1, V.y1, t);
      // fogão + bancadas
      marble(ZA - 2000, 110, 1090, 50); cabinetsMint(ZA - 2000, 110, 1146, 1840);
      marble(1270, ZC, 1090, 50); cabinetsMint(1270, ZC, 1146, 1840);
      floorCheck(ZA - 2000, ZC, 1840);
      table(ZC, ZE, 1110);
      pillar(ZC); pillar(ZE - 34);
      benchDecor(t);
      if (vis(60, 300, 1330, 1900)) {
        if (vis(900, 380, 1300, 700)) { shelf(1060, 1300, 520); jar(1090, 396, 80, 124, '#f5e2b6', null); jar(1190, 410, 80, 110, '#6a3418', null); }
        stoveBack(t); grateMain(); potMain(t); burnerFront(t); notebook(t); ingredients(t); timer(t);
      }
      hookPlate(t);
      plateScene(t);
      rollScene(t);
      heroScene(t);
      ctaF(t);
      // tela
      X.setTransform(1, 0, 0, 1, 0, 0);
      for (let k = 0; k < 18; k++) { const u = (t * .05 + rnd(k * 9.3)) % 1; X.fillStyle = `rgba(255,250,230,${.35 * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(80 + rnd(k * 2.7) * 920 + Math.sin(t * .8 + k) * 20, 1500 - u * 1300, 2 + rnd(k) * 3, 0, TAU); X.fill(); }
      const hk = 1 - p(t, T.anota - .1, .4);
      if (hk > 0) { const g = X.createLinearGradient(0, 240, 0, 820); g.addColorStop(0, `rgba(20,30,28,${.5 * hk})`); g.addColorStop(1, 'rgba(20,30,28,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 820); }
      const sg = cl(p(t, T.segredo - .1, .3) - p(t, T.ta - .2, .3));
      if (sg > 0) { const g = X.createLinearGradient(0, 280, 0, 640); g.addColorStop(0, `rgba(20,30,28,${.4 * sg})`); g.addColorStop(1, 'rgba(20,30,28,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 640); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(30,20,10,0)'); vg.addColorStop(1, 'rgba(30,20,10,.3)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      const fl = 1 - p(t, T.errado, .18); if (t > T.errado && fl > 0) { X.fillStyle = `rgba(255,255,255,${.3 * fl})`; X.fillRect(0, 0, 1080, 1920); }
      const fl2 = 1 - p(t, T.ponto2, .18); if (t > T.ponto2 && fl2 > 0) { X.fillStyle = `rgba(255,255,255,${.3 * fl2})`; X.fillRect(0, 0, 1080, 1920); }
      hookText(t); target(t); segredoText(t); pontoStamp(t);
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
