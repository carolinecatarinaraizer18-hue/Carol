# Estilo: Animação Premium (`/premium`) — 100% animação, 2D (Canvas)

Template do site trazido pela aluna (original em `template-original.md` — **leia inteiro antes de montar**; ele manda).
Ilustração de livro premium no nível "polish": cada objeto com volume, brilho, sombra e textura, tudo em código, quadro a quadro.
Pasta: `animacao-premium` · Leia antes: `estilos/ANIMACAO.md`. Antes do estilo: cortar pausas, erros e repetições (fluxo normal).

## Visual (inegociável)
- **Acabamento de toda superfície, nesta ordem:** cor base → degradê de volume (luz de cima à esquerda: claro/médio/escuro) → hachura fina só no lado da sombra → brilho especular (elipse branca suave) → luz de borda quente no lado oposto → contorno de tinta #1E1612, 3–5 px, `lineJoin/lineCap = 'round'`, espessura constante → sombra de contato suave no chão. Cor chapada = inacabado.
- **Materiais:** vidro (radial claro + reflexo curvo + borda brilhante), metal (faixas claro-escuro), madeira (degradê + veios ondulados + nós), couro (poros, costura tracejada, botão de metal), kraft, cerâmica com reflexo, folhas com nervura clara, cortiça granulada.
- **Pessoas:** pele em degradê, orelhas, nariz, sobrancelha, olhos com brilho que piscam, bochecha rosada; cabelos variados com reflexo; roupa com costura/gola/cordão. Multidão em fileiras com perspectiva. Nunca personagem bolha.
- **Lugar:** parede listrada com faixas de luz na diagonal, cortiça com post-its (canto dobrado, alfinete brilhante), mesa de madeira com caderno, lápis, caneca com vapor, planta. Fundo, meio e primeiro plano. Objeto principal ≥ metade da largura.
- Paleta viva e limpa pelo assunto (azul-claro, madeira, amarelo de luz, verde, vermelho, laranja). Nunca roxo.
- Desenhe num `<canvas>` 1080×1920 dentro de `seek(t)` (redesenha o quadro todo a cada t; determinístico, `rnd(semente)` para texturas).

## Movimento
- Entradas com escala e overshoot (`E.back`) que assenta e **para de tremer**.
- **Câmera que anda pelo mundo** (um mundo só, `translate/scale` no canvas): recua pra revelar, desce pra próxima cena, aproxima no detalhe — sempre com aceleração e freio (`E.io`).
- Física de desenho animado: antecipação, pulo em arco, carimbo com tremor, elástico que volta, moeda girando com reflexo.
- Efeitos: raios em volta do que acende, anel que expande, faíscas, corações subindo, linhas de velocidade.
- Cada ação no tempo exato da palavra (`ctx.rel(i)`, `ctx.acha(/…/)`); nada parado > 0,5 s. Desenhe literalmente o que a aluna fala, nunca cena genérica.

## Legenda
A do motor, já configurada no `estilo.json`: pílula escura de vidro (preto 86%, borda clara fina, sombra suave), Inter Tight 800 ~56 px, **toda branca, sem cor de destaque** (não marque `chave` com cor). Fica em y ≈ 1310: objeto principal entre y 230 e 1240.
No fim do vídeo: o nome do assunto aparece **digitado grande, com cursor piscando e um sublinhado** (desenhe isso na cena, acima da faixa da legenda).

## Som
Sem música. Poucos efeitos, bem abaixo da voz, ~0,03 s antes do contato: `pop` quando surge, `shimmer`/`ding` quando acende, `stamp`/`thud` no carimbo, `spin` no elástico, `click` quando fecha, `whoosh` na câmera. Final −14 LUFS (o motor faz).

## Limites do motor (avise se a aluna perguntar)
- O motor renderiza a 30 fps (o template pede 24); fica igual ou mais fluido.
- A palavra atual "100% branca e anteriores apagadas" depende da legenda do motor; ela mostra até 3 palavras por vez, todas brancas.

## Reprovado se
Vetor liso sem volume; cor chapada; contorno irregular; personagem bolha; fundo vazio; legenda colorida ou grande demais. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
