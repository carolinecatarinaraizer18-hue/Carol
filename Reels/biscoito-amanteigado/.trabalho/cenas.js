// Biscoito amanteigado — Animação Premium (Canvas 2D). Um mundo só, câmera que anda por uma cozinha de confeitaria vintage:
// parede amarelo-manteiga listrada, azulejo xadrez azul-bebê/creme, bancada de madeira clara enfarinhada, armários azul-bebê.
// ZA pacote (gancho) · ZB biscoito herói · ZC despensa · ZD tigela (ingredientes + farinha) · ZE tábua (mãos, não sova, enrola)
// · ZF geladeira retrô · ZG corte em rodelas · ZH forno retrô azul com janela redonda · ZI croc/levinho/pote · ZJ CTA vermelho.
const FILME = (() => {
  const INK = '#1E1612', TAU = Math.PI * 2, RED = '#E53935';
  let X, T = {}, TT = 0, LW = 4, DUR = 35.6, V = { x0: 0, y0: 0, x1: 1080, y1: 1920 }, CZ = 1, CY = 960;
  const MAPLE = ['#fbe6c0', '#e2b87e', '#a8743e'], HONEY = ['#f6cf94', '#cc9452', '#86561f'], WOODD = ['#c99462', '#8f5e30', '#4e2e12'];
  const BLUE = ['#eef8ff', '#a9d2ee', '#5b92bd'], BLUED = ['#d4ecfc', '#7fb4dc', '#3f6f98'];
  const CREAM = ['#fffdf6', '#fbf0d8', '#e6d0a6'], STEEL = ['#fbfcfd', '#c3cad2', '#6f7882'], BRASS = ['#fff1b8', '#e3b44c', '#94681a'];
  const REDP = ['#ff8a80', '#E53935', '#9e1c19'], GOLD = ['#fff1a8', '#f2c33d', '#b07d12'], GREEN = ['#a8eec0', '#2fae6a', '#137043'];
  const KRAFT = ['#f3dbb0', '#cfa267', '#8c6431'], DOUGH = ['#fff8e4', '#f4ddaa', '#cfae70'], BUTTER = ['#fff8c8', '#ffe27a', '#d6a92a'];
  const YOLK = ['#ffd870', '#ff9a1f', '#c25e00'], AMBER = ['#f0b47a', '#9a4e1c', '#4a1f06'], ENAMEL = ['#ffffff', '#f6f0e4', '#c8bca8'];
  const PACKP = ['#9cc0ec', '#3f6fb0', '#1c3766'], GLASSP = ['#f6fcff', '#d6e8f0', '#8fb0c0'];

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

  // ---------- biscoito ----------
  // dourado só na borda; miolo claro com pontinhos de baunilha e cristais de açúcar na beirada
  function cookie(x, y, r, o = {}) {
    const sy = o.sy || 1, th = o.th !== undefined ? o.th : r * (sy < 1 ? .26 : .1), gold = o.gold || 0, raw = o.raw || 0, fr = o.frost || 0;
    if (o.shadow !== false) shadow(x, y + r * sy * .5 + th, r * 1.12, r * sy * .38 + 6, .3);
    let side = mix('#eed6a2', '#c8862e', gold); side = mix(side, '#f4e6c4', raw); side = mix(side, '#cfe4f2', fr * .5);
    if (th > 1) {
      const sp = () => { X.moveTo(x - r, y); X.lineTo(x - r, y + th); X.ellipse(x, y + th, r, r * sy, 0, Math.PI, 0, true); X.lineTo(x + r, y); X.closePath(); };
      X.save(); X.beginPath(); sp(); const g = X.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, mix(side, '#ffffff', .25)); g.addColorStop(.5, side); g.addColorStop(1, mix(side, '#4a2a08', .35)); X.fillStyle = g; X.fill(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke(); X.restore();
    }
    const top = ell(x, y, r, r * sy);
    let pal = mixP(['#fff6dc', '#f7e2ae', '#e0bd78'], ['#fffaf0', '#f8ecd2', '#e6d2aa'], raw); pal = mixP(pal, ['#f4fbff', '#d8ecf8', '#a8c8de'], fr * .55);
    surf(top, x - r, y - r * sy, 2 * r, 2 * r * sy, pal, { hatch: false, specA: .35, line: false, rimC: 'rgba(255,214,140,.4)' });
    X.save(); X.beginPath(); top(); X.clip();
    if (gold > 0) { X.save(); X.translate(x, y); X.scale(1, sy); const g = X.createRadialGradient(0, 0, r * .6, 0, 0, r); g.addColorStop(0, 'rgba(230,166,70,0)'); g.addColorStop(.45, `rgba(228,156,56,${.7 * gold})`); g.addColorStop(1, `rgba(156,86,18,${.95 * gold})`); X.fillStyle = g; X.fillRect(-r, -r, 2 * r, 2 * r); X.restore(); }
    const sd = o.seed || 0;
    for (let k = 0; k < 12; k++) { const a = rnd(k * 3.1 + sd) * TAU, d = Math.sqrt(rnd(k * 7.7 + sd)) * r * .6; X.fillStyle = 'rgba(70,40,20,.5)'; X.beginPath(); X.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * sy, Math.max(1, r * .02), 0, TAU); X.fill(); }
    for (let k = 0; k < 18; k++) { const a = k / 18 * TAU + sd, d = r * (.84 + rnd(k + sd) * .12); X.fillStyle = 'rgba(255,255,255,.9)'; X.fillRect(x + Math.cos(a) * d - 1.5, y + Math.sin(a) * d * sy - 1.5, 3, 3); }
    if (r > 36 && o.pat !== false) { X.strokeStyle = `rgba(170,120,60,${.22 + .1 * gold})`; X.lineWidth = Math.max(1.2, r * .018); X.beginPath(); X.ellipse(x, y, r * .72, r * .72 * sy, 0, 0, TAU); X.stroke(); }
    if (fr > 0) { X.globalAlpha = fr; for (let k = 0; k < 8; k++) snowflake(x - r * .5 + rnd(k + sd) * r, y - r * sy * .4 + rnd(k * 3 + sd) * r * sy * .8, r * .1, .7); X.globalAlpha = 1; }
    X.restore();
    X.beginPath(); top(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    if (o.shine > 0) { X.save(); X.globalAlpha = o.shine; X.beginPath(); X.ellipse(x, y, r, r * sy, 0, Math.PI * 1.05, Math.PI * 1.45); X.lineWidth = 5; X.strokeStyle = '#fff4c8'; X.stroke(); X.restore(); }
  }

  // ---------- mão (pele contínua do pulso aos dedos, manga azul-bebê saindo da tela) ----------
  function hand(x, y, s, rot, t, o = {}) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(o.flip ? -s : s, s);
    surf(poly([-68, 170, 68, 170, 120, 1500, -120, 1500]), -120, 170, 240, 1330, BLUE, { specA: .3 });
    X.save(); X.setLineDash([9, 8]); line([-74, 260, -110, 1400], 3, 'rgba(255,255,255,.6)'); X.restore();
    const G = () => { const g = X.createLinearGradient(-90, -210, 80, 190); g.addColorStop(0, '#ffe6d2'); g.addColorStop(.45, '#f4b994'); g.addColorStop(1, '#bf7350'); return g; };
    const sp = o.spread || 0;
    const F = [[-46, 118, -.16 - sp * .2, -10], [-15, 138, -.04 - sp * .07, -4], [16, 132, .05 + sp * .07, 5], [44, 106, .17 + sp * .2, 11]];
    const fingerPath = (fx, L, a, cx_) => () => { X.moveTo(fx * .8, 20); X.quadraticCurveTo(fx + Math.sin(a) * L * .55, -50 - Math.cos(a) * L * .45, fx + Math.sin(a) * L + cx_, -58 - Math.cos(a) * L); };
    const thumb = () => { X.moveTo(-34, 50); X.quadraticCurveTo(-92, 10, -104 - sp * 10, -58); };
    const curl = Math.sin(t * 2.3) * 2 + (o.curl || 0);
    X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
    F.forEach(([fx, L, a, cx_], k) => { X.beginPath(); fingerPath(fx, L, a, cx_ + curl)(); X.lineWidth = (k === 3 ? 26 : 30) + LW * 2; X.strokeStyle = INK; X.stroke(); });
    X.beginPath(); thumb(); X.lineWidth = 34 + LW * 2; X.strokeStyle = INK; X.stroke();
    X.restore();
    const palm = () => { X.moveTo(-64, -50); X.quadraticCurveTo(0, -74, 64, -48); X.quadraticCurveTo(82, 20, 56, 84); X.quadraticCurveTo(46, 120, 46, 176); X.lineTo(-46, 176); X.quadraticCurveTo(-46, 120, -58, 86); X.quadraticCurveTo(-86, 10, -64, -50); X.closePath(); };
    X.beginPath(); palm(); X.fillStyle = G(); X.fill();
    X.save(); X.beginPath(); palm(); X.clip(); X.save(); X.beginPath(); X.rect(20, -80, 90, 270); X.clip(); X.strokeStyle = 'rgba(120,50,30,.12)'; X.lineWidth = 1.6; X.beginPath(); for (let k = -200; k < 200; k += 9) { X.moveTo(k, 190); X.lineTo(k + 160, -80); } X.stroke(); X.restore();
    X.translate(-4, -4); X.beginPath(); palm(); X.lineWidth = 8; X.strokeStyle = 'rgba(255,214,170,.5)'; X.stroke(); X.restore();
    X.beginPath(); palm(); X.lineWidth = LW * .95; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
    X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
    F.forEach(([fx, L, a, cx_], k) => {
      X.beginPath(); fingerPath(fx, L, a, cx_ + curl)(); X.lineWidth = k === 3 ? 26 : 30; X.strokeStyle = G(); X.stroke();
      X.save(); X.translate(-5, 0); X.beginPath(); fingerPath(fx, L * .92, a, cx_ + curl)(); X.lineWidth = 6; X.strokeStyle = 'rgba(255,240,228,.55)'; X.stroke(); X.restore();
      const tx = fx + Math.sin(a) * L + cx_ + curl, ty = -58 - Math.cos(a) * L;
      X.save(); X.translate(tx, ty + 10); X.rotate(a + (cx_ + curl) / L); X.fillStyle = 'rgba(255,232,226,.95)'; X.beginPath(); X.ellipse(0, 0, 8.5, 11, 0, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(150,80,60,.7)'; X.stroke(); X.fillStyle = 'rgba(255,255,255,.8)'; X.beginPath(); X.ellipse(-2, -3, 3, 4, 0, 0, TAU); X.fill(); X.restore();
      [.45, .72].forEach(q => { const px = fx + Math.sin(a) * L * q + (cx_ + curl) * q * q, py = -58 - Math.cos(a) * L * q + 40 * (1 - q); line([px - 9, py, px + 9, py - 1], 2.5, 'rgba(150,80,55,.45)'); });
    });
    X.beginPath(); thumb(); X.lineWidth = 34; X.strokeStyle = G(); X.stroke();
    X.save(); X.translate(-104 - sp * 10, -50); X.rotate(-.5); X.fillStyle = 'rgba(255,232,226,.95)'; X.beginPath(); X.ellipse(0, 0, 9, 12, 0, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(150,80,60,.7)'; X.stroke(); X.restore();
    X.restore();
    X.save(); X.lineCap = 'round'; X.strokeStyle = 'rgba(160,85,55,.5)'; X.lineWidth = 3; X.beginPath(); X.moveTo(-48, -20); X.quadraticCurveTo(0, -34, 54, -24); X.moveTo(-50, 8); X.quadraticCurveTo(-10, 0, 34, 22); X.moveTo(-30, 22); X.quadraticCurveTo(-22, 60, -6, 88); X.stroke(); X.restore();
    glow(10, 40, 70, '255,130,130', .16);
    // farinha nos dedos (antes de desgrudar)
    if (o.flour > 0) { X.save(); X.globalAlpha = o.flour; for (let k = 0; k < 22; k++) { X.fillStyle = 'rgba(255,255,255,.85)'; X.beginPath(); X.arc(-60 + rnd(k * 3.3) * 120, -40 + rnd(k * 5.1) * 120, 3 + rnd(k) * 4, 0, TAU); X.fill(); } X.restore(); }
    surf(rr(-76, 160, 152, 42, 18), -76, 160, 152, 42, CREAM, { hatch: false, spec: false, lw: .9 });
    X.save(); X.setLineDash([8, 7]); line([-62, 182, 62, 182], 3, 'rgba(120,150,180,.8)'); X.restore();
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
    return [c[0], c[1], z, sx, sy];
  }

  // ---------- cenário ----------
  const ZA = 0, ZB = 1300, ZC = 2600, ZD = 3900, ZE = 5200, ZF = 6500, ZG = 7800, ZH = 9100, ZI = 10400, ZJ = 11700;
  const RAIL = 640, CT = 1000, LIP = 1160, CAB = 1205, FL = 1820;
  function wall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(0, y0, 0, RAIL); g.addColorStop(0, '#f8e7a8'); g.addColorStop(1, '#f2d98a'); X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, RAIL - y0);
    for (let x = Math.floor(x0 / 96) * 96; x < x1; x += 96) {
      X.fillStyle = 'rgba(255,250,222,.55)'; X.fillRect(x + 10, y0, 34, RAIL - y0);
      X.fillStyle = 'rgba(200,150,60,.16)'; X.fillRect(x + 48, y0, 3, RAIL - y0);
      for (let y = Math.floor(y0 / 120) * 120 + 60; y < RAIL; y += 120) { X.fillStyle = 'rgba(229,170,60,.35)'; X.beginPath(); X.arc(x + 27, y + ((x / 96) % 2) * 60, 4, 0, TAU); X.fill(); }
    }
    // azulejo xadrez azul-bebê / creme
    const s = 80, ya = RAIL, yb = CT;
    X.fillStyle = '#e6d8bc'; X.fillRect(x0, ya, x1 - x0, yb - ya);
    for (let r = 0; r * s < yb - ya; r++) for (let c = Math.floor(x0 / s); c * s < x1; c++) {
      const x = c * s, y = ya + r * s, b = (((r + c) % 2) + 2) % 2, gg = X.createLinearGradient(x, y, x + s, y + s);
      if (b) { gg.addColorStop(0, '#d8ecfa'); gg.addColorStop(1, '#9cc6e6'); } else { gg.addColorStop(0, '#fffaee'); gg.addColorStop(1, '#efe2c6'); }
      X.fillStyle = gg; X.beginPath(); X.roundRect(x + 2.5, y + 2.5, s - 5, s - 5, 7); X.fill();
      X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.ellipse(x + s * .3, y + s * .26, s * .18, s * .06, -.5, 0, TAU); X.fill();
    }
    X.fillStyle = 'rgba(60,40,20,.12)'; X.fillRect(x0, yb - 40, x1 - x0, 40);
    // faixas de luz da manhã na diagonal
    X.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) { const sh = .5 + .5 * Math.sin(t * 1.1 + k * 2); X.fillStyle = `rgba(255,236,190,${.06 + .03 * sh})`; for (let bx = Math.floor(x0 / 1300) * 1300 - 200; bx < x1; bx += 1300) { X.beginPath(); X.moveTo(bx + k * 180, y0); X.lineTo(bx + 120 + k * 180, y0); X.lineTo(bx + 820 + k * 240, CT); X.lineTo(bx + 600 + k * 240, CT); X.closePath(); X.fill(); } }
    X.globalCompositeOperation = 'source-over';
  }
  function rail(x0, x1) { x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0) return; surf(rr(x0, RAIL - 16, x1 - x0, 26, 4), x0, RAIL - 16, x1 - x0, 26, MAPLE, { hatch: false, spec: false }); }
  function counter(x0, x1) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CT, x1, 1920)) return;
    const g = X.createLinearGradient(0, CT, 0, LIP); g.addColorStop(0, '#e4bd84'); g.addColorStop(1, '#f6d9a6'); X.fillStyle = g; X.fillRect(x0, CT, x1 - x0, LIP - CT);
    X.save(); X.beginPath(); X.rect(x0, CT, x1 - x0, LIP - CT); X.clip();
    X.strokeStyle = 'rgba(150,96,40,.28)'; X.lineWidth = 2; for (let k = 0; k < 7; k++) { X.beginPath(); for (let x = Math.floor(x0 / 40) * 40; x <= x1 + 40; x += 40) X.lineTo(x, CT + 14 + k * 21 + Math.sin(x * .011 + k * 1.7) * 5); X.stroke(); }
    for (let x = Math.floor(x0 / 210) * 210; x < x1; x += 210) line([x + (x / 210 % 2) * 60, CT, x + (x / 210 % 2) * 60 - 30, LIP], 2, 'rgba(120,70,30,.35)');
    // farinha espalhada
    for (let i = Math.floor(x0 / 23); i < x1 / 23; i++) { const s = rnd(i * 1.37); if (s < .55) continue; X.fillStyle = `rgba(255,255,255,${.25 + .4 * rnd(i * 3.1)})`; X.beginPath(); X.ellipse(i * 23 + rnd(i) * 20, CT + 20 + rnd(i * 7.3) * 120, 3 + s * 8, 1.5 + s * 3, 0, 0, TAU); X.fill(); }
    X.restore();
    line([x0, CT, x1, CT], LW, INK);
    surf(rr(x0, LIP, x1 - x0, CAB - LIP, 0), x0, LIP, x1 - x0, CAB - LIP, HONEY, { hatch: false, spec: false, line: false });
    line([x0, LIP + 6, x1, LIP + 6], 3, 'rgba(255,240,210,.6)'); line([x0, LIP, x1, LIP], LW, INK); line([x0, CAB, x1, CAB], LW, INK);
    X.fillStyle = 'rgba(60,30,10,.3)'; X.fillRect(x0, CAB, x1 - x0, 14);
  }
  function cabinets(x0, x1, t) {
    x0 = Math.max(x0, V.x0 - 20); x1 = Math.min(x1, V.x1 + 20); if (x1 <= x0 || !vis(x0, CAB, x1, 1920)) return;
    X.fillStyle = '#f2e6cc'; X.fillRect(x0, CAB, x1 - x0, FL - CAB);
    const dw = 270;
    for (let x = Math.floor(x0 / dw) * dw; x < x1; x += dw) {
      const c = Math.round(x / dw);
      surf(rr(x + 12, CAB + 24, dw - 24, 150, 12), x + 12, CAB + 24, dw - 24, 150, BLUE, { spec: false });
      surf(rr(x + dw / 2 - 26, CAB + 88, 52, 20, 10), x + dw / 2 - 26, CAB + 88, 52, 20, BRASS, { hatch: false, lw: .7, specA: .9 });
      surf(rr(x + 12, CAB + 196, dw - 24, FL - CAB - 220, 12), x + 12, CAB + 196, dw - 24, FL - CAB - 220, BLUE, { spec: false });
      X.save(); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.roundRect(x + 40, CAB + 226, dw - 80, FL - CAB - 290, 10); X.stroke(); X.lineWidth = 2; X.strokeStyle = 'rgba(40,80,120,.35)'; X.beginPath(); X.roundRect(x + 44, CAB + 230, dw - 80, FL - CAB - 290, 10); X.stroke(); X.restore();
      const kx = c % 2 ? x + dw - 44 : x + 44;
      surf(ell(kx, CAB + 330, 15, 15), kx - 15, CAB + 315, 30, 30, BRASS, { hatch: false, lw: .7, specA: 1 });
      const gu = (TT * .4 + c * .37) % 1; if (gu < .25) sparkle(kx, CAB + 330, .4, Math.sin(gu / .25 * Math.PI));
      // pano xadrezinho azul pendurado
      if (c % 3 === 1) {
        X.save(); X.translate(x + dw / 2 - 68, CAB + 100); X.rotate(Math.sin(TT * 1.3 + c) * .02);
        const pth = () => { X.moveTo(0, 0); X.lineTo(136, 0); X.quadraticCurveTo(146, 160, 136, 320); X.lineTo(4, 326); X.quadraticCurveTo(-8, 160, 0, 0); X.closePath(); };
        X.fillStyle = 'rgba(40,30,20,.25)'; X.save(); X.translate(8, 10); X.beginPath(); pth(); X.fill(); X.restore();
        X.save(); X.beginPath(); pth(); X.clip(); X.fillStyle = '#fffaf0'; X.fillRect(-10, 0, 170, 340); X.fillStyle = 'rgba(229,57,53,.55)'; for (let j = 0; j < 9; j++) { X.fillRect(j * 18 - 6, 0, 9, 340); X.fillRect(-10, j * 38 + 20, 170, 9); } const gg = X.createLinearGradient(0, 0, 136, 0); gg.addColorStop(0, 'rgba(255,255,255,.3)'); gg.addColorStop(1, 'rgba(40,20,10,.3)'); X.fillStyle = gg; X.fillRect(-10, 0, 170, 340); X.restore();
        X.beginPath(); pth(); X.lineWidth = LW; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
        for (let j = 0; j < 8; j++) line([10 + j * 16, 324, 10 + j * 16, 342], 3, INK); X.restore();
      }
    }
    X.fillStyle = '#d9c8a6'; X.fillRect(x0, FL - 22, x1 - x0, 22);
    for (let x = Math.floor(x0 / 160) * 160; x < x1; x += 160) { const fg = X.createLinearGradient(0, FL, 0, 1990); fg.addColorStop(0, ((x / 160) % 2) ? '#c99460' : '#b8834f'); fg.addColorStop(1, '#8a5a2e'); X.fillStyle = fg; X.fillRect(x, FL, 160, 200); line([x, FL, x, 2020], 2, 'rgba(60,30,10,.4)'); }
  }
  function shelf(x0, x1, y) { surf(rr(x0, y, x1 - x0, 20, 6), x0, y, x1 - x0, 20, MAPLE, { spec: false, hatch: false }); [x0 + 34, x1 - 34].forEach(x => surf(poly([x - 8, y + 20, x + 8, y + 20, x + 8, y + 62, x - 8, y + 40]), x - 8, y + 20, 16, 42, BRASS, { hatch: false, spec: false, lw: .7 })); shadow((x0 + x1) / 2, y + 28, (x1 - x0) * .5, 10, .25); }
  function jarSmall(x, y, w, h, fill, label, lid = BLUED) {
    shadow(x + w / 2, y + h, w * .6, 8, .3);
    surf(rr(x, y, w, h, 14), x, y, w, h, GLASSP, { hatch: false, specA: .7, lw: .8, alpha: .92 });
    X.save(); X.beginPath(); X.roundRect(x + 6, y + h * .3, w - 12, h * .66, 10); X.clip(); X.fillStyle = fill; X.fillRect(x, y, w, h); for (let k = 0; k < 24; k++) { X.fillStyle = 'rgba(255,255,255,.6)'; X.fillRect(x + rnd(k + w) * w, y + h * .32 + rnd(k * 3 + h) * h * .64, 3, 3); } X.restore();
    surf(rr(x - 4, y - 16, w + 8, 22, 8), x - 4, y - 16, w + 8, 22, lid, { hatch: false, spec: false, lw: .7 });
    X.save(); X.globalAlpha = .6; line([x + 12, y + 18, x + 12, y + h - 14], 5, '#ffffff'); X.restore();
    if (label) { surf(rr(x + 8, y + h * .46, w - 16, 26, 6), x + 8, y + h * .46, w - 16, 26, CREAM, { hatch: false, spec: false, rim: false, lw: .5 }); txt(label, x + w / 2, y + h * .46 + 13, 14, { maxW: w - 22 }); }
  }
  function windowW(x, y, w, h, t) {
    shadow(x + w / 2, y + h + 26, w * .6, 10, .25);
    surf(rr(x - 16, y - 16, w + 32, h + 32, 10), x - 16, y - 16, w + 32, h + 32, CREAM, { spec: false });
    X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip();
    const g = X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#9fd2f5'); g.addColorStop(1, '#e8f6ff'); X.fillStyle = g; X.fillRect(x, y, w, h);
    glow(x + w * .75, y + h * .3, 110, '255,240,180', .9); surf(ell(x + w * .75, y + h * .3, 26, 26), x + w * .75 - 26, y + h * .3 - 26, 52, 52, GOLD, { hatch: false, lw: .5, rim: false });
    for (let k = 0; k < 2; k++) { const cx = x + ((t * 12 + k * 130) % (w + 120)) - 60, cy = y + 40 + k * 70; X.fillStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.ellipse(cx, cy, 40, 13, 0, 0, TAU); X.ellipse(cx + 20, cy - 10, 22, 14, 0, 0, TAU); X.fill(); }
    X.fillStyle = '#8cc46a'; X.beginPath(); X.ellipse(x + w * .3, y + h + 10, w * .5, 50, 0, 0, TAU); X.fill();
    X.restore();
    line([x + w / 2, y, x + w / 2, y + h], 10, '#fffaf0'); line([x, y + h / 2, x + w, y + h / 2], 10, '#fffaf0');
    X.lineWidth = LW; X.strokeStyle = INK; X.strokeRect(x, y, w, h);
    // cortininhas xadrez
    [[x - 24, 1], [x + w + 24, -1]].forEach(([cx, d]) => {
      const pth = () => { X.moveTo(cx, y - 20); X.lineTo(cx + d * 70, y - 20); X.quadraticCurveTo(cx + d * (40 + Math.sin(t * 1.4) * 4), y + h * .5, cx + d * 30, y + h * .62); X.quadraticCurveTo(cx + d * 10, y + h * .8, cx + d * 6, y + h + 20); X.lineTo(cx, y + h + 20); X.closePath(); };
      X.save(); X.beginPath(); pth(); X.fillStyle = '#fffaf0'; X.fill(); X.clip(); X.fillStyle = 'rgba(91,146,189,.45)'; for (let j = -6; j < 8; j++) { X.fillRect(cx + j * 16, y - 30, 7, h + 60); } for (let j = 0; j < 16; j++) X.fillRect(cx - 120, y - 20 + j * 18, 240, 7); X.restore();
      X.beginPath(); pth(); X.lineWidth = LW; X.strokeStyle = INK; X.stroke();
    });
    surf(rr(x - 40, y + h + 14, w + 80, 20, 6), x - 40, y + h + 14, w + 80, 20, CREAM, { hatch: false, spec: false });
  }
  function daisyVase(x, y, t) {
    for (let k = 0; k < 4; k++) { const a = -.5 + k * .33 + Math.sin(t * 1.4 + k) * .04, L = 150 + (k % 2) * 40, fx = x + Math.sin(a) * L, fy = y - 90 - Math.cos(a) * L; line([x, y - 90, fx, fy], 7, INK); line([x, y - 90, fx, fy], 4, '#5f9a3c');
      for (let j = 0; j < 9; j++) { const pa = j / 9 * TAU + t * .3; X.save(); X.translate(fx + Math.cos(pa) * 16, fy + Math.sin(pa) * 16); X.rotate(pa); surf(ell(0, 0, 15, 7), -15, -7, 30, 14, ['#ffffff', '#fbf6ec', '#d8cfc0'], { hatch: false, spec: false, rim: false, lw: .45 }); X.restore(); }
      surf(ell(fx, fy, 11, 11), fx - 11, fy - 11, 22, 22, GOLD, { hatch: false, rim: false, lw: .55 }); }
    shadow(x, y, 56, 9, .3);
    surf(() => { X.moveTo(x - 30, y - 100); X.quadraticCurveTo(x - 64, y - 50, x - 40, y); X.lineTo(x + 40, y); X.quadraticCurveTo(x + 64, y - 50, x + 30, y - 100); X.closePath(); }, x - 64, y - 100, 128, 100, BLUED, { specA: .6 });
    X.fillStyle = 'rgba(255,255,255,.7)'; for (let k = 0; k < 5; k++) { X.beginPath(); X.arc(x - 30 + k * 15, y - 46 + (k % 2) * 10, 4, 0, TAU); X.fill(); }
  }
  function mug(x, y, t) {
    shadow(x, y, 62, 10, .3);
    X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.beginPath(); X.arc(x + 46, y - 56, 26, -1.3, 1.3); X.stroke(); X.lineWidth = 14; X.strokeStyle = '#f7f0e2'; X.stroke();
    surf(rr(x - 50, y - 110, 100, 110, 18), x - 50, y - 110, 100, 110, ENAMEL, { specA: .6 });
    X.save(); X.beginPath(); X.roundRect(x - 50, y - 110, 100, 110, 18); X.clip(); X.fillStyle = 'rgba(229,57,53,.8)'; X.fillRect(x - 50, y - 86, 100, 10); X.restore();
    surf(ell(x, y - 110, 48, 12), x - 48, y - 122, 96, 24, ['#a06a3c', '#6a3e1c', '#3a1e08'], { hatch: false, spec: false, rim: false, lw: .7 });
    steam(x, y - 126, 120, t, 2, .55, 24);
  }

  // ---------- 1. gancho: pacote industrial (ZA) ----------
  function pack(t, sc, rot, crush) {
    X.save(); X.rotate(rot); X.scale(sc * (1 - .34 * crush), sc * (1 + .1 * crush));
    const w = 560, h = 250;
    const body = () => { const n = 12; X.moveTo(-w / 2, -h / 2);
      for (let i = 1; i <= n; i++) X.lineTo(-w / 2 + i * w / n, -h / 2 - 12 * Math.sin(i / n * Math.PI) + crush * 16 * (i % 2 ? 1 : -1));
      for (let i = 1; i <= 8; i++) X.lineTo(w / 2 + (i % 2 ? 20 : 0), -h / 2 + i * h / 8);
      for (let i = n - 1; i >= 0; i--) X.lineTo(-w / 2 + i * w / n, h / 2 + 12 * Math.sin(i / n * Math.PI) + crush * 16 * (i % 2 ? -1 : 1));
      for (let i = 7; i >= 0; i--) X.lineTo(-w / 2 - (i % 2 ? 20 : 0), -h / 2 + i * h / 8);
      X.closePath(); };
    shadow(0, h / 2 + 34, w * .55, 22, .4);
    surf(body, -w / 2, -h / 2, w, h, PACKP, { specA: .7 });
    X.save(); X.beginPath(); body(); X.clip();
    // faixas de solda nas pontas
    for (const d of [-1, 1]) for (let k = 0; k < 6; k++) line([d * (w / 2 - 8 - k * 7), -h / 2 - 20, d * (w / 2 - 8 - k * 7), h / 2 + 20], 2.5, k % 2 ? 'rgba(255,255,255,.35)' : 'rgba(10,20,50,.35)');
    // janela transparente com biscoitos industriais sem graça (de perfil)
    X.save(); X.beginPath(); X.roundRect(-210, -62, 260, 124, 30); X.fillStyle = 'rgba(230,240,250,.55)'; X.fill(); X.clip();
    for (let k = 0; k < 9; k++) { const cx = -200 + k * 30; surf(ell(cx, 0, 18, 66), cx - 18, -66, 36, 132, ['#e9cf9c', '#c9a26a', '#8c6a3c'], { hatch: false, spec: false, rim: false, lw: .55 }); for (let j = 0; j < 4; j++) { X.fillStyle = 'rgba(90,60,30,.5)'; X.beginPath(); X.arc(cx - 4, -36 + j * 22, 2.5, 0, TAU); X.fill(); } }
    X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(-120, -36, 90, 14, -.15, 0, TAU); X.fill();
    X.restore(); X.lineWidth = 3; X.strokeStyle = 'rgba(30,22,18,.7)'; X.beginPath(); X.roundRect(-210, -62, 260, 124, 30); X.stroke();
    txt('BISCOITO', 150, -28, 46, { fill: '#ffffff', sw: 6, stroke: '#1c3766', maxW: 190 });
    txt('aroma artificial*', 150, 22, 21, { fill: 'rgba(255,255,255,.9)', w: 600, maxW: 190 });
    txt('conservantes • gordura', 150, 52, 17, { fill: 'rgba(255,255,255,.75)', w: 600, maxW: 190 });
    // dobras e reflexos amassados
    X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 4; for (let k = 0; k < 5; k++) { X.beginPath(); X.moveTo(-w / 2 + 40 + k * 110, -h / 2 + 10); X.lineTo(-w / 2 + 70 + k * 110, -h / 2 + 50 + (k % 2) * 30); X.stroke(); }
    if (crush > 0) { X.globalAlpha = crush; X.strokeStyle = 'rgba(10,20,50,.6)'; X.lineWidth = 4; for (let k = 0; k < 9; k++) { X.beginPath(); X.moveTo(-w / 2 + rnd(k) * w, -h / 2); X.lineTo(-w / 2 + rnd(k * 3) * w, h / 2); X.stroke(); } X.globalAlpha = 1; }
    X.restore();
    // etiqueta de preço alta
    X.save(); X.translate(150, -h / 2 - 50); X.rotate(.16 + Math.sin(t * 3) * .04);
    line([-120, 70, -70, 0], 4, INK);
    surf(poly([-80, -46, 120, -46, 150, 0, 120, 46, -80, 46]), -80, -46, 230, 92, GOLD, { hatch: false, specA: .6, lw: 1 });
    surf(ell(-56, 0, 10, 10), -66, -10, 20, 20, ['#ffffff', '#eee', '#bbb'], { hatch: false, spec: false, rim: false, lw: .5 });
    txt('R$ 14,90', 34, 3, 44, { fill: RED, sw: 5, stroke: '#ffffff', maxW: 180 });
    X.restore();
    X.restore();
  }
  function bin(x, y, lid) {
    shadow(x, y + 380, 120, 16, .4);
    surf(() => { X.moveTo(x - 100, y); X.lineTo(x + 100, y); X.lineTo(x + 86, y + 380); X.lineTo(x - 86, y + 380); X.closePath(); }, x - 100, y, 200, 380, STEEL, { specA: .5 });
    X.save(); X.beginPath(); X.moveTo(x - 100, y); X.lineTo(x + 100, y); X.lineTo(x + 86, y + 380); X.lineTo(x - 86, y + 380); X.closePath(); X.clip(); [[.18, 'rgba(255,255,255,.45)'], [.7, 'rgba(60,70,80,.25)']].forEach(([u, c]) => { X.fillStyle = c; X.fillRect(x - 100 + 200 * u, y, 22, 380); }); X.restore();
    surf(rr(x - 70, y + 340, 60, 22, 8), x - 70, y + 340, 60, 22, STEEL, { hatch: false, spec: false, lw: .7 });
    X.save(); X.translate(x + 104, y - 4); X.rotate(-lid); surf(rr(-212, -26, 216, 30, 14), -212, -26, 216, 30, STEEL, { hatch: false, specA: .8 }); X.restore();
  }
  function hookScene(t) {
    if (t > 2.4 || !vis(ZA, 300, ZA + 1100, 1900)) return;
    X.save(); X.translate(ZA, 0);
    mug(880, 1080, t); daisyVase(150, 1090, t);
    const lid = E.o(p(t, 1.5, .15)) * 1.05 * (1 - E.back(p(t, 1.88, .2)));
    bin(860, 1440, Math.max(0, lid));
    // pacote: cai com impacto, sacode em 'biscoito', X em 'pacote', amassado e jogado no lixo
    const drop = E.back(p(t, -.18, .4));
    const crush = E.o(p(t, 1.45, .14)), fly = p(t, 1.58, .32);
    let px = 540, py = 880, rot = -.05, sc = lerp(1.25, 1, drop);
    if (t < 1.38) { const b = bump(t, T.biscoito - .04, .3); sc *= 1 + .07 * b; rot += .05 * Math.sin(t * 22) * b; }
    if (t > T.pacote && t < 1.58) { const u = p(t, T.pacote, .3); px += Math.sin(t * 80) * 10 * (1 - u); }
    if (fly > 0) { const [ax, ay] = arcP(E.i(fly) * .4 + fly * .6, 540, 880, 860, 1430, 260); px = ax; py = ay; sc *= lerp(1, .34, fly); rot += fly * 5.2; }
    if (fly < 1) { X.save(); X.translate(px, py); pack(t, sc, rot, crush); X.restore(); }
    // linhas de velocidade
    for (let k = 0; k < 4; k++) { const u = p(t, 1.62 + k * .03, .24); if (u > 0 && u < 1) line([640 + 50 * u + k * 30, 900 + k * 40, 700 + 100 * u + k * 30, 960 + k * 40], 7, '#ffffff', 1 - u); }
    for (let k = 0; k < 7; k++) { const u = p(t, 1.9, .5); if (u <= 0 || u >= 1) break; const an = Math.PI + k / 6 * Math.PI; sparkle(860 + Math.cos(an) * (110 + 60 * u), 1430 + Math.sin(an) * 60 * u, .45 * (1 - u)); }
    // X vermelho carimbado em 'pacote'
    const xs = p(t, T.pacote - .03, .2), xo = 1 - p(t, 1.5, .12);
    if (xs > 0 && xo > 0) { X.save(); X.globalAlpha = xo; bigX(px, py, lerp(1.5, .95, E.o(xs)), xs, 250, 130); X.restore(); ring(t, 540, 880, T.pacote, 140, 380, RED, .5); }
    X.restore();
  }

  // ---------- 2. biscoito caseiro herói (ZB) ----------
  function cakeStand(cx, y) {
    shadow(cx, 1110, 170, 22, .4);
    surf(ell(cx, 1096, 140, 26), cx - 140, 1070, 280, 52, ENAMEL, { hatch: false, specA: .5 });
    surf(() => { X.moveTo(cx - 34, y + 30); X.quadraticCurveTo(cx - 20, 1040, cx - 70, 1092); X.lineTo(cx + 70, 1092); X.quadraticCurveTo(cx + 20, 1040, cx + 34, y + 30); X.closePath(); }, cx - 70, y + 30, 140, 1092 - y - 30, ENAMEL, { specA: .5 });
    surf(() => { X.moveTo(cx - 340, y); X.lineTo(cx - 330, y + 22); X.ellipse(cx, y + 22, 330, 62, 0, Math.PI, 0, true); X.lineTo(cx + 340, y); X.closePath(); }, cx - 340, y, 680, 84, ENAMEL, { hatch: false, spec: false });
    surf(ell(cx, y, 340, 66), cx - 340, y - 66, 680, 132, ENAMEL, { hatch: false, specA: .45 });
    X.save(); X.setLineDash([2, 18]); X.lineCap = 'round'; X.lineWidth = 7; X.strokeStyle = '#7fb4dc'; X.beginPath(); X.ellipse(cx, y, 312, 56, 0, 0, TAU); X.stroke(); X.restore();
  }
  function heroScene(t) {
    if (t < 1.5 || t > 4.4 || !vis(ZB - 100, 300, ZB + 1180, 1900)) return;
    X.save(); X.translate(ZB, 0);
    windowW(90, 420, 230, 170, t + 3);
    shelf(700, 1000, 560); jarSmall(730, 470, 70, 90, '#fbf4e2', 'açúcar'); jarSmall(830, 450, 80, 110, '#f6e4b8', 'aveia'); surf(ell(950, 520, 34, 40), 916, 480, 68, 80, BLUED, { specA: .6 });
    daisyVase(140, 1100, t); mug(900, 1100, t);
    cakeStand(540, 940);
    // biscoitos no prato (fileira de trás e da frente)
    for (let k = 0; k < 5; k++) cookie(320 + k * 110, 925 + Math.sin(t * 2 + k) * 1.5, 58, { sy: .42, gold: .85, seed: k, th: 14 });
    // farelos que caem e ficam no prato
    const dr = T.derrete;
    for (let k = 0; k < 34; k++) {
      const t0 = dr + .05 + rnd(k * 1.3) * .35; if (t < t0) continue;
      const a = rnd(k * 2.1) * TAU, rr0 = rnd(k * 4.7) * 170, sx0 = 540 + Math.cos(a) * rr0, sy0 = 700 + Math.sin(a) * rr0;
      const tx = 540 + (rnd(k * 9.1) - .5) * 420, ty = 955 + rnd(k * 3.9) * 30, u = E.i(p(t, t0, .45));
      const x = lerp(sx0, tx, u), y = lerp(sy0, ty, u), r = 6 + rnd(k) * 9;
      surf(ell(x, y, r, r * .8), x - r, y - r, 2 * r, 1.6 * r, k % 3 ? ['#fff3d2', '#f2d496', '#c99848'] : ['#f6c77a', '#d99a46', '#9a6020'], { hatch: false, rim: false, lw: .45, specA: .6 });
    }
    // biscoito herói em pé, com raios em 'amanteigado'
    const ra = E.o(p(t, T.amant - .05, .3)) * (1 - p(t, dr + .1, .3));
    rays(540, 700, 215, 300, 18, t * .5, ra * .8);
    glow(540, 700, 300, '255,226,150', ra * .5);
    const fl = Math.sin(t * 2.2) * 6, hb = (1 + .08 * bump(t, T.amant - .03, .35)) * lerp(.55, 1, E.back(p(t, 1.88, .3))), rot0 = -.06 + Math.sin(t * 1.7) * .02;
    if (t < dr + 1) {
      for (let k = 0; k < 8; k++) {
        const u = E.o(p(t, dr + k * .035, .6)), fall = E.i(p(t, dr + .12 + k * .03, .55)), al = 1 - p(t, dr + .45 + k * .03, .3);
        if (al <= 0) continue;
        const a0 = k / 8 * TAU, a1 = (k + 1) / 8 * TAU, am = (a0 + a1) / 2;
        X.save(); X.globalAlpha = al; X.translate(540 + Math.cos(am) * 40 * u, 700 + fl + Math.sin(am) * 40 * u + 220 * fall); X.rotate(rot0 + (k - 3.5) * .12 * u); X.scale(hb * (1 - .45 * fall), hb * (1 - .45 * fall));
        if (u > 0) { X.beginPath(); X.moveTo(0, 0); for (let j = 0; j <= 6; j++) { const aa = lerp(a0, a1, j / 6), rj = 240 * (j === 0 || j === 6 ? 1 : 1); X.lineTo(Math.cos(aa) * rj, Math.sin(aa) * rj); } X.closePath(); X.clip(); }
        cookie(0, 0, 200, { gold: .85, seed: 7, shadow: false, shine: .6 + .4 * Math.sin(t * 3) });
        X.restore();
      }
    }
    // brilho que passa na borda
    if (t < dr) { const su = p(t, T.amant, .5); if (su > 0 && su < 1) sparkle(540 + Math.cos(-2.4 + su * 2.5) * 190, 700 + fl + Math.sin(-2.4 + su * 2.5) * 190, .9, Math.sin(su * Math.PI)); }
    for (let k = 0; k < 6; k++) { const u = p(t, T.amant + k * .06, .7); if (u > 0 && u < 1 && t < dr) sparkle(540 + Math.cos(k * 1.05) * 250, 700 + Math.sin(k * 1.05) * 230, .6 * Math.sin(u * Math.PI)); }
    // corações em 'boca'
    for (let k = 0; k < 6; k++) { const u = p(t, T.boca - .05 + k * .08, 1.1); if (u <= 0 || u >= 1) continue; const y = 820 - 330 * E.o(u); heart(420 + k * 48 + Math.sin(u * 6 + k) * 22, y, (.9 + .3 * (k % 2)) * E.back(cl(u * 4)), (1 - E.i(u)) * topFade(y - 40)); }
    X.restore();
  }

  // ---------- 3. despensa (ZC) ----------
  function sugarJar(x, y) { jarSmall(x - 50, y - 120, 100, 120, '#ffffff', 'AÇÚCAR', ['#fff1b8', '#e3b44c', '#94681a']); }
  function vanillaBottle(x, y, s = 1, tilt = 0) {
    X.save(); X.translate(x, y); X.rotate(tilt); X.scale(s, s);
    shadow(0, 0, 40, 7, .3);
    surf(() => { X.moveTo(-30, 0); X.lineTo(-30, -80); X.quadraticCurveTo(-30, -100, -12, -108); X.lineTo(-12, -128); X.lineTo(12, -128); X.lineTo(12, -108); X.quadraticCurveTo(30, -100, 30, -80); X.lineTo(30, 0); X.closePath(); }, -30, -128, 60, 128, AMBER, { specA: .7 });
    surf(rr(-14, -146, 28, 22, 5), -14, -146, 28, 22, ['#5a5a5a', '#2a2a2a', '#111'], { hatch: false, spec: false, lw: .6 });
    surf(rr(-26, -66, 52, 40, 5), -26, -66, 52, 40, CREAM, { hatch: false, spec: false, rim: false, lw: .5 });
    txt('BAUNILHA', 0, -46, 11, { maxW: 46 });
    X.restore();
  }
  function butterBlock(x, y, w, h, soft = 0, paper = true) {
    if (paper) { surf(poly([x - w * .62, y + h * .5, x + w * .62, y + h * .5, x + w * .55, y + h * .64, x - w * .55, y + h * .64]), x - w * .62, y + h * .5, w * 1.24, h * .14, ['#ffffff', '#eef4fb', '#b8c8d8'], { hatch: false, spec: false, lw: .6 }); }
    const r = lerp(8, h * .45, soft), hh = h * (1 - .3 * soft), ww = w * (1 + .16 * soft);
    surf(rr(x - ww / 2, y + h / 2 - hh, ww, hh, r), x - ww / 2, y + h / 2 - hh, ww, hh, BUTTER, { specA: .7 + .3 * soft, rimC: 'rgba(255,250,210,.6)' });
    if (soft < .5) line([x - ww / 2 + 6, y + h / 2 - hh + h * .3, x + ww / 2 - 6, y + h / 2 - hh + h * .3], 3, 'rgba(200,150,30,.5)');
    if (soft > .2) { X.save(); X.globalAlpha = soft; line([x - ww * .3, y + h / 2 - hh + 10, x + ww * .1, y + h / 2 - hh + 6], 6, '#ffffff'); X.restore(); }
  }
  function egg(x, y, s, rot = 0, crack = 0) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    surf(() => X.ellipse(0, 0, 40, 52, 0, 0, TAU), -40, -52, 80, 104, ['#fff3e4', '#f1d2ae', '#b88a5c'], { specA: .8 });
    if (crack > 0) { const pts = []; for (let k = 0; k <= 8; k++) pts.push(-40 + k * 10, (k % 2 ? -8 : 8)); X.save(); X.beginPath(); X.rect(-40, -60, 80 * crack, 120); X.clip(); line(pts, 4, INK); X.restore(); }
    X.restore();
  }
  function eggCarton(x, y) {
    surf(poly([x - 110, y - 40, x + 110, y - 40, x + 96, y, x - 96, y]), x - 110, y - 40, 220, 40, ['#e8dcc8', '#c9b89c', '#8c7a5c'], { hatch: false, spec: false, lw: .8 });
    [-70, -24, 24, 70].forEach((dx, k) => egg(x + dx, y - 58, .62, (k - 1.5) * .05));
  }
  function flourSack(x, y, s = 1, b = 0) {
    X.save(); X.translate(x, y); X.scale(s * (1 + .06 * b), s * (1 - .06 * b));
    shadow(0, 0, 100, 12, .35);
    const pth = () => { X.moveTo(-80, 0); X.quadraticCurveTo(-96, -150, -72, -280); X.lineTo(-84, -320); X.lineTo(-40, -300); X.lineTo(0, -326); X.lineTo(40, -300); X.lineTo(84, -322); X.lineTo(72, -280); X.quadraticCurveTo(96, -150, 80, 0); X.closePath(); };
    surf(pth, -96, -326, 192, 326, KRAFT, { specA: .4 });
    X.save(); X.beginPath(); pth(); X.clip(); X.strokeStyle = 'rgba(110,70,30,.18)'; X.lineWidth = 2; for (let k = 0; k < 12; k++) line([-90 + k * 16, -320, -96 + k * 17, 0], 1.5, 'rgba(110,70,30,.18)'); X.restore();
    surf(rr(-64, -210, 128, 110, 10), -64, -210, 128, 110, CREAM, { hatch: false, spec: false, rim: false, lw: .7 });
    txt('FARINHA', 0, -178, 26, { maxW: 116 }); txt('DE TRIGO', 0, -146, 20, { fill: '#8c6431', maxW: 116 });
    // espiga de trigo
    X.save(); X.translate(0, -114); line([0, 0, 0, -16], 3, '#b07d12'); for (let k = 0; k < 3; k++) { [-1, 1].forEach(d => { X.fillStyle = '#e3b44c'; X.beginPath(); X.ellipse(d * 5, -6 - k * 6, 4, 6, d * .5, 0, TAU); X.fill(); }); } X.restore();
    X.fillStyle = 'rgba(255,255,255,.8)'; X.beginPath(); X.ellipse(0, -300, 50, 10, 0, 0, TAU); X.fill();
    X.restore();
  }
  function door(hx, y0, dw, dh, dir, u) {
    const th = u * 1.95, c = Math.cos(th), s = Math.sin(th) * 30, fx = hx + dir * dw * c;
    const P = [hx, y0, fx, y0 - s, fx, y0 + dh + s, hx, y0 + dh];
    const front = c > 0;
    surf(poly(P), Math.min(hx, fx), y0 - s, Math.abs(fx - hx) + 1, dh + 2 * s, front ? HONEY : WOODD, { hatch: false, spec: front, specA: .3 });
    if (front && c > .1) {
      const q = (a, b, k) => a + (b - a) * k, G = (kx, ky) => [q(hx, fx, kx), q(q(y0, y0 - s, kx), q(y0 + dh, y0 + dh + s, kx), ky)];
      const A = G(.16, .08), B = G(.84, .08), C = G(.84, .92), D = G(.16, .92);
      X.save(); X.beginPath(); X.moveTo(A[0], A[1]); X.lineTo(B[0], B[1]); X.lineTo(C[0], C[1]); X.lineTo(D[0], D[1]); X.closePath(); X.fillStyle = 'rgba(210,236,252,.42)'; X.fill(); X.lineWidth = LW * .8; X.strokeStyle = INK; X.stroke(); X.clip();
      X.globalAlpha = .55; line([A[0] + 20 * c, A[1] + 60, A[0] + 80 * c, A[1] + 10], 10, '#ffffff'); line([A[0] + 20 * c, A[1] + 160, A[0] + 130 * c, A[1] + 40], 5, '#ffffff'); X.restore();
      const M = G(.5, .5); line([M[0], A[1], M[0], C[1]], 6, mix('#cc9452', '#86561f', .3));
      const K = G(.9, .5); surf(ell(K[0], K[1], 10, 10), K[0] - 10, K[1] - 10, 20, 20, BRASS, { hatch: false, lw: .6, specA: 1 });
    }
  }
  function pantryScene(t) {
    if (t < 3.3 || t > 6.4 || !vis(ZC - 100, 300, ZC + 1180, 1900)) return;
    X.save(); X.translate(ZC, 0);
    const x0 = 190, x1 = 890, y0 = 440, y1 = 1100, w = x1 - x0, ou = E.io(p(t, T.que - .1, .45));
    shadow(540, 1104, 400, 22, .45);
    surf(rr(x0, y0, w, y1 - y0, 12), x0, y0, w, y1 - y0, HONEY, { spec: false });
    X.save(); X.beginPath(); X.rect(x0 + 24, y0 + 24, w - 48, y1 - y0 - 48); X.clip();
    const g = X.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#cfe6f6'); g.addColorStop(1, '#8fbadb'); X.fillStyle = g; X.fillRect(x0, y0, w, y1 - y0);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.arc(x0 + 30 + (k % 8) * 86, y0 + 40 + Math.floor(k / 8) * 130 + (k % 2) * 40, 5, 0, TAU); X.fill(); }
    glow(540, y0 + 60, 360, '255,250,220', .4 * ou);
    X.restore();
    [690, 900].forEach(sy => { surf(rr(x0 + 20, sy, w - 40, 18, 4), x0 + 20, sy, w - 40, 18, MAPLE, { hatch: false, spec: false, lw: .8 }); shadow(540, sy + 24, 320, 8, .3); });
    // ingredientes: entram em 'tem', brilham em 'casa'
    const IT = [
      [330, 690, k => sugarJar(0, 0), 'açúcar'], [540, 690, k => vanillaBottle(0, 0, .95), 'baunilha'], [740, 690, k => butterBlock(0, -40, 120, 60, 0, true), 'manteiga'],
      [380, 900, k => eggCarton(0, 0), 'ovos'], [690, 900, k => flourSack(0, 0, .46), 'farinha']
    ];
    IT.forEach(([x, y, draw, lb], k) => {
      const t0 = T.tem - .08 + k * .07, s = .55 + .45 * E.back(p(t, t0, .4)), lift = 14 * bump(t, t0, .4) + 6 * bump(t, T.casa + k * .05, .35);
      X.save(); X.translate(x, y - lift + Math.sin(t * 2 + k) * 2 * ou); X.scale(s, s); draw(k); X.restore();
      const la = E.back(p(t, T.casa - .05 + k * .05, .3)); if (la > 0) pill(x, y + (y < 800 ? 34 : 50), lb, 22, CREAM, INK, la * .9);
      if (t > T.casa) { const u = p(t, T.casa + k * .05, .6); if (u < 1) sparkle(x + 50, y - 110, .55 * Math.sin(u * Math.PI)); }
    });
    door(x0 + 24, y0 + 24, (w - 48) / 2, y1 - y0 - 48, 1, ou);
    door(x1 - 24, y0 + 24, (w - 48) / 2, y1 - y0 - 48, -1, ou);
    surf(rr(x0 - 30, y0 - 40, w + 60, 46, 10), x0 - 30, y0 - 40, w + 60, 46, HONEY, { hatch: false, specA: .35 });
    for (let k = 0; k < 14; k++) line([x0 - 10 + k * 54, y0 - 6, x0 + 10 + k * 54, y0 - 6], 5, 'rgba(255,240,200,.6)');
    X.restore();
  }

  // ---------- 4. tigela (ZD): ingredientes e farinha ----------
  const BX = 440, BR = 890, BRX = 300, BRY = 78, BDEP = 220;
  function bowl(cx, rc, rx, ry, dep, inside) {
    const by = rc + dep;
    shadow(cx, by + 4, rx * .8, 20, .45);
    X.save(); X.beginPath(); X.ellipse(cx, rc, rx, ry, 0, Math.PI, TAU); X.lineWidth = 18 + LW * 1.6; X.strokeStyle = INK; X.stroke(); X.lineWidth = 18; X.strokeStyle = '#f4ead6'; X.stroke(); X.restore();
    X.save(); X.beginPath(); X.ellipse(cx, rc, rx - 9, ry - 7, 0, 0, TAU); X.clip();
    const g = X.createLinearGradient(0, rc - ry, 0, rc + ry); g.addColorStop(0, '#cdb894'); g.addColorStop(.45, '#f3e9d6'); g.addColorStop(1, '#fffaf0'); X.fillStyle = g; X.fillRect(cx - rx, rc - ry, rx * 2, ry * 2);
    if (inside) inside();
    X.restore();
    const body = () => { X.moveTo(cx - rx, rc); X.bezierCurveTo(cx - rx, rc + dep * .72, cx - rx * .62, by, cx - rx * .4, by); X.lineTo(cx + rx * .4, by); X.bezierCurveTo(cx + rx * .62, by, cx + rx, rc + dep * .72, cx + rx, rc); X.ellipse(cx, rc, rx, ry, 0, 0, Math.PI, false); X.closePath(); };
    surf(body, cx - rx, rc, rx * 2, dep, ['#fffaf0', '#efe0c2', '#b29a70'], { specA: .5 });
    X.save(); X.beginPath(); body(); X.clip();
    X.lineWidth = 30; X.strokeStyle = '#8fc0e4'; X.beginPath(); X.ellipse(cx, rc + dep * .4, rx * .97, ry * 1.1, 0, 0, Math.PI); X.stroke();
    X.lineWidth = 7; X.strokeStyle = '#3f6f98'; X.beginPath(); X.ellipse(cx, rc + dep * .4 + 30, rx * .93, ry * 1.1, 0, 0, Math.PI); X.stroke();
    for (let k = 0; k < 13; k++) { const a = Math.PI * (k + .5) / 13, px = cx + Math.cos(a) * rx * .97, py = rc + dep * .4 + Math.sin(a) * ry * 1.1; X.fillStyle = '#ffffff'; X.beginPath(); X.arc(px, py, 5, 0, TAU); X.fill(); }
    X.fillStyle = 'rgba(255,255,255,.4)'; X.beginPath(); X.ellipse(cx - rx * .55, rc + dep * .42, 26, dep * .3, .2, 0, TAU); X.fill();
    X.restore();
    X.save(); X.lineWidth = 18 + LW * 1.6; X.strokeStyle = INK; X.beginPath(); X.ellipse(cx, rc, rx, ry, 0, 0, Math.PI); X.stroke(); X.lineWidth = 18; X.strokeStyle = '#fffaf2'; X.stroke(); X.lineWidth = 4; X.strokeStyle = 'rgba(190,170,130,.7)'; X.beginPath(); X.ellipse(cx, rc + 5, rx - 6, ry - 4, 0, Math.PI * .15, Math.PI * .85); X.stroke(); X.restore();
  }
  const POURS = () => [T.duas, T.xicaras + .12, T.meia2];
  function bowlInside(t) {
    const cx = BX, s0 = BR + 22;
    const m = E.io(p(t, T.mistura, .8)), d = E.io(p(t, T.poucos - .1, 1.0));
    const fl = POURS().reduce((a, t0) => a + E.o(p(t, t0 + .1, .35)), 0) + .5 * E.o(p(t, T.poucos, .8));
    if (m > 0) {
      X.save(); X.globalAlpha = m;
      const rx = 210 + 14 * fl, ry = 50 + 4 * fl, col = mixP(['#fff8d8', '#ffeaa0', '#e3c264'], DOUGH, cl(fl / 3.5));
      surf(ell(cx, s0 + 8, rx, ry), cx - rx, s0 + 8 - ry, rx * 2, ry * 2, col, { hatch: false, specA: .6, lw: .8 });
      if (d < 1) { X.save(); X.globalAlpha *= 1 - d; X.lineCap = 'round'; for (let k = 0; k < 4; k++) { const a0 = t * (t < T.bem + .6 ? 7 : 1) + k * 1.6; X.strokeStyle = k % 2 ? 'rgba(255,255,255,.75)' : 'rgba(200,150,50,.45)'; X.lineWidth = 6; X.beginPath(); X.ellipse(cx, s0 + 8, rx * (.3 + k * .15), ry * (.3 + k * .15), 0, a0, a0 + 2.2); X.stroke(); } X.restore(); }
      // massa virando bolinhas e grumos (aos poucos)
      if (d > 0) for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + .3, r = (36 + rnd(k) * 20) * (.4 + .6 * d), px = cx + Math.cos(a) * rx * .5, py = s0 + Math.sin(a) * ry * .45 - 8 * d; surf(ell(px, py, r, r * .66), px - r, py - r * .66, 2 * r, 1.32 * r, DOUGH, { hatch: false, rim: false, specA: .5, lw: .55, alpha: d }); }
      X.restore();
    }
    if (m < 1) {
      X.save(); X.globalAlpha = 1 - m;
      // manteiga
      const bl = p(t, T.manteiga + .3, .01);
      if (bl > 0) { const soft = E.io(p(t, T.temp, 1.0)); butterBlock(cx - 40, s0 - 18, 150, 66, soft, false); if (soft > .1) glow(cx - 40, s0 - 18, 120, '255,230,120', .25 * soft * (1 - p(t, T.meia, .5))); }
      // açúcar
      const sm = E.o(p(t, T.acucar + .2, .6));
      if (sm > 0) { surf(ell(cx + 100, s0 + 6, 90 * sm, 30 * sm), cx + 100 - 90 * sm, s0 + 6 - 30 * sm, 180 * sm, 60 * sm, ['#ffffff', '#f4f4f0', '#cfcac0'], { hatch: false, rim: false, lw: .6 }); for (let k = 0; k < 14; k++) { const px = cx + 100 + (rnd(k) - .5) * 150 * sm, py = s0 + (rnd(k * 3) - .5) * 40 * sm; sparkle(px, py, .12 + .1 * Math.max(0, Math.sin(t * 6 + k)), sm, '#ffffff'); } }
      // gema
      const yl = p(t, T.gema + .32, .01);
      if (yl > 0) { const sq = 1 + .25 * bump(t, T.gema + .32, .25); surf(ell(cx - 120, s0 + 4, 40 * sq, 26 / sq), cx - 160, s0 - 22, 80, 52, YOLK, { hatch: false, specA: .9, lw: .8 }); X.save(); X.globalAlpha *= .5; X.strokeStyle = '#ffffff'; X.lineWidth = 3; X.beginPath(); X.ellipse(cx - 120, s0 + 6, 54, 34, 0, 0, TAU); X.stroke(); X.restore(); }
      // baunilha
      const vn = p(t, T.baunilha + .25, .3);
      if (vn > 0) for (let k = 0; k < 4; k++) surf(ell(cx + 20 + k * 22, s0 + 22 + (k % 2) * 8, 10 * vn, 6 * vn), cx + 10 + k * 22, s0 + 16, 20, 12, AMBER, { hatch: false, rim: false, lw: .45 });
      X.restore();
    }
    // montinhos de farinha de cada xícara
    POURS().forEach((t0, k) => { const g = E.o(p(t, t0 + .1, .35)) * (1 - d * .9); if (g <= 0) return; const px = cx + [-50, 70, 0][k], py = s0 + [-6, 4, -14][k], r = [70, 64, 44][k] * g; surf(ell(px, py, r, r * .42), px - r, py - r * .42, 2 * r, r * .84, ['#ffffff', '#fbfaf6', '#e4e0d6'], { hatch: false, rim: false, line: false, specA: .9 }); for (let j = 0; j < 10; j++) { X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.arc(px + (rnd(j * 3 + k) - .5) * r * 2.2, py + (rnd(j * 7 + k) - .3) * r * .5, 3 + rnd(j) * 4, 0, TAU); X.fill(); } });
  }
  function scaleK(t, x, y, val, a) {
    if (a <= 0) return; X.save(); X.translate(x, y); X.scale(a, a); X.translate(-x, -y);
    shadow(x, y + 4, 120, 14, .35);
    surf(poly([x - 100, y - 90, x + 100, y - 90, x + 112, y, x - 112, y]), x - 112, y - 90, 224, 90, ENAMEL, { specA: .5 });
    surf(rr(x - 62, y - 70, 124, 46, 8), x - 62, y - 70, 124, 46, ['#cfe8d0', '#a8c8a8', '#6a8a6a'], { hatch: false, spec: false, rim: false, lw: .7 });
    txt(val, x, y - 46, 32, { fill: '#1f3a24', w: 800, maxW: 110 });
    surf(ell(x, y - 102, 104, 22), x - 104, y - 124, 208, 44, STEEL, { hatch: false, specA: .9 });
    X.restore();
  }
  function thermo(t, x, y, a, lvl) {
    if (a <= 0) return; X.save(); X.translate(x, y); X.scale(a, a);
    // solzinho
    X.save(); X.translate(80, -130); rays(0, 0, 40, 74, 12, t * .8, .8, '255,200,80'); surf(ell(0, 0, 42, 42), -42, -42, 84, 84, GOLD, { hatch: false, specA: .7 }); X.restore();
    surf(rr(-24, -170, 48, 260, 24), -24, -170, 48, 260, ['#ffffff', '#eef2f6', '#b8c0c8'], { hatch: false, specA: .6 });
    for (let k = 0; k < 6; k++) line([10, -140 + k * 34, 20, -140 + k * 34], 3, INK);
    surf(rr(-9, -150 + (1 - lvl) * 0 + 200 * (1 - lvl) * .6, 18, 210 - 200 * (1 - lvl) * .6, 9), -9, -150, 18, 210, REDP, { hatch: false, spec: false, rim: false, lw: .5 });
    surf(ell(0, 92, 36, 36), -36, 56, 72, 72, REDP, { hatch: false, specA: .7 });
    pill(0, 172, Math.round(lerp(8, 22, lvl)) + '°C', 34, CREAM, INK, 1);
    X.restore();
  }
  function cupHalf(x, y, rot, s, lvl) {   // xícara medidora de inox, boca pra esquerda quando gira
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    X.lineWidth = 22 + LW * 2; X.strokeStyle = INK; X.lineCap = 'round'; X.beginPath(); X.moveTo(80, -30); X.lineTo(230, -70); X.stroke(); X.lineWidth = 22; X.strokeStyle = '#c3cad2'; X.stroke(); line([90, -36, 220, -72], 5, '#ffffff');
    surf(() => { X.moveTo(-90, -60); X.lineTo(90, -60); X.lineTo(74, 60); X.quadraticCurveTo(0, 80, -74, 60); X.closePath(); }, -90, -60, 180, 140, STEEL, { specA: .8 });
    surf(ell(0, -60, 90, 20), -90, -80, 180, 40, ['#ffffff', '#f2f2ee', '#c8c4bc'], { hatch: false, spec: false, rim: false, lw: .8 });
    if (lvl > 0) for (let k = 0; k < 10; k++) sparkle(-60 + k * 13, -62 + (k % 3) * 4, .14, 1, '#ffffff');
    txt('½', 0, 8, 64, { fill: INK, sw: 0 });
    X.restore();
  }
  function flourCup(x, y, rot, s) {   // xícara de chá esmaltada azul pra farinha
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    X.lineWidth = 16 + LW * 2; X.strokeStyle = INK; X.beginPath(); X.arc(86, -6, 34, -1.3, 1.3); X.stroke(); X.lineWidth = 16; X.strokeStyle = '#a9d2ee'; X.stroke();
    surf(() => { X.moveTo(-90, -64); X.lineTo(90, -64); X.quadraticCurveTo(84, 50, 50, 70); X.lineTo(-50, 70); X.quadraticCurveTo(-84, 50, -90, -64); X.closePath(); }, -90, -64, 180, 134, BLUE, { specA: .7 });
    X.save(); X.setLineDash([2, 16]); X.lineCap = 'round'; X.lineWidth = 8; X.strokeStyle = '#ffffff'; X.beginPath(); X.moveTo(-80, 0); X.lineTo(80, 0); X.stroke(); X.restore();
    surf(ell(0, -64, 90, 20), -90, -84, 180, 40, ['#ffffff', '#fbfaf6', '#d8d4cc'], { hatch: false, spec: false, rim: false, lw: .8 });
    X.restore();
  }
  function spoonM(x, y, rot, fill) {
    X.save(); X.translate(x, y); X.rotate(rot);
    surf(rr(30, -10, 200, 20, 10), 30, -10, 200, 20, STEEL, { hatch: false, specA: .9, lw: .8 });
    surf(ell(0, 0, 50, 30), -50, -30, 100, 60, STEEL, { hatch: false, specA: .9 });
    if (fill > 0) surf(ell(0, 2, 38 * fill, 20 * fill), -38, -18, 76, 40, AMBER, { hatch: false, rim: false, lw: .5, specA: .9 });
    X.restore();
  }
  function fava(x, y, s, rot) { if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s * 2.2); surf(() => { X.moveTo(-120, 0); X.quadraticCurveTo(0, -36, 120, -6); X.quadraticCurveTo(0, -14, -120, 0); X.closePath(); }, -120, -36, 240, 36, ['#7a5236', '#3e2414', '#1a0c04'], { hatch: false, lw: .9 }); for (let k = 0; k < 6; k++) { X.fillStyle = 'rgba(255,230,190,.5)'; X.beginPath(); X.arc(-80 + k * 30, -12 - Math.sin(k) * 2, 2, 0, TAU); X.fill(); } X.restore(); }
  function spatulaS(tx, ty, ang) {   // pá de silicone: ponta em (tx,ty), cabo saindo pra cima-direita
    X.save(); X.translate(tx, ty); X.rotate(ang);
    surf(rr(-12, -520, 24, 440, 12), -12, -520, 24, 440, MAPLE, { hatch: false, specA: .6 });
    surf(() => { X.moveTo(-42, -100); X.quadraticCurveTo(-50, -10, 0, 10); X.quadraticCurveTo(50, -10, 42, -100); X.closePath(); }, -50, -100, 100, 110, BLUED, { hatch: false, specA: .7 });
    X.restore();
  }
  function checklist(t, a) {
    if (a <= 0) return; const x = 650, y = 330, w = 360, h = 330;
    X.save(); X.translate(x + w / 2, y + h / 2); X.rotate(.025 + Math.sin(t * 1.1) * .005); X.scale(a, a); X.translate(-x - w / 2, -y - h / 2);
    X.fillStyle = 'rgba(60,30,10,.28)'; X.beginPath(); X.roundRect(x + 10, y + 12, w, h, 16); X.fill();
    surf(rr(x, y, w, h, 16), x, y, w, h, CREAM, { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(x, y, w, h, 16); X.clip(); for (let k = 0; k < 6; k++) line([x, y + 66 + k * 52, x + w, y + 66 + k * 52], 2, 'rgba(91,146,189,.4)'); line([x + 52, y, x + 52, y + h], 2, 'rgba(229,57,53,.35)'); X.restore();
    surf(rr(x + w / 2 - 60, y - 16, 120, 32, 4), x + w / 2 - 60, y - 16, 120, 32, ['#e8f4ff', '#bcdcf2', '#7faed6'], { hatch: false, spec: false, rim: false, lw: .5, alpha: .85 });
    txt('Receita', x + w / 2, y + 34, 30, { fill: '#3f6f98' });
    const R = [['Manteiga 200 g', T.manteiga], ['½ xíc. de açúcar', T.acucar], ['1 gema', T.gema], ['1 colher baunilha', T.baunilha], ['Mistura bem', T.bem]];
    R.forEach(([s, tc], k) => {
      const yy = y + 90 + k * 52;
      X.lineWidth = 3; X.strokeStyle = INK; X.strokeRect(x + 18, yy - 13, 26, 26);
      txt(s, x + 60, yy + 1, 26, { align: 'left', w: 700, maxW: w - 76, fill: t > tc ? '#6a5a50' : INK });
      const c = p(t, tc - .02, .22); if (c > 0) { const pts = [x + 16, yy - 2]; const q = cl(c * 2), r2 = cl(c * 2 - 1); pts.push(lerp(x + 16, x + 30, q), lerp(yy - 2, yy + 14, q)); if (r2 > 0) pts.push(lerp(x + 30, x + 56, r2), lerp(yy + 14, yy - 26, r2)); line(pts, 9, INK); line(pts, 6, RED); }
    });
    X.restore();
  }
  function bowlScene(t) {
    if (t < 5.2 || t > 17.6 || !vis(ZD - 100, 300, ZD + 1180, 1900)) return;
    X.save(); X.translate(ZD, 0);
    checklist(t, E.back(p(t, T.tigela, .45)) * (1 - E.i(p(t, T.bem + .25, .25))));
    // balança com a manteiga (200 g)
    const sa = E.back(p(t, T.tigela + .1, .4)) * (1 - E.i(p(t, T.colocando - .3, .3)));
    const cnt = Math.round(200 * E.o(p(t, T.duzentos, T.gramas - T.duzentos + .15)));
    scaleK(t, 860, 1100, cnt + ' g', sa);
    if (sa > 0 && t > T.duzentos + .4) ring(t, 860, 1054, T.gramas + .1, 60, 140, '#ffffff', .5);
    // manteiga: cai na balança em 'duzentos', pula pra tigela em 'manteiga'
    const bIn = E.back(p(t, T.duzentos - .18, .3)), jump = p(t, T.manteiga - .05, .38);
    if (bIn > 0 && jump < 1 && sa > 0) {
      let [bx, by] = [860, 948 - 120 * (1 - bIn)];
      if (jump > 0) [bx, by] = arcP(E.io(jump), 860, 948, BX - 40, BR + 4, 230);
      X.save(); X.translate(bx, by); X.rotate(-1.2 * Math.sin(jump * Math.PI)); butterBlock(0, 0, 150, 66, 0, jump <= 0); X.restore();
    }
    if (jump >= 1 && sa > 0) { surf(poly([860 - 90, 984, 860 + 90, 984, 860 + 80, 996, 860 - 80, 996]), 770, 984, 180, 12, ['#ffffff', '#eef4fb', '#b8c8d8'], { hatch: false, spec: false, lw: .6 }); }
    // termômetro + sol: temperatura ambiente
    const ta = E.back(p(t, T.temp - .05, .4)) * (1 - E.i(p(t, T.meia - .2, .3)));
    thermo(t, 170, 600, ta, E.io(p(t, T.amb - .1, .5)));
    // xícara ½ de açúcar
    const ca = E.back(p(t, T.meia - .05, .4)) * (1 - E.i(p(t, T.gema - .3, .25)));
    const ct = -1.9 * E.io(p(t, T.acucar - .08, .28));
    if (ca > 0) {
      cupHalf(520, 600 - 20 * (1 - ca), ct, ca, 1 - p(t, T.acucar + .2, .5));
      const xb = E.back(p(t, T.xicara - .04, .35)) * (1 - E.i(p(t, T.gema - .3, .2))); if (xb > 0) pill(250, 520, '½ xícara', 40, REDP, '#ffffff', xb, -.04);
      const st = p(t, T.acucar + .08, .01) * (1 - p(t, T.acucar + .75, .2));
      if (st > 0) for (let k = 0; k < 26; k++) { const u = (t * 2.2 + k / 26) % 1, sx = 430 + Math.sin(k * 2.3) * 16, sy = lerp(590, BR + 10, u); sparkle(sx + u * 20, sy, .16 + .06 * (k % 3), st, '#ffffff'); }
    }
    // ovo: entra em 'uma', quebra em 'gema', gema cai
    const ea = E.back(p(t, T.uma - .06, .3)), ec = p(t, T.gema - .02, .12), es = E.o(p(t, T.gema + .1, .35)), eo = 1 - p(t, T.gema + .4, .25);
    if (ea > 0 && eo > 0) {
      X.save(); X.globalAlpha = eo;
      if (es <= 0) egg(440, 560, 1.3 * ea, Math.sin(t * 9) * .05 * ec, ec);
      else { [-1, 1].forEach(dd => { X.save(); X.translate(440 + dd * 80 * es, 560 - 30 * es); X.rotate(dd * .8 * es); X.beginPath(); X.rect(dd < 0 ? -60 : 0, -80, 60, 160); X.clip(); egg(0, 0, 1.3, 0, 0); X.restore(); });
        const yu = E.i(p(t, T.gema + .1, .22)); if (yu < 1) surf(ell(440, lerp(560, BR + 4, yu), 34, 30), 406, lerp(560, BR + 4, yu) - 30, 68, 60, YOLK, { hatch: false, specA: .9, lw: .8 }); }
      X.restore();
    }
    ring(t, BX - 120, BR + 26, T.gema + .32, 30, 110, '#ffe2a0', .5);
    // colher + essência de baunilha + fava + aroma
    const sa2 = E.back(p(t, T.colher - .05, .35)) * (1 - E.i(p(t, T.mistura - .2, .25)));
    const tip = E.io(p(t, T.baunilha + .1, .25));
    if (sa2 > 0) {
      X.save(); X.globalAlpha = cl(sa2); spoonM(460, 760 - 40 * (1 - sa2), tip * .9, E.o(p(t, T.essencia + .2, .3)) * (1 - tip)); X.restore();
      const va = E.back(p(t, T.essencia - .05, .35)) * (1 - E.i(p(t, T.baunilha + .2, .25)));
      if (va > 0) { vanillaBottle(600, 600, 1.2 * va, -2.1 * E.io(p(t, T.essencia + .02, .2))); const dr = p(t, T.essencia + .2, .25); if (dr > 0 && dr < 1) surf(ell(470, lerp(560, 755, E.i(dr)), 9, 13), 461, 540, 18, 26, AMBER, { hatch: false, rim: false, lw: .5 }); }
      fava(250, 600, E.back(p(t, T.baunilha - .05, .4)) * (1 - E.i(p(t, T.mistura - .2, .25))), -.3 + Math.sin(t * 2) * .06);
      const ar = p(t, T.baunilha, 1.0);
      if (ar > 0 && ar < 1) for (let k = 0; k < 3; k++) { X.save(); X.globalAlpha = Math.sin(ar * Math.PI) * .8; X.strokeStyle = k % 2 ? '#d9a46a' : '#ffffff'; X.lineWidth = 6; X.lineCap = 'round'; X.beginPath(); for (let s = 0; s < 30; s++) { const q = s / 30, yy = 860 - q * 380 * ar, xx = 440 + (k - 1) * 110 + Math.sin(q * 9 + t * 4 + k) * 30 * q; s ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); X.restore(); }
    }
    // saco de farinha entra em 'colocando'
    const fs = E.back(p(t, T.colocando - .05, .4));
    if (fs > 0) { X.save(); X.translate(860, 1100); X.scale(fs, fs); flourSack(0, 0, 1, bump(t, T.farinha - .03, .3) + bump(t, T.trigo - .03, .3)); X.restore(); if (t > T.trigo) { const u = p(t, T.trigo, .6); if (u < 1) sparkle(900, 800, .8 * Math.sin(u * Math.PI)); } }
    bowl(BX, BR, BRX, BRY, BDEP, () => bowlInside(t));
    // espátula girando em 'Mistura bem'
    const mx = p(t, T.mistura - .12, .01) * (1 - p(t, T.bem + .55, .01));
    if (mx > 0) { const a = (t - T.mistura) * 9.5, enter = E.o(p(t, T.mistura - .12, .2)); spatulaS(BX + Math.cos(a) * 140 + (1 - enter) * 300, BR + 26 + Math.sin(a) * 34 - (1 - enter) * 300, .5 + Math.sin(a) * .12); }
    for (let k = 0; k < 6; k++) { const u = p(t, T.bem + k * .05, .5); if (u > 0 && u < 1) sparkle(BX - 200 + k * 80, BR - 30 - (k % 2) * 40, .6 * Math.sin(u * Math.PI)); }
    // xícara de farinha: 1, 2, ½ e aos poucos
    const fa = E.back(p(t, T.duas - .25, .3)) * (1 - E.i(p(t, T.massa - .35, .25)));
    if (fa > 0) {
      const P = POURS(), tl = P.reduce((m, t0) => Math.max(m, bump(t, t0 - .06, .42)), 0), small = [T.poucos, T.poucos + .25, T.poucos + .5].reduce((m, t0) => Math.max(m, .55 * bump(t, t0, .22)), 0);
      flourCup(560, 600 + Math.sin(t * 3) * 6, -1.6 * Math.max(tl, small), fa * 1.05);
      P.forEach((t0, k) => { const u = p(t, t0, .36); if (u > 0 && u < 1) { for (let j = 0; j < 14; j++) { const q = (u * 2.2 + j / 14) % 1; X.save(); X.globalAlpha = .85 * Math.sin(u * Math.PI); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(470 + Math.sin(j * 3.1) * 14 + q * 10, lerp(610, BR + 10, q), 9 + 5 * (j % 3), 0, TAU); X.fill(); X.restore(); } }
        // nuvem de farinha
        const c = p(t, t0 + .15, .7); if (c > 0 && c < 1) for (let j = 0; j < 7; j++) { const an = -Math.PI * (j + .5) / 7, rr0 = 60 + 150 * E.o(c), py = BR + Math.sin(an) * rr0 * .7; X.save(); X.globalAlpha = .7 * (1 - c) * topFade(py); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(BX + Math.cos(an) * rr0 * 1.3, py, 34 + 30 * c, 0, TAU); X.fill(); X.restore(); } });
      [T.poucos, T.poucos + .25, T.poucos + .5].forEach(t0 => { const u = p(t, t0 + .06, .25); if (u > 0 && u < 1) for (let j = 0; j < 5; j++) { X.save(); X.globalAlpha = Math.sin(u * Math.PI); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(480 + j * 6, lerp(640, BR, (u + j * .15) % 1), 7, 0, TAU); X.fill(); X.restore(); } });
      // contador 1 → 2 → ½
      const n = t >= P[2] - .04 ? '½' : t >= P[1] - .04 ? '2' : '1', nb = 1 + .25 * (bump(t, P[1] - .04, .25) + bump(t, P[2] - .04, .25));
      X.save(); X.translate(250, 560); X.scale(fa * nb, fa * nb); shadow(6, 12, 90, 90, .35); surf(ell(0, 0, 80, 80), -80, -80, 160, 160, REDP, { hatch: false, specA: .6, lw: 1.2 }); txt(n, 0, 6, 100, { fill: '#ffffff', sw: 12, stroke: INK }); X.restore();
      ring(t, 250, 560, P[1] - .04, 80, 120, '#ffffff', .5); ring(t, 250, 560, P[2] - .04, 80, 120, '#ffffff', .5);
      const xl = E.back(p(t, T.xicaras - .03, .3)) * (1 - E.i(p(t, T.poucos - .3, .2))); if (xl > 0) pill(250, 690, 'xícaras', 34, CREAM, INK, xl * fa);
    }
    X.restore();
  }

  // ---------- 5–6. tábua: mãos, NÃO SOVA, enrola (ZE) ----------
  function board(x0, x1, y0, y1, pal) {
    surf(poly([x0 + 30, y0, x1 - 30, y0, x1, y1, x0, y1]), x0, y0, x1 - x0, y1 - y0, pal, { hatch: false, specA: .35 });
    surf(rr(x0, y1, x1 - x0, 26, 6), x0, y1, x1 - x0, 26, mixP(pal, ['#7a4a20', '#5a3412', '#2a1404'], .35), { hatch: false, spec: false, rim: false });
    X.save(); X.beginPath(); X.moveTo(x0 + 30, y0); X.lineTo(x1 - 30, y0); X.lineTo(x1, y1); X.lineTo(x0, y1); X.closePath(); X.clip();
    X.strokeStyle = 'rgba(120,70,30,.25)'; X.lineWidth = 2; for (let k = 0; k < 6; k++) { X.beginPath(); for (let x = x0; x <= x1; x += 30) X.lineTo(x, y0 + 10 + k * (y1 - y0) / 6 + Math.sin(x * .02 + k) * 4); X.stroke(); }
    for (let k = 0; k < 60; k++) { X.fillStyle = `rgba(255,255,255,${.3 + .4 * rnd(k * 2.2)})`; X.beginPath(); X.ellipse(x0 + 60 + rnd(k * 1.7) * (x1 - x0 - 120), y0 + 8 + rnd(k * 3.3) * (y1 - y0 - 16), 4 + rnd(k) * 12, 2 + rnd(k) * 4, 0, 0, TAU); X.fill(); }
    X.restore();
  }
  function doughBall(x, y, rx, ry, o = {}) {
    shadow(x, y + ry * .7, rx * 1.1, ry * .3, .35);
    const pth = () => { X.moveTo(x - rx, y + ry * .55); X.bezierCurveTo(x - rx * 1.05, y - ry * .5, x - rx * .5, y - ry, x, y - ry); X.bezierCurveTo(x + rx * .5, y - ry, x + rx * 1.05, y - ry * .5, x + rx, y + ry * .55); X.quadraticCurveTo(x, y + ry * .9, x - rx, y + ry * .55); X.closePath(); };
    surf(pth, x - rx, y - ry, rx * 2, ry * 1.8, DOUGH, { specA: .55 + (o.gloss || 0) * .4 });
    X.save(); X.beginPath(); pth(); X.clip(); for (let k = 0; k < 10; k++) { X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.arc(x - rx * .6 + rnd(k * 2.3) * rx * 1.2, y - ry * .7 + rnd(k * 4.1) * ry, 3 + rnd(k) * 4, 0, TAU); X.fill(); } for (let k = 0; k < 6; k++) { X.fillStyle = 'rgba(60,30,10,.35)'; X.beginPath(); X.arc(x - rx * .5 + rnd(k * 5.3) * rx, y - ry * .5 + rnd(k * 6.1) * ry * .9, 2, 0, TAU); X.fill(); } X.restore();
  }
  function doughLog(x, y, L, r, spin, o = {}) {
    shadow(x, y + r * .9, L * .55, 14, .35);
    const fr = o.frost || 0, pal = mixP(DOUGH, ['#f4fbff', '#d8ecf8', '#9cc0da'], fr * .6);
    surf(rr(x - L / 2, y - r, L, 2 * r, r), x - L / 2, y - r, L, 2 * r, pal, { specA: .6 });
    X.save(); X.beginPath(); X.roundRect(x - L / 2, y - r, L, 2 * r, r); X.clip();
    for (let k = 0; k < 8; k++) { const ph = ((spin + k / 8) % 1), yy = y - r + ph * 2 * r; X.strokeStyle = `rgba(190,150,80,${.3 * Math.sin(ph * Math.PI)})`; X.lineWidth = 3; X.beginPath(); X.moveTo(x - L / 2 + 20, yy); X.lineTo(x + L / 2 - 20, yy + 4); X.stroke(); }
    for (let k = 0; k < 14; k++) { X.fillStyle = 'rgba(255,255,255,.7)'; X.fillRect(x - L / 2 + rnd(k * 2.1) * L, y - r + rnd(k * 3.7) * 2 * r, 3, 3); }
    if (fr > 0) { X.fillStyle = `rgba(235,248,255,${.35 * fr})`; X.fillRect(x - L, y - r, 2 * L, 2 * r); }
    X.restore();
    if (o.cap) { surf(ell(x + L / 2 - r * .45, y, r * .5, r * .98), x + L / 2 - r, y - r, r, 2 * r, mixP(['#fffaf0', '#f8ecd2', '#e4cf9e'], ['#f4fbff', '#d8ecf8', '#9cc0da'], fr * .5), { hatch: false, rim: false, lw: .8, specA: .3 }); }
  }
  function boardScene(t) {
    if (t < 16.6 || t > 21.2 || !vis(ZE - 100, 300, ZE + 1180, 1900)) return;
    X.save(); X.translate(ZE, 0);
    shelf(640, 1000, 520); jarSmall(680, 410, 80, 110, '#ffe9a0', 'mel'); surf(ell(830, 480, 46, 40), 784, 440, 92, 80, ENAMEL, { specA: .6 }); X.save(); X.globalAlpha = .7; txt('♥', 830, 480, 30, { fill: RED }); X.restore(); jarSmall(900, 430, 70, 90, '#d9a46a', '');
    windowW(110, 410, 260, 170, t + 7);
    // rolo de massa descansando atrás
    X.save(); X.translate(780, 985); X.rotate(-.04); surf(rr(-170, -22, 340, 44, 22), -170, -22, 340, 44, MAPLE, { specA: .6 }); [-1, 1].forEach(d => surf(rr(d * 200 - 32, -12, 64, 24, 12), d * 200 - 32, -12, 64, 24, HONEY, { hatch: false, lw: .8 })); X.restore();
    board(130, 950, 1010, 1130, MAPLE);
    // massa: aperta em 'massa', solta limpa em 'desgrudar', amassa forte em 'sova', vira rolinho em 'enrola'
    const press = bump(t, T.massa - .05, .3) * .1, slam = t > T.sova ? Math.exp(-(t - T.sova) * 5) : 0, en = E.io(p(t, T.enrola, .5));
    const fly = p(t, T.geladeira - .22, .38);
    if (fly <= 0) {
      if (en <= 0) doughBall(540, 1050, 175 * (1 + press + .3 * slam), 120 * (1 - press - .4 * slam), { gloss: E.o(p(t, T.desgrudar, .4)) });
      else { const L = lerp(330, 640, en), r = lerp(110, 62, en); doughLog(540 + Math.sin(t * 9) * 18 * (1 - p(t, T.enrola + .6, .4)), 1060, L, r, t * 2.4 * (1 - p(t, T.enrola + .7, .3))); }
    }
    for (let k = 0; k < 6; k++) { const u = p(t, T.enrola + k * .08, .5); if (u > 0 && u < 1) { X.save(); X.globalAlpha = (1 - u) * .8; X.fillStyle = '#ffffff'; X.beginPath(); X.arc(260 + k * 110, 1080 - 70 * u, 18 + 20 * u, 0, TAU); X.fill(); X.restore(); } }
    for (let k = 0; k < 3; k++) { const u = p(t, T.enrola + .05 + k * .12, .3); if (u > 0 && u < 1) line([170, 1000 + k * 30, 260 - 40 * u, 1000 + k * 30], 6, '#ffffff', 1 - u); }
    // mãos menores pelos lados: apertam a massa e soltam limpas alguns cm acima
    const hin = E.o(p(t, T.massa - .3, .28)), lift = E.io(p(t, T.desgrudar, .3)) * (1 - E.io(p(t, T.maos + .2, .3)) * .5);
    const hl = hin * (1 - E.i(p(t, T.nao - .2, .25))), sq = 22 * press * 10, fl0 = 1 - p(t, T.desgrudar + .05, .3);
    const LX = 300 + sq - 30 * lift - (1 - hl) * 700, LY = 990 - 70 * lift;
    let RX = 780 - sq + 30 * lift, RY = 990 - 70 * lift, rrot = -(Math.PI / 2 - .3);
    const ant = E.o(p(t, T.nao - .25, .3)), hit = E.i(p(t, T.sova - .1, .1));
    if (t > T.nao - .25) { RX = lerp(RX, 660, ant); RY = lerp(lerp(RY, 760, ant), 960, hit); rrot = lerp(rrot, -.6, ant) - .3 * hit; }
    const rOut = E.i(p(t, T.sova + .2, .22));
    RX += (1 - hin) * 700 + rOut * 800;
    // fiapos de massa que esticam e arrebentam ao soltar
    const fs = p(t, T.desgrudar, .22);
    if (fs > 0 && fs < 1) [[LX + 120, LY - 40, 430], [RX - 120, RY - 40, 650]].forEach(([fx, fy, dx]) => { for (let j = 0; j < 3; j++) { const ex = lerp(fx, dx + j * 20, .5), ey = lerp(fy, 940, .5 + .5 * fs); line([fx + j * 8, fy + j * 6, ex, ey], 7 * (1 - fs) + 1, '#f4ddaa', 1 - fs); } });
    if (hl > 0) hand(LX, LY, .72, Math.PI / 2 - .3 - .1 * lift, t, { spread: lift * .6, flour: fl0 });
    if (hin > 0 && rOut < 1) hand(RX, RY, .72, rrot + .1 * lift, t, { spread: lift * .6 * (1 - ant), flip: true, curl: ant * 6, flour: fl0 });
    // farinha caindo dos dedos limpos
    for (let k = 0; k < 14; k++) { const u = p(t, T.desgrudar + .05 + (k % 7) * .05, .6); if (u <= 0 || u >= 1) continue; const bx = k < 7 ? LX + 110 : RX - 110; X.save(); X.globalAlpha = 1 - u; X.fillStyle = '#ffffff'; X.beginPath(); X.arc(bx + (rnd(k) - .5) * 60, LY - 30 + 160 * u * u + rnd(k * 3) * 20, 4 + rnd(k * 5) * 4, 0, TAU); X.fill(); X.restore(); }
    // brilhos nas palmas limpas
    for (let k = 0; k < 4; k++) { const u = p(t, T.desgrudar + .25 + k * .07, .5); if (u > 0 && u < 1) sparkle(k < 2 ? LX + 40 + k * 60 : RX - 40 - (k - 2) * 60, LY - 90 - (k % 2) * 30, .55 * Math.sin(u * Math.PI)); }
    // linhas de impacto no soco
    for (let k = 0; k < 8; k++) { const u = p(t, T.sova, .3); if (u <= 0 || u >= 1) break; const an = Math.PI + k / 7 * Math.PI; line([640 + Math.cos(an) * (150 + 60 * u), 1000 + Math.sin(an) * (80 + 50 * u), 640 + Math.cos(an) * (210 + 120 * u), 1000 + Math.sin(an) * (110 + 90 * u)], 9, '#ffffff', 1 - u); }
    X.restore();
  }
  function handLabels(t) {
    // ✓ NÃO GRUDA (mãos) e X NÃO SOVA
    const ga = E.back(p(t, T.maos - .05, .35)) * (1 - E.i(p(t, T.nao - .2, .2)));
    if (ga > 0) { check(ZE + 820, 660, .5 * ga, p(t, T.maos, .3)); }
    const xs = p(t, T.sova - .06, .2), xo = 1 - p(t, T.sova + .28, .18);
    if (xs > 0 && xo > 0) { X.save(); X.globalAlpha = xo; bigX(ZE + 600, 900, lerp(1.4, .9, E.o(xs)), xs, 260, 170); X.restore(); if (t < T.sova + .46) ring(t, ZE + 600, 900, T.sova, 120, 380, RED, .46); }
  }

  // ---------- 7. geladeira retrô (ZF) ----------
  function fridgeScene(t) {
    if (t < 19.9 || t > 22.6 || !vis(ZF - 100, 300, ZF + 1180, 1900)) return;
    X.save(); X.translate(ZF, 0);
    const x0 = 250, x1 = 830, y0 = 380, w = x1 - x0, op = E.io(p(t, T.leva, .3)) * (1 - E.io(p(t, T.geladeira + .45, .25)));
    shadow(540, FL, 340, 24, .5);
    surf(rr(x0, y0, w, FL - y0, 80), x0, y0, w, FL - y0, ENAMEL, { specA: .5 });
    // interior iluminado
    const ix0 = x0 + 30, iy0 = y0 + 40, iw = w - 60, ih = 1220;
    X.save(); X.beginPath(); X.roundRect(ix0, iy0, iw, ih, 50); X.clip();
    const g = X.createLinearGradient(0, iy0, 0, iy0 + ih); g.addColorStop(0, '#f6fcff'); g.addColorStop(1, '#bcdcf0'); X.fillStyle = g; X.fillRect(ix0, iy0, iw, ih);
    glow(540, iy0 + 60, 300, '255,255,240', .9);
    [640, 820, 1000, 1180].forEach(sy => { X.fillStyle = 'rgba(200,230,250,.7)'; X.fillRect(ix0, sy, iw, 12); line([ix0, sy, ix0 + iw, sy], 3, 'rgba(255,255,255,.95)'); });
    // garrafa de leite, potinhos e ovos
    surf(rr(330, 470, 70, 170, 20), 330, 470, 70, 170, GLASSP, { hatch: false, specA: .8, lw: .8 }); X.fillStyle = '#ffffff'; X.fillRect(336, 520, 58, 116); surf(rr(338, 452, 54, 24, 6), 338, 452, 54, 24, BLUED, { hatch: false, spec: false, lw: .6 });
    surf(rr(450, 560, 120, 80, 14), 450, 560, 120, 80, ['#ffe0e0', '#ff9a9a', '#c85050'], { hatch: false, lw: .8 });
    [620, 680, 740].forEach(ex => egg(ex, 1140, .7));
    surf(rr(330, 1040, 140, 120, 16), 330, 1040, 140, 120, ['#e8ffe8', '#9ad89a', '#4a9a4a'], { hatch: false, lw: .8 });
    X.restore();
    X.lineWidth = LW; X.strokeStyle = INK; X.beginPath(); X.roundRect(ix0, iy0, iw, ih, 50); X.stroke();
    // rolinho pousado na prateleira
    const land = p(t, T.geladeira + .14, .01);
    if (land > 0) doughLog(560, 780, 340, 40, 0, { frost: E.o(p(t, T.vinte - .2, .8)), cap: true });
    // porta (dobradiça à esquerda) que abre e fecha
    const th = op * 1.9, c = Math.cos(th), dx = x0 + w * c, s = Math.sin(th) * 50;
    const dpath = poly([x0, y0 + 10, dx, y0 + 10 - s, dx, FL - 30 + s, x0, FL - 30]);
    if (c > 0) {
      X.save(); X.beginPath(); X.moveTo(x0, y0 + 10); X.lineTo(dx, y0 + 10 - s); X.lineTo(dx, FL - 30 + s); X.lineTo(x0, FL - 30); X.closePath(); X.clip();
      surf(rr(x0, y0, w, FL - y0, 80), x0, y0, w, FL - y0, ENAMEL, { specA: .5 }); X.restore();
      X.save(); X.lineWidth = LW; X.strokeStyle = INK; X.beginPath(); dpath(); X.stroke(); X.restore();
      // puxador cromado e friso
      const hxp = x0 + (w - 60) * c;
      surf(rr(hxp - 22, 700, 30, 260, 14), hxp - 22, 700, 30, 260, STEEL, { hatch: false, specA: .9 });
      line([x0 + 30 * c, 1040, x0 + (w - 30) * c, 1040], 8, '#c3cad2');
      // timer de cozinha (ímã) na porta: 20 MIN
      const ta = E.back(p(t, T.vinte - .05, .35));
      if (ta > 0 && c > .95) {
        const cx = 540, cy = 600, pr = Math.round(20 * E.o(p(t, T.vinte, T.minutos - T.vinte + .3)));
        X.save(); X.translate(cx, cy); X.scale(ta, ta); X.rotate(Math.sin(t * 2) * .03);
        shadow(6, 130, 110, 14, .35);
        surf(rr(-22, -136, 44, 30, 8), -22, -136, 44, 30, STEEL, { hatch: false, spec: false, lw: .8 });
        surf(ell(0, 0, 118, 118), -118, -118, 236, 236, REDP, { specA: .6 });
        surf(ell(0, 0, 94, 94), -94, -94, 188, 188, CREAM, { hatch: false, rim: false, specA: .3, lw: .8 });
        X.fillStyle = 'rgba(229,57,53,.28)'; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 88, -Math.PI / 2, -Math.PI / 2 + TAU * pr / 60); X.closePath(); X.fill();
        txt(String(pr), 0, -14, 82, { fill: INK }); txt('MIN', 0, 48, 34, { fill: RED });
        X.restore(); ring(t, cx, cy, T.minutos, 118, 170, '#ffffff', .6);
      }
    } else {
      surf(dpath, dx, y0 - s, x0 - dx + 1, FL - y0 + 2 * s, ['#e8e2d6', '#cfc6b4', '#9a9080'], { hatch: false, spec: false });
      X.save(); X.beginPath(); dpath(); X.clip(); [600, 840, 1080, 1320].forEach(yy => line([dx + 10, yy, x0 - 10, yy], 10, 'rgba(255,255,255,.8)')); X.restore();
    }
    // grelha de ventilação embaixo
    surf(rr(330, FL - 120, 420, 60, 12), 330, FL - 120, 420, 60, STEEL, { hatch: false, spec: false, lw: .8 }); for (let k = 0; k < 9; k++) line([350 + k * 46, FL - 104, 350 + k * 46, FL - 76], 4, 'rgba(60,70,80,.6)');
    // frio saindo
    for (let k = 0; k < 6; k++) { const u = p(t, T.leva + .1 + k * .05, .8); if (u > 0 && u < 1) snowflake(260 + k * 110, 900 - 200 * E.o(u) + (k % 2) * 80, 16, Math.sin(u * Math.PI)); }
    for (let k = 0; k < 4; k++) { const u = p(t, T.vinte - .1 + k * .08, .8); if (u > 0 && u < 1) snowflake(330 + k * 140, 470 - 50 * u, 13, Math.sin(u * Math.PI) * .9); }
    X.restore();
  }
  function flyingLog(t) {   // rolinho voando da tábua até a geladeira
    const u = p(t, T.geladeira - .22, .38); if (u <= 0 || u >= 1) return;
    const [x, y] = arcP(E.io(u), ZE + 540, 1060, ZF + 560, 780, 330);
    X.save(); X.translate(x, y); X.rotate(u * TAU * .5); X.scale(1 - .4 * u, 1 - .4 * u); doughLog(0, 0, 640, 62, t * 3); X.restore();
  }

  // ---------- 8. corte em rodelas (ZG) ----------
  const SLX = [[640, 1035], [740, 1035], [840, 1035], [660, 1100], [760, 1100], [860, 1100]];
  function knife(x, y, rot) {
    X.save(); X.translate(x, y); X.rotate(rot);
    surf(() => { X.moveTo(0, 0); X.lineTo(0, -230); X.lineTo(56, -230); X.quadraticCurveTo(60, -60, 0, 0); X.closePath(); }, 0, -230, 60, 230, STEEL, { hatch: false, specA: .9 });
    line([8, -30, 8, -220], 3, 'rgba(255,255,255,.9)');
    surf(rr(6, -400, 46, 180, 14), 6, -400, 46, 180, WOODD, { hatch: false, specA: .5 });
    [-370, -320, -270].forEach(yy => surf(ell(29, yy, 6, 6), 23, yy - 6, 12, 12, STEEL, { hatch: false, spec: false, rim: false, lw: .5 }));
    X.restore();
  }
  function cutScene(t) {
    if (t < 21.5 || t > 23.4 || !vis(ZG - 100, 300, ZG + 1180, 1900)) return;
    X.save(); X.translate(ZG, 0);
    windowW(620, 410, 260, 170, t + 11);
    shelf(80, 420, 520); jarSmall(110, 420, 80, 100, '#ffffff', 'açúcar'); jarSmall(220, 430, 72, 90, '#f6e4b8', 'trigo'); surf(ell(360, 480, 40, 40), 320, 440, 80, 80, BLUED, { specA: .6 });
    board(80, 520, 1000, 1120, ['#e6b884', '#b97f44', '#7a4a1c']);
    // assadeira com papel manteiga
    shadow(750, 1130, 240, 18, .4);
    surf(poly([560, 990, 940, 990, 960, 1135, 540, 1135]), 540, 990, 420, 145, STEEL, { hatch: false, specA: .5 });
    surf(poly([580, 1000, 920, 1000, 936, 1122, 564, 1122]), 564, 1000, 372, 122, ['#fffaf0', '#f4ead6', '#d8c8a6'], { hatch: false, spec: false, rim: false, lw: .6 });
    const N = 6, ct = k => T.corta + k * .085;
    let cutN = 0; for (let k = 0; k < N; k++) if (t >= ct(k)) cutN++;
    const L = 380 - cutN * 34;
    doughLog(120 + L / 2 + 40, 1050, L, 58, 0, { frost: 1 - p(t, T.rodelas + .2, .6) * .6, cap: true });
    for (let k = 0; k < N; k++) {
      if (t < ct(k)) continue;
      const u = E.io(p(t, ct(k) + .03, .3)), [tx, ty] = SLX[k], sx0 = 120 + (380 - k * 34) + 26;
      const [x, y] = arcP(u, sx0, 1050, tx, ty, 150);
      cookie(x, y, 40, { sy: lerp(.95, .5, u), raw: 1, seed: k, th: 10, frost: .3 * (1 - u) });
      if (u >= 1) ring(t, tx, ty, ct(k) + .33, 20, 60, '#ffffff', .35);
    }
    // faca do chef descendo a cada corte
    if (t < T.forno + .1) {
      const k = Math.min(N - 1, Math.max(0, cutN - 1)), ph = cutN ? p(t, ct(k) - .03, .085) : 0, xk = 120 + (380 - Math.min(N - 1, cutN) * 34) + 40;
      const dy = cutN ? lerp(0, -120, Math.abs(Math.sin(ph * Math.PI)) * 0 + (1 - Math.sin(ph * Math.PI))) : -120;
      const ka = E.back(p(t, T.corta - .3, .25));
      if (ka > 0) knife(xk, 1050 + dy - (1 - ka) * 300, -.05);
    }
    for (let k = 0; k < 6; k++) { const u = p(t, T.rodelas + k * .05, .5); if (u > 0 && u < 1) sparkle(SLX[k][0] + 30, SLX[k][1] - 50, .5 * Math.sin(u * Math.PI)); }
    X.restore();
  }

  // ---------- 9. forno retrô azul-bebê com janela redonda (ZH) ----------
  const PX = 540, PYc = 1015, PR = 160;
  function trayInside(t, x, y, s, gold) {
    X.save(); X.translate(x, y); X.scale(s, s);
    surf(poly([-200, -70, 200, -70, 230, 70, -230, 70]), -230, -70, 460, 140, STEEL, { hatch: false, specA: .4, lw: .8 });
    surf(poly([-182, -60, 182, -60, 206, 60, -206, 60]), -206, -60, 412, 120, ['#fffaf0', '#f2e4c6', '#d8c08e'], { hatch: false, spec: false, rim: false, lw: .5 });
    [[-120, -30], [0, -30], [120, -30], [-150, 25], [-30, 25], [90, 25]].forEach(([cx, cy], k) => cookie(cx, cy, 46, { sy: .5, gold, raw: 1 - Math.min(1, gold * 1.5), seed: k, th: 10 }));
    X.restore();
  }
  function digitDrum(x, y, v) {   // número rolando (odômetro)
    const d = Math.floor(v), sh = v - d;
    X.save(); X.beginPath(); X.rect(x - 30, y - 42, 60, 84); X.clip();
    txt(String(d % 10), x, y - sh * 84, 70, { fill: '#ffefc0' }); txt(String((d + 1) % 10), x, y + 84 - sh * 84, 70, { fill: '#ffefc0' });
    X.restore();
  }
  function ovenScene(t) {
    if (t < 22.3 || t > 27.8 || !vis(ZH - 100, 300, ZH + 1180, 1900)) return;
    X.save(); X.translate(ZH, 0);
    shelf(20, 200, 560); jarSmall(40, 460, 70, 100, '#ffffff', ''); jarSmall(900, 470, 70, 90, '#f6e4b8', ''); shelf(880, 1060, 560);
    const heat = E.io(p(t, T.c180 - .05, .7));
    shadow(540, FL, 380, 24, .5);
    // painel traseiro com odômetro e botões
    surf(rr(230, 430, 620, 240, 40), 230, 430, 620, 240, BLUE, { specA: .4 });
    surf(rr(250, 450, 580, 12, 6), 250, 450, 580, 12, STEEL, { hatch: false, spec: false, rim: false, lw: .5 });
    surf(rr(392, 488, 296, 116, 22), 392, 488, 296, 116, STEEL, { hatch: false, specA: .8 });
    X.fillStyle = '#2a1a14'; X.beginPath(); X.roundRect(406, 502, 268, 88, 14); X.fill();
    const tv = 180 * E.io(p(t, T.c180 - .05, T.graus - T.c180 + .15));
    digitDrum(450, 546, Math.floor(tv / 100) + Math.max(0, (tv % 100) - 99)); digitDrum(510, 546, Math.floor(tv / 10) + Math.max(0, (tv % 10) - 9)); digitDrum(570, 546, tv);
    txt('°', 622, 530, 54, { fill: RED });
    X.save(); X.globalAlpha = .25; line([414, 512, 664, 512], 8, '#ffffff'); X.restore();
    if (heat > 0) glow(540, 546, 170, '255,140,60', .25 * heat * (1 + .2 * Math.sin(t * 6)));
    // botões: temperatura (esq) e timer (dir)
    const kn = (kx, a, lab) => { surf(ell(kx, 546, 48, 48), kx - 48, 498, 96, 96, STEEL, { hatch: false, specA: .9 }); X.save(); X.translate(kx, 546); X.rotate(a); surf(rr(-10, -44, 20, 52, 8), -10, -44, 20, 52, ENAMEL, { hatch: false, spec: false, rim: false, lw: .6 }); X.restore(); for (let k = 0; k < 8; k++) { const aa = -Math.PI * .75 + k * Math.PI * 1.5 / 7; X.fillStyle = INK; X.beginPath(); X.arc(kx + Math.cos(aa - Math.PI / 2) * 62, 546 + Math.sin(aa - Math.PI / 2) * 62, 3.5, 0, TAU); X.fill(); } };
    kn(310, -2.3 + 3.2 * (tv / 180), ''); kn(770, -2.3 + 2.2 * E.back(p(t, T.quinze - .05, .4)), '');
    // tampo, corpo
    surf(rr(200, 664, 680, 46, 14), 200, 664, 680, 46, STEEL, { hatch: false, specA: .8 });
    surf(rr(210, 700, 660, FL - 730, 34), 210, 700, 660, FL - 730, BLUE, { specA: .35 });
    // calor tremendo acima do tampo
    if (heat > 0) for (let k = 0; k < 4; k++) { X.save(); X.globalAlpha = .35 * heat * topFade(600); X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.beginPath(); for (let s = 0; s < 12; s++) { const yy = 650 - s * 8; X.lineTo(330 + k * 140 + Math.sin(yy * .12 + t * 9 + k) * 8, yy); } X.stroke(); X.restore(); }
    // cavidade (visível quando a porta abre)
    const op = E.io(p(t, T.forno - .02, .18)) * (1 - E.io(p(t, T.forno + .42, .2)));
    X.save(); X.beginPath(); X.roundRect(250, 770, 580, 470, 24); X.clip();
    const cg = X.createLinearGradient(0, 770, 0, 1240); cg.addColorStop(0, '#3a2418'); cg.addColorStop(1, '#120a06'); X.fillStyle = cg; X.fillRect(250, 770, 580, 470);
    glow(540, 1000, 300, '255,140,50', .25 + .4 * heat);
    [930, 1080].forEach(ry => line([260, ry, 820, ry], 5, 'rgba(200,200,210,.6)'));
    const tin = E.o(p(t, T.forno + .05, .3));
    if (op > 0) trayInside(t, lerp(-300, 540, tin), 1050, 1, 0);
    X.restore();
    // porta (dobradiça embaixo) com janela redonda
    const dh = 480 * Math.cos(op * 1.45), dy0 = 1250 - dh;
    if (dh > 6) {
      X.save(); X.translate(0, 1250); X.scale(1, dh / 480); X.translate(0, -1250);
      surf(rr(240, 770, 600, 480, 26), 240, 770, 600, 480, BLUED, { specA: .45 });
      surf(rr(300, 790, 480, 30, 15), 300, 790, 480, 30, STEEL, { hatch: false, specA: 1 });
      // janela
      X.save(); X.beginPath(); X.arc(PX, PYc, PR, 0, TAU); X.clip();
      const wg = X.createRadialGradient(PX, PYc, 10, PX, PYc, PR); wg.addColorStop(0, mix('#3a2a22', '#a8541c', heat)); wg.addColorStop(1, mix('#140c08', '#4a1c06', heat)); X.fillStyle = wg; X.fillRect(PX - PR, PYc - PR, PR * 2, PR * 2);
      glow(PX, PYc - 40, 200, '255,170,70', .55 * heat * (1 + .1 * Math.sin(t * 7)));
      if (t > T.forno + .3) trayInside(t, PX, PYc + 20, .62, E.io(p(t, T.borda - .05, 1.0)) * .95);
      // brilho da borda dourando
      if (t > T.borda) for (let k = 0; k < 6; k++) { const u = (t * 1.3 + k / 6) % 1, a = k * 1.05 + t; sparkle(PX - 110 + (k % 3) * 75 + Math.cos(a) * 26, PYc + (k < 3 ? -8 : 34) + Math.sin(a) * 12, .22 * Math.sin(u * Math.PI)); }
      X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.ellipse(PX - 60, PYc - 80, 90, 30, -.6, 0, TAU); X.fill();
      X.restore();
      X.lineWidth = 26 + LW * 2; X.strokeStyle = INK; X.beginPath(); X.arc(PX, PYc, PR + 12, 0, TAU); X.stroke();
      const rg = X.createLinearGradient(PX - PR, PYc - PR, PX + PR, PYc + PR); rg.addColorStop(0, '#ffffff'); rg.addColorStop(.5, '#b8c0c8'); rg.addColorStop(1, '#6f7882'); X.lineWidth = 26; X.strokeStyle = rg; X.stroke();
      for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; surf(ell(PX + Math.cos(a) * (PR + 12), PYc + Math.sin(a) * (PR + 12), 4, 4), 0, 0, 8, 8, STEEL, { hatch: false, spec: false, rim: false, lw: .3 }); }
      X.restore();
    }
    // gaveta e pezinhos
    surf(rr(250, 1280, 580, 260, 22), 250, 1280, 580, 260, BLUED, { specA: .3 });
    surf(rr(440, 1320, 200, 26, 13), 440, 1320, 200, 26, STEEL, { hatch: false, specA: 1 });
    surf(rr(250, 1570, 580, 200, 22), 250, 1570, 580, 200, BLUED, { spec: false });
    [280, 800].forEach(fx => surf(rr(fx - 22, FL - 34, 44, 30, 8), fx - 22, FL - 34, 44, 30, STEEL, { hatch: false, spec: false, lw: .7 }));
    // assadeira entrando por fora
    if (op > 0 && t < T.forno + .4) { const tin2 = E.o(p(t, T.forno + .05, .3)); if (tin2 < .3) trayInside(t, lerp(-300, 540, tin2), 1050, 1, 0); }
    // pílula 15 MIN
    const pm = E.back(p(t, T.quinze - .04, .35)) * (1 - E.i(p(t, T.borda - .45, .2)));
    if (pm > 0) { pill(770, 400, '15 MIN', 46, REDP, '#ffffff', pm, .04); ring(t, 770, 546, T.minutos2, 50, 130, '#ffffff', .5); }
    const g8 = E.back(p(t, T.graus - .04, .3)) * (1 - E.i(p(t, T.borda - .45, .2)));
    if (g8 > 0) ring(t, 540, 546, T.graus, 100, 220, '#ffd27a', .6);
    X.restore();
  }

  // ---------- 10. croc, levinho, some do pote (ZI) ----------
  function feather(x, y, s, rot) {
    X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
    surf(() => { X.moveTo(0, -120); X.bezierCurveTo(50, -80, 46, 40, 6, 110); X.lineTo(-6, 110); X.bezierCurveTo(-46, 40, -50, -80, 0, -120); X.closePath(); }, -50, -120, 100, 230, ['#ffffff', '#f4f8fb', '#c8d4de'], { hatch: false, specA: .6, lw: .8 });
    line([0, -110, 0, 140], 4, '#c8b89a'); for (let k = 0; k < 8; k++) { const yy = -90 + k * 24; line([0, yy, 34 - k * 2, yy - 18], 2, 'rgba(150,160,170,.6)'); line([0, yy, -34 + k * 2, yy - 18], 2, 'rgba(150,160,170,.6)'); }
    X.restore();
  }
  function cookieHalf(x, y, r, rot, side, gold) {
    X.save(); X.translate(x, y); X.rotate(rot);
    X.beginPath(); const N = 9; X.moveTo(side * 4, -r - 30); for (let k = 0; k <= N; k++) X.lineTo(side * (4 + (k % 2 ? 16 : -10)), -r + 2 * r * k / N); X.lineTo(side * 4, r + 30); X.lineTo(side * (r + 40), r + 30); X.lineTo(side * (r + 40), -r - 30); X.closePath(); X.clip();
    cookie(0, 0, r, { gold, seed: 4, shadow: false });
    X.restore();
  }
  function bigJar(t, x, base, n, shake) {
    const w = 230, h = 360, y = base - h;
    X.save(); X.translate(x + Math.sin(t * 60) * 6 * shake, 0);
    shadow(0, base, 170, 18, .4);
    surf(rr(-w / 2, y, w, h, 40), -w / 2, y, w, h, GLASSP, { hatch: false, specA: .5, lw: 1, alpha: .55 });
    X.save(); X.beginPath(); X.roundRect(-w / 2 + 8, y + 8, w - 16, h - 16, 34); X.clip();
    for (let k = 0; k < 9; k++) { const v = n[k]; if (v <= 0) continue; const cx = -54 + (k % 3) * 54 + (Math.floor(k / 3) % 2) * 14, cy = base - 50 - Math.floor(k / 3) * 95; X.save(); X.translate(cx, cy); X.scale(v, v); X.rotate((k % 2 ? .3 : -.3)); cookie(0, 0, 50, { sy: .5, gold: .9, seed: k, th: 13, shadow: false }); X.restore(); }
    // farelinhos no fundo
    for (let k = 0; k < 10; k++) { X.fillStyle = '#e8b464'; X.beginPath(); X.arc(-90 + rnd(k) * 180, base - 18 - rnd(k * 3) * 8, 3 + rnd(k * 7) * 3, 0, TAU); X.fill(); }
    X.restore();
    X.lineWidth = LW; X.strokeStyle = INK; X.beginPath(); X.roundRect(-w / 2, y, w, h, 40); X.stroke();
    X.save(); X.globalAlpha = .7; line([-w / 2 + 26, y + 50, -w / 2 + 26, base - 60], 10, '#ffffff'); line([-w / 2 + 50, y + 40, -w / 2 + 50, y + 120], 5, '#ffffff'); X.restore();
    // tampa de cortiça com laço
    const lj = -60 * bump(t, T.pote - .03, .35);
    surf(rr(-w / 2 + 20, y - 46 + lj, w - 40, 56, 14), -w / 2 + 20, y - 46 + lj, w - 40, 56, ['#e8c08a', '#b98a54', '#7a5228'], { hatch: false, specA: .4 });
    for (let k = 0; k < 30; k++) { X.fillStyle = 'rgba(90,50,20,.45)'; X.beginPath(); X.arc(-w / 2 + 30 + rnd(k) * (w - 60), y - 40 + lj + rnd(k * 3) * 44, 2, 0, TAU); X.fill(); }
    line([-w / 2 + 6, y + 18, w / 2 - 6, y + 18], 10, RED);
    X.restore();
  }
  function crunchScene(t) {
    if (t < 26.8 || t > 30.3 || !vis(ZI - 100, 300, ZI + 1180, 1900)) return;
    X.save(); X.translate(ZI, 0);
    windowW(90, 410, 250, 170, t + 13);
    // grade de esfriar com biscoitos
    surf(rr(90, 1050, 480, 12, 6), 90, 1050, 480, 12, STEEL, { hatch: false, spec: false, lw: .7 }); for (let k = 0; k < 10; k++) line([110 + k * 48, 1050, 100 + k * 48, 1100], 4, '#9aa2aa');
    [170, 290, 410, 520].forEach((x, k) => cookie(x, 1030, 54, { sy: .45, gold: .9, seed: k + 3, th: 12 }));
    // biscoito herói: quebra em 'crocante'
    const cr = T.crocante, br = E.o(p(t, cr - .02, .3)), lv = p(t, T.levinho - .05, 1.6);
    const hx0 = 400, hy0 = 700 + Math.sin(t * 2.3) * 8;
    if (t < cr - .02) { const pre = bump(t, cr - .2, .18); cookie(hx0, hy0, 190, { gold: .95, seed: 4, th: 18, shine: .6 }); if (pre > 0) { line([hx0 - 10, hy0 - 190, hx0 + 6, hy0 - 60], 5, INK, pre); } }
    else {
      // metade esquerda assenta, metade direita flutua leve como pena
      cookieHalf(hx0 - 50 * br, hy0 + 30 * br + 140 * E.io(p(t, T.levinho, .8)), 190, -.22 * br, -1, .95);
      const fx = hx0 + 60 * br + 120 * lv + Math.sin(lv * 7) * 50 * lv, fy = hy0 - 20 * br - 110 * E.o(lv), gone = 1 - E.i(p(t, T.some - .15, .25)), fr = .22 * br + Math.sin(lv * 7) * .25 * lv;
      if (gone > 0) { X.save(); X.globalAlpha = gone; cookieHalf(fx, fy, 190 * (1 - .25 * lv) * gone, fr, 1, .95); X.restore(); }
      if (lv > 0 && gone > 0) { X.save(); X.globalAlpha = gone; feather(fx + 230, fy - 40 + Math.sin(t * 3) * 20, .9 * E.back(cl(lv * 3)), .5 + Math.sin(t * 2.4) * .3); for (let k = 0; k < 3; k++) { const u = (t * .9 + k / 3) % 1; X.save(); X.globalAlpha = .6 * Math.sin(u * Math.PI) * cl(lv * 4); X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.lineCap = 'round'; X.beginPath(); X.arc(fx - 140 + k * 30, fy + 120 + u * 40, 30, -.4, 1.4); X.stroke(); X.restore(); } X.restore(); }
      { const u = p(t, T.some - .1, .4); if (u > 0 && u < 1) for (let j = 0; j < 6; j++) { const an = j / 6 * TAU; X.save(); X.globalAlpha = (1 - u) * .9; X.fillStyle = '#ffffff'; X.beginPath(); X.arc(fx + Math.cos(an) * 90 * E.o(u), fy + Math.sin(an) * 70 * E.o(u), 30 * (1 - u) + 10, 0, TAU); X.fill(); X.restore(); } }
    }
    // farelos voando no CROC
    for (let k = 0; k < 22; k++) { const u = p(t, cr, .9); if (u <= 0 || u >= 1) break; const an = rnd(k * 2.7) * TAU, sp = 200 + rnd(k * 5.1) * 260, x = hx0 + Math.cos(an) * sp * u, y = hy0 + Math.sin(an) * sp * u * .7 + 500 * u * u, r = 5 + rnd(k) * 8; surf(ell(x, y, r, r * .8), x - r, y - r, 2 * r, 1.6 * r, k % 3 ? ['#fff3d2', '#f2d496', '#c99848'] : ['#f6c77a', '#d99a46', '#9a6020'], { hatch: false, rim: false, lw: .45, alpha: 1 - E.i(u) }); }
    // CROC!
    const cs = E.back(p(t, cr - .02, .25)) * (1 - E.i(p(t, T.levinho - .2, .2)));
    if (cs > 0) starBurst(720, 560, cs, -.12 + Math.sin(t * 30) * .03 * (1 - p(t, cr, .4)), '#fff3c4', 'CROC!', '#d9822a');
    // pote de vidro que esvazia rapidinho em 'some do pote'
    const n = []; for (let k = 0; k < 9; k++) { const tk = T.some + (8 - k) * .045; n.push(1 - E.i(p(t, tk, .1))); }
    bigJar(t, 760, 1100, n, bump(t, T.pote - .03, .35));
    for (let k = 0; k < 9; k++) { const tk = T.some + (8 - k) * .045, u = p(t, tk + .05, .45); if (u <= 0 || u >= 1) continue; const cx = 760 - 54 + (k % 3) * 54, cy = 1050 - Math.floor(k / 3) * 95; for (let j = 0; j < 5; j++) { const an = j / 5 * TAU + k; X.save(); X.globalAlpha = (1 - u) * .9; X.fillStyle = '#ffffff'; X.beginPath(); X.arc(cx + Math.cos(an) * 50 * E.o(u), cy + Math.sin(an) * 30 * E.o(u) - 30 * u, 22 * (1 - u) + 8, 0, TAU); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(30,22,18,.4)'; X.stroke(); X.restore(); } }
    ring(t, 760, 900, T.pote, 100, 300, '#ffffff', .6);
    X.restore();
  }

  // ---------- 11. CTA vermelho (ZJ) ----------
  function ctaWall(x0, y0, x1, y1, t) {
    if (x1 <= x0) return;
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#f2584f'); g.addColorStop(.55, RED); g.addColorStop(1, '#a91d1a');
    X.fillStyle = g; X.fillRect(x0, y0, x1 - x0, y1 - y0);
    X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip();
    // estampa de biscoitinhos (contorno) que sobe devagar
    X.strokeStyle = 'rgba(255,230,220,.13)'; X.lineWidth = 6; X.fillStyle = 'rgba(255,230,220,.13)';
    for (let r = -2; r < 18; r++) for (let c = -2; c < 10; c++) { const cx = ZJ + c * 150 + (r % 2) * 75, cy = r * 130 - (t * 14) % 130; if (cx < x0 - 80 || cx > x1 + 80) continue; X.beginPath(); X.arc(cx, cy, 34, 0, TAU); X.stroke(); X.beginPath(); X.arc(cx - 10, cy - 6, 4, 0, TAU); X.arc(cx + 9, cy + 8, 4, 0, TAU); X.fill(); }
    glow(ZJ + 540, 760, 760, '255,215,190', .2 + .05 * Math.sin(t * 1.5));
    X.restore();
  }
  function phone(t) {
    X.save(); X.translate(720, 990); X.scale(.78, .78); X.rotate(-.06 + Math.sin(t * 1.4) * .012);
    shadow(10, 300, 190, 18, .5);
    surf(rr(-180, -290, 360, 640, 52), -180, -290, 360, 640, ['#6a6e76', '#33363c', '#141518'], { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(-160, -270, 320, 600, 38); X.clip();
    X.fillStyle = '#efe6da'; X.fillRect(-160, -270, 320, 600);
    for (let k = 0; k < 40; k++) { X.fillStyle = 'rgba(180,160,130,.18)'; X.beginPath(); X.arc(-160 + rnd(k) * 320, -260 + rnd(k * 3) * 600, 6, 0, TAU); X.fill(); }
    const hg = X.createLinearGradient(0, -270, 0, -170); hg.addColorStop(0, '#2fbf6a'); hg.addColorStop(1, '#178a46'); X.fillStyle = hg; X.fillRect(-160, -270, 320, 100);
    surf(ell(-106, -218, 30, 30), -136, -248, 60, 60, ['#ffffff', '#f2f2f2', '#c8c8c8'], { hatch: false, lw: .6 }); txt('🍪', -106, -218, 30);
    txt('Grupo de Receitas', -64, -232, 24, { align: 'left', fill: '#ffffff', maxW: 210 }); txt('4.108 membros', -64, -200, 17, { align: 'left', fill: 'rgba(255,255,255,.85)', w: 600, maxW: 200 });
    const B = [[T.grupo, -1, 'Receita nova! 🍪', -126], [T.receitas, -1, 'Biscoito amanteigado', -58], [T.whats - .1, 1, 'Quero!!', 10], [T.link, 1, 'Entrei! 🙌', 78]];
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
    X.save(); X.globalAlpha = .25; X.strokeStyle = '#ffffff'; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-130, 280); X.lineTo(110, -250); X.stroke(); X.restore();
    X.restore();
  }
  function chatBubble(t, x, y) {   // balão de conversa verde genérico (sem logo)
    const a = E.back(p(t, T.grupo - .05, .45)); if (a <= 0) return;
    X.save(); X.translate(x, y + Math.sin(t * 2) * 8); X.rotate(-.05 + Math.sin(t * 2.2) * .03); X.scale(a, a);
    const pth = () => { X.roundRect(-170, -100, 340, 170, 46); X.moveTo(90, 66); X.lineTo(160, 120); X.lineTo(40, 70); };
    X.fillStyle = 'rgba(60,8,8,.35)'; X.save(); X.translate(8, 12); X.beginPath(); pth(); X.fill(); X.restore();
    surf(pth, -170, -100, 340, 220, GREEN, { hatch: false, specA: .6, lw: 1.1 });
    txt('Receita nova!', 0, -48, 40, { fill: '#ffffff', sw: 6, stroke: '#137043', maxW: 290 });
    [-34, 0, 34].forEach((dx, k) => { surf(ell(dx, 14 - 8 * Math.max(0, Math.sin(t * 8 - k)), 12, 12), dx - 12, 2, 24, 24, ['#ffffff', '#f4fff6', '#cfe9d6'], { hatch: false, rim: false, spec: false, lw: .5 }); });
    const nb = E.back(p(t, T.receitas, .3)); if (nb > 0) { X.save(); X.translate(160, -96); X.scale(nb, nb); surf(ell(0, 0, 30, 30), -30, -30, 60, 60, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: .8 }); txt('+1', 0, 2, 26, { fill: RED }); X.restore(); }
    X.restore();
  }
  function arrowR(x, y, s, rot) { if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); surf(poly([-50, -16, 10, -16, 10, -40, 56, 0, 10, 40, 10, 16, -50, 16]), -50, -40, 106, 80, ['#ffffff', '#fff3f0', '#e8c9c4'], { hatch: false, lw: 1.1 }); X.restore(); }
  function tapeCard(x, y, w, h, rot, drawText) {
    X.save(); X.translate(x + w / 2, y + h / 2); X.rotate(rot); X.translate(-x - w / 2, -y - h / 2);
    X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(x + 12, y + 14, w, h, 22); X.fill();
    surf(rr(x, y, w, h, 22), x, y, w, h, CREAM, { specA: .35 });
    X.save(); X.beginPath(); X.roundRect(x, y, w, h, 22); X.clip(); X.setLineDash([14, 10]); X.strokeStyle = 'rgba(229,57,53,.35)'; X.lineWidth = 3; X.strokeRect(x + 16, y + 16, w - 32, h - 32); X.restore();
    [[x + 40, -.4], [x + w - 40, .4]].forEach(([tx, r]) => { X.save(); X.translate(tx, y + 6); X.rotate(r); X.globalAlpha = .85; surf(rr(-56, -16, 112, 32, 3), -56, -16, 112, 32, ['#e8f4ff', '#bcdcf2', '#7faed6'], { hatch: false, spec: false, rim: false, lw: .45 }); X.restore(); });
    drawText();
    X.restore();
  }
  function ctaCounter(t) {
    const y = 1380;
    const g = X.createLinearGradient(0, y, 0, y + 80); g.addColorStop(0, '#e4bd84'); g.addColorStop(1, '#f6d9a6'); X.fillStyle = g; X.fillRect(-60, y, 1200, 80);
    X.strokeStyle = 'rgba(150,96,40,.28)'; X.lineWidth = 2; for (let k = 0; k < 3; k++) { X.beginPath(); for (let x = -60; x <= 1140; x += 40) X.lineTo(x, y + 18 + k * 22 + Math.sin(x * .011 + k * 1.7) * 5); X.stroke(); }
    line([-60, y, 1140, y], LW, INK);
    surf(rr(-60, y + 80, 1200, 46, 0), -60, y + 80, 1200, 46, HONEY, { hatch: false, spec: false, line: false }); line([-60, y + 80, 1140, y + 80], LW, INK); line([-60, y + 126, 1140, y + 126], LW, INK);
    for (let x = 0; x < 1080; x += 270) { surf(rr(x + 12, y + 140, 246, 500, 12), x + 12, y + 140, 246, 500, BLUE, { spec: false }); surf(ell(x + 135, y + 200, 14, 14), x + 121, y + 186, 28, 28, BRASS, { hatch: false, lw: .6, specA: 1 }); }
    // assadeira de biscoitos dourados e rolo
    shadow(330, y + 70, 260, 16, .45);
    surf(poly([130, y + 10, 530, y + 10, 550, y + 70, 110, y + 70]), 110, y + 10, 440, 60, STEEL, { hatch: false, specA: .5 });
    for (let k = 0; k < 5; k++) { const s = 1 + .1 * bump(t, T.entra + .1 + k * .06, .35); X.save(); X.translate(180 + k * 85, y + 30); X.scale(s, s); cookie(0, 0, 38, { sy: .45, gold: .9, seed: k, th: 9 }); X.restore(); }
    X.save(); X.translate(800, y + 40); X.rotate(-.05); surf(rr(-150, -20, 300, 40, 20), -150, -20, 300, 40, MAPLE, { specA: .6 }); [-1, 1].forEach(d => surf(rr(d * 180 - 30, -11, 60, 22, 11), d * 180 - 30, -11, 60, 22, HONEY, { hatch: false, lw: .8 })); X.restore();
    for (let k = 0; k < 20; k++) { X.fillStyle = 'rgba(255,255,255,.6)'; X.beginPath(); X.ellipse(600 + rnd(k) * 400, y + 60 + rnd(k * 3) * 14, 6, 2, 0, 0, TAU); X.fill(); }
  }
  function pegboard(t) {
    const a0 = T.produtos, x0 = 120, x1 = 960, y0 = 640, y1 = 1090;
    const pa = E.io(p(t, T.e - .12, .3));
    X.save(); X.translate(1150 * (1 - pa), 0);
    shadow(540, y1 + 10, 440, 14, .35);
    surf(rr(x0, y0, x1 - x0, y1 - y0, 20), x0, y0, x1 - x0, y1 - y0, MAPLE, { specA: .25 });
    for (let r = 0; r < 9; r++) for (let c = 0; c < 17; c++) { X.fillStyle = 'rgba(80,46,16,.45)'; X.beginPath(); X.arc(x0 + 30 + c * 48, y0 + 28 + r * 48, 4, 0, TAU); X.fill(); }
    X.restore();
    const pop = (x, y, t0, draw) => { const s = E.back(p(t, t0 - .03, .45)); if (s <= 0) return; const wob = .25 * Math.exp(-(t - t0) * 3) * Math.sin((t - t0) * 9); X.save(); X.translate(x + 1150 * (1 - pa), y); X.scale(s, s); X.rotate(wob * .4 + Math.sin(t * 1.5 + x) * .01); draw(); X.restore(); };
    // rolo de massa
    pop(540, 710, T.e + .02, () => { [-200, 200].forEach(d => surf(rr(d - 8, -30, 16, 30, 6), d - 8, -30, 16, 30, STEEL, { hatch: false, spec: false, lw: .6 })); surf(rr(-230, -2, 460, 54, 27), -230, -2, 460, 54, MAPLE, { specA: .6 }); [-1, 1].forEach(d => surf(rr(d * 270 - 36, 12, 72, 26, 13), d * 270 - 36, 12, 72, 26, HONEY, { hatch: false, lw: .8 })); });
    // cortadores: coração, estrela, flor
    const cutter = (pth) => { X.lineWidth = 14 + LW * 2; X.strokeStyle = INK; X.lineJoin = 'round'; X.beginPath(); pth(); X.stroke(); X.lineWidth = 14; const g = X.createLinearGradient(-60, -60, 60, 60); g.addColorStop(0, '#ffffff'); g.addColorStop(.5, '#c3cad2'); g.addColorStop(1, '#6f7882'); X.strokeStyle = g; X.stroke(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.9)'; X.beginPath(); pth(); X.stroke(); };
    pop(230, 870, T.e + .1, () => { line([0, -70, 0, -46], 4, INK); cutter(() => { X.moveTo(0, 50); X.bezierCurveTo(-80, -6, -50, -70, 0, -32); X.bezierCurveTo(50, -70, 80, -6, 0, 50); X.closePath(); }); });
    pop(380, 870, T.e + .17, () => { line([0, -76, 0, -54], 4, INK); cutter(() => { for (let i = 0; i <= 10; i++) { const an = -Math.PI / 2 + i / 10 * TAU, r = i % 2 ? 26 : 56; i ? X.lineTo(Math.cos(an) * r, Math.sin(an) * r) : X.moveTo(Math.cos(an) * r, Math.sin(an) * r); } X.closePath(); }); });
    pop(530, 870, T.e + .24, () => { line([0, -74, 0, -52], 4, INK); cutter(() => { for (let i = 0; i <= 60; i++) { const an = i / 60 * TAU, r = 44 + 9 * Math.cos(an * 6); i ? X.lineTo(Math.cos(an) * r, Math.sin(an) * r) : X.moveTo(Math.cos(an) * r, Math.sin(an) * r); } X.closePath(); }); });
    // assadeira pendurada
    pop(790, 900, a0 + .05, () => { line([0, -150, 0, -120], 4, INK); X.rotate(.04); surf(rr(-120, -126, 240, 250, 18), -120, -126, 240, 250, STEEL, { specA: .5 }); surf(rr(-100, -106, 200, 210, 12), -100, -106, 200, 210, ['#e9eef2', '#b8c0c8', '#7a848e'], { hatch: false, spec: false, rim: false, lw: .6 }); X.save(); X.globalAlpha = .5; line([-80, 80, 60, -90], 12, '#ffffff'); X.restore(); });
    // prateleirinha com tigela
    pop(360, 1060, T.cozinha, () => { surf(rr(-210, 0, 420, 16, 6), -210, 0, 420, 16, HONEY, { hatch: false, spec: false, lw: .8 }); X.save(); X.scale(.38, .38); bowl(0, -190, 230, 60, 180, () => { surf(ell(0, -180, 150, 34), -150, -214, 300, 68, DOUGH, { hatch: false, rim: false, lw: .8 }); }); X.restore(); X.save(); X.translate(170, -40); vanillaBottle(0, 40, .55); X.restore(); });
    for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; sparkle(170 + k * 150, 760 + (k % 2) * 200 - 50 * u, .55 * Math.sin(u * Math.PI) * p(t, a0, .4)); }
  }
  function ctaF(t) {
    if (!vis(ZJ - 60, 300, ZJ + 1200, 1920)) return;
    X.save(); X.translate(ZJ, 0);
    ctaCounter(t);
    const sw = E.io(p(t, T.e - .12, .3));
    // parte 1: card + balão + celular + link na bio
    if (sw < 1) {
      const fy = 1 - E.i(p(t, T.e - .12, .16));   // card vira (flip vertical) para o card 2
      const a = E.back(p(t, T.entra - .02, .45));
      if (fy > 0 && a > 0) { X.save(); X.translate(540, 470); X.scale(a, a * fy); X.translate(-540, -470);
        tapeCard(90, 345, 900, 250, -.02 + Math.sin(t * 1.2) * .005, () => {
          txt('Entra no grupo de receitas', 540, 420, 56, { maxW: 820 });
          const u = E.o(p(t, T.whats - .05, .25)), b = 1 + .08 * bump(t, T.whats - .02, .3);
          X.save(); X.translate(540, 515); X.scale(b, b); X.globalAlpha *= .3 + .7 * u; txt('no WhatsApp', 0, 0, 84, { fill: mix('#9a8a80', RED, u), maxW: 820 }); X.restore();
        });
        X.restore(); }
      X.save(); X.translate(-1150 * sw, 0);
      chatBubble(t, 280, 900);
      { const ps = E.back(p(t, T.entra + .1, .45)); if (ps > 0) { X.save(); X.translate(720, 990); X.scale(ps, ps); X.rotate(.25 * (1 - E.o(p(t, T.entra + .1, .45)))); X.translate(-720, -990); phone(t); X.restore(); } }
      const pa = E.back(p(t, T.link - .04, .35)), pul = 1 + .08 * bump(t, T.bio, .3);
      if (pa > 0) pill(290, 1130, '👉 link na bio', 42, REDP, '#ffffff', pa * pul, -.03);
      const ar = E.back(p(t, T.bio - .04, .35)); arrowR(560 + 10 * Math.abs(Math.sin(t * 6)), 1130, ar * .6, Math.PI);
      if (t > T.bio) ring(t, 290, 1130, T.bio, 60, 190, '#ffffff', .5);
      X.restore();
    }
    // parte 2: produtos de cozinha
    if (sw > 0) {
      const fy = E.o(p(t, T.e + .04, .16));
      if (fy > 0) { X.save(); X.translate(540, 470); X.scale(1 + .05 * bump(t, T.produtos, .3), fy); X.translate(-540, -470);
        tapeCard(90, 345, 900, 250, .015, () => {
          txt('Produtos de cozinha', 540, 420, 62, { maxW: 820 });
          const l2 = E.o(p(t, T.cozinha - .05, .3)); if (l2 > 0) { X.save(); X.globalAlpha *= l2; X.font = FONT(50); const w1 = X.measureText('que eu uso ').width, w2 = X.measureText('→ link na bio').width, x0 = 540 - (w1 + w2) / 2; txt('que eu uso ', x0, 515, 50, { align: 'left' }); txt('→ link na bio', x0 + w1, 515, 50, { align: 'left', fill: RED }); X.restore(); }
        });
        X.restore(); }
      pegboard(t);
      const nm = E.back(p(t, T.que2 - .2, .35));
      if (nm > 0) {
        X.save(); X.translate(540, 1180); X.scale(nm, nm);
        X.fillStyle = 'rgba(60,8,8,.35)'; X.beginPath(); X.roundRect(-382, -50, 780, 108, 28); X.fill();
        surf(rr(-390, -58, 780, 108, 28), -390, -58, 780, 108, ['#ffffff', '#fffaf0', '#efe2c8'], { hatch: false, specA: .4 });
        const s = '@receitandoia', n = Math.floor(s.length * p(t, T.que2, Math.max(.3, T.bio2 - T.que2 - .1))), sh = s.slice(0, n);
        X.font = FONT(66); X.textAlign = 'left'; X.textBaseline = 'middle';
        const full = X.measureText(s).width, w = X.measureText(sh).width, x0 = -full / 2;
        X.fillStyle = INK; X.fillText(sh, x0, -6);
        if (Math.floor(t * 2.4) % 2 === 0 || n < s.length) { X.fillStyle = RED; X.fillRect(x0 + w + 6, -38, 8, 64); }
        const ul = E.o(p(t, T.bio2 - .05, .4)); if (ul > 0) line([x0, 34, x0 + full * ul, 34], 9, RED);
        X.restore();
        if (t > T.bio2) for (let k = 0; k < 6; k++) { const u = (t - T.bio2) * 1.4 + k / 6; sparkle(540 + Math.cos(k * 1.05 + t) * 430, 1180 + Math.sin(k * 1.05 + t) * 80, .55 * (.6 + .4 * Math.sin(u * 5))); }
      }
    }
    X.restore();
  }

  // ---------- textos de tela (sempre abaixo de y 320) ----------
  function hookText(t) {
    const out = p(t, 1.7, .19);
    if (out >= 1) return;
    const L = [['PARA DE COMPRAR', 372, 84, '#ffffff'], ['BISCOITO DE', 474, 84, '#ffffff'], ['PACOTE!', 606, 150, RED]];
    L.forEach(([s, y, sz, col], k) => {
      let sc = (1 + .04 * (1 - E.o(p(t, 0, .35)))) * (1 - .2 * out), shv = 0;
      if (k === 1) sc *= 1 + .1 * bump(t, T.biscoito - .03, .3);
      if (k === 2) { sc *= 1 + .2 * bump(t, T.pacote - .03, .26); if (t > T.pacote - .03 && t < T.pacote + .5) shv = Math.sin(t * 90) * 9 * (1 - p(t, T.pacote, .5)); }
      bigText(s, 540 + shv, y, sz, col, sc, 1 - out, { inner: k === 2 ? ['#ffffff', 10] : null, rot: k === 2 ? -.04 + Math.sin(t * 3) * .01 : -.015, maxW: k === 2 ? 700 : 900 });
    });
  }
  function labelsText(t) {
    // DERRETE NA BOCA
    { const a = p(t, T.derrete - .03, .3), o = p(t, T.voce - .1, .25); if (a > 0 && o < 1) bigText('DERRETE NA BOCA', 540, 400, 86, '#fff4d6', lerp(1.25, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#d98a2a', 8], maxW: 920, rot: -.02 }); }
    // O QUE TEM EM CASA
    { const a = p(t, T.que - .05, .3), o = p(t, T.tigela - .45, .25); if (a > 0 && o < 1) bigText('O QUE TEM EM CASA', 540, 395, 80, '#ffffff', lerp(1.25, 1, E.o(a)) * (1 - .15 * o) * (1 + .06 * bump(t, T.casa - .03, .3)), cl(a * 3) * (1 - o), { inner: ['#5b92bd', 8], maxW: 920, rot: -.02 }); }
    // AOS POUCOS
    { const a = p(t, T.poucos - .04, .3), o = p(t, T.massa - .3, .25); if (a > 0 && o < 1) bigText('AOS POUCOS', 540, 395, 96, '#ffffff', lerp(1.25, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#cfa267', 8], maxW: 900, rot: -.02 }); }
    // NÃO GRUDA
    { const a = p(t, T.maos - .05, .3), o = p(t, T.nao - .2, .15); if (a > 0 && o < 1) bigText('NÃO GRUDA!', 540, 395, 96, '#ffffff', lerp(1.25, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#2fae6a', 8], maxW: 900, rot: -.02 }); }
    // NÃO SOVA!
    { const a = p(t, T.sova - .05, .2), o = p(t, T.sova + .28, .18); if (a > 0 && o < 1) { const shv = t < T.sova + .5 ? Math.sin(t * 85) * 9 * (1 - p(t, T.sova, .5)) : 0; bigText('NÃO SOVA!', 540 + shv, 410, 150, RED, lerp(1.4, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#ffffff', 10], rot: -.05, maxW: 860 }); } }
    // ENROLA
    { const a = p(t, T.enrola - .03, .3), o = p(t, T.geladeira - .35, .2); if (a > 0 && o < 1) bigText('ENROLA', 540, 400, 104, '#fff4d6', lerp(1.25, 1, E.o(a)) * (1 - .15 * o), cl(a * 3) * (1 - o), { inner: ['#cfa267', 8], rot: -.03 }); }
    // CORTA AS RODELAS
    { const a = p(t, T.corta - .04, .25), o = p(t, T.forno - .15, .2); if (a > 0 && o < 1) bigText('RODELAS', 540, 400, 104, '#ffffff', lerp(1.25, 1, E.o(a)) * (1 - .15 * o) * (1 + .08 * bump(t, T.rodelas - .03, .25)), cl(a * 3) * (1 - o), { inner: ['#5b92bd', 8], rot: -.03 }); }
    // SÓ A BORDA!
    { const a = p(t, T.borda - .05, .25), o = p(t, T.fica - .2, .2); if (a > 0 && o < 1) bigText('SÓ A BORDA!', 540, 400, 112, '#ffcf5a', lerp(1.3, 1, E.o(a)) * (1 - .15 * o) * (1 + .07 * bump(t, T.dourar - .03, .3)), cl(a * 3) * (1 - o), { inner: ['#8a4a0a', 8], rot: -.03, maxW: 900 }); }
    // SOME DO POTE!
    { const a = p(t, T.some - .05, .25), o = p(t, T.entra - .3, .25); if (a > 0 && o < 1) bigText('SOME DO POTE!', 540, 400, 104, '#ffffff', lerp(1.3, 1, E.o(a)) * (1 - .15 * o) * (1 + .1 * bump(t, T.pote - .03, .3)), cl(a * 3) * (1 - o), { inner: [RED, 8], rot: -.03, maxW: 900 }); }
  }

  return {
    init(raiz, ctx) {
      const cv = add(raiz, '<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>');
      X = cv.getContext('2d');
      DUR = ctx.b - ctx.a;
      const R = i => Math.max(0, ctx.rel(i));
      Object.assign(T, {
        para: R(0), biscoito: R(3), pacote: R(5), amant: R(7), derrete: R(8), boca: R(10), voce: R(12), que: R(16), tem: R(17), casa: R(19),
        tigela: R(21), duzentos: R(22), gramas: R(23), manteiga: R(25), temp: R(27), amb: R(28), meia: R(29), xicara: R(30), acucar: R(32),
        uma: R(33), gema: R(34), colher: R(37), essencia: R(39), baunilha: R(41), mistura: R(42), bem: R(43), colocando: R(45), duas: R(46),
        xicaras: R(47), meia2: R(49), farinha: R(51), trigo: R(53), poucos: R(55), massa: R(58), desgrudar: R(59), maos: R(61), nao: R(62), sova: R(63),
        enrola: R(64), leva: R(65), geladeira: R(67), vinte: R(69), minutos: R(70), corta: R(72), rodelas: R(74), forno: R(75), c180: R(77), graus: R(78),
        quinze: R(81), minutos2: R(82), borda: R(86), dourar: R(87), fica: R(88), crocante: R(89), levinho: R(90), some: R(92), pote: R(94),
        entra: R(95), grupo: R(97), receitas: R(99), whats: R(101), link: R(103), bio: R(106), e: R(107), produtos: R(109), cozinha: R(111), que2: R(112), bio2: R(118)
      });
      // câmera: [início, fim, cx, cy, zoom]
      KEYS.push(
        [0, .01, ZA + 540, 905, 1.1],
        [.01, 1.45, ZA + 540, 900, 1.15],
        [1.45, 1.89, ZA + 560, 960, 1.0],
        [1.89, 1.9, ZB + 540, 860, 1.4],
        [1.9, 2.3, ZB + 540, 870, 1.3],
        [2.3, T.voce - .1, ZB + 540, 900, 1.04],
        [T.voce - .1, T.que - .2, ZC + 540, 850, .98],
        [T.que - .2, T.tigela - .35, ZC + 540, 845, 1.04],
        [T.tigela - .35, T.tigela + .05, ZD + 540, 880, 1.0],
        [T.tigela + .05, T.bem + .1, ZD + 540, 880, 1.04],
        [T.bem + .1, T.colocando + .1, ZD + 520, 860, 1.12],
        [T.colocando + .1, T.massa - .3, ZD + 520, 855, 1.16],
        [T.massa - .3, T.massa, ZE + 540, 870, 1.12],
        [T.massa, T.nao - .1, ZE + 540, 875, 1.18],
        [T.nao - .1, T.sova + .05, ZE + 540, 885, 1.28],
        [T.sova + .3, T.enrola + .2, ZE + 540, 900, 1.1],
        [T.enrola + .2, T.geladeira - .2, ZE + 540, 905, 1.14],
        [T.geladeira - .2, T.geladeira + .2, ZF + 540, 900, .98],
        [T.geladeira + .2, T.corta - .28, ZF + 540, 885, 1.04],
        [T.corta - .28, T.corta - .02, ZG + 520, 900, 1.08],
        [T.corta - .02, T.forno - .08, ZG + 520, 905, 1.13],
        [T.forno - .08, T.forno + .25, ZH + 540, 880, .97],
        [T.forno + .25, T.borda - .3, ZH + 540, 870, 1.03],
        [T.borda - .3, T.borda + .05, ZH + 540, 1058, 2.05],
        [T.borda + .05, T.fica - .12, ZH + 540, 1060, 2.15],
        [T.fica - .12, T.crocante + .05, ZI + 500, 820, 1.12],
        [T.crocante + .05, T.levinho + .3, ZI + 505, 815, 1.09],
        [T.levinho + .3, T.some - .05, ZI + 540, 860, 1.02],
        [T.some - .05, T.entra - .15, ZI + 560, 865, 1.07],
        [T.entra - .15, T.entra + .2, ZJ + 540, 960, 1.0],
        [T.entra + .2, DUR, ZJ + 540, 958, 1.02]
      );
      PUN.push([T.biscoito, .03], [T.pacote, .07], [T.amant, .04], [T.derrete, .03], [T.casa, .03], [T.duzentos, .02], [T.manteiga + .3, .03], [T.acucar, .02], [T.gema + .3, .03], [T.baunilha, .02], [T.bem, .03], [T.duas, .02], [T.xicaras, .02], [T.meia2, .02], [T.desgrudar, .03], [T.sova, .08], [T.enrola, .03], [T.geladeira + .14, .03], [T.vinte, .03], [T.rodelas, .03], [T.graus, .03], [T.quinze, .03], [T.dourar, .03], [T.crocante, .07], [T.pote, .05], [T.bio, .03], [T.bio2, .03]);
      SHK.push([0, 8, .25], [T.pacote, 12, .4], [1.9, 7, .25], [T.sova, 15, .4], [T.crocante, 10, .35], [T.pote, 6, .3]);
      const S = [
        [0, 'impact', .22], [T.biscoito, 'pop', .14], [T.pacote, 'stamp', .32], [T.pacote + .02, 'error', .14], [1.45, 'snap', .16], [1.58, 'swish', .18], [1.9, 'thud', .26], [1.92, 'whoosh', .16],
        [T.amant, 'shimmer', .24], [T.derrete, 'pop2', .16], [T.derrete + .25, 'tick', .1], [T.derrete + .4, 'tick', .08], [T.boca, 'pop', .14],
        [T.voce - .1, 'whoosh', .16], [T.que, 'click', .2], [T.tem, 'pop', .14], [T.tem + .14, 'pop', .12], [T.tem + .28, 'pop', .12], [T.casa, 'ding', .2],
        [T.tigela - .35, 'whoosh', .16], [T.tigela + .1, 'pop', .16], [T.duzentos - .1, 'drop', .14], [T.duzentos + .1, 'tick', .1], [T.duzentos + .25, 'tick', .1], [T.gramas + .1, 'ding', .18],
        [T.manteiga - .05, 'swish', .16], [T.manteiga + .3, 'thud', .22], [T.temp, 'pop', .14], [T.amb, 'shimmer', .18],
        [T.meia, 'pop', .16], [T.xicara, 'pop2', .14], [T.acucar, 'shimmer', .18], [T.acucar + .1, 'swish', .1],
        [T.uma, 'pop', .14], [T.gema, 'snap', .18], [T.gema + .32, 'drop', .18], [T.colher, 'click', .16], [T.essencia, 'pop', .12], [T.essencia + .4, 'drop', .14], [T.baunilha, 'shimmer', .2],
        [T.mistura - .1, 'swish', .14], [T.mistura + .1, 'spin', .2], [T.bem, 'ding', .2],
        [T.bem + .1, 'whoosh', .12], [T.colocando, 'pop', .16], [T.duas - .05, 'pop', .18], [T.duas + .1, 'swish', .12], [T.xicaras + .1, 'pop', .16], [T.xicaras + .2, 'swish', .12], [T.meia2 - .04, 'pop', .16], [T.meia2 + .1, 'swish', .12],
        [T.farinha, 'pop2', .12], [T.trigo, 'shimmer', .14], [T.poucos, 'tick', .1], [T.poucos + .25, 'tick', .1], [T.poucos + .5, 'tick', .1],
        [T.massa - .3, 'whoosh', .16], [T.massa, 'thud', .2], [T.desgrudar, 'swish', .16], [T.desgrudar + .3, 'shimmer', .16], [T.maos, 'ding', .2],
        [T.nao - .2, 'swish', .16], [T.sova, 'stamp', .34], [T.sova + .01, 'thud', .28], [T.sova + .03, 'error', .14],
        [T.enrola, 'spin', .2], [T.enrola + .1, 'swish', .12], [T.leva, 'click', .2], [T.geladeira - .22, 'whoosh', .18], [T.geladeira + .14, 'thud', .2], [T.geladeira + .5, 'click', .2], [T.geladeira + .55, 'shimmer', .12],
        [T.vinte, 'pop', .18], [T.vinte + .15, 'tick', .12], [T.minutos + .3, 'ding', .2],
        [T.corta - .28, 'whoosh', .16], [T.rodelas, 'pop2', .12],
        [T.forno - .08, 'whoosh', .16], [T.forno, 'click', .2], [T.forno + .08, 'swish', .14], [T.forno + .55, 'thud', .2], [T.c180, 'riser', .14], [T.c180 + .15, 'tick', .1], [T.c180 + .3, 'tick', .1], [T.graus, 'ding', .2],
        [T.quinze, 'spin', .18], [T.minutos2, 'click', .18], [T.borda - .3, 'zoomin', .16], [T.borda, 'shimmer', .2], [T.dourar, 'shimmer', .22],
        [T.fica - .12, 'whoosh', .16], [T.crocante, 'shatter', .3], [T.crocante + .02, 'snap', .2], [T.levinho, 'swish', .12], [T.levinho + .3, 'whistle', .06],
        [T.some, 'pop2', .14], [T.some + .15, 'pop2', .12], [T.some + .3, 'pop2', .12], [T.pote, 'ding', .2],
        [T.entra - .15, 'whoosh', .2], [T.entra, 'pop', .2], [T.grupo - .05, 'notif', .24], [T.receitas, 'pop2', .16], [T.whats, 'click', .24],
        [T.link, 'pop', .2], [T.bio, 'ding', .24], [T.e - .12, 'whoosh', .18], [T.produtos, 'pop', .2], [T.produtos + .2, 'pop2', .14], [T.cozinha, 'pop', .18], [T.bio2, 'ding', .22]
      ];
      for (let k = 0; k < 6; k++) S.push([T.corta + k * .085, 'cut', .15]);
      for (let k = 0; k < 13; k += 2) S.push([T.que2 + k / 13 * (T.bio2 - T.que2 - .1), 'key', .08]);
      S.forEach(([tt, n, v]) => cue(Math.max(0, tt - .03), n, v * (['impact', 'stamp', 'thud', 'shatter', 'snap', 'boom'].includes(n) ? .5 : .63)));
    },
    seek(t) {
      TT = t;
      const [cx, cy, z, sx, sy] = cam(t); CZ = z; CY = cy;
      LW = 4.2 / z * Math.min(z, 1.2);
      V = { x0: cx - 560 / z, x1: cx + 560 / z, y0: cy - 980 / z, y1: cy + 980 / z };
      const W = () => X.setTransform(z, 0, 0, z, 540 - cx * z + sx, 960 - cy * z + sy);
      X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#f2d98a'; X.fillRect(0, 0, 1080, 1920);
      W();
      wall(Math.max(V.x0, ZA - 3000), V.y0, Math.min(V.x1, ZJ - 30), V.y1, t);
      ctaWall(Math.max(V.x0, ZJ - 30), V.y0, V.x1, V.y1, t);
      // tudo o mais fica abaixo da faixa da marca d'água
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(-60, 304, 1200, 1700); X.clip(); W();
      rail(ZA - 3000, ZJ - 30);
      counter(ZA - 3000, ZF + 200); counter(ZF + 880, ZH + 180); counter(ZH + 900, ZJ - 30);
      cabinets(ZA - 3000, ZF + 200, t); cabinets(ZF + 880, ZH + 180, t); cabinets(ZH + 900, ZJ - 30, t);
      if (vis(ZJ - 60, 300, ZJ + 20, 1920)) surf(rr(ZJ - 60, V.y0 - 20, 40, V.y1 - V.y0 + 40, 4), ZJ - 60, V.y0, 40, V.y1 - V.y0, MAPLE, { hatch: false, spec: false });
      hookScene(t); heroScene(t); pantryScene(t); bowlScene(t); boardScene(t); fridgeScene(t); flyingLog(t); cutScene(t); ovenScene(t); crunchScene(t); ctaF(t);
      handLabels(t);
      X.restore();
      // tela: poeirinha de farinha na luz, vinheta, textos
      X.setTransform(1, 0, 0, 1, 0, 0);
      for (let k = 0; k < 16; k++) { const u = (t * .06 + rnd(k * 9.3)) % 1, y = 1500 - u * 1140; X.fillStyle = `rgba(255,250,230,${.55 * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(80 + rnd(k * 2.7) * 920 + Math.sin(t * .8 + k) * 20, y, 2 + rnd(k) * 3, 0, TAU); X.fill(); }
      const vg = X.createRadialGradient(540, 860, 520, 540, 860, 1300); vg.addColorStop(0, 'rgba(60,30,10,0)'); vg.addColorStop(1, 'rgba(60,30,10,.32)'); X.fillStyle = vg; X.fillRect(0, 0, 1080, 1920);
      for (const tf of [T.pacote, T.sova, T.crocante]) { const fl = 1 - p(t, tf, .18); if (t > tf && fl > 0) { X.fillStyle = `rgba(255,255,255,${.25 * fl})`; X.fillRect(0, 0, 1080, 1920); } }
      X.save(); X.beginPath(); X.rect(0, 312, 1080, 1700); X.clip();
      hookText(t); labelsText(t);
      X.restore();
    }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
