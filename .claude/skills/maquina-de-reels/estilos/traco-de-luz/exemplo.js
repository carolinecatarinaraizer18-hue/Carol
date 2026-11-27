/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — exemplo do estilo Traço de Luz (/glowsketch). Licença pessoal e intransferível. */
// Cena do kit (estilos/ANIMACAO.md): objeto { init(raiz, ctx), seek(t) } — t = segundos desde o começo da cena, tudo determinístico.
// Usar na Máquina (.trabalho/cenas.js):  window.CENA = { filme(ctx) { KIT.cena(MINHA_CENA, ctx); } };
// Ajudantes do kit: cl, lerp, p(t,a,d), E.o/o5/io/i/s/back/el, rnd(semente), add(pai,html), sv(pai,tag,attrs), pathPts(d,passo), cue(t,som,vol), fr(t).
// TRAÇO DE LUZ — "Seu cérebro tem 86 bilhões de neurônios. Cada ideia nova cria um caminho. Repetir deixa ele mais forte."
window.EXEMPLO = (() => {
  const W = 1080, H = 1920, INK = '#e9eef4', GOLD = '#ffc85a';
  let svg, gHead, gNet, gGold, caps = [], items = [], pulses = [], rings = [], stip = [];
  const mk = (par, d, o = {}) => { // caminho pontilhado com guia fina, revelado por máscara
    const id = 'm' + items.length, L = (() => { const t = sv(_ps, 'path', { d }); const l = t.getTotalLength(); t.remove(); return l; })();
    const m = sv(svg.querySelector('defs'), 'mask', { id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H });
    const mp = sv(m, 'path', { d, fill: 'none', stroke: '#fff', 'stroke-width': (o.w || 5.5) * 6, 'stroke-linecap': 'round', 'stroke-dasharray': `${L} ${L + 50}`, 'stroke-dashoffset': L });
    const g = sv(par, 'g', { mask: `url(#${id})`, opacity: o.op ?? 1 });
    const guide = sv(g, 'path', { d, fill: 'none', stroke: o.col || INK, 'stroke-width': 1.3, opacity: .32 });
    const dots = sv(g, 'path', { d, fill: 'none', stroke: o.col || INK, 'stroke-width': o.w || 5.5, 'stroke-linecap': 'round', 'stroke-dasharray': `0.1 ${o.gap || 11}` });
    const it = { d, L, mp, g, dots, guide, t0: o.t0 || 0, dur: o.dur || 1, ease: o.ease || E.io }; items.push(it); return it;
  };
  const HEAD = 'M 368 1330 C 372 1270 372 1215 366 1188 C 300 1120 232 1000 234 860 C 238 640 382 470 566 462 C 724 456 836 560 852 702 C 858 760 870 790 878 806 C 904 852 936 902 932 924 C 928 944 896 950 882 956 C 896 984 900 1000 886 1012 C 898 1026 892 1044 874 1052 C 882 1080 870 1120 822 1134 C 772 1150 722 1150 694 1168 C 682 1220 690 1280 702 1330';
  const BRAIN = 'M 318 900 C 300 790 360 640 500 600 C 610 568 760 600 800 700 C 830 772 812 852 760 884 C 700 918 640 900 600 918 C 540 948 470 950 420 940 C 370 932 330 930 318 900 Z';
  const CEREB = 'M 360 950 C 380 1000 450 1012 500 990 C 520 978 520 962 505 952';
  const SULCI = ['M 400 690 C 450 650 520 668 560 640', 'M 380 790 C 440 760 470 800 540 770 C 600 744 640 770 700 740', 'M 600 640 C 640 690 700 680 740 720', 'M 450 860 C 500 830 560 870 620 840', 'M 560 700 C 560 740 600 780 580 820'];
  const N = [[230, 560], [560, 800], [860, 600], [300, 1090], [800, 1150]];
  const conn = (a, b, bend) => { const [x0, y0] = N[a], [x1, y1] = N[b], mx = (x0 + x1) / 2 + bend[0], my = (y0 + y1) / 2 + bend[1]; return `M ${x0} ${y0} Q ${mx} ${my} ${x1} ${y1}`; };
  const GOLDP = [conn(0, 1, [-40, 90]), conn(1, 4, [120, 40])].join(' ');
  return {
    init(root) {
      add(root, '<div class="abs" style="inset:0;background:radial-gradient(ellipse 90% 60% at 50% 42%,#0d1015 0%,#06070a 70%)"></div>');
      svg = sv(root, 'svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: 'position:absolute;left:0;top:0' });
      const defs = sv(svg, 'defs');
      const f1 = sv(defs, 'filter', { id: 'gl', x: '-20%', y: '-20%', width: '140%', height: '140%' }); sv(f1, 'feGaussianBlur', { stdDeviation: 5 });
      const f2 = sv(defs, 'filter', { id: 'gg', x: '-50%', y: '-50%', width: '200%', height: '200%' }); sv(f2, 'feGaussianBlur', { stdDeviation: 12 });
      const rg = sv(defs, 'radialGradient', { id: 'gold' }); sv(rg, 'stop', { offset: 0, 'stop-color': GOLD, 'stop-opacity': .95 }); sv(rg, 'stop', { offset: .35, 'stop-color': GOLD, 'stop-opacity': .35 }); sv(rg, 'stop', { offset: 1, 'stop-color': GOLD, 'stop-opacity': 0 });
      // CENA 1: cabeça de perfil + cérebro
      gHead = sv(svg, 'g', { id: 'head' }); const hd = sv(gHead, 'g', { id: 'hd' });
      mk(hd, HEAD, { t0: -.15, dur: 1.75, w: 6 }); mk(hd, BRAIN, { t0: .85, dur: 1.3, w: 4.5, op: .85 }); mk(hd, CEREB, { t0: 1.9, dur: .5, w: 4, op: .7 });
      SULCI.forEach((d, i) => mk(hd, d, { t0: 1.6 + i * .1, dur: .5, w: 3.5, op: .55, gap: 9 }));
      // pontilhado interno (86 bilhões)
      const bp = sv(_ps, 'path', { d: BRAIN }); for (let i = 0, k = 0; i < 2600 && k < 320; i++) { const x = 300 + rnd(i * 1.7) * 520, y = 580 + rnd(i * 3.9) * 380; if (bp.isPointInFill(new DOMPoint(x, y))) { stip.push(sv(hd, 'circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (1 + rnd(i) * 1.6).toFixed(2), fill: INK, opacity: 0 })); k++; } } bp.remove();
      stip.forEach((c, i) => c.dataset.t = (1.45 + rnd(i * 2.3) * 1.0).toFixed(3));
      gGold = sv(gHead, 'g', {}); const gp = 'M 352 840 C 430 760 520 860 600 790 C 650 748 700 760 760 724';
      const gi = mk(gGold, gp, { t0: 9.0, dur: .7, w: 6.5, col: GOLD, gap: 10 }); gi.goldHead = true; this.hg = sv(gHead, 'path', { d: gp, fill: 'none', stroke: GOLD, 'stroke-width': 9, filter: 'url(#gg)', opacity: 0 }); this.hr = sv(gHead, 'circle', { cx: 760, cy: 724, r: 20, fill: 'none', stroke: GOLD, 'stroke-width': 3, 'stroke-dasharray': '0.1 8', 'stroke-linecap': 'round', opacity: 0 });
      sv(gHead, 'use', { href: '#hd', filter: 'url(#gl)', opacity: .55 });
      // CENA 2: rede de neurônios (aparece no mergulho)
      gNet = sv(svg, 'g', { opacity: 0 }); const net = sv(gNet, 'g', { id: 'net' });
      N.forEach(([x, y], i) => {
        mk(net, `M ${x + 34} ${y} A 34 34 0 1 1 ${x + 33.9} ${y - 2}`, { t0: 3.5 + i * .12, dur: .5, w: 5 });
        sv(net, 'circle', { cx: x, cy: y, r: 7, fill: INK, opacity: .9, class: 'nuc', 'data-t': 3.7 + i * .12 });
        for (let k = 0; k < 6; k++) { const a = rnd(i * 13 + k) * 6.28, L = 90 + rnd(i * 7 + k) * 90, x0 = x + 38 * Math.cos(a), y0 = y + 38 * Math.sin(a), x1 = x + (38 + L) * Math.cos(a + .25), y1 = y + (38 + L) * Math.sin(a + .25), bx = x + (38 + L * .5) * Math.cos(a - .2), by = y + (38 + L * .5) * Math.sin(a - .2);
          mk(net, `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${bx.toFixed(1)} ${by.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`, { t0: 3.7 + i * .12 + k * .04, dur: .45, w: 3.2, op: .6, gap: 9 });
          const ax = x + (38 + L * .7) * Math.cos(a + .1), ay = y + (38 + L * .7) * Math.sin(a + .1); mk(net, `M ${ax.toFixed(1)} ${ay.toFixed(1)} l ${(36 * Math.cos(a + .9)).toFixed(1)} ${(36 * Math.sin(a + .9)).toFixed(1)}`, { t0: 3.95 + i * .12 + k * .04, dur: .25, w: 2.6, op: .45, gap: 8 }); }
      });
      [[0, 1, [-40, 90]], [1, 2, [60, -90]], [3, 1, [-120, -30]], [3, 4, [0, 110]], [1, 4, [120, 40]], [0, 3, [-90, 0]]].forEach(([a, b, bd], k) => mk(net, conn(a, b, bd), { t0: 4.05 + k * .08, dur: .55, w: 3.6, op: .5, gap: 10 }));
      // o caminho dourado da ideia + pulsos
      const gnet = sv(gNet, 'g', {}); const G1 = mk(gnet, GOLDP, { t0: 4.9, dur: 1.2, w: 6, col: GOLD, gap: 10, ease: E.s }); G1.gold = true;
      sv(gNet, 'use', { href: '#net', filter: 'url(#gl)', opacity: .5 });
      const gGlow = sv(gNet, 'path', { d: GOLDP, fill: 'none', stroke: GOLD, 'stroke-width': 10, filter: 'url(#gg)', opacity: 0, id: 'ggl' });
      const pp = sv(_ps, 'path', { d: GOLDP }); const PL = pp.getTotalLength(); const PP = []; for (let i = 0; i <= 200; i++) { const q = pp.getPointAtLength(PL * i / 200); PP.push([q.x, q.y]); } pp.remove();
      [[4.9, 1.2], [6.75, .75], [7.6, .6], [8.3, .5]].forEach(([t0, d], k) => { const g = sv(gNet, 'g', {}); const c1 = sv(g, 'circle', { r: 46, fill: 'url(#gold)' }); const c2 = sv(g, 'circle', { r: 8, fill: '#fff8e2' }); pulses.push({ g, t0, d, PP }); });
      [5.15, 6.12, 7.5, 8.2, 8.8].forEach((t0, k) => { const [x, y] = k % 2 ? N[4] : N[1]; rings.push({ t0, el: sv(gNet, 'circle', { cx: x, cy: y, r: 40, fill: 'none', stroke: GOLD, 'stroke-width': 3, 'stroke-dasharray': '0.1 9', 'stroke-linecap': 'round', opacity: 0 }) }); });
      rings[0].el.setAttribute('cx', N[0][0]); rings[0].el.setAttribute('cy', N[0][1]);
      this.gGlow = gGlow; this.G1 = G1;
      // legendas
      const cap = add(root, '<div class="abs" style="left:60px;right:60px;top:1350px;text-align:center;font:500 56px Inter;color:#eef2f6;letter-spacing:-.01em"></div>'); if (window.KIT) cap.style.display = 'none';   // na Máquina a legenda é a do motor
      caps = [[.25, 1.5, 'Seu cérebro tem'], [1.5, 2.45, '<b style="color:#ffc85a;font-weight:600">86 bilhões</b>'], [2.45, 3.45, 'de neurônios.'], [3.5, 4.85, 'Cada ideia nova'], [4.85, 6.65, 'cria um <b style="color:#ffc85a;font-weight:600">caminho</b>.'], [6.7, 7.85, 'Repetir'], [7.85, 8.75, 'deixa ele'], [8.75, 10.4, 'mais <b style="color:#ffc85a;font-weight:600">forte</b>.']].map(([a, b, h]) => ({ a, b, el: add(cap, `<div class="abs" style="left:0;right:0;top:0">${h}</div>`) }));
      cue(.12, 'shimmer', .25); cue(1.5, 'riser', .3); cue(3.45, 'whoosh', .35); cue(4.92, 'zap', .25); cue(6.1, 'ding', .3); cue(6.76, 'zap', .22); cue(7.5, 'ding', .25); cue(8.3, 'zap', .2); cue(8.8, 'shimmer', .3); cue(9.0, 'whoosh', .25); cue(9.75, 'ding', .35);
      return true;
    },
    seek(t) {
      // revelações
      items.forEach(it => { const u = it.ease(cl((t - it.t0) / it.dur)); it.g.style.display = u <= 0 ? 'none' : ''; it.mp.setAttribute('stroke-dashoffset', (it.L * (1 - u)).toFixed(1)); });
      stip.forEach(c => c.setAttribute('opacity', (.32 * E.o(p(t, +c.dataset.t, .25))).toFixed(3)));
      svg.querySelectorAll('.nuc').forEach(n => n.setAttribute('opacity', (.9 * p(t, +n.dataset.t, .2)).toFixed(2)));
      // câmera: cabeça → mergulho no cérebro (rede) → volta pra cabeça
      const zin = E.io(p(t, 3.2, .7)), zout = E.io(p(t, 8.75, .65));
      const z = 1 + 2.6 * zin - 2.6 * zout + .03 * Math.sin(t * .6), px = 560, py = 780;
      gHead.setAttribute('transform', `translate(${px} ${py}) scale(${z.toFixed(4)}) translate(${-px} ${-py})`);
      gHead.setAttribute('opacity', (1 - .95 * zin + .95 * zout).toFixed(3));
      const nz = .55 + .45 * zin + .25 * zout + .03 * (t - 3.2) * (1 - zout);
      gNet.setAttribute('transform', `translate(540 860) scale(${nz.toFixed(4)}) translate(-540 -860)`);
      gNet.setAttribute('opacity', (zin * (1 - zout)).toFixed(3));
      // caminho dourado engrossa a cada repetição
      const rep = p(t, 6.75, .3) * .34 + p(t, 7.6, .3) * .33 + p(t, 8.3, .3) * .33;
      this.G1.dots.setAttribute('stroke-width', (6 + 7 * rep).toFixed(2)); this.G1.guide.setAttribute('stroke-width', (1.3 + 2.4 * rep).toFixed(2));
      this.gGlow.setAttribute('opacity', (p(t, 5.1, 1) * (.25 + .6 * rep)).toFixed(3));
      pulses.forEach(q => { const u = (t - q.t0) / q.d; if (u < 0 || u > 1.15) { q.g.setAttribute('opacity', 0); return; } const k = Math.min(200, Math.round(E.s(cl(u)) * 200)), [x, y] = q.PP[k]; q.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); q.g.setAttribute('opacity', (u > 1 ? 1 - (u - 1) / .15 : 1).toFixed(2)); });
      rings.forEach(r => { const u = p(t, r.t0, .9); r.el.setAttribute('r', (40 + 120 * E.o(u)).toFixed(1)); r.el.setAttribute('opacity', (u > 0 && u < 1 ? .9 * (1 - u) : 0).toFixed(2)); });
      this.hg.setAttribute('opacity', (.8 * p(t, 9.3, .5)).toFixed(3)); { const u = p(t, 9.72, .55); this.hr.setAttribute('r', (20 + 70 * E.o(u)).toFixed(1)); this.hr.setAttribute('opacity', (u > 0 && u < 1 ? .9 * (1 - u) : 0).toFixed(2)); }
      caps.forEach(c => { const u = p(t, c.a, .28), o = t < c.a || t >= c.b ? 0 : Math.min(E.o(u), 1 - p(t, c.b - .14, .14)); c.el.style.opacity = o.toFixed(3); c.el.style.transform = `translateY(${(12 * (1 - E.o(u))).toFixed(1)}px)`; c.el.style.filter = `blur(${(6 * (1 - E.o(u))).toFixed(1)}px)`; });
    }
  };
})();
