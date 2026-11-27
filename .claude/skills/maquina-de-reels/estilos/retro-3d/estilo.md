<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Retrô 3D (`/retro3d`) — 100% animação, 3D (three.js)

Cutscene de videogame dos anos 2000: 3D low-poly, texturas pequenas, luz simples, render em baixa resolução ampliado, cores de 15 bits.
Pasta: `retro-3d` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **Low-poly de propósito:** caixas, cilindros de 5–8 lados, extrusões; materiais Lambert com `flatShading`; texturas de 16–64 px (fachada com janelas, rosto pintado 16×16).
- **Render pequeno:** WebGL em **270×480** (1/4 da saída) com `antialias:false`, depois cor de 15 bits (passos de 8 com pontilhado Bayer leve) e ampliação **bilinear** (suave) pra 1080×1920.
- Luz ambiente forte + 1 direcional, sombra "pintada" (disco escuro no chão), névoa só quando o lugar pede.
- **O lugar da história,** não sempre praça vazia ao entardecer: rua, quarto, escritório, escola…
- Personagem com roupa, cabelo e props que o identificam e que **são os mesmos em todos os planos.**

## Movimento
Linguagem de cutscene: planos com cortes secos (aberto → sobre o ombro → acompanhando), andar meio mecânico, cabeça virando, câmera empurrando devagar, partículas simples.

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Inter). Marque 1 palavra-chave por frase em `chave`. Fica na faixa de baixo (≈1290–1420): nada importante atrás dela (objeto principal entre y 230 e 1240).

## Som
`thud` nos passos, `blip` em cada legenda nova, `cut` nos cortes de plano, `ding` no fim. Discreto.

## Exemplo pronto: `exemplo.js`
"Dia 1. Cidade grande. Uma mochila. Um plano…": ônibus saindo e revelando o herói, plano sobre o ombro com a mochila e a torre, herói andando até a porta. Veja o render 270×480 → quantização 15 bits com Bayer, `makeHero()` e os 3 planos de câmera.
É uma cena de 10 s aprovada, no nível que este estilo exige. **Leia inteira antes de escrever** e reaproveite as técnicas (material, traço, luz, câmera, ritmo); o assunto, os objetos e a história vêm da fala do aluno. Os tempos do exemplo são da demonstração: no vídeo do aluno use `ctx.rel(i)` (tempo da palavra i). A legenda que o exemplo desenha só aparece fora da Máquina; aqui a legenda é a do motor, já no visual do estilo.

## Reprovado se
Plástico brilhante high-poly; pixel art (não é sprite); textura com ruído escondendo o objeto; personagem diferente entre planos; câmera dentro de objeto. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
