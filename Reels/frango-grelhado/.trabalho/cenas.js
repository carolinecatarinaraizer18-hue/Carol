// Frango grelhado suculento — Animação Premium (Canvas 2D). Um mundo só, câmera que anda por uma cozinha mediterrânea de costa:
// parede de reboco de cal areia com faixas de sol, prateleira de travertino, barrado de zellige turquesa feito à mão,
// bancada de travertino, armários azul-cobalto com puxadores de cerâmica, piso de pedra clara. Tábua de oliveira,
// frigideira-grelha de ferro com duas alças, tigela de vidro, timer limão, prato branco com borda cobalto, camiseta listrada.
// ZA gancho (peito seco) · ZB PARA! · ZC borboleta · ZD salmoura · ZE papel toalha · ZF temperos · ZG fogão (7–10) · ZH suco · ZI fatias · ZJ CTA.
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
  let X, LY, LX, DBGOBJ = false, CZB = 1, T = {}, S = {}, TT = 0, LW = 4, DUR = 32.7, V = { x0: 0, y0: 0, x1: 1080, y1: 1920 }, CZ = 1, CY = 960, CX = 540;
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
    if (DBGOBJ) return;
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
    // várias linhas ('\n'): mesmo tamanho em todas (o maior ajuste de largura vale para todas)
    const L = String(s).split('\n'), mw = o.maxW || 760, sw = o.sw || 22;
    let sz = size; X.font = FONT(size); for (const l of L) { const w = X.measureText(l).width; if (w > mw) sz = Math.min(sz, size * mw / w); }
    const lh = sz * (o.lh || 1.0);
    L.forEach((l, k) => {
      const yy = (k - (L.length - 1) / 2) * lh;
      X.save(); X.globalAlpha *= .35; txt(l, 6, yy + 10, sz, { fill: '#10202a' }); X.restore();
      if (o.halo) txt(l, 0, yy, sz, { fill: o.halo, sw: sw + 16, stroke: o.halo });
      txt(l, 0, yy, sz, { fill, sw, stroke: INK, inner: o.inner || null });
    });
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

  // gota de suco: dourada e translúcida (nunca azul)
  function juiceDrop(x, y, s, a = 1) {
    if (a <= 0 || s <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    const dp = () => { X.moveTo(0, -14); X.quadraticCurveTo(10, 0, 8, 6); X.arc(0, 6, 8, 0, Math.PI); X.quadraticCurveTo(-10, 0, 0, -14); X.closePath(); };
    const g = X.createLinearGradient(-8, -14, 8, 14); g.addColorStop(0, 'rgba(255,250,225,.95)'); g.addColorStop(.5, 'rgba(255,214,120,.85)'); g.addColorStop(1, 'rgba(214,150,50,.9)');
    X.beginPath(); dp(); X.fillStyle = g; X.fill(); X.lineWidth = 1.6; X.strokeStyle = 'rgba(130,72,20,.75)'; X.stroke();
    X.fillStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.ellipse(-3, 2, 2.2, 4, -.3, 0, TAU); X.fill();
    X.restore();
  }
  // fio de suco escorrendo: fino em cima, gota cheia embaixo, translúcido e dourado
  function juiceDrip(x, y0, len, a = 1) {
    if (a <= 0 || len < 3) return; X.save(); X.globalAlpha *= a;
    const r = Math.min(7, 3 + len * .08), yb = y0 + len;
    X.beginPath(); X.moveTo(x - 4, y0); X.quadraticCurveTo(x - 2, yb - r * 2, x - r, yb); X.arc(x, yb, r, Math.PI, 0, true); X.quadraticCurveTo(x + 2, yb - r * 2, x + 4, y0); X.closePath();
    const g = X.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, 'rgba(255,246,210,.9)'); g.addColorStop(.6, 'rgba(255,206,110,.8)'); g.addColorStop(1, 'rgba(214,150,50,.85)');
    X.fillStyle = g; X.fill(); X.lineWidth = 1.5; X.strokeStyle = 'rgba(130,72,20,.6)'; X.stroke();
    X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.ellipse(x - r * .35, yb - r * .2, r * .25, r * .4, 0, 0, TAU); X.fill();
    X.restore();
  }
  // poça de suco dourado
  function juicePool(x, y, rx, ry, a = 1) {
    if (a <= 0 || rx <= 1) return; X.save(); X.globalAlpha *= a;
    const pg = X.createRadialGradient(x, y, 0, x, y, rx); pg.addColorStop(0, 'rgba(255,226,140,.85)'); pg.addColorStop(.7, 'rgba(240,186,80,.7)'); pg.addColorStop(1, 'rgba(214,150,50,.55)');
    X.fillStyle = pg; X.beginPath(); X.ellipse(x, y, rx, ry, 0, 0, TAU); X.fill(); X.lineWidth = 2.5; X.strokeStyle = 'rgba(130,72,20,.6)'; X.stroke();
    X.fillStyle = 'rgba(255,255,255,.85)'; X.beginPath(); X.ellipse(x - rx * .3, y - ry * .35, rx * .28, Math.max(2, ry * .16), 0, 0, TAU); X.fill();
    X.restore();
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
  function glassH(x0, x1) {
    const g = X.createLinearGradient(x0, 0, x1, 0);
    [[0, 'rgba(170,205,215,.55)'], [.15, 'rgba(255,255,255,.55)'], [.32, 'rgba(225,242,246,.18)'], [.7, 'rgba(200,228,236,.14)'], [.9, 'rgba(255,255,255,.4)'], [1, 'rgba(140,180,195,.55)']].forEach(([u, c]) => g.addColorStop(u, c));
    return g;
  }
  function stream(pts, w, col, hi = 'rgba(255,255,255,.55)', a = 1) {
    if (pts.length < 4 || a <= 0) return; line(pts, w + LW * 1.6, INK, a * .9); line(pts, w, col, a);
    X.save(); X.translate(-w * .22, 0); line(pts, Math.max(1.5, w * .22), hi, a); X.restore();
  }
  function grains(x0, y0, x1, y1, n, t, sd, col, sz = 3, dur = .5) {
    for (let k = 0; k < n; k++) { const u = ((t * 1.7 + rnd(sd + k * 1.3)) % 1); const x = lerp(x0, x1, u) + (rnd(sd + k * 2.9) - .5) * 26; const y = lerp(y0, y1, u); X.fillStyle = col; X.beginPath(); X.arc(x, y, sz * (.6 + rnd(sd + k)), 0, TAU); X.fill(); }
  }
  // xícara medidora de vidro (pivô no centro, bico em cima à esquerda)
  function measCup(x, y, ang, s, col, lvl, badge, m = 1) {
    if (s <= 0) return null; X.save(); X.translate(x, y); X.rotate(ang); X.scale(s * m, s);
    const body = () => { X.moveTo(-60, -66); X.lineTo(-74, -80); X.lineTo(-48, -74); X.lineTo(58, -74); X.lineTo(52, 66); X.quadraticCurveTo(50, 78, 38, 78); X.lineTo(-40, 78); X.quadraticCurveTo(-52, 78, -54, 66); X.closePath(); };
    X.beginPath(); X.arc(66, -6, 34, -1.3, 1.3); X.lineWidth = 12 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 12; X.strokeStyle = 'rgba(220,240,244,.95)'; X.stroke();
    if (lvl > 0) { X.save(); X.beginPath(); body(); X.clip(); X.rotate(-ang * m); const yl = lerp(70, -50, lvl); const cg = X.createLinearGradient(0, yl, 0, yl + 140); cg.addColorStop(0, col[0]); cg.addColorStop(.5, col[1]); cg.addColorStop(1, col[2]); X.fillStyle = cg; X.fillRect(-200, yl, 400, 300); X.fillStyle = 'rgba(255,255,255,.5)'; X.fillRect(-200, yl, 400, 5); X.restore(); }
    X.beginPath(); body(); X.fillStyle = glassH(-60, 60); X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    line([-36, -50, -32, 54], 8, 'rgba(255,255,255,.8)');
    for (let k = 0; k < 4; k++) line([30, -40 + k * 30, 46, -40 + k * 30], 3, 'rgba(30,60,80,.6)');
    X.restore();
    if (badge) { X.save(); X.translate(x + 64 * s * m, y - 92 * s); const bs = s * badge[1]; X.scale(bs, bs); shadow(3, 40, 40, 8, .3); surf(ell(0, 0, 40, 40), -40, -40, 80, 80, REDP, { hatch: false, lw: .9, specA: .7 }); txt(badge[0], 0, 3, badge[0].length > 1 ? 34 : 44, { fill: '#ffffff', maxW: 64 }); X.restore(); }
    const ca = Math.cos(ang), sa2 = Math.sin(ang);
    return [x + (-72 * m * ca + 80 * sa2) * s, y + (-72 * m * sa2 - 80 * ca) * s];
  }
  function spoon(x, y, ang, s, fill, col = 'rgba(255,255,255,.95)') {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
    surf(rr(30, -9, 230, 18, 9), 30, -9, 230, 18, STEEL, { hatch: false, specA: .9 });
    surf(ell(0, 0, 54, 34), -54, -34, 108, 68, STEEL, { hatch: false, specA: .9 });
    X.beginPath(); X.ellipse(0, 0, 44, 25, 0, 0, TAU); X.fillStyle = 'rgba(90,100,110,.35)'; X.fill();
    if (fill > 0) { X.beginPath(); X.ellipse(0, -2 - 8 * fill, 44 * fill, 26 * fill, 0, 0, TAU); X.fillStyle = col; X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.35)'; X.stroke(); X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(-12 * fill, -12 * fill, 12 * fill, 5 * fill, 0, 0, TAU); X.fill(); }
    X.restore();
  }
  function noSign(x, y, r, s, a = 1) {
    if (s <= 0 || a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    X.beginPath(); X.arc(0, 0, r, 0, TAU); X.lineWidth = 50 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 50; X.strokeStyle = RED; X.stroke();
    X.lineWidth = 8; X.strokeStyle = 'rgba(255,190,180,.8)'; X.beginPath(); X.arc(0, 0, r + 12, Math.PI * 1.05, Math.PI * 1.45); X.stroke();
    const d = r * .72; line([-d, -d, d, d], 50 + LW * 2, INK); line([-d, -d, d, d], 50, RED); line([-d + 8, -d - 4, d * .4, d * .4 - 12], 8, 'rgba(255,190,180,.8)');
    X.restore();
  }
  function puff(x, y, u, n, R, col = '255,255,255', sd = 1) {
    if (u <= 0 || u >= 1) return;
    for (let k = 0; k < n; k++) { const a = k / n * TAU + rnd(sd + k) * .6, d = R * E.o(u) * (.6 + .5 * rnd(sd + k * 2)), r = (24 + 22 * rnd(sd + k * 3)) * (1 - u * .4); X.save(); X.globalAlpha *= (1 - u) * .85; X.fillStyle = `rgb(${col})`; X.beginPath(); X.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * .6 - 30 * u, r, 0, TAU); X.fill(); X.lineWidth = 2.5; X.strokeStyle = 'rgba(30,22,18,.3)'; X.stroke(); X.restore(); }
  }
  // ganho por efeito (calibrado: gancho ≈ −10 dB, corpo ≈ −21 dB vs p99 da voz)
  const HOOK = {"shot": 1.0, "stamp": 1.4, "impact": 0.06, "thud": 0.06, "whoosh": 0.5}, GAINT = {"click": 0.3735, "ding": 0.4469, "drop": 0.9658, "error": 0.5012, "impact": 1.4495, "key": 0.5528, "notif": 0.3979, "pop": 0.3548, "pop2": 0.6606, "shatter": 0.3185, "shimmer": 0.6308, "shot": 0.2741, "snap": 0.3548, "spin": 0.5013, "stamp": 0.8372, "swish": 0.5012, "thud": 1.4542, "tick": 0.4447, "whoosh": 0.501, "zap": 0.4507, "zoomin": 0.5053};
  const SXw = wx => 540 + (wx - CX) * CZ;

  // ---------- paletas: cozinha mediterrânea de costa ----------
  const SKIN = ['#ffe3cc', '#f0b28c', '#b8714a'];
  const GREEN = ['#a8eec0', '#2fae6a', '#137043'], REDP = ['#ff8a80', '#E53935', '#9e1c19'];
  const STEEL = ['#fbfcfd', '#c3cad2', '#6f7882'], CREAM = ['#fffdf4', '#f6ecd4', '#cdbb94'];
  const IRON = ['#6a6f78', '#33373e', '#111316'], OLIVEW = ['#f3d6a4', '#cf9f62', '#7f5430'];
  const COB = ['#6f9be0', '#1f4e9c', '#0f2a5c'], LEMON = ['#fff7b0', '#f6d32b', '#b88f06'], LEAF = ['#d3e39a', '#7f9a3a', '#3e5a18'];
  const BRASS = ['#fff1b8', '#e3b44c', '#94681a'];
  const RAW = ['#ffe6dc', '#f6b7a6', '#c97d6d'], RAWS = ['#f8c6b8', '#e39a88', '#a8604f'], RAWIN = ['#fff0ea', '#fbc5b6', '#d98f7e'];
  const DRY = ['#f1ebe0', '#d1c6b4', '#948874'], DRYS = ['#e0d6c4', '#bcae96', '#857762'];
  const GOLD = ['#ffe39c', '#eaa548', '#a8641e'], GOLDS = ['#f6c776', '#d18a36', '#8a4c14'], COOKS = ['#fbe9cc', '#ecca94', '#b98a4c'];
  const MEAT = ['#fffdf8', '#f9f0e2', '#dccbb1'];
  const SLV = ['#ffffff', '#eef1f6', '#b4bfcc'], NAVY = '#1c3570';

  // ---------- mundo ----------
  const ZA = 0, ZB = 1300, ZC = 2600, ZD = 3900, ZE = 5200, ZF = 6500, ZG = 7800, ZH = 10400, ZI = 11700, ZJ = 13000;
  const LEDGE = 610, CT = 800, LIP = 1090, CAB = 1126, FL = 1800;
  const C = [2.72, 4.72, 6.46, 10.32, 12.1, 14.13, 17.22, 17.96, 20.6, 23.68, 24.78, 26.98]; // cortes secos
  const on = (t, a, b) => t >= a && t < b;

  // ---------- cenário: reboco de cal, zellige turquesa, travertino, armários azul-cobalto ----------
  function wall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(0, y0, 0, LEDGE); g.addColorStop(0, '#f7ecd6'); g.addColorStop(1, '#e9d6b2');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, LEDGE - y0);
    const cs = 64;
    for (let cx = Math.floor(x0 / cs) * cs; cx < x1; cx += cs) for (let cy = Math.floor(y0 / cs) * cs; cy < LEDGE; cy += cs) {
      const k = cx * .013 + cy * .071;
      X.fillStyle = `rgba(185,150,100,${.10 + .1 * rnd(k)})`; X.beginPath(); X.arc(cx + rnd(k + 1) * cs, cy + rnd(k + 2) * cs, 1.5 + rnd(k + 3) * 2.2, 0, TAU); X.fill();
      if (rnd(k + 4) > .72) { X.fillStyle = 'rgba(255,255,255,.32)'; X.beginPath(); X.ellipse(cx + rnd(k + 5) * cs, cy + rnd(k + 6) * cs, 16 + rnd(k + 7) * 18, 6 + rnd(k + 8) * 6, rnd(k + 9) * 3, 0, TAU); X.fill(); }
      if (rnd(k + 10) > .8) { X.fillStyle = 'rgba(170,130,80,.08)'; X.beginPath(); X.ellipse(cx + rnd(k + 11) * cs, cy + rnd(k + 12) * cs, 26, 12, rnd(k) * 3, 0, TAU); X.fill(); }
    }
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, LEDGE - y0); X.clip();
    X.fillStyle = 'rgba(255,238,195,.24)';
    for (let bx = Math.floor(x0 / 700) * 700 - 700; bx < x1 + 500; bx += 700) { const s2 = Math.sin(t * .35 + bx * .01) * 30; X.beginPath(); X.moveTo(bx + s2, y0); X.lineTo(bx + 210 + s2, y0); X.lineTo(bx - 170 + s2, LEDGE); X.lineTo(bx - 380 + s2, LEDGE); X.closePath(); X.fill(); }
    X.restore();
    // zellige turquesa feito à mão (cada peça num tom)
    const ty = LEDGE + 16, tw = 62;
    X.fillStyle = '#e7eee8'; X.fillRect(x0, ty, x1 - x0, CT - ty);
    for (let r = 0; ty + r * tw < CT; r++) for (let x = Math.floor(x0 / tw) * tw; x < x1; x += tw) {
      const y = ty + r * tw, k = x * .037 + r * 7.1, sh = rnd(k), hh = Math.min(tw - 5, CT - y - 3);
      const gg = X.createLinearGradient(x, y, x + tw, y + tw); gg.addColorStop(0, mix('#48bdbb', '#2fa3a6', sh)); gg.addColorStop(.55, mix('#1a8f94', '#10767e', sh)); gg.addColorStop(1, mix('#0e6069', '#0a4d56', sh));
      X.fillStyle = gg; X.beginPath(); X.roundRect(x + 2.5, y + 2.5, tw - 5, hh, 6); X.fill();
      X.fillStyle = 'rgba(255,255,255,.38)'; X.beginPath(); X.ellipse(x + tw * .32, y + tw * .26, tw * .2, tw * .07, -.5, 0, TAU); X.fill();
      if (sh > .55) { X.fillStyle = 'rgba(0,40,50,.16)'; X.beginPath(); X.ellipse(x + tw * .64, y + tw * .64, tw * .2, tw * .13, .3, 0, TAU); X.fill(); }
    }
    const sw = ((t * 150) % 1400) - 300;
    X.save(); X.beginPath(); X.rect(x0, ty, x1 - x0, CT - ty); X.clip();
    for (let bx = Math.floor(x0 / 1400) * 1400; bx < x1 + 400; bx += 1400) { X.fillStyle = 'rgba(255,255,255,.13)'; X.beginPath(); X.moveTo(bx + sw, ty); X.lineTo(bx + sw + 70, ty); X.lineTo(bx + sw - 40, CT); X.lineTo(bx + sw - 110, CT); X.closePath(); X.fill(); }
    X.restore();
    X.fillStyle = 'rgba(30,30,20,.18)'; X.fillRect(x0, CT - 20, x1 - x0, 20);
    const lg = X.createLinearGradient(0, LEDGE, 0, LEDGE + 16); lg.addColorStop(0, '#f6eddb'); lg.addColorStop(1, '#bea883');
    X.fillStyle = lg; X.fillRect(x0, LEDGE, x1 - x0, 16); line([x0, LEDGE, x1, LEDGE], 3, INK); line([x0, LEDGE + 16, x1, LEDGE + 16], 3, INK);
  }
  function counter(x0, x1, t) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0) return;
    const g = X.createLinearGradient(0, CT, 0, LIP); g.addColorStop(0, '#dccaa8'); g.addColorStop(.5, '#ebdcc0'); g.addColorStop(1, '#f5ecda');
    X.fillStyle = g; X.fillRect(x0, CT, x1 - x0, LIP - CT);
    X.save(); X.beginPath(); X.rect(x0, CT, x1 - x0, LIP - CT); X.clip();
    const xs = Math.floor(x0 / 30) * 30 - 30;
    for (let k = 0; k < 9; k++) { X.strokeStyle = `rgba(160,118,66,${.12 + .06 * (k % 3)})`; X.lineWidth = 2 + (k % 2) * 2; X.beginPath(); const yb = CT + 18 + k * 32; for (let x = xs; x < x1 + 30; x += 30) { const yy = yb + Math.sin(x * .003 + k * 1.7) * 10 + Math.sin(x * .021 + k) * 3; x === xs ? X.moveTo(x, yy) : X.lineTo(x, yy); } X.stroke(); }
    for (let x = Math.floor(x0 / 46) * 46; x < x1; x += 46) for (let j = 0; j < 3; j++) { const k = x * .07 + j * 3.3; X.fillStyle = 'rgba(120,85,45,.26)'; X.beginPath(); X.ellipse(x + rnd(k) * 46, CT + 15 + rnd(k + 1) * (LIP - CT - 30), 3 + rnd(k + 2) * 6, 1.4 + rnd(k + 3) * 1.6, 0, 0, TAU); X.fill(); }
    const sw = ((t * 200) % 1600) - 400;
    for (let bx = Math.floor(x0 / 1600) * 1600; bx < x1 + 400; bx += 1600) { X.fillStyle = 'rgba(255,255,255,.14)'; X.beginPath(); X.moveTo(bx + sw, CT); X.lineTo(bx + sw + 90, CT); X.lineTo(bx + sw - 50, LIP); X.lineTo(bx + sw - 140, LIP); X.closePath(); X.fill(); }
    X.restore();
    line([x0, CT, x1, CT], LW, INK);
    const g2 = X.createLinearGradient(0, LIP, 0, CAB); g2.addColorStop(0, '#efe3c8'); g2.addColorStop(.5, '#cdb68e'); g2.addColorStop(1, '#9c845e'); X.fillStyle = g2; X.fillRect(x0, LIP, x1 - x0, CAB - LIP);
    line([x0, LIP + 5, x1, LIP + 5], 3, 'rgba(255,255,255,.6)'); line([x0, LIP, x1, LIP], LW, INK); line([x0, CAB, x1, CAB], LW, INK);
    X.save(); X.beginPath(); X.rect(x0, CAB - 2, x1 - x0, 1000); X.clip();
    X.fillStyle = '#132d5e'; X.fillRect(x0, CAB, x1 - x0, FL - CAB);
    const dw = 360;
    for (let x = Math.floor(x0 / dw) * dw; x < x1; x += dw) {
      const dg = X.createLinearGradient(x, CAB, x + dw * .7, FL); dg.addColorStop(0, '#4a7cc8'); dg.addColorStop(.55, '#1f4e9c'); dg.addColorStop(1, '#14336e');
      X.fillStyle = dg; X.fillRect(x + 8, CAB + 14, dw - 16, FL - CAB - 70);
      X.lineWidth = 3; X.strokeStyle = INK; X.strokeRect(x + 8, CAB + 14, dw - 16, FL - CAB - 70);
      X.strokeStyle = 'rgba(240,236,225,.55)'; X.lineWidth = 7; X.strokeRect(x + 34, CAB + 40, dw - 68, FL - CAB - 122);
      X.strokeStyle = 'rgba(10,20,50,.35)'; X.lineWidth = 2; X.strokeRect(x + 42, CAB + 48, dw - 84, FL - CAB - 138);
      surf(ell(x + dw / 2, CAB + 72, 16, 16), x + dw / 2 - 16, CAB + 56, 32, 32, ['#ffffff', '#f2f5fb', '#b9c4d8'], { hatch: false, lw: .6, specA: .9 });
      X.fillStyle = '#1f4e9c'; X.beginPath(); X.arc(x + dw / 2, CAB + 72, 5, 0, TAU); X.fill();
    }
    const sw2 = ((t * 260 + 700) % 1800) - 400;
    for (let bx = Math.floor(x0 / 1800) * 1800; bx < x1 + 400; bx += 1800) { X.fillStyle = 'rgba(255,246,220,.14)'; X.beginPath(); X.moveTo(bx + sw2, CAB); X.lineTo(bx + sw2 + 140, CAB); X.lineTo(bx + sw2 + 20, FL); X.lineTo(bx + sw2 - 120, FL); X.closePath(); X.fill(); }
    X.fillStyle = 'rgba(10,20,40,.25)'; X.fillRect(x0, CAB, x1 - x0, 14);
    const kg = X.createLinearGradient(0, FL - 42, 0, FL); kg.addColorStop(0, '#1d3a72'); kg.addColorStop(1, '#0c1c3c'); X.fillStyle = kg; X.fillRect(x0, FL - 42, x1 - x0, 42); line([x0, FL - 42, x1, FL - 42], 3, INK);
    for (let r = 0; r < 6; r++) for (let x = Math.floor(x0 / 240) * 240 - 120 * (r % 2); x < x1; x += 240) { const y = FL + r * 60, pg = X.createLinearGradient(x, y, x, y + 60); pg.addColorStop(0, '#efe6d6'); pg.addColorStop(1, '#cfc2aa'); X.fillStyle = pg; X.fillRect(x, y, 238, 58); }
    line([x0, FL, x1, FL], LW, INK);
    X.restore();
  }

  // ---------- frango ----------
  const filletP = (L, D) => () => { X.moveTo(-L / 2, 0); X.bezierCurveTo(-L / 2, -D * .62, -L * .08, -D * .6, L * .2, -D * .36); X.bezierCurveTo(L * .38, -D * .22, L * .5, -D * .1, L / 2, D * .04); X.bezierCurveTo(L * .44, D * .24, L * .1, D * .52, -L * .14, D * .5); X.bezierCurveTo(-L * .42, D * .48, -L / 2, D * .3, -L / 2, 0); X.closePath(); };
  // filé em 3/4: tampa (L × D, já achatada) com espessura H; y = centro da tampa
  function slab(x, y, L, D, H, o = {}) {
    if (L <= 0) return;
    const top = o.top || RAW, P = filletP(L, D);
    X.save(); X.translate(x, y); if (o.rot) X.rotate(o.rot);
    if (o.alpha !== undefined) X.globalAlpha *= o.alpha;
    if (o.shadow !== false) shadow(0, H + D * .2, L * .56, D * .5, .32);
    const st = 2;
    for (let k = H; k >= 0; k -= st) { X.save(); X.translate(0, k); X.beginPath(); P(); X.lineWidth = LW * 2.2; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke(); X.restore(); }
    const mk = c => { const g = X.createLinearGradient(-L / 2, 0, L / 2, 0); g.addColorStop(0, c[1]); g.addColorStop(.35, c[0]); g.addColorStop(1, c[2]); return g; };
    const gA = mk(o.side || RAWS), gB = mk(o.sideCook || COOKS), gC = mk(GOLDS), cook = o.cook || 0;
    for (let k = H; k >= 0; k -= st) { X.save(); X.translate(0, k); X.beginPath(); P(); X.fillStyle = k > H * (1 - cook * .3) && cook > 0 ? gC : k > H * (1 - cook) ? gB : gA; X.fill(); X.restore(); }
    surf(P, -L / 2, -D / 2, L, D, top, { lw: 1, specA: o.specA || .42 });
    X.save(); X.beginPath(); P(); X.clip();
    if (o.fibers !== false && !o.grill) for (let k = 0; k < 6; k++) { X.beginPath(); X.moveTo(-L * .42, -D * .3 + k * D * .12); X.quadraticCurveTo(0, -D * .42 + k * D * .14, L * .42, -D * .1 + k * D * .05); X.lineWidth = 2.5; X.strokeStyle = o.dull ? 'rgba(120,105,85,.25)' : 'rgba(255,240,232,.5)'; X.stroke(); }
    if (top === RAW || top === RAWIN) for (let k = 0; k < 3; k++) { X.fillStyle = 'rgba(255,250,240,.55)'; X.beginPath(); X.ellipse(-L * .3 + k * L * .25, -D * .05 + (k % 2) * D * .2, L * .07, D * .035, .2, 0, TAU); X.fill(); }
    if (o.dull) for (let k = 0; k < 30; k++) { X.fillStyle = 'rgba(110,95,75,.25)'; X.beginPath(); X.arc((rnd(k * 2.3) - .5) * L * .9, (rnd(k * 3.7) - .5) * D * .9, 1.5 + rnd(k) * 2, 0, TAU); X.fill(); }
    if (o.crack > 0) { const CR = [[-.32, -.1, -.22, .02, -.26, .12, -.16, .22], [-.02, -.28, .04, -.12, -.03, 0, .06, .16], [.18, -.2, .24, -.06, .2, .06], [-.14, -.32, -.08, -.2]]; CR.forEach((c, j) => { const n = Math.max(2, Math.ceil(c.length / 2 * cl(o.crack * 1.4 - j * .12)) * 2); if (cl(o.crack * 1.4 - j * .12) <= 0) return; const pts = []; for (let i = 0; i < Math.min(n, c.length); i += 2) pts.push(c[i] * L, c[i + 1] * D * 2); line(pts, 4, 'rgba(90,72,52,.75)'); line(pts.map((v, i) => v + (i % 2 ? 3 : 2)), 2, 'rgba(255,250,240,.5)'); }); }
    if (o.grill > 0) for (let k = -3; k <= 3; k++) { const cx = k * L * .135; line([cx - D * .45, -D * .6, cx + D * .45, D * .6], 15, `rgba(96,44,10,${.88 * o.grill})`); line([cx - D * .45 + 9, -D * .6, cx + D * .45 + 9, D * .6], 3, `rgba(255,220,150,${.45 * o.grill})`); }
    if (o.wet > 0) for (let k = 0; k < 11; k++) waterDrop((rnd(k * 4.1) - .5) * L * .78, (rnd(k * 2.9) - .5) * D * .7, .55 + .3 * rnd(k), o.wet);
    if (o.sp) {
      const [gA2, pA, kA] = o.sp;
      for (let k = 0; k < 34 * gA2; k++) { const px = (rnd(k * 1.7 + 3) - .5) * L * .85, py = (rnd(k * 2.3 + 5) - .5) * D * .8; surf(ell(px, py, 5 + rnd(k) * 3, 3.5 + rnd(k + 1) * 2, rnd(k) * 3), px - 6, py - 4, 12, 8, ['#fffdf0', '#f4e7b8', '#c8b073'], { hatch: false, rim: false, spec: false, lw: .35 }); }
      if (pA > 0) { X.fillStyle = `rgba(214,64,28,${.22 * pA})`; X.fillRect(-L, -D, 2 * L, 2 * D); for (let k = 0; k < 90 * pA; k++) { X.fillStyle = k % 3 ? 'rgba(200,50,20,.85)' : 'rgba(150,30,10,.85)'; X.beginPath(); X.arc((rnd(k * 3.1 + 9) - .5) * L * .9, (rnd(k * 1.3 + 2) - .5) * D * .85, 1.6 + rnd(k) * 1.6, 0, TAU); X.fill(); } }
      for (let k = 0; k < 70 * kA; k++) { X.fillStyle = 'rgba(25,20,18,.9)'; X.beginPath(); X.arc((rnd(k * 5.3 + 1) - .5) * L * .9, (rnd(k * 2.1 + 7) - .5) * D * .85, 1.3 + rnd(k) * 1.6, 0, TAU); X.fill(); }
    }
    if (o.gloss > 0) { X.fillStyle = `rgba(255,255,255,${.5 * o.gloss})`; X.beginPath(); X.ellipse(-L * .12, -D * .2, L * .2, D * .06, -.1, 0, TAU); X.fill(); }
    X.restore();
    X.restore();
  }
  // corte transversal (fatia de frente): crosta dourada por fora, miolo branco e suculento
  function sliceFace(x, y, w, h, ang, t, o = {}) {
    X.save(); X.translate(x, y); X.rotate(ang); if (o.s) X.scale(o.s, o.s);
    const P = () => { X.moveTo(-w / 2, h * .28); X.quadraticCurveTo(-w / 2, -h / 2, 0, -h / 2); X.quadraticCurveTo(w / 2, -h / 2, w / 2, h * .28); X.quadraticCurveTo(w / 2, h / 2, 0, h / 2); X.quadraticCurveTo(-w / 2, h / 2, -w / 2, h * .28); X.closePath(); };
    shadow(0, h * .5, w * .55, h * .14, .35);
    surf(P, -w / 2, -h / 2, w, h, GOLDS, { hatch: false, specA: .3, lw: 1 });
    const IP = () => { X.save(); X.translate(0, h * .05); X.scale(.86, .74); P(); X.restore(); };
    X.save(); X.beginPath(); IP(); const mg = X.createLinearGradient(0, -h / 2, 0, h / 2); mg.addColorStop(0, MEAT[0]); mg.addColorStop(.6, MEAT[1]); mg.addColorStop(1, MEAT[2]); X.fillStyle = mg; X.fill();
    X.clip();
    for (let k = 0; k < 7; k++) line([-w * .4 + k * w * .13, -h * .3, -w * .44 + k * w * .13 + 8, h * .4], 2, 'rgba(200,175,140,.32)');
    const gl = o.gloss === undefined ? 1 : o.gloss;
    X.fillStyle = `rgba(255,255,255,${.85 * gl})`; X.beginPath(); X.ellipse(-w * .16, -h * .14, w * .16, h * .06, -.2, 0, TAU); X.fill();
    X.fillStyle = `rgba(255,235,190,${.45 * gl})`; X.beginPath(); X.ellipse(w * .14, h * .08, w * .12, h * .05, .1, 0, TAU); X.fill();
    for (let k = 0; k < 6; k++) { const jx = (rnd(k * 3.3 + (o.sd || 0)) - .5) * w * .6, jy = (rnd(k * 1.9 + (o.sd || 0)) - .3) * h * .4; const js = (.45 + .3 * rnd(k)) * (o.juice || .6) * (1 + .15 * Math.sin(t * 4 + k)); juiceDrop(jx, jy, js, .95); }
    X.restore();
    X.beginPath(); IP(); X.lineWidth = 2.5; X.strokeStyle = 'rgba(120,60,20,.6)'; X.stroke();
    for (let k = -2; k <= 2; k++) line([k * w * .17 - 8, -h * .47, k * w * .17 + 8, -h * .36], 7, 'rgba(96,44,10,.85)');
    if (o.shine > 0) { X.save(); X.beginPath(); P(); X.clip(); const sx = lerp(-w, w, o.shine); X.fillStyle = 'rgba(255,250,210,.6)'; X.beginPath(); X.moveTo(sx - 20, -h); X.lineTo(sx + 20, -h); X.lineTo(sx - 30, h); X.lineTo(sx - 70, h); X.closePath(); X.fill(); X.restore(); }
    X.restore();
  }

  // ---------- peças da cozinha ----------
  function plate(x, y, rx, ry) {
    shadow(x, y + ry * .45, rx * 1.05, ry * .55, .35);
    surf(ell(x, y, rx, ry), x - rx, y - ry, 2 * rx, 2 * ry, ['#ffffff', '#eef3f8', '#b9c6d4'], { hatch: false, specA: .6 });
    X.save(); X.beginPath(); X.ellipse(x, y, rx * .93, ry * .9, 0, 0, TAU); X.ellipse(x, y, rx * .8, ry * .76, 0, 0, TAU); X.fillStyle = '#1f4e9c'; X.fill('evenodd'); X.restore();
    for (let k = 0; k < 28; k++) { const a = k / 28 * TAU; X.fillStyle = k % 2 ? '#ffffff' : '#f6d32b'; X.beginPath(); X.arc(x + Math.cos(a) * rx * .865, y + Math.sin(a) * ry * .83, Math.max(2, ry * .04), 0, TAU); X.fill(); }
    X.beginPath(); X.ellipse(x, y + ry * .04, rx * .74, ry * .68, 0, 0, TAU); X.fillStyle = 'rgba(185,198,212,.3)'; X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.3)'; X.stroke();
    X.beginPath(); X.ellipse(x - rx * .1, y - ry * .55, rx * .45, ry * .12, 0, Math.PI * 1.05, Math.PI * 1.7); X.lineWidth = 5; X.strokeStyle = 'rgba(255,255,255,.85)'; X.stroke();
  }
  function board(x, y, w, d, th) {
    shadow(x, y + d / 2 + th, w * .55, 22, .35);
    surf(rr(x - w / 2, y - d / 2 + th, w, d, 34), x - w / 2, y - d / 2 + th, w, d, ['#a8743e', '#7a4e26', '#4a2c12'], { hatch: false, spec: false, rim: false });
    const P = rr(x - w / 2, y - d / 2, w, d, 34);
    surf(P, x - w / 2, y - d / 2, w, d, OLIVEW, { specA: .35 });
    X.save(); X.beginPath(); P(); X.clip();
    for (let k = 0; k < 9; k++) { X.strokeStyle = `rgba(95,55,22,${.2 + .09 * (k % 3)})`; X.lineWidth = 2 + (k % 3); X.beginPath(); for (let xx = -w / 2 - 20; xx <= w / 2 + 20; xx += 16) { const yy = y - d / 2 + 14 + k * d / 8.5 + Math.sin(xx * .012 + k * 1.3) * 16 + Math.sin(xx * .035 + k) * 5; xx === -w / 2 - 20 ? X.moveTo(x + xx, yy) : X.lineTo(x + xx, yy); } X.stroke(); }
    for (let k = 0; k < 3; k++) { const kx = x - w * .32 + k * w * .32, ky = y - d * .12 + (k % 2) * d * .26; X.strokeStyle = 'rgba(80,45,15,.38)'; X.lineWidth = 2.5; for (let r = 1; r < 4; r++) { X.beginPath(); X.ellipse(kx, ky, 11 * r, 5 * r, .2, 0, TAU); X.stroke(); } }
    X.restore();
  }
  // fogão: tampo de vidro preto com chamas azuis por baixo da frigideira
  const PR = 290, PKY = .26, PD = 44;
  function hob(x, y, t, fl, kr = 0) {
    const P = poly([x - 350, y - 10, x + 350, y - 10, x + 385, y + 150, x - 385, y + 150]);
    surf(P, x - 385, y - 10, 770, 160, ['#555b64', '#24272c', '#0b0c0e'], { hatch: false, specA: .2 });
    line([x - 340, y - 2, x + 340, y - 2], 3, 'rgba(255,255,255,.25)');
    for (const [kx, r0] of [[x - 300, kr], [x + 300, 0]]) { surf(ell(kx, y + 126, 26, 17), kx - 26, y + 109, 52, 34, STEEL, { hatch: false, lw: .7 }); X.save(); X.translate(kx, y + 124); X.scale(1, .65); X.rotate(-1.2 + r0); line([0, 0, 0, -20], 6, INK); X.restore(); }
    if (fl > .02) {
      for (let k = 0; k < 15; k++) {
        const a = Math.PI * (k / 14), fx = x + Math.cos(a) * PR * .98, fy = y + PD + 24 + Math.sin(a) * PR * PKY * .95, hh = (30 + 12 * Math.sin(t * 17 + k * 2.1)) * fl;
        X.beginPath(); X.moveTo(fx - 10, fy); X.quadraticCurveTo(fx - 8, fy - hh * .6, fx + Math.sin(t * 11 + k) * 4, fy - hh); X.quadraticCurveTo(fx + 8, fy - hh * .6, fx + 10, fy); X.closePath();
        const g = X.createLinearGradient(0, fy - hh, 0, fy); g.addColorStop(0, 'rgba(170,225,255,.9)'); g.addColorStop(.6, 'rgba(60,120,255,.95)'); g.addColorStop(1, 'rgba(20,40,160,.95)'); X.fillStyle = g; X.fill();
      }
      glow(x, y + PD + 40, 330, '80,140,255', .22 * fl);
    }
  }
  function loopHandle(x, y, d) {
    X.save(); X.translate(x, y); X.scale(d, 1); X.lineCap = 'round'; X.lineJoin = 'round';
    const P = () => { X.beginPath(); X.moveTo(-4, -20); X.bezierCurveTo(46, -52, 94, -42, 90, -10); X.bezierCurveTo(86, 16, 40, 18, -4, 8); };
    P(); X.lineWidth = 20 + LW * 2; X.strokeStyle = INK; X.stroke(); P(); X.lineWidth = 20; X.strokeStyle = '#3a3e45'; X.stroke();
    X.save(); X.translate(-2, -4); P(); X.lineWidth = 5; X.strokeStyle = 'rgba(210,220,230,.5)'; X.stroke(); X.restore();
    X.restore();
  }
  function panBack(x, y, t, o = {}) {
    const R = PR, ry = R * PKY, heat = o.heat || 0;
    shadow(x, y + PD + ry * .6, R * 1.04, ry * .5, .45);
    loopHandle(x - R + 6, y - 6, -1); loopHandle(x + R - 6, y - 6, 1);
    X.save(); X.translate(x, y + PD);
    const sd = frust(R, R * .94, PD, PKY);
    X.beginPath(); sd(); X.fillStyle = metalH(-R, R, .78); X.fill();
    X.save(); X.beginPath(); sd(); X.clip(); hatchR(sd, -R, -PD - ry, 2 * R, PD + 2 * ry); X.restore();
    X.beginPath(); sd(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.restore();
    surf(ell(x, y, R, ry), x - R, y - ry, 2 * R, 2 * ry, IRON, { hatch: false, specA: .2 });
    const ir = R * .9, iry = ry * .86;
    X.save(); X.beginPath(); X.ellipse(x, y + 6, ir, iry, 0, 0, TAU); X.clip();
    X.fillStyle = '#1b1d21'; X.fillRect(x - R, y - ry, 2 * R, 2 * ry + 12);
    for (let k = -6; k <= 6; k++) { const yy = y + 6 + k * iry / 6.4; line([x - R, yy, x + R, yy], 8, '#40454c'); line([x - R, yy - 3, x + R, yy - 3], 2.2, heat > .05 ? `rgba(255,${Math.round(lerp(170, 120, heat))},60,${.3 + .5 * heat})` : 'rgba(170,180,190,.4)'); }
    if (heat > 0) glow(x, y + 6, ir, '255,110,40', .22 * heat);
    if (o.oil > 0) {
      const r = ir * .78 * o.oil, og = X.createRadialGradient(x - 20, y, 0, x + 10, y + 8, r); og.addColorStop(0, 'rgba(255,236,140,.75)'); og.addColorStop(.7, 'rgba(230,190,60,.55)'); og.addColorStop(1, 'rgba(200,150,30,0)');
      X.fillStyle = og; X.beginPath(); X.ellipse(x + 10, y + 8, r, r * PKY * .95, 0, 0, TAU); X.fill();
      for (let k = 0; k < 4; k++) { X.fillStyle = 'rgba(255,255,230,.8)'; X.beginPath(); X.ellipse(x - r * .5 + k * r * .3, y - 4 + (k % 2) * 14, r * .1, 3, 0, 0, TAU); X.fill(); }
    }
    X.restore();
    X.beginPath(); X.ellipse(x, y + 6, ir, iry, 0, 0, TAU); X.lineWidth = 3; X.strokeStyle = 'rgba(0,0,0,.6)'; X.stroke();
  }
  function panFront(x, y) {
    const R = PR, ry = R * PKY;
    X.save(); X.beginPath(); X.ellipse(x, y, R, ry, 0, 0, Math.PI); X.ellipse(x, y + 6, R * .9, ry * .86, 0, Math.PI, 0, true); X.closePath();
    X.fillStyle = metalH(x - R, x + R, .72); X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke(); X.restore();
    X.beginPath(); X.ellipse(x, y, R - 3, ry - 3, 0, Math.PI * .15, Math.PI * .4); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.45)'; X.stroke();
  }
  function sizzle(x, y, w, t, a, sd = 1) {
    if (a <= 0) return;
    X.save(); X.globalAlpha *= a;
    for (let k = 0; k < 14; k++) { const u = (t * 2.2 + rnd(sd + k * 1.3)) % 1, ang = rnd(sd + k * 2.7 + Math.floor(t * 2.2 + rnd(sd + k * 1.3))) * TAU; const bx = x + Math.cos(ang) * w * .55, by = y + Math.sin(ang) * w * .16; const r = 3 + 5 * Math.sin(u * Math.PI); X.beginPath(); X.arc(bx, by, r, 0, TAU); X.fillStyle = 'rgba(255,236,150,.35)'; X.fill(); X.lineWidth = 1.8; X.strokeStyle = 'rgba(255,250,220,.9)'; X.stroke(); }
    X.restore();
  }
  function spatter(x, y, t, t0, n = 8, R = 160) {
    const u = p(t, t0, .45); if (u <= 0 || u >= 1) return;
    for (let k = 0; k < n; k++) { const a = -Math.PI * (.1 + .8 * rnd(k * 2.1 + t0)), d = R * (.5 + .5 * rnd(k * 3.3)); const px = x + Math.cos(a) * d * u, py = y + Math.sin(a) * d * u + 260 * u * u; X.save(); X.globalAlpha = 1 - u; X.beginPath(); X.arc(px, py, 4 + 3 * rnd(k), 0, TAU); X.fillStyle = '#ffe9a0'; X.fill(); X.lineWidth = 1.5; X.strokeStyle = INK; X.stroke(); X.restore(); }
  }
  function dialTimer(x, y, r, v, vmax, t, ok) {
    X.save(); X.translate(x, y); X.rotate(Math.sin(t * 1.4) * .03);
    surf(rr(-14, -r - 26, 28, 28, 8), -14, -r - 26, 28, 28, COB, { hatch: false, lw: .6 });
    surf(ell(0, 0, r, r), -r, -r, 2 * r, 2 * r, LEMON, { specA: .55 });
    surf(ell(0, 0, r * .8, r * .8), -r * .8, -r * .8, r * 1.6, r * 1.6, CREAM, { hatch: false, rim: false, lw: .7, specA: .3 });
    const pr = cl(v / vmax);
    if (pr > 0) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r * .76, -Math.PI / 2, -Math.PI / 2 + TAU * pr); X.closePath(); X.fillStyle = 'rgba(31,78,156,.25)'; X.fill(); }
    for (let k = 0; k < 12; k++) { const a = -Math.PI / 2 + k / 12 * TAU; line([Math.cos(a) * r * .66, Math.sin(a) * r * .66, Math.cos(a) * r * .76, Math.sin(a) * r * .76], k % 3 ? 2.5 : 5, INK); }
    const ha = -Math.PI / 2 + TAU * pr + (ok ? Math.sin(t * 6) * .02 : 0); line([0, 0, Math.cos(ha) * r * .7, Math.sin(ha) * r * .7], 6, '#1f4e9c');
    txt(String(Math.floor(v + 1e-4)), 0, -r * .08, r * .56, { fill: ok ? '#1f4e9c' : INK, sw: 8, stroke: '#ffffff' });
    txt('MIN', 0, r * .4, r * .2, { fill: '#a8641e' });
    X.restore();
  }
  function digiTimer(x, y, s, mins, t, ok) {
    X.save(); X.translate(x, y); X.scale(s, s); X.rotate(Math.sin(t * 1.3) * .02);
    shadow(0, 70, 100, 12, .3);
    for (const bx of [-50, 50]) surf(rr(bx - 22, -76, 44, 22, 8), bx - 22, -76, 44, 22, LEMON, { hatch: false, lw: .6 });
    surf(rr(-104, -60, 208, 124, 24), -104, -60, 208, 124, COB, { specA: .45 });
    X.beginPath(); X.roundRect(-84, -40, 168, 78, 12); X.fillStyle = '#0e2a22'; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
    const blink = Math.floor(t * 2) % 2 === 0;
    X.save(); X.font = FONT(56); X.textAlign = 'center'; X.textBaseline = 'middle';
    X.fillStyle = 'rgba(120,255,170,.12)'; X.fillText('8' + ':' + '88', 0, 0);
    if (ok) { X.shadowColor = 'rgba(120,255,170,.9)'; X.shadowBlur = 14; }
    X.fillStyle = '#8dffb4'; X.fillText(`${mins}${blink || !ok ? ':' : ' '}00`, 0, 0); X.restore();
    txt('MIN', 0, 50, 16, { fill: '#ffffff' });
    X.restore();
  }
  // mão fechada segurando um cabo: pega em (0,0), ferramenta para +x, braço (manga listrada) sai para -x
  function sleeve(x0, x1, hw) {
    const P = rr(x0, -hw, x1 - x0, 2 * hw, Math.min(20, hw));
    surf(P, x0, -hw, x1 - x0, 2 * hw, SLV, { specA: .25, line: false });
    X.save(); X.beginPath(); P(); X.clip();
    for (let x = x1 - 34; x > x0; x -= 48) { X.fillStyle = NAVY; X.fillRect(x - 12, -hw - 2, 22, 2 * hw + 4); }
    X.fillStyle = 'rgba(20,30,60,.22)'; X.fillRect(x0, hw * .35, x1 - x0, hw);
    X.restore();
    X.beginPath(); P(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
  }
  function toolDraw(tool, o) {
    surf(rr(-120, -15, 190, 30, 14), -120, -15, 190, 30, OLIVEW, { hatch: false, specA: .5 });
    for (const rx of [22, 48]) surf(ell(rx, 0, 6, 6), rx - 6, -6, 12, 12, BRASS, { hatch: false, rim: false, spec: false, lw: .4 });
    if (tool === 'knife') {
      surf(rr(64, -17, 18, 34, 5), 64, -17, 18, 34, STEEL, { hatch: false, lw: .7 });
      const B = () => { X.moveTo(82, -20); X.lineTo(360, -18); X.quadraticCurveTo(420, -12, 440, 4); X.quadraticCurveTo(380, 30, 300, 32); X.lineTo(82, 30); X.closePath(); };
      surf(B, 82, -20, 358, 52, ['#ffffff', '#cfd6de', '#7d8791'], { hatch: false, specA: .8 });
      line([92, 20, 360, 22], 2.5, 'rgba(255,255,255,.9)');
    } else if (tool === 'fork') {
      surf(rr(64, -7, 192, 14, 7), 64, -7, 192, 14, STEEL, { hatch: false, spec: false });
      surf(() => { X.moveTo(250, -9); X.quadraticCurveTo(272, -26, 294, -26); X.lineTo(294, 26); X.quadraticCurveTo(272, 26, 250, 9); X.closePath(); }, 250, -26, 44, 52, STEEL, { hatch: false, spec: false });
      for (const yy of [-19, -6, 7, 20]) { line([292, yy, 352, yy * 1.08], 8 + LW * 1.6, INK); line([292, yy, 352, yy * 1.08], 8, '#dfe5ea'); }
    } else if (tool === 'spatula') {
      surf(rr(64, -8, 172, 16, 8), 64, -8, 172, 16, STEEL, { hatch: false, spec: false });
      surf(rr(224, -46, 170, 92, 16), 224, -46, 170, 92, STEEL, { hatch: false, specA: .7 });
      for (let k = 0; k < 4; k++) surf(rr(250 + k * 32, -30, 14, 60, 7), 250 + k * 32, -30, 14, 60, ['#5b636c', '#3a4047', '#22272c'], { hatch: false, spec: false, rim: false, lw: .5 });
    }
  }
  function handH(x, y, ang, s, tool, o = {}) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
    const lw0 = LW; LW = LW / s;
    sleeve(-1900, -236, 62);
    limbs([[[-250, 2, -150, 0, -70, -2], 104], [[-74, -2, -40, 2], 116]]);
    if (o.carry) o.carry();
    toolDraw(tool, o);
    for (let k = 0; k < 4; k++) {
      const x0 = -100 + k * 24, w = 25, h = 80 - Math.abs(k - 2) * 5, y0 = -28 - (k === 3 ? 3 : 0);
      const fg = X.createLinearGradient(x0, 0, x0 + w, 0); fg.addColorStop(0, '#f6c6a6'); fg.addColorStop(1, '#d48d6a');
      X.beginPath(); X.roundRect(x0, y0, w, h, w / 2); X.fillStyle = fg; X.fill(); X.lineWidth = LW * .85; X.strokeStyle = INK; X.stroke();
      line([x0 + 5, y0 + h * .55, x0 + w - 5, y0 + h * .55 + 2], 2.2, 'rgba(140,60,30,.45)');
      X.fillStyle = 'rgba(255,240,228,.5)'; X.beginPath(); X.ellipse(x0 + 8, y0 + h * .3, 3, h * .16, 0, 0, TAU); X.fill();
    }
    X.save(); X.translate(-56, -42); X.rotate(.1);
    X.beginPath(); X.roundRect(-34, -14, 90, 28, 14); const tg = X.createLinearGradient(0, -14, 0, 14); tg.addColorStop(0, '#f8cfb2'); tg.addColorStop(1, '#dc9878'); X.fillStyle = tg; X.fill(); X.lineWidth = LW * .9; X.strokeStyle = INK; X.stroke();
    surf(rr(36, -10, 18, 15, 6), 36, -10, 18, 15, ['#fff4f0', '#f6cfc4', '#c98f80'], { hatch: false, rim: false, lw: .45, specA: .9 });
    X.restore();
    surf(rr(-262, -66, 36, 132, 14), -262, -66, 36, 132, SLV, { hatch: false, specA: .3 });
    for (let k = 0; k < 3; k++) line([-254 + k * 10, -58, -254 + k * 10, 58], 2.5, 'rgba(28,53,112,.35)');
    if (o.xmark > 0) bigX(310, 0, .34, o.xmark, 190, 120);
    LW = lw0;
    X.restore();
  }
  // mão espalmada (dorso para cima), dedos para +x
  function flatHand(x, y, ang, s) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s * .9);
    const lw0 = LW; LW = LW / s;
    sleeve(-1900, -236, 60);
    limbs([[[-250, 0, -140, 0], 100], [[-140, 0, -40, 0], 118], [[-24, -40, 88, -48], 27], [[-18, -13, 116, -15], 28], [[-18, 13, 110, 16], 28], [[-24, 38, 82, 46], 25], [[-112, -42, -66, -72, -24, -90], 32]],
      [[82, -48, -.07, 24], [110, -15, -.01, 25], [104, 16, .03, 25], [77, 46, .07, 22], [-28, -89, -.35, 26]]);
    for (const [x0, y0] of [[38, -44], [44, -14], [42, 15], [32, 42]]) line([x0, y0 - 9, x0 + 3, y0 + 9], 2.2, 'rgba(140,60,30,.4)');
    for (const [x0, y0] of [[-30, -36], [-24, -12], [-24, 12], [-30, 34]]) { X.fillStyle = 'rgba(255,236,222,.45)'; X.beginPath(); X.ellipse(x0, y0, 7, 5, 0, 0, TAU); X.fill(); }
    surf(rr(-262, -64, 36, 128, 14), -262, -64, 36, 128, SLV, { hatch: false, specA: .3 });
    LW = lw0;
    X.restore();
  }
  // posição da pega para a ponta da ferramenta ficar em (tx, ty); d = recuo ao longo do braço (entrar/sair)
  function grip(tx, ty, ang, s, L, d = 0) { return [tx - Math.cos(ang) * (L * s + d), ty - Math.sin(ang) * (L * s + d)]; }
  const inOut = (t, a, b, D = 560, di = .3) => D * (1 - E.o(p(t, a, di))) + D * E.i(p(t, b, .3));

  // ---------- 1. gancho: peito seco e borrachudo (ZA) ----------
  const PRESS0 = 1.78, PRESS1 = 2.0;
  function hookScene(t) {
    if (t >= C[0]) return;
    X.save(); X.translate(ZA, 0);
    plate(540, 1104, 350, 84);
    // raminho de salsinha murcha no prato
    X.save(); X.translate(820, 1100); X.rotate(.4 + Math.sin(t * 1.7) * .03); for (let j = 0; j < 3; j++) { line([0, 0, -20 + j * 20, -46], 4, '#8a8a4a'); surf(ell(-20 + j * 20, -50, 12, 8, j - 1), -32 + j * 20, -58, 24, 16, ['#cfd39a', '#9a9a52', '#5e5e2a'], { hatch: false, rim: false, lw: .45 }); } X.restore();
    const crack = E.o(p(t, T.seco - .02, .4));
    const press = E.io(p(t, PRESS0, .17)) * (1 - E.o(p(t, PRESS1, .07)));
    const bu = t - PRESS1;
    let sy = 1 - .2 * press; if (bu > 0) sy += .17 * Math.exp(-bu * 4.6) * Math.sin(bu * 21);
    sy *= 1 + .012 * Math.sin(t * 3.1);
    X.save(); X.translate(540, 1116); X.scale(1 + (1 - sy) * .55, sy); X.translate(-540, -1116);
    slab(540, 1000, 410, 150, 64, { top: DRY, side: DRYS, crack, dull: 1 });
    X.restore();
    puff(540, 975, p(t, T.seco, .55), 7, 210, '240,228,205', 5);
    if (bu > 0 && bu < .7) for (const d of [-1, 1]) for (let k = 0; k < 3; k++) { const a = 1 - bu / .7; X.save(); X.globalAlpha = a; X.beginPath(); X.arc(540 + d * 150, 1010, 90 + k * 28, d > 0 ? -.45 : Math.PI - .45, d > 0 ? .45 : Math.PI + .45); X.lineWidth = 9 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 9; X.strokeStyle = '#ffffff'; X.stroke(); X.restore(); }
    // garfo na mão aperta o peito e ele quica como borracha
    const ang = .44, s = .9, d = inOut(t, PRESS0 - .38, 2.24, 640);
    if (t > PRESS0 - .38 && d < 630) { const topY = 1116 - (1116 - 925) * sy; const [gx, gy] = grip(560, topY + 6, ang, s, 352, d); handH(gx, gy, ang, s, 'fork'); }
    X.restore();
  }
  function hookX(t) {
    const xs = p(t, T.borr + .3, .2); if (xs <= 0 || t >= C[0]) return;
    const x = SXw(ZA + 540), y = SY(1005);
    bigX(x, y, .7 * lerp(1.3, 1, E.o(xs)) * (1 + .02 * Math.sin(t * 7)), xs, 250, 150);
    ring(t, x, y, T.borr + .3, 110, 195, RED, .5);
  }

  // ---------- 2. PARA! peito inteiro na frigideira (ZB) ----------
  function paraScene(t) {
    if (!on(t, C[0], C[1])) return;
    X.save(); X.translate(ZB, 0);
    hob(540, 930, t, .75);
    panBack(540, 930, t, { heat: .35 });
    const u = p(t, T.jogar, .36);
    if (u > 0) {
      const land = bump(t, T.jogar + .36, .3), [bx, by] = arcP(u, 190, 650, 540, 835, 70);
      X.save(); X.translate(bx, by + 160); X.scale(1 + .12 * land, 1 - .12 * land); X.translate(-bx, -by - 160);
      slab(bx, by, 380, 140, 92, { rot: lerp(-.5, 0, E.o(u)), shadow: u >= 1, alpha: cl(u * 5) });
      X.restore();
      if (u >= 1) sizzle(540, 1000, 420, t, .9, 4);
    }
    panFront(540, 930);
    spatter(540, 960, t, T.jogar + .36, 10, 240);
    // "inteiro": régua de espessura
    const gi = E.back(p(t, T.inteiro, .3));
    if (gi > 0) {
      X.save(); X.translate(790, 870); X.scale(gi, gi);
      const y0 = -78, y1 = 58; line([0, y0, 0, y1], 7 + LW * 2, INK); line([0, y0, 0, y1], 7, '#ffffff');
      for (const [yy, d] of [[y0, 1], [y1, -1]]) { X.beginPath(); X.moveTo(-16, yy + 22 * d); X.lineTo(0, yy); X.lineTo(16, yy + 22 * d); X.lineWidth = 7 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 7; X.strokeStyle = '#ffffff'; X.stroke(); }
      X.save(); X.translate(20, -130); X.rotate(-.05 + Math.sin(t * 3) * .03); surf(rr(-90, -28, 180, 56, 28), -90, -28, 180, 56, COB, { hatch: false, specA: .5 }); txt('GROSSO', 0, 2, 32, { fill: '#ffffff', maxW: 160 }); X.restore();
      X.restore();
    }
    X.restore();
  }
  function paraNo(t) {
    const u = p(t, T.frig, .22); if (u <= 0 || t >= C[1]) return;
    const x = SXw(ZB + 540), y = SY(905);
    noSign(x, y, 215, .9 * lerp(1.15, 1, E.o(u)) * (1 + .03 * Math.sin(t * 6)), cl(u * 3));
    ring(t, x, y, T.frig, 190, 290, RED, .5);
  }

  // ---------- 3. abre ao meio (borboleta) (ZC) ----------
  function butterflyScene(t) {
    if (!on(t, C[1], C[2])) return;
    X.save(); X.translate(ZC, 0);
    board(540, 1010, 760, 250, 32);
    const KS = .95, ang = 0, cut0 = T.file, cut1 = T.meio + .04;
    const tipX = lerp(400, 742, E.io(p(t, cut0, cut1 - cut0)));
    const sp = E.io(p(t, cut1 + .02, .5)), fl = bump(t, T.fino, .3);
    // metade de baixo fica; metade de cima abre como livro e vira o 2º filé
    const bx = lerp(540, 335, sp), by = lerp(961, 984, sp), bL = lerp(400, 330, sp), bD = lerp(150, 140, sp), bH = lerp(44, 36, sp);
    X.save(); X.translate(bx, by + bH + 70); X.scale(1 + .05 * fl, 1 - .08 * fl); X.translate(-bx, -by - bH - 70);
    slab(bx, by, bL, bD, bH, { top: sp > .5 ? RAWIN : RAW, shadow: true });
    X.restore();
    if (sp <= 0) {
      slab(540, 917, 400, 150, 44, { shadow: false });
      const cx1 = Math.min(tipX, 742);
      if (t > cut0) line([338, 1036, cx1, 1036], 4, 'rgba(120,40,30,.75)');
    } else {
      const [tx, ty] = arcP(sp, 540, 917, 735, 984, 170), sy = Math.cos(Math.PI * sp);
      X.save(); X.translate(tx, ty); X.scale(1 + .05 * fl, Math.max(.08, Math.abs(sy)) * (1 - .08 * fl)); X.translate(-tx, -ty);
      slab(tx, ty, lerp(400, 330, sp), lerp(150, 140, sp), lerp(44, 36, sp), { top: sy < 0 ? RAWIN : RAW, rot: .25 * Math.sin(Math.PI * sp), shadow: sp > .9 });
      X.restore();
    }
    // "bem fino": setas de espessura e brilho
    const fa = E.back(p(t, T.fino, .3));
    if (fa > 0) for (const fx of [335, 735]) {
      X.save(); X.translate(fx - 200, 1010); X.scale(fa, fa);
      for (const d of [-1, 1]) { X.beginPath(); X.moveTo(-14, d * 46); X.lineTo(0, d * 22); X.lineTo(14, d * 46); X.lineWidth = 7 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 7; X.strokeStyle = '#1f4e9c'; X.stroke(); line([0, d * 22, 0, d * 64], 7 + LW * 2, INK); line([0, d * 22, 0, d * 64], 7, '#1f4e9c'); }
      X.restore();
      if (fx < 900) sparkle(fx - 60, 930, .6 * Math.sin(Math.PI * p(t, T.fino + .05, .6)));
    }
    // faca na mão abrindo o filé (lâmina na horizontal)
    const d = inOut(t, C[1], cut1 + .06, 620);
    if (d < 610) { const [gx, gy] = grip(Math.min(tipX, 742), 1030, ang, KS, 440, d); handH(gx, gy, ang, KS, 'knife'); }
    X.restore();
  }

  // ---------- 4. salmoura: tigela de vidro, timer 15, 1 L de água, colher de sal (ZD) ----------
  const BWX = 540, BRIM = 880, BBOT = 1150, BR0 = 330, BR1 = 220, BKY = .21;
  function brineScene(t) {
    if (!on(t, C[2], C[3])) return;
    X.save(); X.translate(ZD, 0);
    const ws = lerp(930, 902, E.io(p(t, 9.08, .42)));
    const Rw = lerp(BR0, BR1, (ws - BRIM) / (BBOT - BRIM));
    shadow(BWX, BBOT + 30, 300, 30, .35);
    X.save(); X.translate(BWX, BBOT); const outer = frust(BR0, BR1, BBOT - BRIM, BKY);
    X.beginPath(); outer(); X.fillStyle = 'rgba(225,242,246,.35)'; X.fill(); X.restore();
    X.beginPath(); X.ellipse(BWX, BRIM, BR0, BR0 * BKY, 0, Math.PI, 0); X.lineWidth = 4; X.strokeStyle = 'rgba(30,22,18,.5)'; X.stroke();
    // filés: boiando no corte; afundam em "deixa"
    const sk = E.io(p(t, T.deixa, .4)), bob = (1 - sk) * Math.sin(t * 3) * 4;
    slab(lerp(455, 450, sk), lerp(ws - 18, 1030, sk) + bob, 280, 110, 28, { shadow: false, wet: 0 });
    slab(lerp(640, 645, sk), lerp(ws - 8, 1062, sk) - bob, 280, 110, 28, { shadow: false, rot: .08 });
    X.save(); X.translate(BWX, BBOT); const wb = frust(Rw, BR1, BBOT - ws, BKY);
    X.beginPath(); wb(); X.fillStyle = 'rgba(150,215,240,.2)'; X.fill(); X.restore();
    bubbles(BWX, 1060, 200, 60, 10, t, 7, 1, 'rgba(255,255,255,');
    // superfície
    X.beginPath(); X.ellipse(BWX, ws, Rw, Rw * BKY, 0, 0, TAU); X.fillStyle = 'rgba(190,232,248,.5)'; X.fill(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.9)'; X.stroke();
    for (let k = 0; k < 3; k++) { X.beginPath(); X.ellipse(BWX - 40 + k * 60, ws + 4, 60 - k * 10, 6, 0, Math.PI * (1.1 + .1 * Math.sin(t * 2 + k)), Math.PI * 1.7); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.7)'; X.stroke(); }
    for (const [t0, rx] of [[T.deixa + .3, 0], [T.agua + .05, -60], [T.sal + .12, -100]]) ring2(t, BWX + rx, ws, t0, Rw);
    // vidro por cima
    X.save(); X.translate(BWX, BBOT);
    X.beginPath(); outer(); X.fillStyle = glassH(-BR0, BR0); X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    line([-BR0 * .72, -(BBOT - BRIM) * .86, -BR1 * .78, -30], 12, 'rgba(255,255,255,.7)');
    line([BR0 * .78, -(BBOT - BRIM) * .8, BR1 * .86, -40], 5, 'rgba(255,255,255,.5)');
    X.restore();
    X.beginPath(); X.ellipse(BWX, BRIM, BR0, BR0 * BKY, 0, 0, Math.PI); X.lineWidth = 9; X.strokeStyle = 'rgba(255,255,255,.8)'; X.stroke(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    // timer chega a 15 em "quinze"
    const ta = E.back(p(t, T.deixa, .3));
    if (ta > 0) { const v = 15 * E.o(p(t, T.deixa + .08, T.quinze - T.deixa - .08)); X.save(); X.translate(848, 690); X.scale(ta * (1 + .07 * bump(t, T.quinze, .3)), ta * (1 + .07 * bump(t, T.quinze, .3))); dialTimer(0, 0, 76, v, 60, t, t >= T.quinze); X.restore(); if (t > T.quinze) { ring(t, 848, 690, T.quinze, 70, 112, '#1f4e9c', .5); rays(SXw(ZD + 848), SY(690), 84, 112, 12, t * .6, .3 * (1 - p(t, T.quinze + .4, .4)), '255,214,80'); } }
    // "salmoura": brilhos de sal na água
    const sa = p(t, T.salmoura, 1.2); if (sa > 0 && sa < 1) for (let k = 0; k < 6; k++) sparkle(BWX - 220 + k * 88, 960 + (k % 2) * 60, .5 * Math.sin(Math.PI * cl(sa * 1.4 - k * .06)));
    // jarra de 1 L
    const jIn = E.o(p(t, T.um, .3)), jOut = E.i(p(t, 9.6, .28));
    if (jIn > 0 && jOut < 1) {
      const ja = track(t, [[8.9, 0], [9.08, .95], [9.46, 1.08], [9.62, .1]])[0];
      const jx = 255 - 140 * (1 - jIn) - 140 * jOut, jy = 700, lvl = lerp(.82, .12, E.io(p(t, 9.06, .42)));
      X.save(); X.globalAlpha *= cl(jIn * 1.5) * (1 - jOut);
      const sp = measCup(jx, jy, ja, .82, ['rgba(215,240,252,.85)', 'rgba(150,205,235,.85)', 'rgba(90,155,205,.9)'], lvl, ['1 L', .95 * (1 + .1 * bump(t, T.litro, .3))], -1);
      X.restore();
      const head = p(t, 9.04, .1), tail = p(t, 9.46, .12);
      if (head > 0 && tail < 1 && sp) { const S0 = sp, G = [470, ws]; const pts = []; for (let k = 0; k <= 16; k++) { const uu = lerp(tail, head, k / 16), q = 1 - uu; pts.push(q * q * S0[0] + 2 * q * uu * (S0[0] + 60) + uu * uu * G[0], q * q * S0[1] + 2 * q * uu * (S0[1] - 10) + uu * uu * G[1]); } stream(pts, 16, 'rgba(160,215,245,.9)', 'rgba(255,255,255,.9)'); }
    }
    // colher de sal
    const cIn = E.o(p(t, T.colher, .3));
    if (cIn > 0) {
      const tilt = track(t, [[T.sal - .02, 0], [T.sal + .14, .62]])[0], fill = 1 - E.io(p(t, T.sal + .06, .3));
      const cx = 430 - 140 * (1 - cIn), cy = 790 + Math.sin(t * 2.4) * 4;
      X.save(); X.globalAlpha *= cl(cIn * 1.5); saltSpoon(cx, cy, tilt, .9, fill); X.restore();
      const gu = p(t, T.sal + .08, .5); if (gu > 0 && gu < 1) grains(cx - 20, cy + 10, cx - 30, ws, 18, t, 3, 'rgba(255,255,255,.95)', 3.2);
      const ds = p(t, T.sal + .3, .6); if (ds > 0 && ds < 1) for (let k = 0; k < 5; k++) sparkle(cx - 90 + k * 40, ws + 30 + (k % 2) * 30, .4 * Math.sin(Math.PI * ds));
    }
    X.restore();
  }
  function ring2(t, x, y, t0, Rw) { const u = p(t, t0, .7); if (u <= 0 || u >= 1) return; X.save(); X.globalAlpha *= 1 - u; X.beginPath(); X.ellipse(x, y, lerp(20, Rw * .7, E.o(u)), lerp(4, Rw * .7 * BKY, E.o(u)), 0, 0, TAU); X.lineWidth = 4; X.strokeStyle = '#ffffff'; X.stroke(); X.restore(); }
  function saltSpoon(x, y, ang, s, fill) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
    surf(rr(-262, -9, 232, 18, 9), -262, -9, 232, 18, OLIVEW, { hatch: false, specA: .7 });
    surf(ell(0, 0, 54, 32), -54, -32, 108, 64, STEEL, { hatch: false, specA: .9 });
    X.beginPath(); X.ellipse(0, -2, 44, 23, 0, 0, TAU); X.fillStyle = 'rgba(90,100,110,.35)'; X.fill();
    if (fill > 0) { X.beginPath(); X.ellipse(0, -4 - 10 * fill, 42 * fill, 24 * fill, 0, 0, TAU); X.fillStyle = '#ffffff'; X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.4)'; X.stroke(); for (let k = 0; k < 8; k++) { X.fillStyle = 'rgba(180,200,215,.8)'; X.fillRect((rnd(k) - .5) * 60 * fill, -6 - 14 * fill + rnd(k * 2) * 16 * fill, 4, 4); } }
    X.restore();
  }

  // ---------- 5. seca com papel toalha (ZE) ----------
  function towelScene(t) {
    if (!on(t, C[3], C[4])) return;
    X.save(); X.translate(ZE, 0);
    board(560, 1010, 700, 240, 32);
    // rolo de papel toalha em pé
    X.save(); X.translate(150, 900);
    shadow(0, 6, 70, 12, .3);
    surf(rr(-56, -190, 112, 190, 14), -56, -190, 112, 190, ['#ffffff', '#f3f1ec', '#c9c3b6'], { specA: .5 });
    X.save(); X.beginPath(); X.roundRect(-56, -190, 112, 190, 14); X.clip(); for (let k = 0; k < 9; k++) for (let j = 0; j < 4; j++) { X.fillStyle = 'rgba(170,160,140,.22)'; X.beginPath(); X.arc(-40 + j * 27, -175 + k * 21, 3, 0, TAU); X.fill(); } X.restore();
    surf(ell(0, -190, 56, 16), -56, -206, 112, 32, ['#ffffff', '#f3f1ec', '#d9d3c6'], { hatch: false, spec: false, lw: .7 });
    X.beginPath(); X.ellipse(0, -190, 20, 7, 0, 0, TAU); X.fillStyle = '#a77a48'; X.fill(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke();
    X.restore();
    const dry = E.io(p(t, 11.66, .3));
    const pr = [T.bem2 + .08, T.papel + .08, T.toalha + .08].reduce((a, tp) => a + bump(t, tp, .2), 0);
    X.save(); X.translate(560, 1100); X.scale(1 + .02 * pr, 1 - .04 * pr); X.translate(-560, -1100);
    slab(560, 966, 440, 170, 34, { wet: 1 - dry, specA: .42 - .2 * dry, gloss: .8 * (1 - dry) });
    X.restore();
    // a mão entra pela esquerda, puxa a folha do rolo e leva presa até o filé; aperta e sai junto
    const HIN = C[3], HG = 10.5, HC1 = 10.8, out = E.i(p(t, 11.52, .3));
    const hin = E.o(p(t, HIN, .2)), fu = E.io(p(t, HG + .02, HC1 - HG - .02));
    let hx = lerp(-300, 70, hin), hy = 770 + 8 * bump(t, HG, .14);
    if (fu > 0) [hx, hy] = arcP(fu, 70, 770, 500, 930, 70);
    hx -= 640 * out;
    const damp = cl((t - T.bem2) / 1.0);
    const ga = cl((t - HG) / .06);
    if (ga > 0 && out < 1) {
      const sc = lerp(.35, 1, fu), sx = hx + lerp(80, 65, fu), sy = hy + lerp(0, 18, fu) + 6 * pr;
      X.save(); X.globalAlpha *= ga * (1 - cl(out * 1.8)); X.translate(sx, sy); X.rotate(lerp(-.5, -.04, fu) + Math.sin(t * 6) * .03 * (1 - fu)); X.scale(sc * (1 - .1 * out), sc * (1 - .1 * out) * (1 - .1 * pr));
      const SH = () => { X.moveTo(-200, -64); for (let k = 0; k <= 8; k++) X.lineTo(-200 + k * 50, -64 + (k % 2 ? 5 : -3)); X.lineTo(208, 58); for (let k = 8; k >= 0; k--) X.lineTo(-200 + k * 50, 66 + (k % 2 ? -4 : 3)); X.closePath(); };
      surf(SH, -200, -64, 408, 130, ['#ffffff', '#f6f4ef', '#d6d0c4'], { hatch: false, specA: .5 });
      X.save(); X.beginPath(); SH(); X.clip();
      for (let k = 0; k < 14; k++) for (let j = 0; j < 5; j++) { X.fillStyle = 'rgba(170,160,140,.22)'; X.beginPath(); X.arc(-185 + k * 29, -48 + j * 26, 3.5, 0, TAU); X.fill(); }
      for (let k = 0; k < 6; k++) { const r = damp * (24 + 22 * rnd(k * 2.2)); if (r <= 1) continue; X.fillStyle = 'rgba(120,140,160,.28)'; X.beginPath(); X.ellipse(-150 + k * 60, -10 + (k % 3 - 1) * 26, r, r * .6, 0, 0, TAU); X.fill(); }
      X.restore();
      X.restore();
    }
    // mão espalmada (entra antes da folha, segura a folha o tempo todo)
    if (hx > -290) flatHand(hx, hy + 10 * pr, -.02, .95);
    const ok = E.back(p(t, 11.72, .3)); if (ok > 0) { check(860, 860, .36 * ok, p(t, 11.76, .3)); sparkle(400, 920, .6 * Math.sin(Math.PI * p(t, 11.7, .5))); sparkle(700, 940, .5 * Math.sin(Math.PI * p(t, 11.8, .5))); }
    X.restore();
  }

  // ---------- 6. tempero: alho, páprica e pimenta (ZF) ----------
  function spiceScene(t) {
    if (!on(t, C[4], C[5])) return;
    X.save(); X.translate(ZF, 0);
    board(540, 1010, 780, 250, 32);
    const g = E.o(p(t, T.alho + .12, .45)), pa = E.o(p(t, T.paprica + .08, .4)), pk = E.o(p(t, T.pimenta + .06, .45));
    const pul = bump(t, T.tempera, .3);
    slab(335, 985, 330, 140, 34, { sp: [g, pa * .35, pk], sy: 1 + pul });
    slab(745, 985, 330, 140, 34, { sp: [g * .6, pa, pk] });
    // alho picado num potinho azul que inclina
    const gi = E.back(p(t, T.alho - .14, .3)), go = E.i(p(t, T.paprica - .2, .26));
    if (gi > 0 && go < 1) {
      const tl = track(t, [[T.alho, 0], [T.alho + .16, .85], [T.paprica - .24, .85], [T.paprica - .05, 0]])[0];
      X.save(); X.globalAlpha *= cl(gi * 2) * (1 - go); X.translate(300 - 120 * go, 735); X.scale(gi, gi); X.rotate(tl);
      shadow(0, 54, 70, 10, .25);
      surf(() => { X.moveTo(-84, -20); X.quadraticCurveTo(-80, 50, 0, 50); X.quadraticCurveTo(80, 50, 84, -20); X.closePath(); }, -84, -20, 168, 70, COB, { specA: .6 });
      X.beginPath(); X.ellipse(0, -20, 84, 22, 0, 0, TAU); X.fillStyle = '#16356b'; X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
      for (let k = 0; k < 12; k++) surf(ell(-56 + k * 10, -26 + (k % 3) * 5, 8, 5), -64 + k * 10, -31 + (k % 3) * 5, 16, 10, ['#fffdf0', '#f4e7b8', '#c8b073'], { hatch: false, rim: false, spec: false, lw: .4 });
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; X.fillStyle = '#ffffff'; X.beginPath(); X.arc(Math.cos(a) * 60, 18 + Math.sin(a) * 6, 4, 0, TAU); X.fill(); }
      X.restore();
      const fu = p(t, T.alho + .1, .5);
      if (fu > 0 && fu < 1) for (let k = 0; k < 12; k++) { const u = cl(fu * 1.6 - k * .05); if (u <= 0 || u >= 1) continue; const px = 380 + (rnd(k * 2.3) - .3) * 80, py = lerp(740, 975, u * u); surf(ell(px, py, 7, 4.5, k), px - 7, py - 5, 14, 10, ['#fffdf0', '#f4e7b8', '#c8b073'], { hatch: false, rim: false, spec: false, lw: .4 }); }
    }
    // páprica: latinha vermelha com tampa furada, de cabeça para baixo, sacudindo
    const pi = E.back(p(t, T.paprica - .12, .3)), po = E.i(p(t, T.pimenta - .16, .26));
    if (pi > 0 && po < 1) {
      const shk = Math.sin(t * 38) * 10 * cl(p(t, T.paprica, .1) - p(t, T.pimenta - .2, .1));
      X.save(); X.globalAlpha *= cl(pi * 2) * (1 - po); X.translate(760 + 120 * po, 720 + shk); X.scale(pi, pi); X.rotate(Math.PI * .86);
      shadow(0, 0, 0, 0, 0);
      surf(rr(-56, -80, 112, 150, 14), -56, -80, 112, 150, REDP, { specA: .55 });
      surf(rr(-46, -34, 92, 60, 8), -46, -34, 92, 60, CREAM, { hatch: false, spec: false, lw: .6 });
      X.save(); X.rotate(Math.PI); txt('PÁPRICA', 0, 4, 19, { fill: '#9e1c19', maxW: 84 }); X.restore();
      surf(rr(-60, -100, 120, 26, 8), -60, -100, 120, 26, STEEL, { hatch: false, lw: .6 });
      for (let k = 0; k < 5; k++) { X.fillStyle = INK; X.beginPath(); X.arc(-36 + k * 18, -100, 3.5, 0, TAU); X.fill(); }
      X.restore();
      const fu = p(t, T.paprica + .04, .5);
      if (fu > 0 && fu < 1) grains(760, 640, 760, 975, 26, t, 11, 'rgba(210,60,25,.9)', 2.6);
    }
    // moedor de pimenta de oliveira girando
    const mi = E.back(p(t, T.pimenta - .1, .3));
    if (mi > 0) {
      const tw = (t - T.pimenta) * 9;
      X.save(); X.translate(545, 760 + Math.sin(t * 2) * 4); X.scale(mi, mi); X.rotate(.1 * Math.sin(t * 8) * cl((t - T.pimenta) * 4));
      surf(() => { X.moveTo(-40, 60); X.quadraticCurveTo(-58, -10, -32, -70); X.lineTo(32, -70); X.quadraticCurveTo(58, -10, 40, 60); X.closePath(); }, -58, -70, 116, 130, OLIVEW, { specA: .55 });
      X.save(); X.beginPath(); X.moveTo(-40, 60); X.quadraticCurveTo(-58, -10, -32, -70); X.lineTo(32, -70); X.quadraticCurveTo(58, -10, 40, 60); X.closePath(); X.clip(); for (let k = 0; k < 6; k++) line([-60 + ((k * 22 + tw * 10) % 130), -70, -70 + ((k * 22 + tw * 10) % 130), 60], 3, 'rgba(95,55,22,.35)'); X.restore();
      surf(rr(-36, -112, 72, 44, 14), -36, -112, 72, 44, OLIVEW, { hatch: false, specA: .6 });
      surf(ell(0, -122, 14, 10), -14, -132, 28, 20, STEEL, { hatch: false, lw: .6 });
      surf(rr(-30, 60, 60, 16, 5), -30, 60, 60, 16, STEEL, { hatch: false, spec: false, lw: .6 });
      X.restore();
      if (t > T.pimenta) for (let k = 0; k < 30; k++) { const u = (t * 1.6 + rnd(k * 1.3)) % 1; const px = 545 + (rnd(k * 2.9) - .5) * 60 * (1 + 5 * u), py = lerp(840, 980, u); X.fillStyle = 'rgba(25,20,18,.9)'; X.beginPath(); X.arc(px, py, 2 + rnd(k) * 1.5, 0, TAU); X.fill(); }
    }
    X.restore();
  }

  // ---------- 7–10. fogão: frigideira de ferro (ZG) ----------
  const PX = 540, PY = 930;
  function filletInPan(t) { // estado do filé na frigideira
    const flip = p(t, FLIP0, FLIP1 - FLIP0);
    return { cook: t < FLIP0 ? .1 + .5 * E.io(p(t, T.de4, 1.1)) : .9, top: flip > .5 ? GOLD : RAW, grill: flip > .5 ? 1 : 0, sp: flip > .5 ? null : [.7, .6, .8] };
  }
  let FLIP0 = 19.5, FLIP1 = 19.88;
  function stoveScene(t) {
    if (!on(t, C[5], 21.7)) return;
    const draw = () => {
      X.save(); X.translate(ZG, 0);
      const quente = E.io(p(t, T.quente - .05, .4)), off = E.io(p(t, T.tira + .12, .35));
      const fl = (.6 + .4 * quente) * (1 - off), kr = -1.1 * E.io(p(t, T.tira, .25));
      hob(PX, PY, t, fl, kr);
      const oil = E.io(p(t, T.azeite + .05, .5));
      panBack(PX, PY, t, { heat: (.15 + .85 * quente) * (1 - off * .7), oil });
      // ondas de calor e fumacinha
      if (quente > 0 && t < T.coloca) for (let k = 0; k < 4; k++) { const u = (t * .9 + k / 4) % 1, yy = 900 - u * 220; X.save(); X.globalAlpha = .55 * Math.sin(u * Math.PI) * quente * topFade(yy); X.beginPath(); for (let s2 = 0; s2 < 9; s2++) X.lineTo(PX - 180 + k * 120 + Math.sin(s2 * 1.2 + t * 5 + k) * 12, yy - s2 * 12); X.lineWidth = 6; X.strokeStyle = 'rgba(255,255,255,.9)'; X.stroke(); X.restore(); }
      // filé dentro da frigideira
      const inPan = t >= T.frango2 - .08;
      if (t < LIFT0) restHand(t);
      if (inPan && t < LIFT0) {
        const st = filletInPan(t), fu = p(t, FLIP0, FLIP1 - FLIP0);
        let fx = 520, fy = 890, sy = 1;
        if (fu > 0 && fu < 1) { [fx, fy] = arcP(E.io(fu), 520, 890, 540, 890, 120); sy = Math.cos(Math.PI * E.io(fu)); }
        const land = bump(t, FLIP1, .25) + bump(t, T.frango2 - .08, .25);
        X.save(); X.translate(fx, fy + 100); X.scale(1 + .06 * land, Math.max(.06, Math.abs(sy)) * (1 - .08 * land)); X.translate(-fx, -fy - 100);
        slab(fx, fy, 330, 130, 30, { top: st.top, grill: st.grill, cook: st.cook, sp: st.sp, rot: fu > 0 && fu < 1 ? .3 * Math.sin(Math.PI * fu) : 0, shadow: false, gloss: st.grill ? .8 : .3 });
        X.restore();
        sizzle(fx, 960, 380, t, fu > 0 && fu < 1 ? 0 : 1 - off, 2);
        steam(fx, 870, 170, t, 3, .45 * (1 - off * .6), 60);
      }
      panFront(PX, PY);
      spatter(520, 940, t, T.frango2 - .08, 12, 260); spatter(540, 940, t, FLIP1, 10, 220);
      ring(t, 520, 950, T.frango2 - .08, 60, 230, 'rgba(255,250,220,.9)', .5);
      if (inPan) puff(520, 880, p(t, T.frango2 - .06, .7), 8, 200, '255,255,255', 9);
      // fio de azeite: galheteiro de vidro
      oilCruet(t);
      // garfo trinchante leva o filé até a frigideira
      if (t > T.coloca - .14 && t < C[6]) {
        const ang = .32, s = .92, dd = inOut(t, T.coloca - .14, T.frango2 + .02, 680), lift = 60 * E.o(p(t, T.frango2 - .06, .16));
        const ty = lerp(800, 862, E.io(p(t, T.coloca + .14, .3))) - lift;
        const [gx, gy] = grip(520, ty, ang, s, 352, dd);
        const carry = t < T.frango2 - .08;
        if (carry) { const tx2 = 520 - Math.cos(ang) * dd, ty2 = ty - Math.sin(ang) * dd; slab(tx2, ty2 + 28, 330, 130, 30, { sp: [.7, .6, .8], rot: -.06, shadow: false }); }
        handH(gx, gy, ang, s, 'fork');
      }
      // NÃO MEXE: espátula chega, leva um X e recua
      if (on(t, C[6], C[7])) {
        const ang = .45, s = .95, base = inOut(t, C[6], 17.62, 700, .24), rec = 50 * E.o(p(t, T.mexe + .06, .1));
        const shv = t > T.mexe && t < T.mexe + .3 ? Math.sin(t * 90) * 6 : 0;
        const [gx, gy] = grip(505, 880, ang, s, 394, base + rec);
        handH(gx + shv, gy, ang, s, 'spatula', { xmark: p(t, T.mexe, .2) });
        ring(t, 505 - 84 * s * Math.cos(ang) - Math.cos(ang) * rec, 880 - 84 * s * Math.sin(ang) - Math.sin(ang) * rec, T.mexe, 50, 170, RED, .5);
      }
      // timer digital 3:00 e ×2
      if (on(t, C[7], C[8])) {
        const ta = E.back(p(t, C[7], .25)), m = Math.floor(3 * p(t, C[7] + .005, T.tres - C[7] - .01) + 1e-4);
        X.save(); X.translate(820, 700); X.scale(ta * (1 + .07 * bump(t, T.tres, .3)), ta * (1 + .07 * bump(t, T.tres, .3))); digiTimer(0, 0, .95, m, t, m >= 3); X.restore();
        if (t > T.tres) ring(t, 820, 700, T.tres, 90, 140, '#8dffb4', .5);
        const xa = E.back(p(t, T.cada, .3)); if (xa > 0) { X.save(); X.translate(680, 660); X.scale(xa, xa); X.rotate(Math.sin(t * 3) * .05); surf(ell(0, 0, 40, 40), -40, -40, 80, 80, LEMON, { hatch: false, lw: .9 }); txt('×2', 0, 2, 32, { fill: '#1f4e9c' }); X.restore(); }
        const ua = E.back(p(t, T.uma2, .3)); if (ua > 0) { X.save(); X.translate(780, 790); X.scale(ua * (1 + .1 * bump(t, T.vez, .3)), ua * (1 + .1 * bump(t, T.vez, .3))); X.rotate(-.08 + Math.sin(t * 3) * .04); surf(ell(0, 0, 46, 46), -46, -46, 92, 92, REDP, { hatch: false, lw: .9 }); txt('1×', 0, 2, 40, { fill: '#ffffff' }); X.restore(); }
        // espátula vira o filé uma vez só
        const ang = .5, s = .95, dd = inOut(t, FLIP0 - .4, FLIP1 + .08, 700);
        if (t > FLIP0 - .4 && dd < 630) { const fu = E.io(p(t, FLIP0, FLIP1 - FLIP0)); const under = E.io(p(t, FLIP0 - .12, .12)); const tx = lerp(420, 560, under) + 40 * Math.sin(Math.PI * cl(fu * 1.6)); const ty = 905 - 80 * Math.sin(Math.PI * cl(fu * 1.4)); const [gx, gy] = grip(tx, ty, ang, s, 394, dd); handH(gx, gy, ang, s, 'spatula'); }
      }
      X.restore();
    };
    if (t < SW0) draw(); else { const u = E.i(p(t, SW0, SW1 - SW0)); if (u < 1) { X.save(); X.globalAlpha *= 1 - cl(u * 1.25); X.translate(0, 140 * u); draw(); X.restore(); } }
  }
  function oilCruet(t) {
    const ci = E.o(p(t, T.um2 - .05, .3)), co = E.i(p(t, T.e3 - .08, .26));
    if (ci <= 0 || co >= 1) return;
    const a = track(t, [[T.fio, 0], [T.fio + .2, 1.05], [T.e3 - .14, 1.1], [T.e3, .2]])[0];
    const x = 290 - 120 * (1 - ci) - 120 * co, y = 742 + Math.sin(t * 2.2) * 3;
    X.save(); X.globalAlpha *= cl(ci * 1.6) * (1 - co); X.translate(x, y); X.rotate(a);
    shadow(0, 96, 60, 10, .25 * (1 - a));
    const B = () => { X.moveTo(-22, -70); X.bezierCurveTo(-26, -40, -62, -20, -60, 30); X.bezierCurveTo(-58, 80, -40, 96, 0, 96); X.bezierCurveTo(40, 96, 58, 80, 60, 30); X.bezierCurveTo(62, -20, 26, -40, 22, -70); X.closePath(); };
    X.save(); X.beginPath(); B(); X.clip(); X.rotate(-a); const lv = 20; const og = X.createLinearGradient(0, lv, 0, 140); og.addColorStop(0, '#f7e27a'); og.addColorStop(1, '#a6941c'); X.fillStyle = og; X.fillRect(-200, lv - 30 + 60 * E.io(p(t, T.fio + .2, .6)), 400, 300); X.restore();
    X.beginPath(); B(); X.fillStyle = 'rgba(200,230,190,.25)'; X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    line([-40, -6, -40, 60], 8, 'rgba(255,255,255,.75)');
    surf(rr(-16, -92, 32, 26, 6), -16, -92, 32, 26, STEEL, { hatch: false, lw: .6 });
    X.beginPath(); X.moveTo(-5, -92); X.lineTo(2, -150); X.lineTo(10, -150); X.lineTo(7, -92); X.closePath(); X.fillStyle = metalH(-6, 10); X.fill(); X.lineWidth = LW * .8; X.strokeStyle = INK; X.stroke();
    X.restore();
    const head = p(t, T.fio + .16, .1), tail = p(t, T.e3 - .16, .12);
    if (head > 0 && tail < 1) { const S0 = [x + Math.sin(a) * 150, y - Math.cos(a) * 150], G = [500, 925]; const pts = []; for (let k = 0; k <= 18; k++) { const uu = lerp(tail, head, k / 18), q = 1 - uu; pts.push(q * q * S0[0] + 2 * q * uu * (S0[0] + 70) + uu * uu * G[0], q * q * S0[1] + 2 * q * uu * (S0[1] - 20) + uu * uu * G[1]); } stream(pts, 6, '#f2cf45', 'rgba(255,255,220,.9)'); }
  }
  // ---------- 10. descanso na tábua ----------
  // a espátula levanta o filé da frigideira; a frigideira sai para a direita, a tábua entra pela esquerda e o filé pousa nela
  const LIFT0 = 20.95, LIFT1 = 21.5, SW0 = 21.0, SW1 = 21.32, RB = ZG + 540;
  function restFillet(t) {
    const up = E.io(p(t, LIFT0, .2)), dn = E.io(p(t, 21.35, LIFT1 - 21.35));
    const fx = lerp(520, 540, dn), fy = lerp(lerp(890, 800, up), 984, dn);
    return [fx, fy, up, dn];
  }
  function restHand(t) { // antes do LIFT0 é desenhada dentro da frigideira (lâmina por baixo do filé)
    const [fx, fy] = restFillet(t);
    const ang = .5, s = .95, dd = inOut(t, T.tira - .02, LIFT1 + .02, 700);
    if (t > T.tira - .02 && dd < 690) { const under = E.io(p(t, LIFT0 - .22, .2)); const tx = fx + lerp(-200, 60, under), ty = fy + 34; const [gx, gy] = grip(tx, ty, ang, s, 394, dd); handH(gx, gy, ang, s, 'spatula'); }
  }
  function restScene(t) {
    if (!on(t, C[8], C[9])) return;
    X.save(); X.translate(ZG, 0);
    const bu = E.o(p(t, SW0, SW1 - SW0));
    if (bu > 0) { X.save(); X.translate(-760 * (1 - bu), 0); board(540, 1010, 720, 250, 32); X.restore(); }
    const [fx, fy, up, dn] = restFillet(t);
    // mão com espátula: entra no "tira", passa por baixo do filé, levanta, pousa na tábua e sai
    if (t >= LIFT0) restHand(t);
    if (t >= LIFT0) {
      const land = bump(t, LIFT1, .28);
      X.save(); X.translate(fx, fy + 100); X.scale(1 + .06 * land, 1 - .08 * land); X.translate(-fx, -fy - 100);
      slab(fx, fy, 330, 130, 30, { top: GOLD, grill: 1, cook: .9, rot: .04 * Math.sin(Math.PI * up) * (1 - dn), shadow: dn >= 1, gloss: .8 });
      X.restore();
      steam(fx, fy - 90, 180, t, 3, .4, 70);
    }
    if (t > LIFT1) {
      // faca deitada esperando
      const wob = Math.sin(t * 20) * .05 * cl(p(t, T.cortar, .1) - p(t, T.cortar + .5, .1));
      X.save(); X.translate(580, 1102); X.rotate(-.04 + wob); X.scale(.62, .62); toolDraw('knife', {}); X.restore();
    }
    const ta = E.back(p(t, T.descansar, .3));
    if (ta > 0) { const v = 5 * E.o(p(t, T.descansar + .06, T.cinco - T.descansar - .06)); X.save(); X.translate(240, 680); X.scale(ta * (1 + .07 * bump(t, T.cinco, .3)), ta * (1 + .07 * bump(t, T.cinco, .3))); dialTimer(0, 0, 74, v, 60, t, t >= T.cinco); X.restore(); if (t > T.cinco) ring(t, 240, 680, T.cinco, 70, 120, '#1f4e9c', .5); }
    // "descansar": zzz
    const za = p(t, T.descansar, 1.6); if (za > 0 && za < 1) for (let k = 0; k < 3; k++) { const uu = cl(za * 1.6 - k * .2); if (uu <= 0 || uu >= 1) continue; X.save(); X.globalAlpha = Math.sin(Math.PI * uu); txt('z', 680 + k * 34 + Math.sin(t * 3 + k) * 6, 900 - uu * 120, 36 + k * 8, { fill: '#ffffff', sw: 6, stroke: '#1f4e9c' }); X.restore(); }
    X.restore();
  }

  // ---------- 11. corte: olha esse suco (ZH) ----------
  // a faca corta no comprimento; a metade de trás sobe e inclina mostrando o miolo branco; a da frente tomba com o corte para cima
  function cutFace(x0, x1, y0, h, t, sd) { // face cortada lisa: miolo branco brilhante, só uma borda dourada fina nas pontas
    const FP = () => { X.moveTo(x0, y0); X.lineTo(x1, y0); X.bezierCurveTo(x1 + 6, y0 + h * .55, x1 - 40, y0 + h, (x0 + x1) / 2, y0 + h); X.bezierCurveTo(x0 + 40, y0 + h, x0 - 6, y0 + h * .55, x0, y0); X.closePath(); };
    X.save(); X.beginPath(); FP(); const mg = X.createLinearGradient(0, y0, 0, y0 + h); mg.addColorStop(0, '#fffefa'); mg.addColorStop(.55, MEAT[1]); mg.addColorStop(1, MEAT[2]); X.fillStyle = mg; X.fill();
    X.clip();
    for (let k = 0; k < 12; k++) { const xx = x0 + 20 + k * (x1 - x0 - 40) / 11; line([xx - 10, y0 + 4, xx + 12, y0 + h - 4], 2, 'rgba(205,178,140,.3)'); }
    X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.ellipse(x0 + (x1 - x0) * .32, y0 + h * .3, (x1 - x0) * .2, h * .1, -.05, 0, TAU); X.fill();
    X.fillStyle = 'rgba(255,255,255,.6)'; X.beginPath(); X.ellipse(x0 + (x1 - x0) * .7, y0 + h * .5, (x1 - x0) * .12, h * .07, .05, 0, TAU); X.fill();
    X.fillStyle = 'rgba(255,236,190,.35)'; X.fillRect(x0, y0 + h * .72, x1 - x0, h);
    X.restore();
    // crosta: só um aro dourado fino em volta (sem marcas de grelha)
    X.beginPath(); FP(); X.lineWidth = 7; X.strokeStyle = 'rgba(200,128,46,.95)'; X.stroke(); X.lineWidth = 2.5; X.strokeStyle = 'rgba(96,44,10,.8)'; X.stroke();
  }
  function juiceScene(t) {
    if (!on(t, C[9], C[10])) return;
    X.save(); X.translate(ZH, 0);
    board(540, 1010, 660, 250, 32);
    const cutT0 = T.olha + .06, cutT1 = T.olha + .28, cutU = E.io(p(t, cutT0, cutT1 - cutT0));
    const sep = E.o(p(t, cutT1 + .02, .32)), ju = E.o(p(t, T.suco, .5));
    const SL = { top: GOLD, grill: 1, cook: 1, gloss: .8 };
    if (sep <= 0) {
      slab(540, 955, 420, 170, 44, SL);
      if (t > cutT0) line([330, 955, 330 + 420 * cutU, 955], 5, 'rgba(90,40,10,.8)');
    } else {
      const lift = 80 * sep, fh = 30 + 70 * sep, y0 = 955 - lift;
      // poça de suco na tábua, entre e em volta das metades
      juicePool(540, 992, 270 * ju, 30 * ju, ju);
      // metade de trás: sobe e inclina, a face cortada vira para a câmera
      X.save(); X.translate(0, -lift); X.beginPath(); X.rect(0, 0, 1080, 955); X.clip(); slab(540, 955, 420, 170, 44, { ...SL, shadow: false }); X.restore();
      cutFace(334, 746, y0, fh, t, 1);
      // gotas de suco brotando no miolo e escorrendo para a tábua
      for (let k = 0; k < 7; k++) { const xx = 372 + k * 56, sw = E.back(p(t, T.suco - .06 + k * .03, .3)); juiceDrop(xx, y0 + fh * (.35 + .25 * (k % 2)), (.35 + .5 * sw) * (1 + .08 * Math.sin(t * 5 + k)), sep); }
      if (ju > 0) for (let k = 0; k < 4; k++) { const jx = 420 + k * 82 + (k % 2) * 14, yb = y0 + fh * (.9 - .05 * Math.abs(k - 1.5)), len = (988 - yb) * (.55 + .45 * (k % 2)) * cl(ju * 1.3 - k * .1); juiceDrip(jx, yb - 3, len, 1); const dyu = (t * 1.2 + k * .31) % 1; juiceDrop(jx, yb + len + 4 + dyu * Math.max(0, 990 - yb - len - 4), .4, ju * Math.sin(Math.PI * dyu)); }
      // metade da frente: tomba para frente e mostra o corte por cima
      if (sep < .5) {
        const q = 1 - 2 * sep;
        X.save(); X.translate(0, 40 * sep); X.translate(540, 1050); X.scale(1, Math.max(.05, q)); X.translate(-540, -1050); X.beginPath(); X.rect(0, 955, 1080, 400); X.clip(); slab(540, 955, 420, 170, 44, { ...SL, shadow: false }); X.restore();
      } else {
        const q = 2 * sep - 1, D = 96 * q, fy = 1052;
        juicePool(560, fy + D * .5 + 16, 240 * ju, 14 * ju, ju * q);
        slab(540, fy, 412, Math.max(8, D), 26, { top: MEAT, side: GOLDS, sideCook: GOLDS, cook: 1, fibers: false, gloss: .9, specA: .6 });
        X.save(); X.translate(540, fy); const P = filletP(412, Math.max(8, D)); X.beginPath(); P(); X.lineWidth = 6; X.strokeStyle = 'rgba(200,128,46,.95)'; X.stroke(); X.restore();
        for (let k = 0; k < 6; k++) { const sw = E.back(p(t, T.suco + k * .04, .3)); juiceDrop(410 + k * 52, fy - D * .15 + (k % 2) * D * .22, (.3 + .45 * sw) * (1 + .08 * Math.sin(t * 4 + k)), q); }
      }
      if (ju > 0) for (let k = 0; k < 5; k++) sparkle(380 + k * 90, y0 + 14 + (k % 2) * 40, .45 * Math.sin(Math.PI * cl(p(t, T.suco + k * .06, .5))));
    }
    // faca na mão: desce cortando e sai logo depois do corte
    const d = inOut(t, C[9], cutT1 + .04, 640);
    if (d < 630) { const by = lerp(842, 975, cutU) - 40 * E.o(p(t, cutT1 + .02, .2)); const [gx, gy] = grip(760, by, 0, .95, 440, d); handH(gx, gy, 0, .95, 'knife'); }
    X.restore();
  }

  // ---------- 12. fatias: suculento por dentro, douradinho por fora (ZI) ----------
  function plateScene(t) {
    if (!on(t, C[10], C[11])) return;
    X.save(); X.translate(ZI, 0);
    const dr = p(t, T.dourad, .6), fo = bump(t, T.fora, .35);
    plate(540, 1050, 340, 100);
    // raminho de alecrim e limão
    X.save(); X.translate(650, 950); X.rotate(-.2 + Math.sin(t * 1.6) * .03); line([-120, 10, 120, -10], 5, '#5e6e2a'); for (let k = 0; k < 12; k++) { const xx = -110 + k * 20; for (const d of [-1, 1]) { X.save(); X.translate(xx, -xx * .08); X.rotate(d * .9); surf(ell(0, -14, 5, 15), -5, -29, 10, 30, LEAF, { hatch: false, rim: false, spec: false, lw: .35 }); X.restore(); } } X.restore();
    const juice = .6 + .5 * E.o(p(t, T.suculento, .4));
    for (let k = 0; k < 5; k++) {
      const pu = bump(t, T.suculento + k * .05, .32) + .6 * bump(t, T.fora + k * .04, .3);
      sliceFace(345 + k * 98, 1012 + (k % 2) * 8, 196, 124, -.16 + k * .08, t, { s: 1 + .06 * pu, juice, sd: k * 7, shine: dr > 0 && dr < 1 ? cl(dr * 1.5 - k * .1) : 0 });
    }
    // limão em gomo
    X.save(); X.translate(300, 1106); X.rotate(.2);
    surf(() => { X.moveTo(-62, 0); X.quadraticCurveTo(0, -60, 62, 0); X.closePath(); }, -62, -40, 124, 40, LEMON, { hatch: false, specA: .6 });
    for (let k = 1; k < 5; k++) line([0, -2, -62 + k * 25, -24 + Math.abs(k - 2.5) * 8], 2, 'rgba(255,255,255,.8)');
    X.restore();
    // brilhos do suco e do dourado
    const sa = p(t, T.suculento, 1.2); for (let k = 0; k < 5; k++) { const uu = (t * .9 + k / 5) % 1; sparkle(330 + k * 100, 990 - 40 * uu, .45 * Math.sin(uu * Math.PI) * cl(sa * 3)); }
    if (t > T.fora) ring(t, 540, 1010, T.fora, 110, 190, '#ffd76e', .5);
    X.restore();
  }

  // ---------- 13. CTA vermelho (ZJ) ----------
  function ctaWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#f2584f'); g.addColorStop(.55, RED); g.addColorStop(1, '#a91d1a');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    X.strokeStyle = 'rgba(255,236,226,.16)'; X.lineWidth = 5;
    for (let r = -2; r < 16; r++) for (let c = -2; c < 10; c++) {
      const cx = ZJ + c * 170 + (r % 2) * 85 + (t * 10) % 170, cy = r * 150 - (t * 8) % 150; if (cx < x0 - 80 || cx > x1 + 80) continue;
      X.save(); X.translate(cx, cy); X.rotate(.6); X.beginPath(); X.ellipse(0, -8, 22, 26, 0, 0, TAU); X.stroke(); X.beginPath(); X.moveTo(-6, 16); X.lineTo(-4, 38); X.moveTo(6, 16); X.lineTo(4, 38); X.stroke(); X.beginPath(); X.arc(-8, 42, 6, 0, TAU); X.arc(8, 42, 6, 0, TAU); X.stroke(); X.restore();
    }
    glow(ZJ + 540, 780, 760, '255,215,190', .2 + .05 * Math.sin(t * 1.5));
    X.restore();
  }
  function ctaCounter(t) {
    const y = 1470;
    const g = X.createLinearGradient(0, y, 0, y + 90); g.addColorStop(0, '#dccaa8'); g.addColorStop(.5, '#ebdcc0'); g.addColorStop(1, '#f5ecda'); X.fillStyle = g; X.fillRect(-60, y, 1200, 90);
    X.strokeStyle = 'rgba(160,118,66,.2)'; X.lineWidth = 2; for (let k = 0; k < 3; k++) { X.beginPath(); for (let x = -60; x < 1160; x += 40) X.lineTo(x, y + 20 + k * 24 + Math.sin(x * .006 + k * 2) * 8); X.stroke(); }
    line([-60, y, 1140, y], LW, INK);
    const g2 = X.createLinearGradient(0, y + 90, 0, y + 124); g2.addColorStop(0, '#efe3c8'); g2.addColorStop(1, '#9c845e'); X.fillStyle = g2; X.fillRect(-60, y + 90, 1200, 34); line([-60, y + 90, 1140, y + 90], LW, INK); line([-60, y + 124, 1140, y + 124], LW, INK);
    X.fillStyle = '#1f4e9c'; X.fillRect(-60, y + 124, 1200, 400); for (let x = 0; x < 1080; x += 360) { X.lineWidth = 3; X.strokeStyle = INK; X.strokeRect(x + 8, y + 138, 344, 400); X.strokeStyle = 'rgba(240,236,225,.5)'; X.lineWidth = 6; X.strokeRect(x + 30, y + 160, 300, 400); surf(ell(x + 180, y + 186, 14, 14), x + 166, y + 172, 28, 28, ['#ffffff', '#f2f5fb', '#b9c4d8'], { hatch: false, lw: .6 }); }
    const sw = ((t * 260) % 1600) - 400; X.fillStyle = 'rgba(255,246,220,.2)'; X.beginPath(); X.moveTo(sw, y + 124); X.lineTo(sw + 140, y + 124); X.lineTo(sw + 40, 1920); X.lineTo(sw - 100, 1920); X.closePath(); X.fill();
    X.save(); X.translate(0, 0); plate(290, 1530, 170, 48); for (let k = 0; k < 3; k++) sliceFace(225 + k * 64, 1508 - Math.abs(Math.sin(t * 2.4 + k)) * 8, 100, 64, -.1 + k * .08, t, { juice: .5, sd: k * 3 }); X.restore();
    for (let k = 0; k < 3; k++) { X.save(); X.translate(600 + k * 110, 1490 - Math.abs(Math.sin(t * 2.2 + k)) * 12); X.rotate(Math.sin(t * 2 + k) * .1); surf(ell(0, 0, 44, 32), -44, -32, 88, 64, LEMON, { specA: .6 }); surf(ell(42, -4, 8, 6), 34, -10, 16, 12, LEMON, { hatch: false, rim: false, lw: .5 }); X.restore(); }
  }
  function phoneC(t) {
    X.save(); X.rotate(-.06 + Math.sin(t * 1.4) * .012);
    shadow(10, 300, 190, 18, .5);
    surf(rr(-180, -290, 360, 640, 52), -180, -290, 360, 640, ['#6a6e76', '#33363c', '#141518'], { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.clip();
    X.fillStyle = '#efe6da'; X.fillRect(-160, -270, 320, 600);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,160,130,.18)'; X.beginPath(); X.arc(-160 + rnd(k) * 320, -260 + rnd(k * 3) * 600, 6, 0, TAU); X.fill(); }
    const hg = X.createLinearGradient(0, -270, 0, -170); hg.addColorStop(0, '#2fbf6a'); hg.addColorStop(1, '#178a46'); X.fillStyle = hg; X.fillRect(-160, -270, 320, 100);
    surf(ell(-106, -218, 30, 30), -136, -248, 60, 60, ['#ffffff', '#f2f2f2', '#c8c8c8'], { hatch: false, lw: .6 }); txt('🍗', -106, -216, 32);
    txt('Grupo de Receitas', -64, -232, 24, { align: 'left', fill: '#ffffff', maxW: 210 }); txt('5.214 membros', -64, -200, 17, { align: 'left', fill: 'rgba(255,255,255,.85)', w: 600, maxW: 200 });
    const B = [[T.grupo, -1, 'Frango suculento! 🍗', -126], [T.receitas, -1, 'Receita nova no grupo ✨', -58], [T.whats - .1, 1, 'Quero!!', 10], [T.link, 1, 'Entrei! 🙌', 78], [T.bio - .05, -1, 'Bem-vinda! 💛', 146]];
    B.forEach(([t0, side, s, y]) => { const a = E.back(p(t, t0, .35)); if (a <= 0) return; X.save(); const bx = side < 0 ? -142 : 142; X.translate(bx, y); X.scale(a, a); X.font = FONT(21, 700); const w = Math.min(270, X.measureText(s).width + 34); const x0 = side < 0 ? 0 : -w;
      X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.roundRect(x0 + 3, -22, w, 48, 18); X.fill(); X.fillStyle = side < 0 ? '#ffffff' : '#d4f8c9'; X.beginPath(); X.roundRect(x0, -25, w, 48, 18); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.35)'; X.stroke();
      txt(s, x0 + 17, 0, 21, { align: 'left', w: 700, maxW: w - 28 }); X.restore(); });
    { X.save(); X.fillStyle = '#ffffff'; X.beginPath(); X.roundRect(-142, 196, 90, 40, 16); X.fill(); [0, 1, 2].forEach(k => { X.fillStyle = '#8a8a8a'; X.beginPath(); X.arc(-120 + k * 22, 216 - 5 * Math.max(0, Math.sin(t * 8 - k)), 6, 0, TAU); X.fill(); }); X.restore(); }
    const press = bump(t, T.whats, .25);
    { X.save(); X.translate(0, 280); X.scale(1 - .08 * press, 1 - .08 * press); surf(rr(-132, -30, 264, 60, 30), -132, -30, 264, 60, ['#7fe0a4', '#25a85c', '#11703b'], { hatch: false, lw: .9 }); txt('ENTRAR NO GRUPO', 0, 2, 23, { fill: '#ffffff', maxW: 226 }); X.restore(); }
    X.restore();
    ring(t, 0, 280, T.whats, 30, 150, '#ffffff', .5);
    X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.stroke();
    surf(rr(-50, -284, 100, 20, 10), -50, -284, 100, 20, ['#6a6e76', '#33363c', '#141518'], { hatch: false, spec: false, rim: false, lw: .5 });
    X.save(); X.globalAlpha = .2; X.strokeStyle = '#ffffff'; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-130, 280); X.lineTo(110, -250); X.stroke(); X.restore();
    X.restore();
  }
  function bubbleC(t, a) {
    if (a <= 0) return;
    const pu = a * (1 + .04 * Math.sin(t * 5) + .1 * (bump(t, T.receitas, .3) + bump(t, T.whats, .3)));
    X.save(); X.translate(770, 800 + Math.sin(t * 2) * 8); X.rotate(.05 + Math.sin(t * 2.2) * .03); X.scale(pu, pu);
    const pth = () => { X.roundRect(-150, -84, 300, 150, 42); X.moveTo(-84, 58); X.lineTo(-140, 112); X.lineTo(-36, 62); };
    X.fillStyle = 'rgba(60,8,8,.35)'; X.save(); X.translate(8, 12); X.beginPath(); pth(); X.fill(); X.restore();
    surf(pth, -150, -84, 300, 196, GREEN, { hatch: false, specA: .6, lw: 1.1 });
    txt('Receita nova!', 0, -32, 38, { fill: '#ffffff', sw: 6, stroke: '#137043', maxW: 260 });
    [-34, 0, 34].forEach((dx, k) => surf(ell(dx, 22 - 8 * Math.max(0, Math.sin(t * 8 - k)), 11, 11), dx - 11, 11, 22, 22, ['#ffffff', '#f4fff6', '#cfe9d6'], { hatch: false, rim: false, spec: false, lw: .5 }));
    const nb = E.back(p(t, T.receitas, .3)); if (nb > 0) { X.save(); X.translate(140, -80); X.scale(nb, nb); surf(ell(0, 0, 32, 32), -32, -32, 64, 64, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: .8 }); txt('+1', 0, 2, 28, { fill: RED }); X.restore(); }
    X.restore();
  }
  function ctaCard(t, flip) {
    const ent = E.back(p(t, C[11], .32)); if (ent <= 0) return;
    const sx = Math.cos(Math.PI * flip); if (Math.abs(sx) < .02) { tapes(t, ent); return; }
    X.save(); X.translate(540, 364); X.scale((.6 + .4 * ent) * Math.abs(sx), .6 + .4 * ent); X.rotate(-.015 + Math.sin(t * 1.3) * .006);
    const w = 860, h = 256;
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-w / 2 + 10, 14, w, h, 24); X.fill();
    surf(rr(-w / 2, 0, w, h, 24), -w / 2, 0, w, h, ['#fffef8', '#fbf5e6', '#ddd0b2'], { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(-w / 2, 0, w, h, 24); X.clip(); line([-w / 2, 34, w / 2, 34], 2, 'rgba(229,57,53,.35)'); for (let k = 0; k < 6; k++) line([-400, 64 + k * 36, 400, 64 + k * 36], 1.5, 'rgba(31,78,156,.2)'); X.restore();
    if (flip < .5) {
      const eb = 1 + .08 * bump(t, T.grupo - .02, .3);
      X.save(); X.translate(0, 72); X.scale(eb, eb); txt('Entra no grupo', 0, 0, 64, { maxW: 760 }); X.restore();
      const u = E.o(p(t, T.whats - .05, .25)), b = 1 + .1 * bump(t, T.whats - .02, .3), rb = 1 + .1 * bump(t, T.receitas - .02, .3);
      X.font = FONT(50); const w1 = X.measureText('de receitas no').width + 16, w2 = X.measureText('WhatsApp').width, x0 = -(w1 + w2) / 2;
      X.save(); X.translate(x0 + w1 / 2, 142); X.scale(rb, rb); txt('de receitas no', 0, 0, 50); X.restore();
      X.save(); X.translate(x0 + w1 + w2 / 2, 142); X.scale(b, b); txt('WhatsApp', 0, 0, 50, { fill: mix('#8a7a70', '#178a46', u) }); X.restore();
      const lb = 1 + .12 * bump(t, T.link - .02, .3) + .12 * bump(t, T.bio - .02, .3); X.save(); X.translate(0, 210); X.scale(lb, lb); txt('👉 link na bio', 0, 0, 52, { fill: RED, maxW: 600 }); X.restore();
    } else {
      const pb = 1 + .08 * bump(t, T.produtos - .02, .3);
      X.save(); X.translate(0, 72); X.scale(pb, pb); txt('Produtos de cozinha', 0, 0, 62, { maxW: 740 }); X.restore();
      const q = 1 + .08 * bump(t, T.que, .3); X.save(); X.translate(0, 142); X.scale(q, q); txt('que eu uso', 0, 0, 50, {}); X.restore();
      const l3 = 1 + .12 * bump(t, T.tambem - .02, .3) + .12 * bump(t, T.bio2 - .02, .3); X.save(); X.translate(0, 210); X.scale(l3, l3); txt('→ também na bio', 0, 0, 50, { fill: RED, maxW: 640 }); X.restore();
    }
    X.restore();
    tapes(t, ent);
  }
  function tapes(t, ent) {
    for (const [px, r] of [[150, -.5], [930, .5]]) { X.save(); X.translate(px, 372); X.rotate(r + Math.sin(t * 1.3 + px) * .01); X.scale(ent, ent); X.fillStyle = 'rgba(31,78,156,.82)'; X.beginPath(); X.moveTo(-60, -20); for (let k = 0; k <= 6; k++) X.lineTo(-60 + k * 20, -20 + (k % 2 ? -4 : 0)); X.lineTo(60, 20); for (let k = 6; k >= 0; k--) X.lineTo(-60 + k * 20, 20 + (k % 2 ? 4 : 0)); X.closePath(); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.4)'; X.stroke(); X.fillStyle = 'rgba(255,255,255,.3)'; X.fillRect(-56, -14, 112, 6); X.restore(); }
  }
  function prodShelf(t, pin) {
    if (pin <= 0) return;
    X.save(); X.translate(520, 870); X.scale(pin, pin); X.translate(-520, -870);
    const x0 = 135, y0 = 660, w = 760, h = 420;
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(x0 + 12, y0 + 16, w, h, 22); X.fill();
    X.save(); X.beginPath(); X.roundRect(x0, y0, w, h, 22); X.clip();
    X.fillStyle = '#f3e7cf'; X.fillRect(x0, y0, w, h);
    for (let r = 0; r < 7; r++) for (let c = 0; c < 13; c++) { const xx = x0 + c * 62, yy = y0 + r * 62, sh = rnd(c * 1.3 + r * 7.7); const gg = X.createLinearGradient(xx, yy, xx + 62, yy + 62); gg.addColorStop(0, mix('#48bdbb', '#2fa3a6', sh)); gg.addColorStop(1, mix('#0e6069', '#0a4d56', sh)); X.fillStyle = gg; X.beginPath(); X.roundRect(xx + 2.5, yy + 2.5, 57, 57, 6); X.fill(); }
    X.restore();
    X.beginPath(); X.roundRect(x0, y0, w, h, 22); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    for (const sy of [y0 + 200, y0 + 390]) surf(rr(x0 + 20, sy, w - 40, 22, 6), x0 + 20, sy, w - 40, 22, OLIVEW, { hatch: false, spec: false, lw: .8 });
    const hop = (px, py, t0, draw) => { const s = 1 + .1 * bump(t, t0, .35); const hy = -16 * bump(t, t0, .35); X.save(); X.translate(px, py + hy); X.scale(s, s); X.rotate(Math.sin(t * 1.5 + px) * .02); X.translate(-px, -py); draw(); X.restore(); };
    hop(300, y0 + 200, T.cozinha, () => { X.save(); X.translate(300, y0 + 170); X.scale(.36, .36); X.translate(-PX, -PY); panBack(PX, PY, t, {}); panFront(PX, PY); X.restore(); });
    hop(530, y0 + 200, T.cozinha + .1, () => { X.save(); X.translate(530, y0 + 120); X.scale(.6, .6); dialTimer(0, 0, 76, 15, 60, t, false); X.restore(); });
    hop(730, y0 + 200, T.cozinha + .2, () => { X.save(); X.translate(730, y0 + 150); X.scale(.62, .62); surf(() => { X.moveTo(-40, 60); X.quadraticCurveTo(-58, -10, -32, -70); X.lineTo(32, -70); X.quadraticCurveTo(58, -10, 40, 60); X.closePath(); }, -58, -70, 116, 130, OLIVEW, { specA: .55 }); surf(rr(-36, -112, 72, 44, 14), -36, -112, 72, 44, OLIVEW, { hatch: false, specA: .6 }); surf(ell(0, -122, 14, 10), -14, -132, 28, 20, STEEL, { hatch: false, lw: .6 }); X.restore(); });
    hop(330, y0 + 390, T.uso || T.que, () => { X.save(); X.translate(330, y0 + 330); X.scale(.42, .42); board(0, 0, 520, 160, 26); X.restore(); });
    hop(650, y0 + 390, T.tambem, () => { X.save(); X.translate(560, y0 + 350); X.scale(.52, .52); toolDraw('knife', {}); X.restore(); });
    for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; sparkle(170 + k * 135, 760 + (k % 2) * 220 - 50 * u, .42 * Math.sin(u * Math.PI)); }
    X.restore();
  }
  function ctaF(t) {
    if (t < C[11]) return;
    X.save(); X.translate(ZJ, 0);
    if (!DBGOBJ) ctaCounter(t);
    const fl = E.io(p(t, T.produtos, .36));
    const out = E.i(p(t, PH_OUT, .26));
    if (out < 1) { const ps = (.5 + .5 * E.back(p(t, C[11], .4))) * (1 - .3 * out); X.save(); X.globalAlpha *= 1 - cl(out * 1.7); X.translate(320 - 700 * out, 930); X.rotate(-.2 * out); X.scale(ps * .7, ps * .7); X.rotate(-.2 * (1 - E.o(p(t, C[11] + .06, .45)))); phoneC(t); X.restore(); }
    bubbleC(t, E.back(p(t, T.grupo, .45)) * (1 - out));
    prodShelf(t, E.back(p(t, T.produtos, .32)));
    ctaCard(t, fl);
    const nm = E.back(p(t, T.que - .2, .35));
    if (nm > 0) {
      X.save(); X.translate(540, 1160 + Math.sin(t * 2.2) * 3); X.scale(nm, nm);
      X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-342, -40, 696, 92, 26); X.fill();
      surf(rr(-350, -48, 700, 92, 26), -350, -48, 700, 92, ['#ffffff', '#fffaf0', '#efe2c8'], { hatch: false, specA: .4 });
      const s = '@receitandoia', n = Math.floor(s.length * p(t, T.que, Math.max(.3, T.bio2 - T.que - .1))), sh = s.slice(0, n);
      X.font = FONT(60); X.textAlign = 'left'; X.textBaseline = 'middle';
      const full = X.measureText(s).width, w = X.measureText(sh).width, x0 = -full / 2;
      X.fillStyle = INK; X.fillText(sh, x0, -6);
      if (Math.floor(t * 2.4) % 2 === 0 || n < s.length) { X.fillStyle = RED; X.fillRect(x0 + w + 6, -34, 8, 56); }
      const ul = E.o(p(t, T.bio2 - .05, .35)); if (ul > 0) line([x0, 28, x0 + full * ul, 28], 9, RED);
      X.restore();
      if (t > T.bio2) for (let k = 0; k < 6; k++) { const u = (t - T.bio2) * 1.4 + k / 6; sparkle(540 + Math.cos(k * 1.05 + t) * 380, 1160 + Math.sin(k * 1.05 + t) * 34, .5 * (.6 + .4 * Math.sin(u * 5))); }
    }
    X.restore();
  }
  let PH_OUT = 29.84;

  // ---------- títulos (y 330–540; somem antes do próximo) ----------
  const TY = 444, TS = 96, LH = .98, HALO = '#fff4dc';
  function BT(t, s, a0, a1, fill, inner, o = {}) {
    if (t < a0 || t >= a1) return;
    const a = p(t, a0 - (o.first ? .07 : 0), .18), out = o.hard ? 0 : p(t, a1 - .1, .1);
    let pul = 1; if (o.pul) for (const tp of o.pul) if (tp > a0 + .15) pul += .06 * bump(t, tp - .03, .3);
    const shv = o.shake && t < a0 + .5 ? Math.sin(t * 85) * 8 * (1 - p(t, a0, .5)) : 0;
    const two = s.includes('\n');
    bigText(s, 540 + shv, (o.y || TY) + Math.sin(t * 2.1) * 3, o.size || TS, fill, lerp(1.12, 1, E.o(a)) * (1 - .12 * out) * pul, cl(a * 3) * (1 - out), { inner: inner ? [inner, 9] : null, rot: -.025 + Math.sin(t * 1.7) * .004, maxW: 690, halo: two || o.halo ? HALO : null, lh: LH });
  }
  function hookText(t) {
    if (t >= C[0]) return;
    const L = [['SEU FRANGO', 368, 88, '#ffffff'], ['FICA SECO E', 466, 88, '#ffffff'], ['BORRACHUDO?', 568, 88, RED]];
    const pz = 1 + .09 * bump(t, .04, .28); X.save(); X.translate(540, 468); X.scale(pz, pz); X.translate(-540, -468);
    L.forEach(([s, y, sz, col], k) => {
      let sc = 1, shv = t < .45 ? Math.sin(t * 80 + k * 2) * 7 * (1 - p(t, 0, .45)) : 0;
      if (k === 0) sc *= 1 + .06 * bump(t, T.frango - .03, .3);
      if (k === 1) sc *= 1 + .07 * bump(t, T.seco - .03, .3);
      if (k === 2) { sc *= 1 + .08 * bump(t, T.borr - .03, .3) + .05 * bump(t, PRESS1, .3); if (t > T.borr - .03 && t < T.borr + .5) shv += Math.sin(t * 90) * 8 * (1 - p(t, T.borr, .5)); }
      bigText(s, 540 + shv, y, sz, col, sc, 1, { inner: k === 2 ? ['#ffffff', 10] : k === 1 ? ['#1f4e9c', 9] : null, rot: k === 2 ? -.035 + Math.sin(t * 3) * .01 : -.015, maxW: 690 });
    });
    X.restore();
  }
  function labelsText(t) {
    const W = '#ffffff', CB = '#1f4e9c', Y = '#fff07a', OR = '#a8641e';
    BT(t, 'PARA!', C[0], C[1], RED, W, { first: 1, hard: 1, size: 150, y: 420, shake: 1, pul: [T.inteiro, T.frig] });
    BT(t, 'ABRE O FILÉ\nAO MEIO', C[1], T.bem, W, CB, { first: 1, pul: [T.meio] });
    BT(t, 'BEM FINO!', T.bem, C[2], Y, CB, { hard: 1, pul: [T.fino] });
    BT(t, '15 MINUTOS', T.quinze, T.salmoura, Y, CB, { pul: [T.minutos] });
    BT(t, 'SALMOURA', T.salmoura, S.um, W, '#178a90', {});
    BT(t, '1 LITRO\nDE ÁGUA', S.um, S.uma, '#d9f2ff', CB, { pul: [T.litro, T.agua] });
    BT(t, '1 COLHER\nDE SAL', S.uma, C[3], W, CB, { hard: 1, pul: [T.colher, T.sal] });
    BT(t, 'SECA BEM', C[3], T.com, W, CB, { first: 1, pul: [T.bem2] });
    BT(t, 'COM PAPEL\nTOALHA', T.com, C[4], W, CB, { hard: 1, pul: [T.toalha] });
    BT(t, 'TEMPERA', C[4], T.alho, Y, OR, { first: 1,});
    BT(t, 'ALHO', T.alho, T.paprica, '#fffbe6', OR, {});
    BT(t, 'PÁPRICA', T.paprica, T.pimenta, '#ff8a6a', '#8a1f0a', {});
    BT(t, 'PIMENTA', T.pimenta, C[5], W, INK, { hard: 1 });
    BT(t, 'FRIGIDEIRA\nBEM QUENTE', C[5], T.um2, '#ffd08a', '#b0461f', { first: 1, pul: [T.quente] });
    BT(t, 'UM FIO DE\nAZEITE', T.um2, T.e3, '#fff07a', '#5e6e2a', { pul: [T.azeite] });
    BT(t, 'COLOCA O\nFRANGO', T.e3, C[6], W, CB, { hard: 1, pul: [T.frango2] });
    BT(t, 'NÃO MEXE!', C[6], C[7], RED, W, { first: 1, hard: 1, size: 130, y: 420, shake: 1, pul: [T.mexe] });
    BT(t, '3 MINUTOS', T.tres, T.de4, '#8dffb4', CB, {});
    BT(t, 'DE CADA\nLADO', T.de4, T.so, W, CB, { pul: [T.lado] });
    BT(t, 'SÓ VIRA\nUMA VEZ!', T.so, C[8], Y, CB, { hard: 1, pul: [T.vira, T.vez] });
    BT(t, 'TIRA DO\nFOGO', C[8], T.deixa2, W, '#b0461f', { first: 1, pul: [T.fogo] });
    BT(t, 'DESCANSA', T.deixa2, T.cinco, W, CB, { pul: [T.descansar] });
    BT(t, '5 MINUTOS', T.cinco, T.antes, Y, CB, {});
    BT(t, 'ANTES DE\nCORTAR', T.antes, C[9], W, CB, { hard: 1, pul: [T.cortar] });
    BT(t, 'OLHA ESSE\nSUCO!', C[9], C[10], '#ffe39c', '#a8641e', { first: 1, hard: 1, pul: [T.suco] });
    BT(t, 'SUCULENTO\nPOR DENTRO', C[10], T.dourad, W, CB, { first: 1, pul: [T.dentro] });
    BT(t, 'DOURADINHO\nPOR FORA!', T.dourad, C[11], '#ffd76e', '#a8641e', { hard: 1, pul: [T.fora] });
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d'); LY = document.createElement('canvas'); LY.width = 1080; LY.height = 1920; LX = LY.getContext('2d');
      DUR = ctx.b - ctx.a;
      const R = i => Math.max(0, ctx.rel(i)), SS = i => MQ.WORDS[i].s - ctx.a;
      Object.assign(T, {
        seu: R(0), frango: R(1), seco: R(4), borr: R(6), para: R(7), jogar: R(9), peito: R(11), inteiro: R(12), frig: R(14),
        abre: R(15), file: R(17), meio: R(19), bem: R(20), fino: R(21), deixa: R(23), quinze: R(24), minutos: R(25), salmoura: R(27),
        um: R(28), litro: R(29), agua: R(31), uma: R(33), colher: R(34), sal: R(36), seca: R(37), bem2: R(38), com: R(39), papel: R(40), toalha: R(41),
        tempera: R(42), alho: R(44), paprica: R(45), pimenta: R(47), frig2: R(48), quente: R(50), um2: R(51), fio: R(52), azeite: R(54), e3: R(55), coloca: R(56), frango2: R(58),
        nao: R(59), mexe: R(60), tres: R(61), de4: R(63), cada: R(64), lado: R(65), so: R(66), vira: R(67), uma2: R(68), vez: R(69),
        tira: R(70), fogo: R(72), deixa2: R(74), descansar: R(75), cinco: R(76), antes: R(78), cortar: R(80), olha: R(81), suco: R(83),
        suculento: R(84), dentro: R(86), dourad: R(88), fora: R(90), entra: R(91), grupo: R(93), receitas: R(95), whats: R(97), link: R(99), bio: R(102),
        E2: R(103), produtos: R(105), cozinha: R(107), que: R(108), uso: R(110), tambem: R(111), bio2: R(114)
      });
      Object.assign(S, { quinze: SS(24), um: SS(28), uma: SS(33), tres: SS(61), uma2: SS(68), cinco: SS(76) });
      FLIP0 = T.vira + .02; FLIP1 = FLIP0 + .38; PH_OUT = T.bio + .36;
      const ZB0 = C[0], k = (a, b, x, y, z) => [a, b, x, y, z];
      KEYS.push(
        k(0, .01, ZA + 540, 962, 1.0), k(.34, C[0], ZA + 540, 955, 1.025),
        k(C[0], C[0] + .001, ZB + 540, 950, 1.0), k(C[0] + .001, C[1], ZB + 540, 946, 1.025),
        k(C[1], C[1] + .001, ZC + 540, 962, 1.0), k(C[1] + .001, C[2], ZC + 540, 958, 1.02),
        k(C[2], C[2] + .001, ZD + 540, 960, 1.0), k(C[2] + .001, C[3], ZD + 540, 956, 1.02),
        k(C[3], C[3] + .001, ZE + 540, 962, 1.0), k(C[3] + .001, C[4], ZE + 540, 958, 1.02),
        k(C[4], C[4] + .001, ZF + 540, 962, 1.0), k(C[4] + .001, C[5], ZF + 540, 958, 1.02),
        k(C[5], C[5] + .001, ZG + 540, 950, 1.0), k(C[5] + .001, C[6], ZG + 540, 946, 1.02),
        k(C[6], C[6] + .001, ZG + 565, 890, 1.08), k(C[6] + .001, C[7], ZG + 565, 888, 1.09),
        k(C[7], C[7] + .001, ZG + 560, 935, 1.04), k(C[7] + .001, C[8], ZG + 560, 932, 1.06),
        k(C[8], C[8] + .001, ZG + 540, 950, 1.0), k(C[8] + .001, C[9], ZG + 540, 946, 1.025),
        k(C[9], C[9] + .001, ZH + 540, 970, 1.1), k(C[9] + .001, C[10], ZH + 540, 966, 1.13),
        k(C[10], C[10] + .001, ZI + 540, 990, 1.0), k(C[10] + .001, T.dentro, ZI + 540, 988, 1.03), k(T.dentro, T.dentro + .45, ZI + 540, 1012, 1.16), k(T.dentro + .45, C[11], ZI + 540, 1010, 1.18),
        k(C[11], C[11] + .001, ZJ + 540, 960, 1.0), k(C[11] + .001, DUR, ZJ + 540, 958, 1.01)
      );
      PUN.push([.04, .05], [T.seco, .03], [PRESS1, .03], [T.borr + .3, .04], [T.para, .05], [T.jogar + .36, .03], [T.frig, .05], [T.meio, .03], [T.fino, .02],
        [T.deixa + .3, .02], [T.quinze, .03], [T.agua, .02], [T.sal, .02], [T.bem2, .02], [T.toalha, .02], [T.alho, .02], [T.paprica, .02], [T.pimenta, .02],
        [T.quente, .03], [T.azeite, .02], [T.frango2, .04], [T.nao, .05], [T.mexe, .04], [T.tres, .03], [FLIP1, .04], [T.uma2, .02], [T.fogo, .02], [T.cinco, .03],
        [T.suco, .04], [T.suculento, .04], [T.dourad, .03], [T.fora, .03], [T.bio, .02], [T.produtos, .02], [T.bio2, .02]);
      SHK.push([.04, 10, .35], [T.borr + .3, 10, .35], [T.para, 12, .4], [T.frig, 10, .35], [T.nao, 10, .35], [T.mexe, 8, .3], [T.frango2, 5, .25], [FLIP1, 5, .25]);
      const SF = [
        [.07, 'shot'], [.07, 'stamp'], [.075, 'impact'], [.08, 'thud'], [.11, 'whoosh'],
        [T.seco, 'snap'], [PRESS0 + .05, 'swish'], [PRESS1, 'spin'], [T.borr + .3, 'stamp'], [T.borr + .32, 'error'],
        [C[0], 'whoosh'], [T.para, 'stamp'], [T.para + .02, 'error'], [T.jogar, 'swish'], [T.jogar + .36, 'drop'], [T.jogar + .4, 'zap'], [T.inteiro, 'pop'], [T.frig, 'stamp'], [T.frig + .02, 'error'],
        [C[1], 'whoosh'], [T.abre, 'pop'], [T.file, 'swish'], [T.meio + .06, 'snap'], [T.meio + .3, 'swish'], [T.meio + .56, 'drop'], [T.fino, 'shimmer'],
        [C[2], 'whoosh'], [T.deixa + .05, 'swish'], [T.deixa + .3, 'drop'], [T.quinze - .06, 'tick'], [T.quinze, 'ding'], [T.salmoura, 'shimmer'],
        [T.um, 'pop'], [9.04, 'swish'], [T.agua + .05, 'drop'], [T.colher, 'pop'], [T.sal + .08, 'swish'], [T.sal + .3, 'shimmer'],
        [C[3], 'whoosh'], [10.52, 'swish'], [T.bem2 + .08, 'pop2'], [T.papel + .08, 'pop2'], [T.toalha + .08, 'pop2'], [11.52, 'swish'], [11.76, 'ding'],
        [C[4], 'whoosh'], [T.tempera, 'pop'], [T.alho, 'pop'], [T.alho + .15, 'drop'], [T.paprica, 'pop'], [T.paprica + .1, 'swish'], [T.pimenta, 'pop'], [T.pimenta + .1, 'tick'], [T.pimenta + .24, 'tick'], [T.pimenta + .38, 'tick'],
        [C[5], 'whoosh'], [T.quente - .05, 'zap'], [T.um2, 'pop'], [T.fio + .16, 'swish'], [T.coloca, 'swish'], [T.frango2 - .08, 'drop'], [T.frango2 - .06, 'shatter'],
        [C[6], 'whoosh'], [T.nao, 'stamp'], [T.mexe, 'error'], [T.mexe + .05, 'snap'],
        [C[7], 'whoosh'], [T.tres, 'ding'], [T.cada, 'pop'], [FLIP0, 'whoosh'], [FLIP0 + .1, 'spin'], [FLIP1, 'drop'], [T.uma2, 'pop2'],
        [T.tira, 'click'], [LIFT0, 'swish'], [SW0 + .04, 'whoosh'], [LIFT1, 'drop'], [T.descansar, 'pop'], [T.descansar + .2, 'tick'], [T.cinco, 'ding'], [T.cortar, 'tick'],
        [C[9], 'whoosh'], [T.olha + .08, 'swish'], [T.olha + .28, 'snap'], [T.suco, 'shimmer'],
        [C[10], 'whoosh'], [T.suculento, 'pop2'], [T.dentro, 'zoomin', 1.25], [T.dourad, 'shimmer'], [T.fora, 'ding'],
        [C[11], 'whoosh'], [T.entra, 'pop'], [T.grupo, 'notif'], [T.receitas, 'pop2'], [T.whats, 'click'], [T.link, 'pop'], [T.bio, 'ding'],
        [PH_OUT, 'whoosh'], [T.produtos, 'pop'], [T.cozinha, 'pop2'], [T.bio2, 'ding']
      ];
      for (let j = 0; j < 13; j += 2) SF.push([T.que + j / 13 * (T.bio2 - T.que - .1), 'key']);
      window.__SF = SF.map(([tt, n]) => [Math.max(0, tt - .03), n]);
      SF.forEach(([tt, n, gk = 1]) => { const t0 = Math.max(0, tt - .03), key = `${n}@${t0.toFixed(2)}`; cue(t0, n, gk * (t0 < .3 ? HOOK[n] : (GAINT[n] !== undefined ? GAINT[n] : .3))); });
    },
    seek(t) {
      TT = t;
      const [cx, cy, z, sx, sy, zb] = cam(t); CZ = z; CY = cy; CX = cx; CZB = zb;
      LW = 4.2 / z * Math.min(z, 1.2);
      V = { x0: cx - 560 / z, x1: cx + 560 / z, y0: cy - 980 / z, y1: cy + 980 / z };
      const W = () => X.setTransform(z, 0, 0, z, 540 - cx * z + sx, 960 - cy * z + sy);
      const DBG = window.DBG;
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = DBG ? '#ff00ff' : '#e9d6b2'; X.fillRect(0, 0, 1080, 1920);
      W();
      if (!DBG) { wall(Math.max(V.x0, ZA - 3000), V.y0, Math.min(V.x1, ZJ - 30), V.y1, t); ctaWall(Math.max(V.x0, ZJ - 30), V.y0, V.x1, V.y1, t); }
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(-60, 304, 1200, 1700); X.clip(); W();
      if (!DBG) counter(ZA - 3000, ZJ - 30, t);
      if (DBG === 'tit') { X.restore(); X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.beginPath(); X.rect(0, window.DBGCLIP || 292, 1080, 1700); X.clip(); hookText(t); labelsText(t); X.restore(); return; }
      if (DBG === 'obj') DBGOBJ = true;
      hookScene(t); paraScene(t); butterflyScene(t); brineScene(t); towelScene(t); spiceScene(t); stoveScene(t); restScene(t); juiceScene(t); plateScene(t); ctaF(t);
      X.restore();
      X.setTransform(1, 0, 0, 1, 0, 0);
      if (DBG === 'obj') { X.save(); X.beginPath(); X.rect(0, 312, 1080, 1700); X.clip(); hookX(t); paraNo(t); X.restore(); DBGOBJ = false; return; }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(40,30,15,0)'); vg.addColorStop(1, 'rgba(40,30,15,.26)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      for (const tf of [.04, T.borr + .3, T.para, T.frig, T.nao, T.suco]) { const fl = 1 - p(t, tf, .18); if (t > tf && fl > 0) { X.fillStyle = `rgba(255,255,255,${.16 * fl})`; X.fillRect(0, 0, 1080, 1920); } }
      X.save(); X.beginPath(); X.rect(0, 312, 1080, 1700); X.clip(); hookX(t); paraNo(t); X.restore();
      X.save(); X.beginPath(); X.rect(0, 292, 1080, 1700); X.clip(); hookText(t); labelsText(t); X.restore();
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
