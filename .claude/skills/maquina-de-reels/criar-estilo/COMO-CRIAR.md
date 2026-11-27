<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Criar meu estilo a partir de 3 referências (Aula 5)

O aluno manda 3 Reels de referência (gravação de tela) e pede: "Analisa esses 3 vídeos… cria um estilo novo pra Máquina usar nos meus vídeos, igual a esse visual. Não copia o conteúdo, só o estilo."

**Só estilo**: cores, fontes, legenda, ritmo, transições, sons. **Nunca** copie conteúdo, texto, marca, logo, rosto ou nome de outra pessoa, nem coloque os vídeos de referência dentro do estilo.

## 1. Medir as 3 referências
Para cada vídeo: `python3 "$MAQ/motor/maquina.py" medir <ref.mp4> <pasta-trabalho>/refs/ref1`
Gera `guia-de-estilo.md` (cortes por segundo, duração média dos planos, % do tempo com rosto, emenda de tela dividida, cores dominantes, brilho, volume/LUFS, picos de efeito sonoro), `folha-de-quadros/` (1 quadro por segundo), `cortes-para-conferir.jpg` e `overview.jpg`.
**Olhe as folhas** (Read nas imagens) e anote o que se repete nas 3: é isso que vira o estilo (o que aparece em só uma é detalhe daquele vídeo).

## 2. Mostrar o que eles têm em comum (curto)
> Analisei os 3 vídeos quadro a quadro. O que eles têm em comum: 🎨 fundo preto, destaque laranja · 🔤 fonte grossa, caixa alta · 💬 legenda 2 palavras por vez, no meio · ✨ telas de app entrando de baixo · ✂️ corte a cada ~2 s · 🔊 whoosh nas trocas, clique nos botões.

## 3. Criar `estilos/<nome-do-estilo>/`
Use o estilo `livre` como base (configurável), ou um dos 8 se a referência for muito parecida com ele (`"base": "lime-split"` herda o layout e só troca cores/legenda).
- `estilo.json` (exemplo):
```json
{
  "nome": "Laranja Rápido",
  "base": "livre",
  "layouts": ["anim", "split", "cam"],
  "divisao_y": 960,
  "linha": "#FF7A00",
  "transicao": "blurZoom",
  "zoomCortes": 0.06,
  "sons": true,
  "fundo": { "cor": "#0B0B0C", "brilho": "rgba(255,122,0,.35)", "grade": true, "corGrade": "rgba(255,255,255,.04)", "passoGrade": 50, "poeira": false },
  "legenda": { "fonte": "Anton", "peso": 400, "tamanho": 78, "cor": "#FFFFFF", "corChave": "#FF7A00", "fundo": null, "maiusculas": true, "y": 1250, "palavrasPorVez": 2, "selecao": false, "serifaChave": false }
}
```
  - `layouts`: `cam` (pessoa inteira), `split` (animação em cima, pessoa embaixo a partir de `divisao_y`), `anim` (só animação). A ordem = ritmo do plano.
  - `transicao`: `corte` (seco), `sobe`, `blurZoom`, `quica`, `desliza`.
  - Fontes disponíveis: `fontes/README.md` (Anton, Bebas Neue, Montserrat, Poppins, Inter, Inter Tight, Instrument Serif, JetBrains Mono, Caveat, Press Start 2P, VT323…). Fonte da referência que não temos → a mais parecida (diga qual).
- `tema.css`: as cores dos cards/animações (copie de `estilos/livre/tema.css` e troque `--bg --ink --muted --acc --acc2 --card --card-ink --card2 --line --r --shadow --f-display --f-ui`). **Sem roxo.**
- `estilo.md`: as regras em português (como os outros estilos) — o diretor lê isso.
- `capa.json` (opcional): o que muda na capa (ex.: `{"fundo": "#0B0B0C", "tinta": "#fff", "chave": "color:#FF7A00", "fonte": "400 170px/0.95 'Anton'", "maiusc": true}`).

## 4. Testar no vídeo do aluno
Aluno manda uma gravação → fluxo normal com `--estilo <nome>` → **prévia** → revisor → mostra. Ajustes ("a legenda deles é maior", "o laranja é mais escuro", "as animações aparecem mais rápido") = mude o `estilo.json`/`tema.css` e refaça a prévia.

## 5. Deixar como padrão
"A partir de agora usa esse estilo em todos os meus vídeos" → `perfil.md` → `- Estilo padrão: <nome>`. Pode ter vários estilos; o aluno pede pelo nome. Misturar ("Pixel Art com a legenda do meu estilo") = estilo base + `legendaFonte`/`cores`/`legendaEscala` no projeto.
