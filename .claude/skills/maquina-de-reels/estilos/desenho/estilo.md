<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Desenho (`/desenho`) — 100% animação, 3D (three.js)

Bonecos 3D brancos num palco preto com chão espelhado contam a mensagem como uma pequena história: comparação → o tempo passa → revelação → imagem final.
Pasta: `desenho` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **Mundo:** preto total, chão espelhado brilhante que reflete os bonecos e some no escuro (plano com `MeshPhysicalMaterial` bem liso + reflexo por câmera espelhada ou cópia invertida com opacidade). Sem paredes, sem céu.
- **Bonecos:** herói branco (cabeça redonda, braços e pernas grossos e arredondados — cápsulas/esferas), os outros em cinza cada vez mais escuro com a distância.
- **Objetos 3D realistas e bem iluminados** (madeira, papel, metal, tecido) em tons neutros: sofá, celular, tripé com ring light, pilha de papéis, escada, mesa, calendário, bandeira.
- **Uma cor só de destaque: vermelho** (`#e63b2e`), só no que importa (bandeira, número, palavra-chave).
- A cena fica no meio, a frase no topo (é a legenda do motor, em pixel, caixa alta) e a metade de baixo fica escura, só com o reflexo. Rótulos presos aos bonecos/objetos (ESPECTADOR / CRIADOR, POST 87) com ≥ 24 px.

## Movimento
Corte seco entre plano aberto e fechado; câmera subindo junto com o que cresce (pilha, escada); aproximação lenta; tranco leve no impacto. Bonecos nunca congelam (respiram, rolam o celular, digitam, andam).

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Silkscreen). Marque 1 palavra-chave por frase em `chave`. Fica no topo (y≈330): nada importante atrás dela.

## Som
Sem música. O som real de cada ação (`thud` passo, `click` toque no celular, `drop` papel caindo, `swish` bandeira, `impact` na revelação, `shimmer` brilho). Mesmo som nunca colado.

## Sem exemplo pronto
Monte com o kit (`estilos/ANIMACAO.md`) seguindo as regras acima; use o `exemplo.js` do Explicador 3D como base técnica de three.js (renderer, luz, câmera por planos).

## Reprovado se
Cor nos bonecos; mais de um destaque; roxo; texto em cima de boneco/objeto; paredes/céu; boneco parado. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
