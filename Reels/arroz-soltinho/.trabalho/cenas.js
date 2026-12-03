// Arroz soltinho — Animação Premium (Canvas 2D). Um mundo só, câmera que anda por uma cozinha brasileira do dia a dia, alegre:
// parede amarelo-mostarda, faixa de azulejo terracota, azulejo branco de metrô, bancada de granito verde, armários terracota,
// piso de lajota vermelha, fogão de 4 bocas branco esmaltado com tampa de vidro levantada, panela de alumínio com tampa de vidro.
// ZA arroz empapado (gancho) · ZB cuba com torneira de parede (lavar) · ZC fogão (panela, alho, refogar, chaleira, tampa, pano, garfo) · ZI CTA vermelho.
// legenda: o agrupamento do motor junta palavras curtas ao grupo anterior mesmo depois de ponto final.
// Aqui só reparte os grupos no fim de frase (. ! ? :) — sem mexer em textos/tempos nem no motor.
if (window.MQ && typeof MQ.grupos === 'function' && !MQ.__fimFrase) {
  const g0 = MQ.grupos; MQ.__fimFrase = true;
  MQ.grupos = (...a) => { const out = []; for (const [s0, e0] of g0(...a)) { let st = s0; for (let i = s0; i < e0; i++) if (/[.!?…]$/.test(MQ.WORDS[i].w)) { out.push([st, i]); st = i + 1; } out.push([st, e0]); } return out; };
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

  // ---------- cenário: parede mostarda, faixa de azulejo terracota, azulejo branco, granito verde, armários terracota ----------
  const ZA = 0, ZB = 1300, ZC = 2600, ZI = 4300;
  const STR = 506, TIL = 552, CT = 820, LIP = 1090, CAB = 1126, FL = 1890;
  const SXw = wx => 540 + (wx - CX) * CZ;
  function wall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(0, Math.min(y0, STR - 600), 0, STR); g.addColorStop(0, '#d79d26'); g.addColorStop(1, '#f2c24e');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, STR - y0);
    for (let x = Math.floor(x0 / 46) * 46; x < x1; x += 46) { X.fillStyle = `rgba(150,90,0,${.03 + .04 * rnd(x * .13 + 2)})`; X.fillRect(x, y0, 23, STR - y0); }
    X.fillStyle = '#6e2a10'; X.fillRect(x0, STR, x1 - x0, TIL - STR);
    for (let x = Math.floor(x0 / 46) * 46; x < x1; x += 46) {
      const gg = X.createLinearGradient(x, STR, x + 46, TIL); gg.addColorStop(0, '#f39563'); gg.addColorStop(1, '#c2562c');
      X.fillStyle = gg; X.fillRect(x + 2.5, STR + 3, 41, TIL - STR - 6); X.fillStyle = 'rgba(255,235,210,.55)'; X.fillRect(x + 7, STR + 8, 15, 4);
      X.fillStyle = '#fff2dc'; X.beginPath(); X.arc(x + 23, (STR + TIL) / 2 + 2, 5, 0, TAU); X.fill();
    }
    line([x0, STR, x1, STR], 3.5, INK); line([x0, TIL, x1, TIL], 3.5, INK);
    X.fillStyle = '#c2c8cf'; X.fillRect(x0, TIL, x1 - x0, CT - TIL);
    const tw = 120, th = 54;
    for (let r = 0; TIL + r * th < CT; r++) {
      const off = (r % 2) * tw / 2, y = TIL + r * th;
      for (let x = Math.floor((x0 - off) / tw) * tw + off; x < x1; x += tw) {
        const gg = X.createLinearGradient(x, y, x + tw * .4, y + th); gg.addColorStop(0, '#ffffff'); gg.addColorStop(1, '#e2e7ed');
        X.fillStyle = gg; X.beginPath(); X.roundRect(x + 3, y + 3, tw - 6, th - 6, 7); X.fill();
        X.fillStyle = 'rgba(255,255,255,.95)'; X.fillRect(x + 12, y + 9, tw * .32, 4);
        X.fillStyle = 'rgba(110,120,140,.16)'; X.fillRect(x + 6, y + th - 10, tw - 12, 5);
      }
    }
    X.fillStyle = 'rgba(40,40,60,.13)'; X.fillRect(x0, CT - 30, x1 - x0, 30);
    X.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) { const sh = .5 + .5 * Math.sin(t * 1.1 + k * 2); X.fillStyle = `rgba(255,190,90,${.06 + .03 * sh})`; for (let bx = Math.floor(x0 / 1300) * 1300 - 300; bx < x1; bx += 1300) { X.beginPath(); X.moveTo(bx + k * 200, y0); X.lineTo(bx + 130 + k * 200, y0); X.lineTo(bx + 900 + k * 260, CT); X.lineTo(bx + 660 + k * 260, CT); X.closePath(); X.fill(); } }
    X.globalCompositeOperation = 'source-over';
  }
  function counter(x0, x1) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CT, x1, 1920)) return;
    const g = X.createLinearGradient(0, CT, 0, LIP); g.addColorStop(0, '#16291f'); g.addColorStop(1, '#2e5442'); X.fillStyle = g; X.fillRect(x0, CT, x1 - x0, LIP - CT);
    X.save(); X.beginPath(); X.rect(x0, CT, x1 - x0, LIP - CT); X.clip();
    for (let i = Math.floor(x0 / 40); i < x1 / 40; i++) for (let j = 0; j < 7; j++) {
      const r1 = rnd(i * 7.1 + j * 1.3), r2 = rnd(i * 3.7 + j * 5.9), sx = i * 40 + r1 * 40, sy = CT + 6 + r2 * (LIP - CT - 12);
      X.fillStyle = j % 3 === 0 ? 'rgba(190,230,200,.32)' : j % 3 === 1 ? 'rgba(6,14,10,.55)' : 'rgba(120,170,130,.3)';
      X.beginPath(); X.ellipse(sx, sy, 2 + r1 * 4, 1.5 + r2 * 2.5, 0, 0, TAU); X.fill();
    }
    X.fillStyle = 'rgba(255,240,210,.08)'; for (let bx = Math.floor(x0 / 700) * 700 - 700; bx < x1 + 200; bx += 700) { X.beginPath(); X.moveTo(bx, CT); X.lineTo(bx + 160, CT); X.lineTo(bx + 60, LIP); X.lineTo(bx - 100, LIP); X.closePath(); X.fill(); }
    X.restore();
    line([x0, CT, x1, CT], LW, INK);
    const g2 = X.createLinearGradient(0, LIP, 0, CAB); g2.addColorStop(0, '#3c6a52'); g2.addColorStop(1, '#10221a'); X.fillStyle = g2; X.fillRect(x0, LIP, x1 - x0, CAB - LIP);
    line([x0, LIP + 5, x1, LIP + 5], 3, 'rgba(200,240,210,.5)'); line([x0, LIP, x1, LIP], LW, INK); line([x0, CAB, x1, CAB], LW, INK);
    X.fillStyle = 'rgba(40,20,10,.35)'; X.fillRect(x0, CAB, x1 - x0, 14);
  }
  function towel(x, y, t, c, w = 130, h = 300, swing = true) {
    X.save(); X.translate(x, y); if (swing) X.rotate(Math.sin(t * 1.6 + c) * .05);
    const pth = () => { X.moveTo(0, 0); X.lineTo(w, 0); X.quadraticCurveTo(w + 10, h / 2, w, h); X.lineTo(4, h + 6); X.quadraticCurveTo(-8, h / 2, 0, 0); X.closePath(); };
    X.fillStyle = 'rgba(40,20,10,.25)'; X.save(); X.translate(8, 10); X.beginPath(); pth(); X.fill(); X.restore();
    X.save(); X.beginPath(); pth(); X.clip(); X.fillStyle = '#fffaf0'; X.fillRect(-12, -12, w + 30, h + 30);
    X.fillStyle = '#d0663a'; X.fillRect(-12, h * .12, w + 30, 16); X.fillRect(-12, h * .8, w + 30, 16);
    X.fillStyle = '#5fae3c'; X.fillRect(-12, h * .12 + 22, w + 30, 5); X.fillRect(-12, h * .8 + 22, w + 30, 5);
    for (let j = 0; j < 30; j++) { X.fillStyle = 'rgba(150,110,70,.12)'; X.fillRect(rnd(j + c) * w, rnd(j * 3 + c) * h, 2, 10); }
    const gg = X.createLinearGradient(0, 0, w, 0); gg.addColorStop(0, 'rgba(255,255,255,.3)'); gg.addColorStop(1, 'rgba(60,20,10,.26)'); X.fillStyle = gg; X.fillRect(-12, -12, w + 30, h + 30); X.restore();
    X.beginPath(); pth(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    for (let j = 0; j < Math.floor(w / 16); j++) line([10 + j * 16, h + 4, 10 + j * 16, h + 20], 3, INK);
    X.restore();
  }
  function cabinets(x0, x1, t) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CAB, x1, 2100)) return;
    X.fillStyle = '#7e3214'; X.fillRect(x0, CAB, x1 - x0, FL - CAB);
    const dw = 270;
    for (let x = Math.floor(x0 / dw) * dw; x < x1; x += dw) {
      const c = Math.round(x / dw);
      surf(rr(x + 12, CAB + 20, dw - 24, 120, 10), x + 12, CAB + 20, dw - 24, 120, TERRA, { spec: false });
      surf(rr(x + dw / 2 - 40, CAB + 70, 80, 18, 9), x + dw / 2 - 40, CAB + 70, 80, 18, WOOD, { hatch: false, lw: .7, specA: .9 });
      surf(rr(x + 12, CAB + 160, dw - 24, FL - CAB - 180, 10), x + 12, CAB + 160, dw - 24, FL - CAB - 180, TERRA, { spec: false });
      X.save(); X.lineWidth = 6; X.strokeStyle = 'rgba(255,238,220,.7)'; X.beginPath(); X.roundRect(x + 40, CAB + 192, dw - 80, FL - CAB - 248, 10); X.stroke(); X.lineWidth = 2.5; X.strokeStyle = 'rgba(110,42,16,.6)'; X.beginPath(); X.roundRect(x + 46, CAB + 198, dw - 92, FL - CAB - 260, 8); X.stroke(); X.restore();
      const kx = c % 2 ? x + dw - 48 : x + 48;
      surf(ell(kx, CAB + 380, 16, 16), kx - 16, CAB + 364, 32, 32, WOOD, { hatch: false, lw: .7, specA: 1 });
      const gu = (TT * .4 + c * .37) % 1; if (gu < .25) sparkle(kx, CAB + 380, .4, Math.sin(gu / .25 * Math.PI));
      if (((c % 3) + 3) % 3 === 1) towel(x + dw / 2 - 65, CAB + 100, t, c);
      const g2 = (TT * .45 + c * .23) % 1; if (g2 < .3) { const u = g2 / .3; sparkle(x + dw / 2 - 30 + 60 * u, CAB + 80, .45, Math.sin(u * Math.PI)); }
    }
    X.save(); X.globalCompositeOperation = 'lighter'; for (let bx = Math.floor(x0 / 1100) * 1100 - 1100 + (TT * 160) % 1100; bx < x1 + 400; bx += 1100) { X.fillStyle = 'rgba(255,200,130,.08)'; X.beginPath(); X.moveTo(bx, CAB); X.lineTo(bx + 140, CAB); X.lineTo(bx - 160, FL); X.lineTo(bx - 300, FL); X.closePath(); X.fill(); } X.restore();
    X.fillStyle = '#5a200c'; X.fillRect(x0, FL - 20, x1 - x0, 20);
    for (let x = Math.floor(x0 / 150) * 150; x < x1; x += 150) { const fg = X.createLinearGradient(0, FL, 0, 2050); fg.addColorStop(0, ((x / 150) % 2) ? '#c0502e' : '#b04628'); fg.addColorStop(1, '#6e2412'); X.fillStyle = fg; X.fillRect(x, FL, 150, 200); line([x, FL, x, 2100], 3, 'rgba(60,20,10,.5)'); }
  }

  // ---------- grãos de arroz ----------
  const G = [];
  function riceGrains(cx, cy, rx, ry, o) {
    const raw = o.raw || 0, c = o.c || 0, f = o.f || 0, n = Math.min(G.length, o.n || 300), sp = o.spin || 0;
    const base = o.base || mixP(['#f6efdc', '#e0d2ad', '#b39d74'], f > 0 ? ['#f3efe6', '#ddd6c6', '#aaa08a'] : ['#fdfbf6', '#ebe6da', '#bdb3a0'], 1 - raw);
    surf(ell(cx, cy, rx, ry), cx - rx, cy - ry, 2 * rx, 2 * ry, base, { hatch: false, rim: false, line: false, specA: .25 });
    const L = (o.L || 12) * (1 + .12 * c), W = (o.W || 4.4) * (1 + .28 * c);
    const fill = raw > 0 ? mix('#fffdf7', '#efe2c0', raw) : '#ffffff';
    const edge = raw > 0 ? 'rgba(150,118,70,.55)' : `rgba(126,106,78,${.42 + .25 * f})`;
    X.lineWidth = 1.3;
    for (let k = 0; k < n; k++) {
      const g = G[k], a = g.a + sp * (1.25 - g.r * .7), r = g.r * (.96 - .04 * f);
      const x = cx + Math.cos(a) * rx * r; let y = cy + Math.sin(a) * ry * r;
      if (o.dome) y -= o.dome * (1 - g.r * g.r);
      if (o.bob) y -= o.bob(x, y, k);
      const ang = g.rot + sp * .6;
      if (f > 0) { X.fillStyle = `rgba(110,88,58,${.3 * f})`; X.beginPath(); X.ellipse(x + 1.6, y + 2.6, L * g.L, W, ang, 0, TAU); X.fill(); }
      X.beginPath(); X.ellipse(x, y, L * g.L, W, ang, 0, TAU); X.fillStyle = fill; X.fill(); X.strokeStyle = edge; X.stroke();
      if (g.h > .55 && raw < .6) { X.fillStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.ellipse(x - Math.cos(ang) * L * .25, y - 1.3, L * .38, W * .32, ang, 0, TAU); X.fill(); }
      if (raw > .3 && g.h < .3) { X.fillStyle = 'rgba(255,255,255,.75)'; X.beginPath(); X.ellipse(x, y, L * .45, W * .4, ang, 0, TAU); X.fill(); }
    }
  }
  function grain1(x, y, ang, s, col = '#ffffff') { X.beginPath(); X.ellipse(x, y, 12 * s, 4.8 * s, ang, 0, TAU); X.fillStyle = col; X.fill(); X.lineWidth = 1.5; X.strokeStyle = 'rgba(120,98,66,.75)'; X.stroke(); X.fillStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.ellipse(x - 2, y - 1.4, 4 * s, 1.4 * s, ang, 0, TAU); X.fill(); }

  // ---------- 1. gancho (ZA) ----------
  function filtro(x, by, t) {
    X.save(); X.translate(x, by);
    shadow(0, 0, 120, 16, .35);
    const lo = () => { X.moveTo(-92, -150); X.bezierCurveTo(-132, -112, -122, -22, -80, 0); X.lineTo(80, 0); X.bezierCurveTo(122, -22, 132, -112, 92, -150); X.closePath(); };
    const up = () => { X.moveTo(-88, -150); X.bezierCurveTo(-122, -196, -112, -292, -70, -318); X.lineTo(70, -318); X.bezierCurveTo(112, -292, 122, -196, 88, -150); X.closePath(); };
    surf(lo, -128, -150, 256, 150, TERRA, { specA: .45 });
    surf(up, -118, -318, 236, 168, TERRA, { specA: .45 });
    for (const pth of [lo, up]) { X.save(); X.beginPath(); pth(); X.clip(); X.strokeStyle = 'rgba(255,240,220,.8)'; X.lineWidth = 4; for (const yy of [-60, -230]) { X.beginPath(); X.ellipse(0, yy, 130, 16, 0, 0, Math.PI); X.stroke(); } X.lineWidth = 5; X.setLineDash([2, 12]); X.lineCap = 'round'; for (const yy of [-84, -254]) { X.beginPath(); X.ellipse(0, yy, 130, 16, 0, 0, Math.PI); X.stroke(); } X.restore(); }
    surf(ell(0, -150, 92, 16), -92, -166, 184, 32, TERRAD, { hatch: false, spec: false, rim: false, lw: .8 });
    surf(ell(0, -318, 72, 16), -72, -334, 144, 32, TERRAD, { hatch: false, spec: false, lw: .8 });
    surf(ell(0, -340, 20, 14), -20, -354, 40, 28, TERRA, { hatch: false, lw: .7 });
    surf(rr(60, -86, 56, 18, 8), 60, -86, 56, 18, STEEL, { hatch: false, lw: .7, specA: .9 });
    surf(rr(100, -80, 16, 30, 6), 100, -80, 16, 30, STEEL, { hatch: false, spec: false, lw: .7 });
    const dp = (t * .9) % 1; if (dp < .7) { const dy = -46 + 60 * E.i(dp / .7); X.fillStyle = 'rgba(180,225,250,.9)'; X.beginPath(); X.ellipse(108, dy, 5, 7, 0, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke(); }
    X.restore();
  }
  function herbPot(x, by, t) {
    X.save(); X.translate(x, by);
    shadow(0, 0, 80, 12, .32);
    for (let k = 0; k < 9; k++) {
      const a = -1.2 + k * .3 + Math.sin(t * 1.5 + k) * .05, L = 110 + (k % 3) * 30, ex = Math.sin(a) * L, ey = -110 - Math.cos(a) * L;
      line([0, -110, ex, ey], 7, INK); line([0, -110, ex, ey], 4, '#3d7a2a');
      for (const f of [.5, .75]) { X.save(); X.translate(ex * f, -110 + (ey + 110) * f); X.rotate(a + (k % 2 ? .9 : -.9)); surf(ell(0, -12, 12, 20), -12, -32, 24, 40, LEAF, { hatch: false, rim: false, spec: false, lw: .5 }); X.restore(); }
      X.save(); X.translate(ex, ey); X.rotate(a); surf(ell(0, -18, 20, 30), -20, -48, 40, 60, LEAF, { hatch: false, rim: false, lw: .6, specA: .6 }); line([0, 6, 0, -40], 2, 'rgba(235,255,215,.9)'); X.restore();
    }
    surf(poly([-70, -120, 70, -120, 52, 0, -52, 0]), -70, -120, 140, 120, TERRA, { specA: .45 });
    surf(rr(-80, -134, 160, 30, 6), -80, -134, 160, 30, TERRAD, { hatch: false, spec: false });
    X.restore();
  }
  function plateR(cx, cy, rx, ry) {
    shadow(cx, cy + ry * .5, rx * 1.04, ry * .6, .4);
    surf(ell(cx, cy + 10, rx * .98, ry * .98), cx - rx, cy + 10 - ry, rx * 2, ry * 2, ['#e8e6e0', '#cfcbc2', '#9a958a'], { hatch: false, spec: false, rim: false });
    surf(ell(cx, cy, rx, ry), cx - rx, cy - ry, rx * 2, ry * 2, ['#ffffff', '#f4f3ef', '#cfcac0'], { hatch: false, specA: .45 });
    X.save(); X.lineWidth = 9; X.strokeStyle = '#5fae3c'; X.beginPath(); X.ellipse(cx, cy, rx * .92, ry * .9, 0, 0, TAU); X.stroke(); X.lineWidth = 3; X.strokeStyle = '#2b6a1a'; X.beginPath(); X.ellipse(cx, cy, rx * .86, ry * .84, 0, 0, TAU); X.stroke(); X.restore();
    X.fillStyle = 'rgba(160,150,130,.18)'; X.beginPath(); X.ellipse(cx, cy + 4, rx * .66, ry * .6, 0, 0, TAU); X.fill();
  }
  // bloco de arroz empapado com colher fincada (lift: o bloco inteiro sobe grudado na colher)
  function mush(x, by, s, o = {}) {
    const lift = o.lift || 0, up = -90 * lift + 12 * (o.dip || 0);
    X.save(); X.translate(x, by); X.scale(s, s);
    shadow(0, 8, 250, 50, .3 * (1 - .4 * cl(lift)));
    if (lift > .01) {
      surf(ell(0, 4, 180, 40), -180, -36, 360, 80, MUSH, { hatch: false, rim: false, lw: .6, specA: .6 });
      [-150, -80, -10, 60, 140].forEach((sx, k) => {
        const th = (24 + 8 * rnd(k)) * (1 - .5 * cl(lift)) - 18 * cl(lift), ty = up + 10, wob = Math.sin(TT * 7 + k) * 6 * cl(lift);
        X.beginPath(); X.moveTo(sx - 26, 2); X.quadraticCurveTo(sx - th * .4 + wob, ty / 2, sx * .85 - 24, ty); X.lineTo(sx * .85 + 24, ty); X.quadraticCurveTo(sx + th * .4 + wob, ty / 2, sx + 26, 2); X.closePath();
        const g = X.createLinearGradient(sx - 24, 0, sx + 24, 0); g.addColorStop(0, '#d6cfbb'); g.addColorStop(.4, '#fbf9f2'); g.addColorStop(1, '#b9b09b');
        X.fillStyle = g; X.fill(); X.lineWidth = LW * .8; X.strokeStyle = INK; X.stroke();
        line([sx - 6, -8, sx * .85 - 6, ty + 12], 3, 'rgba(255,255,255,.85)');
      });
    }
    X.translate(0, up); X.rotate(o.wob || 0);
    const bp = () => { X.moveTo(-232, 0); X.bezierCurveTo(-252, -62, -212, -150, -122, -166); X.bezierCurveTo(-60, -196, 40, -192, 112, -170); X.bezierCurveTo(202, -150, 252, -72, 232, 0); X.ellipse(0, 0, 232, 60, 0, 0, Math.PI, false); X.closePath(); };
    surf(bp, -242, -195, 484, 255, MUSH, { specA: .85, rimC: 'rgba(255,215,160,.45)' });
    X.save(); X.beginPath(); bp(); X.clip();
    for (let k = 0; k < 130; k++) { const gx = -225 + rnd(k * 1.7) * 450, gy = -188 + rnd(k * 2.9) * 246, a = rnd(k * 4.1) * Math.PI; X.beginPath(); X.ellipse(gx, gy, 16, 8, a, 0, TAU); X.fillStyle = 'rgba(255,255,252,.45)'; X.fill(); X.lineWidth = 1.8; X.strokeStyle = 'rgba(150,138,110,.25)'; X.stroke(); }
    X.strokeStyle = 'rgba(110,100,80,.3)'; X.lineWidth = 5; X.lineCap = 'round';
    for (let k = 0; k < 5; k++) { const sx = -170 + k * 85; X.beginPath(); X.moveTo(sx, -40 - (k % 2) * 40); X.quadraticCurveTo(sx + 30, -70 - (k % 3) * 20, sx + 60, -36 - (k % 2) * 30); X.stroke(); }
    X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 7; X.beginPath(); X.moveTo(-180, -100); X.quadraticCurveTo(-130, -158, -40, -172); X.stroke();
    X.lineWidth = 4; X.beginPath(); X.moveTo(120, -150); X.quadraticCurveTo(170, -120, 190, -70); X.stroke();
    for (let k = 0; k < 7; k++) { X.fillStyle = 'rgba(255,255,255,.8)'; X.beginPath(); X.arc(-150 + k * 50, -60 - (k % 3) * 34, 5 + (k % 2) * 3, 0, TAU); X.fill(); }
    X.restore();
    X.save(); X.translate(30, -150); X.rotate(.36 + (o.sw || 0));
    surf(rr(-13, -170, 26, 170, 13), -13, -170, 26, 170, STEEL, { hatch: false, specA: .9 });
    line([-4, -155, -4, -30], 4, 'rgba(255,255,255,.9)');
    X.restore();
    surf(ell(30, -146, 50, 20), -20, -166, 100, 40, MUSH, { hatch: false, rim: false, lw: .7, specA: .8 });
    [[-200, 20], [190, 26], [-120, 44]].forEach(([dx, dy], k) => surf(ell(dx, dy - 6, 22 + k * 4, 12), dx - 26, dy - 18, 52, 24, MUSH, { hatch: false, rim: false, lw: .5, specA: .9 }));
    X.restore();
  }
  function hookScene(t) {
    if (t > 3.4 || !vis(ZA - 100, 0, ZA + 1180, 1920)) return;
    X.save(); X.translate(ZA, 0);
    filtro(150, 1000, t); herbPot(940, 1005, t);
    const sc = 1 + .24 * (1 - E.back(p(t, 0, .34)));
    const bob = 1 + .03 * bump(t, T.arroz - .03, .3) + .05 * bump(t, T.errado - .03, .3);
    plateR(540, 1062, 395 * sc, 108 * sc);
    const lift = E.back(p(t, T.empapa - .03, .32)), dip = bump(t, T.empapa - .24, .22);
    const sw = .07 * Math.sin((t - T.isso) * 18) * bump(t, T.isso - .05, .45) + (lift > 0 ? .05 * Math.sin(t * 30) * (1 - p(t, T.empapa + .1, .5)) : 0);
    mush(540, 1052, sc * bob, { lift, dip, sw, wob: lift * .03 * Math.sin(t * 6) });
    for (let k = 0; k < 10; k++) { const u = p(t, 0, .55); if (u >= 1) break; const a = Math.PI + k / 9 * Math.PI; sparkle(540 + Math.cos(a) * (330 + 140 * u), 900 + Math.sin(a) * (80 + 160 * u), .7 * (1 - u)); }
    ring(t, 540, 880, -.05, 220, 560, '#ffffff', .5);
    const xs = p(t, T.empapa + .08, .16);
    if (xs > 0) { X.save(); X.globalAlpha = 1 - p(t, 2.9, .1); bigX(540, 960 - 40 * lift, lerp(1.35, .95, E.o(xs)), xs, 230, 170); X.restore(); ring(t, 540, 900, T.empapa + .1, 120, 380, RED, .55); }
    X.restore();
  }

  // ---------- 2. lavar o arroz (ZB) ----------
  function jarShelf(x, y, t) {
    shadow(x + 150, y + 24, 150, 8, .25);
    [30, 260].forEach(dx => surf(poly([x + dx, y + 14, x + dx + 12, y + 14, x + dx + 12, y + 52, x + dx, y + 40]), x + dx, y + 14, 12, 38, WOOD, { hatch: false, spec: false, lw: .6 }));
    [[50, 120, ['#ffffff', '#f4efe2', '#d2c7ac'], 'ARROZ'], [150, 100, ['#8a4428', '#4a1f10', '#220a04'], 'FEIJÃO'], [245, 80, ['#ffe38a', '#e8b23c', '#a8740e'], 'FUBÁ']].forEach(([dx, h, pal, l], k) => {
      const w = 76, jx = x + dx - 38, jy = y - h;
      X.save(); X.beginPath(); X.roundRect(jx + 4, jy + 16, w - 8, h - 18, 10); X.clip();
      const g = X.createLinearGradient(jx, jy, jx + w, jy); g.addColorStop(0, pal[0]); g.addColorStop(.5, pal[1]); g.addColorStop(1, pal[2]); X.fillStyle = g; X.fillRect(jx, jy + h * .3, w, h);
      for (let j = 0; j < 26; j++) { X.fillStyle = j % 2 ? 'rgba(255,255,255,.45)' : 'rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(jx + 8 + rnd(j + k * 9) * (w - 16), jy + h * .34 + rnd(j * 3 + k) * h * .62, 4, 2, rnd(j) * 3, 0, TAU); X.fill(); }
      X.restore();
      surf(rr(jx, jy + 10, w, h - 10, 12), jx, jy + 10, w, h - 10, GLASSP, { hatch: false, alpha: .3, line: false, specA: .9 });
      X.beginPath(); X.roundRect(jx, jy + 10, w, h - 10, 12); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
      line([jx + 12, jy + 24, jx + 12, jy + h - 12], 5, 'rgba(255,255,255,.8)');
      surf(rr(jx - 4, jy - 2, w + 8, 18, 6), jx - 4, jy - 2, w + 8, 18, TERRA, { hatch: false, spec: false, lw: .7 });
      surf(rr(jx + 8, jy + h * .45, w - 16, 26, 4), jx + 8, jy + h * .45, w - 16, 26, ['#f7e7c6', '#e6cc98', '#b8975e'], { hatch: false, spec: false, rim: false, lw: .5 });
      txt(l, jx + w / 2, jy + h * .45 + 14, 13, { fill: '#6e2a10', maxW: w - 22 });
    });
    surf(rr(x, y, 300, 16, 5), x, y, 300, 16, WOOD, { hatch: false, spec: false });
  }
  function vinePlant(x, y, t) {
    shadow(x + 120, y + 24, 120, 8, .25);
    [24, 200].forEach(dx => surf(poly([x + dx, y + 14, x + dx + 12, y + 14, x + dx + 12, y + 52, x + dx, y + 40]), x + dx, y + 14, 12, 38, WOOD, { hatch: false, spec: false, lw: .6 }));
    for (let r = 0; r < 3; r++) {
      let px = x + 90 + r * 30, py = y + 6;
      for (let k = 0; k < 5; k++) {
        const sw = Math.sin(t * 1.3 + r + k * .5) * 7 * (k + 1) / 5, nx = x + 60 + r * 60 + sw + (r - 1) * k * 8, ny = y + 30 + k * 40;
        line([px, py, nx, ny], 6, INK); line([px, py, nx, ny], 3.5, '#3d7a2a');
        X.save(); X.translate(nx, ny); X.rotate((k % 2 ? .7 : -.7) + sw * .02);
        const lf = () => { X.moveTo(0, 0); X.bezierCurveTo(-24, -8, -22, 30, 0, 38); X.bezierCurveTo(22, 30, 24, -8, 0, 0); X.closePath(); };
        surf(lf, -24, 0, 48, 38, LEAF, { hatch: false, rim: false, lw: .55, specA: .7 }); line([0, 4, 0, 32], 2, 'rgba(235,255,215,.9)');
        X.restore(); px = nx; py = ny;
      }
    }
    for (let k = 0; k < 5; k++) { X.save(); X.translate(x + 80 + k * 22, y - 70); X.rotate(-.8 + k * .4 + Math.sin(t * 1.4 + k) * .05); surf(ell(0, -22, 18, 28), -18, -50, 36, 56, LEAF, { hatch: false, rim: false, lw: .55 }); line([0, 0, 0, -44], 2, 'rgba(235,255,215,.9)'); X.restore(); }
    surf(poly([x + 60, y - 74, x + 180, y - 74, x + 164, y, x + 76, y]), x + 60, y - 74, 120, 74, TERRA, { specA: .45 });
    surf(rr(x + 52, y - 86, 136, 22, 6), x + 52, y - 86, 136, 22, TERRAD, { hatch: false, spec: false });
    surf(rr(x, y, 240, 16, 5), x, y, 240, 16, WOOD, { hatch: false, spec: false });
  }
  function faucet(x, y, ang) {
    surf(ell(x, y, 34, 34), x - 34, y - 34, 68, 68, STEEL, { hatch: false, specA: .9 });
    surf(rr(x - 106, y - 13, 106, 26, 12), x - 106, y - 13, 106, 26, STEEL, { hatch: false, specA: .9 });
    surf(rr(x - 114, y - 10, 26, 78, 11), x - 114, y - 10, 26, 78, STEEL, { hatch: false, specA: .9 });
    surf(rr(x - 120, y + 60, 38, 16, 6), x - 120, y + 60, 38, 16, STEEL, { hatch: false, spec: false, lw: .8 });
    surf(rr(x - 8, y - 44, 16, 34, 6), x - 8, y - 44, 16, 34, STEEL, { hatch: false, spec: false, lw: .7 });
    X.save(); X.translate(x, y - 46); X.rotate(ang);
    surf(rr(-46, -9, 92, 18, 9), -46, -9, 92, 18, STEEL, { hatch: false, specA: .9 });
    surf(rr(-9, -40, 18, 80, 9), -9, -40, 18, 80, STEEL, { hatch: false, specA: .9 });
    surf(ell(0, 0, 13, 13), -13, -13, 26, 26, ['#bfe0ff', '#4a90e2', '#1f5fa8'], { hatch: false, lw: .7 });
    X.restore();
  }
  function sieveR(x, y, s, t, o) {
    X.save(); X.translate(x, y); X.scale(s, s);
    surf(rr(-480, -28, 300, 22, 11), -480, -28, 300, 22, STEEL, { hatch: false, specA: .8 });
    X.lineWidth = 8 + LW * 2; X.strokeStyle = INK; X.beginPath(); X.ellipse(-492, -18, 26, 16, 0, 0, TAU); X.stroke(); X.lineWidth = 8; X.strokeStyle = '#c3cad2'; X.stroke();
    const R = 200, ry = 60;
    const dome = () => { X.moveTo(-R, 0); X.bezierCurveTo(-R + 6, 110, -90, 125, 0, 125); X.bezierCurveTo(90, 125, R - 6, 110, R, 0); X.ellipse(0, 0, R, ry, 0, 0, Math.PI, false); X.closePath(); };
    X.save(); X.beginPath(); X.ellipse(0, 0, R - 10, ry - 8, 0, 0, TAU); X.clip();
    X.fillStyle = 'rgba(70,80,90,.55)'; X.fillRect(-R, -ry, 2 * R, 2 * ry);
    riceGrains(0, 10, 178, 50, { raw: 1, n: 170, L: 10, W: 3.8, spin: o.spin });
    if (o.foam > 0) for (let k = 0; k < 16; k++) { const a = rnd(k * 2.3) * TAU + t * .8, d = .2 + rnd(k * 4.1) * .7, r = (10 + rnd(k) * 16) * o.foam; X.fillStyle = `rgba(255,255,255,${.65 * o.foam})`; X.beginPath(); X.arc(Math.cos(a) * 160 * d, 10 + Math.sin(a) * 44 * d, r, 0, TAU); X.fill(); }
    if (o.wet > 0) { X.save(); X.globalAlpha = .55 * o.wet; X.strokeStyle = '#ffffff'; X.lineWidth = 4; for (let k = 0; k < 3; k++) { const a0 = t * 2.2 + k * 2; X.beginPath(); X.ellipse(0, 10, 60 + k * 40, 16 + k * 11, 0, a0, a0 + 1.6); X.stroke(); } X.restore(); }
    X.restore();
    X.save(); X.beginPath(); dome(); X.clip(); X.fillStyle = 'rgba(205,210,216,.6)'; X.fillRect(-R, -ry, 2 * R, 200); X.fillStyle = 'rgba(240,228,200,.5)'; X.fillRect(-R, 0, 2 * R, 140);
    X.strokeStyle = 'rgba(60,70,80,.55)'; X.lineWidth = 1.5; X.beginPath(); for (let k = -R; k <= R; k += 9) { X.moveTo(k, -ry); X.lineTo(k, 140); } for (let k = -ry; k <= 140; k += 9) { X.moveTo(-R, k); X.lineTo(R, k); } X.stroke();
    X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(-90, 60, 50, 22, -.3, 0, TAU); X.fill();
    X.restore();
    X.beginPath(); dome(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    X.beginPath(); X.ellipse(0, 0, R, ry, 0, 0, TAU); X.lineWidth = 12 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 12; X.strokeStyle = '#e1e6eb'; X.stroke(); X.lineWidth = 3; X.strokeStyle = '#ffffff'; X.beginPath(); X.ellipse(0, -3, R, ry, 0, Math.PI * 1.1, Math.PI * 1.5); X.stroke();
    X.restore();
  }
  function sinkScene(t) {
    if (t < 2.6 || t > 8.1 || !vis(ZB - 100, 0, ZB + 1180, 1920)) return;
    X.save(); X.translate(ZB, 0);
    jarShelf(50, 700, t); vinePlant(790, 690, t);
    const bx0 = 170, bx1 = 930, by0 = 866, by1 = 1078;
    const turb = 1 - E.io(p(t, T.clarinha - .12, .55)), lvl = E.o(p(t, T.lava + .25, 1.3)), flow = p(t, T.lava + .02, .1);
    const milky = mix('#f6f3ea', '#9fd6f0', 1 - turb);
    X.save(); X.beginPath(); X.roundRect(bx0, by0, bx1 - bx0, by1 - by0, 28);
    const sg = X.createLinearGradient(0, by0, 0, by1); sg.addColorStop(0, '#5a626c'); sg.addColorStop(.35, '#9aa3ad'); sg.addColorStop(1, '#d9dee3'); X.fillStyle = sg; X.fill(); X.clip();
    X.globalAlpha = .3; for (let k = 0; k < 4; k++) line([bx0 + 80 + k * 190, by1, bx0 + 150 + k * 190, by0], 14, '#ffffff'); X.globalAlpha = 1;
    // tigela de vidro dentro da cuba
    const cx = 560, cy = 992, rx = 262, ry = 66, wl = 1062 - 52 * lvl;
    X.beginPath(); X.ellipse(cx, cy, rx, ry, 0, Math.PI, TAU); X.lineWidth = 8 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 8; X.strokeStyle = 'rgba(225,244,250,.95)'; X.stroke();
    const body = () => { X.moveTo(cx - rx, cy); X.bezierCurveTo(cx - rx, cy + 120, cx - rx * .6, cy + 170, cx, cy + 170); X.bezierCurveTo(cx + rx * .6, cy + 170, cx + rx, cy + 120, cx + rx, cy); X.ellipse(cx, cy, rx, ry, 0, 0, Math.PI, false); X.closePath(); };
    X.save(); X.beginPath(); body(); X.ellipse(cx, cy, rx, ry, 0, 0, TAU); X.clip();
    X.fillStyle = milky; X.globalAlpha = lerp(.6, .95, turb); X.fillRect(cx - rx, wl, 2 * rx, 300); X.globalAlpha = 1;
    surf(ell(cx, wl, rx * .94, ry * .86), cx - rx, wl - ry, 2 * rx, 2 * ry, [mix(milky, '#ffffff', .5), milky, mix(milky, '#5a8aa0', .35)], { hatch: false, rim: false, lw: .6, specA: .7 });
    if (turb > 0) { X.save(); X.globalAlpha = .7 * turb; X.strokeStyle = '#ffffff'; X.lineWidth = 6; X.lineCap = 'round'; for (let k = 0; k < 4; k++) { const a0 = t * 1.4 + k * 1.6; X.beginPath(); X.ellipse(cx + 10, wl, 50 + k * 45, 12 + k * 11, 0, a0, a0 + 1.5); X.stroke(); } X.restore(); }
    for (let k = 0; k < 5; k++) { const dx = cx - 120 + k * 60, u = (t * 1.6 + k * .23) % 1; if (flow <= 0) break; X.save(); X.globalAlpha = (1 - u) * .8 * flow; X.lineWidth = 3; X.strokeStyle = '#ffffff'; X.beginPath(); X.ellipse(dx, wl + 4, 10 + 40 * u, 3 + 10 * u, 0, 0, TAU); X.stroke(); X.restore(); }
    X.restore();
    X.save(); X.beginPath(); body(); X.fillStyle = 'rgba(210,236,246,.18)'; X.fill(); X.clip(); X.globalAlpha = .55; line([cx - rx + 40, cy + 20, cx - rx + 70, cy + 120], 10, '#ffffff'); X.restore();
    X.beginPath(); body(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    X.restore();
    // gotas turvas caindo da peneira na tigela
    const sy = 800 + Math.sin(t * 2.4) * 3;
    if (flow > 0) for (let k = 0; k < 5; k++) { const dx = 560 - 100 + k * 50; stream([dx, sy + 118 - Math.abs(k - 2) * 6, dx + Math.sin(t * 5 + k) * 2, wl], 7, milky, .95 * flow); }
    X.beginPath(); X.ellipse(cx, cy, rx, ry, 0, 0, Math.PI); X.lineWidth = 8 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 8; X.strokeStyle = 'rgba(235,250,255,.95)'; X.stroke();
    // borda da cuba
    X.beginPath(); X.roundRect(bx0, by0, bx1 - bx0, by1 - by0, 28); X.lineWidth = 12 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 12; X.strokeStyle = '#dfe4e9'; X.stroke();
    X.lineWidth = 3; X.strokeStyle = '#ffffff'; X.beginPath(); X.moveTo(bx0 + 30, by0 - 3); X.lineTo(bx1 - 30, by0 - 3); X.stroke();
    // peneira com arroz cru
    const sa = E.back(p(t, T.primeiro - .1, .4));
    X.save(); X.translate(560, sy); X.scale(sa, sa); X.translate(-560, -sy);
    sieveR(560, sy, 1, t, { spin: t > T.lava ? (t - T.lava) * 1.2 + .4 * bump(t, T.arroz2, .4) : 0, foam: E.o(p(t, T.lava + .1, .5)) * turb, wet: flow });
    X.restore();
    ring(t, 560, sy + 30, T.primeiro, 120, 330, '#ffffff', .55);
    // jato da torneira
    const fa = E.io(p(t, T.lava - .08, .2));
    if (flow > 0) {
      stream([600, 716, 598, 760, 596, sy + 12], 16, '#d6efff', flow);
      for (let k = 0; k < 10; k++) { const u = (t * 2.2 + k / 10) % 1, a = -Math.PI * (.15 + .7 * rnd(k * 3.1)); X.save(); X.globalAlpha = (1 - u) * flow; X.fillStyle = '#e8f7ff'; X.strokeStyle = INK; X.lineWidth = 1.5; X.beginPath(); X.arc(596 + Math.cos(a) * 80 * u, sy + 12 + Math.sin(a) * 60 * u + 80 * u * u, 5, 0, TAU); X.fill(); X.stroke(); X.restore(); }
      if (t > T.arroz2 - .05 && t < T.arroz2 + .5) for (let k = 0; k < 6; k++) { const u = p(t, T.arroz2 + k * .03, .4); if (u > 0 && u < 1) { const [gx, gy] = arcP(u, 560 + (k - 2.5) * 30, sy + 10, 560 + (k - 2.5) * 60, sy + 4, 70); grain1(gx, gy, k + t * 6, 1, '#f3ead2'); } }
    }
    faucet(706, 642, -1.3 * fa);
    { const pa = E.back(p(t, T.agua - .05, .35)) * (1 - E.i(p(t, 7.3, .2))); if (pa > 0) pill(300, 1010, turb > .5 ? 'água turva' : 'clarinha ✓', 38, turb > .5 ? ['#ffffff', '#eae6da', '#b0a890'] : ['#d8f2ff', '#4fb0e0', '#1f6f9c'], turb > .5 ? INK : '#ffffff', pa * (1 + .15 * bump(t, T.clarinha - .02, .3)), -.04); }
    if (t > T.clarinha && t < T.clarinha + .9) for (let k = 0; k < 6; k++) { const u = p(t, T.clarinha + k * .06, .5); if (u > 0 && u < 1) sparkle(380 + k * 70, 1000 - (k % 2) * 30, .7 * Math.sin(u * Math.PI)); }
    X.restore();
  }

  // ---------- 3–8. fogão branco esmaltado, panela de alumínio (ZC) ----------
  const PX = 360, PB = 975, PR = 190, PH = 125, KNOBS = [300, 450, 710, 860];
  let PS = [PX, PB, 1, 1];
  function burner(x, y, ky) {
    surf(ell(x, y, 118, 118 * ky), x - 118, y - 118 * ky, 236, 236 * ky, ['#4a4e54', '#1d2024', '#08090b'], { hatch: false, spec: false, rim: false, lw: .8 });
    surf(ell(x, y - 6, 48, 48 * ky), x - 48, y - 6 - 48 * ky, 96, 96 * ky, ['#7a7e86', '#3a3d43', '#141518'], { hatch: false, lw: .7, specA: .5 });
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; const pts = [x + Math.cos(a) * 40, y - 10 + Math.sin(a) * 40 * ky, x + Math.cos(a) * 116, y - 12 + Math.sin(a) * 116 * ky]; line(pts, 12, INK); line(pts, 7, '#2e3238'); line([pts[0], pts[1] - 2, pts[2], pts[3] - 2], 2, 'rgba(255,255,255,.35)'); }
    X.beginPath(); X.ellipse(x, y - 12, 112, 112 * ky, 0, 0, TAU); X.lineWidth = 12; X.strokeStyle = INK; X.stroke(); X.lineWidth = 7; X.strokeStyle = '#2e3238'; X.stroke();
  }
  function flameIcon(x, y, s, col) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(0, -14); X.quadraticCurveTo(12, 0, 6, 10); X.quadraticCurveTo(0, 14, -6, 10); X.quadraticCurveTo(-12, 0, 0, -14); X.closePath(); X.fillStyle = col; X.fill(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke(); X.restore(); }
  function knob(x, y, ang, s = 1, glowA = 0) {
    X.save(); X.translate(x, y); X.scale(s, s);
    X.beginPath(); X.arc(0, -46, 4, 0, TAU); X.fillStyle = INK; X.fill();
    flameIcon(-46, 0, .9, '#4a90e2'); flameIcon(-14, 44, .55, '#4a90e2');
    if (glowA > 0) glow(0, 0, 70, '120,180,255', .35 * glowA);
    shadow(4, 32, 40, 8, .3);
    surf(ell(0, 0, 32, 32), -32, -32, 64, 64, ['#ffffff', '#e6e9ec', '#9aa2ab'], { hatch: false, specA: .8 });
    X.rotate(ang);
    surf(rr(-8, -30, 16, 60, 8), -8, -30, 16, 60, STEEL, { hatch: false, specA: .9, lw: .8 });
    X.fillStyle = RED; X.beginPath(); X.arc(0, -22, 4.5, 0, TAU); X.fill();
    X.restore();
  }
  function stoveBack(t) {
    const gp = () => X.roundRect(176, 548, 808, CT - 540, 14);
    X.beginPath(); gp(); X.fillStyle = 'rgba(205,232,242,.22)'; X.fill();
    X.save(); X.beginPath(); gp(); X.clip(); X.globalAlpha = .35; line([240, CT, 420, 560], 40, '#ffffff'); line([470, CT, 560, 560], 14, '#ffffff'); const sw = ((t * .25) % 1) * 1400 - 200; X.globalAlpha = .18; line([sw, CT, sw + 160, 560], 60, '#ffffff'); X.restore();
    X.beginPath(); gp(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    line([190, 562, 970, 562], 6, 'rgba(255,255,255,.75)');
    surf(rr(170, CT - 14, 820, 22, 8), 170, CT - 14, 820, 22, STEEL, { hatch: false, specA: .8 });
    shadow(580, LIP + 6, 460, 14, .3);
    const top = poly([182, CT + 8, 978, CT + 8, 1010, LIP, 150, LIP]);
    surf(top, 150, CT, 860, LIP - CT, WHITEE, { specA: .35 });
    X.save(); X.beginPath(); top(); X.clip(); X.globalAlpha = .5; line([260, LIP, 380, CT], 26, '#ffffff'); X.restore();
    burner(800, 878, .4); burner(800, 990, .4); burner(360, 878, .4); burner(PX, PB, .4);
  }
  function stoveFront(t, kA, kB, towelOn) {
    surf(rr(150, LIP - 2, 860, 104, 10), 150, LIP - 2, 860, 104, WHITEE, { spec: false });
    line([170, LIP + 8, 990, LIP + 8], 3, 'rgba(255,255,255,.9)');
    KNOBS.forEach((kx, k) => knob(kx, LIP + 52, k === 0 ? kA : k === 3 ? kB : 0, .92, k === 0 ? bump(t, T.baixo, .5) + bump(t, T.desliga, .5) : 0));
    surf(rr(172, 1206, 816, 560, 14), 172, 1206, 816, 560, WHITEE, { specA: .25 });
    X.save(); X.beginPath(); X.roundRect(262, 1312, 636, 300, 18);
    const og = X.createLinearGradient(0, 1312, 0, 1612); og.addColorStop(0, '#2a2e34'); og.addColorStop(1, '#4a4f56'); X.fillStyle = og; X.fill(); X.clip();
    X.strokeStyle = 'rgba(255,255,255,.14)'; X.lineWidth = 3; for (let k = 0; k < 9; k++) line([300 + k * 70, 1470, 330 + k * 70, 1500], 3, 'rgba(255,255,255,.18)'); line([290, 1470, 870, 1470], 4, 'rgba(255,255,255,.2)');
    const sw = ((t * .22) % 1) * 1100 - 100; X.globalAlpha = .22; line([sw, 1612, sw + 150, 1312], 46, '#ffffff'); line([sw + 90, 1612, sw + 210, 1312], 12, '#ffffff'); X.globalAlpha = 1;
    X.restore();
    X.beginPath(); X.roundRect(262, 1312, 636, 300, 18); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    [270, 890].forEach(sx => surf(rr(sx - 10, 1232, 20, 34, 5), sx - 10, 1232, 20, 34, STEEL, { hatch: false, spec: false, lw: .7 }));
    surf(rr(250, 1226, 660, 26, 13), 250, 1226, 660, 26, STEEL, { hatch: false, specA: .9 });
    { const u = (t * .7) % 1; sparkle(280 + 600 * u, 1239, .5, Math.sin(u * Math.PI)); }
    if (towelOn) towel(596, 1228, t, 7, 140, 270);
    surf(rr(172, 1780, 816, 92, 10), 172, 1780, 816, 92, ['#eef0f2', '#c3c9cf', '#8b939b'], { spec: false });
    for (let k = 0; k < 12; k++) line([300 + k * 48, 1808, 300 + k * 48, 1846], 5, 'rgba(60,66,74,.45)');
  }
  function potBack(ky, inner) {
    const [x, by, sx, sy] = PS, R = PR, H = PH, ry = R * ky;
    X.save(); X.translate(x, by); X.scale(sx, sy);
    X.save(); X.beginPath(); X.ellipse(0, -H, R - 7, ry - 7 * ky, 0, 0, TAU); X.clip();
    const g = X.createLinearGradient(0, -H - ry, 0, -H + ry); g.addColorStop(0, '#56606a'); g.addColorStop(.55, '#9aa3ad'); g.addColorStop(1, '#e3e7eb'); X.fillStyle = g; X.fillRect(-R, -H - ry, 2 * R, 2 * ry + H + 40);
    X.fillStyle = '#8a939d'; X.beginPath(); X.ellipse(0, 0, R - 7, ry, 0, 0, TAU); X.fill();
    X.strokeStyle = 'rgba(255,255,255,.22)'; X.lineWidth = 2; for (let k = 1; k < 5; k++) { X.beginPath(); X.ellipse(0, 0, (R - 7) * k / 5, ry * k / 5, 0, 0, TAU); X.stroke(); }
    X.strokeStyle = 'rgba(40,48,56,.5)'; X.lineWidth = 3; X.beginPath(); X.ellipse(0, 0, R - 7, ry, 0, Math.PI, TAU); X.stroke();
    if (inner) inner(R - 7, ry - 7 * ky, ky);
    X.restore();
    X.beginPath(); X.ellipse(0, -H, R, ry, 0, Math.PI, TAU); X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#d6dbe0'; X.stroke();
    X.restore();
  }
  function potFront(ky) {
    const [x, by, sx, sy] = PS, R = PR, H = PH, ry = R * ky;
    X.save(); X.translate(x, by); X.scale(sx, sy);
    for (const d of [-1, 1]) {
      const hp = () => { X.moveTo(d * (R - 4), -H * .86); X.bezierCurveTo(d * (R + 70), -H * .95, d * (R + 70), -H * .45, d * (R - 4), -H * .52); X.lineTo(d * (R - 4), -H * .64); X.bezierCurveTo(d * (R + 40), -H * .6, d * (R + 40), -H * .78, d * (R - 4), -H * .74); X.closePath(); };
      surf(hp, d < 0 ? -R - 70 : R - 4, -H * .95, 74, H * .5, BAKE, { hatch: false, specA: .5, rim: false });
    }
    const body = frust(R, R, H, ky);
    X.beginPath(); body(); X.fillStyle = metalH(-R, R); X.fill();
    hatchR(body, -R, -H, 2 * R, H + ry);
    X.save(); X.beginPath(); body(); X.clip();
    for (let k = 1; k < 7; k++) { const yy = -H + k * H / 7; X.lineWidth = 1.5; X.strokeStyle = 'rgba(255,255,255,.25)'; X.beginPath(); X.ellipse(0, yy, R, ry, 0, .1, Math.PI - .1); X.stroke(); }
    X.lineWidth = 5; X.strokeStyle = 'rgba(255,255,255,.6)'; X.beginPath(); X.ellipse(0, -H * .2, R, ry, 0, .15, Math.PI - .15); X.stroke();
    const rg = X.createLinearGradient(R * .5, 0, R, 0); rg.addColorStop(0, 'rgba(255,170,90,0)'); rg.addColorStop(1, 'rgba(255,170,90,.3)'); X.fillStyle = rg; X.fillRect(R * .5, -H - ry, R, H + 2 * ry);
    X.restore();
    X.beginPath(); body(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.beginPath(); X.ellipse(0, -H, R, ry, 0, 0, Math.PI); X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#eef1f4'; X.stroke();
    X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.ellipse(0, -H - 3, R, ry, 0, Math.PI * .6, Math.PI * .95); X.stroke();
    X.restore();
  }
  // tampa de vidro (o = {dx, dy, rot, fog})
  function lidG(ky, o) {
    const [x, by, sx, sy] = PS, R = PR + 8, H = PH, ry = R * ky, dh = 64;
    X.save(); X.translate(x + (o.dx || 0), by + (o.dy || 0)); X.rotate(o.rot || 0); X.scale(sx, sy);
    const dome = () => { X.moveTo(-R, -H); X.bezierCurveTo(-R * .92, -H - ry - dh, R * .92, -H - ry - dh, R, -H); X.ellipse(0, -H, R, ry, 0, 0, Math.PI, false); X.closePath(); };
    X.beginPath(); dome(); X.fillStyle = 'rgba(222,242,250,.2)'; X.fill();
    X.save(); X.beginPath(); dome(); X.clip();
    if (o.fog > 0) { X.fillStyle = `rgba(255,255,255,${.4 * o.fog})`; X.fillRect(-R, -H - ry - dh, 2 * R, 2 * ry + dh + 20); for (let k = 0; k < 40; k++) { const a = rnd(k * 1.9) * TAU, d = Math.sqrt(rnd(k * 3.7)); X.fillStyle = `rgba(255,255,255,${.8 * o.fog})`; X.beginPath(); X.arc(Math.cos(a) * R * .9 * d, -H - ry * .3 + Math.sin(a) * ry * d, 2 + rnd(k) * 3, 0, TAU); X.fill(); } }
    X.globalAlpha = .7; X.strokeStyle = '#ffffff'; X.lineWidth = 9; X.lineCap = 'round'; X.beginPath(); X.ellipse(0, -H - 10, R * .78, ry * .9 + 20, 0, Math.PI * 1.08, Math.PI * 1.32); X.stroke(); X.lineWidth = 4; X.beginPath(); X.ellipse(0, -H - 10, R * .6, ry * .7 + 14, 0, Math.PI * 1.55, Math.PI * 1.7); X.stroke();
    X.restore();
    X.beginPath(); dome(); X.lineWidth = LW * .9; X.strokeStyle = INK; X.stroke();
    X.beginPath(); X.ellipse(0, -H, R, ry, 0, 0, TAU); X.lineWidth = 10 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 10; X.strokeStyle = '#cfd6dd'; X.stroke(); X.lineWidth = 3; X.strokeStyle = '#ffffff'; X.beginPath(); X.ellipse(0, -H - 2, R, ry, 0, Math.PI * .1, Math.PI * .5); X.stroke();
    const kt = -H - .75 * (ry + dh);
    surf(ell(0, kt + 4, 30, 30 * ky + 3), -30, kt - 30 * ky, 60, 60 * ky + 6, STEEL, { hatch: false, spec: false, rim: false, lw: .6 });
    surf(rr(-17, kt - 30, 34, 32, 8), -17, kt - 30, 34, 32, BAKE, { hatch: false, specA: .6 });
    surf(ell(0, kt - 30, 17, 17 * ky + 2), -17, kt - 32 - 17 * ky, 34, 34 * ky + 4, BAKE, { hatch: false, rim: false, lw: .6, specA: .8 });
    X.restore();
    return [x + (o.dx || 0), by + (o.dy || 0) + (kt - 30) * sy];
  }
  function towelDrape(ky, o, t) {
    const [x, by, sx, sy] = PS, R = PR + 8, H = PH, ry = R * ky;
    X.save(); X.translate(x + (o.dx || 0), by + (o.dy || 0)); X.rotate(o.rot || 0); X.scale(sx, sy);
    const sw = Math.sin(t * 2.1) * 5;
    const A = [-R * .82, -H - ry * .95], B = [R * .72, -H - ry * 1.2], C = [R + 46 + sw * .6, -H + 128], D = [-R - 28 - sw * .4, -H + 62];
    const P = (u, v) => { const a = (1 - u) * (1 - v), b = u * (1 - v), c = u * v, d = (1 - u) * v;
      let px = a * A[0] + b * B[0] + c * C[0] + d * D[0], py = a * A[1] + b * B[1] + c * C[1] + d * D[1];
      py -= 78 * Math.sin(Math.PI * Math.min(1, u * 1.15)) * Math.sin(Math.PI * Math.min(1, v * 1.25)) ; // apoiado no domo da tampa
      py += 10 * Math.sin(u * 9 + v * 5) * v; px += 6 * Math.sin(v * 7) * u; return [px, py]; };
    const N = 14, pth = () => {
      for (let k = 0; k <= N; k++) { const q = P(k / N, 0); k ? X.lineTo(q[0], q[1]) : X.moveTo(q[0], q[1]); }
      for (let k = 1; k <= N; k++) { const q = P(1, k / N); X.lineTo(q[0], q[1]); }
      for (let k = N - 1; k >= 0; k--) { const q = P(k / N, 1); X.lineTo(q[0], q[1]); }
      for (let k = N - 1; k > 0; k--) { const q = P(0, k / N); X.lineTo(q[0], q[1]); }
      X.closePath(); };
    const crv = (f) => { X.beginPath(); for (let k = 0; k <= N; k++) { const q = f(k / N); k ? X.lineTo(q[0], q[1]) : X.moveTo(q[0], q[1]); } X.stroke(); };
    X.fillStyle = 'rgba(40,20,10,.25)'; X.save(); X.translate(8, 12); X.beginPath(); pth(); X.fill(); X.restore();
    X.save(); X.beginPath(); pth(); X.clip(); X.fillStyle = '#fffaf0'; X.fillRect(-R - 120, -H - ry * 3 - 120, 2 * R + 240, 2 * ry * 3 + 400);
    X.lineCap = 'butt';
    for (const [d, w, c] of [[.1, 15, '#d0663a'], [.16, 5, '#5fae3c'], [.84, 5, '#5fae3c'], [.9, 15, '#d0663a']]) {
      X.lineWidth = w; X.strokeStyle = c; crv(u => P(u, d)); crv(v => P(d, v));
    }
    const gg = X.createLinearGradient(A[0], A[1] - 60, C[0], C[1]); gg.addColorStop(0, 'rgba(255,255,255,.35)'); gg.addColorStop(.5, 'rgba(255,255,255,0)'); gg.addColorStop(1, 'rgba(70,25,10,.3)'); X.fillStyle = gg; X.fillRect(-R - 120, -H - ry * 3 - 120, 2 * R + 240, 2 * ry * 3 + 400);
    X.lineCap = 'round';
    for (const [u0, v0, u1, v1] of [[.55, .45, .98, .95], [.4, .55, .12, .97], [.7, .3, 1, .55], [.25, .4, .02, .7]]) {
      const a0 = P(u0, v0), m = P((u0 + u1) / 2 + .04, (v0 + v1) / 2), a1 = P(u1, v1);
      X.lineWidth = 7; X.strokeStyle = 'rgba(110,50,20,.22)'; X.beginPath(); X.moveTo(a0[0], a0[1]); X.quadraticCurveTo(m[0], m[1], a1[0], a1[1]); X.stroke();
      X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.65)'; X.beginPath(); X.moveTo(a0[0] - 6, a0[1] + 2); X.quadraticCurveTo(m[0] - 6, m[1], a1[0] - 6, a1[1]); X.stroke();
    }
    X.restore();
    X.beginPath(); pth(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.save(); X.setLineDash([5, 8]); X.lineWidth = 2; X.strokeStyle = 'rgba(150,80,40,.55)'; crv(u => P(u, .035)); crv(v => P(.03, v)); crv(u => P(u, .965)); crv(v => P(.97, v)); X.restore();
    X.restore();
  }
  function kettle(x, by, s, rot) {
    X.save(); X.translate(x, by); X.rotate(rot); X.scale(s, s);
    if (!rot) shadow(0, 0, 110, 18, .35);
    surf(() => { X.moveTo(-84, -60); X.quadraticCurveTo(-132, -92, -166, -152); X.lineTo(-146, -162); X.quadraticCurveTo(-116, -116, -72, -102); X.closePath(); }, -166, -162, 96, 102, KETTLE, { hatch: false, lw: .8 });
    const bd = () => { X.moveTo(-70, -170); X.bezierCurveTo(-120, -150, -132, -40, -106, 0); X.lineTo(106, 0); X.bezierCurveTo(132, -40, 120, -150, 70, -170); X.closePath(); };
    surf(bd, -132, -170, 264, 170, KETTLE, { specA: .75 });
    X.save(); X.beginPath(); bd(); X.clip(); for (let k = 0; k < 60; k++) { X.fillStyle = `rgba(255,255,255,${.35 + .3 * rnd(k)})`; X.beginPath(); X.arc(-120 + rnd(k * 2.3) * 240, -165 + rnd(k * 5.1) * 160, 1.5 + rnd(k * 3.3) * 2.5, 0, TAU); X.fill(); } X.lineWidth = 10; X.strokeStyle = '#174a1f'; X.beginPath(); X.moveTo(-130, -6); X.lineTo(130, -6); X.stroke(); X.restore();
    surf(ell(0, -170, 72, 18), -72, -188, 144, 36, KETTLE, { hatch: false, lw: .8, specA: .7 });
    surf(ell(0, -190, 20, 12), -20, -202, 40, 24, BAKE, { hatch: false, lw: .7, specA: .8 });
    X.lineCap = 'round'; X.lineWidth = 16 + LW * 2; X.strokeStyle = INK; X.beginPath(); X.moveTo(-74, -168); X.bezierCurveTo(-74, -292, 74, -292, 74, -168); X.stroke(); X.lineWidth = 16; X.strokeStyle = '#2a2d32'; X.stroke(); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.45)'; X.beginPath(); X.moveTo(-60, -210); X.bezierCurveTo(-50, -262, 0, -270, 20, -266); X.stroke();
    X.restore();
  }
  function oilBottle(x, y, rot, s, lvl) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    const pth = () => { X.moveTo(-50, 130); X.lineTo(-50, -40); X.quadraticCurveTo(-50, -80, -20, -100); X.lineTo(-20, -140); X.lineTo(20, -140); X.lineTo(20, -100); X.quadraticCurveTo(50, -80, 50, -40); X.lineTo(50, 130); X.closePath(); };
    X.save(); X.beginPath(); pth(); X.clip(); const og = X.createLinearGradient(-50, 0, 50, 0); og.addColorStop(0, '#ffe680'); og.addColorStop(.5, '#f2c43c'); og.addColorStop(1, '#b07a10'); X.fillStyle = og; X.globalAlpha = .9; X.fillRect(-60, 130 - 260 * lvl, 120, 280); X.restore();
    surf(pth, -50, -140, 100, 270, GLASSP, { hatch: false, alpha: .35, line: false, specA: .9 });
    X.beginPath(); pth(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    line([-36, -30, -36, 110], 7, 'rgba(255,255,255,.75)');
    surf(rr(-48, 4, 96, 70, 6), -48, 4, 96, 70, LEAF, { hatch: false, spec: false, rim: false, lw: .7 });
    txt('ÓLEO', 0, 40, 26, { fill: '#ffffff', sw: 5, stroke: '#2b6a1a', maxW: 84 });
    surf(rr(-24, -164, 48, 26, 6), -24, -164, 48, 26, ['#c6ec9e', '#3f9e4a', '#1d5a26'], { hatch: false, spec: false, lw: .7 });
    X.restore();
  }
  function measCup(x, y, rot, s, fill) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    surf(rr(58, -46, 120, 26, 12), 58, -46, 120, 26, STEEL, { hatch: false, specA: .9 });
    X.save(); X.translate(0, 64);
    const body = frust(72, 56, 124, .3);
    X.beginPath(); body(); X.fillStyle = metalH(-72, 72); X.fill(); hatchR(body, -72, -124, 144, 140);
    X.beginPath(); body(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    [-90, -56, -24].forEach(yy => line([30, yy, 56, yy], 3, 'rgba(40,48,56,.6)'));
    X.restore();
    surf(ell(0, -60, 72, 22), -72, -82, 144, 44, DARKG, { hatch: false, spec: false, rim: false, lw: .9 });
    if (fill > 0) { X.save(); X.beginPath(); X.ellipse(0, -60, 66, 19, 0, 0, TAU); X.clip(); riceGrains(0, -60 + 30 * (1 - fill), 66, 19, { raw: 1, n: 60, L: 9, W: 3.4, dome: 10 * fill }); X.restore(); }
    X.restore();
  }
  function spoonW(x, y, ang, s) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
    surf(rr(40, -12, 520, 24, 12), 40, -12, 520, 24, WOOD, { hatch: false, specA: .7 });
    X.save(); X.beginPath(); X.roundRect(40, -12, 520, 24, 12); X.clip(); X.strokeStyle = 'rgba(110,60,20,.35)'; X.lineWidth = 2; for (let k = 0; k < 3; k++) { X.beginPath(); X.moveTo(40, -6 + k * 6); for (let xx = 40; xx < 560; xx += 40) X.lineTo(xx, -6 + k * 6 + Math.sin(xx * .05 + k) * 2); X.stroke(); } X.restore();
    surf(ell(0, 0, 54, 34), -54, -34, 108, 68, WOODL, { specA: .7 });
    X.fillStyle = 'rgba(110,60,20,.25)'; X.beginPath(); X.ellipse(-4, 2, 36, 20, 0, 0, TAU); X.fill();
    X.restore();
  }
  function forkD(x, y, ang, s) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
    surf(rr(96, -14, 300, 28, 14), 96, -14, 300, 28, STEEL, { hatch: false, specA: .9 });
    surf(poly([60, -26, 104, -12, 104, 12, 60, 26]), 60, -26, 44, 52, STEEL, { hatch: false, spec: false, lw: .8 });
    for (let k = 0; k < 4; k++) surf(rr(0, -24 + k * 13, 66, 8, 4), 0, -24 + k * 13, 66, 8, STEEL, { hatch: false, spec: false, rim: false, lw: .55 });
    line([120, -6, 380, -6], 4, 'rgba(255,255,255,.9)');
    X.restore();
  }
  function teaspoon(x, y, rot, s, salt) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    surf(rr(30, -8, 230, 16, 8), 30, -8, 230, 16, STEEL, { hatch: false, specA: .9 });
    surf(ell(0, 0, 40, 24), -40, -24, 80, 48, STEEL, { hatch: false, specA: .9 });
    if (salt > 0) { surf(ell(-2, -6, 32 * salt, 16 * salt), -34, -22, 68, 32, ['#ffffff', '#f2f4f6', '#c7cdd3'], { hatch: false, rim: false, lw: .6, specA: 1 }); for (let k = 0; k < 8; k++) { X.fillStyle = '#ffffff'; X.strokeStyle = 'rgba(30,22,18,.5)'; X.lineWidth = 1; X.fillRect(-24 + rnd(k) * 44, -16 + rnd(k * 3) * 16, 5, 5); X.strokeRect(-24 + rnd(k) * 44, -16 + rnd(k * 3) * 16, 5, 5); } }
    X.restore();
  }
  function knife(x, y, ang, s) {
    X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
    const bl = () => { X.moveTo(0, 0); X.quadraticCurveTo(60, -44, 200, -46); X.lineTo(210, 0); X.quadraticCurveTo(100, 8, 0, 0); X.closePath(); };
    surf(bl, 0, -46, 210, 54, STEEL, { hatch: false, specA: .9 });
    line([24, -6, 200, -8], 2.5, 'rgba(255,255,255,.95)');
    surf(rr(206, -42, 150, 38, 14), 206, -42, 150, 38, BAKE, { hatch: false, specA: .5 });
    [240, 290, 330].forEach(rx => surf(ell(rx, -23, 5, 5), rx - 5, -28, 10, 10, STEEL, { hatch: false, spec: false, rim: false, lw: .4 }));
    X.restore();
  }
  function clove(x, y, s, rot, gold = 0) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    const c = () => { X.moveTo(0, -36); X.bezierCurveTo(28, -20, 30, 18, 10, 26); X.quadraticCurveTo(0, 30, -10, 26); X.bezierCurveTo(-30, 18, -28, -20, 0, -36); X.closePath(); };
    surf(c, -30, -36, 60, 64, gold ? mixP(GARL, GARLG, gold) : GARL, { specA: .7 });
    X.save(); X.beginPath(); c(); X.clip(); X.strokeStyle = 'rgba(190,110,140,.45)'; X.lineWidth = 2; [-10, 0, 10].forEach(dx => { X.beginPath(); X.moveTo(dx * .6, -30); X.quadraticCurveTo(dx * 1.6, 0, dx, 26); X.stroke(); }); X.restore();
    X.restore();
  }
  function garlicBulb(x, y, s) {
    X.save(); X.translate(x, y); X.scale(s, s);
    shadow(0, 30, 60, 10, .3);
    for (let k = 0; k < 5; k++) clove(-36 + k * 18, 6 - Math.abs(k - 2) * 6, .9, (k - 2) * .3);
    const b = () => { X.moveTo(0, -62); X.bezierCurveTo(16, -40, 62, -30, 60, 6); X.bezierCurveTo(58, 32, 20, 36, 0, 34); X.bezierCurveTo(-20, 36, -58, 32, -60, 6); X.bezierCurveTo(-62, -30, -16, -40, 0, -62); X.closePath(); };
    surf(b, -62, -62, 124, 98, ['#ffffff', '#f2e6dc', '#c8a9a0'], { specA: .7 });
    X.save(); X.beginPath(); b(); X.clip(); X.strokeStyle = 'rgba(170,100,120,.5)'; X.lineWidth = 2.5; [-36, -14, 10, 32].forEach(dx => { X.beginPath(); X.moveTo(dx * .3, -56); X.quadraticCurveTo(dx * 1.3, -10, dx, 32); X.stroke(); }); X.restore();
    line([0, -62, 4, -80], 6, INK); line([0, -62, 4, -80], 3, '#e8dccb');
    X.restore();
  }
  function minced(x, y, a, gold = 0, n = 20) {
    if (a <= 0) return; X.save(); X.globalAlpha *= a;
    const c = mix(mix('#fffaf0', '#f0d79a', .2), '#e3a03a', gold);
    for (let k = 0; k < n; k++) { const bx = x + (rnd(k * 1.9) - .5) * 70, byy = y + (rnd(k * 3.1) - .5) * 26 - rnd(k * 5.7) * 10; X.fillStyle = c; X.strokeStyle = 'rgba(30,22,18,.75)'; X.lineWidth = 1.5; X.beginPath(); X.roundRect(bx - 5, byy - 4, 10, 8, 2); X.fill(); X.stroke(); }
    X.restore();
  }
  function board(x, y) {
    shadow(x, y + 50, 170, 16, .35);
    surf(rr(x - 156, y + 30, 312, 22, 8), x - 156, y + 30, 312, 22, WOOD, { hatch: false, spec: false });
    const top = () => { X.moveTo(x - 140, y - 44); X.lineTo(x + 150, y - 44); X.quadraticCurveTo(x + 166, y - 44, x + 164, y - 28); X.lineTo(x + 160, y + 28); X.quadraticCurveTo(x + 158, y + 40, x + 142, y + 40); X.lineTo(x - 150, y + 40); X.quadraticCurveTo(x - 164, y + 40, x - 160, y + 26); X.lineTo(x - 156, y - 30); X.quadraticCurveTo(x - 154, y - 44, x - 140, y - 44); X.closePath(); };
    surf(top, x - 164, y - 44, 330, 84, WOODL, { specA: .35 });
    X.save(); X.beginPath(); top(); X.clip(); X.strokeStyle = 'rgba(140,84,36,.38)'; X.lineWidth = 2;
    for (let k = 0; k < 6; k++) { X.beginPath(); X.moveTo(x - 170, y - 36 + k * 14); for (let xx = x - 170; xx < x + 180; xx += 20) X.lineTo(xx, y - 36 + k * 14 + Math.sin(xx * .04 + k) * 3); X.stroke(); }
    X.fillStyle = 'rgba(120,70,30,.4)'; X.beginPath(); X.ellipse(x + 90, y + 10, 12, 6, 0, 0, TAU); X.fill(); X.restore();
    X.beginPath(); X.ellipse(x - 126, y - 4, 13, 9, 0, 0, TAU); X.fillStyle = '#6e4220'; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
  }
  function potState(t) {
    return {
      inn: p(t, T.na - .02, .2),
      oil: E.o(p(t, T.fio + .1, .5)),
      garl: t > T.picados + .68 ? 1 : 0,
      gold: E.io(p(t, T.doura - .05, .7)),
      rice: E.o(p(t, T.xicara + .12, .75)),
      white: E.io(p(t, T.branq - .08, .5)),
      spin: 4.0 * cl(t - T.refoga, 0, 2.75),
      water: E.io(p(t, T.duas + .1, .8)),
      boil: p(t, T.fervendo - .12, .25) * (1 - .55 * E.io(p(t, T.baixo, .5))) * (1 - E.io(p(t, 22.9, .7))),
      dry: E.io(p(t, 22.45, 1.1)),
      cook: E.io(p(t, 21.0, 2.6)),
      crat: E.o(p(t, T.secar - .22, .45)) * (1 - E.io(p(t, T.solta + .2, .5))),
      fluff: E.io(p(t, T.garfo - .05, 1.3)),
      salt: p(t, T.sal + .02, .4)
    };
  }
  const GB = [];
  function potInner(t, S, Ri, ryi, ky) {
    const H = PH;
    if (S.oil > 0 && S.rice < 1) {
      X.save(); X.globalAlpha = .88 * (1 - S.rice);
      surf(ell(0, -3, Ri * .8 * S.oil, ryi * .8 * S.oil), -Ri * .8, -3 - ryi * .8, Ri * 1.6, ryi * 1.6, OILC, { hatch: false, rim: false, lw: .4, specA: .95 });
      X.fillStyle = 'rgba(255,255,235,.85)'; X.beginPath(); X.ellipse(-Ri * .3, -ryi * .35, Ri * .2 * S.oil, 5, -.1, 0, TAU); X.fill();
      X.restore();
    }
    if (S.garl && S.rice < 1) {
      X.save(); X.globalAlpha = 1 - S.rice;
      GB.forEach((b, k) => { const bx = b.x * Ri * .55, byy = -4 + b.y * ryi * .7 + Math.sin(t * 20 + k) * .8; X.fillStyle = mix('#fffaf0', '#e8a640', S.gold); X.strokeStyle = 'rgba(30,22,18,.8)'; X.lineWidth = 1.6; X.beginPath(); X.roundRect(bx - 7, byy - 5, 14, 10, 3); X.fill(); X.stroke();
        const u = (t * 2.5 + b.ph) % 1; X.strokeStyle = `rgba(255,250,220,${.9 * (1 - u)})`; X.lineWidth = 2; X.beginPath(); X.ellipse(bx + 10, byy - 2, 3 + 8 * u, 2 + 4 * u, 0, 0, TAU); X.stroke(); });
      X.restore();
    }
    if (S.rice > 0) {
      const lv = .2 * S.rice + .14 * S.cook + .05 * S.fluff, yc = -H * lv;
      const rxx = Ri * (.45 + .55 * S.rice), ryy = ryi * (.45 + .55 * S.rice);
      const fk = S.fork;
      riceGrains(0, yc, rxx, ryy, { raw: 1 - Math.max(S.white, S.cook), c: S.cook, f: S.fluff, spin: S.spin, n: Math.round(130 + 300 * S.rice), dome: (1 - S.rice) * 34 + 16 * S.fluff,
        bob: fk ? (gx, gy, k) => { const d = Math.hypot(gx - fk[0], (gy - fk[1]) * 1.6); return d < 60 ? (60 - d) * .35 * fk[2] * (1 + Math.sin(k)) : 0; } : null });
      if (S.garl) GB.slice(0, 9).forEach((b, k) => { const bx = b.x * rxx * .8, byy = yc + b.y * ryy * .6 - 2; X.fillStyle = '#e8a640'; X.strokeStyle = 'rgba(30,22,18,.7)'; X.lineWidth = 1.3; X.beginPath(); X.roundRect(bx - 5, byy - 4, 10, 8, 2); X.fill(); X.stroke(); });
      if (S.salt > 0 && S.water < .5) for (let k = 0; k < 18; k++) { const sx = (rnd(k * 2.2) - .5) * 160, sy = yc + (rnd(k * 4.4) - .5) * 60; X.fillStyle = '#ffffff'; X.fillRect(sx - 2, sy - 2, 4, 4); }
      if (S.water > 0 && S.dry < 1) {
        const yw = -H * (.2 + .27 * S.water), wa = (1 - S.dry);
        X.save(); X.globalAlpha = wa;
        surf(ell(0, yw, Ri, ryi), -Ri, yw - ryi, 2 * Ri, 2 * ryi, ['#f4fbff', '#cfe6f0', '#8fb4c6'], { hatch: false, rim: false, line: false, specA: .6, alpha: .55 });
        if (S.salt > 0) for (let k = 0; k < 16; k++) { const u = (t * .7 + rnd(k)) % 1; sparkle((rnd(k * 2.2) - .5) * 220, yw + (rnd(k * 4.4) - .5) * ryi, .25 * Math.sin(u * Math.PI) * cl(S.salt * 2), 1, '#ffffff'); }
        const nb = Math.round(34 * S.boil);
        for (let k = 0; k < nb; k++) { const ph = (t * (1.8 + rnd(k * 7.7)) + rnd(k * 4.4)) % 1, a = rnd(k * 3.3) * TAU, d = Math.sqrt(rnd(k * 5.5)) * .88, bx = Math.cos(a) * Ri * d, byy = yw + Math.sin(a) * ryi * d, r = (5 + rnd(k) * 12) * Math.sin(ph * Math.PI); if (r < .6) continue; X.strokeStyle = 'rgba(255,255,255,.95)'; X.lineWidth = 2.5; X.beginPath(); X.ellipse(bx, byy, r, r * .65, 0, 0, TAU); X.stroke(); X.fillStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.arc(bx - r * .3, byy - r * .25, r * .25, 0, TAU); X.fill(); }
        X.restore();
      }
      if (S.crat > 0) for (let k = 0; k < 9; k++) { const a = rnd(k * 6.1 + 1) * TAU, d = .2 + rnd(k * 2.9) * .62, hx0 = Math.cos(a) * rxx * d, hy0 = yc - 6 + Math.sin(a) * ryy * d, r = (7 + rnd(k * 1.3) * 7) * E.back(cl(S.crat * 1.4 - k * .05)); if (r <= .5) continue; X.fillStyle = 'rgba(120,96,66,.55)'; X.beginPath(); X.ellipse(hx0, hy0, r, r * .55, 0, 0, TAU); X.fill(); X.fillStyle = 'rgba(60,44,26,.75)'; X.beginPath(); X.ellipse(hx0, hy0 + 1, r * .55, r * .3, 0, 0, TAU); X.fill(); X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 2; X.beginPath(); X.ellipse(hx0, hy0, r, r * .55, 0, .2, Math.PI - .2); X.stroke(); }
    }
  }
  function stoveScene(t) {
    if (t < 7.2 || t > 29.7 || !vis(ZC - 400, 0, ZC + 1200, 1920)) return;
    X.save(); X.translate(ZC, 0);
    const S = potState(t), ky = KY;
    const on = E.o(p(t, T.panela + .2, .25)), F = on * (1 - .62 * E.io(p(t, T.baixo - .04, .35))) * (1 - E.i(p(t, T.desliga + .05, .25)));
    const kA = (-1.57 * E.io(p(t, T.panela + .02, .22)) - 1.33 * E.io(p(t, T.baixo - .1, .3))) * (1 - E.io(p(t, T.desliga - .1, .3)));
    const kOn = E.io(p(t, 15.95, .2)) * (1 - E.io(p(t, T.duas - .3, .2))), kF = E.o(p(t, 16.1, .2)) * (1 - p(t, T.duas - .2, .15));
    stoveBack(t);
    stoveFront(t, kA, -1.57 * kOn, t < T.abafado - .12);
    // tábua com alho (bancada à esquerda)
    board(-30, 935);
    garlicBulb(-115, 915, .7);
    const chop = p(t, T.picados - .05, .5), fly = p(t, T.picados + .4, .3);
    [[T.dois, -40, 928], [T.dentes, 40, 924]].forEach(([tc, cx0, cy0], k) => { const a = E.back(p(t, tc - .05, .3)); if (a <= 0 || chop >= 1) return; X.save(); X.globalAlpha = 1 - chop; X.translate(cx0, cy0 - 20 * (1 - a)); X.scale(a, a); clove(0, 0, 1, (k ? .4 : -.3) + Math.sin(t * 3 + k) * .04); X.restore(); });
    minced(0, 936, cl(chop * 2) * (1 - fly));
    const kn = E.o(p(t, T.alho - .2, .3)) * (1 - E.i(p(t, T.doura - .3, .3)));
    if (kn > 0) { let ang = -.08; for (let k = 0; k < 4; k++) ang += .3 * bump(t, T.picados - .06 + k * .15, .15); knife(-120 + 300 * (1 - kn), 942 - 200 * (1 - kn), ang - .02 - .3 * (1 - kn), .9); }
    // chaleira no fogo de trás
    const kl = E.io(p(t, T.duas - .2, .2)) * (1 - E.io(p(t, 18.15, .3)));
    flames(800, 878, 90, 36, kF, t);
    if (kl <= 0) { kettle(800, 878, .95, 0); if (t > 16.0 && t < 17.3) steam(800 - 154, 878 - 150, 120, t, 3, .7 * kOn, 18, '255,255,255', 11); }
    // panela
    if (S.inn > 0) {
      const py = -560 * (1 - E.i(S.inn)), sq = bump(t, T.na + .18, .22);
      PS = [PX, PB + py, 1 + .05 * sq, 1 - .06 * sq];
      shadow(PX, PB, PR * 1.1, PR * ky * .8, .35 * S.inn);
      const sp0 = E.o(p(t, T.refoga - .15, .25)) * (1 - E.i(p(t, 16.0, .3)));
      const stirA = (t - T.refoga) * 4.2, lvS = .2 * S.rice + .14 * S.cook;
      const tip = [PX + Math.cos(stirA) * PR * .42, PB - PH * lvS + Math.sin(stirA) * PR * ky * .42];
      // garfo (herói)
      const fA = E.o(p(t, T.garfo - .25, .25)) * (1 - E.i(p(t, 28.4, .3)));
      const strokes = [[27.02, 27.42, -120, -40, 100, 10], [27.48, 27.88, 110, -60, -90, 20], [27.94, 28.34, -100, 30, 120, -40]];
      let ftip = null, fdown = 0;
      if (fA > 0) { let s0 = strokes[0], u = 0; for (const st of strokes) if (t >= st[0]) { s0 = st; u = p(t, st[0], st[1] - st[0]); } const lvF = .2 + .14 + .05 * S.fluff; ftip = [lerp(s0[2], s0[4], E.io(u)), -PH * lvF + lerp(s0[3], s0[5], E.io(u)) * ky * .6]; fdown = Math.sin(Math.PI * u) * (t < 28.34 ? 1 : 0); }
      S.fork = ftip ? [ftip[0], ftip[1], fdown] : null;
      potBack(ky, (Ri, ryi) => potInner(t, S, Ri, ryi, ky));
      // despejos (antes da frente da panela: o fundo some atrás da parede)
      const ob = E.back(p(t, T.um - .12, .35)) * (1 - E.i(p(t, 9.12, .25)));
      const oRot = -2.25 * E.io(p(t, T.fio - .1, .2)) * (1 - E.io(p(t, 9.02, .15)));
      const oX = 560 + 500 * (1 - ob), oY = 600 - 260 * (1 - ob);
      const [mx, my] = rotPt(oX, oY, oRot, .85, 0, -142);
      const os = p(t, T.fio - .02, .06) * (1 - p(t, 9.0, .06));
      if (os > 0) stream(fall(mx, my, PX + 30, PB - 18, 8), 7, '#f2c43c', os);
      const mc = E.back(p(t, T.coloca - .1, .35)) * (1 - E.i(p(t, 13.05, .25)));
      const mRot = -2.05 * E.io(p(t, T.xicara - .1, .22)) * (1 - E.io(p(t, 12.95, .15)));
      const mX = 600 + 480 * (1 - mc), mY = 640 - 200 * (1 - mc);
      const [lx, ly] = rotPt(mX, mY, mRot, 1, -70, -60);
      const ms = p(t, T.xicara + .02, .06) * (1 - p(t, 12.92, .08));
      if (ms > 0) for (let k = 0; k < 46; k++) { const u = (t * 2.4 + k / 46) % 1; const gx = lerp(lx, PX + 20, u * u) + Math.sin(k * 2.3) * 14 * u, gy = lerp(ly, PB - PH * .2, u); X.save(); X.globalAlpha = ms; grain1(gx, gy, k * 1.7 + t * 4, .8, '#f3ead2'); X.restore(); }
      const kStart = rotPt(lerp(800, 640, kl), lerp(878, 620, kl), -.95 * kl, .95, -160, -160);
      const ws = p(t, T.duas + .02, .06) * (1 - p(t, 17.98, .08));
      if (ws > 0) { stream(fall(kStart[0], kStart[1], PX + 40, PB - PH * .4, 8), 15, '#d6efff', ws); steam(PX + 120, PB - PH - 30, 100, t, 2, .6 * ws, 40); }
      const tsA = E.back(p(t, T.colher - .1, .35)) * (1 - E.i(p(t, 20.0, .22)));
      const tsR = -.9 * E.io(p(t, T.sal - .08, .18));
      const tX = 560 + 450 * (1 - tsA), tY = 690 - 200 * (1 - tsA);
      const sl = p(t, T.sal + .02, .35);
      if (sl > 0 && sl < 1) for (let k = 0; k < 24; k++) { const u = cl((sl - rnd(k) * .4) / .6); if (u <= 0 || u >= 1) continue; const [sx0, sy0] = rotPt(tX, tY, tsR, 1, -30, 0); const gx = lerp(sx0, PX + 30 + (rnd(k * 3) - .5) * 120, u), gy = lerp(sy0, PB - PH * .45, u * u); X.fillStyle = '#ffffff'; X.strokeStyle = 'rgba(30,22,18,.6)'; X.lineWidth = 1; X.fillRect(gx - 3, gy - 3, 6, 6); X.strokeRect(gx - 3, gy - 3, 6, 6); if (k % 4 === 0) sparkle(gx, gy, .25, 1, '#ffffff'); }
      potFront(ky);
      flames(PX, PB, PR * 1.02, PR * ky * 1.02, F, t);
      if (t > T.panela + .2 && t < T.panela + .6) for (let k = 0; k < 6; k++) { const u = p(t, T.panela + .2 + k * .03, .3); if (u > 0 && u < 1) sparkle(PX - 150 + k * 60, PB + 40 - 60 * u, .4 * Math.sin(u * Math.PI)); }
      // fumacinha ao desligar
      if (t > T.desliga && t < T.desliga + 1.2) for (let k = 0; k < 6; k++) { const u = p(t, T.desliga + .05 + k * .08, .8); if (u <= 0 || u >= 1) continue; X.save(); X.globalAlpha = .5 * Math.sin(u * Math.PI); X.fillStyle = '#c9ced4'; X.beginPath(); X.arc(PX - 160 + k * 64 + Math.sin(u * 6 + k) * 10, PB + 60 - 120 * u, 14 + 18 * u, 0, TAU); X.fill(); X.restore(); }
      // vapor e chiado
      const vap = Math.max(S.boil, .45 * S.cook * (1 - S.dry * .3)) * (1 - p(t, 20.9, .1) * (t < T.solta ? 1 : 0));
      if (vap > 0) for (let k = 0; k < 3; k++) steam(PX - 80 + k * 80, PB - PH - 40, 150, t + k, 2, .65 * vap, 30, '255,255,255', 12);
      if (t > T.doura - .1 && t < 12.2) { const za = E.o(p(t, T.doura - .1, .2)) * (1 - p(t, 12.0, .2)); for (let k = 0; k < 7; k++) { const u = (t * 1.3 + k / 7) % 1; sparkle(PX - 130 + k * 44, PB - PH - 10 - 60 * u, .5 * za * Math.sin(u * Math.PI), 1, '#ffe08a'); } for (const d of [-1, 1]) for (let k = 0; k < 3; k++) { const yy = PB - PH - 30 + k * 26; line([PX + d * (PR + 30), yy, PX + d * (PR + 70 + 8 * Math.sin(t * 30 + k)), yy - 12], 5, '#ffffff', za); } }
      // tampa de vidro + pano de prato
      const ld = p(t, T.tampa - .2, .2), lift = E.io(p(t, T.solta - .14, .42));
      if (ld > 0 && lift < 1) {
        const o = { dx: 640 * lift, dy: -460 * (1 - E.i(ld)) - 10 * bump(t, T.tampa, .14) - 760 * lift + Math.sin(t * 40) * 1.5 * S.boil * (t > T.tampa ? 1 : 0), rot: .55 * lift, fog: .32 * E.o(p(t, 21.0, 1.2)) };
        const kp = lidG(ky, o);
        if (t > T.tampa + .2 && t < T.solta) steam(kp[0] - ZC * 0, kp[1] - 4, 90, t, 1, .5 * (1 - p(t, T.desliga, .5) * .6), 0, '255,255,255', 8);
        const tw = p(t, T.abafado - .12, .3);
        if (tw >= 1) { towelDrape(ky, o, t); if (lift <= 0) for (const d of [-1, 1]) steam(PX + d * (PR + 10), PB - PH + 50, 80, t + d, 1, .35, 0, '255,255,255', 7); }
      }
      if (ld > 0 && ld < 1) for (let k = 0; k < 3; k++) line([PX - 150 + k * 150, PB - PH - 260 + 460 * E.i(ld) - 120, PX - 150 + k * 150, PB - PH - 260 + 460 * E.i(ld) - 40], 5, '#ffffff', .6);
      ring(t, PX, PB - PH - 40, T.tampa, 140, 340, '#ffffff', .5);
      // pano voando da alça do forno
      { const u = p(t, T.abafado - .12, .3); if (u > 0 && u < 1) { const [ax, ay] = arcP(E.io(u), 666, 1360, PX, PB - PH - 100, 260); X.save(); X.translate(ax, ay); X.rotate(-2.2 * u + Math.sin(u * 12) * .2); X.scale(lerp(1, 1.4, u), lerp(1, .8, u)); towel(-70, -135, t, 7, 140, 270, false); X.restore(); } }
      // colher de pau refogando
      if (sp0 > 0) { spoonW(tip[0] + 500 * (1 - sp0), tip[1] - 500 * (1 - sp0), -.95 + Math.sin(stirA) * .12, 1); X.save(); X.globalAlpha = sp0; surf(ell(tip[0], tip[1] + 12, 58, 18), tip[0] - 58, tip[1] - 6, 116, 36, mixP(['#f6efdc', '#e0d2ad', '#b39d74'], ['#ffffff', '#ebe6da', '#bdb3a0'], S.white), { hatch: false, rim: false, lw: .6, specA: .4 }); for (let k = 0; k < 9; k++) grain1(tip[0] - 46 + k * 11, tip[1] + 12 + Math.sin(k * 2.1) * 6, k * .9, .8, S.white > .5 ? '#ffffff' : '#f3ead2'); X.restore(); }
      // colher se aproximando: NÃO MEXE!
      { const ap = E.io(p(t, T.nao - .38, .36)), back = E.io(p(t, T.mexe + .1, .3)), pre = bump(t, T.nao - .5, .15); if (ap > 0 && back < 1) { const sh = t > T.nao - .02 && t < T.mexe + .12 ? Math.sin(t * 90) * 7 : 0; spoonW(lerp(980, PX + 250, ap) + 520 * back + 30 * pre + sh, lerp(520, PB - PH - 120, ap) - 300 * back, -.7 + .4 * back, 1); } }
      // colher de chá de sal
      if (tsA > 0) teaspoon(tX, tY, tsR, 1, 1 - cl(sl * 1.4));
      // garrafa de óleo e xícara medidora
      if (ob > 0) oilBottle(oX, oY, oRot, .85, .8 - .2 * os);
      if (mc > 0) measCup(mX, mY, mRot, 1, 1 - p(t, T.xicara + .05, .7));
      // chaleira levantada despejando
      if (kl > 0) kettle(lerp(800, 640, kl), lerp(878, 620, kl), .95, -.95 * kl);
      // garfo soltando
      if (fA > 0 && ftip) { const fx = PX + ftip[0] + 500 * (1 - fA), fy = PB + ftip[1] - 14 * fdown - 500 * (1 - fA); forkD(fx, fy, -.85, 1);
        strokes.forEach((st, si) => { for (let j = 0; j < 9; j++) { const te = st[0] + j * (st[1] - st[0]) / 9, u = p(t, te, .5); if (u <= 0 || u >= 1) continue; const ex = PX + lerp(st[2], st[4], E.io(j / 9)), ey = PB - PH * .39 + lerp(st[3], st[5], E.io(j / 9)) * ky * .6; const [gx, gy] = arcP(u, ex, ey, ex + (rnd(si * 9 + j) - .5) * 160, ey + (rnd(j * 3 + si) - .3) * 30, 90 + rnd(j) * 70); grain1(gx, gy, t * 9 + j, 1.1); } }); }
      // vapor ao abrir a tampa
      if (t > T.solta - .15 && t < T.solta + 1.6) for (let k = 0; k < 12; k++) { const u = p(t, T.solta - .08 + (k % 4) * .05, 1.2); if (u <= 0 || u >= 1) continue; const cx = PX + (rnd(k * 2.7) - .5) * 300 + (rnd(k) - .5) * 200 * u, cy = PB - PH - 40 - 380 * E.o(u) * (.6 + .4 * rnd(k * 5)), r = 40 + 110 * E.o(u); X.save(); X.globalAlpha = .75 * (1 - u) * topFade(cy - r); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(cx, cy, r, 0, TAU); X.arc(cx + r * .6, cy + r * .2, r * .7, 0, TAU); X.arc(cx - r * .6, cy + r * .25, r * .65, 0, TAU); X.fill(); X.restore(); }
      if (t > T.solta + .5) for (let k = 0; k < 3; k++) steam(PX - 90 + k * 90, PB - PH * 1.3, 140, t + k * .7, 2, .45, 30, '255,255,255', 10);
      // barulho de areia: ondas sonoras saindo da panela
      { const wa = E.o(p(t, T.barulho - .08, .25)) * (1 - p(t, 16.05, .2)); if (wa > 0) for (const d of [-1, 1]) for (let k = 0; k < 3; k++) { const u = (t * 1.5 + k / 3) % 1, r = 40 + 110 * u; X.save(); X.globalAlpha = wa * (1 - u); X.lineCap = 'round'; X.beginPath(); X.arc(PX + d * (PR + 20), PB - PH * .7, r, d > 0 ? -.7 : Math.PI - .7, d > 0 ? .7 : Math.PI + .7); X.lineWidth = 12; X.strokeStyle = INK; X.stroke(); X.lineWidth = 7; X.strokeStyle = '#ffe08a'; X.stroke(); X.restore(); } }
      // lupa: grão por grão
      { const la = p(t, T.grao - .12, .8); if (la > 0 && la < 1) { const lx = PX + lerp(-170, 190, E.io(la)), lyy = PB - PH * .4 - 10 + Math.sin(t * 5) * 6; lupa(lx, lyy, 110, () => { X.translate(lx, lyy); X.scale(2.3, 2.3); X.translate(-lx, -lyy); const s2 = Object.assign({}, S, { fork: null }); potBack(ky, (Ri, ryi) => potInner(t, s2, Ri, ryi, ky)); }); } }
      if (t > T.grao2 - .05 && t < T.grao2 + .7) for (let k = 0; k < 8; k++) { const u = p(t, T.grao2 + k * .04, .5); if (u > 0 && u < 1) sparkle(PX - 150 + k * 44, PB - PH * .4 - 30 + (k % 2) * 40, .55 * Math.sin(u * Math.PI)); }
      ring(t, PX, PB - PH * .5, T.na + .18, 120, 360, '#ffffff', .5);
      ring(t, PX, PB - PH * .5, T.solta, 150, 420, '#ffffff', .6);
    }
    // contagem 1-2 dos dentes de alho
    [[T.dois, '1', -40], [T.dentes, '2', 40]].forEach(([tc, n, bx]) => { const a = E.back(p(t, tc - .04, .3)) * (1 - E.i(p(t, T.picados - .1, .2))); if (a <= 0) return; X.save(); X.translate(bx, 830); X.scale(a, a); shadow(4, 8, 44, 44, .3); surf(ell(0, 0, 40, 40), -40, -40, 80, 80, REDP, { hatch: false, specA: .6, lw: 1 }); txt(n, 0, 3, 52, { fill: '#ffffff', sw: 8, stroke: INK }); X.restore(); });
    { const pa = E.back(p(t, T.picados - .04, .3)) * (1 - E.i(p(t, T.doura - .2, .2))); if (pa > 0) pill(-10, 1040, 'picadinho!', 34, WOODL, INK, pa, -.04); }
    X.restore();
  }

  // ---------- 9. CTA vermelho (ZI) ----------
  function ctaWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#f2584f'); g.addColorStop(.55, RED); g.addColorStop(1, '#a91d1a');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    X.strokeStyle = 'rgba(255,232,220,.16)'; X.lineWidth = 5; X.lineJoin = 'round'; X.lineCap = 'round';
    for (let r = -2; r < 16; r++) for (let c = -2; c < 10; c++) {
      const cx = ZI + c * 180 + (r % 2) * 90 - (t * 14) % 180, cy = r * 150 + (t * 10) % 150; if (cx < x0 - 80 || cx > x1 + 80) continue;
      X.beginPath(); X.moveTo(cx - 38, cy); X.ellipse(cx, cy, 38, 28, 0, Math.PI, 0, true); X.closePath(); X.stroke();
      X.beginPath(); X.moveTo(cx - 34, cy); X.quadraticCurveTo(cx - 20, cy - 26, cx, cy - 18); X.quadraticCurveTo(cx + 20, cy - 30, cx + 34, cy); X.stroke();
    }
    glow(ZI + 540, 760, 760, '255,215,190', .2 + .05 * Math.sin(t * 1.5));
    X.restore();
  }
  function ctaCounter(t) {
    const y = 1450;
    const g = X.createLinearGradient(0, y, 0, y + 100); g.addColorStop(0, '#16291f'); g.addColorStop(1, '#2e5442'); X.fillStyle = g; X.fillRect(-60, y, 1200, 100);
    for (let k = 0; k < 120; k++) { X.fillStyle = k % 2 ? 'rgba(190,230,200,.3)' : 'rgba(6,14,10,.5)'; X.beginPath(); X.ellipse(-40 + rnd(k * 1.3) * 1160, y + 6 + rnd(k * 2.7) * 88, 2 + rnd(k) * 3, 1.5, 0, 0, TAU); X.fill(); }
    line([-60, y, 1140, y], LW, INK);
    const g2 = X.createLinearGradient(0, y + 100, 0, y + 136); g2.addColorStop(0, '#3c6a52'); g2.addColorStop(1, '#10221a'); X.fillStyle = g2; X.fillRect(-60, y + 100, 1200, 36); line([-60, y + 100, 1140, y + 100], LW, INK); line([-60, y + 136, 1140, y + 136], LW, INK);
    for (let x = 0; x < 1080; x += 270) { surf(rr(x + 12, y + 150, 246, 400, 12), x + 12, y + 150, 246, 400, TERRA, { spec: false }); X.save(); X.lineWidth = 6; X.strokeStyle = 'rgba(255,238,220,.7)'; X.beginPath(); X.roundRect(x + 40, y + 180, 190, 330, 8); X.stroke(); X.restore(); surf(ell(x + 135, y + 220, 14, 14), x + 121, y + 206, 28, 28, WOOD, { hatch: false, lw: .6, specA: 1 }); }
    for (let k = 0; k < 5; k++) {
      const bx = 150 + k * 195, by = y + 70, s = 1 + .08 * bump(t, T.entra + .1 + k * .06, .35);
      X.save(); X.translate(bx, by); X.scale(s, s);
      shadow(0, 4, 90, 12, .4);
      X.save(); X.beginPath(); X.ellipse(0, -46, 74, 20, 0, 0, TAU); X.clip(); riceGrains(0, -50, 74, 22, { n: 50, L: 7, W: 2.8, dome: 14 }); X.restore();
      surf(() => { X.moveTo(-80, -46); X.bezierCurveTo(-76, 0, -40, 4, 0, 4); X.bezierCurveTo(40, 4, 76, 0, 80, -46); X.ellipse(0, -46, 80, 20, 0, 0, Math.PI, false); X.closePath(); }, -80, -46, 160, 50, TERRA, { hatch: false, specA: .5 });
      X.restore();
      steam(bx, by - 70, 90, t + k, 2, .5, 22, '255,255,255', 8);
    }
  }
  function banner(t, sy, draw) {
    if (sy <= 0) return;
    X.save(); X.translate(540, 470); X.scale(1, sy); X.rotate(-.015 + Math.sin(t * 1.2) * .006);
    for (const d of [-1, 1]) {
      surf(poly([d * 380, -70, d * 520, -70, d * 476, 10, d * 520, 90, d * 380, 90]), d < 0 ? -520 : 380, -70, 140, 160, ['#e8d8bd', '#cdb48c', '#9a7c52'], { hatch: false, spec: false });
      surf(poly([d * 400, 90, d * 440, 120, d * 440, 90]), d < 0 ? -440 : 400, 90, 40, 30, ['#7e2a14', '#5a1c0c', '#3a1006'], { hatch: false, spec: false, rim: false, lw: .7 });
    }
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-430 + 10, -110 + 14, 860, 200, 20); X.fill();
    surf(rr(-440, -110, 880, 200, 20), -440, -110, 880, 200, ['#fffdf6', '#f6ecd6', '#d9c7a2'], { specA: .3 });
    X.save(); X.setLineDash([14, 10]); X.lineWidth = 4; X.strokeStyle = RED; X.beginPath(); X.roundRect(-422, -92, 844, 164, 14); X.stroke(); X.restore();
    draw();
    X.restore();
  }
  function phoneC(t) {
    X.save(); X.rotate(.06 + Math.sin(t * 1.4) * .012);
    shadow(10, 300, 190, 18, .5);
    surf(rr(-180, -290, 360, 640, 52), -180, -290, 360, 640, ['#6a6e76', '#33363c', '#141518'], { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.clip();
    X.fillStyle = '#efe6da'; X.fillRect(-160, -270, 320, 600);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,160,130,.18)'; X.beginPath(); X.arc(-160 + rnd(k) * 320, -260 + rnd(k * 3) * 600, 6, 0, TAU); X.fill(); }
    const hg = X.createLinearGradient(0, -270, 0, -170); hg.addColorStop(0, '#2fbf6a'); hg.addColorStop(1, '#178a46'); X.fillStyle = hg; X.fillRect(-160, -270, 320, 100);
    surf(ell(-106, -218, 30, 30), -136, -248, 60, 60, ['#ffffff', '#f2f2f2', '#c8c8c8'], { hatch: false, lw: .6 }); txt('🍚', -106, -216, 32);
    txt('Grupo de Receitas', -64, -232, 24, { align: 'left', fill: '#ffffff', maxW: 210 }); txt('4.120 membros', -64, -200, 17, { align: 'left', fill: 'rgba(255,255,255,.85)', w: 600, maxW: 200 });
    const B = [[T.grupo, -1, 'Receita nova! 🍚', -126], [T.receitas, -1, 'Arroz soltinho ✨', -58], [T.whats - .1, 1, 'Quero!!', 10], [T.link, 1, 'Entrei! 🙌', 78], [T.bio, -1, 'Bem-vinda! 💚', 146]];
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
    const pu = a * (1 + .04 * Math.sin(t * 5) + .1 * (bump(t, T.receitas, .3) + bump(t, T.whats, .3))); X.save(); X.translate(500, 690 + Math.sin(t * 2) * 8); X.rotate(-.05 + Math.sin(t * 2.2) * .03); X.scale(pu, pu);
    const pth = () => { X.roundRect(-150, -80, 300, 140, 40); X.moveTo(80, 54); X.lineTo(140, 108); X.lineTo(30, 58); };
    X.fillStyle = 'rgba(60,8,8,.35)'; X.save(); X.translate(8, 12); X.beginPath(); pth(); X.fill(); X.restore();
    surf(pth, -150, -80, 300, 188, GREEN, { hatch: false, specA: .6, lw: 1.1 });
    txt('Grupo novo!', 0, -32, 38, { fill: '#ffffff', sw: 6, stroke: '#137043', maxW: 260 });
    [-34, 0, 34].forEach((dx, k) => surf(ell(dx, 20 - 8 * Math.max(0, Math.sin(t * 8 - k)), 11, 11), dx - 11, 9, 22, 22, ['#ffffff', '#f4fff6', '#cfe9d6'], { hatch: false, rim: false, spec: false, lw: .5 }));
    const nb = E.back(p(t, T.receitas, .3)); if (nb > 0) { X.save(); X.translate(-140, -76); X.scale(nb, nb); surf(ell(0, 0, 30, 30), -30, -30, 60, 60, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: .8 }); txt('+1', 0, 2, 26, { fill: RED }); X.restore(); }
    X.restore();
  }
  function tagC(t) {
    const a = .5 + .5 * E.back(p(t, 29.08, .35)); if (t < 29.05) return;
    const sw = Math.sin(t * 2.2) * .07 + .12 * Math.sin((t - T.bio) * 14) * bump(t, T.bio, .6) + .1 * Math.sin((t - T.bio2) * 14) * bump(t, T.bio2, .6);
    X.save(); X.translate(220, 690); X.scale(a, a);
    surf(ell(0, 0, 12, 12), -12, -12, 24, 24, BRASS, { hatch: false, lw: .7, specA: 1 });
    X.rotate(sw);
    line([0, 0, 0, 96], 4, INK); line([0, 0, 0, 96], 2, '#fff3dc');
    const tg = () => { X.moveTo(-40, 96); X.lineTo(40, 96); X.lineTo(96, 150); X.lineTo(96, 380); X.quadraticCurveTo(96, 396, 80, 396); X.lineTo(-80, 396); X.quadraticCurveTo(-96, 396, -96, 380); X.lineTo(-96, 150); X.closePath(); };
    X.fillStyle = 'rgba(60,8,8,.35)'; X.save(); X.translate(8, 12); X.beginPath(); tg(); X.fill(); X.restore();
    surf(tg, -96, 96, 192, 300, ['#fffdf6', '#f6ecd6', '#d9c7a2'], { specA: .35 });
    X.beginPath(); X.arc(0, 128, 11, 0, TAU); X.fillStyle = '#b02420'; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
    txt('👉', 0, 196, 56);
    txt('link', 0, 268, 58, { fill: INK, maxW: 170 });
    txt('na bio', 0, 336, 50, { fill: RED, maxW: 176 });
    X.restore();
    const ar = E.back(p(t, T.bio - .04, .35)) * .6 + .6 * E.back(p(t, T.bio2 - .04, .35)) * (t > T.bio2 - .05 ? 1 : 0);
    if (ar > 0) { X.save(); X.translate(380 + 14 * Math.abs(Math.sin(t * 6)), 940); X.rotate(Math.PI); X.scale(Math.min(ar, .7), Math.min(ar, .7)); surf(poly([-50, -16, 10, -16, 10, -40, 56, 0, 10, 40, 10, 16, -50, 16]), -50, -40, 106, 80, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: 1.1 }); X.restore(); }
    if (t > T.bio) ring(t, 220, 960, T.bio, 60, 220, '#ffffff', .5);
  }
  function hangSieve(x, y) {
    line([x, y, x, y + 60], 10, INK); line([x, y, x, y + 60], 5, '#c3cad2');
    X.save(); X.beginPath(); X.arc(x, y + 140, 84, 0, TAU); X.clip(); X.fillStyle = 'rgba(200,206,214,.7)'; X.fillRect(x - 90, y + 50, 180, 180);
    X.strokeStyle = 'rgba(60,70,80,.6)'; X.lineWidth = 1.5; X.beginPath(); for (let k = -84; k <= 84; k += 8) { X.moveTo(x + k, y + 56); X.lineTo(x + k, y + 224); X.moveTo(x - 84, y + 140 + k); X.lineTo(x + 84, y + 140 + k); } X.stroke();
    X.fillStyle = 'rgba(255,255,255,.4)'; X.beginPath(); X.ellipse(x - 30, y + 100, 30, 14, -.5, 0, TAU); X.fill(); X.restore();
    X.beginPath(); X.arc(x, y + 140, 84, 0, TAU); X.lineWidth = 12 + LW * 2; X.strokeStyle = INK; X.stroke(); X.lineWidth = 12; X.strokeStyle = '#e1e6eb'; X.stroke();
  }
  function pegboard(t) {
    const x = 440, y = 640, w = 560, h = 500;
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(x + 12, y + 14, w, h, 22); X.fill();
    surf(rr(x, y, w, h, 22), x, y, w, h, ['#fffdf8', '#f4efe6', '#d3cbbb'], { specA: .3 });
    for (let r = 0; r < 11; r++) for (let c = 0; c < 12; c++) { X.fillStyle = 'rgba(110,90,70,.45)'; X.beginPath(); X.arc(x + 28 + c * 46, y + 26 + r * 44, 5, 0, TAU); X.fill(); }
    surf(rr(x + 20, y + 380, w - 40, 22, 6), x + 20, y + 380, w - 40, 22, WOOD, { hatch: false, specA: .5 });
    const pop = (px, py, t0, draw) => { const s = E.back(p(t, t0 - .03, .45)); if (s <= 0) return; const wob = .25 * Math.exp(-(t - t0) * 3) * Math.sin((t - t0) * 9); X.save(); X.translate(px, py); X.scale(s, s); X.rotate(wob * .4 + Math.sin(t * 1.5 + px) * .012); X.translate(-px, -py); draw(); X.restore(); };
    pop(530, 670, T.e - .02, () => { X.lineWidth = 6 + LW; X.strokeStyle = INK; X.beginPath(); X.arc(530, 684, 12, 0, TAU); X.stroke(); spoonW(530, 950, -Math.PI / 2, .48); });
    pop(700, 670, T.e + .08, () => hangSieve(700 + Math.sin(t * 1.4) * 3, 680));
    pop(620, 1020, T.produtos, () => { const ps = PS; PS = [620, 1020, .42, .42]; potBack(.4, (Ri, ryi) => { X.fillStyle = '#ffffff'; }); potFront(.4); lidG(.4, { fog: .2 }); PS = ps; });
    pop(880, 1020, T.cozinha, () => kettle(880, 1020, .5, 0));
    for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; sparkle(470 + k * 95, 760 + (k % 2) * 200 - 50 * u, .5 * Math.sin(u * Math.PI) * p(t, T.produtos, .4)); }
  }
  function ctaF(t) {
    if (!vis(ZI - 60, 300, ZI + 1200, 1920)) return;
    X.save(); X.translate(ZI, 0);
    ctaCounter(t);
    const fl1 = 1 - E.i(p(t, T.e - .14, .16)), fl2 = E.o(p(t, T.e - .01, .18)), ent = .55 + .45 * E.back(p(t, 29.08, .35));
    if (fl1 > 0 && ent > 0) { X.save(); X.translate(540, 470); X.scale(ent, ent); X.translate(-540, -470); banner(t, fl1, () => {
      txt('Entra no grupo', 0, -36, 74, { maxW: 800 });
      const u = E.o(p(t, T.whats - .05, .25)), b = 1 + .08 * bump(t, T.whats - .02, .3);
      X.font = FONT(54); const w1 = X.measureText('de receitas no ').width, w2 = X.measureText('WhatsApp').width, x0 = -(w1 + w2) / 2;
      const rb = 1 + .1 * bump(t, T.receitas - .02, .3);
      X.save(); X.translate(x0 + w1 / 2, 40); X.scale(rb, rb); txt('de receitas no ', 0, 0, 54); X.restore();
      X.save(); X.translate(x0 + w1 + w2 / 2, 40); X.scale(b, b); txt('WhatsApp', 0, 0, 54, { fill: mix('#8a7a70', RED, u) }); X.restore();
    }); X.restore(); }
    if (fl2 > 0) banner(t, fl2 * (1 + .015 * bump(t, T.produtos, .3)), () => {
      txt('Produtos de cozinha', 0, -36, 70, { maxW: 800 });
      const l2 = E.o(p(t, T.cozinha - .05, .3)); if (l2 > 0) { X.save(); X.globalAlpha *= l2; X.font = FONT(52); const w1 = X.measureText('que eu uso ').width, w2 = X.measureText('→ link na bio').width, x0 = -(w1 + w2) / 2; txt('que eu uso ', x0, 40, 52, { align: 'left' }); txt('→ link na bio', x0 + w1, 40, 52, { align: 'left', fill: RED }); X.restore(); }
    });
    // celular sai por baixo, painel de utensílios cai no lugar (cruzamento)
    const out = E.i(p(t, T.e - .18, .4));
    if (out < 1) { const ps = .5 + .5 * E.back(p(t, 29.1, .4)); if (ps > 0) { X.save(); X.translate(740 + 120 * out, 930 - 200 * out); X.rotate(.4 * out); X.scale(ps * .82 * (1 - out), ps * .82 * (1 - out)); X.rotate(.25 * (1 - E.o(p(t, T.entra + .06, .45)))); phoneC(t); X.restore(); } }
    bubbleC(t, E.back(p(t, T.grupo - .05, .45)) * (1 - E.i(p(t, T.e - .2, .25))));
    const pin = E.o(p(t, T.e - .08, .42));
    if (pin > 0) { X.save(); X.translate(700 * (1 - pin) - 14 * Math.sin(Math.PI * cl((t - T.e - .34) / .3)) * (t > T.e + .34 ? 1 : 0), 0); pegboard(t); X.restore(); }
    tagC(t);
    const nm = E.back(p(t, T.que2 - .2, .35));
    if (nm > 0) {
      X.save(); X.translate(540, 1222); X.scale(nm, nm);
      X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-382, -48, 780, 104, 28); X.fill();
      surf(rr(-390, -56, 780, 104, 28), -390, -56, 780, 104, ['#ffffff', '#fffaf0', '#efe2c8'], { hatch: false, specA: .4 });
      const s = '@receitandoia', n = Math.floor(s.length * p(t, T.que2, Math.max(.3, T.bio2 - T.que2 - .1))), sh = s.slice(0, n);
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
    bigText(s, x + shv, y, size, fill, lerp(1.35, 1, E.o(a)) * (1 - .15 * out) * pul, cl(a * 3) * (1 - out), { inner: inner ? [inner, 9] : null, rot: o.rot === undefined ? -.03 : o.rot, maxW: o.maxW || 940 });
  }
  function hookText(t) {
    const out = p(t, 2.82, .13);
    if (out >= 1) return;
    const L = [['VOCÊ FAZ', 386, 100, '#ffffff'], ['ARROZ', 500, 118, '#ffffff'], ['ERRADO!', 640, 158, RED]];
    L.forEach(([s, y, sz, col], k) => {
      let sc = (1 - .2 * out) * (1 + .06 * (1 - E.o(p(t, 0, .3)))), shv = t < .45 ? Math.sin(t * 80 + k * 2) * 8 * (1 - p(t, 0, .45)) : 0;
      if (k === 0) sc *= 1 + .08 * bump(t, T.voce - .03, .3);
      if (k === 1) sc *= 1 + .12 * bump(t, T.arroz - .03, .3);
      if (k === 2) { sc *= 1 + .2 * bump(t, T.errado - .03, .26) + .08 * bump(t, T.empapa + .06, .3); if (t > T.errado - .03 && t < T.errado + .5) shv += Math.sin(t * 90) * 9 * (1 - p(t, T.errado, .5)); }
      bigText(s, 540 + shv, y, sz, col, sc, 1 - out, { inner: k === 2 ? ['#ffffff', 10] : null, rot: k === 2 ? -.04 + Math.sin(t * 3) * .01 : -.015, maxW: 920 });
    });
  }
  function labelsText(t) {
    BT(t, '1º LAVA O ARROZ', T.primeiro, 4.78, 540, 420, 104, '#ffffff', '#1f6f9c', { pul: [T.lava, T.arroz2] });
    BT(t, 'CLARINHA!', T.clarinha, 5.96, 540, 420, 130, '#bfe9ff', '#1f6f9c', { shake: 1 });
    BT(t, 'NA PANELA', T.panela, 8.42, 540, 420, 110, '#ffffff', '#6e2a10');
    BT(t, 'FIO DE ÓLEO', T.fio, 9.2, 540, 420, 110, '#ffe27a', '#8a5a08', { pul: [T.oleo] });
    BT(t, '2 DENTES DE ALHO', T.alho, 10.72, 540, 420, 92, '#ffffff', '#6e2a10', { pul: [T.picados] });
    BT(t, 'DOURA O ALHO', T.doura, 11.74, 540, 420, 104, '#ffcf5a', '#8a4108', { pul: [T.alho2] });
    BT(t, '1 XÍCARA DE ARROZ', T.xicara, 13.18, 540, 420, 90, '#ffffff', '#6e2a10', { pul: [T.arroz3] });
    BT(t, 'REFOGA', T.refoga, 14.18, 540, 420, 130, '#ffffff', '#6e2a10');
    BT(t, 'BRANQUINHO', T.branq, 15.06, 540, 420, 122, '#ffffff', '#5a6a7a', { shake: 1 });
    BT(t, 'O SEGREDO', T.segredo, 16.78, 540, 420, 130, '#ffd54a', '#8a4108', { shake: 1 });
    BT(t, 'XÍCARAS DE ÁGUA', T.xicaras, 17.9, 660, 430, 78, '#ffffff', '#1f6f9c', { maxW: 640, pul: [T.agua2] });
    BT(t, 'FERVENDO', T.fervendo, 18.78, 660, 440, 104, '#ffffff', RED, { maxW: 620, shake: 1 });
    BT(t, '1 COLHER DE CHÁ', T.colher, 19.88, 540, 400, 84, '#ffffff', '#5a6a7a', { pul: [T.cha] });
    BT(t, 'DE SAL', T.sal, 19.88, 540, 500, 96, '#ffffff', '#5a6a7a', { rot: .02 });
    BT(t, 'FOGO BAIXO', T.fogo, 20.76, 540, 420, 118, '#bfe0ff', '#1f5fa8', { pul: [T.baixo] });
    BT(t, 'TAMPA!', T.tampa, 21.3, 540, 420, 130, '#ffffff', '#5a6a7a', { shake: 1 });
    BT(t, 'NÃO MEXE!', T.nao, 21.74, 540, 420, 138, RED, '#ffffff', { shake: 1, pul: [T.mexe] });
    BT(t, 'MINUTOS', T.minutos, 23.24, 680, 440, 100, '#ffffff', '#6e2a10', { maxW: 560 });
    BT(t, 'ATÉ A ÁGUA SECAR', T.agua3 - .1, 24.06, 540, 420, 90, '#ffffff', '#1f6f9c', { pul: [T.secar] });
    BT(t, 'DESLIGA', T.desliga, 24.86, 540, 420, 130, '#ffffff', '#3a3e44', { shake: 1 });
    BT(t, 'ABAFADO', T.abafado, 25.3, 540, 420, 126, '#ffffff', '#b9542c');
    BT(t, '+5 MIN', T.cinco, 26.2, 680, 440, 120, '#ffffff', '#2b6a1a', { maxW: 560, pul: [T.cinco] });
    BT(t, 'SOLTA COM O GARFO', T.solta, 27.42, 540, 420, 86, '#ffffff', '#5a6a7a', { pul: [T.garfo] });
    BT(t, 'GRÃO POR GRÃO!', T.grao, 29.0, 540, 420, 104, '#ffffff', '#2b6a1a', { pul: [T.grao2] });
  }
  function badge(x, y, s, n, pal, sub, rot = -.04) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    shadow(8, 14, 104, 104, .4);
    surf(ell(0, 0, 100, 100), -100, -100, 200, 200, pal, { hatch: false, specA: .55, lw: 1.2 });
    surf(ell(0, 0, 78, 78), -78, -78, 156, 156, ['#ffffff', '#fbf7f0', '#d9cfc0'], { hatch: false, spec: false, rim: false, lw: .7 });
    txt(n, 0, sub ? -10 : 4, n.length > 2 ? 64 : 92, { fill: INK, maxW: 140 });
    if (sub) txt(sub, 0, 48, 26, { fill: '#6e2a10', maxW: 130 });
    X.restore();
  }
  function hourglass(x, y, s, t) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(Math.sin(t * 2) * .06); X.scale(s, s);
    const u = cl((t - T.barulho) / 1.2);
    const gl = () => { X.moveTo(-58, -100); X.bezierCurveTo(-58, -40, -8, -16, -8, 0); X.bezierCurveTo(-8, 16, -58, 40, -58, 100); X.lineTo(58, 100); X.bezierCurveTo(58, 40, 8, 16, 8, 0); X.bezierCurveTo(8, -16, 58, -40, 58, -100); X.closePath(); };
    X.save(); X.beginPath(); gl(); X.clip(); X.fillStyle = 'rgba(220,240,250,.4)'; X.fillRect(-60, -100, 120, 200);
    X.fillStyle = '#e8c27a'; X.fillRect(-60, -100 + 20 + 70 * u, 120, 80 - 70 * u);
    X.beginPath(); X.moveTo(-58, 100); X.quadraticCurveTo(0, 100 - 30 - 50 * u, 58, 100); X.closePath(); X.fill();
    X.restore();
    for (let k = 0; k < 6; k++) { const v = (t * 3 + k / 6) % 1; X.fillStyle = '#c99a4a'; X.fillRect(-2, -4 + 80 * v, 4, 6); }
    X.beginPath(); gl(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.8)'; X.beginPath(); X.moveTo(-40, -84); X.bezierCurveTo(-40, -50, -14, -30, -14, -16); X.stroke();
    for (const yy of [-122, 100]) surf(rr(-80, yy, 160, 22, 8), -80, yy, 160, 22, WOOD, { hatch: false, specA: .5 });
    for (const xx of [-70, 70]) surf(rr(xx - 5, -100, 10, 200, 5), xx - 5, -100, 10, 200, WOOD, { hatch: false, spec: false, lw: .6 });
    X.restore();
  }
  function thermo(x, y, s, lvl) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(-.08); X.scale(s, s);
    shadow(6, 120, 50, 10, .3);
    surf(rr(-22, -120, 44, 200, 22), -22, -120, 44, 200, ['#ffffff', '#eef4fb', '#b8c8d8'], { hatch: false, specA: .6 });
    surf(rr(-8, 70 - 170 * lvl, 16, 170 * lvl + 10, 8), -8, 70 - 170 * lvl, 16, 170 * lvl + 10, REDP, { hatch: false, spec: false, rim: false, lw: .5 });
    surf(ell(0, 92, 32, 32), -32, 60, 64, 64, REDP, { hatch: false, specA: .7 });
    for (let k = 0; k < 6; k++) line([10, -100 + k * 28, 20, -100 + k * 28], 3, INK);
    X.restore();
    pill(x, y - 150, '100 °C', 34, REDP, '#ffffff', s);
  }
  function sealS(x, y, s, rot, c) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    const st = () => { for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, r = i % 2 ? 150 : 166; i ? X.lineTo(Math.cos(a) * r * 1.5, Math.sin(a) * r * .78) : X.moveTo(Math.cos(a) * r * 1.5, Math.sin(a) * r * .78); } X.closePath(); };
    X.fillStyle = 'rgba(40,20,10,.3)'; X.save(); X.translate(8, 12); X.beginPath(); st(); X.fill(); X.restore();
    surf(st, -250, -130, 500, 260, ['#fffdf4', '#f6ecd6', '#d9c7a2'], { hatch: false, specA: .5, lw: 1.2 });
    X.lineWidth = 9; X.strokeStyle = '#2fae6a'; X.beginPath(); X.ellipse(0, 0, 196, 98, 0, 0, TAU); X.stroke();
    txt('SOLTINHO', -30, 0, 78, { fill: INK, maxW: 300 });
    for (let k = 0; k < 6; k++) grain1(-150 + k * 50, 60 + (k % 2) * 8, .4 + k, 1.2);
    X.restore();
    if (c > 0) check(x + 170 * s, y - 10, .5 * s, c);
  }
  function glueIcon(x, y, s, u) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(.08); X.scale(s, s);
    shadow(6, 110, 70, 10, .3);
    const bd = () => { X.moveTo(-56, 100); X.lineTo(-56, -30); X.quadraticCurveTo(-56, -60, -24, -66); X.lineTo(24, -66); X.quadraticCurveTo(56, -60, 56, -30); X.lineTo(56, 100); X.closePath(); };
    surf(bd, -56, -66, 112, 166, ['#ffffff', '#f2f2f2', '#c4c4c4'], { specA: .7 });
    surf(poly([-20, -66, 20, -66, 8, -120, -8, -120]), -20, -120, 40, 54, ['#ffd27a', '#f08a2a', '#a8520e'], { hatch: false, lw: .8 });
    surf(rr(-48, -6, 96, 60, 8), -48, -6, 96, 60, ['#ffe0c8', '#f08a52', '#b9542c'], { hatch: false, spec: false, rim: false, lw: .6 });
    txt('COLA', 0, 25, 30, { fill: '#ffffff', sw: 5, stroke: '#6e2a10' });
    X.fillStyle = '#fffdf4'; X.beginPath(); X.moveTo(-6, -120); X.quadraticCurveTo(-12, -96, 0, -92); X.quadraticCurveTo(12, -96, 6, -120); X.fill();
    X.restore();
    if (u > 0) { X.save(); X.translate(x, y - 10); X.scale(s, s); const v = E.o(u); X.lineWidth = 30; X.strokeStyle = INK; X.beginPath(); X.arc(0, 0, 130, -Math.PI / 2, -Math.PI / 2 + TAU * v); X.stroke(); X.lineWidth = 20; X.strokeStyle = RED; X.stroke(); const d = cl(u * 2 - 1); if (d > 0) { const pts = [-92, -92, lerp(-92, 92, d), lerp(-92, 92, d)]; line(pts, 30, INK); line(pts, 20, RED); } X.restore(); }
  }
  function overlays(t) {
    // 2. amido saindo do arroz
    if (t > T.tira - .1 && t < 7.7) {
      const sx0 = SXw(ZB + 560), sy0 = SY(830);
      for (let k = 0; k < 34; k++) { const u = p(t, T.tira - .05 + k * .01, .42 + rnd(k) * .1); if (u <= 0 || u >= 1) continue; const [px, py] = arcP(E.io(u), sx0 + (rnd(k * 2) - .5) * 260, sy0 + (rnd(k * 3) - .5) * 40, 330 + (rnd(k * 5) - .5) * 120, 470 + (rnd(k * 7) - .5) * 60, 180); X.save(); X.globalAlpha = Math.sin(u * Math.PI) * .95 + .05; X.fillStyle = '#ffffff'; X.beginPath(); X.arc(px, py, 7 + rnd(k) * 5, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.5)'; X.stroke(); X.restore(); }
      const am = E.back(p(t, T.amido - .06, .35)) * (1 - E.i(p(t, 7.46, .18)));
      if (am > 0) { X.save(); X.translate(330, 470); X.rotate(-.06); X.scale(am * (1 + .1 * bump(t, T.gruda, .3)), am * (1 + .1 * bump(t, T.gruda, .3))); shadow(8, 14, 150, 110, .4);
        const st = () => { for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, r = i % 2 ? 128 : 142; i ? X.lineTo(Math.cos(a) * r * 1.25, Math.sin(a) * r * .8) : X.moveTo(Math.cos(a) * r * 1.25, Math.sin(a) * r * .8); } X.closePath(); };
        surf(st, -178, -114, 356, 228, ['#ffffff', '#f4f1ea', '#c9c2b4'], { hatch: false, specA: .5, lw: 1.2 });
        for (let k = 0; k < 18; k++) { X.fillStyle = 'rgba(180,170,150,.45)'; X.beginPath(); X.arc(-130 + rnd(k * 3.3) * 260, -70 + rnd(k * 1.1) * 140, 4 + rnd(k) * 4, 0, TAU); X.fill(); }
        txt('AMIDO', 0, 4, 76, { fill: INK, sw: 0, maxW: 280 }); X.restore();
        ring(t, 330, 470, T.amido, 100, 260, '#ffffff', .5); }
      const gl = E.back(p(t, T.gruda - .08, .35)) * (1 - E.i(p(t, 7.46, .18)));
      if (gl > 0) { glueIcon(770, 480, gl, p(t, T.gruda + .02, .3)); }
      if (am > 0 && t > T.gruda - .1) { X.save(); X.globalAlpha = E.o(p(t, T.gruda - .1, .25)) * (1 - E.i(p(t, 7.46, .18))); txt('=', 560, 476, 90, { fill: '#ffffff', sw: 14, stroke: INK }); X.restore(); }
    }
    // 4. ampulheta: barulho de areia
    { const a = E.back(p(t, T.barulho - .06, .35)) * (1 - E.i(p(t, 16.05, .2))); if (a > 0) { hourglass(250, 470, a, t); pill(640, 470, 'barulho de areia', 46, ['#fff1c8', '#e8c27a', '#a8742a'], INK, a * (1 + .12 * bump(t, T.areia - .02, .3)), -.03); } }
    // 5. contador de xícaras e termômetro
    { const a = E.back(p(t, T.duas - .3, .3)) * (1 - E.i(p(t, 17.92, .16))); if (a > 0) { const v = p(t, T.duas - .26, .26); const n = String(Math.min(2, Math.floor(v * 2.999))); badge(240, 440, a * (1 + .15 * bump(t, T.duas - .02, .3)), n, ['#d8f2ff', '#4fb0e0', '#1f6f9c'], 'xícaras'); } }
    { const a = E.back(p(t, T.fervendo - .06, .35)) * (1 - E.i(p(t, 18.78, .16))); if (a > 0) { thermo(250, 520, a, .3 + .65 * E.o(p(t, T.fervendo, .5))); for (let k = 0; k < 5; k++) { const u = (t * 1.2 + k / 5) % 1; X.save(); X.globalAlpha = a * Math.sin(u * Math.PI); X.strokeStyle = '#ffffff'; X.lineWidth = 3; X.beginPath(); X.arc(310 + (k % 2) * 30, 520 - 120 * u, 8 + 4 * k % 3, 0, TAU); X.stroke(); X.restore(); } } }
    // 6. timer 15 min
    { const a = E.back(p(t, T.uns - .08, .3)) * (1 - E.i(p(t, 23.24, .16))); if (a > 0) { const v = E.o(p(t, T.uns - .02, T.quinze - T.uns + .02)); badge(250, 440, a * (1 + .15 * bump(t, T.quinze - .02, .3)), String(Math.round(15 * v)), ['#ffd2b8', '#e2703e', '#8a3416'], 'min'); X.save(); X.translate(250, 440); const ang = -Math.PI / 2 + (t - T.uns) * 5; X.lineWidth = 6; X.strokeStyle = RED; X.lineCap = 'round'; X.beginPath(); X.arc(0, 0, 90 * a, -Math.PI / 2, ang); X.stroke(); X.restore(); } }
    // 7. relógio +5
    { const a = E.back(p(t, T.cinco - .06, .3)) * (1 - E.i(p(t, 26.18, .14))); if (a > 0) { const v = 1; badge(250, 440, a * (1 + .15 * bump(t, T.cinco - .02, .3)), '+' + Math.round(5 * v), ['#c6ec9e', '#5fae3c', '#2b6a1a'], 'min'); for (const d of [-1, 1]) { X.save(); X.translate(250 + d * 70 * a, 360); X.rotate(d * .4 + Math.sin(t * 30) * .08 * bump(t, T.cinco, .5)); surf(ell(0, 0, 30 * a, 20 * a), -30, -20, 60, 40, BRASS, { hatch: false, lw: .7 }); X.restore(); } } }
    // 8. selo SOLTINHO
    { const a = p(t, T.soltinho - .05, .2), o = p(t, 28.36, .14); if (a > 0 && o < 1) { const shv = t < T.soltinho + .45 ? Math.sin(t * 85) * 7 * (1 - p(t, T.soltinho, .45)) : 0; X.save(); X.globalAlpha = cl(a * 3) * (1 - o); sealS(500 + shv, 460, lerp(1.4, .95, E.o(a)) * (1 - .2 * o), -.05 + Math.sin(t * 3) * .02, p(t, T.soltinho + .1, .25)); X.restore(); ring(t, 540, 460, T.soltinho, 140, 340, '#ffffff', .5); } }
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d');
      DUR = ctx.b - ctx.a;
      for (let k = 0; k < 460; k++) G.push({ r: Math.sqrt(rnd(k * 1.37 + .5)), a: rnd(k * 2.71 + .2) * TAU, rot: rnd(k * 5.3 + .7) * Math.PI, L: .8 + .4 * rnd(k * 7.7 + .1), h: rnd(k * 3.9 + .4) });
      for (let k = 0; k < 16; k++) GB.push({ x: rnd(k * 4.3 + 1) * 2 - 1, y: -rnd(k * 2.1 + 3) * 1.1 + .15, ph: rnd(k * 9.1) });
      const R = i => Math.max(0, ctx.rel(i));
      Object.assign(T, {
        voce: R(0), arroz: R(2), errado: R(3), isso: R(7), empapa: R(10), primeiro: R(11), lava: R(12), arroz2: R(14), agua: R(17), clarinha: R(19),
        tira: R(21), amido: R(23), gruda: R(25), na: R(26), panela: R(27), um: R(28), fio: R(29), oleo: R(31), dois: R(33), dentes: R(34), alho: R(36),
        picados: R(37), doura: R(38), alho2: R(40), coloca: R(42), xicara: R(44), arroz3: R(46), refoga: R(47), branq: R(51), barulho: R(54), areia: R(56),
        agora: R(57), segredo: R(59), duas: R(60), xicaras: R(61), agua2: R(63), fervendo: R(64), colher: R(67), cha: R(69), sal: R(71), fogo: R(72), baixo: R(73),
        tampa: R(74), nao: R(76), mexe: R(77), uns: R(78), quinze: R(79), minutos: R(80), agua3: R(83), secar: R(84), desliga: R(85), abafado: R(88), mais: R(89),
        cinco: R(90), solta: R(92), garfo: R(95), soltinho: R(97), grao: R(98), grao2: R(100), entra: R(101), grupo: R(103), receitas: R(105), whats: R(107),
        link: R(109), bio: R(112), e: R(113), produtos: R(115), cozinha: R(117), que2: R(118), bio2: R(124)
      });
      KEYS.push(
        [0, .01, ZA + 540, 930, 1.16],
        [.01, .32, ZA + 540, 928, 1.03],
        [.32, 2.15, ZA + 540, 925, 1.06],
        [2.15, 2.45, ZA + 540, 935, 1.08],
        [2.45, 2.95, ZA + 540, 935, 1.07],
        [2.95, 3.25, ZB + 540, 900, 1.0],
        [3.25, 5.2, ZB + 560, 890, 1.06],
        [5.2, 6.1, ZB + 560, 900, 1.13],
        [6.1, 7.45, ZB + 540, 880, 1.05],
        [7.45, 7.75, ZC + 540, 960, 1.0],
        [7.75, 8.35, ZC + 520, 950, 1.03],
        [8.35, 8.7, ZC + 420, 860, 1.4],
        [8.7, 9.15, ZC + 410, 858, 1.44],
        [9.15, 9.45, ZC + 170, 880, 1.25],
        [9.45, 10.7, ZC + 180, 882, 1.3],
        [10.7, 11.0, ZC + 370, 870, 1.62],
        [11.0, 11.75, ZC + 370, 868, 1.66],
        [11.75, 12.1, ZC + 430, 850, 1.32],
        [12.1, 13.2, ZC + 430, 846, 1.36],
        [13.2, 13.5, ZC + 365, 880, 1.78],
        [13.5, 15.1, ZC + 365, 885, 1.84],
        [15.1, 15.5, ZC + 375, 880, 1.6],
        [15.5, 16.05, ZC + 375, 878, 1.64],
        [16.05, 16.45, ZC + 580, 860, 1.1],
        [16.45, 17.9, ZC + 560, 850, 1.15],
        [17.9, 18.3, ZC + 420, 870, 1.42],
        [18.3, 19.85, ZC + 440, 862, 1.4],
        [19.85, 20.2, ZC + 330, 1030, 1.6],
        [20.2, 20.7, ZC + 330, 1025, 1.66],
        [20.7, 21.0, ZC + 390, 860, 1.32],
        [21.0, 22.0, ZC + 410, 858, 1.36],
        [22.0, 23.1, ZC + 400, 868, 1.3],
        [23.1, 23.5, ZC + 365, 880, 1.76],
        [23.5, 24.05, ZC + 365, 882, 1.82],
        [24.05, 24.3, ZC + 300, 1010, 1.5],
        [24.3, 24.75, ZC + 305, 1005, 1.55],
        [24.78, 25.1, ZC + 440, 960, 1.08],
        [25.1, 26.3, ZC + 420, 930, 1.15],
        [26.3, 26.6, ZC + 365, 885, 1.72],
        [26.6, 29.0, ZC + 365, 885, 1.86],
        [29.1, 29.11, ZI + 540, 960, 1.0],
        [29.3, T.e - .2, ZI + 540, 955, 1.05],
        [T.e - .2, T.e + .25, ZI + 540, 960, 1.0],
        [T.e + .25, DUR, ZI + 540, 958, 1.03]
      );
      PUN.push([T.arroz, .03], [T.errado, .06], [T.empapa + .1, .07], [T.primeiro, .03], [T.clarinha, .04], [T.amido, .03], [T.gruda, .05], [T.na + .18, .05], [T.fio, .02], [T.dois, .02], [T.dentes, .02],
        [T.doura, .04], [T.xicara, .02], [T.branq, .04], [T.segredo, .04], [T.duas, .03], [T.fervendo, .04], [T.sal, .03], [T.baixo, .03], [T.tampa, .05], [T.nao, .06], [T.quinze, .03], [T.secar, .03],
        [T.desliga, .04], [T.abafado + .2, .03], [T.cinco, .03], [T.solta, .04], [T.soltinho, .06], [T.grao2, .03], [T.bio, .03], [T.produtos, .03], [T.bio2, .03]);
      SHK.push([0, 12, .4], [T.errado, 10, .35], [T.empapa + .1, 14, .45], [T.gruda, 8, .3], [T.na + .18, 9, .3], [T.tampa, 8, .25], [T.nao, 12, .4], [T.soltinho, 8, .3]);
      const S = [
        [.04, 'impact', .9], [.04, 'shot', 1.6], [.05, 'thud', 1], [.08, 'whoosh', .5], [T.arroz, 'pop', 2.2], [T.arroz, 'pop2', 1.1], [T.errado, 'stamp', 4], [T.errado + .02, 'error', 4], [T.isso, 'swish', 2.5],
        [T.empapa - .02, 'drop', 3.5], [T.empapa + .1, 'stamp', 2.8], [T.empapa + .12, 'error', 4],
        [2.95, 'whoosh', .2], [T.primeiro, 'pop', .18], [T.lava - .05, 'click', .2], [T.lava + .05, 'swish', .14], [T.arroz2, 'drop', .12], [T.agua, 'pop2', .12], [T.clarinha, 'shimmer', .24], [T.clarinha + .1, 'ding', .18],
        [T.tira, 'swish', .12], [T.amido, 'pop', .18], [T.gruda, 'stamp', .28], [T.gruda + .02, 'error', .12],
        [7.45, 'whoosh', .2], [T.na + .18, 'thud', .3], [T.panela + .08, 'click', .22], [T.panela + .25, 'whoosh', .12], [8.35, 'zoomin', .12], [T.um, 'pop', .14], [T.fio, 'drop', .12], [T.oleo, 'shimmer', .14],
        [9.15, 'whoosh', .14], [T.dois, 'pop', .18], [T.dentes, 'pop2', .16], [T.alho, 'ding', .14], [T.picados, 'cut', .2], [T.picados + .15, 'cut', .18], [T.picados + .3, 'cut', .18], [T.picados + .45, 'cut', .16], [10.62, 'swish', .12],
        [T.doura - .04, 'zap', .1], [T.doura, 'shimmer', .22], [T.coloca, 'pop', .16], [T.xicara, 'swish', .14], [T.xicara + .2, 'drop', .1], [T.arroz3, 'tick', .1],
        [13.2, 'zoomin', .12], [T.refoga, 'swish', .14], [T.refoga + .5, 'swish', .1], [T.branq, 'shimmer', .22], [T.barulho, 'zap', .08], [T.areia, 'swish', .12],
        [16.05, 'whoosh', .18], [T.segredo - .1, 'riser', .12], [T.segredo, 'ding', .22], [T.duas, 'pop', .18], [T.duas + .1, 'swish', .14], [T.xicaras, 'pop2', .14], [T.fervendo, 'zap', .1], [T.fervendo + .05, 'ding', .14],
        [T.colher, 'pop', .16], [T.sal, 'shimmer', .2],
        [19.85, 'whoosh', .16], [T.fogo, 'spin', .18], [T.baixo, 'click', .22], [20.7, 'whoosh', .14], [T.tampa, 'click', .28], [T.tampa + .03, 'thud', .2], [T.nao - .15, 'swish', .12], [T.nao, 'stamp', .32], [T.mexe, 'error', .14],
        [T.uns, 'tick', .1], [T.quinze, 'ding', .2], [T.minutos, 'tick', .1], [23.1, 'zoomin', .12], [T.secar, 'shimmer', .16],
        [24.05, 'whoosh', .16], [T.desliga, 'click', .24], [T.desliga + .12, 'swish', .1], [T.abafado - .12, 'whoosh', .16], [T.abafado + .2, 'thud', .16], [T.mais, 'pop', .16], [T.cinco, 'ding', .2],
        [26.3, 'zoomin', .12], [T.solta - .1, 'whoosh', .2], [T.solta + .05, 'shimmer', .2], [T.garfo, 'swish', .14], [27.5, 'swish', .12], [27.95, 'swish', .12], [T.soltinho, 'stamp', .28], [T.soltinho + .12, 'ding', .22],
        [T.grao, 'shimmer', .16], [T.grao2, 'pop2', .16],
        [29.08, 'whoosh', .2], [T.entra, 'pop', .2], [T.grupo - .05, 'notif', .24], [T.receitas, 'pop2', .16], [T.whats, 'click', .24], [T.link, 'pop', .2], [T.bio, 'ding', .24],
        [T.e - .14, 'whoosh', .18], [T.produtos, 'pop', .2], [T.produtos + .12, 'pop2', .14], [T.produtos + .24, 'pop2', .14], [T.cozinha, 'pop', .18], [T.bio2, 'ding', .22]
      ];
      for (let k = 0; k < 13; k += 2) S.push([T.que2 + k / 13 * (T.bio2 - T.que2 - .1), 'key', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v * (['impact', 'stamp', 'thud', 'shatter', 'snap', 'boom'].includes(n) ? .5 : .63)));
    },
    seek(t) {
      TT = t;
      const [cx, cy, z, sx, sy] = cam(t); CZ = z; CY = cy; CX = cx;
      KY = .4 + .22 * cl((z - 1.15) / .6);
      LW = 4.2 / z * Math.min(z, 1.2);
      V = { x0: cx - 560 / z, x1: cx + 560 / z, y0: cy - 980 / z, y1: cy + 980 / z };
      const W = () => X.setTransform(z, 0, 0, z, 540 - cx * z + sx, 960 - cy * z + sy);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#e2a92e'; X.fillRect(0, 0, 1080, 1920);
      W();
      wall(Math.max(V.x0, ZA - 3000), V.y0, Math.min(V.x1, ZI - 30), V.y1, t);
      ctaWall(Math.max(V.x0, ZI - 30), V.y0, V.x1, V.y1, t);
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(-60, 304, 1200, 1700); X.clip(); W();
      counter(ZA - 3000, ZI - 30);
      cabinets(ZA - 3000, ZI - 30, t);
      if (vis(ZI - 60, 300, ZI + 20, 1920)) surf(rr(ZI - 60, V.y0 - 20, 40, V.y1 - V.y0 + 40, 4), ZI - 60, V.y0, 40, V.y1 - V.y0, WOOD, { hatch: false, spec: false });
      hookScene(t); sinkScene(t); stoveScene(t); ctaF(t);
      X.restore();
      X.setTransform(1, 0, 0, 1, 0, 0);
      for (let k = 0; k < 18; k++) { const u = (t * .06 + rnd(k * 9.3)) % 1, y = 1500 - u * 1140; X.fillStyle = `rgba(255,236,190,${.5 * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(80 + rnd(k * 2.7) * 920 + Math.sin(t * .8 + k) * 20, y, 2 + rnd(k) * 3, 0, TAU); X.fill(); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(90,40,10,0)'); vg.addColorStop(1, 'rgba(90,40,10,.3)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      for (const tf of [T.errado, T.empapa + .1, T.gruda, T.tampa, T.nao, T.soltinho]) { const fl = 1 - p(t, tf, .18); if (t > tf && fl > 0) { X.fillStyle = `rgba(255,255,255,${.2 * fl})`; X.fillRect(0, 0, 1080, 1920); } }
      X.save(); X.beginPath(); X.rect(0, 312, 1080, 1700); X.clip();
      hookText(t); labelsText(t); overlays(t);
      X.restore();
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
