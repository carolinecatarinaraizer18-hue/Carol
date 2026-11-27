<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Estilo: Explicador 3D (`/explicador3d`) — 100% animação, 3D (three.js)

Explicador 3D arredondado e didático: objetos macios tipo vinil/massinha, luz suave, cortes que mostram como a coisa funciona por dentro.
Pasta: `explicador-3d` · Leia antes: `estilos/ANIMACAO.md` (como montar, kit, sem voz, tempo de render).

## Visual (inegociável)
- **3D macio e legível:** formas arredondadas mas reconhecíveis (o avião é avião, o coração é coração), `MeshPhysicalMaterial` com rugosidade ~0,42 e clearcoat ~0,35, ambiente fosco, sombras largas, luz principal levemente quente.
- **Demonstração:** plano aberto da ação → close no mecanismo (corte, seta, fluxo, partículas) → recompensa. O detalhe na tela é o que a fala explica.
- Setas e rótulos no espaço 3D quando ajudam (ar, força, calor), com texto grande.
- Lugar pela história (céu, laboratório, corpo humano, cozinha), mais limpo e gráfico que o Cinema 3D.

## Movimento
Cortes suaves entre plano 3/4 e detalhe, leve câmera na mão, objeto animado com propósito (asa inclinando, fluxo passando), partículas só quando há ação.

## Legenda
A do motor, palavra por palavra, já configurada no `estilo.json` (fonte Inter). Marque 1 palavra-chave por frase em `chave`. Fica na faixa de baixo (≈1290–1420): nada importante atrás dela (objeto principal entre y 230 e 1240).

## Som
`whoosh` de vento/movimento, `pop` nos rótulos, `riser` antes da explicação principal, `impact` leve na conclusão.

## Exemplo pronto: `exemplo.js`
"Por que o avião não cai?": avião voando entre nuvens, corte para o perfil da asa com as linhas de ar e as setas para baixo, seta amarela de sustentação, avião subindo. Veja a fuselagem com `LatheGeometry`, a asa com `ExtrudeGeometry`, as linhas de fluxo (tubos + partículas instanciadas) e os 3 planos.
É uma cena de 10 s aprovada, no nível que este estilo exige. **Leia inteira antes de escrever** e reaproveite as técnicas (material, traço, luz, câmera, ritmo); o assunto, os objetos e a história vêm da fala do aluno. Os tempos do exemplo são da demonstração: no vídeo do aluno use `ctx.rel(i)` (tempo da palavra i). A legenda que o exemplo desenha só aparece fora da Máquina; aqui a legenda é a do motor, já no visual do estilo.

## Reprovado se
Bolas genéricas no lugar do objeto; desfoque escondendo a história; proporção impossível; morros genéricos repetidos; legenda tampando o mecanismo. E também: roxo, logo/marca/nome de outro criador, quadro parado > 0,6 s, coisa fora da área segura.
