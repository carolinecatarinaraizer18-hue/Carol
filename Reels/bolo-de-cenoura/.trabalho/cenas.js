// Bolo de cenoura fofinho — Animação Premium (Canvas 2D). Um mundo só, câmera que anda por uma cozinha de chalé da serra:
// parede de lambri de pinho mel com faixas de sol, prateleira de nogueira, barrado de ladrilho hidráulico verde-floresta e creme
// com losango laranja, bancada de pedra-sabão, armários verde-floresta com puxadores de latão, piso de tábua escura.
// ZA bolo solado (gancho) · ZB batedeira proibida · ZC liquidificador · ZD tigela (mão + fouet, açúcar, farinha, fermento)
// · ZF forno + termômetro + timer · ZG porta com cadeado · ZH panelinha da cobertura · ZJ calda sobre o bolo · ZK fatia · ZI CTA vermelho.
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
  let X, LY, LX, DBGOBJ = false, CZB = 1, T = {}, TT = 0, LW = 4, DUR = 35.9, V = { x0: 0, y0: 0, x1: 1080, y1: 1920 }, CZ = 1, CY = 960, CX = 540;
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

  // ---------- câmera ----------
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

  // ---------- paletas: chalé da serra ----------
  const PINE = ['#f9d79c', '#e2a85e', '#a8692c'], WALNUT = ['#b07a4a', '#6e4626', '#3a220f'], FOREST = ['#6fa585', '#2f6248', '#16352a'];
  const SOAP = ['#9aa69f', '#6c7872', '#3c4642'], CREAM = ['#fffdf4', '#f6ecd4', '#cdbb94'], BRASS = ['#fff1b8', '#e3b44c', '#94681a'];
  const STEEL = ['#fbfcfd', '#c3cad2', '#6f7882'], GREEN = ['#a8eec0', '#2fae6a', '#137043'], REDP = ['#ff8a80', '#E53935', '#9e1c19'];
  const CARROT = ['#ffc27a', '#f5861f', '#b4500a'], LEAF = ['#c6ec9e', '#57a63a', '#24611a'], SHELL = ['#fffaf0', '#efe0c6', '#bc9f76'];
  const CHOC = ['#a0623a', '#5a2e16', '#2a1307'], BUTTER = ['#fff7b8', '#f7dd6a', '#c49f24'], CRUMB = ['#ffc985', '#f59a3a', '#c06414'];
  const SKIN = ['#ffe3cc', '#f0b28c', '#b8714a'], OAKD = ['#e8c48c', '#c08e52', '#7a5026'];
  const BATTER = ['#ffcf86', '#f7963a', '#c9661a'];
  function crustH(x0, x1, k = 0) {
    const g = X.createLinearGradient(x0, 0, x1, 0);
    [[0, '#7a3c10'], [.12, '#c77a30'], [.3, '#f3bd72'], [.46, '#e9a34e'], [.72, '#c06f24'], [1, '#6e340c']].forEach(([u, c]) => g.addColorStop(u, mix(c, '#f7c98a', k)));
    return g;
  }
  function glassH(x0, x1) {
    const g = X.createLinearGradient(x0, 0, x1, 0);
    [[0, 'rgba(170,205,215,.55)'], [.15, 'rgba(255,255,255,.55)'], [.32, 'rgba(225,242,246,.18)'], [.7, 'rgba(200,228,236,.14)'], [.9, 'rgba(255,255,255,.4)'], [1, 'rgba(140,180,195,.55)']].forEach(([u, c]) => g.addColorStop(u, c));
    return g;
  }
  const SXw = wx => 540 + (wx - CX) * CZ;

  // ---------- mundo ----------
  const ZA = 0, ZB = 1300, ZC = 2600, ZD = 3900, ZF = 5200, ZG = 6500, ZH = 7800, ZJ = 9100, ZK = 10400, ZI = 11700;
  const SHELF = 640, CT = 800, LIP = 1090, CAB = 1126, FL = 1800;

  // ---------- cenário: lambri de pinho, ladrilho hidráulico verde, pedra-sabão, armários verde-floresta ----------
  function shelfItem(x, k, t) {
    const y = SHELF, a = cl((SY(y - 96) - 520) / 70); if (a <= 0 || TT < 2.62) return;
    if (x > BLX - 260 && x < BLX + 330 && TT > 4.2 && TT < 9.7) return; // nada da prateleira aparecendo pelo vidro do copo
    X.save(); X.globalAlpha *= a;
    const kind = k % 5;
    if (kind === 0) { // pote de vidro com farinha
      surf(rr(x - 36, y - 84, 72, 84, 14), x - 36, y - 84, 72, 84, ['rgba(255,255,255,.75)', 'rgba(226,240,238,.55)', 'rgba(130,160,150,.55)'], { hatch: false, specA: .8, lw: .7 });
      X.fillStyle = 'rgba(255,252,240,.95)'; X.beginPath(); X.roundRect(x - 30, y - 50, 60, 46, 10); X.fill();
      surf(rr(x - 40, y - 98, 80, 18, 6), x - 40, y - 98, 80, 18, WALNUT, { hatch: false, spec: false, lw: .6 });
    } else if (kind === 1) { // caneca esmaltada creme com borda verde
      surf(rr(x - 32, y - 56, 64, 56, 12), x - 32, y - 56, 64, 56, CREAM, { hatch: false, specA: .7, lw: .7 });
      line([x - 32, y - 52, x + 32, y - 52], 5, '#2f6248');
      X.beginPath(); X.arc(x + 36, y - 28, 15, -1.3, 1.3); X.lineWidth = 6 + LW * 1.4; X.strokeStyle = INK; X.stroke(); X.lineWidth = 6; X.strokeStyle = '#f6ecd4'; X.stroke();
    } else if (kind === 2) { // vasinho de alecrim
      const sw = Math.sin(t * 1.6 + k) * .05;
      for (let j = 0; j < 6; j++) { X.save(); X.translate(x, y - 40); X.rotate(-.8 + j * .32 + sw); line([0, 0, 0, -70], 4, '#3e7a3a'); for (let q = 0; q < 6; q++) line([0, -12 - q * 10, (q % 2 ? 9 : -9), -18 - q * 10], 3, '#6fae5c'); X.restore(); }
      surf(poly([x - 32, y - 46, x + 32, y - 46, x + 24, y, x - 24, y]), x - 32, y - 46, 64, 46, ['#f6b48a', '#d9774a', '#94421e'], { hatch: false, specA: .5, lw: .7 });
    } else if (kind === 3) { // cestinha de cenouras
      for (let j = 0; j < 3; j++) { X.save(); X.translate(x - 24 + j * 24, y - 46); X.rotate(-.3 + j * .3); surf(() => { X.moveTo(-9, 0); X.quadraticCurveTo(-8, 30, 0, 44); X.quadraticCurveTo(8, 30, 9, 0); X.closePath(); }, -9, -44, 18, 44, CARROT, { hatch: false, rim: false, lw: .5 }); line([0, 0, -6, -26], 4, '#57a63a'); line([0, 0, 6, -24], 4, '#57a63a'); X.restore(); }
      surf(rr(x - 46, y - 36, 92, 36, 10), x - 46, y - 36, 92, 36, ['#f2d39a', '#c9984e', '#86602a'], { hatch: false, specA: .4, lw: .7 });
      for (let j = 0; j < 5; j++) line([x - 40 + j * 20, y - 34, x - 40 + j * 20, y - 2], 2, 'rgba(110,70,30,.5)');
    } else { // pilha de pratos + rolo de massa
      for (let j = 0; j < 3; j++) surf(ell(x, y - 8 - j * 12, 46, 10), x - 46, y - 18 - j * 12, 92, 20, CREAM, { hatch: false, spec: false, lw: .5 });
      line([x - 52, y - 46, x + 52, y - 46], 3, '#2f6248');
      surf(rr(x - 60, y - 70, 120, 20, 10), x - 60, y - 70, 120, 20, PINE, { hatch: false, specA: .5, lw: .6 });
    }
    X.restore();
  }
  function wall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const PW = 64;
    for (let bx = Math.floor(x0 / PW) * PW; bx < x1; bx += PW) {
      const k = Math.round(bx / PW), sh = rnd(k * 1.37) * .12;
      const g = X.createLinearGradient(bx, 0, bx + PW, 0); g.addColorStop(0, mix('#f4c88a', '#e0a865', sh)); g.addColorStop(.6, mix('#e5ae6c', '#d29854', sh)); g.addColorStop(1, '#b8793a');
      X.fillStyle = g; X.fillRect(bx, y0, PW, SHELF - y0 + 2);
      X.strokeStyle = 'rgba(140,80,30,.22)'; X.lineWidth = 2;
      for (let j = 0; j < 3; j++) { X.beginPath(); for (let yy = Math.floor(y0 / 40) * 40; yy < SHELF; yy += 40) { const xx = bx + 14 + j * 16 + Math.sin(yy * .012 + k * 2 + j) * 4; yy === Math.floor(y0 / 40) * 40 ? X.moveTo(xx, yy) : X.lineTo(xx, yy); } X.stroke(); }
      if (rnd(k * 3.1) > .6) { const ky = y0 + 60 + rnd(k * 5.3) * (SHELF - y0 - 120); X.fillStyle = 'rgba(120,64,20,.45)'; X.beginPath(); X.ellipse(bx + 30, ky, 7, 11, 0, 0, TAU); X.fill(); X.strokeStyle = 'rgba(120,64,20,.3)'; X.beginPath(); X.ellipse(bx + 30, ky, 13, 20, 0, 0, TAU); X.stroke(); }
      line([bx, y0, bx, SHELF], 3, 'rgba(70,36,10,.55)'); line([bx + 3, y0, bx + 3, SHELF], 2, 'rgba(255,235,200,.35)');
    }
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, SHELF - y0); X.clip();
    X.fillStyle = 'rgba(255,246,214,.18)';
    for (let bx = Math.floor(x0 / 760) * 760 - 760; bx < x1 + 400; bx += 760) { const s2 = Math.sin(t * .35 + bx * .01) * 26; X.beginPath(); X.moveTo(bx + s2, y0); X.lineTo(bx + 230 + s2, y0); X.lineTo(bx - 160 + s2, SHELF); X.lineTo(bx - 390 + s2, SHELF); X.closePath(); X.fill(); }
    X.restore();
    // ladrilho hidráulico verde-floresta e creme
    const ty = SHELF + 18, tw = 70;
    X.fillStyle = '#cdbf9e'; X.fillRect(x0, ty, x1 - x0, CT - ty);
    X.save(); X.beginPath(); X.rect(x0, ty, x1 - x0, CT - ty); X.clip();
    for (let r = 0; r * tw < CT - ty; r++) for (let x = Math.floor(x0 / tw) * tw; x < x1; x += tw) {
      const y = ty + r * tw;
      const gg = X.createLinearGradient(x, y, x + tw, y + tw); gg.addColorStop(0, '#fbf3df'); gg.addColorStop(1, '#ecdfc0'); X.fillStyle = gg; X.fillRect(x + 1.5, y + 1.5, tw - 3, tw - 3);
      X.fillStyle = '#2f6248';
      for (const [cx, cy, a0] of [[x, y, 0], [x + tw, y, Math.PI / 2], [x + tw, y + tw, Math.PI], [x, y + tw, -Math.PI / 2]]) { X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, tw * .36, a0, a0 + Math.PI / 2); X.closePath(); X.fill(); }
      X.fillStyle = '#e98a3a'; X.beginPath(); X.moveTo(x + tw / 2, y + tw * .26); X.lineTo(x + tw * .74, y + tw / 2); X.lineTo(x + tw / 2, y + tw * .74); X.lineTo(x + tw * .26, y + tw / 2); X.closePath(); X.fill();
      X.fillStyle = 'rgba(255,255,255,.5)'; X.fillRect(x + 8, y + 6, tw * .3, 3);
    }
    X.restore();
    X.fillStyle = 'rgba(30,30,20,.18)'; X.fillRect(x0, CT - 22, x1 - x0, 22);
    // prateleira de nogueira com mão-francesa
    const sa = cl((SY(SHELF) - 520) / 70);
    if (sa > 0) {
      X.save(); X.globalAlpha *= sa;
      const sg = X.createLinearGradient(0, SHELF, 0, SHELF + 20); sg.addColorStop(0, '#9a6638'); sg.addColorStop(1, '#4a2a12'); X.fillStyle = sg; X.fillRect(x0, SHELF, x1 - x0, 20);
      line([x0, SHELF, x1, SHELF], 3, INK); line([x0, SHELF + 20, x1, SHELF + 20], 3, INK); line([x0, SHELF + 4, x1, SHELF + 4], 2, 'rgba(255,220,170,.55)');
      for (let bx = Math.floor(x0 / 460) * 460 + 80; bx < x1 + 40; bx += 460) surf(poly([bx - 6, SHELF + 20, bx + 6, SHELF + 20, bx + 6, SHELF + 70, bx - 6, SHELF + 40]), bx - 6, SHELF + 20, 12, 50, ['#4b4f52', '#2a2d30', '#111315'], { hatch: false, spec: false, rim: false, lw: .5 });
      X.restore();
      for (let sx = Math.floor(x0 / 230) * 230 + 115; sx < x1 + 120; sx += 230) shelfItem(sx + (rnd(sx * .01) - .5) * 40, Math.round(sx / 230), t);
    }
  }
  function counter(x0, x1, t) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CT, x1, 1920)) return;
    const g = X.createLinearGradient(0, CT, 0, LIP); g.addColorStop(0, '#4f5a55'); g.addColorStop(.45, '#6f7c76'); g.addColorStop(1, '#8a9690');
    X.fillStyle = g; X.fillRect(x0, CT, x1 - x0, LIP - CT);
    X.save(); X.beginPath(); X.rect(x0, CT, x1 - x0, LIP - CT); X.clip();
    // veios claros da pedra-sabão
    X.lineWidth = 2; for (let k = 0; k < 7; k++) { X.strokeStyle = `rgba(220,232,226,${.14 + .06 * (k % 3)})`; X.beginPath(); for (let x = Math.floor(x0 / 30) * 30 - 30; x < x1 + 30; x += 30) { const yy = CT + 30 + k * 40 + Math.sin(x * .004 + k * 2.1) * 26 + Math.sin(x * .017 + k) * 6; x === Math.floor(x0 / 30) * 30 - 30 ? X.moveTo(x, yy) : X.lineTo(x, yy); } X.stroke(); }
    for (let bx = Math.floor(x0 / 600) * 600; bx < x1 + 600; bx += 600) glow(bx + 300, CT + 100, 320, '255,246,220', .12);
    const sw = ((t * 200) % 1600) - 400;
    for (let bx = Math.floor(x0 / 1600) * 1600; bx < x1 + 400; bx += 1600) { X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.moveTo(bx + sw, CT); X.lineTo(bx + sw + 90, CT); X.lineTo(bx + sw - 50, LIP); X.lineTo(bx + sw - 140, LIP); X.closePath(); X.fill(); }
    X.restore();
    line([x0, CT, x1, CT], LW, INK);
    const g2 = X.createLinearGradient(0, LIP, 0, CAB); g2.addColorStop(0, '#9aa69f'); g2.addColorStop(.5, '#5d6964'); g2.addColorStop(1, '#3a4440'); X.fillStyle = g2; X.fillRect(x0, LIP, x1 - x0, CAB - LIP);
    line([x0, LIP + 5, x1, LIP + 5], 3, 'rgba(255,255,255,.55)'); line([x0, LIP, x1, LIP], LW, INK); line([x0, CAB, x1, CAB], LW, INK);
    if (vis(x0, CAB, x1, 1920)) {
      X.fillStyle = '#1c3a2c'; X.fillRect(x0, CAB, x1 - x0, FL - CAB);
      const dw = 360;
      for (let x = Math.floor(x0 / dw) * dw; x < x1; x += dw) {
        const dg = X.createLinearGradient(x, CAB, x + dw * .7, FL); dg.addColorStop(0, '#4f8a6a'); dg.addColorStop(.55, '#2f6248'); dg.addColorStop(1, '#1a3d2c');
        X.fillStyle = dg; X.fillRect(x + 8, CAB + 14, dw - 16, FL - CAB - 70);
        X.lineWidth = 3; X.strokeStyle = INK; X.strokeRect(x + 8, CAB + 14, dw - 16, FL - CAB - 70);
        X.strokeStyle = 'rgba(10,30,20,.45)'; X.lineWidth = 6; X.strokeRect(x + 34, CAB + 40, dw - 68, FL - CAB - 122);
        X.strokeStyle = 'rgba(170,220,190,.25)'; X.lineWidth = 2; X.strokeRect(x + 40, CAB + 46, dw - 80, FL - CAB - 134);
        surf(ell(x + dw / 2, CAB + 70, 15, 15), x + dw / 2 - 15, CAB + 55, 30, 30, BRASS, { hatch: false, lw: .6, specA: .9 });
      }
      const sw2 = ((t * 260 + 700) % 1800) - 400;
      for (let bx = Math.floor(x0 / 1800) * 1800; bx < x1 + 400; bx += 1800) { X.fillStyle = 'rgba(255,246,220,.16)'; X.beginPath(); X.moveTo(bx + sw2, CAB); X.lineTo(bx + sw2 + 140, CAB); X.lineTo(bx + sw2 + 20, FL); X.lineTo(bx + sw2 - 120, FL); X.closePath(); X.fill(); }
      X.fillStyle = 'rgba(10,20,10,.25)'; X.fillRect(x0, CAB, x1 - x0, 14);
      const kg = X.createLinearGradient(0, FL - 42, 0, FL); kg.addColorStop(0, '#2a4a3a'); kg.addColorStop(1, '#10241a'); X.fillStyle = kg; X.fillRect(x0, FL - 42, x1 - x0, 42); line([x0, FL - 42, x1, FL - 42], 3, INK);
      for (let r = 0; r < 14; r++) for (let x = Math.floor(x0 / 260) * 260 - 130 * (r % 2); x < x1; x += 260) { const y = FL + r * 46, pg = X.createLinearGradient(x, y, x, y + 46); pg.addColorStop(0, r % 2 ? '#8a5a34' : '#7a4c2a'); pg.addColorStop(1, '#4e2e16'); X.fillStyle = pg; X.fillRect(x, y, 258, 44); X.fillStyle = 'rgba(255,220,180,.18)'; X.fillRect(x + 10, y + 6, 90, 3); }
      line([x0, FL, x1, FL], LW, INK);
    }
  }

  // ---------- peças comuns ----------
  const eggP = (rx, ry) => () => { X.moveTo(0, -ry); X.bezierCurveTo(rx * .8, -ry, rx, -ry * .2, rx, ry * .2); X.bezierCurveTo(rx, ry * .76, rx * .56, ry, 0, ry); X.bezierCurveTo(-rx * .56, ry, -rx, ry * .76, -rx, ry * .2); X.bezierCurveTo(-rx, -ry * .2, -rx * .8, -ry, 0, -ry); X.closePath(); };
  function egg(x, y, rx, ry, rot, half = 0) {
    X.save(); X.translate(x, y); X.rotate(rot || 0);
    if (half <= 0) {
      surf(eggP(rx, ry), -rx, -ry, 2 * rx, 2 * ry, SHELL, { specA: .6 });
      X.save(); X.beginPath(); eggP(rx, ry)(); X.clip(); for (let k = 0; k < 16; k++) { X.fillStyle = 'rgba(160,120,70,.22)'; X.beginPath(); X.arc((rnd(k * 2.3) - .5) * rx * 1.7, (rnd(k * 3.9) - .5) * ry * 1.7, 1.6 + rnd(k) * 1.4, 0, TAU); X.fill(); } X.restore();
    } else { // casca partida se abrindo
      for (const d of [-1, 1]) {
        X.save(); X.translate(d * rx * .9 * half, -ry * .2 * half); X.rotate(d * .9 * half);
        X.beginPath(); X.rect(d < 0 ? -rx - 4 : 0, -ry - 4, rx + 4, 2 * ry + 8); X.clip();
        surf(eggP(rx, ry), -rx, -ry, 2 * rx, 2 * ry, SHELL, { specA: .6 });
        X.beginPath(); X.ellipse(0, 0, rx * .1, ry * .9, 0, 0, TAU); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill();
        X.restore();
      }
    }
    X.restore();
  }
  function yolk(x, y, r, a = 1) {
    if (a <= 0 || r <= 0) return; X.save(); X.globalAlpha *= a;
    X.fillStyle = 'rgba(255,255,250,.85)'; X.beginPath(); X.ellipse(x, y + r * .2, r * 1.9, r * 1.2, 0, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.4)'; X.stroke();
    surf(ell(x, y, r, r * .9), x - r, y - r, 2 * r, 2 * r, ['#ffe27a', '#ffb020', '#c46a00'], { hatch: false, rim: false, lw: .5, specA: .9 });
    X.restore();
  }
  function carrot(x, y, L, W, rot, s = 1, leaves = true, t = 0) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    if (leaves) for (let j = 0; j < 4; j++) { X.save(); X.rotate(-.5 + j * .33 + Math.sin(t * 2 + j) * .05); surf(ell(0, -W * .9, W * .16, W * .9), -W * .16, -W * 1.8, W * .32, W * 1.8, LEAF, { hatch: false, rim: false, lw: .45, specA: .4 }); line([0, -4, 0, -W * 1.6], 2, 'rgba(230,255,210,.7)'); X.restore(); }
    const P = () => { X.moveTo(-W / 2, 0); X.bezierCurveTo(-W / 2, L * .45, -W * .2, L * .9, 0, L); X.bezierCurveTo(W * .2, L * .9, W / 2, L * .45, W / 2, 0); X.quadraticCurveTo(0, -W * .22, -W / 2, 0); X.closePath(); };
    surf(P, -W / 2, -W * .2, W, L, CARROT, { specA: .55 });
    X.save(); X.beginPath(); P(); X.clip(); for (let k = 1; k < 7; k++) { const yy = L * k / 7.5, hw = W / 2 * (1 - k / 8); line([(k % 2 ? -1 : .1) * hw, yy, (k % 2 ? -.1 : 1) * hw, yy + 4], 2.5, 'rgba(150,60,10,.45)'); } X.restore();
    X.restore();
  }
  function chunk(x, y, s, rot) { // rodela de cenoura
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    surf(rr(-34, -20, 52, 40, 12), -34, -20, 52, 40, CARROT, { hatch: false, lw: .7, specA: .5 });
    surf(ell(20, 0, 15, 20), 5, -20, 30, 40, ['#ffd9a0', '#ffa84a', '#d0661a'], { hatch: false, rim: false, lw: .6, specA: .6 });
    X.beginPath(); X.ellipse(20, 0, 7, 10, 0, 0, TAU); X.strokeStyle = 'rgba(255,240,200,.9)'; X.lineWidth = 2.5; X.stroke();
    X.restore();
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

  // ---------- bolo ----------
  function cake(x, by, R, H, o = {}) {
    const ky = .28, sq = o.sq || 1, sink = o.sink || 0, g = o.glaze || 0, dr = o.drip || 0;
    X.save(); X.translate(x, by); X.scale(1 + (1 - sq) * .45, sq);
    if (o.shadow !== false) shadow(0, 8, R * 1.15, R * .16, .34);
    const Rt = R * (1 - .06 * sink), side = frust(Rt, R, H, ky);
    X.beginPath(); side(); X.fillStyle = crustH(-R, R, o.pale || 0); X.fill();
    X.save(); X.beginPath(); side(); X.clip();
    hatchR(side, -R, -H, 2 * R, H + R * ky);
    for (let k = 0; k < 60; k++) { X.fillStyle = k % 3 ? 'rgba(110,50,10,.25)' : 'rgba(255,230,180,.35)'; X.beginPath(); X.arc((rnd(k * 2.1) - .5) * 2 * R, -H * rnd(k * 3.3) + 10, 2 + rnd(k) * 2.5, 0, TAU); X.fill(); }
    if (o.dense) { // faixa densa, úmida e sem furos na base (bolo solado)
      const bY = x2 => -H * .34 + Math.sin(x2 * .045) * 7 + Math.sin(x2 * .013 + 1) * 9;
      X.beginPath(); X.moveTo(-R - 4, bY(-R)); for (let x2 = -R; x2 <= R; x2 += 12) X.lineTo(x2, bY(x2)); X.lineTo(R + 4, R * ky + 4); X.lineTo(-R - 4, R * ky + 4); X.closePath();
      const dg = X.createLinearGradient(-R, 0, R, 0); dg.addColorStop(0, '#74320c'); dg.addColorStop(.3, '#bc6a24'); dg.addColorStop(.5, '#ad5c1c'); dg.addColorStop(1, '#64290a'); X.fillStyle = dg; X.fill();
      X.lineWidth = 3; X.strokeStyle = 'rgba(60,22,4,.75)'; X.beginPath(); for (let x2 = -R; x2 <= R; x2 += 12) x2 === -R ? X.moveTo(x2, bY(x2)) : X.lineTo(x2, bY(x2)); X.stroke();
      for (let k = 0; k < 9; k++) { const xx = -R * .82 + k * R * .2, yy = bY(xx) + 18 + (k % 3) * 12; line([xx, yy, xx + 26, yy + 3], 5, 'rgba(255,236,205,.55)'); X.fillStyle = 'rgba(255,245,230,.7)'; X.beginPath(); X.ellipse(xx + 34, yy + 4, 4, 2.5, 0, 0, TAU); X.fill(); }
      for (let k = 0; k < 14; k++) { X.fillStyle = 'rgba(40,14,2,.35)'; X.beginPath(); X.ellipse((rnd(k * 6.1) - .5) * 1.8 * R, -H * .2 + rnd(k * 2.9) * H * .22, 3, 1.6, 0, 0, TAU); X.fill(); }
    }
    X.save(); X.translate(-R * .06, -6); X.beginPath(); side(); X.lineWidth = R * .05; X.strokeStyle = 'rgba(255,220,160,.35)'; X.stroke(); X.restore();
    X.restore();
    X.beginPath(); side(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    // topo
    const tg = X.createRadialGradient(-Rt * .3, -H - Rt * ky * .4, 10, 0, -H, Rt * 1.1); tg.addColorStop(0, mix('#ffd894', '#ffe8c0', o.pale || 0)); tg.addColorStop(.6, mix('#dc9644', '#f2c27e', o.pale || 0)); tg.addColorStop(1, '#a8601e');
    X.beginPath(); X.ellipse(0, -H, Rt, Rt * ky, 0, 0, TAU); X.fillStyle = tg; X.fill();
    if (o.dome) { X.save(); X.beginPath(); X.ellipse(0, -H, Rt, Rt * ky, 0, 0, TAU); X.clip(); const dg = X.createRadialGradient(-Rt * .2, -H - Rt * ky * .5, 5, 0, -H, Rt); dg.addColorStop(0, 'rgba(255,240,200,.6)'); dg.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = dg; X.fillRect(-Rt, -H - Rt, 2 * Rt, 2 * Rt); X.restore(); for (let k = 0; k < 3; k++) line([-Rt * .4 + k * Rt * .3, -H - 6 + k * 4, -Rt * .25 + k * Rt * .3, -H + 2 + k * 4], 3, 'rgba(120,60,15,.5)'); }
    if (sink > 0) { // cratera no meio: borda alta, encosta do fundo iluminada, centro afundado e úmido
      const cr = Rt * (.6 + .2 * sink), cry = cr * ky * .92, cy = -H + Rt * ky * .06, dep = 34 * sink;
      X.save(); X.beginPath(); X.ellipse(0, cy, cr, cry, 0, 0, TAU); X.clip();
      const sg = X.createLinearGradient(0, cy - cry, 0, cy + cry); sg.addColorStop(0, '#f0b468'); sg.addColorStop(.35, '#c47a30'); sg.addColorStop(.7, '#7c3a0c'); sg.addColorStop(1, '#5a2606');
      X.fillStyle = sg; X.fillRect(-cr, cy - cry, 2 * cr, 2 * cry);
      // sombra da borda da frente projetada para dentro
      X.fillStyle = 'rgba(50,18,2,.45)'; X.beginPath(); X.ellipse(0, cy + cry * .55, cr * 1.05, cry * .75, 0, 0, TAU); X.fill();
      // fundo afundado, massa crua e brilhante
      const wy = cy + dep * .35, wr = cr * .55;
      const wg = X.createRadialGradient(-wr * .3, wy - 6, 4, 0, wy, wr); wg.addColorStop(0, '#b0601e'); wg.addColorStop(1, '#6a2c06'); X.fillStyle = wg;
      X.beginPath(); X.ellipse(0, wy, wr, wr * ky * .8, 0, 0, TAU); X.fill(); X.lineWidth = 2.5; X.strokeStyle = 'rgba(40,14,2,.6)'; X.stroke();
      X.fillStyle = 'rgba(255,240,215,.75)'; X.beginPath(); X.ellipse(-wr * .35, wy - wr * ky * .3, wr * .28, wr * ky * .12, -.1, 0, TAU); X.fill();
      X.fillStyle = 'rgba(255,240,215,.5)'; X.beginPath(); X.ellipse(wr * .3, wy + wr * ky * .2, wr * .12, wr * ky * .06, 0, 0, TAU); X.fill();
      X.restore();
      // borda da cratera: lábio de trás escuro (degrau), lábio da frente claro
      X.beginPath(); X.ellipse(0, cy, cr, cry, 0, Math.PI * 1.02, Math.PI * 1.98); X.lineWidth = 4; X.strokeStyle = 'rgba(50,20,4,.85)'; X.stroke();
      X.beginPath(); X.ellipse(0, cy, cr, cry, 0, Math.PI * .08, Math.PI * .92); X.lineWidth = 6; X.strokeStyle = 'rgba(255,226,170,.85)'; X.stroke();
      X.beginPath(); X.ellipse(0, cy + 3, cr, cry, 0, Math.PI * .1, Math.PI * .9); X.lineWidth = 2.5; X.strokeStyle = 'rgba(60,25,5,.7)'; X.stroke();
      // rachaduras saindo da cratera
      for (let k = 0; k < 7; k++) { const a = -2.9 + k * .45, c0 = Math.cos(a), s0 = Math.sin(a); line([c0 * cr * .98, cy + s0 * cry * .98, c0 * cr * 1.16 + 6 * (k % 2 ? 1 : -1), cy + s0 * cry * 1.2 - 3, c0 * cr * 1.28, cy + s0 * cry * 1.4 - 5], 3, 'rgba(70,28,5,.8)'); }
    }
    X.beginPath(); X.ellipse(0, -H, Rt, Rt * ky, 0, 0, TAU); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    if (g > 0) glazeTop(0, -H, Rt, ky, g, dr, H, o.t || 0, o.glossA || 1);
    X.restore();
  }
  function chocFill(x0, y0, x1, y1) { const gg = X.createLinearGradient(x0, y0, x1, y1); gg.addColorStop(0, '#8a4a26'); gg.addColorStop(.45, '#4a230f'); gg.addColorStop(1, '#250f05'); return gg; }
  function glazeTop(cx, cy, R, ky, g, dr, H, t, ga) {
    const gr = R * (.25 + .79 * E.o(g));
    // escorridos na lateral (frente)
    if (dr > 0) {
      for (let k = 0; k < 11; k++) {
        const a = .12 * Math.PI + k / 10 * .76 * Math.PI, px = Math.cos(a) * R * 1.0, py = cy + Math.sin(a) * R * ky;
        const L = dr * H * (.22 + .6 * rnd(k * 4.7)), w = R * (.07 + .05 * rnd(k * 2.2));
        const P = () => { X.moveTo(px - w, py - 6); X.lineTo(px - w * .8, py + L - w * .6); X.arc(px, py + L - w * .6, w * .8, Math.PI, 0, true); X.lineTo(px + w, py - 6); X.closePath(); };
        X.beginPath(); P(); X.fillStyle = chocFill(px - w, py, px + w, py + L); X.fill(); X.lineWidth = LW * .8; X.strokeStyle = INK; X.stroke();
        line([px - w * .45, py + 4, px - w * .4, py + L - w], Math.max(2, w * .25), `rgba(255,255,255,${.55 * ga})`);
      }
    }
    X.beginPath(); X.ellipse(cx, cy + (1 - g) * 4, gr * 1.02, gr * ky * 1.02 + (dr > 0 ? 8 : 0), 0, 0, TAU); X.fillStyle = chocFill(cx - gr, cy - gr * ky, cx + gr, cy + gr * ky); X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    X.save(); X.beginPath(); X.ellipse(cx, cy, gr, gr * ky, 0, 0, TAU); X.clip();
    X.lineWidth = gr * .06; X.strokeStyle = `rgba(255,255,255,${.65 * ga})`; X.beginPath(); X.ellipse(cx - gr * .1, cy - gr * ky * .15, gr * .62, gr * ky * .5, 0, Math.PI * 1.1, Math.PI * 1.55); X.stroke();
    X.fillStyle = `rgba(255,255,255,${.8 * ga})`; X.beginPath(); X.ellipse(cx - gr * .42, cy - gr * ky * .35, gr * .1, gr * ky * .12, -.2, 0, TAU); X.fill();
    for (let k = 0; k < 3; k++) { const u = (t * .4 + k / 3) % 1; X.fillStyle = `rgba(255,240,220,${.35 * Math.sin(u * Math.PI) * ga})`; X.beginPath(); X.ellipse(cx + (u - .5) * gr * 1.4, cy + gr * ky * .2, gr * .05, gr * ky * .05, 0, 0, TAU); X.fill(); }
    X.restore();
  }
  function cakeStand(x, by, s = 1) { // s escala só a largura do prato
    const sw = s;
    X.save(); X.translate(x, by);
    shadow(0, 10, 230, 26, .32);
    surf(ell(0, 0, 120, 28), -120, -28, 240, 56, CREAM, { hatch: false, specA: .5, lw: .9 });
    surf(poly([-40, -110, 40, -110, 26, -16, -26, -16]), -40, -110, 80, 94, CREAM, { hatch: false, specA: .6, lw: .9 });
    surf(() => { X.ellipse(0, -112, 330 * sw, 70, 0, 0, TAU); }, -330 * sw, -182, 660 * sw, 140, CREAM, { specA: .5 });
    X.beginPath(); X.ellipse(0, -118, 300 * sw, 56, 0, 0, TAU); X.lineWidth = 8; X.strokeStyle = '#2f6248'; X.stroke();
    X.restore();
  }
  function crumbRect(x, y, w, h, t, moist = 0) {
    X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip();
    const g = X.createLinearGradient(x, y, x + w * .6, y + h); g.addColorStop(0, '#ffcf8a'); g.addColorStop(.5, '#f9a548'); g.addColorStop(1, '#d9781e'); X.fillStyle = g; X.fillRect(x, y, w, h);
    for (let k = 0; k < 70; k++) { const px = x + rnd(k * 1.9) * w, py = y + rnd(k * 2.7) * h, r = 3 + rnd(k * 3.3) * 6; X.fillStyle = 'rgba(170,80,15,.4)'; X.beginPath(); X.ellipse(px, py, r, r * .7, rnd(k) * 3, 0, TAU); X.fill(); X.fillStyle = 'rgba(255,236,200,.5)'; X.beginPath(); X.arc(px - r * .4, py - r * .4, r * .35, 0, TAU); X.fill(); }
    for (let k = 0; k < 22; k++) { X.fillStyle = 'rgba(235,90,10,.6)'; X.fillRect(x + rnd(k * 7.1) * w, y + rnd(k * 5.3) * h, 6, 3); }
    if (moist > 0) for (let k = 0; k < 10; k++) { const u = (t * .5 + k / 10) % 1; X.fillStyle = `rgba(255,255,255,${.6 * moist * Math.sin(u * Math.PI)})`; X.beginPath(); X.ellipse(x + rnd(k * 9.1) * w, y + rnd(k * 4.4) * h, 6, 3, 0, 0, TAU); X.fill(); }
    hatchR(rr(x, y, w, h, 0), x, y, w, h);
    X.restore();
  }

  // ---------- 1. gancho (ZA): bolo solado e afundado ----------
  function hookScene(t) {
    if (t > 2.7) return;
    const cx = ZA + 540, sb = 1020;
    // migalhas e cenoura de apoio
    cakeStand(cx, sb, .84);
    const sinkU = .45 + .55 * E.io(p(t, T.sola - .06, .5));
    const land = p(t, T.pesado, .35);
    const lift = 0; // sem pulo: o prato branco não aparece sob o bolo
    const sq = 1 - .1 * bump(t, T.pesado, .3) - .05 * bump(t, T.sola - .02, .3) + .04 * bump(t, .04, .3);
    // sem escala de entrada (o prato não aparece no quadro 0); o zoom-punch vem da câmera
    X.save(); X.translate(cx, sb - 112);
    cake(0, -lift, 286, 146, { sink: sinkU, dense: true, sq });
    X.restore();
    // ar saindo (pfff) em "sola"
    const pu = p(t, T.sola, .6);
    if (pu > 0 && pu < 1) for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * .35; line([cx + Math.cos(a) * (60 + 90 * pu), 770 + Math.sin(a) * (40 + 120 * pu), cx + Math.cos(a) * (90 + 120 * pu), 770 + Math.sin(a) * (60 + 150 * pu)], 7, 'rgba(255,255,255,.9)', 1 - pu); }
    puff(cx, 890, p(t, T.pesado, .5), 9, 220, '255,248,235', 3);
    carrot(ZA + 280, 1022, 150, 46, -1.35, 1, true, t);
    // linhas de peso
    if (land > 0 && land < 1) for (let k = 0; k < 4; k++) line([cx - 330 + k * 30, 940 + k * 12, cx - 380 + k * 30, 940 + k * 12], 6, 'rgba(255,255,255,.9)', 1 - land);
  }
  function hookX(t) {
    const xs = p(t, T.pesado - .02, .2); if (xs <= 0) return;
    const a = t < 2.501 ? 1 : 0; if (a <= 0) return; // X fica até o corte seco
    const x = SXw(ZA + 540), y = SY(820);
    X.save(); X.globalAlpha = a; bigX(x, y, .74 * lerp(1.35, 1, E.o(xs)), xs, 250, 150); X.restore();
    ring(t, x, y, T.pesado, 120, 230, RED, .5);
  }

  // ---------- 2. PARA! batedeira proibida (ZB) ----------
  function standMixer(x, by, t, spd, stopA) {
    shadow(x - 40, by + 4, 300, 26, .32);
    // tigela de inox
    const bx = x + 60, bby = by - 40, R = 170, H = 190, ky = .28;
    X.save(); X.translate(bx, bby);
    X.fillStyle = '#9aa3ab'; X.beginPath(); X.ellipse(0, -H, R, R * ky, 0, 0, TAU); X.fill();
    const bg = X.createRadialGradient(-40, -H - 20, 10, 0, -H + 10, R); bg.addColorStop(0, '#ffd08a'); bg.addColorStop(.6, '#f39a3c'); bg.addColorStop(1, '#c4621a');
    X.fillStyle = bg; X.beginPath(); X.ellipse(0, -H + 18, R - 18, (R - 18) * ky, 0, 0, TAU); X.fill();
    X.save(); X.beginPath(); X.ellipse(0, -H + 18, R - 18, (R - 18) * ky, 0, 0, TAU); X.clip(); X.strokeStyle = 'rgba(255,240,210,.7)'; X.lineWidth = 4; for (let k = 0; k < 3; k++) { X.beginPath(); X.ellipse(0, -H + 18, 30 + k * 40, (30 + k * 40) * ky, 0, t * spd * 4 + k, t * spd * 4 + k + 2.4); X.stroke(); } X.restore();
    X.restore();
    // batedor girando
    const ph = t * (4 + 26 * spd), bw = 54 * Math.abs(Math.cos(ph));
    X.save(); X.translate(bx, by - 400);
    line([0, 0, 0, 120], 14 + LW * 2, INK); line([0, 0, 0, 120], 14, '#d8dde2');
    X.beginPath(); X.moveTo(0, 110); X.bezierCurveTo(-bw, 120, -bw, 210, 0, 232); X.bezierCurveTo(bw, 210, bw, 120, 0, 110); X.lineWidth = 12 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 12; X.strokeStyle = '#e6eaee'; X.stroke();
    X.restore();
    if (spd > .4) for (let k = 0; k < 3; k++) { const u = (t * 3 + k / 3) % 1; X.save(); X.globalAlpha = (1 - u) * spd; X.beginPath(); X.ellipse(bx, by - 200, 70 + 20 * u, 18, 0, Math.PI * .1 + k, Math.PI * .9 + k); X.lineWidth = 5; X.strokeStyle = '#ffffff'; X.stroke(); X.restore(); }
    X.save(); X.translate(bx, bby);
    const front = frust(R, R * .66, H, ky);
    X.beginPath(); front(); X.fillStyle = metalH(-R, R); X.fill();
    X.save(); X.beginPath(); front(); X.clip(); hatchR(front, -R, -H, 2 * R, H + 60); X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(-R * .45, -H * .5, 18, H * .32, 0, 0, TAU); X.fill(); X.restore();
    X.beginPath(); front(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    X.beginPath(); X.ellipse(0, -H, R, R * ky, 0, 0, TAU); X.lineWidth = 8 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 8; X.strokeStyle = metalH(-R, R); X.stroke();
    X.restore();
    // corpo esmaltado vermelho-tomate? não: creme com faixa verde (paleta da cozinha)
    const shk = stopA > 0 ? 0 : Math.sin(t * 60) * 2 * spd;
    X.save(); X.translate(shk, 0);
    surf(rr(x - 280, by - 46, 470, 46, 20), x - 280, by - 46, 470, 46, CREAM, { specA: .5 });
    surf(() => { X.moveTo(x - 270, by - 40); X.lineTo(x - 270, by - 380); X.quadraticCurveTo(x - 270, by - 430, x - 220, by - 430); X.lineTo(x - 150, by - 430); X.quadraticCurveTo(x - 120, by - 430, x - 125, by - 380); X.lineTo(x - 140, by - 40); X.closePath(); }, x - 270, by - 430, 150, 390, CREAM, { specA: .55 });
    surf(() => { X.moveTo(x - 300, by - 450); X.quadraticCurveTo(x - 300, by - 560, x - 170, by - 560); X.lineTo(x + 120, by - 540); X.quadraticCurveTo(x + 200, by - 520, x + 190, by - 440); X.quadraticCurveTo(x + 180, by - 395, x + 110, by - 395); X.lineTo(x - 250, by - 395); X.quadraticCurveTo(x - 300, by - 400, x - 300, by - 450); X.closePath(); }, x - 300, by - 560, 500, 165, CREAM, { specA: .6 });
    line([x - 290, by - 470, x + 180, by - 460], 12, '#2f6248'); line([x - 290, by - 476, x + 176, by - 466], 3, 'rgba(255,255,255,.5)');
    surf(ell(x - 200, by - 300, 26, 26), x - 226, by - 326, 52, 52, STEEL, { hatch: false, lw: .7 });
    X.save(); X.translate(x - 200, by - 300); X.rotate(-1.2 + 2.2 * spd); line([0, 0, 0, -18], 6, INK); X.restore();
    X.restore();
  }
  function mixerScene(t) {
    if (t < 2.4 || t > 4.7) return;
    const x = ZB + 560, by = 1040;
    const spd = (.55 + .45 * E.io(p(t, T.bater - .1, .3))) * (1 - E.io(p(t, T.batedeira + .05, .45)));
    const stopA = p(t, T.batedeira, .1);
    X.save(); X.translate(x, by); X.scale(.92, .92); X.translate(-x, -by);
    standMixer(x, by, t, spd, stopA);
    X.restore();
    // respingos de massa
    if (spd > .3) for (let k = 0; k < 8; k++) { const u = (t * 1.6 + rnd(k * 3.1)) % 1, a = -Math.PI * (.15 + .7 * rnd(k * 1.7 + Math.floor(t * 1.6 + rnd(k * 3.1)))); const px = x + 60 + Math.cos(a) * 260 * u, py = by - 230 + Math.sin(a) * 200 * u + 260 * u * u; X.save(); X.globalAlpha = (1 - u) * spd; surf(ell(px, py, 9, 7), px - 9, py - 7, 18, 14, BATTER, { hatch: false, rim: false, lw: .4 }); X.restore(); }
    // "tudo": ovo, cenoura e farinha pulam na tigela
    // caem de cima para dentro da tigela, pela frente da cabeça da batedeira (desenhados depois dela)
    const bxC = x + 55, rimY = by - 212;
    // entram à direita da cabeça (fora dela) e caem na parte da frente-direita da tigela
    const items = [[T.tudo - .08, 245, 150, 580, 'egg'], [T.tudo + .04, 215, 125, 600, 'car'], [T.tudo + .16, 270, 170, 590, 'flour']];
    items.forEach(([t0, dx, ex, y0, k], j) => { const u = p(t, t0, .4); if (u <= 0 || u >= 1) return; const dx2 = 1;
      const ux = u * u, uy = u * u; const px = lerp(bxC + dx, bxC + ex, ux), py = lerp(y0, rimY, uy);
      const pop = E.back(cl(u / .18)), sink = 1 - .35 * cl((u - .75) / .25);
      X.save(); X.beginPath(); X.rect(V.x0 - 100, V.y0, V.x1 - V.x0 + 200, rimY + 8 - V.y0); X.clip(); X.translate(px, py); X.rotate(k === 'car' ? .5 - u * .9 : k === 'flour' ? 0 : -u * 2.4); X.scale(pop * sink, pop * sink);
      if (k === 'egg') egg(0, 0, 34, 44, 0); else if (k === 'car') carrot(0, -36, 88, 28, 0, 1, true, t); else { // montinho de farinha caindo (sem pacote), com rastro de pó
        for (let q = 0; q < 9; q++) { const qy = -30 - q * 16 - 40 * rnd(q * 1.3), qx = (rnd(q * 2.7) - .5) * 60, qr = 10 + 10 * rnd(q * 4.1); X.save(); X.globalAlpha = .55 * (1 - q / 9); X.fillStyle = '#fffaf0'; X.beginPath(); X.arc(qx, qy, qr, 0, 7); X.fill(); X.restore(); }
        const M = () => { X.moveTo(-58, 14); X.bezierCurveTo(-50, -18, -24, -46, 0, -48); X.bezierCurveTo(24, -46, 50, -18, 58, 14); X.quadraticCurveTo(0, 26, -58, 14); X.closePath(); };
        surf(M, -58, -48, 116, 70, ['#ffffff', '#f4ecdc', '#cfc2a6'], { hatch: false, lw: .7 });
        for (let q = 0; q < 7; q++) { X.fillStyle = 'rgba(205,190,160,.7)'; X.beginPath(); X.arc((rnd(q * 5.3) - .5) * 70, -10 - 26 * rnd(q * 3.9), 2.5, 0, 7); X.fill(); } }
      X.restore(); });
    for (const [t0] of items) if (t > t0 + .36 && t < t0 + .8) puff(bxC + 100, rimY - 20, p(t, t0 + .36, .45), 6, 90, '255,236,200', t0 * 10);
  }
  function mixerNo(t) {
    const u = p(t, T.batedeira - .04, .22); if (u <= 0) return;
    const a = 1 - p(t, 4.26, .1); if (a <= 0) return;
    const x = SXw(ZB + 470), y = SY(760);
    noSign(x, y, 225, lerp(1.15, 1, E.o(u)) * (1 + .03 * Math.sin(t * 6)), cl(u * 3) * a);
    ring(t, x, y, T.batedeira, 200, 290, RED, .5);
  }

  // ---------- 3. liquidificador (ZC) ----------
  const BLX = ZC + 560, BLB = 1040, JB = BLB - 170, JH = 340, JRt = 175, JRb = 112, JKY = .26;
  function blenderBase(t, on) {
    shadow(BLX, BLB + 4, 230, 24, .34);
    const P = () => { X.moveTo(BLX - 130, JB); X.lineTo(BLX + 130, JB); X.lineTo(BLX + 170, BLB - 10); X.quadraticCurveTo(BLX + 172, BLB, BLX + 160, BLB); X.lineTo(BLX - 160, BLB); X.quadraticCurveTo(BLX - 172, BLB, BLX - 170, BLB - 10); X.closePath(); };
    surf(P, BLX - 170, JB, 340, 170, FOREST, { specA: .5, rimC: 'rgba(200,255,220,.35)' });
    line([BLX - 150, BLB - 40, BLX + 150, BLB - 40], 8, 'rgba(255,255,255,.18)');
    surf(rr(BLX - 70, JB + 50, 140, 56, 20), BLX - 70, JB + 50, 140, 56, CREAM, { hatch: false, specA: .5, lw: .8 });
    for (let k = 0; k < 3; k++) { const lit = on > .5 && k === 2; surf(ell(BLX - 40 + k * 40, JB + 78, 13, 13), BLX - 53 + k * 40, JB + 65, 26, 26, lit ? REDP : STEEL, { hatch: false, lw: .5, specA: .9 }); if (lit) glow(BLX - 40 + k * 40, JB + 78, 40, '255,90,60', .6); }
    surf(rr(BLX - 140, JB - 22, 280, 26, 8), BLX - 140, JB - 22, 280, 26, STEEL, { hatch: false, lw: .8 });
  }
  function jarPath(Rt, Rb, H) { return () => { X.moveTo(-Rb, 0); X.lineTo(-Rt, -H); X.lineTo(Rt, -H); X.lineTo(Rb, 0); X.closePath(); }; }
  function jarContents(t, st) {
    // st: {car, egg, oil, blend, smooth}
    const H = JH, lvlRaw = .08 * st.car + .1 * st.egg + .08 * st.oil;
    const bl = st.blend, cream = st.smooth;
    // massa batida: nível sobe e cor uniformiza
    if (bl > 0) {
      const lvl = lerp(lvlRaw + .1, .56, bl), sy = -H * lvl, Rs = lerp(JRb, JRt, lvl);
      const g = X.createLinearGradient(-Rs, sy, Rs, 0); g.addColorStop(0, mix('#f6c463', '#ffcf86', cream)); g.addColorStop(.5, mix('#f08a2a', '#f7963a', cream)); g.addColorStop(1, '#b9561a');
      X.fillStyle = g; X.fillRect(-JRt, sy, 2 * JRt, -sy + 4);
      if (bl < 1 || cream < 1) for (let k = 0; k < 18; k++) { const u = (t * 2.6 + rnd(k * 1.3)) % 1, rr2 = (1 - cream) * (5 + 6 * rnd(k)); X.fillStyle = k % 3 ? 'rgba(230,100,20,.8)' : 'rgba(255,240,180,.8)'; X.beginPath(); X.arc(Math.sin(u * TAU * 2 + k) * Rs * .8, sy + (-sy) * u, rr2, 0, TAU); X.fill(); }
      // vórtice
      const vo = bl * (1 - p(t, T.liso, .5));
      if (vo > 0) { // vórtice dentro do líquido: funil que gira e afunila até a lâmina
        X.save(); X.globalAlpha = vo;
        X.beginPath(); X.moveTo(-Rs * .55, sy + 4); X.quadraticCurveTo(-Rs * .12, sy + 30, -8, -40); X.lineTo(8, -40); X.quadraticCurveTo(Rs * .12, sy + 30, Rs * .55, sy + 4); X.closePath(); X.fillStyle = 'rgba(150,60,10,.28)'; X.fill();
        for (let k = 0; k < 6; k++) { const f = k / 6, yy = lerp(sy + 14, -50, f), w = Rs * .62 * (1 - f * .85); X.beginPath(); X.ellipse(0, yy, w, 6 + 6 * (1 - f), 0, t * 16 + k * .9, t * 16 + k * .9 + 2.4); X.lineWidth = 5 - 2.5 * f; X.strokeStyle = 'rgba(255,236,200,.85)'; X.stroke(); }
        X.restore(); }
      X.fillStyle = `rgba(255,250,230,${.5 * cream})`; X.beginPath(); X.ellipse(-Rs * .3, sy + 6, Rs * .3, 6, 0, 0, TAU); X.fill();
      line([-Rs + 4, sy, Rs - 4, sy], 4, 'rgba(120,50,10,.5)');
      if (bl > .5) return;
      X.globalAlpha = 1 - bl * 2;
    }
    // ingredientes inteiros no fundo
    if (st.oil > 0) { const oy = -H * (lvlRaw + .02); const og = X.createLinearGradient(0, oy, 0, oy + 40); og.addColorStop(0, 'rgba(255,226,110,.9)'); og.addColorStop(1, 'rgba(230,170,30,.8)'); X.fillStyle = og; X.fillRect(-JRt, oy, 2 * JRt, 50 * st.oil); }
    const CH = [[-40, -36, .3], [36, -40, -.5], [0, -70, 1.1]];
    CH.forEach(([cx, cy, r], k) => { if (st.car > k) chunk(cx, cy + Math.sin(t * 3 + k) * 2 * (bl > 0 ? 3 : 0), .9, r + (bl > 0 ? t * 12 : 0)); });
    const EY = [[-30, -96], [40, -104], [-4, -126]];
    EY.forEach(([cx, cy], k) => { if (st.egg > k) yolk(cx, cy, 20, 1); });
    X.globalAlpha = 1;
  }
  function blenderJar(t, st, shake) {
    X.save(); X.translate(BLX + shake, JB);
    const J = jarPath(JRt, JRb, JH);
    // fundo do copo
    X.fillStyle = 'rgba(210,235,240,.35)'; X.beginPath(); J(); X.fill();
    X.save(); X.beginPath(); J(); X.clip(); jarContents(t, st);
    // lâmina
    // lâmina no fundo do copo, logo acima da base (eixo + 4 pás em perspectiva)
    const ph = t * (st.on > .5 ? 38 : .8), bA = st.blend > .5 ? .45 : 1;
    X.save(); X.globalAlpha *= bA; X.translate(0, -30);
    surf(rr(-12, 0, 24, 26, 4), -12, 0, 24, 26, STEEL, { hatch: false, lw: .6, spec: false });
    const tips = [];
    for (let k = 0; k < 4; k++) { const a = ph + k * Math.PI / 2, cx2 = Math.cos(a), sy2 = Math.sin(a); tips.push([cx2, sy2, k]); }
    tips.sort((a, b) => a[1] - b[1]).forEach(([cx2, sy2, k]) => {
      const L = 74, ex = cx2 * L, ey = sy2 * L * .26 + (k % 2 ? -14 : 6), w = 9 + 5 * Math.abs(sy2);
      X.beginPath(); X.moveTo(0, -w * .5); X.quadraticCurveTo(ex * .6, ey * .6 - w, ex, ey); X.quadraticCurveTo(ex * .6, ey * .6 + w * .6, 0, w * .5); X.closePath();
      const bg = X.createLinearGradient(0, -w, 0, w); bg.addColorStop(0, '#f4f7f9'); bg.addColorStop(1, '#8b949d'); X.fillStyle = bg; X.fill(); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke();
    });
    surf(ell(0, 0, 16, 9), -16, -9, 32, 18, STEEL, { hatch: false, lw: .6, specA: .9 });
    if (st.on > .5) { X.globalAlpha *= .5; X.beginPath(); X.ellipse(0, -2, 78, 22, 0, 0, TAU); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.8)'; X.stroke(); }
    X.restore();
    X.restore();
    // vidro (frente)
    X.beginPath(); J(); X.fillStyle = glassH(-JRt, JRt); X.fill();
    X.lineWidth = 12; X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineCap = 'round'; X.beginPath(); X.moveTo(-JRt * .72, -JH * .86); X.lineTo(-JRb * .72, -40); X.stroke();
    X.lineWidth = 5; X.beginPath(); X.moveTo(JRt * .62, -JH * .8); X.lineTo(JRt * .55, -JH * .5); X.stroke();
    for (let k = 1; k < 5; k++) line([JRb + (JRt - JRb) * k / 5 - 26, -JH * k / 5, JRb + (JRt - JRb) * k / 5 - 8, -JH * k / 5], 3, 'rgba(30,60,80,.55)');
    X.beginPath(); J(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    // alça
    X.beginPath(); X.moveTo(JRt - 10, -JH + 40); X.quadraticCurveTo(JRt + 90, -JH + 60, JRt + 70, -JH * .5); X.quadraticCurveTo(JRt + 60, -100, JRb + 20, -70); X.lineWidth = 26 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 26; X.strokeStyle = 'rgba(205,232,240,.95)'; X.stroke(); X.lineWidth = 6; X.strokeStyle = 'rgba(255,255,255,.9)'; X.stroke();
    // tampa
    const lo = st.lid;
    if (lo >= .98) { X.restore(); return; }
    X.save(); X.globalAlpha *= cl(1 - lo * 1.25); X.translate(0, -50 * lo);
    surf(rr(-JRt - 8, -JH - 26, 2 * JRt + 16, 30, 12), -JRt - 8, -JH - 26, 2 * JRt + 16, 30, FOREST, { hatch: false, specA: .5 });
    surf(rr(-36, -JH - 50, 72, 28, 10), -36, -JH - 50, 72, 28, FOREST, { hatch: false, specA: .6, lw: .8 });
    X.restore();
    X.restore();
  }
  function blenderScene(t) {
    if (t < 4.3 || t > 9.8) return;
    const on = (t > 8.44 && t < T.liso + .2) ? 1 : 0; // só liga com a tampa já fechada
    const shake = on ? Math.sin(t * 70) * 3 : 0;
    const st = {
      car: [0, 1, 2].reduce((s, k) => s + (t > T.cenouras + k * .14 + .3 ? 1 : 0), 0),
      egg: [0, 1, 2].reduce((s, k) => s + (t > T.ovos + k * .14 + .32 ? 1 : 0), 0),
      oil: E.io(p(t, 7.98, .29)), blend: E.io(p(t, 8.44, T.creme + .05 - 8.44)), smooth: E.io(p(t, T.creme - .1, T.liso - T.creme + .2)), on,
      lid: E.io(p(t, T.tres - .3, .3)) * (1 - E.io(p(t, 8.29, .15))) // tampa desce só depois que o fio de óleo termina
    };
    // tábua com cenouras (esquerda)
    const ba = E.back(p(t, T.tres - .1, .35)) * (1 - E.i(p(t, 6.6, .25)));
    if (ba > 0) {
      X.save(); X.translate(ZC + 260, 1020); X.scale(ba * .7, ba * .7);
      shadow(0, 14, 160, 16, .3);
      surf(rr(-150, -28, 300, 40, 14), -150, -28, 300, 40, PINE, { specA: .4 });
      [0, 1, 2].forEach(k => { if (t < T.cenouras + k * .14 - .02) carrot(-90 + k * 70, -40 - k * 6, 120, 36, -1.45 + k * .05, 1, true, t); });
      X.restore();
    }
    blenderBase(t, on);
    // xícara de óleo: vai para cima da boca aberta do copo, inclina e despeja um fio curvo de cima
    const ca = E.back(p(t, T.uma - .05, .32)) * (1 - E.i(p(t, 8.27, .14)));
    const tilt = E.io(p(t, 7.68, .25)), cupS = .6;
    const cupX = lerp(BLX - 270, BLX - 150, E.io(p(t, 7.45, .3))), cupY = 482;
    const ang = lerp(0, 1.45, tilt), ca2 = Math.cos(ang), sa2 = Math.sin(ang);
    const spx = cupX + (72 * ca2 + 80 * sa2) * cupS * ca, spy = cupY + (72 * sa2 - 80 * ca2) * cupS * ca;
    const oilLvlY = JB - JH * (.08 * st.car + .1 * st.egg + .1 * st.oil) - 8;
    const pourU = p(t, 7.95, .1), pourEnd = p(t, 8.2, .07); // despeja de ~7,95 a 8,27
    if (ca > 0 && pourU > 0 && pourEnd < 1) {
      const P = []; for (let k = 0; k <= 14; k++) { const u = k / 14, q = 1 - u, w = Math.sin(t * 9) * 3 * u; P.push(q * q * spx + 2 * q * u * (spx + 64) + u * u * (spx + 50) + w, q * q * spy + 2 * q * u * (spy + 4) + u * u * oilLvlY); }
      const a0 = Math.floor(14 * pourEnd), a1 = Math.ceil(14 * pourU); const seg = P.slice(a0 * 2, a1 * 2 + 2);
      stream(seg, 13, '#f6cf3a', 'rgba(255,255,220,.85)');
    }
    blenderJar(t, st, shake);
    if (ca > 0) measCup(cupX, cupY, ang, cupS * ca, ['#fff2a0', '#f6cf3a', '#c99a10'], lerp(.75, .12, p(t, 7.95, .32)), null, -1);
    if (ca > 0 && pourU > .9 && pourEnd < 1) { const k = Math.floor((t - 8.05) / .1); if (k >= 0) ring(t, spx + 50, oilLvlY, 8.05 + k * .1, 8, 50, 'rgba(255,240,170,.9)', .3); }
    // cenouras voando para dentro
    [0, 1, 2].forEach(k => { const u = p(t, T.cenouras + k * .14 - .02, .34); if (u <= 0 || u >= 1) return; const [px, py] = arcP(E.io(u), ZC + 197 + k * 49, 990, BLX - 20 + k * 20, JB - JH - 20 + 260 * u * u, 260); chunk(px, py, .9, u * 6); });
    // ovos quebrando
    [0, 1, 2].forEach(k => {
      const t0 = T.ovos + k * .14, ap = E.back(p(t, T.tres2 - .06 + k * .06, .3)), cr = p(t, t0, .32);
      if (ap <= 0 || cr >= 1) return;
      const ex = BLX + 200 + k * 54, ey = 610 - k * 10;
      if (cr <= 0) { egg(ex, ey + Math.sin(t * 5 + k) * 4, 34 * ap, 44 * ap, .2 * Math.sin(t * 3 + k)); return; }
      const mx = lerp(ex, BLX + 10, E.io(cl(cr * 2))), my = lerp(ey, JB - JH - 40, E.io(cl(cr * 2)));
      egg(mx, my, 34, 44, -.4, cl(cr * 2 - .6) * 1.2);
      if (cr > .5) yolk(BLX + (k - 1) * 30, lerp(JB - JH - 30, JB - JH + 60, E.i((cr - .5) * 2)), 18, 1);
    });

    // "virar um creme": brilho e faíscas
    if (t > T.liso - .05) for (let k = 0; k < 5; k++) sparkle(BLX - 120 + k * 60, JB - JH * .56 - 30 - (k % 2) * 30, .5 * bump(t, T.liso + k * .06, .6));
  }

  // ---------- 4–5. tigela de cerâmica: mistura na mão + fermento (ZD) ----------
  const BWX = ZD + 540, BWB = 1040, BRt = 300, BRb = 175, BH = 240, BKY = .3, BSY = BWB - BH + 44;
  function bowlBack(t, fill, inner) {
    shadow(BWX, BWB + 6, 278, 30, .32);
    X.save(); X.translate(BWX, BWB);
    const ig = X.createLinearGradient(0, -BH - BRt * BKY, 0, -BH + BRt * BKY); ig.addColorStop(0, '#d9cba8'); ig.addColorStop(1, '#fffaf0');
    X.fillStyle = ig; X.beginPath(); X.ellipse(0, -BH, BRt, BRt * BKY, 0, 0, TAU); X.fill();
    X.restore();
    if (fill > 0) {
      const Rs = (BRt - 24) * lerp(.8, 1, fill), sy = lerp(BWB - 100, BSY, fill);
      X.save(); X.beginPath(); X.ellipse(BWX, sy, Rs, Rs * BKY, 0, 0, TAU); X.clip();
      const g = X.createRadialGradient(BWX - Rs * .35, sy - 30, 10, BWX, sy, Rs); g.addColorStop(0, '#ffd894'); g.addColorStop(.55, '#f8993c'); g.addColorStop(1, '#c9661a');
      X.fillStyle = g; X.fillRect(BWX - Rs, sy - Rs, 2 * Rs, 2 * Rs);
      inner && inner(BWX, sy, Rs);
      X.restore();
      X.beginPath(); X.ellipse(BWX, sy, Rs, Rs * BKY, 0, Math.PI * 1.03, Math.PI * 1.97); X.lineWidth = 3; X.strokeStyle = 'rgba(120,50,10,.45)'; X.stroke();
    }
  }
  function bowlFront() {
    X.save(); X.translate(BWX, BWB);
    const front = frust(BRt, BRb, BH, BKY);
    X.beginPath(); front(); const g = X.createLinearGradient(-BRt, 0, BRt, 0);
    [[0, '#123024'], [.14, '#3f7a5c'], [.3, '#6faa88'], [.46, '#2f6248'], [.75, '#1f4a36'], [1, '#0f251b']].forEach(([u, c]) => g.addColorStop(u, c)); X.fillStyle = g; X.fill();
    X.save(); X.beginPath(); front(); X.clip(); hatchR(front, -BRt, -BH, 2 * BRt, BH + 80);
    X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.ellipse(-BRt * .55, -BH * .55, 18, BH * .3, -.2, 0, TAU); X.fill();
    X.beginPath(); X.ellipse(0, -BH * .48, BRt * .86, BRt * .86 * BKY, 0, 0, Math.PI); X.lineWidth = 14; X.strokeStyle = '#f6ecd4'; X.stroke();
    for (let k = 0; k < 9; k++) { const a = .15 * Math.PI + k / 8 * .7 * Math.PI; X.fillStyle = '#e98a3a'; X.beginPath(); X.arc(Math.cos(a) * BRt * .84, -BH * .48 + Math.sin(a) * BRt * .84 * BKY, 6, 0, TAU); X.fill(); }
    glow(BRt * .7, -BH * .4, 150, '255,200,140', .18);
    X.restore();
    X.beginPath(); front(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.beginPath(); X.ellipse(0, -BH, BRt, BRt * BKY, 0, 0, TAU); X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#f6ecd4'; X.stroke();
    X.beginPath(); X.ellipse(0, -BH, BRt, BRt * BKY, 0, Math.PI * 1.05, Math.PI * 1.45); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.9)'; X.stroke();
    X.restore();
  }
  // ---- copo do liquidificador (vidro, alça, bico) despejando o creme pelo bico ----
  const PJ = { s: .46, x: BWX + 136, y: 593, rest: -10 }, MUSTARD = ['#ffe3a0', '#e2a63a', '#8f5e12'];
  let PJ_T0 = 9.75, PJ_T1 = 10.34;
  const pjAng = t => track(t, [[9.5, -.3], [T.passa, -.3], [T.passa + .26, -1.0], [PJ_T1, -1.55], [PJ_T1 + .16, -.7]])[0];
  const pjSpout = a => { const c = Math.cos(a), sn = Math.sin(a), x = -JRt - 28, y = -JH / 2 - 12; return [x * c - y * sn, x * sn + y * c]; };
  const jarSpoutPath = () => { X.moveTo(-JRb, 0); X.lineTo(-JRt + 4, -JH + 16); X.lineTo(-JRt - 28, -JH - 12); X.lineTo(-JRt + 24, -JH); X.lineTo(JRt, -JH); X.lineTo(JRb, 0); X.closePath(); };
  const pjSurf = fill => lerp(BWB - 100, BSY, fill);
  function pjFill(t) { return E.io(p(t, PJ_T0 + .12, PJ_T1 + .1 - PJ_T0 - .12)); }
  function pourStream(t) { // fio de creme do bico até a superfície (desenhado antes da frente da tigela)
    const head = p(t, PJ_T0, .12), tail = p(t, PJ_T1 - .02, .14); if (head <= 0 || tail >= 1) return;
    const [sx0, sy0] = pjSpout(pjAng(t)), S = [PJ.x + PJ.s * sx0, PJ.y + PJ.s * sy0], G = [BWX + 20, pjSurf(pjFill(t)) - 4];
    const pts = []; const n = 16;
    for (let k = 0; k <= n; k++) { const u = lerp(tail, head, k / n), q = 1 - u; pts.push(q * q * S[0] + 2 * q * u * (S[0] - 34) + u * u * G[0], q * q * S[1] + 2 * q * u * (S[1] + 26) + u * u * G[1]); }
    stream(pts, 22, '#f7963a', 'rgba(255,240,200,.8)');
    if (head >= 1 && tail <= 0) for (let k = 0; k < 5; k++) { const u = (t * 3 + k / 5) % 1, a = Math.PI * (1.1 + .8 * rnd(k * 3.3)); surf(ell(G[0] + Math.cos(a) * 50 * u, G[1] - 40 * Math.sin(Math.PI * u), 6, 5), G[0] - 6, G[1] - 5, 12, 10, BATTER, { hatch: false, rim: false, lw: .35 }); }
    ring(t, G[0], G[1], PJ_T0 + .12, 20, 150, 'rgba(255,240,210,.9)', .5);
    ring(t, G[0], G[1], T.tigela, 30, 200, 'rgba(255,240,210,.9)', .5);
  }
  function pourJar(t) {
    const ex = E.i(p(t, PJ_T1 + .1, .26)); if (ex >= 1) return;
    const a = pjAng(t), s = PJ.s;
    X.save(); X.translate(PJ.x + 900 * ex, PJ.y - 30 * ex); X.scale(s, s); X.rotate(a); X.translate(0, JH / 2);
    const J = jarSpoutPath;
    X.fillStyle = 'rgba(210,235,240,.35)'; X.beginPath(); J(); X.fill();
    if (t < PJ_T1) { // creme: superfície sempre horizontal no mundo; no despejo encosta no bico
      X.save(); X.beginPath(); J(); X.clip(); X.translate(0, -JH / 2); X.rotate(-a);
      const L = Math.max(PJ.rest, pjSpout(a)[1] - 2);
      const g = X.createLinearGradient(0, L, 0, L + 300); g.addColorStop(0, '#ffcf86'); g.addColorStop(.4, '#f7963a'); g.addColorStop(1, '#c9661a'); X.fillStyle = g; X.fillRect(-500, L, 1000, 600);
      X.fillStyle = 'rgba(255,245,220,.7)'; X.fillRect(-500, L, 1000, 6); X.restore();
    }
    X.beginPath(); J(); X.fillStyle = glassH(-JRt, JRt); X.fill();
    X.lineWidth = 12; X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineCap = 'round'; X.beginPath(); X.moveTo(-JRt * .72, -JH * .86); X.lineTo(-JRb * .72, -40); X.stroke();
    for (let k = 1; k < 5; k++) line([JRb + (JRt - JRb) * k / 5 - 26, -JH * k / 5, JRb + (JRt - JRb) * k / 5 - 8, -JH * k / 5], 3, 'rgba(30,60,80,.55)');
    X.beginPath(); J(); X.lineWidth = LW / s; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.beginPath(); X.moveTo(JRt - 10, -JH + 40); X.quadraticCurveTo(JRt + 90, -JH + 60, JRt + 70, -JH * .5); X.quadraticCurveTo(JRt + 60, -100, JRb + 20, -70); X.lineWidth = 26 + LW * 2 / s; X.strokeStyle = INK; X.stroke(); X.lineWidth = 26; X.strokeStyle = 'rgba(205,232,240,.95)'; X.stroke(); X.lineWidth = 6; X.strokeStyle = 'rgba(255,255,255,.9)'; X.stroke();
    surf(rr(-JRb - 6, -14, 2 * JRb + 12, 18, 6), -JRb - 6, -14, 2 * JRb + 12, 18, FOREST, { hatch: false, spec: false, lw: 1 / s });
    X.restore();
  }
  // ---- mão com fouet: antebraço e mão numa pele só, manga com punho, dedos fechados no cabo ----
  function whiskHand2(hx, hy, tilt, t) {
    X.save(); X.translate(hx, hy); X.rotate(tilt);
    X.save(); X.lineCap = 'round';
    for (let k = 0; k < 5; k++) { const w = 70 * Math.cos((k / 4 - .5) * 2.4 + Math.sin(t * 8) * .1); X.beginPath(); X.moveTo(0, -150); X.bezierCurveTo(w * 1.1, -110, w * 1.25, 30, 0, 50); X.lineWidth = 7 + LW * 1.4; X.strokeStyle = INK; X.stroke(); X.lineWidth = 7; X.strokeStyle = '#dfe5ea'; X.stroke(); }
    X.restore();
    surf(rr(-17, -340, 34, 200, 16), -17, -340, 34, 200, PINE, { hatch: false, specA: .6 });
    surf(rr(-20, -160, 40, 24, 8), -20, -160, 40, 24, STEEL, { hatch: false, lw: .7 });
    // manga (tricô mostarda) que continua para fora do quadro
    const slv = () => { X.moveTo(-292, -334); X.lineTo(-1500, -352); X.lineTo(-1500, -168); X.lineTo(-292, -180); X.quadraticCurveTo(-270, -257, -292, -334); X.closePath(); };
    surf(slv, -1500, -352, 1210, 184, MUSTARD, { specA: .2 });
    X.save(); X.beginPath(); slv(); X.clip(); for (let k = 0; k < 40; k++) line([-330 - k * 30, -350, -330 - k * 30, -170], 3, 'rgba(120,70,10,.22)'); X.restore();
    // pele: antebraço + dorso da mão num contorno único (sem tubo brilhante)
    const arm = () => {
      X.moveTo(-300, -314); X.bezierCurveTo(-220, -314, -140, -304, -92, -300);
      X.bezierCurveTo(-66, -322, -30, -334, -8, -320); X.quadraticCurveTo(8, -302, 6, -262); X.lineTo(4, -214);
      X.quadraticCurveTo(-6, -198, -40, -198); X.bezierCurveTo(-66, -200, -90, -208, -104, -214);
      X.bezierCurveTo(-170, -208, -240, -200, -300, -198); X.closePath();
    };
    X.beginPath(); arm(); const sg = X.createLinearGradient(0, -330, 0, -196); sg.addColorStop(0, '#f8cdb0'); sg.addColorStop(.55, '#e9a888'); sg.addColorStop(1, '#c47a56'); X.fillStyle = sg; X.fill();
    X.save(); X.beginPath(); arm(); X.clip();
    X.fillStyle = 'rgba(150,70,40,.18)'; X.beginPath(); X.ellipse(-150, -196, 200, 34, 0, 0, TAU); X.fill();
    X.fillStyle = 'rgba(255,236,222,.35)'; X.beginPath(); X.ellipse(-170, -300, 150, 9, -.02, 0, TAU); X.fill();
    line([-96, -292, -86, -268], 3, 'rgba(150,70,40,.35)'); // osso do pulso
    for (let k = 0; k < 3; k++) line([-62 + k * 8, -312 + k * 2, -44 + k * 10, -306 + k * 3], 2.5, 'rgba(150,70,40,.25)'); // tendões no dorso
    X.restore();
    X.beginPath(); arm(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    // punho da manga (ribana creme) sobre o começo do antebraço
    const cuff = rr(-318, -338, 46, 162, 16); surf(cuff, -318, -338, 46, 162, CREAM, { hatch: false, specA: .4 });
    for (let k = 0; k < 4; k++) line([-308 + k * 10, -330, -308 + k * 10, -184], 2.5, 'rgba(120,100,60,.35)');
    // quatro dedos fechados passando na frente do cabo
    for (let k = 0; k < 4; k++) {
      const y0 = -308 + k * 25.5, w = 58 - k * 4, h = 25.5, x0 = -24;
      const fg = X.createLinearGradient(0, y0, 0, y0 + h); fg.addColorStop(0, '#f6c6a6'); fg.addColorStop(1, '#d48d6a');
      X.beginPath(); X.roundRect(x0, y0, w, h, h / 2); X.fillStyle = fg; X.fill(); X.lineWidth = LW * .85; X.strokeStyle = INK; X.stroke();
      line([x0 + w * .55, y0 + 6, x0 + w * .55 + 3, y0 + h - 6], 2.2, 'rgba(140,60,30,.45)'); // dobra do dedo
      X.fillStyle = 'rgba(255,240,228,.5)'; X.beginPath(); X.ellipse(x0 + w * .35, y0 + 7, w * .18, 3, 0, 0, TAU); X.fill();
    }
    // polegar dobrado por cima do indicador, com unha
    X.save(); X.translate(-30, -312); X.rotate(.32);
    X.beginPath(); X.roundRect(-34, -13, 74, 27, 13); const tg = X.createLinearGradient(0, -13, 0, 14); tg.addColorStop(0, '#f8cfb2'); tg.addColorStop(1, '#dc9878'); X.fillStyle = tg; X.fill(); X.lineWidth = LW * .9; X.strokeStyle = INK; X.stroke();
    surf(rr(20, -9, 17, 14, 6), 20, -9, 17, 14, ['#fff4f0', '#f6cfc4', '#c98f80'], { hatch: false, rim: false, lw: .45, specA: .9 });
    X.restore();
    X.restore();
  }
  function bowlScene(t) {
    if (t < 9.4 || t > 17.5) return;
    const fill = t < PJ_T0 ? 0 : pjFill(t);
    const mixAmt = cl((t - T.mistura) / 3);
    const sumir = 1 - E.io(p(t, T.so, T.sumir - T.so + .1));
    const ferm = p(t, T.fermento + .15, 1.2);
    const mixing = t > T.mistura && t < 14.2;
    bowlBack(t, fill, (cx, sy, Rs) => {
      X.strokeStyle = 'rgba(255,236,200,.65)'; X.lineWidth = 5;
      for (let k = 0; k < 4; k++) { X.beginPath(); X.ellipse(cx, sy, 40 + k * 60, (40 + k * 60) * BKY, 0, t * (mixing ? 3 : .3) + k, t * (mixing ? 3 : .3) + k + 2); X.stroke(); }
      const su = p(t, T.xicaras + .1, 1.0);
      for (let k = 0; k < 40; k++) { if (rnd(k * 3.3) > su) continue; const a = rnd(k * 1.7) * TAU, r = Math.sqrt(rnd(k * 2.9)) * Rs * .5; X.fillStyle = `rgba(255,255,255,${.95 * (1 - mixAmt * .7)})`; X.fillRect(cx - 40 + Math.cos(a + t * .3 * (t < 14.2 ? 1 : 0)) * r, sy + Math.sin(a) * r * BKY, 5, 5); }
      const fl = p(t, T.duas2 + .1, T.farinha - T.duas2 + .2) * sumir;
      for (let k = 0; k < 5; k++) { if (fl <= k / 6) continue; const a = k * 1.3 + .4, r = Rs * (.2 + .12 * k); const fx = cx + 30 + Math.cos(a) * r, fy = sy + Math.sin(a) * r * BKY; X.save(); X.globalAlpha = sumir; surf(ell(fx, fy, 46 - k * 3, 18), fx - 46, fy - 18, 92, 36, ['#ffffff', '#f6f1e6', '#d6ccb6'], { hatch: false, rim: false, lw: .5, specA: .6 }); X.restore(); }
      if (ferm > 0) for (let k = 0; k < 30; k++) { X.fillStyle = `rgba(255,255,255,${.85 * ferm * (1 - p(t, 16.9, .4))})`; X.beginPath(); X.arc(cx - 20 + (rnd(k * 4.1) - .5) * 120, sy + (rnd(k * 2.3) - .5) * 40, 3, 0, TAU); X.fill(); }
      X.fillStyle = 'rgba(255,248,225,.55)'; X.beginPath(); X.ellipse(cx - Rs * .35, sy - Rs * BKY * .4, Rs * .25, Rs * BKY * .14, -.1, 0, TAU); X.fill();
    });
    // "delicadamente": seta tracejada curva por cima da massa, seguindo a espátula
    const fold = p(t, T.delicadamente - .2, 1.05), ER = 172, ERy = 84, ECY = BSY - 64;
    const fa = lerp(3.0, .2, E.io(fold));
    const da = E.o(p(t, T.delicadamente - .12, .25));
    if (da > 0 && t < 17.3 && fold > 0) {
      const a0 = 3.0, a1 = fa + .36; if (a1 < a0 - .05) {
        const pts = []; for (let k = 0; k <= 30; k++) { const a = lerp(a0, a1, k / 30); pts.push(BWX + Math.cos(a) * ER, ECY + Math.sin(a) * ERy); }
        X.save(); X.globalAlpha *= da; X.setLineDash([20, 14]); X.lineDashOffset = -t * 18; line(pts, 13, INK); line(pts, 7, '#ffffff'); X.setLineDash([]);
        const ex = BWX + Math.cos(a1) * ER, ey = ECY + Math.sin(a1) * ERy, dx = Math.sin(a1) * ER, dy = -Math.cos(a1) * ERy, dl = Math.hypot(dx, dy) || 1;
        X.translate(ex, ey); X.rotate(Math.atan2(dy / dl, dx / dl)); X.beginPath(); X.moveTo(26, 0); X.lineTo(-8, -17); X.lineTo(-2, 0); X.lineTo(-8, 17); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); X.lineWidth = 3.5; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
        X.restore();
      }
    }
    // espátula verde dobrando a massa (ponta dentro da massa)
    const spA = E.back(p(t, T.delicadamente - .1, .2));
    if (spA > 0) {
      const sx = BWX + Math.cos(fa) * ER, sy = ECY + Math.sin(fa) * ERy;
      X.save(); X.beginPath(); X.rect(V.x0 - 100, V.y0, V.x1 - V.x0 + 200, sy - 6 - V.y0); X.clip();
      X.translate(sx, sy); X.rotate(.55 - .12 * Math.sin(fa)); X.scale(spA * .85, spA * .85);
      surf(rr(-10, -214, 20, 124, 10), -10, -214, 20, 124, PINE, { hatch: false, specA: .6 });
      surf(() => { X.moveTo(-38, -100); X.lineTo(38, -100); X.quadraticCurveTo(46, -10, 0, 4); X.quadraticCurveTo(-46, -10, -38, -100); X.closePath(); }, -46, -100, 92, 104, GREEN, { hatch: false, specA: .7 });
      X.restore();
      surf(ell(sx, sy - 2, 46, 12), sx - 46, sy - 14, 92, 24, BATTER, { hatch: false, rim: false, lw: .5, specA: .5 });
    }
    // fio de creme (antes da frente da tigela: entra na tigela por trás da borda)
    if (t < PJ_T1 + .3) pourStream(t);
    // mão com fouet: entra e sai deslizando pela esquerda (~0,3 s), fouet sempre preso na mão
    const HIN0 = 10.6, HOUT0 = 14.2333;
    const hin = E.o(p(t, HIN0, .3)), hout = E.i(p(t, HOUT0, .3));
    if (t > HIN0 && hout < 1) {
      const ph = (t - T.mistura) * 7.5, amp = cl((t - 10.86) / .3) * (1 - cl((t - 14.08) / .15));
      const off = -(1 - hin) * 620 - hout * 620, lift = -25 * (1 - hin);
      const hx = BWX - 50 + Math.cos(ph) * 75 * amp + off, hy = BSY + 6 + Math.sin(ph) * 18 * amp + lift;
      X.save(); X.beginPath(); X.rect(V.x0 - 200, V.y0 - 200, V.x1 - V.x0 + 400, BSY - V.y0 + 200 + 20); X.clip();
      whiskHand2(hx, hy, -.12 + Math.cos(ph) * .07 * amp, t);
      X.restore();
      if (amp > .5) for (let k = 0; k < 4; k++) { const u = (t * 3 + k / 4) % 1; surf(ell(hx + Math.cos(k * 1.7) * 80 * u, BSY - 20 - 60 * Math.sin(u * Math.PI), 7, 6), hx - 7, BSY - 30, 14, 12, BATTER, { hatch: false, rim: false, lw: .35 }); }
    }
    bowlFront();
    if (t < PJ_T1 + .4) pourJar(t);
    // açúcar e farinha
    const cupX = BWX + 260, cupY = 590;
    const sa = E.back(p(t, T.duas - .1, .3)) * (1 - E.i(p(t, 12.52, .16)));
    if (sa > 0) {
      const tl = E.io(p(t, T.xicaras - .12, .18)) * (1 - E.io(p(t, T.xicaras + .3, .14))) + E.io(p(t, T.acucar - .12, .16)) * (1 - E.io(p(t, T.acucar + .2, .14)));
      const n = t > T.acucar - .02 ? '2' : '1';
      const sp = measCup(cupX, cupY, lerp(0, -1.7, tl), .95 * sa, ['#ffffff', '#f3f1ea', '#c9c3b4'], .7 - .25 * tl, [n, 1 + .25 * bump(t, n === '2' ? T.acucar : T.xicaras, .3)]);
      if (sp && tl > .6) { for (let k = 0; k < 26; k++) { const u = (t * 2.5 + rnd(k * 1.3)) % 1; X.fillStyle = 'rgba(255,255,255,.95)'; X.fillRect(lerp(sp[0], BWX + 40, u) + (rnd(k * 2.1) - .5) * 30 * u, lerp(sp[1], BSY, u), 6, 6); X.strokeStyle = 'rgba(30,22,18,.35)'; X.lineWidth = 1; X.strokeRect(lerp(sp[0], BWX + 40, u) + (rnd(k * 2.1) - .5) * 30 * u, lerp(sp[1], BSY, u), 6, 6); } }
    }
    const fa2 = E.back(p(t, T.duas2 - .12, .3)) * (1 - E.i(p(t, 13.82, .16)));
    if (fa2 > 0) {
      const tl = E.io(p(t, T.duas2 + .02, .14)) * (1 - E.io(p(t, T.duas2 + .26, .12))) + E.io(p(t, T.meia - .1, .12)) * (1 - E.io(p(t, T.meia + .14, .1))) + E.io(p(t, T.farinha - .1, .14)) * (1 - E.io(p(t, T.farinha + .26, .14)));
      const n = t > T.meia - .02 ? '2½' : t > T.duas2 + .1 ? '2' : '1';
      const sp = measCup(cupX, cupY, lerp(0, -1.7, cl(tl)), .95 * fa2, ['#fffdf6', '#f4eee0', '#cfc4ac'], .7 - .25 * tl, [n, 1 + .25 * bump(t, T.meia, .3) + .2 * bump(t, T.duas2, .3)]);
      if (sp && tl > .6) for (let k = 0; k < 18; k++) { const u = (t * 2.2 + rnd(k * 1.9)) % 1; X.fillStyle = 'rgba(255,253,245,.95)'; X.beginPath(); X.arc(lerp(sp[0], BWX + 60, u) + (rnd(k) - .5) * 40 * u, lerp(sp[1], BSY, u), 7 + 5 * u, 0, TAU); X.fill(); }
      puff(BWX + 60, BSY - 40, p(t, T.farinha, .7), 9, 260, '255,253,245', 7);
    }
    // fermento (close): lata à direita, em cima da borda de trás; colher enche e salpica
    const la = E.back(p(t, 14.58, .34)) * (1 - E.i(p(t, 16.55, .2)));
    if (la > 0) {
      const lx = BWX + 215, ly = 722;
      X.save(); X.translate(lx, ly); X.scale(la * .8, la * .8);
      shadow(0, 70, 90, 12, .3);
      surf(rr(-70, -70, 140, 140, 18), -70, -70, 140, 140, ['#fff1ef', '#e8483f', '#8e1d16'], { specA: .6 });
      surf(rr(-60, -30, 120, 62, 10), -60, -30, 120, 62, CREAM, { hatch: false, spec: false, lw: .7 });
      txt('FERMENTO', 0, 2, 22, { fill: '#8e1d16', maxW: 108 });
      surf(ell(0, -70, 70, 18), -70, -88, 140, 36, STEEL, { hatch: false, lw: .7 });
      X.fillStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.ellipse(0, -72, 56, 12, 0, 0, TAU); X.fill();
      X.restore();
    }
    const sIn = E.back(p(t, T.uma2 - .12, .3)) * (1 - E.i(p(t, 16.1, .12))); // sai deslizando antes da espátula (16,24)
    if (sIn > 0) {
      const [sx, sy] = track(t, [[T.uma2 - .12, BWX + 200, 712], [T.colher - .06, BWX + 215, 684], [T.colher + .14, BWX + 215, 688], [T.de3 + .02, BWX + 120, 712], [T.fermento + .1, BWX + 40, 730], [16.02, BWX + 30, 734], [16.22, BWX + 440, 700]]);
      const tip = E.io(p(t, T.fermento - .08, .3));
      const fill2 = cl(p(t, T.colher - .05, .2)) * (1 - p(t, T.fermento + .1, 1.0));
      spoon(sx, sy, Math.PI + lerp(-.05, -.9, tip), .8 * sIn, fill2);
      if (tip > .5 && t < 16.08) for (let k = 0; k < 16; k++) { const u = ((t * .7 + rnd(k * 2.7)) % 1); X.fillStyle = `rgba(255,255,255,${.9 * (1 - u * .4)})`; X.beginPath(); X.arc(sx - 30 + (rnd(k * 1.9) - .5) * 50 + Math.sin(t * 3 + k) * 12, lerp(sy + 10, BSY - 6, u), 4, 0, TAU); X.fill(); }
    }
    const ck = E.back(p(t, T.sumir - .04, .3)) * (t < 14.561 ? 1 : 0);
    if (ck > 0) { check(BWX + 250, 620, .55 * ck, p(t, T.sumir, .3)); ring(t, BWX + 250, 620, T.sumir, 60, 140, '#2fae6a', .5); }
  }
  function slowArrow(t) {
    const da = E.o(p(t, T.delicadamente - .05, .4)) * (1 - p(t, 17.1, .12)); if (da <= 0) return;
    const x0 = SXw(BWX - 260), y0 = SY(560);
    X.save(); X.globalAlpha *= da; X.setLineDash([16, 14]); X.lineDashOffset = -t * 14;
    const pts = []; const L = E.io(p(t, T.delicadamente - .05, .8));
    for (let k = 0; k <= 20 * L; k++) { const a = Math.PI * (1.15 + .7 * k / 20); pts.push(x0 + 160 + Math.cos(a) * 150, y0 + 120 + Math.sin(a) * 70); }
    if (pts.length >= 4) { line(pts, 20, INK); line(pts, 11, '#ffffff'); }
    X.setLineDash([]); X.restore();
  }

  // ---------- 6. forno (ZF) ----------
  const OVX = ZF + 440, OVW = 440, OVT = 500, OVB = 1040;
  function ovenCake(cx, cy, w, t) {
    // forma redonda com massa crescendo dentro do forno
    const rise = E.io(p(t, 17.4, 4.0)), brown = p(t, 17.6, 4.0);
    const fw = w * .78, fh = 70;
    X.save(); X.translate(cx, cy);
    surf(rr(-fw / 2, -fh, fw, fh, 10), -fw / 2, -fh, fw, fh, STEEL, { hatch: false, specA: .6, lw: .8 });
    const top = -fh - 10 - 60 * rise;
    X.beginPath(); X.moveTo(-fw / 2 + 6, -fh + 4); X.bezierCurveTo(-fw / 2 + 6, top, fw / 2 - 6, top, fw / 2 - 6, -fh + 4); X.closePath();
    const g = X.createLinearGradient(0, top, 0, -fh); g.addColorStop(0, mix('#ffc272', '#d7882e', brown)); g.addColorStop(1, mix('#f08a2a', '#b8641e', brown)); X.fillStyle = g; X.fill(); X.lineWidth = LW * .8; X.strokeStyle = INK; X.stroke();
    line([-fw * .2, top + 22, fw * .1, top + 18], 3, 'rgba(120,60,15,.5)');
    X.restore();
  }
  function oven(t, dx = 0) {
    const x0 = OVX - OVW / 2 + dx, x1 = OVX + OVW / 2 + dx;
    shadow(OVX + dx, OVB + 4, OVW * .62, 22, .34);
    // corpo esmaltado creme
    surf(rr(x0, OVT, OVW, OVB - OVT - 20, 22), x0, OVT, OVW, OVB - OVT - 20, CREAM, { specA: .45 });
    // painel de botões
    surf(rr(x0 + 16, OVT + 14, OVW - 32, 62, 12), x0 + 16, OVT + 14, OVW - 32, 62, FOREST, { hatch: false, specA: .4, lw: .8 });
    for (let k = 0; k < 4; k++) { const kx = x0 + 70 + k * ((OVW - 140) / 3); surf(ell(kx, OVT + 45, 20, 20), kx - 20, OVT + 25, 40, 40, CREAM, { hatch: false, lw: .7, specA: .8 }); X.save(); X.translate(kx, OVT + 45); X.rotate(k === 0 ? lerp(-2.2, .9, E.o(p(t, T.forno - .1, .4))) : .4 * k); line([0, 0, 0, -14], 5, INK); X.restore(); }
    // porta
    const dy0 = OVT + 100, dy1 = OVB - 60;
    surf(rr(x0 + 20, dy0, OVW - 40, dy1 - dy0, 16), x0 + 20, dy0, OVW - 40, dy1 - dy0, CREAM, { hatch: false, specA: .35, lw: .9 });
    const wx0 = x0 + 60, wx1 = x1 - 60, wy0 = dy0 + 70, wy1 = dy1 - 40;
    X.save(); X.beginPath(); X.roundRect(wx0, wy0, wx1 - wx0, wy1 - wy0, 18); X.clip();
    const on = E.o(p(t, T.forno - .05, .5));
    const ig = X.createLinearGradient(0, wy0, 0, wy1); ig.addColorStop(0, mix('#2a2420', '#7a3e18', on)); ig.addColorStop(1, mix('#14100e', '#3a1a08', on)); X.fillStyle = ig; X.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
    glow((wx0 + wx1) / 2, wy1 - 40, 260, '255,150,50', .55 * on * (.85 + .15 * Math.sin(t * 5)));
    line([wx0, wy0 + 30, wx1, wy0 + 30], 4, `rgba(255,${Math.round(90 + 60 * on)},40,${.3 + .6 * on})`);
    line([wx0, wy1 - 26, wx1, wy1 - 26], 3, 'rgba(160,160,160,.7)');
    ovenCake((wx0 + wx1) / 2, wy1 - 28, wx1 - wx0, t);
    X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.moveTo(wx0, wy0); X.lineTo(wx0 + 90, wy0); X.lineTo(wx0 + 20, wy1); X.lineTo(wx0 - 70, wy1); X.closePath(); X.fill();
    X.restore();
    X.beginPath(); X.roundRect(wx0, wy0, wx1 - wx0, wy1 - wy0, 18); X.lineWidth = 10 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 10; X.strokeStyle = metalH(wx0, wx1); X.stroke();
    // puxador
    surf(rr(x0 + 70, dy0 + 22, OVW - 140, 22, 11), x0 + 70, dy0 + 22, OVW - 140, 22, CREAM, { hatch: false, spec: false, rim: false, lw: 0 });
    X.beginPath(); X.roundRect(x0 + 60, dy0 + 20, OVW - 120, 22, 11); X.fillStyle = metalH(x0 + 60, x1 - 60); X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    // pés
    for (const fx of [x0 + 40, x1 - 70]) surf(rr(fx, OVB - 22, 30, 22, 6), fx, OVB - 22, 30, 22, ['#5a6068', '#24282d', '#0a0b0d'], { hatch: false, spec: false, lw: .6 });
    // calor saindo
  }
  function gauge(x, y, r, v, t, hot) {
    X.save(); X.translate(x, y);
    shadow(0, r + 16, r * .9, 12, .3);
    surf(ell(0, 0, r, r), -r, -r, 2 * r, 2 * r, STEEL, { specA: .6 });
    surf(ell(0, 0, r * .84, r * .84), -r * .84, -r * .84, r * 1.68, r * 1.68, CREAM, { hatch: false, rim: false, lw: .7, specA: .3 });
    const a0 = Math.PI * .75, span = Math.PI * 1.5, vmax = 250;
    X.beginPath(); X.arc(0, 0, r * .7, a0 + span * 160 / 250, a0 + span * 200 / 250); X.lineWidth = r * .1; X.strokeStyle = 'rgba(229,57,53,.55)'; X.stroke();
    for (let k = 0; k <= 25; k++) { const a = a0 + span * k / 25; line([Math.cos(a) * r * .66, Math.sin(a) * r * .66, Math.cos(a) * r * (k % 5 ? .74 : .78), Math.sin(a) * r * (k % 5 ? .74 : .78)], k % 5 ? 2 : 4, INK); }
    for (const n of [0, 100, 200]) { const a = a0 + span * n / vmax; txt(String(n), Math.cos(a) * r * .5, Math.sin(a) * r * .5, r * .13, { fill: '#2f6248' }); }
    const a = a0 + span * cl(v / vmax) + Math.sin(t * 30) * .006 * (v > 1 ? 1 : 0);
    line([-Math.cos(a) * r * .12, -Math.sin(a) * r * .12, Math.cos(a) * r * .72, Math.sin(a) * r * .72], 7, RED);
    surf(ell(0, 0, r * .08, r * .08), -r * .08, -r * .08, r * .16, r * .16, REDP, { hatch: false, lw: .5 });
    surf(rr(-r * .42, r * .3, r * .84, r * .3, 10), -r * .42, r * .3, r * .84, r * .3, ['#3a4440', '#1e2624', '#0a0f0e'], { hatch: false, spec: false, lw: .6 });
    txt(`${Math.round(v)}°C`, 0, r * .46, r * .2, { fill: hot ? '#ffb347' : '#cfe9d6', w: 800 });
    if (hot) glow(0, r * .46, r * .5, '255,170,60', .3);
    X.restore();
  }
  function kTimer(x, y, r, v, t, ok) {
    X.save(); X.translate(x, y); X.rotate(Math.sin(t * 1.4) * .02);
    shadow(0, r + 10, r * .9, 12, .32);
    surf(rr(-14, -r - 30, 28, 30, 8), -14, -r - 30, 28, 30, FOREST, { hatch: false, lw: .6 });
    surf(ell(0, 0, r, r), -r, -r, 2 * r, 2 * r, FOREST, { specA: .55 });
    surf(ell(0, 0, r * .8, r * .8), -r * .8, -r * .8, r * 1.6, r * 1.6, CREAM, { hatch: false, rim: false, lw: .7, specA: .3 });
    const pr = cl(v / 60);
    if (pr > 0) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r * .76, -Math.PI / 2, -Math.PI / 2 + TAU * pr); X.closePath(); X.fillStyle = 'rgba(245,134,31,.35)'; X.fill(); }
    for (let k = 0; k < 12; k++) { const a = -Math.PI / 2 + k / 12 * TAU; line([Math.cos(a) * r * .66, Math.sin(a) * r * .66, Math.cos(a) * r * .76, Math.sin(a) * r * .76], k % 3 ? 2.5 : 5, INK); }
    const ha = -Math.PI / 2 + TAU * pr; line([0, 0, Math.cos(ha) * r * .7, Math.sin(ha) * r * .7], 6, '#b4500a');
    txt(String(Math.round(v)), 0, -r * .1, r * .55, { fill: ok ? '#b4500a' : INK, sw: 8, stroke: '#ffffff' });
    txt('MIN', 0, r * .38, r * .2, { fill: '#2f6248' });
    X.restore();
  }
  function ovenScene(t) {
    if (t < 17.1 || t > 20.1) return;
    oven(t);
    // termômetro e timer
    const gv = 180 * E.o(p(t, T.cento - .2, T.oitenta - T.cento + .2));
    const ga = E.back(p(t, T.forno - .05, .32));
    X.save(); X.translate(ZF + 748, 612); X.scale(ga * (1 + .06 * bump(t, T.oitenta - .02, .3)), ga * (1 + .06 * bump(t, T.oitenta - .02, .3))); gauge(0, 0, 100, gv, t, gv > 170); X.restore();
    if (t > T.oitenta) { ring(t, ZF + 748, 612, T.oitenta, 90, 132, '#ffb347', .5); rays(SXw(ZF + 748), SY(612), 90, 150, 12, t * .6, .3 * (1 - p(t, T.oitenta + .4, .4))); }
    const tv = 40 * E.o(p(t, T.quarenta - .02, .24)); // conta só a partir de "quarenta"
    const ta = E.back(p(t, T.por2 - .25, .3));
    if (ta > 0) { X.save(); X.translate(ZF + 738, 930); X.scale(ta * (1 + .06 * bump(t, T.quarenta - .02, .3)), ta * (1 + .06 * bump(t, T.quarenta - .02, .3))); kTimer(0, 0, 78, tv, t, tv > 39); X.restore(); if (t > T.quarenta) ring(t, ZF + 738, 930, T.quarenta, 70, 108, '#f5861f', .5); }
  }
  // ---------- 7. porta do forno com cadeado (ZG) ----------
  function doorScene(t) {
    if (t < 19.7 || t > 22.0) return;
    const X0 = ZG + 150, X1 = ZG + 930, Y0 = 520, Y1 = 1185;
    const rat = Math.sin(t * 60) * 7 * bump(t, T.abre, .4);
    shadow(ZG + 540, Y1 + 8, 420, 22, .34);
    X.save(); X.translate(rat * .3, 0);
    surf(rr(X0, Y0, X1 - X0, Y1 - Y0, 30), X0, Y0, X1 - X0, Y1 - Y0, CREAM, { specA: .4 });
    const wx0 = X0 + 80, wx1 = X1 - 80, wy0 = Y0 + 130, wy1 = Y0 + 490;
    X.save(); X.beginPath(); X.roundRect(wx0, wy0, wx1 - wx0, wy1 - wy0, 24); X.clip();
    const ig = X.createLinearGradient(0, wy0, 0, wy1); ig.addColorStop(0, '#7a3e18'); ig.addColorStop(1, '#3a1a08'); X.fillStyle = ig; X.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
    glow((wx0 + wx1) / 2, wy1 - 60, 380, '255,150,50', .6 * (.85 + .15 * Math.sin(t * 5)));
    line([wx0, wy0 + 40, wx1, wy0 + 40], 6, 'rgba(255,120,40,.85)');
    line([wx0, wy1 - 40, wx1, wy1 - 40], 4, 'rgba(170,170,170,.7)');
    ovenCake((wx0 + wx1) / 2, wy1 - 42, (wx1 - wx0) * .8, t + .5);
    X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.moveTo(wx0, wy0); X.lineTo(wx0 + 140, wy0); X.lineTo(wx0 + 30, wy1); X.lineTo(wx0 - 110, wy1); X.closePath(); X.fill();
    X.restore();
    X.beginPath(); X.roundRect(wx0, wy0, wx1 - wx0, wy1 - wy0, 24); X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = metalH(wx0, wx1); X.stroke();
    // puxador
    for (const mx of [X0 + 110, X1 - 130]) surf(rr(mx, Y0 + 40, 20, 50, 6), mx, Y0 + 40, 20, 50, STEEL, { hatch: false, lw: .7 });
    X.save(); X.translate(rat, 0); X.beginPath(); X.roundRect(X0 + 80, Y0 + 30, X1 - X0 - 160, 30, 15); X.fillStyle = metalH(X0 + 80, X1 - 80); X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke(); X.restore();
    X.restore();
    // corrente + cadeado
    const ld = p(t, T.nao - .2, .2), cx = ZG + 540;
    if (ld > 0) {
      const ly = lerp(Y0 - 60, Y0 + 130, E.i(ld)) + (ld >= 1 ? 6 * Math.exp(-(t - T.nao) * 8) * Math.sin((t - T.nao) * 40) : 0) + rat * .4;
      const chainA = E.o(p(t, T.nao - .05, .2));
      for (let k = 0; k < 9; k++) { const u = k / 8; if (u > chainA) continue; const lx = lerp(X0 + 150, cx - 20, u), lyy = lerp(Y0 + 46, ly - 50, u) + Math.sin(u * Math.PI) * 18; X.save(); X.translate(lx + rat, lyy); X.rotate(k % 2 ? .5 : -.4); X.beginPath(); X.ellipse(0, 0, 17, 10, 0, 0, TAU); X.lineWidth = 8 + LW * 1.4; X.strokeStyle = INK; X.stroke(); X.lineWidth = 8; X.strokeStyle = '#c9d0d6'; X.stroke(); X.restore(); }
      for (let k = 0; k < 9; k++) { const u = k / 8; if (u > chainA) continue; const lx = lerp(X1 - 150, cx + 20, u), lyy = lerp(Y0 + 46, ly - 50, u) + Math.sin(u * Math.PI) * 18; X.save(); X.translate(lx + rat, lyy); X.rotate(k % 2 ? -.5 : .4); X.beginPath(); X.ellipse(0, 0, 17, 10, 0, 0, TAU); X.lineWidth = 8 + LW * 1.4; X.strokeStyle = INK; X.stroke(); X.lineWidth = 8; X.strokeStyle = '#c9d0d6'; X.stroke(); X.restore(); }
      const shut = E.o(p(t, T.abre - .04, .12));
      X.save(); X.translate(cx + rat, ly);
      X.beginPath(); X.moveTo(-36, -10); X.lineTo(-36, -60); X.arc(0, -60, 36, Math.PI, 0); X.lineTo(36, -10 - 30 * (1 - shut)); X.lineWidth = 16 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 16; X.strokeStyle = metalH(-40, 40); X.stroke();
      surf(rr(-62, -18, 124, 106, 20), -62, -18, 124, 106, BRASS, { specA: .7 });
      X.fillStyle = INK; X.beginPath(); X.arc(0, 22, 12, 0, TAU); X.fill(); X.fillRect(-5, 26, 10, 28);
      X.restore();
      if (t > T.abre) ring(t, cx, ly + 30, T.abre, 60, 220, RED, .5);
      if (t > T.abre && t < T.abre + .45) for (let k = 0; k < 6; k++) { const a = k / 6 * TAU, u = p(t, T.abre, .45); line([cx + Math.cos(a) * (80 + 50 * u), ly + 30 + Math.sin(a) * (80 + 50 * u), cx + Math.cos(a) * (110 + 70 * u), ly + 30 + Math.sin(a) * (110 + 70 * u)], 8, '#ffffff', 1 - u); }
    }
    // placa "ANTES DE 30 MIN"
    const sg = E.back(p(t, T.antes - .1, .34));
    if (sg > 0) {
      const sy = Y1 - 110, n = t >= T.trinta ? 30 : Math.min(29, Math.floor(29.999 * E.o(p(t, T.antes - .05, T.trinta - T.antes - .1)))); // fica em 29 até 'trinta'
      X.save(); X.translate(cx, sy); X.scale(sg * (1 + .1 * bump(t, T.trinta - .02, .3)), sg * (1 + .1 * bump(t, T.trinta - .02, .3))); X.rotate(Math.sin(t * 2) * .015);
      shadow(0, 70, 280, 12, .3);
      surf(rr(-300, -62, 600, 124, 22), -300, -62, 600, 124, PINE, { specA: .4 });
      X.beginPath(); X.roundRect(-284, -48, 568, 96, 14); X.lineWidth = 6; X.strokeStyle = RED; X.stroke();
      txt('ANTES DE', -128, 2, 52, { fill: INK, maxW: 250 });
      txt(String(n), 112, 0, 84, { fill: RED, sw: 10, stroke: '#ffffff' });
      txt('MIN', 232, 4, 46, { fill: INK });
      X.restore();
      if (t > T.trinta) { const sc2 = sg * (1 + .1 * bump(t, T.trinta - .02, .3)); ring(t, cx + 112 * sc2, sy, T.trinta, 46, 72, RED, .5); } // anel centrado no número, sem cobrir 'DE'
    }
  }

  // ---------- 8. cobertura na panelinha (ZH) ----------
  const PX = ZH + 560, PB = 1000, PR = 225, PH = 150, PKY = .3;
  function chocColor(t) {
    const milk = p(t, T.leite, .5), thick = E.io(p(t, T.engrossar - .25, .8));
    return [mix('#c79a74', '#6b3518', thick), mix('#9a6040', '#3e1b0a', thick), milk];
  }
  function panContents(cx, sy, Rs, t, scale = 1) {
    const [c1, c2, milk] = chocColor(t);
    const boil = E.o(p(t, T.ferve - .05, .4)), thick = p(t, T.engrossar - .25, .8);
    // fundo esmaltado creme
    X.fillStyle = '#efe4c8'; X.fillRect(cx - Rs, sy - Rs, 2 * Rs, 2 * Rs);
    // cacau em montinhos
    const nC = [0, 1, 2].reduce((s, k) => s + E.o(p(t, T.tres3 + .1 + k * .22, .2)), 0);
    if (milk < 1) {
      X.save(); X.globalAlpha *= 1 - milk;
      for (let k = 0; k < 3; k++) { const s = cl(nC - k); if (s <= 0) continue; const mx = cx - 70 + k * 70, my = sy + 6 - (k % 2) * 14; surf(ell(mx, my, 62 * s, 22 * s), mx - 62, my - 22, 124, 44, CHOC, { hatch: false, rim: false, lw: .5, specA: .2 }); for (let j = 0; j < 8; j++) { X.fillStyle = 'rgba(40,15,5,.5)'; X.fillRect(mx - 40 * s + rnd(j + k * 9) * 80 * s, my - 12 * s + rnd(j * 3 + k) * 24 * s, 3, 3); } }
      const su = p(t, T.acucar2 - .05, .5);
      for (let k = 0; k < 40; k++) { if (rnd(k * 2.1) > su) continue; X.fillStyle = 'rgba(255,255,255,.95)'; X.fillRect(cx - 80 + rnd(k * 1.3) * 180, sy - 14 + rnd(k * 4.7) * 30, 5, 5); }
      const bm = p(t, T.manteiga + .15, 1.2);
      if (t > T.manteiga + .15) { const bs = 1 - .5 * bm; surf(rr(cx + 20 - 32 * bs, sy - 30 * bs, 64 * bs, 40 * bs, 8), cx + 20 - 32 * bs, sy - 30 * bs, 64 * bs, 40 * bs, BUTTER, { hatch: false, lw: .6, specA: .8 }); X.fillStyle = 'rgba(255,230,120,.7)'; X.beginPath(); X.ellipse(cx + 20, sy + 6, 50 + 40 * bm, 14 + 10 * bm, 0, 0, TAU); X.fill(); }
      X.restore();
    }
    if (milk > 0) {
      const g = X.createRadialGradient(cx - Rs * .3, sy - 20, 10, cx, sy, Rs); g.addColorStop(0, c1); g.addColorStop(1, c2);
      X.save(); X.globalAlpha *= milk; X.fillStyle = g; X.fillRect(cx - Rs, sy - Rs, 2 * Rs, 2 * Rs);
      // redemoinho de leite
      const sw = 1 - p(t, T.ferve, .6); if (sw > 0) { X.strokeStyle = `rgba(255,250,240,${.7 * sw})`; X.lineWidth = 8; for (let k = 0; k < 3; k++) { X.beginPath(); X.ellipse(cx, sy, 30 + k * 50, (30 + k * 50) * PKY, 0, t * 2 + k, t * 2 + k + 2.4); X.stroke(); } }
      X.restore();
      if (boil > 0) bubbles(cx, sy, Rs * .85, Rs * PKY * .8, Math.round(6 + 16 * boil), t * (1 - .5 * thick), 5, .9 + .9 * thick, thick > .5 ? 'rgba(120,60,30,' : 'rgba(230,200,170,');
      X.fillStyle = `rgba(255,255,255,${.25 + .45 * thick})`; X.beginPath(); X.ellipse(cx - Rs * .35, sy - Rs * PKY * .35, Rs * .28, Rs * PKY * .14, -.1, 0, TAU); X.fill();
    }
  }
  function saucepan(x, by, t, s = 1, ang = 0, pour = 0) {
    X.save(); X.translate(x, by); X.rotate(ang); X.scale(s, s);
    if (!ang) shadow(0, 6, PR * 1.05, 22, .3);
    // cabo de madeira (esquerda)
    X.save(); X.translate(-PR + 6, -PH + 36); X.rotate(-.12);
    surf(rr(-150, -20, 156, 40, 18), -150, -20, 156, 40, WALNUT, { hatch: false, specA: .45 });
    surf(rr(-12, -26, 44, 52, 8), -12, -26, 44, 52, STEEL, { hatch: false, lw: .7 }); X.restore();
    X.fillStyle = '#d6c9a8'; X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, 0, TAU); X.fill();
    X.save(); X.beginPath(); X.ellipse(0, -PH + 26, PR - 16, (PR - 16) * PKY, 0, 0, TAU); X.clip();
    if (pour) { X.rotate(-ang); X.fillStyle = '#4a230f'; X.fillRect(-PR, -PH - 200, PR * 3, 400); }
    else panContents(0, -PH + 26, PR - 16, t);
    X.restore();
    const front = frust(PR, PR * .94, PH, PKY);
    X.beginPath(); front(); const g = X.createLinearGradient(-PR, 0, PR, 0);
    [[0, '#c9b78e'], [.14, '#fffaf0'], [.3, '#ffffff'], [.46, '#f2e6c8'], [.72, '#d8c49a'], [.9, '#a89064'], [1, '#c4b088']].forEach(([u, c]) => g.addColorStop(u, c)); X.fillStyle = g; X.fill();
    X.save(); X.beginPath(); front(); X.clip(); hatchR(front, -PR, -PH, 2 * PR, PH + 70);
    X.fillStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.ellipse(-PR * .5, -PH * .52, 16, PH * .3, 0, 0, TAU); X.fill();
    line([-PR, -PH * .3, PR, -PH * .3], 10, '#2f6248');
    glow(0, 0, 200, '255,120,40', .25 * (pour ? 0 : 1));
    X.restore();
    X.beginPath(); front(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, 0, TAU); X.lineWidth = 11 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 11; X.strokeStyle = '#2f6248'; X.stroke();
    X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, Math.PI * 1.05, Math.PI * 1.45); X.lineWidth = 3; X.strokeStyle = 'rgba(220,255,230,.8)'; X.stroke();
    X.restore();
  }
  function burner(t, fl) {
    const x = PX, y = PB + 14;
    shadow(x, y + 30, 260, 20, .35);
    surf(ell(x, y + 10, 250, 40), x - 250, y - 30, 500, 80, ['#5a6068', '#24282d', '#0a0b0d'], { hatch: false, specA: .3 });
    // chamas azuis
    for (let k = 0; k < 11; k++) {
      const a = Math.PI * (.05 + .9 * k / 10), fx = x + Math.cos(a) * 170, fy = y + 6 + Math.sin(a) * 18, hh = (26 + 10 * Math.sin(t * 17 + k * 2.1)) * fl;
      if (hh <= 2) continue;
      X.beginPath(); X.moveTo(fx - 11, fy); X.quadraticCurveTo(fx - 8, fy - hh * .6, fx + Math.sin(t * 11 + k) * 4, fy - hh); X.quadraticCurveTo(fx + 8, fy - hh * .6, fx + 11, fy); X.closePath();
      const g = X.createLinearGradient(0, fy - hh, 0, fy); g.addColorStop(0, 'rgba(160,220,255,.9)'); g.addColorStop(.6, 'rgba(60,120,255,.95)'); g.addColorStop(1, 'rgba(20,40,160,.95)'); X.fillStyle = g; X.fill();
    }
    glow(x, y, 220, '80,140,255', .25 * fl);
    // grade de ferro
    for (const d of [-1, 1]) { line([x + d * 250, y - 6, x + d * 120, y - 14], 14 + LW * 2, INK); line([x + d * 250, y - 6, x + d * 120, y - 14], 14, '#3a3f45'); }
  }
  function chocTin(x, y, s) {
    X.save(); X.translate(x, y); X.scale(s, s);
    shadow(0, 76, 90, 12, .3);
    surf(rr(-72, -72, 144, 148, 16), -72, -72, 144, 148, ['#b07a52', '#5a2e16', '#2a1307'], { specA: .5 });
    surf(rr(-60, -32, 120, 64, 10), -60, -32, 120, 64, CREAM, { hatch: false, spec: false, lw: .7 });
    txt('CHOCOLATE', 0, -8, 18, { fill: '#5a2e16', maxW: 108 }); txt('EM PÓ', 0, 16, 18, { fill: '#5a2e16', maxW: 108 });
    surf(ell(0, -72, 72, 18), -72, -90, 144, 36, ['#d8b090', '#8a5a3a', '#4a2a16'], { hatch: false, lw: .7 });
    X.fillStyle = '#5a2e16'; X.beginPath(); X.ellipse(0, -74, 58, 12, 0, 0, TAU); X.fill();
    X.restore();
  }
  function milkJug(x, y, ang, s, lvl, m = 1) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s * m, s);
    const P = () => { X.moveTo(-50, 70); X.quadraticCurveTo(-64, 0, -46, -50); X.lineTo(-62, -74); X.lineTo(50, -66); X.quadraticCurveTo(64, 0, 50, 70); X.closePath(); };
    X.beginPath(); X.arc(62, -4, 30, -1.2, 1.2); X.lineWidth = 12 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 12; X.strokeStyle = '#f6ecd4'; X.stroke();
    surf(P, -64, -74, 128, 144, CREAM, { specA: .6 });
    line([-56, -40, 54, -36], 8, '#2f6248');
    X.restore();
    const ca = Math.cos(ang), sa2 = Math.sin(ang);
    return [x + (-62 * m * ca + 74 * sa2) * s, y + (-62 * m * sa2 - 74 * ca) * s];
  }
  function stoveScene(t) {
    if (t < 21.6 || t > 27.95) return;
    const fl = .7 + .3 * E.io(p(t, T.ferve - .1, .3));
    burner(t, fl);
    saucepan(PX, PB, t);
    // vapor quando ferve
    const boil = p(t, T.ferve, .4); if (boil > 0) steam(PX, PB - PH - 20, 180, t, 4, .5 * boil, 70, '255,255,255', 12);
    // cacau: lata + colher (3 colheradas)
    const ta = E.back(p(t, T.tres3 - .2, .32)) * (1 - E.i(p(t, 23.6, .2)));
    if (ta > 0) chocTin(PX + 255, 690, .95 * ta);
    if (ta > 0) {
      const K = [[T.tres3 - .2, PX + 250, 600, 0]];
      for (let k = 0; k < 3; k++) { const t0 = T.tres3 + .02 + k * .22; K.push([t0, PX + 250, 610, 1], [t0 + .1, PX + 40 - k * 50, 760, 1], [t0 + .2, PX + 40 - k * 50, 770, 0]); }
      const [sx, sy, f] = track(t, K, E.io);
      const dump = 1 - f;
      spoon(sx, sy, Math.PI + lerp(.2, -.9, dump), .78 * ta, f * .9, '#5a2e16');
      if (dump > .5 && dump < 1) puff(sx - 30, sy + 30, dump, 4, 50, '120,70,40', sx);
    }
    // açúcar
    const ca = E.back(p(t, T.uma3 - .08, .3)) * (1 - E.i(p(t, T.acucar2 + .45, .18)));
    if (ca > 0) {
      const tl = E.io(p(t, T.acucar2 - .14, .16));
      const sp = measCup(PX - 285, 640, lerp(0, 1.7, tl), .9 * ca, ['#ffffff', '#f3f1ea', '#c9c3b4'], .7 - .3 * tl, null, -1);
      if (sp && tl > .6) for (let k = 0; k < 22; k++) { const u = (t * 2.5 + rnd(k * 1.3)) % 1; X.fillStyle = 'rgba(255,255,255,.95)'; X.fillRect(lerp(sp[0], PX - 40, u) + (rnd(k * 2.1) - .5) * 30 * u, lerp(sp[1], PB - PH + 20, u), 6, 6); }
    }
    // manteiga na colher
    const ma = E.back(p(t, T.uma4 - .05, .3)) * (1 - E.i(p(t, 26.05, .18)));
    if (ma > 0) {
      const tip = E.io(p(t, T.manteiga - .1, .2));
      const sx = PX + 150 - 40 * tip, sy = 660 + 40 * tip;
      spoon(sx, sy, Math.PI + lerp(.25, -.5, tip), .8 * ma, 0);
      const fu = p(t, T.manteiga, .2);
      if (fu < 1) { const by = lerp(sy - 30, PB - PH + 10, E.i(fu)), bx = lerp(sx, PX + 20, fu); surf(rr(bx - 30, by - 22, 60, 44, 8), bx - 30, by - 22, 60, 44, BUTTER, { hatch: false, lw: .7, specA: .8 }); }
      if (t > T.manteiga + .18) ring(t, PX + 20, PB - PH + 26, T.manteiga + .18, 20, 140, 'rgba(255,240,170,.9)', .5);
    }
    // leite: leiteira + 5
    const la = E.back(p(t, T.cinco - .12, .3)) * (1 - E.i(p(t, 26.95, .18)));
    if (la > 0) {
      const tl = E.io(p(t, T.leite - .16, .2));
      const sp = milkJug(PX - 270 + 30 * tl, 650, lerp(0, 1.5, tl), .95 * la, 1, -1);
      X.save(); X.translate(PX - 200, 574); const bs = la * (1 + .25 * bump(t, T.cinco, .3)); X.scale(bs, bs); shadow(3, 40, 40, 8, .3); surf(ell(0, 0, 40, 40), -40, -40, 80, 80, REDP, { hatch: false, lw: .9, specA: .7 }); txt('5', 0, 3, 46, { fill: '#ffffff' }); X.restore();
      if (tl > .7 && t < T.leite + .4) stream([sp[0], sp[1], sp[0] + 40, sp[1] + 50, PX - 60, PB - PH + 20], 16, '#fffdf6', 'rgba(255,255,255,.95)');
    }
    // colher de pau mexendo (ferve até engrossar)
    const wa = E.back(p(t, T.ferve - .05, .3));
    if (wa > 0) {
      const ph = (t - T.ferve) * (6 - 3 * p(t, T.engrossar, .5)), hx = PX + Math.cos(ph) * 90, hy = PB - PH + 22 + Math.sin(ph) * 22;
      X.save(); X.beginPath(); X.rect(V.x0 - 100, V.y0, V.x1 - V.x0 + 200, PB - PH + 30 - V.y0); X.clip();
      X.save(); X.translate(hx, hy); X.scale(wa, wa); X.rotate(.5 + Math.cos(ph) * .08);
      surf(rr(-11, -270, 22, 240, 11), -11, -270, 22, 240, OAKD, { hatch: false, specA: .5 });
      surf(ell(0, -10, 34, 50), -34, -60, 68, 100, OAKD, { hatch: false, specA: .5 });
      X.restore(); X.restore();
      if (t > T.engrossar) { for (let k = 0; k < 4; k++) { const u = (t * 1.2 + k / 4) % 1; X.save(); X.globalAlpha = Math.sin(u * Math.PI) * .7; X.beginPath(); X.ellipse(PX, PB - PH + 26, 60 + 90 * u, (60 + 90 * u) * PKY, 0, ph - 1, ph); X.lineWidth = 6; X.strokeStyle = 'rgba(255,230,210,.8)'; X.stroke(); X.restore(); } }
    }
  }

  // ---------- 9. joga quente sobre o bolo (ZJ) ----------
  function pourScene(t) {
    if (t < 27.55 || t > 28.9) return;
    const cx = ZJ + 540, sb = 1040;
    cakeStand(cx, sb, .9);
    const g = E.o(p(t, T.joga - .02, .55)), dr = E.io(p(t, T.joga + .2, .55));
    cake(cx, sb - 112, 260, 190, { dome: true, glaze: Math.max(.02, g), drip: dr, t, glossA: .5 + .5 * p(t, T.ainda, .3) });
    // panela despejando
    const pa = 1 - E.i(p(t, T.quente + .2, .25));
    if (pa > 0) {
      const ang = lerp(.55, .85, E.io(p(t, 27.74, .2)));
      X.save(); X.translate(ZJ + 330, 680); X.scale(.5 * pa, .5 * pa); X.translate(-ZJ - 330, -680);
      saucepan(ZJ + 330, 680, t, 1, ang, 1);
      X.restore();
      const lip = [ZJ + 330 + 120 * pa, 680 - 20 * pa];
      if (pa > .9 && t < T.quente + .15) stream([lip[0], lip[1], lip[0] + 30, lip[1] + 60, cx - 20, sb - 112 - 190 - 10], 22, '#4a230f', 'rgba(255,220,200,.7)');
    }
    // vapor: ainda quente
    const va = p(t, T.ainda - .1, .3); if (va > 0) steam(cx, sb - 112 - 200, 160, t, 4, .6 * va, 80, '255,255,255', 12);
    if (t > T.joga) ring(t, cx - 20, sb - 302, T.joga + .05, 20, 200, 'rgba(255,230,210,.9)', .5);
  }
  // ---------- 10. fatia fofinha e molhadinha (ZK) ----------
  function sliceScene(t) {
    if (t < 28.5 || t > 30.2) return;
    // tábua de pinho
    shadow(ZK + 520, 1052, 340, 26, .34);
    surf(rr(ZK + 180, 1000, 650, 50, 20), ZK + 180, 1000, 650, 50, PINE, { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(ZK + 180, 1000, 650, 50, 20); X.clip(); X.strokeStyle = 'rgba(150,90,30,.3)'; X.lineWidth = 2; for (let k = 0; k < 3; k++) { X.beginPath(); for (let x = ZK + 180; x < ZK + 870; x += 30) X.lineTo(x, 1012 + k * 12 + Math.sin(x * .02 + k) * 3); X.stroke(); } X.restore();
    // bolo inteiro atrás
    cake(ZK + 330, 1004, 150, 150, { dome: true, glaze: 1, drip: 1, t, glossA: .8 });
    // prato
    const px = ZK + 620, py = 1010;
    surf(ell(px, py, 200, 36), px - 200, py - 36, 400, 72, CREAM, { specA: .5 });
    X.beginPath(); X.ellipse(px, py - 4, 168, 26, 0, 0, TAU); X.lineWidth = 6; X.strokeStyle = '#2f6248'; X.stroke();
    // fatia em cunha (vista 3/4): face da frente com miolo laranja irregular e furinhos, casca no fundo, cobertura por cima
    const u = t - T.fofinho + .05;
    let sq = 1; if (u > 0) sq = u < .16 ? 1 - .2 * E.io(u / .16) : 1 - .2 * Math.exp(-(u - .16) * 6) * Math.cos((u - .16) * 20);
    const yb = py - 14, h = 165 * sq, moist = p(t, T.molhadinho - .05, .5);
    // vista de cima: ponta O, bordas a +15° (frente) e −40° (fundo), raio 330, achatada em y (0,38)
    const Tb = [px - 190, yb + 4], Bb = [Tb[0] + 319, Tb[1] + 32], Cb = [Tb[0] + 253, Tb[1] - 81], AK = [Tb[0] + 363, Tb[1] - 30];
    const up = q => [q[0], q[1] - h];
    const Tt = up(Tb), Bt = up(Bb), Ct = up(Cb);
    const wob = (a, b, n, amp, sd) => { const o = []; for (let k = 0; k <= n; k++) { const f = k / n, e = (k === 0 || k === n) ? 0 : (rnd(sd + k * 1.7) - .5) * amp; o.push(lerp(a[0], b[0], f), lerp(a[1], b[1], f) + e); } return o; };
    shadow(px - 10, yb + 22, 240, 16, .32);
    // face da frente (miolo)
    const front = () => { const top = wob(Tt, Bt, 10, 0, 0), bot = wob(Bb, Tb, 10, 5, 3); X.moveTo(top[0], top[1]); for (let i = 2; i < top.length; i += 2) X.lineTo(top[i], top[i + 1]); for (let i = 0; i < bot.length; i += 2) X.lineTo(bot[i], bot[i + 1]); X.closePath(); };
    X.save(); X.beginPath(); front();
    const cg = X.createLinearGradient(Tt[0], Tt[1], Bb[0], Bb[1]); cg.addColorStop(0, '#ffd28e'); cg.addColorStop(.5, '#f9a548'); cg.addColorStop(1, '#e07e22'); X.fillStyle = cg; X.fill();
    X.clip();
    for (let k = 0; k < 46; k++) { // furinhos de massa aerada (tamanhos e formas irregulares)
      const f = rnd(k * 1.9), g = rnd(k * 2.7), qx = lerp(Tb[0], Bb[0], f), qy = lerp(Tb[1], Bb[1], f) - h * (.08 + .84 * g), r = (2.5 + rnd(k * 3.3) * 7) * (.85 + .15 * sq);
      X.fillStyle = 'rgba(150,62,10,.55)'; X.beginPath(); X.ellipse(qx, qy, r, r * (.55 + .35 * rnd(k * 5.1)) * sq, rnd(k) * 3, 0, TAU); X.fill();
      X.fillStyle = 'rgba(255,236,200,.65)'; X.beginPath(); X.ellipse(qx + r * .2, qy + r * .45 * sq, r * .55, r * .2, 0, 0, Math.PI); X.fill();
    }
    for (let k = 0; k < 26; k++) { const f = rnd(k * 7.1), g = rnd(k * 5.3); X.save(); X.translate(lerp(Tb[0], Bb[0], f), lerp(Tb[1], Bb[1], f) - h * (.1 + .8 * g)); X.rotate(rnd(k * 2.2) * 3); X.fillStyle = 'rgba(232,84,10,.75)'; X.fillRect(-4, -1.5, 8, 3); X.restore(); } // fiapos de cenoura
    if (moist > 0) for (let k = 0; k < 10; k++) { const uu = (t * .5 + k / 10) % 1, f = rnd(k * 9.1), g = rnd(k * 4.4); X.fillStyle = `rgba(255,255,255,${.6 * moist * Math.sin(uu * Math.PI)})`; X.beginPath(); X.ellipse(lerp(Tb[0], Bb[0], f), lerp(Tb[1], Bb[1], f) - h * (.15 + .7 * g), 6, 3, 0, 0, TAU); X.fill(); }
    // casquinha dourada no fundo e um pouco mais úmida perto da cobertura
    X.lineWidth = 10; X.strokeStyle = '#b8641e'; X.beginPath(); X.moveTo(Tb[0], Tb[1] - 4); X.lineTo(Bb[0], Bb[1] - 4); X.stroke();
    X.restore();
    X.beginPath(); front(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    // face lateral (casca do bolo, curva)
    const side = () => { X.moveTo(Bb[0], Bb[1]); X.quadraticCurveTo(AK[0], AK[1], Cb[0], Cb[1]); X.lineTo(Ct[0], Ct[1]); X.quadraticCurveTo(AK[0], AK[1] - h, Bt[0], Bt[1]); X.closePath(); };
    X.beginPath(); side(); const sg2 = X.createLinearGradient(Bb[0], 0, Cb[0], 0); sg2.addColorStop(0, '#c97a32'); sg2.addColorStop(1, '#8a4a14'); X.fillStyle = sg2; X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    X.save(); X.beginPath(); side(); X.clip(); for (let k = 0; k < 14; k++) { X.fillStyle = 'rgba(80,35,5,.35)'; X.beginPath(); X.arc(lerp(Bb[0], Cb[0], rnd(k * 3.1)), lerp(Bb[1], Cb[1], rnd(k * 3.1)) - h * rnd(k * 1.3), 2.5, 0, TAU); X.fill(); } X.restore();
    // cobertura de chocolate no topo + escorridos na face da frente
    const gl = 22, dl = .55 + .45 * E.io(moist);
    const topP = () => { X.moveTo(Tt[0] - 10, Tt[1] + 2); X.lineTo(Ct[0] - 2, Ct[1] - 8); X.quadraticCurveTo(AK[0] + 8, AK[1] - h - 6, Bt[0] + 6, Bt[1] + 4);
      const D = [[.86, 40], [.68, 22], [.5, 58], [.32, 30], [.14, 46]];
      for (const [f, L] of D) { const dx = lerp(Tt[0], Bt[0], f), dy = lerp(Tt[1], Bt[1], f), LL = L * dl, w = 13; X.lineTo(dx + w, dy + gl * .5); X.lineTo(dx + w * .9, dy + gl * .5 + LL - w); X.arc(dx, dy + gl * .5 + LL - w, w * .9, 0, Math.PI); X.lineTo(dx - w, dy + gl * .5); }
      X.lineTo(Tt[0] - 4, Tt[1] + gl * .6); X.closePath(); };
    X.beginPath(); topP(); X.fillStyle = chocFill(Tt[0], Ct[1] - 20, Bt[0], Bt[1] + 60); X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    line([Tt[0] + 50, Tt[1] - 6, lerp(Tt[0], Ct[0], .6) + 10, lerp(Tt[1], Ct[1], .6) + 4], 6, `rgba(255,255,255,${.55 + .35 * moist})`);
    for (const f of [.86, .5, .14]) { const dx = lerp(Tt[0], Bt[0], f), dy = lerp(Tt[1], Bt[1], f); line([dx - 5, dy + gl * .5 + 2, dx - 5, dy + gl * .5 + 18 * dl], 3.5, `rgba(255,255,255,${.4 + .4 * moist})`); }
    const gy = Math.min(Tt[1], Ct[1]) - 14, topC = [(Tt[0] + Bt[0] + Ct[0]) / 3, (Tt[1] + Bt[1] + Ct[1]) / 3 - 6];
    // garfo apertando a fatia (fica a 30+ px do título)
    const fa = E.back(p(t, 28.72, .2)) * (1 - E.i(p(t, T.molhadinho - .1, .25)));
    if (fa > 0) {
      const press = u > 0 && u < .9 ? (u < .16 ? E.io(u / .16) : 1 - E.io(p(u, .16, .3))) : 0;
      const fx = topC[0] + 10, fy = lerp(topC[1] - 60, topC[1] + 6, press);
      X.save(); X.translate(fx, fy); X.rotate(.38); X.scale(.85 * fa, .85 * fa);
      surf(rr(-12, -250, 24, 150, 12), -12, -250, 24, 150, STEEL, { hatch: false, specA: .8 });
      surf(rr(-34, -110, 68, 40, 14), -34, -110, 68, 40, STEEL, { hatch: false, specA: .8 });
      for (let k = 0; k < 4; k++) surf(rr(-30 + k * 18, -76, 10, 78, 5), -30 + k * 18, -76, 10, 78, STEEL, { hatch: false, spec: false, rim: false, lw: .5 });
      X.restore();
    }
    if (u > .1 && u < .7) for (let k = 0; k < 5; k++) { const a = -Math.PI * (.15 + .7 * k / 4), v = p(u, .12, .5); line([topC[0] + Math.cos(a) * (90 + 40 * v), topC[1] + 10 + Math.sin(a) * (30 + 30 * v), topC[0] + Math.cos(a) * (120 + 60 * v), topC[1] + 10 + Math.sin(a) * (44 + 44 * v)], 7, '#ffffff', 1 - v); }
    if (moist > 0) { glow(px - 20, yb - h / 2, 200, '255,220,160', .3 * moist); for (let k = 0; k < 6; k++) sparkle(Tt[0] + 40 + k * 55, gy - 20 - (k % 2) * 24, .5 * bump(t, T.molhadinho + k * .07, .6)); }
  }

  // ---------- 11. CTA vermelho ----------
  function ctaWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#f2584f'); g.addColorStop(.55, RED); g.addColorStop(1, '#a91d1a');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    X.strokeStyle = 'rgba(255,236,226,.16)'; X.lineWidth = 5;
    for (let r = -2; r < 16; r++) for (let c = -2; c < 10; c++) {
      const cx = ZI + c * 170 + (r % 2) * 85 + (t * 10) % 170, cy = r * 150 - (t * 8) % 150; if (cx < x0 - 80 || cx > x1 + 80) continue;
      X.save(); X.translate(cx, cy); X.rotate(.5); X.beginPath(); X.moveTo(-9, -24); X.bezierCurveTo(-9, 0, -3, 18, 0, 26); X.bezierCurveTo(3, 18, 9, 0, 9, -24); X.closePath(); X.stroke(); X.beginPath(); X.moveTo(0, -24); X.lineTo(-8, -40); X.moveTo(0, -24); X.lineTo(8, -40); X.stroke(); X.restore();
    }
    glow(ZI + 540, 780, 760, '255,215,190', .2 + .05 * Math.sin(t * 1.5));
    X.restore();
  }
  function ctaCounter(t) {
    const y = 1470;
    const g = X.createLinearGradient(0, y, 0, y + 90); g.addColorStop(0, '#4f5a55'); g.addColorStop(.5, '#6f7c76'); g.addColorStop(1, '#8a9690'); X.fillStyle = g; X.fillRect(-60, y, 1200, 90);
    X.strokeStyle = 'rgba(220,232,226,.2)'; X.lineWidth = 2; for (let k = 0; k < 3; k++) { X.beginPath(); for (let x = -60; x < 1160; x += 40) X.lineTo(x, y + 20 + k * 24 + Math.sin(x * .006 + k * 2) * 8); X.stroke(); }
    line([-60, y, 1140, y], LW, INK);
    const g2 = X.createLinearGradient(0, y + 90, 0, y + 124); g2.addColorStop(0, '#9aa69f'); g2.addColorStop(1, '#3a4440'); X.fillStyle = g2; X.fillRect(-60, y + 90, 1200, 34); line([-60, y + 90, 1140, y + 90], LW, INK); line([-60, y + 124, 1140, y + 124], LW, INK);
    X.fillStyle = '#2f6248'; X.fillRect(-60, y + 124, 1200, 400); for (let x = 0; x < 1080; x += 360) { X.lineWidth = 3; X.strokeStyle = INK; X.strokeRect(x + 8, y + 138, 344, 400); surf(ell(x + 180, y + 186, 14, 14), x + 166, y + 172, 28, 28, BRASS, { hatch: false, lw: .6 }); }
    const sw = ((t * 260) % 1600) - 400; X.fillStyle = 'rgba(255,246,220,.22)'; X.beginPath(); X.moveTo(sw, y + 124); X.lineTo(sw + 140, y + 124); X.lineTo(sw + 40, 1920); X.lineTo(sw - 100, 1920); X.closePath(); X.fill();
    // bolo e cenouras balançando no balcão
    X.save(); X.translate(0, 1550 - 1004); cake(250, 1004, 115, 70, { dome: true, glaze: 1, drip: 1, t, glossA: .8, sq: 1 + .03 * Math.sin(t * 3) }); X.restore();
    for (let k = 0; k < 3; k++) carrot(560 + k * 120, y + 30 - Math.abs(Math.sin(t * 2.4 + k)) * 14, 140, 40, -1.5 + k * .08, .8, true, t);
  }
  function phoneC(t) {
    X.save(); X.rotate(-.06 + Math.sin(t * 1.4) * .012);
    shadow(10, 300, 190, 18, .5);
    surf(rr(-180, -290, 360, 640, 52), -180, -290, 360, 640, ['#6a6e76', '#33363c', '#141518'], { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.clip();
    X.fillStyle = '#efe6da'; X.fillRect(-160, -270, 320, 600);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,160,130,.18)'; X.beginPath(); X.arc(-160 + rnd(k) * 320, -260 + rnd(k * 3) * 600, 6, 0, TAU); X.fill(); }
    const hg = X.createLinearGradient(0, -270, 0, -170); hg.addColorStop(0, '#2fbf6a'); hg.addColorStop(1, '#178a46'); X.fillStyle = hg; X.fillRect(-160, -270, 320, 100);
    surf(ell(-106, -218, 30, 30), -136, -248, 60, 60, ['#ffffff', '#f2f2f2', '#c8c8c8'], { hatch: false, lw: .6 }); txt('🥕', -106, -216, 32);
    txt('Grupo de Receitas', -64, -232, 24, { align: 'left', fill: '#ffffff', maxW: 210 }); txt('5.214 membros', -64, -200, 17, { align: 'left', fill: 'rgba(255,255,255,.85)', w: 600, maxW: 200 });
    const B = [[T.grupo, -1, 'Bolo de cenoura! 🥕', -126], [T.receitas, -1, 'Receita nova no grupo ✨', -58], [T.whats - .1, 1, 'Quero!!', 10], [T.link, 1, 'Entrei! 🙌', 78], [T.bio - .05, -1, 'Bem-vinda! 💛', 146]];
    B.forEach(([t0, side, s, y]) => { const a = E.back(p(t, t0 - .05, .35)); if (a <= 0) return; X.save(); const bx = side < 0 ? -142 : 142; X.translate(bx, y); X.scale(a, a); X.font = FONT(21, 700); const w = Math.min(270, X.measureText(s).width + 34); const x0 = side < 0 ? 0 : -w;
      X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.roundRect(x0 + 3, -22, w, 48, 18); X.fill(); X.fillStyle = side < 0 ? '#ffffff' : '#d4f8c9'; X.beginPath(); X.roundRect(x0, -25, w, 48, 18); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.35)'; X.stroke();
      txt(s, x0 + 17, 0, 21, { align: 'left', w: 700, maxW: w - 28 }); X.restore(); });
    { X.save(); X.fillStyle = '#ffffff'; X.beginPath(); X.roundRect(-142, 196, 90, 40, 16); X.fill(); [0, 1, 2].forEach(k => { X.fillStyle = '#8a8a8a'; X.beginPath(); X.arc(-120 + k * 22, 216 - 5 * Math.max(0, Math.sin(t * 8 - k)), 6, 0, TAU); X.fill(); }); X.restore(); }
    const press = bump(t, T.whats, .25), ba = E.back(p(t, T.entra + .1, .4));
    if (ba > 0) { X.save(); X.translate(0, 280); X.scale(ba * (1 - .08 * press), ba * (1 - .08 * press)); surf(rr(-132, -30, 264, 60, 30), -132, -30, 264, 60, ['#7fe0a4', '#25a85c', '#11703b'], { hatch: false, lw: .9 }); txt('ENTRAR NO GRUPO', 0, 2, 23, { fill: '#ffffff', maxW: 226 }); X.restore(); }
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
    const ent = E.back(p(t, 29.86, .35)); if (ent <= 0) return;
    const sx = Math.cos(Math.PI * flip); if (Math.abs(sx) < .02) { tapes(t, ent); return; }
    X.save(); X.translate(540, 364); X.scale((.6 + .4 * ent) * Math.abs(sx), .6 + .4 * ent); X.rotate(-.015 + Math.sin(t * 1.3) * .006);
    const w = 860, h = 256;
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-w / 2 + 10, 14, w, h, 24); X.fill();
    surf(rr(-w / 2, 0, w, h, 24), -w / 2, 0, w, h, ['#fffef8', '#fbf5e6', '#ddd0b2'], { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(-w / 2, 0, w, h, 24); X.clip(); line([-w / 2, 34, w / 2, 34], 2, 'rgba(229,57,53,.35)'); for (let k = 0; k < 6; k++) line([-400, 64 + k * 36, 400, 64 + k * 36], 1.5, 'rgba(47,98,72,.22)'); X.restore();
    if (flip < .5) {
      txt('Entra no grupo', 0, 72, 64, { maxW: 760 });
      const u = E.o(p(t, T.whats - .05, .25)), b = 1 + .1 * bump(t, T.whats - .02, .3), rb = 1 + .1 * bump(t, T.receitas - .02, .3);
      X.font = FONT(50); const w1 = X.measureText('de receitas no').width + 16, w2 = X.measureText('WhatsApp').width, x0 = -(w1 + w2) / 2;
      X.save(); X.translate(x0 + w1 / 2, 142); X.scale(rb, rb); txt('de receitas no', 0, 0, 50); X.restore();
      X.save(); X.translate(x0 + w1 + w2 / 2, 142); X.scale(b, b); txt('WhatsApp', 0, 0, 50, { fill: mix('#8a7a70', '#178a46', u) }); X.restore();
      const lb = E.back(p(t, T.link - .05, .35)); if (lb > 0) { X.save(); X.translate(0, 210); X.scale(lb * (1 + .12 * bump(t, T.bio - .02, .3)), lb * (1 + .12 * bump(t, T.bio - .02, .3))); txt('👉 link na bio', 0, 0, 52, { fill: RED, maxW: 600 }); X.restore(); }
    } else {
      const pb = 1 + .08 * bump(t, T.produtos - .02, .3);
      X.save(); X.translate(0, 72); X.scale(pb, pb); txt('Produtos de cozinha', 0, 0, 62, { maxW: 740 }); X.restore();
      const l2 = E.o(p(t, T.que - .05, .3)); if (l2 > 0) { X.save(); X.globalAlpha *= l2; txt('que eu uso', 0, 142, 50, {}); X.restore(); }
      const l3 = E.back(p(t, T.tambem - .05, .35)); if (l3 > 0) { X.save(); X.translate(0, 210); X.scale(l3 * (1 + .12 * bump(t, T.bio2 - .02, .3)), l3 * (1 + .12 * bump(t, T.bio2 - .02, .3))); txt('→ também na bio', 0, 0, 50, { fill: RED, maxW: 640 }); X.restore(); }
    }
    X.restore();
    tapes(t, ent);
  }
  function tapes(t, ent) {
    for (const [px, r] of [[150, -.5], [930, .5]]) { X.save(); X.translate(px, 372); X.rotate(r + Math.sin(t * 1.3 + px) * .01); X.scale(ent, ent); X.fillStyle = 'rgba(111,165,133,.85)'; X.beginPath(); X.moveTo(-60, -20); for (let k = 0; k <= 6; k++) X.lineTo(-60 + k * 20, -20 + (k % 2 ? -4 : 0)); X.lineTo(60, 20); for (let k = 6; k >= 0; k--) X.lineTo(-60 + k * 20, 20 + (k % 2 ? 4 : 0)); X.closePath(); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.4)'; X.stroke(); X.fillStyle = 'rgba(255,255,255,.3)'; X.fillRect(-56, -14, 112, 6); X.restore(); }
  }
  function prodShelf(t, pin) {
    if (pin <= 0) return;
    X.save(); X.translate(520, 870); X.scale(pin, pin); X.translate(-520, -870);
    const x0 = 135, y0 = 660, w = 760, h = 420;
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(x0 + 12, y0 + 16, w, h, 22); X.fill();
    X.save(); X.beginPath(); X.roundRect(x0, y0, w, h, 22); X.clip();
    for (let bx = x0; bx < x0 + w; bx += 64) { const g = X.createLinearGradient(bx, 0, bx + 64, 0); g.addColorStop(0, '#f4c88a'); g.addColorStop(1, '#c2843f'); X.fillStyle = g; X.fillRect(bx, y0, 64, h); line([bx, y0, bx, y0 + h], 3, 'rgba(70,36,10,.5)'); }
    X.restore();
    X.beginPath(); X.roundRect(x0, y0, w, h, 22); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    // duas prateleiras
    for (const sy of [y0 + 200, y0 + 390]) { surf(rr(x0 + 20, sy, w - 40, 22, 6), x0 + 20, sy, w - 40, 22, WALNUT, { hatch: false, spec: false, lw: .8 }); }
    const pop = (px, py, t0, draw) => { const a = E.back(p(t, t0 - .08, .3)); if (a <= 0) return; const s = a * (1 + .1 * bump(t, t0 + .25, .35)); X.save(); X.translate(px, py); X.scale(s, s); X.rotate(Math.sin(t * 1.5 + px) * .02); X.translate(-px, -py); draw(); X.restore(); };
    // liquidificador mini
    pop(230, y0 + 200, T.produtos, () => { X.save(); X.translate(230, y0 + 200); X.scale(.42, .42); X.translate(-BLX, -BLB); blenderBase(t, 0); blenderJar(t, { car: 0, egg: 0, oil: 0, blend: 1, smooth: 1, on: 0, lid: 0 }, 0); X.restore(); });
    // fouet
    pop(400, y0 + 190, T.produtos + .12, () => { X.save(); X.translate(400, y0 + 40); X.rotate(Math.PI);
      for (let k = 0; k < 5; k++) { const ww = 50 * Math.cos((k / 4 - .5) * 2.4); X.beginPath(); X.moveTo(0, -110); X.bezierCurveTo(ww * 1.1, -80, ww * 1.25, 20, 0, 36); X.lineWidth = 5 + LW; X.strokeStyle = INK; X.stroke(); X.lineWidth = 5; X.strokeStyle = '#dfe5ea'; X.stroke(); }
      surf(rr(-12, -230, 24, 130, 12), -12, -230, 24, 130, PINE, { hatch: false, specA: .6 }); X.restore(); });
    // forma redonda
    pop(620, y0 + 200, T.produtos + .24, () => { surf(rr(520, y0 + 120, 200, 80, 10), 520, y0 + 120, 200, 80, STEEL, { specA: .6 }); X.beginPath(); X.ellipse(620, y0 + 120, 100, 18, 0, 0, TAU); X.fillStyle = '#8c959e'; X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke(); });
    // panelinha e espátula (prateleira de baixo)
    pop(330, y0 + 390, T.cozinha, () => { X.save(); X.translate(330, y0 + 390); X.scale(.5, .5); X.translate(-PX, -PB); saucepan(PX, PB, 0, 1, 0, 0); X.restore(); });
    pop(700, y0 + 390, T.cozinha + .12, () => { X.save(); X.translate(700, y0 + 380); X.rotate(-1.35);
      surf(rr(-10, -230, 20, 180, 10), -10, -230, 20, 180, PINE, { hatch: false, specA: .6 });
      surf(() => { X.moveTo(-36, -60); X.lineTo(36, -60); X.quadraticCurveTo(44, 20, 0, 30); X.quadraticCurveTo(-44, 20, -36, -60); X.closePath(); }, -44, -60, 88, 90, GREEN, { hatch: false, specA: .7 }); X.restore(); });
    for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; sparkle(160 + k * 140, 760 + (k % 2) * 220 - 50 * u, .45 * Math.sin(u * Math.PI) * p(t, T.produtos, .4)); }
    X.restore();
  }
  function ctaF(t) {
    if (!vis(ZI - 60, 300, ZI + 1200, 1920)) return;
    X.save(); X.translate(ZI, 0);
    if (!DBGOBJ) ctaCounter(t);
    const fl = E.io(p(t, T.produtos, .36)); // a ficha só vira em 'produtos'
    const out = E.i(p(t, T.E2 - .1, .3)); // celular sai inteiro antes da prateleira entrar
    if (out < 1) { const ps = (.5 + .5 * E.back(p(t, 29.86, .4))) * (1 - .3 * out); X.save(); X.translate(320 - 700 * out, 930); X.rotate(-.2 * out); X.scale(ps * .76, ps * .76); X.rotate(-.25 * (1 - E.o(p(t, T.entra + .06, .45)))); phoneC(t); X.restore(); }
    bubbleC(t, E.back(p(t, T.grupo - .05, .45)) * (1 - out));
    prodShelf(t, E.back(p(t, T.produtos, .32)));
    ctaCard(t, fl);
    const nm = E.back(p(t, T.que - .2, .35));
    if (nm > 0) {
      X.save(); X.translate(540, 1160); X.scale(nm, nm);
      X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-342, -40, 696, 92, 26); X.fill();
      surf(rr(-350, -48, 700, 92, 26), -350, -48, 700, 92, ['#ffffff', '#fffaf0', '#efe2c8'], { hatch: false, specA: .4 });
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

  // ---------- títulos (abaixo de y 320; somem antes do próximo) ----------
  function BT(t, s, tin, tout, x, y, size, fill, inner, o = {}) {
    const a = p(t, tin - .04, .2), out = o.hard ? (t >= tout ? 1 : 0) : p(t, tout, .1); if (a <= 0 || out >= 1) return;
    const shv = o.shake && t < tin + .5 ? Math.sin(t * 85) * 9 * (1 - p(t, tin, .5)) : 0;
    let pul = 1; if (o.pul) for (const tp of o.pul) pul += .07 * bump(t, tp - .03, .3);
    const ent = o.slow ? lerp(.6, 1, E.o(p(t, tin - .04, .6))) : lerp(1.15, 1, E.o(a));
    bigText(s, x + shv, y, size, fill, ent * (1 - .15 * out) * pul, cl(a * 3) * (1 - out), { inner: inner ? [inner, 9] : null, rot: o.rot === undefined ? (o.halo ? -.02 : -.03) : o.rot, maxW: o.maxW || 680, halo: o.halo, lh: o.lh });
  }
  function hookText(t) {
    const out = t < 2.501 ? 0 : 1; // título fica inteiro até o corte (2,50)
    if (out >= 1) return;
    const L = [['SEU BOLO', 366, 90, '#ffffff'], ['SOLA E FICA', 474, 90, '#ffffff'], ['PESADO?', 590, 120, RED]];
    // zoom-punch do bloco inteiro junto com a câmera (a 0,04 s); no quadro 0 a escala é 1 (nítido e completo)
    const pz = 1 + .09 * bump(t, .04, .28); X.save(); X.translate(540, 478); X.scale(pz, pz); X.translate(-540, -478);
    L.forEach(([s, y, sz, col], k) => {
      let sc = (1 - .2 * out), shv = t < .45 ? Math.sin(t * 80 + k * 2) * 8 * (1 - p(t, 0, .45)) : 0;
      if (k === 0) sc *= 1 + .07 * bump(t, T.bolo - .03, .3);
      if (k === 1) sc *= 1 + .07 * bump(t, T.sola - .03, .3);
      if (k === 2) { sc *= 1 + .1 * bump(t, T.pesado - .03, .26); if (t > T.pesado - .03 && t < T.pesado + .5) shv += Math.sin(t * 90) * 9 * (1 - p(t, T.pesado, .5)); }
      bigText(s, 540 + shv, y, sz, col, sc, 1 - out, { inner: k === 2 ? ['#ffffff', 10] : null, rot: k === 2 ? -.04 + Math.sin(t * 3) * .01 : -.015, maxW: 680 });
    });
    X.restore();
  }
  const TY2 = 427, TS2 = 90, LH2 = .95, HALO = '#fff4dc';
  function labelsText(t) {
    BT(t, 'PARA!', T.para, 4.26, 540, 410, 160, RED, '#ffffff', { shake: 1, pul: [T.bater, T.batedeira] });
    BT(t, 'NO\nLIQUIDIFICADOR', T.liquid, 5.64, 540, TY2, TS2, '#ffffff', '#2f6248', { halo: HALO, maxW: 760, lh: LH2 });
    BT(t, '3 CENOURAS', T.tres, 6.42, 540, 400, 110, '#ffd9a0', '#b4500a', { pul: [T.cenouras] });
    BT(t, '3 OVOS', T.tres2, 7.08, 540, 400, 120, '#ffffff', '#8a5a08', { pul: [T.ovos] });
    BT(t, '1 XÍCARA\nDE ÓLEO', T.uma, 8.02, 540, TY2, TS2, '#fff3c4', '#8a5a08', { halo: HALO, maxW: 740, lh: LH2, pul: [T.oleo] });
    BT(t, 'ATÉ VIRAR\nCREME LISO', T.ate, 9.34, 540, TY2, TS2, '#ffd9a0', '#b4500a', { halo: HALO, maxW: 740, lh: LH2, pul: [T.creme, T.liso] });
    BT(t, 'PASSA PRA\nTIGELA', T.passa, 10.56, 540, TY2, TS2, '#ffffff', '#2f6248', { halo: HALO, maxW: 740, lh: LH2, pul: [T.tigela] });
    BT(t, 'MISTURA NA MÃO', T.mistura, 11.22, 540, 400, 100, '#ffffff', '#2f6248', { pul: [T.mao] });
    BT(t, '2 XÍCARAS\nDE AÇÚCAR', T.duas, 12.5, 540, TY2, TS2, '#ffffff', '#2f6248', { halo: HALO, maxW: 740, lh: LH2, pul: [T.acucar] });
    BT(t, '2 E MEIA DE\nFARINHA', T.duas2, 13.72, 540, TY2, TS2, '#fff3c4', '#8a5a08', { halo: HALO, maxW: 740, lh: LH2, pul: [T.meia, T.farinha] });
    BT(t, 'SÓ ATÉ SUMIR', T.so, 14.56, 540, 400, 110, '#ffffff', '#1f7a4a', { hard: 1, pul: [T.sumir] });
    BT(t, 'POR ÚLTIMO', 14.6, 15.26, 540, 400, 110, '#ffffff', '#2f6248', {});
    BT(t, '1 COLHER DE\nFERMENTO', T.uma2, 16.2, 540, TY2, TS2, '#ffffff', '#b0461f', { halo: HALO, maxW: 740, lh: LH2, pul: [T.fermento] });
    BT(t, 'DELICADAMENTE...', T.delicadamente, 17.02, 540, 400, 96, '#fff3c4', '#2f6248', { slow: 1 });
    BT(t, 'FORNO', T.forno, 17.8, 540, 400, 130, '#ffffff', '#b0461f', {});
    BT(t, '180 °C', T.oitenta, 18.6, 540, 400, 130, '#ffd9a0', '#b0461f', { pul: [T.graus] });
    BT(t, 'POR 40 MINUTOS', T.quarenta + .02, 19.66, 540, 400, 104, '#ffffff', '#2f6248', { pul: [T.minutos] });
    BT(t, 'NÃO ABRE\nO FORNO!', T.nao, 21.54, 540, TY2, TS2, '#ffffff', RED, { halo: HALO, maxW: 740, lh: LH2, shake: 1, pul: [T.abre, T.trinta] });
    BT(t, 'COBERTURA', T.cobertura, 22.26, 540, 400, 120, '#e8c3a6', '#4a230f', {});
    BT(t, '3 COLHERES DE\nCHOCOLATE', T.tres3, 23.64, 540, TY2, TS2, '#ffffff', '#4a230f', { halo: HALO, maxW: 740, lh: LH2, pul: [T.chocolate] });
    BT(t, '1 XÍCARA\nDE AÇÚCAR', T.uma3, 24.84, 540, TY2, TS2, '#ffffff', '#4a230f', { halo: HALO, maxW: 740, lh: LH2, pul: [T.acucar2] });
    BT(t, '1 COLHER DE\nMANTEIGA', T.uma4, 25.92, 540, TY2, TS2, '#fff3a0', '#8a5a08', { halo: HALO, maxW: 740, lh: LH2, pul: [T.manteiga] });
    BT(t, '5 COLHERES\nDE LEITE', T.cinco, 26.58, 540, TY2, TS2, '#ffffff', '#2f6248', { halo: HALO, maxW: 740, lh: LH2, pul: [T.leite] });
    BT(t, 'FERVE ATÉ\nENGROSSAR', T.ferve, 27.5, 540, TY2, TS2, '#e8c3a6', '#4a230f', { halo: HALO, maxW: 740, lh: LH2, pul: [T.engrossar] });
    BT(t, 'JOGA AINDA\nQUENTE!', T.joga, 28.46, 540, TY2, TS2, '#ffffff', '#b0461f', { halo: HALO, maxW: 740, lh: LH2, pul: [T.quente] });
    BT(t, 'FOFINHO', T.fofinho, 29.08, 540, 400, 130, '#ffd9a0', '#b4500a', {});
    BT(t, 'E MOLHADINHO!', T.molhadinho, 29.7, 540, 400, 110, '#e8c3a6', '#4a230f', {});
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d'); LY = document.createElement('canvas'); LY.width = 1080; LY.height = 1920; LX = LY.getContext('2d');
      DUR = ctx.b - ctx.a;
      const R = i => Math.max(0, ctx.rel(i));
      Object.assign(T, {
        seu: R(0), bolo: R(1), cenoura: R(3), sola: R(4), fica: R(6), pesado: R(7), para: R(8), bater: R(10), tudo: R(11), batedeira: R(13),
        bate: R(14), liquid: R(16), tres: R(17), cenouras: R(18), tres2: R(19), ovos: R(20), uma: R(22), xicara: R(23), oleo: R(25), ate: R(26), virar: R(27), creme: R(29), liso: R(30),
        passa: R(31), tigela: R(34), mistura: R(36), mao: R(38), duas: R(39), xicaras: R(40), acucar: R(42), duas2: R(44), meia: R(46), farinha: R(48), so: R(49), sumir: R(51),
        por: R(52), ultimo: R(53), uma2: R(54), colher: R(55), de3: R(56), fermento: R(57), delicadamente: R(58),
        forno: R(59), cento: R(61), oitenta: R(63), graus: R(64), por2: R(65), quarenta: R(66), minutos: R(67),
        E1: R(68), nao: R(69), abre: R(70), antes: R(73), trinta: R(75),
        cobertura: R(76), tres3: R(77), chocolate: R(80), uma3: R(81), acucar2: R(84), uma4: R(85), manteiga: R(88), cinco: R(90), leite: R(92), ferve: R(93), engrossar: R(95),
        joga: R(97), ainda: R(98), quente: R(99), fofinho: R(100), molhadinho: R(102),
        entra: R(103), grupo: R(105), receitas: R(107), whats: R(109), link: R(111), bio: R(114), E2: R(115), produtos: R(117), cozinha: R(119), que: R(120), tambem: R(123), bio2: R(126)
      });
      for (let tt = T.passa; tt < PJ_T1; tt += .005) if (pjSpout(pjAng(tt))[1] - 2 > PJ.rest) { PJ_T0 = tt; break; }
      KEYS.push(
        [0, .01, ZA + 540, 850, 1.27], [.34, 2.50, ZA + 540, 842, 1.29],
        [2.50, 2.501, ZB + 530, 850, 1.22], [2.501, 4.39, ZB + 530, 846, 1.27],
        [4.39, 4.391, ZC + 540, 768, 1.04], [4.391, 9.50, ZC + 540, 765, 1.06],
        [9.50, 9.501, ZD + 540, 822, 1.07], [9.501, 14.56, ZD + 540, 820, 1.10],
        [14.56, 14.561, ZD + 560, 907, 1.50], [14.561, 17.18, ZD + 560, 905, 1.54],
        [17.18, 17.181, ZF + 540, 850, 1.22], [17.181, 19.82, ZF + 540, 846, 1.26],
        [19.82, 19.821, ZG + 540, 912, .88], [19.821, 21.70, ZG + 540, 908, .90],
        [21.70, 21.701, ZH + 540, 850, 1.22], [21.701, 27.66, ZH + 540, 846, 1.26],
        [27.66, 27.661, ZJ + 540, 852, 1.22], [27.661, 28.62, ZJ + 540, 848, 1.25],
        [28.62, 28.621, ZK + 540, 850, 1.22], [28.6201, 29.86, ZK + 540, 846, 1.27],
        [29.86, 29.861, ZI + 540, 960, 1.0], [29.861, DUR, ZI + 540, 958, 1.01]
      );
      PUN.push([.04, .05], [T.sola, .04], [T.pesado, .05], [T.para, .06], [T.tudo, .03], [T.batedeira, .05], [T.cenouras, .02], [T.ovos, .02], [T.oleo, .02], [T.creme, .03], [T.liso, .03],
        [T.tigela, .03], [T.mistura, .02], [T.acucar, .02], [T.farinha, .015], [T.sumir, .015], [T.fermento, .02], [T.forno, .03], [T.oitenta, .03], [T.quarenta, .03],
        [T.nao, .05], [T.abre, .04], [T.trinta, .04], [T.cobertura, .02], [T.chocolate, .02], [T.manteiga, .02], [T.leite, .02], [T.engrossar, .03], [T.joga, .04], [T.fofinho, .05], [T.molhadinho, .04],
        [T.bio, .02], [T.produtos, .02], [T.bio2, .02]);
      SHK.push([.04, 12, .4], [T.pesado, 12, .4], [T.para, 12, .4], [T.batedeira, 10, .35], [T.nao, 10, .35], [T.abre, 8, .3], [T.farinha, 5, .25], [T.fofinho, 5, .25]);
      const S = [
        [.07, 'shot', 1], [.07, 'stamp', 1], [.075, 'impact', 1], [.08, 'thud', 1], [.11, 'whoosh', 1], [T.bolo, 'pop', 1],
        [T.sola - .04, 'swish', 1], [T.sola + .05, 'drop', 1], [T.fica, 'tick', 1], [T.pesado, 'stamp', 1], [T.pesado + .02, 'error', 1],
        [2.50, 'whoosh', 1], [T.para, 'stamp', 1], [T.para + .02, 'error', 1], [T.bater, 'spin', 1], [T.tudo, 'pop', 1], [T.tudo + .38, 'drop', 1], [T.tudo + .5, 'drop', 1], [T.batedeira, 'stamp', 1], [T.batedeira + .02, 'error', 1],
        [4.39, 'whoosh', 1], [T.liquid, 'blip', 1], [T.tres, 'pop', 1], [T.cenouras + .3, 'drop', 1], [T.cenouras + .44, 'drop', 1], [T.cenouras + .58, 'drop', 1],
        [T.tres2, 'pop', 1], [T.ovos, 'snap', 1], [T.ovos + .14, 'snap', 1], [T.ovos + .28, 'snap', 1], [T.uma, 'pop', 1], [T.oleo - .05, 'swish', 1], [7.98, 'drop', 1],
        [8.42, 'click', 1], [8.45, 'zap', 1], [8.5, 'spin', 1], [T.creme, 'shimmer', 1], [T.liso, 'ding', 1],
        [9.50, 'whoosh', 1], [T.passa, 'swish', 1], [T.tigela, 'drop', 1], [T.mistura, 'swish', 1], [T.mao, 'pop', 1], [T.duas, 'pop', 1], [T.xicaras - .05, 'swish', 1], [T.acucar - .05, 'swish', 1],
        [T.duas2, 'pop', 1], [T.meia, 'pop2', 1], [T.farinha, 'swish', 1], [T.farinha + .05, 'drop', 1], [T.so, 'tick', 1], [T.sumir, 'ding', 1],
        [14.56, 'whoosh', 1], [T.ultimo, 'pop', 1], [T.uma2, 'pop', 1], [T.colher, 'tick', 1], [T.fermento, 'shimmer', 1], [T.delicadamente, 'swish', 1],
        [17.18, 'whoosh', 1], [T.forno, 'click', 1], [T.forno + .1, 'pop', 1], [T.cento, 'tick', 1], [T.oitenta, 'ding', 1], [T.por2 - .1, 'pop', 1], [T.quarenta, 'ding', 1],
        [19.82, 'whoosh', 1], [T.nao, 'stamp', 1], [T.abre, 'click', 1], [T.abre + .03, 'error', 1], [T.antes, 'pop', 1], [T.trinta, 'ding', 1],
        [21.70, 'whoosh', 1], [T.cobertura, 'pop', 1], [T.tres3, 'pop', 1], [T.tres3 + .2, 'drop', 1], [T.tres3 + .42, 'drop', 1], [T.tres3 + .64, 'drop', 1],
        [T.uma3, 'pop', 1], [T.acucar2 - .05, 'swish', 1], [T.uma4, 'pop', 1], [T.manteiga + .15, 'drop', 1], [T.cinco, 'pop2', 1], [T.leite - .05, 'swish', 1], [T.ferve, 'blip', 1], [T.engrossar, 'pop2', 1],
        [27.66, 'whoosh', 1], [T.joga, 'swish', 1], [T.ainda, 'shimmer', 1],
        [28.62, 'whoosh', 1], [T.fofinho, 'spin', 1], [T.molhadinho, 'shimmer', 1],
        [29.86, 'whoosh', 1], [T.entra, 'pop', 1], [T.grupo - .05, 'notif', 1], [T.receitas, 'pop2', 1], [T.whats, 'click', 1], [T.link, 'pop', 1], [T.bio, 'ding', 1],
        [T.E2 - .1, 'whoosh', 1], [T.produtos, 'pop', 1], [T.produtos + .12, 'pop2', 1], [T.cozinha, 'pop', 1], [T.bio2, 'ding', 1]
      ];
      for (let k = 0; k < 13; k += 2) S.push([T.que + k / 13 * (T.bio2 - T.que - .1), 'key', 1]);
      // ganho calibrado por efeito (residual mix − voz, passa-alta 200 Hz, RMS 10 ms vs p99 da voz): gancho ≈ −10 dB, corpo ≈ −22 dB (somas ficam em −18…−22)
      const GAIN = {"shot@0.04": 0.5997, "stamp@0.04": 2.6428, "impact@0.04": 0.3467, "thud@0.05": 0.2317, "whoosh@0.08": 0.7364, "pop@0.33": 0.7605, "swish@1.07": 2.0605, "drop@1.16": 4.1412, "tick@1.57": 1.8495, "stamp@1.77": 3.444, "error@1.79": 2.1238, "whoosh@2.47": 0.5213, "stamp@2.53": 0.8552, "error@2.55": 0.5335, "spin@2.89": 0.5273, "pop@3.11": 0.3821, "drop@3.49": 1.0768, "drop@3.61": 0.6688, "stamp@3.63": 0.6953, "error@3.65": 0.4001, "whoosh@4.36": 0.5154, "blip@4.81": 0.4287, "pop@5.75": 0.3821, "drop@6.23": 1.1275, "drop@6.37": 1.0523, "drop@6.51": 1.0644, "pop@6.53": 0.3821, "snap@6.71": 0.3865, "snap@6.85": 0.3734, "snap@6.99": 0.3821, "pop@7.19": 0.3821, "swish@7.84": 0.5358, "drop@7.95": 1.0402, "click@8.39": 0.3606, "zap@8.42": 0.5036, "spin@8.47": 0.5585, "shimmer@8.77": 0.6591, "ding@9.03": 0.47, "whoosh@9.47": 0.4076, "swish@9.57": 0.4406, "drop@10.15": 1.0768, "swish@10.67": 0.5236, "pop@11.15": 0.3821, "pop@11.35": 0.3821, "swish@11.50": 0.5176, "swish@12.04": 0.5116, "pop@12.63": 0.3821, "pop2@12.97": 0.7114, "swish@13.25": 0.5116, "drop@13.30": 1.0283, "tick@13.83": 0.4488, "ding@14.15": 0.47, "whoosh@14.53": 0.5716, "pop@14.79": 0.3821, "pop@15.37": 0.3821, "tick@15.39": 0.4437, "shimmer@15.81": 0.6591, "swish@16.31": 0.5236, "whoosh@17.15": 0.5586, "click@17.25": 0.3606, "pop@17.35": 0.3821, "tick@17.57": 0.4488, "ding@17.93": 0.47, "pop@18.59": 0.3821, "ding@18.85": 0.47, "whoosh@19.79": 0.5335, "stamp@19.99": 0.797, "click@20.09": 0.3648, "error@20.12": 0.5335, "pop@20.65": 0.3821, "ding@21.05": 0.47, "whoosh@21.67": 0.5213, "pop@21.79": 0.3821, "pop@22.39": 0.3821, "drop@22.59": 1.0644, "drop@22.81": 1.0283, "drop@23.03": 1.0402, "pop@23.75": 0.3821, "swish@24.34": 0.5296, "pop@24.95": 0.3821, "drop@25.66": 1.1018, "pop2@26.03": 0.7114, "swish@26.34": 0.5176, "blip@26.71": 0.4287, "pop2@27.19": 0.7114, "whoosh@27.63": 0.5335, "swish@27.73": 0.5116, "shimmer@27.99": 0.6591, "whoosh@28.59": 0.5154, "spin@28.67": 0.5334, "shimmer@29.19": 0.6591, "whoosh@29.83": 0.5095, "pop@29.91": 0.3821, "notif@30.26": 0.4238, "pop2@30.69": 0.7114, "click@31.31": 0.3606, "pop@32.11": 0.3821, "ding@32.59": 0.47, "whoosh@33.03": 0.5213, "pop@33.33": 0.3821, "pop2@33.45": 0.7114, "pop@33.89": 0.3821, "ding@35.31": 0.47, "key@34.27": 0.5585, "key@34.41": 0.6793, "key@34.56": 0.6124, "key@34.70": 0.5985, "key@34.85": 0.5849, "key@34.99": 0.6951, "key@35.14": 0.6413};
      const BASE = { shot: .5, stamp: .4, impact: .05, thud: .05, whoosh: .3, pop: .3, pop2: .3, swish: .5, drop: .3, tick: .4, error: .3, spin: .4, blip: .3, snap: .3, click: .4, zap: .3, shimmer: .5, ding: .3, notif: .3, key: .4 };
      S.forEach(([tt, n, v]) => { const t0 = Math.max(0, tt - .03), k = `${n}@${t0.toFixed(2)}`; cue(t0, n, v * (k in GAIN ? GAIN[k] : BASE[n] || .3)); });
    },
    seek(t) {
      TT = t;
      const [cx, cy, z, sx, sy, zb] = cam(t); CZ = z; CY = cy; CX = cx; CZB = zb;
      LW = 4.2 / z * Math.min(z, 1.2);
      V = { x0: cx - 560 / z, x1: cx + 560 / z, y0: cy - 980 / z, y1: cy + 980 / z };
      const W = () => X.setTransform(z, 0, 0, z, 540 - cx * z + sx, 960 - cy * z + sy);
      const DBG = window.DBG; // depuração (só para medir distâncias): 'obj' = só objetos, 'tit' = só títulos
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = DBG ? '#ff00ff' : '#b8793a'; X.fillRect(0, 0, 1080, 1920);
      W();
      if (!DBG) { wall(Math.max(V.x0, ZA - 3000), V.y0, Math.min(V.x1, ZI - 30), V.y1, t); ctaWall(Math.max(V.x0, ZI - 30), V.y0, V.x1, V.y1, t); }
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(-60, 304, 1200, 1700); X.clip(); W();
      if (!DBG) counter(ZA - 3000, ZI - 30, t);
      if (DBG === 'tit') { X.restore(); X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.beginPath(); X.rect(0, window.DBGCLIP || 292, 1080, 1700); X.clip(); hookText(t); labelsText(t); X.restore(); return; }
      if (DBG === 'obj') DBGOBJ = true;
      hookScene(t); mixerScene(t); blenderScene(t); bowlScene(t); ovenScene(t); doorScene(t); stoveScene(t); pourScene(t); sliceScene(t); ctaF(t);
      X.restore();
      X.setTransform(1, 0, 0, 1, 0, 0);
      if (DBG === 'obj') { X.save(); X.beginPath(); X.rect(0, 312, 1080, 1700); X.clip(); if (t < 2.6) hookX(t); if (t > 2.5 && t < 4.5) mixerNo(t); X.restore(); DBGOBJ = false; return; }
      for (let k = 0; k < 18; k++) { const u = (t * .06 + rnd(k * 9.3)) % 1, y = 1500 - u * 1140; X.fillStyle = `rgba(255,240,200,${.5 * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(80 + rnd(k * 2.7) * 880 + Math.sin(t * .8 + k) * 20, y, 2 + rnd(k) * 3, 0, TAU); X.fill(); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(40,25,10,0)'); vg.addColorStop(1, 'rgba(40,25,10,.28)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      for (const tf of [.04, T.pesado, T.para, T.batedeira, T.liso, T.nao, T.fofinho]) { const fl = 1 - p(t, tf, .18); if (t > tf && fl > 0) { X.fillStyle = `rgba(255,255,255,${.18 * fl})`; X.fillRect(0, 0, 1080, 1920); } }
      X.save(); X.beginPath(); X.rect(0, 312, 1080, 1700); X.clip();
      if (t < 2.6) hookX(t);
      if (t > 2.5 && t < 4.5) mixerNo(t);
      X.restore(); X.save(); X.beginPath(); X.rect(0, 292, 1080, 1700); X.clip();
      hookText(t); labelsText(t);
      X.restore();
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
