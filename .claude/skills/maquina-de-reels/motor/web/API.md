<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# API de cena (para cenas próprias da IA)

O motor (`motor.js`, compilado — não edite) desenha cada quadro em função do tempo `t` (segundos). **Tudo precisa ser determinístico**: nada de `setTimeout`, `setInterval`, `requestAnimationFrame` ou `Date`. Você declara o que acontece em cada tempo e o motor busca (`seek(t)`) cada quadro.

## Onde escrever
`<projeto>/.trabalho/cenas.js` — carregado depois do estilo:
```js
window.CENA = {
  meuGrafico(ctx) {            // usado no plano: {"de": 12, "modo": "anim", "custom": "meuGrafico"}
    const M = MQ, { el, E } = M;
    const r = M.C.palcoCheio();                         // área de animação padrão do formato
    const p = M.palco(r, ctx.a, ctx.b, { bw: 900, bh: 760 });   // caixa 900x760 escalada e visível de a até b
    const card = el(p.box, `<div class="mq-card" style="left:60px;top:80px;width:780px;height:520px"></div>`);
    M.entra(card, ctx.a + .02, 'sobe');                 // entrada com movimento (sobe|desce|pop|zoom|esq|dir|fade|pisca|gira|cai|flip)
    const n = el(card, `<div class="abs mq-num" style="left:40px;top:120px;font-size:200px"></div>`);
    M.conta(n, 0, 97, ctx.T(14), ctx.T(14) + .9, v => 'R$ ' + M.fmtNum(Math.round(v)));  // contador chega no valor na palavra 14
    M.sfx('coin', ctx.T(14) + .9, .5);
    M.sai(card, ctx.b - .2, 'fade');
  }
};
```
Ou registre um tipo reutilizável: `MQ.anim('meuTipo', {nome, quando, exemplo, gatilhos: [], params: '...'}, (box, params, ctx) => { ... })` e use `{"anim": {"tipo": "meuTipo"}}`.

## Tempo e fala
- `ctx.a`, `ctx.b`: início/fim da cena (s). `ctx.de`, `ctx.ate`: índices da 1ª/última palavra. `ctx.txt`: texto da cena.
- `MQ.T(i)`: um pouco antes da palavra i (use para disparar ações). `MQ.S(i)` início exato, `MQ.TE(i)` fim. `ctx.frac(q)`: tempo na fração q (0–1) da cena. `ctx.acha(/regex/)`: índice da 1ª palavra da cena que casa.
- `MQ.WORDS` ([{w,s,e}]), `MQ.DUR`, `MQ.W`, `MQ.H`, `MQ.vert` (9:16), `MQ.land` (16:9), `MQ.SAFE` (área segura).

## Movimento
- `MQ.K(el, inicial).to(t, {x,y,s,sx,sy,r,o,b,rx,ry}, dur, ease).float(amp, rot)`: trilha de keyframes (o=opacidade, b=desfoque, r=rotação, s=escala). Eases: `MQ.E.out|out5|in|io|back|back2|spring|sine|lin`.
- `MQ.entra(el, t, tipo, dur)`, `MQ.sai(el, t, tipo, dur)`, `MQ.win(el, a, b)` (visível só entre a e b), `MQ.up(t => {...})` (qualquer cálculo por quadro).
- `MQ.traco(pathSVG, t0, dur)` desenha um traço; `MQ.digita(el, texto, t0, t1)` digita com cursor e teclas; `MQ.embaralha(el, texto, t0)`; `MQ.conta(el, de, ate, t0, t1, fmt)`.
- Câmera: `MQ.punch(t, .05)`, `MQ.treme(t, 9, .3)`, `MQ.empurra(a, b, .04)`, `MQ.flash(t, .5)`.
- Som (sintetizado, mixado discreto): `MQ.sfx(nome, t, volume0a1)` — key tick click pop pop2 swish whoosh zoomin rec ding cut drop snap rewind error shot boom shatter whistle blip notif coin riser impact stamp thud shimmer zap spin.

## Peças visuais
- Classes: `.mq-card` (card do estilo), `.mq-t1` (título), `.mq-t2`, `.mq-txt`, `.mq-num`, `.mq-serif`, `.mq-mono`, `.mq-chip`, `.mq-muted`, `.abs` (absoluto). Variáveis CSS do estilo: `--bg --ink --muted --acc --acc2 --ok --bad --hl --card --card-ink --card2 --line --r --shadow --f-ui --f-display --f-serif --f-mono --sel`.
- `MQ.icone('nome-lucide', cor, espessura)` → SVG (lista em `lib/ICONES.txt`); `MQ.logo('slug')` → logo real em app tile (lista em `lib/LOGOS.txt`); `MQ.emoji('🔥')`.
- `MQ.avatar(px)` → foto do aluno (perfil) em círculo, ou iniciais. `MQ.avatarGenerico(px)` → ícone genérico para quem comenta.
- `MQ.cam(pai, css, {zoom, ay})` → o vídeo da pessoa dentro de qualquer elemento (celular, card), sempre sincronizado.
- `MQ.lib.card(pai, x, y, w, h)`, `MQ.lib.faisca(pai, cx, cy, t)`, `MQ.lib.anel(...)`, `MQ.lib.caixaVermelha(pai, x, y, w, h, t)`.
- Camadas: `MQ.FUNDO`, `MQ.ATRAS`, `MQ.PALCOS`, `MQ.FRENTE`, `MQ.HUD`, `MQ.SLOT` (entre o fundo do vídeo e a pessoa recortada — "palavras atrás de você").
- Elementos só decorativos (brilhos, partículas, linhas de divisa) levam a classe `dec` para o revisor não acusar área segura.

## Regras
Sem roxo · nada importante fora da área segura · legenda é do motor (não desenhe outra) · nunca repita o mesmo layout · teste com `maquina.py previa` e revise.

## Bibliotecas extras (opcionais, locais, sem internet)
- **GSAP 3.13** (sempre carregado): use `gsap.timeline({paused:true})` e, dentro de `MQ.up(t => tl.seek(t - inicio))`, para animar com GSAP de forma determinística. Plugins em `lib/` (CustomEase, DrawSVG, MotionPath, SplitText).
- **Three.js r160** e **Lottie 5.12**: ponha `"libs": ["three"]` e/ou `"libs": ["lottie"]` no `projeto.json`.
  - Three: crie o renderer com `preserveDrawingBuffer: true` e chame `renderer.render(cena, camera)` dentro de `MQ.up(t => ...)` com a posição calculada de `t`.
  - Lottie: `const a = lottie.loadAnimation({container, renderer: 'svg', autoplay: false, animationData})` e `MQ.up(t => a.goToAndStop((t - inicio) * 1000, false))`. JSON do Lottie só de fontes com licença livre.
- Licenças em `lib/*-LICENCA.txt`.
