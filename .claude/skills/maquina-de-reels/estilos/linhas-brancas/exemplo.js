/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — exemplo do estilo Linhas Brancas (/linhasbrancas). Licença pessoal e intransferível. */
// Cena do kit (estilos/ANIMACAO.md): objeto { init(raiz, ctx), seek(t) } — t = segundos desde o começo da cena, tudo determinístico.
// Usar na Máquina (.trabalho/cenas.js):  window.CENA = { filme(ctx) { KIT.cena(MINHA_CENA, ctx); } };
// Ajudantes do kit: cl, lerp, p(t,a,d), E.o/o5/io/i/s/back/el, rnd(semente), add(pai,html), sv(pai,tag,attrs), pathPts(d,passo), cue(t,som,vol), fr(t).
// LINHAS BRANCAS — "Você tem um objetivo. E mil distrações no caminho. Foco é cortar o que não importa."
window.EXEMPLO = (() => {
  const W = 1080, H = 1920, Y = [235, 1095], SUM = [800, 470];
  let cam, draws = [], ds = [], caps = [], lbls = [], route, rdot, ring1, ring2, nodes = [];
  const pathLen = d => { const e = sv(_ps, 'path', { d }); const l = e.getTotalLength(); e.remove(); return l; };
  const dl = (par, d, t0, dur, w = 3, op = 1, ease = E.io) => { const L = pathLen(d); const e = sv(par, 'path', { d, fill: 'none', stroke: '#fff', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': `${L} ${L + 20}`, 'stroke-dashoffset': L, opacity: op }); draws.push({ e, L, t0, dur, ease }); return e; };
  const node = (par, x, y, t0, r = 6.5) => { const c = sv(par, 'circle', { cx: x, cy: y, r: 0, fill: '#fff' }); nodes.push({ c, t0, r }); return c; };
  // distrações: ícones reduzidos a linhas (celular, sino, balão) + pontos soltos
  const ICONS = [
    { x: 470, y: 760, d: 'M -34 -62 h 68 a 12 12 0 0 1 12 12 v 100 a 12 12 0 0 1 -12 12 h -68 a 12 12 0 0 1 -12 -12 v -100 a 12 12 0 0 1 12 -12 Z M -12 -50 h 24 M -6 50 h 12', n: [[-46, -50], [46, -50], [46, 50], [-46, 50]] },
    { x: 735, y: 1035, d: 'M -42 30 C -36 22 -34 10 -34 -6 C -34 -30 -18 -46 0 -46 C 18 -46 34 -30 34 -6 C 34 10 36 22 42 30 Z M -10 40 a 10 10 0 0 0 20 0 M 0 -46 v -10', n: [[-42, 30], [42, 30], [0, -56]] },
    { x: 430, y: 1290 - 120, d: 'M -58 -36 h 116 a 16 16 0 0 1 16 16 v 46 a 16 16 0 0 1 -16 16 h -64 l -26 22 v -22 h -26 a 16 16 0 0 1 -16 -16 v -46 a 16 16 0 0 1 16 -16 Z M -30 -6 h 4 M -2 -6 h 4 M 26 -6 h 4', n: [[-74, -20], [74, -20], [-26, 64]] }];
  const DOTS = [];
  for (let i = 0, k = 0; k < 22 && i < 600; i++) { const x = 110 + rnd(i * 2.3) * 860, y = 380 + rnd(i * 5.1) * 900; if (Math.hypot(x - Y[0], y - Y[1]) < 190) continue; if (x > 560 && y < 760) continue; if (ICONS.some(c => Math.hypot(c.x - x, c.y - y) < 130)) continue; if (DOTS.some(([a, b]) => Math.hypot(a - x, b - y) < 100)) continue; DOTS.push([x, y]); k++; }
  return {
    init(root) {
      add(root, '<div class="abs" style="inset:0;background:#000"></div>');
      const svg = sv(root, 'svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: 'position:absolute;left:0;top:0' });
      cam = sv(svg, 'g', {});
      // linhas que puxam você (atrás de tudo)
      const lineG = sv(cam, 'g', {});
      // VOCÊ: figura de poucas linhas
      const fig = sv(cam, 'g', {});
      dl(fig, `M ${Y[0]} ${Y[1] + 26} v 92 M ${Y[0]} ${Y[1] + 118} l -26 66 M ${Y[0]} ${Y[1] + 118} l 26 66 M ${Y[0]} ${Y[1] + 52} l -34 44 M ${Y[0]} ${Y[1] + 52} l 34 44`, .15, .7, 3.4);
      dl(fig, `M ${Y[0] + 26} ${Y[1]} a 26 26 0 1 1 -.1 -1`, .05, .45, 3.4);
      // OBJETIVO: montanha com bandeira no topo
      const mt = sv(cam, 'g', {});
      dl(mt, `M 560 760 L 690 600 L 742 652 L ${SUM[0]} ${SUM[1]} L 1010 760`, 1.25, .9, 3);
      dl(mt, `M 742 652 L 770 690 L 790 640 M ${SUM[0]} ${SUM[1]} L 830 560 L 812 600 L 850 640`, 1.9, .5, 2, .6);
      dl(mt, `M ${SUM[0]} ${SUM[1]} v -96 M ${SUM[0]} ${SUM[1] - 96} l 64 22 l -64 22`, 2.0, .45, 3);
      [[560, 760], [690, 600], [742, 652], SUM, [1010, 760], [SUM[0], SUM[1] - 96]].forEach(([x, y], i) => node(mt, x, y, 1.35 + i * .1, 5.5));
      // distrações
      const dg = sv(cam, 'g', {});
      ICONS.forEach((c, i) => { const g = sv(dg, 'g', { transform: `translate(${c.x} ${c.y})` }); const t0 = 2.75 + i * .35; dl(g, c.d, t0, .55, 2.6); c.n.forEach(([x, y]) => node(g, x, y, t0 + .3, 4.5)); ds.push({ x: c.x, y: c.y, t0, g, icon: true, cut: 6.05 + i * .42 }); });
      DOTS.forEach(([x, y], i) => { const c = node(dg, x, y, 2.85 + i * .06, 5); ds.push({ x, y, t0: 2.85 + i * .06, c, cut: 6.0 + (i % 11) * .1, linked: i % 2 === 0 }); });
      ds.forEach(d => { if (d.icon || d.linked) d.l = sv(lineG, 'line', { x1: Y[0], y1: Y[1] + 60, x2: Y[0], y2: Y[1] + 60, stroke: '#fff', 'stroke-width': 2.2, opacity: .6 }); });
      // o caminho do foco: você → cume, em 3 trechos
      const RP = `M ${Y[0] + 30} ${Y[1] + 30} L 430 930 L 560 760 L 690 600 L 742 652 L ${SUM[0]} ${SUM[1]}`;
      route = dl(cam, RP, 7.8, 1.25, 4.2, 1, E.s);
      const rp = sv(_ps, 'path', { d: RP }); const RL = rp.getTotalLength(); this.RPt = u => { const q = rp.getPointAtLength(RL * u); return [q.x, q.y]; };
      rdot = sv(cam, 'circle', { r: 9, fill: '#fff', opacity: 0 });
      ring1 = sv(cam, 'circle', { cx: SUM[0], cy: SUM[1], r: 0, fill: 'none', stroke: '#fff', 'stroke-width': 2.4, opacity: 0 });
      ring2 = sv(cam, 'circle', { cx: SUM[0], cy: SUM[1], r: 0, fill: 'none', stroke: '#fff', 'stroke-width': 1.6, opacity: 0 });
      const lab = (x, y, s, t0) => { const e = sv(cam, 'text', { x, y, fill: '#fff', 'font-family': 'Inter', 'font-weight': 600, 'font-size': 32, 'letter-spacing': '5', 'text-anchor': 'middle', opacity: 0 }); e.textContent = s; lbls.push({ e, t0 }); };
      lab(Y[0], Y[1] + 236, 'VOCÊ', .45); lab(SUM[0] + 30, SUM[1] - 128, 'OBJETIVO', 1.6);
      const cap = add(root, '<div class="abs" style="left:60px;right:60px;top:1400px;text-align:center;font:400 54px Inter;color:#fff;letter-spacing:-.005em"></div>'); if (window.KIT) cap.style.display = 'none';   // na Máquina a legenda é a do motor
      caps = [[.2, 1.4, 'Você tem'], [1.4, 2.65, 'um <b style="font-weight:700">objetivo</b>.'], [2.7, 4.3, 'E mil <b style="font-weight:700">distrações</b>'], [4.3, 5.9, 'no caminho.'], [5.95, 7.7, '<b style="font-weight:700">Foco</b> é cortar'], [7.7, 10.4, 'o que não importa.']].map(([a, b, h]) => ({ a, b, el: add(cap, `<div class="abs" style="left:0;right:0;top:0">${h}</div>`) }));
      cue(.1, 'pop2', .3); cue(1.3, 'swish', .25); cue(2.05, 'pop2', .3); cue(2.8, 'notif', .2); cue(3.15, 'blip', .18); cue(3.5, 'notif', .18); cue(4.3, 'riser', .22); cue(6.05, 'snap', .35); cue(6.47, 'snap', .3); cue(6.89, 'snap', .3); cue(7.85, 'swish', .3); cue(9.05, 'ding', .35); cue(9.1, 'shimmer', .25);
      return true;
    },
    seek(t) {
      const z = 1 + .07 * E.s(p(t, 0, 10.3)); cam.setAttribute('transform', `translate(540 880) scale(${z.toFixed(4)}) translate(-540 -880)`);
      draws.forEach(d => { const u = d.ease(cl((t - d.t0) / d.dur)); d.e.style.display = u <= 0 ? 'none' : ''; d.e.setAttribute('stroke-dashoffset', (d.L * (1 - u)).toFixed(1)); });
      nodes.forEach(n => n.c.setAttribute('r', (n.r * E.back(p(t, n.t0, .3))).toFixed(2)));
      // puxão: as linhas saem de você até as distrações; o corpo balança pra lá e pra cá
      const pull = p(t, 3.0, 1.2) * (1 - p(t, 6.0, .9)), sway = Math.sin(t * 7.1) * 7 * pull;
      ds.forEach(d => {
        const cutU = p(t, d.cut, .32), fade = p(t, d.cut + .12, .45);
        if (d.g) { d.g.setAttribute('opacity', (1 - .85 * fade).toFixed(2)); d.g.setAttribute('transform', `translate(${d.x} ${d.y}) scale(${(1 - .25 * fade).toFixed(3)})`); }
        if (d.c) d.c.setAttribute('opacity', (1 - .8 * fade).toFixed(2));
        if (!d.l) return;
        const ox = Y[0] + sway, oy = Y[1] + 60, lu = E.o(p(t, d.t0 + .2, .5)); let x1 = ox, y1 = oy;
        if (cutU > 0) { const k = E.i(cutU); x1 = lerp(ox, d.x, .5 + .5 * k); y1 = lerp(oy, d.y, .5 + .5 * k); }
        d.l.setAttribute('x1', x1.toFixed(1)); d.l.setAttribute('y1', y1.toFixed(1)); d.l.setAttribute('x2', lerp(ox, d.x, lu).toFixed(1)); d.l.setAttribute('y2', lerp(oy, d.y, lu).toFixed(1)); d.l.setAttribute('opacity', (.6 * (1 - cutU)).toFixed(2));
      });
      const tu = E.s(p(t, 8.05, 1.0)); if (tu > 0 && tu < 1) { const [x, y] = this.RPt(tu); rdot.setAttribute('cx', x.toFixed(1)); rdot.setAttribute('cy', y.toFixed(1)); rdot.setAttribute('opacity', 1); } else rdot.setAttribute('opacity', 0);
      [[ring1, 9.05, 120], [ring2, 9.3, 180]].forEach(([r, t0, R]) => { const u = p(t, t0, 1.0); r.setAttribute('r', (12 + R * E.o(u)).toFixed(1)); r.setAttribute('opacity', (u > 0 && u < 1 ? .9 * (1 - u) : 0).toFixed(2)); });
      lbls.forEach(l => l.e.setAttribute('opacity', (.9 * E.o(p(t, l.t0, .5))).toFixed(2)));
      caps.forEach(c => { const u = p(t, c.a, .3), o = t < c.a || t >= c.b ? 0 : Math.min(E.o(u), 1 - p(t, c.b - .14, .14)); c.el.style.opacity = o.toFixed(3); c.el.style.transform = `translateY(${(8 * (1 - E.o(u))).toFixed(1)}px)`; });
    }
  };
})();
