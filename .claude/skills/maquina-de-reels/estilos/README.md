<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilos (Bônus 03 — templates)

| Nº | Template do site | Pasta (`--estilo`) | Em uma frase | Modos de tela |
|---|---|---|---|---|
| 01 | Clean Branco | `clean-branco` | claro e limpo, cards de app em cima, vídeo embaixo, pílula na divisa | `cam`, `split`, `anim` |
| 02 | Editorial Zine | `editorial-zine` | papel creme, serifa itálica, colagem com fita, vídeo embaixo, tarja preta | `cam`, `split`, `anim` |
| 03 | Papel Split | `papel-split` | papel cinza-claro, palavra gigante preta, você embaixo com etiqueta mono | `anim`, `split` |
| 04 | Pixel Art | `pixel-art` | videogame retrô, HUD com vidas e pontos, moldura, legenda digitando | `cam`, `moldura`, `anim` |
| 05 | Simples | `simples` | só cortes, punch-in a cada frase e legenda forte | `cam` |
| 06 | Seleção Azul | `selecao-azul` | minimalista, um ícone brilhante por vez, escuro → claro → escuro | `anim` |
| 07 | Lime Split | `lime-split` | escuro com verde-limão, 80% animação, 10% split, 10% você recortado | `anim`, `split`, `pessoa` |
| 08 | Tutorial de Tela | `tutorial-de-tela` | janela de app grande com cursor e linha do tempo, você no canto | `tela`, `anim` |
| 09 | Desenho | `desenho` | bonecos 3D brancos num palco preto com chão espelhado, comparação → revelação, texto pixel no topo | `anim` |
| — | estilo do aluno | `livre` + `estilos/<nome>/estilo.json` | criado na Aula 5 a partir de 3 referências | conforme `layouts` |

O aluno pode mandar o `.md` do template baixado no site (ex.: "# Template: Lime Split"): é só usar a pasta correspondente.
Misturar ("usa o Pixel Art mas com a cor verde"): estilo + `"cores": {"acc": "#22C55E"}` no `projeto.json`.
Sem vídeo (só áudio): todos os estilos viram 100% animação.
Formatos 4:5 e 16:9: os estilos se adaptam (split vira lado a lado em 16:9); confira na revisão.

## Estilos de animação 100% (v1.1 · templates 10 a 19 do site)

Só a voz do aluno; a tela é 100% animação feita em código (three.js no 3D, SVG/Canvas no 2D). Cada pasta tem `estilo.md` (regras), `estilo.json` (legenda, fundo, sons), `exemplo.js` (cena de 10 s aprovada: ler inteira antes de escrever) e `capa.json`. Leia antes `estilos/ANIMACAO.md`.

| Nº | Template do site | Pasta (`--estilo`) | Atalho | Em uma frase | Modos |
|---|---|---|---|---|---|
| 10 | Blocos de Montar | `blocos` | `/blocos` | Tudo montado com blocos de brinquedo de plástico: peças com pinos, encaixes e brilho de plástico injetado, montando a história bloco por bloco. | `anim` |
| 11 | Cinema 3D | `cinema-3d` | `/cgimotion` | Comercial de cinema em 3D: materiais reais (metal, madeira, vidro, tecido), luz de estúdio pensada, profundidade e câmera elegante. | `anim` |
| 12 | Explicador 3D | `explicador-3d` | `/explicador3d` | Explicador 3D arredondado e didático: objetos macios tipo vinil/massinha, luz suave, cortes que mostram como a coisa funciona por dentro. | `anim` |
| 13 | Giz no Quadro | `giz-no-quadro` | `/chalkboard` | Aula no quadro-verde: tudo é desenhado a giz na hora da fala (diagramas, setas, fórmulas, objetos), com traço quebrado e poeira de giz. | `anim` |
| 14 | Linhas Brancas | `linhas-brancas` | `/linhasbrancas` | Arte conceitual minimalista: linhas brancas finas e pontos sobre preto puro, muito espaço vazio, ideias explicadas com diagramas simples. | `anim` |
| 15 | Pixel Art Animado | `pixel-animado` | `/pixelart` | Cena de jogo 16-bit desenhada pixel por pixel: cenário em camadas, personagens com silhueta clara, luz e pontilhado de verdade (não é filtro). | `anim` |
| 16 | Quadrinhos | `quadrinhos` | `/comicart` | Página de gibi em movimento: tinta preta grossa, cores chapadas de impressão, pontinhos Ben-Day, painéis, onomatopeias e poses fortes. | `anim` |
| 17 | Retrô 3D | `retro-3d` | `/retro3d` | Cutscene de videogame dos anos 2000: 3D low-poly, texturas pequenas, luz simples, render em baixa resolução ampliado, cores de 15 bits. | `anim` |
| 18 | Traço de Luz | `traco-de-luz` | `/glowsketch` | Fundo quase preto e o assunto desenhado com linhas pontilhadas luminosas, como um esboço de luz; um único destaque dourado mostra o que importa. | `anim` |
| 19 | Ilustração Flat | `vetor-flat` | `/flatvector` | Ilustração editorial chapada: formas grandes e limpas, 2–3 tons por objeto, quase sem contorno, paleta curta escolhida pelo assunto. | `anim` |
| 20 | Animação Premium | `animacao-premium` | `/premium` | Ilustração de livro premium nível "polish": volume, brilho, hachura, materiais reais, câmera que anda pelo mundo, legenda em pílula de vidro escura. | `anim` |

O aluno pode pedir pelo atalho ("faz no /chalkboard"), pelo nome do template ou mandando o `.md` baixado no site.
