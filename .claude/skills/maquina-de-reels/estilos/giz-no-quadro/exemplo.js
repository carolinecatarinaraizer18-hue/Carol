/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — exemplo do estilo Giz no Quadro (/chalkboard). Licença pessoal e intransferível. */
// Cena do kit (estilos/ANIMACAO.md): objeto { init(raiz, ctx), seek(t) } — t = segundos desde o começo da cena, tudo determinístico.
// Usar na Máquina (.trabalho/cenas.js):  window.CENA = { filme(ctx) { KIT.cena(MINHA_CENA, ctx); } };
// Ajudantes do kit: cl, lerp, p(t,a,d), E.o/o5/io/i/s/back/el, rnd(semente), add(pai,html), sv(pai,tag,attrs), pathPts(d,passo), cue(t,som,vol), fr(t).
// GIZ NO QUADRO — "Por que o céu é azul?"  (quadro verde, giz com 3 passadas, grão, poeira, revelação por traço)
window.EXEMPLO = (() => {
  const W = 1080, H = 1920, IV = '#f2eedf', YE = '#f6d873', CY = '#86d6e8', PK = '#f3a3b5';
  let S, cam, sc, sx, cap, cx2, glow1, glow2, gx1, gx2, grain;
  const ST = [], TX = [], CP = []; let sid = 0;
  const wob = (i, sd, a = 2.2) => a * Math.sin(i * .19 + sd) + a * .6 * Math.sin(i * .061 + sd * 2.3);
  const line = (pts, col, w, t0, dur, layer = 0) => { ST.push({ pts, col, w, t0, dur, id: sid++, layer }); return t0 + dur; };
  const seg = (x0, y0, x1, y1, col, w, t0, dur, sd = 1) => { const n = Math.max(3, Math.hypot(x1 - x0, y1 - y0) / 5 | 0), nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny) || 1; const pts = []; for (let i = 0; i <= n; i++) { const u = i / n, o = wob(i, sd, 1.4) * Math.sin(Math.PI * u); pts.push([lerp(x0, x1, u) + nx / L * o, lerp(y0, y1, u) + ny / L * o]); } return line(pts, col, w, t0, dur); };
  const arrow = (x0, y0, x1, y1, col, w, t0, dur, sd = 1, hl = 30) => { const e = seg(x0, y0, x1, y1, col, w, t0, dur, sd); const a = Math.atan2(y1 - y0, x1 - x0); seg(x1, y1, x1 - hl * Math.cos(a - .48), y1 - hl * Math.sin(a - .48), col, w * .9, e, .07, sd + 3); seg(x1, y1, x1 - hl * Math.cos(a + .48), y1 - hl * Math.sin(a + .48), col, w * .9, e + .06, .07, sd + 5); return e + .13; };
  const circ = (cx, cy, rx, ry, col, w, t0, dur, sd = 1, turn = 1.07, st0 = -1.9) => { const n = Math.max(24, (rx + ry) * .9 | 0), pts = []; for (let i = 0; i <= n; i++) { const a = st0 + turn * 2 * Math.PI * i / n, k = 1 + .025 * Math.sin(i * .3 + sd); pts.push([cx + rx * k * Math.cos(a) + wob(i, sd, .8), cy + ry * k * Math.sin(a) + wob(i, sd + 1, .8)]); } return line(pts, col, w, t0, dur); };
  const text = (parts, x, y, size, t0, dur, layer = 0) => TX.push({ parts, x, y, size, t0, dur, layer });
  const capt = (parts, a, b) => { if (!window.KIT) CP.push({ parts, a, b }); };   // legenda só na demonstração
  // molécula do ar
  const MOL = [[560, 985], [380, 1075], [735, 1095], [860, 960], [215, 1160], [480, 1205], [300, 955]];
  function build() {
    // 1) título escrito + sublinhado
    text([['Por que o céu é ', IV], ['azul?', CY]], 540, 318, 90, -.2, 1.5);
    seg(170, 356, 910, 364, IV, 6, 1.35, .38, 4);
    // 2) sol: círculo, raios, hachura, rótulo
    circ(250, 590, 92, 90, YE, 9, 1.6, .8, 2);
    for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + k * Math.PI / 4, r0 = 118, r1 = 160; seg(250 + r0 * Math.cos(a), 590 + r0 * Math.sin(a), 250 + r1 * Math.cos(a), 590 + r1 * Math.sin(a), YE, 7, 2.3 + k * .055, .1, 10 + k); }
    for (let k = 0; k < 7; k++) { const o = -66 + k * 22, h = Math.sqrt(Math.max(0, 80 * 80 - o * o)) * .95; seg(250 + o - h * .5, 590 + h * .86, 250 + o + h * .5, 590 - h * .86, YE, 3.5, 2.62 + k * .045, .07, 20 + k); }
    text([['sol', YE]], 250, 812, 58, 2.85, .3);
    // 3) o ar: moléculas e o rótulo
    MOL.forEach(([x, y], i) => circ(x, y, 13, 13, IV, 5, 3.2 + i * .05, .12, 40 + i, 1.1));
    text([['ar', IV]], 138, 905, 58, 3.62, .25);
    // 4) luz branca chegando e se separando
    arrow(330, 668, 543, 966, IV, 8, 3.5, .5, 50, 34);
    arrow(573, 1006, 702, 1252, PK, 7, 4.25, .5, 51, 30);
    arrow(564, 1009, 640, 1252, YE, 7, 4.4, .5, 52, 30);
    // o azul espalhando na 1ª molécula
    [[-1.0, 122], [-.2, 128], [.55, 118], [2.3, 112], [3.05, 118]].forEach(([a, L], k) => arrow(560 + 22 * Math.cos(a), 985 + 22 * Math.sin(a), 560 + L * Math.cos(a), 985 + L * Math.sin(a), CY, 6, 4.75 + k * .13, .14, 60 + k, 24));
    // 5) o azul se espalha pelo céu inteiro (3 setas por molécula, 120° entre elas)
    let tt = 6.3;
    MOL.slice(1).forEach(([x, y], i) => { const b0 = rnd(i * 7.3) * 6.28; for (let j = 0; j < 3; j++) { const a = b0 + j * 2.094, L = 72 + rnd(i * 3 + j) * 14; arrow(x + 20 * Math.cos(a), y + 20 * Math.sin(a), x + L * Math.cos(a), y + L * Math.sin(a), CY, 5, tt, .09, 80 + i * 3 + j, 19); tt += .06; } });
    // chão + pessoa olhando pro céu
    seg(90, 1262, 990, 1266, IV, 6, 6.5, .45, 90);
    for (let k = 0; k < 15; k++) seg(112 + k * 58, 1274, 92 + k * 58, 1300, IV, 3, 6.8 + k * .02, .05, 100 + k);
    circ(950, 1150, 23, 24, IV, 6, 6.9, .22, 120, 1.05);
    seg(950, 1175, 946, 1222, IV, 6, 7.1, .14, 121); seg(946, 1222, 926, 1262, IV, 6, 7.22, .1, 122); seg(946, 1222, 968, 1262, IV, 6, 7.3, .1, 123);
    seg(948, 1190, 914, 1160, IV, 6, 7.38, .1, 124); seg(948, 1190, 978, 1214, IV, 6, 7.46, .1, 125);
    seg(937, 1144, 943, 1142, IV, 5, 7.55, .05, 126);
    // hachura azul no céu (esquerda → direita), só na faixa do ar
    for (let k = 0; k < 25; k++) { const x = 118 + k * 33; seg(x - 30, 1238, x + 52, 885 + 14 * Math.sin(k * .7), CY, 2.5, 7.45 + k * .055, .08, 140 + k); }
    // o azul chegando no olho + anotação
    arrow(735, 1095, 918, 1142, CY, 6, 8.55, .32, 170, 22);
    circ(560, 985, 152, 126, IV, 5, 9.0, .55, 180, 1.05, -2.6);
    text([['azul!', CY]], 795, 846, 66, 9.42, .35);
    // legendas (giz escrito, poucas palavras)
    capt([['A luz do sol', IV]], 3.1, 4.62); capt([['tem todas as ', IV], ['cores.', YE]], 4.62, 6.3);
    capt([['O ', IV], ['azul', CY]], 6.38, 7.55); capt([['se espalha mais', IV]], 7.55, 8.85); capt([['pelo ar.', IV]], 8.85, 10.4);
    [[.02, .45], [1.38, .3], [1.63, .4], [2.32, .3], [3.22, .25], [3.53, .4], [4.28, .3], [4.78, .35], [6.32, .3], [6.52, .3], [7.47, .35], [8.57, .3], [9.03, .35]].forEach(([t, v]) => cue(t, 'giz', v));
    [[3.98, .3], [4.95, .3], [9.6, .25]].forEach(([t, v]) => cue(t, 'tick', v));
  }
  function mkGrain() {
    const g = document.createElement('canvas'); g.width = W; g.height = H; const c = g.getContext('2d');
    for (let i = 0; i < 70000; i++) { const x = rnd(i * 3.1) * W, y = rnd(i * 7.7 + 1) * H, s = rnd(i * 1.3) < .8 ? 1.4 : 2.6; c.fillStyle = `rgba(0,0,0,${.35 + rnd(i * 5.3) * .6})`; c.fillRect(x, y, s, s); }
    return g;
  }
  function board(c) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#30473a'); g.addColorStop(.55, '#2b4133'); g.addColorStop(1, '#243a2d'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // manchas de apagador (resíduo de giz)
    for (let i = 0; i < 26; i++) { const x = rnd(i * 9.1) * W, y = rnd(i * 4.7 + 2) * H, rw = 160 + rnd(i) * 360, rh = 40 + rnd(i * 2.2) * 90; const rg = c.createRadialGradient(x, y, 4, x, y, rw); rg.addColorStop(0, `rgba(235,240,230,${.035 + rnd(i * 6) * .03})`); rg.addColorStop(1, 'rgba(235,240,230,0)'); c.save(); c.translate(x, y); c.scale(1, rh / rw); c.translate(-x, -y); c.fillStyle = rg; c.beginPath(); c.arc(x, y, rw, 0, 7); c.fill(); c.restore(); }
    // arrastos horizontais do apagador
    c.globalAlpha = .05; c.strokeStyle = '#e8eee2'; for (let i = 0; i < 60; i++) { const y = rnd(i * 2.9) * H, x = rnd(i * 8.3) * W; c.lineWidth = 1 + rnd(i) * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 120 + rnd(i * 4) * 260, y + (rnd(i * 5) - .5) * 8); c.stroke(); }
    c.globalAlpha = 1;
    // textura fina do quadro
    const id = c.getImageData(0, 0, W, H), d = id.data; for (let i = 0; i < d.length; i += 4) { const n = (rnd(i * .37) - .5) * 9; d[i] += n; d[i + 1] += n; d[i + 2] += n; } c.putImageData(id, 0, 0);
    // fantasma de uma aula anterior apagada
    c.save(); c.filter = 'blur(2.5px)'; c.fillStyle = 'rgba(235,240,228,.075)'; c.font = '700 64px Kalam'; c.fillText('λ ≈ 450 nm', 120, 1560); c.fillText('E = h · f', 640, 1640); c.font = '700 48px Kalam'; c.fillText('(azul)', 160, 1622); c.restore();
    // bandeja de madeira com giz e apagador
    const ty = 1772; const wg = c.createLinearGradient(0, ty, 0, ty + 62); wg.addColorStop(0, '#8a6038'); wg.addColorStop(.35, '#a87648'); wg.addColorStop(1, '#5b3c22'); c.fillStyle = wg; c.fillRect(0, ty, W, 62);
    c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, ty - 10, W, 10); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, ty, W, 3);
    for (let i = 0; i < 40; i++) { c.strokeStyle = `rgba(60,35,15,${.15 + rnd(i) * .2})`; c.lineWidth = 1 + rnd(i * 3) * 1.5; c.beginPath(); const y = ty + 8 + rnd(i * 5) * 50; c.moveTo(0, y); c.bezierCurveTo(300, y + (rnd(i) - .5) * 8, 700, y + (rnd(i * 2) - .5) * 8, W, y + (rnd(i * 7) - .5) * 6); c.stroke(); }
    c.fillStyle = 'rgba(240,240,232,.25)'; for (let i = 0; i < 300; i++) c.fillRect(rnd(i * 1.7) * W, ty + 2 + rnd(i * 2.9) * 10, 2, 2);
    const stick = (x, y, w, col, sh) => { c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 8; c.shadowOffsetY = 4; const g = c.createLinearGradient(0, y - 9, 0, y + 9); g.addColorStop(0, col); g.addColorStop(1, sh); c.fillStyle = g; c.beginPath(); c.roundRect(x, y - 9, w, 18, 8); c.fill(); c.restore(); };
    stick(250, ty + 8, 120, '#f4f1e6', '#cfcabb'); stick(400, ty + 10, 78, '#f6dc7c', '#cdb15a'); stick(800, ty + 9, 96, '#bfe3ee', '#8fb9c6');
    c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.fillStyle = '#3a3a3e'; c.beginPath(); c.roundRect(560, ty - 40, 190, 46, 8); c.fill(); c.restore();
    const fg = c.createLinearGradient(0, ty - 4, 0, ty + 12); fg.addColorStop(0, '#d8d4c8'); fg.addColorStop(1, '#9d998e'); c.fillStyle = fg; c.beginPath(); c.roundRect(563, ty - 2, 184, 14, 5); c.fill();
    const v = c.createRadialGradient(W / 2, H * .45, H * .25, W / 2, H * .5, H * .78); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.42)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }
  function drawStroke(c, s, t, f) {
    let u = cl((t - s.t0) / s.dur); if (u <= 0) return null; u = 1 - Math.pow(1 - u, 1.5);
    const n = Math.max(2, Math.round(1 + (s.pts.length - 1) * u)); const P = s.pts;
    const passes = [[.88, s.w, .5], [.45, s.w * .55, 1.8], [.4, s.w * .48, 1.8]];
    passes.forEach(([a, w, j], pi) => {
      const sd = (f >> 1) * 13 + pi * 7 + s.id * 3, dx = (rnd(sd) - .5) * 2 * j, dy = (rnd(sd + 1) - .5) * 2 * j;
      c.globalAlpha = a; c.lineWidth = w; c.strokeStyle = s.col; c.beginPath();
      for (let i = 0; i < n; i++) { const q = P[i], jj = pi ? (rnd(sd + i * .7) - .5) * .9 : 0; i ? c.lineTo(q[0] + dx + jj, q[1] + dy + jj) : c.moveTo(q[0] + dx, q[1] + dy); }
      c.stroke();
    });
    c.globalAlpha = 1; return u < 1 ? P[n - 1] : null;
  }
  function drawText(c, tx, t, f, cx = null) {
    const u = cl((t - tx.t0) / tx.dur); if (u <= 0) return;
    c.font = `700 ${tx.size}px Kalam`; c.textBaseline = 'alphabetic';
    const ws = tx.parts.map(([s]) => c.measureText(s).width), Wt = ws.reduce((a, b) => a + b, 0); let x = tx.x - Wt / 2;
    c.save(); c.beginPath(); c.rect(x - 20, tx.y - tx.size * 1.2, (Wt + 40) * E.s(u) + 4, tx.size * 1.7); c.clip();
    tx.parts.forEach(([s, col], i) => { for (const [a, o] of [[.92, 0], [.42, 1.6], [.35, -1.4]]) { const sd = (f >> 1) * 11 + i * 5 + o * 3; c.globalAlpha = a; c.fillStyle = col; c.fillText(s, x + o + (rnd(sd) - .5) * 1.2, tx.y + (rnd(sd + 2) - .5) * 1.4); } x += ws[i]; });
    c.restore(); c.globalAlpha = 1;
  }
  function dust(c, s, t) { // pozinho de giz caindo da ponta enquanto risca
    if (t < s.t0 || t > s.t0 + s.dur + .7) return; c.fillStyle = s.col;
    for (let k = 0; k < 6; k++) { const ts = s.t0 + s.dur * (k + .5) / 6, dt = t - ts; if (dt < 0 || dt > .7) continue; const P = s.pts[Math.min(s.pts.length - 1, Math.round((s.pts.length - 1) * (k + .5) / 6))]; const vx = (rnd(s.id * 9 + k) - .5) * 60; c.globalAlpha = .7 * (1 - dt / .7); c.fillRect(P[0] + vx * dt, P[1] + 30 * dt + 420 * dt * dt, 2.6, 2.6); }
    c.globalAlpha = 1;
  }
  return {
    init(root) {
      S = root; build();
      const bc = add(S, `<canvas class="full" width="${W}" height="${H}"></canvas>`); board(bc.getContext('2d'));
      cam = add(S, '<div class="abs" style="left:0;top:0;width:1080px;height:1920px;transform-origin:540px 860px"></div>');
      sc = add(cam, `<canvas class="full" width="${W}" height="${H}"></canvas>`); sx = sc.getContext('2d');
      glow1 = add(cam, `<canvas class="full" width="${W / 2}" height="${H / 2}" style="filter:blur(5px);opacity:.3"></canvas>`); gx1 = glow1.getContext('2d');
      cap = add(S, `<canvas class="full" width="${W}" height="${H}"></canvas>`); cx2 = cap.getContext('2d');
      glow2 = add(S, `<canvas class="full" width="${W / 2}" height="${H / 2}" style="filter:blur(5px);opacity:.3"></canvas>`); gx2 = glow2.getContext('2d');
      grain = mkGrain(); return true;
    },
    seek(t) {
      const f = fr(t);
      // câmera: começa perto do título, abre pro sol, pro diagrama e aproxima no final
      const k1 = E.io(p(t, 1.3, 1.5)), k2 = E.io(p(t, 2.9, 1.6)), k3 = E.io(p(t, 6.3, 3.8));
      const z = 1.1 - .04 * k1 - .06 * k2 + .04 * k3, oy = 330 + 300 * k1 + 300 * k2 + 30 * k3;
      cam.style.transformOrigin = `540px ${oy.toFixed(1)}px`; cam.style.transform = `scale(${z.toFixed(4)})`;
      [sx, cx2].forEach(c => { c.clearRect(0, 0, W, H); c.lineCap = 'round'; c.lineJoin = 'round'; });
      ST.forEach(s => { drawStroke(sx, s, t, f); dust(sx, s, t); });
      TX.filter(x => !x.layer).forEach(x => drawText(sx, x, t, f));
      const c = CP.find(c => t >= c.a && t < c.b);
      if (c) { const u = p(t, c.a, .32), out = p(t, c.b - .12, .12); cx2.globalAlpha = 1 - out; drawText(cx2, { parts: c.parts, x: 540, y: 1398, size: 76, t0: c.a, dur: .32 }, t, f); cx2.globalAlpha = 1; }
      for (const c of [sx, cx2]) { c.globalCompositeOperation = 'destination-out'; c.globalAlpha = .5; c.drawImage(grain, (f >> 1) % 2 ? 0 : -2, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
      gx1.clearRect(0, 0, W / 2, H / 2); gx1.drawImage(sc, 0, 0, W / 2, H / 2); gx2.clearRect(0, 0, W / 2, H / 2); gx2.drawImage(cap, 0, 0, W / 2, H / 2);
    }
  };
})();
