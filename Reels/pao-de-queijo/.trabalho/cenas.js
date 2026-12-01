// Pão de queijo de liquidificador — Animação Premium (Canvas 2D, um mundo só: uma cozinha; câmera que anda). Tudo função de t.
const FILME = (() => {
  const INK = '#1E1612', TAU = Math.PI * 2, RED = '#E53935';
  let X, T = {}, LW = 4, DUR = 31, V = { x0: 0, y0: 0, x1: 1080, y1: 1920 };
  // paletas [claro, médio, escuro]
  const WOOD = ['#e8aa6c', '#b9763c', '#7a4620'], WOODL = ['#f3c58e', '#d39a5c', '#9a6430'];
  const STEEL = ['#fbfcfd', '#bfc6ce', '#6f7882'], DARK = ['#6a6e76', '#33363c', '#141518'];
  const REDP = ['#ff8a80', '#E53935', '#9e1c19'], GOLD = ['#fff1a8', '#f2c33d', '#b07d12'];
  const CREAM = ['#fffdf6', '#fbf0d8', '#e6d0a6'], CER = ['#ffffff', '#dcecf5', '#93b9cf'];
  const KRAFT = ['#f0cf98', '#cf9f62', '#946530'], GREEN = ['#9be3a8', '#2fae5a', '#16743a'];
  const COPPER = ['#ffd6ae', '#dc8a4e', '#8a4520'], CORK = ['#e9c08a', '#cf9f62', '#a9773e'];
  const PAO0 = ['#fff3d2', '#f2d9a0', '#cfa865'], PAO1 = ['#ffe08a', '#e8a23a', '#a5601a'];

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

  // ---------- acabamento ----------
  function surf(path, x, y, w, h, c, o = {}) {
    X.save();
    if (o.alpha !== undefined) X.globalAlpha *= o.alpha;
    X.beginPath(); path();
    const g = X.createLinearGradient(x, y, x + w * .55, y + h);
    g.addColorStop(0, c[0]); g.addColorStop(.5, c[1]); g.addColorStop(1, c[2]);
    X.fillStyle = g; X.fill();
    X.save(); X.clip();
    if (o.hatch !== false && w > 30 && h > 20) {                 // hachura fina só do lado da sombra
      X.save(); X.beginPath(); X.rect(x + w * .62, y, w * .5, h * 1.05); X.rect(x, y + h * .76, w, h * .3); X.clip();
      X.strokeStyle = 'rgba(30,22,18,.13)'; X.lineWidth = 1.6; X.beginPath();
      for (let k = -h; k < w + h; k += 9) { X.moveTo(x + k, y + h); X.lineTo(x + k + h * .7, y); }
      X.stroke(); X.restore();
    }
    if (o.rim !== false) {                                         // luz de borda quente (lado oposto à luz)
      const d = Math.max(3, Math.min(w, h) * .07);
      X.save(); X.translate(-d, -d); X.beginPath(); path(); X.lineWidth = d * 1.8; X.strokeStyle = o.rimC || 'rgba(255,196,120,.55)'; X.stroke(); X.restore();
    }
    if (o.spec !== false) {                                        // brilho especular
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
  function inkLine(pts, w, col, a = 1) { line(pts, w + LW * 1.6, INK, a); line(pts, w, col, a); }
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
      const u = (t * .55 + k / n) % 1; X.save(); X.globalAlpha *= a * Math.sin(u * Math.PI); X.strokeStyle = '#ffffff'; X.lineWidth = 9 - 4 * u; X.lineCap = 'round'; X.beginPath();
      for (let s = 0; s < 10; s++) { const yy = y - u * h - s * h * .06; X.lineTo(x + (k - (n - 1) / 2) * spread + Math.sin(yy * .05 + t * 2.4 + k) * 10, yy); }
      X.stroke(); X.restore();
    }
  }
  function snowflake(x, y, s, a) { X.save(); X.globalAlpha *= a; X.translate(x, y); X.strokeStyle = '#ffffff'; X.lineWidth = 3; X.lineCap = 'round'; for (let k = 0; k < 3; k++) { X.rotate(Math.PI / 3); X.beginPath(); X.moveTo(-s, 0); X.lineTo(s, 0); X.moveTo(s * .6, 0); X.lineTo(s * .85, -s * .2); X.moveTo(s * .6, 0); X.lineTo(s * .85, s * .2); X.moveTo(-s * .6, 0); X.lineTo(-s * .85, -s * .2); X.moveTo(-s * .6, 0); X.lineTo(-s * .85, s * .2); X.stroke(); } X.restore(); }

  // ---------- pão de queijo ----------
  const paoPath = (x, y, r) => () => { const n = 40; for (let i = 0; i <= n; i++) { const a = i / n * TAU, rb = r * (1 + .035 * Math.sin(a * 7 + 1.3) + .02 * Math.sin(a * 13)); const px = x + Math.cos(a) * rb, py = y + Math.sin(a) * rb * .86; i ? X.lineTo(px, py) : X.moveTo(px, py); } X.closePath(); };
  function pao(x, y, r, gold, o = {}) {
    const c = mixP(PAO0, PAO1, gold), path = paoPath(x, y, r);
    if (!o.noShadow) shadow(x, y + r * .84, r * 1.05, r * .16, .35);
    surf(path, x - r, y - r * .86, r * 2, r * 1.72, c, { specA: .5, lw: o.lw || 1 });
    X.save(); X.beginPath(); path(); X.clip();
    for (let k = 0; k < 14; k++) { const a = rnd(k * 3.3 + (o.seed || 0)) * TAU, d = rnd(k * 5.1 + (o.seed || 0)) * .8 * r; X.fillStyle = `rgba(${gold > .5 ? '150,80,20' : '190,150,90'},.28)`; X.beginPath(); X.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d * .86, r * .06, r * .04, a, 0, TAU); X.fill(); X.fillStyle = 'rgba(255,250,220,.45)'; X.beginPath(); X.ellipse(x + Math.cos(a) * d - r * .02, y + Math.sin(a) * d * .86 - r * .02, r * .03, r * .02, a, 0, TAU); X.fill(); }
    X.restore();
    if (o.cracks) { X.save(); X.globalAlpha *= o.cracks; X.lineWidth = LW * .8; X.strokeStyle = INK; X.lineCap = 'round'; X.lineJoin = 'round';
      [[-.55, -.35], [.2, -.55], [.45, .1]].forEach(([dx, dy], k) => { X.beginPath(); X.moveTo(x + dx * r, y + dy * r); for (let s = 1; s < 5; s++) X.lineTo(x + (dx + s * .07) * r, y + (dy + (s % 2 ? .06 : -.03) + s * .02) * r); X.stroke(); });
      X.restore(); }
  }
  function miolo(cx, cy, rx, ry) {                               // face cortada: miolo cremoso com alvéolos
    surf(ell(cx, cy, rx, ry), cx - rx, cy - ry, rx * 2, ry * 2, ['#fffbe8', '#fff0c4', '#f0cf86'], { hatch: false, specA: .7, lw: .8 });
    X.save(); X.beginPath(); X.ellipse(cx, cy, rx, ry, 0, 0, TAU); X.clip();
    for (let k = 0; k < 16; k++) { const a = rnd(k * 2.7) * TAU, d = Math.sqrt(rnd(k * 9.1)) * .8; X.fillStyle = 'rgba(214,168,80,.45)'; X.beginPath(); X.ellipse(cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry, 4 + rnd(k) * 6, 3 + rnd(k * 2) * 5, 0, 0, TAU); X.fill(); }
    X.restore();
  }

  // ---------- câmera ----------
  const KEYS = [], SHK = [], PUN = [];
  function cam(t) {
    let c = [540, 985, 1.3];
    for (const k of KEYS) { const u = E.io(p(t, k[0], k[1] - k[0])); if (t >= k[0]) c = [lerp(c[0], k[2], u), lerp(c[1], k[3], u), lerp(c[2], k[4], u)]; }
    let z = c[2] * (1 + .006 * Math.sin(t * .9));
    for (const [t0, a] of PUN) z *= 1 + a * bump(t, t0, .28);
    let sx = Math.sin(t * .7) * 5, sy = Math.cos(t * .55) * 4;
    for (const [t0, a, d] of SHK) { const u = p(t, t0, d); if (u > 0 && u < 1) { sx += Math.sin(t * 83) * a * (1 - u); sy += Math.cos(t * 71) * a * (1 - u); } }
    return [c[0], c[1], z, sx, sy];
  }

  // ---------- cenário (mundo) ----------
  function tiles(x0, y0, x1, y1, t) {
    const g = X.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#e3f1f6'); g.addColorStop(1, '#c8dfe9');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    const tw = 112, th = 56;
    X.beginPath(); X.strokeStyle = 'rgba(110,145,160,.42)'; X.lineWidth = 3;
    for (let y = Math.floor(y0 / th) * th; y < y1; y += th) { X.moveTo(x0, y); X.lineTo(x1, y); const off = (Math.round(y / th) % 2) * tw / 2; for (let x = Math.floor(x0 / tw) * tw + off - tw; x < x1; x += tw) { if (x < x0) continue; X.moveTo(x, y); X.lineTo(x, y + th); } }
    X.stroke();
    X.beginPath(); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 3;
    for (let y = Math.floor(y0 / th) * th; y < y1; y += th) { const off = (Math.round(y / th) % 2) * tw / 2; for (let x = Math.floor(x0 / tw) * tw + off - tw; x < x1; x += tw) { if (x < x0) continue; X.moveTo(x + 10, y + 8); X.lineTo(x + tw * .45, y + 8); } }
    X.stroke();
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip(); X.strokeStyle = 'rgba(60,100,120,.08)'; X.lineWidth = 1.5; X.beginPath();
    for (let y = Math.floor(y0 / th) * th; y < y1; y += th) for (let k = 0; k < 4; k++) { X.moveTo(x0, y + 34 + k * 6); X.lineTo(x1, y + 34 + k * 6); }
    X.stroke(); X.restore();
  }
  function redWall(x0, y0, x1, y1, t) {
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#f2564f'); g.addColorStop(.5, RED); g.addColorStop(1, '#b8221f');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    X.fillStyle = 'rgba(120,10,10,.16)'; const s = 90;
    for (let y = Math.floor(y0 / s) * s; y < y1 + s; y += s) for (let x = Math.floor(x0 / s) * s; x < x1 + s; x += s) { X.beginPath(); X.moveTo(x, y - 30); X.lineTo(x + 30, y); X.lineTo(x, y + 30); X.lineTo(x - 30, y); X.closePath(); X.fill(); }
    X.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) { const sh = .5 + .5 * Math.sin(t * 1.3 + k * 2); X.fillStyle = `rgba(255,190,160,${.06 + .04 * sh})`; X.beginPath(); X.moveTo(2400 + k * 160, 900); X.lineTo(2520 + k * 160, 900); X.lineTo(3300 + k * 120, 2400); X.lineTo(3060 + k * 120, 2400); X.closePath(); X.fill(); }
    X.restore();
  }
  function windowA(t) {
    if (!vis(40, 240, 400, 540)) return;
    surf(rr(50, 250, 330, 270, 16), 50, 250, 330, 270, ['#ffffff', '#eef2f4', '#b9c3c9'], { spec: false });
    X.save(); X.beginPath(); X.roundRect(70, 270, 290, 230, 8); X.clip();
    const sk = X.createLinearGradient(0, 270, 0, 500); sk.addColorStop(0, '#9fd6f7'); sk.addColorStop(1, '#e9f7ff'); X.fillStyle = sk; X.fillRect(70, 270, 290, 230);
    glow(120, 310, 170, '255,246,190', .95);
    [[300, 470, 70, '#7cc47a'], [200, 495, 60, '#5aa860'], [110, 480, 50, '#4b9450']].forEach(([x, y, r, c]) => { X.fillStyle = c; X.beginPath(); X.arc(x + Math.sin(t * .8 + x) * 3, y, r, 0, TAU); X.fill(); });
    X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 7; X.beginPath(); X.moveTo(95, 430); X.quadraticCurveTo(105, 330, 170, 295); X.stroke();
    X.restore();
    surf(rr(207, 270, 14, 230, 5), 207, 270, 14, 230, ['#ffffff', '#e8edf0', '#b9c3c9'], { hatch: false, spec: false, lw: .7 });
    surf(rr(40, 512, 350, 22, 8), 40, 512, 350, 22, WOOD, { hatch: false, spec: false });
  }
  function beams(t, x, y, a) {
    X.save(); X.globalCompositeOperation = 'lighter';
    [[0, 1], [1, .75], [2, .6]].forEach(([k, m]) => { const sh = .5 + .5 * Math.sin(t * 1.1 + k * 2); X.fillStyle = `rgba(255,224,150,${(.06 + .03 * sh) * m * a})`; X.beginPath(); X.moveTo(x + k * 80, y); X.lineTo(x + 60 + k * 80, y); X.lineTo(x + 760 + k * 100, y + 920); X.lineTo(x + 540 + k * 100, y + 920); X.closePath(); X.fill(); });
    X.restore();
  }
  function woodSlab(y, h) {
    const x0 = Math.max(-1200, V.x0 - 10), x1 = Math.min(2300, V.x1 + 10); if (x1 <= x0 || !vis(x0, y, x1, y + h)) return;
    surf(rr(x0 - 20, y, x1 - x0 + 40, h, 6), x0, y, x1 - x0, h, WOOD, { spec: false, hatch: false });
    X.save(); X.strokeStyle = 'rgba(90,48,18,.35)'; X.lineWidth = 2; for (let k = 0; k < 3; k++) { X.beginPath(); for (let x = x0; x <= x1; x += 30) X.lineTo(x, y + 14 + k * 15 + Math.sin(x * .013 + k * 2) * 4); X.stroke(); } X.restore();
    line([x0, y + 4, x1, y + 4], 4, 'rgba(255,230,190,.8)');
    X.fillStyle = 'rgba(40,20,8,.28)'; X.fillRect(x0, y + h, x1 - x0, 16);
  }
  function stoneSlab(y, h) {
    const x0 = Math.max(-1200, V.x0 - 10), x1 = Math.min(2300, V.x1 + 10); if (x1 <= x0 || !vis(x0, y, x1, y + h)) return;
    surf(rr(x0 - 20, y, x1 - x0 + 40, h, 6), x0, y, x1 - x0, h, ['#fdfcfa', '#e7e2d9', '#b8b0a2'], { spec: false, hatch: false });
    X.save(); X.strokeStyle = 'rgba(140,130,120,.35)'; X.lineWidth = 2; for (let k = 0; k < 4; k++) { X.beginPath(); for (let x = x0; x <= x1; x += 40) X.lineTo(x, y + 10 + k * 12 + Math.sin(x * .02 + k * 3) * 6); X.stroke(); } X.restore();
    line([x0, y + 4, x1, y + 4], 4, 'rgba(255,255,255,.95)');
    X.fillStyle = 'rgba(40,20,8,.28)'; X.fillRect(x0, y + h, x1 - x0, 16);
  }
  function cabinets(y0, y1, skip) {
    const x0 = Math.max(-1200, V.x0 - 10), x1 = Math.min(2300, V.x1 + 10); if (x1 <= x0 || !vis(x0, y0, x1, y1)) return;
    const g = X.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#c98a50'); g.addColorStop(1, '#8a5428'); X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    const dw = 330;
    for (let x = Math.floor((x0 + 1200) / dw) * dw - 1200; x < x1; x += dw) {
      if (skip && x + dw > skip[0] && x < skip[1]) continue;
      surf(rr(x + 14, y0 + 16, dw - 28, y1 - y0 - 32, 14), x + 14, y0 + 16, dw - 28, y1 - y0 - 32, WOODL, { spec: false, specA: .2 });
      X.save(); X.lineWidth = 3; X.strokeStyle = 'rgba(110,60,22,.5)'; X.beginPath(); X.roundRect(x + 44, y0 + 46, dw - 88, y1 - y0 - 92, 10); X.stroke(); X.restore();
      surf(rr(x + dw / 2 - 40, y0 + 40, 80, 16, 8), x + dw / 2 - 40, y0 + 40, 80, 16, STEEL, { hatch: false, lw: .7, specA: .9 });
    }
  }
  function floor(y) {
    if (!vis(V.x0, y, V.x1, V.y1)) return;
    const g = X.createLinearGradient(0, y, 0, y + 900); g.addColorStop(0, '#a8693a'); g.addColorStop(1, '#5c3418');
    X.fillStyle = g; X.fillRect(V.x0 - 10, y, V.x1 - V.x0 + 20, Math.max(10, V.y1 - y + 10));
    X.strokeStyle = 'rgba(60,30,10,.45)'; X.lineWidth = 3; let yy = y; for (let k = 0; k < 10; k++) { yy += 44 + k * 10; X.beginPath(); X.moveTo(V.x0, yy); X.lineTo(V.x1, yy); X.stroke(); }
  }
  function shelfB(t) {
    if (!vis(1140, 180, 2160, 400)) return;
    shadow(1650, 382, 520, 14, .25);
    surf(rr(1150, 352, 1000, 24, 8), 1150, 352, 1000, 24, WOOD, { spec: false, hatch: false });
    [1220, 2080].forEach(x => surf(poly([x - 8, 376, x + 8, 376, x + 8, 430, x - 8, 400]), x - 8, 376, 16, 54, STEEL, { hatch: false, spec: false, lw: .7 }));
    // potes de vidro
    [[1200, 120, '#f8f4ea', 'FARINHA'], [1340, 100, '#f3c34a', 'MILHO']].forEach(([x, w, c, l], k) => {
      surf(rr(x, 352 - 150 + k * 20, w, 150 - k * 20, 16), x, 202, w, 150, [mix(c, '#ffffff', .4), c, mix(c, '#7a6a50', .4)], { hatch: false, lw: .8 });
      surf(rr(x - 4, 352 - 168 + k * 20, w + 8, 22, 8), x - 4, 184, w + 8, 22, WOOD, { hatch: false, spec: false, lw: .7 });
      X.save(); X.globalAlpha = .6; line([x + 16, 352 - 130 + k * 20, x + 16, 330], 6, '#ffffff'); X.restore();
      surf(rr(x + 14, 270 + k * 10, w - 28, 34, 6), x + 14, 270, w - 28, 34, CREAM, { hatch: false, spec: false, rim: false, lw: .5 });
      txt(l, x + w / 2, 288 + k * 10, 16, { maxW: w - 34 });
    });
    // planta
    const sw = Math.sin(t * 1.2) * .04;
    [[-.8, 120, '#4f9e57'], [-.35, 150, '#62b46a'], [.1, 160, '#4f9e57'], [.55, 130, '#73c27a'], [.95, 100, '#62b46a']].forEach(([a, L, c], i) => {
      X.save(); X.translate(2060, 290); X.rotate(a + sw * (i % 2 ? 1 : -1));
      surf(() => { X.moveTo(0, 0); X.quadraticCurveTo(-28, -L * .5, 0, -L); X.quadraticCurveTo(28, -L * .5, 0, 0); }, -28, -L, 56, L, [c, c, '#2e6b37'], { hatch: false, lw: .7 });
      line([0, -6, 0, -L + 10], 3, 'rgba(225,255,210,.7)'); X.restore();
    });
    surf(poly([2015, 280, 2105, 280, 2095, 352, 2025, 352]), 2015, 280, 90, 72, ['#ffb48a', '#e5784a', '#a94c25']);
  }
  function corkA(t) {
    if (!vis(40, 500, 420, 1020)) return;
    shadow(235, 1010, 190, 12, .2);
    surf(rr(50, 515, 370, 490, 16), 50, 515, 370, 490, WOOD, { spec: false });
    X.save(); X.beginPath(); X.roundRect(68, 533, 334, 454, 8); X.clip();
    const cg = X.createLinearGradient(68, 533, 300, 987); cg.addColorStop(0, CORK[0]); cg.addColorStop(1, CORK[2]); X.fillStyle = cg; X.fillRect(68, 533, 334, 454);
    for (let i = 0; i < 260; i++) { X.fillStyle = `rgba(${rnd(i) > .5 ? '120,80,40' : '255,235,190'},.35)`; X.fillRect(68 + rnd(i * 3.1) * 334, 533 + rnd(i * 7.7) * 454, 2.5, 2.5); }
    X.restore(); X.lineWidth = LW * .8; X.strokeStyle = INK; X.beginPath(); X.roundRect(68, 533, 334, 454, 8); X.stroke();
  }
  function postit(x, y, s, col, rot, sc = 1) {
    if (sc <= 0) return;
    X.save(); X.translate(x + s / 2, y + s / 2); X.rotate(rot); X.scale(sc, sc); X.translate(-s / 2, -s / 2);
    X.fillStyle = 'rgba(40,25,10,.25)'; X.fillRect(5, 7, s, s);
    surf(() => { X.moveTo(0, 0); X.lineTo(s, 0); X.lineTo(s, s - 14); X.lineTo(s - 14, s); X.lineTo(0, s); X.closePath(); }, 0, 0, s, s, ['#ffffff', col, col], { hatch: false, rim: false, lw: .6 });
    X.fillStyle = 'rgba(0,0,0,.15)'; X.beginPath(); X.moveTo(s, s - 14); X.lineTo(s - 14, s - 14); X.lineTo(s - 14, s); X.closePath(); X.fill();
    surf(ell(s / 2, 6, 7, 7), s / 2 - 7, -1, 14, 14, REDP, { hatch: false, lw: .6 });
    X.restore();
  }
  function mug(x, y, t) {
    if (!vis(x - 60, y - 200, x + 80, y + 10)) return;
    shadow(x, y + 2, 60, 9, .3);
    X.lineWidth = LW; X.strokeStyle = INK; surf(() => X.ellipse(x + 46, y - 46, 20, 24, 0, -1.4, 1.4), x + 26, y - 70, 40, 48, ['#ffd1c8', '#e0453a', '#8e1d16'], { line: false, hatch: false, spec: false, rim: false });
    X.beginPath(); X.ellipse(x + 44, y - 46, 22, 26, 0, -1.3, 1.3); X.lineWidth = LW * 3; X.stroke(); X.lineWidth = LW * 1.4; X.strokeStyle = '#e0453a'; X.stroke();
    surf(rr(x - 46, y - 96, 92, 96, 16), x - 46, y - 96, 92, 96, REDP);
    surf(ell(x, y - 94, 44, 10), x - 44, y - 104, 88, 20, ['#a8692e', '#6e3c14', '#3a1d08'], { hatch: false, rim: false, lw: .7 });
    steam(x, y - 110, 110, t, 3, .5, 20);
  }

  // ---------- 1. gancho: pacote congelado ----------
  function bag(t) {
    const t0 = 0, land = p(t, t0, .32), out = p(t, T.congelado + .55, .5);
    if (out >= 1) return;
    const x = 540 + 760 * (1 - E.o(land)) - 1300 * E.i(out), y = 1180 - 120 * Math.sin(out * Math.PI);
    const sq = bump(t, t0 + .3, .25), shiv = (t > T.congelado - .05 && t < T.congelado + .5) ? Math.sin(t * 90) * 4 : Math.sin(t * 40) * 1.2;
    shadow(x, 1182, 210 * (1 - .5 * out), 22, .32 * (1 - out));
    X.save(); X.translate(x + shiv, y); X.rotate(-1.8 * E.i(out) - .25 * (1 - E.o(land)) + Math.sin(t * 2) * .01); X.scale(1 + sq * .1 - out * .3, 1 - sq * .12 - out * .3);
    const W = 190, H = 400;
    const body = () => { X.moveTo(-W + 12, -H + 40); X.lineTo(W - 12, -H + 40); X.quadraticCurveTo(W + 18, -H * .5, W - 4, -20); X.quadraticCurveTo(W - 8, 0, W - 40, 0); X.lineTo(-W + 40, 0); X.quadraticCurveTo(-W + 8, 0, -W + 4, -20); X.quadraticCurveTo(-W - 18, -H * .5, -W + 12, -H + 40); X.closePath(); };
    surf(body, -W, -H, W * 2, H, ['#f6fcff', '#cfe6f6', '#8fb9d6'], { specA: .8 });
    // bolinhas congeladas no visor
    X.save(); X.beginPath(); X.roundRect(-140, -200, 280, 170, 30); X.clip();
    X.fillStyle = 'rgba(180,215,235,.6)'; X.fillRect(-140, -200, 280, 170);
    [[-90, -60], [0, -50], [90, -62], [-45, -130], [45, -128], [-110, -150], [110, -146]].forEach(([bx, by], k) => { surf(ell(bx, by, 46, 40), bx - 46, by - 40, 92, 80, ['#ffffff', '#ece6d6', '#b9b2a0'], { hatch: false, lw: .7, specA: .8 }); snowflake(bx + 14, by - 12, 9, .9); });
    X.restore();
    X.lineWidth = LW * .8; X.strokeStyle = INK; X.beginPath(); X.roundRect(-140, -200, 280, 170, 30); X.stroke();
    // rótulo
    surf(rr(-160, -330, 320, 110, 18), -160, -330, 320, 110, REDP, { hatch: false });
    txt('PÃO DE QUEIJO', 0, -292, 40, { fill: '#ffffff', maxW: 290 });
    surf(rr(-110, -258, 220, 32, 12), -110, -258, 220, 32, ['#d6f0ff', '#7cc2ee', '#3a86c0'], { hatch: false, spec: false, lw: .6 });
    txt('CONGELADO', 0, -242, 22, { fill: '#ffffff', maxW: 200 });
    // lacre serrilhado
    X.beginPath(); X.moveTo(-W + 12, -H + 40); for (let k = 0; k <= 16; k++) X.lineTo(-W + 12 + k * (W * 2 - 24) / 16, -H + (k % 2 ? 0 : 14)); X.lineTo(W - 12, -H + 40); X.closePath();
    surf(() => { X.moveTo(-W + 12, -H + 40); for (let k = 0; k <= 16; k++) X.lineTo(-W + 12 + k * (W * 2 - 24) / 16, -H + (k % 2 ? 0 : 14)); X.lineTo(W - 12, -H + 40); X.closePath(); }, -W, -H, W * 2, 40, ['#ffffff', '#d9ecf8', '#9cc3dd'], { hatch: false, spec: false });
    // geada e cristais
    for (let k = 0; k < 9; k++) snowflake(-W + 30 + rnd(k * 4.1) * (W * 2 - 60), -H + 60 + rnd(k * 2.3) * 120, 10 + rnd(k) * 8, .9);
    X.save(); X.globalAlpha = .7; for (let k = 0; k < 18; k++) { X.fillStyle = '#ffffff'; X.beginPath(); X.arc(-W + 10 + rnd(k * 7.7) * W * 2, -10 - rnd(k * 1.9) * 24, 4 + rnd(k * 3) * 5, 0, TAU); X.fill(); } X.restore();
    // X vermelho carimbado
    const xs = p(t, T.congelado - .04, .16);
    if (xs > 0) {
      const s = lerp(1.7, 1, E.o(xs)); X.save(); X.scale(s, s); X.translate(0, -200 * (1 - 1 / s) * 0);
      const a1 = cl(xs * 2), a2 = cl(xs * 2 - 1);
      const L = (ax, ay, bx, by, u) => { if (u <= 0) return; const ex = lerp(ax, bx, u), ey = lerp(ay, by, u); line([ax, ay, ex, ey], 62, INK); line([ax, ay, ex, ey], 46, RED); line([ax - 6, ay - 8, lerp(ax, bx, u * .92) - 6, lerp(ay, by, u * .92) - 8], 10, 'rgba(255,190,180,.8)'); };
      L(-150, -350, 150, -40, E.o(a1)); L(150, -350, -150, -40, E.o(a2));
      X.restore();
    }
    X.restore();
    // vapor frio
    if (out <= 0) for (let k = 0; k < 4; k++) { const u = (t * .7 + k / 4) % 1; X.save(); X.globalAlpha = .4 * Math.sin(u * Math.PI); X.fillStyle = '#ffffff'; X.beginPath(); X.ellipse(x - 220 + k * 150 + Math.sin(t + k) * 20, 1170 - u * 60, 60 + u * 40, 18, 0, 0, TAU); X.fill(); X.restore(); }
    if (out <= 0) ring(t, x, 980, T.congelado, 120, 380, RED, .6);
  }
  function hookText(t) {
    const out = p(t, T.esse - .05, .35); if (out >= 1) return;
    const lines = [
      ['PARA DE COMPRAR', 360, 92, '#ffffff', 0, T.para],
      ['PÃO DE QUEIJO', 478, 104, '#FFD54A', .02, T.pao],
      ['CONGELADO!', 620, 132, RED, -.06, T.congelado]
    ];
    lines.forEach(([s, y, sz, col, rot, t0], k) => {
      const u = k === 0 ? p(t, -.14, .34) : p(t, t0 - .02, k === 2 ? .18 : .3); if (u <= 0) return;
      const sc = k === 2 ? lerp(1.3, 1, E.o(u)) * (1 + .05 * bump(t, t0 + .16, .2)) : lerp(1.3, 1, E.back(u));
      X.save(); X.globalAlpha = cl(u * 2.5 + (k === 0 ? .2 : 0)) * (1 - out); X.translate(540, y - 260 * E.i(out)); X.rotate(rot + (k === 2 ? Math.sin(t * 3) * .01 : 0)); X.scale(sc, sc);
      X.save(); X.globalAlpha *= .35; txt(s, 6, 10, sz, { fill: INK, maxW: 900 }); X.restore();
      txt(s, 0, 0, sz, { fill: col, sw: 22, stroke: INK, inner: k === 2 ? ['#ffffff', 10] : null, maxW: 900 });
      X.restore();
    });
  }

  // ---------- 2/3/4. liquidificador ----------
  const JAR = () => { X.moveTo(450, 520); X.lineTo(950, 520); X.lineTo(872, 930); X.lineTo(528, 930); X.closePath(); };
  const jarHalfW = y => lerp(250, 172, (y - 520) / 410);
  const STEPS = [];   // [t0, dur, dLevel, cor]
  function liquid(t) {
    let lv = 0, col = '#f5c242';
    for (const [t0, d, dl, c] of STEPS) { const u = p(t, t0, d); if (u <= 0) break; lv += dl * E.io(u); col = lv - dl * E.io(u) <= 0 ? c : mix(col, c, u); }
    const sm = E.io(p(t, T.lisinho - .2, .7));
    return { lv, col: mix(col, '#f7e3a6', sm), sm };
  }
  function blender(t) {
    const tl = T.esse + .3;
    if (t < T.esse + .05 || t > T.despeja + .4 || !vis(420, 380, 1020, 1200)) return;
    const dropU = p(t, T.esse + .08, .22), grow = E.back(p(t, T.esse + .05, .25)), sq = bump(t, tl, .3) * (1 - p(t, tl + .3, .1)) + .5 * bump(t, T.liqui, .3);
    const spin = p(t, T.bate2 + .05, .25) * (1 - p(t, T.despeja - .25, .25));
    const shx = spin > 0 ? Math.sin(t * 70) * 4 * spin : 0, shy = spin > 0 ? Math.cos(t * 63) * 2 * spin : 0;
    shadow(700, 1184, 300 * (.5 + .5 * dropU), 22, .36 * dropU);
    X.save(); X.translate(700 + shx, 1180 + shy); X.scale(1 + sq * .1, 1 - sq * .12); X.scale(grow, grow); X.translate(-700, -1180 - 110 * (1 - E.i(dropU)));
    // linhas de velocidade
    if (spin > 0) for (let k = 0; k < 14; k++) { const a = k / 14 * TAU + t * 9, r0 = 330 + 30 * Math.sin(t * 20 + k); line([700 + Math.cos(a) * r0, 730 + Math.sin(a) * r0 * .9, 700 + Math.cos(a + .25) * (r0 + 40), 730 + Math.sin(a + .25) * (r0 + 40) * .9], 7, '#ffffff', .8 * spin); }
    // alça
    surf(poly([915, 565, 990, 578, 1008, 600, 1008, 812, 990, 840, 880, 860, 886, 812, 952, 802, 958, 622, 922, 614]), 880, 565, 128, 295, DARK, { hatch: false });
    // base
    surf(poly([492, 958, 908, 958, 946, 1168, 454, 1168]), 454, 958, 492, 210, STEEL, { specA: .7 });
    X.save(); X.beginPath(); poly([492, 958, 908, 958, 946, 1168, 454, 1168])(); X.clip(); for (let k = 0; k < 16; k++) line([470 + k * 32, 958, 462 + k * 33, 1168], 2, k % 3 ? 'rgba(255,255,255,.35)' : 'rgba(60,70,80,.18)'); X.restore();
    surf(rr(470, 1166, 70, 16, 6), 470, 1166, 70, 16, DARK, { hatch: false, spec: false, rim: false, lw: .7 }); surf(rr(860, 1166, 70, 16, 6), 860, 1166, 70, 16, DARK, { hatch: false, spec: false, rim: false, lw: .7 });
    surf(ell(700, 1058, 50, 50), 650, 1008, 100, 100, ['#ffffff', '#c9d0d8', '#59616b'], { hatch: false, specA: .9 });
    const ka = -2.2 + 2.6 * E.back(p(t, T.bate2, .3)) - (spin < 1 && t > T.despeja ? 2.6 * E.io(p(t, T.despeja - .25, .3)) : 0);
    line([700, 1058, 700 + Math.cos(ka) * 36, 1058 + Math.sin(ka) * 36], 8, RED);
    surf(ell(700, 1058, 12, 12), 688, 1046, 24, 24, DARK, { hatch: false, spec: false, rim: false, lw: .6 });
    [590, 810].forEach((bx, k) => surf(rr(bx - 34, 1118, 68, 24, 10), bx - 34, 1118, 68, 24, k ? REDP : ['#ffffff', '#e6ebef', '#a9b2bb'], { hatch: false, lw: .7 }));
    if (spin > 0) glow(810, 1130, 60, '255,80,60', .5 * spin);
    surf(rr(530, 922, 340, 44, 12), 530, 922, 340, 44, DARK, { hatch: false });
    // copo: fundo, lâminas, líquido
    const L = liquid(t), ly = 925 - L.lv * 390;
    X.save(); X.beginPath(); JAR(); X.clip();
    const bg = X.createRadialGradient(640, 640, 30, 700, 720, 420); bg.addColorStop(0, 'rgba(250,253,255,.75)'); bg.addColorStop(1, 'rgba(170,205,225,.45)'); X.fillStyle = bg; X.fillRect(440, 510, 520, 430);
    X.save(); X.translate(700, 900); const ba = t * 40 * spin;
    for (let k = 0; k < 4; k++) { X.save(); X.rotate(ba + k * Math.PI / 2); X.scale(1, .35); surf(poly([0, -6, 90, -14, 96, 4, 0, 8]), 0, -14, 96, 22, STEEL, { hatch: false, spec: false, rim: false, lw: .6 }); X.restore(); }
    if (spin > .3) { X.globalAlpha = .4 * spin; X.strokeStyle = '#ffffff'; X.lineWidth = 6; X.beginPath(); X.ellipse(0, 0, 92, 30, 0, 0, TAU); X.stroke(); }
    X.restore();
    if (L.lv > .005) {
      const g = X.createLinearGradient(450, ly, 950, 930); g.addColorStop(0, mix(L.col, '#ffffff', .35)); g.addColorStop(.5, L.col); g.addColorStop(1, mix(L.col, '#9a6a20', .35));
      const wob = Math.sin(t * 6) * 4 * (1 - spin) + (spin ? Math.sin(t * 30) * 6 * spin : 0);
      X.globalAlpha = .95; X.fillStyle = g; X.beginPath(); X.moveTo(440, ly + wob); X.quadraticCurveTo(700, ly - wob - 30 * spin * 0, 960, ly - wob); X.lineTo(960, 940); X.lineTo(440, 940); X.closePath(); X.fill(); X.globalAlpha = 1;
      // superfície
      const hw = jarHalfW(ly);
      X.fillStyle = mix(L.col, '#ffffff', .45); X.beginPath(); X.ellipse(700, ly, hw, 16, 0, 0, TAU); X.fill();
      // redemoinho
      if (spin > 0) {
        X.save(); X.globalAlpha = .9 * spin; X.fillStyle = mix(L.col, '#8a5a1a', .35); X.beginPath(); X.ellipse(700, ly + 8, 70, 18, 0, 0, TAU); X.fill();
        for (let k = 0; k < 7; k++) { const a0 = t * 16 + k * .9; X.strokeStyle = k % 2 ? 'rgba(255,255,255,.75)' : 'rgba(150,100,30,.35)'; X.lineWidth = 5; X.beginPath(); X.ellipse(700, ly + 14 + k * 40, hw * (.85 - k * .06), 20, 0, a0, a0 + 2.2); X.stroke(); }
        for (let k = 0; k < 10; k++) { const u = (t * 2 + k / 10) % 1; X.fillStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.arc(700 + Math.cos(k * 2 + t * 12) * hw * .7 * (1 - u * .5), 900 - u * (900 - ly), 5 + rnd(k) * 5, 0, TAU); X.fill(); }
        X.restore();
      }
      // grumos de polvilho e flocos de queijo
      const lumps = p(t, T.polvilho + .2, .4) * (1 - p(t, T.bate2 + .2, .6));
      if (lumps > 0) for (let k = 0; k < 7; k++) surf(ell(560 + k * 46 + rnd(k) * 20, ly - 6 - rnd(k * 3) * 6, 26, 14), 534 + k * 46, ly - 20, 52, 28, ['#ffffff', '#f4f1ea', '#cfc7b6'], { hatch: false, rim: false, lw: .5, alpha: lumps });
      const fl = p(t, T.parmesao + .1, .6) * (1 - p(t, T.bate2 + .2, .5));
      if (fl > 0) for (let k = 0; k < 16; k++) { X.save(); X.globalAlpha = fl; X.fillStyle = k % 2 ? '#f6c83c' : '#ffe27a'; X.translate(560 + rnd(k * 5.5) * 280, ly - 4 - rnd(k * 1.7) * 10); X.rotate(rnd(k) * 3); X.fillRect(-8, -2, 16, 4); X.restore(); }
      if (L.sm > 0) { X.save(); X.globalAlpha = .7 * L.sm; X.strokeStyle = '#ffffff'; X.lineWidth = 6; X.beginPath(); X.ellipse(660, ly - 2, hw * .55, 7, 0, Math.PI * 1.05, Math.PI * 1.6); X.stroke(); X.restore(); }
    }
    // marcas de medida
    for (let k = 0; k < 5; k++) { const yy = 880 - k * 80; line([484 + (930 - yy) * .19, yy, 520 + (930 - yy) * .19, yy], 4, 'rgba(60,90,110,.6)'); }
    // reflexo curvo
    X.globalAlpha = .75; X.strokeStyle = '#ffffff'; X.lineCap = 'round'; X.lineWidth = 16; X.beginPath(); X.moveTo(498, 560); X.quadraticCurveTo(520, 760, 556, 900); X.stroke();
    X.lineWidth = 7; X.beginPath(); X.moveTo(545, 560); X.quadraticCurveTo(560, 680, 580, 760); X.stroke();
    X.globalAlpha = .35; X.lineWidth = 12; X.beginPath(); X.moveTo(905, 570); X.quadraticCurveTo(880, 760, 852, 900); X.strokeStyle = 'rgba(255,200,140,1)'; X.stroke();
    X.restore();
    X.lineJoin = 'round'; X.lineWidth = LW * 1.1; X.strokeStyle = INK; X.beginPath(); JAR(); X.stroke();
    line([458, 528, 942, 528], 4, 'rgba(255,255,255,.9)');
    // tampa
    const off = E.io(p(t, T.liqui2 - .1, .45)), back = E.o(p(t, T.bate2 - .22, .22));
    const lidUp = off * (1 - back), lx = 700 + 520 * lidUp, lyy = 510 - 640 * lidUp - 40 * Math.sin(lidUp * Math.PI), lr = 1.6 * lidUp;
    X.save(); X.translate(lx, lyy); X.rotate(lr);
    surf(rr(-262, -18, 524, 34, 14), -262, -18, 524, 34, DARK, { hatch: false });
    surf(rr(-50, -44, 100, 30, 10), -50, -44, 100, 30, DARK, { hatch: false });
    X.restore();
    X.restore();
    if (spin > 0) { ring(t, 700, 720, T.bate2 + .05, 120, 380, '#ffffff', .5); }
    if (t > T.lisinho) for (let k = 0; k < 6; k++) { const u = p(t, T.lisinho + k * .07, .7); sparkle(700 + Math.cos(k * 1.3) * (180 + 120 * u), 720 + Math.sin(k * 1.3) * (150 + 100 * u), .9 * Math.sin(u * Math.PI)); }
    ring(t, 700, 760, T.liqui, 200, 420, '#ffd24a', .55); if (t > tl - .02 && t < tl + .6) for (let k = 0; k < 6; k++) { const u = p(t, tl, .55); X.save(); X.globalAlpha = .6 * (1 - u); X.fillStyle = '#ffffff'; X.beginPath(); X.ellipse(700 + (k - 2.5) * 90 * (1 + u), 1170 - 20 * u, 30 + 30 * u, 14, 0, 0, TAU); X.fill(); X.restore(); }
  }
  // objeto que derrama: corpo desenhado com o bico na origem, inclinado em torno dele
  function pourer(lx, ly, tilt, mirror, drawBody) { X.save(); X.translate(lx, ly); if (mirror) X.scale(-1, 1); X.rotate(-tilt); drawBody(); X.restore(); }
  function stream(x0, y0, x1, y1, w, col, a, t, dots) {
    if (a <= 0) return; X.save(); X.globalAlpha *= a;
    if (dots) { for (let k = 0; k < 26; k++) { const u = ((t * 2.2 + k / 26) % 1); X.fillStyle = k % 3 ? col : '#ffffff'; X.beginPath(); X.arc(lerp(x0, x1, u) + Math.sin(k * 3.1) * 10 * u, lerp(y0, y1, u * u), 5 + rnd(k) * 4, 0, TAU); X.fill(); } X.restore(); return; }
    const pth = () => { X.beginPath(); X.moveTo(x0, y0); X.bezierCurveTo(x0 - 10, y0 + 40, x1 + Math.sin(t * 9) * 4, (y0 + y1) / 2, x1, y1); };
    X.lineCap = 'round'; pth(); X.lineWidth = w + LW * 1.6; X.strokeStyle = INK; X.stroke(); pth(); X.lineWidth = w; X.strokeStyle = col; X.stroke();
    X.save(); X.translate(-w * .2, 0); pth(); X.lineWidth = w * .3; X.strokeStyle = 'rgba(255,255,255,.7)'; X.stroke(); X.restore();
    X.restore();
    X.save(); X.globalAlpha *= a; for (let k = 0; k < 4; k++) { const u = (t * 3 + k / 4) % 1; X.fillStyle = col; X.beginPath(); X.arc(x1 + (k - 1.5) * 18 * u * 2, y1 - 26 * Math.sin(u * Math.PI), 6 * (1 - u) + 2, 0, TAU); X.fill(); } X.restore();
  }
  function surfaceY(t) { return 925 - liquid(t).lv * 390; }
  function egg(t, t0, tx, k) {
    const inU = p(t, t0 - .45, .42), crack = p(t, t0, .3); if (inU <= 0 || crack >= 1) return;
    const sx = 1150, sy = 520, x = lerp(sx, tx, E.o(inU)), y = lerp(sy, 455, E.o(inU)) - 70 * Math.sin(inU * Math.PI);
    if (crack <= 0) { X.save(); X.translate(x, y); X.rotate((1 - inU) * 4); shadow(0, 70, 30, 6, .0); surf(ell(0, 0, 40, 52), -40, -52, 80, 104, ['#fffaf2', '#f1e2c9', '#c6ab85'], { specA: .8 }); X.restore(); return; }
    const sy2 = surfaceY(t), yo = lerp(470, sy2, E.i(crack));
    X.save(); X.globalAlpha = 1 - crack;
    [[-1, -.9], [1, .9]].forEach(([d, r]) => { X.save(); X.translate(x + d * 50 * E.o(crack), 455 - 30 * Math.sin(crack * Math.PI)); X.rotate(r * crack); surf(() => { X.moveTo(-40, 0); X.lineTo(-24, -8); X.lineTo(-10, 4); X.lineTo(6, -8); X.lineTo(22, 4); X.lineTo(40, -4); X.ellipse(0, 0, 40, 46, 0, 0, Math.PI * (d < 0 ? 1 : 1)); X.closePath(); }, -40, -8, 80, 54, ['#fffaf2', '#f1e2c9', '#c6ab85'], { hatch: false, lw: .8 }); X.restore(); });
    X.restore();
    if (crack < .95) { surf(ell(x, yo, 46 + 10 * crack, 30), x - 46, yo - 30, 92, 60, ['#ffffff', '#f6f3ea', '#d8d2c2'], { hatch: false, rim: false, lw: .6, alpha: .9 }); surf(ell(x, yo - 4, 22, 20), x - 22, yo - 24, 44, 40, ['#ffd36a', '#f5a50e', '#b86a00'], { hatch: false, lw: .7, specA: .9 }); }
    ring(t, x, 470, t0, 20, 90, '#ffffff', .4);
  }
  function ingredients(t) {
    if (t < T.dois - 1 || t > T.bate2 + .2) return;
    egg(t, T.dois, 620, 0); egg(t, T.ovos, 790, 1);
    const sY = surfaceY(t);
    // leite: xícara de cerâmica
    { const a = E.back(p(t, T.uma - .05, .35)) * (1 - E.i(p(t, T.leite + .85, .3))), tilt = 1.95 * E.io(p(t, T.leite - .2, .25)) * (1 - E.io(p(t, T.leite + .75, .2)));
      if (a > 0) { const lx = 690 + 500 * (1 - a), ly = 505;
        stream(lx, ly + 6, lx - 30, sY, 26, '#fdfbf6', p(t, T.leite - .02, .08) * (1 - p(t, T.leite + .7, .08)), t);
        pourer(lx, ly, tilt, false, () => {
          X.lineWidth = LW * 3; X.strokeStyle = INK; X.beginPath(); X.ellipse(160, 70, 34, 42, 0, -1.5, 1.5); X.stroke(); X.lineWidth = LW * 1.6; X.strokeStyle = '#cfe6f2'; X.stroke();
          surf(() => { X.moveTo(0, 0); X.lineTo(160, 0); X.lineTo(150, 130); X.quadraticCurveTo(148, 150, 125, 150); X.lineTo(35, 150); X.quadraticCurveTo(12, 150, 10, 130); X.closePath(); }, 0, 0, 160, 150, CER, { specA: .8 });
          surf(ell(80, 4, 78, 12), 2, -8, 156, 24, ['#ffffff', '#f7f3ea', '#d9d2c4'], { hatch: false, rim: false, lw: .7 });
          for (let k = 0; k < 3; k++) line([20, 46 + k * 30, 50, 46 + k * 30], 4, 'rgba(40,80,110,.6)');
          txt('LEITE', 96, 98, 26, { fill: '#2f6c95' });
        }); } }
    // óleo: garrafa dourada (meia xícara)
    { const a = E.back(p(t, T.meia - .05, .35)) * (1 - E.i(p(t, T.oleo + .65, .3))), tilt = 2.0 * E.io(p(t, T.oleo - .2, .25)) * (1 - E.io(p(t, T.oleo + .55, .2)));
      if (a > 0) { const lx = 650 - 500 * (1 - a), ly = 490;
        stream(lx, ly + 4, lx + 30, sY, 14, '#f5c53a', p(t, T.oleo - .02, .08) * (1 - p(t, T.oleo + .5, .08)), t);
        pourer(lx, ly, tilt, true, () => {
          surf(rr(-14, 0, 28, 44, 6), -14, 0, 28, 44, ['#fff3c0', '#f2c33d', '#9a6a0e'], { hatch: false, spec: false });
          surf(rr(-17, -6, 34, 16, 5), -17, -6, 34, 16, REDP, { hatch: false, spec: false, lw: .7 });
          surf(() => { X.moveTo(-14, 40); X.lineTo(14, 40); X.quadraticCurveTo(56, 70, 56, 110); X.lineTo(56, 250); X.quadraticCurveTo(56, 270, 36, 270); X.lineTo(-36, 270); X.quadraticCurveTo(-56, 270, -56, 250); X.lineTo(-56, 110); X.quadraticCurveTo(-56, 70, -14, 40); X.closePath(); }, -56, 40, 112, 230, ['#fff4b8', '#f0bb2e', '#9a640c'], { specA: .9 });
          surf(rr(-46, 140, 92, 80, 10), -46, 140, 92, 80, CREAM, { hatch: false, spec: false, rim: false, lw: .6 });
          txt('ÓLEO', 0, 172, 24); txt('½', 0, 200, 22, { fill: RED });
          line([-36, 90, -36, 250], 8, 'rgba(255,255,255,.7)');
        }); } }
    // polvilho azedo: pacote kraft
    { const a = E.back(p(t, T.duas - .05, .35)) * (1 - E.i(p(t, T.azedo + .4, .3))), tilt = 1.7 * E.io(p(t, T.polvilho - .25, .25));
      if (a > 0) { const lx = 700 + 520 * (1 - a), ly = 505;
        stream(lx - 4, ly + 6, lx - 30, sY, 30, '#f8f6f0', p(t, T.polvilho - .02, .08) * (1 - p(t, T.azedo + .3, .1)), t, true);
        pourer(lx, ly, tilt, false, () => {
          surf(poly([0, 0, 170, 0, 176, 230, -6, 230]), -6, 0, 182, 230, KRAFT, { specA: .35 });
          for (let k = 0; k < 6; k++) line([10 + k * 28, 6, 4 + k * 29, 224], 1.5, 'rgba(110,70,30,.25)');
          line([0, 16, 170, 16], 3, 'rgba(110,70,30,.5)');
          surf(rr(16, 70, 140, 100, 10), 16, 70, 140, 100, CREAM, { hatch: false, spec: false, rim: false, lw: .6 });
          txt('POLVILHO', 86, 104, 24, { maxW: 128 }); txt('AZEDO', 86, 138, 26, { fill: RED, maxW: 128 });
        }); } }
    // nuvem de pó
    { const u = p(t, T.azedo - .05, 1.1); if (u > 0 && u < 1) for (let k = 0; k < 14; k++) { const a = k / 14 * TAU, r = 40 + 210 * E.o(u) * (.6 + .4 * rnd(k)); X.save(); X.globalAlpha = .85 * (1 - u); surf(ell(700 + Math.cos(a) * r, 500 + Math.sin(a) * r * .45 - 60 * u, 50 + 40 * u, 40 + 30 * u), 650, 460, 100, 80, ['#ffffff', '#f6f4ef', '#ddd8cc'], { hatch: false, rim: false, spec: false, line: k % 3 === 0, lw: .5 }); X.restore(); } }
    // queijo parmesão: ralador de metal
    { const a = E.back(p(t, T.uma2 - .05, .35)) * (1 - E.i(p(t, T.ralado + .5, .3)));
      if (a > 0) { const gx = 640 - 500 * (1 - a), gy = 325;
        X.save(); X.translate(gx, gy); X.rotate(-.08);
        surf(rr(30, -26, 60, 36, 18), 30, -26, 60, 36, DARK, { hatch: false, spec: false });
        X.fillStyle = '#e9e1d4'; X.beginPath(); X.roundRect(44, -16, 32, 16, 8); X.fill();
        surf(poly([10, 10, 110, 10, 130, 230, -10, 230]), -10, 10, 140, 220, STEEL, { specA: .8 });
        X.save(); X.beginPath(); poly([10, 10, 110, 10, 130, 230, -10, 230])(); X.clip(); for (let r = 0; r < 9; r++) for (let c = 0; c < 5; c++) { const hx_ = 16 + c * 24 + (r % 2) * 10 - r * 1.5, hy = 30 + r * 22; X.fillStyle = 'rgba(40,46,54,.8)'; X.beginPath(); X.ellipse(hx_, hy, 6, 3.5, 0, 0, TAU); X.fill(); line([hx_ - 6, hy - 4, hx_ + 6, hy - 4], 2, 'rgba(255,255,255,.8)'); } X.restore();
        X.restore();
        // pedaço de queijo esfregando
        const c = E.back(p(t, T.queijo - .05, .3)) * a; if (c > 0) { const rub = t > T.parmesao ? Math.sin((t - T.parmesao) * 18) * 50 * (1 - p(t, T.ralado + .35, .2)) : 0;
          X.save(); X.translate(gx + 160 + 300 * (1 - c), gy + 120 + rub); X.rotate(-.1);
          surf(poly([-40, -50, 60, -30, 60, 50, -40, 50]), -40, -50, 100, 100, ['#fff4b0', '#f6cd4c', '#b98a14'], { specA: .6 });
          [[0, -10, 9], [30, 20, 7], [-16, 26, 6]].forEach(([hx_, hy, r]) => { X.fillStyle = 'rgba(170,120,10,.55)'; X.beginPath(); X.arc(hx_, hy, r, 0, TAU); X.fill(); });
          X.restore(); }
        // flocos caindo
        for (let k = 0; k < 44; k++) { const t0 = T.parmesao + k * .022, u = (t - t0) / .55; if (u <= 0 || u >= 1 || t0 > T.ralado + .4) continue; X.save(); X.translate(gx + 10 + rnd(k * 2.2) * 110 + Math.sin(u * 6 + k) * 10, lerp(gy + 240, sY, u)); X.rotate(u * 6 + k); X.fillStyle = k % 2 ? '#f6c83c' : '#ffe27a'; X.strokeStyle = INK; X.lineWidth = 1.5; X.beginPath(); X.roundRect(-9, -2.5, 18, 5, 2); X.fill(); X.stroke(); X.restore(); }
      } }
    // pitada de sal: saleiro
    { const a = E.back(p(t, T.pitada - .2, .35)) * (1 - E.i(p(t, T.sal + .4, .25)));
      if (a > 0) { const shk = t > T.sal - .05 ? Math.sin((t - T.sal) * 40) * .25 * (1 - p(t, T.sal + .35, .1)) : 0;
        X.save(); X.translate(780 + 420 * (1 - a), 440); X.rotate(2.6 + shk);
        surf(rr(-46, -10, 92, 140, 18), -46, -10, 92, 140, ['#ffffff', '#e3f0f6', '#a9c6d6'], { specA: .9 });
        X.save(); X.beginPath(); X.roundRect(-46, -10, 92, 140, 18); X.clip(); X.fillStyle = 'rgba(255,255,255,.9)'; X.fillRect(-46, 40, 92, 90); for (let k = 0; k < 30; k++) { X.fillStyle = 'rgba(150,170,180,.6)'; X.fillRect(-40 + rnd(k) * 80, 44 + rnd(k * 3) * 80, 3, 3); } X.restore();
        surf(rr(-42, -46, 84, 40, 14), -42, -46, 84, 40, STEEL, { hatch: false, specA: .9 });
        for (let k = 0; k < 4; k++) { X.fillStyle = INK; X.beginPath(); X.arc(-24 + k * 16, -40, 3, 0, TAU); X.fill(); }
        X.restore();
        if (t > T.sal - .05 && t < T.sal + .6) for (let k = 0; k < 22; k++) { const u = ((t - T.sal) * 2.6 + k / 22) % 1; if (t - T.sal < k / 22 * .4) continue; X.fillStyle = k % 2 ? '#ffffff' : '#e6eef2'; X.strokeStyle = INK; X.lineWidth = 1; X.save(); X.translate(780 - 6 + Math.sin(k * 7) * 30 * u, 490 + u * (sY - 490)); X.rotate(k); X.fillRect(-3.5, -3.5, 7, 7); X.strokeRect(-3.5, -3.5, 7, 7); X.restore(); }
      } }
  }
  // checklist lateral
  const ITENS = [['2 ovos', 'dois'], ['1 xíc. leite', 'leite'], ['½ xíc. óleo', 'oleo'], ['2 xíc. polvilho', 'polvilho'], ['1 xíc. parmesão', 'parmesao'], ['pitada de sal', 'sal']];
  function checklist(t) {
    const a = E.back(p(t, T.liqui2 - .1, .45)); if (a <= 0 || !vis(40, 500, 420, 1020)) return;
    X.save(); X.translate(235, 545); X.rotate(-.025 + Math.sin(t * 1.3) * .006); X.scale(a, a); X.translate(-235, -545);
    X.fillStyle = 'rgba(40,25,10,.25)'; X.beginPath(); X.roundRect(84, 556, 320, 430, 10); X.fill();
    surf(rr(76, 546, 318, 428, 10), 76, 546, 318, 428, CREAM, { specA: .4 });
    for (let k = 0; k < 7; k++) line([92, 640 + k * 52, 378, 640 + k * 52], 2, 'rgba(120,160,200,.35)');
    line([118, 560, 118, 960], 2, 'rgba(229,57,53,.35)');
    txt('INGREDIENTES', 235, 596, 30, { fill: RED, maxW: 280 });
    ITENS.forEach(([s, key], k) => {
      const y = 664 + k * 52, tc = T[key], done = p(t, tc - .02, .25);
      surf(rr(98, y - 17, 34, 34, 8), 98, y - 17, 34, 34, ['#ffffff', '#f6f1e6', '#d8ccb4'], { hatch: false, spec: false, rim: false, lw: .7 });
      if (done > 0) { const u = E.o(done); X.save(); X.translate(115, y); X.scale(1 + .4 * bump(t, tc, .3), 1 + .4 * bump(t, tc, .3)); line([-12, -2, -12 + 9 * cl(u * 2), -2 + 10 * cl(u * 2)], 7, RED); if (u > .5) line([-3, 8, -3 + 22 * cl(u * 2 - 1), 8 - 26 * cl(u * 2 - 1)], 7, RED); X.restore(); }
      X.save(); X.globalAlpha = done > 0 ? 1 : .55; txt(s, 146, y + 1, 27, { align: 'left', maxW: 240 }); X.restore();
    });
    surf(ell(235, 556, 11, 11), 224, 545, 22, 22, REDP, { hatch: false, lw: .7, specA: .9 });
    X.restore();
    ITENS.forEach(([, key], k) => ring(t, 115, 664 + k * 52, T[key], 10, 60, RED, .45));
  }

  // ---------- 2b. pão dourado + selo ----------
  function plateB(t) {
    if (t > T.liqui2 + 1.5 || !vis(1100, 300, 2180, 1250)) return;
    const ox = 1100;
    shadow(ox + 540, 1186, 330, 26, .32);
    surf(ell(ox + 540, 1150, 310, 58), ox + 230, 1092, 620, 116, ['#ffffff', '#eef3f6', '#a9b8c2'], { hatch: false, specA: .7 });
    X.save(); X.strokeStyle = 'rgba(120,150,170,.5)'; X.lineWidth = 3; X.beginPath(); X.ellipse(ox + 540, 1146, 230, 38, 0, 0, TAU); X.stroke(); X.restore();
    const a = E.back(p(t, T.gostoso - .08, .45)), lit = p(t, T.gostoso, .4) * (1 - p(t, T.bate + .3, .5));
    if (a <= 0) return;
    glow(ox + 540, 960, 420, '255,214,110', .55 * lit);
    rays(ox + 540, 960, 230, 560, 18, t * .35, .6 * lit);
    X.save(); X.translate(ox + 540, 1130); X.scale(a, a); X.translate(-ox - 540, -1130);
    pao(ox + 540, 960, 205, 1, { seed: 7 });
    X.restore();
    steam(ox + 540, 760, 180, t, 3, .6 * a, 50);
    for (let k = 0; k < 8; k++) { const u = (t * .6 + k / 8) % 1; sparkle(ox + 540 + Math.cos(k * 2.1) * (240 + 40 * u), 960 + Math.sin(k * 2.1) * 200 - 40 * u, .8 * Math.sin(u * Math.PI) * lit); }
    ring(t, ox + 540, 960, T.gostoso, 200, 420, '#ffd24a');
    // selo "melhor que o da padaria"
    const s = p(t, T.padaria - .04, .2); if (s > 0) {
      const sc = lerp(2, 1, E.o(s)) * (1 + .05 * bump(t, T.padaria + .2, .25));
      X.save(); X.translate(ox + 820, 560); X.rotate(-.2 + Math.sin(t * 1.5) * .02); X.scale(sc, sc);
      shadow(6, 12, 150, 150, .3);
      const sp = () => { for (let i = 0; i <= 48; i++) { const an = i / 48 * TAU, r = i % 2 ? 140 : 152; i ? X.lineTo(Math.cos(an) * r, Math.sin(an) * r) : X.moveTo(Math.cos(an) * r, Math.sin(an) * r); } X.closePath(); };
      surf(sp, -152, -152, 304, 304, REDP, { hatch: false, specA: .45 });
      X.save(); X.setLineDash([10, 8]); X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 4; X.beginPath(); X.arc(0, 0, 118, 0, TAU); X.stroke(); X.restore();
      txt('MELHOR', 0, -52, 44, { fill: '#ffffff', maxW: 200 }); txt('QUE O DA', 0, 0, 34, { fill: '#FFD54A', maxW: 190 }); txt('PADARIA', 0, 52, 46, { fill: '#ffffff', maxW: 210 });
      X.restore();
      ring(t, ox + 820, 560, T.padaria, 150, 300, RED, .5);
    }
  }

  // ---------- 5. forminhas (origem 0,1040) ----------
  const CUPS = [[240, 1046, 78, 28], [425, 1046, 78, 28], [610, 1046, 78, 28], [795, 1046, 78, 28], [810, 1150, 88, 33], [615, 1150, 88, 33], [420, 1150, 88, 33], [225, 1150, 88, 33]];
  const cupT = k => T.despeja + .32 + k * .205;
  function tinC(t) {
    if (t > T.forno - .3 || !vis(80, 1900, 1000, 2280)) return;
    X.save(); X.translate(0, 1040);
    const tg = 1 - E.i(p(t, T.forno - .55, .25)); X.translate(540, 1212); X.scale(tg, tg); X.translate(-540, -1212);
    shadow(540, 1222, 470, 22, .35);
    const tray = poly([110, 985, 970, 985, 995, 1212, 85, 1212]);
    surf(tray, 85, 985, 910, 227, STEEL, { specA: .5 });
    const gr = E.io(p(t, T.untadas - .05, .3));
    CUPS.forEach(([cx, cy, rx, ry], k) => {
      surf(ell(cx, cy, rx, ry), cx - rx, cy - ry, rx * 2, ry * 2, ['#5b636c', '#8c959f', '#d4dae0'], { hatch: false, spec: false, rim: false, lw: .9 });
      X.save(); X.beginPath(); X.ellipse(cx, cy, rx, ry, 0, 0, TAU); X.clip();
      for (let r = 0; r < 4; r++) { X.strokeStyle = 'rgba(30,36,44,.25)'; X.lineWidth = 2; X.beginPath(); X.ellipse(cx, cy + 3, rx * (1 - r * .2), ry * (1 - r * .2), 0, 0, TAU); X.stroke(); }
      if (gr > 0) glow(cx - rx * .3, cy - ry * .2, rx * .8, '255,220,120', .45 * gr);
      const f = E.o(p(t, cupT(k), .22)) * .75;
      if (f > 0) { const fr_ = .45 + .55 * f / .75; surf(ell(cx, cy + 4 - 6 * f, rx * fr_ * .92, ry * fr_ * .9), cx - rx, cy - ry, rx * 2, ry * 2, ['#fff8dc', '#f7e3a6', '#d9b968'], { hatch: false, rim: false, lw: .6, specA: .8 }); }
      X.restore();
      line([cx - rx * .7, cy - ry * .75, cx + rx * .2, cy - ry * .98], 4, 'rgba(255,255,255,.8)');
    });
    // brilho de untada
    const sw = p(t, T.untadas - .05, .6); if (sw > 0 && sw < 1) { X.save(); X.beginPath(); tray(); X.clip(); X.globalCompositeOperation = 'lighter'; const xx = lerp(0, 1150, sw); X.fillStyle = 'rgba(255,240,190,.55)'; X.beginPath(); X.moveTo(xx, 985); X.lineTo(xx + 90, 985); X.lineTo(xx - 10, 1212); X.lineTo(xx - 100, 1212); X.closePath(); X.fill(); X.restore(); }
    for (let k = 0; k < 5; k++) { const u = p(t, T.untadas + k * .08, .5); sparkle(CUPS[4 + (k % 4)][0] + 30, CUPS[4 + (k % 4)][1] - 20, .7 * Math.sin(u * Math.PI)); }
    // copo do liquidificador derramando
    const inA = E.o(p(t, T.despeja - .2, .4)), outA = E.i(p(t, cupT(7) + .25, .45));
    if (inA > 0 && outA < 1) {
      let tx = CUPS[0][0];
      for (let k = 1; k < 8; k++) { const u = E.io(p(t, cupT(k) - .1, .1)); tx = lerp(tx, CUPS[k][0], u); }
      const ty = CUPS[0][1];
      const lx = tx + 26 - 900 * outA - 500 * (1 - inA), ly = 720 - 60 * outA, tilt = 1.95 * E.io(p(t, T.despeja - .1, .35)) * (1 - outA);
      let cyT = ty; for (let k = 1; k < 8; k++) cyT = lerp(cyT, CUPS[k][1], E.io(p(t, cupT(k) - .1, .1)));
      stream(lx, ly + 8, tx, cyT - 6, 22, '#f7e3a6', p(t, cupT(0) - .1, .1) * (1 - p(t, cupT(7) + .2, .08)), t);
      pourer(lx, ly, tilt, false, () => {
        X.save(); X.scale(.62, .62);
        surf(poly([0, 0, 500, 0, 422, 410, 78, 410]), 0, 0, 500, 410, ['#fffdf2', '#f7e3a6', '#c9a35a'], { hatch: false, specA: .2, rim: false, lw: 1.5 });
        X.save(); X.globalAlpha = .5; X.fillStyle = 'rgba(230,245,255,.7)'; X.beginPath(); X.moveTo(0, 0); X.lineTo(500, 0); X.lineTo(480, 100); X.lineTo(20, 100); X.closePath(); X.fill(); X.restore();
        line([50, 40, 110, 380], 16, 'rgba(255,255,255,.75)');
        surf(poly([465, 45, 540, 60, 556, 80, 556, 290, 540, 318, 430, 338, 436, 290, 500, 282, 506, 100, 472, 94]), 430, 45, 126, 293, DARK, { hatch: false, lw: 1.5 });
        X.restore();
      });
    }
    // ¾ em destaque
    const q = E.back(p(t, T.tres - .05, .4)) * (1 - E.i(p(t, T.forno - .6, .25))); if (q > 0) {
      X.save(); X.translate(790, 560); X.scale(q, q); X.rotate(Math.sin(t * 1.6) * .02);
      shadow(8, 14, 160, 160, .3);
      surf(ell(0, 0, 160, 160), -160, -160, 320, 320, CREAM, { specA: .4, lw: 1.1 });
      surf(poly([-130, -70, -10, -70, -26, 90, -114, 90]), -130, -70, 120, 160, STEEL, { hatch: false, specA: .5 });
      const fq = E.o(p(t, T.tres + .1, .4)) * .75; X.save(); X.beginPath(); poly([-124, -64, -16, -64, -30, 84, -110, 84])(); X.clip(); const yq = 84 - 148 * fq; const gq = X.createLinearGradient(0, yq, 0, 84); gq.addColorStop(0, '#fff6d6'); gq.addColorStop(1, '#dcb866'); X.fillStyle = gq; X.fillRect(-140, yq, 140, 200); X.restore();
      X.save(); X.setLineDash([10, 8]); line([-150, 84 - 148 * .75, 0, 84 - 148 * .75], 5, RED); X.restore();
      txt('¾', 72, -6, 150, { fill: RED, sw: 14, inner: ['#ffffff', 6] });
      txt('da forminha', 70, 100, 26, { maxW: 150 });
      X.restore();
      ring(t, 790, 560, T.tres, 160, 300, RED, .5);
    }
    X.restore();
  }

  // ---------- 6. forno (origem 0,1940) ----------
  function ovenD(t) {
    if (!vis(80, 2300, 1000, 3200)) return;
    X.save(); X.translate(0, 1940);
    const on = E.o(p(t, T.forno - .03, .3)), gold = E.io(p(t, T.dourar - .15, .6)) * .85 + .15 * p(t, T.duzentos, 2.6);
    glow(540, 950, 700, '255,150,50', .22 * on);
    surf(rr(100, 388, 880, 846, 26), 100, 388, 880, 846, STEEL, { specA: .5 });
    X.save(); X.beginPath(); X.roundRect(100, 388, 880, 846, 26); X.clip(); for (let k = 0; k < 30; k++) line([100 + k * 30, 388, 100 + k * 30, 1234], 2, k % 3 ? 'rgba(255,255,255,.22)' : 'rgba(60,70,80,.08)'); X.restore();
    // painel
    surf(rr(130, 410, 820, 230, 20), 130, 410, 820, 230, ['#4a4f57', '#24272c', '#0d0e10'], { hatch: false, specA: .25 });
    const v = Math.round(200 * E.o(p(t, T.forno + .05, T.graus - T.forno))), m = Math.round(25 * E.o(p(t, T.vinte - .05, T.minutos - T.vinte + .25)));
    X.save(); if (on > 0) { X.shadowColor = 'rgba(255,150,40,.9)'; X.shadowBlur = 24 * on; }
    X.globalAlpha = .25 + .75 * on; txt(on > 0 ? `${v}°` : '---', 330, 528, 128, { fill: '#ffb23d', maxW: 330, w: 800 });
    txt(t > T.vinte - .1 ? `${m} min` : (on > 0 ? '0 min' : '--'), 750, 528, 96, { fill: '#ffd166', maxW: 330, w: 800 });
    X.restore();
    line([540, 430, 540, 620], 3, 'rgba(255,255,255,.15)');
    ring(t, 330, 525, T.graus, 60, 220, '#ffb23d', .5); ring(t, 750, 525, T.minutos, 60, 220, '#ffd166', .5);
    // porta
    surf(rr(130, 664, 820, 556, 22), 130, 664, 820, 556, STEEL, { specA: .4 });
    shadow(540, 726, 330, 10, .3);
    [270, 810].forEach(x => surf(rr(x - 14, 680, 28, 40, 6), x - 14, 680, 28, 40, STEEL, { hatch: false, spec: false, lw: .7 }));
    surf(rr(200, 676, 680, 30, 15), 200, 676, 680, 30, ['#ffffff', '#c4ccd4', '#69727c'], { hatch: false, specA: 1 });
    // janela de vidro com o interior
    X.save(); X.beginPath(); X.roundRect(200, 746, 680, 420, 26); X.clip();
    const ig = X.createLinearGradient(0, 746, 0, 1166); ig.addColorStop(0, mix('#2a1d14', '#ffb347', on * .9)); ig.addColorStop(1, mix('#120c08', '#c2551a', on * .9)); X.fillStyle = ig; X.fillRect(200, 746, 680, 420);
    X.beginPath(); for (let k = 0; k <= 16; k++) X.lineTo(240 + k * 37.5, 790 + (k % 2 ? 18 : 0)); X.lineWidth = 9; X.strokeStyle = mix('#4a2c1c', '#ff5a1f', on); X.stroke(); X.lineWidth = 3; X.strokeStyle = `rgba(255,230,150,${on * .8})`; X.stroke();
    glow(540, 900, 380, '255,200,90', .5 * on);
    line([210, 1090, 870, 1090], 6, 'rgba(60,40,30,.8)');
    const rise = .72 + .28 * E.io(p(t, T.duzentos, T.dourar - T.duzentos + .2));
    [[300, 0], [446, 1], [592, 2], [738, 3]].forEach(([x, k]) => pao(x + 2, 1068 - 46 * rise, 64 * rise, gold, { seed: k * 3, lw: .8 }));
    surf(rr(230, 1062, 620, 40, 8), 230, 1062, 620, 40, DARK, { hatch: false, spec: false });
    // ar quente tremulando
    for (let k = 0; k < 5; k++) { const u = (t * .6 + k / 5) % 1; X.save(); X.globalAlpha = .25 * on * Math.sin(u * Math.PI); X.strokeStyle = '#fff0c0'; X.lineWidth = 4; X.beginPath(); for (let s = 0; s < 8; s++) { const yy = 1000 - u * 160 - s * 12; X.lineTo(280 + k * 120 + Math.sin(yy * .08 + t * 3) * 8, yy); } X.stroke(); X.restore(); }
    X.restore();
    X.lineWidth = LW * 1.1; X.strokeStyle = INK; X.beginPath(); X.roundRect(200, 746, 680, 420, 26); X.stroke();
    X.save(); X.globalAlpha = .55; X.strokeStyle = '#ffffff'; X.lineWidth = 12; X.lineCap = 'round'; X.beginPath(); X.moveTo(250, 1080); X.lineTo(400, 790); X.stroke(); X.lineWidth = 6; X.beginPath(); X.moveTo(300, 1100); X.lineTo(450, 810); X.stroke(); X.restore();
    // dourar: raios e faíscas
    const dl = p(t, T.dourar - .05, .3) * (1 - p(t, T.sai, .3));
    if (dl > 0) { rays(540, 960, 260, 520, 16, t * .5, .35 * dl, '255,210,100'); for (let k = 0; k < 8; k++) { const u = (t * .9 + k / 8) % 1; sparkle(260 + k * 80, 1000 - 160 * u - (k % 2) * 40, .8 * Math.sin(u * Math.PI) * dl); } }
    ring(t, 540, 960, T.dourar, 120, 420, '#ffd24a', .7);
    if (on > 0) { const bl = Math.sin(p(t, T.forno - .03, .3) * Math.PI); glow(540, 950, 500, '255,230,160', .4 * bl); }
    X.restore();
  }

  // ---------- 7. pão aberto (origem 1080,1040) ----------
  function closeE(t) {
    if (t < T.dourar - .8 || !vis(1080, 1500, 2200, 2300)) return;
    X.save(); X.translate(1080, 1040);
    // guardanapo xadrez
    X.save(); X.translate(190, 1120); X.rotate(-.25); X.beginPath(); X.rect(-150, -110, 300, 220); X.fillStyle = '#ffffff'; X.fill(); X.clip(); X.fillStyle = 'rgba(229,57,53,.75)'; for (let k = 0; k < 8; k++) { X.fillRect(-150 + k * 40, -110, 20, 220); X.fillRect(-150, -110 + k * 40, 300, 20); } X.restore();
    X.save(); X.translate(190, 1120); X.rotate(-.25); X.lineWidth = LW; X.strokeStyle = INK; X.strokeRect(-150, -110, 300, 220); X.restore();
    // tábua de madeira
    shadow(560, 1218, 450, 20, .35);
    surf(rr(110, 1110, 900, 90, 44), 110, 1110, 900, 90, WOOD, { spec: false });
    surf(rr(110, 1056, 900, 112, 52), 110, 1056, 900, 112, WOODL, { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(110, 1056, 900, 112, 52); X.clip(); X.strokeStyle = 'rgba(120,64,24,.35)'; X.lineWidth = 2.5; for (let k = 0; k < 5; k++) { X.beginPath(); for (let x = 110; x <= 1010; x += 20) X.lineTo(x, 1072 + k * 20 + Math.sin(x * .02 + k * 1.7) * 6); X.stroke(); } X.fillStyle = 'rgba(110,60,20,.45)'; X.beginPath(); X.ellipse(760, 1110, 16, 8, 0, 0, TAU); X.fill(); X.restore();
    X.fillStyle = '#c8dfe9'; X.beginPath(); X.ellipse(960, 1112, 22, 14, 0, 0, TAU); X.fill(); X.lineWidth = LW * .8; X.strokeStyle = INK; X.stroke();
    const cx = 540, cy = 860, r = 240;
    const sp = E.o(p(t, T.puxando - .12, .8)), dx = 175 * sp + Math.sin(p(t, T.puxando - .12, 1.2) * 14) * 8 * (1 - p(t, T.puxando, 1.4)) * (sp > 0 ? 1 : 0);
    const cr = p(t, T.crocante - .03, .25);
    if (sp <= 0) {
      pao(cx, cy, r, .95, { seed: 11, cracks: cr });
    } else {
      shadow(cx, cy + r * .84, r * 1.05 + dx, r * .16, .35);
      [-1, 1].forEach(d => {
        X.save(); X.translate(cx + d * dx, cy + r * .8); X.rotate(d * .14 * sp); X.translate(-cx, -cy - r * .8);
        X.save(); X.beginPath(); X.rect(d < 0 ? cx - r - 40 : cx, cy - r - 40, r + 40, r * 2 + 80); X.clip(); pao(cx, cy, r, .95, { seed: 11, noShadow: true, cracks: 1 }); X.restore();
        miolo(cx, cy, 26 + 70 * sp, r * .8);
        X.restore();
      });
      // fios de queijo esticando
      const fw = 26 + 70 * sp;
      [[-95, 16, 1.0], [-40, 22, 1.3], [10, 14, .8], [62, 20, 1.15], [110, 12, .9]].forEach(([dy, w0, sg], k) => {
        const y0 = cy + dy, a0 = cx - dx + fw * .45, a1 = cx + dx - fw * .45;
        if (a1 - a0 < 4) return;
        const sag = (18 + 70 * sp) * sg + Math.sin(t * 11 + k * 1.7) * 9 * (1 - p(t, T.dentro + .3, .9));
        const w = Math.max(9, w0 * (1 - .45 * sp));
        const pth = () => { X.beginPath(); X.moveTo(a0, y0); X.bezierCurveTo(a0 + (a1 - a0) * .25, y0 + sag, a0 + (a1 - a0) * .75, y0 + sag * (k % 2 ? .8 : 1.1), a1, y0 + (k % 2 ? 6 : -4)); };
        X.save(); X.lineCap = 'round'; pth(); X.lineWidth = w + 6; X.strokeStyle = INK; X.stroke(); pth(); X.lineWidth = w; X.strokeStyle = '#ffd24a'; X.stroke();
        X.translate(0, w * .18); pth(); X.lineWidth = w * .45; X.strokeStyle = '#f2b52a'; X.stroke(); X.translate(0, -w * .45); pth(); X.lineWidth = w * .3; X.strokeStyle = 'rgba(255,255,235,.9)'; X.stroke(); X.restore();
      });
      steam(cx, cy - 140, 240, t, 4, .75, 34);
    }
    if (sp <= 0) steam(cx, cy - 200, 200, t, 3, .55, 60);
    // crocância: farelos e faíscas
    if (cr > 0 && cr < 1 || (t > T.crocante && t < T.crocante + .9)) {
      const u = p(t, T.crocante - .03, .8);
      for (let k = 0; k < 16; k++) { const a = -Math.PI * (.1 + .8 * rnd(k * 3.3)), v = 260 + 260 * rnd(k); const x = cx + Math.cos(a) * (r * .9 + v * u), y = cy + Math.sin(a) * (r * .8 + v * u) + 500 * u * u; X.save(); X.globalAlpha = 1 - u; X.translate(x, y); X.rotate(k + u * 8); surf(poly([-9, -6, 8, -8, 10, 6, -6, 9]), -10, -9, 20, 18, PAO1, { hatch: false, rim: false, spec: false, lw: .5 }); X.restore(); }
      for (let k = 0; k < 7; k++) sparkle(cx + Math.cos(k * .9 - 2.6) * (r + 40 + 60 * u), cy + Math.sin(k * .9 - 2.6) * (r * .86 + 40 + 60 * u), Math.sin(u * Math.PI));
      ring(t, cx, cy, T.crocante, r, r + 200, '#ffd24a', .5);
    }
    // brilho na casca ("por fora")
    const gl = p(t, T.fora - .05, .55); if (gl > 0 && gl < 1 && sp <= 0) { X.save(); X.beginPath(); paoPath(cx, cy, r)(); X.clip(); X.globalCompositeOperation = 'lighter'; const xx = lerp(cx - r - 100, cx + r + 100, gl); X.fillStyle = 'rgba(255,240,190,.55)'; X.beginPath(); X.moveTo(xx - 40, cy - r); X.lineTo(xx + 40, cy - r); X.lineTo(xx - 60, cy + r); X.lineTo(xx - 140, cy + r); X.closePath(); X.fill(); X.restore(); }
    if (t > T.dentro - .05) for (let k = 0; k < 6; k++) { const u = p(t, T.dentro + k * .06, .7); sparkle(cx + (k - 2.5) * 40, cy - 60 + Math.sin(k * 2) * 70 - 40 * u, .8 * Math.sin(u * Math.PI)); }
    X.restore();
  }

  // ---------- 8. CTA (origem 2400,1040) ----------
  function phone(t) {
    X.save(); X.translate(280, 790); X.rotate(-.05 + Math.sin(t * 1.4) * .012);
    shadow(14, 372, 170, 18, .35);
    surf(rr(-172, -352, 344, 704, 52), -172, -352, 344, 704, DARK, { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(-152, -330, 304, 660, 38); X.clip();
    X.fillStyle = '#f1e9dd'; X.fillRect(-152, -330, 304, 660);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,160,130,.18)'; X.beginPath(); X.arc(-150 + rnd(k) * 300, -320 + rnd(k * 3) * 650, 6, 0, TAU); X.fill(); }
    const hg = X.createLinearGradient(0, -330, 0, -220); hg.addColorStop(0, '#2fbf6a'); hg.addColorStop(1, '#178a46'); X.fillStyle = hg; X.fillRect(-152, -330, 304, 112);
    surf(ell(-100, -268, 30, 30), -130, -298, 60, 60, ['#ffffff', '#f2f2f2', '#c8c8c8'], { hatch: false, lw: .6 });
    txt('🧀', -100, -268, 30);
    txt('Receitas', -58, -284, 30, { align: 'left', fill: '#ffffff', maxW: 190 }); txt('grupo · 2.481 membros', -58, -250, 17, { align: 'left', fill: 'rgba(255,255,255,.85)', w: 600, maxW: 190 });
    const B = [[T.grupo, -1, 'Receita nova! 🧀', -170], [T.receitas, -1, 'Pão de queijo 😍', -98], [T.whats - .15, 1, 'Quero!!', -26], [T.link, 1, 'Entrei! 🙌', 46]];
    B.forEach(([t0, side, s, y]) => { const a = E.back(p(t, t0 - .05, .35)); if (a <= 0) return; X.save(); const bx = side < 0 ? -132 : 132; X.translate(bx, y); X.scale(a, a); X.font = FONT(22, 700); const w = Math.min(230, X.measureText(s).width + 36); const x0 = side < 0 ? 0 : -w;
      X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.roundRect(x0 + 3, -22, w, 50, 18); X.fill(); X.fillStyle = side < 0 ? '#ffffff' : '#d4f8c9'; X.beginPath(); X.roundRect(x0, -25, w, 50, 18); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.35)'; X.stroke();
      txt(s, x0 + 18, 0, 22, { align: 'left', w: 700, maxW: w - 30 }); X.restore(); });
    // botão entrar
    const press = bump(t, T.whats, .25), ba = E.back(p(t, T.grupo + .1, .4));
    if (ba > 0) { X.save(); X.translate(0, 200); X.scale(ba * (1 - .08 * press), ba * (1 - .08 * press)); surf(rr(-128, -36, 256, 72, 36), -128, -36, 256, 72, REDP, { hatch: false, lw: .9 }); txt('ENTRAR NO GRUPO', 0, 2, 24, { fill: '#ffffff', maxW: 220 }); X.restore(); }
    X.restore();
    ring(t, 0, 200, T.whats, 30, 150, '#ffffff', .5);
    X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.roundRect(-152, -330, 304, 660, 38); X.stroke();
    surf(rr(-50, -344, 100, 20, 10), -50, -344, 100, 20, DARK, { hatch: false, spec: false, rim: false, lw: .5 });
    X.save(); X.globalAlpha = .35; X.strokeStyle = '#ffffff'; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-120, 260); X.lineTo(100, -300); X.stroke(); X.restore();
    // ícone de conversa verde genérico
    const ic = E.back(p(t, T.entra + .05, .45)); if (ic > 0) { X.save(); X.translate(150, -340); X.scale(ic, ic); X.rotate(Math.sin(t * 2.2) * .06);
      shadow(4, 70, 60, 10, .3); surf(ell(0, 0, 66, 66), -66, -66, 132, 132, GREEN, { hatch: false, specA: .7, lw: 1.1 });
      surf(() => { X.moveTo(-34, -24); X.quadraticCurveTo(-34, -40, -18, -40); X.lineTo(18, -40); X.quadraticCurveTo(34, -40, 34, -24); X.lineTo(34, 6); X.quadraticCurveTo(34, 22, 18, 22); X.lineTo(-6, 22); X.lineTo(-26, 40); X.lineTo(-22, 22); X.quadraticCurveTo(-34, 22, -34, 6); X.closePath(); }, -34, -40, 68, 80, ['#ffffff', '#f4fff6', '#cfe9d6'], { hatch: false, rim: false, lw: .7 });
      [-14, 0, 14].forEach((dx, k) => { X.fillStyle = '#1f9d55'; X.beginPath(); X.arc(dx, -9 - 4 * Math.max(0, Math.sin(t * 8 - k)), 5, 0, TAU); X.fill(); });
      const nb = E.back(p(t, T.receitas, .3)); if (nb > 0) { X.save(); X.translate(50, -50); X.scale(nb, nb); surf(ell(0, 0, 24, 24), -24, -24, 48, 48, REDP, { hatch: false, lw: .7 }); txt('+1', 0, 1, 22, { fill: '#ffffff' }); X.restore(); }
      X.restore(); }
    X.restore();
  }
  function cardText(t) {
    X.save(); X.translate(720, 690); X.rotate(.03 + Math.sin(t * 1.2) * .008); X.scale(E.back(p(t, T.entra, .45)), E.back(p(t, T.entra, .45))); X.translate(-720, -690);
    X.fillStyle = 'rgba(60,8,8,.3)'; X.beginPath(); X.roundRect(492, 484, 470, 440, 34); X.fill();
    surf(rr(480, 470, 470, 440, 34), 480, 470, 470, 440, CREAM, { specA: .4 });
    const L = [['Entra no grupo', 548, 46, INK, T.entra], ['de receitas no', 610, 46, INK, T.receitas], ['WhatsApp', 690, 70, RED, T.whats]];
    L.forEach(([s, y, sz, c, t0]) => { const a = E.o(p(t, t0 - .05, .3)); if (a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(-30 * (1 - a), 0); txt(s, 512, y, sz, { align: 'left', fill: c, maxW: 410 }); X.restore(); });
    const pa = E.back(p(t, T.link - .05, .4)), pul = 1 + .08 * bump(t, T.bio, .3);
    if (pa > 0) { X.save(); X.translate(715, 812); X.scale(pa * pul, pa * pul); surf(rr(-210, -46, 420, 92, 46), -210, -46, 420, 92, REDP, { hatch: false, lw: 1 }); txt('👉 link na bio', 0, 2, 44, { fill: '#ffffff', maxW: 380 }); X.restore(); }
    X.restore();
  }
  function arrowUp(x, y, s, a) {
    if (s <= 0 || a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    surf(poly([0, -70, 62, 0, 24, 0, 24, 60, -24, 60, -24, 0, -62, 0]), -62, -70, 124, 130, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: 1.1 });
    X.restore();
  }
  function utensils(t) {
    const a0 = T.produtos;
    surf(rr(100, 344, 880, 24, 12), 100, 344, 880, 24, GOLD, { hatch: false, specA: .9 });
    [100, 980].forEach(x => surf(ell(x, 356, 20, 20), x - 20, 336, 40, 40, GOLD, { hatch: false, lw: .8 }));
    const hang = (x, t0, draw, ph) => {
      const s = E.back(p(t, t0 - .05, .45)); if (s <= 0) return;
      const sw = .35 * Math.exp(-(t - t0) * 2.5) * Math.sin((t - t0) * 7) + .04 * Math.sin(t * 1.8 + ph);
      X.save(); X.translate(x, 360); X.scale(s, s); X.rotate(sw);
      X.lineWidth = LW * 2.2; X.strokeStyle = INK; X.lineCap = 'round'; X.beginPath(); X.moveTo(0, -6); X.quadraticCurveTo(18, 10, 0, 30); X.stroke(); X.lineWidth = LW; X.strokeStyle = '#d8b04a'; X.stroke();
      draw(); X.restore();
    };
    hang(250, a0, () => {                      // frigideira de cobre
      surf(rr(-16, 24, 32, 130, 12), -16, 24, 32, 130, WOOD, { hatch: false, spec: false });
      X.fillStyle = '#e9f1f5'; X.beginPath(); X.arc(0, 44, 8, 0, TAU); X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
      surf(ell(0, 280, 140, 140), -140, 140, 280, 280, COPPER, { specA: .8 });
      surf(ell(0, 280, 104, 104), -104, 176, 208, 208, ['#ffe2c4', '#e8995e', '#a3582a'], { hatch: false, rim: false, lw: .6, specA: .6 });
      for (let k = 1; k < 4; k++) { X.strokeStyle = 'rgba(255,240,220,.35)'; X.lineWidth = 2; X.beginPath(); X.arc(0, 280, 104 - k * 22, 0, TAU); X.stroke(); }
    }, 0);
    hang(540, a0 + .15, () => {                // espátula de madeira
      surf(rr(-14, 24, 28, 210, 12), -14, 24, 28, 210, WOODL, { hatch: false });
      surf(() => X.roundRect(-58, 226, 116, 150, [20, 20, 40, 40]), -58, 226, 116, 150, WOODL, { specA: .4 });
      [-24, 0, 24].forEach(x => surf(rr(x - 6, 258, 12, 86, 6), x - 6, 258, 12, 86, ['#8a5428', '#6e3c14', '#4a250a'], { hatch: false, spec: false, rim: false, lw: .6 }));
    }, 1.7);
    hang(810, T.cozinha, () => {               // batedor de arame
      surf(rr(-17, 24, 34, 140, 14), -17, 24, 34, 140, STEEL, { hatch: false, specA: .9 });
      [44, 30, 16, 4].forEach((rx, k) => { const pth = () => { X.beginPath(); X.moveTo(-6, 160); X.bezierCurveTo(-rx * 1.7, 240, -rx * 1.4, 380, 0, 384); X.bezierCurveTo(rx * 1.4, 380, rx * 1.7, 240, 6, 160); }; pth(); X.lineWidth = 7 + LW; X.strokeStyle = INK; X.stroke(); pth(); X.lineWidth = 5; X.strokeStyle = k % 2 ? '#c4ccd4' : '#eef2f5'; X.stroke(); });
    }, 3.1);
    for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; sparkle(160 + k * 150, 420 + (k % 2) * 180 - 50 * u, .7 * Math.sin(u * Math.PI) * p(t, a0, .4)); }
  }
  function ctaF(t) {
    if (!vis(2340, 1100, 3500, 2300)) return;
    X.save(); X.translate(2400, 1040);
    glow(540, 760, 620, '255,230,200', .25);
    const out1 = E.i(p(t, T.produtos - .3, .3));
    if (out1 < 1) {
      X.save(); X.translate(-1100 * out1, 0);
      X.save(); X.translate(540, 720); X.scale(1.12, 1.12); X.translate(-540, -720);
      X.save(); X.translate(280, 1130); X.translate(0, 900 * (1 - E.back(p(t, T.entra - .12, .5)))); X.translate(-280, -1130); phone(t); X.restore();
      cardText(t);
      X.restore();
      const ar = E.back(p(t, T.bio - .08, .35)); arrowUp(905, 385 - 10 * Math.abs(Math.sin(t * 6)), ar * .72, 1);
      if (t > T.bio) ring(t, 905, 375, T.bio, 20, 80, '#ffffff', .5);
      X.restore();
    }
    const in2 = E.o(p(t, T.produtos - .15, .45));
    if (in2 > 0) {
      X.save(); X.translate(1100 * (1 - in2), 60);
      utensils(t);
      const c2 = E.back(p(t, T.produtos - .05, .45));
      X.save(); X.translate(540, 880); X.scale(c2, c2); X.rotate(-.015); X.translate(-540, -880);
      X.fillStyle = 'rgba(60,8,8,.3)'; X.beginPath(); X.roundRect(100, 792, 900, 190, 30); X.fill();
      surf(rr(90, 780, 900, 190, 30), 90, 780, 900, 190, CREAM, { specA: .35 });
      txt('Produtos de cozinha', 540, 838, 56, { maxW: 840 });
      const l2 = E.o(p(t, T.que - .05, .3)); if (l2 > 0) { X.save(); X.globalAlpha *= l2; X.font = FONT(46); const w1 = X.measureText('que eu uso ').width, w2 = X.measureText('→ link na bio').width, x0 = 540 - (w1 + w2) / 2; txt('que eu uso ', x0, 916, 46, { align: 'left' }); txt('→ link na bio', x0 + w1, 916, 46, { align: 'left', fill: RED }); X.restore(); }
      X.restore();
      // nome digitado com cursor e sublinhado
      const nm = E.back(p(t, T.tambem - .2, .35));
      if (nm > 0) {
        X.save(); X.translate(540, 1090); X.scale(nm, nm);
        X.fillStyle = 'rgba(60,8,8,.3)'; X.beginPath(); X.roundRect(-382, -62, 780, 140, 28); X.fill();
        surf(rr(-390, -70, 780, 140, 28), -390, -70, 780, 140, ['#ffffff', '#fffaf0', '#efe2c8'], { hatch: false, specA: .4 });
        const s = '@receitandoia', n = Math.floor(s.length * p(t, T.tambem, Math.max(.3, T.bio2 - T.tambem - .05))), sh = s.slice(0, n);
        X.font = FONT(80); X.textAlign = 'left'; X.textBaseline = 'middle';
        const full = X.measureText(s).width, w = X.measureText(sh).width, x0 = -full / 2;
        X.fillStyle = INK; X.fillText(sh, x0, -4);
        if (Math.floor(t * 2.4) % 2 === 0 || n < s.length) { X.fillStyle = RED; X.fillRect(x0 + w + 6, -44, 8, 80); }
        const ul = E.o(p(t, T.bio2 - .05, .4)); if (ul > 0) line([x0, 48, x0 + full * ul, 48], 9, RED);
        X.restore();
        if (t > T.bio2) for (let k = 0; k < 6; k++) { const u = (t - T.bio2) * 1.4 + k / 6; sparkle(540 + Math.cos(k * 1.05 + t) * 430, 1090 + Math.sin(k * 1.05 + t) * 110, .6 * (.6 + .4 * Math.sin(u * 5))); }
      }
      X.restore();
    }
    X.restore();
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d');
      DUR = ctx.b - ctx.a;
      const R = i => Math.max(0, ctx.rel(i));
      Object.assign(T, {
        para: R(0), comprar: R(2), pao: R(3), congelado: R(6), esse: R(7), liqui: R(11), gostoso: R(15), padaria: R(19),
        bate: R(20), liqui2: R(22), dois: R(23), ovos: R(24), uma: R(25), leite: R(28), meia: R(29), oleo: R(32), duas: R(33),
        polvilho: R(36), azedo: R(37), uma2: R(38), queijo: R(41), parmesao: R(42), ralado: R(43), pitada: R(46), sal: R(48),
        bate2: R(49), lisinho: R(52), despeja: R(53), forminhas: R(55), untadas: R(56), tres: R(58), quartos: R(59),
        forno: R(60), duzentos: R(62), graus: R(63), vinte: R(66), cinco: R(68), minutos: R(69), dourar: R(71),
        sai: R(72), crocante: R(73), fora: R(75), puxando: R(77), dentro: R(79), entra: R(80), grupo: R(82), receitas: R(84),
        whats: R(86), link: R(88), bio: R(91), produtos: R(94), cozinha: R(96), que: R(97), uso: R(99), tambem: R(100), bio2: R(103)
      });
      // nível do copo: [início, duração, +nível, cor]
      STEPS.push([T.dois + .15, .3, .06, '#f5b82e'], [T.ovos + .15, .3, .06, '#f5b82e'], [T.leite + .05, .7, .2, '#fbecc0'], [T.oleo + .05, .5, .08, '#f8df96'],
        [T.polvilho + .1, .6, .18, '#f6ecd2'], [T.parmesao + .1, .9, .1, '#f7e09a'], [T.sal + .05, .4, .015, '#f7e09a']);
      // câmera: [início, fim, cx, cy, zoom]
      KEYS.push(
        [0, T.congelado, 540, 975, 1.36],
        [T.esse - .05, T.liqui - .1, 690, 900, .92],
        [T.liqui + .2, T.gostoso - .4, 680, 900, .95],
        [T.gostoso - .4, T.gostoso - .05, 1640, 940, 1.0],
        [T.gostoso, T.bate - .2, 1640, 930, 1.05],
        [T.bate - .2, T.bate + .3, 540, 950, 1.0],
        [T.bate + .3, T.sal + .2, 540, 935, 1.025],
        [T.bate2 - .1, T.bate2 + .25, 540, 820, 1.06],
        [T.bate2 + .25, T.despeja - .2, 540, 810, 1.09],
        [T.despeja - .2, T.despeja + .3, 540, 2000, 1.0],
        [T.despeja + .3, T.forno - .25, 545, 1990, 1.035],
        [T.forno - .25, T.forno + .25, 540, 2874, 1.12],
        [T.minutos, T.dourar + .3, 540, 2833, 1.2],
        [T.sai - .2, T.sai + .2, 1620, 2000, 1.0],
        [T.crocante, T.dentro + .4, 1620, 1970, 1.1],
        [T.entra - .3, T.entra + .1, 2940, 2000, 1.0],
        [T.entra + .1, DUR, 2950, 1990, 1.035]
      );
      PUN.push([T.para, .05], [T.pao, .05], [T.congelado, .09], [T.liqui, .05], [T.padaria, .05], [T.bate2, .04], [T.tres, .03], [T.crocante, .05], [T.bio, .03]);
      SHK.push([T.congelado, 14, .4], [T.liqui, 10, .3], [T.padaria, 8, .25], [T.bate2 + .05, 5, 1.3], [T.crocante, 7, .3]);
      const S = [
        [T.para, 'impact', .2], [.25, 'thud', .22], [T.pao, 'pop', .25], [T.congelado, 'stamp', .26], [T.congelado + .02, 'shatter', .12], [T.congelado + .55, 'swish', .2],
        [T.esse - .05, 'whoosh', .18], [T.esse + .27, 'thud', .22], [T.liqui, 'shimmer', .15], [T.gostoso - .4, 'whoosh', .16], [T.gostoso, 'shimmer', .25], [T.padaria, 'stamp', .3],
        [T.bate - .2, 'whoosh', .16], [T.liqui2, 'pop', .25], [T.liqui2 + .05, 'pop2', .14],
        [T.dois, 'snap', .25], [T.ovos, 'snap', .25], [T.uma, 'swish', .12], [T.leite, 'drop', .25], [T.meia, 'swish', .12], [T.oleo, 'drop', .22],
        [T.duas, 'swish', .12], [T.polvilho, 'swish', .18], [T.azedo, 'whoosh', .16], [T.uma2, 'pop', .15], [T.parmesao, 'swish', .1], [T.ralado, 'swish', .1],
        [T.pitada, 'pop', .15], [T.sal, 'tick', .18], [T.sal + .12, 'tick', .14], [T.sal + .24, 'tick', .12],
        [T.bate2, 'click', .35], [T.bate2 + .08, 'spin', .3], [T.lisinho, 'shimmer', .25],
        [T.despeja - .2, 'whoosh', .18], [T.untadas, 'shimmer', .18], [T.tres, 'ding', .25],
        [T.forno - .25, 'whoosh', .18], [T.forno, 'click', .3], [T.graus, 'ding', .2], [T.minutos, 'ding', .2], [T.dourar, 'shimmer', .3],
        [T.sai - .2, 'whoosh', .18], [T.crocante, 'snap', .35], [T.fora, 'shimmer', .15], [T.puxando, 'spin', .3], [T.dentro, 'pop2', .2],
        [T.entra - .3, 'whoosh', .2], [T.entra, 'pop', .2], [T.grupo, 'notif', .25], [T.receitas, 'pop2', .16], [T.whats, 'click', .25],
        [T.link, 'pop', .2], [T.bio, 'ding', .25], [T.produtos - .3, 'whoosh', .18], [T.produtos, 'pop', .2], [T.produtos + .15, 'pop2', .16],
        [T.cozinha, 'pop', .18], [T.que, 'pop2', .14], [T.bio2, 'ding', .22]
      ];
      ITENS.forEach(([, k]) => S.push([T[k] + .05, 'tick', .14]));
      for (let k = 0; k < 8; k++) S.push([cupT(k), 'drop', .08]);
      for (let k = 0; k < 13; k += 2) S.push([T.tambem + k / 13 * (T.bio2 - T.tambem - .05), 'key', .08]);
      for (let k = 0; k < 5; k++) S.push([T.forno + .05 + k * .16, 'blip', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v * (['impact', 'stamp', 'thud', 'shatter', 'snap', 'boom'].includes(n) ? .5 : .63)));
    },
    seek(t) {
      const [cx, cy, z, sx, sy] = cam(t);
      LW = 4.2 / z * Math.min(z, 1.2);
      V = { x0: cx - 560 / z, x1: cx + 560 / z, y0: cy - 980 / z, y1: cy + 980 / z };
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#c8dfe9'; X.fillRect(0, 0, 1080, 1920);
      X.setTransform(z, 0, 0, z, 540 - cx * z + sx, 960 - cy * z + sy);
      // fundo
      if (V.x0 < 2300) tiles(V.x0, V.y0, Math.min(V.x1, 2300), V.y1, t);
      if (V.x1 > 2300) redWall(Math.max(V.x0, 2300), V.y0, V.x1, V.y1, t);
      windowA(t); beams(t, 120, 300, 1); beams(t, 1180, 400, .7);
      shelfB(t); corkA(t);
      if (vis(40, 500, 420, 1020)) { postit(300, 560, 70, '#ffe46b', .08, 1 - p(t, T.liqui2 - .1, .2)); postit(110, 840, 70, '#a8e29a', -.07, 1); postit(300, 880, 64, '#9fd6ff', .1, 1); }
      woodSlab(1180, 62); cabinets(1258, 1700);
      stoneSlab(2260, 62); cabinets(2338, 3180, [60, 1020]); floor(3180);
      if (vis(2290, 0, 2350, 3500)) { surf(rr(2296, V.y0 - 20, 48, V.y1 - V.y0 + 40, 4), 2296, V.y0, 48, V.y1 - V.y0, ['#ffffff', '#ece6dc', '#b9ae9c'], { hatch: false, spec: false }); }
      // objetos
      mug(150, 1180, t);
      checklist(t);
      blender(t);
      ingredients(t);
      plateB(t);
      bag(t);
      tinC(t);
      ovenD(t);
      closeE(t);
      ctaF(t);
      // tela: poeira de luz, vinheta, gancho
      X.setTransform(1, 0, 0, 1, 0, 0);
      for (let k = 0; k < 18; k++) { const u = (t * .05 + rnd(k * 9.3)) % 1; X.fillStyle = `rgba(255,250,230,${.35 * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(80 + rnd(k * 2.7) * 920 + Math.sin(t * .8 + k) * 20, 1500 - u * 1300, 2 + rnd(k) * 3, 0, TAU); X.fill(); }
      const hk = 1 - p(t, T.esse - .05, .4);
      if (hk > 0) { const g = X.createLinearGradient(0, 260, 0, 760); g.addColorStop(0, `rgba(20,30,40,${.42 * hk})`); g.addColorStop(1, 'rgba(20,30,40,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 760); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(30,20,10,0)'); vg.addColorStop(1, 'rgba(30,20,10,.3)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      // flash no carimbo
      const fl = 1 - p(t, T.congelado, .18); if (t > T.congelado && fl > 0) { X.fillStyle = `rgba(255,255,255,${.35 * fl})`; X.fillRect(0, 0, 1080, 1920); }
      hookText(t);
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
