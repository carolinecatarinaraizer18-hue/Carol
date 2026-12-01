// Bife suculento — Animação Premium (Canvas 2D). Um mundo só, câmera que anda por uma cozinha rústica de churrasqueiro:
// parede de tijolinho aparente, bancada de granito escuro, armários de nogueira com puxador de cobre.
// ZA prato do gancho · ZB frigideira fria (carne gelada) · ZC geladeira + papel toalha · ZD fogão (azulejo grafite, 2 frigideiras de ferro)
// · ZE tábua grossa (descanso, corte, close) · ZF parede vermelha (CTA). Tudo é função de t (seek determinístico).
const FILME = (() => {
  const INK = '#1E1612', TAU = Math.PI * 2, RED = '#E53935';
  let X, T = {}, TT = 0, LW = 4, DUR = 34, V = { x0: 0, y0: 0, x1: 1080, y1: 1920 }, CZ = 1, CY = 960;
  // paletas [claro, médio, escuro]
  const WOODD = ['#9a6a44', '#5e3a20', '#2c180c'], BOARD = ['#f2c48c', '#c98a4e', '#86501f'], WOODL = ['#e9b47a', '#b77a42', '#74461d'];
  const STEEL = ['#fbfcfd', '#bfc6ce', '#6f7882'], CAST = ['#6c6a68', '#2c2a29', '#090808'], DARK = ['#6a6e76', '#33363c', '#141518'];
  const REDP = ['#ff8a80', '#E53935', '#9e1c19'], GOLD = ['#fff1a8', '#f2c33d', '#b07d12'], COPPER = ['#ffd2a6', '#d9824a', '#86401b'];
  const GREEN = ['#a8eec0', '#2fae6a', '#137043'], HERB = ['#a6d98e', '#4f8a3c', '#1f4418'], CREAM = ['#fffdf6', '#fbf0d8', '#e6d0a6'];
  const RAW = ['#ff9b92', '#d23a46', '#7a1420'], GRAYM = ['#c9bcb4', '#8e7f78', '#4a3f3a'], SEAR = ['#f4b866', '#a9571d', '#4a1d06'];
  const ICE = ['#f4fcff', '#bfe6ff', '#6aa8d8'], SLATE = ['#5d6166', '#33363a', '#141517'];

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
  const SY = wy => 960 + (wy - CY) * CZ;                 // y de tela de um ponto do mundo
  const topFade = wy => cl((SY(wy) - 340) / 150);          // nada perto da faixa da marca d'água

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
      X.save(); X.translate(-d, -d); X.beginPath(); path(); X.lineWidth = d * 1.8; X.strokeStyle = o.rimC || 'rgba(255,190,120,.5)'; X.stroke(); X.restore();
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
    const g = X.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(8,4,2,${a})`); g.addColorStop(1, 'rgba(8,4,2,0)');
    X.fillStyle = g; X.beginPath(); X.arc(0, 0, rx, 0, TAU); X.fill(); X.restore();
  }
  function line(pts, w, col, a = 1) { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.beginPath(); X.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) X.lineTo(pts[i], pts[i + 1]); X.lineWidth = w; X.strokeStyle = col; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.restore(); }
  function sparkle(x, y, s, a = 1, col = '#fff6c8') {
    if (s <= 0 || a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s, s);
    X.beginPath(); X.moveTo(0, -22); X.quadraticCurveTo(3, -3, 22, 0); X.quadraticCurveTo(3, 3, 0, 22); X.quadraticCurveTo(-3, 3, -22, 0); X.quadraticCurveTo(-3, -3, 0, -22);
    X.fillStyle = col; X.fill(); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke(); X.restore();
  }
  function ring(t, x, y, t0, r0, r1, col, d = .7) { const u = p(t, t0, d); if (u <= 0 || u >= 1) return; X.save(); X.globalAlpha *= 1 - u; X.lineWidth = 12 * (1 - u) + 2; X.strokeStyle = col; X.beginPath(); X.arc(x, y, lerp(r0, r1, E.o(u)), 0, TAU); X.stroke(); X.restore(); }
  function rays(x, y, r0, r1, n, rot, a, col = '255,210,120') {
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
  // vapor/fumaça que some antes da faixa da marca d'água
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
    if (u <= 0) return; const a1 = cl(u * 2), a2 = cl(u * 2 - 1);
    X.save(); X.translate(x, y); X.scale(s, s);
    const L = (ax, ay, bx, by, v) => { if (v <= 0) return; const ex = lerp(ax, bx, v), ey = lerp(ay, by, v); line([ax, ay, ex, ey], 64, INK); line([ax, ay, ex, ey], 48, RED); line([ax - 6, ay - 8, lerp(ax, bx, v * .92) - 6, lerp(ay, by, v * .92) - 8], 10, 'rgba(255,190,180,.8)'); };
    L(-w, -h, w, h, E.o(a1)); L(w, -h, -w, h, E.o(a2)); X.restore();
  }
  function check(x, y, s, u) {
    if (u <= 0) return; X.save(); X.translate(x, y); X.scale(s, s);
    shadow(6, 12, 130, 130, .35);
    surf(ell(0, 0, 112, 112), -112, -112, 224, 224, GREEN, { hatch: false, specA: .6, lw: 1.2 });
    const v = E.o(u), P = [-52, 4, -14, 44, 58, -40], q = cl(v * 2), r2 = cl(v * 2 - 1);
    const pts = [P[0], P[1], lerp(P[0], P[2], q), lerp(P[1], P[3], q)]; if (r2 > 0) pts.push(lerp(P[2], P[4], r2), lerp(P[3], P[5], r2));
    line(pts, 34, INK); line(pts, 22, '#ffffff'); X.restore();
  }
  function pill(x, y, s, size, pal, fill = '#ffffff', sc = 1, rot = 0) {
    if (sc <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(sc, sc); X.font = FONT(size);
    const w = X.measureText(s).width + size * 1.2, h = size * 1.6;
    X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.roundRect(-w / 2 + 6, -h / 2 + 8, w, h, h / 2); X.fill();
    surf(rr(-w / 2, -h / 2, w, h, h / 2), -w / 2, -h / 2, w, h, pal, { hatch: false, lw: 1, specA: .45 });
    txt(s, 0, 3, size, { fill, sw: fill === '#ffffff' ? 7 : 0, stroke: 'rgba(30,22,18,.55)' }); X.restore();
  }
  function bigText(s, x, y, size, fill, sc, a, o = {}) {
    if (sc <= 0 || a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.rotate(o.rot || 0); X.scale(sc * (o.sx || 1), sc);
    X.save(); X.globalAlpha *= .4; txt(s, 6, 10, size, { fill: '#000', maxW: o.maxW || 760 }); X.restore();
    txt(s, 0, 0, size, { fill, sw: o.sw || 22, stroke: INK, inner: o.inner || null, maxW: o.maxW || 760 });
    X.restore();
  }

  // ---------- carne ----------
  function stPath(x, y, w, h, sd, wr) {
    return () => { const n = 48; for (let i = 0; i <= n; i++) { const a = i / n * TAU; const r = 1 + .07 * Math.sin(2 * a + sd) + .05 * Math.sin(3 * a + sd * 2.1) + wr * (.05 * Math.sin(11 * a + sd) + .035 * Math.sin(17 * a + sd)); const px = x + Math.cos(a) * w / 2 * r, py = y + Math.sin(a) * h / 2 * r; i ? X.lineTo(px, py) : X.moveTo(px, py); } X.closePath(); };
  }
  function steak(x, y, w, h, o = {}) {
    const sd = o.seed || 1, th = o.th !== undefined ? o.th : h * .28, cook = o.cook || 0, gray = o.gray || 0, frost = o.frost || 0, wr = o.wr || 0;
    if (!o.noShadow) shadow(x, y + h * .42 + th, w * .6, h * .18 + 5, .45);
    let sideC = mix('#a8222e', '#5c2a10', Math.max(cook, o.bot || 0)); sideC = mix(sideC, '#6a5a54', gray); sideC = mix(sideC, '#9cc6e6', frost * .6);
    for (let k = th; k > 0; k -= 3) { X.beginPath(); stPath(x, y + k, w, h, sd, wr)(); X.fillStyle = mix(sideC, '#120604', k / Math.max(1, th) * .5); X.fill(); }
    if (th > 6) { X.save(); X.beginPath(); stPath(x, y + th, w, h, sd, wr)(); X.clip(); X.globalAlpha = .55; X.strokeStyle = mix('#ff9aa0', '#b8a49c', gray); X.lineWidth = 3; X.beginPath(); stPath(x, y + th * .5, w, h, sd, wr)(); X.stroke(); X.restore(); }
    X.beginPath(); stPath(x, y + th, w, h, sd, wr)(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    let pal = mixP(RAW, SEAR, cook); pal = mixP(pal, GRAYM, gray); pal = mixP(pal, ICE, frost * .55);
    const path = stPath(x, y, w, h, sd, wr);
    surf(path, x - w / 2, y - h / 2, w, h, pal, { specA: .3 + .4 * (o.gloss || 0), lw: 1 });
    X.save(); X.beginPath(); path(); X.clip();
    // capa de gordura
    const fat = mix(mix('#fff1e0', '#f0b86a', cook), '#d8ccc4', gray);
    X.globalAlpha = .9; X.lineWidth = h * .2; X.strokeStyle = fat; X.beginPath(); X.ellipse(x, y, w * .5, h * .5, 0, Math.PI * .95, Math.PI * 1.55); X.stroke();
    X.lineWidth = 2; X.strokeStyle = 'rgba(120,60,40,.35)'; X.beginPath(); X.ellipse(x, y, w * .5 - h * .1, h * .4, 0, Math.PI * .98, Math.PI * 1.5); X.stroke(); X.globalAlpha = 1;
    // marmoreio
    const mb = (1 - cook) * (1 - gray * .75);
    if (mb > .02) { X.strokeStyle = `rgba(255,236,226,${.5 * mb})`; X.lineWidth = Math.max(1.5, h * .025); for (let k = 0; k < 5; k++) { X.beginPath(); const yy = y - h * .28 + k * h * .14; for (let s = 0; s <= 8; s++) { const xx = x - w * .42 + s * w * .105; X.lineTo(xx, yy + Math.sin(s * 1.3 + k * 2 + sd) * h * .06 + rnd(k * 9 + s + sd) * h * .04); } X.stroke(); } }
    // crosta selada
    if (cook > .02) {
      X.globalAlpha = cook;
      for (let k = 0; k < 46; k++) { X.fillStyle = k % 3 ? 'rgba(70,26,6,.45)' : 'rgba(255,214,140,.5)'; X.beginPath(); X.arc(x - w * .45 + rnd(k * 3.1 + sd) * w * .9, y - h * .42 + rnd(k * 5.7 + sd) * h * .84, 1.5 + rnd(k) * 3, 0, TAU); X.fill(); }
      if (o.marks !== false) for (let k = 0; k < 4; k++) { const xx = x - w * .36 + k * w * .24; line([xx, y - h * .55, xx - w * .14, y + h * .55], h * .085, 'rgba(58,20,4,.55)'); line([xx + h * .05, y - h * .55, xx - w * .14 + h * .05, y + h * .55], h * .025, 'rgba(255,210,130,.55)'); }
      X.globalAlpha = 1;
    }
    // rugas (bife cinza e encolhido)
    if (wr > 0) { X.strokeStyle = 'rgba(50,38,34,.5)'; X.lineWidth = 3; for (let k = 0; k < 6; k++) { X.beginPath(); const a0 = k * 1.05 + sd; X.arc(x + Math.cos(a0) * w * .22, y + Math.sin(a0) * h * .2, h * .16, a0, a0 + 1.6); X.stroke(); } }
    // gelo
    if (frost > .02) {
      X.globalAlpha = frost; X.fillStyle = 'rgba(230,245,255,.3)'; X.fillRect(x - w, y - h, w * 2, h * 2);
      X.lineWidth = 12; X.strokeStyle = 'rgba(245,252,255,.85)'; X.beginPath(); path(); X.stroke();
      for (let k = 0; k < 18; k++) { const cx = x - w * .42 + rnd(k * 2.3 + sd) * w * .84, cy = y - h * .38 + rnd(k * 4.1 + sd) * h * .76, s = 5 + rnd(k * 7) * 8; X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 2.2; X.beginPath(); for (let j = 0; j < 3; j++) { const a = j * Math.PI / 3 + k; X.moveTo(cx - Math.cos(a) * s, cy - Math.sin(a) * s); X.lineTo(cx + Math.cos(a) * s, cy + Math.sin(a) * s); } X.stroke(); }
      X.globalAlpha = 1;
    }
    X.restore();
    // gotas (umidade) e suco
    if (o.drops > 0) for (let k = 0; k < 8; k++) { const r = (5 + rnd(k * 3) * 6) * o.drops, dx = x - w * .36 + rnd(k * 1.7 + sd) * w * .72, dy = y - h * .3 + rnd(k * 2.9 + sd) * h * .6; surf(ell(dx, dy, r, r * .8), dx - r, dy - r, r * 2, r * 1.6, ['#ffffff', '#cfe8ff', '#7fb0d8'], { hatch: false, rim: false, lw: .45, specA: .95 }); }
    if (o.gloss > 0) { X.save(); X.globalAlpha = o.gloss * .8; line([x - w * .25, y - h * .22, x + w * .05, y - h * .3], 7, '#fff4dc'); X.restore(); }
  }
  // fatia (face do corte): rosado por dentro, crosta dourada nas bordas
  function slicePath(w, h, sd, sc = 1, sy = 1) {
    return () => { const n = 40; for (let i = 0; i <= n; i++) { const a = i / n * TAU, c = Math.cos(a), s_ = Math.sin(a); const j = i === n ? 0 : (rnd(i * 3.7 + sd) - .5) * .12; const px = Math.sign(c) * Math.pow(Math.abs(c), .55) * w / 2 * sc * (1 + j), py = Math.sign(s_) * Math.pow(Math.abs(s_), .55) * h / 2 * sy * (1 + j * .5); i ? X.lineTo(px, py) : X.moveTo(px, py); } X.closePath(); };
  }
  // fatia: tira estreita, borda irregular, crosta marrom-escura selada nas laterais e no topo, miolo rosado só no centro
  function slice(x, y, w, h, rot, o = {}) {
    const sd = (o.seed || 0) * 13 + 1;
    X.save(); X.translate(x, y); X.rotate(rot);
    shadow(10, h * .46, w * .9, 14, .5);
    // espessura (lado selado visto em 3/4)
    X.save(); X.translate(9, 7); X.beginPath(); slicePath(w, h, sd)(); X.fillStyle = '#240c03'; X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke(); X.restore();
    const out = slicePath(w, h, sd);
    // crosta
    X.save(); X.beginPath(); out(); const cg = X.createLinearGradient(-w / 2, 0, w / 2, 0); cg.addColorStop(0, '#2e1004'); cg.addColorStop(.18, '#7a3610'); cg.addColorStop(.5, '#8e4a1c'); cg.addColorStop(.82, '#6a2c0c'); cg.addColorStop(1, '#2a0e03'); X.fillStyle = cg; X.fill(); X.clip();
    // faixa cinza-marrom e miolo rosado
    X.beginPath(); slicePath(w, h, sd + 2, .66, .9)(); X.fillStyle = '#9b6b55'; X.fill();
    X.beginPath(); slicePath(w, h, sd + 4, .44, .8)(); const pg = X.createRadialGradient(0, 0, 2, 0, 0, h * .42); pg.addColorStop(0, '#ff9ea6'); pg.addColorStop(.6, '#ea5f70'); pg.addColorStop(1, '#b93848'); X.fillStyle = pg; X.fill();
    X.save(); X.clip(); X.strokeStyle = 'rgba(140,24,44,.25)'; X.lineWidth = 1.6; for (let k = 0; k < 10; k++) { X.beginPath(); X.moveTo(-w, -h / 2 + k * h / 9); X.lineTo(w, -h / 2 + k * h / 9 + 8); X.stroke(); } X.restore();
    // marcas de selagem e grãos na crosta
    for (let k = 0; k < 7; k++) { const yy = -h / 2 + 12 + k * h / 7; [-1, 1].forEach(d => line([d * w * .5, yy, d * w * .3, yy + 10], 5, 'rgba(20,6,0,.7)')); }
    for (let k = 0; k < 22; k++) { const d = k % 2 ? 1 : -1, px = d * w * (.36 + rnd(k * 3 + sd) * .12), py = -h / 2 + rnd(k * 7 + sd) * h; X.fillStyle = k % 3 ? 'rgba(40,12,2,.6)' : 'rgba(255,200,110,.65)'; X.beginPath(); X.arc(px, py, 1.5 + rnd(k) * 1.8, 0, TAU); X.fill(); }
    // brilho da crosta
    X.globalAlpha = .55; line([-w * .4, -h * .38, -w * .38, h * .1], 4, '#ffd9a0'); X.globalAlpha = 1;
    X.restore();
    X.beginPath(); out(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    // topo selado (crosta do bife) no alto da fatia
    X.save(); X.beginPath(); X.ellipse(0, -h / 2 + 6, w * .5, 9, 0, Math.PI, TAU); X.lineWidth = 7; X.strokeStyle = '#3a1404'; X.stroke(); X.restore();
    if (o.gold > 0) { X.save(); X.globalAlpha = o.gold * .8; X.beginPath(); out(); X.lineWidth = 4; X.strokeStyle = '#ffc860'; X.stroke(); X.restore(); }
    const j = o.juice || 0;
    if (j > 0) for (let k = 0; k < 3; k++) { const dy = -h * .18 + k * h * .17 + (k === 1 ? 30 * ((TT * .5 + (o.seed || 0)) % 1) * j : 0), r = (3.5 + k) * Math.min(1, j * 1.5); surf(ell(w * .06 * (k - 1), dy, r, r * 1.3), -r, dy - r, r * 2, r * 2.6, ['#fff0f0', '#ff8a94', '#b02a3a'], { hatch: false, rim: false, lw: .4, specA: .95, alpha: .9 }); }
    X.restore();
  }
  function rosemary(x, y, len, rot, s = 1) {
    if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    shadow(len * .5, 14, len * .55, 8, .3);
    line([0, 0, len, -10], 9, INK); line([0, 0, len, -10], 5, '#7a5a34');
    for (let k = 0; k < 14; k++) { const u = k / 14, px = 14 + u * (len - 20), py = -10 * u; [-1, 1].forEach(sd => { X.save(); X.translate(px, py); X.rotate(sd * (.9 - u * .3) - .1); surf(() => X.ellipse(0, -16 * sd, 4.5, 17, 0, 0, TAU), -5, -33, 10, 34, HERB, { hatch: false, rim: false, spec: false, lw: .45 }); line([0, -4 * sd, 0, -26 * sd], 1.6, 'rgba(220,255,200,.7)'); X.restore(); }); }
    X.restore();
  }
  function saltFlakes(x, y, w, h, n, seed, a) {
    if (a <= 0) return; X.save(); X.globalAlpha *= a;
    for (let k = 0; k < n; k++) { const px = x + (rnd(k * 3.7 + seed) - .5) * w, py = y + (rnd(k * 5.3 + seed) - .5) * h, s = 2 + rnd(k) * 2.6; X.save(); X.translate(px, py); X.rotate(rnd(k * 9) * 3); X.fillStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.moveTo(-s, -s * .4); X.lineTo(s * .3, -s); X.lineTo(s, s * .2); X.lineTo(-s * .2, s); X.closePath(); X.fill(); X.lineWidth = 1.4; X.strokeStyle = 'rgba(30,22,18,.6)'; X.stroke(); X.restore(); }
    X.restore();
  }

  // ---------- frigideira de ferro fundido ----------
  function skillet(cx, rc, rx, ry, dep, o = {}) {
    const d = o.dir || 1, by = rc + dep, br = rx * .9, bry = ry * .8;
    // cabo longo (ferro) e alça auxiliar
    X.save(); X.translate(cx, rc); X.scale(d, 1);
    surf(poly([rx * .84, -14, rx * 1.95, -50, rx * 2.06, -40, rx * 2.03, -18, rx * .9, 16]), rx * .84, -50, rx * 1.22, 66, CAST, { hatch: false, specA: .35, rimC: 'rgba(255,170,110,.35)' });
    X.fillStyle = '#120c0a'; X.beginPath(); X.ellipse(rx * 1.9, -34, 11, 7, -.3, 0, TAU); X.fill();
    line([rx * .95, -10, rx * 1.85, -40], 3, 'rgba(255,255,255,.22)');
    X.lineCap = 'round'; X.lineWidth = 16 + LW * 2; X.strokeStyle = INK; X.beginPath(); X.ellipse(-rx * 1.02, 4, 34, 14, 0, Math.PI * .5, Math.PI * 1.5); X.stroke(); X.lineWidth = 16; X.strokeStyle = '#2c2a29'; X.stroke();
    X.restore();
    // interior
    X.save(); X.beginPath(); X.ellipse(cx, rc, rx - 6, ry - 4, 0, 0, TAU); X.clip();
    const g = X.createLinearGradient(cx, rc - ry, cx, rc + ry); g.addColorStop(0, '#4a4644'); g.addColorStop(.35, '#1c1a19'); g.addColorStop(1, '#0c0b0a'); X.fillStyle = g; X.fillRect(cx - rx, rc - ry, rx * 2, ry * 2);
    X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.ellipse(cx, rc + ry * .22, rx * .86, ry * .72, 0, 0, TAU); X.fill();
    X.strokeStyle = 'rgba(255,255,255,.1)'; X.lineWidth = 6; X.beginPath(); X.ellipse(cx - rx * .1, rc + ry * .1, rx * .6, ry * .45, 0, Math.PI * 1.1, Math.PI * 1.5); X.stroke();
    if (o.hot > 0) glow(cx, rc + ry * .3, rx, '255,110,40', .22 * o.hot);
    if (o.oil > 0) { X.globalAlpha = o.oil; const og = X.createRadialGradient(cx - 40, rc + 10, 0, cx - 40, rc + 10, rx * .8 * o.oil); og.addColorStop(0, 'rgba(255,214,110,.55)'); og.addColorStop(1, 'rgba(255,190,80,0)'); X.fillStyle = og; X.fillRect(cx - rx, rc - ry, rx * 2, ry * 2); X.strokeStyle = 'rgba(255,245,200,.7)'; X.lineWidth = 4; X.beginPath(); X.ellipse(cx - 40, rc + 10, rx * .55 * o.oil, ry * .4 * o.oil, 0, Math.PI * 1.1, Math.PI * 1.7); X.stroke(); X.globalAlpha = 1; }
    X.restore();
    // borda de trás
    X.save(); X.lineWidth = 14 + LW * 1.6; X.strokeStyle = INK; X.beginPath(); X.ellipse(cx, rc, rx, ry, 0, Math.PI, TAU); X.stroke(); X.lineWidth = 14; X.strokeStyle = '#3c3a38'; X.stroke(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(cx, rc - 3, rx, ry, 0, Math.PI * 1.1, Math.PI * 1.6); X.stroke(); X.restore();
    if (o.inside) o.inside();
    // corpo (parede da frente)
    const body = () => { X.moveTo(cx - rx, rc); X.lineTo(cx - br, by); X.ellipse(cx, by, br, bry, 0, Math.PI, 0, true); X.lineTo(cx + rx, rc); X.ellipse(cx, rc, rx, ry, 0, 0, Math.PI, false); X.closePath(); };
    surf(body, cx - rx, rc, rx * 2, dep + ry, CAST, { specA: .3, rimC: 'rgba(255,160,90,.4)' });
    X.save(); X.beginPath(); body(); X.clip();
    [[.1, .5, 'rgba(255,255,255,.14)'], [.18, .12, 'rgba(255,255,255,.3)'], [.72, .3, 'rgba(255,140,70,.12)']].forEach(([u, w, c]) => { X.fillStyle = c; X.fillRect(cx - rx + rx * 2 * u, rc, rx * 2 * w * .12, dep + ry * 2); });
    if (o.hot > 0) { const hg = X.createLinearGradient(0, by + bry, 0, rc); hg.addColorStop(0, `rgba(255,120,40,${.5 * o.hot})`); hg.addColorStop(1, 'rgba(255,120,40,0)'); X.fillStyle = hg; X.fillRect(cx - rx, rc, rx * 2, dep + ry * 2); }
    X.restore();
    // borda da frente
    X.save(); X.lineWidth = 14 + LW * 1.6; X.strokeStyle = INK; X.beginPath(); X.ellipse(cx, rc, rx, ry, 0, 0, Math.PI); X.stroke(); X.lineWidth = 14; X.strokeStyle = '#46423f'; X.stroke(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.3)'; X.beginPath(); X.ellipse(cx, rc - 4, rx - 2, ry - 2, 0, Math.PI * .15, Math.PI * .7); X.stroke(); X.restore();
  }
  function gasFlames(cx, y, rx, lvl, t, front) {
    if (lvl <= 0) return;
    for (let k = 0; k < 14; k++) {
      const a = k / 14 * TAU + .1, sy = Math.sin(a); if (front ? sy < 0 : sy >= 0) continue;
      const x = cx + Math.cos(a) * rx, yy = y + sy * 16, f = 1 + .18 * Math.sin(t * 23 + k * 1.7) + .08 * Math.sin(t * 37 + k), hh = 46 * lvl * f, w = 11 + 3 * lvl, tip = Math.sin(t * 11 + k) * w * .4;
      const pth = () => { X.moveTo(x - w, yy); X.quadraticCurveTo(x - w * 1.1, yy - hh * .55, x + tip, yy - hh); X.quadraticCurveTo(x + w * 1.1, yy - hh * .55, x + w, yy); X.quadraticCurveTo(x, yy + w * .7, x - w, yy); X.closePath(); };
      const g = X.createLinearGradient(0, yy, 0, yy - hh); g.addColorStop(0, '#1a49c8'); g.addColorStop(.45, '#4a9bff'); g.addColorStop(.75, '#ffb04a'); g.addColorStop(1, 'rgba(255,230,150,.9)');
      X.beginPath(); pth(); X.fillStyle = g; X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(16,30,80,.75)'; X.stroke();
    }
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
    return [c[0], c[1], z, sx, sy];
  }

  // ---------- cenário ----------
  const ZA = 0, ZB = 1300, ZC = 2600, ZD = 3900, ZE = 5300, ZF = 6700, CT = 1060;   // CT = topo da bancada
  function brickWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    X.fillStyle = '#2a1b16'; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    const bw = 150, bh = 58, cols = ['#7b3b2b', '#8c4632', '#6b3226', '#94503a', '#5f2b21', '#844030', '#70382a', '#9a5a40'];
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    const r0 = Math.floor(y0 / bh), r1 = Math.ceil(y1 / bh);
    for (let r = r0; r <= r1; r++) {
      const off = (((r % 2) + 2) % 2) * bw / 2, y = r * bh, c0 = Math.floor((x0 - off) / bw) - 1, c1 = Math.ceil((x1 - off) / bw);
      for (let c = c0; c <= c1; c++) {
        const x = c * bw + off, s = rnd(r * 131 + c * 7.3);
        X.fillStyle = cols[Math.floor(s * cols.length)]; X.beginPath(); X.roundRect(x + 4, y + 4, bw - 8, bh - 8, 7); X.fill();
        X.fillStyle = 'rgba(255,205,165,.14)'; X.fillRect(x + 9, y + 7, bw - 18, 5);
        X.fillStyle = 'rgba(20,8,4,.3)'; X.fillRect(x + 7, y + bh - 13, bw - 14, 7);
        X.fillStyle = 'rgba(30,12,8,.28)'; for (let k = 0; k < 3; k++) { X.beginPath(); X.arc(x + 18 + rnd(s * 9 + k) * (bw - 36), y + 16 + rnd(s * 5 + k * 3) * (bh - 30), 2 + k, 0, TAU); X.fill(); }
      }
    }
    // luz quente de luminária e faixas diagonais
    for (const zx of [ZA, ZB, ZC, ZD, ZE]) if (zx + 1300 > x0 && zx - 200 < x1) glow(zx + 560, 560, 760, '255,168,90', .2 + .03 * Math.sin(t * 1.3 + zx));
    X.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) { const sh = .5 + .5 * Math.sin(t * 1.1 + k * 2); X.fillStyle = `rgba(255,190,120,${.04 + .02 * sh})`; for (const bx of [ZA - 150, ZB - 100, ZC + 300, ZE - 100]) { X.beginPath(); X.moveTo(bx + k * 170, 0); X.lineTo(bx + 110 + k * 170, 0); X.lineTo(bx + 900 + k * 230, 1500); X.lineTo(bx + 660 + k * 230, 1500); X.closePath(); X.fill(); } }
    X.globalCompositeOperation = 'source-over';
    const vg = X.createLinearGradient(0, CT - 260, 0, CT); vg.addColorStop(0, 'rgba(10,4,2,0)'); vg.addColorStop(1, 'rgba(10,4,2,.35)'); X.fillStyle = vg; X.fillRect(x0, CT - 260, x1 - x0, 260);
    X.restore();
  }
  function graphiteTiles(x0, y0, x1, y1, t) {
    if (!vis(x0, y0, x1, y1)) return;
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    X.fillStyle = '#5c6068'; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    const w = 118, h = 56;
    for (let r = 0; r * h < y1 - y0 + h; r++) { const off = (r % 2) * w / 2; for (let x = x0 - w + off; x < x1; x += w) { const y = y0 + r * h, s = rnd(r * 17 + x * .13);
      const g = X.createLinearGradient(x, y, x, y + h); g.addColorStop(0, mix('#4a4e56', '#3a3d44', s)); g.addColorStop(1, mix('#2c2f35', '#24262b', s)); X.fillStyle = g; X.beginPath(); X.roundRect(x + 3, y + 3, w - 6, h - 6, 6); X.fill();
      X.fillStyle = 'rgba(255,255,255,.16)'; X.fillRect(x + 8, y + 6, w - 16, 3); X.fillStyle = 'rgba(255,255,255,.08)'; X.beginPath(); X.ellipse(x + w * .3, y + h * .35, 22, 7, -.2, 0, TAU); X.fill(); } }
    X.globalCompositeOperation = 'lighter'; const sh = .5 + .5 * Math.sin(t * 1.4);
    X.fillStyle = `rgba(255,160,90,${.05 + .03 * sh})`; X.beginPath(); X.moveTo(x0 + 120, y0); X.lineTo(x0 + 260, y0); X.lineTo(x0 + 700, y1); X.lineTo(x0 + 460, y1); X.closePath(); X.fill();
    X.globalCompositeOperation = 'source-over';
    X.restore();
    line([x0, y0, x1, y0], LW * 1.2, INK); surf(rr(x0, y0 - 14, x1 - x0, 14, 4), x0, y0 - 14, x1 - x0, 14, ['#c9a27a', '#8a6038', '#4a2e14'], { hatch: false, spec: false });
  }
  function ctaWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#f2584f'); g.addColorStop(.55, RED); g.addColorStop(1, '#a91d1a');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    // listras diagonais largas que deslizam devagar
    const s = 140, sh = (t * 18) % s;
    X.fillStyle = 'rgba(255,225,215,.07)';
    for (let k = -14; k < 26; k++) { const bx = ZF + k * s + sh; X.beginPath(); X.moveTo(bx, y0); X.lineTo(bx + 60, y0); X.lineTo(bx + 60 - 900, y0 + 1900); X.lineTo(bx - 900, y0 + 1900); X.closePath(); X.fill(); }
    glow(ZF + 540, 720, 760, '255,205,180', .2 + .05 * Math.sin(t * 1.5));
    X.restore();
  }
  function granite(x0, x1) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CT - 10, x1, CT + 110)) return;
    const g = X.createLinearGradient(0, CT, 0, CT + 50); g.addColorStop(0, '#55514d'); g.addColorStop(1, '#2c2a28'); X.fillStyle = g; X.fillRect(x0, CT, x1 - x0, 50);
    const g2 = X.createLinearGradient(0, CT + 50, 0, CT + 100); g2.addColorStop(0, '#2a2826'); g2.addColorStop(1, '#121110'); X.fillStyle = g2; X.fillRect(x0, CT + 50, x1 - x0, 50);
    for (let i = Math.floor(x0 / 9); i < x1 / 9; i++) for (let j = 0; j < 2; j++) { const s = rnd(i * 3.1 + j * 17); X.fillStyle = s > .7 ? 'rgba(230,220,210,.35)' : s > .4 ? 'rgba(10,8,8,.5)' : 'rgba(180,140,110,.25)'; X.fillRect(i * 9 + rnd(i + j) * 8, CT + 4 + rnd(i * 7 + j) * 92, 2 + s * 2.5, 2 + s * 2); }
    line([x0, CT + 50, x1, CT + 50], 3, 'rgba(255,230,200,.45)');
    line([x0, CT, x1, CT], LW, INK); line([x0, CT + 100, x1, CT + 100], LW, INK);
    X.fillStyle = 'rgba(0,0,0,.4)'; X.fillRect(x0, CT + 100, x1 - x0, 16);
  }
  function cabinets(x0, x1) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CT + 100, x1, 1920)) return;
    const y0 = CT + 100, y1 = 1850;
    X.fillStyle = '#1c110a'; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    const dw = 270;
    for (let x = Math.floor(x0 / dw) * dw; x < x1; x += dw) {
      const c = Math.round(x / dw), dy = y0 + 200;
      // gaveta
      surf(rr(x + 10, y0 + 18, dw - 20, 168, 10), x + 10, y0 + 18, dw - 20, 168, WOODD, { spec: false });
      X.save(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,200,150,.18)'; X.beginPath(); X.roundRect(x + 30, y0 + 38, dw - 60, 128, 8); X.stroke(); X.restore();
      surf(rr(x + dw / 2 - 60, y0 + 92, 120, 18, 9), x + dw / 2 - 60, y0 + 92, 120, 18, COPPER, { hatch: false, lw: .7, specA: .9 });
      if (c === 2 || c === 21) {
        // forno embutido com luz acesa
        surf(rr(x + 10, dy, dw - 20, 560, 12), x + 10, dy, dw - 20, 560, STEEL, { specA: .3 });
        surf(rr(x + 30, dy + 20, dw - 60, 22, 11), x + 30, dy + 20, dw - 60, 22, ['#ffffff', '#c4ccd4', '#69727c'], { hatch: false, specA: 1 });
        X.save(); X.beginPath(); X.roundRect(x + 34, dy + 70, dw - 68, 300, 14); X.clip(); const ig = X.createLinearGradient(0, dy + 70, 0, dy + 370); ig.addColorStop(0, '#3a2418'); ig.addColorStop(1, '#120a06'); X.fillStyle = ig; X.fillRect(x, dy, dw, 400); glow(x + dw / 2, dy + 260, 160, '255,140,50', .35 + .08 * Math.sin(TT * 3 + c)); line([x + 40, dy + 280, x + dw - 40, dy + 280], 4, 'rgba(200,200,210,.5)'); X.globalAlpha = .3; line([x + 60, dy + 350, x + 120, dy + 90], 12, '#ffffff'); X.restore();
        X.lineWidth = LW; X.strokeStyle = INK; X.beginPath(); X.roundRect(x + 34, dy + 70, dw - 68, 300, 14); X.stroke();
        [x + 70, x + dw / 2, x + dw - 70].forEach(kx => { surf(ell(kx, dy + 430, 20, 20), kx - 20, dy + 410, 40, 40, STEEL, { hatch: false, specA: .9, lw: .7 }); line([kx, dy + 430, kx, dy + 414], 4, INK); });
        surf(rr(x + 30, dy + 480, dw - 60, 60, 10), x + 30, dy + 480, dw - 60, 60, DARK, { hatch: false, spec: false, lw: .7 });
        txt(String(180 + 20 * Math.round(2 + Math.sin(TT * .7))) + '°', x + dw / 2, dy + 510, 30, { fill: '#ff9a50' });
      } else {
        surf(rr(x + 10, dy, dw - 20, 1850 - dy - 30, 10), x + 10, dy, dw - 20, 1850 - dy - 30, WOODD, { spec: false });
        X.save(); X.beginPath(); X.rect(x + 10, dy, dw - 20, 1850 - dy); X.clip(); X.strokeStyle = 'rgba(20,8,2,.35)'; X.lineWidth = 2; for (let k = 0; k < 5; k++) { X.beginPath(); for (let yy = dy; yy < 1850; yy += 30) X.lineTo(x + 40 + k * 45 + Math.sin(yy * .02 + k + x) * 7, yy); X.stroke(); }
        X.fillStyle = 'rgba(30,14,6,.35)'; X.beginPath(); X.ellipse(x + 90 + (c % 2) * 80, dy + 260 + (c % 3) * 90, 12, 22, 0, 0, TAU); X.fill(); X.restore();
        X.save(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,200,150,.18)'; X.beginPath(); X.roundRect(x + 36, dy + 34, dw - 72, 1850 - dy - 100, 8); X.stroke(); X.lineWidth = 2; X.strokeStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.roundRect(x + 40, dy + 38, dw - 72, 1850 - dy - 100, 8); X.stroke(); X.restore();
        const hx_ = c % 2 ? x + dw - 46 : x + 46;
        surf(rr(hx_ - 8, dy + 40, 16, 150, 8), hx_ - 8, dy + 40, 16, 150, COPPER, { hatch: false, lw: .7, specA: .9 });
        // brilho que passa no puxador de cobre
        const gu = (TT * .45 + c * .37) % 1; if (gu < .3) { const gy = dy + 40 + 150 * gu / .3; glow(hx_, gy, 26, '255,235,200', .8 * Math.sin(gu / .3 * Math.PI)); sparkle(hx_, gy, .35, Math.sin(gu / .3 * Math.PI)); }
        // pano de prato pendurado no puxador da gaveta
        if (c % 3 === 1) { X.save(); X.translate(x + dw / 2 - 70, y0 + 100); X.rotate(Math.sin(TT * 1.3 + c) * .02);
          const pth = () => { X.moveTo(0, 0); X.lineTo(140, 0); X.quadraticCurveTo(148, 160, 138, 330); X.lineTo(4, 336); X.quadraticCurveTo(-8, 160, 0, 0); X.closePath(); };
          X.fillStyle = 'rgba(0,0,0,.3)'; X.save(); X.translate(8, 10); X.beginPath(); pth(); X.fill(); X.restore();
          X.save(); X.beginPath(); pth(); X.clip(); X.fillStyle = c % 2 ? '#f4ead8' : '#e9efe2'; X.fillRect(-10, 0, 170, 350); X.fillStyle = c % 2 ? 'rgba(229,57,53,.7)' : 'rgba(60,110,60,.6)'; for (let j = 0; j < 9; j++) { X.fillRect(j * 18 - 6, 0, 8, 350); X.fillRect(-10, j * 40 + 30, 170, 9); } const g = X.createLinearGradient(0, 0, 140, 0); g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(40,20,10,.35)'); X.fillStyle = g; X.fillRect(-10, 0, 170, 350); X.restore();
          X.beginPath(); pth(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
          for (let j = 0; j < 9; j++) line([8 + j * 16, 334, 8 + j * 16, 352], 3, INK); X.restore(); }
      }
    }
    // rodapé + piso de madeira escura
    X.fillStyle = '#0e0905'; X.fillRect(x0, y1 - 18, x1 - x0, 18);
    const fg = X.createLinearGradient(0, y1, 0, 1920); fg.addColorStop(0, '#3a2414'); fg.addColorStop(1, '#22140a'); X.fillStyle = fg; X.fillRect(x0, y1, x1 - x0, 70);
  }
  function shelf(x0, x1, y) { surf(rr(x0, y, x1 - x0, 22, 6), x0, y, x1 - x0, 22, WOODL, { spec: false, hatch: false }); [x0 + 34, x1 - 34].forEach(x => surf(poly([x - 8, y + 22, x + 8, y + 22, x + 8, y + 66, x - 8, y + 42]), x - 8, y + 22, 16, 44, CAST, { hatch: false, spec: false, lw: .7 })); shadow((x0 + x1) / 2, y + 30, (x1 - x0) * .5, 10, .3); }
  function jar(x, y, w, h, fill, label, grain) {
    shadow(x + w / 2, y + h, w * .6, 8, .35);
    surf(rr(x, y, w, h, 16), x, y, w, h, ['#f4fbff', '#c9dbe2', '#7e98a4'], { hatch: false, specA: .7, lw: .8, alpha: .92 });
    X.save(); X.beginPath(); X.roundRect(x + 6, y + h * .28, w - 12, h * .68, 12); X.clip(); X.fillStyle = fill; X.fillRect(x, y, w, h);
    if (grain) for (let k = 0; k < 40; k++) { X.fillStyle = grain; X.fillRect(x + rnd(k + w) * w, y + h * .3 + rnd(k * 3 + h) * h * .7, 3, 3); }
    X.restore();
    surf(rr(x - 4, y - 18, w + 8, 24, 8), x - 4, y - 18, w + 8, 24, COPPER, { hatch: false, spec: false, lw: .7 });
    X.save(); X.globalAlpha = .6; line([x + 14, y + 20, x + 14, y + h - 16], 6, '#ffffff'); X.restore();
    if (label) { surf(rr(x + 10, y + h * .44, w - 20, 28, 6), x + 10, y + h * .44, w - 20, 28, CREAM, { hatch: false, spec: false, rim: false, lw: .5 }); txt(label, x + w / 2, y + h * .44 + 14, 14, { maxW: w - 26 }); }
  }
  function herbPot(x, y, t, s = 1) {   // vaso de alecrim (base em y)
    X.save(); X.translate(x, y); X.scale(s, s);
    for (let k = 0; k < 5; k++) { const a = -.5 + k * .25 + Math.sin(t * 1.3 + k) * .03; X.save(); X.translate(0, -60); X.rotate(a); X.translate(0, 6); rosemary(0, 0, 130 + (k % 2) * 30, -Math.PI / 2, .8); X.restore(); }
    surf(poly([-48, -66, 48, -66, 36, 0, -36, 0]), -48, -66, 96, 66, ['#e89a6a', '#b8582e', '#6e2a10']);
    surf(rr(-54, -76, 108, 16, 6), -54, -76, 108, 16, ['#f0aa7a', '#c4643a', '#7a3416'], { hatch: false, spec: false, lw: .8 });
    X.restore();
  }
  function pepperMill(x, y, h = 170) {
    shadow(x, y, 40, 7, .35);
    surf(() => { X.moveTo(x - 24, y); X.quadraticCurveTo(x - 34, y - h * .45, x - 18, y - h * .7); X.quadraticCurveTo(x - 30, y - h * .9, x, y - h); X.quadraticCurveTo(x + 30, y - h * .9, x + 18, y - h * .7); X.quadraticCurveTo(x + 34, y - h * .45, x + 24, y); X.closePath(); }, x - 34, y - h, 68, h, WOODD, { specA: .45 });
    surf(ell(x, y - h - 8, 9, 9), x - 9, y - h - 17, 18, 18, STEEL, { hatch: false, lw: .6 });
    line([x - 28, y - h * .62, x + 28, y - h * .62], 4, '#d9824a');
  }

  // ---------- 1. gancho: bife duro e borrachudo (prato, ZA) ----------
  function plate(cx, cy, rx, ry) {
    shadow(cx, cy + ry * .5, rx * 1.15, 22, .5);
    surf(ell(cx, cy, rx, ry), cx - rx, cy - ry, rx * 2, ry * 2, ['#ffffff', '#ece6df', '#9e948a'], { hatch: false, specA: .7 });
    X.save(); X.strokeStyle = 'rgba(150,130,110,.55)'; X.lineWidth = 4; X.beginPath(); X.ellipse(cx, cy - 3, rx * .78, ry * .7, 0, 0, TAU); X.stroke(); X.restore();
    X.save(); X.setLineDash([3, 16]); X.lineCap = 'round'; X.strokeStyle = 'rgba(229,57,53,.6)'; X.lineWidth = 5; X.beginPath(); X.ellipse(cx, cy, rx * .9, ry * .86, 0, Math.PI * .1, Math.PI * .9); X.stroke(); X.restore();
  }
  function fork(tx, ty, rot) {     // garfo com dentes pra esquerda; cabo sai da tela pela direita
    X.save(); X.translate(tx, ty); X.rotate(rot);
    surf(poly([150, -12, 1100, -20, 1100, 20, 150, 12]), 150, -20, 950, 40, STEEL, { hatch: false, specA: .8, lw: .9 });
    surf(() => { X.moveTo(70, -30); X.quadraticCurveTo(120, -32, 160, -12); X.lineTo(160, 12); X.quadraticCurveTo(120, 32, 70, 30); X.closePath(); }, 70, -32, 90, 64, STEEL, { hatch: false, specA: .8, lw: .9 });
    for (let k = 0; k < 4; k++) { const y = -24 + k * 16; surf(rr(-6, y - 4, 82, 9, 4), -6, y - 4, 82, 9, STEEL, { hatch: false, rim: false, spec: false, lw: .6 }); }
    line([180, -6, 900, -10], 4, 'rgba(255,255,255,.8)');
    X.restore();
  }
  function hookScene(t) {
    if (t > T.para + 1.2 || !vis(ZA, 500, ZA + 1100, 1300)) return;
    X.save(); X.translate(ZA, 0);
    // parede: prateleira com pimenteiro, pote de sal grosso e alecrim
    shelf(60, 400, 860); pepperMill(115, 860, 150); jar(170, 752, 96, 108, '#f2ede6', 'SAL GROSSO', 'rgba(150,140,130,.6)'); herbPot(330, 860, t, .8);
    // tábua pendurada na parede
    X.save(); X.translate(900, 700); X.rotate(.05 + Math.sin(t * 1.2) * .01); line([0, -90, 0, -40], 4, '#2a1a10');
    surf(() => { X.roundRect(-80, -50, 160, 290, 40); }, -80, -50, 160, 290, BOARD, { specA: .3 }); X.fillStyle = '#2a1b16'; X.beginPath(); X.ellipse(0, -14, 14, 14, 0, 0, TAU); X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
    X.strokeStyle = 'rgba(120,64,24,.35)'; X.lineWidth = 2; for (let k = 0; k < 3; k++) { X.beginPath(); for (let y = 10; y < 230; y += 14) X.lineTo(-40 + k * 40 + Math.sin(y * .05 + k) * 6, y); X.stroke(); }
    X.restore();
    const pop = E.back(p(t, -.25, .45));
    // tremor do prato no TOC
    const rat = t > T.duro ? Math.sin(t * 70) * 5 * (1 - p(t, T.duro, .4)) : 0;
    X.save(); X.translate(540 + rat, 1070); X.scale(pop, pop); X.translate(-540, -1070);
    plate(540, 1050, 320, 66);
    // física: pula em 'fica', bate em 'duro', quica como pedra
    let y = 975, rot = 0, sx = 1, sy = 1;
    const a0 = T.fica, a1 = T.duro;
    if (t > a0 - .14 && t < a0) { const u = p(t, a0 - .14, .14); sy = 1 - .12 * E.o(u); sx = 1 + .06 * E.o(u); }
    if (t >= a0 && t < a1) { const u = (t - a0) / (a1 - a0); y -= 230 * 4 * u * (1 - u); rot = .25 * Math.sin(u * Math.PI); }
    if (t >= a1 && t < a1 + .2) { const u = (t - a1) / .2; y -= 46 * 4 * u * (1 - u); rot = -.06 * Math.sin(u * Math.PI); }
    if (t >= a1 + .2 && t < a1 + .32) { const u = (t - a1 - .2) / .12; y -= 14 * 4 * u * (1 - u); }
    // elástico: garfo puxa em 'borrachudo' e solta
    const f0 = T.borr, fIn = E.o(p(t, f0, .14)), pull = E.io(p(t, f0 + .14, .4)), rel = f0 + .56;
    let st = 0; if (t < rel) st = .8 * pull; else st = .8 * Math.exp(-5.5 * (t - rel)) * Math.cos(19 * (t - rel));
    const W = 390, Hh = 150, left = 540 - W / 2;
    sx *= 1 + st; sy *= 1 - .2 * st;
    X.save(); X.translate(left, y); X.rotate(rot); X.scale(sx, sy); X.translate(-left, -y);
    steak(540, y, W, Hh, { gray: 1, wr: 1, th: 34, seed: 3, noShadow: true });
    if (st > .05) { X.save(); X.globalAlpha = cl(st * 1.5); for (let k = 0; k < 5; k++) line([left + W * .45, y - 34 + k * 17, left + W * .95, y - 34 + k * 17 + Math.sin(k) * 4], 3, 'rgba(255,240,230,.7)'); X.restore(); }
    X.restore();
    // sombra que acompanha a altura
    shadow(540, 1066, 190 * (1 - (975 - y) / 500), 14, .4);
    X.restore();
    // garfo
    if (t > f0 && t < rel + .5) {
      const edge = left + W * (1 + st), out = E.i(p(t, rel, .45));
      const tx = t < rel ? lerp(1250, edge - 50, fIn) : edge - 50 + 900 * out;
      fork(tx + (t > rel ? Math.sin(t * 60) * 6 * (1 - out) : 0), y - 6, -.05);
    }
    // linhas de velocidade no estalo do elástico
    for (let k = 0; k < 4; k++) { const u = p(t, rel + .02 + k * .03, .28); if (u > 0 && u < 1) line([780 + 40 * u, 930 + k * 30, 900 + 80 * u, 930 + k * 30], 7, '#ffffff', 1 - u); }
    // impacto: poeira e 'TOC!'
    for (let k = 0; k < 8; k++) { const u = p(t, T.duro, .5); if (u <= 0 || u >= 1) break; const an = Math.PI + k / 7 * Math.PI, d = 170 + 110 * E.o(u); X.save(); X.globalAlpha = 1 - u; X.fillStyle = '#e8ddd0'; X.beginPath(); X.arc(540 + Math.cos(an) * d, 1060 + Math.sin(an) * d * .25, 14 * (1 - u) + 4, 0, TAU); X.fill(); X.restore(); }
    const toc = E.back(p(t, T.duro - .02, .25)) * (1 - E.i(p(t, T.borr - .08, .2)));
    if (toc > 0) { X.save(); X.translate(820, 830); X.rotate(-.18 + Math.sin(t * 30) * .03 * (1 - p(t, T.duro, .4))); X.scale(toc, toc);
      X.beginPath(); for (let i = 0; i <= 20; i++) { const an = i / 20 * TAU, r = i % 2 ? 78 : 118; i ? X.lineTo(Math.cos(an) * r * 1.25, Math.sin(an) * r * .8) : X.moveTo(Math.cos(an) * r * 1.25, Math.sin(an) * r * .8); } X.closePath();
      X.fillStyle = '#fff3c4'; X.fill(); X.lineWidth = LW * 1.2; X.strokeStyle = INK; X.stroke();
      txt('TOC!', 0, 4, 70, { fill: RED, sw: 10, stroke: INK }); X.restore(); }
    // X vermelho em 'erro'
    const xs = p(t, T.erro - .04, .2);
    if (xs > 0) { const sOut = 1 - E.i(p(t, T.para - .05, .3)); bigX(540, 990, lerp(1.5, 1, E.o(xs)) * sOut, xs, 290, 150); ring(t, 540, 990, T.erro, 140, 420, RED, .6); }
    X.restore();
  }

  // ---------- 2. carne gelada sobre frigideira fria (ZB) ----------
  function railTool(x, y, kind, t, k) {
    X.save(); X.translate(x, y); X.rotate(Math.sin(t * 1.6 + k) * .03);
    surf(ell(0, 0, 9, 9), -9, -9, 18, 18, COPPER, { hatch: false, lw: .6 });
    if (kind === 'concha') { surf(rr(-7, 8, 14, 170, 7), -7, 8, 14, 170, COPPER, { hatch: false, spec: false, lw: .7 }); surf(() => X.ellipse(0, 210, 46, 38, 0, 0, Math.PI * 2), -46, 172, 92, 76, COPPER, { specA: .8 }); }
    if (kind === 'pegador') { [-1, 1].forEach(d => surf(poly([d * 4, 8, d * 14, 8, d * 30, 220, d * 18, 226]), -30, 8, 60, 218, STEEL, { hatch: false, lw: .7 })); surf(rr(-16, 4, 32, 26, 10), -16, 4, 32, 26, ['#ff8a80', '#c62828', '#7a1010'], { hatch: false, spec: false, lw: .7 }); }
    if (kind === 'colher') { surf(rr(-8, 8, 16, 170, 8), -8, 8, 16, 170, WOODL, { hatch: false, spec: false, lw: .7 }); surf(ell(0, 208, 30, 44), -30, 164, 60, 88, WOODL, { lw: .8 }); }
    if (kind === 'batedor') { surf(rr(-10, 8, 20, 90, 10), -10, 8, 20, 90, WOODD, { hatch: false, spec: false, lw: .7 }); for (let j = -2; j <= 2; j++) { X.lineWidth = 4; X.strokeStyle = INK; X.beginPath(); X.moveTo(0, 96); X.bezierCurveTo(j * 24, 150, j * 22, 230, 0, 240); X.stroke(); X.lineWidth = 2; X.strokeStyle = '#e6edf2'; X.stroke(); } }
    X.restore();
  }
  function frozenScene(t) {
    if (t < T.para - 1 || t > T.tira + 1 || !vis(ZB, 400, ZB + 1100, 1300)) return;
    X.save(); X.translate(ZB, 0);
    // trilho de utensílios na parede
    surf(rr(90, 590, 900, 18, 9), 90, 590, 900, 18, COPPER, { hatch: false, specA: .8 });
    railTool(160, 608, 'concha', t, 0); railTool(270, 608, 'pegador', t, 1); railTool(820, 608, 'batedor', t, 2); railTool(930, 608, 'colher', t, 3);
    // frigideira fria entra deslizando em 'colocar' e balança "não" em 'frigideira'
    const ui = p(t, T.colocar - .1, .35), px = 540 + 760 * (1 - E.o(ui)), wob = Math.sin((t - T.colocar) * 18) * .05 * (1 - p(t, T.colocar + .2, .5)) * (ui > .6 ? 1 : 0) + Math.sin(t * 22) * .04 * bump(t, T.frig - .03, .45);
    if (ui > 0) { X.save(); X.translate(px, 1080); X.rotate(wob); X.translate(-px, -1080); shadow(px, 1090, 300, 26, .5); skillet(px, 990, 260, 80, 62, { dir: 1 }); X.restore(); }
    ring(t, 540, 990, T.frig, 120, 360, RED, .55);
    // bife congelado tremendo de frio
    const ca = E.o(p(t, T.carne - .03, .32));
    if (ca > 0) {
      const y = lerp(640, 815, ca) + Math.sin(t * 3) * 6, shv = Math.sin(t * 70) * 4 + Math.sin(t * 53) * 2;
      // névoa fria caindo
      for (let k = 0; k < 6; k++) { const u = (t * .45 + k / 6) % 1; X.save(); X.globalAlpha = .35 * Math.sin(u * Math.PI) * ca; X.strokeStyle = '#dff3ff'; X.lineWidth = 12 - 6 * u; X.lineCap = 'round'; X.beginPath(); for (let s = 0; s < 8; s++) { const yy = y + 60 + u * 120 + s * 10; X.lineTo(400 + k * 56 + Math.sin(yy * .06 + k) * 10, yy); } X.stroke(); X.restore(); }
      glow(540, y, 300, '150,210,255', .35 * ca);
      steak(540 + shv, y, 340, 140, { frost: 1, th: 38, seed: 5, noShadow: true });
      // flocos orbitando
      for (let k = 0; k < 6; k++) { const an = t * .9 + k / 6 * TAU; snowflake(540 + Math.cos(an) * 250, y + Math.sin(an) * 110, 16 + (k % 2) * 6, ca * .95); }
    }
    // placa PROIBIDO em 'gelada'
    const ps = p(t, T.gelada + .02, .2), pout = E.i(p(t, T.tira - .2, .25));
    if (ps > 0 && pout < 1) {
      const sc = lerp(1.35, 1, E.o(ps)) * (1 - pout), shv = t < T.gelada + .5 ? Math.sin(t * 80) * 7 * (1 - p(t, T.gelada + .02, .5)) : 0;
      X.save(); X.translate(540 + shv, 815); X.scale(sc, sc); X.rotate(-.08);
      X.fillStyle = 'rgba(255,255,255,.18)'; X.beginPath(); X.arc(0, 0, 172, 0, TAU); X.fill();
      X.lineWidth = 38 + LW * 2; X.strokeStyle = INK; X.beginPath(); X.arc(0, 0, 172, 0, TAU); X.stroke(); X.lineWidth = 38; X.strokeStyle = RED; X.stroke();
      X.lineWidth = 8; X.strokeStyle = 'rgba(255,190,180,.8)'; X.beginPath(); X.arc(0, 0, 178, Math.PI * 1.05, Math.PI * 1.45); X.stroke();
      line([-118, -118, 118, 118], 38 + LW * 2, INK); line([-118, -118, 118, 118], 38, RED);
      X.translate(0, 190); surf(rr(-150, -34, 300, 68, 14), -150, -34, 300, 68, REDP, { hatch: false, lw: 1 }); txt('PROIBIDO', 0, 2, 46, { fill: '#ffffff', sw: 7, stroke: 'rgba(30,22,18,.6)' });
      X.restore();
      ring(t, 540, 815, T.gelada + .04, 170, 400, RED, .6);
    }
    X.restore();
  }

  // ---------- 3. geladeira, 20 minutos, papel toalha (ZC) ----------
  function fridge(t) {
    const x0 = 50, x1 = 480, yT = 380, yB = 1840, ym = 720;
    shadow(265, yB, 260, 20, .5);
    surf(rr(x0, yT, x1 - x0, yB - yT, 34), x0, yT, x1 - x0, yB - yT, STEEL, { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(x0, yT, x1 - x0, yB - yT, 34); X.clip(); for (let k = 0; k < 30; k++) line([x0 + k * 15, yT, x0 + k * 15, yB], 2, k % 3 ? 'rgba(255,255,255,.18)' : 'rgba(60,70,80,.08)'); X.restore();
    line([x0 + 6, ym, x1 - 6, ym], LW * 1.1, INK);
    surf(rr(x1 - 56, yT + 90, 18, 220, 9), x1 - 56, yT + 90, 18, 220, DARK, { hatch: false, lw: .7 });
    // ímãs
    surf(ell(150, 470, 26, 26), 124, 444, 52, 52, REDP, { hatch: false, lw: .7 }); surf(rr(220, 520, 90, 64, 6), 220, 520, 90, 64, CREAM, { hatch: false, lw: .6, specA: .2 }); line([234, 540, 296, 540], 3, 'rgba(30,22,18,.4)'); line([234, 556, 280, 556], 3, 'rgba(30,22,18,.4)');
    // porta principal (abre em 'Tira', fecha depois que o bife sai)
    const open = E.io(p(t, T.tira - .02, .28)) * (1 - E.io(p(t, T.vinte - .08, .3)));
    const dx0 = x0 + 6, dw = x1 - x0 - 12, dy0 = ym + 6, dh = yB - ym - 12;
    if (open > 0) {
      // interior iluminado
      X.save(); X.beginPath(); X.roundRect(dx0, dy0, dw, dh, 18); X.clip();
      const g = X.createLinearGradient(0, dy0, 0, dy0 + dh); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#d8e4ea'); X.fillStyle = g; X.fillRect(dx0, dy0, dw, dh);
      for (const sy_ of [960, 1200, 1440, 1660]) { line([dx0, sy_, dx0 + dw, sy_], 8, 'rgba(160,200,220,.8)'); line([dx0, sy_ - 3, dx0 + dw, sy_ - 3], 2, '#ffffff'); }
      // garrafas e potes
      surf(rr(110, 1060, 70, 140, 20), 110, 1060, 70, 140, ['#ffffff', '#f1efe8', '#c9c4b6'], { hatch: false, lw: .7 }); surf(rr(124, 1040, 42, 26, 8), 124, 1040, 42, 26, ['#9ad0ff', '#3a8fd8', '#1a4f88'], { hatch: false, spec: false, lw: .6 });
      surf(rr(220, 1100, 90, 100, 14), 220, 1100, 90, 100, ['#ffe6a0', '#f2b134', '#a8700c'], { hatch: false, lw: .7 });
      surf(rr(340, 1110, 90, 90, 12), 340, 1110, 90, 90, ['#c8f0b0', '#6cbc4a', '#2e7a1e'], { hatch: false, lw: .7 });
      surf(rr(130, 1330, 280, 110, 20), 130, 1330, 280, 110, ['#ffe8e0', '#f4b8a8', '#b87868'], { hatch: false, lw: .7, alpha: .8 });
      glow(265, 820, 300, '255,250,220', .8);
      X.restore();
      // prato com o bife (até sair em 'geladeira')
      if (t < T.geladeira) { surf(ell(265, 950, 150, 22), 115, 928, 300, 44, ['#ffffff', '#e7eef2', '#a7b4bc'], { hatch: false, lw: .7 }); steak(265, 920, 220, 86, { frost: .6, th: 24, seed: 7, noShadow: true }); }
      else { surf(ell(265, 950, 150, 22), 115, 928, 300, 44, ['#ffffff', '#e7eef2', '#a7b4bc'], { hatch: false, lw: .7 }); }
      // luz que sai da geladeira
      X.save(); X.globalCompositeOperation = 'lighter'; X.globalAlpha = open * .5; X.fillStyle = 'rgba(255,245,210,.35)'; X.beginPath(); X.moveTo(x1 - 10, dy0); X.lineTo(x1 + 520, dy0 - 160); X.lineTo(x1 + 520, dy0 + dh + 60); X.lineTo(x1 - 10, dy0 + dh); X.closePath(); X.fill(); X.restore();
    }
    // a porta (dobradiça à esquerda)
    const c = Math.cos(open * Math.PI * .62), w = dw * c;
    if (Math.abs(w) > 1) {
      const xa = Math.min(dx0, dx0 + w), ww = Math.abs(w);
      surf(rr(xa, dy0, ww, dh, 18), xa, dy0, ww, dh, c > 0 ? STEEL : ['#f6f8fa', '#d6dde2', '#8e9aa3'], { specA: .3, hatch: c > 0 });
      if (c > 0) surf(rr(dx0 + w - 50, dy0 + 40, 18, 260, 9), dx0 + w - 50, dy0 + 40, 18, 260, DARK, { hatch: false, lw: .7 });
      else for (const sy_ of [900, 1150, 1400]) surf(rr(xa + 8, sy_, ww - 16, 40, 8), xa + 8, sy_, ww - 16, 40, ['#ffffff', '#dfe9ee', '#9fb2bd'], { hatch: false, spec: false, lw: .6 });
    }
  }
  function wallClock(x, y, r, t) {
    const a = E.back(p(t, T.vinte - .03, .4)) * (1 - E.i(p(t, T.seca - .1, .25))); if (a <= 0) return;
    const sw = E.io(p(t, T.minutos, .6));
    X.save(); X.translate(x, y); X.scale(a, a); X.rotate(Math.sin(t * 2) * .02);
    shadow(10, r + 30, r, 16, .35);
    surf(ell(0, 0, r, r), -r, -r, r * 2, r * 2, COPPER, { specA: .7 });
    surf(ell(0, 0, r * .84, r * .84), -r * .84, -r * .84, r * 1.68, r * 1.68, CREAM, { hatch: false, rim: false, specA: .4, lw: .8 });
    // setor 0→20 min
    if (sw > 0) { X.fillStyle = 'rgba(229,57,53,.28)'; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r * .8, -Math.PI / 2, -Math.PI / 2 + TAU / 3 * sw); X.closePath(); X.fill(); }
    for (let k = 0; k < 12; k++) { const an = k / 12 * TAU; line([Math.cos(an) * r * .68, Math.sin(an) * r * .68, Math.cos(an) * r * .78, Math.sin(an) * r * .78], k % 3 ? 3 : 6, INK); }
    [['12', 0, -1], ['3', 1, 0], ['6', 0, 1], ['9', -1, 0]].forEach(([s, dx, dy]) => txt(s, dx * r * .54, dy * r * .54 + 2, r * .2));
    const mh = -Math.PI / 2 + TAU / 3 * sw;
    line([0, 0, Math.cos(mh) * r * .7, Math.sin(mh) * r * .7], 8, INK); line([0, 0, Math.cos(-Math.PI / 2 + .4 + sw * .17) * r * .45, Math.sin(-Math.PI / 2 + .4 + sw * .17) * r * .45], 10, INK);
    const sh = -Math.PI / 2 + t * 6; line([0, 0, Math.cos(sh) * r * .74, Math.sin(sh) * r * .74], 3, RED);
    surf(ell(0, 0, 10, 10), -10, -10, 20, 20, REDP, { hatch: false, lw: .5 });
    X.restore();
    // contador "20 MIN"
    const la = E.back(p(t, T.minutos - .05, .35)) * a;
    if (la > 0) { const n = Math.round(20 * E.o(p(t, T.minutos, .6))); pill(x, y + r + 60, (n < 10 ? '0' : '') + n + ' MIN', 42, REDP, '#ffffff', la); }
    ring(t, x, y, T.minutos + .6, r, r + 140, '#ffd7a0', .6);
  }
  function towelRoll(t) {
    const a = E.back(p(t, T.seca - .02, .4)); if (a <= 0) return;
    const rx_ = 760, ry_ = 640, half = 140, R = 58;
    X.save(); X.translate(rx_, ry_); X.scale(a, a); X.translate(-rx_, -ry_);
    // suporte de madeira
    [-1, 1].forEach(d => surf(rr(rx_ + d * (half + 14) - 12, ry_ - 90, 24, 110, 10), rx_ + d * (half + 14) - 12, ry_ - 90, 24, 110, WOODD, { hatch: false, lw: .8 }));
    surf(rr(rx_ - half - 30, ry_ - 100, half * 2 + 60, 22, 8), rx_ - half - 30, ry_ - 100, half * 2 + 60, 22, WOODL, { hatch: false, spec: false });
    // rolo
    surf(rr(rx_ - half, ry_ - R, half * 2, R * 2, 24), rx_ - half, ry_ - R, half * 2, R * 2, ['#ffffff', '#f2efe9', '#c8c0b4'], { specA: .7 });
    X.save(); X.beginPath(); X.roundRect(rx_ - half, ry_ - R, half * 2, R * 2, 24); X.clip(); for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,170,155,.35)'; X.beginPath(); X.arc(rx_ - half + (k % 10) * 30 + 12, ry_ - R + Math.floor(k / 10) * 30 + 14, 3, 0, TAU); X.fill(); } X.restore();
    X.restore();
    // folha desenrolando ('papel') e pressionando o bife ('toalha')
    const un = E.o(p(t, T.papel - .02, .26)), dn = E.io(p(t, T.toalha + .02, .3)), pr = bump(t, T.toalha + .3, .35);
    if (un > 0) {
      const hang = [[rx_ - 125, ry_ + R - 4], [rx_ + 125, ry_ + R - 4], [rx_ + 125, ry_ + R + 280 * un], [rx_ - 125, ry_ + R + 280 * un]];
      const lie = [[rx_ - 160, 990], [rx_ + 150, 985], [rx_ + 172, 1052 + 6 * pr], [rx_ - 178, 1058 + 6 * pr]];
      const P = hang.map((h, i) => [lerp(h[0], lie[i][0], dn), lerp(h[1], lie[i][1], dn)]);
      const torn = t > T.toalha;
      const path = () => { X.moveTo(P[0][0], P[0][1]); if (torn) for (let k = 1; k <= 10; k++) X.lineTo(lerp(P[0][0], P[1][0], k / 10), lerp(P[0][1], P[1][1], k / 10) + (k % 2 ? 7 : 0)); else X.lineTo(P[1][0], P[1][1]); X.quadraticCurveTo(P[1][0] + 12 * dn, (P[1][1] + P[2][1]) / 2, P[2][0], P[2][1]); X.lineTo(P[3][0], P[3][1]); X.quadraticCurveTo(P[3][0] - 12 * dn, (P[0][1] + P[3][1]) / 2, P[0][0], P[0][1]); X.closePath(); };
      const by0 = Math.min(P[0][1], P[1][1]), by1 = Math.max(P[2][1], P[3][1]);
      surf(path, P[3][0], by0, P[2][0] - P[3][0], by1 - by0, ['#ffffff', '#f4f1ec', '#cdc5b8'], { specA: .5 });
      X.save(); X.beginPath(); path(); X.clip();
      for (let k = 0; k < 60; k++) { X.fillStyle = 'rgba(170,160,145,.35)'; X.beginPath(); X.arc(P[3][0] + (k % 12) * 30 + 10, by0 + Math.floor(k / 12) * 26 + 10, 3, 0, TAU); X.fill(); }
      // úmido: manchas que crescem
      const wet = E.o(p(t, T.toalha + .3, .7));
      for (let k = 0; k < 7; k++) { const r = (18 + rnd(k) * 26) * wet; X.fillStyle = 'rgba(205,120,120,.32)'; X.beginPath(); X.ellipse(rx_ - 110 + k * 36, 1020 + (k % 2) * 14, r, r * .45, 0, 0, TAU); X.fill(); }
      X.restore();
    }
  }
  function fridgeScene(t) {
    if (t < T.tira - 1 || t > T.esquenta + 1 || !vis(ZC, 300, ZC + 1100, 1900)) return;
    X.save(); X.translate(ZC, 0);
    // pedra (ardósia) na bancada
    shadow(760, 1092, 230, 14, .5);
    surf(poly([560, 1040, 960, 1040, 990, 1090, 530, 1090]), 530, 1040, 460, 50, SLATE, { specA: .25 });
    surf(rr(530, 1090, 460, 16, 4), 530, 1090, 460, 16, ['#3a3d42', '#202226', '#0a0b0c'], { hatch: false, spec: false });
    // bife: sai da geladeira em arco e pousa na pedra
    const fl = p(t, T.geladeira - .02, .34);
    if (fl > 0) {
      const u = E.s(fl), x = lerp(265, 760, u), y = lerp(920, 1010, u) - 260 * Math.sin(fl * Math.PI), rot = fl < 1 ? Math.sin(fl * Math.PI) * -.5 : 0;
      const sq = fl >= 1 ? .1 * Math.sin((t - T.geladeira - .32) * 22) * Math.exp(-(t - T.geladeira - .32) * 6) : 0;
      const frost = lerp(.6, 0, E.io(p(t, T.minutos, .9))), drops = E.o(p(t, T.minutos + .4, .6)) * (1 - p(t, T.toalha + .2, .4));
      X.save(); X.translate(x, y); X.rotate(rot); X.scale(lerp(.86, 1.18, u) * (1 + sq), lerp(.86, 1.18, u) * (1 - sq)); X.translate(-x, -y);
      steak(x, y, 260, 104, { frost, th: 28, seed: 7, drops, noShadow: fl < 1 });
      X.restore();
      if (fl >= 1) { const sa = frost; if (sa > .05) steam(760, 980, 120, t, 3, .4 * sa, 60, '200,235,255'); }
    }
    towelRoll(t);
    X.restore();
    // geladeira fica na frente da bancada
    X.save(); X.translate(ZC, 0); fridge(t); wallClock(780, 520, 120, t); X.restore();
  }

  // ---------- 4–7. fogão com duas frigideiras de ferro (ZD) ----------
  const PLX = 290, PRX = 790, PRC = 990, PRR = 215, PRY = 70, PDEP = 56;
  const RS = [[-118, -2, 1], [0, 10, 3], [118, -2, 2]];   // bifes da frigideira certa (dx, dy, ordem)
  const LS = [[-110, -14], [0, -18], [110, -14], [-62, 14], [62, 14], [0, -2]];
  function stoveBase(t) {
    // tampo de vidro preto do cooktop
    surf(rr(40, CT + 4, 1000, 40, 8), 40, CT + 4, 1000, 40, ['#3a3c40', '#16171a', '#050506'], { hatch: false, specA: .25 });
    line([60, CT + 12, 1020, CT + 12], 2, 'rgba(255,255,255,.25)');
    // queimadores e grades
    [PLX, PRX].forEach(bx => { surf(ell(bx, CT + 16, 120, 16), bx - 120, CT, 240, 32, CAST, { hatch: false, spec: false, rim: false, lw: .8 }); surf(ell(bx, CT + 12, 70, 9), bx - 70, CT + 3, 140, 18, ['#9aa0a8', '#50555c', '#202226'], { hatch: false, spec: false, rim: false, lw: .6 }); });
    // painel de botões + forno
    surf(rr(140, CT + 116, 800, 78, 12), 140, CT + 116, 800, 78, ['#4a4e56', '#25272c', '#0e0f11'], { hatch: false, specA: .2 });
    [[PLX, 'L'], [450, ''], [630, ''], [PRX, 'R']].forEach(([x, k]) => { const on = k === 'R' ? p(t, T.esquenta - .05, .15) : k === 'L' ? p(t, T.lotar, .15) : 0, ang = -Math.PI / 2 - 1.4 * E.back(on);
      surf(ell(x, CT + 155, 26, 26), x - 26, CT + 129, 52, 52, STEEL, { hatch: false, specA: .9 }); line([x, CT + 155, x + Math.cos(ang) * 20, CT + 155 + Math.sin(ang) * 20], 6, on > 0 ? RED : '#e9eef2'); if (on > 0) glow(x, CT + 155, 50, '255,140,60', .4 * on); });
    surf(rr(140, CT + 206, 800, 590, 18), 140, CT + 206, 800, 590, STEEL, { specA: .3 });
    surf(rr(220, CT + 220, 640, 26, 13), 220, CT + 220, 640, 26, ['#ffffff', '#c4ccd4', '#69727c'], { hatch: false, specA: 1 });
    X.save(); X.beginPath(); X.roundRect(210, CT + 280, 660, 440, 20); X.clip(); const ig = X.createLinearGradient(0, CT + 280, 0, CT + 720); ig.addColorStop(0, '#2b2522'); ig.addColorStop(1, '#0e0b0a'); X.fillStyle = ig; X.fillRect(210, CT + 280, 660, 440); glow(540, CT + 560, 300, '255,120,40', .18 + .05 * Math.sin(t * 3)); X.globalAlpha = .35; X.strokeStyle = '#ffffff'; X.lineCap = 'round'; X.lineWidth = 14; X.beginPath(); X.moveTo(260, CT + 690); X.lineTo(390, CT + 310); X.stroke(); X.restore();
    X.lineWidth = LW * 1.1; X.strokeStyle = INK; X.beginPath(); X.roundRect(210, CT + 280, 660, 440, 20); X.stroke();
    // pano de prato listrado pendurado no puxador
    X.save(); X.translate(640, CT + 228); X.rotate(Math.sin(t * 1.3) * .015);
    const pth = () => { X.moveTo(0, 0); X.lineTo(170, 0); X.quadraticCurveTo(178, 150, 168, 300); X.lineTo(6, 306); X.quadraticCurveTo(-8, 150, 0, 0); X.closePath(); };
    X.save(); X.beginPath(); pth(); X.clip(); X.fillStyle = '#f4ead8'; X.fillRect(-10, 0, 200, 320); X.fillStyle = 'rgba(229,57,53,.75)'; for (let j = 0; j < 4; j++) X.fillRect(-10, 40 + j * 70, 200, 16); const g = X.createLinearGradient(0, 0, 170, 0); g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(40,20,10,.3)'); X.fillStyle = g; X.fillRect(-10, 0, 200, 320); X.restore();
    X.beginPath(); pth(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke(); X.restore();
  }
  function grate(bx) { surf(rr(bx - 250, CT - 8, 500, 14, 6), bx - 250, CT - 8, 500, 14, CAST, { hatch: false, spec: false, rim: false, lw: .8 }); [bx - 200, bx + 200].forEach(x => surf(rr(x - 8, CT - 8, 16, 34, 5), x - 8, CT - 8, 16, 34, CAST, { hatch: false, spec: false, rim: false, lw: .8 })); }
  function gauge(t) {   // termômetro de mostrador: frio → quente
    const a = E.back(p(t, T.frig2 - .05, .4)) * (1 - E.i(p(t, T.coloca - .1, .3))); if (a <= 0) return;
    const x = 470, y = 720, r = 86, heat = E.io(p(t, T.frig2, T.fumaca - T.frig2 + .2));
    X.save(); X.translate(x, y); X.scale(a, a); X.rotate(-.05 + Math.sin(t * 1.7) * .02);
    shadow(6, r + 22, r * .9, 12, .4);
    surf(ell(0, 0, r, r), -r, -r, r * 2, r * 2, STEEL, { specA: .8 });
    surf(ell(0, 0, r * .8, r * .8), -r * .8, -r * .8, r * 1.6, r * 1.6, CREAM, { hatch: false, rim: false, specA: .4, lw: .7 });
    const A0 = Math.PI * .8, A1 = Math.PI * 2.2;
    for (let k = 0; k < 24; k++) { const u = k / 24, an = lerp(A0, A1, u); X.strokeStyle = mix('#3b8be0', '#E53935', u); X.lineWidth = 12; X.beginPath(); X.arc(0, 0, r * .62, an, an + (A1 - A0) / 24 + .01); X.stroke(); }
    const an = lerp(A0, A1, .08 + .86 * heat) + Math.sin(t * 30) * .03 * heat;
    line([0, 0, Math.cos(an) * r * .66, Math.sin(an) * r * .66], 7, INK); surf(ell(0, 0, 11, 11), -11, -11, 22, 22, REDP, { hatch: false, lw: .5 });
    txt(heat > .7 ? 'QUENTE' : 'FRIO', 0, r * .42, 18, { fill: heat > .7 ? RED : '#3b6ea8' });
    X.restore();
    if (heat > .8) glow(x, y, 150, '255,90,40', .25 * (heat - .8) * 5);
    ring(t, x, y, T.fumaca, r, r + 120, '#ff8a50', .6);
  }
  function oilBottle(t) {
    const tin = p(t, T.fio - .04, .3), tout = E.i(p(t, T.coloca - .12, .3)); if (tin <= 0 || tout >= 1) return;
    const tilt = 1.9 * E.io(p(t, T.fio + .1, .25)), x = lerp(360, 590, E.o(tin)) - 420 * tout, y = 700 + 40 * tout;
    // fio de óleo brilhante
    const fs = p(t, T.oleo - .08, .12) * (1 - p(t, T.coloca - .2, .12));
    const mx = x + Math.sin(tilt) * 160, my = y - Math.cos(tilt) * 160;
    if (fs > 0) { const ey = lerp(my, PRC + 6, fs); X.save(); X.lineCap = 'round'; X.beginPath(); X.moveTo(mx, my); X.quadraticCurveTo(mx + 14, (my + ey) / 2, mx + 8, ey); X.lineWidth = 12; X.strokeStyle = INK; X.stroke(); X.lineWidth = 7; X.strokeStyle = '#f2b52a'; X.stroke(); X.setLineDash([10, 22]); X.lineDashOffset = -t * 260; X.lineWidth = 3; X.strokeStyle = '#fff6c8'; X.stroke(); X.restore(); sparkle(mx + 8, ey - 6, .5 + .2 * Math.sin(t * 20), fs); }
    X.save(); X.translate(x, y); X.rotate(tilt);
    shadow(0, 130, 60, 10, .2);
    // corpo de vidro com óleo dourado
    const body = () => { X.moveTo(-50, 120); X.lineTo(-50, -40); X.quadraticCurveTo(-50, -80, -18, -100); X.lineTo(-18, -150); X.lineTo(18, -150); X.lineTo(18, -100); X.quadraticCurveTo(50, -80, 50, -40); X.lineTo(50, 120); X.quadraticCurveTo(0, 132, -50, 120); X.closePath(); };
    X.save(); X.beginPath(); body(); X.clip(); const g = X.createLinearGradient(-50, 0, 50, 0); g.addColorStop(0, '#ffe08a'); g.addColorStop(.5, '#e9a81a'); g.addColorStop(1, '#9a6408'); X.fillStyle = g; X.fillRect(-60, -160, 120, 300); X.restore();
    surf(body, -50, -150, 100, 280, ['rgba(255,255,255,.4)', 'rgba(255,255,255,.08)', 'rgba(0,0,0,.15)'], { hatch: false, specA: .7 });
    line([-34, -40, -34, 100], 8, 'rgba(255,255,255,.75)');
    surf(rr(-36, -10, 72, 74, 8), -36, -10, 72, 74, CREAM, { hatch: false, spec: false, rim: false, lw: .6 }); txt('ÓLEO', 0, 26, 20, { fill: '#8a4a10', maxW: 64 });
    surf(rr(-22, -172, 44, 26, 6), -22, -172, 44, 26, COPPER, { hatch: false, spec: false, lw: .7 });
    X.restore();
  }
  function shaker(t) {
    const a = E.back(p(t, T.sal - .05, .3)), out = E.io(p(t, T.fogo - .1, .35)); if (a <= 0 || out >= 1) return;
    const x = 850 + 520 * out, y = 690 - 60 * out + Math.sin(t * 2) * 4, sh = t > T.sal && t < T.hora + .1 ? Math.sin(t * 34) * .28 : 0;
    // grãos caindo e brilhando
    const gs = p(t, T.sal, .1) * (1 - p(t, T.hora + .15, .3));
    for (let k = 0; k < 26; k++) { const u = (t * 1.6 + rnd(k * 3.3)) % 1, cyc = Math.floor(t * 1.6 + rnd(k * 3.3)); if (gs <= 0) break; const gx = x - 40 + rnd(k * 5 + cyc) * 80 + u * (rnd(k * 9 + cyc) - .5) * 60, gy = y + 110 + u * 260; X.fillStyle = `rgba(255,255,255,${gs * (1 - u * .5)})`; X.fillRect(gx - 3, gy - 3, 6, 6); X.strokeStyle = `rgba(30,22,18,${.5 * gs})`; X.lineWidth = 1.2; X.strokeRect(gx - 3, gy - 3, 6, 6); if (k % 5 === 0) sparkle(gx, gy, .35, gs); }
    X.save(); X.translate(x, y); X.rotate(sh + Math.PI * (1 - out * .2)); X.scale(a, a);
    shadow(0, -150, 50, 8, 0);
    surf(() => { X.moveTo(-50, 100); X.lineTo(-56, -40); X.quadraticCurveTo(-56, -70, -36, -74); X.lineTo(36, -74); X.quadraticCurveTo(56, -70, 56, -40); X.lineTo(50, 100); X.quadraticCurveTo(0, 112, -50, 100); X.closePath(); }, -56, -74, 112, 186, ['#f6fbff', '#cfdfe8', '#86a0ae'], { hatch: false, specA: .8, alpha: .95 });
    X.save(); X.beginPath(); X.rect(-48, -10, 96, 104); X.clip(); X.fillStyle = 'rgba(255,255,255,.85)'; X.beginPath(); X.roundRect(-46, 10, 92, 86, 10); X.fill(); for (let k = 0; k < 30; k++) { X.fillStyle = 'rgba(170,180,190,.6)'; X.fillRect(-42 + rnd(k) * 84, 14 + rnd(k * 3) * 78, 3, 3); } X.restore();
    line([-36, -50, -36, 80], 7, 'rgba(255,255,255,.8)');
    surf(() => { X.moveTo(-40, -74); X.lineTo(-34, -118); X.quadraticCurveTo(0, -134, 34, -118); X.lineTo(40, -74); X.closePath(); }, -40, -134, 80, 60, STEEL, { hatch: false, specA: .9 });
    for (let k = -1; k <= 1; k++) { X.fillStyle = INK; X.beginPath(); X.arc(k * 14, -116, 4, 0, TAU); X.fill(); }
    X.restore();
  }
  function spatula(tx, ty, rot, hl = 700) {   // espátula: lâmina pra esquerda, cabo sai pela direita da tela
    X.save(); X.translate(tx, ty); X.rotate(rot);
    surf(poly([0, -8, 130, -26, 150, -22, 150, 22, 130, 26, 0, 14]), 0, -26, 150, 52, STEEL, { hatch: false, specA: .9 });
    for (let k = 0; k < 3; k++) surf(rr(30 + k * 34, -10, 20, 20, 8), 30 + k * 34, -10, 20, 20, ['#3a3c40', '#1a1b1e', '#050506'], { hatch: false, spec: false, rim: false, lw: .5 });
    surf(poly([150, -6, 270, -18, 270, -8, 150, 6]), 150, -18, 120, 24, STEEL, { hatch: false, spec: false, lw: .7 });
    surf(rr(262, -26, hl, 36, 18), 262, -26, hl, 36, WOODD, { hatch: false, specA: .4 });
    [300, 360].forEach(x => surf(ell(x, -8, 6, 6), x - 6, -14, 12, 12, COPPER, { hatch: false, spec: false, rim: false, lw: .4 }));
    X.restore();
  }
  function steakStateRight(t, k) {   // cozimento de cada bife na frigideira certa
    const flipT = k === 1 ? T.lado : k === 0 ? T.lado + .3 : T.lado + .42;
    return { flipT, bot: E.o(p(t, T.bifes, 3)), top: t > flipT + .2 ? 1 : 0 };
  }
  function stoveScene(t) {
    if (t < T.esquenta - 1 || t > T.tira2 + 1 || !vis(ZD, 300, ZD + 1100, 1900)) return;
    X.save(); X.translate(ZD, 0);
    // prateleira de temperos sobre o azulejo (canto esquerdo)
    shelf(40, 300, 640); jar(70, 536, 80, 104, '#8a2a14', 'PÁPRICA', 'rgba(255,180,120,.5)'); jar(170, 546, 80, 94, '#3a2a20', 'PIMENTA', 'rgba(200,190,170,.6)');
    stoveBase(t);
    grate(PLX); grate(PRX);
    const lvR = E.back(p(t, T.esquenta - .02, .25)) * (1 + .5 * bump(t, T.fogo - .03, .45));
    const lvL = E.back(p(t, T.lotar - .02, .25)) * (1 - p(t, T.sal + .5, .3));
    const hot = E.io(p(t, T.esquenta, 1.6));
    // frigideira lotada (esquerda) — aparece em 'Se lotar'
    const lIn = E.o(p(t, T.se - .1, .35));
    if (lIn > 0 || t > T.se) {
      gasFlames(PLX, CT + 12, 120, lvL, t, false);
      X.save(); X.translate(-600 * (1 - lIn), 0);
      skillet(PLX, PRC, PRR, PRY, PDEP, { dir: -1, hot: lvL * .6, inside: () => {
        const gray = E.io(p(t, T.cozinha - .05, .6));
        LS.forEach(([dx, dy], k) => { const d = p(t, T.lotar + k * .085, .22); if (d <= 0) return; const yy = PRC + dy - 280 * (1 - E.i(d)) - (k === 5 ? 26 : 0); X.save(); X.globalAlpha = cl(d * 3); steak(PLX + dx, yy, 118, 62, { th: 16, seed: 11 + k, gray, noShadow: true }); X.restore(); });
        // água subindo
        const w = E.io(p(t, T.solta - .05, .5));
        if (w > 0) { X.save(); X.beginPath(); X.ellipse(PLX, PRC, PRR - 8, PRY - 6, 0, 0, TAU); X.clip(); const top = PRC + PRY - 20 - 64 * w; X.fillStyle = 'rgba(120,180,230,.5)'; X.beginPath(); X.moveTo(PLX - PRR, PRC + PRY + 20); for (let x = PLX - PRR; x <= PLX + PRR; x += 12) X.lineTo(x, top + Math.sin(x * .05 + t * 8) * 4); X.lineTo(PLX + PRR, PRC + PRY + 20); X.closePath(); X.fill(); X.strokeStyle = 'rgba(230,245,255,.85)'; X.lineWidth = 3; X.beginPath(); for (let x = PLX - PRR; x <= PLX + PRR; x += 12) X.lineTo(x, top + Math.sin(x * .05 + t * 8) * 4); X.stroke();
          for (let k = 0; k < 8; k++) { const u = (t * 1.3 + rnd(k)) % 1; X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 2; X.beginPath(); X.arc(PLX - 160 + k * 46, top + 10 - u * 8, 5 + 4 * u, 0, TAU); X.stroke(); } X.restore(); }
        // vapor cinza de carne cozinhando (não sela)
        if (gray > 0) steam(PLX, PRC - 30, 200, t, 4, .45 * gray, 80, '220,220,225', 16);
      } });
      gasFlames(PLX, CT + 12, 120, lvL, t, true);
      // gotas azuis saltando em 'água'
      for (let k = 0; k < 9; k++) { const u = p(t, T.agua - .05 + (k % 3) * .08, .6); if (u <= 0 || u >= 1) continue; const an = -Math.PI * (.15 + .7 * k / 8), d = 120 + 160 * u; const dx = PLX + Math.cos(an) * d, dy = PRC - 40 + Math.sin(an) * d * .9 + 300 * u * u; surf(() => { X.moveTo(dx, dy - 18); X.quadraticCurveTo(dx + 13, dy, dx, dy + 10); X.quadraticCurveTo(dx - 13, dy, dx, dy - 18); X.closePath(); }, dx - 13, dy - 18, 26, 28, ['#d8f0ff', '#5aaef0', '#1e5f9e'], { hatch: false, rim: false, lw: .6, specA: .9, alpha: 1 - u * .6 }); }
      X.restore();
    }
    // frigideira certa (direita)
    gasFlames(PRX, CT + 12, 120, lvR, t, false);
    glow(PRX, CT, 240, '255,140,60', .3 * lvR);
    const oil = E.o(p(t, T.oleo + .05, .6));
    skillet(PRX, PRC, PRR, PRY, PDEP, { dir: 1, hot, oil, inside: () => {
      RS.forEach(([dx, dy, ord], k) => {
        const tDrop = ord === 1 ? T.maximo : ord === 2 ? T.tres : T.bifes;
        const d = p(t, tDrop - .02, .22); if (d <= 0) return;
        const st = steakStateRight(t, k);
        let x = PRX + dx, y = PRC + dy - 300 * (1 - E.i(d)), fl = 1, rot = 0;
        const land = d >= 1 ? Math.sin((t - tDrop - .2) * 26) * .12 * Math.exp(-(t - tDrop - .2) * 7) : 0;
        // virada: a do meio com a espátula, as outras dão um pulinho
        const fu = p(t, st.flipT, k === 1 ? .4 : .3);
        if (fu > 0 && fu < 1) { y -= (k === 1 ? 190 : 90) * Math.sin(fu * Math.PI); fl = Math.cos(fu * Math.PI); rot = (k === 1 ? -.35 : .2) * Math.sin(fu * Math.PI); x += (k === 1 ? -10 : 0) * Math.sin(fu * Math.PI); }
        // tentativa de virar de novo em 'não' (o bife sobe um tico e volta)
        if (k === 1) { const tr = bump(t, T.nao + .25, .3); y -= 16 * tr; }
        const showTop = fu > .5 ? 1 : 0, cook = fu > .5 ? st.bot : 0;
        X.save(); X.globalAlpha = cl(d * 3); X.translate(x, y); X.rotate(rot); X.scale(1 + land, (Math.abs(fl) < .08 ? .08 : Math.abs(fl)) * (1 - land)); X.translate(-x, -y);
        steak(x, y, 120, 66, { th: 16, seed: 21 + k, cook, bot: st.bot, noShadow: true, gloss: cook * .6, marks: true });
        X.restore();
        // sal brilhando sobre os bifes
        const sa = p(t, T.sal + .15, .3) * (1 - p(t, T.lado, .2));
        if (sa > 0) saltFlakes(x, y - 4, 90, 40, 14, k * 7, sa); if (sa > 0) sparkle(x + 20 * Math.sin(t * 3 + k), y - 10, .35, sa * (.5 + .5 * Math.sin(t * 9 + k)));
        // chiado: linhas de som/vapor quando cai
        const ch = p(t, tDrop + .18, .7);
        if (ch > 0 && ch < 1) for (let j = 0; j < 6; j++) { const an = -Math.PI / 2 + (j - 2.5) * .45, r0 = 60 + 70 * E.o(ch); line([x + Math.cos(an) * r0, y - 20 + Math.sin(an) * r0 * .7, x + Math.cos(an) * (r0 + 26), y - 20 + Math.sin(an) * (r0 + 26) * .7], 6, '#ffffff', 1 - ch); }
        if (d >= 1) steam(x, y - 20, 150, t + k, 2, .5, 34);
      });
      // fumaça subindo (até sair fumaça)
      const sm = p(t, T.sair - .05, .4) * (1 - p(t, T.coloca, .5));
      if (sm > 0) steam(PRX, PRC - 10, 340, t, 5, .6 * sm, 70, '225,220,215', 22);
      // ar tremendo de calor
      const hz = p(t, T.frig2 - .05, .3) * (1 - p(t, T.coloca, .4));
      if (hz > 0) for (let j = 0; j < 5; j++) { const yy = PRC - 60 - j * 46; if (topFade(yy) <= 0) continue; X.save(); X.globalAlpha = .35 * hz * topFade(yy); X.strokeStyle = '#ffd9b0'; X.lineWidth = 4; X.beginPath(); for (let x = PRX - 150; x <= PRX + 150; x += 10) X.lineTo(x, yy + Math.sin(x * .06 + t * 9 + j) * 6); X.stroke(); X.restore(); }
    } });
    gasFlames(PRX, CT + 12, 120, lvR, t, true);
    gauge(t); oilBottle(t); shaker(t);
    // espátula: vira em 'cada lado'; volta em 'não' e leva bronca em 'virando'
    { let tx = null, ty = 1022, rot = -.06;
      const a = p(t, T.cada - .02, .2), lift = p(t, T.lado, .4), back = E.io(p(t, T.lado + .42, .2));
      if (a > 0 && t < T.nao) { tx = lerp(1350, PRX - 70, E.o(a)) + 260 * back; ty = 1022 - 70 * Math.sin(lift * Math.PI); rot = -.06 - .5 * Math.sin(lift * Math.PI); }
      if (t >= T.nao) { const an = E.io(p(t, T.nao, .14)), lu = E.o(p(t, T.nao + .14, .16)), out = E.i(p(t, T.virando + .25, .4)); tx = PRX + 190 + 70 * an - 250 * lu * (1 - out) + 700 * out; tx += t > T.virando && t < T.virando + .5 ? Math.sin(t * 70) * 10 * (1 - p(t, T.virando, .5)) : 0; ty = 1010; }
      if (tx !== null) spatula(tx, ty, rot); }
    // X / ✓ e rótulos da comparação
    const lab = E.back(p(t, T.lotar - .02, .35)) * (1 - E.i(p(t, T.sal - .25, .25)));
    if (lab > 0) pill(PLX, 800, 'LOTADA', 40, REDP, '#ffffff', lab, -.04);
    const ok = p(t, T.agua + .3, .25), okOut = E.i(p(t, T.sal - .25, .25));
    if (ok > 0) { pill(PRX, 800, '3 POR VEZ', 40, GREEN, '#ffffff', E.back(ok) * (1 - okOut), .04); check(PRX, 960, lerp(1.4, 1, E.o(ok)) * (1 - okOut), ok); ring(t, PRX, 960, T.agua + .3, 110, 300, '#a8eec0', .6); }
    const xs = p(t, T.agua - .03, .2); if (xs > 0) { const o2 = 1 - E.i(p(t, T.sal - .25, .25)); bigX(PLX, 960, lerp(1.4, .62, E.o(xs)) * o2, xs, 290, 160); ring(t, PLX, 960, T.agua, 110, 320, RED, .6); }
    X.restore();
  }

  // ---------- 8–9. tábua: descanso, corte e close (ZE) ----------
  const CUTS = [660, 600, 540, 480, 420], BND = [340, 420, 480, 540, 600, 660, 740];
  function chefKnife(cx, cy, rot) {   // origem no meio do fio da lâmina; cabo pra direita
    X.save(); X.translate(cx, cy); X.rotate(rot);
    const blade = () => { X.moveTo(-210, -4); X.quadraticCurveTo(-120, 6, 0, 4); X.lineTo(150, 2); X.lineTo(150, -92); X.lineTo(-60, -84); X.quadraticCurveTo(-170, -60, -210, -4); X.closePath(); };
    surf(blade, -210, -92, 360, 98, STEEL, { specA: .85 });
    X.save(); X.beginPath(); blade(); X.clip(); line([-200, -2, 150, 2], 10, 'rgba(255,255,255,.85)'); line([-140, -60, 140, -70], 4, 'rgba(120,130,140,.4)'); X.restore();
    surf(rr(146, -96, 24, 100, 8), 146, -96, 24, 100, STEEL, { hatch: false, specA: .9 });
    surf(rr(168, -84, 230, 70, 24), 168, -84, 230, 70, WOODD, { specA: .4 });
    [220, 290, 360].forEach(x => surf(ell(x, -49, 8, 8), x - 8, -57, 16, 16, STEEL, { hatch: false, rim: false, lw: .4 }));
    X.restore();
  }
  function boardScene(t) {
    if (t < T.tira2 - 1 || t > T.entra + 1 || !vis(ZE, 300, ZE + 1100, 1900)) return;
    X.save(); X.translate(ZE, 0);
    // prateleira: moedor de pimenta, pote de flor de sal, alecrim
    shelf(90, 400, 790); pepperMill(140, 790, 160); jar(200, 690, 90, 100, '#f6f2ea', 'FLOR DE SAL', 'rgba(170,170,170,.6)'); herbPot(340, 790, t, .75);
    shelf(720, 990, 790); jar(750, 680, 86, 110, '#6a2a10', 'CHIMICHURRI', 'rgba(80,140,40,.7)'); surf(ell(900, 760, 60, 26), 840, 734, 120, 52, COPPER, { specA: .7 });
    // tábua grossa de madeira
    shadow(540, 1150, 420, 26, .55);
    surf(rr(150, 1080, 780, 64, 26), 150, 1080, 780, 64, ['#b9783e', '#8a521e', '#4e2a0c'], { hatch: false, spec: false });
    surf(rr(150, 930, 780, 190, 40), 150, 930, 780, 190, BOARD, { specA: .3 });
    X.save(); X.beginPath(); X.roundRect(150, 930, 780, 190, 40); X.clip(); X.strokeStyle = 'rgba(120,64,24,.32)'; X.lineWidth = 2.5; for (let k = 0; k < 8; k++) { X.beginPath(); for (let x = 150; x <= 930; x += 20) X.lineTo(x, 948 + k * 22 + Math.sin(x * .015 + k * 1.7) * 6); X.stroke(); }
    X.fillStyle = 'rgba(110,56,18,.4)'; X.beginPath(); X.ellipse(820, 1080, 16, 8, .3, 0, TAU); X.fill();
    X.lineWidth = 5; X.strokeStyle = 'rgba(90,46,14,.45)'; X.beginPath(); X.roundRect(176, 950, 728, 150, 30); X.stroke(); X.restore();
    // poça de suco no sulco ('suculento')
    const jp = E.o(p(t, T.suculento + .2, .9));
    if (jp > 0) { X.save(); X.globalAlpha = .75; const g = X.createRadialGradient(560, 1090, 0, 560, 1090, 220 * jp); g.addColorStop(0, 'rgba(190,40,50,.7)'); g.addColorStop(1, 'rgba(190,40,50,0)'); X.fillStyle = g; X.beginPath(); X.ellipse(560, 1090, 220 * jp, 26 * jp, 0, 0, TAU); X.fill(); line([470, 1084, 600, 1082], 4, 'rgba(255,220,220,.8)', jp); X.restore(); }
    // bife sai da frigideira e pousa na tábua
    const fl = p(t, T.tira2 - .02, .38);
    const fan = p(t, T.fica - .12, .5);
    if (fl > 0 && fan < 1) {
      const u = E.s(fl), x = lerp(-320, 540, u), y = lerp(760, 1010, u) - 220 * Math.sin(fl * Math.PI), rot = (1 - u) * -1.2;
      const sq = fl >= 1 ? .08 * Math.sin((t - T.tira2 - .36) * 22) * Math.exp(-(t - T.tira2 - .36) * 6) : 0;
      X.save(); X.globalAlpha = 1 - E.i(fan);
      if (fl < 1) { X.translate(x, y); X.rotate(rot); X.scale(lerp(.5, 1, u), lerp(.5, 1, u)); X.translate(-x, -y); steak(x, y, 400, 170, { cook: 1, bot: 1, th: 44, seed: 31, gloss: .7 }); }
      else {
        // cortes: cada corte afasta as fatias da direita
        const off = BND.slice(0, 6).map((b, j) => { let o = 0; CUTS.forEach((c, k) => { const m = 5 - k; if (j >= m) o += 16 * E.o(p(t, T.cortar + .02 + k * .1, .14)); }); return o; });
        const tot = off[5];
        X.translate(540, 1010); X.scale(1 + sq, 1 - sq); X.translate(-540, -1010);
        for (let j = 0; j < 6; j++) {
          const dx = off[j] - tot / 2;
          X.save(); X.beginPath(); X.rect(BND[j] + dx - (j === 0 ? 60 : 0), 800, BND[j + 1] - BND[j] + (j === 0 || j === 5 ? 60 : 0), 400); X.clip(); X.translate(dx, 0);
          steak(540, 1010, 400, 170, { cook: 1, bot: 1, th: 44, seed: 31, gloss: .7, noShadow: j > 0 });
          X.restore();
          if (j > 0 && off[j] - off[j - 1] > .5) { const gx = BND[j] + dx, gw = off[j] - off[j - 1]; X.save(); X.fillStyle = '#e8707c'; X.beginPath(); X.roundRect(gx - gw, 940, gw, 120, 4); X.fill(); X.fillStyle = '#7a3a1a'; X.fillRect(gx - gw, 936, gw, 8); X.restore(); line([gx, 935, gx, 1080], LW, INK); }
        }
      }
      X.restore();
      if (fl >= 1 && t < T.fica) steam(540, 950, 230, t, 4, .5 * p(t, T.descansar - .05, .3), 90, '255,255,255', 14);
    }
    // faca do chef
    { const a = p(t, T.cortar - .06, .14), out = E.io(p(t, T.cortar + .58, .3));
      if (a > 0 && out < 1) {
        let k = 0; for (let j = 0; j < 5; j++) if (t > T.cortar + j * .1 - .04) k = j;
        const ph = ((t - T.cortar + .04) % .1) / .1, ch = t < T.cortar ? 1 : (t > T.cortar + .46 ? 1 : (ph < .5 ? 1 - ph * 2 : (ph - .5) * 2));
        const cx = CUTS[k] - 40 + 700 * out, cy = 930 - 120 * ch * (t < T.cortar + .46 ? 1 : 1) - 400 * (1 - E.o(a));
        chefKnife(cx + 40, cy, -.04 + .04 * ch);
      } }
    // fatias em leque (close: 'dourado por fora, suculento por dentro')
    if (fan > 0) {
      const gold = p(t, T.dourado - .05, .3), juice = E.o(p(t, T.suculento - .05, .5));
      for (let k = 0; k < 6; k++) {
        const s = E.back(p(t, T.fica - .12 + k * .05, .4)); if (s <= 0) continue;
        const x = 372 + k * 70, y = 1000 + k * 6;
        X.save(); X.translate(x, y + 40); X.scale(s, s); X.translate(-x, -y - 40);
        slice(x, y, 72, 196, .42, { gold: gold * (.55 + .45 * Math.sin(t * 6 + k)), juice, seed: k * .37 });
        X.restore();
      }
      // brilho que passa na crosta
      const gl = p(t, T.dourado, .7); if (gl > 0 && gl < 1) { X.save(); X.globalCompositeOperation = 'lighter'; const xx = lerp(300, 820, gl); const g = X.createLinearGradient(xx - 70, 0, xx + 70, 0); g.addColorStop(0, 'rgba(255,220,140,0)'); g.addColorStop(.5, 'rgba(255,220,140,.5)'); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(xx - 70, 880, 140, 240); X.restore(); }
      if (gold > 0) for (let k = 0; k < 8; k++) { const u = (t * .8 + k / 8) % 1; sparkle(340 + k * 62 + 20 * Math.sin(k), 900 - 40 * u + (k % 2) * 160, .7 * Math.sin(u * Math.PI) * gold); }
      // alecrim ('fora') e flor de sal ('dentro')
      const r1 = p(t, T.fora - .02, .35);
      if (r1 > 0) { const u = E.o(r1); rosemary(240, 1090 - 260 * (1 - u), 200, -.25 + .6 * (1 - u), 1); rosemary(700, 1110 - 300 * (1 - E.o(p(t, T.fora + .08, .35))), 180, -.05, cl(p(t, T.fora + .06, .1) * 9)); }
      const sf = p(t, T.dentro - .03, .3);
      if (sf > 0) { for (let k = 0; k < 14; k++) { const u = cl(sf * 1.4 - k * .03); if (u <= 0 || u >= 1) continue; const fx = 360 + rnd(k * 7) * 440, fy = 760 + u * 250; X.fillStyle = '#ffffff'; X.fillRect(fx - 4, fy - 4, 8, 8); } saltFlakes(560, 990, 420, 140, 30, 5, E.o(cl((sf - .4) * 2))); }
    }
    X.restore();
  }

  // ---------- 10. CTA (parede vermelha, ZF) ----------
  function phone(t) {
    X.save(); X.translate(770, 1010); X.scale(.82, .82); X.rotate(.06 + Math.sin(t * 1.4) * .012);
    shadow(10, 300, 190, 18, .5);
    surf(rr(-180, -290, 360, 640, 52), -180, -290, 360, 640, DARK, { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.clip();
    X.fillStyle = '#efe6da'; X.fillRect(-160, -270, 320, 600);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,160,130,.18)'; X.beginPath(); X.arc(-160 + rnd(k) * 320, -260 + rnd(k * 3) * 600, 6, 0, TAU); X.fill(); }
    const hg = X.createLinearGradient(0, -270, 0, -170); hg.addColorStop(0, '#2fbf6a'); hg.addColorStop(1, '#178a46'); X.fillStyle = hg; X.fillRect(-160, -270, 320, 100);
    surf(ell(-106, -218, 30, 30), -136, -248, 60, 60, ['#ffffff', '#f2f2f2', '#c8c8c8'], { hatch: false, lw: .6 }); txt('🥩', -106, -218, 30);
    txt('Grupo de Receitas', -64, -232, 24, { align: 'left', fill: '#ffffff', maxW: 210 }); txt('3.215 membros', -64, -200, 17, { align: 'left', fill: 'rgba(255,255,255,.85)', w: 600, maxW: 200 });
    const B = [[T.grupo, -1, 'Receita nova! 🥩', -126], [T.receitas, -1, 'Bife suculento 😍', -58], [T.whats - .1, 1, 'Quero!!', 10], [T.link, 1, 'Entrei! 🙌', 78]];
    B.forEach(([t0, side, s, y]) => { const a = E.back(p(t, t0 - .05, .35)); if (a <= 0) return; X.save(); const bx = side < 0 ? -142 : 142; X.translate(bx, y); X.scale(a, a); X.font = FONT(21, 700); const w = Math.min(260, X.measureText(s).width + 34); const x0 = side < 0 ? 0 : -w;
      X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.roundRect(x0 + 3, -22, w, 48, 18); X.fill(); X.fillStyle = side < 0 ? '#ffffff' : '#d4f8c9'; X.beginPath(); X.roundRect(x0, -25, w, 48, 18); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.35)'; X.stroke();
      txt(s, x0 + 17, 0, 21, { align: 'left', w: 700, maxW: w - 28 }); X.restore(); });
    if (t > T.link + .4) { X.save(); X.fillStyle = '#ffffff'; X.beginPath(); X.roundRect(-142, 120, 90, 40, 16); X.fill(); [0, 1, 2].forEach(k => { X.fillStyle = '#8a8a8a'; X.beginPath(); X.arc(-120 + k * 22, 140 - 5 * Math.max(0, Math.sin(t * 8 - k)), 6, 0, TAU); X.fill(); }); X.restore(); }
    const press = bump(t, T.whats, .25), ba = E.back(p(t, T.grupo + .1, .4));
    if (ba > 0) { X.save(); X.translate(0, 230); X.scale(ba * (1 - .08 * press), ba * (1 - .08 * press)); surf(rr(-132, -34, 264, 68, 34), -132, -34, 264, 68, ['#7fe0a4', '#25a85c', '#11703b'], { hatch: false, lw: .9 }); txt('ENTRAR NO GRUPO', 0, 2, 24, { fill: '#ffffff', maxW: 226 }); X.restore(); }
    X.restore();
    ring(t, 0, 230, T.whats, 30, 150, '#ffffff', .5);
    X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.stroke();
    surf(rr(-50, -284, 100, 20, 10), -50, -284, 100, 20, DARK, { hatch: false, spec: false, rim: false, lw: .5 });
    X.save(); X.globalAlpha = .25; X.strokeStyle = '#ffffff'; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-130, 280); X.lineTo(110, -250); X.stroke(); X.restore();
    X.restore();
  }
  function chatBadge(t, x, y) {
    const ic = E.back(p(t, T.grupo - .05, .45)); if (ic <= 0) return;
    X.save(); X.translate(x, y + Math.sin(t * 2) * 8); X.scale(ic * 2, ic * 2); X.rotate(Math.sin(t * 2.2) * .06);
    shadow(0, 72, 56, 10, .4); surf(ell(0, 0, 62, 62), -62, -62, 124, 124, GREEN, { hatch: false, rim: false, specA: .7, lw: 1.1 }); X.save(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.arc(0, 0, 54, Math.PI * 1.05, Math.PI * 1.6); X.stroke(); X.restore();
    surf(() => { X.moveTo(-32, -22); X.quadraticCurveTo(-32, -36, -16, -36); X.lineTo(16, -36); X.quadraticCurveTo(32, -36, 32, -22); X.lineTo(32, 6); X.quadraticCurveTo(32, 20, 16, 20); X.lineTo(-6, 20); X.lineTo(-24, 36); X.lineTo(-20, 20); X.quadraticCurveTo(-32, 20, -32, 6); X.closePath(); }, -32, -36, 64, 72, ['#ffffff', '#f4fff6', '#cfe9d6'], { hatch: false, rim: false, lw: .7 });
    [-13, 0, 13].forEach((dx, k) => { X.fillStyle = '#1f9d55'; X.beginPath(); X.arc(dx, -8 - 4 * Math.max(0, Math.sin(t * 8 - k)), 5, 0, TAU); X.fill(); });
    const nb = E.back(p(t, T.receitas, .3)); if (nb > 0) { X.save(); X.translate(48, -48); X.scale(nb, nb); surf(ell(0, 0, 22, 22), -22, -22, 44, 44, REDP, { hatch: false, lw: .7 }); txt('+1', 0, 1, 20, { fill: '#ffffff' }); X.restore(); }
    X.restore();
  }
  function arrowL(x, y, s) { if (s <= 0) return; X.save(); X.translate(x, y); X.scale(-s, s); surf(poly([-50, -16, 10, -16, 10, -40, 56, 0, 10, 40, 10, 16, -50, 16]), -50, -40, 106, 80, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: 1.1 }); X.restore(); }
  function ctaCard1(t) {
    const a = E.back(p(t, T.entra - .02, .45));
    X.save(); X.translate(540, 460); X.rotate(-.025 + Math.sin(t * 1.2) * .006); X.scale(a, a); X.translate(-540, -460);
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(92, 352, 900, 240, 30); X.fill();
    surf(rr(80, 340, 900, 240, 30), 80, 340, 900, 240, CREAM, { specA: .35 });
    txt('Entra no grupo de receitas', 530, 408, 58, { maxW: 820 });
    { const u = E.o(p(t, T.whats - .05, .25)), b = 1 + .08 * bump(t, T.whats - .02, .3); X.save(); X.translate(530, 500); X.scale(b, b); X.globalAlpha *= .25 + .75 * u; txt('no WhatsApp', 0, 0, 88, { fill: mix('#9a8a80', RED, u), maxW: 820 }); X.restore(); }
    X.restore();
    // pílula "link na bio" à esquerda, seta discreta em 'bio'
    const pa = E.back(p(t, T.link - .04, .35)), pul = 1 + .08 * bump(t, T.bio, .3);
    if (pa > 0) pill(320, 690, '👉 link na bio', 46, REDP, '#ffffff', pa * pul, -.03);
    const ar = E.back(p(t, T.bio - .04, .35)); arrowL(625 + 10 * Math.abs(Math.sin(t * 6)), 690, ar * .75);
    if (t > T.bio) ring(t, 320, 690, T.bio, 60, 190, '#ffffff', .5);
  }
  function ctaCounter(t) {
    // bancada de granito com tábua e fatias de bife (primeiro plano, abaixo da legenda)
    const y = 1330;
    const g = X.createLinearGradient(0, y, 0, y + 60); g.addColorStop(0, '#55514d'); g.addColorStop(1, '#2c2a28'); X.fillStyle = g; X.fillRect(-60, y, 1200, 60);
    X.fillStyle = '#161413'; X.fillRect(-60, y + 60, 1200, 70);
    for (let i = 0; i < 130; i++) { const s = rnd(i * 3.3); X.fillStyle = s > .6 ? 'rgba(230,220,210,.35)' : 'rgba(10,8,8,.5)'; X.fillRect(-60 + i * 9.4, y + 5 + rnd(i * 7) * 120, 3, 3); }
    line([-60, y, 1140, y], LW, INK); line([-60, y + 60, 1140, y + 60], 3, 'rgba(255,230,200,.4)');
    surf(rr(-60, y + 130, 1200, 600, 0), -60, y + 130, 1200, 400, WOODD, { spec: false, hatch: false, line: false });
    for (let x = 0; x < 1080; x += 270) { surf(rr(x + 10, y + 150, 250, 400, 10), x + 10, y + 150, 250, 400, WOODD, { spec: false }); surf(rr(x + 120, y + 190, 30, 14, 7), x + 120, y + 190, 30, 14, COPPER, { hatch: false, lw: .6 }); }
    // tábua com fatias, alecrim
    shadow(540, y + 230, 430, 22, .55);
    surf(rr(110, y + 150, 860, 46, 22), 110, y + 150, 860, 46, ['#b9783e', '#8a521e', '#4e2a0c'], { hatch: false, spec: false });
    surf(rr(110, y + 50, 860, 120, 36), 110, y + 50, 860, 120, BOARD, { specA: .3 });
    for (let k = 0; k < 7; k++) { const s = 1 + .12 * bump(t, T.entra + .1 + k * .06, .35); const x = 290 + k * 82, yy = y + 110 + Math.sin(t * 2 + k) * 2; X.save(); X.translate(x, yy); X.scale(s, s); X.translate(-x, -yy); slice(x, yy, 58, 150, 1.15, { gold: .5 + .3 * Math.sin(t * 4 + k), juice: .6, seed: k * .3 }); X.restore(); }
    rosemary(170, y + 150, 150, -.3, 1); rosemary(860, y + 140, 130, -2.8, 1);
  }
  function ctaProducts(t) {
    const a0 = T.produtos, card = 1 + .05 * bump(t, a0, .3);
    X.save(); X.translate(540, 430); X.scale(card, card); X.rotate(.015); X.translate(-540, -430);
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(92, 352, 900, 186, 30); X.fill();
    surf(rr(80, 340, 900, 186, 30), 80, 340, 900, 186, CREAM, { specA: .35 });
    txt('Produtos de cozinha', 530, 398, 60, { maxW: 820 });
    const l2 = E.o(p(t, T.cozinha2 - .05, .3)); if (l2 > 0) { X.save(); X.globalAlpha *= l2; X.font = FONT(46); const w1 = X.measureText('que eu uso ').width, w2 = X.measureText('→ link na bio').width, x0 = 530 - (w1 + w2) / 2; txt('que eu uso ', x0, 474, 46, { align: 'left' }); txt('→ link na bio', x0 + w1, 474, 46, { align: 'left', fill: RED }); X.restore(); }
    X.restore();
    // barra magnética com faca do chef e pegador; prateleira com frigideira de ferro e tábua
    surf(rr(110, 600, 520, 26, 10), 110, 600, 520, 26, WOODD, { hatch: false, specA: .4 }); line([120, 613, 620, 613], 5, '#c9d1d8');
    const pop = (x, y, t0, draw) => { const s = E.back(p(t, t0 - .03, .45)); if (s <= 0) return; const wob = .25 * Math.exp(-(t - t0) * 3) * Math.sin((t - t0) * 9); X.save(); X.translate(x, y); X.scale(s, s); X.rotate(wob * .4 + Math.sin(t * 1.5 + x) * .01); draw(); X.restore(); };
    pop(230, 612, a0, () => { X.save(); X.scale(.8, .8); X.rotate(Math.PI / 2); chefKnife(120, 40, 0); X.restore(); });
    pop(420, 612, a0 + .12, () => { [-1, 1].forEach(d => surf(poly([d * 6, 0, d * 22, 0, d * 44, 250, d * 26, 258]), -44, 0, 88, 258, STEEL, { hatch: false, lw: .8 })); surf(rr(-26, -6, 52, 40, 12), -26, -6, 52, 40, REDP, { hatch: false, lw: .8 }); });
    pop(540, 612, a0 + .22, () => { X.save(); X.rotate(Math.PI / 2); spatula(-40, -10, 0, 150); X.restore(); });
    shelf(110, 980, 1040);
    pop(360, 1040, T.cozinha2, () => { shadow(0, 0, 200, 14, .4); X.save(); X.translate(-360, -1040); skillet(360, 975, 170, 52, 44, { dir: -1 }); X.restore(); });
    pop(820, 1040, T.cozinha2 + .12, () => { X.save(); X.rotate(.08); surf(rr(-110, -400, 220, 400, 40), -110, -400, 220, 400, BOARD, { specA: .3 }); X.fillStyle = '#5a2a20'; X.beginPath(); X.ellipse(0, -350, 18, 18, 0, 0, TAU); X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.strokeStyle = 'rgba(120,64,24,.35)'; X.lineWidth = 2.5; for (let k = 0; k < 4; k++) { X.beginPath(); for (let yy = -320; yy < -20; yy += 14) X.lineTo(-60 + k * 40 + Math.sin(yy * .03 + k) * 6, yy); X.stroke(); } X.restore(); });
    for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; sparkle(160 + k * 150, 680 + (k % 2) * 200 - 50 * u, .6 * Math.sin(u * Math.PI) * p(t, a0, .4)); }
  }
  function ctaF(t) {
    if (!vis(ZF - 60, 300, ZF + 1200, 1920)) return;
    X.save(); X.translate(ZF, 0);
    ctaCounter(t);
    const sw = E.io(p(t, T.e - .12, .34));
    if (sw < 1) {
      X.save(); X.translate(-1150 * sw, 0);
      chatBadge(t, 290, 960);
      { const ps = E.back(p(t, T.entra + .08, .45)); if (ps > 0) { X.save(); X.translate(770, 1010); X.scale(ps, ps); X.rotate(.25 * (1 - E.o(p(t, T.entra + .08, .45)))); X.translate(-770, -1010); phone(t); X.restore(); } }
      ctaCard1(t);
      X.restore();
    }
    if (sw > 0) {
      X.save(); X.translate(1150 * (1 - sw), 0);
      ctaProducts(t);
      const nm = E.back(p(t, T.que - .2, .35));
      if (nm > 0) {
        X.save(); X.translate(540, 1170); X.scale(nm, nm);
        X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-382, -54, 780, 116, 28); X.fill();
        surf(rr(-390, -62, 780, 116, 28), -390, -62, 780, 116, ['#ffffff', '#fffaf0', '#efe2c8'], { hatch: false, specA: .4 });
        const s = '@receitandoia', n = Math.floor(s.length * p(t, T.que, Math.max(.3, T.bio2 - T.que - .1))), sh = s.slice(0, n);
        X.font = FONT(70); X.textAlign = 'left'; X.textBaseline = 'middle';
        const full = X.measureText(s).width, w = X.measureText(sh).width, x0 = -full / 2;
        X.fillStyle = INK; X.fillText(sh, x0, -8);
        if (Math.floor(t * 2.4) % 2 === 0 || n < s.length) { X.fillStyle = RED; X.fillRect(x0 + w + 6, -42, 8, 70); }
        const ul = E.o(p(t, T.bio2 - .05, .4)); if (ul > 0) line([x0, 36, x0 + full * ul, 36], 9, RED);
        X.restore();
        if (t > T.bio2) for (let k = 0; k < 6; k++) { const u = (t - T.bio2) * 1.4 + k / 6; sparkle(540 + Math.cos(k * 1.05 + t) * 430, 1170 + Math.sin(k * 1.05 + t) * 90, .6 * (.6 + .4 * Math.sin(u * 5))); }
      }
      X.restore();
    }
    X.restore();
  }

  // ---------- textos de tela (sempre abaixo de y 300) ----------
  function hookText(t) {
    const outA = p(t, T.erro - .1, .14);
    if (outA < 1) {
      const L = [['SEU BIFE FICA', 380, 88, '#ffffff'], ['DURO?', 515, 170, RED]];
      L.forEach(([s, y, sz, col], k) => {
        const u = p(t, -.16 - (1 - k) * .03, .38);
        let sc = lerp(1.3, 1, E.o(u)) * (1 - .15 * outA);
        let sx = 1, shv = 0;
        if (k === 1) { sc *= 1 + .14 * bump(t, T.duro - .02, .24); if (t > T.duro - .02 && t < T.duro + .4) shv = Math.sin(t * 90) * 7 * (1 - p(t, T.duro, .4));
          const rel = T.borr + .56; sx = t < rel ? 1 + .35 * E.io(p(t, T.borr + .14, .4)) : 1 + .35 * Math.exp(-5.5 * (t - rel)) * Math.cos(19 * (t - rel)); }
        bigText(s, 540 + shv, y, sz, col, sc, cl(u * 2.4 + .1) * (1 - outA), { inner: k === 1 ? ['#ffffff', 10] : null, rot: k === 1 ? -.04 + Math.sin(t * 3) * .01 : -.02, sx, maxW: k === 1 ? 640 : 760 });
      });
    }
    const b = p(t, T.erro - .04, .2), outB = p(t, T.para - .08, .22);
    if (b > 0 && outB < 1) {
      const shv = t < T.erro + .5 ? Math.sin(t * 85) * 7 * (1 - p(t, T.erro, .5)) : 0, sc = lerp(1.3, 1, E.o(b)) * (1 - .2 * outB);
      bigText('O ERRO', 540 + shv, 385, 112, '#ffffff', sc, cl(b * 3) * (1 - outB), { rot: -.02 });
      bigText('É ESSE!', 540 - shv, 520, 160, RED, sc * (1 + .1 * bump(t, T.erro + .05, .25)), cl(b * 3) * (1 - outB), { inner: ['#ffffff', 10], rot: -.05, maxW: 700 });
    }
  }
  function labelsText(t) {
    // CARNE GELADA (gelo)
    { const a = p(t, T.gelada - .02, .3), o = p(t, T.tira - .2, .25); if (a > 0 && o < 1) { const sc = lerp(1.25, 1, E.o(a)) * (1 - .15 * o); bigText('CARNE GELADA', 540, 420, 104, '#d8f0ff', sc, cl(a * 3) * (1 - o), { inner: ['#3b8be0', 8], maxW: 900 }); for (let k = 0; k < 5; k++) snowflake(140 + k * 200, 420 + (k % 2 ? -64 : 64), 14, cl(a * 3) * (1 - o) * .8); } }
    // SECA BEM
    { const a = p(t, T.seca - .02, .3), o = p(t, T.esquenta - .25, .25); if (a > 0 && o < 1) bigText('SECA BEM!', 540, 400, 100, '#ffffff', lerp(1.25, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#3b8be0', 8], rot: -.03 }); }
    // ATÉ SAIR FUMAÇA
    { const a = p(t, T.fumaca - .04, .3), o = p(t, T.coloca - .2, .25); if (a > 0 && o < 1) bigText('ATÉ SAIR FUMAÇA', 540, 400, 92, '#ffd27a', lerp(1.25, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#a8401a', 8], maxW: 900, rot: -.02 }); }
    // MÁX. [1→2→3] POR VEZ
    { const a = p(t, T.maximo - .03, .3), o = p(t, T.se - .1, .25);
      if (a > 0 && o < 1) { const al = cl(a * 3) * (1 - o);
        const n = t >= T.bifes - .02 ? 3 : t >= T.tres - .02 ? 2 : 1, nb = 1 + .25 * (bump(t, T.tres - .02, .25) + bump(t, T.bifes - .02, .25));
        X.save(); X.globalAlpha = al;
        const bx = 540, by = 430, s = E.back(a) * (1 - .15 * o);
        X.save(); X.translate(bx - 230, by); X.scale(s, s); bigText('MÁX.', 0, 0, 80, '#ffffff', 1, 1, {}); X.restore();
        X.save(); X.translate(bx, by); X.scale(s * nb, s * nb); shadow(6, 12, 100, 100, .4); surf(ell(0, 0, 92, 92), -92, -92, 184, 184, REDP, { hatch: false, specA: .6, lw: 1.2 }); txt(String(n), 0, 6, 120, { fill: '#ffffff', sw: 12, stroke: INK }); X.restore();
        ring(t, bx, by, T.tres - .02, 92, 118, '#ffffff', .5); ring(t, bx, by, T.bifes - .02, 92, 118, '#ffffff', .5);
        const pv = E.back(p(t, T.por - .03, .3)); if (pv > 0) { X.save(); X.translate(bx + 260, by); X.scale(pv * (1 - .15 * o), pv * (1 - .15 * o)); bigText('POR VEZ', 0, 0, 62, '#ffffff', 1, 1, { maxW: 300 }); X.restore(); }
        X.restore(); } }
    // selo NA HORA
    { const a = p(t, T.hora - .04, .2), o = p(t, T.dois - .12, .2);
      if (a > 0 && o < 1) { const sc = lerp(1.35, 1, E.o(a)) * (1 - o), shv = t < T.hora + .45 ? Math.sin(t * 80) * 6 * (1 - p(t, T.hora, .45)) : 0;
        X.save(); X.translate(250 + shv, 470); X.rotate(-.12); X.scale(sc, sc);
        const sp = () => { for (let i = 0; i <= 44; i++) { const an = i / 44 * TAU, r = i % 2 ? 112 : 124; i ? X.lineTo(Math.cos(an) * r, Math.sin(an) * r) : X.moveTo(Math.cos(an) * r, Math.sin(an) * r); } X.closePath(); };
        shadow(6, 14, 130, 130, .4); surf(sp, -124, -124, 248, 248, REDP, { hatch: false, specA: .5, lw: 1.2 });
        X.save(); X.setLineDash([10, 8]); X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 4; X.beginPath(); X.arc(0, 0, 96, 0, TAU); X.stroke(); X.restore();
        X.strokeStyle = '#ffffff'; X.lineWidth = 7; X.beginPath(); X.arc(0, -40, 26, 0, TAU); X.stroke(); line([0, -40, 0, -56], 5, '#ffffff'); line([0, -40, 12, -34], 5, '#ffffff');
        txt('NA', 0, 8, 40, { fill: '#ffffff', sw: 7, stroke: INK }); txt('HORA', 0, 52, 50, { fill: '#fff3a0', sw: 8, stroke: INK });
        X.restore(); ring(t, 250, 470, T.hora, 120, 150, '#ffffff', .6); } }
    // timer 2 MIN (frigideira)
    { const a = E.back(p(t, T.dois - .04, .4)), o = E.i(p(t, T.tira2 - .15, .25));
      if (a > 0 && o < 1) { const s = a * (1 - o), pr = p(t, T.minutos2, T.tira2 - T.minutos2);
        X.save(); X.translate(240, 470); X.scale(s, s); X.rotate(Math.sin(t * 2) * .03);
        shadow(6, 120, 100, 14, .4);
        surf(rr(-22, -128, 44, 30, 8), -22, -128, 44, 30, STEEL, { hatch: false, spec: false, lw: .8 });
        surf(ell(0, 0, 108, 108), -108, -108, 216, 216, ['#ff8a80', '#E53935', '#9e1c19'], { specA: .6 });
        surf(ell(0, 0, 86, 86), -86, -86, 172, 172, CREAM, { hatch: false, rim: false, specA: .3, lw: .8 });
        X.fillStyle = 'rgba(229,57,53,.3)'; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 80, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - pr)); X.closePath(); X.fill();
        txt('2', 0, -12, 74, { fill: INK }); txt('MIN', 0, 44, 30, { fill: RED });
        X.restore(); ring(t, 240, 470, T.minutos2, 108, 150, '#ffffff', .6); } }
    // NÃO!
    { const a = p(t, T.virando - .03, .2), o = p(t, T.tira2 - .25, .25);
      if (a > 0 && o < 1) { const shv = t < T.virando + .5 ? Math.sin(t * 85) * 8 * (1 - p(t, T.virando, .5)) : 0; bigText('NÃO!', 650 + shv, 440, 170, RED, lerp(1.35, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#ffffff', 10], rot: -.06, maxW: 520 }); } }
    // DESCANSA (pausa) + 2 MIN
    { const a = E.back(p(t, T.descansar - .04, .4)), o = E.i(p(t, T.cortar - .2, .25));
      if (a > 0 && o < 1) { const s = a * (1 - o), pr = p(t, T.dois2, .9);
        X.save(); X.translate(540, 470); X.scale(s, s);
        shadow(6, 14, 110, 110, .4); surf(ell(0, 0, 100, 100), -100, -100, 200, 200, CREAM, { specA: .5, lw: 1.2 });
        if (pr > 0) { X.lineWidth = 16; X.strokeStyle = RED; X.lineCap = 'round'; X.beginPath(); X.arc(0, 0, 82, -Math.PI / 2, -Math.PI / 2 + TAU * pr); X.stroke(); }
        surf(rr(-36, -44, 26, 88, 8), -36, -44, 26, 88, REDP, { hatch: false, lw: .8 }); surf(rr(10, -44, 26, 88, 8), 10, -44, 26, 88, REDP, { hatch: false, lw: .8 });
        X.restore();
        bigText('DESCANSA', 540, 640, 76, '#ffffff', s, 1, { maxW: 560 });
        const mn = E.back(p(t, T.dois2 - .03, .3)) * (1 - o); if (mn > 0) pill(800, 470, '2 MIN', 46, REDP, '#ffffff', mn, .05); } }
    // DOURADO POR FORA / SUCULENTO POR DENTRO
    { const a = p(t, T.dourado - .03, .3), o = p(t, T.entra - .25, .25); if (a > 0 && o < 1) { bigText('DOURADO POR FORA', 540, 380, 88, '#ffcf5a', lerp(1.25, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#7a3a0a', 8], maxW: 940, rot: -.02 }); } }
    { const a = p(t, T.suculento - .03, .3), o = p(t, T.entra - .25, .25); if (a > 0 && o < 1) { bigText('SUCULENTO POR DENTRO', 540, 525, 80, '#ff8a92', lerp(1.25, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#9e1c19', 8], maxW: 960, rot: .02 }); } }
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d');
      DUR = ctx.b - ctx.a;
      const R = i => Math.max(0, ctx.rel(i));
      Object.assign(T, {
        bife: R(1), fica: R(2), duro: R(3), borr: R(5), erro: R(9), para: R(10), colocar: R(12), carne: R(14), gelada: R(15), frig: R(17),
        tira: R(18), geladeira: R(20), vinte: R(21), minutos: R(22), antes: R(23), seca: R(25), papel: R(28), toalha: R(29),
        esquenta: R(30), frig2: R(32), sair: R(34), fumaca: R(35), fio: R(38), oleo: R(40), coloca: R(41), maximo: R(43), tres: R(44), bifes: R(45), por: R(46),
        se: R(48), lotar: R(49), carne2: R(51), cozinha: R(52), solta: R(54), agua: R(55), sal: R(56), hora: R(59), fogo: R(63),
        dois: R(64), minutos2: R(65), cada: R(67), lado: R(68), nao: R(70), virando: R(72), tira2: R(73), descansar: R(76), dois2: R(77), cortar: R(81),
        fica: R(82), dourado: R(83), fora: R(85), suculento: R(87), dentro: R(89), entra: R(90), grupo: R(92), receitas: R(94), whats: R(96),
        link: R(98), bio: R(101), e: R(102), produtos: R(104), cozinha2: R(106), que: R(107), bio2: R(113)
      });
      // câmera: [início, fim, cx, cy, zoom]
      KEYS.push(
        [0, .01, ZA + 540, 900, 1.12],
        [.01, T.para - .1, ZA + 540, 905, 1.18],
        [T.para - .1, T.para + .3, ZB + 540, 890, 1.14],
        [T.para + .3, T.tira - .25, ZB + 540, 885, 1.2],
        [T.tira - .25, T.tira + .15, ZC + 520, 950, 1.0],
        [T.tira + .15, T.seca - .25, ZC + 540, 945, 1.03],
        [T.seca - .25, T.seca + .15, ZC + 720, 905, 1.3],
        [T.seca + .15, T.esquenta - .25, ZC + 725, 905, 1.36],
        [T.esquenta - .25, T.esquenta + .15, ZD + 790, 930, 1.2],
        [T.esquenta + .15, T.se - .15, ZD + 790, 925, 1.26],
        [T.se - .15, T.lotar + .1, ZD + 540, 900, .98],
        [T.lotar + .1, T.sal - .25, ZD + 540, 905, 1.0],
        [T.sal - .25, T.sal + .05, ZD + 800, 950, 1.42],
        [T.sal + .05, T.dois - .15, ZD + 800, 945, 1.46],
        [T.dois - .15, T.dois + .2, ZD + 780, 960, 1.3],
        [T.dois + .2, T.tira2 - .2, ZD + 790, 955, 1.36],
        [T.tira2 - .2, T.tira2 + .18, ZE + 540, 920, 1.12],
        [T.tira2 + .18, T.fica - .2, ZE + 540, 915, 1.16],
        [T.fica - .2, T.fica + .2, ZE + 545, 975, 1.6],
        [T.fica + .2, T.entra - .2, ZE + 545, 970, 1.68],
        [T.entra - .2, T.entra + .15, ZF + 540, 960, 1.0],
        [T.entra + .15, DUR, ZF + 540, 958, 1.02]
      );
      PUN.push([T.bife, .03], [T.duro, .07], [T.erro, .08], [T.gelada, .05], [T.geladeira, .03], [T.seca, .03], [T.fumaca, .03], [T.tres, .03], [T.bifes, .04], [T.agua, .05], [T.hora, .05], [T.fogo, .04], [T.lado, .04], [T.virando, .07], [T.cortar, .03], [T.dourado, .04], [T.suculento, .03], [T.bio, .03]);
      SHK.push([T.duro, 14, .35], [T.erro, 12, .4], [T.gelada + .02, 9, .3], [T.colocar, 6, .25], [T.agua, 8, .3], [T.hora, 7, .3], [T.virando, 12, .4], [T.tira2 + .36, 6, .25]);
      const S = [
        [0, 'impact', .22], [T.bife, 'pop', .14], [T.fica - .1, 'swish', .14], [T.duro, 'thud', .36], [T.duro + .01, 'stamp', .2], [T.duro + .2, 'tick', .14], [T.duro + .32, 'tick', .1],
        [T.borr, 'swish', .16], [T.borr + .13, 'snap', .16], [T.borr + .56, 'spin', .24], [T.erro, 'stamp', .32], [T.erro + .02, 'error', .14],
        [T.para - .1, 'whoosh', .18], [T.colocar, 'thud', .26], [T.carne - .02, 'drop', .14], [T.gelada, 'shimmer', .2], [T.gelada + .03, 'stamp', .3], [T.frig, 'error', .12],
        [T.tira - .25, 'whoosh', .18], [T.tira, 'click', .2], [T.geladeira, 'swish', .18], [T.geladeira + .32, 'thud', .22], [T.vinte, 'pop', .2], [T.vinte + .2, 'click', .14], [T.minutos + .6, 'ding', .2],
        [T.seca - .25, 'zoomin', .14], [T.seca, 'pop', .16], [T.papel, 'swish', .16], [T.toalha, 'cut', .14], [T.toalha + .3, 'drop', .14],
        [T.esquenta - .25, 'whoosh', .16], [T.esquenta, 'click', .28], [T.esquenta + .02, 'zap', .1], [T.frig2, 'riser', .12], [T.sair, 'shimmer', .12], [T.fumaca, 'whoosh', .1],
        [T.fio, 'pop', .14], [T.oleo, 'drop', .16], [T.maximo, 'pop', .2], [T.maximo + .15, 'zap', .08], [T.tres, 'pop', .2], [T.tres + .15, 'zap', .08], [T.bifes, 'pop', .2], [T.bifes + .15, 'zap', .08], [T.por, 'ding', .16],
        [T.se - .15, 'whoosh', .16], [T.cozinha, 'pop2', .12], [T.solta, 'drop', .14], [T.agua, 'stamp', .3], [T.agua + .02, 'error', .14], [T.agua + .3, 'ding', .2],
        [T.sal - .25, 'zoomin', .16], [T.sal, 'shimmer', .16], [T.hora, 'stamp', .3], [T.fogo, 'whoosh', .18], [T.fogo + .02, 'zap', .12],
        [T.dois, 'pop', .18], [T.dois + .05, 'click', .16], [T.cada, 'swish', .16], [T.lado, 'whoosh', .14], [T.lado + .38, 'thud', .22], [T.lado + .4, 'shimmer', .14],
        [T.nao, 'swish', .14], [T.virando, 'stamp', .32], [T.virando + .02, 'error', .16],
        [T.tira2 - .2, 'whoosh', .18], [T.tira2 + .36, 'thud', .24], [T.descansar, 'pop', .18], [T.dois2, 'click', .16], [T.dois2 + .9, 'ding', .16],
        [T.fica - .2, 'zoomin', .16], [T.dourado, 'shimmer', .26], [T.fora, 'drop', .12], [T.suculento, 'shimmer', .2], [T.suculento + .2, 'drop', .12], [T.dentro, 'pop2', .14],
        [T.entra - .2, 'whoosh', .2], [T.entra, 'pop', .2], [T.grupo - .05, 'notif', .24], [T.receitas, 'pop2', .16], [T.whats, 'click', .24],
        [T.link, 'pop', .2], [T.bio, 'ding', .24], [T.e - .12, 'whoosh', .18], [T.produtos, 'pop', .2], [T.produtos + .2, 'pop2', .14], [T.cozinha2, 'pop', .18], [T.bio2, 'ding', .22]
      ];
      for (let k = 0; k < 5; k++) S.push([T.cortar + .02 + k * .1, 'cut', .16]);
      for (let k = 0; k < 6; k++) S.push([T.lotar + k * .085 + .2, 'tick', .08]);
      for (let k = 0; k < 4; k++) S.push([T.sal + .05 + k * .1, 'tick', .07]);
      for (let k = 0; k < 13; k += 2) S.push([T.que + k / 13 * (T.bio2 - T.que - .1), 'key', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v * (['impact', 'stamp', 'thud', 'shatter', 'snap', 'boom'].includes(n) ? .5 : .63)));
    },
    seek(t) {
      TT = t;
      const [cx, cy, z, sx, sy] = cam(t); CZ = z; CY = cy;
      LW = 4.2 / z * Math.min(z, 1.2);
      V = { x0: cx - 560 / z, x1: cx + 560 / z, y0: cy - 980 / z, y1: cy + 980 / z };
      const W = () => X.setTransform(z, 0, 0, z, 540 - cx * z + sx, 960 - cy * z + sy);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#1a1210'; X.fillRect(0, 0, 1080, 1920);
      W();
      // paredes (fundo)
      brickWall(Math.max(V.x0, ZA - 3000), V.y0, Math.min(V.x1, ZF - 30), V.y1, t);
      graphiteTiles(ZD, 520, ZD + 1080, CT, t);
      ctaWall(Math.max(V.x0, ZF - 30), V.y0, V.x1, V.y1, t);
      // tudo o mais fica abaixo da faixa da marca d'água (trava de segurança)
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(-60, 302, 1200, 1700); X.clip(); W();
      granite(ZA - 3000, ZC + 30); granite(ZC + 490, ZF - 30);
      cabinets(ZA - 3000, ZC + 30); cabinets(ZC + 490, ZD + 120); cabinets(ZD + 960, ZF - 30);
      if (vis(ZF - 60, 300, ZF + 20, 1920)) surf(rr(ZF - 60, V.y0 - 20, 40, V.y1 - V.y0 + 40, 4), ZF - 60, V.y0, 40, V.y1 - V.y0, WOODD, { hatch: false, spec: false });
      hookScene(t);
      frozenScene(t);
      fridgeScene(t);
      stoveScene(t);
      boardScene(t);
      ctaF(t);
      X.restore();
      // tela
      X.setTransform(1, 0, 0, 1, 0, 0);
      for (let k = 0; k < 16; k++) { const u = (t * .06 + rnd(k * 9.3)) % 1, y = 1500 - u * 1150; X.fillStyle = `rgba(255,190,120,${.4 * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(80 + rnd(k * 2.7) * 920 + Math.sin(t * .8 + k) * 20, y, 2 + rnd(k) * 3, 0, TAU); X.fill(); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(10,5,2,0)'); vg.addColorStop(1, 'rgba(10,5,2,.4)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      // véu escuro atrás dos títulos
      const tv = cl(1 - p(t, T.para, .3)) + cl(p(t, T.dourado - .1, .3) - p(t, T.entra - .3, .3));
      if (tv > 0) { const g = X.createLinearGradient(0, 300, 0, 640); g.addColorStop(0, `rgba(10,5,2,${.45 * Math.min(1, tv)})`); g.addColorStop(1, 'rgba(10,5,2,0)'); X.fillStyle = g; X.fillRect(0, 300, 1080, 340); }
      for (const tf of [T.duro, T.erro, T.virando]) { const fl = 1 - p(t, tf, .18); if (t > tf && fl > 0) { X.fillStyle = `rgba(255,255,255,${.25 * fl})`; X.fillRect(0, 0, 1080, 1920); } }
      hookText(t); labelsText(t);
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
