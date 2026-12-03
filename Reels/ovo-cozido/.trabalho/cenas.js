// Ovo cozido perfeito — Animação Premium (Canvas 2D). Um mundo só, câmera que anda por uma cozinha escandinava clara de manhã:
// parede azul-petróleo suave com faixas de sol, prateleira de carvalho claro com cerâmicas, azulejo branco com rejunte azul,
// bancada de carvalho, armários creme com puxadores de carvalho, piso de tábua clara. Cooktop de indução preto vitrocerâmico,
// panela esmaltada amarela com borda azul-marinho, porta-ovos de cerâmica azul, tigela de vidro com gelo.
// ZA ovo mal descascado (gancho) · ZP água fria (PARA!) · ZC cooktop + panela · BWL tigela de gelo · ZT timer e cards
// ZS pia (bate, rola, casca inteira) · ZH herói · ZI CTA vermelho.
// legenda: reparte os grupos do motor no fim de frase/vírgula (. ! ? , : ;) com no máximo 3 palavras — sem mexer em textos/tempos.
if (window.MQ && typeof MQ.grupos === 'function' && !MQ.__fimFrase) {
  const g0 = MQ.grupos; MQ.__fimFrase = true;
  MQ.grupos = (...a) => {
    const out = [], push = (s, e) => { const n = e - s + 1; if (n <= 0) return; const k = Math.ceil(n / 3), r = n % k; let st = s; for (let j = 0; j < k; j++) { const sz = Math.floor(n / k) + (r && j >= k - r ? 1 : 0); out.push([st, st + sz - 1]); st += sz; } };
    for (const [s0, e0] of g0(...a)) { let st = s0; for (let i = s0; i < e0; i++) if (/[.!?…,:;]$/.test(MQ.WORDS[i].w)) { push(st, i); st = i + 1; } push(st, e0); }
    return out;
  };
}
const FILME = (() => {
  const INK = '#1E1612', TAU = Math.PI * 2, RED = '#E53935';
  let X, LY, LX, CZB = 1, T = {}, TT = 0, LW = 4, DUR = 32.7, V = { x0: 0, y0: 0, x1: 1080, y1: 1920 }, CZ = 1, CY = 960, CX = 540;
  const WOOD = ['#f6dcae', '#dcae72', '#9a6a36'], OAKD = ['#e8c48c', '#c08e52', '#7a5026'];
  const STEEL = ['#fbfcfd', '#c3cad2', '#6f7882'], CHROME = ['#ffffff', '#cdd3da', '#6d7780'];
  const BRASS = ['#fff1b8', '#e3b44c', '#94681a'], REDP = ['#ff8a80', '#E53935', '#9e1c19'], GREEN = ['#a8eec0', '#2fae6a', '#137043'];
  const EN = ['#fff3a6', '#f7c531', '#b9780a'], NAVY = ['#5f84ad', '#1f3b5a', '#0c1a2a'], BLUEC = ['#a9d4ea', '#3f86b0', '#1c4a6a'];
  const CREAM = ['#fffdf6', '#f5eedd', '#cfc3a6'], BLK = ['#5a6068', '#24282d', '#0a0b0d'];
  const SHELL = ['#fffaf0', '#efe0c6', '#bc9f76'], WHITE = ['#ffffff', '#eef3f6', '#aebdca'], SKIN = ['#ffe3cc', '#f0b28c', '#b8714a'];
  const Y_MOLE = ['#ffd860', '#f9a51b', '#b35a04'], Y_CREM = ['#ffc057', '#ee8a1e', '#a24f08'], Y_DURA = ['#fff59a', '#f8d23c', '#c89812'];
  const Y_VERDE = ['#f3e8a0', '#dccb6a', '#a99a3e'], Y_HERO = ['#fff57a', '#ffc919', '#d08500'];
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
  const topFade = wy => cl((SY(wy) - 600) / 110);
  const arcP = (u, x0, y0, x1, y1, hgt) => [lerp(x0, x1, u), lerp(y0, y1, u) - hgt * 4 * u * (1 - u)];
  const keysAt = (t, K) => { let v = K[0].slice(1); for (const k of K) if (t >= k[0]) v = k.slice(1); return v; };
  function track(t, K, ease = E.io) { // K: [[t, ...vals]] — interpola entre chaves
    if (t <= K[0][0]) return K[0].slice(1);
    for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = ease(p(t, a[0], b[0] - a[0])); return a.slice(1).map((v, j) => lerp(v, b[j + 1], u)); } }
    return K[K.length - 1].slice(1);
  }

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
    const g = X.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(40,40,50,${a})`); g.addColorStop(1, 'rgba(40,40,50,0)');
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
  function bigText(s, x, y, size, fill, sc, a, o = {}) {
    if (sc <= 0 || a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.rotate(o.rot || 0); X.scale(sc, sc);
    X.save(); X.globalAlpha *= .35; txt(s, 6, 10, size, { fill: '#10202a', maxW: o.maxW || 760 }); X.restore();
    txt(s, 0, 0, size, { fill, sw: o.sw || 22, stroke: INK, inner: o.inner || null, maxW: o.maxW || 760 });
    X.restore();
  }
  const frust = (Rt, Rb, H, ky) => () => { X.moveTo(-Rt, -H); X.lineTo(-Rb, 0); X.ellipse(0, 0, Rb, Math.max(.1, Rb * ky), 0, Math.PI, 0, true); X.lineTo(Rt, -H); X.ellipse(0, -H, Rt, Math.max(.1, Rt * ky), 0, 0, Math.PI, false); X.closePath(); };
  function metalH(x0, x1, dark = 0) {
    const g = X.createLinearGradient(x0, 0, x1, 0);
    [[0, '#7f8994'], [.12, '#e9edf1'], [.27, '#ffffff'], [.42, '#b7bfc8'], [.6, '#e2e6ea'], [.82, '#76808b'], [1, '#a7afb8']].forEach(([u, c]) => g.addColorStop(u, mix(c, '#2a3038', dark)));
    return g;
  }
  function enamelH(x0, x1) {
    const g = X.createLinearGradient(x0, 0, x1, 0);
    [[0, '#c98a10'], [.14, '#ffe27a'], [.3, '#fff6c4'], [.46, '#f7c531'], [.7, '#e6a514'], [.9, '#a86a06'], [1, '#c88a12']].forEach(([u, c]) => g.addColorStop(u, c));
    return g;
  }
  function hatchR(path, x, y, w, h) { X.save(); X.beginPath(); path(); X.clip(); X.beginPath(); X.rect(x + w * .66, y, w * .4, h); X.clip(); X.strokeStyle = 'rgba(30,22,18,.13)'; X.lineWidth = 1.6; X.beginPath(); for (let k = -h; k < w + h; k += 9) { X.moveTo(x + k, y + h); X.lineTo(x + k + h * .7, y); } X.stroke(); X.restore(); }
  function bubbles(cx, cy, rx, ry, n, t, sd, sz = 1, col = 'rgba(255,255,255,') {
    for (let k = 0; k < n; k++) {
      const per = .35 + rnd(sd + k * 1.1) * .45, u = ((t + rnd(sd + k * 2.3) * per) % per) / per, cyc = Math.floor((t + rnd(sd + k * 2.3) * per) / per);
      const r = Math.sqrt(rnd(sd + k * 3.7 + cyc * .37)) * .92, a = rnd(sd + k * 5.1 + cyc * .71) * TAU;
      const bx = cx + Math.cos(a) * rx * r, by = cy + Math.sin(a) * ry * r, br = (3 + 6 * rnd(sd + k)) * sz * (u < .85 ? E.o(u / .85) : 1 + (u - .85) * 3);
      X.save(); X.globalAlpha = u < .85 ? .9 : (1 - u) / .15; X.beginPath(); X.arc(bx, by, br, 0, TAU); X.fillStyle = col + '.3)'; X.fill(); X.lineWidth = 1.8; X.strokeStyle = col + '.95)'; X.stroke();
      X.fillStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.arc(bx - br * .35, by - br * .35, br * .28, 0, TAU); X.fill(); X.restore();
    }
  }
  function waterDrop(x, y, s, a = 1) {
    if (a <= 0 || s <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    const dp = () => { X.moveTo(0, -14); X.quadraticCurveTo(10, 0, 8, 6); X.arc(0, 6, 8, 0, Math.PI); X.quadraticCurveTo(-10, 0, 0, -14); X.closePath(); };
    surf(dp, -9, -14, 18, 28, ['#ffffff', '#bfe6fb', '#5aa6d6'], { hatch: false, rim: false, lw: .45, specA: 1 }); X.restore();
  }
  function ice(x, y, s, rot, t, k) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    surf(poly([-28, -26, 6, -40, 40, -28, 6, -14]), -28, -40, 68, 26, ['#ffffff', '#eef9ff', '#c7e6f6'], { hatch: false, rim: false, spec: false, lw: .5 });
    surf(rr(-28, -26, 34, 50, 8), -28, -26, 34, 50, ['#ffffff', '#d9f0fb', '#8fc4e0'], { hatch: false, rim: false, lw: .5, specA: .9 });
    surf(poly([6, -14, 40, -28, 40, 14, 6, 24]), 6, -28, 34, 52, ['#e6f6ff', '#a9d6ee', '#5d9ec2'], { hatch: false, rim: false, spec: false, lw: .5 });
    line([-20, -16, -20, 10], 4, 'rgba(255,255,255,.95)');
    X.restore();
    sparkle(x + 20 * s, y - 34 * s, .32 * s * (.5 + .5 * Math.sin(t * 6 + k * 2)), .9);
  }
  function lupa(x, y, r, inner, rot = .75) {
    X.save(); X.translate(x, y); X.rotate(rot);
    surf(rr(r * .92, -20, r * 1.15, 40, 18), r * .92, -20, r * 1.15, 40, OAKD, { hatch: false, specA: .6 });
    surf(rr(r * .84, -24, 36, 48, 8), r * .84, -24, 36, 48, BRASS, { hatch: false, lw: .7 });
    X.restore();
    X.save(); X.beginPath(); X.arc(x, y, r, 0, TAU); X.clip(); X.fillStyle = '#f7f2e6'; X.fillRect(x - r, y - r, 2 * r, 2 * r);
    X.save(); inner(); X.restore();
    const g = X.createRadialGradient(x - r * .4, y - r * .4, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(160,200,220,.25)'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r);
    X.restore();
    X.beginPath(); X.arc(x, y, r, 0, TAU); X.lineWidth = 18 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 18; const bg = X.createLinearGradient(x - r, y - r, x + r, y + r); bg.addColorStop(0, '#fff1b8'); bg.addColorStop(.5, '#e3b44c'); bg.addColorStop(1, '#94681a'); X.strokeStyle = bg; X.stroke();
    X.lineWidth = 6; X.strokeStyle = 'rgba(255,255,255,.85)'; X.beginPath(); X.arc(x, y, r * .8, Math.PI * 1.1, Math.PI * 1.45); X.stroke();
  }

  // ---------- câmera ----------
  const KEYS = [], SHK = [], PUN = [];
  function cam(t) {
    let c = [KEYS[0][2], KEYS[0][3], KEYS[0][4]];
    for (const k of KEYS) { const u = E.io(p(t, k[0], k[1] - k[0])); if (t >= k[0]) c = [lerp(c[0], k[2], u), lerp(c[1], k[3], u), lerp(c[2], k[4], u)]; }
    let z = c[2] * (1 + .006 * Math.sin(t * .9));
    for (const [t0, a] of PUN) z *= 1 + a * bump(t, t0, .28);
    let sx = Math.sin(t * .7) * 5, sy = Math.cos(t * .55) * 4;
    for (const [t0, a, d] of SHK) { const u = p(t, t0, d); if (u > 0 && u < 1) { sx += Math.sin(t * 83) * a * (1 - u); sy += Math.cos(t * 71) * a * (1 - u); } }
    return [c[0], c[1], z, sx, sy, c[2]];
  }
  // objeto que se aproxima da borda some (nada cortado pela borda; nada à direita de x 960): desenha numa camada e aplica alfa
  const SXb = wx => 540 + (wx - CX) * CZB;
  function EA(x0, x1, fn) {
    const a = Math.min(cl((SXb(x0) - 4) / 30), cl((958 - SXb(x1)) / 30)); if (a <= 0) return;
    if (a >= 1) { fn(); return; }
    const tr = X.getTransform(); LX.setTransform(1, 0, 0, 1, 0, 0); LX.clearRect(0, 0, 1080, 1920); LX.setTransform(tr); LX.lineCap = 'butt';
    const X0 = X; X = LX; try { fn(); } finally { X = X0; }
    X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = a; X.drawImage(LY, 0, 0); X.restore();
  }

  // ---------- mundo ----------
  const ZA = 0, ZP = 1300, ZC = 2600, BWL = 3900, ZT = 5000, ZS = 6300, ZH = 7600, ZI = 8900;
  const SHELF = 676, CT = 800, LIP = 1090, CAB = 1126, FL = 1800;
  const PX = ZC + 520, PB = 990, PR = 205, PH = 228, PKY = .3, WYP = PB - PH + 46;

  // ---------- cenário escandinavo ----------
  function shelfItem(x, k, t) {
    const y = SHELF, a = cl((SY(y - 86) - 540) / 70); if (a <= 0) return;
    X.save(); X.globalAlpha *= a;
    const kind = k % 5;
    if (kind === 0) { // pote de vidro com ovos
      surf(rr(x - 34, y - 78, 68, 78, 12), x - 34, y - 78, 68, 78, ['rgba(255,255,255,.7)', 'rgba(214,236,244,.5)', 'rgba(120,160,180,.5)'], { hatch: false, specA: .8, lw: .7 });
      for (let j = 0; j < 3; j++) surf(ell(x - 14 + j * 14, y - 20 - (j % 2) * 16, 13, 16), x - 27 + j * 14, y - 36 - (j % 2) * 16, 26, 32, SHELL, { hatch: false, rim: false, lw: .4 });
      surf(rr(x - 38, y - 92, 76, 16, 6), x - 38, y - 92, 76, 16, OAKD, { hatch: false, spec: false, lw: .6 });
    } else if (kind === 1) { // xícara de cerâmica azul
      surf(rr(x - 30, y - 50, 60, 50, 14), x - 30, y - 50, 60, 50, BLUEC, { hatch: false, specA: .7, lw: .7 });
      X.beginPath(); X.arc(x + 34, y - 26, 14, -1.3, 1.3); X.lineWidth = 6 + LW * 1.4; X.strokeStyle = INK; X.stroke(); X.lineWidth = 6; X.strokeStyle = '#3f86b0'; X.stroke();
      surf(rr(x + 20, y - 74, 54, 74, 8), x + 20, y - 74, 54, 74, CREAM, { hatch: false, specA: .5, lw: .7 });
    } else if (kind === 2) { // vasinho com planta
      const sw = Math.sin(t * 1.6 + k) * .05;
      for (let j = 0; j < 5; j++) { X.save(); X.translate(x, y - 40); X.rotate(-.9 + j * .45 + sw); surf(ell(0, -28, 11, 28), -11, -56, 22, 56, ['#bfeaa0', '#57a63a', '#24611a'], { hatch: false, rim: false, lw: .5, specA: .5 }); line([0, -4, 0, -50], 2, 'rgba(230,255,210,.7)'); X.restore(); }
      surf(poly([x - 30, y - 44, x + 30, y - 44, x + 22, y, x - 22, y]), x - 30, y - 44, 60, 44, CREAM, { hatch: false, specA: .6, lw: .7 });
    } else if (kind === 3) { // potes empilhados
      surf(rr(x - 40, y - 34, 80, 34, 10), x - 40, y - 34, 80, 34, ['#fff8e8', '#f2d9a0', '#b8924a'], { hatch: false, specA: .6, lw: .7 });
      surf(rr(x - 32, y - 62, 64, 28, 10), x - 32, y - 62, 64, 28, BLUEC, { hatch: false, specA: .6, lw: .7 });
    } else { // garrafinha de azeite e tábua encostada
      surf(rr(x - 44, y - 86, 56, 86, 22), x - 44, y - 86, 56, 86, OAKD, { hatch: false, specA: .4, lw: .7 });
      surf(rr(x + 14, y - 64, 30, 64, 10), x + 14, y - 64, 30, 64, ['#fffbe0', '#e8d27a', '#9a8430'], { hatch: false, specA: .9, lw: .6 });
      surf(rr(x + 22, y - 78, 14, 16, 4), x + 22, y - 78, 14, 16, OAKD, { hatch: false, spec: false, lw: .5 });
    }
    X.restore();
  }
  function wall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(0, y0, 0, CT); g.addColorStop(0, '#3e7886'); g.addColorStop(1, '#79b0b9');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, CT - y0);
    // reboco suave
    for (let bx = Math.floor(x0 / 240) * 240; bx < x1; bx += 240) for (let j = 0; j < 4; j++) { const yy = y0 + rnd(bx * .01 + j) * (SHELF - y0); glow(bx + rnd(j * 3 + bx) * 240, yy, 90, '255,255,255', .05); }
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, CT - y0); X.clip();
    X.fillStyle = 'rgba(255,244,214,.16)';
    for (let bx = Math.floor(x0 / 760) * 760 - 760; bx < x1 + 400; bx += 760) { const sh = Math.sin(t * .35 + bx * .01) * 26; X.beginPath(); X.moveTo(bx + sh, y0); X.lineTo(bx + 230 + sh, y0); X.lineTo(bx - 160 + sh, CT); X.lineTo(bx - 390 + sh, CT); X.closePath(); X.fill(); }
    X.restore();
    // azulejo branco com rejunte azul
    const ty = SHELF + 16, tw = 42;
    X.fillStyle = '#b9d3da'; X.fillRect(x0, ty, x1 - x0, CT - ty);
    for (let r = 0; r * tw < CT - ty; r++) for (let x = Math.floor(x0 / tw) * tw; x < x1; x += tw) {
      const y = ty + r * tw, gg = X.createLinearGradient(x, y, x + tw, y + tw); gg.addColorStop(0, '#ffffff'); gg.addColorStop(1, '#e3edf0');
      X.fillStyle = gg; X.fillRect(x + 2, y + 2, tw - 4, Math.min(tw - 4, CT - y - 2)); X.fillStyle = 'rgba(255,255,255,.95)'; X.fillRect(x + 6, y + 6, tw * .3, 3);
    }
    X.fillStyle = 'rgba(30,40,50,.16)'; X.fillRect(x0, CT - 22, x1 - x0, 22);
    // prateleira de carvalho claro
    const sa = cl((SY(SHELF) - 540) / 70);
    if (sa > 0) {
      X.save(); X.globalAlpha *= sa;
      const sg = X.createLinearGradient(0, SHELF, 0, SHELF + 18); sg.addColorStop(0, '#f8e2b8'); sg.addColorStop(1, '#b98848'); X.fillStyle = sg; X.fillRect(x0, SHELF, x1 - x0, 18);
      line([x0, SHELF, x1, SHELF], 3, INK); line([x0, SHELF + 18, x1, SHELF + 18], 3, INK); line([x0, SHELF + 4, x1, SHELF + 4], 2, 'rgba(255,255,255,.7)');
      X.fillStyle = 'rgba(30,40,50,.18)'; X.fillRect(x0, SHELF + 18, x1 - x0, 10);
      X.restore();
      for (let sx = Math.floor(x0 / 230) * 230 + 115; sx < x1 + 120; sx += 230) shelfItem(sx + (rnd(sx * .01) - .5) * 40, Math.round(sx / 230), t);
    }
  }
  function counter(x0, x1, t) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CT, x1, 1920)) return;
    const g = X.createLinearGradient(0, CT, 0, LIP); g.addColorStop(0, '#d2a46a'); g.addColorStop(.35, '#ecc690'); g.addColorStop(1, '#f6dcae');
    X.fillStyle = g; X.fillRect(x0, CT, x1 - x0, LIP - CT);
    X.save(); X.beginPath(); X.rect(x0, CT, x1 - x0, LIP - CT); X.clip();
    X.strokeStyle = 'rgba(150,96,40,.22)'; X.lineWidth = 2.2;
    for (let k = 0; k < 11; k++) { X.beginPath(); for (let x = Math.floor(x0 / 40) * 40 - 40; x < x1 + 40; x += 40) { const yy = CT + 14 + k * 25 + Math.sin(x * .006 + k * 1.7) * 6 + Math.sin(x * .021 + k) * 2; x === Math.floor(x0 / 40) * 40 - 40 ? X.moveTo(x, yy) : X.lineTo(x, yy); } X.stroke(); }
    for (let bx = Math.floor(x0 / 520) * 520; bx < x1; bx += 520) { X.fillStyle = 'rgba(130,80,30,.25)'; X.beginPath(); X.ellipse(bx + 260 * rnd(bx), CT + 60 + rnd(bx * 2) * 180, 16, 6, 0, 0, TAU); X.fill(); }
    for (let bx = Math.floor(x0 / 1200) * 1200; bx < x1 + 600; bx += 600) glow(bx + 300, CT + 90, 300, '255,240,200', .14);
    const sw = ((t * 200) % 1600) - 400;
    for (let bx = Math.floor(x0 / 1600) * 1600; bx < x1 + 400; bx += 1600) { X.fillStyle = 'rgba(255,255,255,.16)'; X.beginPath(); X.moveTo(bx + sw, CT); X.lineTo(bx + sw + 90, CT); X.lineTo(bx + sw - 50, LIP); X.lineTo(bx + sw - 140, LIP); X.closePath(); X.fill(); }
    X.restore();
    line([x0, CT, x1, CT], LW, INK);
    const g2 = X.createLinearGradient(0, LIP, 0, CAB); g2.addColorStop(0, '#f8e2b8'); g2.addColorStop(.5, '#d9a868'); g2.addColorStop(1, '#a8743a'); X.fillStyle = g2; X.fillRect(x0, LIP, x1 - x0, CAB - LIP);
    line([x0, LIP + 5, x1, LIP + 5], 3, 'rgba(255,255,255,.8)'); line([x0, LIP, x1, LIP], LW, INK); line([x0, CAB, x1, CAB], LW, INK);
    if (vis(x0, CAB, x1, 1920)) {
      X.fillStyle = '#d8d0c0'; X.fillRect(x0, CAB, x1 - x0, FL - CAB);
      const dw = 360;
      for (let x = Math.floor(x0 / dw) * dw; x < x1; x += dw) {
        const dg = X.createLinearGradient(x, CAB, x + dw * .6, FL); dg.addColorStop(0, '#fffdf7'); dg.addColorStop(.6, '#f1ead9'); dg.addColorStop(1, '#d4c8ae');
        X.fillStyle = dg; X.fillRect(x + 8, CAB + 14, dw - 16, FL - CAB - 70);
        X.lineWidth = 3; X.strokeStyle = INK; X.strokeRect(x + 8, CAB + 14, dw - 16, FL - CAB - 70);
        X.strokeStyle = 'rgba(150,130,100,.35)'; X.lineWidth = 2; X.strokeRect(x + 26, CAB + 32, dw - 52, FL - CAB - 106);
        surf(rr(x + dw / 2 - 70, CAB + 50, 140, 16, 8), x + dw / 2 - 70, CAB + 50, 140, 16, OAKD, { hatch: false, spec: false, lw: .7 });
      }
      const sw2 = ((t * 260 + 700) % 1800) - 400;
      for (let bx = Math.floor(x0 / 1800) * 1800; bx < x1 + 400; bx += 1800) { X.fillStyle = 'rgba(255,246,220,.28)'; X.beginPath(); X.moveTo(bx + sw2, CAB); X.lineTo(bx + sw2 + 140, CAB); X.lineTo(bx + sw2 + 20, FL); X.lineTo(bx + sw2 - 120, FL); X.closePath(); X.fill(); }
      X.fillStyle = 'rgba(30,20,10,.16)'; X.fillRect(x0, CAB, x1 - x0, 14);
      const kg = X.createLinearGradient(0, FL - 42, 0, FL); kg.addColorStop(0, '#e2b878'); kg.addColorStop(1, '#94622c'); X.fillStyle = kg; X.fillRect(x0, FL - 42, x1 - x0, 42); line([x0, FL - 42, x1, FL - 42], 3, INK);
      for (let r = 0; r < 14; r++) for (let x = Math.floor(x0 / 260) * 260 - 130 * (r % 2); x < x1; x += 260) { const y = FL + r * 46, pg = X.createLinearGradient(x, y, x, y + 46); pg.addColorStop(0, r % 2 ? '#f2d6a6' : '#e8c48c'); pg.addColorStop(1, '#c99a5e'); X.fillStyle = pg; X.fillRect(x, y, 258, 44); X.fillStyle = 'rgba(255,255,255,.3)'; X.fillRect(x + 10, y + 6, 90, 3); }
      line([x0, FL, x1, FL], LW, INK);
    }
  }

  // ---------- objetos de recheio entre zonas (transições nunca vazias) ----------
  function mug(x, t) {
    const by = 1030; if (!vis(x - 120, 700, x + 120, by + 40)) return;
    shadow(x, by + 4, 90, 14, .3);
    X.beginPath(); X.arc(x + 70, by - 70, 30, -1.4, 1.4); X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#3f86b0'; X.stroke();
    surf(rr(x - 70, by - 140, 140, 140, 26), x - 70, by - 140, 140, 140, BLUEC, { specA: .7 });
    for (let k = 0; k < 14; k++) { X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.arc(x - 60 + rnd(k * 2.1) * 120, by - 130 + rnd(k * 3.3) * 120, 2.5, 0, TAU); X.fill(); }
    steam(x, by - 150, 120, t, 3, .5, 24, '255,255,255', 9);
  }
  function plant(x, t) {
    const by = 1040; if (!vis(x - 140, 600, x + 140, by + 40)) return;
    shadow(x, by + 4, 100, 14, .3);
    for (let j = 0; j < 9; j++) { X.save(); X.translate(x, by - 110); X.rotate(-1.25 + j * .31 + Math.sin(t * 1.3 + j) * .05); surf(ell(0, -60, 20, 60), -20, -120, 40, 120, ['#c6ec9e', '#5fae3c', '#2b6a1a'], { hatch: false, rim: false, lw: .6, specA: .5 }); line([0, -10, 0, -110], 2.5, 'rgba(230,255,210,.7)'); X.restore(); }
    surf(poly([x - 76, by - 120, x + 76, by - 120, x + 60, by, x - 60, by]), x - 76, by - 120, 152, 120, CREAM, { specA: .5 });
    line([x - 72, by - 96, x + 72, by - 96], 6, '#3f86b0');
  }
  function carton(x, t, f) {
    const by = 1040; if (!f && !vis(x - 200, 800, x + 200, by + 40)) return;
    shadow(x, by + 4, 190, 16, .3);
    surf(poly([x - 180, by - 70, x + 180, by - 70, x + 166, by, x - 166, by]), x - 180, by - 70, 360, 70, ['#e4d8c4', '#c9b79a', '#8c7a5c'], { specA: .3 });
    for (let k = 0; k < 6; k++) { const ex = x - 150 + k * 60, b = Math.sin(t * 2 + k) * 2; surf(ell(ex, by - 98 + b, 26, 34), ex - 26, by - 132 + b, 52, 68, SHELL, { hatch: false, lw: .6, specA: .7 }); }
    surf(poly([x - 180, by - 70, x + 180, by - 70, x + 172, by - 46, x - 172, by - 46]), x - 180, by - 70, 360, 24, ['#efe4d2', '#d7c7ac', '#a8987c'], { hatch: false, spec: false, lw: .7 });
  }
  function kettle(x, t) {
    const by = 1040; if (!vis(x - 180, 650, x + 180, by + 40)) return;
    shadow(x, by + 4, 150, 16, .3);
    X.beginPath(); X.moveTo(x - 80, by - 200); X.quadraticCurveTo(x, by - 300, x + 80, by - 200); X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#c08e52'; X.stroke();
    surf(poly([x + 100, by - 90, x + 190, by - 170, x + 200, by - 160, x + 120, by - 60]), x + 100, by - 170, 100, 110, CREAM, { hatch: false, lw: .8 });
    surf(() => { X.moveTo(x - 120, by); X.bezierCurveTo(x - 140, by - 120, x - 90, by - 200, x, by - 200); X.bezierCurveTo(x + 90, by - 200, x + 140, by - 120, x + 120, by); X.closePath(); }, x - 140, by - 200, 280, 200, CREAM, { specA: .7 });
    surf(ell(x, by - 200, 40, 12), x - 40, by - 212, 80, 24, OAKD, { hatch: false, lw: .6 });
    line([x - 118, by - 30, x + 118, by - 30], 8, '#3f86b0');
  }

  // ---------- ovo ----------
  const eggP = (rx, ry) => () => { X.moveTo(0, -ry); X.bezierCurveTo(rx * .8, -ry, rx, -ry * .2, rx, ry * .2); X.bezierCurveTo(rx, ry * .76, rx * .56, ry, 0, ry); X.bezierCurveTo(-rx * .56, ry, -rx, ry * .76, -rx, ry * .2); X.bezierCurveTo(-rx, -ry * .2, -rx * .8, -ry, 0, -ry); X.closePath(); };
  const CRN = [], CRT = [];
  function crackSet(list, n, sd, cx, cy, spread, len) {
    for (let k = 0; k < n; k++) {
      let x = cx + (rnd(sd + k * 1.7) - .5) * spread, y = cy + (rnd(sd + k * 2.9) - .5) * spread * 1.2; const pts = [x, y];
      let a = rnd(sd + k * 4.1) * TAU;
      for (let s = 0; s < 4; s++) { a += (rnd(sd + k * 7 + s) - .5) * 1.6; x += Math.cos(a) * len; y += Math.sin(a) * len; pts.push(x, y); }
      list.push(pts);
    }
  }
  function cracksDraw(list, rx, ry, amt) {
    const n = list.length * amt;
    for (let k = 0; k < Math.ceil(n); k++) {
      const f = cl(n - k), pts = list[k], m = Math.max(2, Math.round(pts.length / 2 * f)), q = [];
      for (let i = 0; i < m; i++) q.push(pts[i * 2] * rx, pts[i * 2 + 1] * ry);
      line(q, 3.4, 'rgba(70,50,30,.85)'); X.save(); X.translate(1.5, 1.5); line(q, 1.3, 'rgba(255,255,255,.9)'); X.restore();
    }
  }
  function egg(x, y, rx, ry, rot, o = {}) {
    X.save(); X.translate(x, y); X.rotate(rot || 0); if (o.sx) X.scale(o.sx, o.sy || o.sx);
    const P = eggP(rx, ry);
    surf(P, -rx, -ry, 2 * rx, 2 * ry, o.peeled ? WHITE : SHELL, { specA: o.peeled ? .95 : .6, lw: o.lw || 1, rimC: o.peeled ? 'rgba(200,230,255,.6)' : 'rgba(255,210,150,.5)', hatch: o.hatch });
    X.save(); X.beginPath(); P(); X.clip();
    if (!o.peeled) for (let k = 0; k < 22; k++) { X.fillStyle = 'rgba(160,120,70,.22)'; X.beginPath(); X.arc((rnd(k * 2.3) - .5) * rx * 1.7, (rnd(k * 3.9) - .5) * ry * 1.7, 1.6 + rnd(k) * 1.6, 0, TAU); X.fill(); }
    if (o.peeled) { X.fillStyle = 'rgba(255,255,255,.85)'; X.beginPath(); X.ellipse(-rx * .42, -ry * .3, rx * .14, ry * .32, .25, 0, TAU); X.fill(); X.fillStyle = 'rgba(190,220,240,.25)'; X.beginPath(); X.ellipse(rx * .4, ry * .4, rx * .5, ry * .4, 0, 0, TAU); X.fill(); }
    if (o.inner) o.inner(rx, ry);
    if (o.tap) cracksDraw(CRT, rx, ry, o.tap);
    if (o.net) cracksDraw(CRN, rx, ry, o.net);
    X.restore();
    X.restore();
  }
  // gancho: ovo mal descascado
  const PATCH = [
    { pts: [-.7, -.55, -.35, -.78, -.05, -.62, -.12, -.3, -.45, -.18, -.72, -.28], c: [-.36, -.48] },
    { pts: [.42, -.18, .78, -.3, .98, .05, .9, .35, .6, .38, .45, .12], c: [.7, .05] },
    { pts: [-.55, .45, -.2, .38, .05, .6, -.1, .88, -.45, .82], c: [-.25, .62] }
  ];
  const CRAT = [
    { pts: [.1, -.75, .35, -.7, .42, -.45, .2, -.38, .05, -.52], c: [.24, -.56] },
    { pts: [-.92, .12, -.68, .08, -.6, .3, -.82, .42, -.97, .3], c: [-.8, .24] },
    { pts: [.4, .45, .66, .5, .62, .72, .38, .7], c: [.52, .6] }
  ];
  const jag = (pts, rx, ry, sd, amp = .05) => () => { const n = pts.length / 2; for (let i = 0; i < n; i++) { const a = [pts[i * 2], pts[i * 2 + 1]], b = [pts[(i + 1) % n * 2], pts[(i + 1) % n * 2 + 1]]; for (let s = 0; s < 3; s++) { const u = s / 3, jx = (rnd(sd + i * 3 + s) - .5) * amp, jy = (rnd(sd + i * 5 + s) - .5) * amp; const px = (lerp(a[0], b[0], u) + jx) * rx, py = (lerp(a[1], b[1], u) + jy) * ry; i === 0 && s === 0 ? X.moveTo(px, py) : X.lineTo(px, py); } } X.closePath(); };
  function crater(c, rx, ry, k) {
    const P = jag(c.pts, rx, ry, 30 + k * 9, .08);
    X.save(); X.beginPath(); P(); X.fillStyle = '#dfe7ec'; X.fill(); X.clip();
    X.save(); X.translate(-rx * .06, -ry * .06); X.beginPath(); P(); X.lineWidth = 18; X.strokeStyle = 'rgba(110,130,150,.35)'; X.stroke(); X.restore();
    X.save(); X.translate(rx * .05, ry * .05); X.beginPath(); P(); X.lineWidth = 8; X.strokeStyle = 'rgba(255,255,255,.95)'; X.stroke(); X.restore();
    for (let j = 0; j < 6; j++) { X.fillStyle = 'rgba(150,165,180,.35)'; X.beginPath(); X.arc(c.c[0] * rx + (rnd(j + k) - .5) * rx * .3, c.c[1] * ry + (rnd(j * 2 + k) - .5) * ry * .2, 3, 0, TAU); X.fill(); }
    X.restore();
    X.beginPath(); P(); X.lineWidth = 2.4; X.strokeStyle = 'rgba(30,22,18,.75)'; X.stroke();
  }
  function patch(pc, rx, ry, k) {
    const P = jag(pc.pts, rx, ry, 70 + k * 11, .06);
    X.save(); X.beginPath(); P(); X.lineWidth = 9; X.strokeStyle = 'rgba(255,255,255,.95)'; X.stroke(); X.restore();
    surf(P, Math.min(...pc.pts.filter((v, i) => i % 2 === 0)) * rx, Math.min(...pc.pts.filter((v, i) => i % 2)) * ry, rx * .6, ry * .5, SHELL, { hatch: false, rim: false, lw: .62, specA: .5 });
    X.save(); X.beginPath(); P(); X.clip(); for (let j = 0; j < 6; j++) { X.fillStyle = 'rgba(160,120,70,.3)'; X.beginPath(); X.arc(pc.c[0] * rx + (rnd(j * 3 + k) - .5) * rx * .4, pc.c[1] * ry + (rnd(j * 7 + k) - .5) * ry * .3, 2, 0, TAU); X.fill(); }
    line([pc.c[0] * rx - rx * .15, pc.c[1] * ry - ry * .05, pc.c[0] * rx + rx * .05, pc.c[1] * ry + ry * .06], 2.2, 'rgba(90,60,30,.7)'); X.restore();
  }
  // ovo cortado ao meio (face de corte para cima)
  function halfEgg(x, y, rx, kind, o = {}) {
    const fy = rx * .42, dep = rx * .72, s = o.s === undefined ? 1 : o.s; if (s <= 0) return;
    X.save(); X.translate(x, y); X.scale(s, s); if (o.rot) X.rotate(o.rot);
    if (o.shadow !== false) shadow(0, dep * .92, rx * 1.08, rx * .17, .3);
    const body = () => { X.moveTo(-rx, 0); X.bezierCurveTo(-rx, dep * .78, -rx * .5, dep, 0, dep); X.bezierCurveTo(rx * .5, dep, rx, dep * .78, rx, 0); X.ellipse(0, 0, rx, fy, 0, 0, Math.PI, true); X.closePath(); };
    surf(body, -rx, -fy, 2 * rx, fy + dep, WHITE, { specA: .8, rimC: 'rgba(200,230,255,.6)' });
    surf(ell(0, 0, rx * .95, fy * .9), -rx * .95, -fy * .9, rx * 1.9, fy * 1.8, ['#ffffff', '#f8f6ef', '#dcd8cc'], { hatch: false, rim: false, spec: false, lw: .5 });
    X.save(); X.beginPath(); X.ellipse(0, 0, rx * .95, fy * .9, 0, 0, TAU); X.clip(); X.fillStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.ellipse(-rx * .2, -fy * .55, rx * .55, fy * .2, 0, 0, TAU); X.fill(); X.restore();
    const yr = rx * .5, yf = yr * .44, yc = fy * .05;
    if (kind === 'verde') {
      surf(ell(0, yc, yr * 1.1, yf * 1.1), -yr * 1.1, yc - yf * 1.1, yr * 2.2, yf * 2.2, ['#a3ad86', '#7c8a5c', '#4f5a38'], { hatch: false, rim: false, spec: false, lw: .55 });
      surf(ell(0, yc, yr * .82, yf * .82), -yr * .82, yc - yf * .82, yr * 1.64, yf * 1.64, Y_VERDE, { hatch: false, rim: false, lw: .3, specA: .25 });
      X.save(); X.beginPath(); X.ellipse(0, yc, yr * .96, yf * .96, 0, 0, TAU); X.lineWidth = yr * .09; X.strokeStyle = 'rgba(90,110,70,.7)'; X.stroke(); X.restore();
    } else if (kind === 'dura' || kind === 'hero') {
      const pal = kind === 'hero' ? Y_HERO : Y_DURA;
      if (kind === 'hero' && o.glow) glow(0, yc, yr * 2.4, '255,214,60', .45 * o.glow);
      surf(ell(0, yc, yr, yf), -yr, yc - yf, yr * 2, yf * 2, pal, { hatch: false, rim: false, lw: .55, specA: kind === 'hero' ? .75 : .45 });
      X.save(); X.beginPath(); X.ellipse(0, yc, yr, yf, 0, 0, TAU); X.clip(); for (let k = 0; k < 16; k++) { X.fillStyle = k % 2 ? 'rgba(255,255,220,.55)' : 'rgba(190,130,10,.28)'; X.beginPath(); X.arc((rnd(k * 2.7) - .5) * yr * 1.6, yc + (rnd(k * 4.1) - .5) * yf * 1.6, yr * .05, 0, TAU); X.fill(); } X.restore();
    } else if (kind === 'cremosa') {
      surf(ell(0, yc - 2, yr * 1.02, yf * 1.08), -yr, yc - yf, yr * 2, yf * 2.1, Y_CREM, { hatch: false, rim: false, lw: .55, specA: .5 });
      X.save(); X.beginPath(); X.ellipse(0, yc, yr * .55, yf * .5, 0, 0, TAU); X.fillStyle = 'rgba(200,90,10,.35)'; X.fill(); X.restore();
      X.fillStyle = 'rgba(255,250,230,.75)'; X.beginPath(); X.ellipse(-yr * .35, yc - yf * .35, yr * .22, yf * .2, 0, 0, TAU); X.fill();
    } else { // mole: gema líquida brilhante, escorrendo
      const dr = o.drip || 0;
      if (dr > 0) {
        const L = dep * 1.05 * dr, wd = yr * .34;
        const dp = () => { X.moveTo(-wd, yc + yf * .6); X.bezierCurveTo(-wd, fy, -wd * .7, fy + L * .5, -wd * .55, fy + L * .8); X.arc(0, fy + L * .8, wd * .55, Math.PI, 0, true); X.bezierCurveTo(wd * .7, fy + L * .5, wd, fy, wd, yc + yf * .6); X.closePath(); };
        surf(dp, -wd, yc, wd * 2, fy + L, Y_MOLE, { hatch: false, rim: false, lw: .55, specA: .9 });
        line([-wd * .4, fy + 4, -wd * .3, fy + L * .7], 4, 'rgba(255,250,220,.85)');
      }
      surf(ell(0, yc - yf * .25, yr * 1.04, yf * 1.25), -yr, yc - yf * 1.5, yr * 2, yf * 2.5, Y_MOLE, { hatch: false, rim: false, lw: .55, specA: 1 });
      X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.ellipse(-yr * .38, yc - yf * .8, yr * .26, yf * .28, -.2, 0, TAU); X.fill();
      X.fillStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.arc(yr * .4, yc - yf * .2, yr * .07, 0, TAU); X.fill();
    }
    X.restore();
  }

  // ---------- mãos (pele contínua: contorno só por fora) ----------
  function limbs(parts, nails = []) {
    const pl = pts => { X.beginPath(); X.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) X.lineTo(pts[i], pts[i + 1]); };
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    parts.forEach(([pts, w]) => { for (let i = 0; i < pts.length; i += 2) { x0 = Math.min(x0, pts[i] - w / 2); y0 = Math.min(y0, pts[i + 1] - w / 2); x1 = Math.max(x1, pts[i] + w / 2); y1 = Math.max(y1, pts[i + 1] + w / 2); } });
    X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
    parts.forEach(([pts, w]) => { pl(pts); X.lineWidth = w + LW * 2.2; X.strokeStyle = INK; X.stroke(); });
    const g = X.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, SKIN[0]); g.addColorStop(.6, SKIN[1]); g.addColorStop(1, SKIN[2]);
    parts.forEach(([pts, w]) => { pl(pts); X.lineWidth = w; X.strokeStyle = g; X.stroke(); });
    parts.forEach(([pts, w]) => { X.save(); X.translate(w * .14, w * .2); pl(pts); X.lineWidth = w * .4; X.strokeStyle = 'rgba(170,80,40,.2)'; X.stroke(); X.restore(); });
    parts.forEach(([pts, w]) => { X.save(); X.translate(-w * .12, -w * .22); pl(pts); X.lineWidth = w * .14; X.strokeStyle = 'rgba(255,244,232,.75)'; X.stroke(); X.restore(); });
    nails.forEach(([x, y, a, w]) => { X.save(); X.translate(x, y); X.rotate(a); surf(rr(-w * .55, -w * .32, w * .9, w * .64, w * .3), -w * .55, -w * .32, w * .9, w * .64, ['#fff4f0', '#f6cfc4', '#c98f80'], { hatch: false, rim: false, lw: .45, specA: .9 }); X.restore(); });
    X.restore();
  }

  // ---------- 1. gancho (ZA): ovo mal descascado no pires ----------
  function saucer(x, by, s) {
    X.save(); X.translate(x, by); X.scale(s, s);
    shadow(0, 8, 250, 30, .32);
    surf(() => { X.ellipse(0, 0, 240, 44, 0, 0, TAU); }, -240, -44, 480, 88, CREAM, { specA: .5 });
    X.beginPath(); X.ellipse(0, -6, 196, 32, 0, 0, TAU); X.lineWidth = 7; X.strokeStyle = '#3f86b0'; X.stroke();
    X.beginPath(); X.ellipse(0, -6, 150, 22, 0, 0, TAU); X.fillStyle = 'rgba(200,190,170,.35)'; X.fill();
    X.restore();
  }
  function hookEgg(t) {
    const cx = ZA + 540, by = 1024, rx = 120, ry = 160;
    const pull = p(t, T.casca - .06, .45), grab = p(t, T.gruda - .12, .4);
    const sq = bump(t, T.casca - .02, .3), wob = Math.sin((t - T.casca) * 26) * .06 * Math.exp(-Math.max(0, t - T.casca) * 5) * (t > T.casca ? 1 : 0);
    const ent = p(t, 0, .34), sc = lerp(.8, 1, E.back(ent)) * (1 + .04 * bump(t, T.ovo - .03, .3) + .03 * bump(t, T.gruda - .02, .3));
    X.save(); X.translate(cx, by); X.scale(sc, sc); X.rotate(wob);
    egg(0, -ry - 6, rx, ry, -.04, {
      peeled: true, inner: (a, b) => {
        CRAT.forEach((c, k) => crater(c, a, b, k));
        if (pull > .3) crater({ pts: [.4, -.12, .82, -.24, .96, .06, .88, .3, .58, .34, .46, .1], c: [.68, .06] }, a, b, 7);
        PATCH.forEach((pc, k) => { if (k === 1 && pull > .3) return; patch(pc, a, b, k); });
      }
    });
    X.restore();
    // casca + clara arrancadas, presas nos dedos
    const [fx, fy] = pinchTip(t);
    if (pull > .3) {
      X.save(); X.translate(fx + 6, fy + 8); X.rotate(.35);
      const ch = jag([-.25, -.2, .2, -.26, .32, .1, .1, .3, -.24, .22], 80, 70, 91, .1);
      surf(ch, -24, -20, 48, 40, WHITE, { hatch: false, lw: .7, specA: .9 });
      X.scale(.9, .9); patch({ pts: [-.3, -.26, .25, -.3, .34, .14, .02, .3, -.3, .18], c: [0, 0] }, 70, 60, 4);
      X.restore();
      for (let k = 0; k < 7; k++) { const u = p(t, T.casca - .02, .5); if (u <= 0 || u >= 1) continue; const a = -.9 + k * .3; X.save(); X.translate(fx - 40 + Math.cos(a) * 120 * u, fy + Math.sin(a) * 90 * u + 120 * u * u); X.rotate(u * 6 + k); surf(poly([-7, -5, 6, -7, 8, 5, -5, 6]), -8, -7, 16, 13, SHELL, { hatch: false, rim: false, spec: false, lw: .4 }); X.restore(); }
    }
  }
  function pinchTip(t) {
    // ponta dos dedos (mundo) ao longo do tempo
    const gx = ZA + 540 + 102, gy = 1024 - 160 - 6 - 10;
    return track(t, [[T.gruda - .35, gx + 420, gy - 40], [T.gruda - .02, gx + 6, gy], [T.na, gx - 2, gy + 6], [T.casca - .06, gx, gy], [T.casca + .3, gx + 150, gy - 60], [T.e + .05, gx + 170, gy - 70], [T.e + .35, gx + 600, gy - 120]]);
  }
  function pinchHand(t) {
    if (t < T.gruda - .4 || t > T.e + .4) return;
    const [x, y] = pinchTip(t), close = E.io(p(t, T.gruda - .05, .2)) * (1 - E.io(p(t, T.e, .2))), jig = (t > T.gruda && t < T.casca) ? Math.sin(t * 40) * 3 : 0;
    X.save(); X.translate(x + jig, y); X.rotate(-.12);
    const op = 22 * (1 - close);
    limbs([
      [[300, 30, 560, 0, 900, -40], 150],
      [[150, 14, 250, 22], 124],
      [[150, 44, 190, 70, 240, 66], 44],
      [[4, 10 + op, 60, 44 + op * .5, 140, 54], 46],
      [[0, -8 - op, 60, -40 - op * .5, 130, -50, 190, -24], 40]
    ], [[6, -10 - op, Math.PI + .5, 26], [10, 12 + op, Math.PI - .5, 28]]);
    line([118, -44, 126, -30], 2.5, 'rgba(120,60,30,.5)'); line([96, 46, 104, 60], 2.5, 'rgba(120,60,30,.5)');
    X.restore();
  }
  function hookScene(t) {
    if (t > 3.5 || !vis(ZA - 100, 0, ZA + 1180, 1920)) return;
    const split = p(t, T.e + .02, .3), cx = ZA + 540;
    saucer(cx, 1030, 1);
    if (split <= 0) { hookEgg(t); pinchHand(t); return; }
    pinchHand(t);
    // faca passa e o ovo abre em duas metades com anel verde
    const kn = p(t, T.e - .06, .22);
    if (kn > 0 && kn < 1) { X.save(); X.globalAlpha = Math.sin(kn * Math.PI); line([cx - 200, 760 + 380 * kn, cx + 200, 820 + 380 * kn - 120], 10, '#ffffff'); X.restore(); }
    const sp = E.back(split);
    halfEgg(cx - 150 * sp, 966 - 30 * (1 - sp), 128, 'verde', { s: lerp(.6, 1, sp), rot: -.08 * (1 - sp) });
    halfEgg(cx + 150 * sp, 966 - 30 * (1 - sp), 128, 'verde', { s: lerp(.6, 1, sp), rot: .08 * (1 - sp) });
    if (split < .34) { X.save(); X.globalAlpha = 1 - split * 3; egg(cx, 1024 - 166, 120, 160, 0, { peeled: true }); X.restore(); }
  }
  function hookLupa(t) {
    const a = E.back(p(t, T.verde - .12, .32)) * (1 - E.i(p(t, 2.94, .12)));
    if (a <= 0) return;
    const hx2 = SXw(ZA + 690), hy = SY(966);
    X.save(); X.translate(hx2, hy); X.scale(a, a); X.translate(-hx2, -hy);
    lupa(hx2, hy, 118, () => { X.translate(hx2, hy); X.scale(1.9, 1.9); X.translate(-hx2, -hy); halfEgg(hx2, hy + 4, 128 * CZ * .62, 'verde', { shadow: false }); }, .6);
    X.restore();
    const xs = p(t, T.verde + .04, .18);
    if (xs > 0) { X.save(); X.globalAlpha = 1 - p(t, 2.94, .12); bigX(hx2, hy, .5 * lerp(1.4, 1, E.o(xs)), xs, 150, 120); X.restore(); ring(t, hx2, hy, T.verde + .04, 90, 230, RED, .5); }
  }

  // ---------- 2. PARA! água fria (ZP) ----------
  function coldScene(t) {
    if (t < 2.9 || t > 5.4 || !vis(ZP, 0, ZP + 1100, 1920)) return;
    const cx = ZP + 520, by = 1040, R = 200, H = 190, ky = .3, wy = by - H + 40;
    shadow(cx, by + 8, 260, 30, .32);
    // cabo longo para a esquerda
    X.save(); X.translate(cx - R + 10, by - H + 40); X.rotate(-.08);
    surf(rr(-200, -20, 210, 40, 18), -200, -20, 210, 40, BLK, { hatch: false, specA: .45 });
    surf(rr(-12, -26, 40, 52, 8), -12, -26, 40, 52, STEEL, { hatch: false, lw: .7 }); X.restore();
    X.save(); X.translate(cx, by);
    const ig = X.createLinearGradient(0, -H - R * ky, 0, -H + R * ky); ig.addColorStop(0, '#5a6470'); ig.addColorStop(1, '#b8c2cc');
    X.fillStyle = ig; X.beginPath(); X.ellipse(0, -H, R, R * ky, 0, 0, TAU); X.fill();
    const wyR = wy - by, wg = X.createRadialGradient(-60, wyR - 20, 10, 0, wyR, R);
    wg.addColorStop(0, '#d8f2ff'); wg.addColorStop(.6, '#7cc4ea'); wg.addColorStop(1, '#3f8fc0');
    X.fillStyle = wg; X.beginPath(); X.ellipse(0, wyR, R - 14, (R - 14) * ky, 0, 0, TAU); X.fill();
    X.save(); X.beginPath(); X.ellipse(0, wyR, R - 14, (R - 14) * ky, 0, 0, TAU); X.clip();
    const eu = p(t, T.ovo2 - .1, .4);
    if (eu >= 1) { X.save(); X.globalAlpha = .75; egg(30, wyR + 30 + Math.sin(t * 2) * 3, 56, 72, .4, {}); X.restore(); X.fillStyle = 'rgba(120,190,230,.35)'; X.fillRect(-R, wyR - 60, 2 * R, 140); }
    X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 3; for (let k = 0; k < 3; k++) { const u = (t * .6 + k / 3) % 1; X.globalAlpha = 1 - u; X.beginPath(); X.ellipse(-40 + k * 50, wyR, 20 + 120 * u, (20 + 120 * u) * ky, 0, 0, TAU); X.stroke(); } X.globalAlpha = 1;
    X.restore();
    for (let k = 0; k < 2; k++) { const u = p(t, 3.3 + k * .14, .3); if (u <= 0) continue; ice(-80 + k * 150, lerp(-420, wyR - 4, E.i(u)) + (u >= 1 ? Math.sin(t * 2 + k) * 4 : 0), .9, (k - .5) * .4 + (u < 1 ? (1 - u) * 2 : 0), t, k); }
    const front = frust(R, R * .94, H, ky);
    X.beginPath(); front(); X.fillStyle = metalH(-R, R); X.fill();
    X.save(); X.beginPath(); front(); X.clip(); hatchR(front, -R, -H, 2 * R, H + 60); X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(-R * .45, -H * .5, 22, H * .34, 0, 0, TAU); X.fill(); glow(R * .7, -H * .4, 130, '200,230,255', .3); X.restore();
    X.beginPath(); front(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.beginPath(); X.ellipse(0, -H, R, R * ky, 0, 0, TAU); X.lineWidth = 9 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 9; X.strokeStyle = metalH(-R, R); X.stroke();
    X.restore();
    // ovo caindo
    if (eu > 0 && eu < 1) { egg(cx + 30, lerp(by - 560, wy + 10, E.i(eu)), 56, 72, eu * 3, {}); }
    const sp = p(t, T.ovo2 + .28, .45); if (sp > 0 && sp < 1) for (let k = 0; k < 9; k++) { const a = -Math.PI * (.1 + .8 * k / 8); waterDrop(cx + 30 + Math.cos(a) * 140 * sp, wy - 10 + Math.sin(a) * 120 * sp + 160 * sp * sp, .8, 1 - sp); }
    // termômetro azul de vidro preso na borda
    const tx = cx + 150, ty = by - H - 210;
    X.save(); X.translate(tx, ty); X.rotate(.12);
    surf(rr(-18, 0, 36, 330, 18), -18, 0, 36, 330, ['rgba(255,255,255,.85)', 'rgba(220,240,250,.7)', 'rgba(140,180,200,.7)'], { hatch: false, specA: .9, lw: .8 });
    const lv = 230 - 60 * E.io(p(t, T.agua - .1, .4));
    X.fillStyle = '#2f7fd0'; X.beginPath(); X.roundRect(-6, lv, 12, 300 - lv, 6); X.fill();
    surf(ell(0, 312, 20, 20), -20, 292, 40, 40, ['#8cc8ff', '#2f7fd0', '#13457a'], { hatch: false, lw: .7, specA: .9 });
    for (let k = 0; k < 9; k++) line([8, 40 + k * 26, 16, 40 + k * 26], 2.5, INK);
    X.restore();
    const xs = p(t, T.agua - .02, .2); if (xs > 0) { X.save(); X.globalAlpha = 1 - p(t, 4.8, .1); bigX(cx, by - 120, .62 * lerp(1.4, 1, E.o(xs)), xs, 240, 160); X.restore(); ring(t, cx, by - 120, T.agua, 110, 230, RED, .5); }
    const sa = p(t, T.agua - .05, .3); if (sa > 0) for (let k = 0; k < 4; k++) { const u = (t * .5 + k / 4) % 1; snowflake(cx - 170 + k * 110, wy - 40 - u * 140, 13, .85 * Math.sin(u * Math.PI) * sa); }
  }

  // ---------- 3–4. cooktop de indução + panela esmaltada (ZC) ----------
  function heatLvl(t) { const on = E.o(p(t, T.ferve - .05, .3)); return on * (9 - 5 * E.io(p(t, T.abaixa + .05, T.fogo - T.abaixa + .05))) * (1 - p(t, 16.6, .3)); }
  function boil(t) { const h = heatLvl(t) / 9; return E.io(p(t, T.ferve, .5)) * (h > .6 ? 1 : .35 + .1 * Math.sin(t * 3)); }
  function cooktop(t) {
    const x0 = PX - 330, x1 = PX + 330, yb = 862, yf = 1060;
    shadow((x0 + x1) / 2, yf + 14, 480, 24, .35);
    const top = poly([x0 + 40, yb, x1 - 40, yb, x1, yf, x0, yf]);
    X.beginPath(); top(); const g = X.createLinearGradient(0, yb, 0, yf); g.addColorStop(0, '#30353c'); g.addColorStop(1, '#0c0e11'); X.fillStyle = g; X.fill();
    X.save(); X.beginPath(); top(); X.clip();
    // reflexos do vidro
    const sw = ((t * 90) % 1400) - 300;
    X.fillStyle = 'rgba(255,255,255,.09)'; X.beginPath(); X.moveTo(x0 + sw, yb); X.lineTo(x0 + sw + 140, yb); X.lineTo(x0 + sw + 40, yf); X.lineTo(x0 + sw - 100, yf); X.closePath(); X.fill();
    X.fillStyle = 'rgba(160,200,230,.10)'; X.beginPath(); X.moveTo(x0 + 60, yb + 6); X.lineTo(x1 - 60, yb + 6); X.lineTo(x1 - 70, yb + 22); X.lineTo(x0 + 70, yb + 22); X.closePath(); X.fill();
    // zonas
    const H = heatLvl(t) / 9;
    for (const [zx, zr] of [[PX, 250]]) { X.beginPath(); X.ellipse(zx, 975, zr, zr * .28, 0, 0, TAU); X.lineWidth = 3; X.strokeStyle = 'rgba(200,210,220,.35)'; X.stroke(); X.beginPath(); X.ellipse(zx, 975, zr * .82, zr * .82 * .28, 0, 0, TAU); X.lineWidth = 1.6; X.stroke(); }
    if (H > 0) { glow(PX, 980, 330, '255,60,30', .55 * H); X.beginPath(); X.ellipse(PX, 978, 252, 72, 0, 0, TAU); X.lineWidth = 10; X.strokeStyle = `rgba(255,${Math.round(80 + 90 * (1 - H))},40,${.9 * Math.min(1, H * 1.5)})`; X.stroke(); X.lineWidth = 3; X.strokeStyle = `rgba(255,230,190,${.8 * H})`; X.stroke(); }
    // painel touch
    const py = 1036, ab = bump(t, T.abaixa - .02, .22) + bump(t, T.abaixa + .22, .2) + bump(t, T.fogo - .04, .2);
    X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.roundRect(PX - 290, py - 18, 540, 36, 18); X.fill();
    txt('−', PX - 200, py, 34, { fill: `rgba(255,255,255,${.7 + .3 * ab})`, w: 800 }); txt('+', PX + 150, py, 32, { fill: 'rgba(255,255,255,.7)' });
    const lvl = heatLvl(t);
    for (let k = 0; k < 9; k++) { const on = k < Math.round(lvl); X.fillStyle = on ? (k > 5 ? '#ff5a3c' : '#ff9a3c') : 'rgba(255,255,255,.22)'; X.beginPath(); X.arc(PX - 146 + k * 32, py, on ? 8 : 6, 0, TAU); X.fill(); if (on) glow(PX - 146 + k * 32, py, 22, '255,120,60', .5); }
    if (lvl > .1) { txt(String(Math.max(1, Math.round(lvl))), PX + 215, py, 40, { fill: '#ff4a2c', w: 800 }); glow(PX + 215, py, 36, '255,70,40', .5); }
    X.restore();
    X.beginPath(); top(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    surf(rr(x0, yf, x1 - x0, 16, 4), x0, yf, x1 - x0, 16, ['#6a7078', '#2a2e34', '#0a0b0d'], { hatch: false, spec: false, rim: false, lw: .8 });
    line([x0 + 6, yf + 3, x1 - 6, yf + 3], 2, 'rgba(255,255,255,.4)');
  }
  const POT_EGGS = [];
  function potEggPos(k, t) { const e = POT_EGGS[k]; return [PX + e.x + Math.sin(t * 2.4 + k) * 4 * boil(t), WYP + 40 + e.y]; }
  function enamelPot(t) {
    const bl = boil(t);
    shadow(PX, PB + 6, 250, 26, .3);
    X.save(); X.translate(PX, PB);
    const ig = X.createLinearGradient(0, -PH - PR * PKY, 0, -PH + PR * PKY); ig.addColorStop(0, '#cfc8b6'); ig.addColorStop(1, '#fffaf0');
    X.fillStyle = ig; X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, 0, TAU); X.fill();
    const wy = WYP - PB, Rw = PR - 12, wg = X.createRadialGradient(-50, wy - 20, 10, 0, wy, Rw);
    const vin = p(t, T.vinagre, .5);
    wg.addColorStop(0, '#eefaff'); wg.addColorStop(.6, mix('#9cd4ee', '#bfe0d8', vin * .4)); wg.addColorStop(1, '#4f9cc6');
    X.fillStyle = wg; X.beginPath(); X.ellipse(0, wy, Rw, Rw * PKY, 0, 0, TAU); X.fill();
    X.save(); X.beginPath(); X.ellipse(0, wy, Rw, Rw * PKY, 0, 0, TAU); X.clip();
    // ovos dentro da água
    X.restore();
    X.restore();
    POT_EGGS.forEach((e, k) => { if (t < e.tin || t > e.tout) return; const [ex, ey] = potEggPos(k, t); X.save(); X.beginPath(); X.ellipse(PX, WYP, Rw, Rw * PKY, 0, 0, TAU); X.clip(); X.globalAlpha = .85; egg(ex, ey, 50, 64, e.r + Math.sin(t * 3 + k) * .08 * bl, {}); X.fillStyle = 'rgba(110,180,220,.4)'; X.fillRect(ex - 80, ey - 90, 160, 180); X.restore(); });
    X.save(); X.translate(PX, PB);
    X.save(); X.beginPath(); X.ellipse(0, wy, Rw, Rw * PKY, 0, 0, TAU); X.clip();
    X.strokeStyle = 'rgba(255,255,255,.65)'; X.lineWidth = 4; X.lineCap = 'round';
    for (let k = 0; k < 3; k++) { X.beginPath(); for (let i = 0; i <= 20; i++) { const xx = -150 + i * 15, yy = wy - 26 + k * 20 + Math.sin(i * .6 + t * (2 + 5 * bl) + k) * (2 + 5 * bl); i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.globalAlpha = .5 - k * .12; X.stroke(); }
    X.globalAlpha = 1;
    if (bl > 0) bubbles(0, wy, Rw * .92, Rw * PKY * .85, Math.round(6 + 34 * bl), t, 3, .7 + .9 * bl);
    const vr = p(t, T.vinagre + .12, .8); if (vr > 0 && vr < 1) { X.globalAlpha = 1 - vr; X.lineWidth = 5; X.strokeStyle = 'rgba(255,240,190,.9)'; X.beginPath(); X.ellipse(-30, wy, 20 + 140 * vr, (20 + 140 * vr) * PKY, 0, 0, TAU); X.stroke(); X.globalAlpha = 1; }
    X.restore();
    const front = frust(PR, PR * .95, PH, PKY);
    X.beginPath(); front(); X.fillStyle = enamelH(-PR, PR); X.fill();
    X.save(); X.beginPath(); front(); X.clip(); hatchR(front, -PR, -PH, 2 * PR, PH + 70);
    X.fillStyle = 'rgba(255,255,255,.6)'; X.beginPath(); X.ellipse(-PR * .5, -PH * .52, 20, PH * .34, 0, 0, TAU); X.fill();
    X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(-PR * .3, -PH * .6, 8, PH * .26, 0, 0, TAU); X.fill();
    glow(PR * .75, -PH * .4, 140, '255,190,120', .25); glow(0, 0, 200, '255,80,40', .25 * heatLvl(t) / 9);
    line([-PR, -PH + 26, PR, -PH + 26], 3, 'rgba(255,255,255,.35)');
    X.restore();
    X.beginPath(); front(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, 0, TAU); X.lineWidth = 12 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 12; X.strokeStyle = '#1f3b5a'; X.stroke();
    X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, Math.PI * 1.05, Math.PI * 1.5); X.lineWidth = 3; X.strokeStyle = 'rgba(200,220,255,.8)'; X.stroke();
    for (const d of [-1, 1]) { X.save(); X.translate(d * (PR + 4), -PH + 46); surf(() => { X.moveTo(0, -16); X.quadraticCurveTo(d * 62, -20, d * 64, 0); X.quadraticCurveTo(d * 62, 20, 0, 16); X.lineTo(0, 5); X.quadraticCurveTo(d * 42, 7, d * 42, 0); X.quadraticCurveTo(d * 42, -7, 0, -5); X.closePath(); }, d < 0 ? -64 : 0, -20, 64, 40, NAVY, { hatch: false, specA: .5, lw: .9 }); X.restore(); }
    X.restore();
    if (bl > .5) steam(PX, WYP - 40, 200, t, 4, .55 * bl, 70, '255,255,255', 14);
    else if (bl > 0) steam(PX, WYP - 30, 150, t, 3, .35, 60, '255,255,255', 10);
  }
  function badge1(t) {
    const a = E.back(p(t, T.primeiro - .04, .3)) * (1 - E.i(p(t, 6.28, .14))); if (a <= 0) return;
    const x = SXw(PX - 250), y = SY(700);
    X.save(); X.translate(x, y); X.scale(a * (1 + .08 * Math.sin(t * 5)), a * (1 + .08 * Math.sin(t * 5))); X.rotate(-.1);
    shadow(4, 70, 70, 12, .3);
    surf(ell(0, 0, 70, 70), -70, -70, 140, 140, EN, { hatch: false, specA: .7, lw: 1.1 });
    txt('1º', 0, 4, 66, { fill: '#1f3b5a', sw: 8, stroke: '#ffffff' });
    X.restore();
    ring(t, x, y, T.primeiro, 60, 170, '#ffd54a', .5);
  }
  function vinegarBottle(x, y, ang, s) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
    const bp = () => { X.moveTo(-50, 120); X.lineTo(-50, -40); X.quadraticCurveTo(-50, -80, -18, -96); X.lineTo(-16, -150); X.lineTo(16, -150); X.lineTo(18, -96); X.quadraticCurveTo(50, -80, 50, -40); X.lineTo(50, 120); X.quadraticCurveTo(50, 132, 38, 132); X.lineTo(-38, 132); X.quadraticCurveTo(-50, 132, -50, 120); X.closePath(); };
    X.save(); X.beginPath(); bp(); X.clip(); const lg = X.createLinearGradient(-50, 0, 50, 0); lg.addColorStop(0, '#f8eaa0'); lg.addColorStop(.5, '#fff6cc'); lg.addColorStop(1, '#c9b050'); X.fillStyle = lg; X.fillRect(-60, -40, 120, 180); X.restore();
    surf(bp, -50, -150, 100, 282, ['rgba(255,255,255,.55)', 'rgba(220,240,230,.25)', 'rgba(120,150,130,.35)'], { hatch: false, specA: .9 });
    line([-34, -30, -34, 110], 8, 'rgba(255,255,255,.75)');
    surf(rr(-42, 0, 84, 84, 8), -42, 0, 84, 84, ['#f6e7c8', '#e2c99a', '#a88a56'], { hatch: false, spec: false, lw: .7 });
    txt('VINAGRE', 0, 42, 19, { fill: '#7a2a10', maxW: 74 });
    line([-34, 18, 34, 18], 2, 'rgba(122,42,16,.6)'); line([-34, 66, 34, 66], 2, 'rgba(122,42,16,.6)');
    surf(rr(-20, -178, 40, 32, 8), -20, -178, 40, 32, OAKD, { hatch: false, lw: .7 });
    X.restore();
  }
  function spoon(x, y, ang, s, fill) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
    surf(rr(30, -9, 230, 18, 9), 30, -9, 230, 18, STEEL, { hatch: false, specA: .9 });
    surf(ell(0, 0, 54, 34), -54, -34, 108, 68, STEEL, { hatch: false, specA: .9 });
    X.beginPath(); X.ellipse(0, 0, 44, 25, 0, 0, TAU); X.fillStyle = 'rgba(90,100,110,.35)'; X.fill();
    if (fill > 0) { X.beginPath(); X.ellipse(0, 2, 42 * fill, 22 * fill, 0, 0, TAU); X.fillStyle = 'rgba(255,236,160,.92)'; X.fill(); X.fillStyle = 'rgba(255,255,255,.8)'; X.beginPath(); X.ellipse(-12 * fill, -6 * fill, 12 * fill, 5 * fill, 0, 0, TAU); X.fill(); }
    X.restore();
  }
  function vinegarAct(t) {
    if (t < 5.8 || t > 7.5) return;
    const bIn = E.back(p(t, T.com - .1, .35)) * (1 - E.i(p(t, 7.2, .2)));
    const pour = E.io(p(t, T.colher - .08, .25)) * (1 - E.io(p(t, T.vinagre - .1, .2)));
    const bx = PX + 280, by = 700, ang = lerp(.1, -1.95, pour);
    const sIn = E.back(p(t, T.colher - .2, .3)) * (1 - E.i(p(t, 7.25, .18)));
    const tip = E.io(p(t, T.vinagre - .06, .25));
    const sx = PX + 60, sy = 720 + 40 * tip, sa = lerp(.25, -1.1, tip);
    const fill = cl(p(t, T.colher + .05, .3)) * (1 - p(t, T.vinagre, .25));
    if (sIn > 0) spoon(sx, sy, Math.PI + sa * -1 + 0, .95 * sIn, fill);
    if (bIn > 0) {
      vinegarBottle(bx, by, ang, .95 * bIn);
      if (pour > .6) { const [mx, my] = [bx + Math.cos(ang - Math.PI / 2) * 160 * .95, by + Math.sin(ang - Math.PI / 2) * 160 * .95]; line([mx, my, lerp(mx, sx, .6), my + 20, sx + 4, sy - 6], 9 + LW * 1.4, INK, .9); line([mx, my, lerp(mx, sx, .6), my + 20, sx + 4, sy - 6], 9, 'rgba(255,240,180,.95)'); }
    }
    if (tip > .3 && tip < 1 && t < T.vinagre + .5) { const u = p(t, T.vinagre - .02, .4); line([sx - 40, sy + 10, sx - 50, sy + 60 + 80 * u], 8 + LW * 1.4, INK, 1 - u); line([sx - 40, sy + 10, sx - 50, sy + 60 + 80 * u], 8, 'rgba(255,240,180,.95)', 1 - u); }
  }
  function fingerPress(t) {
    const ain = p(t, 7.35, .12), aout = p(t, 8.12, .2); if (ain <= 0 || aout >= 1) return;
    const px = PX - 200, py = 1036, pr = bump(t, T.abaixa + .08, .2) + bump(t, T.abaixa + .3, .2) + bump(t, T.fogo - .04, .2);
    const off = 900 * (1 - E.o(ain)) + 800 * aout;
    // mão sobe da borda de baixo: indicador aponta para cima, antebraço desce e sai pela borda inferior
    X.save(); X.translate(px - (aout > 0 ? .15 : .51) * off, py + 4 + 10 * (1 - pr) + off); X.rotate(-1.1);
    // antebraço desce para a esquerda e sai pela borda; palma fechada, indicador esticado, polegar por cima
    limbs([
      [[-200, 10, -520, 30, -900, 50, -1400, 70], 150],
      [[-120, 18, -205, 40], 128],
      [[-150, 64, -104, 72, -92, 52], 40],
      [[-168, 82, -120, 92, -108, 72], 38],
      [[-186, 96, -140, 106, -130, 88], 34],
      [[-170, -30, -118, -44, -84, -30], 38],
      [[0, 0, -56, 2, -130, 10], 38]
    ], [[-6, 0, 0, 24], [-84, -32, 0, 22]]);
    X.restore();
    if (pr > .3) ring(t, SXw(px), SY(py), T.abaixa + .08, 10, 70, '#ffffff', .35);
  }
  // escumadeira com ovo
  function skimmer(x, y, ang, s, withEgg, t) {
    if (s <= 0) return;
    X.save(); X.translate(x, y); X.scale(s, s); X.save(); X.rotate(ang);
    surf(rr(60, -10, 360, 20, 10), 60, -10, 360, 20, STEEL, { hatch: false, specA: .9 });
    surf(rr(300, -15, 140, 30, 14), 300, -15, 140, 30, OAKD, { hatch: false, specA: .5 });
    X.restore(); X.beginPath(); X.ellipse(0, 0, 82, 30, 0, 0, TAU); X.fillStyle = metalH(-82, 82); X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    for (let k = 0; k < 9; k++) { X.fillStyle = 'rgba(30,22,18,.6)'; X.beginPath(); X.arc(-50 + (k % 3) * 50 + (Math.floor(k / 3) % 2) * 10, -12 + Math.floor(k / 3) * 12, 4, 0, TAU); X.fill(); }
    X.restore();
    if (withEgg) egg(x - 4, y - 50 * s, 50 * s, 64 * s, .1, {});
  }
  function spoonPath(t) {
    // posição da escumadeira (mundo): desce, solta, busca outro ovo
    const top = 690, low = WYP - 6;
    return track(t, [
      [8.3, PX + 20, top, 1], [T.coloca + .05, PX + 10, top, 1], [T.ovos, PX - 10, low, 1], [T.ovos + .14, PX - 10, low + 30, 0],
      [9.05, PX + 40, top + 30, 0], [9.12, PX + 40, top + 30, 1], [T.colher2 - .05, PX + 40, low, 1], [T.colher2 + .1, PX + 40, low + 30, 0],
      [9.6, PX + 30, top + 30, 0], [9.66, PX + 30, top + 30, 1], [10.3, PX - 70, low + 10, 1], [10.4, PX - 70, low + 34, 0]
    ], E.io);
  }
  function eggsAct(t) {
    if (t < 8.3 || t > 10.9) return;
    const [x, y, has] = spoonPath(t);
    const inW = cl((y - (WYP - 40)) / 50), ss = .7 * E.back(p(t, T.coloca, .25));
    if (has > .5) {
      X.save(); if (inW > 0) { X.beginPath(); X.rect(x - 200, y - 400, 700, 400 - 40 * inW + 20); X.clip(); }
      skimmer(x, y, -.4, ss, true, t); X.restore();
    } else skimmer(x, y, -.4, ss, false, t);
    if (t > T.ovos - .05 && t < T.ovos + .5) ring(t, PX - 10, WYP, T.ovos - .02, 20, 160, 'rgba(255,255,255,.9)', .5);
    if (t > T.colher2 - .05 && t < T.colher2 + .5) ring(t, PX + 40, WYP, T.colher2 - .02, 20, 160, 'rgba(255,255,255,.9)', .5);
    // seta DEVAGAR
    const da = E.o(p(t, T.devagar - .1, .4)) * (1 - p(t, 10.36, .14));
    if (da > 0) {
      const ax = PX - 250, a0 = 620, a1 = 600 + 220 * E.io(p(t, T.devagar - .1, .6));
      X.save(); X.globalAlpha *= da; X.setLineDash([14, 12]); X.lineDashOffset = -t * 20; line([ax, a0, ax + 10, a1], 22, INK); line([ax, a0, ax + 10, a1], 13, '#ffffff'); X.setLineDash([]);
      X.translate(ax + 10, a1 + 6); X.rotate(Math.PI / 2); surf(poly([-26, -22, 18, 0, -26, 22]), -26, -22, 44, 44, ['#ffffff', '#f2f2f2', '#b9bec4'], { hatch: false, lw: .8 }); X.restore();
      for (let k = 0; k < 3; k++) { const u = (t * .6 + k / 3) % 1; line([x + 120, y - 120 + 60 * u, x + 120, y - 90 + 60 * u], 6, 'rgba(255,255,255,.8)', Math.sin(u * Math.PI) * da); }
    }
  }
  function cookScene(t) {
    if (t < 4.5 || (t > 11.0 && t < 16.3) || t > 18.2) return;
    if (!vis(ZC, 0, ZC + 1100, 1920)) return;
    cooktop(t);
    enamelPot(t);
    vinegarAct(t);
    eggsAct(t);
    fingerPress(t);
  }

  // ---------- 5. timer de dois sinos + cards de gema (ZT) ----------
  function timerVal(t) {
    let v = 0;
    v = lerp(v, 6, E.o(p(t, T.tempo, T.seis - T.tempo)));
    v = lerp(v, 9, E.o(p(t, T.nove - .4, .4)));
    v = lerp(v, 12, E.o(p(t, T.doze - .4, .4)));
    v = lerp(v, 13, E.io(p(t, T.minuto - .1, T.mais - T.minuto + .1)));
    return v;
  }
  function bellTimer(x, y, s, v, ringA, t, bad) {
    if (s <= 0) return;
    X.save(); X.translate(x, y); X.scale(s, s);
    const shk = ringA > 0 ? Math.sin(t * 70) * 5 * ringA : 0; X.translate(shk, 0); X.rotate(shk * .006);
    shadow(0, 162, 150, 18, .35);
    for (const d of [-1, 1]) { surf(rr(d * 92 - 14, 120, 28, 44, 10), d * 92 - 14, 120, 28, 44, NAVY, { hatch: false, lw: .7 }); }
    // sinos
    for (const d of [-1, 1]) {
      X.save(); X.translate(d * 84, -118); X.rotate(d * .55 + ringA * Math.sin(t * 55 + d) * .22);
      surf(() => { X.moveTo(-58, 8); X.quadraticCurveTo(-58, -56, 0, -58); X.quadraticCurveTo(58, -56, 58, 8); X.closePath(); }, -58, -58, 116, 66, EN, { hatch: false, specA: .8, lw: .9 });
      surf(rr(-10, -72, 20, 18, 6), -10, -72, 20, 18, NAVY, { hatch: false, spec: false, lw: .6 });
      X.restore();
    }
    const hm = ringA * Math.sin(t * 55) * .5; line([0, -112, Math.sin(hm) * 60, -112 - Math.cos(hm) * 60], 8, INK); surf(ell(Math.sin(hm) * 60, -112 - Math.cos(hm) * 60, 12, 12), Math.sin(hm) * 60 - 12, -124 - Math.cos(hm) * 60, 24, 24, NAVY, { hatch: false, lw: .5 });
    surf(ell(0, 0, 140, 140), -140, -140, 280, 280, EN, { specA: .6 });
    surf(ell(0, 0, 112, 112), -112, -112, 224, 224, CREAM, { hatch: false, rim: false, lw: .8, specA: .3 });
    for (let k = 0; k < 15; k++) { const a = -Math.PI / 2 + k / 15 * TAU; line([Math.cos(a) * 92, Math.sin(a) * 92, Math.cos(a) * 104, Math.sin(a) * 104], k % 3 ? 2.5 : 5, INK); }
    const pr = v / 15;
    if (pr > 0) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 88, -Math.PI / 2, -Math.PI / 2 + TAU * pr); X.closePath(); X.fillStyle = bad ? 'rgba(229,57,53,.32)' : 'rgba(63,134,176,.22)'; X.fill(); }
    const ha = -Math.PI / 2 + TAU * pr; line([0, 0, Math.cos(ha) * 84, Math.sin(ha) * 84], 7, bad ? RED : '#1f3b5a');
    const n = Math.floor(v + .001);
    txt(String(n), 0, -16, 92, { fill: bad ? RED : INK, sw: 10, stroke: '#ffffff' });
    txt('MIN', 0, 48, 30, { fill: bad ? RED : '#1f3b5a' });
    surf(ell(0, 0, 9, 9), -9, -9, 18, 18, NAVY, { hatch: false, lw: .5 });
    X.restore();
  }
  function yolkCard(cx, top, t, tapp, tin, tlab, num, label, kind) {
    const a = E.back(p(t, tapp, .34)); if (a <= 0) return;
    const w = 230, h = 300, pul = 1 + .04 * bump(t, tin - .02, .3) + .04 * bump(t, tlab - .02, .3), rev = E.back(p(t, tin - .06, .3));
    X.save(); X.translate(cx, top + h / 2); X.scale(a * pul, a * pul); X.rotate(Math.sin(t * 1.4 + cx) * .012); X.translate(-cx, -(top + h / 2));
    shadow(cx + 6, top + h + 8, w * .55, 14, .3);
    surf(rr(cx - w / 2, top, w, h, 26), cx - w / 2, top, w, h, CREAM, { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(cx - w / 2, top, w, h, 26); X.clip(); const hg = X.createLinearGradient(0, top, 0, top + 72); hg.addColorStop(0, '#5f9fc0'); hg.addColorStop(1, '#2f6f92'); X.fillStyle = hg; X.fillRect(cx - w / 2, top, w, 72); line([cx - w / 2, top + 72, cx + w / 2, top + 72], 3, INK); X.restore();
    X.beginPath(); X.roundRect(cx - w / 2, top, w, h, 26); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    if (rev < 1) { X.save(); X.globalAlpha *= 1 - cl(rev); txt('? MIN', cx, top + 38, 50, { fill: '#ffffff', sw: 8, stroke: INK, maxW: w - 30 }); X.restore(); }
    if (rev > 0) { X.save(); X.translate(cx, top + 38); X.scale(rev, rev); txt(`${num} MIN`, 0, 0, 50, { fill: '#ffffff', sw: 8, stroke: INK, maxW: w - 30 }); X.restore(); }
    const lu = p(t, tlab - .1, .5);
    if (rev < 1) egg(cx, top + 140 + Math.sin(t * 3 + cx) * 4, 58 * (1 - cl(rev)), 74 * (1 - cl(rev)), Math.sin(t * 2.4 + cx) * .12, {});
    if (rev > 0) halfEgg(cx, top + 142, 86, kind, { drip: kind === 'mole' ? E.io(lu) : 0, s: rev * (1 + .08 * bump(t, tlab - .02, .3)) });
    const la = E.back(p(t, tlab - .06, .3));
    if (la > 0) { X.save(); X.translate(cx, top + 262); X.scale(la, la); txt(label, 0, 0, 32, { fill: kind === 'mole' ? '#b35a04' : kind === 'cremosa' ? '#a24f08' : '#9a7404', maxW: w - 26 }); X.restore(); }
    X.restore();
    if (t > tlab && t < tlab + .7) for (let k = 0; k < 4; k++) sparkle(cx - 72 + k * 48, top + 120 + (k % 2) * 40, .45 * bump(t, tlab + k * .05, .5));
  }
  function timerScene(t) {
    if (t < 10.2 || t > 16.8 || !vis(ZT, 0, ZT + 1080, 1920)) return;
    X.save(); X.translate(ZT, 0);
    // tábua de apoio (fundo) + cards
    const v = timerVal(t), bad = t > T.minuto + .15;
    const ringA = cl(p(t, T.nem - .05, .2)) * (1 - p(t, 16.45, .2)) + .5 * bump(t, T.seis - .02, .35) + .5 * bump(t, T.nove - .02, .35) + .5 * bump(t, T.doze - .02, .35);
    const a = E.back(p(t, T.agora + .05, .36));
    const pu = 1 + .06 * bump(t, T.seis - .02, .3) + .06 * bump(t, T.nove - .02, .3) + .06 * bump(t, T.doze - .02, .3) + .1 * bump(t, T.mais - .02, .3);
    bellTimer(540, 700, a * pu * 1.05, v, cl(ringA), t, bad);
    const xs = p(t, T.mais - .02, .2);
    if (xs > 0) { X.save(); X.globalAlpha = 1 - p(t, 16.5, .15); bigX(540, 700, .62 * lerp(1.4, 1, E.o(xs)), xs, 190, 150); X.restore(); ring(t, 540, 700, T.mais, 140, 330, RED, .5); }
    if (ringA > .3) for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) { const d = k ? 1 : -1, u = (t * 2.4 + j / 3) % 1; X.save(); X.globalAlpha = (1 - u) * cl(ringA); X.beginPath(); X.arc(540 + d * 80, 590, 70 + 50 * u, d > 0 ? -.9 : Math.PI - .2, d > 0 ? .2 : Math.PI + .9); X.lineWidth = 6; X.strokeStyle = '#ffffff'; X.stroke(); X.restore(); }
    const dim = .45 * p(t, T.nem, .3);
    yolkCard(270, 905, t, 10.42, T.seis, T.mole, 6, 'GEMA MOLE', 'mole');
    yolkCard(540, 905, t, 10.5, T.nove, T.cremosa, 9, 'CREMOSA', 'cremosa');
    yolkCard(810, 905, t, 10.58, T.doze, T.dura, 12, 'GEMA DURA', 'dura');
    if (dim > 0) { X.fillStyle = `rgba(20,40,55,${dim})`; X.beginPath(); X.roundRect(146, 890, 788, 330, 30); X.fill(); }
    X.restore();
  }

  // ---------- 6. tigela de vidro com água e gelo (BWL) ----------
  const BOWL_EGGS = [];
  function bowlScene(t) {
    if (t < 16.3 || t > 21.6 || !vis(BWL - 300, 0, BWL + 300, 1920)) return;
    const cx = BWL, by = 1050, H = 200, Rt = 224, Rb = 140, ky = .27, wy = by - 168, Rw = 208;
    shadow(cx, by + 6, 210, 26, .3);
    X.save(); X.translate(cx, by);
    X.fillStyle = 'rgba(215,238,248,.45)'; X.beginPath(); X.ellipse(0, -H, Rt, Rt * ky, 0, 0, TAU); X.fill();
    const wb = frust(Rw, Rb - 4, by - wy, ky);
    X.save(); X.beginPath(); wb(); X.ellipse(0, wy - by, Rw, Rw * ky, 0, 0, TAU); X.clip();
    const wg = X.createLinearGradient(0, wy - by, 0, 0); wg.addColorStop(0, '#a6def4'); wg.addColorStop(1, '#4aa4d0');
    X.fillStyle = wg; X.fillRect(-Rt, -H - 60, 2 * Rt, H + 100);
    BOWL_EGGS.forEach((e, k) => { const u = p(t, e.t0, e.d); if (u < 1) return; egg(e.x + Math.sin(t * 1.6 + k) * 4, e.y - by + Math.cos(t * 1.3 + k) * 3, 50, 64, e.r + Math.sin(t + k) * .05, {}); });
    X.fillStyle = 'rgba(120,190,225,.32)'; X.fillRect(-Rt, -H - 60, 2 * Rt, H + 100);
    X.restore();
    X.save(); X.beginPath(); X.ellipse(0, wy - by, Rw, Rw * ky, 0, 0, TAU); X.clip();
    const sg = X.createLinearGradient(-Rw, 0, Rw, 0); sg.addColorStop(0, '#c9ecfa'); sg.addColorStop(.5, '#e8f8ff'); sg.addColorStop(1, '#8fcbe6'); X.fillStyle = sg; X.globalAlpha = .75; X.fillRect(-Rw, wy - by - 60, 2 * Rw, 120); X.globalAlpha = 1;
    X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 3; for (let k = 0; k < 3; k++) { const u = (t * .7 + k / 3) % 1; X.globalAlpha = 1 - u; X.beginPath(); X.ellipse(-30 + k * 40, wy - by, 30 + 120 * u, (30 + 120 * u) * ky, 0, 0, TAU); X.stroke(); } X.globalAlpha = 1;
    X.restore();
    X.restore();
    // gelo: 3 cubos já na tigela + 4 caindo em "gelo"
    for (let k = 0; k < 7; k++) {
      const t0 = k < 3 ? 16.2 : T.gelo - .2 + (k - 3) * .07, u = p(t, t0, .3); if (u <= 0) continue;
      const fx = cx - 150 + (k * 53) % 300, fy = lerp(560, wy - 6 + (k % 2) * 14, E.i(u)) + (u >= 1 ? Math.sin(t * 2.2 + k) * 4 : 0);
      ice(fx, fy, .9, (k - 3) * .2 + (u < 1 ? (1 - u) * 2 : Math.sin(t * 1.5 + k) * .05), t, k);
      if (u >= 1 && k >= 3) ring(t, fx, wy, t0 + .3, 10, 90, 'rgba(255,255,255,.9)', .45);
    }
    if (t > T.gelo - .05) for (let k = 0; k < 5; k++) { const u = (t * .45 + k / 5) % 1; snowflake(cx - 200 + k * 100, wy - 60 - u * 150, 12, .8 * Math.sin(u * Math.PI) * p(t, T.gelo - .05, .3)); }
    X.save(); X.translate(cx, by);
    const front = frust(Rt, Rb, H, ky);
    X.save(); X.beginPath(); front(); X.clip();
    const fg = X.createLinearGradient(-Rt, 0, Rt, 0); fg.addColorStop(0, 'rgba(255,255,255,.35)'); fg.addColorStop(.25, 'rgba(255,255,255,.05)'); fg.addColorStop(.8, 'rgba(160,200,220,.12)'); fg.addColorStop(1, 'rgba(255,255,255,.3)'); X.fillStyle = fg; X.fillRect(-Rt, -H - 60, 2 * Rt, H + 100);
    X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 10; X.lineCap = 'round'; X.beginPath(); X.moveTo(-Rt * .78, -H * .78); X.quadraticCurveTo(-Rt * .72, -H * .3, -Rb * .7, -12); X.stroke();
    X.lineWidth = 5; X.beginPath(); X.moveTo(Rt * .66, -H * .8); X.quadraticCurveTo(Rt * .62, -H * .5, Rt * .56, -H * .35); X.stroke();
    X.restore();
    X.beginPath(); front(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.beginPath(); X.ellipse(0, -H, Rt, Rt * ky, 0, 0, TAU); X.lineWidth = 9 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 9; X.strokeStyle = '#eaf7fc'; X.stroke();
    X.restore();
    // splash da água em "água"
    const sp = p(t, T.agua3 - .05, .5); if (sp > 0 && sp < 1) for (let k = 0; k < 10; k++) { const a = -Math.PI * (.08 + .84 * k / 9); waterDrop(cx + Math.cos(a) * 180 * sp, wy - 10 + Math.sin(a) * 120 * sp + 150 * sp * sp, .8, 1 - sp); }
  }
  function flyEggs(t) {
    // ovos saltando da panela para a tigela
    BOWL_EGGS.forEach((e, k) => {
      const u = p(t, e.t0, e.d); if (u <= 0 || u >= 1) return;
      const [x, y] = arcP(E.io(u), PX + (k - 1) * 60, WYP - 10, BWL + e.x, e.y - 10, 190);
      egg(x, y, 50, 64, e.r + u * 5, {});
      if (u > .88) for (let j = 0; j < 5; j++) waterDrop(BWL + e.x + (j - 2) * 24, e.y - 50 - 60 * Math.sin((u - .88) / .12 * Math.PI) - (j % 2) * 10, .7, 1 - (u - .88) / .12);
    });
    if (t > T.tira - .1 && t < T.joga + .5) for (let k = 0; k < 6; k++) { const u = (t * 2.2 + k / 6) % 1; waterDrop(PX - 120 + k * 48, WYP - 20 - 80 * Math.sin(u * Math.PI), .6, Math.sin(u * Math.PI) * .9); }
  }

  // ---------- 7. pia: bate, rola na palma, casca inteira (ZS) ----------
  const SKX = ZS + 500, SKY = 900;
  function sink(t) {
    // cuba de cerâmica branca embutida + torneira de latão escovado
    X.save();
    const o = () => { X.roundRect(SKX - 220, SKY - 70, 440, 150, 40); };
    X.beginPath(); o(); const sg = X.createLinearGradient(0, SKY - 70, 0, SKY + 80); sg.addColorStop(0, '#8f9aa4'); sg.addColorStop(.5, '#cfd6dc'); sg.addColorStop(1, '#f4f6f8'); X.fillStyle = sg; X.fill();
    X.save(); X.beginPath(); o(); X.clip(); X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.ellipse(SKX - 80, SKY + 20, 110, 30, 0, 0, TAU); X.fill();
    surf(ell(SKX + 40, SKY + 30, 26, 9), SKX + 14, SKY + 21, 52, 18, CHROME, { hatch: false, lw: .6 });
    for (let k = 0; k < 3; k++) { const u = (t * .8 + k / 3) % 1; waterDrop(SKX - 150 + k * 6, SKY - 60 + u * 120, .5, Math.sin(u * Math.PI) * .6); }
    X.restore();
    X.beginPath(); o(); X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#ffffff'; X.stroke();
    X.beginPath(); X.moveTo(SKX - 200, SKY - 74); X.lineTo(SKX + 200, SKY - 74); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.9)'; X.stroke();
    X.restore();
    // torneira
    const fx = SKX - 150, fy = SKY - 86;
    surf(rr(fx - 30, fy - 10, 60, 20, 8), fx - 30, fy - 10, 60, 20, BRASS, { hatch: false, lw: .7 });
    X.beginPath(); X.moveTo(fx, fy); X.lineTo(fx, fy - 140); X.quadraticCurveTo(fx, fy - 200, fx + 60, fy - 200); X.quadraticCurveTo(fx + 110, fy - 200, fx + 110, fy - 150); X.lineWidth = 22 + LW * 2; X.strokeStyle = INK; X.lineCap = 'round'; X.stroke(); X.lineWidth = 22; X.strokeStyle = '#d9a845'; X.stroke(); X.lineWidth = 6; X.strokeStyle = 'rgba(255,245,200,.9)'; X.beginPath(); X.moveTo(fx - 5, fy - 10); X.lineTo(fx - 5, fy - 140); X.quadraticCurveTo(fx - 5, fy - 194, fx + 56, fy - 194); X.stroke();
    surf(rr(fx + 40, fy - 70, 54, 14, 6), fx + 40, fy - 70, 54, 14, BRASS, { hatch: false, lw: .6 });
  }
  function palmHand(x, y, s, cup) {
    X.save(); X.translate(x, y); X.scale(s, s);
    const c = cup * 20;
    limbs([
      [[-760, 90, -330, 50, 0, 14], 166],
      [[30, 4, 170, -2], 124],
      [[215, 26, 300, 22, 360, 0 - c, 386, -40 - c], 40],
      [[220, 6, 316, 0, 378, -24 - c, 398, -64 - c], 42],
      [[214, -16, 306, -24, 362, -48 - c, 380, -86 - c], 40],
      [[200, -34, 280, -44, 326, -66 - c, 340, -98 - c], 36],
      [[70, -30, 120, -84, 170, -114, 206, -122], 48]
    ], [[392, -50 - c, -1.4, 26], [404, -74 - c, -1.4, 26], [386, -96 - c, -1.4, 25], [344, -106 - c, -1.4, 23], [212, -124, -.2, 28]]);
    line([60, -10, 170, -20], 2.5, 'rgba(150,70,40,.35)'); line([40, 20, 150, 26], 2.5, 'rgba(150,70,40,.3)');
    X.restore();
  }
  // casca em espiral
  function spiralPts(cx, cy, rx, ry, len, ang0) {
    const pts = []; const n = Math.max(2, Math.round(len * 18));
    for (let i = 0; i <= n; i++) { const s = i / 18, a = ang0 - s * 2.4, r = 1.04 + s * .32; pts.push(cx + Math.cos(a) * rx * r * (1 + s * .5), cy - ry * .6 + Math.sin(a) * ry * .38 * r - s * 34); }
    return pts;
  }
  function ribbon(pts, w) {
    if (pts.length < 4) return;
    line(pts, w + LW * 2.2, INK); line(pts, w, '#efe0c6');
    X.save(); X.translate(-w * .18, -w * .18); line(pts, w * .3, 'rgba(255,250,240,.9)'); X.restore();
    X.save(); X.translate(w * .2, w * .2); line(pts, w * .22, 'rgba(160,120,70,.35)'); X.restore();
    for (let i = 4; i < pts.length - 2; i += 6) { const dx = pts[i + 2] - pts[i], dy = pts[i + 3] - pts[i + 1], l = Math.hypot(dx, dy) || 1; line([pts[i] - dy / l * w * .4, pts[i + 1] + dx / l * w * .4, pts[i] + dy / l * w * .4, pts[i + 1] - dx / l * w * .4], 2, 'rgba(90,60,30,.6)'); }
  }
  function sinkScene(t) {
    if (t < 20.9 || t > 25.4 || !vis(ZS, 0, ZS + 1200, 1920)) return;
    sink(t);
    const rx = 62, ry = 80;
    const handIn = E.o(p(t, T.rola - .45, .4)) * (1 - E.i(p(t, 25.0, .2)));
    const HXw = ZS + 330, HYw = 890;
    // ovo: batendo na borda → pulando para a palma
    const taps = [T.bate, T.leve, T.pia];
    let ex, ey, er = -.55, tap = 0, net = 0;
    if (t < T.rola - .2) {
      ex = SKX + 150; ey = SKY - 70 - ry * .82;
      let lift = 70 * (1 - E.o(p(t, 21.0, .3)));
      taps.forEach((tp, k) => { const u = (t - (tp - .22)) / .22; if (u > 0 && u < 1) lift += 46 * Math.sin(u * Math.PI); tap += t > tp ? 1 / 3 : 0; });
      ey -= lift; er = -.55 + .1 * Math.sin(t * 3);
      const ju = p(t, T.rola - .45, .25); if (ju > 0) { const [jx, jy] = arcP(E.io(ju), ex, ey, HXw + 150, HYw - 110, 120); ex = jx; ey = jy; er = lerp(-.55, 0, ju); }
    } else {
      const roll = Math.sin((t - T.rola) * 7) * 46 * (1 - p(t, T.casca2 - .1, .2));
      ex = HXw + 150 + roll; ey = HYw - 110 - 4 * Math.abs(Math.cos((t - T.rola) * 7)); er = roll / rx; tap = 1;
      net = E.o(p(t, T.rola - .02, T.mao - T.rola + .3));
    }
    if (handIn > 0) palmHand(HXw - 500 * (1 - handIn), HYw, 1, handIn);
    for (const tp of taps) if (t > tp - .02 && t < tp + .35) { const u = p(t, tp - .02, .35); for (let k = 0; k < 5; k++) { const a = -Math.PI * (.15 + .7 * k / 4); X.save(); X.globalAlpha = 1 - u; line([SKX + 150 + Math.cos(a) * (30 + 40 * u), SKY - 74 + Math.sin(a) * (30 + 40 * u), SKX + 150 + Math.cos(a) * (50 + 60 * u), SKY - 74 + Math.sin(a) * (50 + 60 * u)], 6, '#ffffff'); X.restore(); } }
    // descascando
    const peel = p(t, T.casca2 - .08, T.inteirinha - T.casca2 + .1);
    if (t > 25.2) return;
    if (peel <= 0) { egg(ex, ey, rx, ry, er, { tap: Math.min(1, tap), net }); }
    else {
      egg(ex, ey, rx, ry, 0, { peeled: true });
      const by2 = -ry + 2 * ry * E.io(peel);
      if (peel < 1) { X.save(); X.translate(ex, ey); X.beginPath(); eggP(rx, ry)(); X.clip(); X.beginPath(); X.rect(-rx - 4, by2, 2 * rx + 8, 2 * ry); X.clip(); X.translate(-ex, -ey); egg(ex, ey, rx, ry, 0, { net: 1, tap: 1 }); X.restore(); }
      const det = E.io(p(t, T.inteirinha, .45));
      const pts = spiralPts(ex, ey, rx, ry, 2.6 * Math.min(1, peel * 1.1), -.3);
      if (det > 0) { for (let i = 0; i < pts.length; i += 2) { pts[i] = lerp(pts[i], pts[i] - 230, det); pts[i + 1] = lerp(pts[i + 1], pts[i + 1] - 30 + Math.sin(t * 2) * 6, det); } }
      ribbon(pts, 30);
      if (det > 0) for (let k = 0; k < 6; k++) sparkle(pts[Math.min(pts.length - 2, k * 8)] || ex, (pts[Math.min(pts.length - 1, k * 8 + 1)] || ey) - 20, .5 * bump(t, T.inteirinha + k * .05, .6));
      const gl = p(t, T.inteirinha - .05, .3); if (gl > 0) { glow(ex, ey, 160, '255,250,220', .5 * gl * (1 - p(t, 25.0, .2))); for (let k = 0; k < 4; k++) sparkle(ex - 50 + (k % 2) * 100, ey - 70 + Math.floor(k / 2) * 110, .5 * bump(t, T.inteirinha + k * .06, .5)); }
    }
  }

  // ---------- 8. herói (ZH) ----------
  function eggCup(x, by, s, t, content) {
    X.save(); X.translate(x, by); X.scale(s, s);
    shadow(0, 4, 90, 14, .3);
    surf(ell(0, -6, 74, 20), -74, -26, 148, 40, BLUEC, { hatch: false, specA: .5, lw: .8 });
    surf(rr(-22, -70, 44, 64, 10), -22, -70, 44, 64, BLUEC, { hatch: false, specA: .6, lw: .8 });
    if (content) content();
    surf(() => { X.moveTo(-74, -150); X.bezierCurveTo(-74, -80, -40, -64, 0, -64); X.bezierCurveTo(40, -64, 74, -80, 74, -150); X.ellipse(0, -150, 74, 20, 0, 0, Math.PI, false); X.closePath(); }, -74, -150, 148, 86, BLUEC, { specA: .7 });
    for (let k = 0; k < 12; k++) { X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.arc(-56 + rnd(k * 2.2) * 112, -140 + rnd(k * 3.4) * 60, 2.5, 0, TAU); X.fill(); }
    X.restore();
  }
  function heroScene(t) {
    if (t < 24.9 || t > 27.1 || !vis(ZH, 0, ZH + 1100, 1920)) return;
    const cx = ZH + 520, by = 1040;
    // tábua redonda de carvalho
    shadow(cx, by + 30, 300, 30, .35);
    surf(ell(cx, by + 14, 270, 86), cx - 270, by - 72, 540, 172, OAKD, { hatch: false, spec: false });
    const top = ell(cx, by, 270, 82);
    surf(top, cx - 270, by - 82, 540, 164, WOOD, { specA: .35 });
    X.save(); X.beginPath(); top(); X.clip(); X.strokeStyle = 'rgba(150,96,40,.3)'; X.lineWidth = 2.2; for (let k = 0; k < 7; k++) { X.beginPath(); X.ellipse(cx + 40, by + 10, 60 + k * 36, 16 + k * 11, 0, 0, TAU); X.stroke(); } X.restore();
    surf(rr(cx - 340, by - 14, 74, 26, 12), cx - 340, by - 14, 74, 26, OAKD, { hatch: false, lw: .7 });
    const ia = E.back(p(t, 24.97, .3));
    eggCup(cx - 170, by - 10, .9 * ia, t, () => { egg(0, -170, 58, 76, 0, { peeled: true }); });
    const gl = p(t, T.amarelinha - .1, .4) * (1 + .2 * Math.sin(t * 5));
    const hs = E.back(p(t, 24.97, .3)) * (1 + .1 * bump(t, T.amarelinha - .02, .3));
    halfEgg(cx - 10, by - 36, 108, 'hero', { s: hs, glow: gl });
    halfEgg(cx + 150, by + 14, 90, 'hero', { s: E.back(p(t, 24.99, .3)), glow: gl * .8, rot: .05 });
    if (gl > 0) { rays(SXw(cx - 10), SY(by - 36), 70, 250, 14, t * .5, .35 * cl(gl) * (1 - p(t, 26.0, .3))); for (let k = 0; k < 6; k++) sparkle(cx - 60 + k * 50, by - 110 - (k % 2) * 40, .5 * bump(t, T.amarelinha + k * .06, .6)); }
    // sal e cebolinha
    for (let k = 0; k < 10; k++) { X.fillStyle = 'rgba(255,255,255,.95)'; X.fillRect(cx - 60 + rnd(k * 2) * 260, by - 20 + rnd(k * 3) * 60, 5, 5); }
    for (let k = 0; k < 6; k++) { X.save(); X.translate(cx - 80 + rnd(k * 5) * 280, by + 30 + rnd(k * 7) * 30); X.rotate(rnd(k) * 3); surf(rr(-12, -4, 24, 8, 4), -12, -4, 24, 8, ['#c6ec9e', '#4f9e32', '#24611a'], { hatch: false, rim: false, spec: false, lw: .4 }); X.restore(); }
  }
  function compareBadge(t) {
    const a = E.back(p(t, T.sem - .04, .32)) * (1 - E.i(p(t, 26.82, .12))); if (a <= 0) return;
    const x = 800, y = 700;
    X.save(); X.translate(x, y); X.scale(a, a); X.rotate(Math.sin(t * 3) * .03);
    shadow(6, 112, 110, 14, .35);
    X.beginPath(); X.arc(0, 0, 104, 0, TAU); X.fillStyle = '#eef4f6'; X.fill();
    X.save(); X.beginPath(); X.arc(0, 0, 104, 0, TAU); X.clip(); halfEgg(0, -4, 84, 'verde', { shadow: false }); X.restore();
    X.beginPath(); X.arc(0, 0, 104, 0, TAU); X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#d9a845'; X.stroke();
    X.restore();
    const xs = p(t, T.anel - .02, .2); if (xs > 0) { bigX(x, y, .38 * lerp(1.4, 1, E.o(xs)) * a, xs, 200, 170); ring(t, x, y, T.anel, 90, 220, RED, .5); }
  }

  // ---------- 9. CTA vermelho: bilhete no varal, celular, painel de carvalho ----------
  function ctaWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#f2584f'); g.addColorStop(.55, RED); g.addColorStop(1, '#a91d1a');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    X.strokeStyle = 'rgba(255,236,226,.16)'; X.lineWidth = 5;
    for (let r = -2; r < 16; r++) for (let c = -2; c < 10; c++) {
      const cx = ZI + c * 160 + (r % 2) * 80 + (t * 10) % 160, cy = r * 150 - (t * 8) % 150; if (cx < x0 - 80 || cx > x1 + 80) continue;
      X.save(); X.translate(cx, cy); X.rotate(.3); X.beginPath(); eggP(22, 29)(); X.stroke(); X.restore();
    }
    glow(ZI + 540, 780, 760, '255,215,190', .2 + .05 * Math.sin(t * 1.5));
    X.restore();
  }
  function ctaCounter(t) {
    const y = 1470;
    const g = X.createLinearGradient(0, y, 0, y + 90); g.addColorStop(0, '#d2a46a'); g.addColorStop(.4, '#f0cf98'); g.addColorStop(1, '#e2b878'); X.fillStyle = g; X.fillRect(-60, y, 1200, 90);
    X.strokeStyle = 'rgba(150,96,40,.25)'; X.lineWidth = 2; for (let k = 0; k < 4; k++) { X.beginPath(); for (let x = -60; x < 1160; x += 40) X.lineTo(x, y + 14 + k * 20 + Math.sin(x * .01 + k) * 4); X.stroke(); }
    line([-60, y, 1140, y], LW, INK);
    const g2 = X.createLinearGradient(0, y + 90, 0, y + 124); g2.addColorStop(0, '#f8e2b8'); g2.addColorStop(1, '#a8743a'); X.fillStyle = g2; X.fillRect(-60, y + 90, 1200, 34); line([-60, y + 90, 1140, y + 90], LW, INK); line([-60, y + 124, 1140, y + 124], LW, INK);
    X.fillStyle = '#f1ead9'; X.fillRect(-60, y + 124, 1200, 400); for (let x = 0; x < 1080; x += 360) { X.lineWidth = 3; X.strokeStyle = INK; X.strokeRect(x + 8, y + 138, 344, 400); surf(rr(x + 110, y + 170, 140, 14, 7), x + 110, y + 170, 140, 14, OAKD, { hatch: false, spec: false, lw: .6 }); }
    const sw = ((t * 260) % 1600) - 400; X.fillStyle = 'rgba(255,246,220,.3)'; X.beginPath(); X.moveTo(sw, y + 124); X.lineTo(sw + 140, y + 124); X.lineTo(sw + 40, 1920); X.lineTo(sw - 100, 1920); X.closePath(); X.fill();
    // ovos no porta-ovos e na caixinha, balançando
    X.save(); X.translate(0, y - 1040 + 112); carton(250, t, 1); X.restore();
    for (let k = 0; k < 3; k++) { const bx = 560 + k * 130, s = .5 * (1 + .06 * bump(t, T.entra + .1 + k * .06, .35) + .06 * bump(t, T.produtos + k * .05, .35)); X.save(); X.translate(0, y - 1040 + 118); eggCup(bx, 1040, s, t, () => egg(0, -170, 58, 76, Math.sin(t * 2 + k) * .05, {})); X.restore(); }
  }
  function phoneC(t) {
    X.save(); X.rotate(-.06 + Math.sin(t * 1.4) * .012);
    shadow(10, 300, 190, 18, .5);
    surf(rr(-180, -290, 360, 640, 52), -180, -290, 360, 640, ['#6a6e76', '#33363c', '#141518'], { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.clip();
    X.fillStyle = '#efe6da'; X.fillRect(-160, -270, 320, 600);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,160,130,.18)'; X.beginPath(); X.arc(-160 + rnd(k) * 320, -260 + rnd(k * 3) * 600, 6, 0, TAU); X.fill(); }
    const hg = X.createLinearGradient(0, -270, 0, -170); hg.addColorStop(0, '#2fbf6a'); hg.addColorStop(1, '#178a46'); X.fillStyle = hg; X.fillRect(-160, -270, 320, 100);
    surf(ell(-106, -218, 30, 30), -136, -248, 60, 60, ['#ffffff', '#f2f2f2', '#c8c8c8'], { hatch: false, lw: .6 }); txt('🥚', -106, -216, 32);
    txt('Grupo de Receitas', -64, -232, 24, { align: 'left', fill: '#ffffff', maxW: 210 }); txt('5.214 membros', -64, -200, 17, { align: 'left', fill: 'rgba(255,255,255,.85)', w: 600, maxW: 200 });
    const B = [[T.grupo, -1, 'Ovo perfeito! 🥚', -126], [T.receitas, -1, 'Receita nova no grupo ✨', -58], [T.whats - .1, 1, 'Quero!!', 10], [T.link, 1, 'Entrei! 🙌', 78], [T.bio - .05, -1, 'Bem-vinda! 💛', 146]];
    B.forEach(([t0, side, s, y]) => { const a = E.back(p(t, t0 - .05, .35)); if (a <= 0) return; X.save(); const bx = side < 0 ? -142 : 142; X.translate(bx, y); X.scale(a, a); X.font = FONT(21, 700); const w = Math.min(270, X.measureText(s).width + 34); const x0 = side < 0 ? 0 : -w;
      X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.roundRect(x0 + 3, -22, w, 48, 18); X.fill(); X.fillStyle = side < 0 ? '#ffffff' : '#d4f8c9'; X.beginPath(); X.roundRect(x0, -25, w, 48, 18); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.35)'; X.stroke();
      txt(s, x0 + 17, 0, 21, { align: 'left', w: 700, maxW: w - 28 }); X.restore(); });
    if (t > T.grupo - .3) { X.save(); X.fillStyle = '#ffffff'; X.beginPath(); X.roundRect(-142, 196, 90, 40, 16); X.fill(); [0, 1, 2].forEach(k => { X.fillStyle = '#8a8a8a'; X.beginPath(); X.arc(-120 + k * 22, 216 - 5 * Math.max(0, Math.sin(t * 8 - k)), 6, 0, TAU); X.fill(); }); X.restore(); }
    const press = bump(t, T.whats, .25), ba = E.back(p(t, T.entra + .1, .4));
    if (ba > 0) { X.save(); X.translate(0, 280); X.scale(ba * (1 - .08 * press), ba * (1 - .08 * press)); surf(rr(-132, -30, 264, 60, 30), -132, -30, 264, 60, ['#7fe0a4', '#25a85c', '#11703b'], { hatch: false, lw: .9 }); txt('ENTRAR NO GRUPO', 0, 2, 23, { fill: '#ffffff', maxW: 226 }); X.restore(); }
    X.restore();
    ring(t, 0, 280, T.whats, 30, 150, '#ffffff', .5);
    X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.stroke();
    surf(rr(-50, -284, 100, 20, 10), -50, -284, 100, 20, ['#6a6e76', '#33363c', '#141518'], { hatch: false, spec: false, rim: false, lw: .5 });
    X.save(); X.globalAlpha = .2; X.strokeStyle = '#ffffff'; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-130, 280); X.lineTo(110, -250); X.stroke(); X.restore();
    X.restore();
  }
  function bubbleC(t, a, k = 1) {
    if (a <= 0) return;
    const pu = a * (1 + .04 * Math.sin(t * 5) + .1 * (bump(t, T.receitas, .3) + bump(t, T.whats, .3)));
    X.save(); X.translate(780, 790 + Math.sin(t * 2) * 8); X.rotate(.05 + Math.sin(t * 2.2) * .03); X.scale(pu, pu);
    const pth = () => { X.roundRect(-150, -84, 300, 150, 42); X.moveTo(-84, 58); X.lineTo(-140, 112); X.lineTo(-36, 62); };
    X.fillStyle = 'rgba(60,8,8,.35)'; X.save(); X.translate(8, 12); X.beginPath(); pth(); X.fill(); X.restore();
    surf(pth, -150, -84, 300, 196, GREEN, { hatch: false, specA: .6, lw: 1.1 });
    txt('Receita nova!', 0, -32, 38, { fill: '#ffffff', sw: 6, stroke: '#137043', maxW: 260 });
    [-34, 0, 34].forEach((dx, k) => surf(ell(dx, 22 - 8 * Math.max(0, Math.sin(t * 8 - k)), 11, 11), dx - 11, 11, 22, 22, ['#ffffff', '#f4fff6', '#cfe9d6'], { hatch: false, rim: false, spec: false, lw: .5 }));
    const nb = E.back(p(t, T.receitas, .3)); if (nb > 0) { X.save(); X.translate(140, -80); X.scale(nb, nb); surf(ell(0, 0, 32, 32), -32, -32, 64, 64, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: .8 }); txt('+1', 0, 2, 28, { fill: RED }); X.restore(); }
    X.restore();
    const fb = E.back(p(t, T.receitas + .1, .4)) * k; if (fb > 0) { X.save(); X.translate(790, 1170); X.scale(fb * .8, fb * .8); X.rotate(Math.sin(t * 2) * .04); halfEgg(0, -60, 100, 'hero', { glow: .5 + .3 * Math.sin(t * 4) }); X.restore(); }
  }
  function ctaCard(t, flip) {
    const ent = E.back(p(t, 26.95, .35)); if (ent <= 0) return;
    // varal de barbante
    X.beginPath(); X.moveTo(20, 330); X.quadraticCurveTo(540, 352, 1060, 330); X.lineWidth = 5 + LW * 1.4; X.strokeStyle = INK; X.stroke(); X.lineWidth = 5; X.strokeStyle = '#e2c38c'; X.stroke();
    const sx = Math.cos(Math.PI * flip); if (Math.abs(sx) < .02) { pins(t); return; }
    X.save(); X.translate(540, 364); X.scale((.6 + .4 * ent) * Math.abs(sx), .6 + .4 * ent); X.rotate(Math.sin(t * 1.3) * .006);
    const w = 860, h = 256;
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-w / 2 + 10, 14, w, h, 24); X.fill();
    surf(rr(-w / 2, 0, w, h, 24), -w / 2, 0, w, h, ['#fffef8', '#fbf5e6', '#ddd0b2'], { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(-w / 2, 0, w, h, 24); X.clip(); for (let k = 0; k < 6; k++) line([-400, 64 + k * 36, 400, 64 + k * 36], 1.5, 'rgba(120,150,190,.22)'); X.restore();
    if (flip < .5) {
      txt('Entra no grupo', 0, 72, 64, { maxW: 780 });
      const u = E.o(p(t, T.whats - .05, .25)), b = 1 + .1 * bump(t, T.whats - .02, .3), rb = 1 + .1 * bump(t, T.receitas - .02, .3);
      X.font = FONT(50); const w1 = X.measureText('de receitas no').width + 16, w2 = X.measureText('WhatsApp').width, x0 = -(w1 + w2) / 2;
      X.save(); X.translate(x0 + w1 / 2, 142); X.scale(rb, rb); txt('de receitas no', 0, 0, 50); X.restore();
      X.save(); X.translate(x0 + w1 + w2 / 2, 142); X.scale(b, b); txt('WhatsApp', 0, 0, 50, { fill: mix('#8a7a70', '#178a46', u) }); X.restore();
      const lb = E.back(p(t, T.link - .05, .35)); if (lb > 0) { X.save(); X.translate(0, 210); X.scale(lb * (1 + .12 * bump(t, T.bio - .02, .3)), lb * (1 + .12 * bump(t, T.bio - .02, .3))); txt('👉 link na bio', 0, 0, 52, { fill: RED, maxW: 600 }); X.restore(); }
      const ar = E.back(p(t, T.bio - .04, .35)); if (ar > 0) { X.save(); X.translate(250 + 10 * Math.abs(Math.sin(t * 6)), 210); X.rotate(Math.PI); X.scale(ar * .55, ar * .55); surf(poly([-50, -16, 10, -16, 10, -40, 56, 0, 10, 40, 10, 16, -50, 16]), -50, -40, 106, 80, REDP, { hatch: false, lw: 1.1 }); X.restore(); }
    } else {
      X.scale(-1, 1); X.scale(-1, 1);
      const pb = 1 + .08 * bump(t, T.produtos - .02, .3);
      X.save(); X.translate(0, 72); X.scale(pb, pb); txt('Produtos de cozinha', 0, 0, 62, { maxW: 780 }); X.restore();
      const l2 = E.o(p(t, T.que - .05, .3)); if (l2 > 0) { X.save(); X.globalAlpha *= l2; txt('que eu uso', 0, 142, 50, {}); X.restore(); }
      const l3 = E.back(p(t, T.tambem - .05, .35)); if (l3 > 0) { X.save(); X.translate(0, 210); X.scale(l3 * (1 + .12 * bump(t, T.bio2 - .02, .3)), l3 * (1 + .12 * bump(t, T.bio2 - .02, .3))); txt('→ também na bio', 0, 0, 50, { fill: RED, maxW: 640 }); X.restore(); }
    }
    X.restore();
    pins(t);
  }
  function pins(t) {
    for (const px of [260, 820]) { X.save(); X.translate(px, 350); X.rotate(Math.sin(t * 1.3 + px) * .03); surf(rr(-14, -30, 28, 76, 8), -14, -30, 28, 76, WOOD, { hatch: false, specA: .6, lw: .8 }); line([-14, 6, 14, 6], 4, '#9aa3ad'); X.restore(); }
  }
  function pegboard(t, pin) {
    if (pin <= 0) return;
    X.save(); X.translate(520, 870); X.scale(pin, pin); X.translate(-520, -870);
    const x0 = 100, y0 = 660, w = 840, h = 420;
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(x0 + 12, y0 + 16, w, h, 22); X.fill();
    surf(rr(x0, y0, w, h, 22), x0, y0, w, h, WOOD, { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(x0, y0, w, h, 22); X.clip(); X.strokeStyle = 'rgba(150,96,40,.25)'; X.lineWidth = 2; for (let k = 0; k < 9; k++) { X.beginPath(); for (let x = x0; x < x0 + w + 40; x += 40) X.lineTo(x, y0 + 30 + k * 46 + Math.sin(x * .01 + k) * 5); X.stroke(); }
    for (let i = 0; i < 14; i++) for (let j = 0; j < 7; j++) { X.fillStyle = 'rgba(80,50,20,.55)'; X.beginPath(); X.arc(x0 + 40 + i * 58, y0 + 34 + j * 58, 6, 0, TAU); X.fill(); }
    X.restore();
    const pop = (px, py, t0, draw) => { const s = 1 + .12 * bump(t, t0 - .03, .35); const wob = .25 * Math.exp(-Math.max(0, t - t0) * 3) * Math.sin((t - t0) * 9); X.save(); X.translate(px, py); X.scale(s, s); X.rotate(wob * .4 + Math.sin(t * 1.5 + px) * .015); X.translate(-px, -py); draw(); X.restore(); };
    const hook = (x, y) => { line([x, y, x, y + 26], 8, INK); line([x, y, x, y + 24], 4, '#cfd6dc'); };
    pop(230, 700, T.E + .04, () => { hook(230, 700); X.save(); X.translate(230, 730); X.rotate(Math.PI / 2); skimmer(300, 0, Math.PI, .78, false, t); X.restore(); });
    pop(430, 760, T.produtos, () => { hook(430, 712); X.save(); X.translate(430, 970); X.scale(.48, .48);
      const fr = frust(PR, PR * .95, PH, PKY); X.fillStyle = '#e8e2d2'; X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, 0, TAU); X.fill();
      X.beginPath(); fr(); X.fillStyle = enamelH(-PR, PR); X.fill(); X.lineWidth = LW * 2.2; X.strokeStyle = INK; X.stroke();
      X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, 0, TAU); X.lineWidth = 12 + LW * 4; X.strokeStyle = INK; X.stroke(); X.lineWidth = 12; X.strokeStyle = '#1f3b5a'; X.stroke();
      for (const d of [-1, 1]) { X.save(); X.translate(d * (PR + 4), -PH + 46); X.beginPath(); X.ellipse(d * 30, 0, 32, 16, 0, 0, TAU); X.lineWidth = 10 + LW * 3; X.strokeStyle = INK; X.stroke(); X.lineWidth = 10; X.strokeStyle = '#1f3b5a'; X.stroke(); X.restore(); }
      X.restore(); });
    pop(640, 760, T.produtos + .18, () => { hook(640, 712); bellTimer(640, 880, .5, 6 + 2 * Math.sin(t), 0, t, false); });
    pop(840, 980, T.cozinha, () => { eggCup(840, 1040, .7, t, () => egg(0, -170, 58, 76, Math.sin(t * 2) * .05, { peeled: true })); });
    for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; sparkle(160 + k * 140, 760 + (k % 2) * 220 - 50 * u, .45 * Math.sin(u * Math.PI) * p(t, T.produtos, .4)); }
    X.restore();
  }
  function ctaF(t) {
    if (!vis(ZI - 60, 300, ZI + 1200, 1920)) return;
    X.save(); X.translate(ZI, 0);
    ctaCounter(t);
    const fl = E.io(p(t, T.E - .12, .4));
    const out = E.i(p(t, T.E - .32, .25));
    if (out < 1) { const ps = (.5 + .5 * E.back(p(t, 27.0, .4))) * (1 - out); X.save(); X.translate(320, 930); X.rotate(-.2 * out); X.scale(ps * .76, ps * .76); X.rotate(-.25 * (1 - E.o(p(t, T.entra + .06, .45)))); phoneC(t); X.restore(); }
    bubbleC(t, E.back(p(t, T.grupo - .05, .45)) * (1 - out), 1 - out);
    pegboard(t, E.o(p(t, T.E - .06, .3)));
    ctaCard(t, fl);
    const nm = E.back(p(t, T.que - .2, .35));
    if (nm > 0) {
      X.save(); X.translate(540, 1160); X.scale(nm, nm);
      X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-372, -40, 760, 92, 26); X.fill();
      surf(rr(-380, -48, 760, 92, 26), -380, -48, 760, 92, ['#ffffff', '#fffaf0', '#efe2c8'], { hatch: false, specA: .4 });
      const s = '@receitandoia', n = Math.floor(s.length * p(t, T.que, Math.max(.3, T.bio2 - T.que - .1))), sh = s.slice(0, n);
      X.font = FONT(60); X.textAlign = 'left'; X.textBaseline = 'middle';
      const full = X.measureText(s).width, w = X.measureText(sh).width, x0 = -full / 2;
      X.fillStyle = INK; X.fillText(sh, x0, -6);
      if (Math.floor(t * 2.4) % 2 === 0 || n < s.length) { X.fillStyle = RED; X.fillRect(x0 + w + 6, -34, 8, 56); }
      const ul = E.o(p(t, T.bio2 - .05, .35)); if (ul > 0) line([x0, 28, x0 + full * ul, 28], 9, RED);
      X.restore();
      if (t > T.bio2) for (let k = 0; k < 6; k++) { const u = (t - T.bio2) * 1.4 + k / 6; sparkle(540 + Math.cos(k * 1.05 + t) * 380, 1160 + Math.sin(k * 1.05 + t) * 50, .5 * (.6 + .4 * Math.sin(u * 5))); }
    }
    X.restore();
  }

  // ---------- títulos e selos de tela (sempre abaixo de y 320) ----------
  const SXw = wx => 540 + (wx - CX) * CZ;
  function BT(t, s, tin, tout, x, y, size, fill, inner, o = {}) {
    const a = p(t, tin - .04, .2), out = p(t, tout, .1); if (a <= 0 || out >= 1) return;
    const shv = o.shake && t < tin + .5 ? Math.sin(t * 85) * 9 * (1 - p(t, tin, .5)) : 0;
    let pul = 1; if (o.pul) for (const tp of o.pul) pul += .08 * bump(t, tp - .03, .3);
    const ent = o.slow ? lerp(.6, 1, E.o(p(t, tin - .04, .6))) : lerp(1.15, 1, E.o(a));
    bigText(s, x + shv, y, size, fill, ent * (1 - .15 * out) * pul, cl(a * 3) * (1 - out), { inner: inner ? [inner, 9] : null, rot: o.rot === undefined ? -.03 : o.rot, maxW: o.maxW || 790 });
  }
  function hookText(t) {
    const out = p(t, 2.94, .12);
    if (out >= 1) return;
    const L = [['SEU OVO', 364, 100, '#ffffff'], ['GRUDA NA', 466, 100, '#ffffff'], ['CASCA?', 570, 132, RED]];
    L.forEach(([s, y, sz, col], k) => {
      let sc = (1 - .2 * out) * (1 + .06 * (1 - E.o(p(t, 0, .3)))), shv = t < .45 ? Math.sin(t * 80 + k * 2) * 8 * (1 - p(t, 0, .45)) : 0;
      if (k === 0) sc *= 1 + .08 * bump(t, T.ovo - .03, .3);
      if (k === 1) sc *= 1 + .08 * bump(t, T.gruda - .03, .3);
      if (k === 2) { sc *= 1 + .14 * bump(t, T.casca - .03, .26) + .08 * bump(t, T.verde - .02, .3); if (t > T.casca - .03 && t < T.casca + .5) shv += Math.sin(t * 90) * 9 * (1 - p(t, T.casca, .5)); }
      bigText(s, 540 + shv, y, sz, col, sc, 1 - out, { inner: k === 2 ? ['#ffffff', 10] : null, rot: k === 2 ? -.04 + Math.sin(t * 3) * .01 : -.015, maxW: 860 });
    });
  }
  function labelsText(t) {
    BT(t, 'PARA!', T.para, 4.66, 540, 420, 160, RED, '#ffffff', { shake: 1, pul: [T.fria] });
    BT(t, 'FERVE A ÁGUA', T.ferve, 6.16, 540, 420, 106, '#ffffff', '#1f5f7a', { pul: [T.agua2, T.primeiro] });
    BT(t, '1 COLHER DE VINAGRE', T.colher, 7.14, 540, 420, 86, '#fff3c4', '#8a5a08', { pul: [T.vinagre] });
    BT(t, 'ABAIXA O FOGO', T.abaixa, 8.08, 540, 420, 104, '#ffffff', '#b0461f', { pul: [T.fogo] });
    BT(t, 'OVOS NA COLHER', T.coloca, 9.55, 540, 420, 100, '#ffffff', '#1f5f7a', { pul: [T.ovos, T.colher2] });
    BT(t, 'DEVAGAR...', T.devagar, 10.16, 540, 420, 118, '#fff3c4', '#1f5f7a', { slow: 1 });
    BT(t, 'MARCA O TEMPO', T.agora, 11.42, 540, 410, 104, '#ffffff', '#1f5f7a', { pul: [T.tempo] });
    BT(t, 'NEM 1 MINUTO A MAIS!', T.nem, 16.32, 540, 410, 84, '#ffffff', RED, { shake: 1, pul: [T.mais] });
    BT(t, 'DIRETO NO GELO!', T.tira + .08, 18.72, 540, 420, 104, '#e2f7ff', '#1f6f9c', { pul: [T.tigela, T.gelo] });
    BT(t, 'SOLTA A CASCA!', T.solta, 20.96, 540, 420, 100, '#ffffff', '#1f6f9c', { pul: [T.casca1] });
    BT(t, 'BATE DE LEVE', T.bate, 22.36, 540, 420, 106, '#ffffff', '#8a5a08', { pul: [T.leve, T.pia] });
    BT(t, 'ROLA NA MÃO', T.rola, 23.64, 540, 420, 112, '#ffffff', '#8a5a08', { pul: [T.palma, T.mao] });
    BT(t, 'SAI INTEIRINHA!', T.casca2, 24.88, 540, 420, 100, '#fff3c4', '#1f7a4a', { shake: 1, pul: [T.inteirinha] });
    BT(t, 'GEMA AMARELINHA', T.gema3, 25.78, 540, 420, 92, '#ffd93a', '#8a5a08', { pul: [T.amarelinha] });
    BT(t, 'SEM ANEL VERDE', T.sem, 26.84, 540, 420, 96, '#ffffff', RED, { pul: [T.anel, T.verde2] });
  }
  function fiveMin(t) {
    const a = E.back(p(t, T.por - .08, .3)) * (1 - E.i(p(t, 19.94, .12))); if (a <= 0) return;
    const v = 5;
    X.save(); X.translate(540, 430); X.scale(a * (1 + .1 * bump(t, T.cinco - .02, .3) + .06 * bump(t, T.minutos2 - .02, .3)), a * (1 + .1 * bump(t, T.cinco - .02, .3))); X.rotate(-.03);
    shadow(6, 96, 200, 16, .35);
    surf(rr(-210, -86, 420, 172, 40), -210, -86, 420, 172, CREAM, { specA: .45 });
    surf(rr(-170, -60, 250, 104, 18), -170, -60, 250, 104, ['#cfe8f2', '#9ccbe0', '#5f93ad'], { hatch: false, rim: false, lw: .9, specA: .5 });
    X.save(); X.font = `800 76px 'Inter Tight',monospace`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = 'rgba(20,50,70,.12)'; X.fillText('88:88', -45, -6); X.fillStyle = '#123a52'; X.fillText(`0${v}:00`, -45, -6); X.restore();
    surf(ell(140, -24, 34, 34), 106, -58, 68, 68, REDP, { hatch: false, lw: .8 }); txt('MIN', 140, -22, 20, { fill: '#ffffff' });
    surf(ell(140, 46, 22, 22), 118, 24, 44, 44, NAVY, { hatch: false, lw: .7 });
    X.restore();
    if (t > T.cinco) ring(t, 540, 430, T.cinco, 120, 300, '#7cc4ea', .5);
  }
  function solta(t) {
    const a = E.back(p(t, T.solta - .08, .34)) * (1 - E.i(p(t, 20.96, .12))); if (a <= 0) return;
    const x = 540, y = 720, r = 176, gap = E.io(p(t, T.solta, .6));
    X.save(); X.translate(x, y); X.scale(a, a); X.translate(-x, -y);
    lupa(x, y, r, () => {
      const cx = x - 40, cy = y + 560, R0 = 520;
      X.fillStyle = '#9fd6ef'; X.fillRect(x - r, y - r, 2 * r, 2 * r);
      for (let k = 0; k < 8; k++) { const u = (t * .3 + k / 8) % 1; X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.arc(x - r + rnd(k) * 2 * r, y - r + u * 2 * r * .4, 4, 0, TAU); X.fill(); }
      const g0 = 6 + 30 * gap, Rm = R0 + g0, Rs = Rm + 10;
      X.beginPath(); X.arc(cx, cy, Rs + 46, 0, TAU); const sg = X.createRadialGradient(cx, cy, Rs, cx, cy, Rs + 46); sg.addColorStop(0, '#d8c09a'); sg.addColorStop(1, '#fff6e6'); X.fillStyle = sg; X.fill();
      for (let k = 0; k < 14; k++) { const a2 = -Math.PI / 2 - .5 + k * .075; X.fillStyle = 'rgba(150,110,60,.5)'; X.beginPath(); X.arc(cx + Math.cos(a2) * (Rs + 24), cy + Math.sin(a2) * (Rs + 24), 3.5, 0, TAU); X.fill(); }
      X.beginPath(); X.arc(cx, cy, Rs + 46, 0, TAU); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
      X.beginPath(); X.arc(cx, cy, Rs, 0, TAU); X.fillStyle = 'rgba(255,255,255,.92)'; X.fill(); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke();
      X.beginPath(); X.arc(cx, cy, Rm, 0, TAU); const gg = X.createRadialGradient(cx, cy, R0, cx, cy, Rm); gg.addColorStop(0, 'rgba(180,230,255,.9)'); gg.addColorStop(1, 'rgba(255,255,255,.95)'); X.fillStyle = gg; X.fill();
      X.beginPath(); X.arc(cx, cy, R0, 0, TAU); X.fillStyle = '#ffffff'; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
      glow(x - 60, y + 10, 120, '200,235,255', .6 * gap);
      for (let k = 0; k < 5; k++) sparkle(x - 130 + k * 60, cy - R0 - g0 / 2 + Math.abs(x - 130 + k * 60 - cx) * .0 + 4, .35 * gap * (.6 + .4 * Math.sin(t * 6 + k)));
      if (gap > .3) for (const d of [-1, 1]) { const ay = cy - R0 - g0 / 2 + 2; const ax = x + 90; line([ax, ay + d * 8, ax, ay + d * (16 + 22 * gap)], 6, '#1f3b5a'); }
      txt('casca', x + 20, y - r + 50, 26, { fill: '#7a5a2a', w: 800 }); txt('clara', x + 10, y + 120, 28, { fill: '#5f93ad', w: 800 });
    }, .7);
    X.restore();
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d'); LY = document.createElement('canvas'); LY.width = 1080; LY.height = 1920; LX = LY.getContext('2d');
      DUR = ctx.b - ctx.a;
      const R = i => Math.max(0, ctx.rel(i));
      Object.assign(T, {
        seu: R(0), ovo: R(1), gruda: R(3), na: R(4), casca: R(5), e: R(6), gema: R(8), verde: R(10), para: R(11), ovo2: R(14), agua: R(16), fria: R(17),
        ferve: R(18), agua2: R(19), primeiro: R(20), com: R(21), colher: R(23), vinagre: R(25), abaixa: R(26), fogo: R(28), coloca: R(30), ovos: R(32), colher2: R(35), devagar: R(36),
        agora: R(37), marca: R(38), tempo: R(40), seis: R(41), mole: R(45), nove: R(46), cremosa: R(49), doze: R(51), dura: R(54), nem: R(55), minuto: R(57), mais: R(59),
        tira: R(60), joga: R(62), tigela: R(65), agua3: R(67), gelo: R(69), por: R(70), cinco: R(71), minutos2: R(72), solta: R(74), casca1: R(76),
        bate: R(77), leve: R(79), pia: R(81), rola: R(82), palma: R(84), mao: R(86), casca2: R(89), sai: R(90), inteirinha: R(91),
        gema3: R(92), amarelinha: R(93), sem: R(94), anel: R(95), verde2: R(96),
        entra: R(97), grupo: R(99), receitas: R(101), whats: R(103), link: R(105), bio: R(108), E: R(109), produtos: R(111), cozinha: R(113), que: R(114), tambem: R(117), bio2: R(120)
      });
      crackSet(CRT, 9, 3, .72, .1, .4, .14);
      crackSet(CRN, 26, 11, 0, 0, 1.3, .16);
      POT_EGGS.push({ x: -10, y: 0, r: .3, tin: T.ovos + .05, tout: T.joga - .02 }, { x: 40, y: 14, r: -.4, tin: T.colher2 + .05, tout: T.joga + .12 }, { x: -70, y: 22, r: .7, tin: 10.4, tout: T.joga + .26 });
      [[-60, 900, .3], [70, 916, -.5], [0, 930, .9]].forEach(([x, y, r], k) => BOWL_EGGS.push({ x, y, r, t0: T.joga + k * .14, d: .62 }));
      KEYS.push(
        [0, .01, ZA + 540, 880, 1.3], [.01, .34, ZA + 540, 880, 1.26], [.34, 1.9, ZA + 560, 876, 1.3], [1.9, 2.3, ZA + 540, 884, 1.3], [2.3, 3.0, ZA + 560, 884, 1.32],
        [3.08, 3.081, ZP + 480, 880, 1.24], [3.081, 3.4, ZP + 480, 880, 1.28], [3.4, 4.86, ZP + 480, 882, 1.3],
        [4.86, 4.861, PX + 40, 870, 1.22], [4.861, 5.2, PX + 40, 870, 1.26], [5.2, 6.0, PX + 40, 868, 1.28], [6.0, 6.4, PX + 40, 866, 1.27], [6.4, 7.35, PX + 40, 866, 1.28],
        [7.35, 7.7, PX + 40, 900, 1.3], [7.7, 8.3, PX + 40, 904, 1.3], [8.3, 8.65, PX + 40, 866, 1.28], [8.65, 9.6, PX + 40, 864, 1.29], [9.6, 10.4, PX + 40, 872, 1.3],
        [10.4, 10.401, ZT + 540, 960, 1.0], [10.401, 16.45, ZT + 540, 962, 1.015],
        [16.45, 16.451, PX + 431, 650, .65], [16.451, 17.3, PX + 436, 656, .655], [17.3, 17.75, BWL, 870, 1.26], [17.75, 19.0, BWL, 870, 1.3], [19.0, 20.2, BWL, 868, 1.32], [20.2, 21.1, BWL, 870, 1.34],
        [21.1, 21.101, SKX + 40, 860, 1.26], [21.101, 21.45, SKX + 40, 860, 1.3], [21.45, 22.4, SKX + 40, 862, 1.34], [22.4, 22.8, ZS + 470, 820, 1.3], [22.8, 23.85, ZS + 470, 818, 1.34], [23.85, 24.2, ZS + 450, 810, 1.26], [24.2, 25.0, ZS + 450, 808, 1.3],
        [25.0, 25.001, ZH + 500, 900, 1.28], [25.001, 25.35, ZH + 500, 900, 1.32], [25.35, 26.95, ZH + 500, 902, 1.34],
        [26.97, 26.971, ZI + 540, 960, 1.0], [27.0, DUR, ZI + 540, 958, 1.01]
      );
      PUN.push([T.ovo, .03], [T.casca, .05], [T.verde, .05], [T.para, .06], [T.fria, .05], [T.ferve, .03], [T.primeiro, .03], [T.vinagre, .03], [T.abaixa, .02], [T.ovos, .03],
        [T.seis, .015], [T.nove, .015], [T.doze, .015], [T.mais, .03], [T.joga + .6, .04], [T.gelo, .04], [T.cinco, .03], [T.solta, .03],
        [T.bate, .03], [T.leve, .02], [T.pia, .03], [T.rola, .02], [T.inteirinha, .05], [T.amarelinha, .04], [T.anel, .04], [T.bio, .02], [T.produtos, .02], [T.bio2, .02]);
      SHK.push([0, 12, .4], [T.casca, 10, .35], [T.verde, 8, .3], [T.para, 12, .4], [T.fria, 8, .3], [T.mais, 12, .4], [T.joga + .6, 6, .25], [T.inteirinha, 6, .3], [T.anel, 6, .25]);
      const S = [
        [.04, 'impact', .9], [.04, 'shot', 1.6], [.05, 'thud', 1], [.08, 'whoosh', .5], [T.ovo, 'pop', 2.4], [T.ovo, 'pop2', 1.2],
        [T.gruda - .2, 'swish', 2.4], [T.gruda, 'tick', 6], [T.na, 'tick', 5], [T.casca, 'snap', 3.4], [T.casca + .02, 'error', 4],
        [T.e, 'cut', 3], [T.e + .2, 'swish', 2.2], [T.gema, 'pop2', 2.6], [T.verde - .1, 'whoosh', 1.4], [T.verde + .04, 'stamp', 3.8], [T.verde + .06, 'error', 3.4],
        [3.08, 'whoosh', .18], [3.3, 'drop', .12], [T.para, 'stamp', .26], [T.para + .02, 'error', .18], [T.ovo2 - .1, 'swish', .12], [T.ovo2 + .28, 'drop', .2], [T.agua, 'shimmer', .14], [T.fria, 'stamp', .22], [T.fria + .02, 'error', .16],
        [4.86, 'whoosh', .18], [T.ferve, 'zap', .1], [T.ferve + .1, 'blip', .12], [T.agua2, 'pop', .14], [T.primeiro, 'ding', .16], [T.com, 'pop', .12], [T.colher, 'drop', .12], [T.vinagre, 'drop', .16], [T.vinagre + .2, 'shimmer', .1],
        [7.35, 'zoomin', .1], [T.abaixa, 'click', .16], [T.abaixa + .24, 'blip', .14], [T.fogo - .02, 'blip', .14], [8.3, 'whoosh', .12], [T.ovos, 'drop', .16], [T.colher2, 'drop', .14], [T.devagar, 'swish', .08], [10.36, 'drop', .12],
        [T.agora - .02, 'whoosh', .2], [T.agora + .1, 'pop', .14], [T.tempo, 'tick', .1], [T.seis, 'ding', .18], [T.seis + .06, 'pop', .12], [T.mole, 'drop', .14], [T.nove, 'ding', .18], [T.nove + .06, 'pop', .12], [T.cremosa, 'pop2', .12], [T.doze, 'ding', .2], [T.doze + .06, 'pop', .12], [T.dura, 'thud', .16],
        [T.nem, 'riser', .1], [T.nem + .05, 'ding', .1], [T.minuto, 'tick', .12], [T.mais, 'stamp', .26], [T.mais + .02, 'error', .2],
        [16.45, 'whoosh', .2], [T.joga, 'swish', .18], [T.joga + .2, 'swish', .12], [17.3, 'whoosh', .12], [T.joga + .6, 'drop', .2], [T.joga + .75, 'drop', .16], [T.joga + .9, 'drop', .14], [T.agua3, 'drop', .12], [T.gelo - .1, 'shimmer', .18], [T.gelo + .05, 'tick', .12],
        [T.por - .05, 'pop', .14], [T.cinco, 'blip', .16], [T.cinco + .2, 'blip', .12], [T.solta - .08, 'zoomin', .12], [T.solta + .1, 'shimmer', .14], [T.casca1, 'pop2', .12],
        [21.1, 'whoosh', .18], [T.bate, 'snap', .2], [T.leve, 'snap', .16], [T.pia, 'snap', .18], [22.4, 'whoosh', .12], [T.rola - .2, 'pop', .12], [T.rola + .1, 'shatter', .08], [T.palma, 'snap', .1], [T.mao, 'shatter', .07],
        [T.casca2 - .05, 'swish', .16], [T.sai, 'spin', .1], [T.inteirinha, 'ding', .2], [T.inteirinha + .05, 'shimmer', .16],
        [25.0, 'whoosh', .18], [T.gema3, 'pop', .14], [T.amarelinha, 'shimmer', .2], [T.sem, 'pop2', .12], [T.anel, 'stamp', .2], [T.verde2, 'error', .12],
        [26.97, 'whoosh', .2], [T.entra, 'pop', .12], [T.grupo - .05, 'notif', .16], [T.receitas, 'pop2', .16], [T.whats, 'click', .12], [T.link, 'pop', .12], [T.bio, 'ding', .16],
        [T.E - .14, 'whoosh', .18], [T.E + .04, 'pop2', .14], [T.produtos, 'pop', .12], [T.produtos + .18, 'pop2', .14], [T.cozinha, 'pop', .18], [T.bio2, 'ding', .22]
      ];
      const BODY = 5;
      for (let k = 0; k < 13; k += 2) S.push([T.que + k / 13 * (T.bio2 - T.que - .1), 'key', .08]);
      // ganho medido por efeito (mix − voz, >200 Hz, janela 10 ms vs p99 da voz): gancho ≈ −10 dB, corpo ≈ −21 dB
      const GAIN = {"impact@0.01": 2.5, "shot@0.01": 1.1, "thud@0.02": 2.5, "whoosh@0.05": 1.5, "pop@0.33": 0.05, "pop2@0.33": 0.05, "swish@0.69": 1.012, "tick@0.89": 0.468, "tick@1.21": 0.569, "snap@1.39": 0.891, "error@1.41": 0.841, "cut@1.83": 0.661, "swish@2.03": 1.135, "pop2@2.11": 1.288, "whoosh@2.43": 1.273, "stamp@2.57": 1.56, "error@2.59": 0.791, "whoosh@3.05": 1.035, "drop@3.27": 3.126, "stamp@3.11": 1.531, "error@3.13": 1.047, "swish@3.49": 1.514, "drop@3.87": 2.018, "shimmer@4.13": 1.679, "stamp@4.31": 1.718, "error@4.33": 1.189, "whoosh@4.83": 1.0, "zap@4.81": 1.778, "blip@4.91": 1.259, "pop@5.13": 0.966, "ding@5.39": 1.035, "pop@5.83": 1.135, "drop@6.31": 3.126, "drop@6.71": 2.427, "shimmer@6.91": 2.344, "zoomin@7.32": 1.95, "click@7.29": 0.804, "blip@7.53": 1.084, "blip@7.75": 1.084, "whoosh@8.27": 1.567, "drop@8.69": 2.455, "drop@9.27": 2.661, "swish@9.69": 2.344, "drop@10.33": 2.427, "whoosh@10.31": 0.684, "pop@10.43": 0.724, "tick@11.07": 1.567, "ding@11.45": 0.923, "pop@11.51": 1.122, "drop@12.31": 2.692, "ding@12.79": 0.923, "pop@12.85": 1.122, "pop2@13.41": 2.113, "ding@14.17": 0.832, "pop@14.23": 1.122, "thud@14.77": 4.074, "riser@15.25": 2.163, "ding@15.30": 1.66, "tick@15.61": 1.334, "stamp@16.05": 1.514, "error@16.07": 0.944, "whoosh@16.42": 0.902, "swish@16.71": 0.989, "swish@16.91": 1.585, "whoosh@16.92": 1.531, "whoosh@17.27": 1.531, "drop@17.31": 1.884, "drop@17.46": 2.291, "drop@17.61": 2.541, "drop@18.19": 3.548, "shimmer@18.45": 1.303, "tick@18.60": 1.303, "pop@18.94": 0.966, "blip@19.09": 0.944, "blip@19.29": 1.259, "zoomin@20.05": 1.531, "shimmer@20.23": 1.679, "pop2@20.61": 2.089, "whoosh@21.07": 1.084, "snap@21.11": 0.841, "snap@21.57": 1.059, "snap@21.97": 0.944, "whoosh@22.37": 1.514, "pop@22.29": 1.135, "shatter@22.59": 1.82, "snap@22.81": 1.66, "shatter@23.21": 2.163, "swish@23.72": 1.161, "spin@24.09": 1.365, "ding@24.27": 0.499, "shimmer@24.32": 0.877, "whoosh@24.97": 0.989, "pop@25.01": 0.966, "shimmer@25.39": 1.175, "pop2@25.91": 2.089, "stamp@26.09": 2.018, "error@26.37": 1.585, "whoosh@26.94": 0.966, "pop@26.91": 1.122, "notif@27.26": 0.933, "pop2@27.67": 1.567, "click@28.29": 1.084, "pop@28.97": 1.122, "ding@29.43": 0.776, "whoosh@29.67": 0.953, "pop2@29.85": 1.799, "pop@29.99": 1.135, "pop2@30.17": 1.799, "pop@30.51": 0.75, "ding@32.03": 0.759, "key@30.91": 1.778, "key@31.07": 2.291, "key@31.22": 1.884, "key@31.38": 1.758, "key@31.54": 1.862, "key@31.70": 2.065, "key@31.85": 1.972};
      S.forEach(([tt, n, v]) => { const t0 = Math.max(0, tt - .03), g = GAIN[`${n}@${t0.toFixed(2)}`] || 1; cue(t0, n, v * g * (tt > 3.0 ? BODY : 1) * (['impact', 'stamp', 'thud', 'shatter', 'snap', 'boom'].includes(n) ? .5 : .63)); });
    },
    seek(t) {
      TT = t;
      const [cx, cy, z, sx, sy, zb] = cam(t); CZ = z; CY = cy; CX = cx; CZB = zb;
      LW = 4.2 / z * Math.min(z, 1.2);
      V = { x0: cx - 560 / z, x1: cx + 560 / z, y0: cy - 980 / z, y1: cy + 980 / z };
      const W = () => X.setTransform(z, 0, 0, z, 540 - cx * z + sx, 960 - cy * z + sy);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#5f97a3'; X.fillRect(0, 0, 1080, 1920);
      W();
      wall(Math.max(V.x0, ZA - 3000), V.y0, Math.min(V.x1, ZI - 30), V.y1, t);
      ctaWall(Math.max(V.x0, ZI - 30), V.y0, V.x1, V.y1, t);
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(-60, 304, 1200, 1700); X.clip(); W();
      counter(ZA - 3000, ZI - 30, t);
      if (vis(ZI - 60, 300, ZI + 20, 1920)) surf(rr(ZI - 60, V.y0 - 20, 40, V.y1 - V.y0 + 40, 4), ZI - 60, V.y0, 40, V.y1 - V.y0, WOOD, { hatch: false, spec: false });
      EA(ZA + 1115, ZA + 1300, () => mug(ZA + 1190, t)); EA(ZC - 250, ZC + 10, () => plant(ZC - 120, t)); EA(ZT - 485, ZT - 115, () => carton(ZT - 300, t)); EA(ZS - 195, ZS + 155, () => kettle(ZS - 50, t)); EA(ZH - 225, ZH - 40, () => mug(ZH - 150, t + 2));
      EA(ZA + 290, ZA + 790, () => hookScene(t)); EA(ZP + 110, ZP + 740, () => coldScene(t)); EA(PX - 335, PX + 335, () => cookScene(t)); flyEggs(t); EA(BWL - 235, BWL + 235, () => bowlScene(t)); timerScene(t); EA(SKX - 245, SKX + 245, () => sinkScene(t)); EA(ZH + 175, ZH + 795, () => heroScene(t)); ctaF(t);
      X.restore();
      X.setTransform(1, 0, 0, 1, 0, 0);
      for (let k = 0; k < 18; k++) { const u = (t * .06 + rnd(k * 9.3)) % 1, y = 1500 - u * 1140; X.fillStyle = `rgba(255,246,210,${.5 * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(80 + rnd(k * 2.7) * 920 + Math.sin(t * .8 + k) * 20, y, 2 + rnd(k) * 3, 0, TAU); X.fill(); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(20,40,55,0)'); vg.addColorStop(1, 'rgba(20,40,55,.28)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      for (const tf of [T.casca, T.verde, T.para, T.fria, T.mais, T.inteirinha, T.amarelinha]) { const fl = 1 - p(t, tf, .18); if (t > tf && fl > 0) { X.fillStyle = `rgba(255,255,255,${.18 * fl})`; X.fillRect(0, 0, 1080, 1920); } }
      X.save(); X.beginPath(); X.rect(0, 312, 1080, 1700); X.clip();
      if (t < 3.2) { hookLupa(t); }
      badge1(t); solta(t); compareBadge(t);
      hookText(t); labelsText(t); fiveMin(t);
      X.restore();
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
