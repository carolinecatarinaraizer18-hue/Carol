<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Ilustração Flat (`/flatvector`) — 100% animação, 2D (SVG/Canvas)

Ilustração editorial chapada: formas grandes e limpas, 2–3 tons por objeto, quase sem contorno, paleta curta escolhida pelo assunto.
Pasta: `vetor-flat` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **Volume só com planos chapados:** cada objeto = cor base + 1 plano de sombra + 1 plano de luz recortados (clip-path). Sem degradê de iluminação, sem brilho falso, sem contorno preto em tudo.
- **Paleta de 6–8 cores** pelo assunto (céu/chão, pele/material, 2 acentos, 1 foco). Não é sempre azul-marinho e laranja.
- **Forma conforme o assunto:** aparelhos e prédios com cantos firmes; pessoas e natureza mais arredondadas.
- **Composição variada:** plano aberto, detalhe, objeto se transformando, etapas do processo.
- A faixa da legenda (y 1300–1440) fica sobre uma área escura do cenário (chão, mesa, sombra), nunca sobre céu claro.

## Movimento
Easing caprichado, revelação por máscara, forma virando outra (morph), parallax entre camadas, câmera subindo junto com o que cresce. Nada de widget quicando sem parar.

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Montserrat). Marque 1 palavra-chave por frase em `chave`. Fica na faixa de baixo (≈1290–1420): nada importante atrás dela (objeto principal entre y 230 e 1240).

## Som
`coin`/`pop` quando algo cai ou aparece, `swish` em virada de página, `shimmer` na revelação.

## Exemplo pronto: `exemplo.js`
"Todo mês, você planta um pouco…": calendário virando, mão soltando moeda, broto vira árvore, moedas se multiplicando nos galhos, sol com planos de luz. Veja `coinSVG()`, os planos com `clipPath` e o mundo que sobe com a árvore.
É uma cena de 10 s aprovada, no nível que este estilo exige. **Leia inteira antes de escrever** e reaproveite as técnicas (material, traço, luz, câmera, ritmo); o assunto, os objetos e a história vêm da fala do aluno. Os tempos do exemplo são da demonstração: no vídeo do aluno use `ctx.rel(i)` (tempo da palavra i). A legenda que o exemplo desenha só aparece fora da Máquina; aqui a legenda é a do motor, já no visual do estilo.

## Reprovado se
Contorno preto em tudo; degradê fingindo luz; brilho 3D; gente genérica de banco de imagem; legenda sobre fundo claro. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
