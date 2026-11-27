<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Fábrica de Capas (Bônus 01)
Um modelo de capa por estilo (`<estilo>.json`: fundo, cor do texto, fonte do título, como destacar a palavra, ícones, sombra da foto).
Comando: `maquina.py capa <proj> --titulo "…" [--destaque PALAVRA] [--foto F] [--variacoes 3] [--sem-foto]`
- Com foto: tira o fundo (rembg; sem ele, MediaPipe local), coloca a foto grande, o título e 3 ícones do assunto.
- Sem foto: título grande + ícones.
- 3 variações: 1 = título em cima/foto embaixo · 2 = título à esquerda/foto à direita · 3 = foto grande/título embaixo.
- Saída 1080×1920 (`capa.jpg`, `capa-2.jpg`, `capa-3.jpg`), título dentro da área que aparece no grid 3:4 do perfil.
- Estilo do aluno: crie `estilos/<nome>/capa.json` só com o que muda (ex.: `{"chave":"color:#FF7A00"}`).
