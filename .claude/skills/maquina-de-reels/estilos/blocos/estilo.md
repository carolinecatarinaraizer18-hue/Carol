<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Blocos de Montar (`/blocos`) — 100% animação, 3D (three.js)

Tudo montado com blocos de brinquedo de plástico: peças com pinos, encaixes e brilho de plástico injetado, montando a história bloco por bloco.
Pasta: `blocos` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **Peças de verdade:** pino a cada 1 unidade, tijolo com 1,2 de altura, placa com 0,4; pinos cilíndricos (raio ~0,3, altura ~0,18); cantos levemente arredondados e frestinhas entre as peças.
- **Plástico injetado:** `MeshPhysicalMaterial` com rugosidade ~0,28 e clearcoat ~0,6, ambiente de estúdio (PMREM), luz suave. Cores de brinquedo adaptadas ao assunto.
- **Tudo é feito de blocos:** cenário, objetos, até fumaça e efeitos (peças translúcidas). Nada de malha lisa com "adesivo" de pino.
- Bonecos originais feitos de blocos (cor, roupa, cabelo/capacete) — nunca cópia de bonequinho de marca, sem logos.
- Pinos repetidos com `InstancedMesh` (rápido).

## Movimento
Peças caindo e encaixando com quique leve, montagem em poucas ondas, pausas tipo stop-motion, câmera girando devagar e abrindo pra mostrar o todo. A montagem é o clímax, não se repete a cada frase.

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Fredoka). Marque 1 palavra-chave por frase em `chave`. Fica na faixa de baixo (≈1290–1420): nada importante atrás dela (objeto principal entre y 230 e 1240).

## Som
`pop2`/`stamp` no encaixe (o motor espaça), `coin` em detalhe final, `shimmer` na revelação.

## Exemplo pronto: `exemplo.js`
"Todo negócio começa pequeno… até virar a sua loja.": um tijolo vermelho na placa, paredes subindo em camadas, vidro, porta, telhado azul, toldo e a placa LOJA, árvore e poste, câmera abrindo. Veja `RBox`, `piece()`, os pinos instanciados e as chaves de câmera `KEYS`.
É uma cena de 10 s aprovada, no nível que este estilo exige. **Leia inteira antes de escrever** e reaproveite as técnicas (material, traço, luz, câmera, ritmo); o assunto, os objetos e a história vêm da fala do aluno. Os tempos do exemplo são da demonstração: no vídeo do aluno use `ctx.rel(i)` (tempo da palavra i). A legenda que o exemplo desenha só aparece fora da Máquina; aqui a legenda é a do motor, já no visual do estilo.

## Reprovado se
Forma lisa sem blocos; pino flutuando; peças atravessando; cópia de boneco de marca; montagem repetida sem motivo. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
