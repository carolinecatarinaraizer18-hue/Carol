/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — Millions Empreendimentos Digitais LTDA. Licença pessoal e intransferível. Proibida a revenda, redistribuição ou compartilhamento. */
// Kit dos estilos 100% animação (Giz no Quadro, Traço de Luz, Linhas Brancas, Vetor Flat, Quadrinhos, Pixel Animado,
// Retrô 3D, Cinema 3D, Blocos de Montar, Explicador 3D, Desenho). Carregue com "libs": ["kit"] (e "three" nos estilos 3D).
// Uma cena do kit é um objeto { init(raiz, ctx), seek(t, tAbs) } — t em segundos desde o começo da cena, tudo determinístico.
(() => {
  'use strict';
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u;
  const p = (t, a, d) => cl((t - a) / d);
  const E = {
    o: u => 1 - Math.pow(1 - u, 3), o5: u => 1 - Math.pow(1 - u, 5), io: u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, i: u => u * u * u, s: u => .5 - .5 * Math.cos(Math.PI * u),
    back: (u, s = 1.7) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2),
    el: u => u <= 0 ? 0 : u >= 1 ? 1 : Math.pow(2, -10 * u) * Math.sin((u * 10 - .75) * 2 * Math.PI / 3) + 1
  };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const add = (par, html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); const e = d.firstElementChild; par.appendChild(e); return e; };
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (par, tag, at = {}) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); par.appendChild(e); return e; };
  let _ps = null;
  const pathPts = (d, step = 4) => {
    if (!_ps) { _ps = document.createElementNS(NS, 'svg'); _ps.style.cssText = 'position:absolute;width:0;height:0'; document.documentElement.appendChild(_ps); }
    const pa = sv(_ps, 'path', { d }); const L = pa.getTotalLength(); const n = Math.max(2, Math.ceil(L / step)); const out = [];
    for (let i = 0; i <= n; i++) { const q = pa.getPointAtLength(L * i / n); out.push([q.x, q.y]); }
    pa.remove(); return out;
  };
  const FPS = 30, fr = t => Math.floor(t * FPS + 1e-6);
  let T0 = 0;
  // efeito sonoro no tempo da cena (vai pro mixador da Máquina, discreto e abaixo da voz)
  const cue = (t, n, v = .5) => { if (window.MQ) window.MQ.sfx(n, T0 + t, v); };

  // classes que as cenas do kit usam
  const css = document.createElement('style');
  css.textContent = '.kit-cena .abs{position:absolute}.kit-cena canvas.full{position:absolute;left:0;top:0;width:1080px;height:1920px}';
  document.head.appendChild(css);
  // fontes dos estilos: pedidas já, pra o motor só começar quando estiverem prontas
  ['Inter', 'Montserrat', 'Press Start 2P', 'Bangers', 'Fredoka', 'Kalam', 'Silkscreen', 'Instrument Serif'].forEach(f => {
    try { document.fonts.load(`700 40px "${f}"`); document.fonts.load(`400 40px "${f}"`); } catch (e) { }
  });

  const _mundos = {};
  const KIT = {
    cl, lerp, p, E, rnd, add, sv, NS, pathPts, FPS, fr, cue,
    // coloca uma cena do kit na tela entre ctx.a e ctx.b, em tela cheia (1080x1920). A tela cheia é fundo (dec);
    // marque com data-importante os textos/rótulos/objetos HTML-SVG que o revisor deve conferir na área segura.
    cena(cena, ctx, o = {}) {
      const M = window.MQ;
      const raiz = M.el(M[o.camada || 'PALCOS'], `<div class="abs kit-cena dec" style="left:0;top:0;width:${M.W}px;height:${M.H}px;overflow:hidden"></div>`);
      M.win(raiz, ctx.a, ctx.b);
      // T(i) relativo: tempo da palavra i medido do começo da cena
      ctx.rel = i => ctx.T(i) - ctx.a;
      M.LATE.push(() => { T0 = ctx.a; try { cena.init(raiz, ctx); } catch (e) { console.error('kit init: ' + e.message + ' ' + e.stack); } });
      let ok = true;
      M.up(t => {
        if (!ok || t < ctx.a - .001 || t >= ctx.b + .001) return;
        try { cena.seek(Math.max(0, t - ctx.a), t); } catch (e) { ok = false; console.error('kit seek: ' + e.message + ' ' + e.stack); }
      });
      return raiz;
    },
    // um mundo (renderer three.js, texturas pesadas) criado uma vez e reaproveitado por várias cenas
    mundo(nome, criar) { return _mundos[nome] || (_mundos[nome] = criar()); }
  };
  window.KIT = KIT;
  // os exemplos usam os ajudantes soltos (cl, lerp, p, E, rnd, add, sv, pathPts, cue…)
  Object.assign(window, { cl, lerp, p, E, rnd, add, sv, NS, pathPts, FPS, fr, cue });
})();
