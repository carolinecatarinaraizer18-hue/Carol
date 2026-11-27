<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Linhas Brancas (`/linhasbrancas`) — 100% animação, 2D (SVG/Canvas)

Arte conceitual minimalista: linhas brancas finas e pontos sobre preto puro, muito espaço vazio, ideias explicadas com diagramas simples.
Pasta: `linhas-brancas` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **Preto puro e branco.** Sem cor, sem degradê, sem 3D. Linhas de 2–3 px (principais) e pontos sólidos de 4–7 px nos nós.
- **Coisas reconhecíveis em poucas linhas:** um boneco de traço com pose clara, uma montanha com bandeira, um celular, uma moeda — o contorno certo do objeto citado, não círculos que poderiam ser qualquer coisa.
- **Relação entre 2–3 elementos:** a ideia aparece como causa e efeito na tela (linhas puxando, ligação cortada, caminho que se abre).
- Órbitas/constelações só quando explicam algo. Muito espaço negativo.

## Movimento
Linha se desenhando, ponto viajando pela linha, linha sendo cortada, zoom lento, pausas curtas pra entender. Nada piscando.

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Inter). Marque 1 palavra-chave por frase em `chave`. Fica na faixa de baixo (≈1290–1420): nada importante atrás dela (objeto principal entre y 230 e 1240).

## Som
`tick` nos pontos, `swish` em linha rápida, `snap` quando algo é cortado, `ding` suave no fim.

## Exemplo pronto: `exemplo.js`
"Você tem um objetivo. E mil distrações…": VOCÊ (boneco) e OBJETIVO (montanha com bandeira), ícones de distração puxando com linhas, as linhas são cortadas e a rota até o topo se desenha. Veja `dl()` (linha que se desenha) e os nós/rótulos.
É uma cena de 10 s aprovada, no nível que este estilo exige. **Leia inteira antes de escrever** e reaproveite as técnicas (material, traço, luz, câmera, ritmo); o assunto, os objetos e a história vêm da fala do aluno. Os tempos do exemplo são da demonstração: no vídeo do aluno use `ctx.rel(i)` (tempo da palavra i). A legenda que o exemplo desenha só aparece fora da Máquina; aqui a legenda é a do motor, já no visual do estilo.

## Reprovado se
Cor ou degradê; céu estrelado barulhento; geometria sagrada repetida sem sentido; rotação 3D; traço tão fino que some no celular. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
