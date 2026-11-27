<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Pixel Art Animado (`/pixelart`) — 100% animação, 2D (SVG/Canvas)

Cena de jogo 16-bit desenhada pixel por pixel: cenário em camadas, personagens com silhueta clara, luz e pontilhado de verdade (não é filtro).
Pasta: `pixel-animado` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **Pixel de verdade:** desenhe num canvas pequeno (9:16 = **180×320**) e amplie **6×** sem suavizar (`imageSmoothingEnabled=false`, `image-rendering:pixelated`). Tudo em coordenadas inteiras.
- **Cada coisa com silhueta e 3–5 tons**, contorno de 1 pixel lógico quando ajuda. Paleta curta tirada da história (amanhecer, cidade, escritório…), não sempre pôr do sol roxo.
- **Transição de tons com pontilhado Bayer 4×4** fixo (céu, luz), nunca degradê liso.
- Cenário em camadas (fundo, prédios, rua, primeiro plano) com parallax; gente com roupa, pose e props que a identificam.
- Mundo pode ser maior que a tela (ex.: 380 px de largura) pra câmera passear.

## Movimento
Movimento em passos de pixel (em "dois": muda a cada 2 quadros), fumaça/vapor e brilhos de 1–2 pixels, câmera em panorâmica pixel a pixel, tremida de 1–2 pixels no impacto.

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Silkscreen). Marque 1 palavra-chave por frase em `chave`. Fica na faixa de baixo (≈1290–1420): nada importante atrás dela (objeto principal entre y 230 e 1240).

## Som
`blip` em balão/caixa, `coin` em conquista, `notif` em sino/porta, `thud` em passo; tudo 8-bit e baixo.

## Exemplo pronto: `exemplo.js`
"Todo dia, às 6h, ela abria o café…": amanhecer com pontilhado, fachada do café abrindo a porta de enrolar, barista, vapor, primeiro cliente e a fila virando a esquina, câmera passeando. Veja o pontilhado `BAY` (Bayer 4×4), a fonte 3×5 das placas, as camadas e a câmera `camx`.
É uma cena de 10 s aprovada, no nível que este estilo exige. **Leia inteira antes de escrever** e reaproveite as técnicas (material, traço, luz, câmera, ritmo); o assunto, os objetos e a história vêm da fala do aluno. Os tempos do exemplo são da demonstração: no vídeo do aluno use `ctx.rel(i)` (tempo da palavra i). A legenda que o exemplo desenha só aparece fora da Máquina; aqui a legenda é a do motor, já no visual do estilo.

## Reprovado se
Borrado/reamostrado; meio pixel; degradê liso; HUD de jogo sem motivo; personagem pequeno demais pra reconhecer. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
