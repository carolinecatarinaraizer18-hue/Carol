// Batata frita sequinha — Animação Premium (Canvas 2D). Um mundo só, câmera que anda por uma cozinha de lanchonete/diner retrô:
// parede verde-menta listrada com neon âmbar, friso cromado + faixa vermelha, azulejo xadrez preto e branco, bancada de inox escovado,
// frente de inox canelado com banquetas vermelhas giratórias, piso xadrez. Panela funda de fritura com cesto de arame, termômetro de mostrador.
// ZA cone murcho (gancho) · ZS degraus (passo pulado) · ZB tábua/tigela de gelo/pano · ZC fritadeira, grade, tigela de sal · ZH cone herói · ZI CTA vermelho.
// legenda: o agrupamento do motor junta palavras curtas ao grupo anterior mesmo depois de ponto final.
// Aqui só reparte os grupos no fim de frase (. ! ? :) — sem mexer em textos/tempos nem no motor.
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
  let X, T = {}, TT = 0, LW = 4, DUR = 34.72, V = { x0: 0, y0: 0, x1: 1080, y1: 1920 }, CZ = 1, CY = 960, CX = 540, KY = .4;
  const WHITEE = ['#ffffff', '#eef1f4', '#b4bcc6'];
  const TERRA = ['#f5a57c', '#d0663a', '#8a3416'], TERRAD = ['#e98b5e', '#b9542c', '#6e2a10'];
  const LEAF = ['#c6ec9e', '#5fae3c', '#2b6a1a'], KETTLE = ['#bff0a8', '#3f9e4a', '#1d5a26'];
  const WOOD = ['#f0c48c', '#c08448', '#6e4220'], WOODL = ['#f7dcb0', '#d9a86a', '#94602e'];
  const ALU = ['#ffffff', '#c7ced6', '#78828d'], STEEL = ['#fbfcfd', '#c3cad2', '#6f7882'], INOX = ['#f6f8fa', '#bcc4cc', '#6b747d'];
  const BRASS = ['#fff1b8', '#e3b44c', '#94681a'], GOLD = ['#fff1a8', '#f2c33d', '#b07d12'];
  const REDP = ['#ff8a80', '#E53935', '#9e1c19'], GREEN = ['#a8eec0', '#2fae6a', '#137043'];
  const DARKG = ['#5a606a', '#2a2e34', '#0e1013'], GLASSP = ['#f6fcff', '#d6e8f0', '#8fb0c0'];
  const GARL = ['#ffffff', '#f4ecdc', '#cdb995'], GARLG = ['#ffe9a8', '#e8a640', '#9a5a12'];
  const OILC = ['#fff1a0', '#f2c43c', '#b07a10'], BAKE = ['#5a5f68', '#26292e', '#0c0d10'], MUSH = ['#fbf9f2', '#ddd7c6', '#a69e88'];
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
  const rotPt = (x, y, rot, s, px, py) => [x + (px * Math.cos(rot) - py * Math.sin(rot)) * s, y + (px * Math.sin(rot) + py * Math.cos(rot)) * s];

  // ---------- paletas da batata e da lanchonete ----------
  const RAWP = ['#fffbe8', '#f3e4ae', '#c4ad72'], SOGP = ['#fdf6d2', '#e2d394', '#9f9160'], COOKP = ['#fff3bc', '#f3d47a', '#bf9640'], GOLDP = ['#ffe891', '#f3a72c', '#a2560a'];
  const KRAFT = ['#f2d6a8', '#c99c62', '#80562a'], KETCH = ['#ff8f80', '#d9281e', '#7c0f09'], MUSTP = ['#fff59a', '#f2c418', '#9c7404'];
  const BLK = ['#60656c', '#26292e', '#0b0c0e'], CHROME = ['#ffffff', '#cdd3da', '#6d7780'], VINYL = ['#ff7d72', '#e0302a', '#8c1410'];
  const fryPal = u => u <= 1 ? mixP(RAWP, COOKP, cl(u)) : mixP(COOKP, GOLDP, cl(u - 1));
  const ZA = 0, ZS = 1250, ZB = 2600, ZC = 4100, ZH = 6050, ZI = 7500;
  const RAIL = 600, STR = 640, CT = 820, LIP = 1090, CAB = 1126, FL = 1800;
  const SXw = wx => 540 + (wx - CX) * CZ;

  // ---------- cenário ----------
  function wall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(0, y0, 0, RAIL); g.addColorStop(0, '#6fc4ad'); g.addColorStop(1, '#b2e8d6');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, RAIL - y0);
    for (let x = Math.floor(x0 / 64) * 64; x < x1; x += 64) { X.fillStyle = 'rgba(255,255,255,.14)'; X.fillRect(x, y0, 32, RAIL - y0); X.fillStyle = 'rgba(20,90,70,.07)'; X.fillRect(x + 30, y0, 3, RAIL - y0); }
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, RAIL - y0); X.clip();
    X.fillStyle = 'rgba(255,246,214,.17)';
    for (let bx = Math.floor(x0 / 700) * 700 - 700; bx < x1 + 400; bx += 700) { const sh = Math.sin(t * .4 + bx * .01) * 24; X.beginPath(); X.moveTo(bx + sh, y0); X.lineTo(bx + 200 + sh, y0); X.lineTo(bx - 130 + sh, RAIL); X.lineTo(bx - 330 + sh, RAIL); X.closePath(); X.fill(); }
    X.restore();
    const cg = X.createLinearGradient(0, RAIL, 0, RAIL + 16); cg.addColorStop(0, '#ffffff'); cg.addColorStop(.5, '#8f99a4'); cg.addColorStop(1, '#e8ecf0'); X.fillStyle = cg; X.fillRect(x0, RAIL, x1 - x0, 16);
    const rg = X.createLinearGradient(0, RAIL + 16, 0, STR); rg.addColorStop(0, '#ff6e62'); rg.addColorStop(.5, RED); rg.addColorStop(1, '#a01c18'); X.fillStyle = rg; X.fillRect(x0, RAIL + 16, x1 - x0, STR - RAIL - 16);
    X.fillStyle = 'rgba(255,220,210,.5)'; X.fillRect(x0, RAIL + 20, x1 - x0, 3);
    line([x0, RAIL, x1, RAIL], 3.5, INK); line([x0, RAIL + 16, x1, RAIL + 16], 2.5, INK); line([x0, STR, x1, STR], 3.5, INK);
    const tw = 45;
    X.fillStyle = '#3a3d42'; X.fillRect(x0, STR, x1 - x0, CT - STR);
    for (let r = 0; r < 4; r++) for (let x = Math.floor(x0 / tw) * tw; x < x1; x += tw) {
      const y = STR + r * tw, dark = (Math.round(x / tw) + r) % 2 === 0;
      const gg = X.createLinearGradient(x, y, x + tw, y + tw);
      if (dark) { gg.addColorStop(0, '#3b3f46'); gg.addColorStop(1, '#121417'); } else { gg.addColorStop(0, '#ffffff'); gg.addColorStop(1, '#dfe3e8'); }
      X.fillStyle = gg; X.fillRect(x + 1.5, y + 1.5, tw - 3, tw - 3);
      X.fillStyle = dark ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.9)'; X.fillRect(x + 6, y + 6, tw * .35, 3);
    }
    X.fillStyle = 'rgba(30,20,10,.2)'; X.fillRect(x0, CT - 26, x1 - x0, 26);
  }
  function neon(x, y, t, word, k = 0) {
    if (!vis(x - 260, y - 120, x + 260, y + 120)) return;
    const fl = .82 + .18 * Math.sin(t * 9 + k) * Math.sin(t * 2.3 + k * 2);
    glow(x, y, 300, '255,180,70', .2 * fl);
    for (const bx of [-150, 150]) { line([x + bx, y - 52, x + bx, y - 38], 6, INK); surf(ell(x + bx, y - 54, 8, 8), x + bx - 8, y - 62, 16, 16, CHROME, { hatch: false, lw: .5 }); }
    X.save(); X.font = `italic 800 92px 'Inter Tight',sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round';
    for (const [w, c] of [[26, `rgba(255,150,40,${.16 * fl})`], [14, `rgba(255,175,60,${.35 * fl})`], [7, `rgba(255,214,120,${.9 * fl})`], [2.5, `rgba(255,250,225,${fl})`]]) { X.lineWidth = w; X.strokeStyle = c; X.strokeText(word, x, y); }
    X.restore();
  }
  function stool(x, t, k) {
    const y = 1540;
    if (!vis(x - 140, y - 60, x + 140, 1920)) return;
    shadow(x, FL + 40, 120, 18, .35);
    surf(rr(x - 13, y + 10, 26, FL + 40 - y - 10, 8), x - 13, y + 10, 26, FL + 30 - y, CHROME, { hatch: false, specA: .9 });
    surf(ell(x, FL + 40, 70, 16), x - 70, FL + 24, 140, 32, CHROME, { hatch: false, lw: .7 });
    surf(rr(x - 118, y - 4, 236, 30, 12), x - 118, y - 4, 236, 30, CHROME, { hatch: false, spec: false, rim: false, lw: .8 });
    const seat = ell(x, y - 6, 120, 36);
    surf(seat, x - 120, y - 42, 240, 72, VINYL, { hatch: false, specA: .5, lw: .9 });
    X.save(); X.beginPath(); seat(); X.clip();
    const ang = t * .9 + k * 1.7;
    for (let s = 0; s < 6; s++) { const a = ang + s * TAU / 6; line([x, y - 6, x + Math.cos(a) * 120, y - 6 + Math.sin(a) * 36], 2.5, 'rgba(110,10,8,.45)'); }
    X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(x + Math.cos(ang) * 50, y - 16 + Math.sin(ang) * 10, 36, 9, 0, 0, TAU); X.fill();
    X.restore();
    surf(ell(x, y - 6, 16, 6), x - 16, y - 12, 32, 12, CHROME, { hatch: false, lw: .5 });
  }
  function counter(x0, x1, t) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CT, x1, 1920)) return;
    const g = X.createLinearGradient(0, CT, 0, LIP); g.addColorStop(0, '#8f99a3'); g.addColorStop(.3, '#dde2e7'); g.addColorStop(.7, '#c7ced5'); g.addColorStop(1, '#eef1f4');
    X.fillStyle = g; X.fillRect(x0, CT, x1 - x0, LIP - CT);
    X.save(); X.beginPath(); X.rect(x0, CT, x1 - x0, LIP - CT); X.clip();
    for (let j = 0; j < 46; j++) { const y = CT + 4 + rnd(j * 3.7) * (LIP - CT - 8); X.fillStyle = j % 2 ? 'rgba(255,255,255,.35)' : 'rgba(60,70,80,.12)'; X.fillRect(x0, y, x1 - x0, 1.2); }
    for (let bx = Math.floor(x0 / 900) * 900 - 900; bx < x1 + 300; bx += 900) { glow(bx + 300, CT + 60, 260, '255,190,90', .16); }
    const sw = ((t * 220) % 1600) - 400;
    for (let bx = Math.floor(x0 / 1600) * 1600; bx < x1 + 400; bx += 1600) { X.fillStyle = 'rgba(255,255,255,.18)'; X.beginPath(); X.moveTo(bx + sw, CT); X.lineTo(bx + sw + 90, CT); X.lineTo(bx + sw - 40, LIP); X.lineTo(bx + sw - 130, LIP); X.closePath(); X.fill(); }
    X.restore();
    line([x0, CT, x1, CT], LW, INK);
    const g2 = X.createLinearGradient(0, LIP, 0, CAB); g2.addColorStop(0, '#ffffff'); g2.addColorStop(.45, '#a9b2bb'); g2.addColorStop(1, '#5e6770'); X.fillStyle = g2; X.fillRect(x0, LIP, x1 - x0, CAB - LIP);
    line([x0, LIP + 6, x1, LIP + 6], 3, 'rgba(255,255,255,.9)'); line([x0, LIP, x1, LIP], LW, INK); line([x0, CAB, x1, CAB], LW, INK);
    if (vis(x0, CAB, x1, 1920)) {
      const g3 = X.createLinearGradient(0, CAB, 0, FL); g3.addColorStop(0, '#7d8791'); g3.addColorStop(.4, '#c9d0d7'); g3.addColorStop(1, '#8a939c'); X.fillStyle = g3; X.fillRect(x0, CAB, x1 - x0, FL - CAB);
      for (let x = Math.floor(x0 / 34) * 34; x < x1; x += 34) { X.fillStyle = 'rgba(255,255,255,.4)'; X.fillRect(x, CAB + 80, 9, FL - CAB - 110); X.fillStyle = 'rgba(40,46,54,.28)'; X.fillRect(x + 22, CAB + 80, 6, FL - CAB - 110); }
      const sw2 = ((t * 300 + 700) % 1800) - 400;
      for (let bx = Math.floor(x0 / 1800) * 1800; bx < x1 + 400; bx += 1800) { X.fillStyle = 'rgba(255,240,210,.2)'; X.fillRect(bx + sw2, CAB, 110, FL - CAB); }
      const r2 = X.createLinearGradient(0, CAB + 30, 0, CAB + 64); r2.addColorStop(0, '#ff6e62'); r2.addColorStop(.5, RED); r2.addColorStop(1, '#9e1b17'); X.fillStyle = r2; X.fillRect(x0, CAB + 30, x1 - x0, 34);
      line([x0, CAB + 30, x1, CAB + 30], 3, INK); line([x0, CAB + 64, x1, CAB + 64], 3, INK); line([x0, CAB + 36, x1, CAB + 36], 2.5, 'rgba(255,220,210,.6)');
      X.fillStyle = 'rgba(20,10,5,.25)'; X.fillRect(x0, CAB, x1 - x0, 12);
      const kg = X.createLinearGradient(0, FL - 34, 0, FL); kg.addColorStop(0, '#ffffff'); kg.addColorStop(1, '#6a737c'); X.fillStyle = kg; X.fillRect(x0, FL - 34, x1 - x0, 34); line([x0, FL - 34, x1, FL - 34], 3, INK);
      const ft = 110;
      for (let r = 0; r < 2; r++) for (let x = Math.floor(x0 / ft) * ft; x < x1; x += ft) { const y = FL + r * ft, dark = (Math.round(x / ft) + r) % 2 === 0; X.fillStyle = dark ? '#1c1e22' : '#eceff2'; X.fillRect(x, y, ft, ft); X.fillStyle = dark ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.7)'; X.fillRect(x + 10, y + 10, 40, 4); }
      line([x0, FL, x1, FL], LW, INK);
      for (let sx = Math.floor(x0 / 380) * 380 + 190; sx < x1 + 200; sx += 380) stool(sx, t, Math.round(sx / 380));
    }
  }

  // ---------- batata ----------
  function fryTip(x, y, ang, len, b, flip) { const tx = (flip ? -1 : 1) * len * .74 * b, ty = -len * lerp(1, .08, b); return [x + tx * Math.cos(ang) - ty * Math.sin(ang), y + tx * Math.sin(ang) + ty * Math.cos(ang)]; }
  function fry(x, y, ang, len, wid, pal, o = {}) {
    if (len <= 2 || wid <= 0) return;
    const b = o.bend || 0;
    X.save(); X.translate(x, y); X.rotate(ang); if (o.flip) X.scale(-1, 1); if (o.s) X.scale(o.s, o.s);
    const cyc = -len * lerp(.5, .8, b), tx = len * .74 * b, ty = -len * lerp(1, .08, b), N = 10, L = [], R = [];
    for (let i = 0; i <= N; i++) {
      const s = i / N, px = s * s * tx, py = 2 * (1 - s) * s * cyc + s * s * ty;
      const dx = 2 * s * tx, dy = 2 * (1 - s) * cyc + 2 * s * (ty - cyc), l = Math.hypot(dx, dy) || 1, ww = wid / 2 * (1 - .07 * s);
      L.push([px - dy / l * ww, py + dx / l * ww]); R.push([px + dy / l * ww, py - dx / l * ww]);
    }
    const path = () => { X.moveTo(L[0][0], L[0][1]); for (let i = 1; i <= N; i++) X.lineTo(L[i][0], L[i][1]); for (let i = N; i >= 0; i--) X.lineTo(R[i][0], R[i][1]); X.closePath(); };
    let a0 = 1e9, b0 = 1e9, a1 = -1e9, b1 = -1e9; for (const q of L.concat(R)) { a0 = Math.min(a0, q[0]); b0 = Math.min(b0, q[1]); a1 = Math.max(a1, q[0]); b1 = Math.max(b1, q[1]); }
    surf(path, a0, b0, a1 - a0, b1 - b0, pal, { hatch: false, spec: false, rim: o.rim !== false, rimC: o.oily ? 'rgba(255,240,170,.55)' : 'rgba(255,210,130,.5)', lw: o.lw || .72 });
    X.save(); X.beginPath(); path(); X.clip();
    X.beginPath(); for (let i = 0; i <= N; i++) { const px = lerp(L[i][0], R[i][0], .25), py = lerp(L[i][1], R[i][1], .25); i ? X.lineTo(px, py) : X.moveTo(px, py); }
    X.lineWidth = wid * .3; X.strokeStyle = 'rgba(90,45,0,.16)'; X.stroke();
    X.beginPath(); for (let i = 1; i < N; i++) { const px = lerp(R[i][0], L[i][0], .26), py = lerp(R[i][1], L[i][1], .26); i > 1 ? X.lineTo(px, py) : X.moveTo(px, py); }
    X.lineWidth = Math.max(2, wid * .14); X.lineCap = 'round'; X.strokeStyle = `rgba(255,255,255,${o.oily ? .9 : .6})`; X.stroke();
    const sd = o.seed || 1;
    if (o.crisp) for (let k = 0; k < 14; k++) { const i = 1 + Math.floor(rnd(sd + k * 1.3) * (N - 1)), u = rnd(sd + k * 2.1); X.fillStyle = k % 3 ? `rgba(150,72,8,${.35 * o.crisp})` : `rgba(255,236,170,${.7 * o.crisp})`; X.beginPath(); X.arc(lerp(L[i][0], R[i][0], u), lerp(L[i][1], R[i][1], u), 1.6 + rnd(k + sd) * 2.2, 0, TAU); X.fill(); }
    if (o.salt) for (let k = 0; k < 9; k++) { const i = 1 + Math.floor(rnd(sd * 3 + k) * (N - 1)), u = rnd(sd + k * 4.7); X.fillStyle = `rgba(255,255,255,${o.salt})`; X.fillRect(lerp(L[i][0], R[i][0], u) - 2, lerp(L[i][1], R[i][1], u) - 2, 4, 4); }
    if (o.oily) { X.fillStyle = 'rgba(255,226,110,.22)'; X.fillRect(a0, b0, a1 - a0, b1 - b0); for (let k = 0; k < 3; k++) { const i = 2 + k * 3, px = lerp(R[i][0], L[i][0], .35), py = lerp(R[i][1], L[i][1], .35); X.fillStyle = 'rgba(255,255,255,.75)'; X.beginPath(); X.ellipse(px, py, wid * .16, wid * .3, ang, 0, TAU); X.fill(); } }
    if (o.wet) for (let k = 0; k < 4; k++) { const i = 2 + k * 2, px = lerp(R[i][0], L[i][0], .5), py = lerp(R[i][1], L[i][1], .5); X.fillStyle = `rgba(190,230,255,${.85 * o.wet})`; X.beginPath(); X.arc(px, py, wid * .17, 0, TAU); X.fill(); X.fillStyle = `rgba(255,255,255,${o.wet})`; X.beginPath(); X.arc(px - 2, py - 2, wid * .07, 0, TAU); X.fill(); }
    X.restore();
    X.save(); X.beginPath(); X.moveTo(L[N][0], L[N][1]); X.lineTo(R[N][0], R[N][1]); X.lineTo(lerp(R[N][0], R[N - 1][0], .5), lerp(R[N][1], R[N - 1][1], .5)); X.lineTo(lerp(L[N][0], L[N - 1][0], .5), lerp(L[N][1], L[N - 1][1], .5)); X.closePath();
    X.fillStyle = mix(pal[0], '#ffffff', .35); X.globalAlpha *= .75; X.fill(); X.restore();
    X.restore();
  }
  function oilDrop(x, y, s, a = 1) {
    if (a <= 0 || s <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    const dp = () => { X.moveTo(0, -16); X.quadraticCurveTo(11, 0, 9, 7); X.arc(0, 7, 9, 0, Math.PI); X.quadraticCurveTo(-11, 0, 0, -16); X.closePath(); };
    surf(dp, -10, -16, 20, 32, ['#fff6b0', '#f1c232', '#a57406'], { hatch: false, rim: false, lw: .5, specA: .9 }); X.restore();
  }
  function waterDrop(x, y, s, a = 1) {
    if (a <= 0 || s <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    const dp = () => { X.moveTo(0, -14); X.quadraticCurveTo(10, 0, 8, 6); X.arc(0, 6, 8, 0, Math.PI); X.quadraticCurveTo(-10, 0, 0, -14); X.closePath(); };
    surf(dp, -9, -14, 18, 28, ['#ffffff', '#bfe6fb', '#5aa6d6'], { hatch: false, rim: false, lw: .45, specA: 1 }); X.restore();
  }

  // ---------- cone de papel kraft com suporte cromado ----------
  function napkin(t, stain) {
    const np = poly([-262, -16, 262, -16, 312, 50, -312, 50]);
    surf(np, -312, -16, 624, 66, ['#ffffff', '#f6f3ec', '#d6d0c2'], { hatch: false, specA: .35, lw: .8 });
    X.save(); X.beginPath(); np(); X.clip();
    X.strokeStyle = 'rgba(160,150,130,.5)'; X.lineWidth = 2; X.setLineDash([6, 5]); X.beginPath(); X.moveTo(-240, -6); X.lineTo(240, -6); X.lineTo(282, 40); X.lineTo(-282, 40); X.closePath(); X.stroke(); X.setLineDash([]);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(170,160,140,.28)'; X.beginPath(); X.arc(-280 + rnd(k * 1.9) * 560, -10 + rnd(k * 3.1) * 56, 2, 0, TAU); X.fill(); }
    if (stain > 0) [[-150, 14, 70], [40, 24, 92], [170, 10, 60], [-40, 6, 50], [230, 30, 44]].forEach(([sx, sy, r], k) => {
      const u = E.o(cl(stain * 1.3 - k * .12)); if (u <= 0) return; const rr2 = r * u;
      X.save(); X.translate(sx, sy); X.scale(1, .34);
      X.beginPath(); for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU, q = rr2 * (1 + .14 * Math.sin(a * 3 + k)); i ? X.lineTo(Math.cos(a) * q, Math.sin(a) * q) : X.moveTo(Math.cos(a) * q, Math.sin(a) * q); } X.closePath();
      X.fillStyle = 'rgba(222,170,48,.42)'; X.fill(); X.lineWidth = 5; X.strokeStyle = 'rgba(170,112,20,.4)'; X.stroke();
      X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.ellipse(-rr2 * .3, -rr2 * .3, rr2 * .25, rr2 * .12, 0, 0, TAU); X.fill(); X.restore();
    });
    X.restore();
  }
  function coneBody(fill) {
    const body = () => { X.moveTo(-150, -400); X.ellipse(0, -400, 150, 36, 0, Math.PI, 0, true); X.lineTo(10, -36); X.quadraticCurveTo(0, -24, -10, -36); X.closePath(); };
    surf(body, -150, -400, 300, 380, KRAFT, { specA: .4 });
    X.save(); X.beginPath(); body(); X.clip();
    X.strokeStyle = 'rgba(120,80,30,.22)'; X.lineWidth = 2; for (let k = 0; k < 16; k++) { const x = -130 + rnd(k * 2.3) * 260, y = -380 + rnd(k * 1.7) * 300; X.beginPath(); X.moveTo(x, y); X.lineTo(x + 14, y + 5); X.stroke(); }
    X.lineWidth = 12; X.strokeStyle = RED; X.beginPath(); X.ellipse(0, -362, 140, 33, 0, .05 * Math.PI, .95 * Math.PI); X.stroke();
    X.lineWidth = 5; X.beginPath(); X.ellipse(0, -338, 134, 31, 0, .05 * Math.PI, .95 * Math.PI); X.stroke();
    X.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 7; k++) { const a = .12 * Math.PI + k * .11 * Math.PI; X.beginPath(); X.arc(Math.cos(a) * 140, -362 + Math.sin(a) * 33, 3, 0, TAU); X.fill(); }
    line([-46, -392, 4, -44], 3, 'rgba(90,55,20,.55)'); line([-40, -392, 9, -50], 4, 'rgba(255,236,200,.5)');
    X.restore();
    X.beginPath(); X.ellipse(0, -400, 150, 36, 0, 0, Math.PI); X.lineWidth = 10 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 10; X.strokeStyle = '#f4dcb2'; X.stroke();
  }
  function coneHolderBack() {
    X.beginPath(); X.ellipse(0, -230, 98, 24, 0, Math.PI, 0); X.lineWidth = 8 + LW * 1.6; X.strokeStyle = INK; X.stroke(); X.lineWidth = 8; X.strokeStyle = '#aeb6bf'; X.stroke();
    for (const lx of [-1, 1]) { line([lx * 92, -226, lx * 136, -4], 9 + LW * 1.6, INK); line([lx * 92, -226, lx * 136, -4], 9, '#d7dce2'); surf(ell(lx * 136, -4, 15, 8), lx * 136 - 15, -12, 30, 16, CHROME, { hatch: false, lw: .5 }); }
  }
  function coneHolderFront() {
    X.beginPath(); X.ellipse(0, -230, 98, 24, 0, 0, Math.PI); X.lineWidth = 9 + LW * 1.6; X.strokeStyle = INK; X.stroke(); X.lineWidth = 9; const g = X.createLinearGradient(-98, 0, 98, 0); g.addColorStop(0, '#7f8994'); g.addColorStop(.3, '#ffffff'); g.addColorStop(1, '#8a939c'); X.strokeStyle = g; X.stroke();
  }
  function cone(x, by, s, fries, front, t, under) {
    X.save(); X.translate(x, by); X.scale(s, s);
    if (under) under();
    shadow(0, 8, 210, 34, .32);
    coneHolderBack();
    const ig = X.createLinearGradient(0, -436, 0, -364); ig.addColorStop(0, '#5a3a18'); ig.addColorStop(1, '#a8783e');
    X.fillStyle = ig; X.beginPath(); X.ellipse(0, -400, 150, 36, 0, 0, TAU); X.fill();
    for (const f of fries) fry(f.x, -400 + f.y, f.a, f.l, f.w, f.pal, f.o);
    coneBody();
    coneHolderFront();
    if (front) front();
    X.restore();
  }

  // ---------- frascos genéricos de ketchup e mostarda ----------
  function squeeze(x, by, s, pal, t, k) {
    X.save(); X.translate(x, by); X.scale(s, s); X.rotate(Math.sin(t * 1.3 + k) * .015);
    shadow(0, 4, 70, 12, .35);
    const bd = () => { X.moveTo(-44, 0); X.lineTo(-48, -170); X.quadraticCurveTo(-48, -200, -26, -206); X.lineTo(26, -206); X.quadraticCurveTo(48, -200, 48, -170); X.lineTo(44, 0); X.closePath(); };
    surf(bd, -48, -206, 96, 206, pal, { specA: .7 });
    surf(rr(-34, -130, 68, 70, 10), -34, -130, 68, 70, ['#ffffff', '#fbf6ea', '#d8cfbb'], { hatch: false, spec: false, rim: false, lw: .6 });
    X.save(); X.translate(0, -95); for (let i = 0; i < 4; i++) line([-22, -18 + i * 12, 22, -18 + i * 12], 4, i % 2 ? pal[1] : 'rgba(30,22,18,.25)'); X.restore();
    surf(rr(-28, -232, 56, 30, 8), -28, -232, 56, 30, ['#ffffff', '#f2f2f2', '#b9bec4'], { hatch: false, lw: .7 });
    surf(poly([-10, -232, 10, -232, 4, -282, -4, -282]), -10, -282, 20, 50, ['#ffffff', '#f2f2f2', '#b9bec4'], { hatch: false, lw: .6, spec: false });
    surf(ell(0, -284, 6, 4), -6, -288, 12, 8, pal, { hatch: false, lw: .4, spec: false, rim: false });
    X.restore();
  }

  // ---------- 1. gancho: cone de batata murcha (ZA) ----------
  const HF = [], HFF = [], BS = [], BF = [], RF = [], SF = [], GF = [], TF = [], WF = [];
  const MF = { x: 18, y: -392, l: 196, w: 38 };
  function murchaFry(t) {
    const bend0 = .2 + .03 * Math.sin(t * 4), u = E.back(p(t, T.murcha - .03, .34)), bend = Math.min(.98, lerp(bend0, .95, u));
    const f = p(t, T.murcha + .42, .4), land = p(t, T.murcha + .82, .3);
    if (f <= 0) { fry(MF.x, MF.y, .08 + .2 * u, MF.l, MF.w, SOGP, { bend, oily: 1, seed: 7 }); return fryTip(MF.x, MF.y, .08 + .2 * u, MF.l, bend, false); }
    const [px, py] = arcP(E.i(f), MF.x, MF.y, 200, -14, 0), sq = bump(t, T.murcha + .82, .3);
    const ang = lerp(.28, -1.45, E.io(f)), b = lerp(.95, .3, E.o(land)) - .1 * sq;
    X.save(); X.translate(px, py); X.scale(1 + .1 * sq, 1 - .14 * sq); fry(0, 0, ang, MF.l, MF.w, SOGP, { bend: b, oily: 1, seed: 7 }); X.restore();
    if (land > 0) { X.save(); X.globalAlpha = .45 * E.o(land); X.fillStyle = '#e0ac30'; X.beginPath(); X.ellipse(110, -4, 90 * E.o(land), 12, 0, 0, TAU); X.fill(); X.restore(); }
    return fryTip(px, py, ang, MF.l, b, false);
  }
  function hookScene(t) {
    if (t > 3.0 || !vis(ZA - 100, 0, ZA + 1180, 1920)) return;
    X.save(); X.translate(ZA, 0);
    squeeze(150, 1000, .78, MUSTP, t, 1); squeeze(930, 1030, .84, KETCH, t, 2);
    const sc = 1 + .07 * (1 - E.back(p(t, 0, .34)));
    const bob = 1 + .03 * bump(t, T.batata - .03, .3) + .05 * bump(t, T.murcha - .03, .3) + .03 * bump(t, T.ench - .03, .3);
    const stain = p(t, T.ench - .08, 1.0);
    cone(540, 1052, .95 * sc * bob, HF, () => {
      const tips = [];
      HFF.forEach((f, k) => { const a = f.a + Math.sin(t * 3 + k) * .03; fry(f.x, f.y, a, f.l, f.w, SOGP, { bend: f.b, flip: f.flip, oily: 1, seed: 11 + k }); tips.push(fryTip(f.x, f.y, a, f.l, f.b, f.flip)); });
      tips.push(murchaFry(t));
      if (t > T.ench - .1) tips.forEach(([tx, ty], k) => {
        for (let c = 0; c < 3; c++) { const ph = (t - T.ench + .06 - k * .11 - c * .5) / .5; if (ph < 0 || ph > 1) continue; const yy = lerp(ty + 10, -4, ph * ph); oilDrop(tx, yy, 1.1, ph < .9 ? 1 : (1 - ph) * 10); }
        const sp = (t - T.ench - k * .11) % .5; if (t > T.ench + .4) { X.save(); X.globalAlpha = .6 * (1 - sp / .5); X.strokeStyle = '#d99a1c'; X.lineWidth = 3; X.beginPath(); X.ellipse(tx, -4, 10 + 30 * sp, 4 + 8 * sp, 0, 0, TAU); X.stroke(); X.restore(); }
      });
    }, t, () => napkin(t, stain));
    for (let k = 0; k < 12; k++) { const u = p(t, 0, .6); if (u >= 1) break; const a = Math.PI + k / 11 * Math.PI; sparkle(540 + Math.cos(a) * (300 + 160 * u), 920 + Math.sin(a) * (60 + 140 * u), .7 * (1 - u)); }
    ring(t, 540, 900, -.05, 200, 520, '#ffffff', .5);
    ring(t, 560, 760, T.murcha, 60, 260, RED, .5);
    X.restore();
  }

  // ---------- 1b. degrau que falta (ZS) ----------
  function block(x, w, h, pal, top, t, s) {
    if (s <= 0) return; const by = 1060;
    X.save(); X.translate(x + w / 2, by); X.scale(s, s); X.translate(-(x + w / 2), -by);
    shadow(x + w / 2 + 20, by + 4, w * .7, 16, .35);
    surf(poly([x + w, by - h, x + w + 40, by - h - 30, x + w + 40, by - 30, x + w, by]), x + w, by - h - 30, 40, h + 30, mixP(pal, ['#7a6a50', '#4a3a24', '#1e1612'], .35), { hatch: true, spec: false });
    surf(poly([x, by - h, x + w, by - h, x + w + 40, by - h - 30, x + 40, by - h - 30]), x, by - h - 30, w + 40, 30, mixP(pal, ['#ffffff', '#ffffff', '#ffffff'], .35), { hatch: false, spec: false });
    surf(rr(x, by - h, w, h, 6), x, by - h, w, h, pal, { specA: .45 });
    top();
    X.restore();
  }
  function stepsScene(t) {
    if (t < 2.3 || t > 4.6 || !vis(ZS, 0, ZS + 1100, 1920)) return;
    X.save(); X.translate(ZS, 0);
    const s1 = E.back(p(t, 2.5, .35)), s3 = E.back(p(t, 2.62, .35));
    block(120, 240, 140, RAWP, () => { txt('1', 240, 970, 76, { fill: INK, sw: 0 }); txt('CORTA', 240, 1030, 36, { fill: '#6a4a1a' }); }, t, s1);
    block(680, 240, 380, GOLDP, () => { txt('3', 800, 790, 96, { fill: '#ffffff', sw: 12, stroke: INK }); txt('FRITA', 800, 880, 44, { fill: '#ffffff', sw: 8, stroke: INK }); }, t, s3);
    // degrau do meio: falta
    const gm = E.back(p(t, T.voce - .04, .35)), ps = E.back(p(t, T.passo - .05, .3));
    if (gm > 0) {
      X.save(); X.translate(520, 930); X.scale(gm * (1 + .08 * bump(t, T.passo - .02, .3)), gm * (1 + .08 * bump(t, T.passo - .02, .3)));
      X.fillStyle = `rgba(255,255,255,${.18 + .12 * ps})`; X.beginPath(); X.roundRect(-120, -130, 240, 260, 10); X.fill();
      X.save(); X.setLineDash([18, 12]); X.lineDashOffset = -t * 40; X.lineWidth = 8; X.strokeStyle = ps > 0 ? RED : '#ffffff'; X.beginPath(); X.roundRect(-120, -130, 240, 260, 10); X.stroke(); X.restore();
      if (ps <= 0) txt('?', 0, 0 + Math.sin(t * 6) * 6, 130 * (1 + .06 * Math.sin(t * 8)), { fill: '#ffffff', sw: 14, stroke: INK });
      else { X.save(); X.scale(ps, ps); txt('2', 0, -50, 80, { fill: RED, sw: 10, stroke: '#ffffff' }); txt('PASSO', 0, 30, 50, { fill: RED, sw: 9, stroke: '#ffffff' }); X.restore(); }
      X.restore();
    }
    // seta pulando o degrau + batatinha saltando
    const ar = p(t, T.pulando - .04, .42);
    if (ar > 0) {
      const P0 = [250, 905], P1 = [800, 655], H = 170, n = Math.floor(40 * ar), pts = [];
      for (let i = 0; i <= n; i++) { const u = i / 40; pts.push(...arcP(u, P0[0], P0[1], P1[0], P1[1], H)); }
      X.save(); X.setLineDash([16, 14]); line(pts, 14, INK); line(pts, 8, '#ffffff'); X.restore();
      if (ar >= 1) { X.save(); X.translate(P1[0], P1[1]); const [qx, qy] = arcP(.97, P0[0], P0[1], P1[0], P1[1], H); X.rotate(Math.atan2(P1[1] - qy, P1[0] - qx)); surf(poly([-30, -22, 14, 0, -30, 22]), -30, -22, 44, 44, ['#ffffff', '#f2f2f2', '#b9bec4'], { hatch: false, lw: .8 }); X.restore(); }
      const hop = p(t, T.pulando, .5), [hx, hy] = arcP(E.io(hop), P0[0], P0[1] - 30, P1[0], P1[1] - 40, H);
      fry(hx, hy + 40, -1 + 2.4 * E.io(hop), 120, 30, GOLDP, { crisp: 1, seed: 3 });
    }
    const xs = p(t, T.passo + .02, .16);
    if (xs > 0) { X.save(); X.globalAlpha = 1 - p(t, 4.15, .12); bigX(520, 930, lerp(1.4, .9, E.o(xs)) * .62, xs, 230, 200); X.restore(); ring(t, 520, 930, T.passo + .02, 100, 330, RED, .5); }
    X.restore();
  }

  // ---------- 2. tábua, faca e palitos (ZB) ----------
  const BX = ZB + 330, BY = 985, BWL = ZB + 790;
  const CHOPS = [];
  function boardW(x, y) {
    surf(rr(x - 244, y - 66, 488, 168, 30), x - 244, y - 66, 488, 168, ['#a86a30', '#7a4a1c', '#4a2a0c'], { hatch: false, spec: false });
    const top = rr(x - 244, y - 88, 488, 160, 30);
    surf(top, x - 244, y - 88, 488, 160, WOOD, { specA: .35 });
    X.save(); X.beginPath(); top(); X.clip();
    X.strokeStyle = 'rgba(110,60,20,.35)'; X.lineWidth = 2.5;
    for (let k = 0; k < 9; k++) { X.beginPath(); for (let i = 0; i <= 24; i++) { const xx = x - 250 + i * 22, yy = y - 80 + k * 18 + Math.sin(i * .5 + k) * 4; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); }
    X.fillStyle = 'rgba(110,60,20,.4)'; X.beginPath(); X.ellipse(x + 120, y + 20, 14, 7, 0, 0, TAU); X.fill();
    X.restore();
    X.beginPath(); X.ellipse(x + 200, y - 10, 18, 10, 0, 0, TAU); X.fillStyle = '#5a3412'; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
  }
  function potato(x, y, s, cuts) {
    X.save(); X.translate(x, y); X.scale(s, s);
    shadow(0, 50, 130, 18, .35);
    const pp = () => { X.moveTo(-124, 4); X.bezierCurveTo(-130, -46, -70, -70, -10, -66); X.bezierCurveTo(60, -72, 128, -50, 124, 0); X.bezierCurveTo(126, 44, 60, 60, 0, 58); X.bezierCurveTo(-70, 62, -120, 46, -124, 4); X.closePath(); };
    surf(pp, -130, -72, 260, 132, RAWP, { specA: .7 });
    X.save(); X.beginPath(); pp(); X.clip();
    X.strokeStyle = 'rgba(190,160,90,.45)'; X.lineWidth = 3; [[-80, -40, -40, 20], [10, -60, 40, 0], [70, -30, 100, 30]].forEach(([a, b, c, d]) => { X.beginPath(); X.moveTo(a, b); X.quadraticCurveTo((a + c) / 2 + 14, (b + d) / 2, c, d); X.stroke(); });
    [[-60, -10], [30, 24], [80, -20]].forEach(([a, b]) => { X.fillStyle = 'rgba(160,120,60,.6)'; X.beginPath(); X.ellipse(a, b, 5, 3, .4, 0, TAU); X.fill(); });
    for (let k = 0; k < cuts; k++) { const cx = -60 + k * 60; line([cx, -70, cx + 4, 62], 5, 'rgba(30,22,18,.75)'); line([cx + 4, -70, cx + 8, 62], 2.5, 'rgba(255,255,255,.8)'); }
    X.restore(); X.restore();
  }
  function knifeW(x, y, ang, s) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
    const bl = () => { X.moveTo(-250, 0); X.quadraticCurveTo(-230, -70, -140, -84); X.lineTo(20, -84); X.lineTo(20, 0); X.closePath(); };
    surf(bl, -250, -84, 270, 84, STEEL, { hatch: false, specA: .9 });
    line([-236, -4, 16, -4], 4, 'rgba(255,255,255,.95)'); line([-200, -58, 0, -60], 3, 'rgba(120,130,140,.5)');
    surf(rr(20, -70, 26, 62, 6), 20, -70, 26, 62, STEEL, { hatch: false, lw: .7 });
    surf(rr(44, -66, 170, 54, 22), 44, -66, 170, 54, BLK, { hatch: false, specA: .45 });
    [80, 130, 180].forEach(rx => surf(ell(rx, -39, 7, 7), rx - 7, -46, 14, 14, CHROME, { hatch: false, lw: .45 }));
    X.restore();
  }
  function boardScene(t) {
    if (t < 3.9 || t > 10.4 || !vis(BX - 300, 0, BX + 300, 1920)) return;
    boardW(BX, BY);
    const cutsDone = CHOPS.filter(c => t > c + .05).length, burst = T.palitos - .04;
    if (t < burst) potato(BX, BY - 40, 1 + .04 * Math.sin(t * 3) * 0 + .05 * CHOPS.reduce((a, c) => a + bump(t, c + .05, .2), 0), cutsDone);
    else { const pu = 1 - p(t, burst, .12); if (pu > 0) { X.save(); X.globalAlpha = pu; potato(BX, BY - 40, 1 + .15 * (1 - pu), 3); X.restore(); } }
    BS.forEach((b, k) => {
      const t0 = burst + k * .05, u = p(t, t0, .24); if (u <= 0) return;
      const dep = T.deixa + k * .05, fl = p(t, dep, .38);
      if (fl > 0) return;
      const y = lerp(BY - 150, BY + b.y, E.back(u));
      fry(BX + b.x, y, b.a, b.l, b.w, RAWP, { seed: 20 + k });
    });
    // faca
    let kx = BX + 160, ky = BY - 210, ka = -.08;
    if (t < T.palitos) { CHOPS.forEach((c, k) => { const d = bump(t, c - .1, .3); if (t > c - .25) kx = BX + 70 + (k - 1) * 60; ky -= 0; ky += 130 * d; }); }
    else { const o = E.io(p(t, T.palitos - .02, .4)); kx = lerp(BX + 130, BX + 640, o); ky = lerp(BY - 210, BY - 360, o); ka = lerp(-.08, -.5, o); }
    if (kx < BX + 600) knifeW(kx, ky, ka, .9);
    CHOPS.forEach(c => { if (t > c && t < c + .25) { const u = p(t, c, .25); for (let k = 0; k < 4; k++) sparkle(kx - 120 + k * 30, BY - 30 - 50 * u, .35 * (1 - u)); } });
  }

  // ---------- 2b. tigela de vidro com água gelada ----------
  function ice(x, y, s, rot, t, k) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    surf(poly([-28, -26, 6, -40, 40, -28, 6, -14]), -28, -40, 68, 26, ['#ffffff', '#eef9ff', '#c7e6f6'], { hatch: false, rim: false, spec: false, lw: .5 });
    surf(rr(-28, -26, 34, 50, 8), -28, -26, 34, 50, ['#ffffff', '#d9f0fb', '#8fc4e0'], { hatch: false, rim: false, lw: .5, specA: .9 });
    surf(poly([6, -14, 40, -28, 40, 14, 6, 24]), 6, -28, 34, 52, ['#e6f6ff', '#a9d6ee', '#5d9ec2'], { hatch: false, rim: false, spec: false, lw: .5 });
    line([-20, -16, -20, 10], 4, 'rgba(255,255,255,.95)');
    X.restore();
    sparkle(x + 20 * s, y - 34 * s, .32 * s * (.5 + .5 * Math.sin(t * 6 + k * 2)), .9);
  }
  function bowlScene(t) {
    if (t < 3.9 || t > 11.0 || !vis(BWL - 260, 0, BWL + 260, 1920)) return;
    const cx = BWL, by = 1062, H = 220, Rt = 222, Rb = 138, ky = .26, wy = by - 178, Rw = 204;
    const cloud = E.io(p(t, T.tira - .1, .6));
    shadow(cx, by + 6, 200, 26, .3);
    X.save(); X.translate(cx, by);
    X.fillStyle = 'rgba(215,238,248,.45)'; X.beginPath(); X.ellipse(0, -H, Rt, Rt * ky, 0, 0, TAU); X.fill();
    const wb = frust(Rw, Rb - 4, by - wy, ky);
    X.save(); X.beginPath(); wb(); X.ellipse(0, wy - by, Rw, Rw * ky, 0, 0, TAU); X.clip();
    const wg = X.createLinearGradient(0, wy - by, 0, 0); wg.addColorStop(0, mix('#9ad8f2', '#eef4f2', cloud)); wg.addColorStop(1, mix('#4aa4d0', '#c9d6d4', cloud));
    X.fillStyle = wg; X.fillRect(-Rt, -H - 60, 2 * Rt, H + 100);
    WF.forEach((f, k) => { const dep = T.deixa + k * .05, u = p(t, dep, .38); if (u < 1) return; const fly = p(t, T.depois - .12 + k * .03, .32); if (fly > 0) return; fry(f.x + Math.sin(t * 1.6 + k) * 4, f.y - by + Math.cos(t * 1.3 + k) * 3, f.a, f.l, f.w, RAWP, { seed: 30 + k, wet: .4 }); });
    X.fillStyle = `rgba(120,190,225,${.3 - .2 * cloud})`; X.fillRect(-Rt, -H - 60, 2 * Rt, H + 100);
    if (cloud > 0) { X.fillStyle = `rgba(250,250,244,${.55 * cloud})`; X.fillRect(-Rt, -H - 60, 2 * Rt, H + 100); for (let k = 0; k < 40; k++) { const u = (t * .5 + rnd(k * 3.3)) % 1; X.fillStyle = `rgba(255,255,255,${.9 * cloud * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(-170 + rnd(k * 1.7) * 340, -10 - u * 150, 3 + rnd(k) * 3, 0, TAU); X.fill(); } }
    X.restore();
    X.save(); X.beginPath(); X.ellipse(0, wy - by, Rw, Rw * ky, 0, 0, TAU); X.clip();
    const sg = X.createLinearGradient(-Rw, 0, Rw, 0); sg.addColorStop(0, mix('#c9ecfa', '#f6f8f4', cloud)); sg.addColorStop(.5, mix('#e8f8ff', '#ffffff', cloud)); sg.addColorStop(1, mix('#8fcbe6', '#dfe6e2', cloud)); X.fillStyle = sg; X.globalAlpha = .8; X.fillRect(-Rw, wy - by - 60, 2 * Rw, 120); X.globalAlpha = 1;
    X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 3; for (let k = 0; k < 3; k++) { const u = (t * .7 + k / 3) % 1; X.globalAlpha = 1 - u; X.beginPath(); X.ellipse(-30 + k * 40, wy - by, 30 + 120 * u, (30 + 120 * u) * ky, 0, 0, TAU); X.stroke(); } X.globalAlpha = 1;
    X.restore();
    X.restore();
    for (let k = 0; k < 6; k++) {
      const t0 = T.agua - .14 + k * .07, u = p(t, t0, .3); if (u <= 0) continue;
      const fx = cx - 140 + k * 56, fy = lerp(560, wy - 6 + (k % 2) * 14, E.i(u)) + (u >= 1 ? Math.sin(t * 2.2 + k) * 4 : 0);
      ice(fx, fy, .95, (k - 2.5) * .2 + (u < 1 ? (1 - u) * 2 : Math.sin(t * 1.5 + k) * .05), t, k);
      if (u >= 1) ring(t, fx, wy, t0 + .3, 10, 90, 'rgba(255,255,255,.9)', .45);
    }
    if (t > T.gelada - .05) for (let k = 0; k < 5; k++) { const u = (t * .45 + k / 5) % 1; snowflake(cx - 200 + k * 100, wy - 60 - u * 160, 12, .8 * Math.sin(u * Math.PI) * p(t, T.gelada - .05, .3)); }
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
    // palitos voando da tábua para a tigela
    BS.forEach((b, k) => {
      const dep = T.deixa + k * .05, u = p(t, dep, .38); if (u <= 0 || u >= 1) return;
      const w = WF[k], [px, py] = arcP(E.io(u), BX + b.x, BY + b.y, cx + w.x, w.y - 30, 220);
      fry(px, py, b.a + u * 3, b.l, b.w, RAWP, { seed: 20 + k });
      if (u > .85) for (let j = 0; j < 4; j++) waterDrop(cx + w.x + (j - 1.5) * 26, wy - 30 - 60 * Math.sin((u - .85) / .15 * Math.PI) - j % 2 * 10, .7, 1 - (u - .85) / .15);
    });
  }

  // ---------- 3. pano de prato xadrez ----------
  const TX = ZB + 1340, TYw = 985;
  function gingham(x0, y0, w, h, back) {
    X.fillStyle = back ? '#fbf3ea' : '#fffaf2'; X.fillRect(x0, y0, w, h);
    const c = back ? 'rgba(229,57,53,.38)' : 'rgba(229,57,53,.55)';
    X.fillStyle = c; for (let x = Math.floor(x0 / 36) * 36; x < x0 + w; x += 36) X.fillRect(x, y0, 18, h);
    for (let y = Math.floor(y0 / 36) * 36; y < y0 + h; y += 36) X.fillRect(x0, y, w, 18);
    X.strokeStyle = 'rgba(150,40,30,.12)'; X.lineWidth = 1; X.beginPath(); for (let x = Math.floor(x0 / 6) * 6; x < x0 + w; x += 6) { X.moveTo(x, y0); X.lineTo(x, y0 + h); } X.stroke();
  }
  function clothShade(x0, y0, w, h, t, ph) {
    for (let k = 0; k < 6; k++) { const xx = x0 + (k + .5) * w / 6 + Math.sin(t * .8 + k + ph) * 6; const g = X.createLinearGradient(xx - 30, 0, xx + 30, 0); g.addColorStop(0, 'rgba(80,20,10,0)'); g.addColorStop(.45, 'rgba(80,20,10,.16)'); g.addColorStop(.6, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(xx - 30, y0, 60, h); }
  }
  function towelScene(t) {
    if (t < 9.0 || t > 12.4 || !vis(TX - 380, 0, TX + 380, 1920)) return;
    X.save(); X.translate(TX, TYw);
    const fold = E.io(p(t, T.seca + .06, .42)) * (1 - E.io(p(t, T.prato + .02, .34)));
    const press = bump(t, T.bem - .04, .28) + bump(t, T.com - .02, .28);
    const wv = (x, k) => Math.sin(x * .045 + k + t * 1.3) * 3.5;
    shadow(0, 76, 360, 30, .25);
    const left = () => { X.moveTo(-330, -70 + wv(-330, 0)); for (let x = -300; x <= 0; x += 30) X.lineTo(x, -70 + wv(x, 0)); for (let x = 0; x >= -330; x -= 30) X.lineTo(x, 72 + wv(x, 2)); X.closePath(); };
    X.save(); X.beginPath(); left(); X.clip(); gingham(-340, -84, 345, 168); clothShade(-340, -84, 345, 168, t, 0); X.restore();
    X.beginPath(); left(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    for (let j = 0; j < 10; j++) { const y = -64 + j * 15, sw = Math.sin(t * 3.2 + j * .9) * 5; line([-330, y, -354, y + 2 + sw], 3.2, INK); line([-331, y, -352, y + 2 + sw], 1.4, '#fff3ea'); }
    const dry = p(t, T.prato + .05, .4);
    TF.forEach((f, k) => {
      const dep = T.depois - .12 + k * .03, u = p(t, dep, .32); if (u < 1) return;
      fry(f.x, f.y, f.a, f.l, f.w, RAWP, { seed: 40 + k, wet: 1 - p(t, T.bem - .05, .7) });
    });
    // aba do pano: tecido que curva, cede e volta
    const th = Math.PI * fold, N = 18, seg = 330 / N, P = [[0, 0]], A = [0];
    let px = 0, py = 0;
    for (let i = 1; i <= N; i++) { const s = i / N; let ph = th * Math.min(1, s * 4.2); ph -= Math.sin(th) * 1.0 * s * s; px += Math.cos(ph) * seg; py -= Math.sin(ph) * seg * .5; P.push([px, py]); A.push(ph); }
    X.save(); X.translate(0, 72); X.scale(1 + .03 * press, 1 - .12 * press); X.translate(0, -72);
    const top = i => -70 + P[i][1] + wv(P[i][0] * (1 + 2 * fold) + i * 9, 1), bot = i => 72 + P[i][1] + wv(P[i][0] * (1 + 2 * fold) + i * 9, 3);
    const fp = () => { X.moveTo(P[0][0], top(0)); for (let i = 1; i <= N; i++) X.lineTo(P[i][0], top(i)); for (let i = N; i >= 0; i--) X.lineTo(P[i][0], bot(i)); X.closePath(); };
    if (fold > .02) { X.fillStyle = `rgba(40,20,10,${.22 * Math.sin(th) + .12 * fold})`; X.save(); X.translate(8, 14); X.beginPath(); fp(); X.fill(); X.restore(); }
    X.save(); X.beginPath(); fp(); X.clip(); gingham(-360, -260, 720, 360, fold > .5); clothShade(-360, -260, 720, 360, t, 2);
    for (let i = 0; i < N; i++) { const f = Math.cos((A[i] + A[i + 1]) / 2), x0 = Math.min(P[i][0], P[i + 1][0]) - .5, w = Math.abs(P[i + 1][0] - P[i][0]) + 1;
      X.fillStyle = `rgba(60,20,10,${.38 * (1 - Math.abs(f)) * (f < 0 ? .7 : 1)})`; X.fillRect(x0, -260, w, 400);
      if (f < 0) { X.fillStyle = `rgba(255,250,240,${.16 * -f})`; X.fillRect(x0, -260, w, 400); } }
    if (fold > .8) { const k0 = cl((fold - .8) / .2);
      for (let r = 0; r < 4; r++) { const y = -52 + r * 32, g = X.createLinearGradient(0, y - 12, 0, y + 14); g.addColorStop(0, `rgba(255,255,255,${.38 * k0})`); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, `rgba(80,20,10,${.26 * k0})`); X.fillStyle = g; X.fillRect(-300, y - 12, 290, 26); } }
    X.restore();
    X.beginPath(); fp(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    for (let i = 1; i < N; i++) { const a = A[i]; if (a > .25 * Math.PI && a < .75 * Math.PI) line([P[i][0], top(i) + 8, P[i][0], bot(i) - 8], 3, 'rgba(255,255,255,.35)'); }
    const aN = A[N], dx = Math.cos(aN), dy = -Math.sin(aN) * .5, dl = Math.hypot(dx, dy) || 1;
    for (let j = 0; j < 10; j++) { const y = -64 + j * 15, sw = Math.sin(t * 3.4 + j) * 5 + 6 * Math.sin(th), x0 = P[N][0], y0 = P[N][1] + y + wv(x0 + N * 9, 1) * 0; line([x0, y0, x0 + dx / dl * 22, y0 + dy / dl * 22 + 2 + sw], 3.2, INK); line([x0, y0, x0 + dx / dl * 20, y0 + dy / dl * 20 + 2 + sw], 1.4, '#fff3ea'); }
    X.restore();
    if (press > .05) for (let k = 0; k < 10; k++) { const side = k % 2 ? 1 : -1, u = ((t - T.bem) * 2.2 + k * .1) % 1; waterDrop((side < 0 ? -350 : 10) + side * 40 * u + (k % 5) * 6, -20 + (k % 3) * 30 - 30 * Math.sin(u * Math.PI), .6, (1 - u) * cl(press * 2)); }
    if (dry > 0 && dry < 1) for (let k = 0; k < 7; k++) sparkle(-280 + k * 42, -40 + (k % 3) * 30 - 30 * dry, .5 * Math.sin(dry * Math.PI));
    X.restore();
    // palitos voando da tigela para o pano
    TF.forEach((f, k) => {
      const dep = T.depois - .12 + k * .03, u = p(t, dep, .32); if (u <= 0 || u >= 1) return;
      const w = WF[k], [px, py] = arcP(E.io(u), BWL + w.x, w.y, TX + f.x, TYw + f.y, 200);
      fry(px, py, w.a + (f.a - w.a) * u, f.l, f.w, RAWP, { seed: 40 + k, wet: 1 });
      waterDrop(px - 10, py + 30 + 40 * u, .5, 1 - u);
    });
  }

  // ---------- 4–8. panela funda de fritura, cesto de arame, termômetro (ZC) ----------
  const PX = ZC + 460, PB = 1050, PR = 228, PH = 290, PKY = .3, OILY = 795, PRO = 214, RX = ZC + 1070, RYW = 1000, SBX = ZC + 1580;
  function fryU(t) { return cl((t - 15.2) / 3.4) + cl((t - 21.3) / (T.dour - 21.3)); }
  function heat(t) { return .25 + .3 * E.io(p(t, T.morno, .4)) - .12 * E.io(p(t, T.tira2, .4)) + .6 * E.io(p(t, T.bem2 - .1, .4)); }
  function dialVal(t) {
    let v = 25 + 35 * E.io(p(t, T.oleo, .8));
    v = lerp(v, 160, E.o(p(t, T.cento - .1, T.sessenta - T.cento + .1)));
    v = lerp(v, 170, E.io(p(t, T.bem2 - .1, .6)));
    v = lerp(v, 180, E.o(p(t, T.cento2 - .1, T.oitenta - T.cento2 + .1)));
    return v;
  }
  function basketY(t) {
    let y = 585 + Math.sin(t * 1.5) * 4;
    y = lerp(y, OILY - 14, E.io(p(t, T.morno - .05, .4)));
    y = lerp(y, 540, E.io(p(t, T.tira2 - .06, .32)));
    y = lerp(y, OILY - 14, E.io(p(t, T.volta + .2, .3)));
    y = lerp(y, 560, E.io(p(t, T.ate - .05, .4)));
    return y;
  }
  const inBasket = (t, k) => !(t > T.deixa2 - .1 + k * .025 && t < T.depois2 + k * .022 + .3);
  function bubbles(cx, cy, rx, ry, n, t, sd, sz = 1, col = 'rgba(255,250,220,') {
    for (let k = 0; k < n; k++) {
      const per = .35 + rnd(sd + k * 1.1) * .45, u = ((t + rnd(sd + k * 2.3) * per) % per) / per;
      const r = Math.sqrt(rnd(sd + k * 3.7 + Math.floor((t + rnd(sd + k * 2.3) * per) / per) * .37)) * .92, a = rnd(sd + k * 5.1 + Math.floor((t + rnd(sd + k * 2.3) * per) / per) * .71) * TAU;
      const bx = cx + Math.cos(a) * rx * r, by = cy + Math.sin(a) * ry * r, br = (3 + 6 * rnd(sd + k)) * sz * (u < .85 ? E.o(u / .85) : 1 + (u - .85) * 3);
      X.save(); X.globalAlpha = u < .85 ? .9 : (1 - u) / .15; X.beginPath(); X.arc(bx, by, br, 0, TAU); X.fillStyle = col + '.35)'; X.fill(); X.lineWidth = 1.6; X.strokeStyle = col + '.95)'; X.stroke();
      X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.arc(bx - br * .35, by - br * .35, br * .28, 0, TAU); X.fill(); X.restore();
    }
  }
  function basketW(bx, by, cu, t, show, clipY) {
    X.save();
    if (clipY !== undefined) { X.beginPath(); X.rect(bx - 500, by - 500, 1000, clipY - (by - 500)); X.clip(); }
    X.translate(bx, by);
    const body = () => { X.moveTo(-168, 0); X.lineTo(-150, 200); X.ellipse(0, 200, 150, 44, 0, Math.PI, 0, true); X.lineTo(168, 0); X.ellipse(0, 0, 168, 50, 0, 0, Math.PI, true); X.closePath(); };
    X.beginPath(); body(); X.fillStyle = 'rgba(40,30,20,.32)'; X.fill();
    X.save(); X.strokeStyle = 'rgba(60,66,74,.55)'; X.lineWidth = 2; X.beginPath(); body(); X.clip();
    for (let k = -7; k <= 7; k++) { const u = k / 7; X.beginPath(); X.moveTo(u * 168, -50 * Math.sqrt(1 - u * u)); X.lineTo(u * 150, 200 - 44 * Math.sqrt(1 - u * u)); X.stroke(); }
    X.restore();
    X.beginPath(); X.ellipse(0, 0, 168, 50, 0, Math.PI, TAU); X.lineWidth = 7 + LW * 1.5; X.strokeStyle = INK; X.stroke(); X.lineWidth = 7; X.strokeStyle = '#c3cad2'; X.stroke();
    const pal = fryPal(cu), cr = cl(cu - 1);
    BF.forEach((f, k) => { if (show && !show(k)) return; fry(f.x, 190 + f.y, f.a, f.l, f.w, pal, { seed: 60 + k, crisp: cr }); });
    X.save(); X.beginPath(); body(); X.clip();
    for (let k = -7; k <= 7; k++) { const u = k / 7, xt = u * 168, yt = 50 * Math.sqrt(1 - u * u), xb = u * 150, yb = 200 + 44 * Math.sqrt(1 - u * u); line([xt, yt, xb, yb], 4, 'rgba(30,22,18,.7)'); line([xt - 1, yt, xb - 1, yb], 1.6, 'rgba(255,255,255,.75)'); }
    for (let j = 1; j <= 4; j++) { const y = j * 50, rx = lerp(168, 150, y / 200), ry = lerp(50, 44, y / 200); X.beginPath(); X.ellipse(0, y, rx, ry, 0, 0, Math.PI); X.lineWidth = 4; X.strokeStyle = 'rgba(30,22,18,.7)'; X.stroke(); X.lineWidth = 1.6; X.strokeStyle = 'rgba(255,255,255,.75)'; X.stroke(); }
    X.restore();
    X.beginPath(); body(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.beginPath(); X.ellipse(0, 0, 168, 50, 0, 0, Math.PI); X.lineWidth = 9 + LW * 1.5; X.strokeStyle = INK; X.stroke(); X.lineWidth = 9; X.strokeStyle = metalH(-168, 168); X.stroke();
    X.restore();
  }
  function basketHandle(bx, by) {
    X.save(); X.translate(bx, by);
    line([160, 6, 250, -70], 10 + LW * 1.6, INK); line([160, 6, 250, -70], 10, '#d7dce2'); line([162, 2, 248, -72], 3, '#ffffff');
    X.translate(246, -66); X.rotate(-.7); surf(rr(-6, -18, 140, 36, 16), -6, -18, 140, 36, BLK, { hatch: false, specA: .5 }); X.restore();
  }
  function dial(x, y, r, val, t) {
    shadow(x + 6, y + 10, r, r * .3, .25);
    surf(ell(x, y, r, r), x - r, y - r, 2 * r, 2 * r, CHROME, { hatch: false, specA: .7 });
    X.beginPath(); X.arc(x, y, r * .84, 0, TAU); X.fillStyle = '#fffdf6'; X.fill(); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke();
    const A = v => Math.PI * .75 + v / 200 * Math.PI * 1.5;
    X.beginPath(); X.arc(x, y, r * .7, A(150), A(200)); X.lineWidth = r * .14; X.strokeStyle = 'rgba(229,57,53,.85)'; X.stroke();
    X.beginPath(); X.arc(x, y, r * .7, A(100), A(150)); X.strokeStyle = 'rgba(242,170,40,.85)'; X.stroke();
    for (let v = 0; v <= 200; v += 20) { const a = A(v); line([x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78], v % 100 ? 2 : 4, INK); }
    txt('°C', x, y + r * .42, r * .26, { fill: INK, w: 800 });
    const a = A(val) + Math.sin(t * 20) * .01;
    line([x - Math.cos(a) * r * .15, y - Math.sin(a) * r * .15, x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72], 5, RED);
    surf(ell(x, y, r * .12, r * .12), x - r * .12, y - r * .12, r * .24, r * .24, CHROME, { hatch: false, lw: .5 });
    X.save(); X.beginPath(); X.arc(x, y, r * .84, 0, TAU); X.clip(); X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(x - r * .3, y - r * .45, r * .5, r * .2, -.4, 0, TAU); X.fill(); X.restore();
  }
  function fryerScene(t) {
    if (t < 11.6 || t > 25.1 || !vis(PX - 440, 0, PX + 480, 1920)) return;
    const h = heat(t), by = basketY(t), cu = fryU(t), sub = cl((by + 200 - OILY) / 60);
    shadow(PX, PB + 26, 300, 30, .35);
    flames(PX, PB + 8, PR * .9, 26, .45 + .55 * h, t);
    surf(rr(PX - 236, PB - 4, 472, 34, 10), PX - 236, PB - 4, 472, 34, BLK, { hatch: false, specA: .4 });
    X.save(); X.translate(PX, PB);
    const ig = X.createLinearGradient(0, -PH - PR * PKY, 0, -PH + PR * PKY); ig.addColorStop(0, '#3c434a'); ig.addColorStop(1, '#a4adb6');
    X.fillStyle = ig; X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, 0, TAU); X.fill();
    const oy = OILY - PB, og = X.createRadialGradient(-50, oy - 20, 10, 0, oy, PRO);
    og.addColorStop(0, mix('#fff0a6', '#ffd36a', h - .3)); og.addColorStop(.6, mix('#f3c84a', '#eba42a', h - .3)); og.addColorStop(1, mix('#b98a1a', '#9a5f0a', h - .3));
    X.fillStyle = og; X.beginPath(); X.ellipse(0, oy, PRO, PRO * PKY, 0, 0, TAU); X.fill();
    X.save(); X.beginPath(); X.ellipse(0, oy, PRO, PRO * PKY, 0, 0, TAU); X.clip();
    X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 5; X.lineCap = 'round';
    for (let k = 0; k < 3; k++) { X.beginPath(); for (let i = 0; i <= 20; i++) { const xx = -150 + i * 15, yy = oy - 30 + k * 22 + Math.sin(i * .6 + t * (2 + 4 * h) + k) * (2 + 4 * h); i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.globalAlpha = .5 - k * .12; X.stroke(); }
    X.globalAlpha = 1;
    if (sub > 0) {
      X.save(); X.translate(0, by - PB); const pal = fryPal(cu);
      BF.forEach((f, k) => { if (!inBasket(t, k)) return; fry(f.x, 190 + f.y, f.a, f.l, f.w, pal, { seed: 60 + k, crisp: cl(cu - 1) }); });
      X.restore();
      X.fillStyle = `rgba(232,170,40,${.5 * sub})`; X.fillRect(-PRO, oy - 80, 2 * PRO, 160);
      bubbles(0, oy + 4, 160, 46, Math.round((10 + 50 * h) * sub), t, 7, .8 + .6 * h);
    }
    bubbles(0, oy, PRO * .95, PRO * PKY * .9, Math.round(4 + 14 * h), t, 3, .7 + .5 * h);
    X.restore();
    X.restore();
    // haste do termômetro entrando no óleo
    const DX = PX - 210, DY = 600;
    line([DX + 6, DY + 70, DX + 34, OILY + 24], 12 + LW * 1.6, INK); line([DX + 6, DY + 70, DX + 34, OILY + 24], 12, '#d7dce2'); line([DX + 3, DY + 70, DX + 31, OILY + 24], 3, '#ffffff');
    if (sub < 1 || by < OILY) basketW(PX, by, cu, t, k => inBasket(t, k), OILY + (sub > 0 ? 0 : 400));
    if (sub > .05) { X.save(); X.translate(PX, OILY); bubbles(0, 0, 175, 50, Math.round(20 * h), t, 13, 1.1, 'rgba(255,246,210,'); X.restore(); }
    X.save(); X.translate(PX, PB);
    const front = frust(PR, PR, PH, PKY);
    X.beginPath(); front(); X.fillStyle = metalH(-PR, PR); X.fill();
    X.save(); X.beginPath(); front(); X.clip(); hatchR(front, -PR, -PH, 2 * PR, PH + 70);
    X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(-PR * .45, -PH * .5, 26, PH * .38, 0, 0, TAU); X.fill();
    glow(PR * .7, -PH * .4, 140, '255,180,90', .25); glow(-PR * .2, -20, 160, '255,170,80', .18 * (.4 + h));
    line([-PR, -PH + 70, PR, -PH + 70], 3, 'rgba(255,255,255,.5)');
    X.restore();
    X.beginPath(); front(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, 0, TAU); X.lineWidth = 10 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 10; X.strokeStyle = metalH(-PR, PR); X.stroke();
    for (const d of [-1, 1]) { X.save(); X.translate(d * (PR + 6), -PH + 50); surf(() => { X.moveTo(0, -18); X.quadraticCurveTo(d * 70, -22, d * 72, 0); X.quadraticCurveTo(d * 70, 22, 0, 18); X.lineTo(0, 6); X.quadraticCurveTo(d * 48, 8, d * 48, 0); X.quadraticCurveTo(d * 48, -8, 0, -6); X.closePath(); }, d < 0 ? -72 : 0, -22, 72, 44, BLK, { hatch: false, specA: .5, lw: .9 }); X.restore(); }
    X.restore();
    // ondas de calor
    if (h > .75) for (let k = 0; k < 4; k++) { const u = (t * .9 + k / 4) % 1, yy = OILY - 50 - u * 230; X.save(); X.globalAlpha = .45 * Math.sin(u * Math.PI) * cl((h - .75) * 4) * topFade(yy); X.strokeStyle = '#fff3d8'; X.lineWidth = 5; X.beginPath(); for (let i = 0; i <= 12; i++) { const xx = PX - 150 + k * 90 + Math.sin(i * .9 + t * 7 + k) * 10, y2 = yy - i * 8; i ? X.lineTo(xx, y2) : X.moveTo(xx, y2); } X.stroke(); X.restore(); }
    if (sub > 0 && h > .75) for (let k = 0; k < 8; k++) { const u = (t * 2.4 + k / 8) % 1; oilDrop(PX - 150 + rnd(k * 3.1) * 300 + Math.sin(k) * 40 * u, OILY - 20 - 90 * Math.sin(u * Math.PI), .45, Math.sin(u * Math.PI) * .9); }
    if (by < OILY - 40) { const dr = 1 - p(t, (t > T.ate - .1 ? T.ate : T.tira2) + .7, .3); for (let k = 0; k < 7; k++) { const u = (t * 1.6 + k / 7) % 1; oilDrop(PX - 120 + k * 40, by + 230 + u * (OILY - by - 230), .55, dr * (1 - u * .3)); } }
    if (sub >= 1 || by >= OILY - 40) basketHandle(PX, by); else basketHandle(PX, by);
    dial(DX, DY, 74, dialVal(t), t);
    surf(rr(DX - 6, DY + 140, 50, 26, 6), DX - 6, DY + 140, 50, 26, CHROME, { hatch: false, lw: .6 });
  }

  // ---------- 6. grade de descanso sobre papel ----------
  function rackScene(t) {
    if (t < 11.6 || t > 27.0 || !vis(RX - 280, 0, RX + 280, 1920)) return;
    X.save(); X.translate(RX, RYW);
    shadow(0, 70, 300, 26, .28);
    surf(rr(-262, -66, 524, 140, 16), -262, -66, 524, 140, CHROME, { specA: .4 });
    surf(rr(-236, -52, 472, 112, 10), -236, -52, 472, 112, ['#ffffff', '#f7f5ef', '#dcd6c8'], { hatch: false, spec: false, rim: false, lw: .6 });
    X.save(); X.beginPath(); X.roundRect(-236, -52, 472, 112, 10); X.clip();
    for (let i = 0; i < 24; i++) for (let j = 0; j < 6; j++) { X.fillStyle = 'rgba(180,170,150,.35)'; X.beginPath(); X.arc(-226 + i * 20, -44 + j * 20, 2.2, 0, TAU); X.fill(); }
    RF.forEach((f, k) => { const land = T.deixa2 - .1 + k * .025 + .34, u = p(t, land, .6); if (u <= 0) return; X.fillStyle = `rgba(226,176,60,${.3 * u})`; X.beginPath(); X.ellipse(f.x + 70, f.y + 10, 70 * u, 14 * u, 0, 0, TAU); X.fill(); });
    X.restore();
    for (let k = -11; k <= 11; k++) line([k * 20, -48, k * 20, 56], 3, 'rgba(70,78,88,.8)');
    for (let j = 0; j < 4; j++) { line([-232, -40 + j * 30, 232, -40 + j * 30], 4.5, INK); line([-232, -42 + j * 30, 232, -42 + j * 30], 2, '#ffffff'); }
    RF.forEach((f, k) => {
      const land = T.deixa2 - .1 + k * .025 + .34, back = T.depois2 + k * .022; if (t < land || t > back) return;
      const s = 1 + .1 * bump(t, land, .25);
      fry(f.x, f.y - 8 * bump(t, land, .25), f.a, f.l * s, f.w, fryPal(1), { seed: 80 + k });
    });
    if (t > T.deixa2 && t < T.depois2 + .2) steam(0, -60, 160, t, 4, .5 * p(t, T.deixa2 + .3, .4), 70, '255,255,255', 12);
    X.restore();
    // voo: cesto → grade e grade → cesto
    const by = basketY(t);
    BF.forEach((f, k) => {
      const r = RF[k]; if (!r) return;
      const d1 = T.deixa2 - .1 + k * .025, u1 = p(t, d1, .34), d2 = T.depois2 + k * .022, u2 = p(t, d2, .3);
      if (u1 > 0 && u1 < 1) { const [px, py] = arcP(E.io(u1), PX + f.x, by + 120, RX + r.x, RYW + r.y, 180); fry(px, py, lerp(f.a, r.a, u1) + Math.sin(u1 * Math.PI) * 2, r.l, r.w, fryPal(1), { seed: 80 + k }); }
      if (u2 > 0 && u2 < 1) { const [px, py] = arcP(E.io(u2), RX + r.x, RYW + r.y, PX + f.x, by + 150, 200); fry(px, py, lerp(r.a, f.a, u2) - Math.sin(u2 * Math.PI) * 2, r.l, r.w, fryPal(1), { seed: 80 + k }); }
    });
  }

  // ---------- 8. tigela de inox, saleiro e o toss ----------
  function shaker(x, y, ang, s, lvl) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
    const gp = () => { X.moveTo(-46, -60); X.lineTo(-52, 80); X.quadraticCurveTo(-52, 96, -36, 96); X.lineTo(36, 96); X.quadraticCurveTo(52, 96, 52, 80); X.lineTo(46, -60); X.closePath(); };
    X.save(); X.beginPath(); gp(); X.clip(); X.fillStyle = '#ffffff'; X.fillRect(-60, 96 - 150 * lvl, 120, 160); for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(170,180,190,.6)'; X.fillRect(-48 + rnd(k) * 96, 90 - rnd(k * 2.3) * 140 * lvl, 3, 3); } X.restore();
    surf(gp, -52, -60, 104, 156, ['rgba(255,255,255,.55)', 'rgba(210,236,246,.35)', 'rgba(120,160,180,.4)'], { hatch: false, specA: .8 });
    line([-32, -44, -36, 80], 8, 'rgba(255,255,255,.8)');
    surf(() => { X.moveTo(-50, -60); X.lineTo(-44, -102); X.quadraticCurveTo(0, -128, 44, -102); X.lineTo(50, -60); X.closePath(); }, -50, -124, 100, 64, CHROME, { hatch: false, specA: .9 });
    [[-20, -98], [0, -104], [20, -98], [-10, -84], [10, -84]].forEach(([a, b]) => { X.fillStyle = INK; X.beginPath(); X.arc(a, b, 4, 0, TAU); X.fill(); });
    X.restore();
  }
  function saltScene(t) {
    if (t < 23.5 || t > 27.4 || !vis(SBX - 320, 0, SBX + 380, 1920)) return;
    const toss = bump(t, T.ainda - .04, .42), tilt = Math.sin((t - T.ainda) * 14) * .05 * toss;
    X.save(); X.translate(SBX, 870 - 36 * toss); X.rotate(tilt);
    shadow(0, 196 + 36 * toss, 250, 28, .32 * (1 - .4 * toss));
    X.fillStyle = (() => { const g = X.createLinearGradient(0, -62, 0, 62); g.addColorStop(0, '#5c646c'); g.addColorStop(1, '#b8c0c8'); return g; })(); X.beginPath(); X.ellipse(0, 0, 232, 62, 0, 0, TAU); X.fill();
    const salted = p(t, T.sal + .1, .8);
    SF.forEach((f, k) => {
      const u = p(t, 24.72 + k * .025, .3); if (u <= 0) return;
      const jump = 150 * (.6 + .5 * rnd(k * 2.2)) * bump(t, T.ainda - .02 + (k % 4) * .03, .45), sp = (rnd(k) - .5) * 1.6 * bump(t, T.ainda - .02 + (k % 4) * .03, .45);
      fry(f.x, lerp(-520, f.y, E.i(u)) - jump, f.a + sp, f.l, f.w, GOLDP, { seed: 90 + k, crisp: 1, salt: salted * .95 });
    });
    const bw = () => { X.moveTo(-232, 0); X.bezierCurveTo(-232, 150, -120, 196, 0, 196); X.bezierCurveTo(120, 196, 232, 150, 232, 0); X.ellipse(0, 0, 232, 62, 0, 0, Math.PI, false); X.closePath(); };
    X.beginPath(); bw(); X.fillStyle = metalH(-232, 232); X.fill();
    X.save(); X.beginPath(); bw(); X.clip(); hatchR(bw, -232, 0, 464, 196); X.fillStyle = 'rgba(255,255,255,.6)'; X.beginPath(); X.ellipse(-110, 80, 30, 60, .3, 0, TAU); X.fill(); glow(150, 90, 120, '255,190,100', .3); X.restore();
    X.beginPath(); bw(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    X.beginPath(); X.ellipse(0, 0, 232, 62, 0, 0, Math.PI); X.lineWidth = 9 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 9; X.strokeStyle = metalH(-232, 232); X.stroke();
    X.restore();
    if (toss > .05 || (t > T.ainda && t < T.ainda + 1.4)) steam(SBX, 760, 200, t, 4, .55 * cl(p(t, T.ainda - .1, .3)), 80, '255,255,255', 14);
    // saleiro
    const sIn = E.back(p(t, T.sal - .4, .3)), sh = cl(p(t, T.sal - .12, .2)) * (1 - p(t, T.final + .2, .25));
    if (sIn > 0) {
      const ang = lerp(.15, -2.35, E.io(sh)) + Math.sin(t * 34) * .12 * sh, sx = SBX + 250 - 90 * sh, sy = 640 - 40 * sh + Math.sin(t * 34) * 10 * sh;
      shaker(sx, sy, ang, .9 * sIn, .6);
      if (sh > .3) for (let k = 0; k < 26; k++) { const u = ((t - T.sal) * 1.5 + k / 26) % 1; const [cx, cy] = rotPt(sx, sy, ang, .9, 0, -110); const fx = cx + (rnd(k * 2.7) - .5) * 70 + u * 20, fy = cy + u * (840 - cy); X.fillStyle = `rgba(255,255,255,${(1 - u) * sh})`; X.fillRect(fx - 3, fy - 3, 6, 6); X.strokeStyle = `rgba(30,22,18,${.5 * (1 - u) * sh})`; X.lineWidth = 1; X.strokeRect(fx - 3, fy - 3, 6, 6); if (k % 6 === 0) sparkle(fx, fy, .3 * (1 - u) * sh); }
    }
  }

  // ---------- 9. herói: cone kraft com batata dourada (ZH) ----------
  const HX = ZH + 640, HB = 1058;
  function ramekin(x, by, s) {
    X.save(); X.translate(x, by); X.scale(s, s); shadow(0, 4, 80, 12, .3);
    const rp = () => { X.moveTo(-70, -60); X.lineTo(-56, 0); X.ellipse(0, 0, 56, 14, 0, Math.PI, 0, true); X.lineTo(70, -60); X.ellipse(0, -60, 70, 18, 0, 0, Math.PI, false); X.closePath(); };
    X.fillStyle = '#e9e4da'; X.beginPath(); X.ellipse(0, -60, 70, 18, 0, 0, TAU); X.fill();
    surf(ell(0, -58, 60, 14), -60, -72, 120, 28, KETCH, { hatch: false, rim: false, lw: .5, specA: .9 });
    surf(rp, -70, -78, 140, 92, ['#ffffff', '#f5f1ea', '#c9c2b4'], { specA: .6 });
    for (let k = 0; k < 9; k++) line([-60 + k * 15, -50, -52 + k * 13, -6], 2, 'rgba(150,140,120,.35)');
    X.restore();
  }
  function heroFry(t) {
    const j = p(t, T.sequinha - .1, .32), L = lerp(150, 320, E.o(j)), W = lerp(34, 72, E.o(j));
    const brk = T.crocante - .02, pal = GOLDP;
    if (j <= 0) return;
    if (j < 1) { const [px, py] = arcP(E.io(j), ZH + 250, HB - 330, HX, HB, 260); fry(px, py, TAU * E.io(j), L, W, pal, { crisp: 1, seed: 5, salt: .9 }); return; }
    const wob = .07 * Math.sin((t - T.sequinha - .22) * 42) * Math.exp(-(t - T.sequinha - .22) * 9);
    const sq = bump(t, T.sequinha + .2, .16);
    if (t < brk) { X.save(); X.translate(HX, HB); X.scale(1 + .12 * sq, 1 - .1 * sq); fry(0, 0, wob, L, W, pal, { crisp: 1, seed: 5, salt: .9 }); X.restore(); return; }
    const lo = L * .54, topY = HB - lo;
    fry(HX, HB, 0, lo, W, pal, { crisp: 1, seed: 5, salt: .9 });
    // miolo branco e fofo
    const mac = 1 + .14 * bump(t, T.macia - .03, .35), cw = W * .46 * mac, ky2 = lerp(.42, .62, p(t, T.macia - .1, .3));
    X.save(); X.translate(HX, topY + 2);
    const jag = () => { for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU, r = (i % 2 ? .84 : 1); i ? X.lineTo(Math.cos(a) * cw * r * 1.12, Math.sin(a) * cw * ky2 * r) : X.moveTo(Math.cos(a) * cw * 1.12, Math.sin(a) * cw * ky2); } X.closePath(); };
    surf(jag, -cw * 1.12, -cw * ky2, cw * 2.24, cw * ky2 * 2, ['#ffd27a', '#e89a2a', '#9a5208'], { hatch: false, spec: false, rim: false, lw: .7 });
    X.scale(.8, .8); surf(jag, -cw * 1.12, -cw * ky2, cw * 2.24, cw * ky2 * 2, ['#ffffff', '#fff8e2', '#e9dcb4'], { hatch: false, rim: false, lw: .45, specA: 1 });
    for (let k = 0; k < 14; k++) { const bx = (rnd(k * 2.1) - .5) * cw * 1.5, by = (rnd(k * 3.3) - .5) * cw * ky2 * 1.2, br = cw * (.1 + .08 * rnd(k)); X.fillStyle = k % 2 ? 'rgba(255,255,255,.95)' : 'rgba(226,210,166,.55)'; X.beginPath(); X.arc(bx, by, br, 0, TAU); X.fill(); }
    glow(0, 0, cw * 1.1, '255,250,230', .5 * p(t, T.macia - .1, .3));
    X.restore();
    steam(HX, topY - 10, 120, t, 3, .4 + .5 * p(t, T.macia - .1, .3), 16, '255,255,255', 7 + 4 * p(t, T.macia - .1, .3));
    // metade de cima voando
    const fl = p(t, brk, .55), go = E.i(p(t, T.macia - .45, .3)); let [px, py] = arcP(E.o(fl), HX, topY, HX - 70, HB + 6, 170);
    if (go >= 1) return; if (go > 0) [px, py] = arcP(go, HX - 70, HB + 6, HX - 520, HB - 60, 120);
    fry(px, py, lerp(0, -1.62 - TAU, E.o(fl)), L - lo, W, pal, { crisp: 1, seed: 6, salt: .9 });
    // farelos
    for (let k = 0; k < 16; k++) { const u = p(t, brk, .7 + rnd(k) * .3); if (u <= 0 || u >= 1) continue; const a = -Math.PI * (.1 + .8 * rnd(k * 3.7)), v = 160 + 160 * rnd(k * 1.9); const cx = HX + Math.cos(a) * v * u, cy = topY + Math.sin(a) * v * u + 420 * u * u; if (cy > HB + 10) continue; X.save(); X.globalAlpha = 1 - u * .5; X.translate(cx, cy); X.rotate(u * 8 + k); surf(poly([-6, -4, 5, -6, 7, 4, -4, 6]), -7, -6, 14, 12, ['#ffe27a', '#e99a24', '#9a5208'], { hatch: false, rim: false, spec: false, lw: .4 }); X.restore(); }
  }
  function heroScene(t) {
    if (t < 26.8 || t > 30.3 || !vis(ZH, 0, ZH + 1100, 1920)) return;
    const ci = E.back(p(t, 26.95, .35));
    if (ci > 0) cone(ZH + 250, 1076, .82 * ci * (1 + .04 * bump(t, T.fica, .3)), GF, null, t);
    steam(ZH + 250, 700, 180, t, 3, .45, 50, '255,255,255', 12);
    const cmp = E.back(p(t, T.sequinha + .1, .35)) * (1 - E.i(p(t, 27.72, .16)));
    if (cmp > 0) { X.save(); X.translate(ZH + 820, 1062); X.scale(cmp, cmp); ramekin(0, 0, .9); fry(-30, -54, .7, 170, 32, SOGP, { bend: .95, oily: 1, seed: 9 }); X.restore();
      const xs = p(t, T.sequinha + .25, .18); if (xs > 0) { X.save(); X.globalAlpha = 1 - p(t, 27.7, .12); bigX(ZH + 840, 960, .32 * lerp(1.4, 1, E.o(xs)), xs, 200, 170); X.restore(); } }
    heroFry(t);
    const ck = E.back(p(t, T.sequinha + .2, .3)) * (1 - E.i(p(t, T.crocante - .12, .14)));
    if (ck > 0) check(HX + 150, 820, .5 * ck, p(t, T.sequinha + .25, .3));
    if (t > T.fora - .05 && t < T.fora + .8) for (let k = 0; k < 5; k++) sparkle(HX - 34 + (k % 2) * 68, HB - 20 - k * 28, .45 * bump(t, T.fora - .05 + k * .05, .4));
  }

  // ---------- 10. CTA vermelho: comanda no trilho cromado, celular, utensílios ----------
  function ctaWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#f2584f'); g.addColorStop(.55, RED); g.addColorStop(1, '#a91d1a');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    X.strokeStyle = 'rgba(255,236,226,.15)'; X.lineWidth = 5; X.lineJoin = 'round'; X.lineCap = 'round';
    for (let r = -2; r < 16; r++) for (let c = -2; c < 10; c++) {
      const cx = ZI + c * 170 + (r % 2) * 85 + (t * 12) % 170, cy = r * 150 - (t * 9) % 150; if (cx < x0 - 80 || cx > x1 + 80) continue;
      X.beginPath(); X.moveTo(cx - 26, cy - 10); X.lineTo(cx, cy + 40); X.lineTo(cx + 26, cy - 10); X.closePath(); X.stroke();
      for (let k = -1; k <= 1; k++) { X.beginPath(); X.moveTo(cx + k * 12, cy - 12); X.lineTo(cx + k * 15, cy - 38 + Math.abs(k) * 6); X.stroke(); }
    }
    glow(ZI + 540, 780, 760, '255,215,190', .2 + .05 * Math.sin(t * 1.5));
    X.restore();
  }
  function ctaCounter(t) {
    const y = 1450;
    const g = X.createLinearGradient(0, y, 0, y + 90); g.addColorStop(0, '#9aa4ae'); g.addColorStop(.4, '#e3e7eb'); g.addColorStop(1, '#bcc4cc'); X.fillStyle = g; X.fillRect(-60, y, 1200, 90);
    for (let j = 0; j < 16; j++) { X.fillStyle = j % 2 ? 'rgba(255,255,255,.4)' : 'rgba(60,70,80,.12)'; X.fillRect(-60, y + 4 + rnd(j * 3.1) * 82, 1200, 1.2); }
    line([-60, y, 1140, y], LW, INK);
    const g2 = X.createLinearGradient(0, y + 90, 0, y + 124); g2.addColorStop(0, '#ffffff'); g2.addColorStop(1, '#5e6770'); X.fillStyle = g2; X.fillRect(-60, y + 90, 1200, 34); line([-60, y + 90, 1140, y + 90], LW, INK); line([-60, y + 124, 1140, y + 124], LW, INK);
    for (let r = 0; r < 4; r++) for (let x = -110; x < 1140; x += 110) { const yy = y + 124 + r * 110, dark = (Math.round(x / 110) + r) % 2 === 0; X.fillStyle = dark ? '#1c1e22' : '#eceff2'; X.fillRect(x, yy, 110, 110); }
    for (let k = 0; k < 4; k++) {
      const bx = 150 + k * 240, by = y + 78, s = .42 * (1 + .08 * bump(t, T.entra + .1 + k * .06, .35) + .06 * bump(t, T.produtos + k * .05, .35));
      cone(bx, by, s, GF.slice(0, 9), null, t + k);
      steam(bx, by - 260 * s - 40, 90, t + k, 2, .5, 22, '255,255,255', 8);
    }
  }
  function ticket(t, flip, draw) {
    const sy = Math.cos(Math.PI * flip); if (Math.abs(sy) < .02) return;
    X.save(); X.translate(540, 362); X.rotate(Math.sin(t * 1.3) * .008); X.scale(1, Math.abs(sy));
    const tp = () => { X.moveTo(-440, 0); X.lineTo(440, 0); X.lineTo(440, 268); for (let i = 0; i <= 44; i++) X.lineTo(440 - i * 20, 268 + (i % 2 ? 12 : 0)); X.closePath(); };
    X.fillStyle = 'rgba(60,8,8,.35)'; X.save(); X.translate(10, 14); X.beginPath(); tp(); X.fill(); X.restore();
    surf(tp, -440, 0, 880, 280, ['#fffef8', '#fbf5e6', '#ddd0b2'], { specA: .3 });
    X.save(); X.beginPath(); tp(); X.clip(); X.fillStyle = RED; X.fillRect(-440, 0, 880, 30); for (let k = 0; k < 7; k++) line([-400, 54 + k * 32, 400, 54 + k * 32], 1.5, 'rgba(120,150,190,.25)'); X.restore();
    X.save(); X.translate(0, 0); draw(); X.restore();
    X.restore();
    surf(rr(60, 334, 960, 24, 12), 60, 334, 960, 24, CHROME, { hatch: false, specA: .8 });
    for (const cx of [-300, 0, 300]) surf(rr(540 + cx - 26, 340, 52, 34, 8), 540 + cx - 26, 340, 52, 34, CHROME, { hatch: false, lw: .7 });
  }
  function phoneC(t) {
    X.save(); X.rotate(-.06 + Math.sin(t * 1.4) * .012);
    shadow(10, 300, 190, 18, .5);
    surf(rr(-180, -290, 360, 640, 52), -180, -290, 360, 640, ['#6a6e76', '#33363c', '#141518'], { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.clip();
    X.fillStyle = '#efe6da'; X.fillRect(-160, -270, 320, 600);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,160,130,.18)'; X.beginPath(); X.arc(-160 + rnd(k) * 320, -260 + rnd(k * 3) * 600, 6, 0, TAU); X.fill(); }
    const hg = X.createLinearGradient(0, -270, 0, -170); hg.addColorStop(0, '#2fbf6a'); hg.addColorStop(1, '#178a46'); X.fillStyle = hg; X.fillRect(-160, -270, 320, 100);
    surf(ell(-106, -218, 30, 30), -136, -248, 60, 60, ['#ffffff', '#f2f2f2', '#c8c8c8'], { hatch: false, lw: .6 }); txt('🍟', -106, -216, 32);
    txt('Grupo de Receitas', -64, -232, 24, { align: 'left', fill: '#ffffff', maxW: 210 }); txt('4.380 membros', -64, -200, 17, { align: 'left', fill: 'rgba(255,255,255,.85)', w: 600, maxW: 200 });
    const B = [[T.grupo, -1, 'Batata sequinha! 🍟', -126], [T.receitas, -1, 'Receita no grupo ✨', -58], [T.whats - .1, 1, 'Quero!!', 10], [T.link, 1, 'Entrei! 🙌', 78], [T.bio - .05, -1, 'Bem-vinda! 💚', 146]];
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
  function bubbleC(t, a) {
    if (a <= 0) return;
    const pu = a * (1 + .04 * Math.sin(t * 5) + .1 * (bump(t, T.receitas, .3) + bump(t, T.whats, .3)));
    X.save(); X.translate(790, 760 + Math.sin(t * 2) * 8); X.rotate(.05 + Math.sin(t * 2.2) * .03); X.scale(pu, pu);
    const pth = () => { X.roundRect(-160, -90, 320, 160, 44); X.moveTo(-90, 62); X.lineTo(-150, 120); X.lineTo(-40, 66); };
    X.fillStyle = 'rgba(60,8,8,.35)'; X.save(); X.translate(8, 12); X.beginPath(); pth(); X.fill(); X.restore();
    surf(pth, -160, -90, 320, 210, GREEN, { hatch: false, specA: .6, lw: 1.1 });
    txt('Receita nova!', 0, -36, 40, { fill: '#ffffff', sw: 6, stroke: '#137043', maxW: 280 });
    [-34, 0, 34].forEach((dx, k) => surf(ell(dx, 22 - 8 * Math.max(0, Math.sin(t * 8 - k)), 11, 11), dx - 11, 11, 22, 22, ['#ffffff', '#f4fff6', '#cfe9d6'], { hatch: false, rim: false, spec: false, lw: .5 }));
    const nb = E.back(p(t, T.receitas, .3)); if (nb > 0) { X.save(); X.translate(150, -86); X.scale(nb, nb); surf(ell(0, 0, 32, 32), -32, -32, 64, 64, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: .8 }); txt('+1', 0, 2, 28, { fill: RED }); X.restore(); }
    X.restore();
    const fb = E.back(p(t, T.receitas + .1, .4)); if (fb > 0) { X.save(); X.translate(800, 1100); X.scale(fb * .55, fb * .55); X.rotate(Math.sin(t * 2) * .05); cone(0, 200, 1, GF, null, t); X.restore(); steam(800, 950, 90, t, 2, .5 * fb, 26, '255,255,255', 8); }
  }
  function skimmer(x, y, t) {
    line([x, y, x, y + 230], 12 + LW * 1.6, INK); line([x, y, x, y + 230], 12, '#d7dce2'); line([x - 3, y, x - 3, y + 230], 3, '#ffffff');
    surf(rr(x - 14, y + 10, 28, 110, 12), x - 14, y + 10, 28, 110, WOOD, { hatch: false, specA: .6 });
    const cy = y + 310, r = 80;
    X.save(); X.beginPath(); X.arc(x, cy, r, 0, TAU); X.clip(); X.fillStyle = 'rgba(200,206,214,.55)'; X.fillRect(x - r, cy - r, 2 * r, 2 * r);
    X.strokeStyle = 'rgba(60,70,80,.75)'; X.lineWidth = 2; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI; X.beginPath(); X.moveTo(x + Math.cos(a) * r, cy + Math.sin(a) * r); X.lineTo(x - Math.cos(a) * r, cy - Math.sin(a) * r); X.stroke(); }
    for (let k = 1; k < 5; k++) { X.beginPath(); X.arc(x, cy, r * k / 5, 0, TAU); X.stroke(); }
    X.fillStyle = 'rgba(255,255,255,.4)'; X.beginPath(); X.ellipse(x - 26, cy - 30, 28, 12, -.5, 0, TAU); X.fill(); X.restore();
    X.beginPath(); X.arc(x, cy, r, 0, TAU); X.lineWidth = 10 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 10; X.strokeStyle = '#e1e6eb'; X.stroke();
  }
  function cutter(x, by, t, pr) {
    X.save(); X.translate(x, by);
    shadow(0, 4, 130, 14, .35);
    surf(rr(-120, -40, 240, 40, 8), -120, -40, 240, 40, BLK, { hatch: false, specA: .4 });
    surf(rr(-90, -200, 26, 160, 6), -90, -200, 26, 160, CHROME, { hatch: false, specA: .8 }); surf(rr(64, -200, 26, 160, 6), 64, -200, 26, 160, CHROME, { hatch: false, specA: .8 });
    surf(rr(-70, -110, 140, 60, 6), -70, -110, 140, 60, CHROME, { hatch: false, spec: false, lw: .8 });
    X.save(); X.beginPath(); X.rect(-66, -106, 132, 52); X.clip(); for (let k = 0; k < 7; k++) line([-66 + k * 22, -106, -66 + k * 22, -54], 2.5, INK); for (let k = 0; k < 3; k++) line([-66, -98 + k * 18, 66, -98 + k * 18], 2.5, INK); X.restore();
    const la = -.5 + .35 * pr;
    X.save(); X.translate(-77, -196); X.rotate(la); surf(rr(0, -12, 190, 24, 12), 0, -12, 190, 24, CHROME, { hatch: false, specA: .8 }); surf(rr(140, -16, 76, 32, 14), 140, -16, 76, 32, VINYL, { hatch: false, lw: .8 }); X.restore();
    surf(rr(-60, -170 + 40 * pr, 120, 30, 6), -60, -170 + 40 * pr, 120, 30, BLK, { hatch: false, spec: false, lw: .7 });
    X.restore();
  }
  function utensils(t) {
    const pop = (px, py, t0, draw) => { const s = E.back(p(t, t0 - .03, .42)); if (s <= 0) return; const wob = .25 * Math.exp(-(t - t0) * 3) * Math.sin((t - t0) * 9); X.save(); X.translate(px, py); X.scale(s, s); X.rotate(wob * .4 + Math.sin(t * 1.5 + px) * .015); X.translate(-px, -py); draw(); X.restore(); };
    surf(rr(110, 690, 860, 22, 11), 110, 690, 860, 22, CHROME, { hatch: false, specA: .8 });
    for (const bx of [130, 950]) surf(ell(bx, 701, 16, 16), bx - 16, 685, 32, 32, CHROME, { hatch: false, lw: .6 });
    surf(rr(110, 1128, 860, 26, 8), 110, 1128, 860, 26, CHROME, { hatch: false, specA: .6 });
    for (const bx of [170, 910]) line([bx, 1154, bx + 30, 1196], 10, INK);
    pop(220, 700, T.E + .04, () => { X.lineWidth = 6 + LW; X.strokeStyle = INK; X.beginPath(); X.arc(220, 714, 12, 0, TAU); X.stroke(); skimmer(220 + Math.sin(t * 1.6) * 2, 724, t); });
    pop(470, 700, T.produtos, () => { line([470, 706, 470, 770], 5, INK); dial(470, 830, 66, 120 + 50 * Math.sin(t * 1.2), t); line([470, 896, 470, 1040], 12 + LW * 1.6, INK); line([470, 896, 470, 1040], 12, '#d7dce2'); });
    pop(630, 1128, T.produtos + .14, () => { X.save(); X.translate(630, 1128); X.scale(.46, .46);
      const fr = frust(PR, PR, PH, PKY); X.fillStyle = '#5c646c'; X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, 0, TAU); X.fill();
      X.save(); X.translate(0, -PH - 120); basketW(0, 0, 2, t, null); X.restore();
      X.beginPath(); fr(); X.fillStyle = metalH(-PR, PR); X.fill(); X.lineWidth = LW * 2.2; X.strokeStyle = INK; X.stroke(); X.beginPath(); X.ellipse(0, -PH, PR, PR * PKY, 0, 0, TAU); X.lineWidth = 10 + LW * 4; X.strokeStyle = INK; X.stroke(); X.lineWidth = 10; X.strokeStyle = metalH(-PR, PR); X.stroke();
      X.restore(); });
    pop(790, 1128, T.cozinha, () => cutter(790, 1128, t, bump(t, T.cozinha + .2, .4) + bump(t, T.que + .6, .4)));
    for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; sparkle(170 + k * 150, 760 + (k % 2) * 220 - 50 * u, .5 * Math.sin(u * Math.PI) * p(t, T.produtos, .4)); }
  }
  function ctaF(t) {
    if (!vis(ZI - 60, 300, ZI + 1200, 1920)) return;
    X.save(); X.translate(ZI, 0);
    ctaCounter(t);
    const fl = E.io(p(t, T.E - .12, .4)), ent = E.back(p(t, 29.98, .35));
    if (ent > 0) { X.save(); X.translate(540, 362); X.scale(.6 + .4 * ent, .6 + .4 * ent); X.translate(-540, -362);
      ticket(t, fl, () => {
        if (fl < .5) {
          txt('Entra no grupo', 0, 92, 68, { maxW: 800 });
          const u = E.o(p(t, T.whats - .05, .25)), b = 1 + .1 * bump(t, T.whats - .02, .3), rb = 1 + .1 * bump(t, T.receitas - .02, .3);
          X.font = FONT(52); const w1 = X.measureText('de receitas no').width + 18, w2 = X.measureText('WhatsApp').width, x0 = -(w1 + w2) / 2;
          X.save(); X.translate(x0 + w1 / 2, 164); X.scale(rb, rb); txt('de receitas no', 0, 0, 52); X.restore();
          X.save(); X.translate(x0 + w1 + w2 / 2, 164); X.scale(b, b); txt('WhatsApp', 0, 0, 52, { fill: mix('#8a7a70', '#178a46', u) }); X.restore();
          const lb = E.back(p(t, T.link - .05, .35)); if (lb > 0) { X.save(); X.translate(0, 232); X.scale(lb * (1 + .12 * bump(t, T.bio - .02, .3)), lb * (1 + .12 * bump(t, T.bio - .02, .3))); txt('👉 link na bio', 0, 0, 54, { fill: RED, maxW: 600 }); X.restore(); }
        } else {
          X.save();
          const pb = 1 + .08 * bump(t, T.produtos - .02, .3);
          X.save(); X.translate(0, 92); X.scale(pb, pb); txt('Produtos de cozinha', 0, 0, 66, { maxW: 800 }); X.restore();
          const l2 = E.o(p(t, T.cozinha - .05, .3)); if (l2 > 0) { X.save(); X.globalAlpha *= l2; txt('que eu uso', 0, 164, 52, {}); X.restore(); }
          const l3 = E.back(p(t, T.que, .35)); if (l3 > 0) { X.save(); X.translate(0, 232); X.scale(l3 * (1 + .12 * bump(t, T.bio2 - .02, .3)), l3 * (1 + .12 * bump(t, T.bio2 - .02, .3))); txt('→ link na bio', 0, 0, 54, { fill: RED, maxW: 600 }); X.restore(); }
          X.restore();
        }
      });
      X.restore(); }
    const ar = E.back(p(t, T.bio - .04, .35)) * (1 - E.i(p(t, T.E - .1, .2)));
    if (ar > 0) { X.save(); X.translate(880 + 12 * Math.abs(Math.sin(t * 6)), 594); X.rotate(Math.PI); X.scale(ar * .6, ar * .6); surf(poly([-50, -16, 10, -16, 10, -40, 56, 0, 10, 40, 10, 16, -50, 16]), -50, -40, 106, 80, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: 1.1 }); X.restore(); }
    const out = E.i(p(t, T.E - .16, .42));
    if (out < 1) { const ps = .5 + .5 * E.back(p(t, 30.0, .4)); X.save(); X.translate(300 - 520 * out, 930 + 60 * out); X.rotate(-.3 * out); X.scale(ps * .78, ps * .78); X.rotate(-.25 * (1 - E.o(p(t, T.entra + .06, .45)))); phoneC(t); X.restore(); }
    X.save(); X.translate(-1100 * out, 0); bubbleC(t, E.back(p(t, T.grupo - .05, .45))); X.restore();
    const pin = E.o(p(t, T.E - .1, .42));
    if (pin > 0) { X.save(); X.translate(760 * (1 - pin), 0); utensils(t); X.restore(); }
    const nm = E.back(p(t, T.que - .2, .35));
    if (nm > 0) {
      X.save(); X.translate(540, 1222); X.scale(nm, nm);
      X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-382, -48, 780, 104, 28); X.fill();
      surf(rr(-390, -56, 780, 104, 28), -390, -56, 780, 104, ['#ffffff', '#fffaf0', '#efe2c8'], { hatch: false, specA: .4 });
      const s = '@receitandoia', n = Math.floor(s.length * p(t, T.que, Math.max(.3, T.bio2 - T.que - .1))), sh = s.slice(0, n);
      X.font = FONT(64); X.textAlign = 'left'; X.textBaseline = 'middle';
      const full = X.measureText(s).width, w = X.measureText(sh).width, x0 = -full / 2;
      X.fillStyle = INK; X.fillText(sh, x0, -6);
      if (Math.floor(t * 2.4) % 2 === 0 || n < s.length) { X.fillStyle = RED; X.fillRect(x0 + w + 6, -36, 8, 60); }
      const ul = E.o(p(t, T.bio2 - .05, .35)); if (ul > 0) line([x0, 32, x0 + full * ul, 32], 9, RED);
      X.restore();
      if (t > T.bio2) for (let k = 0; k < 6; k++) { const u = (t - T.bio2) * 1.4 + k / 6; sparkle(540 + Math.cos(k * 1.05 + t) * 400, 1222 + Math.sin(k * 1.05 + t) * 80, .55 * (.6 + .4 * Math.sin(u * 5))); }
    }
    X.restore();
  }

  // ---------- textos e selos de tela (sempre abaixo de y 320) ----------
  function BT(t, s, tin, tout, x, y, size, fill, inner, o = {}) {
    const a = p(t, tin - .04, .2), out = p(t, tout, .13); if (a <= 0 || out >= 1) return;
    const shv = o.shake && t < tin + .5 ? Math.sin(t * 85) * 9 * (1 - p(t, tin, .5)) : 0;
    let pul = 1; if (o.pul) for (const tp of o.pul) pul += .1 * bump(t, tp - .03, .3);
    bigText(s, x + shv, y, size, fill, lerp(1.15, 1, E.o(a)) * (1 - .15 * out) * pul, cl(a * 3) * (1 - out), { inner: inner ? [inner, 9] : null, rot: o.rot === undefined ? -.03 : o.rot, maxW: o.maxW || 820 });
  }
  function hookText(t) {
    const out = p(t, 2.5, .13);
    if (out >= 1) return;
    const L = [['SUA BATATA', 364, 96, '#ffffff'], ['FRITA FICA', 462, 96, '#ffffff'], ['MURCHA?', 566, 132, RED]];
    L.forEach(([s, y, sz, col], k) => {
      let sc = (1 - .2 * out) * (1 + .06 * (1 - E.o(p(t, 0, .3)))), shv = t < .45 ? Math.sin(t * 80 + k * 2) * 8 * (1 - p(t, 0, .45)) : 0;
      if (k === 0) sc *= 1 + .1 * bump(t, T.batata - .03, .3);
      if (k === 1) sc *= 1 + .08 * bump(t, T.frita - .03, .3);
      if (k === 2) { sc *= 1 + .2 * bump(t, T.murcha - .03, .26) + .1 * bump(t, T.ench - .02, .3); if (t > T.murcha - .03 && t < T.murcha + .5) shv += Math.sin(t * 90) * 9 * (1 - p(t, T.murcha, .5)); }
      bigText(s, 540 + shv, y, sz, col, sc, 1 - out, { inner: k === 2 ? ['#ffffff', 10] : null, rot: k === 2 ? -.04 + Math.sin(t * 3) * .01 : -.015, maxW: 860 });
    });
  }
  function labelsText(t) {
    BT(t, 'PULANDO ESSE PASSO!', T.pulando, 4.05, 540, 420, 84, '#ffffff', RED, { pul: [T.passo] });
    BT(t, 'CORTA EM PALITOS', T.corta, 5.8, 540, 420, 94, '#ffffff', '#8a5a08', { pul: [T.palitos] });
    BT(t, 'DE MOLHO', T.deixa, 6.6, 540, 420, 124, '#ffffff', '#1f6f9c', { pul: [T.molho] });
    BT(t, 'ÁGUA GELADA', T.agua, 7.3, 540, 420, 116, '#e2f7ff', '#1f6f9c', { shake: 1 });
    BT(t, 'SECA BEM!', T.seca, 10.86, 540, 420, 124, '#ffffff', '#b0261f', { pul: [T.bem] });
    BT(t, 'PANO DE PRATO', T.pano, 11.76, 540, 420, 104, '#ffffff', '#b0261f');
    BT(t, 'O SEGREDO', T.segredo, 12.98, 540, 430, 132, '#ffd54a', '#8a4108', { shake: 1 });
    BT(t, '1ª FRITURA', T.primeiro, 14.62, 540, 420, 118, '#ffffff', '#8a5a08');
    BT(t, 'ÓLEO MORNO', T.oleo, 15.4, 540, 420, 116, '#ffe69a', '#8a5a08', { pul: [T.morno] });
    BT(t, 'SÓ PRA COZINHAR', T.so, 18.76, 540, 420, 96, '#fff3bc', '#8a5a08', { pul: [T.cozinhar] });
    BT(t, 'DESCANSA', T.deixa2, 20.5, 640, 440, 100, '#ffffff', '#5a6a7a', { maxW: 520, pul: [T.descansar] });
    BT(t, '2ª FRITURA', T.depois2, 21.24, 540, 420, 118, '#ffffff', '#8a4108');
    BT(t, 'ÓLEO BEM QUENTE', T.oleo2, 22.26, 540, 420, 100, '#ffd37a', RED, { shake: 1, pul: [T.quente] });
    BT(t, 'DOURADINHA!', T.dour, 24.74, 540, 420, 122, '#ffcf4a', '#8a4108', { shake: 1 });
    BT(t, 'SAL SÓ NO FINAL', T.sal, 26.16, 540, 420, 100, '#ffffff', '#5a6a7a', { pul: [T.final] });
    BT(t, 'AINDA QUENTE!', T.ainda, 27.02, 540, 420, 112, '#ffffff', RED, { shake: 1 });
    BT(t, 'SEQUINHA!', T.sequinha, 27.84, 540, 420, 130, '#ffe891', '#8a4108', { shake: 1 });
    BT(t, 'CROCANTE POR FORA', T.crocante, 28.94, 540, 410, 92, '#ffcf4a', '#8a4108', { pul: [T.fora] });
    BT(t, 'MACIA POR DENTRO', T.macia, 29.76, 540, 410, 94, '#ffffff', '#8a5a08', { pul: [T.dentro] });
  }
  function kTimer(x, y, s, n, prog, t) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.scale(s, s);
    shadow(6, 128, 120, 18, .35);
    surf(rr(-20, -152, 40, 42, 10), -20, -152, 40, 42, ['#ffffff', '#f0f0f0', '#b8bec4'], { hatch: false, lw: .8 });
    surf(ell(0, 0, 126, 126), -126, -126, 252, 252, REDP, { hatch: false, specA: .5 });
    surf(ell(0, 0, 102, 102), -102, -102, 204, 204, ['#ffffff', '#fbf8f0', '#d9d2c2'], { hatch: false, rim: false, lw: .8, specA: .3 });
    for (let k = 0; k < 30; k++) { const a = k / 30 * TAU; line([Math.cos(a) * 88, Math.sin(a) * 88, Math.cos(a) * (k % 5 ? 96 : 100), Math.sin(a) * (k % 5 ? 96 : 100)], k % 5 ? 2 : 4, INK); }
    if (prog > 0) { X.beginPath(); X.arc(0, 0, 78, -Math.PI / 2, -Math.PI / 2 + TAU * prog); X.lineWidth = 12; X.strokeStyle = 'rgba(229,57,53,.8)'; X.lineCap = 'round'; X.stroke(); }
    txt(String(n), 0, -10, 88, { fill: INK });
    txt('MIN', 0, 50, 30, { fill: RED });
    const a = -Math.PI / 2 + TAU * prog; line([0, 0, Math.cos(a) * 70, Math.sin(a) * 70], 0, INK, 0);
    X.restore();
  }
  function digiTimer(x, y, s, str, t) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.scale(s, s); X.rotate(-.04);
    shadow(6, 110, 190, 18, .35);
    surf(rr(-200, -100, 400, 200, 44), -200, -100, 400, 200, ['#fffef8', '#f2ede0', '#c9c0aa'], { specA: .45 });
    surf(rr(-160, -70, 320, 110, 18), -160, -70, 320, 110, ['#c9e8c4', '#9fcf98', '#5d8c58'], { hatch: false, rim: false, lw: .9, specA: .5 });
    X.save(); X.font = `800 84px 'Inter Tight',monospace`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = 'rgba(30,50,30,.12)'; X.fillText('88:88', 0, -14); X.fillStyle = '#1d3320'; X.fillText(str, 0, -14); X.restore();
    [[-110, 'MIN'], [0, 'SEG'], [110, 'START']].forEach(([bx, l], k) => { surf(rr(bx - 46, 56, 92, 30, 12), bx - 46, 56, 92, 30, k === 2 ? REDP : ['#ffffff', '#e8e8e8', '#a8aeb4'], { hatch: false, spec: false, lw: .6 }); txt(l, bx, 72, 18, { fill: k === 2 ? '#ffffff' : INK }); });
    X.restore();
  }
  function wallClock(x, y, s, n, t, t0) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.scale(s, s);
    shadow(6, 124, 110, 16, .35);
    surf(ell(0, 0, 118, 118), -118, -118, 236, 236, CHROME, { hatch: false, specA: .7 });
    surf(ell(0, 0, 98, 98), -98, -98, 196, 196, ['#fffdf6', '#f7f1e2', '#d8ceb4'], { hatch: false, rim: false, lw: .7, specA: .3 });
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line([Math.cos(a) * 78, Math.sin(a) * 78, Math.cos(a) * 90, Math.sin(a) * 90], 4, INK); }
    const sw = E.o(p(t, t0, T.dez - t0)) * TAU * (10 / 60);
    X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 76, -Math.PI / 2, -Math.PI / 2 + sw); X.closePath(); X.fillStyle = 'rgba(229,57,53,.3)'; X.fill();
    line([0, 0, Math.cos(-Math.PI / 2 + sw) * 70, Math.sin(-Math.PI / 2 + sw) * 70], 6, RED);
    line([0, 0, Math.cos(t * 3) * 44, Math.sin(t * 3) * 44], 7, INK);
    surf(ell(0, 0, 9, 9), -9, -9, 18, 18, CHROME, { hatch: false, lw: .5 });
    X.restore();
    pill(x, y + 150 * s, `${n} MIN`, 44, ['#ffffff', '#f4f1ea', '#cfc6b4'], INK, s, -.03);
  }
  function starchSeal(x, y, s, t) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(-.05 + Math.sin(t * 3) * .02); X.scale(s, s);
    shadow(8, 14, 170, 110, .4);
    const st = () => { for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, r = i % 2 ? 128 : 142; i ? X.lineTo(Math.cos(a) * r * 1.4, Math.sin(a) * r * .78) : X.moveTo(Math.cos(a) * r * 1.4, Math.sin(a) * r * .78); } X.closePath(); };
    surf(st, -200, -112, 400, 224, ['#ffffff', '#f4f1ea', '#c9c2b4'], { hatch: false, specA: .5, lw: 1.2 });
    for (let k = 0; k < 18; k++) { X.fillStyle = 'rgba(180,170,150,.45)'; X.beginPath(); X.arc(-150 + rnd(k * 3.3) * 300, -70 + rnd(k * 1.1) * 140, 4 + rnd(k) * 4, 0, TAU); X.fill(); }
    surf(ell(-118, 0, 40, 40), -158, -40, 80, 80, REDP, { hatch: false, lw: .9 }); line([-138, 0, -98, 0], 12, '#ffffff');
    txt('AMIDO', 40, 4, 80, { fill: INK, sw: 0, maxW: 250 }); X.restore();
  }
  function overlays(t) {
    // 2. timer de 30 minutos
    { const a = E.back(p(t, T.por - .06, .3)) * (1 - E.i(p(t, 8.7, .14))); if (a > 0) { const v = E.o(p(t, T.por - .02, T.trinta - T.por + .02)); kTimer(540, 500, a * (1 + .12 * bump(t, T.trinta - .02, .3) + .06 * bump(t, T.minutos - .02, .3)), Math.round(30 * v), v * .5 + (t - T.trinta) * .08 * (t > T.trinta ? 1 : 0), t); } }
    // 2. amido saindo da água
    if (t > T.tira - .1 && t < 9.95) {
      const sx0 = SXw(BWL), sy0 = SY(890);
      for (let k = 0; k < 34; k++) { const u = p(t, T.tira - .05 + k * .012, .42 + rnd(k) * .1); if (u <= 0 || u >= 1) continue; const [px, py] = arcP(E.io(u), sx0 + (rnd(k * 2) - .5) * 260, sy0 + (rnd(k * 3) - .5) * 40, 540 + (rnd(k * 5) - .5) * 220, 500 + (rnd(k * 7) - .5) * 60, 160); X.save(); X.globalAlpha = Math.sin(u * Math.PI) * .95 + .05; X.fillStyle = '#ffffff'; X.beginPath(); X.arc(px, py, 7 + rnd(k) * 5, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.5)'; X.stroke(); X.restore(); }
      const am = E.back(p(t, T.amido - .06, .35)) * (1 - E.i(p(t, 9.76, .16)));
      if (am > 0) { starchSeal(540, 500, am, t); ring(t, 540, 500, T.amido, 100, 300, '#ffffff', .5); }
    }
    // 4. o segredo: raios; frita 2 vezes
    { const a = p(t, T.segredo - .05, .3) * (1 - p(t, 12.98, .13)); if (a > 0) rays(540, 430, 60, 520, 18, t * .4, .5 * a); }
    { const a = p(t, T.frita2 - .05, .2), out = p(t, 14.0, .13); if (a > 0 && out < 1) {
      bigText('FRITA', 380, 420, 128, '#ffffff', lerp(1.3, 1, E.o(a)) * (1 - .15 * out), cl(a * 3) * (1 - out), { inner: ['#8a4108', 9], rot: -.03 });
      const b = E.back(p(t, T.frita2 + .02, .3)) * (1 - out); if (b > 0) { const n = t < T.duas - .02 ? 1 : 2, pu = 1 + .22 * bump(t, T.duas - .03, .3);
        X.save(); X.translate(790, 420); X.scale(b * pu, b * pu); X.rotate(Math.sin(t * 3) * .04); shadow(6, 110, 110, 16, .35);
        surf(ell(0, 0, 104, 104), -104, -104, 208, 208, REDP, { hatch: false, specA: .6, lw: 1.2 });
        const flipN = bump(t, T.duas - .1, .16); X.save(); X.scale(1, 1 - .9 * flipN); txt(String(n), 0, 4, 140, { fill: '#ffffff', sw: 12, stroke: INK }); X.restore(); X.restore();
        if (t > T.duas) ring(t, 790, 420, T.duas, 100, 260, '#ffd54a', .5); }
      const v = E.back(p(t, T.vezes - .05, .3)) * (1 - out); if (v > 0) bigText('VEZES!', 540, 560, 110, '#ffd54a', v * (1 + .06 * Math.sin(t * 6)), 1 - out, { inner: ['#8a4108', 9], rot: .02 });
    } }
    // 5. temperatura 160 / 180
    const temp = (tin, tout, from, to, tReach, col) => { const a = p(t, tin - .04, .2), out = p(t, tout, .13); if (a <= 0 || out >= 1) return; const v = Math.round(lerp(from, to, E.o(p(t, tin - .02, tReach - tin + .02)))); bigText(`${v}°C`, 540, 430, 150, col, lerp(1.15, 1, E.o(a)) * (1 - .15 * out) * (1 + .12 * bump(t, tReach - .02, .3)), cl(a * 3) * (1 - out), { inner: ['#ffffff', 10], rot: -.03 }); if (t > tReach) ring(t, 540, 430, tReach, 120, 340, col, .5); };
    temp(T.cento, 16.74, 60, 160, T.sessenta, '#f2a52a');
    temp(T.cento2, 23.44, 170, 180, T.oitenta, RED);
    // 5. timer digital 5 min
    { const a = E.back(p(t, T.por2 - .06, .3)) * (1 - E.i(p(t, 17.7, .14))); if (a > 0) { const v = Math.round(5 * E.o(p(t, T.por2, T.cinco - T.por2))); digiTimer(540, 450, a * (1 + .1 * bump(t, T.cinco - .02, .3)), `0${v}:00`, t); } }
    // 6. relógio 10 min
    { const a = E.back(p(t, T.dez - .2, .3)) * (1 - E.i(p(t, 20.5, .14))); if (a > 0) { const v = Math.round(10 * E.o(p(t, T.dez - .18, .18))); wallClock(240, 430, a * .9 * (1 + .1 * bump(t, T.dez - .02, .3)), v, t, T.dez - .18); } }
    // 7. douradinha: brilho
    if (t > T.dour - .1 && t < 24.8) { const sx = SXw(PX), sy = SY(basketY(t) + 60); rays(sx, sy, 80, 360, 14, t * .5, .35 * p(t, T.dour - .1, .3) * (1 - p(t, 24.6, .2))); for (let k = 0; k < 8; k++) sparkle(sx - 180 + k * 52, sy - 60 + (k % 3) * 50, .6 * bump(t, T.dour - .05 + k * .05, .5)); }
    // 9. CROC!
    { const a = E.back(p(t, T.crocante - .03, .3)) * (1 - E.i(p(t, 28.7, .14))); if (a > 0) starBurst(790, 700, a * (1 + .1 * bump(t, T.crocante, .3)), -.12 + Math.sin(t * 9) * .03, '#ffd54a', 'CROC!', RED); }
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d');
      DUR = ctx.b - ctx.a;
      const R = i => Math.max(0, ctx.rel(i));
      Object.assign(T, {
        sua: R(0), batata: R(1), frita: R(2), murcha: R(4), ench: R(6), voce: R(7), pulando: R(9), passo: R(11), corta: R(12), batatas: R(14), em: R(15), palitos: R(16),
        deixa: R(18), molho: R(20), agua: R(22), gelada: R(23), por: R(24), trinta: R(25), minutos: R(26), isso: R(27), tira: R(28), amido: R(30), depois: R(31), seca: R(32),
        bem: R(34), com: R(35), pano: R(36), prato: R(38), agora: R(39), segredo: R(41), frita2: R(42), duas: R(43), vezes: R(44), primeiro: R(45), oleo: R(47), morno: R(48),
        cento: R(50), sessenta: R(52), graus: R(53), por2: R(54), cinco: R(55), minutos2: R(56), so: R(57), cozinhar: R(59), tira2: R(60), deixa2: R(62), descansar: R(63),
        dez: R(64), minutos3: R(65), depois2: R(66), volta: R(67), oleo2: R(69), bem2: R(70), quente: R(71), cento2: R(73), oitenta: R(75), graus2: R(76), ate: R(77), dour: R(79),
        sal: R(80), final: R(83), ainda: R(86), quente2: R(87), fica: R(88), sequinha: R(89), crocante: R(90), fora: R(92), macia: R(94), dentro: R(96),
        entra: R(97), grupo: R(99), receitas: R(101), whats: R(103), link: R(105), bio: R(108), E: R(109), produtos: R(111), cozinha: R(113), que: R(114), bio2: R(120)
      });
      CHOPS.push(T.corta + .02, T.batatas + .02, T.em + .02);
      for (let k = 0; k < 9; k++) HF.push({ x: -112 + k * 28, y: 14, a: (k - 4) * .1 + (rnd(k * 1.3) - .5) * .12, l: 150 + rnd(k * 2.1) * 36, w: 36, pal: SOGP, o: { bend: .2 + rnd(k * 3.3) * .22, flip: k < 4, oily: 1, seed: k } });
      HFF.push({ x: -118, y: -386, a: -.5, l: 170, w: 36, b: .92, flip: true }, { x: 122, y: -382, a: .45, l: 165, w: 36, b: .9, flip: false }, { x: -52, y: -372, a: -.12, l: 140, w: 34, b: .86, flip: true });
      for (let k = 0; k < 13; k++) GF.push({ x: -120 + k * 20, y: 14, a: (k - 6) * .07 + (rnd(k * 1.7) - .5) * .1, l: 120 + rnd(k * 2.9) * 40, w: 34, pal: GOLDP, o: { crisp: 1, salt: .9, seed: 100 + k } });
      for (let k = 0; k < 8; k++) BS.push({ x: -170 + (k % 2) * 14, y: -70 + k * 15, a: Math.PI / 2 + (rnd(k * 4.1) - .5) * .08, l: 250, w: 30 });
      for (let k = 0; k < 8; k++) WF.push({ x: -110 + (k % 4) * 22, y: 925 + (k % 4) * 15 - (k > 3 ? 18 : 0), a: Math.PI / 2 + (k % 2 ? .45 : -.45) + (rnd(k * 2.6) - .5) * .2, l: 190, w: 28 });
      for (let k = 0; k < 8; k++) TF.push({ x: -290 + (k % 2) * 12, y: -54 + k * 15, a: Math.PI / 2 + (rnd(k * 5.1) - .5) * .06, l: 235, w: 30 });
      for (let k = 0; k < 14; k++) BF.push({ x: -130 + k * 20 + (rnd(k * 1.9) - .5) * 8, y: rnd(k * 2.3) * 10, a: (k - 6.5) * .05 + (rnd(k * 3.1) - .5) * .3, l: 175 + rnd(k * 4.3) * 40, w: 30 });
      for (let k = 0; k < 14; k++) RF.push({ x: -225 + (k % 7) * 52 + (rnd(k * 1.3) - .5) * 10, y: -26 + Math.floor(k / 7) * 46 + (rnd(k * 2.7) - .5) * 8, a: Math.PI / 2 + (rnd(k * 3.7) - .5) * .5, l: 130, w: 28 });
      for (let k = 0; k < 12; k++) SF.push({ x: -150 + k * 27, y: 20 + (k % 3) * 6, a: (k - 5.5) * .09 + (rnd(k * 6.1) - .5) * .2, l: 150 + rnd(k * 2.2) * 40, w: 32 });
      KEYS.push(
        [0, .01, ZA + 540, 800, 1.07], [.01, .34, ZA + 540, 800, 1.03], [.34, 2.45, ZA + 540, 796, 1.07],
        [2.5, 2.85, ZS + 540, 900, 1.0], [2.85, 4.05, ZS + 540, 895, 1.05],
        [4.05, 4.4, ZB + 330, 900, 1.32], [4.4, 5.85, ZB + 330, 905, 1.38],
        [5.85, 6.2, ZB + 560, 900, 1.04], [6.2, 6.8, ZB + 580, 900, 1.06], [6.8, 7.1, ZB + 720, 890, 1.22], [7.1, 8.8, ZB + 730, 885, 1.25], [8.8, 9.1, ZB + 790, 900, 1.42], [9.1, 9.72, ZB + 790, 905, 1.46],
        [9.72, 10.1, ZB + 1300, 920, 1.15], [10.1, 10.55, ZB + 1320, 925, 1.22], [10.55, 11.3, ZB + 1320, 930, 1.3], [11.3, 11.72, ZB + 1320, 925, 1.2],
        [11.72, 12.15, ZC + 560, 830, .96], [12.15, 14.1, ZC + 560, 830, 1.0],
        [14.1, 14.45, ZC + 470, 860, 1.14], [14.45, 15.5, ZC + 480, 860, 1.18], [15.5, 15.8, ZC + 330, 800, 1.3], [15.8, 16.8, ZC + 330, 795, 1.34], [16.8, 17.1, ZC + 480, 860, 1.12], [17.1, 17.85, ZC + 480, 860, 1.14], [17.85, 18.2, ZC + 470, 860, 1.36], [18.2, 18.85, ZC + 470, 862, 1.42],
        [18.85, 19.15, ZC + 560, 800, 1.04], [19.15, 19.5, ZC + 1020, 880, 1.15], [19.5, 20.6, ZC + 1040, 885, 1.2],
        [20.6, 20.95, ZC + 760, 860, .95], [20.95, 21.3, ZC + 520, 860, 1.08], [21.3, 22.3, ZC + 480, 860, 1.16], [22.3, 22.6, ZC + 330, 800, 1.3], [22.6, 23.45, ZC + 330, 795, 1.34], [23.45, 23.8, ZC + 460, 800, 1.3], [23.8, 24.7, ZC + 460, 790, 1.38],
        [24.7, 25.05, SBX, 880, 1.12], [25.05, 26.3, SBX, 880, 1.16], [26.3, 26.6, SBX, 860, 1.26], [26.6, 26.95, SBX, 860, 1.28],
        [26.95, 27.25, ZH + 540, 880, 1.0], [27.25, 27.95, ZH + 520, 880, 1.03], [27.95, 28.25, ZH + 620, 900, 1.34], [28.25, 29.0, ZH + 620, 900, 1.38], [29.0, 29.3, ZH + 640, 900, 2.45], [29.3, 29.95, ZH + 640, 902, 2.6],
        [29.97, 29.98, ZI + 540, 960, 1.0], [30.0, T.E - .2, ZI + 540, 955, 1.04], [T.E - .2, T.E + .25, ZI + 540, 960, 1.0], [T.E + .25, DUR, ZI + 540, 958, 1.03]
      );
      PUN.push([T.batata, .03], [T.murcha, .06], [T.ench, .04], [T.passo, .06], [T.corta, .02], [T.palitos, .04], [T.molho, .03], [T.gelada, .04], [T.trinta, .03], [T.amido, .04], [T.seca + .3, .03], [T.bem, .04], [T.com, .03],
        [T.segredo, .04], [T.duas, .04], [T.morno + .3, .03], [T.sessenta, .04], [T.cinco, .03], [T.tira2, .03], [T.dez, .03], [T.volta + .45, .05], [T.quente, .04], [T.oitenta, .04], [T.dour, .05],
        [T.sal, .03], [T.ainda, .05], [T.sequinha + .2, .05], [T.crocante, .07], [T.macia, .04], [T.bio, .03], [T.produtos, .03], [T.bio2, .03]);
      SHK.push([0, 12, .4], [T.murcha, 10, .35], [T.passo, 12, .4], [T.palitos, 6, .25], [T.volta + .45, 9, .35], [T.quente, 8, .3], [T.crocante, 14, .4], [T.ainda, 6, .25]);
      const S = [
        [.04, 'impact', .9], [.04, 'shot', 1.6], [.05, 'thud', 1], [.08, 'whoosh', .5], [T.batata, 'pop', 2.4], [T.batata, 'pop2', 1.2], [T.murcha, 'stamp', 4], [T.murcha + .02, 'error', 4],
        [T.murcha + .82, 'pop2', 3.6], [T.ench, 'drop', 11], [T.ench + .5, 'drop', 8.5],
        [2.5, 'whoosh', 1.5], [2.55, 'pop', 2.6], [2.67, 'pop2', 2], [T.pulando, 'swish', 3.5], [T.pulando + .45, 'pop2', 1.6], [T.passo, 'stamp', 3.8], [T.passo + .02, 'error', 4],
        [4.05, 'whoosh', .12], [T.corta + .02, 'cut', .11], [T.batatas + .02, 'cut', .1], [T.em + .02, 'cut', .1], [T.palitos, 'pop', .12], [T.palitos + .12, 'pop2', .14], [T.palitos + .24, 'pop2', .12],
        [5.85, 'whoosh', .16], [T.molho, 'drop', .2], [T.molho + .12, 'drop', .14], [T.agua - .1, 'drop', .12], [T.gelada, 'shimmer', .22], [T.gelada + .05, 'tick', .14],
        [T.por, 'pop', .16], [T.trinta, 'ding', .2], [T.minutos, 'tick', .1], [T.tira, 'swish', .12], [T.amido, 'pop', .12],
        [9.72, 'whoosh', .18], [T.seca + .06, 'swish', .18], [T.bem, 'thud', .26], [T.com, 'thud', .2], [T.pano, 'pop2', .12], [T.prato + .05, 'swish', .14], [T.prato + .3, 'shimmer', .16],
        [11.72, 'whoosh', .2], [T.agora, 'riser', .12], [T.segredo, 'ding', .15], [T.frita2, 'pop', .18], [T.duas - .02, 'spin', .16], [T.duas, 'pop2', .16], [T.vezes, 'stamp', .24],
        [14.1, 'zoomin', .12], [T.primeiro, 'pop', .16], [T.oleo, 'shimmer', .14], [T.morno + .3, 'drop', .18], [T.morno + .35, 'zap', .06], [15.5, 'whoosh', .12], [T.cento, 'tick', .1], [T.sessenta, 'ding', .2],
        [T.por2, 'pop', .14], [T.cinco, 'blip', .18], [T.cinco + .2, 'blip', .12], [T.so, 'pop2', .12], [17.85, 'zoomin', .1],
        [T.tira2, 'swish', .2], [T.tira2 + .25, 'drop', .1], [T.deixa2, 'whoosh', .14], [T.descansar, 'pop2', .12], [T.dez - .2, 'pop', .14], [T.dez, 'ding', .18],
        [T.depois2, 'swish', .18], [T.volta + .45, 'thud', .22], [T.volta + .47, 'zap', .1], [T.oleo2, 'pop', .14], [T.quente, 'zap', .12], [22.3, 'whoosh', .12], [T.cento2, 'tick', .1], [T.oitenta, 'ding', .22],
        [T.ate - .05, 'swish', .14], [T.dour, 'shimmer', .16], [T.dour + .1, 'ding', .16],
        [24.7, 'whoosh', .18], [24.8, 'drop', .12], [T.sal - .2, 'pop', .14], [T.sal, 'shimmer', .18], [T.final, 'pop2', .12], [T.ainda - .04, 'swish', .2], [T.quente2, 'pop2', .14],
        [26.95, 'whoosh', .18], [T.fica, 'pop', .16], [T.sequinha - .1, 'swish', .1], [T.sequinha + .2, 'spin', .06], [T.sequinha + .25, 'ding', .1],
        [T.crocante - .02, 'snap', .36], [T.crocante, 'stamp', .2], [T.fora, 'shimmer', .14], [29.0, 'zoomin', .1], [T.macia, 'pop2', .14], [T.dentro, 'shimmer', .14],
        [29.97, 'whoosh', .2], [T.entra, 'pop', .12], [T.grupo - .05, 'notif', .16], [T.receitas, 'pop2', .16], [T.whats, 'click', .12], [T.link, 'pop', .12], [T.bio, 'ding', .16],
        [T.E - .14, 'whoosh', .18], [T.E + .04, 'pop2', .14], [T.produtos, 'pop', .12], [T.produtos + .14, 'pop2', .14], [T.cozinha, 'pop', .18], [T.cozinha + .2, 'click', .14], [T.bio2, 'ding', .22]
      ];
      const BODY = 5;
      for (let k = 0; k < 13; k += 2) S.push([T.que + k / 13 * (T.bio2 - T.que - .1), 'key', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v * (tt > 4.0 ? BODY : 1) * (['impact', 'stamp', 'thud', 'shatter', 'snap', 'boom'].includes(n) ? .5 : .63)));
    },
    seek(t) {
      TT = t;
      const [cx, cy, z, sx, sy] = cam(t); CZ = z; CY = cy; CX = cx;
      LW = 4.2 / z * Math.min(z, 1.2);
      V = { x0: cx - 560 / z, x1: cx + 560 / z, y0: cy - 980 / z, y1: cy + 980 / z };
      const W = () => X.setTransform(z, 0, 0, z, 540 - cx * z + sx, 960 - cy * z + sy);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#8fd6c2'; X.fillRect(0, 0, 1080, 1920);
      W();
      wall(Math.max(V.x0, ZA - 3000), V.y0, Math.min(V.x1, ZI - 30), V.y1, t);
      ctaWall(Math.max(V.x0, ZI - 30), V.y0, V.x1, V.y1, t);
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(-60, 304, 1200, 1700); X.clip(); W();
      counter(ZA - 3000, ZI - 30, t);
      if (vis(ZI - 60, 300, ZI + 20, 1920)) surf(rr(ZI - 60, V.y0 - 20, 40, V.y1 - V.y0 + 40, 4), ZI - 60, V.y0, 40, V.y1 - V.y0, CHROME, { hatch: false, spec: false });
      hookScene(t); stepsScene(t); boardScene(t); bowlScene(t); towelScene(t); rackScene(t); fryerScene(t); saltScene(t); heroScene(t); ctaF(t);
      X.restore();
      X.setTransform(1, 0, 0, 1, 0, 0);
      for (let k = 0; k < 18; k++) { const u = (t * .06 + rnd(k * 9.3)) % 1, y = 1500 - u * 1140; X.fillStyle = `rgba(255,230,170,${.5 * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(80 + rnd(k * 2.7) * 920 + Math.sin(t * .8 + k) * 20, y, 2 + rnd(k) * 3, 0, TAU); X.fill(); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(60,30,10,0)'); vg.addColorStop(1, 'rgba(60,30,10,.3)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      for (const tf of [T.murcha, T.passo, T.palitos, T.amido, T.duas, T.volta + .45, T.dour, T.crocante]) { const fl = 1 - p(t, tf, .18); if (t > tf && fl > 0) { X.fillStyle = `rgba(255,255,255,${.2 * fl})`; X.fillRect(0, 0, 1080, 1920); } }
      X.save(); X.beginPath(); X.rect(0, 312, 1080, 1700); X.clip();
      hookText(t); labelsText(t); overlays(t);
      X.restore();
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
