<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Giz no Quadro (`/chalkboard`) — 100% animação, 2D (SVG/Canvas)

Aula no quadro-verde: tudo é desenhado a giz na hora da fala (diagramas, setas, fórmulas, objetos), com traço quebrado e poeira de giz.
Pasta: `giz-no-quadro` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **Quadro-verde de verdade:** fundo `#2f4538` → `#253a2e`, manchas de apagador, textura leve, fórmulas "fantasma" bem apagadas ao fundo. Bandeja de madeira só se ajudar a composição.
- **Traço de giz, não vetor:** cada linha é desenhada em **3 passadas** quase iguais (principal ~0,85 de opacidade + 2 mais finas ~0,45 com tremida de 1–2 px que muda a cada 2 quadros), bordas irregulares, grão "comendo" o traço (`destination-out`) e um brilho de poeira (cópia borrada bem fraca).
- **Desenhar pra existir:** os objetos aparecem sendo traçados (o traço segue o caminho), depois ganham hachura diagonal pra dar volume, setas, círculos em volta do que importa e anotações à mão.
- **Cores contidas:** giz marfim; no máximo 1–2 gizes de destaque (amarelo `#f2d16b`, azul-claro, rosa) só no que explica.
- Desenhe o que a fala cita (o sol, o avião, a célula, o gráfico do dinheiro), não bonequinho genérico com seta.

## Movimento
Traço desenhando no tempo da palavra, tremida de giz, hachura aparecendo, apagador limpando uma área quando o assunto muda, câmera aproximando devagar do que está sendo explicado.

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Kalam). Marque 1 palavra-chave por frase em `chave`. Fica na faixa de baixo (≈1290–1420): nada importante atrás dela (objeto principal entre y 230 e 1240).

## Som
`giz` em cada traço importante (o motor já espaça), `tick` em ponto/marcação, `swish` no apagador. Nada de whoosh digital.

## Exemplo pronto: `exemplo.js`
"Por que o céu é azul?": sol desenhado, raios de luz com as cores, moléculas do ar espalhando o azul, rótulos à mão. Veja `line/seg/arrow/circ/text` (registram traços), `drawStroke()` (3 passadas + tremida em dois), `mkGrain()`/`destination-out`, `dust()` (pó caindo da ponta) e o brilho `glow`.
É uma cena de 10 s aprovada, no nível que este estilo exige. **Leia inteira antes de escrever** e reaproveite as técnicas (material, traço, luz, câmera, ritmo); o assunto, os objetos e a história vêm da fala do aluno. Os tempos do exemplo são da demonstração: no vídeo do aluno use `ctx.rel(i)` (tempo da palavra i). A legenda que o exemplo desenha só aparece fora da Máquina; aqui a legenda é a do motor, já no visual do estilo.

## Reprovado se
Linha lisa de vetor; degradê; texto ilegível; tremida exagerada piscando; bandeja/moldura gigante tomando a tela; desenho genérico que não mostra o que foi dito. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
