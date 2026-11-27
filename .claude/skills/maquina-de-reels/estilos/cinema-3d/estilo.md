<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Cinema 3D (`/cgimotion`) — 100% animação, 3D (three.js)

Comercial de cinema em 3D: materiais reais (metal, madeira, vidro, tecido), luz de estúdio pensada, profundidade e câmera elegante.
Pasta: `cinema-3d` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **Materiais físicos** (`MeshPhysicalMaterial`): latão com metalness alto e rugosidade baixa, madeira com textura, vidro com transmissão, areia/tecido foscos. Tom mapping ACES.
- **Luz de cinema:** principal + preenchimento + recorte (rim) adaptados ao lugar; sombras suaves; névoa/poeira volumétrica só quando explica o espaço.
- **Lugar e hora pela história** (estúdio, mesa, laboratório, cidade, montanha) — não sempre rua molhada à noite.
- O objeto citado reconstruído com a silhueta certa antes do detalhe. Gente realista não se faz só com código: use personagens estilizados e reconhecíveis.
- Faixa escura suave atrás da legenda (gradiente na base) pra ela ler sem tampar o objeto.

## Movimento
Dolly lento, close no detalhe, subida "herói" no final; arcos e inércia reais; foco no que a fala cita. Impacto forte só quando a história pede.

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Inter). Marque 1 palavra-chave por frase em `chave`. Fica na faixa de baixo (≈1290–1420): nada importante atrás dela (objeto principal entre y 230 e 1240).

## Som
`riser` antes da revelação, `impact` grave no momento-chave, `shimmer` em brilho/reflexo, `whoosh` discreto em movimento de câmera rápido.

## Exemplo pronto: `exemplo.js`
"O tempo não volta. Cada grão é uma chance. Use bem.": ampulheta de latão, nogueira e vidro numa mesa de madeira, areia escorrendo grão a grão, três planos (dolly, close no gargalo, subida). Veja os materiais, a areia (`lathe` com `DoubleSide`), os grãos e a câmera por planos.
É uma cena de 10 s aprovada, no nível que este estilo exige. **Leia inteira antes de escrever** e reaproveite as técnicas (material, traço, luz, câmera, ritmo); o assunto, os objetos e a história vêm da fala do aluno. Os tempos do exemplo são da demonstração: no vídeo do aluno use `ctx.rel(i)` (tempo da palavra i). A legenda que o exemplo desenha só aparece fora da Máquina; aqui a legenda é a do motor, já no visual do estilo.

## Reprovado se
Bloom estourado; superfície preta espelhada ilegível; objeto principal cortado; "manequim" genérico quando o personagem importa; prometer realismo de foto. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
