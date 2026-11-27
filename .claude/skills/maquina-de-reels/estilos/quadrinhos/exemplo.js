/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — exemplo do estilo Quadrinhos (/comicart). Licença pessoal e intransferível. */
// Cena do kit (estilos/ANIMACAO.md): objeto { init(raiz, ctx), seek(t) } — t = segundos desde o começo da cena, tudo determinístico.
// Usar na Máquina (.trabalho/cenas.js):  window.CENA = { filme(ctx) { KIT.cena(MINHA_CENA, ctx); } };
// Ajudantes do kit: cl, lerp, p(t,a,d), E.o/o5/io/i/s/back/el, rnd(semente), add(pai,html), sv(pai,tag,attrs), pathPts(d,passo), cue(t,som,vol), fr(t).
// QUADRINHOS — ANTES: 4 horas editando… / DEPOIS: 1 frase pra IA. / PRONTO! Vídeo pronto em minutos.
window.EXEMPLO = (() => {
  const W = 1080, H = 1920, K = '#111', R = '#e5352b', B = '#1f5fbf', Y = '#ffd23f', CR = '#fff3d6', SK = '#f7c49b';
  let svg, P1, P2, P3, items = [];
  const it = (el, f) => items.push({ el, f });
  const T = (par, x, y, s, txt, o = {}) => { const e = sv(par, 'text', { x, y, 'font-family': o.font || 'Bangers', 'font-size': s, fill: o.fill || K, 'text-anchor': o.anchor || 'middle', 'letter-spacing': o.ls || 1, stroke: o.stroke || 'none', 'stroke-width': o.sw || 0, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }); e.textContent = txt; return e; };
  const pat = (defs, id, col, bg, r = 6) => { const p = sv(defs, 'pattern', { id, width: 24, height: 24, patternUnits: 'userSpaceOnUse' }); if (bg) sv(p, 'rect', { width: 24, height: 24, fill: bg }); sv(p, 'circle', { cx: 6, cy: 6, r, fill: col }); sv(p, 'circle', { cx: 18, cy: 18, r, fill: col }); };
  const burst = (par, cx, cy, r1, r2, n, fill, sw = 9) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? r2 * (.86 + .14 * rnd(i * 3.3)) : r1 * (.9 + .2 * rnd(i * 1.7)); d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1) + ' '; } return sv(par, 'path', { d: d + 'Z', fill, stroke: K, 'stroke-width': sw, 'stroke-linejoin': 'round' }); };
  const box = (par, x, y, txt, s = 46, w) => { const g = sv(par, 'g', {}); const tw = w || txt.length * s * .5 + 40; sv(g, 'rect', { x: x + 6, y: y + 6, width: tw, height: s + 28, fill: K }); sv(g, 'rect', { x, y, width: tw, height: s + 28, fill: Y, stroke: K, 'stroke-width': 6 }); T(g, x + tw / 2, y + s + 6, s, txt, { ls: 1.5 }); return g; };
  function face(par, cx, cy, mood) { // rosto pop-art: contorno grosso, pontos de impressão na sombra
    const g = sv(par, 'g', { transform: `translate(${cx} ${cy})` });
    sv(g, 'path', { d: 'M -20 150 L -26 230 L 96 230 L 92 150 Z', fill: SK, stroke: K, 'stroke-width': 9 }); sv(g, 'path', { d: 'M -20 160 L -24 230 L 30 230 Z', fill: 'url(#bdR)' });
    sv(g, 'path', { d: 'M -170 230 C -150 196 -60 186 -20 196 L 92 196 C 160 186 230 200 250 236 L 270 700 L -190 700 Z', fill: mood === 'feliz' ? R : B, stroke: K, 'stroke-width': 9 });
    sv(g, 'path', { d: 'M -150 -40 C -160 -150 -60 -205 30 -200 C 130 -196 190 -130 180 -30 C 176 50 150 120 96 160 C 60 186 0 190 -40 168 C -100 136 -140 60 -150 -40 Z', fill: SK, stroke: K, 'stroke-width': 10 });
    sv(g, 'path', { d: 'M -146 -20 C -140 60 -100 130 -40 160 C -70 120 -96 40 -100 -20 Z', fill: mood === 'feliz' ? 'url(#bdR)' : 'url(#bdB)', opacity: .9 });
    sv(g, 'path', { d: 'M -150 -60 C -150 -160 -70 -215 30 -212 C 130 -210 196 -150 186 -50 C 160 -110 120 -126 70 -120 C 40 -150 0 -150 -30 -128 C -70 -140 -110 -110 -126 -40 Z', fill: K });
    sv(g, 'path', { d: 'M -160 -10 C -186 -20 -196 30 -170 52 C -160 60 -150 50 -150 40', fill: SK, stroke: K, 'stroke-width': 8 });
    const eyes = mood === 'feliz' ? [['M -40 -6 Q -10 -34 20 -6', 9], ['M 70 -6 Q 100 -34 130 -6', 9]] : null;
    if (eyes) eyes.forEach(([d, w]) => sv(g, 'path', { d, fill: 'none', stroke: K, 'stroke-width': w, 'stroke-linecap': 'round' }));
    else [[-10, 0], [100, 0]].forEach(([x, y]) => { sv(g, 'ellipse', { cx: x, cy: y, rx: 26, ry: 20, fill: '#fff', stroke: K, 'stroke-width': 7 }); sv(g, 'circle', { cx: x + 4, cy: y + 4, r: 9, fill: K }); sv(g, 'path', { d: `M ${x - 30} ${y - 6} Q ${x} ${y - 22} ${x + 30} ${y - 6}`, fill: SK, stroke: K, 'stroke-width': 7 }); sv(g, 'path', { d: `M ${x - 24} ${y + 30} Q ${x} ${y + 40} ${x + 24} ${y + 30}`, fill: 'none', stroke: '#9b5a3c', 'stroke-width': 5 }); });
    sv(g, 'path', { d: mood === 'feliz' ? 'M -46 -54 L 10 -60 M 76 -60 L 134 -52' : 'M -46 -48 L 14 -36 M 76 -36 L 136 -50', stroke: K, 'stroke-width': 11, 'stroke-linecap': 'round' });
    sv(g, 'path', { d: 'M 46 10 L 56 64 L 34 70', fill: 'none', stroke: K, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    if (mood === 'feliz') { sv(g, 'path', { d: 'M -10 96 Q 50 160 116 96 Z', fill: '#fff', stroke: K, 'stroke-width': 8, 'stroke-linejoin': 'round' }); sv(g, 'path', { d: 'M 6 112 Q 50 140 100 112 L 92 124 Q 50 150 14 124 Z', fill: R }); }
    else sv(g, 'path', { d: 'M 0 110 Q 26 98 50 112 Q 74 124 100 108', fill: 'none', stroke: K, 'stroke-width': 8, 'stroke-linecap': 'round' });
    return g;
  }
  return {
    init(root) {
      add(root, `<div class="abs" style="inset:0;background:${CR}"></div>`);
      svg = sv(root, 'svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: 'position:absolute;left:0;top:0' });
      const defs = sv(svg, 'defs'); pat(defs, 'bdR', '#f08a7a'); pat(defs, 'bdB', '#7aa7ea'); pat(defs, 'bdY', '#f7b733', null, 5); pat(defs, 'bdP', '#f2dcb4', null, 4); pat(defs, 'bdK', 'rgba(0,0,0,.18)', null, 5);
      sv(svg, 'rect', { width: W, height: H, fill: 'url(#bdP)' });
      const clip = (id, x, y, w, h) => { const c = sv(defs, 'clipPath', { id }); sv(c, 'rect', { x, y, width: w, height: h }); };
      // ===== QUADRO 1: ANTES (madrugada editando)
      clip('c1', 60, 230, 960, 1190); this.c1r = defs.querySelector('#c1 rect'); P1 = sv(svg, 'g', {}); const p1o = sv(P1, 'g', { 'clip-path': 'url(#c1)' }); const p1 = sv(p1o, 'g', {}); this.p1 = p1;
      sv(p1, 'rect', { x: 60, y: 0, width: 960, height: 1500, fill: '#16397a' }); sv(p1, 'rect', { x: 60, y: 0, width: 960, height: 1500, fill: 'url(#bdB)', opacity: .5 });
      const glow = sv(p1, 'path', { d: 'M 380 1150 L 520 420 L 1040 360 L 1040 1150 Z', fill: '#8fd3ff', opacity: .25 });
      const clk = sv(p1, 'g', { transform: 'translate(200 530)' }); sv(clk, 'circle', { r: 92, fill: '#fff', stroke: K, 'stroke-width': 10 });
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; sv(clk, 'line', { x1: 70 * Math.cos(a), y1: 70 * Math.sin(a), x2: 82 * Math.cos(a), y2: 82 * Math.sin(a), stroke: K, 'stroke-width': i % 3 ? 4 : 8 }); }
      this.hh = sv(clk, 'line', { x1: 0, y1: 0, x2: 0, y2: -44, stroke: K, 'stroke-width': 11, 'stroke-linecap': 'round' }); this.mh = sv(clk, 'line', { x1: 0, y1: 0, x2: 0, y2: -66, stroke: R, 'stroke-width': 7, 'stroke-linecap': 'round' }); sv(clk, 'circle', { r: 9, fill: K });
      const desk = sv(p1, 'g', {}); sv(desk, 'rect', { x: 40, y: 1150, width: 1000, height: 400, fill: '#8a4b2a', stroke: K, 'stroke-width': 10 }); sv(desk, 'rect', { x: 40, y: 1150, width: 1000, height: 400, fill: 'url(#bdK)' });
      const kb = sv(desk, 'g', { transform: 'translate(560 1250)' }); sv(kb, 'rect', { x: -330, y: -70, width: 660, height: 150, rx: 22, fill: '#2b2f36', stroke: K, 'stroke-width': 9 }); for (let r = 0; r < 3; r++) for (let c = 0; c < 11; c++) sv(kb, 'rect', { x: -305 + c * 55, y: -52 + r * 44, width: 46, height: 36, rx: 7, fill: '#fff', stroke: K, 'stroke-width': 4 });
      this.kb = kb;
      const cupsG = sv(p1, 'g', {}); [[170, 1130], [250, 1130], [210, 1062]].forEach(([x, y], i) => { const c = sv(cupsG, 'g', { transform: `translate(${x} ${y})` }); sv(c, 'path', { d: 'M -40 -40 L 40 -40 L 32 34 Q 0 46 -32 34 Z', fill: '#fff', stroke: K, 'stroke-width': 7 }); sv(c, 'ellipse', { cx: 0, cy: -40, rx: 40, ry: 10, fill: '#6b3a1e', stroke: K, 'stroke-width': 6 }); sv(c, 'path', { d: 'M 40 -24 Q 64 -18 56 6 Q 50 18 34 14', fill: 'none', stroke: K, 'stroke-width': 6 }); sv(c, 'rect', { x: -26, y: -16, width: 52, height: 22, fill: R, stroke: K, 'stroke-width': 4 }); });
      const f1 = face(p1, 690, 700, 'cansado'); p1.appendChild(desk); p1.appendChild(cupsG);
      this.sweat = sv(p1, 'path', { d: 'M 0 -26 C 14 -6 18 6 10 16 C 2 24 -12 22 -16 12 C -20 2 -10 -12 0 -26 Z', fill: '#bfe7ff', stroke: K, 'stroke-width': 6 });
      this.arms = [[555, 1070, 400, 1215], [860, 1070, 720, 1210]].map(([x0, y0, x1, y1]) => { const g = sv(p1, 'g', {}); const sl = sv(g, 'path', { d: `M ${x0} ${y0} Q ${(x0 + x1) / 2 + 30} ${y0 + 40} ${x1} ${y1}`, stroke: K, 'stroke-width': 74, fill: 'none', 'stroke-linecap': 'round' }); const sl2 = sv(g, 'path', { d: `M ${x0} ${y0} Q ${(x0 + x1) / 2 + 30} ${y0 + 40} ${x1} ${y1}`, stroke: B, 'stroke-width': 58, fill: 'none', 'stroke-linecap': 'round' }); const hd = sv(g, 'ellipse', { cx: x1, cy: y1 + 10, rx: 46, ry: 32, fill: SK, stroke: K, 'stroke-width': 8 }); return { g, x1, y1 }; });
      this.tec = [[330, 1205, -8], [560, 1172, 6], [800, 1215, -4]].map(([x, y, r]) => { const g = sv(p1, 'g', { transform: `translate(${x} ${y}) rotate(${r})` }); T(g, 0, 0, 74, 'TEC', { fill: Y, stroke: K, sw: 10, ls: 2 }); return g; });
      this.f1r = sv(P1, 'rect', { x: 60, y: 230, width: 960, height: 1190, fill: 'none', stroke: K, 'stroke-width': 11 });
      this.b1 = box(P1, 86, 254, 'ANTES: 4 HORAS EDITANDO…', 46, 600);
      // ===== QUADRO 2: DEPOIS (1 frase pra IA)
      clip('c2', 60, 910, 960, 510); P2 = sv(svg, 'g', {}); const p2 = sv(P2, 'g', { 'clip-path': 'url(#c2)' });
      sv(p2, 'rect', { x: 60, y: 910, width: 960, height: 510, fill: Y }); sv(p2, 'rect', { x: 60, y: 910, width: 960, height: 510, fill: 'url(#bdY)' });
      this.lines2 = sv(p2, 'g', {}); for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, r0 = 170, r1 = 900, w = .045; sv(this.lines2, 'path', { d: `M ${790 + r0 * Math.cos(a)} ${1300 + r0 * Math.sin(a)} L ${790 + r1 * Math.cos(a - w)} ${1300 + r1 * Math.sin(a - w)} L ${790 + r1 * Math.cos(a + w)} ${1300 + r1 * Math.sin(a + w)} Z`, fill: K, opacity: i % 2 ? .9 : .55 }); }
      const chat = sv(p2, 'g', {}); sv(chat, 'rect', { x: 110, y: 1010, width: 600, height: 104, rx: 52, fill: '#fff', stroke: K, 'stroke-width': 8 });
      this.chatTxt = T(chat, 156, 1078, 50, '', { font: 'Inter', anchor: 'start', ls: 0 }); this.chatTxt.setAttribute('font-weight', 700);
      const send = sv(chat, 'g', { transform: 'translate(654 1062)' }); this.sendBg = sv(send, 'circle', { r: 38, fill: K }); sv(send, 'path', { d: 'M -14 0 L 14 0 M 2 -13 L 15 0 L 2 13', stroke: '#fff', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      this.key = sv(p2, 'g', {}); sv(this.key, 'rect', { x: -170, y: -50, width: 340, height: 150, rx: 26, fill: '#9aa3ad', stroke: K, 'stroke-width': 9 }); this.keyTop = sv(this.key, 'g', {}); sv(this.keyTop, 'rect', { x: -170, y: -80, width: 340, height: 140, rx: 24, fill: '#fff', stroke: K, 'stroke-width': 9 }); T(this.keyTop, 0, 14, 64, 'ENTER ⏎', { ls: 3 });
      this.finger = sv(p2, 'g', {}); sv(this.finger, 'path', { d: 'M -46 -360 L -40 -40 C -40 -10 -20 6 0 6 C 22 6 42 -10 42 -40 L 50 -360 Z', fill: SK, stroke: K, 'stroke-width': 9 }); sv(this.finger, 'path', { d: 'M -22 -70 C -22 -100 22 -100 22 -70 L 20 -40 C 20 -22 -20 -22 -20 -40 Z', fill: '#fbe0cc', stroke: K, 'stroke-width': 6 }); sv(this.finger, 'path', { d: 'M -40 -180 Q 0 -168 44 -184', fill: 'none', stroke: K, 'stroke-width': 6 }); sv(this.finger, 'path', { d: 'M -46 -360 L -42 -120 L -10 -360 Z', fill: 'url(#bdR)' });
      this.clic = sv(p2, 'g', {}); burst(this.clic, 0, 0, 120, 70, 12, '#fff'); T(this.clic, 0, 24, 82, 'CLIC!', { fill: R, ls: 3 });
      sv(P2, 'rect', { x: 60, y: 910, width: 960, height: 510, fill: 'none', stroke: K, 'stroke-width': 11 });
      this.b2 = box(P2, 86, 934, 'DEPOIS: 1 FRASE PRA IA.', 46, 560);
      // ===== QUADRO 3: PRONTO! (quadro cheio)
      P3 = sv(svg, 'g', {}); clip('c3', 60, 230, 960, 1190); const p3 = sv(P3, 'g', { 'clip-path': 'url(#c3)' });
      sv(p3, 'rect', { x: 60, y: 230, width: 960, height: 1190, fill: R }); sv(p3, 'rect', { x: 60, y: 230, width: 960, height: 1190, fill: 'url(#bdY)', opacity: .55 });
      this.rays3 = sv(p3, 'g', {}); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, w = .07; sv(this.rays3, 'path', { d: `M 540 760 L ${540 + 1400 * Math.cos(a - w)} ${760 + 1400 * Math.sin(a - w)} L ${540 + 1400 * Math.cos(a + w)} ${760 + 1400 * Math.sin(a + w)} Z`, fill: Y, opacity: .35 }); }
      this.phone = sv(p3, 'g', {}); sv(this.phone, 'rect', { x: -170, y: -320, width: 340, height: 640, rx: 46, fill: K }); sv(this.phone, 'rect', { x: -150, y: -300, width: 300, height: 600, rx: 32, fill: '#5ec2e8', stroke: K, 'stroke-width': 6 }); sv(this.phone, 'rect', { x: -150, y: -300, width: 300, height: 600, rx: 32, fill: 'url(#bdB)', opacity: .6 });
      sv(this.phone, 'circle', { cx: 0, cy: -40, r: 90, fill: Y, stroke: K, 'stroke-width': 8 }); sv(this.phone, 'path', { d: 'M -26 -82 L 46 -40 L -26 2 Z', fill: R, stroke: K, 'stroke-width': 7, 'stroke-linejoin': 'round' });
      sv(this.phone, 'rect', { x: -120, y: 150, width: 240, height: 14, rx: 7, fill: '#fff', stroke: K, 'stroke-width': 4 }); this.prog = sv(this.phone, 'rect', { x: -120, y: 150, width: 0, height: 14, rx: 7, fill: R });
      sv(this.phone, 'rect', { x: -120, y: 186, width: 170, height: 22, rx: 11, fill: '#fff', stroke: K, 'stroke-width': 4 }); sv(this.phone, 'rect', { x: -120, y: 222, width: 120, height: 22, rx: 11, fill: '#fff', stroke: K, 'stroke-width': 4 });
      this.hearts = [[-230, 120], [250, 40], [-250, -120], [230, -230], [-190, 290]].map(([x, y], i) => { const h = sv(this.phone, 'g', {}); sv(h, 'path', { d: 'M 0 22 C -60 -14 -40 -60 0 -34 C 40 -60 60 -14 0 22 Z', fill: R, stroke: K, 'stroke-width': 7, transform: 'scale(1.3)' }); return { h, x, y, t0: 7.25 + i * .18 }; });
      const f3 = face(p3, 250, 1130, 'feliz'); f3.setAttribute('transform', 'translate(250 1150) scale(.72)'); this.f3 = f3;
      this.boom = sv(p3, 'g', {}); burst(this.boom, 0, 0, 300, 190, 14, Y, 12); T(this.boom, 0, 34, 150, 'PRONTO!', { fill: R, stroke: K, sw: 12, ls: 4 });
      sv(P3, 'rect', { x: 60, y: 230, width: 960, height: 1190, fill: 'none', stroke: K, 'stroke-width': 12 });
      this.b3 = box(P3, 520, 1316, 'EM MINUTOS.', 50, 380);
      [[.6, 'key', .4], [.95, 'key', .35], [1.3, 'key', .4], [1.8, 'tick', .3], [2.3, 'tick', .3], [3.15, 'swish', .4], [3.6, 'key', .25], [3.85, 'key', .2], [4.1, 'key', .25], [4.4, 'key', .2], [4.7, 'key', .2], [5.25, 'stamp', .5], [6.4, 'whoosh', .4], [6.55, 'impact', .55], [7.25, 'pop', .3], [7.6, 'pop2', .3], [8.0, 'pop', .3], [8.6, 'ding', .35], [9.2, 'stamp', .3]].forEach(([t, n, v]) => cue(t, n, v));
      return true;
    },
    seek(t) {
      // Q1: entra com estalo; o relógio dispara (horas passando); suor escorre; TEC TEC TEC
      const in1 = E.back(p(t, 0, .3)); P1.setAttribute('transform', `translate(540 555) scale(${(1.06 - .06 * in1).toFixed(4)}) translate(-540 -555)`); P1.setAttribute('opacity', (p(t, 0, .08) * (1 - p(t, 6.4, .12))).toFixed(2));
      const sh1 = E.io(p(t, 3.0, .35)), h1 = 1190 - 540 * sh1; this.c1r.setAttribute('height', h1.toFixed(1)); this.f1r.setAttribute('height', h1.toFixed(1)); this.p1.setAttribute('transform', `translate(0 ${(-70 * sh1).toFixed(1)})`);
      const hrs = 11 + 4 * E.io(p(t, .3, 2.6)); this.hh.setAttribute('transform', `rotate(${(hrs * 30).toFixed(1)})`); this.mh.setAttribute('transform', `rotate(${(hrs * 360).toFixed(1)})`);
      const sd = (t * .9) % 1; this.sweat.setAttribute('transform', `translate(${560} ${(560 + 70 * sd * sd).toFixed(1)})`); this.sweat.setAttribute('opacity', (1 - sd * .8).toFixed(2));
      this.arms.forEach((a, i) => a.g.setAttribute('transform', `translate(0 ${(t < 3.0 ? -12 * Math.max(0, Math.sin(t * 17 + i * 2.2)) : 0).toFixed(1)})`));
      this.tec.forEach((g, i) => { const u = p(t, .6 + i * .35, .16), on = t > .6 + i * .35 && t < 3.0; const tr = g.getAttribute('transform').replace(/ scale\([^)]*\)/, ''); g.setAttribute('transform', tr + ` scale(${on ? (E.back(u, 3)).toFixed(3) : 0})`); });
      this.b1.setAttribute('transform', `translate(0 ${(-40 * (1 - E.back(p(t, .15, .25)))).toFixed(1)})`); this.b1.setAttribute('opacity', p(t, .15, .1).toFixed(2));
      // Q2: entra limpando da direita; digita; o dedo aperta ENTER; CLIC!
      const in2 = E.o(p(t, 3.1, .3)); P2.setAttribute('transform', `translate(${(1000 * (1 - in2)).toFixed(1)} 0)`); P2.setAttribute('opacity', (in2 > 0 ? 1 : 0) * (1 - p(t, 6.4, .12)));
      const txt = 'edita meu vídeo'; const n = Math.round(txt.length * p(t, 3.55, 1.3)); this.chatTxt.textContent = txt.slice(0, n) + ((t * 2.2) % 1 < .6 && t < 5.3 ? '|' : '');
      const press = E.i(p(t, 4.85, .4)) - E.o(p(t, 5.45, .3)); this.finger.setAttribute('transform', `translate(${(830 - 20 * press).toFixed(1)} ${(1250 + 40 * press - 220 * (1 - p(t, 3.9, .7))).toFixed(1)}) rotate(-12)`);
      const kp = p(t, 5.2, .06) - p(t, 5.5, .15); this.key.setAttribute('transform', 'translate(790 1330)'); this.keyTop.setAttribute('transform', `translate(0 ${(28 * kp).toFixed(1)})`);
      const cu = p(t, 5.22, .18); this.clic.setAttribute('transform', `translate(470 1270) rotate(-10) scale(${t > 5.22 ? E.back(cu, 3).toFixed(3) : 0})`);
      this.lines2.setAttribute('opacity', (.25 + .75 * (p(t, 5.2, .05) * (1 - p(t, 5.6, .5)))).toFixed(2)); this.sendBg.setAttribute('fill', t > 5.25 ? R : K);
      const shake = t > 5.2 && t < 5.5 ? Math.sin(t * 90) * 10 * (1 - p(t, 5.2, .3)) : 0; P2.setAttribute('transform', P2.getAttribute('transform') + ` translate(${shake.toFixed(1)} 0)`);
      this.b2.setAttribute('transform', `translate(0 ${(-40 * (1 - E.back(p(t, 3.35, .25)))).toFixed(1)})`); this.b2.setAttribute('opacity', p(t, 3.35, .1).toFixed(2));
      // Q3: quadro cheio, PRONTO!
      const in3 = p(t, 6.42, .16); P3.style.display = t < 6.42 ? 'none' : ''; P3.setAttribute('transform', `translate(540 825) scale(${(1.08 - .08 * E.o(in3)).toFixed(4)}) translate(-540 -825)`);
      this.rays3.setAttribute('transform', `rotate(${(t * 6).toFixed(1)} 540 760)`);
      const bu = p(t, 6.55, .22); this.boom.setAttribute('transform', `translate(500 500) rotate(-6) scale(${t > 6.55 ? (E.back(bu, 2.6) * (1 + .03 * Math.sin(t * 9))).toFixed(3) : 0})`);
      const ph = E.back(p(t, 6.75, .45)); this.phone.setAttribute('transform', `translate(${(660).toFixed(1)} ${(950 + 500 * (1 - ph)).toFixed(1)}) rotate(${(5 - 5 * ph).toFixed(1)})`);
      this.prog.setAttribute('width', (240 * p(t, 7.1, 3.0)).toFixed(1));
      this.hearts.forEach(h => { const u = p(t, h.t0, .6); h.h.setAttribute('transform', `translate(${(h.x * E.o(u)).toFixed(1)} ${(h.y * E.o(u) - 40 * u).toFixed(1)}) scale(${(E.back(p(t, h.t0, .3)) * (t > h.t0 ? 1 : 0)).toFixed(3)})`); });
      this.f3.setAttribute('transform', `translate(${(250 - 300 * (1 - E.o(p(t, 6.9, .4)))).toFixed(1)} 1150) scale(.72)`);
      this.b3.setAttribute('transform', `translate(0 ${(40 * (1 - E.back(p(t, 8.0, .25)))).toFixed(1)})`); this.b3.setAttribute('opacity', p(t, 8.0, .1).toFixed(2));
    }
  };
})();
