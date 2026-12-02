// Pudim de leite condensado — Animação Premium (Canvas 2D). Um mundo só, câmera que anda por uma cozinha de casa de vó elegante
// no fim da tarde: parede verde-sálvia com molduras, azulejo português azul e branco, bancada de mármore branco, armários creme,
// louça de porcelana, forma de alumínio com furo no meio, luz âmbar entrando na diagonal.
// ZA pudim furado (gancho) · ZB fogão/calda · ZC tigela (lata, leite, ovos, fouet) · ZD peneira · ZE forma + papel alumínio
// · ZF forno de embutir inox (corte do banho-maria) · ZG geladeira · ZH desenforma + pudim perfeito · ZI CTA vermelho.
// legenda: o agrupamento do motor junta palavras curtas ao grupo anterior mesmo depois de ponto final
// ("laterais. Agora", "ovos. Mistura"). Aqui só reparte os grupos no fim de frase (. ! ?) — sem mexer em textos/tempos nem no motor.
if (window.MQ && typeof MQ.grupos === 'function' && !MQ.__fimFrase) {
  const g0 = MQ.grupos; MQ.__fimFrase = true;
  MQ.grupos = (...a) => { const out = []; for (const [s0, e0] of g0(...a)) { let st = s0; for (let i = s0; i < e0; i++) if (/[.!?…]$/.test(MQ.WORDS[i].w)) { out.push([st, i]); st = i + 1; } out.push([st, e0]); } return out; };
}
const FILME = (() => {
  const INK = '#1E1612', TAU = Math.PI * 2, RED = '#E53935';
  let X, T = {}, TT = 0, LW = 4, DUR = 34.5, V = { x0: 0, y0: 0, x1: 1080, y1: 1920 }, CZ = 1, CY = 960;
  const SAGE = ['#dbe6cf', '#a9bf9c', '#6f8a64'], SAGED = ['#c4d6ba', '#86a07a', '#4f6a47'];
  const PORC = ['#ffffff', '#f4f1ea', '#c9c2b4'], CREAM = ['#fffdf6', '#f6ecd6', '#d9c7a2'];
  const ALU = ['#ffffff', '#c7ced6', '#78828d'], STEEL = ['#fbfcfd', '#c3cad2', '#6f7882'], INOX = ['#f6f8fa', '#bcc4cc', '#6b747d'];
  const BRASS = ['#fff1b8', '#e3b44c', '#94681a'], GOLD = ['#fff1a8', '#f2c33d', '#b07d12'];
  const REDP = ['#ff8a80', '#E53935', '#9e1c19'], GREEN = ['#a8eec0', '#2fae6a', '#137043'];
  const CUST = ['#fff4cc', '#f5d78a', '#d3a24c'], CARA = ['#ffcf7a', '#d9822a', '#7e3a06'];
  const BLUEP = ['#eef4fc', '#9fbbe4', '#2c56a0'], GLASSP = ['#f6fcff', '#d6e8f0', '#8fb0c0'];
  const WALNUT = ['#d6a676', '#9a6438', '#5a3416'], DARKG = ['#5a606a', '#2a2e34', '#0e1013'];
  const MILKC = ['#fffdf4', '#f7efd8', '#d8ccae'], YOLK = ['#ffd870', '#ff9a1f', '#c25e00'];
  const COB = '#2c56a0';
  // ---------- utilidades ----------
  const hx = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mix = (a, b, u) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
  const mixP = (A, B, u) => A.map((c, i) => mix(c, B[i], u));
  const ell = (x, y, rx, ry, r = 0) => () => X.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), r, 0, TAU);
  const rr = (x, y, w, h, r) => () => X.roundRect(x, y, w, h, r);
  const poly = pts => () => { X.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) X.lineTo(pts[i], pts[i + 1]); X.closePath(); };
  const vis = (x0, y0, x1, y1) => x1 > V.x0 && x0 < V.x1 && y1 > V.y0 && y0 < V.y1;
  const FONT = (s, w = 800) => `${w} ${s}px 'Inter Tight','Inter','Noto Color Emoji',sans-serif`;
  const bump = (t, t0, d) => Math.sin(Math.PI * p(t, t0, d));
  const SY = wy => 960 + (wy - CY) * CZ;
  const topFade = wy => cl((SY(wy) - 340) / 150);
  const arcP = (u, x0, y0, x1, y1, hgt) => [lerp(x0, x1, u), lerp(y0, y1, u) - hgt * 4 * u * (1 - u)];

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
      X.strokeStyle = 'rgba(30,22,18,.12)'; X.lineWidth = 1.6; X.beginPath();
      for (let k = -h; k < w + h; k += 9) { X.moveTo(x + k, y + h); X.lineTo(x + k + h * .7, y); }
      X.stroke(); X.restore();
    }
    if (o.rim !== false) {
      const d = Math.max(3, Math.min(w, h) * .07);
      X.save(); X.translate(-d, -d); X.beginPath(); path(); X.lineWidth = d * 1.8; X.strokeStyle = o.rimC || 'rgba(255,200,130,.5)'; X.stroke(); X.restore();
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
  function shadow(x, y, rx, ry, a = .3) {
    X.save(); X.translate(x, y); X.scale(1, Math.max(.01, ry / rx));
    const g = X.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(60,34,10,${a})`); g.addColorStop(1, 'rgba(60,34,10,0)');
    X.fillStyle = g; X.beginPath(); X.arc(0, 0, rx, 0, TAU); X.fill(); X.restore();
  }
  function line(pts, w, col, a = 1) { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.beginPath(); X.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) X.lineTo(pts[i], pts[i + 1]); X.lineWidth = w; X.strokeStyle = col; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.restore(); }
  function sparkle(x, y, s, a = 1, col = '#fff6c8') {
    if (s <= 0 || a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    X.beginPath(); X.moveTo(0, -22); X.quadraticCurveTo(3, -3, 22, 0); X.quadraticCurveTo(3, 3, 0, 22); X.quadraticCurveTo(-3, 3, -22, 0); X.quadraticCurveTo(-3, -3, 0, -22);
    X.fillStyle = col; X.fill(); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke(); X.restore();
  }
  function ring(t, x, y, t0, r0, r1, col, d = .7) { const u = p(t, t0, d); if (u <= 0 || u >= 1) return; X.save(); X.globalAlpha *= 1 - u; X.lineWidth = 12 * (1 - u) + 2; X.strokeStyle = col; X.beginPath(); X.arc(x, y, lerp(r0, r1, E.o(u)), 0, TAU); X.stroke(); X.restore(); }
  function rays(x, y, r0, r1, n, rot, a, col = '255,220,120') {
    if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(rot);
    for (let k = 0; k < n; k++) { const a0 = k / n * TAU, w = TAU / n * .28; X.fillStyle = `rgba(${col},${a * (k % 2 ? .45 : .8)})`; X.beginPath(); X.moveTo(Math.cos(a0 - w * .3) * r0, Math.sin(a0 - w * .3) * r0); X.lineTo(Math.cos(a0 - w) * r1, Math.sin(a0 - w) * r1); X.lineTo(Math.cos(a0 + w) * r1, Math.sin(a0 + w) * r1); X.lineTo(Math.cos(a0 + w * .3) * r0, Math.sin(a0 + w * .3) * r0); X.closePath(); X.fill(); }
    X.restore();
  }
  function glow(x, y, r, col, a) { if (a <= 0 || r <= 0) return; const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, r * 2, r * 2); }
  function txt(s, x, y, size, o = {}) {
    X.save(); let sz = size; X.font = FONT(sz, o.w);
    if (o.maxW) { const w = X.measureText(s).width; if (w > o.maxW) { sz = size * o.maxW / w; X.font = FONT(sz, o.w); } }
    X.textAlign = o.align || 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round';
    if (o.sw) { X.lineWidth = o.sw; X.strokeStyle = o.stroke || INK; X.strokeText(s, x, y); }
    if (o.inner) { X.lineWidth = o.inner[1]; X.strokeStyle = o.inner[0]; X.strokeText(s, x, y); }
    X.fillStyle = o.fill || INK; X.fillText(s, x, y); X.restore();
  }
  function steam(x, y, h, t, n = 3, a = .55, spread = 26, col = '255,255,255', wid = 10) {
    for (let k = 0; k < n; k++) {
      const u = (t * .55 + k / n) % 1; const top = y - u * h - h * .55;
      const al = a * Math.sin(u * Math.PI) * topFade(top); if (al <= .01) continue;
      X.save(); X.globalAlpha *= al; X.strokeStyle = `rgb(${col})`; X.lineWidth = wid - wid * .4 * u; X.lineCap = 'round'; X.beginPath();
      for (let s = 0; s < 10; s++) { const yy = y - u * h - s * h * .06; X.lineTo(x + (k - (n - 1) / 2) * spread + Math.sin(yy * .05 + t * 2.4 + k) * 10, yy); }
      X.stroke(); X.restore();
    }
  }
  function snowflake(x, y, s, a) { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.lineCap = 'round'; for (const [w, c] of [[9, INK], [4, '#ffffff']]) { X.strokeStyle = c; X.lineWidth = w; for (let k = 0; k < 3; k++) { X.rotate(Math.PI / 3); X.beginPath(); X.moveTo(-s, 0); X.lineTo(s, 0); X.moveTo(s * .6, 0); X.lineTo(s * .85, -s * .2); X.moveTo(s * .6, 0); X.lineTo(s * .85, s * .2); X.moveTo(-s * .6, 0); X.lineTo(-s * .85, -s * .2); X.moveTo(-s * .6, 0); X.lineTo(-s * .85, s * .2); X.stroke(); } } X.restore(); }
  function bigX(x, y, s, u, w = 300, h = 170) {
    if (u <= 0 || s <= 0) return; const a1 = cl(u * 2), a2 = cl(u * 2 - 1);
    X.save(); X.translate(x, y); X.scale(s, s);
    const L = (ax, ay, bx, by, v) => { if (v <= 0) return; const ex = lerp(ax, bx, v), ey = lerp(ay, by, v); line([ax, ay, ex, ey], 64, INK); line([ax, ay, ex, ey], 48, RED); line([ax - 6, ay - 8, lerp(ax, bx, v * .92) - 6, lerp(ay, by, v * .92) - 8], 10, 'rgba(255,190,180,.8)'); };
    L(-w, -h, w, h, E.o(a1)); L(w, -h, -w, h, E.o(a2)); X.restore();
  }
  function check(x, y, s, u) {
    if (u <= 0 || s <= 0) return; X.save(); X.translate(x, y); X.scale(s, s);
    shadow(6, 12, 130, 130, .35);
    surf(ell(0, 0, 112, 112), -112, -112, 224, 224, GREEN, { hatch: false, specA: .6, lw: 1.2 });
    const v = E.o(u), P = [-52, 4, -14, 44, 58, -40], q = cl(v * 2), r2 = cl(v * 2 - 1);
    const pts = [P[0], P[1], lerp(P[0], P[2], q), lerp(P[1], P[3], q)]; if (r2 > 0) pts.push(lerp(P[2], P[4], r2), lerp(P[3], P[5], r2));
    line(pts, 34, INK); line(pts, 22, '#ffffff'); X.restore();
  }
  function pill(x, y, s, size, pal, fill = '#ffffff', sc = 1, rot = 0) {
    if (sc <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(sc, sc); X.font = FONT(size);
    const w = X.measureText(s).width + size * 1.2, h = size * 1.6;
    X.fillStyle = 'rgba(60,30,10,.28)'; X.beginPath(); X.roundRect(-w / 2 + 6, -h / 2 + 8, w, h, h / 2); X.fill();
    surf(rr(-w / 2, -h / 2, w, h, h / 2), -w / 2, -h / 2, w, h, pal, { hatch: false, lw: 1, specA: .45 });
    txt(s, 0, 3, size, { fill, sw: fill === '#ffffff' ? 7 : 0, stroke: 'rgba(30,22,18,.55)' }); X.restore();
  }
  function bigText(s, x, y, size, fill, sc, a, o = {}) {
    if (sc <= 0 || a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.rotate(o.rot || 0); X.scale(sc * (o.sx || 1), sc);
    X.save(); X.globalAlpha *= .35; txt(s, 6, 10, size, { fill: '#3a1c08', maxW: o.maxW || 760 }); X.restore();
    txt(s, 0, 0, size, { fill, sw: o.sw || 22, stroke: INK, inner: o.inner || null, maxW: o.maxW || 760 });
    X.restore();
  }
  function heart(x, y, s, a) {
    if (a <= 0 || s <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    const hp = () => { X.moveTo(0, 20); X.bezierCurveTo(-38, -4, -24, -36, 0, -16); X.bezierCurveTo(24, -36, 38, -4, 0, 20); X.closePath(); };
    surf(hp, -30, -32, 60, 52, ['#ffa2b0', '#ef4b62', '#a3182e'], { hatch: false, lw: .7, specA: .85 }); X.restore();
  }
  function starBurst(x, y, s, rot, fill, word, wc) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    X.beginPath(); for (let i = 0; i <= 22; i++) { const an = i / 22 * TAU, r = i % 2 ? 80 : 124; i ? X.lineTo(Math.cos(an) * r * 1.3, Math.sin(an) * r * .82) : X.moveTo(Math.cos(an) * r * 1.3, Math.sin(an) * r * .82); } X.closePath();
    X.fillStyle = 'rgba(60,30,10,.3)'; X.save(); X.translate(6, 10); X.fill(); X.restore();
    X.fillStyle = fill; X.fill(); X.lineWidth = LW * 1.3; X.strokeStyle = INK; X.stroke();
    txt(word, 0, 4, 78, { fill: wc, sw: 12, stroke: INK, maxW: 250 }); X.restore();
  }

  const frust = (Rt, Rb, H, ky) => () => { X.moveTo(-Rt, -H); X.lineTo(-Rb, 0); X.ellipse(0, 0, Rb, Math.max(.1, Rb * ky), 0, Math.PI, 0, true); X.lineTo(Rt, -H); X.ellipse(0, -H, Rt, Math.max(.1, Rt * ky), 0, 0, Math.PI, false); X.closePath(); };
  function metalH(x0, x1, dark = 0) {
    const g = X.createLinearGradient(x0, 0, x1, 0);
    [[0, '#7f8994'], [.12, '#e9edf1'], [.27, '#ffffff'], [.42, '#b7bfc8'], [.6, '#e2e6ea'], [.82, '#76808b'], [1, '#a7afb8']].forEach(([u, c]) => g.addColorStop(u, mix(c, '#2a3038', dark)));
    return g;
  }
  function hatchR(path, x, y, w, h) { X.save(); X.beginPath(); path(); X.clip(); X.beginPath(); X.rect(x + w * .66, y, w * .4, h); X.clip(); X.strokeStyle = 'rgba(30,22,18,.13)'; X.lineWidth = 1.6; X.beginPath(); for (let k = -h; k < w + h; k += 9) { X.moveTo(x + k, y + h); X.lineTo(x + k + h * .7, y); } X.stroke(); X.restore(); }

  // ---------- câmera ----------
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

  // ---------- cenário: parede sálvia, azulejo português, mármore, armários creme ----------
  const ZA = 0, ZB = 1300, ZC = 2600, ZD = 3900, ZE = 5200, ZF = 6500, ZG = 7800, ZH = 9100, ZI = 10400;
  const RAIL = 640, CT = 1010, LIP = 1140, CAB = 1182, FL = 1890;
  function tile(x, y, s) {
    const g = X.createLinearGradient(x, y, x + s, y + s); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e3e9f3');
    X.fillStyle = g; X.fillRect(x + 1.5, y + 1.5, s - 3, s - 3);
    X.save(); X.beginPath(); X.rect(x + 1.5, y + 1.5, s - 3, s - 3); X.clip();
    X.lineWidth = 3; X.strokeStyle = COB;
    for (const [cx, cy] of [[x, y], [x + s, y], [x, y + s], [x + s, y + s]]) { X.fillStyle = '#b4c8ea'; X.beginPath(); X.arc(cx, cy, s * .3, 0, TAU); X.fill(); X.stroke(); X.fillStyle = COB; X.beginPath(); X.arc(cx, cy, s * .13, 0, TAU); X.fill(); }
    X.fillStyle = COB;
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; X.beginPath(); X.ellipse(x + s / 2 + Math.cos(a) * s * .15, y + s / 2 + Math.sin(a) * s * .15, s * .13, s * .055, a, 0, TAU); X.fill(); }
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; X.beginPath(); X.arc(x + s / 2 + Math.cos(a) * s * .34, y + s / 2 + Math.sin(a) * s * .34, s * .035, 0, TAU); X.fill(); }
    X.fillStyle = '#ffffff'; X.beginPath(); X.arc(x + s / 2, y + s / 2, s * .07, 0, TAU); X.fill(); X.lineWidth = 2.5; X.stroke();
    X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(x + s * .3, y + s * .22, s * .2, s * .05, -.5, 0, TAU); X.fill();
    X.restore();
  }
  function wall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(0, RAIL - 900, 0, RAIL); g.addColorStop(0, '#b6c9a6'); g.addColorStop(1, '#9fb590'); X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, RAIL - y0);
    for (let x = Math.floor(x0 / 325) * 325; x < x1; x += 325) {
      X.lineWidth = 6; X.strokeStyle = 'rgba(244,250,232,.42)'; X.strokeRect(x + 34, RAIL - 560, 257, 500);
      X.lineWidth = 3; X.strokeStyle = 'rgba(58,82,50,.22)'; X.strokeRect(x + 39, RAIL - 555, 257, 500);
    }
    const s = 90;
    X.fillStyle = '#d6dbe3'; X.fillRect(x0, RAIL, x1 - x0, CT - RAIL);
    for (let r = 0; RAIL + r * s < CT; r++) for (let c = Math.floor(x0 / s); c * s < x1; c++) tile(c * s, RAIL + r * s, s);
    X.fillStyle = 'rgba(40,50,70,.14)'; X.fillRect(x0, CT - 36, x1 - x0, 36);
    // luz âmbar de fim de tarde entrando na diagonal
    X.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) { const sh = .5 + .5 * Math.sin(t * 1.1 + k * 2); X.fillStyle = `rgba(255,170,80,${.075 + .035 * sh})`; for (let bx = Math.floor(x0 / 1300) * 1300 - 300; bx < x1; bx += 1300) { X.beginPath(); X.moveTo(bx + k * 200, y0); X.lineTo(bx + 130 + k * 200, y0); X.lineTo(bx + 900 + k * 260, CT); X.lineTo(bx + 660 + k * 260, CT); X.closePath(); X.fill(); } }
    X.globalCompositeOperation = 'source-over';
  }
  function rail(x0, x1) { x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0) return; surf(rr(x0, RAIL - 18, x1 - x0, 28, 4), x0, RAIL - 18, x1 - x0, 28, CREAM, { hatch: false, spec: false }); line([x0, RAIL - 10, x1, RAIL - 10], 3, 'rgba(255,255,255,.8)'); }
  function counter(x0, x1) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CT, x1, 1920)) return;
    const g = X.createLinearGradient(0, CT, 0, LIP); g.addColorStop(0, '#e6e4e0'); g.addColorStop(1, '#fbfaf8'); X.fillStyle = g; X.fillRect(x0, CT, x1 - x0, LIP - CT);
    X.save(); X.beginPath(); X.rect(x0, CT, x1 - x0, LIP - CT); X.clip();
    for (let i = Math.floor(x0 / 170) - 2; i < x1 / 170 + 1; i++) {
      const sx = i * 170, a = rnd(i * 1.7 + 3), b = rnd(i * 4.3 + 1);
      X.strokeStyle = `rgba(118,122,134,${.2 + .16 * a})`; X.lineWidth = 1.8 + 2.4 * b; X.beginPath(); X.moveTo(sx, CT + 8 + a * 40); X.bezierCurveTo(sx + 80, CT + 60 * b, sx + 150, CT + 100, sx + 250 + a * 90, LIP + 10); X.stroke();
      X.strokeStyle = 'rgba(150,150,162,.2)'; X.lineWidth = 1.2; X.beginPath(); X.moveTo(sx + 40, CT + 90 * b); X.quadraticCurveTo(sx + 120, CT + 60, sx + 210, CT + 20 + a * 90); X.stroke();
    }
    X.fillStyle = 'rgba(255,206,150,.2)'; X.fillRect(x0, CT + 6, x1 - x0, 16);
    X.restore();
    line([x0, CT, x1, CT], LW, INK);
    const g2 = X.createLinearGradient(0, LIP, 0, CAB); g2.addColorStop(0, '#f6f5f2'); g2.addColorStop(1, '#cfccc6'); X.fillStyle = g2; X.fillRect(x0, LIP, x1 - x0, CAB - LIP);
    for (let i = Math.floor(x0 / 260); i < x1 / 260; i++) line([i * 260 + 40, LIP + 8, i * 260 + 150, CAB - 6], 1.5, 'rgba(120,124,134,.35)');
    line([x0, LIP + 5, x1, LIP + 5], 3, 'rgba(255,255,255,.85)'); line([x0, LIP, x1, LIP], LW, INK); line([x0, CAB, x1, CAB], LW, INK);
    X.fillStyle = 'rgba(60,40,20,.3)'; X.fillRect(x0, CAB, x1 - x0, 14);
  }
  function towel(x, y, t, c) {
    X.save(); X.translate(x, y); X.rotate(Math.sin(t * 1.6 + c) * .05);
    const pth = () => { X.moveTo(0, 0); X.lineTo(130, 0); X.quadraticCurveTo(140, 150, 130, 300); X.lineTo(4, 306); X.quadraticCurveTo(-8, 150, 0, 0); X.closePath(); };
    X.fillStyle = 'rgba(40,30,20,.25)'; X.save(); X.translate(8, 10); X.beginPath(); pth(); X.fill(); X.restore();
    X.save(); X.beginPath(); pth(); X.clip(); X.fillStyle = '#f3ead8'; X.fillRect(-10, 0, 160, 320);
    X.fillStyle = 'rgba(111,138,100,.75)'; X.fillRect(-10, 40, 160, 14); X.fillRect(-10, 62, 160, 5); X.fillRect(-10, 236, 160, 14); X.fillRect(-10, 258, 160, 5);
    for (let j = 0; j < 30; j++) { X.fillStyle = 'rgba(150,120,80,.12)'; X.fillRect(rnd(j + c) * 130, rnd(j * 3 + c) * 300, 2, 10); }
    const gg = X.createLinearGradient(0, 0, 130, 0); gg.addColorStop(0, 'rgba(255,255,255,.3)'); gg.addColorStop(1, 'rgba(40,20,10,.28)'); X.fillStyle = gg; X.fillRect(-10, 0, 160, 320); X.restore();
    X.beginPath(); pth(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    for (let j = 0; j < 8; j++) line([10 + j * 16, 304, 10 + j * 16, 320], 3, INK);
    X.restore();
  }
  function cabinets(x0, x1, t) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CAB, x1, 1920)) return;
    X.fillStyle = '#e6dcc4'; X.fillRect(x0, CAB, x1 - x0, FL - CAB);
    const dw = 270;
    for (let x = Math.floor(x0 / dw) * dw; x < x1; x += dw) {
      const c = Math.round(x / dw);
      surf(rr(x + 12, CAB + 22, dw - 24, 130, 10), x + 12, CAB + 22, dw - 24, 130, CREAM, { spec: false });
      surf(() => { X.moveTo(x + dw / 2 - 36, CAB + 78); X.quadraticCurveTo(x + dw / 2, CAB + 114, x + dw / 2 + 36, CAB + 78); X.closePath(); }, x + dw / 2 - 36, CAB + 78, 72, 34, BRASS, { hatch: false, lw: .7, specA: .9 });
      surf(rr(x + 12, CAB + 172, dw - 24, FL - CAB - 190, 10), x + 12, CAB + 172, dw - 24, FL - CAB - 190, CREAM, { spec: false });
      X.save(); X.lineWidth = 5; X.strokeStyle = 'rgba(134,160,122,.7)'; X.beginPath(); X.roundRect(x + 42, CAB + 204, dw - 84, FL - CAB - 262, 8); X.stroke(); X.lineWidth = 2; X.strokeStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.roundRect(x + 38, CAB + 200, dw - 84, FL - CAB - 262, 8); X.stroke(); X.restore();
      const kx = c % 2 ? x + dw - 46 : x + 46;
      surf(ell(kx, CAB + 360, 15, 15), kx - 15, CAB + 345, 30, 30, BRASS, { hatch: false, lw: .7, specA: 1 });
      const gu = (TT * .4 + c * .37) % 1; if (gu < .25) sparkle(kx, CAB + 360, .4, Math.sin(gu / .25 * Math.PI));
      if (((c % 3) + 3) % 3 === 1) towel(x + dw / 2 - 65, CAB + 100, t, c);
      const g2 = (TT * .45 + c * .23) % 1; if (g2 < .3) { const u = g2 / .3; sparkle(x + dw / 2 - 30 + 60 * u, CAB + 92, .45, Math.sin(u * Math.PI)); }
    }
    X.save(); X.globalCompositeOperation = 'lighter'; for (let bx = Math.floor(x0 / 1100) * 1100 - 1100 + (TT * 160) % 1100; bx < x1 + 400; bx += 1100) { X.fillStyle = 'rgba(255,200,130,.08)'; X.beginPath(); X.moveTo(bx, CAB); X.lineTo(bx + 140, CAB); X.lineTo(bx - 160, FL); X.lineTo(bx - 300, FL); X.closePath(); X.fill(); } X.restore();
    X.fillStyle = '#cdbf9f'; X.fillRect(x0, FL - 20, x1 - x0, 20);
    for (let x = Math.floor(x0 / 160) * 160; x < x1; x += 160) { const fg = X.createLinearGradient(0, FL, 0, 2000); fg.addColorStop(0, ((x / 160) % 2) ? '#a8774a' : '#97683e'); fg.addColorStop(1, '#6a4422'); X.fillStyle = fg; X.fillRect(x, FL, 160, 200); line([x, FL, x, 2100], 2, 'rgba(60,30,10,.4)'); }
  }

  // ---------- objetos ----------
  function teapot(x, y, s, t) {
    X.save(); X.translate(x, y); X.scale(s, s);
    shadow(0, 0, 110, 14, .32);
    X.lineWidth = 16 + LW * 2; X.strokeStyle = INK; X.lineCap = 'round'; X.beginPath(); X.arc(92, -80, 40, -1.4, 1.3); X.stroke(); X.lineWidth = 16; X.strokeStyle = '#f2efe8'; X.stroke();
    surf(() => { X.moveTo(-70, -70); X.quadraticCurveTo(-140, -110, -150, -170); X.lineTo(-132, -176); X.quadraticCurveTo(-110, -120, -60, -110); X.closePath(); }, -150, -176, 90, 106, PORC, { hatch: false, lw: .8 });
    const bd = () => { X.moveTo(-80, -150); X.bezierCurveTo(-130, -110, -120, -10, -60, 0); X.lineTo(60, 0); X.bezierCurveTo(120, -10, 130, -110, 80, -150); X.closePath(); };
    surf(bd, -120, -150, 240, 150, PORC, { specA: .7 });
    X.save(); X.beginPath(); bd(); X.clip(); X.fillStyle = COB;
    for (let k = 0; k < 5; k++) { const fx = -70 + k * 35, fy = -75 + (k % 2) * 18; for (let j = 0; j < 5; j++) { const a = j / 5 * TAU; X.beginPath(); X.ellipse(fx + Math.cos(a) * 9, fy + Math.sin(a) * 9, 7, 4, a, 0, TAU); X.fill(); } }
    X.lineWidth = 5; X.strokeStyle = COB; X.beginPath(); X.moveTo(-120, -128); X.lineTo(120, -128); X.moveTo(-120, -22); X.lineTo(120, -22); X.stroke(); X.restore();
    surf(ell(0, -152, 64, 14), -64, -166, 128, 28, PORC, { hatch: false, spec: false, lw: .8 });
    surf(ell(0, -170, 16, 12), -16, -182, 32, 24, GOLD, { hatch: false, lw: .7 });
    steam(-145, -190, 90, t, 2, .45, 18);
    X.restore();
  }
  function milkBottle(x, y, s, rot = 0, lvl = 1) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    if (!rot) shadow(0, 0, 60, 9, .3);
    const pth = () => { X.moveTo(-46, 0); X.lineTo(-46, -120); X.quadraticCurveTo(-46, -150, -24, -170); X.lineTo(-24, -200); X.lineTo(24, -200); X.lineTo(24, -170); X.quadraticCurveTo(46, -150, 46, -120); X.lineTo(46, 0); X.closePath(); };
    X.save(); X.beginPath(); pth(); X.clip(); X.fillStyle = '#fbfbf6'; X.fillRect(-50, -200 + 200 * (1 - lvl) * .9, 100, 210); X.restore();
    surf(pth, -46, -200, 92, 200, GLASSP, { hatch: false, alpha: .35, line: false, specA: .9 });
    X.beginPath(); pth(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    line([-32, -20, -32, -120], 6, 'rgba(255,255,255,.8)');
    surf(rr(-28, -214, 56, 18, 5), -28, -214, 56, 18, SAGED, { hatch: false, spec: false, lw: .7 });
    surf(rr(-40, -96, 80, 46, 6), -40, -96, 80, 46, CREAM, { hatch: false, spec: false, rim: false, lw: .5 }); txt('LEITE', 0, -73, 20, { fill: '#4f6a47', maxW: 70 });
    X.restore();
  }
  function plateP(cx, cy, rx, ry) {
    shadow(cx, cy + ry * .55, rx * 1.02, ry * .55, .35);
    surf(ell(cx, cy + 10, rx * .98, ry * .98), cx - rx, cy + 10 - ry, rx * 2, ry * 2, ['#e8e4da', '#cfc8ba', '#9e9686'], { hatch: false, spec: false, rim: false });
    surf(ell(cx, cy, rx, ry), cx - rx, cy - ry, rx * 2, ry * 2, PORC, { hatch: false, specA: .45 });
    X.save(); X.lineWidth = 4; X.strokeStyle = '#86a07a'; X.beginPath(); X.ellipse(cx, cy, rx * .9, ry * .88, 0, 0, TAU); X.stroke();
    X.setLineDash([2, 14]); X.lineCap = 'round'; X.lineWidth = 6; X.strokeStyle = '#d8a93a'; X.beginPath(); X.ellipse(cx, cy, rx * .95, ry * .94, 0, 0, TAU); X.stroke(); X.restore();
    X.fillStyle = 'rgba(160,150,130,.18)'; X.beginPath(); X.ellipse(cx, cy + 4, rx * .68, ry * .62, 0, 0, TAU); X.fill();
  }

  // pudim (base no centro, s = escala). ugly: furos e fosco · drip/pool: calda escorrendo · sweep: reflexo correndo · cut: colherada
  function pudimD(x, by, s, o = {}) {
    const ug = o.ugly || 0, dr = o.drip === undefined ? 1 : o.drip, pool = o.pool === undefined ? 1 : o.pool;
    const H = 175, Rt = 196, Rb = 240, ky = .36;
    X.save(); X.translate(x, by); X.scale(s, s * (o.sy || 1));
    if (o.shadow !== false) shadow(0, 10, Rb * 1.12, Rb * ky * .7, .35);
    if (pool > 0) {
      const pr = Rb + 70 * pool, pry = pr * ky;
      X.save(); X.globalAlpha *= ug ? .55 : .93;
      const g = X.createRadialGradient(-40, 0, 20, 0, 0, pr); g.addColorStop(0, '#f2a64a'); g.addColorStop(.7, '#c2671a'); g.addColorStop(1, '#86400a');
      X.fillStyle = g; X.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, w = 1 + .05 * Math.sin(a * 5 + 1) + .03 * Math.sin(a * 9); const px = Math.cos(a) * pr * w, py = Math.sin(a) * pry * w + 6; i ? X.lineTo(px, py) : X.moveTo(px, py); } X.closePath(); X.fill(); X.lineWidth = 3; X.strokeStyle = 'rgba(90,40,5,.8)'; X.stroke();
      if (!ug) { X.fillStyle = 'rgba(255,236,190,.75)'; X.beginPath(); X.ellipse(-pr * .62, pry * .5, pr * .16, 6, .1, 0, TAU); X.fill(); X.beginPath(); X.ellipse(pr * .55, pry * .62, pr * .09, 4, -.1, 0, TAU); X.fill(); }
      X.restore();
    }
    const body = frust(Rt, Rb, H, ky);
    surf(body, -Rb, -H, 2 * Rb, H + Rb * ky, ug ? ['#fbefc8', '#e9cf8e', '#c29d5c'] : CUST, { specA: ug ? .12 : .5, rimC: 'rgba(255,190,110,.55)' });
    X.save(); X.beginPath(); body(); X.clip();
    X.lineWidth = 46; X.strokeStyle = `rgba(178,92,18,${ug ? .45 : .55})`; X.beginPath(); X.ellipse(0, -H + 14, Rt * 1.02, Rt * ky, 0, 0, Math.PI); X.stroke();
    X.lineWidth = 20; X.strokeStyle = `rgba(160,76,10,${ug ? .25 : .5})`; X.beginPath(); X.ellipse(0, -H + 6, Rt * 1.02, Rt * ky, 0, 0, Math.PI); X.stroke();
    if (ug > 0) for (let k = 0; k < 80; k++) {
      const u = rnd(k * 3.7 + 1) * 2 - 1, v = rnd(k * 5.3 + 2), xx = u * lerp(Rt, Rb, v) * .93;
      const top = -H + Rt * ky * Math.sqrt(Math.max(0, 1 - (xx / Rt) ** 2)), bot = Rb * ky * Math.sqrt(Math.max(0, 1 - (xx / Rb) ** 2));
      const yy = lerp(top + 18, bot - 8, v), r = (3 + rnd(k * 1.9) * 10) * (1 - .35 * Math.abs(u)), rxh = r * (1 - .5 * Math.abs(u));
      X.globalAlpha = ug; X.fillStyle = '#a77430'; X.beginPath(); X.ellipse(xx, yy, rxh, r * .8, 0, 0, TAU); X.fill();
      X.fillStyle = 'rgba(70,34,6,.6)'; X.beginPath(); X.ellipse(xx, yy - r * .18, rxh * .7, r * .5, 0, 0, TAU); X.fill();
      X.strokeStyle = 'rgba(255,250,224,.85)'; X.lineWidth = 1.6; X.beginPath(); X.ellipse(xx, yy + 1, rxh, r * .8, 0, .25, Math.PI - .25); X.stroke();
    }
    X.globalAlpha = 1;
    if (!ug) {
      X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.moveTo(-Rt * .66, -H + 40); X.lineTo(-Rt * .52, -H + 40); X.lineTo(-Rb * .62, -10); X.lineTo(-Rb * .78, -16); X.closePath(); X.fill();
      X.fillStyle = 'rgba(255,255,255,.3)'; X.beginPath(); X.moveTo(-Rt * .44, -H + 46); X.lineTo(-Rt * .4, -H + 46); X.lineTo(-Rb * .44, -4); X.lineTo(-Rb * .5, -6); X.closePath(); X.fill();
    }
    if (o.sweep > 0 && o.sweep < 1) { const sx = lerp(-Rb * 1.5, Rb * 1.5, E.io(o.sweep)); X.save(); X.transform(1, 0, -.4, 1, 0, 0); const g = X.createLinearGradient(sx - 70, 0, sx + 70, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(sx - 70, -H - 120, 140, H + 260); X.restore(); }
    // escorridos de calda
    const nd = 11;
    for (let k = 0; k < nd; k++) {
      const a = Math.PI * (k + .5) / nd, xx = Math.cos(a) * Rt * .96, yy = -H + Math.sin(a) * Rt * ky;
      const L = (ug ? 10 + rnd(k) * 14 : 26 + rnd(k * 2.3) * 100) * dr, w = (12 + rnd(k * 4.1) * 12) * (1 - .4 * Math.abs(Math.cos(a)));
      X.fillStyle = ug ? 'rgba(168,98,30,.55)' : 'rgba(184,92,16,.88)';
      X.beginPath(); X.moveTo(xx - w, yy - 8); X.quadraticCurveTo(xx - w * .7, yy + L * .6, xx - w * .45, yy + L); X.quadraticCurveTo(xx, yy + L + w * .9, xx + w * .45, yy + L); X.quadraticCurveTo(xx + w * .7, yy + L * .6, xx + w, yy - 8); X.closePath(); X.fill();
      if (!ug) { X.strokeStyle = 'rgba(255,226,170,.8)'; X.lineWidth = 3; X.beginPath(); X.moveTo(xx - w * .5, yy); X.lineTo(xx - w * .32, yy + L * .8); X.stroke(); }
    }
    if (o.cut > 0) {
      const c = E.back(cl(o.cut)), cx = 78, cy = -H * .42, rx = 58 * c, ry = 66 * c;
      const g = X.createLinearGradient(cx, cy - ry, cx, cy + ry); g.addColorStop(0, '#c98a36'); g.addColorStop(.3, '#ffe6a2'); g.addColorStop(1, '#fff7d8'); X.fillStyle = g; X.beginPath(); X.ellipse(cx, cy, rx, ry, 0, 0, TAU); X.fill();
      X.lineWidth = 3.5; X.strokeStyle = INK; X.stroke(); X.fillStyle = 'rgba(255,255,255,.65)'; X.beginPath(); X.ellipse(cx - rx * .3, cy + ry * .35, rx * .25, ry * .14, -.3, 0, TAU); X.fill();
    }
    X.restore();
    X.beginPath(); body(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    // topo com calda âmbar translúcida
    const top = ell(0, -H, Rt, Rt * ky);
    surf(top, -Rt, -H - Rt * ky, 2 * Rt, 2 * Rt * ky, ug ? ['#f2b45e', '#c06a1c', '#7a3a08'] : ['#ffc46a', '#cf741c', '#7a3406'], { hatch: false, specA: ug ? .3 : .75, rimC: 'rgba(255,220,150,.5)' });
    if (ug) for (let k = 0; k < 16; k++) { const a = rnd(k * 2.9) * TAU, d = .45 + rnd(k * 6.1) * .45, xx = Math.cos(a) * Rt * d, yy = -H + Math.sin(a) * Rt * ky * d, r = 4 + rnd(k) * 7; X.fillStyle = 'rgba(90,46,10,.7)'; X.beginPath(); X.ellipse(xx, yy, r, r * .5, 0, 0, TAU); X.fill(); }
    surf(ell(0, -H + 2, 46, 46 * ky), -46, -H - 15, 92, 34, ['#7a3406', '#4a1e02', '#2a0f00'], { hatch: false, spec: false, rim: false, lw: .8 });
    if (!ug) { X.fillStyle = 'rgba(255,248,226,.9)'; X.beginPath(); X.ellipse(-Rt * .45, -H - Rt * ky * .38, Rt * .26, 7, -.1, 0, TAU); X.fill(); X.beginPath(); X.ellipse(Rt * .4, -H + Rt * ky * .45, Rt * .12, 4, .1, 0, TAU); X.fill(); X.beginPath(); X.ellipse(-Rt * .12, -H + Rt * ky * .62, Rt * .08, 3, 0, 0, TAU); X.fill(); }
    X.restore();
  }

  // forma de pudim de alumínio (anel com furo no meio). kind: sugar|custard · melt 0→1 (branco→âmbar) · coat: calda nas paredes
  function formaD(x, by, s, o = {}) {
    const H = 170, R = 240, Rb = 196, ky = o.ky || .42, tr = 46;
    X.save(); X.translate(x, by); X.rotate(o.rot || 0); X.scale(s, s);
    if (o.shadow !== false) shadow(0, Rb * ky * .5, Rb * 1.15, Rb * ky * .7, .38);
    const rim = () => X.ellipse(0, -H, R - 10, (R - 10) * ky, 0, 0, TAU);
    X.save(); X.beginPath(); rim(); X.clip();
    let g = X.createLinearGradient(0, -H - R * ky, 0, -H + R * ky); g.addColorStop(0, '#68717b'); g.addColorStop(.55, '#b9c1c9'); g.addColorStop(1, '#eef1f4'); X.fillStyle = g; X.fillRect(-R, -H - R * ky, 2 * R, 2 * R * ky);
    X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 2; for (let k = 1; k < 4; k++) { X.beginPath(); X.ellipse(0, -H + k * 18, R - 10 - k * 9, (R - 10 - k * 9) * ky, 0, Math.PI, TAU); X.stroke(); }
    const coat = o.coat || 0;
    if (coat > 0) {
      X.globalAlpha = coat * .92; g = X.createLinearGradient(0, -H - R * ky, 0, -H + R * ky); g.addColorStop(0, '#7a3406'); g.addColorStop(.5, '#c8661a'); g.addColorStop(1, '#f0a048'); X.fillStyle = g; X.fillRect(-R, -H - R * ky, 2 * R, 2 * R * ky);
      X.globalAlpha = coat * .8; X.strokeStyle = 'rgba(255,232,180,.9)'; X.lineWidth = 5; X.beginPath(); X.ellipse(0, -H + 10, R * .82, R * ky * .78, 0, Math.PI * 1.15, Math.PI * 1.45); X.stroke(); X.lineWidth = 3; X.beginPath(); X.ellipse(0, -H + 10, R * .82, R * ky * .78, 0, Math.PI * 1.6, Math.PI * 1.75); X.stroke();
      X.globalAlpha = 1;
    }
    const lv = o.level || 0;
    if (lv > 0) {
      const yl = -H * lv, rx = lerp(Rb, R, lv) - 12, ry = rx * ky, sl = o.slosh || 0;
      let pal;
      if (o.kind === 'custard') pal = ['#fff6d6', '#f6dc96', '#d8b060'];
      else pal = mixP(['#ffffff', '#f4f2ee', '#cfcac2'], ['#ffcf72', '#d9821f', '#8a3e06'], o.melt || 0);
      X.save(); X.translate(sl * 34, Math.abs(sl) * 6);
      surf(ell(0, yl, rx, ry), -rx, yl - ry, 2 * rx, 2 * ry, pal, { hatch: false, specA: .75, lw: .7, rim: false });
      if (o.kind !== 'custard') {
        const ga = 1 - cl((o.melt || 0) * 1.6);
        if (ga > 0) for (let k = 0; k < 70; k++) { const a = rnd(k * 1.3) * TAU, d = Math.sqrt(rnd(k * 2.7)) * .92; X.fillStyle = k % 3 ? `rgba(255,255,255,${ga})` : `rgba(150,150,160,${ga * .6})`; X.fillRect(Math.cos(a) * rx * d - 2, yl + Math.sin(a) * ry * d - 2, 4, 4); }
        const m = o.melt || 0;
        if (m > .15 && m < 1.4) for (let k = 0; k < 9; k++) { const ph = (TT * 1.6 + rnd(k * 4.4)) % 1, a = rnd(k * 3.3) * TAU, d = .2 + rnd(k * 5.5) * .65, bx = Math.cos(a) * rx * d, byy = yl + Math.sin(a) * ry * d, r = (5 + rnd(k) * 9) * Math.sin(ph * Math.PI) * cl(m * 2) * (o.bub || 1); if (r < .5) continue; X.strokeStyle = 'rgba(255,236,190,.9)'; X.lineWidth = 2.5; X.beginPath(); X.ellipse(bx, byy, r, r * .6, 0, 0, TAU); X.stroke(); X.fillStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.arc(bx - r * .3, byy - r * .25, r * .22, 0, TAU); X.fill(); }
        if (m > .6) { X.fillStyle = `rgba(255,250,220,${.8 * cl((m - .6) * 2.5)})`; X.beginPath(); X.ellipse(-rx * .35, yl - ry * .3, rx * .22, 6, -.1, 0, TAU); X.fill(); X.strokeStyle = `rgba(255,236,190,${.6 * cl((m - .6) * 2.5)})`; X.lineWidth = 4; X.beginPath(); X.ellipse(0, yl, rx * .8, ry * .8, 0, Math.PI * 1.1, Math.PI * 1.5); X.stroke(); X.beginPath(); X.ellipse(0, yl, rx * .6, ry * .6, 0, Math.PI * .1, Math.PI * .4); X.stroke(); }
        const md = (o.mound || 0) * (1 - cl(m * 1.3));
        if (md > .02) { const hx0 = 150, hy0 = yl - 6, hr = 120 * Math.sqrt(md); X.save(); X.beginPath(); X.moveTo(hx0 - hr, hy0 + 8); X.quadraticCurveTo(hx0 - hr * .4, hy0 - 70 * md, hx0, hy0 - 78 * md); X.quadraticCurveTo(hx0 + hr * .4, hy0 - 70 * md, hx0 + hr, hy0 + 8); X.quadraticCurveTo(hx0, hy0 + 30, hx0 - hr, hy0 + 8); X.closePath(); const gg = X.createLinearGradient(hx0 - hr, hy0 - 70, hx0 + hr, hy0 + 20); gg.addColorStop(0, '#ffffff'); gg.addColorStop(.6, '#f1efe9'); gg.addColorStop(1, '#c9c4ba'); X.fillStyle = gg; X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke(); X.clip(); for (let k = 0; k < 40; k++) { X.fillStyle = k % 3 ? '#ffffff' : 'rgba(140,140,150,.5)'; X.fillRect(hx0 - hr + rnd(k * 1.7) * 2 * hr, hy0 - 75 * md + rnd(k * 3.1) * 90 * md, 4, 4); } X.restore(); }
      } else { X.fillStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.ellipse(-rx * .4, yl - ry * .35, rx * .2, 5, -.1, 0, TAU); X.fill(); }
      X.restore();
    }
    // tubo central (o furo do meio)
    const yb = lv > 0 ? -H * lv : 30;
    X.beginPath(); X.rect(-tr, -H - 8, 2 * tr, yb + H + 8); X.fillStyle = metalH(-tr, tr); X.fill();
    if (coat > 0) { X.globalAlpha = coat * .75; X.fillStyle = '#c8661a'; X.fillRect(-tr, -H - 8, 2 * tr, yb + H + 8); X.globalAlpha = 1; line([-tr * .5, -H, -tr * .5, yb - 6], 5, `rgba(255,230,180,${.8 * coat})`); }
    line([-tr, -H - 8, -tr, yb], LW, INK); line([tr, -H - 8, tr, yb], LW, INK);
    surf(ell(0, -H - 8, tr, tr * ky), -tr, -H - 8 - tr * ky, 2 * tr, 2 * tr * ky, ALU, { hatch: false, spec: false, rim: false, lw: .8 });
    surf(ell(0, -H - 8, tr - 10, (tr - 10) * ky), -tr + 10, -H - 8 - (tr - 10) * ky, 2 * tr - 20, 2 * (tr - 10) * ky, DARKG, { hatch: false, spec: false, rim: false, lw: .6 });
    X.restore();
    // corpo externo
    const body = frust(R, Rb, H, ky);
    X.beginPath(); body(); X.fillStyle = metalH(-R, R, o.dark || 0); X.fill();
    hatchR(body, -R, -H, 2 * R, H + Rb * ky);
    X.save(); X.beginPath(); body(); X.clip(); for (let k = 1; k < 4; k++) { const yy = -H + k * H / 4, rr0 = lerp(R, Rb, k / 4); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(0, yy, rr0, rr0 * ky, 0, .1, Math.PI - .1); X.stroke(); X.lineWidth = 2; X.strokeStyle = 'rgba(60,70,80,.35)'; X.beginPath(); X.ellipse(0, yy + 4, rr0, rr0 * ky, 0, .1, Math.PI - .1); X.stroke(); }
    if (o.glow > 0) { const gg = X.createLinearGradient(0, 0, 0, -H * .6); gg.addColorStop(0, `rgba(255,140,40,${.22 * o.glow})`); gg.addColorStop(.3, 'rgba(255,140,40,0)'); gg.addColorStop(1, 'rgba(255,140,40,0)'); X.fillStyle = gg; X.fillRect(-R, -H, 2 * R, H + Rb * ky); }
    X.restore();
    X.beginPath(); body(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.beginPath(); X.ellipse(0, -H, R, R * ky, 0, 0, TAU); X.lineWidth = 16 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 16; X.strokeStyle = '#e1e6eb'; X.stroke();
    X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.ellipse(0, -H - 3, R, R * ky, 0, Math.PI * 1.05, Math.PI * 1.6); X.stroke();
    X.lineWidth = 4; X.strokeStyle = 'rgba(255,190,120,.7)'; X.beginPath(); X.ellipse(0, -H + 3, R, R * ky, 0, Math.PI * .05, Math.PI * .45); X.stroke();
    if (o.foil > 0) foilD(o.foil, o.crimp || 0, H, R, ky);
    X.restore();
  }
  function foilGrad(rx) { const g = X.createLinearGradient(-rx, -rx * .5, rx, rx * .5); [[0, '#f8fafc'], [.2, '#c4cad2'], [.38, '#ffffff'], [.55, '#8f98a3'], [.72, '#eef1f5'], [1, '#9aa3ad']].forEach(([u, c]) => g.addColorStop(u, c)); return g; }
  function foilD(f, cr, H, R, ky) {
    const fy = -420 * (1 - E.o(f)), wob = (1 - f) * Math.sin(TT * 9) * .1;
    X.save(); X.translate(0, fy); X.rotate(wob);
    const rx = R + 28, ry = rx * ky * lerp(.5, 1, E.o(f));
    if (cr > 0) {
      const d = 46 * E.o(cr);
      X.beginPath();
      for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI; X.lineTo(Math.cos(a) * rx, -H + Math.sin(a) * ry); }
      for (let i = 40; i >= 0; i--) { const a = i / 40 * Math.PI; X.lineTo(Math.cos(a) * (rx - 10 * cr), -H + Math.sin(a) * ry + d + (i % 2 ? 5 : -3) * cr); }
      X.closePath(); X.fillStyle = foilGrad(rx); X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
      X.save(); X.clip(); for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI; line([Math.cos(a) * rx, -H + Math.sin(a) * ry, Math.cos(a) * (rx - 8), -H + Math.sin(a) * ry + d], 2, i % 2 ? 'rgba(255,255,255,.8)' : 'rgba(80,90,100,.35)'); } X.restore();
    }
    const sheet = () => { for (let i = 0; i <= 64; i++) { const a = i / 64 * TAU, w = 1 + .035 * Math.sin(a * 7 + 1) + .02 * Math.sin(a * 13); const px = Math.cos(a) * rx * w, py = -H + Math.sin(a) * ry * w; i ? X.lineTo(px, py) : X.moveTo(px, py); } X.closePath(); };
    X.save(); X.translate(0, -H); X.fillStyle = foilGrad(rx); X.translate(0, H); X.beginPath(); sheet(); X.fill(); X.restore();
    X.save(); X.beginPath(); sheet(); X.clip();
    for (let k = 0; k < 14; k++) { const a = rnd(k * 2.1) * TAU, d = rnd(k * 3.3) * .8, px = Math.cos(a) * rx * d, py = -H + Math.sin(a) * ry * d; X.fillStyle = k % 2 ? 'rgba(255,255,255,.45)' : 'rgba(90,100,112,.22)'; X.beginPath(); X.moveTo(px, py); X.lineTo(px + 60 * Math.cos(a + 1), py + 26 * Math.sin(a + 1)); X.lineTo(px + 50 * Math.cos(a + 2.2), py + 22 * Math.sin(a + 2.2)); X.closePath(); X.fill(); }
    X.strokeStyle = 'rgba(80,90,100,.3)'; X.lineWidth = 2; for (let k = 0; k < 9; k++) { const a = rnd(k * 7.1) * TAU; X.beginPath(); X.moveTo(Math.cos(a) * rx * .1, -H + Math.sin(a) * ry * .1); X.lineTo(Math.cos(a + .2) * rx * .9, -H + Math.sin(a + .2) * ry * .9); X.stroke(); }
    surf(ell(0, -H - 8, 54, 22), -54, -H - 30, 108, 44, ['#ffffff', '#d4d9df', '#8f98a3'], { hatch: false, rim: false, lw: .5, specA: .9 });
    X.restore();
    X.beginPath(); sheet(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    if (cr > 0 && cr < 1) { const a = Math.PI * (.05 + .9 * cr); const px = Math.cos(a) * rx, py = -H + Math.sin(a) * ry + 20; sparkle(px, py, .7); X.save(); X.globalAlpha = .7; X.fillStyle = '#ffffff'; X.beginPath(); X.ellipse(px, py, 22, 9, 0, 0, TAU); X.fill(); X.restore(); }
    X.restore();
  }
  // forma de cabeça pra baixo (para desenformar)
  function formaInv(x, by, s, a = 1) {
    if (a <= 0) return;
    const H = 172, Rt = 198, Rb = 242, ky = .36;
    X.save(); X.globalAlpha *= a; X.translate(x, by); X.scale(s, s);
    const body = frust(Rt, Rb, H, ky);
    X.beginPath(); body(); X.fillStyle = metalH(-Rb, Rb); X.fill(); hatchR(body, -Rb, -H, 2 * Rb, H + Rb * ky);
    X.save(); X.beginPath(); body(); X.clip(); for (let k = 1; k < 4; k++) { const yy = -H + k * H / 4, r0 = lerp(Rt, Rb, k / 4); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(0, yy, r0, r0 * ky, 0, .1, Math.PI - .1); X.stroke(); } X.restore();
    X.beginPath(); body(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    X.beginPath(); X.ellipse(0, 0, Rb, Rb * ky, 0, 0, Math.PI); X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#e1e6eb'; X.stroke();
    surf(ell(0, -H, Rt, Rt * ky), -Rt, -H - Rt * ky, 2 * Rt, 2 * Rt * ky, ['#ffffff', '#cfd5dc', '#8a939e'], { hatch: false, specA: .7 });
    X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = 3; X.beginPath(); X.ellipse(0, -H, Rt * .7, Rt * ky * .7, 0, 0, TAU); X.stroke();
    surf(ell(0, -H, 46, 46 * ky), -46, -H - 17, 92, 34, ALU, { hatch: false, spec: false, rim: false, lw: .8 });
    surf(ell(0, -H, 34, 34 * ky), -34, -H - 12, 68, 24, DARKG, { hatch: false, spec: false, rim: false, lw: .6 });
    X.restore();
  }
  function flames(cx, cy, rx, ry, a, t) {
    if (a <= 0) return;
    glow(cx, cy + ry * .9, rx * .7, '255,150,60', .18 * a);
    for (let k = 0; k < 15; k++) {
      const an = Math.PI * (.04 + .92 * k / 14), x = cx + Math.cos(an) * rx, y = cy + Math.sin(an) * ry;
      const h = (34 + 12 * Math.sin(t * 23 + k * 1.7) + 8 * Math.sin(t * 37 + k)) * a, w = 13;
      X.save(); X.translate(x, y); X.rotate(Math.cos(an) * .35);
      const g = X.createLinearGradient(0, 0, 0, -h); g.addColorStop(0, 'rgba(40,90,255,.95)'); g.addColorStop(.55, 'rgba(110,170,255,.85)'); g.addColorStop(1, 'rgba(255,190,90,.6)');
      X.fillStyle = g; X.beginPath(); X.moveTo(-w, 0); X.quadraticCurveTo(-w * .8, -h * .6, 0, -h); X.quadraticCurveTo(w * .8, -h * .6, w, 0); X.closePath(); X.fill();
      X.fillStyle = 'rgba(220,240,255,.9)'; X.beginPath(); X.moveTo(-w * .4, 0); X.quadraticCurveTo(0, -h * .5, w * .4, 0); X.closePath(); X.fill();
      X.restore();
    }
  }
  function teacup(x, y, rot, s, lvl) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.beginPath(); X.arc(92, -6, 30, -1.4, 1.4); X.stroke(); X.lineWidth = 14; X.strokeStyle = '#f2efe8'; X.stroke();
    const bd = () => { X.moveTo(-92, -54); X.lineTo(92, -54); X.bezierCurveTo(92, 20, 60, 60, 0, 62); X.bezierCurveTo(-60, 60, -92, 20, -92, -54); X.closePath(); };
    surf(bd, -92, -54, 184, 116, PORC, { specA: .7 });
    X.save(); X.beginPath(); bd(); X.clip(); X.fillStyle = COB; X.fillRect(-100, -40, 200, 9); for (let k = 0; k < 7; k++) { X.beginPath(); X.arc(-75 + k * 25, -12, 6, 0, TAU); X.fill(); } X.fillRect(-100, 6, 200, 4); X.restore();
    surf(ell(0, -54, 92, 20), -92, -74, 184, 40, ['#f4f1ea', '#e3ded4', '#bab2a2'], { hatch: false, spec: false, rim: false, lw: .8 });
    if (lvl > 0) { surf(ell(0, -58 - 14 * lvl, 80 * lvl + 6, 18 * lvl + 4), -86, -90, 172, 44, ['#ffffff', '#f3f2ee', '#cfcac2'], { hatch: false, rim: false, lw: .6, specA: .9 }); for (let k = 0; k < 14; k++) sparkle(-60 + rnd(k) * 120, -60 - rnd(k * 3) * 20 * lvl, .12, lvl, '#ffffff'); }
    X.restore();
  }
  function blender(x, by, s, sp, t, foam = 1) {
    X.save(); X.translate(x + (sp > 0 ? Math.sin(t * 70) * 6 * sp : 0), by + (sp > 0 ? Math.cos(t * 63) * 3 * sp : 0)); X.scale(s, s);
    shadow(0, 4, 116, 16, .35);
    surf(poly([-96, -112, 96, -112, 110, 0, -110, 0]), -110, -112, 220, 112, ['#fff7ec', '#ecd6b4', '#b48f60'], { specA: .5 });
    surf(ell(0, -56, 26, 26), -26, -82, 52, 52, INOX, { hatch: false, lw: .8, specA: .9 });
    X.save(); X.translate(0, -56); X.rotate(-1 + 2 * cl(sp)); line([0, 0, 0, -20], 5, INK); X.restore();
    [[-62, '#86a07a'], [62, '#E53935']].forEach(([bx, c]) => { X.fillStyle = c; X.beginPath(); X.arc(bx, -56, 9, 0, TAU); X.fill(); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke(); });
    const jar = poly([-64, -118, 64, -118, 88, -340, -88, -340]);
    X.save(); X.beginPath(); jar(); X.clip();
    const top = -118 - 170;
    X.fillStyle = '#f6e3a8'; X.fillRect(-90, top, 180, 172);
    if (sp > 0) { X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 6; for (let k = 0; k < 5; k++) { const yy = top + 30 + k * 28, ph = t * 30 + k; X.beginPath(); X.ellipse(0, yy, 60 - k * 6, 10, 0, ph % TAU, ph % TAU + 2.4); X.stroke(); } }
    if (foam > 0) for (let k = 0; k < 26; k++) { const bx = -76 + rnd(k * 1.7) * 152, byy = top - 4 + rnd(k * 3.1) * 40 - 20 * foam * (k % 3), r = (7 + rnd(k) * 10) * foam; X.fillStyle = '#fffdf4'; X.beginPath(); X.arc(bx, byy, r, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(180,150,90,.6)'; X.stroke(); }
    X.restore();
    surf(jar, -88, -340, 176, 222, GLASSP, { hatch: false, alpha: .35, line: false, specA: .9 });
    X.beginPath(); jar(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    line([-58, -140, -74, -320], 7, 'rgba(255,255,255,.75)');
    X.lineWidth = 12 + LW * 2; X.strokeStyle = INK; X.beginPath(); X.moveTo(80, -300); X.quadraticCurveTo(136, -280, 92, -170); X.stroke(); X.lineWidth = 12; X.strokeStyle = '#d6e8f0'; X.stroke();
    surf(rr(-96, -368, 192, 32, 10), -96, -368, 192, 32, ['#6a6e76', '#33363c', '#141518'], { hatch: false, specA: .4 });
    surf(rr(-22, -390, 44, 24, 6), -22, -390, 44, 24, ['#6a6e76', '#33363c', '#141518'], { hatch: false, spec: false, lw: .7 });
    if (sp > 0) { X.save(); X.globalAlpha = .7 * sp; X.strokeStyle = '#c3cad2'; X.lineWidth = 6; X.beginPath(); X.ellipse(0, -132, 50, 9, 0, 0, TAU); X.stroke(); X.restore(); for (let k = 0; k < 3; k++) { const yy = -250 + k * 50; line([110 + 10 * Math.sin(t * 40 + k), yy, 150 + 10 * Math.sin(t * 40 + k), yy - 10], 5, INK, sp); line([-110 - 10 * Math.sin(t * 40 + k), yy, -150 - 10 * Math.sin(t * 40 + k), yy - 10], 5, INK, sp); } }
    X.restore();
  }
  function lupa(x, y, r, inner, rot = .75) {
    X.save(); X.translate(x, y); X.rotate(rot);
    surf(rr(r * .92, -18, r * 1.6, 36, 16), r * .92, -18, r * 1.6, 36, ['#c98a56', '#8a5530', '#4e2c12'], { hatch: false, specA: .6 });
    surf(rr(r * .84, -22, 34, 44, 7), r * .84, -22, 34, 44, BRASS, { hatch: false, lw: .7 });
    X.restore();
    X.save(); X.beginPath(); X.arc(x, y, r, 0, TAU); X.clip(); X.fillStyle = '#f7f2e6'; X.fillRect(x - r, y - r, 2 * r, 2 * r);
    X.save(); inner(); X.restore();
    const g = X.createRadialGradient(x - r * .4, y - r * .4, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(160,200,220,.25)'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r);
    X.restore();
    X.beginPath(); X.arc(x, y, r, 0, TAU); X.lineWidth = 18 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 18; const bg = X.createLinearGradient(x - r, y - r, x + r, y + r); bg.addColorStop(0, '#fff1b8'); bg.addColorStop(.5, '#e3b44c'); bg.addColorStop(1, '#94681a'); X.strokeStyle = bg; X.stroke();
    X.lineWidth = 6; X.strokeStyle = 'rgba(255,255,255,.85)'; X.beginPath(); X.arc(x, y, r * .78, Math.PI * 1.1, Math.PI * 1.45); X.stroke();
  }
  function egg(x, y, s, rot = 0, crack = 0) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    surf(() => X.ellipse(0, 0, 40, 52, 0, 0, TAU), -40, -52, 80, 104, ['#fff3e4', '#f1d2ae', '#b88a5c'], { specA: .8 });
    if (crack > 0) { const pts = []; for (let k = 0; k <= 8; k++) pts.push(-40 + k * 10, (k % 2 ? -8 : 8)); X.save(); X.beginPath(); X.rect(-40, -60, 80 * crack, 120); X.clip(); line(pts, 4, INK); X.restore(); }
    X.restore();
  }
  // tigela de porcelana com faixa sálvia e bolinhas douradas
  function bowlP(cx, rc, rx, ry, dep, inside) {
    const by = rc + dep;
    shadow(cx, by + 4, rx * .8, 20, .42);
    X.save(); X.beginPath(); X.ellipse(cx, rc, rx, ry, 0, Math.PI, TAU); X.lineWidth = 18 + LW * 1.6; X.strokeStyle = INK; X.stroke(); X.lineWidth = 18; X.strokeStyle = '#f6f3ec'; X.stroke(); X.restore();
    X.save(); X.beginPath(); X.ellipse(cx, rc, rx - 9, ry - 7, 0, 0, TAU); X.clip();
    const g = X.createLinearGradient(0, rc - ry, 0, rc + ry); g.addColorStop(0, '#c9c2b4'); g.addColorStop(.45, '#f2efe8'); g.addColorStop(1, '#ffffff'); X.fillStyle = g; X.fillRect(cx - rx, rc - ry, rx * 2, ry * 2);
    if (inside) inside();
    X.restore();
    const body = () => { X.moveTo(cx - rx, rc); X.bezierCurveTo(cx - rx, rc + dep * .72, cx - rx * .62, by, cx - rx * .4, by); X.lineTo(cx + rx * .4, by); X.bezierCurveTo(cx + rx * .62, by, cx + rx, rc + dep * .72, cx + rx, rc); X.ellipse(cx, rc, rx, ry, 0, 0, Math.PI, false); X.closePath(); };
    surf(body, cx - rx, rc, rx * 2, dep, PORC, { specA: .5 });
    X.save(); X.beginPath(); body(); X.clip();
    X.lineWidth = 26; X.strokeStyle = '#a9bf9c'; X.beginPath(); X.ellipse(cx, rc + dep * .38, rx * .97, ry * 1.1, 0, 0, Math.PI); X.stroke();
    X.lineWidth = 5; X.strokeStyle = '#4f6a47'; X.beginPath(); X.ellipse(cx, rc + dep * .38 + 22, rx * .93, ry * 1.1, 0, 0, Math.PI); X.stroke();
    for (let k = 0; k < 13; k++) { const a = Math.PI * (k + .5) / 13, px = cx + Math.cos(a) * rx * .97, py = rc + dep * .38 + Math.sin(a) * ry * 1.1; X.fillStyle = '#e8b947'; X.beginPath(); X.arc(px, py, 5, 0, TAU); X.fill(); }
    X.fillStyle = 'rgba(255,255,255,.45)'; X.beginPath(); X.ellipse(cx - rx * .55, rc + dep * .44, 24, dep * .28, .2, 0, TAU); X.fill();
    X.restore();
    X.save(); X.lineWidth = 18 + LW * 1.6; X.strokeStyle = INK; X.beginPath(); X.ellipse(cx, rc, rx, ry, 0, 0, Math.PI); X.stroke(); X.lineWidth = 18; X.strokeStyle = '#fffdf8'; X.stroke(); X.lineWidth = 4; X.strokeStyle = 'rgba(216,169,58,.9)'; X.beginPath(); X.ellipse(cx, rc + 5, rx - 6, ry - 4, 0, Math.PI * .1, Math.PI * .9); X.stroke(); X.restore();
  }
  // lata de leite condensado genérica (sem marca)
  function lata(x, y, rot, s, o = {}) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    const w = 75, h = 92, ky = .3;
    X.save(); X.translate(0, h);
    const body = frust(w, w, 2 * h, ky);
    X.beginPath(); body(); X.fillStyle = metalH(-w, w); X.fill();
    X.save(); X.beginPath(); body(); X.clip();
    X.fillStyle = '#fbf3df'; X.fillRect(-w, -2 * h + 26, 2 * w, 2 * h - 48);
    X.fillStyle = '#86a07a'; X.fillRect(-w, -2 * h + 26, 2 * w, 16); X.fillRect(-w, -26, 2 * w, 12);
    const sg = X.createLinearGradient(-w, 0, w, 0); sg.addColorStop(0, 'rgba(255,255,255,.35)'); sg.addColorStop(.3, 'rgba(255,255,255,0)'); sg.addColorStop(1, 'rgba(40,30,20,.3)'); X.fillStyle = sg; X.fillRect(-w, -2 * h, 2 * w, 2 * h + 30);
    for (const yy of [-2 * h + 10, -10]) { X.strokeStyle = 'rgba(60,70,80,.45)'; X.lineWidth = 2; X.beginPath(); X.ellipse(0, yy, w, w * ky, 0, .1, Math.PI - .1); X.stroke(); }
    X.restore();
    X.beginPath(); body(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    txt('LEITE', 0, -h - 22, 34, { fill: '#4f6a47', maxW: 130 }); txt('CONDENSADO', 0, -h + 12, 21, { fill: '#4f6a47', maxW: 136 });
    X.restore();
    const op = o.open || 0;
    surf(ell(0, -h, w, w * ky), -w, -h - w * ky, 2 * w, 2 * w * ky, ALU, { hatch: false, spec: false, rim: false, lw: .9 });
    if (op > 0) {
      const fc = o.milk > 0 ? mix('#f7f0dc', '#ffffff', o.milk) : '#f3e2b0', lv = o.fill === undefined ? 1 : o.fill;
      surf(ell(0, -h, w - 9, (w - 9) * ky), -w + 9, -h - (w - 9) * ky, 2 * w - 18, 2 * (w - 9) * ky, DARKG, { hatch: false, spec: false, rim: false, lw: .5 });
      if (lv > 0) surf(ell(0, -h + 6 * (1 - lv), (w - 10) * (.4 + .6 * lv), (w - 10) * ky * (.4 + .6 * lv)), -w, -h - 20, 2 * w, 40, [mix(fc, '#ffffff', .5), fc, mix(fc, '#b09060', .3)], { hatch: false, rim: false, lw: .4, specA: .8 });
      if (op < 1) { X.save(); X.translate(w - 6, -h); X.rotate(-2.2 * E.o(op)); surf(ell(-w + 6, 0, w - 4, (w - 4) * ky), -2 * w, -w * ky, 2 * w, 2 * w * ky, ALU, { hatch: false, lw: .8, specA: .8 }); X.restore(); }
    } else { X.lineWidth = 3; X.strokeStyle = 'rgba(60,70,80,.5)'; X.beginPath(); X.ellipse(0, -h, w * .75, w * .75 * ky, 0, 0, TAU); X.stroke(); surf(rr(-18, -h - 6, 36, 12, 6), -18, -h - 6, 36, 12, STEEL, { hatch: false, spec: false, rim: false, lw: .5 }); }
    X.restore();
  }
  function stream(pts, w, col, a = 1, t = TT) {
    if (a <= 0) return;
    X.save(); X.globalAlpha *= a; X.lineCap = 'round'; X.lineJoin = 'round';
    const path = () => { X.beginPath(); X.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) X.lineTo(pts[i] + Math.sin(t * 9 + i) * 2, pts[i + 1]); };
    path(); X.lineWidth = w + LW * 1.6; X.strokeStyle = INK; X.stroke();
    path(); X.lineWidth = w; X.strokeStyle = col; X.stroke();
    X.translate(-w * .22, 0); path(); X.lineWidth = Math.max(2, w * .22); X.strokeStyle = 'rgba(255,255,255,.75)'; X.stroke();
    X.restore();
  }
  function fall(x0, y0, x1, y1, n = 8) { const pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push(lerp(x0, x1, u * u), lerp(y0, y1, u)); } return pts; }
  // fouet: ponta em (0,0), cabo pra cima
  function whisk(tx, ty, ang, s, spin) {
    X.save(); X.translate(tx, ty); X.rotate(ang); X.scale(s, s);
    surf(rr(-17, -560, 34, 290, 17), -17, -560, 34, 290, ['#e6f0e0', '#a9bf9c', '#5f7a55'], { hatch: false, specA: .7 });
    surf(rr(-14, -290, 28, 46, 6), -14, -290, 28, 46, STEEL, { hatch: false, lw: .8 });
    surf(ell(0, -572, 16, 16), -16, -588, 32, 32, STEEL, { hatch: false, lw: .7 });
    const n = 7;
    for (const pass of [0, 1]) for (let k = 0; k < n; k++) {
      const ph = spin + k * Math.PI / n, off = 92 * Math.cos(ph), front = Math.sin(ph) > 0;
      if ((pass === 1) !== front) continue;
      X.beginPath(); X.moveTo(off * .1, -246); X.bezierCurveTo(off * 1.05, -190, off * 1.2, -40, 0, 6);
      X.lineWidth = 5 + LW * 1.4; X.strokeStyle = INK; X.stroke(); X.lineWidth = 5; X.strokeStyle = front ? '#f4f6f8' : '#9aa3ad'; X.stroke();
    }
    X.restore();
  }
  function sieve(x, y, s, t, pool, bub) {
    X.save(); X.translate(x, y); X.scale(s, s);
    surf(rr(-470, -34, 290, 22, 11), -470, -34, 290, 22, STEEL, { hatch: false, specA: .8 });
    X.lineWidth = 8 + LW * 2; X.strokeStyle = INK; X.beginPath(); X.ellipse(-480, -24, 26, 16, 0, 0, TAU); X.stroke(); X.lineWidth = 8; X.strokeStyle = '#c3cad2'; X.stroke();
    surf(poly([190, -6, 234, -12, 236, 2, 190, 8]), 190, -12, 46, 20, STEEL, { hatch: false, spec: false, lw: .7 });
    const dome = () => { X.moveTo(-196, 0); X.bezierCurveTo(-190, 120, -80, 150, 0, 150); X.bezierCurveTo(80, 150, 190, 120, 196, 0); X.ellipse(0, 0, 196, 60, 0, 0, Math.PI, false); X.closePath(); };
    X.save(); X.beginPath(); X.ellipse(0, 0, 186, 54, 0, 0, TAU); X.clip(); X.fillStyle = 'rgba(80,90,100,.45)'; X.fillRect(-200, -60, 400, 120);
    if (pool > 0) { surf(ell(0, 8, 168 * pool, 44 * pool), -168, -36, 336, 88, ['#fff6d6', '#f6dc96', '#d8b060'], { hatch: false, rim: false, lw: .6, specA: .8 });
      const nb = Math.floor(22 * bub); for (let k = 0; k < nb; k++) { const a = rnd(k * 2.3) * TAU, d = .25 + rnd(k * 4.7) * .7, bx = Math.cos(a) * 150 * d, byy = 8 + Math.sin(a) * 38 * d, r = 6 + rnd(k) * 9; X.fillStyle = 'rgba(255,255,250,.95)'; X.beginPath(); X.arc(bx, byy, r, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(150,120,60,.7)'; X.stroke(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(bx - r * .35, byy - r * .35, r * .3, 0, TAU); X.fill(); } }
    X.restore();
    X.save(); X.beginPath(); dome(); X.clip(); X.fillStyle = 'rgba(200,206,214,.55)'; X.fillRect(-200, 0, 400, 160);
    if (pool > 0) { X.fillStyle = 'rgba(246,220,150,.55)'; X.fillRect(-200, 0, 400, 160); }
    X.strokeStyle = 'rgba(60,70,80,.55)'; X.lineWidth = 1.5; X.beginPath(); for (let k = -200; k <= 200; k += 9) { X.moveTo(k, 0); X.lineTo(k, 160); } for (let k = 0; k <= 160; k += 9) { X.moveTo(-200, k); X.lineTo(200, k); } X.stroke();
    X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(-90, 60, 50, 22, -.3, 0, TAU); X.fill();
    X.restore();
    X.beginPath(); dome(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    X.beginPath(); X.ellipse(0, 0, 196, 60, 0, 0, TAU); X.lineWidth = 12 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 12; X.strokeStyle = '#e1e6eb'; X.stroke(); X.lineWidth = 3; X.strokeStyle = '#ffffff'; X.beginPath(); X.ellipse(0, -3, 196, 60, 0, Math.PI * 1.1, Math.PI * 1.5); X.stroke();
    X.restore();
  }
  // jarra de porcelana (bico à esquerda, alça à direita); base em (0,0)
  function pitcher(x, by, s, rot, lvl) {
    X.save(); X.translate(x, by); X.rotate(rot); X.scale(s, s);
    if (!rot) shadow(0, 0, 150, 18, .35);
    X.lineWidth = 22 + LW * 2; X.strokeStyle = INK; X.lineCap = 'round'; X.beginPath(); X.moveTo(110, -250); X.bezierCurveTo(215, -250, 215, -90, 128, -70); X.stroke(); X.lineWidth = 22; X.strokeStyle = '#f2efe8'; X.stroke();
    const bd = () => { X.moveTo(-118, -300); X.bezierCurveTo(-100, -240, -150, -170, -145, -100); X.bezierCurveTo(-140, -40, -110, 0, -90, 0); X.lineTo(90, 0); X.bezierCurveTo(110, 0, 140, -40, 145, -100); X.bezierCurveTo(150, -170, 100, -240, 118, -300); X.ellipse(0, -300, 118, 34, 0, 0, Math.PI, false); X.closePath(); };
    surf(bd, -150, -300, 300, 300, PORC, { specA: .6 });
    X.save(); X.beginPath(); bd(); X.clip(); X.lineWidth = 30; X.strokeStyle = '#a9bf9c'; X.beginPath(); X.ellipse(0, -135, 150, 34, 0, 0, Math.PI); X.stroke(); X.lineWidth = 5; X.strokeStyle = '#4f6a47'; X.beginPath(); X.ellipse(0, -110, 150, 34, 0, 0, Math.PI); X.stroke();
    for (let k = 0; k < 9; k++) { X.fillStyle = '#e8b947'; X.beginPath(); X.arc(-120 + k * 30, -98 + Math.sin(k / 8 * Math.PI) * 30, 4.5, 0, TAU); X.fill(); } X.restore();
    surf(poly([-118, -300, -176, -326, -150, -296, -112, -284]), -176, -326, 70, 42, PORC, { hatch: false, spec: false, lw: .8 });
    X.save(); X.beginPath(); X.ellipse(0, -300, 110, 30, 0, 0, TAU); X.clip(); X.fillStyle = '#8a8478'; X.fillRect(-120, -340, 240, 80);
    if (lvl > 0) { surf(ell(0, -300 + 40 * (1 - lvl), 104, 26), -104, -330, 208, 60, ['#fff6d6', '#f6dc96', '#d8b060'], { hatch: false, rim: false, line: false, specA: .7 }); }
    X.restore();
    X.beginPath(); X.ellipse(0, -300, 118, 34, 0, 0, TAU); X.lineWidth = 10 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 10; X.strokeStyle = '#fffdf8'; X.stroke();
    X.restore();
  }

  const rotPt = (x, y, rot, s, px, py) => [x + (px * Math.cos(rot) - py * Math.sin(rot)) * s, y + (px * Math.sin(rot) + py * Math.cos(rot)) * s];
  function archWindow(x, y, w, h, t) {
    shadow(x + w / 2, y + h + 30, w * .6, 10, .25);
    const arch = (ix, iy, iw, ih) => () => { X.moveTo(ix, iy + ih); X.lineTo(ix, iy + iw / 2); X.arc(ix + iw / 2, iy + iw / 2, iw / 2, Math.PI, 0); X.lineTo(ix + iw, iy + ih); X.closePath(); };
    surf(arch(x - 18, y - 18, w + 36, h + 36), x - 18, y - 18, w + 36, h + 36, CREAM, { spec: false });
    X.save(); X.beginPath(); arch(x, y, w, h)(); X.clip();
    const g = X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#f2a25e'); g.addColorStop(.55, '#ffd58e'); g.addColorStop(1, '#ffeec4'); X.fillStyle = g; X.fillRect(x, y, w, h);
    glow(x + w * .62, y + h * .7, 150, '255,236,170', .95); surf(ell(x + w * .62, y + h * .7, 34, 34), x + w * .62 - 34, y + h * .7 - 34, 68, 68, GOLD, { hatch: false, lw: .5, rim: false });
    for (let k = 0; k < 2; k++) { const cx = x + ((t * 10 + k * 150) % (w + 140)) - 70, cy = y + 70 + k * 55; X.fillStyle = 'rgba(255,236,220,.85)'; X.beginPath(); X.ellipse(cx, cy, 42, 11, 0, 0, TAU); X.ellipse(cx + 22, cy - 8, 22, 11, 0, 0, TAU); X.fill(); }
    X.fillStyle = '#7d9671'; X.beginPath(); X.moveTo(x, y + h); for (let k = 0; k <= 8; k++) X.lineTo(x + k * w / 8, y + h - 40 - (k % 3) * 18 - (k % 2) * 10); X.lineTo(x + w, y + h); X.closePath(); X.fill();
    X.fillStyle = '#c98a5a'; for (let k = 0; k < 3; k++) X.fillRect(x + 30 + k * 80, y + h - 70 - k * 8, 34, 50);
    X.restore();
    line([x + w / 2, y + 10, x + w / 2, y + h], 9, '#fffaf0'); line([x, y + h * .58, x + w, y + h * .58], 9, '#fffaf0');
    X.beginPath(); arch(x, y, w, h)(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    surf(rr(x - 34, y + h + 12, w + 68, 20, 6), x - 34, y + h + 12, w + 68, 20, CREAM, { hatch: false, spec: false });
  }
  function frameBot(x, y, w, h, t) {
    shadow(x + w / 2, y + h + 18, w * .5, 8, .22);
    surf(rr(x - 14, y - 14, w + 28, h + 28, 4), x - 14, y - 14, w + 28, h + 28, BRASS, { hatch: false, specA: .5 });
    surf(rr(x, y, w, h, 2), x, y, w, h, CREAM, { hatch: false, spec: false, rim: false, lw: .7 });
    X.save(); X.translate(x + w / 2, y + h - 18); X.rotate(Math.sin(t * .8) * .015);
    line([0, 0, 0, -h * .7], 4, '#4f6a47');
    for (let k = 0; k < 6; k++) { const yy = -20 - k * (h * .1), d = k % 2 ? 1 : -1; X.save(); X.translate(0, yy); X.rotate(d * .9); surf(ell(d * 22, 0, 24, 9), d * 22 - 24, -9, 48, 18, SAGED, { hatch: false, rim: false, lw: .5 }); line([d * 2, 0, d * 40, 0], 1.5, 'rgba(230,245,220,.9)'); X.restore(); }
    X.restore();
  }
  function wallPlates(x, y, t) {
    [[0, 56], [130, 74], [270, 56]].forEach(([dx, r], k) => {
      const cx = x + dx, cy = y + (k === 1 ? 0 : 26);
      shadow(cx + 6, cy + 10, r, r, .25);
      surf(ell(cx, cy, r, r), cx - r, cy - r, 2 * r, 2 * r, PORC, { hatch: false, specA: .5 });
      X.save(); X.lineWidth = 4; X.strokeStyle = COB; X.beginPath(); X.arc(cx, cy, r * .82, 0, TAU); X.stroke(); X.fillStyle = COB;
      for (let j = 0; j < 8; j++) { const a = j / 8 * TAU + k; X.beginPath(); X.ellipse(cx + Math.cos(a) * r * .5, cy + Math.sin(a) * r * .5, r * .14, r * .06, a, 0, TAU); X.fill(); }
      X.beginPath(); X.arc(cx, cy, r * .16, 0, TAU); X.fill(); X.restore();
      const gu = (t * .35 + k * .3) % 1; if (gu < .2) sparkle(cx - r * .4, cy - r * .4, .45, Math.sin(gu / .2 * Math.PI));
    });
  }
  function shelfJars(x, y, t) {
    surf(rr(x, y, 320, 18, 5), x, y, 320, 18, CREAM, { spec: false, hatch: false }); shadow(x + 160, y + 26, 160, 8, .22);
    [[40, 70, 'AÇÚCAR'], [130, 92, 'FARINHA'], [230, 62, 'CAFÉ']].forEach(([dx, h, l], k) => {
      const jx = x + dx - 34, jy = y - h;
      surf(rr(jx, jy, 68, h, 12), jx, jy, 68, h, PORC, { hatch: false, specA: .6, lw: .8 });
      X.save(); X.beginPath(); X.roundRect(jx, jy, 68, h, 12); X.clip(); X.fillStyle = COB; X.fillRect(jx, jy + h * .62, 68, 5); for (let j = 0; j < 4; j++) { X.beginPath(); X.arc(jx + 10 + j * 16, jy + h * .45, 4, 0, TAU); X.fill(); } X.restore();
      surf(ell(jx + 34, jy, 34, 9), jx, jy - 9, 68, 18, PORC, { hatch: false, spec: false, lw: .6 }); surf(ell(jx + 34, jy - 10, 9, 7), jx + 25, jy - 17, 18, 14, GOLD, { hatch: false, lw: .5, rim: false });
      txt(l, jx + 34, jy + h * .25, 11, { fill: COB, maxW: 58 });
    });
  }
  function flowerVase(x, y, t) {
    for (let k = 0; k < 5; k++) { const a = -.6 + k * .3 + Math.sin(t * 1.3 + k) * .03, L = 120 + (k % 2) * 40, fx = x + Math.sin(a) * L, fy = y - 100 - Math.cos(a) * L; line([x, y - 100, fx, fy], 7, INK); line([x, y - 100, fx, fy], 4, '#5f7a55');
      for (let j = 0; j < 7; j++) { const pa = j / 7 * TAU + k; surf(ell(fx + Math.cos(pa) * 13, fy + Math.sin(pa) * 13, 13, 13), fx + Math.cos(pa) * 13 - 13, fy + Math.sin(pa) * 13 - 13, 26, 26, ['#ffffff', '#f6f2ea', '#d6cfc2'], { hatch: false, rim: false, spec: false, lw: .45 }); }
      surf(ell(fx, fy, 7, 7), fx - 7, fy - 7, 14, 14, GOLD, { hatch: false, rim: false, lw: .45 }); }
    shadow(x, y, 50, 8, .3);
    surf(() => { X.moveTo(x - 24, y - 104); X.quadraticCurveTo(x - 60, y - 50, x - 38, y); X.lineTo(x + 38, y); X.quadraticCurveTo(x + 60, y - 50, x + 24, y - 104); X.closePath(); }, x - 60, y - 104, 120, 104, PORC, { specA: .6 });
    X.save(); X.fillStyle = COB; for (let k = 0; k < 4; k++) { X.beginPath(); X.arc(x - 24 + k * 16, y - 50 + (k % 2) * 8, 5, 0, TAU); X.fill(); } X.restore();
  }
  function cupSaucer(x, y, t) {
    shadow(x, y + 4, 80, 10, .3);
    surf(ell(x, y, 80, 18), x - 80, y - 18, 160, 36, PORC, { hatch: false, specA: .5 });
    X.save(); X.translate(x, y - 8); X.scale(.6, .6); teacup(0, -50, 0, 1, 0); X.restore();
    surf(ell(x, y - 70, 50, 10), x - 50, y - 80, 100, 20, ['#a0663a', '#6a3e1c', '#3a1e08'], { hatch: false, spec: false, rim: false, lw: .6 });
    steam(x, y - 84, 90, t, 2, .45, 18);
  }

  // ---------- 1. gancho (ZA) ----------
  function hookScene(t) {
    if (t > 3.9 || !vis(ZA - 100, 0, ZA + 1180, 1920)) return;
    X.save(); X.translate(ZA, 0);
    teapot(150, 1066, .85, t); milkBottle(905, 1072, .72);
    const mv = E.io(p(t, 2.12, .38)), px = lerp(540, 320, mv), sc = lerp(1.12, .8, mv) * (1 + .22 * (1 - E.back(p(t, 0, .32))));
    const bob = 1 + .03 * bump(t, T.pudim - .03, .3) + .03 * bump(t, T.cheio - .03, .3) + .05 * bump(t, T.furinho - .03, .3);
    plateP(px, 1068, 350 * sc, 92 * sc);
    pudimD(px, 1064, sc * bob, { ugly: 1, pool: .35, shadow: false, sy: 1 - .08 * bump(t, .1, .25) });
    for (let k = 0; k < 8; k++) { const u = p(t, 0, .5); if (u >= 1) break; const a = Math.PI + k / 7 * Math.PI; sparkle(px + Math.cos(a) * (300 + 120 * u), 1064 + Math.sin(a) * (60 + 140 * u) - 100, .6 * (1 - u)); }
    ring(t, px, 960, -.05, 200, 520, '#ffffff', .5);
    const fo = 1 - p(t, 2.05, .15);
    if (fo > 0) [[-120, -60], [70, -110], [160, -40], [-30, -20], [-170, -125], [20, -150]].forEach(([dx, dy], k) => { const u = E.back(p(t, T.furinho - .03 + k * .05, .3)); if (u <= 0) return; X.save(); X.globalAlpha = fo; X.lineWidth = 7; X.strokeStyle = RED; X.beginPath(); X.arc(px + dx * sc, 1064 + dy * sc, 24 * u, 0, TAU); X.stroke(); X.restore(); });
    // lupa passando pelos furinhos
    const la = p(t, T.cheio - .15, .3), lo = p(t, 2.02, .22);
    if (la > 0 && lo < 1) {
      const lx = lerp(250, 800, E.io(p(t, T.cheio - .1, 1.0))) + 700 * E.i(lo), ly = 950 + Math.sin(t * 4) * 12 + 300 * (1 - E.o(la));
      lupa(lx, ly, 110, () => { X.translate(lx, ly); X.scale(1.9, 1.9); X.translate(-lx, -ly); pudimD(px, 1064, sc * bob, { ugly: 1, pool: .35, shadow: false }); });
    }
    // liquidificador pequeno batendo forte
    const ba = E.back(p(t, 2.26, .35));
    if (ba > 0) {
      const sp = p(t, T.bater - .06, .12), foam = E.o(p(t, T.bater, .5));
      blender(790, 1066, .9 * ba, sp, t, foam);
      for (let k = 0; k < 16; k++) { const u = p(t, 2.66 + k * .04, .6); if (u <= 0 || u >= 1) continue; const [bx, byy] = arcP(E.io(u), 790, 760, px - 160 + rnd(k) * 320, 900 + rnd(k * 3) * 120, 140); const r = 8 + rnd(k * 2) * 12; X.save(); X.globalAlpha = 1 - E.i(u); X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.arc(bx, byy, r, 0, TAU); X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(bx - r * .35, byy - r * .35, r * .3, 0, TAU); X.fill(); X.restore(); }
      const xs = p(t, T.demais - .14, .14);
      if (xs > 0) { bigX(790, 900, lerp(1.4, .9, E.o(xs)), xs, 150, 190); ring(t, 790, 900, T.demais, 120, 330, RED, .5); }
    }
    X.restore();
  }

  // ---------- 2. calda no fogo (ZB) ----------
  function cooktop(t, on) {
    shadow(540, CT + 104, 420, 10, .3);
    surf(poly([170, CT + 14, 910, CT + 14, 950, CT + 104, 130, CT + 104]), 130, CT + 14, 820, 90, DARKG, { hatch: false, specA: .2 });
    X.save(); X.beginPath(); poly([170, CT + 14, 910, CT + 14, 950, CT + 104, 130, CT + 104])(); X.clip(); X.globalAlpha = .25; line([200, CT + 100, 330, CT + 18], 18, '#ffffff'); line([360, CT + 100, 420, CT + 18], 8, '#ffffff'); X.restore();
    [[220, 0], [860, 1]].forEach(([kx, k]) => { surf(ell(kx, CT + 64, 30, 16), kx - 30, CT + 48, 60, 32, INOX, { hatch: false, lw: .8, specA: .9 }); X.save(); X.translate(kx, CT + 62); X.rotate(k === 0 ? -1.4 + 1.4 * on : -1.4); line([0, 0, 0, -12], 5, INK); X.restore(); glow(kx, CT + 92, 16, '255,120,40', .9 * (k === 0 ? on : 0)); });
  }
  function caldaScene(t) {
    if (t < 2.9 || t > 9.9 || !vis(ZB - 100, 0, ZB + 1180, 1920)) return;
    X.save(); X.translate(ZB, 0);
    archWindow(80, 340, 250, 300, t);
    teapot(930, 1060, .7, t);
    const fa = E.o(p(t, T.fogo - .04, .25)) * (1 - p(t, T.espalha + .1, .3));
    cooktop(t, fa);
    const ra = E.o(p(t, T.caramelo - .05, .3)) * (1 - p(t, T.espalha, .3));
    rays(540, 860, 300, 440, 20, t * .4, ra * .7); glow(540, 860, 420, '255,190,90', ra * .5);
    const sp = p(t, T.espalha - .05, 1.3), lift = 80 * E.o(p(t, T.espalha - .12, .3)) * (1 - E.io(p(t, 9.0, .3)));
    const rot = .22 * Math.sin((t - T.espalha) * 7) * Math.sin(Math.PI * cl(sp));
    const sugarIn = E.o(p(t, T.acucar + .05, .5)), mound = E.o(p(t, T.acucar + .05, .6)), melt = E.io(p(t, T.fogo + .15, T.dourado - T.fogo - .15)) + .12 * bump(t, T.dourado - .03, .4);
    const fb = 1 + .05 * bump(t, T.forma - .03, .3);
    formaD(540, 1000 - lift, 1.1 * fb, { rot, ky: .62, level: .3 * sugarIn, mound, kind: 'sugar', melt, coat: E.io(cl(sp * 1.1)), slosh: -rot * 2.4, glow: 0, bub: 1 - cl(sp * 2) });
    if (lift > 1) shadow(540, 1060, 260, 30, .2);
    flames(540, 1000, 215, 134, fa, t);
    if (t > T.fogo - .05 && t < T.fogo + .4) for (let k = 0; k < 6; k++) { const u = p(t, T.fogo - .05 + k * .03, .3); if (u > 0 && u < 1) sparkle(400 + k * 55, 1080 - 60 * u, .4 * Math.sin(u * Math.PI)); }
    // brilho dourado
    if (t > T.dourado - .05 && t < T.espalha + .6) for (let k = 0; k < 7; k++) { const u = (t * .9 + k / 7) % 1; sparkle(400 + k * 46, 830 - 30 * u + (k % 2) * 30, .55 * Math.sin(u * Math.PI)); }
    // xícara de açúcar
    const ca = E.back(p(t, T.xicara - .06, .4)) * (1 - E.i(p(t, T.forma + .35, .3)));
    if (ca > 0) {
      const tilt = -1.9 * E.io(p(t, T.acucar - .1, .3)), cx = 770, cy = 520 - 20 * (1 - ca), s = 1.2 * ca;
      teacup(cx, cy, tilt, s, 1 - p(t, T.acucar + .15, .5));
      const st = p(t, T.acucar + .05, .01) * (1 - p(t, T.forma + .2, .2));
      if (st > 0) { const [lx, ly] = rotPt(cx, cy, tilt, s, -80, -54); const ty = 1000 - 51 * 1.1 - 80 * 1.1 * mound; stream(fall(lx, ly, 705, ty, 8), 18, '#ffffff', st); for (let k = 0; k < 30; k++) { const u = (t * 2.6 + k / 30) % 1, gx = lerp(lx, 705, u * u) + Math.sin(k * 2.3) * 16, gy = lerp(ly, ty, u); X.save(); X.globalAlpha = st; X.fillStyle = k % 4 ? '#ffffff' : '#c9c4ba'; X.fillRect(gx - 3, gy - 3, 6, 6); X.strokeStyle = 'rgba(30,22,18,.5)'; X.lineWidth = 1; X.strokeRect(gx - 3, gy - 3, 6, 6); X.restore(); } }
      const pa = E.back(p(t, T.xicara - .04, .35)) * (1 - E.i(p(t, T.fogo - .1, .25)));
      if (pa > 0) pill(330, 700, '1 xícara de açúcar', 46, REDP, '#ffffff', pa, -.03);
    }
    ring(t, 540, 880, T.forma, 120, 360, '#ffffff', .6);
    // setas circulares em 'laterais'
    const la = E.o(p(t, T.laterais - .05, .3)) * (1 - p(t, 9.15, .2));
    if (la > 0) {
      X.save(); X.globalAlpha = la; X.translate(540, 1000 - lift - 187); X.scale(1, .62);
      for (let k = 0; k < 2; k++) { const a0 = t * 3 + k * Math.PI; X.lineWidth = 16; X.strokeStyle = INK; X.beginPath(); X.arc(0, 0, 330, a0, a0 + 1.6); X.stroke(); X.lineWidth = 9; X.strokeStyle = '#ffffff'; X.stroke();
        const ex = Math.cos(a0 + 1.6) * 330, ey = Math.sin(a0 + 1.6) * 330, d = a0 + 1.6 + Math.PI / 2; X.fillStyle = '#ffffff'; X.strokeStyle = INK; X.lineWidth = 4; X.beginPath(); X.moveTo(ex + Math.cos(d) * 30, ey + Math.sin(d) * 30); X.lineTo(ex + Math.cos(d + 2.3) * 26, ey + Math.sin(d + 2.3) * 26); X.lineTo(ex + Math.cos(d - 2.3) * 26, ey + Math.sin(d - 2.3) * 26); X.closePath(); X.fill(); X.stroke(); }
      X.restore();
      pill(540, 560, 'pelas laterais', 42, ['#ffe0a8', '#e8962e', '#9a5208'], '#ffffff', E.back(p(t, T.laterais - .05, .35)) * (1 - p(t, 9.15, .2)), .02);
    }
    X.restore();
  }

  // ---------- 3–4. tigela: lata, leite, ovos, fouet, liquidificador (ZC) ----------
  const BX = 470, BR = 880, BRX = 300, BRY = 82, BDEP = 200;
  const EGGT = () => [T.tres, T.ovos, T.ovos + .2];
  function bowlIn(t) {
    const cond = E.o(p(t, T.leite1 + .06, 1.0)), mk = E.o(p(t, T.leite2 + .08, .35)), m = E.io(p(t, T.mistura + .1, 1.2));
    if (cond <= 0) return;
    const rx = 120 + 130 * cond + 22 * mk, ry = rx * .27, cy = BR + 48 - 16 * cond - 8 * mk;
    let base = ['#fffaf0', '#f6e7bd', '#d8c28c'];
    base = mixP(base, ['#ffffff', '#fbf3de', '#dccfae'], mk * .6);
    base = mixP(base, ['#fff8d8', '#f8e09a', '#d9b25c'], m);
    surf(ell(BX, cy, rx, ry), BX - rx, cy - ry, 2 * rx, 2 * ry, base, { hatch: false, specA: .75, lw: .7 });
    if (mk > 0 && m < 1) { X.save(); X.globalAlpha = (1 - m) * mk; X.strokeStyle = '#ffffff'; X.lineWidth = 9; X.beginPath(); X.ellipse(BX + 20, cy + 4, rx * .45, ry * .45, 0, .4, 4.2); X.stroke(); X.restore(); }
    EGGT().forEach((tk, k) => { const yl = p(t, tk + .22, .01); if (yl <= 0 || m >= 1) return; const sq = 1 + .25 * bump(t, tk + .22, .25); X.save(); X.globalAlpha = 1 - m; const ex = BX - 90 + k * 90, ey = cy - 4 + (k % 2) * 10; X.fillStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.ellipse(ex, ey + 2, 54, 18, 0, 0, TAU); X.fill(); surf(ell(ex, ey, 30 * sq, 17 / sq), ex - 30, ey - 17, 60, 34, YOLK, { hatch: false, specA: .9, lw: .7 }); X.restore(); });
    if (t > T.mistura && t < 16.7) { X.save(); X.globalAlpha = .45 * m; X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 5; X.lineCap = 'round'; for (let k = 0; k < 3; k++) { const a0 = (t - T.mistura) * 3.2 - .6 - k * .5; X.beginPath(); X.ellipse(BX, cy, rx * (.35 + k * .18), ry * (.35 + k * .18), 0, a0, a0 + 1.4); X.stroke(); } X.restore(); }
    if (m > .6) { X.fillStyle = `rgba(255,255,255,${.7 * (m - .6) / .4})`; X.beginPath(); X.ellipse(BX - rx * .4, cy - ry * .3, rx * .2, 5, -.1, 0, TAU); X.fill(); }
  }
  function checklist(t, a) {
    if (a <= 0) return; const x = 50, y = 350, w = 400, h = 270;
    X.save(); X.translate(x + w / 2, y + h / 2); X.rotate(-.025 + Math.sin(t * 1.1) * .005); X.scale(a, a); X.translate(-x - w / 2, -y - h / 2);
    X.fillStyle = 'rgba(40,50,30,.28)'; X.beginPath(); X.roundRect(x + 10, y + 12, w, h, 16); X.fill();
    surf(rr(x, y, w, h, 16), x, y, w, h, CREAM, { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(x, y, w, h, 16); X.clip(); for (let k = 0; k < 4; k++) line([x, y + 74 + k * 56, x + w, y + 74 + k * 56], 2, 'rgba(44,86,160,.25)'); line([x + 56, y, x + 56, y + h], 2, 'rgba(229,57,53,.35)'); X.restore();
    for (let k = 0; k < 5; k++) { const tx = x + 30 + k * 85; X.save(); X.globalAlpha = .9; tile(tx, y - 14, 26); X.restore(); }
    txt('Na tigela', x + w / 2, y + 40, 32, { fill: '#4f6a47' });
    const R = [['1 lata de leite condensado', T.condensado], ['1 lata de leite', T.leite2], ['3 ovos', T.ovos]];
    R.forEach(([s, tc], k) => {
      const yy = y + 102 + k * 56;
      X.lineWidth = 3; X.strokeStyle = INK; X.strokeRect(x + 20, yy - 14, 28, 28);
      txt(s, x + 66, yy + 1, 27, { align: 'left', w: 700, maxW: w - 84, fill: t > tc ? '#6a5a50' : INK });
      const c = p(t, tc - .02, .22); if (c > 0) { const pts = [x + 18, yy - 2]; const q = cl(c * 2), r2 = cl(c * 2 - 1); pts.push(lerp(x + 18, x + 32, q), lerp(yy - 2, yy + 14, q)); if (r2 > 0) pts.push(lerp(x + 32, x + 58, r2), lerp(yy + 14, yy - 26, r2)); line(pts, 10, INK); line(pts, 6.5, RED); }
    });
    X.restore();
  }
  function eggDish(x, y, n) {
    shadow(x, y + 6, 100, 12, .3);
    for (let k = 0; k < 3; k++) if (k >= 3 - n) egg(x - 40 + k * 40, y - 46 + (k % 2) * 6, .62, (k - 1) * .2);
    surf(() => { X.moveTo(x - 100, y - 40); X.quadraticCurveTo(x - 90, y + 6, x, y + 8); X.quadraticCurveTo(x + 90, y + 6, x + 100, y - 40); X.ellipse(x, y - 40, 100, 22, 0, 0, Math.PI, false); X.closePath(); }, x - 100, y - 40, 200, 48, PORC, { hatch: false, specA: .5 });
    X.save(); X.fillStyle = COB; for (let k = 0; k < 6; k++) { X.beginPath(); X.arc(x - 70 + k * 28, y - 14 + Math.sin(k / 5 * Math.PI) * 10, 4, 0, TAU); X.fill(); } X.restore();
  }
  function bowlScene(t) {
    if (t < 8.7 || t > 17.4 || !vis(ZC - 100, 0, ZC + 1180, 1920)) return;
    X.save(); X.translate(ZC, 0);
    checklist(t, E.back(p(t, T.agora - .12, .3)) * (1 - E.i(p(t, T.mistura - .2, .25))));
    // pratinho com 3 ovos
    const used = EGGT().reduce((a, tk) => a + (t > tk - .16 ? 1 : 0), 0), da = 1 - E.i(p(t, T.mistura - .2, .25));
    if (da > 0) { X.save(); X.translate(820, 1076); X.scale(da, da); eggDish(0, 0, 3 - used); X.restore(); }
    // liquidificador aparecendo de lado (atrás da tigela) e levando X
    const bla = E.o(p(t, T.sem - .06, .35)) * (1 - E.i(p(t, 16.3, .3)));
    if (bla > 0) { const bx = 735 + 420 * (1 - bla); X.save(); X.translate(bx, 990); X.rotate(.12 * (1 - bla)); blender(0, 0, .7, .5 * bump(t, T.bater2 - .05, .5), t, 1); X.restore();
      const xs = p(t, T.liquid - .04, .2); if (xs > 0) { X.save(); X.globalAlpha = 1 - p(t, 16.3, .1); bigX(bx, 830, lerp(1.3, .75, E.o(xs)), xs, 130, 160); X.restore(); ring(t, bx, 830, T.liquid, 90, 260, RED, .5); } }
    bowlP(BX, BR, BRX, BRY, BDEP, () => bowlIn(t));
    // lata de leite condensado
    const la = E.back(p(t, T.uma2 - .06, .4)), lout = E.i(p(t, 13.06, .2));
    if (la > 0 && lout < 1) {
      const t1 = E.io(p(t, T.leite1 - .12, .3)) * (1 - E.io(p(t, T.mesma - .14, .25))), t2 = E.io(p(t, 12.64, .2));
      const tilt = -2.15 * Math.max(t1, t2), cx = 720 - 30 * Math.max(t1, t2), cy = 640 - 20 * (1 - la), s = la * (1 - lout);
      const cfill = 1 - p(t, T.leite1 + .1, .85), mfill = E.o(p(t, T.medida + .02, .45)) * (1 - p(t, 12.86, .3));
      lata(cx, cy, tilt, s, { open: p(t, T.lata + .1, .3), milk: t > T.mesma - .1 ? 1 : 0, fill: t > T.mesma - .1 ? mfill : cfill });
      const [lx, ly] = rotPt(cx, cy, tilt, s, -62, -92);
      const s1 = p(t, T.leite1 + .08, .08) * (1 - p(t, T.condensado + .7, .12)); if (s1 > 0) stream(fall(lx, ly, lx - 14, BR + 28, 8), 30, '#f3e2b0', s1);
      const s2 = p(t, 12.84, .06) * (1 - p(t, 13.08, .06)); if (s2 > 0) stream(fall(lx, ly, lx - 10, BR + 26, 8), 18, '#fdfcf6', s2);
      if (t > T.lata + .1 && t < T.lata + .5) for (let k = 0; k < 5; k++) { const u = p(t, T.lata + .1, .35); sparkle(cx + Math.cos(k * 1.26) * 90 * u, cy - 100 + Math.sin(k * 1.26) * 40 * u, .5 * (1 - u)); }
    }
    // garrafa de leite enche a lata (mesma medida)
    const mb = E.back(p(t, T.mesma - .06, .35)) * (1 - E.i(p(t, T.leite2 - .22, .2)));
    if (mb > 0) {
      const tilt = -2.0 * E.io(p(t, T.medida - .06, .22)), bx = 920, by = 560;
      milkBottle(bx, by, .9 * mb, tilt, 1 - .4 * p(t, T.medida + .1, .4));
      const [lx, ly] = rotPt(bx, by, tilt, .9 * mb, 0, -205);
      const s3 = p(t, T.medida + .08, .05) * (1 - p(t, T.leite2 - .3, .06)); if (s3 > 0) stream(fall(lx, ly, 724, 560, 6), 14, '#fdfcf6', s3);
    }
    { const pa = E.back(p(t, T.mesma - .04, .35)) * (1 - E.i(p(t, T.tres - .2, .2))); if (pa > 0) pill(700, 420, '🥫 mesma medida', 40, ['#e6f0e0', '#86a07a', '#4f6a47'], '#ffffff', pa, -.03); }
    // três ovos: pulam do pratinho, quebram e a gema cai
    EGGT().forEach((tk, k) => {
      const j = p(t, tk - .16, .16), sp = E.o(p(t, tk + .02, .25)), out = p(t, tk + .32, .15);
      if (j <= 0 || out >= 1) return;
      const ex = 560 + (k - 1) * 70, ey = 650;
      X.save(); X.globalAlpha = 1 - out;
      if (sp <= 0) { const [ax, ay] = arcP(E.io(j), 780 + (k - 1) * 40, 1030, ex, ey, 160); egg(ax, ay, 1.15, Math.sin(t * 9) * .05, p(t, tk - .05, .08)); }
      else { [-1, 1].forEach(dd => { X.save(); X.translate(ex + dd * 70 * sp, ey - 24 * sp); X.rotate(dd * .8 * sp); X.beginPath(); X.rect(dd < 0 ? -60 : 0, -80, 60, 160); X.clip(); egg(0, 0, 1.15, 0, 0); X.restore(); });
        const yu = E.i(p(t, tk + .04, .18)); if (yu < 1) surf(ell(ex, lerp(ey, BR + 30, yu), 28, 24), ex - 28, lerp(ey, BR + 30, yu) - 24, 56, 48, YOLK, { hatch: false, specA: .9, lw: .8 }); }
      X.restore();
      ring(t, BX - 90 + k * 90, BR + 30, tk + .22, 24, 90, '#ffe2a0', .45);
    });
    { const ba = E.back(p(t, T.tres - .1, .35)) * (1 - E.i(p(t, T.mistura - .15, .2))); if (ba > 0) { const n = t >= EGGT()[2] - .03 ? '3' : t >= EGGT()[1] - .03 ? '2' : '1', nb = 1 + .25 * (bump(t, EGGT()[1] - .03, .25) + bump(t, EGGT()[2] - .03, .25)); X.save(); X.translate(860, 470); X.scale(ba * nb, ba * nb); shadow(6, 12, 84, 84, .35); surf(ell(0, 0, 76, 76), -76, -76, 152, 152, REDP, { hatch: false, specA: .6, lw: 1.2 }); txt(n, 0, 6, 96, { fill: '#ffffff', sw: 12, stroke: INK }); X.restore(); pill(860, 580, 'ovos', 34, CREAM, INK, ba); } }
    // fouet girando suave (massa lisa, sem espuma)
    const wa = E.o(p(t, T.mistura - .12, .3)) * (1 - E.i(p(t, 16.5, .25)));
    if (wa > 0) {
      const a = (t - T.mistura) * 3.2, tx = BX + Math.cos(a) * 125, ty = BR + 40 + Math.sin(a) * 22;
      X.save(); X.beginPath(); X.rect(BX - 2000, -2000, 4000, BR + 2000); X.ellipse(BX, BR, BRX - 10, BRY - 8, 0, 0, TAU); X.clip();
      whisk(tx + (1 - wa) * 500, ty - (1 - wa) * 600, .42 + Math.sin(a) * .1, 1, t * 5); X.restore();
      const pa = E.back(p(t, T.fouet - .04, .35)) * (1 - E.i(p(t, T.sem - .1, .2))); if (pa > 0) pill(250, 600, 'com fouet', 40, ['#e6f0e0', '#86a07a', '#4f6a47'], '#ffffff', pa, -.04);
    }
    X.restore();
  }

  // ---------- 5. peneira (ZD) ----------
  function sieveScene(t) {
    if (t < 16.2 || t > 18.4 || !vis(ZD - 100, 0, ZD + 1180, 1920)) return;
    X.save(); X.translate(ZD, 0);
    shelfJars(70, 560, t); frameBot(800, 380, 170, 210, t);
    const lv = .8 * E.o(p(t, T.passa + .25, .9));
    pitcher(520, 1078, 1, 0, lv);
    const pool = E.o(p(t, T.passa - .05, .35)), bub = p(t, T.passa + .05, .9), sy = 565 + Math.sin(t * 2) * 4;
    if (pool > 0) for (let k = 0; k < 5; k++) { const sx = 470 + k * 25; stream([sx, sy + 135 - Math.abs(k - 2) * 8, sx + Math.sin(t * 4 + k) * 2, 790], 6, '#f6dc96', pool * .95); }
    sieve(520, sy, .95, t, pool, bub);
    if (bub > .3 && t < 17.8) for (let k = 0; k < 4; k++) { const u = (t * 1.2 + k / 4) % 1; sparkle(420 + k * 70, sy - 10 - 30 * u, .4 * Math.sin(u * Math.PI)); }
    ring(t, 520, sy + 10, T.peneira, 80, 240, '#ffffff', .55);
    const bt = E.io(p(t, T.passa - .28, .3)) * (1 - E.io(p(t, 17.62, .22)));
    if (bt > 0) {
      const bx = 880 + 380 * (1 - bt), by = 380, rot = -.85 * bt;
      X.save(); X.translate(bx, by); X.rotate(rot); X.scale(.62, .62); bowlP(0, 0, BRX, BRY, BDEP, () => { surf(ell(0, 30, 220, 50), -220, -20, 440, 100, ['#fff8d8', '#f8e09a', '#d9b25c'], { hatch: false, rim: false, lw: .6 }); }); X.restore();
      const [lx, ly] = rotPt(bx, by, rot, .62, -BRX, 0);
      const s = p(t, T.passa - .02, .08) * (1 - p(t, 17.55, .1)); if (s > 0) stream([lx, ly, lx - 30, ly + 30, lx - 60, ly + 55, lx - 80, sy + 10], 22, '#f8e09a', s);
    }
    const pa = E.back(p(t, T.peneira - .04, .35)) * (1 - E.i(p(t, T.despeja - .2, .2))); if (pa > 0) pill(290, 860, 'segura as bolhas', 36, CREAM, INK, pa, -.04);
    X.restore();
  }

  // ---------- 6. despeja na forma + papel alumínio (ZE) ----------
  function formaScene(t) {
    if (t < 17.3 || t > 20.9 || !vis(ZE - 100, 0, ZE + 1180, 1920)) return;
    X.save(); X.translate(ZE, 0);
    frameBot(110, 380, 170, 210, t + 2); wallPlates(690, 450, t);
    const fill = E.io(p(t, T.despeja + .12, .95)), cust = t > T.despeja + .14;
    const foil = p(t, T.cobre - .05, .4), crimp = p(t, T.aluminio - .02, .62), fb = 1 + .04 * bump(t, T.forma2 - .03, .3) + .03 * bump(t, T.cobre + .33, .25);
    formaD(540, 1050, 1.12 * fb, { level: cust ? .14 + .62 * fill : .14, kind: cust ? 'custard' : 'sugar', melt: 1, coat: 1, bub: 0, foil, crimp });
    ring(t, 540, 860, T.forma2, 120, 340, '#ffffff', .6);
    if (foil >= 1) ring(t, 540, 860, T.cobre + .35, 160, 380, '#ffffff', .5);
    if (t > T.papel && t < T.papel + .6) for (let k = 0; k < 6; k++) { const u = p(t, T.papel + k * .05, .45); if (u > 0 && u < 1) sparkle(380 + k * 65, 820 - (k % 2) * 40, .7 * Math.sin(u * Math.PI)); }
    const pa = E.back(p(t, T.despeja - .12, .35)) * (1 - E.i(p(t, T.cobre - .28, .3)));
    if (pa > 0) {
      const rot = -1.0 * E.io(p(t, T.despeja - .02, .25)), px = 880 + 420 * (1 - pa), py = 650;
      pitcher(px, py, .8, rot, .8 * (1 - fill));
      const [lx, ly] = rotPt(px, py, rot, .8, -170, -320);
      const s = p(t, T.despeja + .1, .06) * (1 - p(t, T.cobre - .4, .08)); if (s > 0) stream(fall(lx, ly, 690, 880, 8), 20, '#f6dc96', s);
    }
    const pl = E.back(p(t, T.papel - .04, .35)) * (1 - E.i(p(t, 20.15, .2))); if (pl > 0) pill(300, 560, 'papel alumínio', 40, ['#ffffff', '#c7ced6', '#78828d'], INK, pl, -.03);
    X.restore();
  }

  // ---------- 7. forno de embutir inox com corte do banho-maria (ZF) ----------
  const odo = (v, k) => { const d = Math.pow(10, k); return Math.floor(v / d) + Math.max(0, (v % d) - (d - 1)); };
  function drum(x, y, v) {
    const d = Math.floor(v), sh = v - d;
    X.save(); X.beginPath(); X.rect(x - 20, y - 30, 40, 60); X.clip();
    txt(String(d % 10), x, y - sh * 60, 50, { fill: '#ffbf5a' }); txt(String((d + 1) % 10), x, y + 60 - sh * 60, 50, { fill: '#ffbf5a' });
    X.restore();
  }
  function trayBM(cx, cy, s, t, cut) {
    X.save(); X.translate(cx, cy); X.scale(s, s);
    surf(rr(-250, -80, 500, 110, 10), -250, -80, 500, 110, ['#9aa3ad', '#6a737c', '#3a4048'], { hatch: false, spec: false, rim: false, lw: .8 });
    formaD(0, 22, .62, { level: .78, kind: 'custard', coat: 1, foil: 1, crimp: 1, shadow: false });
    X.save(); X.beginPath(); X.rect(-240, -60, 480, 86); X.clip();
    const wa = .45 + .2 * cut;
    X.fillStyle = `rgba(110,170,230,${wa})`; X.beginPath(); X.moveTo(-240, 30); for (let x = -240; x <= 240; x += 12) X.lineTo(x, -34 + 4 * Math.sin(x * .05 + t * 4)); X.lineTo(240, 30); X.closePath(); X.fill();
    X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 4; X.beginPath(); for (let x = -240; x <= 240; x += 12) X.lineTo(x, -34 + 4 * Math.sin(x * .05 + t * 4)); X.stroke();
    for (let k = 0; k < 10; k++) { const u = (t * .9 + rnd(k * 3.3)) % 1, bx = -220 + rnd(k * 1.9) * 440; X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = 2; X.beginPath(); X.arc(bx, 20 - u * 50, 4 + rnd(k) * 3, 0, TAU); X.stroke(); }
    X.restore();
    X.lineWidth = LW; X.strokeStyle = INK; X.beginPath(); X.moveTo(-250, -80); X.lineTo(-250, 30); X.lineTo(250, 30); X.lineTo(250, -80); X.stroke();
    surf(rr(-262, -90, 24, 16, 6), -262, -90, 24, 16, STEEL, { hatch: false, spec: false, lw: .6 }); surf(rr(238, -90, 24, 16, 6), 238, -90, 24, 16, STEEL, { hatch: false, spec: false, lw: .6 });
    if (cut > .1) for (let k = 0; k < 4; k++) { const sx = -180 + k * 120; X.save(); X.globalAlpha = cut; steam(sx, -40, 120, t + k, 1, .6, 0, '255,255,255', 9); X.restore(); }
    X.restore();
  }
  function ovenScene(t) {
    if (t < 19.8 || t > 24.9 || !vis(ZF - 100, 0, ZF + 1180, 1920)) return;
    X.save(); X.translate(ZF, 0);
    const lit = E.o(p(t, T.forno + .15, .3)), cut = E.io(p(t, T.banho - .28, .35)) * (1 - E.io(p(t, 24.2, .2)));
    shadow(540, FL - 4, 430, 20, .3);
    surf(rr(150, 340, 780, FL - 340, 6), 150, 340, 780, FL - 340, CREAM, { spec: false });
    surf(rr(132, 328, 816, 26, 6), 132, 328, 816, 26, CREAM, { hatch: false, spec: false });
    // painel com display
    surf(rr(220, 372, 640, 94, 12), 220, 372, 640, 94, DARKG, { hatch: false, specA: .2 });
    surf(rr(430, 386, 220, 66, 10), 430, 386, 220, 66, ['#2a1a0a', '#140c04', '#000000'], { hatch: false, spec: false, rim: false, lw: .7 });
    glow(540, 419, 130, '255,170,60', .12 + .25 * lit);
    const v = 160 * E.io(p(t, T.cento - .1, 21.5 - T.cento + .1));
    drum(466, 419, odo(v, 2)); drum(506, 419, odo(v, 1)); drum(546, 419, v); txt('°C', 604, 421, 32, { fill: '#ffbf5a' });
    [290, 370, 710, 790].forEach((kx, k) => { surf(ell(kx, 419, 27, 27), kx - 27, 392, 54, 54, INOX, { hatch: false, lw: .8, specA: .9 }); X.save(); X.translate(kx, 419); X.rotate(k === 1 ? -2.4 + 2.2 * E.o(p(t, T.forno, .3)) : k === 2 ? -2.4 + 1.9 * E.io(p(t, T.cento - .05, .7)) : -2.4 + k * .3); line([0, 0, 0, -20], 5, INK); X.restore(); });
    glow(820, 450, 14, '120,255,140', .9 * lit);
    // corpo inox
    surf(rr(220, 476, 640, 530, 14), 220, 476, 640, 530, INOX, { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(220, 476, 640, 530, 14); X.clip(); for (let y = 482; y < 1006; y += 7) line([220, y, 860, y], 1, 'rgba(255,255,255,.22)'); X.restore();
    // cavidade
    const loaded = t >= T.leva + .36;
    X.save(); X.beginPath(); X.roundRect(262, 556, 556, 414, 16); X.clip();
    const cg = X.createLinearGradient(0, 556, 0, 970); cg.addColorStop(0, mix('#2c3036', '#6a3a1a', lit * .6)); cg.addColorStop(1, mix('#50565d', '#8a5a30', lit * .6)); X.fillStyle = cg; X.fillRect(262, 556, 556, 414);
    X.strokeStyle = 'rgba(255,255,255,.18)'; X.lineWidth = 3; X.strokeRect(330, 616, 420, 300); [[262, 556, 330, 616], [818, 556, 750, 616], [262, 970, 330, 916], [818, 970, 750, 916]].forEach(q => line(q, 3, 'rgba(255,255,255,.18)'));
    X.strokeStyle = mix('#4a4e54', '#ff7a2a', lit); X.lineWidth = 8; X.beginPath(); for (let k = 0; k <= 12; k++) X.lineTo(300 + k * 40, 590 + (k % 2) * 16); X.stroke();
    glow(540, 596, 300, '255,120,40', .35 * lit);
    glow(300, 590, 70, '255,230,160', .3 + .6 * lit);
    for (let k = 0; k < 7; k++) line([290 + k * 80, 944, 300 + k * 80, 962], 4, 'rgba(200,200,200,.5)'); line([280, 944, 800, 944], 5, 'rgba(220,220,220,.6)');
    if (loaded) trayBM(540, 925, .82, t, cut);
    X.globalCompositeOperation = 'lighter'; glow(540, 780, 380, '255,150,60', .2 * lit); X.globalCompositeOperation = 'source-over';
    X.restore();
    // porta
    const op = E.io(p(t, T.leva - .06, .2)) * (1 - E.io(p(t, T.forno - .02, .18)));
    { const hinge = 994, full = 452, hh = full * Math.cos(op * Math.PI / 2 * .97), top = hinge - hh, k = hh / full;
      const wy = top + 80 * k, wh = 340 * k;
      X.beginPath(); X.roundRect(236, top, 608, hh, 14 * k + 2); X.roundRect(264, wy, 552, wh, 10 * k + 1);
      const dg = X.createLinearGradient(0, top, 0, hinge); dg.addColorStop(0, '#f2f5f8'); dg.addColorStop(.5, '#bcc4cc'); dg.addColorStop(1, '#8b949d'); X.fillStyle = dg; X.fill('evenodd'); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
      const ga = lerp(lerp(.86, .5, lit), .04, cut);
      X.fillStyle = `rgba(14,16,20,${ga})`; X.beginPath(); X.roundRect(264, wy, 552, wh, 10 * k + 1); X.fill();
      X.save(); X.beginPath(); X.roundRect(264, wy, 552, wh, 10 * k + 1); X.clip(); X.globalAlpha = .22 * (1 - cut); line([300, wy + wh, 470, wy], 40, '#ffffff'); line([500, wy + wh, 600, wy], 14, '#ffffff'); X.restore();
      if (cut > 0) { X.save(); X.globalAlpha = cut; X.setLineDash([16, 12]); X.lineWidth = 4; X.strokeStyle = '#ffffff'; X.beginPath(); X.roundRect(272, wy + 8, 536, wh - 16, 8); X.stroke(); X.restore(); }
      if (hh > 40) { const hy = top + 38 * k; [310, 770].forEach(sx => surf(rr(sx - 10, hy - 4, 20, 26 * k + 6, 4), sx - 10, hy - 4, 20, 26 * k + 6, INOX, { hatch: false, spec: false, lw: .7 })); surf(rr(290, hy - 14, 500, 24, 12), 290, hy - 14, 500, 24, INOX, { hatch: false, specA: .9 }); }
    }
    // forma na assadeira voando para dentro
    const f = p(t, T.leva - .02, .38);
    if (f > 0 && f < 1) { const [ax, ay] = arcP(E.io(f), -320, 760, 540, 925, 180); trayBM(ax, ay, lerp(1.05, .82, E.io(f)), t, 0); }
    // gaveta e porta de baixo
    surf(rr(176, 1026, 728, 136, 10), 176, 1026, 728, 136, CREAM, { spec: false });
    surf(rr(420, 1080, 240, 22, 11), 420, 1080, 240, 22, BRASS, { hatch: false, specA: .9, lw: .8 });
    surf(rr(176, 1182, 728, FL - 1196, 10), 176, 1182, 728, FL - 1196, CREAM, { spec: false });
    X.save(); X.lineWidth = 5; X.strokeStyle = 'rgba(134,160,122,.7)'; X.beginPath(); X.roundRect(214, 1218, 652, FL - 1270, 8); X.stroke(); X.restore();
    surf(rr(420, 1240, 240, 22, 11), 420, 1240, 240, 22, BRASS, { hatch: false, specA: .9, lw: .8 });
    { const u = (t * .8) % 1; sparkle(430 + 220 * u, 1091, .5, Math.sin(u * Math.PI)); const u2 = (t * .8 + .5) % 1; sparkle(430 + 220 * u2, 1251, .5, Math.sin(u2 * Math.PI)); }
    X.restore();
  }

  // ---------- 8. geladeira (ZG) ----------
  function fridgeScene(t) {
    if (t < 23.9 || t > 26.0 || !vis(ZG - 100, 0, ZG + 1180, 1920)) return;
    X.save(); X.translate(ZG, 0);
    shadow(540, FL - 4, 400, 20, .35);
    surf(rr(200, 330, 680, FL - 330, 26), 200, 330, 680, FL - 330, INOX, { specA: .3 });
    const ix = 232, iy = 362, iw = 616, ih = 1060;
    X.save(); X.beginPath(); X.roundRect(ix, iy, iw, ih, 14); X.clip();
    const g = X.createLinearGradient(0, iy, 0, iy + ih); g.addColorStop(0, '#f4fbff'); g.addColorStop(1, '#cfe6f6'); X.fillStyle = g; X.fillRect(ix, iy, iw, ih);
    X.strokeStyle = 'rgba(120,160,190,.35)'; X.lineWidth = 3; X.strokeRect(ix + 60, iy + 40, iw - 120, ih - 80); [[ix, iy, ix + 60, iy + 40], [ix + iw, iy, ix + iw - 60, iy + 40], [ix, iy + ih, ix + 60, iy + ih - 40], [ix + iw, iy + ih, ix + iw - 60, iy + ih - 40]].forEach(q => line(q, 3, 'rgba(120,160,190,.35)'));
    glow(540, iy + 20, 300, '200,235,255', .9);
    const sh = [610, 850, 1090];
    // prateleira 1: garrafa de leite e potes
    milkBottle(330, sh[0], .7); X.save(); X.translate(470, sh[0]); X.scale(.6, .6); eggDish(0, 0, 3); X.restore();
    surf(rr(640, sh[0] - 90, 120, 90, 14), 640, sh[0] - 90, 120, 90, PORC, { hatch: false, specA: .6 }); X.save(); X.fillStyle = COB; X.fillRect(640, sh[0] - 50, 120, 6); X.restore();
    // prateleira 2: a forma chega
    const fl = p(t, T.gela - .04, .3);
    if (fl > 0) { const [ax, ay] = arcP(E.o(fl), -200, 700, 540, sh[1], 160); formaD(ax, ay, .62, { level: .78, kind: 'custard', coat: 1, foil: 1, crimp: 1 }); }
    // prateleira 3 e gaveta de verduras
    surf(ell(360, sh[2] - 30, 70, 30), 290, sh[2] - 60, 140, 60, ['#fff1a8', '#f2c33d', '#b07d12'], { hatch: false, specA: .7 });
    surf(rr(620, sh[2] - 120, 70, 120, 16), 620, sh[2] - 120, 70, 120, GLASSP, { hatch: false, specA: .8, alpha: .8 });
    sh.forEach(y => { X.fillStyle = 'rgba(190,225,250,.6)'; X.fillRect(ix, y, iw, 14); line([ix, y, ix + iw, y], 3, 'rgba(255,255,255,.95)'); line([ix, y + 14, ix + iw, y + 14], 3, 'rgba(60,90,120,.5)'); });
    surf(rr(ix + 20, 1130, iw - 40, 270, 16), ix + 20, 1130, iw - 40, 270, ['#f0fbff', '#cde8f4', '#8fb8cc'], { hatch: false, specA: .4, alpha: .85 });
    for (let k = 0; k < 6; k++) { X.save(); X.translate(300 + k * 85, 1250); X.rotate(Math.sin(t * 2 + k) * .05); surf(ell(0, 0, 50, 34), -50, -34, 100, 68, ['#cfeeb0', '#7cbf58', '#3d7a2a'], { hatch: false, rim: false, lw: .6 }); line([-30, 6, 30, -6], 3, 'rgba(240,255,220,.8)'); X.restore(); }
    for (let k = 0; k < 5; k++) { const u = (t * .35 + k / 5) % 1; X.save(); X.globalAlpha = .5 * Math.sin(u * Math.PI); X.fillStyle = '#ffffff'; X.beginPath(); X.ellipse(300 + k * 120 + u * 40, 1360 + u * 50, 70, 22, 0, 0, TAU); X.fill(); X.restore(); }
    X.restore();
    // termômetro azul
    { const ta = E.back(p(t, T.gela + .1, .35)); if (ta > 0) { X.save(); X.translate(300, 470); X.scale(ta, ta); surf(rr(-20, -80, 40, 150, 20), -20, -80, 40, 150, ['#ffffff', '#eef4fb', '#b8c8d8'], { hatch: false, specA: .6 }); surf(rr(-7, -20 + 30 * p(t, T.gela + .2, .6), 14, 70 - 30 * p(t, T.gela + .2, .6), 7), -7, -20, 14, 70, ['#bfe0ff', '#4a90e2', '#1f5fa8'], { hatch: false, spec: false, rim: false, lw: .5 }); surf(ell(0, 74, 28, 28), -28, 46, 56, 56, ['#bfe0ff', '#4a90e2', '#1f5fa8'], { hatch: false, specA: .7 }); X.restore(); if (ta > .5) pill(400, 470, '4 °C', 32, ['#e8f4ff', '#7fb4e6', '#2c6aa8'], '#ffffff', ta); } }
    for (let k = 0; k < 7; k++) { const u = (t * .5 + k / 7) % 1; snowflake(260 + k * 85 + Math.sin(t + k) * 10, 520 + u * 700, 14, .8 * Math.sin(u * Math.PI)); }
    // gaveta do freezer
    surf(rr(232, 1450, 616, FL - 1470, 14), 232, 1450, 616, FL - 1470, INOX, { spec: false }); surf(rr(300, 1480, 480, 24, 12), 300, 1480, 480, 24, STEEL, { hatch: false, specA: .9, lw: .8 });
    // porta abrindo
    const op = E.io(p(t, 24.26, .26));
    if (op < 1) { const dw = iw * Math.cos(op * Math.PI / 2); surf(rr(ix + iw - dw, iy - 12, dw + 6, ih + 30, 16), ix + iw - dw, iy - 12, dw + 6, ih + 30, INOX, { specA: .4 }); if (dw > 60) surf(rr(ix + iw - dw + 30, iy + 300, 24, 420, 12), ix + iw - dw + 30, iy + 300, 24, 420, STEEL, { hatch: false, specA: .9, lw: .8 }); }
    if (op > 0) { const w = 74 * Math.sin(op * Math.PI / 2); surf(poly([848, iy - 20, 848 + w, iy - 60, 848 + w, iy + ih + 50, 848, iy + ih + 18]), 848, iy - 60, w, ih + 110, ['#f4fbff', '#d6e6f0', '#9ab4c6'], { hatch: false, spec: false }); for (let k = 0; k < 3; k++) { const yy = iy + 220 + k * 280; surf(poly([850, yy, 848 + w * .9, yy - 6, 848 + w * .9, yy + 60, 850, yy + 64]), 850, yy - 6, w, 70, ['#ffffff', '#e8f4fb', '#b0c8d8'], { hatch: false, spec: false, lw: .7 }); } }
    X.restore();
  }

  // ---------- 9. desenforma + pudim perfeito (ZH) ----------
  function spoon(x, y, rot, dollop) {
    X.save(); X.translate(x, y); X.rotate(rot);
    surf(rr(40, -12, 700, 24, 12), 40, -12, 700, 24, STEEL, { hatch: false, specA: .9, lw: .9 });
    surf(ell(0, 0, 66, 40), -66, -40, 132, 80, STEEL, { hatch: false, specA: .9 });
    if (dollop > 0) { surf(ell(-4, -12, 54 * dollop, 34 * dollop), -58, -46, 108, 68, CUST, { hatch: false, rim: false, lw: .7, specA: .8 }); surf(ell(-8, -30 * dollop, 34 * dollop, 12 * dollop), -42, -42, 68, 24, ['#ffc46a', '#cf741c', '#7a3406'], { hatch: false, rim: false, lw: .6, specA: .9 }); }
    X.restore();
  }
  function seal(x, y, s, rot) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    X.fillStyle = 'rgba(40,20,10,.3)'; X.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, r = i % 2 ? 150 : 166; i ? X.lineTo(Math.cos(a) * r + 8, Math.sin(a) * r + 12) : X.moveTo(Math.cos(a) * r + 8, Math.sin(a) * r + 12); } X.fill();
    const st = () => { for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, r = i % 2 ? 150 : 166; i ? X.lineTo(Math.cos(a) * r, Math.sin(a) * r) : X.moveTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); };
    surf(st, -166, -166, 332, 332, ['#fffdf4', '#f6ecd6', '#d9c7a2'], { hatch: false, specA: .5, lw: 1.2 });
    X.lineWidth = 10; X.strokeStyle = RED; X.beginPath(); X.arc(0, 0, 124, 0, TAU); X.stroke();
    txt('0', 0, -44, 110, { fill: RED, sw: 10, stroke: INK });
    txt('FURINHOS', 0, 40, 40, { fill: INK, maxW: 210 });
    X.restore();
  }
  function heroScene(t) {
    if (t < 25.0 || t > 28.8 || !vis(ZH - 100, 0, ZH + 1180, 1920)) return;
    X.save(); X.translate(ZH, 0);
    archWindow(330, 360, 420, 260, t + 4);
    flowerVase(140, 1062, t); cupSaucer(880, 1066, t);
    const pd = E.o(p(t, T.des - .08, .18)), fl = p(t, T.des + .12, .38), land = T.des + .5, lift = E.io(p(t, land + .06, .3));
    if (fl <= 0) {
      formaD(540, 1050, 1.0, { level: .82, kind: 'custard', coat: 1 });
      if (pd > 0) { const py = lerp(420, 862, pd); X.save(); X.globalAlpha = cl(pd * 3); surf(ell(540, py + 12, 360, 96), 180, py - 84, 720, 192, ['#e8e4da', '#cfc8ba', '#9e9686'], { hatch: false, spec: false, rim: false }); surf(ell(540, py, 360, 96), 180, py - 96, 720, 192, PORC, { hatch: false, specA: .45 }); X.lineWidth = 4; X.strokeStyle = 'rgba(160,150,130,.5)'; X.beginPath(); X.ellipse(540, py, 200, 54, 0, 0, TAU); X.stroke(); X.restore(); }
    } else if (fl < 1) {
      const u = E.io(fl), py = 965 - 240 * Math.sin(Math.PI * fl);
      X.save(); X.translate(540, py); X.rotate(Math.PI * u); X.translate(-540, -965);
      formaD(540, 1050, 1.0, { level: .82, kind: 'custard', coat: 1, shadow: false });
      surf(ell(540, 874, 360, 96), 180, 778, 720, 192, PORC, { hatch: false, specA: .45 });
      X.restore();
      for (let k = 0; k < 4; k++) { const a = Math.PI * u + k * .3; line([540 + Math.cos(a) * 420, py + Math.sin(a) * 160, 540 + Math.cos(a + .25) * 420, py + Math.sin(a + .25) * 160], 6, '#ffffff', .7 * Math.sin(Math.PI * fl)); }
    } else {
      const wob = t > land ? .05 * Math.exp(-(t - land - .3) * 4) * Math.sin((t - land) * 24) * (t > land + .3 ? 1 : 0) : 0;
      plateP(540, 1062, 360, 98);
      if (lift > 0) {
                rays(540, 900, 260, 420, 20, t * .4, .5 * (1 - p(t, T.lisinho + .5, .6)) * lift);
        pudimD(540, 1058, 1.0, { pool: E.o(p(t, land + .1, .9)), drip: .25 + .75 * E.o(p(t, land + .08, .8)), sweep: p(t, T.lisinho - .05, .7), sy: 1 + wob, shadow: false });
      }
      if (lift < 1) formaInv(540 + 700 * E.i(lift), 1062 - 700 * E.i(lift) - 30 * E.o(lift), 1.0, 1);
      ring(t, 540, 960, land + .08, 150, 470, '#ffffff', .7);
      for (let k = 0; k < 10; k++) { const u = p(t, land + .1 + (k % 3) * .04, .6); if (u <= 0 || u >= 1) continue; const a = k / 10 * TAU; sparkle(540 + Math.cos(a) * (230 + 200 * E.o(u)), 920 + Math.sin(a) * (120 + 110 * E.o(u)), .8 * (1 - u)); }
      if (t > T.lisinho && t < T.lisinho + .9) for (let k = 0; k < 5; k++) { const u = p(t, T.lisinho + k * .08, .5); if (u > 0 && u < 1) sparkle(380 + k * 80, 860 + (k % 2) * 60, .7 * Math.sin(u * Math.PI)); }
      // colher cremosa
      const sa = p(t, T.cremoso - .18, .2), sl = E.io(p(t, T.cremoso + .1, .3)), so = E.i(p(t, T.nenhum - .05, .3));
      if (sa > 0 && so < 1) { const ax = lerp(1050, 690, E.o(sa)), ay = lerp(760, 880, E.o(sa)); spoon(ax + 60 * sl + 600 * so, ay - 110 * sl - 100 * so, -.2 + .15 * sl + Math.sin(t * 3) * .03 * sl, sl); if (sl > .2 && so < .5) for (let k = 0; k < 3; k++) { const u = (t * 1.3 + k / 3) % 1; sparkle(ax + 60 * sl - 40 + k * 40, ay - 110 * sl - 60 - 30 * u, .4 * Math.sin(u * Math.PI)); } }
      // lupa sem achar furo
      const la = p(t, T.sem3 - .06, .55);
      if (la > 0 && la < 1) { const lx = lerp(150, 980, E.io(la)), ly = 940 + Math.sin(t * 5) * 10; lupa(lx, ly, 100, () => { X.translate(lx, ly); X.scale(1.8, 1.8); X.translate(-lx, -ly); pudimD(540, 1058, 1.0, { pool: 1, drip: 1, shadow: false }); }); }
    }
    if (fl > 0 && fl < 1.2) shadow(540, 1062, 300, 40, .25);
    X.restore();
  }

  // ---------- 10. CTA vermelho (ZI) ----------
  function ctaWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#f2584f'); g.addColorStop(.55, RED); g.addColorStop(1, '#a91d1a');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    X.strokeStyle = 'rgba(255,232,220,.15)'; X.lineWidth = 5; X.lineJoin = 'round';
    for (let r = -2; r < 16; r++) for (let c = -2; c < 10; c++) {
      const cx = ZI + c * 170 + (r % 2) * 85 + (t * 12) % 170, cy = r * 150 - (t * 16) % 150; if (cx < x0 - 80 || cx > x1 + 80) continue;
      X.beginPath(); X.moveTo(cx - 30, cy - 22); X.lineTo(cx - 40, cy + 18); X.ellipse(cx, cy + 18, 40, 11, 0, Math.PI, 0, true); X.lineTo(cx + 30, cy - 22); X.ellipse(cx, cy - 22, 30, 8, 0, 0, TAU); X.stroke();
    }
    glow(ZI + 540, 760, 760, '255,215,190', .2 + .05 * Math.sin(t * 1.5));
    X.restore();
  }
  function azCard(x, y, w, h, rot, drawText) {
    X.save(); X.translate(x + w / 2, y + h / 2); X.rotate(rot); X.translate(-x - w / 2, -y - h / 2);
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(x + 12, y + 14, w, h, 22); X.fill();
    surf(rr(x, y, w, h, 22), x, y, w, h, CREAM, { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(x, y, w, h, 22); X.clip();
    for (let k = 0; k * 34 < w; k++) { tile(x + k * 34, y, 34); tile(x + k * 34, y + h - 34, 34); }
    X.fillStyle = '#fffdf6'; X.fillRect(x + 10, y + 40, w - 20, h - 80);
    X.restore();
    X.beginPath(); X.roundRect(x, y, w, h, 22); X.lineWidth = LW * 1.1; X.strokeStyle = INK; X.stroke();
    line([x, y + 34, x + w, y + 34], 3, COB); line([x, y + h - 34, x + w, y + h - 34], 3, COB);
    drawText();
    X.restore();
  }
  function phone(t) {
    X.save(); X.translate(300, 930); X.scale(.9, .9); X.rotate(-.07 + Math.sin(t * 1.4) * .012);
    shadow(10, 300, 190, 18, .5);
    surf(rr(-180, -290, 360, 640, 52), -180, -290, 360, 640, ['#6a6e76', '#33363c', '#141518'], { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.clip();
    X.fillStyle = '#efe6da'; X.fillRect(-160, -270, 320, 600);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,160,130,.18)'; X.beginPath(); X.arc(-160 + rnd(k) * 320, -260 + rnd(k * 3) * 600, 6, 0, TAU); X.fill(); }
    const hg = X.createLinearGradient(0, -270, 0, -170); hg.addColorStop(0, '#2fbf6a'); hg.addColorStop(1, '#178a46'); X.fillStyle = hg; X.fillRect(-160, -270, 320, 100);
    surf(ell(-106, -218, 30, 30), -136, -248, 60, 60, ['#ffffff', '#f2f2f2', '#c8c8c8'], { hatch: false, lw: .6 }); txt('🍮', -106, -216, 32);
    txt('Grupo de Receitas', -64, -232, 24, { align: 'left', fill: '#ffffff', maxW: 210 }); txt('3.912 membros', -64, -200, 17, { align: 'left', fill: 'rgba(255,255,255,.85)', w: 600, maxW: 200 });
    const B = [[T.grupo, -1, 'Receita nova! 🍮', -126], [T.receitas, -1, 'Pudim sem furinho', -58], [T.whats - .1, 1, 'Quero!!', 10], [T.link, 1, 'Entrei! 🙌', 78]];
    B.forEach(([t0, side, s, y]) => { const a = E.back(p(t, t0 - .05, .35)); if (a <= 0) return; X.save(); const bx = side < 0 ? -142 : 142; X.translate(bx, y); X.scale(a, a); X.font = FONT(21, 700); const w = Math.min(270, X.measureText(s).width + 34); const x0 = side < 0 ? 0 : -w;
      X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.roundRect(x0 + 3, -22, w, 48, 18); X.fill(); X.fillStyle = side < 0 ? '#ffffff' : '#d4f8c9'; X.beginPath(); X.roundRect(x0, -25, w, 48, 18); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.35)'; X.stroke();
      txt(s, x0 + 17, 0, 21, { align: 'left', w: 700, maxW: w - 28 }); X.restore(); });
    if (t > T.link + .4) { X.save(); X.fillStyle = '#ffffff'; X.beginPath(); X.roundRect(-142, 120, 90, 40, 16); X.fill(); [0, 1, 2].forEach(k => { X.fillStyle = '#8a8a8a'; X.beginPath(); X.arc(-120 + k * 22, 140 - 5 * Math.max(0, Math.sin(t * 8 - k)), 6, 0, TAU); X.fill(); }); X.restore(); }
    const press = bump(t, T.whats, .25), ba = E.back(p(t, T.grupo + .1, .4));
    if (ba > 0) { X.save(); X.translate(0, 230); X.scale(ba * (1 - .08 * press), ba * (1 - .08 * press)); surf(rr(-132, -34, 264, 68, 34), -132, -34, 264, 68, ['#7fe0a4', '#25a85c', '#11703b'], { hatch: false, lw: .9 }); txt('ENTRAR NO GRUPO', 0, 2, 24, { fill: '#ffffff', maxW: 226 }); X.restore(); }
    X.restore();
    ring(t, 0, 230, T.whats, 30, 150, '#ffffff', .5);
    X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.stroke();
    surf(rr(-50, -284, 100, 20, 10), -50, -284, 100, 20, ['#6a6e76', '#33363c', '#141518'], { hatch: false, spec: false, rim: false, lw: .5 });
    X.save(); X.globalAlpha = .22; X.strokeStyle = '#ffffff'; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-130, 280); X.lineTo(110, -250); X.stroke(); X.restore();
    X.restore();
  }
  function chatBubble(t, x, y) {
    const a = E.back(p(t, T.grupo - .05, .45)); if (a <= 0) return;
    const pu = a * (1 + .04 * Math.sin(t * 5) + .1 * (bump(t, T.receitas, .3) + bump(t, T.whats, .3) + bump(t, T.link, .3))); X.save(); X.translate(x, y + Math.sin(t * 2) * 8); X.rotate(.05 + Math.sin(t * 2.2) * .03); X.scale(pu, pu);
    const pth = () => { X.roundRect(-160, -96, 320, 162, 44); X.moveTo(-90, 60); X.lineTo(-150, 116); X.lineTo(-30, 64); };
    X.fillStyle = 'rgba(60,8,8,.35)'; X.save(); X.translate(8, 12); X.beginPath(); pth(); X.fill(); X.restore();
    surf(pth, -160, -96, 320, 212, GREEN, { hatch: false, specA: .6, lw: 1.1 });
    txt('Receita nova!', 0, -44, 40, { fill: '#ffffff', sw: 6, stroke: '#137043', maxW: 280 });
    [-34, 0, 34].forEach((dx, k) => { surf(ell(dx, 14 - 8 * Math.max(0, Math.sin(t * 8 - k)), 12, 12), dx - 12, 2, 24, 24, ['#ffffff', '#f4fff6', '#cfe9d6'], { hatch: false, rim: false, spec: false, lw: .5 }); });
    const nb = E.back(p(t, T.receitas, .3)); if (nb > 0) { X.save(); X.translate(150, -92); X.scale(nb, nb); surf(ell(0, 0, 30, 30), -30, -30, 60, 60, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: .8 }); txt('+1', 0, 2, 26, { fill: RED }); X.restore(); }
    X.restore();
  }
  function arrowD(x, y, s) { if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(Math.PI / 2); X.scale(s, s); surf(poly([-50, -16, 10, -16, 10, -40, 56, 0, 10, 40, 10, 16, -50, 16]), -50, -40, 106, 80, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: 1.1 }); X.restore(); }
  function ctaCounter(t) {
    const y = 1400;
    const g = X.createLinearGradient(0, y, 0, y + 80); g.addColorStop(0, '#e6e4e0'); g.addColorStop(1, '#fbfaf8'); X.fillStyle = g; X.fillRect(-60, y, 1200, 80);
    X.strokeStyle = 'rgba(118,122,134,.3)'; X.lineWidth = 2.5; for (let k = 0; k < 6; k++) { X.beginPath(); X.moveTo(k * 210 - 40, y + 6); X.bezierCurveTo(k * 210 + 40, y + 30, k * 210 + 90, y + 50, k * 210 + 190, y + 78); X.stroke(); }
    line([-60, y, 1140, y], LW, INK);
    const g2 = X.createLinearGradient(0, y + 80, 0, y + 120); g2.addColorStop(0, '#f6f5f2'); g2.addColorStop(1, '#cfccc6'); X.fillStyle = g2; X.fillRect(-60, y + 80, 1200, 40); line([-60, y + 80, 1140, y + 80], LW, INK); line([-60, y + 120, 1140, y + 120], LW, INK);
    for (let x = 0; x < 1080; x += 270) { surf(rr(x + 12, y + 134, 246, 500, 12), x + 12, y + 134, 246, 500, CREAM, { spec: false }); X.save(); X.lineWidth = 5; X.strokeStyle = 'rgba(134,160,122,.7)'; X.beginPath(); X.roundRect(x + 40, y + 164, 190, 420, 8); X.stroke(); X.restore(); surf(ell(x + 135, y + 200, 14, 14), x + 121, y + 186, 28, 28, BRASS, { hatch: false, lw: .6, specA: 1 }); }
    // bandeja com mini pudins
    shadow(530, y + 66, 380, 16, .45);
    surf(poly([170, y + 26, 890, y + 26, 910, y + 66, 150, y + 66]), 150, y + 26, 760, 40, ['#c98a56', '#8a5530', '#4e2c12'], { hatch: false, specA: .4 });
    for (let k = 0; k < 6; k++) { const s = .2 * (1 + .1 * bump(t, T.entra + .1 + k * .06, .35)); pudimD(230 + k * 120, y + 50, s, { pool: .3, drip: .8, sy: 1 + .07 * Math.sin(t * 6 + k * 1.3) }); }
  }
  function hangSieve(x, y) {
    line([x, y, x, y + 70], 10, INK); line([x, y, x, y + 70], 5, '#c3cad2');
    X.lineWidth = 6 + LW; X.strokeStyle = INK; X.beginPath(); X.arc(x, y - 6, 14, 0, TAU); X.stroke(); X.lineWidth = 6; X.strokeStyle = '#c3cad2'; X.stroke();
    X.save(); X.beginPath(); X.arc(x, y + 160, 90, 0, TAU); X.clip(); X.fillStyle = 'rgba(200,206,214,.65)'; X.fillRect(x - 90, y + 70, 180, 180);
    X.strokeStyle = 'rgba(60,70,80,.6)'; X.lineWidth = 1.5; X.beginPath(); for (let k = -90; k <= 90; k += 8) { X.moveTo(x + k, y + 70); X.lineTo(x + k, y + 250); X.moveTo(x - 90, y + 160 + k); X.lineTo(x + 90, y + 160 + k); } X.stroke();
    X.fillStyle = 'rgba(255,255,255,.4)'; X.beginPath(); X.ellipse(x - 30, y + 120, 34, 16, -.5, 0, TAU); X.fill(); X.restore();
    X.beginPath(); X.arc(x, y + 160, 90, 0, TAU); X.lineWidth = 12 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 12; X.strokeStyle = '#e1e6eb'; X.stroke();
  }
  function utensils(t, slide) {
    X.save(); X.translate(1150 * (1 - slide), 0);
    surf(rr(110, 690, 860, 20, 10), 110, 690, 860, 20, BRASS, { hatch: false, specA: .9 });
    [130, 950].forEach(bx => surf(ell(bx, 700, 18, 18), bx - 18, 682, 36, 36, BRASS, { hatch: false, lw: .8 }));
    surf(rr(110, 1086, 860, 24, 8), 110, 1086, 860, 24, ['#f6f5f2', '#dedbd5', '#a8a49c'], { hatch: false, specA: .4 }); shadow(540, 1116, 430, 10, .35);
    const pop = (x, y, t0, draw) => { const s = E.back(p(t, t0 - .03, .45)); if (s <= 0) return; const wob = .25 * Math.exp(-(t - t0) * 3) * Math.sin((t - t0) * 9); X.save(); X.translate(x, y); X.scale(s, s); X.rotate(wob * .4 + Math.sin(t * 1.5 + x) * .012); X.translate(-x, -y); draw(); X.restore(); };
    pop(260, 1090, T.produtos, () => formaD(260, 1090, .46, { level: 0 }));
    pop(470, 700, T.produtos + .12, () => { X.lineWidth = 6 + LW; X.strokeStyle = INK; X.beginPath(); X.arc(470, 712, 14, 0, TAU); X.stroke(); whisk(470, 1000, Math.sin(t * 1.6) * .03, .48, t * .5); });
    pop(840, 700, T.produtos + .24, () => hangSieve(840 + Math.sin(t * 1.4) * 3, 716));
    pop(700, 1090, T.cozinha, () => { X.save(); X.translate(700, 1090); X.scale(.4, .4); bowlP(0, -200, BRX, BRY, BDEP, null); X.restore(); });
    for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; sparkle(170 + k * 150, 780 + (k % 2) * 190 - 50 * u, .55 * Math.sin(u * Math.PI) * p(t, T.produtos, .4)); }
    X.restore();
  }
  function ctaF(t) {
    if (!vis(ZI - 60, 300, ZI + 1200, 1920)) return;
    X.save(); X.translate(ZI, 0);
    ctaCounter(t);
    const sw = E.io(p(t, T.e - .14, .32));
    if (sw < 1) {
      const fx = 1 - E.i(p(t, T.e - .14, .16)), a = E.back(p(t, T.entra - .02, .45));
      if (fx > 0 && a > 0) { X.save(); X.translate(540, 480); X.scale(a * fx, a); X.translate(-540, -480);
        azCard(100, 340, 880, 280, -.015 + Math.sin(t * 1.2) * .005, () => {
          txt('Entra no grupo', 540, 430, 72, { maxW: 820 });
          const u = E.o(p(t, T.whats - .05, .25)), b = 1 + .08 * bump(t, T.whats - .02, .3);
          X.font = FONT(52); const w1 = X.measureText('de receitas no ').width, w2 = X.measureText('WhatsApp').width, x0 = 540 - (w1 + w2) / 2;
          txt('de receitas no ', x0, 532, 52, { align: 'left' });
          X.save(); X.translate(x0 + w2 / 2 + w1, 532); X.scale(b, b); txt('WhatsApp', 0, 0, 52, { fill: mix('#8a7a70', RED, u) }); X.restore();
        });
        X.restore(); }
      X.save(); X.translate(-1150 * sw, 0);
      chatBubble(t, 770, 770);
      { const ps = E.back(p(t, T.entra + .1, .45)); if (ps > 0) { X.save(); X.translate(300, 930); X.scale(ps, ps); X.rotate(.25 * (1 - E.o(p(t, T.entra + .1, .45)))); X.translate(-300, -930); phone(t); X.restore(); } }
      const pa = E.back(p(t, T.link - .04, .35)), pul = 1 + .08 * bump(t, T.bio, .3);
      if (pa > 0) pill(700, 1100, '👉 link na bio', 44, ['#ffffff', '#fff3f0', '#e8c9c4'], RED, pa * pul, -.03);
      arrowD(700, 990 + 10 * Math.abs(Math.sin(t * 6)), E.back(p(t, T.bio - .04, .35)) * .55);
      if (t > T.bio) ring(t, 700, 1100, T.bio, 60, 200, '#ffffff', .5);
      X.restore();
    }
    if (sw > 0) {
      const fx = E.o(p(t, T.e + .02, .16));
      if (fx > 0) { X.save(); X.translate(540, 480); X.scale(fx * (1 + .015 * bump(t, T.produtos, .3)), 1); X.translate(-540, -480);
        azCard(100, 340, 880, 280, .012, () => {
          txt('Produtos de cozinha', 540, 430, 68, { maxW: 820 });
          const l2 = E.o(p(t, T.cozinha - .05, .3)); if (l2 > 0) { X.save(); X.globalAlpha *= l2; X.font = FONT(50); const w1 = X.measureText('que eu uso ').width, w2 = X.measureText('→ link na bio').width, x0 = 540 - (w1 + w2) / 2; txt('que eu uso ', x0, 532, 50, { align: 'left' }); txt('→ link na bio', x0 + w1, 532, 50, { align: 'left', fill: RED }); X.restore(); }
        });
        X.restore(); }
      utensils(t, sw);
      const nm = E.back(p(t, T.que2 - .2, .35));
      if (nm > 0) {
        X.save(); X.translate(540, 1200); X.scale(nm, nm);
        X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-382, -50, 780, 108, 28); X.fill();
        surf(rr(-390, -58, 780, 108, 28), -390, -58, 780, 108, ['#ffffff', '#fffaf0', '#efe2c8'], { hatch: false, specA: .4 });
        const s = '@receitandoia', n = Math.floor(s.length * p(t, T.que2, Math.max(.3, T.bio2 - T.que2 - .1))), sh = s.slice(0, n);
        X.font = FONT(66); X.textAlign = 'left'; X.textBaseline = 'middle';
        const full = X.measureText(s).width, w = X.measureText(sh).width, x0 = -full / 2;
        X.fillStyle = INK; X.fillText(sh, x0, -6);
        if (Math.floor(t * 2.4) % 2 === 0 || n < s.length) { X.fillStyle = RED; X.fillRect(x0 + w + 6, -38, 8, 64); }
        const ul = E.o(p(t, T.bio2 - .05, .4)); if (ul > 0) line([x0, 34, x0 + full * ul, 34], 9, RED);
        X.restore();
        if (t > T.bio2) for (let k = 0; k < 6; k++) { const u = (t - T.bio2) * 1.4 + k / 6; sparkle(540 + Math.cos(k * 1.05 + t) * 400, 1200 + Math.sin(k * 1.05 + t) * 80, .55 * (.6 + .4 * Math.sin(u * 5))); }
      }
    }
    X.restore();
  }

  // ---------- textos de tela (sempre abaixo de y 320) ----------
  function hookText(t) {
    const out = p(t, 2.1, .13);
    if (out >= 1) return;
    const L = [['SEU PUDIM FICA', 380, 92, '#ffffff'], ['CHEIO DE', 484, 92, '#ffffff'], ['FURINHO?', 618, 150, RED]];
    L.forEach(([s, y, sz, col], k) => {
      let sc = (1 - .2 * out) * (1 + .06 * (1 - E.o(p(t, 0, .3)))), shv = t < .45 ? Math.sin(t * 80 + k * 2) * 8 * (1 - p(t, 0, .45)) : 0;
      if (k === 0) sc *= 1 + .08 * bump(t, T.pudim - .03, .3);
      if (k === 1) sc *= 1 + .1 * bump(t, T.cheio - .03, .3);
      if (k === 2) { sc *= 1 + .2 * bump(t, T.furinho - .03, .26); if (t > T.furinho - .03 && t < T.furinho + .5) shv += Math.sin(t * 90) * 9 * (1 - p(t, T.furinho, .5)); }
      bigText(s, 540 + shv, y, sz, col, sc, 1 - out, { inner: k === 2 ? ['#ffffff', 10] : null, rot: k === 2 ? -.04 + Math.sin(t * 3) * .01 : -.015, maxW: k === 2 ? 760 : 920 });
    });
  }
  function labelsText(t) {
    { const a = p(t, T.demais - .14, .14), o = p(t, 3.22, .16); if (a > 0 && o < 1) { const shv = t < T.demais + .5 ? Math.sin(t * 85) * 9 * (1 - p(t, T.demais, .5)) : 0; bigText('BATER DEMAIS!', 540 + shv, 420, 128, RED, lerp(1.4, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#ffffff', 10], rot: -.05, maxW: 940 }); } }
    { const a = p(t, T.calda - .04, .3), o = p(t, T.xicara - .2, .16); if (a > 0 && o < 1) bigText('A CALDA', 540, 420, 130, '#ffd27a', lerp(1.3, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#8a4108', 9], rot: -.03 }); }
    { const a = p(t, T.caramelo - .04, .3), o = p(t, T.espalha - .15, .2); if (a > 0 && o < 1) bigText('CARAMELO DOURADO', 540, 420, 96, '#ffcf5a', lerp(1.3, 1, E.o(a)) * (1 - .15 * o) * (1 + .08 * bump(t, T.dourado - .03, .3)), cl(a * 3) * (1 - o), { inner: ['#8a4108', 8], rot: -.03, maxW: 960 }); }
    { const a = p(t, T.liquid - .05, .2), o = p(t, 16.36, .1); if (a > 0 && o < 1) { const shv = t < T.liquid + .5 ? Math.sin(t * 85) * 8 * (1 - p(t, T.liquid, .5)) : 0; bigText('SEM LIQUIDIFICADOR!', 540 + shv, 410, 86, RED, lerp(1.35, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#ffffff', 9], rot: -.04, maxW: 860 }); } }
    { const a = p(t, 21.46, .16), o = p(t, T.banho - .32, .16); if (a > 0 && o < 1) bigText('160 °C', 540, 410, 140, '#ffbf5a', lerp(1.35, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#7a3406', 9], rot: -.03 }); }
    { const a = p(t, T.banho - .04, .28), o = p(t, T.por - .1, .18); if (a > 0 && o < 1) bigText('BANHO-MARIA', 540, 410, 116, '#bfe2ff', lerp(1.3, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#2c56a0', 9], rot: -.03, maxW: 940 }); }
  }
  function timerBadge(t) {
    const a = E.back(p(t, T.uma - .06, .35)) * (1 - E.i(p(t, 24.12, .2))); if (a <= 0) return;
    X.save(); X.translate(330, 440); X.scale(a, a);
    shadow(8, 14, 110, 110, .4);
    surf(ell(0, 0, 104, 104), -104, -104, 208, 208, ['#ffffff', '#f4f1ea', '#c9c2b4'], { hatch: false, specA: .5, lw: 1.2 });
    X.lineWidth = 12; X.strokeStyle = '#a9bf9c'; X.beginPath(); X.arc(0, 0, 86, 0, TAU); X.stroke();
    const pr = .5 * E.io(p(t, T.hora - .05, .3)) + .25 * E.io(p(t, T.meia - .05, .3)) + .25 * E.io(p(t, T.uma - .05, .3));
    X.lineWidth = 14; X.strokeStyle = RED; X.lineCap = 'round'; X.beginPath(); X.arc(0, 0, 86, -Math.PI / 2, -Math.PI / 2 + TAU * pr * .75); X.stroke();
    for (let k = 0; k < 12; k++) { const an = k / 12 * TAU; line([Math.cos(an) * 62, Math.sin(an) * 62, Math.cos(an) * 72, Math.sin(an) * 72], 4, INK); }
    const ang = -Math.PI / 2 + (t - T.uma) * 9; line([0, 0, Math.cos(ang) * 58, Math.sin(ang) * 58], 7, INK); line([0, 0, Math.cos(ang / 12) * 38, Math.sin(ang / 12) * 38], 9, INK);
    surf(ell(0, 0, 10, 10), -10, -10, 20, 20, GOLD, { hatch: false, rim: false, lw: .6 });
    X.restore();
    const ha = E.back(p(t, T.hora - .05, .3)) * (1 - E.i(p(t, 24.12, .2)));
    if (ha > 0) bigText(t >= T.meia - .04 ? '1h30' : '1h', 700, 440, 150, '#ffffff', ha * (1 + .1 * bump(t, T.meia - .04, .3)), 1, { inner: [RED, 10], rot: -.03 });
  }
  function clockBadge(t) {
    const a = E.back(p(t, T.seis - .06, .35)) * (1 - E.i(p(t, 25.3, .18))); if (a <= 0) return;
    X.save(); X.translate(330, 450); X.scale(a, a);
    shadow(8, 14, 104, 104, .4);
    surf(ell(0, 0, 100, 100), -100, -100, 200, 200, ['#eef6ff', '#a9cdf0', '#2c6aa8'], { hatch: false, specA: .5, lw: 1.2 });
    surf(ell(0, 0, 78, 78), -78, -78, 156, 156, ['#ffffff', '#f4f8fc', '#c8d8e8'], { hatch: false, spec: false, rim: false, lw: .7 });
    for (let k = 0; k < 12; k++) { const an = k / 12 * TAU; line([Math.cos(an) * 58, Math.sin(an) * 58, Math.cos(an) * 68, Math.sin(an) * 68], 4, INK); }
    const sp = (t - T.seis + .06) * 22; line([0, 0, Math.cos(sp - 1.57) * 58, Math.sin(sp - 1.57) * 58], 6, INK); line([0, 0, Math.cos(sp / 12 - 1.57) * 38, Math.sin(sp / 12 - 1.57) * 38], 9, INK);
    surf(ell(0, 0, 9, 9), -9, -9, 18, 18, GOLD, { hatch: false, rim: false, lw: .6 });
    for (let k = 0; k < 3; k++) { const an = sp - 1.57 - k * .25; X.save(); X.globalAlpha = .3 - k * .08; line([0, 0, Math.cos(an) * 58, Math.sin(an) * 58], 6, '#2c6aa8'); X.restore(); }
    X.restore();
    snowflake(220, 340, 22, a * .9); snowflake(450, 560, 16, a * .8);
    const ha = E.back(p(t, T.horas - .08, .3)) * (1 - E.i(p(t, 25.3, .18)));
    if (ha > 0) bigText('6 HORAS', 710, 450, 116, '#ffffff', ha, 1, { inner: ['#2c6aa8', 10], rot: -.03, maxW: 520 });
  }
  function sealText(t) {
    const a = p(t, T.furinho2 - .05, .2), o = p(t, 28.26, .16); if (a <= 0 || o >= 1) return;
    const shv = t < T.furinho2 + .45 ? Math.sin(t * 85) * 7 * (1 - p(t, T.furinho2, .45)) : 0;
    X.save(); X.globalAlpha = cl(a * 3) * (1 - o);
    seal(540 + shv, 500, lerp(1.5, 1, E.o(a)) * (1 - .2 * o), -.08 + Math.sin(t * 3) * .02);
    const c = p(t, T.furinho2 + .1, .25); if (c > 0) check(700, 600, .45, c);
    X.restore();
    ring(t, 540, 500, T.furinho2, 140, 340, '#ffffff', .5);
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d');
      DUR = ctx.b - ctx.a;
      const R = i => Math.max(0, ctx.rel(i));
      Object.assign(T, {
        pudim: R(1), cheio: R(3), furinho: R(5), erro: R(7), bater: R(9), demais: R(10), primeiro: R(11), calda: R(13), xicara: R(15), acucar: R(17), forma: R(19),
        fogo: R(21), ate: R(22), virar: R(23), caramelo: R(24), dourado: R(25), espalha: R(26), laterais: R(28), agora: R(29), tigela: R(31), uma2: R(32), lata: R(33),
        leite1: R(35), condensado: R(36), mesma: R(38), medida: R(39), leite2: R(41), tres: R(43), ovos: R(44), mistura: R(45), fouet: R(48), sem: R(49), bater2: R(50),
        liquid: R(52), passa: R(54), peneira: R(56), despeja: R(57), forma2: R(59), cobre: R(60), papel: R(62), aluminio: R(63), leva: R(65), forno: R(67), cento: R(69),
        sessenta: R(71), graus: R(72), banho: R(74), por: R(75), uma: R(76), hora: R(77), meia: R(79), gela: R(80), seis: R(82), horas: R(83), des: R(85), lisinho: R(87),
        cremoso: R(88), sem3: R(90), nenhum: R(91), furinho2: R(92), entra: R(93), grupo: R(95), receitas: R(97), whats: R(99), link: R(101), bio: R(104), e: R(105),
        produtos: R(107), cozinha: R(109), que2: R(110), bio2: R(116)
      });
      KEYS.push(
        [0, .01, ZA + 540, 930, 1.16],
        [.01, .32, ZA + 540, 928, 1.03],
        [.32, 2.1, ZA + 540, 925, 1.06],
        [2.1, 2.5, ZA + 560, 930, 1.0],
        [2.5, 3.3, ZA + 560, 926, 1.04],
        [3.3, 3.62, ZB + 540, 900, 1.0],
        [3.62, T.fogo - .1, ZB + 540, 905, 1.05],
        [T.fogo - .1, T.caramelo, ZB + 540, 915, 1.13],
        [T.caramelo, T.espalha, ZB + 540, 920, 1.18],
        [T.espalha, 9.0, ZB + 540, 905, 1.08],
        [9.0, 9.28, ZC + 540, 900, 1.0],
        [9.28, 13.78, ZC + 540, 895, 1.04],
        [13.78, 14.2, ZC + 500, 860, 1.3],
        [14.2, 16.55, ZC + 510, 858, 1.34],
        [16.55, 16.9, ZD + 540, 880, 1.04],
        [16.9, 17.7, ZD + 540, 878, 1.1],
        [17.7, 18.0, ZE + 540, 905, 1.04],
        [18.0, 20.2, ZE + 540, 905, 1.12],
        [20.2, 20.5, ZF + 540, 820, 1.0],
        [20.5, 22.18, ZF + 540, 815, 1.04],
        [22.18, 22.55, ZF + 540, 800, 1.9],
        [22.55, 24.22, ZF + 540, 802, 1.98],
        [24.22, 24.5, ZG + 540, 860, 1.0],
        [24.5, 25.3, ZG + 540, 850, 1.05],
        [25.3, 25.55, ZH + 540, 900, 1.0],
        [25.55, 26.3, ZH + 540, 885, 1.03],
        [26.3, 26.7, ZH + 540, 905, 1.42],
        [26.7, 28.3, ZH + 560, 908, 1.48],
        [28.3, 28.6, ZI + 540, 960, 1.0],
        [28.6, T.e - .2, ZI + 540, 950, 1.08],
        [T.e - .2, T.e + .25, ZI + 540, 958, 1.0],
        [T.e + .25, DUR, ZI + 540, 958, 1.02]
      );
      PUN.push([T.pudim, .03], [T.furinho, .06], [T.demais, .07], [T.calda, .03], [T.forma, .03], [T.fogo, .03], [T.caramelo, .03], [T.dourado, .04], [T.laterais, .02], [T.tigela, .02], [T.lata, .03], [T.condensado, .02], [T.medida, .02], [T.tres, .02], [T.ovos, .03], [T.fouet, .02], [T.liquid, .06], [T.peneira, .03], [T.forma2, .03], [T.aluminio, .02], [T.forno, .03], [T.graus, .04], [T.banho, .03], [T.meia, .03], [T.horas, .03], [T.des + .5, .06], [T.lisinho, .03], [T.cremoso, .03], [T.furinho2, .06], [T.bio, .03], [T.produtos, .03], [T.bio2, .03]);
      SHK.push([0, 12, .4], [T.furinho, 10, .35], [T.demais, 14, .45], [T.liquid, 10, .35], [T.des + .5, 9, .3], [T.furinho2, 8, .3]);
      const S = [
        [.05, 'impact', .9], [.06, 'thud', .7], [.09, 'whoosh', .2], [T.pudim, 'pop', .14], [T.cheio, 'pop2', .12], [T.cheio + .05, 'swish', .1], [T.furinho, 'stamp', .32], [T.furinho + .02, 'error', .12],
        [2.05, 'swish', .14], [2.3, 'pop', .16], [T.bater - .05, 'spin', .26], [T.bater + .1, 'zap', .1], [T.demais - .1, 'stamp', .34], [T.demais - .08, 'error', .14], [2.7, 'pop2', .1],
        [3.3, 'whoosh', .2], [T.calda, 'pop', .18], [T.xicara, 'pop', .16], [T.acucar, 'swish', .14], [T.acucar + .1, 'shimmer', .12], [T.forma, 'thud', .18],
        [T.fogo - .05, 'click', .22], [T.fogo, 'whoosh', .12], [T.virar, 'pop2', .08], [T.caramelo, 'shimmer', .24], [T.dourado, 'ding', .2],
        [T.espalha - .1, 'swish', .14], [T.espalha + .25, 'swish', .1], [T.laterais, 'spin', .16], [T.laterais + .1, 'shimmer', .12],
        [9.0, 'whoosh', .18], [T.agora - .1, 'pop', .14], [T.tigela, 'pop', .18], [T.uma2, 'pop', .16], [T.lata + .1, 'snap', .16], [T.leite1, 'swish', .12], [T.condensado, 'drop', .14], [T.condensado + .05, 'tick', .1],
        [T.mesma, 'pop', .16], [T.medida, 'swish', .1], [T.medida + .2, 'drop', .1], [T.leite2, 'drop', .14], [T.leite2 + .05, 'tick', .1],
        [T.tres, 'snap', .16], [T.tres + .25, 'drop', .1], [T.ovos, 'snap', .16], [T.ovos + .25, 'drop', .1], [T.ovos + .2, 'snap', .14], [T.ovos + .45, 'tick', .1],
        [13.78, 'zoomin', .14], [T.mistura, 'swish', .12], [T.fouet, 'pop', .14], [T.fouet + .1, 'swish', .1], [T.sem, 'swish', .14], [T.bater2, 'spin', .12], [T.liquid, 'stamp', .32], [T.liquid + .02, 'error', .13],
        [16.55, 'whoosh', .18], [T.passa, 'swish', .12], [T.peneira, 'shimmer', .18], [T.peneira + .2, 'drop', .08],
        [17.7, 'whoosh', .16], [T.despeja, 'pop', .14], [T.despeja + .15, 'swish', .1], [T.forma2, 'ding', .16], [T.cobre, 'swish', .14], [T.cobre + .33, 'thud', .16], [T.papel, 'shimmer', .16],
        [T.aluminio, 'tick', .1], [T.aluminio + .2, 'tick', .1], [T.aluminio + .4, 'tick', .1], [T.aluminio + .6, 'click', .14],
        [20.2, 'whoosh', .18], [T.leva - .06, 'click', .16], [T.leva + .05, 'swish', .14], [T.forno - .02, 'click', .2], [T.forno + .15, 'zap', .08], [T.cento - .05, 'riser', .12], [T.cento + .2, 'tick', .1], [T.sessenta, 'tick', .1], [21.48, 'ding', .22],
        [22.18, 'zoomin', .16], [T.banho, 'shimmer', .2], [T.banho + .2, 'drop', .08], [T.uma, 'pop', .16], [T.hora, 'tick', .1], [T.meia, 'ding', .2],
        [24.22, 'whoosh', .18], [T.gela, 'click', .18], [T.gela + .25, 'thud', .14], [T.seis, 'spin', .2], [T.horas, 'ding', .16],
        [25.3, 'whoosh', .16], [T.des - .05, 'swish', .14], [T.des + .14, 'whoosh', .14], [T.des + .5, 'thud', .26], [T.des + .58, 'swish', .14], [T.des + .62, 'shimmer', .22],
        [26.3, 'zoomin', .12], [T.lisinho, 'shimmer', .2], [T.cremoso - .05, 'swish', .12], [T.cremoso + .1, 'pop2', .14], [T.sem3, 'swish', .1], [T.furinho2, 'stamp', .3], [T.furinho2 + .12, 'ding', .2],
        [28.3, 'whoosh', .2], [T.entra, 'pop', .2], [T.grupo - .05, 'notif', .24], [T.receitas, 'pop2', .16], [T.whats, 'click', .24],
        [T.link, 'pop', .2], [T.bio, 'ding', .24], [T.e - .14, 'whoosh', .18], [T.produtos, 'pop', .2], [T.produtos + .12, 'pop2', .14], [T.produtos + .24, 'pop2', .14], [T.cozinha, 'pop', .18], [T.bio2, 'ding', .22]
      ];
      for (let k = 0; k < 13; k += 2) S.push([T.que2 + k / 13 * (T.bio2 - T.que2 - .1), 'key', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v * (['impact', 'stamp', 'thud', 'shatter', 'snap', 'boom'].includes(n) ? .5 : .63)));
    },
    seek(t) {
      TT = t;
      const [cx, cy, z, sx, sy] = cam(t); CZ = z; CY = cy;
      LW = 4.2 / z * Math.min(z, 1.2);
      V = { x0: cx - 560 / z, x1: cx + 560 / z, y0: cy - 980 / z, y1: cy + 980 / z };
      const W = () => X.setTransform(z, 0, 0, z, 540 - cx * z + sx, 960 - cy * z + sy);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#a2b893'; X.fillRect(0, 0, 1080, 1920);
      W();
      wall(Math.max(V.x0, ZA - 3000), V.y0, Math.min(V.x1, ZI - 30), V.y1, t);
      ctaWall(Math.max(V.x0, ZI - 30), V.y0, V.x1, V.y1, t);
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(-60, 304, 1200, 1700); X.clip(); W();
      rail(ZA - 3000, ZI - 30);
      counter(ZA - 3000, ZI - 30);
      cabinets(ZA - 3000, ZI - 30, t);
      if (vis(ZI - 60, 300, ZI + 20, 1920)) surf(rr(ZI - 60, V.y0 - 20, 40, V.y1 - V.y0 + 40, 4), ZI - 60, V.y0, 40, V.y1 - V.y0, CREAM, { hatch: false, spec: false });
      hookScene(t); caldaScene(t); bowlScene(t); sieveScene(t); formaScene(t); ovenScene(t); fridgeScene(t); heroScene(t); ctaF(t);
      X.restore();
      X.setTransform(1, 0, 0, 1, 0, 0);
      for (let k = 0; k < 18; k++) { const u = (t * .06 + rnd(k * 9.3)) % 1, y = 1500 - u * 1140; X.fillStyle = `rgba(255,226,170,${.55 * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(80 + rnd(k * 2.7) * 920 + Math.sin(t * .8 + k) * 20, y, 2 + rnd(k) * 3, 0, TAU); X.fill(); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(70,40,10,0)'); vg.addColorStop(1, 'rgba(70,40,10,.32)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      for (const tf of [T.furinho, T.demais, T.liquid, T.des + .5, T.furinho2]) { const fl = 1 - p(t, tf, .18); if (t > tf && fl > 0) { X.fillStyle = `rgba(255,255,255,${.22 * fl})`; X.fillRect(0, 0, 1080, 1920); } }
      X.save(); X.beginPath(); X.rect(0, 312, 1080, 1700); X.clip();
      hookText(t); labelsText(t); timerBadge(t); clockBadge(t); sealText(t);
      X.restore();
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
