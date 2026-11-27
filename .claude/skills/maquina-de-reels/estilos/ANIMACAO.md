<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilos 100% animação (v1.1)

Nesses estilos a tela inteira é animação feita em código, encenando a fala como uma pequena história. A pessoa nunca aparece (do vídeo, só a voz é usada).

| Template do site | Atalho | Pasta (`--estilo`) | Tipo | Em uma frase |
|---|---|---|---|---|
| Giz no Quadro | `/chalkboard` | `giz-no-quadro` | 2D | aula no quadro-verde, tudo desenhado a giz na hora da fala |
| Traço de Luz | `/glowsketch` | `traco-de-luz` | 2D | linhas pontilhadas luminosas no escuro, um destaque dourado |
| Linhas Brancas | `/linhasbrancas` | `linhas-brancas` | 2D | arte conceitual em linhas brancas e pontos sobre preto |
| Ilustração Flat | `/flatvector` | `vetor-flat` | 2D | ilustração editorial chapada, 2–3 tons por objeto |
| Quadrinhos | `/comicart` | `quadrinhos` | 2D | gibi: tinta grossa, Ben-Day, painéis, onomatopeias |
| Pixel Art Animado | `/pixelart` | `pixel-animado` | 2D | cena 16-bit desenhada pixel por pixel, câmera passeando |
| Retrô 3D | `/retro3d` | `retro-3d` | 3D | cutscene de game antigo, low-poly, render pequeno |
| Cinema 3D | `/cgimotion` | `cinema-3d` | 3D | comercial de cinema, materiais reais e luz de estúdio |
| Blocos de Montar | `/blocos` | `blocos` | 3D | tudo montado com blocos de brinquedo, peça por peça |
| Explicador 3D | `/explicador3d` | `explicador-3d` | 3D | 3D macio e didático, corte que mostra como funciona |
| Animação Premium | `/premium` | `animacao-premium` | 2D | ilustração de livro premium, volume, brilho e materiais reais |
| Desenho | `/desenho` | `desenho` | 3D | bonecos brancos em palco preto com chão espelhado |

O aluno pode pedir pelo nome, pelo atalho ("/chalkboard: [roteiro]") ou mandar o `.md` do template.
"Pixel Art Animado" (`/pixelart`) é diferente do template "Pixel Art" (`pixel-art`, com o vídeo da pessoa na moldura). Se o aluno disser só "pixel art" sem vídeo, use `pixel-animado`.

## 1. Entrada
- **Vídeo ou áudio com a voz:** fluxo normal (`novo … --estilo <pasta>`). A pessoa não aparece.
- **Roteiro ou só uma ideia (sem voz):** se for ideia, escreva um roteiro curto (15–40 s, frases curtas, gancho na 1ª frase) e mostre ao aluno. Depois:
  `maquina.py semvoz roteiro.txt --pasta <pasta Reels> --estilo <pasta> [--ritmo 2.6]` (ritmo = palavras por segundo).
  Sai com legenda e efeitos sonoros, sem voz, a −18 LUFS. Se o aluno gravar a voz depois, refaça com `novo`.

## 2. Plano (storyboard) — mostre e espere o "pode seguir"
`maquina.py plano <proj>` já monta o plano certo: **uma cena própria `filme`** cobrindo o vídeo inteiro (um mundo, uma câmera, cortes internos). Escreva o storyboard frase → ação:
> 0,0 s "Por que o céu é azul?" → o giz desenha o sol e o céu · 2,1 s "A luz do sol tem todas as cores" → raios coloridos saem do sol · …
Cada frase tem uma ação visível no tempo da palavra. Nunca repita a mesma ação/enquadramento.

## 3. Montar a cena (`.trabalho/cenas.js`)
O estilo já carrega o kit (`"libs": ["kit"]`, e `"three"` nos 3D). Uma cena do kit é `{ init(raiz, ctx), seek(t) }`:
```js
const FILME = (() => {
  let ...;                                    // objetos da cena
  return {
    init(raiz, ctx) {                         // monta tudo uma vez (raiz = 1080×1920)
      const t1 = ctx.rel(4);                  // tempo da palavra 4, contado do começo da cena
      cue(t1, 'giz', .5);                     // efeito sonoro nesse tempo
    },
    seek(t) { /* desenha o quadro do tempo t (segundos desde o começo da cena) */ }
  };
})();
window.CENA = { filme(ctx) { KIT.cena(FILME, ctx); } };
```
- **Comece pelo `estilos/<pasta>/exemplo.js`**: é uma cena de 10 s aprovada, no nível exigido. Leia inteira, copie a estrutura e as técnicas, troque o conteúdo pela história do aluno.
- Fala: `ctx.rel(i)` (tempo da palavra i), `ctx.acha(/regex/)` (índice da 1ª palavra que casa), `MQ.WORDS`, `ctx.b - ctx.a` (duração).
- Ajudantes (globais): `cl`, `lerp`, `p(t, a, dur)` (0→1), `E.o/o5/io/i/s/back/el` (curvas), `rnd(semente)`, `add(pai, html)`, `sv(pai, tag, attrs)`, `pathPts(d, passo)`, `cue(t, som, vol)`, `fr(t)` (nº do quadro), `KIT.mundo(nome, criar)` (cria uma vez e reaproveita).
- **3D:** um renderer só (`new THREE.WebGLRenderer({canvas, preserveDrawingBuffer: true})`), render dentro do `seek`. Em 9:16 o campo horizontal é estreito: afaste a câmera e confira o enquadramento na prévia.
- **Determinístico:** tudo é função de `t`. Nada de `Math.random`, `Date`, `setTimeout`, `requestAnimationFrame`. Aleatório = `rnd(semente)`.
- **Área segura:** o que importa entre y 230 e 1240 e x 60–1020; a legenda do motor fica sozinha na faixa dela (veja o `estilo.md`); na metade de baixo nada passa de x 960.
- **Nunca parado:** câmera respira, objetos vivos; nada parado mais de 0,6 s.
- **Sons** (`cue`): o som real de cada ação visível, discreto: key tick click pop pop2 swish whoosh zoomin rec ding cut drop snap rewind error shot boom shatter whistle blip notif coin riser impact stamp thud shimmer zap spin giz.
- Sem roxo. Sem logos/marcas/nomes de outros criadores (logo só se a marca for citada na fala).

## 4. Prévia, revisão, final
- `maquina.py previa <proj>` → `maquina.py revisar <proj>` → **abra as folhas em tamanho grande** e confira o "Reprovado se" do `estilo.md`. Corrija e repita.
- **Tempo:** 2D ≈ normal; 3D ≈ 1–3 s por quadro (30 s de vídeo ≈ 15–45 min no computador; na nuvem/celular, mais). Avise o aluno antes e faça a prévia primeiro.
- `maquina.py render <proj>` → `reels-final.mp4`.
- **Capa:** escolha o quadro mais forte e rode `maquina.py capa <proj> --titulo "…" --quadro <segundo>` (o quadro vira o fundo, título no estilo).
