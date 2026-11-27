/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — exemplo do estilo Ilustração Flat (/flatvector). Licença pessoal e intransferível. */
// Cena do kit (estilos/ANIMACAO.md): objeto { init(raiz, ctx), seek(t) } — t = segundos desde o começo da cena, tudo determinístico.
// Usar na Máquina (.trabalho/cenas.js):  window.CENA = { filme(ctx) { KIT.cena(MINHA_CENA, ctx); } };
// Ajudantes do kit: cl, lerp, p(t,a,d), E.o/o5/io/i/s/back/el, rnd(semente), add(pai,html), sv(pai,tag,attrs), pathPts(d,passo), cue(t,som,vol), fr(t).
// ILUSTRAÇÃO FLAT — "Todo mês, você planta um pouco. O dinheiro rende... e o rendimento rende de novo."
window.EXEMPLO = (() => {
  const W = 1080, H = 1920, C = { sky: '#f3e6cc', sky2: '#eed7ae', sun: '#f2b33d', sun2: '#f7cf6b', hill1: '#bcd5ae', hill2: '#9cc59a', gr: '#2f6a50', gr2: '#3c7d5e', soil: '#7a4f33', soil2: '#94643f', tr: '#6b4430', tr2: '#875a3d', lf1: '#2f7a55', lf2: '#3f9466', lf3: '#62b47d', red: '#d9603b', red2: '#b84b2c', cream: '#fffaf0', ink: '#21372f', gold: '#f2b33d', gold2: '#d99528', gold3: '#fbd77a', skin: '#f0b48b', skin2: '#d98f66' };
  let svg, world, far, sun, cal, calTxt, calPage, hand, coinFall, tree = {}, coins = [], curve, curveL, caps = [], twigs = [];
  const MONTHS = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  const coinSVG = (par, r) => { const g = sv(par, 'g', {}); sv(g, 'circle', { r, fill: C.gold2 }); sv(g, 'circle', { r: r * .92, cx: -r * .06, cy: -r * .06, fill: C.gold }); sv(g, 'circle', { r: r * .66, cx: -r * .06, cy: -r * .06, fill: C.gold2, opacity: .35 }); sv(g, 'path', { d: `M ${-r * .5} ${-r * .55} A ${r * .8} ${r * .8} 0 0 1 ${r * .35} ${-r * .72}`, stroke: C.gold3, 'stroke-width': r * .16, fill: 'none', 'stroke-linecap': 'round' }); const tx = sv(g, 'text', { x: -r * .06, y: r * .2, 'text-anchor': 'middle', 'font-family': 'Montserrat', 'font-weight': 800, 'font-size': r * .72, fill: C.gold2 }); tx.textContent = 'R$'; return g; };
  return {
    init(root) {
      svg = sv(root, 'svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: 'position:absolute;left:0;top:0' });
      sv(svg, 'rect', { width: W, height: H, fill: C.sky });
      far = sv(svg, 'g', {});
      sv(far, 'rect', { y: 760, width: W, height: 400, fill: C.sky2 });
      const cp = sv(svg, 'clipPath', { id: 'sunc' }); sv(cp, 'circle', { r: 128 }); sun = sv(far, 'g', { transform: 'translate(810 520)' }); const sg = sv(sun, 'g', { 'clip-path': 'url(#sunc)' }); sv(sg, 'circle', { r: 128, fill: C.sun2 }); sv(sg, 'circle', { r: 132, cx: 26, cy: 26, fill: C.sun }); sv(sg, 'circle', { r: 132, cx: 62, cy: 62, fill: '#eaa52f' });
      // curva de crescimento (aparece no fim) no céu
      curve = sv(_ps, 'path', { d: 'M 120 1000 C 420 990 640 900 760 760 C 850 650 900 520 960 360', fill: 'none', stroke: C.red, 'stroke-width': 14, 'stroke-linecap': 'round' }); curveL = curve.getTotalLength(); curve.setAttribute('stroke-dasharray', `${curveL} ${curveL}`); curve.setAttribute('stroke-dashoffset', curveL);
      this.cdots = [];
      sv(far, 'path', { d: 'M -20 1010 C 180 930 360 950 520 990 C 700 1035 880 930 1100 960 L 1100 1200 L -20 1200 Z', fill: C.hill1 });
      sv(far, 'path', { d: 'M -20 1060 C 200 1010 420 1050 600 1040 C 780 1030 930 990 1100 1020 L 1100 1200 L -20 1200 Z', fill: C.hill2 });
      world = sv(svg, 'g', {});
      sv(world, 'rect', { x: -500, y: 1080, width: 2080, height: 1500, fill: C.gr });
      [[130, 1235, 1], [330, 1570, .8], [860, 1185, 1.1], [930, 1470, .8], [640, 1525, .9], [90, 1560, .7]].forEach(([x, y, k]) => { const tf = sv(world, 'g', { transform: `translate(${x} ${y}) scale(${k})` }); sv(tf, 'path', { d: 'M -30 0 C -26 -30 -20 -46 -14 -58 C -10 -36 -6 -18 -2 0 Z', fill: C.gr2 }); sv(tf, 'path', { d: 'M -8 0 C -4 -40 2 -64 10 -80 C 12 -50 14 -24 16 0 Z', fill: C.lf2 }); sv(tf, 'path', { d: 'M 10 0 C 16 -26 26 -40 36 -50 C 32 -30 30 -14 30 0 Z', fill: C.gr2 }); });
      [[210, 1190, 20], [880, 1400, 16], [520, 1600, 18]].forEach(([x, y, r]) => { sv(world, 'ellipse', { cx: x, cy: y, rx: r * 1.4, ry: r, fill: '#557d68' }); sv(world, 'ellipse', { cx: x - r * .25, cy: y - r * .3, rx: r * .9, ry: r * .5, fill: '#6f9480' }); });
      sv(world, 'path', { d: 'M -500 1095 C -200 1080 260 1060 540 1062 C 820 1060 1300 1080 1580 1095 L 1580 1150 C 1100 1128 300 1125 -500 1150 Z', fill: C.gr2 });
      // árvore
      tree.g = sv(world, 'g', { transform: 'translate(540 1112)' });
      tree.trunk = sv(tree.g, 'path', { fill: C.tr }); tree.trunk2 = sv(tree.g, 'path', { fill: C.tr2 });
      tree.br = [sv(tree.g, 'path', { stroke: C.tr, 'stroke-linecap': 'round', fill: 'none' }), sv(tree.g, 'path', { stroke: C.tr, 'stroke-linecap': 'round', fill: 'none' }), sv(tree.g, 'path', { stroke: C.tr2, 'stroke-linecap': 'round', fill: 'none' })];
      tree.crown = sv(tree.g, 'g', {});
      tree.blobs = [[0, -1, 1, C.lf1], [-.62, -.78, .78, C.lf1], [.62, -.8, .76, C.lf1], [-.3, -1.32, .8, C.lf2], [.36, -1.3, .78, C.lf2], [0, -1.62, .66, C.lf2], [-.42, -1.5, .4, C.lf3], [.12, -1.86, .34, C.lf3], [-.78, -.98, .34, C.lf3]].map(([x, y, r, c]) => ({ x, y, r, el: sv(tree.crown, 'circle', { fill: c }) }));
      tree.sprout = sv(tree.g, 'g', {}); sv(tree.sprout, 'path', { d: 'M 0 0 C 0 -30 2 -60 0 -88', stroke: C.lf1, 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }); sv(tree.sprout, 'path', { d: 'M 0 -70 C -30 -96 -70 -92 -86 -70 C -60 -56 -26 -56 0 -70 Z', fill: C.lf2 }); sv(tree.sprout, 'path', { d: 'M 0 -80 C 26 -112 66 -112 84 -92 C 58 -72 24 -70 0 -80 Z', fill: C.lf3 });
      // monte de terra
      sv(world, 'ellipse', { cx: 540, cy: 1118, rx: 170, ry: 40, fill: C.soil }); sv(world, 'path', { d: 'M 380 1112 C 440 1082 640 1082 700 1112 C 640 1104 440 1104 380 1112 Z', fill: C.soil2 });
      // moedas na árvore (3 → 6 → 12)
      const W1 = [[-.55, -1.0], [.5, -1.08], [0, -1.55]], W2 = [], W3 = [];
      W1.forEach(([x, y], i) => [[-.26, .18], [.26, .2]].forEach(([dx, dy]) => W2.push([x + dx * (i === 2 ? 1.2 : 1), y + dy, x, y])));
      W2.forEach(([x, y], i) => [[-.14, -.16], [.16, -.12]].forEach(([dx, dy]) => W3.push([x + dx, y + dy + (i % 2 ? .02 : 0), x, y])));
      [[W1, 4.5, .28], [W2, 7.0, .12], [W3, 8.25, .07]].forEach(([L, t0, st], w) => L.forEach(([x, y, px, py], i) => { const g = sv(tree.g, 'g', {}); coinSVG(g, w === 2 ? 26 : 32); coins.push({ x, y, t0: t0 + i * st, g, px, py, w }); if (w) twigs.push({ el: sv(tree.g, 'path', { stroke: C.tr2, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none' }), x, y, px, py, t0: t0 + i * st - .12 }); }));
      twigs.forEach(tw => tree.g.insertBefore(tw.el, tree.crown.nextSibling));
      // calendário
      cal = sv(svg, 'g', { transform: 'translate(170 290)' });
      sv(cal, 'rect', { x: -6, y: 8, width: 212, height: 232, rx: 22, fill: '#000', opacity: .08 });
      sv(cal, 'rect', { width: 200, height: 224, rx: 22, fill: C.cream }); sv(cal, 'path', { d: 'M 0 22 A 22 22 0 0 1 22 0 H 178 A 22 22 0 0 1 200 22 V 64 H 0 Z', fill: C.red });
      [50, 150].forEach(x => sv(cal, 'rect', { x: x - 7, y: -16, width: 14, height: 40, rx: 7, fill: C.ink }));
      calTxt = sv(cal, 'text', { x: 100, y: 168, 'text-anchor': 'middle', 'font-family': 'Montserrat', 'font-weight': 800, 'font-size': 72, fill: C.ink }); calTxt.textContent = 'JAN';
      calPage = sv(cal, 'g', {}); sv(calPage, 'rect', { y: 64, width: 200, height: 160, fill: C.cream }); sv(calPage, 'rect', { y: 64, width: 200, height: 26, fill: '#000', opacity: .06 }); this.calPT = sv(calPage, 'text', { x: 100, y: 168, 'text-anchor': 'middle', 'font-family': 'Montserrat', 'font-weight': 800, 'font-size': 72, fill: C.ink });
      // mão + moeda caindo
      hand = sv(svg, 'g', {});
      sv(hand, 'path', { d: 'M 120 -40 L 330 -90 L 360 30 L 150 70 Z', fill: C.red }); sv(hand, 'path', { d: 'M 120 -40 L 330 -90 L 338 -60 L 128 -12 Z', fill: C.red2 });
      sv(hand, 'path', { d: 'M 130 -36 C 90 -40 40 -36 10 -18 C -6 -8 -4 10 14 12 C 34 14 60 6 78 4 C 70 20 62 36 70 48 C 80 60 110 56 150 62 Z', fill: C.skin });
      sv(hand, 'path', { d: 'M 14 12 C 34 14 60 6 78 4 C 70 20 62 36 70 48 C 50 40 30 26 14 12 Z', fill: C.skin2 });
      this.handCoin = sv(hand, 'g', { transform: 'translate(16 30)' }); coinSVG(this.handCoin, 30);
      coinFall = sv(svg, 'g', {}); coinSVG(coinFall, 30);
      // grão leve (3–6%)
      add(root, `<canvas class="full" width="540" height="960" style="opacity:.05;mix-blend-mode:multiply" id="gr"></canvas>`);
      const gc = root.querySelector('#gr').getContext('2d'); const id = gc.createImageData(540, 960); for (let i = 0; i < id.data.length; i += 4) { const v = rnd(i * .13) * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gc.putImageData(id, 0, 0);
      const cap = add(root, '<div class="abs" style="left:60px;right:60px;top:1365px;text-align:center;font:800 64px Montserrat;color:#fffaf0;letter-spacing:-.02em;line-height:1.1"></div>'); if (window.KIT) cap.style.display = 'none';   // na Máquina a legenda é a do motor
      caps = [[.2, 1.5, 'Todo mês,'], [1.5, 3.35, 'você <span style="color:#f7cf6b">planta</span> um pouco.'], [3.4, 5.0, 'O dinheiro'], [5.0, 6.65, '<span style="color:#f7cf6b">rende</span>…'], [6.7, 8.4, 'e o rendimento'], [8.4, 10.4, '<span style="color:#f7cf6b">rende de novo</span>.']].map(([a, b, h]) => ({ a, b, el: add(cap, `<div class="abs" style="left:0;right:0;top:0">${h}</div>`) }));
      [[.95, 'drop', .35], [1.0, 'thud', .3], [1.3, 'pop', .3], [2.25, 'drop', .3], [2.3, 'thud', .25], [3.5, 'swish', .25], [4.5, 'coin', .3], [4.78, 'coin', .25], [5.06, 'coin', .25], [7.0, 'coin', .3], [7.36, 'coin', .25], [7.72, 'coin', .25], [8.25, 'shimmer', .3], [8.6, 'coin', .2], [9.0, 'riser', .2], [9.6, 'ding', .35]].forEach(([t, n, v]) => cue(t, n, v));
      [0, .45, 1.6, 2.95, 3.6, 4.2, 4.8, 5.4, 6.0, 6.6, 7.2, 7.8].forEach((t, i) => this.flips = (this.flips || []).concat([t]));
      return true;
    },
    seek(t) {
      // câmera: sobe um pouco quando a árvore cresce (paralaxe: fundo anda menos)
      const up = 110 * E.io(p(t, 3.4, 3.2)) + 40 * E.io(p(t, 7.0, 3));
      world.setAttribute('transform', `translate(0 ${up.toFixed(1)}) translate(540 1100) scale(${(1 - .05 * E.io(p(t, 6.6, 3.4))).toFixed(4)}) translate(-540 -1100)`);
      far.setAttribute('transform', `translate(0 ${(up * .4).toFixed(1)})`);
      sun.setAttribute('transform', `translate(810 ${(520 - 40 * E.io(p(t, 0, 10.3))).toFixed(1)}) scale(${(1 + .04 * Math.sin(t * 1.3)).toFixed(4)})`);
      // calendário: vira o mês (cada vez mais rápido)
      const fl = this.flips; let k = 0; for (let i = 0; i < fl.length; i++) if (t >= fl[i]) k = i;
      const u = cl((t - fl[k]) / .28); calTxt.textContent = MONTHS[k % 12]; this.calPT.textContent = MONTHS[Math.max(0, k - 1) % 12];
      calPage.setAttribute('opacity', u < 1 && k > 0 ? 1 : 0); calPage.setAttribute('transform', `translate(0 64) scale(1 ${(1 - E.i(u)).toFixed(3)}) translate(0 -64)`);
      // mão entra, solta a moeda (2 vezes), sai
      const drops = [[.35, .95], [1.75, 2.25]]; let hx = 1300, hy = 700, holding = false;
      drops.forEach(([a, b], i) => { if (t >= a - .4 && t < b + .5) { const inU = E.o(p(t, a - .4, .4)), outU = E.i(p(t, b + .05, .45)); hx = lerp(1250, 590, inU) + 700 * outU; hy = lerp(620, 760, inU) - 120 * outU; holding = t < b; } });
      hand.setAttribute('transform', `translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(-8)`); this.handCoin.setAttribute('opacity', holding ? 1 : 0);
      let cf = null; drops.forEach(([a, b]) => { if (t >= b && t < b + .42) cf = b; });
      if (cf !== null) { const v = p(t, cf, .32), y = lerp(790, 1100 + up, E.i(v)); coinFall.setAttribute('opacity', v < 1 ? 1 : 1 - p(t, cf + .32, .1)); coinFall.setAttribute('transform', `translate(${lerp(606, 545, v).toFixed(1)} ${y.toFixed(1)}) rotate(${(v * 200).toFixed(0)}) scale(${(1 - .5 * p(t, cf + .3, .1)).toFixed(3)})`); } else coinFall.setAttribute('opacity', 0);
      // planta → árvore
      const sp = E.back(p(t, 1.05, .45)) * (1 - p(t, 3.55, .3)) + .25 * E.back(p(t, 2.35, .35)) * (1 - p(t, 3.55, .3));
      tree.sprout.setAttribute('transform', `scale(${(sp * .85 + (t > 2.35 ? .15 : 0) * (1 - p(t, 3.55, .3))).toFixed(3)})`);
      const g = E.o(p(t, 3.45, 1.9)) * .72 + E.o(p(t, 6.75, 2.4)) * .28, Ht = 470 * g, tw = 16 + 34 * g;
      tree.trunk.setAttribute('d', g > 0 ? `M ${-tw} 0 C ${-tw * .7} ${-Ht * .4} ${-tw * .45} ${-Ht * .8} ${-tw * .3} ${-Ht} L ${tw * .3} ${-Ht} C ${tw * .45} ${-Ht * .8} ${tw * .7} ${-Ht * .4} ${tw} 0 Z` : '');
      tree.trunk2.setAttribute('d', g > 0 ? `M ${tw * .15} 0 C ${tw * .2} ${-Ht * .4} ${tw * .2} ${-Ht * .8} ${tw * .1} ${-Ht} L ${tw * .3} ${-Ht} C ${tw * .45} ${-Ht * .8} ${tw * .7} ${-Ht * .4} ${tw} 0 Z` : '');
      const R = 210 * g; [[-1, .62], [1, .58], [-.3, .82]].forEach(([s, h], i) => { tree.br[i].setAttribute('d', g > .25 ? `M 0 ${-Ht * h} Q ${s * R * .3} ${-Ht * h - R * .3} ${s * R * .6} ${-Ht * h - R * .55}` : ''); tree.br[i].setAttribute('stroke-width', (8 + 16 * g).toFixed(1)); });
      const cr = E.back(p(t, 3.75, 1.2)) * .75 + E.back(p(t, 6.8, 1.6)) * .25;
      tree.blobs.forEach(b => { b.el.setAttribute('cx', (b.x * 240 * cr).toFixed(1)); b.el.setAttribute('cy', (-Ht * .55 + b.y * 240 * cr).toFixed(1)); b.el.setAttribute('r', Math.max(0, b.r * 160 * cr).toFixed(1)); });
      coins.forEach(c => { const u = E.back(p(t, c.t0, .32)); const x = c.x * 240 * cr, y = -Ht * .55 + c.y * 240 * cr; c.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${u.toFixed(3)}) rotate(${(Math.sin(t * 2 + c.x * 5) * 6).toFixed(1)})`); });
      twigs.forEach(tw => { const u = E.o(p(t, tw.t0, .3)); const x0 = tw.px * 240 * cr, y0 = -Ht * .55 + tw.py * 240 * cr, x1 = tw.x * 240 * cr, y1 = -Ht * .55 + tw.y * 240 * cr; tw.el.setAttribute('d', u > 0 ? `M ${x0.toFixed(1)} ${y0.toFixed(1)} L ${lerp(x0, x1, u).toFixed(1)} ${lerp(y0, y1, u).toFixed(1)}` : ''); });
      // curva de crescimento no céu
      const cu = E.io(p(t, 8.3, 1.4)); curve.setAttribute('stroke-dashoffset', (curveL * (1 - cu)).toFixed(1)); this.cdots.forEach((d, i) => d.setAttribute('r', (11 * E.back(p(t, 8.3 + i * .25, .3))).toFixed(1)));
      caps.forEach(c => { const u = p(t, c.a, .26), o = t < c.a || t >= c.b ? 0 : Math.min(E.o(u), 1 - p(t, c.b - .12, .12)); c.el.style.opacity = o.toFixed(3); c.el.style.transform = `translateY(${(26 * (1 - E.o(u))).toFixed(1)}px)`; });
    }
  };
})();
