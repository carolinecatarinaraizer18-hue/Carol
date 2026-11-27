<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Traço de Luz (`/glowsketch`) — 100% animação, 2D (SVG/Canvas)

Fundo quase preto e o assunto desenhado com linhas pontilhadas luminosas, como um esboço de luz; um único destaque dourado mostra o que importa.
Pasta: `traco-de-luz` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **Fundo** `#07070a` (quase preto, sem roxo).
- **Contornos pontilhados:** traço de pontos redondos (`stroke-dasharray` "0.1 11", ~5–6 px) com uma linha-guia contínua fininha embaixo (~metade da opacidade) e um brilho borrado separado (blur ~5).
- **Volume com pontilhado:** o interior ganha pontinhos esparsos (stippling) só onde há forma; varie a espessura e a densidade pra separar o principal do secundário.
- **Dourado só no foco:** `#ffc85a` com brilho radial, no caminho/objeto que a fala destaca. O resto fica em branco-acinzentado.
- Objetos reconhecíveis pelo contorno (perfil de cabeça, motor, prédio, molécula), nunca bolinhas anônimas nem "orbe dourado" genérico.

## Movimento
Contorno se traçando devagar (máscara que revela os pontos), pulsos de luz correndo pelas linhas, anel que se abre só nos momentos-chave, deriva lenta de câmera (parallax).

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Inter). Marque 1 palavra-chave por frase em `chave`. Fica na faixa de baixo (≈1290–1420): nada importante atrás dela (objeto principal entre y 230 e 1240).

## Som
`shimmer` quando o dourado acende, `blip`/`tick` discretos nos pulsos, `riser` curto antes da revelação.

## Exemplo pronto: `exemplo.js`
"Seu cérebro tem 86 bilhões de neurônios…": perfil da cabeça pontilhado, cérebro com sulcos, rede de neurônios e o caminho dourado que fica mais forte. Veja `mk()` (pontilhado + guia + máscara), o stippling com `isPointInFill`, os pulsos e anéis.
É uma cena de 10 s aprovada, no nível que este estilo exige. **Leia inteira antes de escrever** e reaproveite as técnicas (material, traço, luz, câmera, ritmo); o assunto, os objetos e a história vêm da fala do aluno. Os tempos do exemplo são da demonstração: no vídeo do aluno use `ctx.rel(i)` (tempo da palavra i). A legenda que o exemplo desenha só aparece fora da Máquina; aqui a legenda é a do motor, já no visual do estilo.

## Reprovado se
Neon de tubo liso (tem que ser pontilhado); roxo; brilho estourado; tudo dourado; orbe decorativo que não mostra o assunto. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
