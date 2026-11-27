<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Quadrinhos (`/comicart`) — 100% animação, 2D (SVG/Canvas)

Página de gibi em movimento: tinta preta grossa, cores chapadas de impressão, pontinhos Ben-Day, painéis, onomatopeias e poses fortes.
Pasta: `quadrinhos` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **Tinta preta grossa** (8–12 px), bordas levemente imperfeitas; cores chapadas vermelho/azul/amarelo/creme/preto.
- **Sombra com pontinhos Ben-Day** (grade ~24 px, linhas defasadas), nunca degradê.
- **Painéis com sentido:** antes × depois, errado × certo, etapas. Um quadro cheio cinematográfico também vale.
- Balões, caixas de narração e onomatopeias (TEC TEC, CLIC!, PRONTO!) são recurso de história, não enfeite em toda cena. Não invente fala que não está no áudio.
- Personagem expressivo, com a ação específica do roteiro (digitando, correndo, comemorando).

## Movimento
Pop seco, painel entrando de lado, cortes secos, pausa no impacto, linhas de velocidade na direção da ação. Exagero só na causa/surpresa.

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Bangers). Marque 1 palavra-chave por frase em `chave`. Fica na faixa de baixo (≈1290–1420): nada importante atrás dela (objeto principal entre y 230 e 1240).

## Som
`key` em digitação, `click` em botão, `stamp` na onomatopeia de impacto, `pop` em balão, `whoosh` em painel entrando.

## Exemplo pronto: `exemplo.js`
"ANTES: 4 horas editando… DEPOIS: 1 frase pra IA. PRONTO!": painel alto do personagem cansado no computador com relógio girando, painel do chat com o dedo apertando ENTER, quadro cheio comemorando. Veja `face()`, os padrões Ben-Day e o painel que encolhe.
É uma cena de 10 s aprovada, no nível que este estilo exige. **Leia inteira antes de escrever** e reaproveite as técnicas (material, traço, luz, câmera, ritmo); o assunto, os objetos e a história vêm da fala do aluno. Os tempos do exemplo são da demonstração: no vídeo do aluno use `ctx.rel(i)` (tempo da palavra i). A legenda que o exemplo desenha só aparece fora da Máquina; aqui a legenda é a do motor, já no visual do estilo.

## Reprovado se
Estouro amarelo em toda cena; traço fino; diálogo inventado; legenda do motor em cima de painel importante; degradê. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
