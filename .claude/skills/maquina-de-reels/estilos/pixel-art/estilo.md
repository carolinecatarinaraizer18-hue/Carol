<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# 04 Pixel Art
Videogame retrô em papel quadriculado claro (#F4F1E8, linhas azuladas a cada 24 px), tudo em fonte pixelada.

- **HUD fixo no topo** (o estilo faz sozinho): "LEVEL 1" à esquerda, 3 corações no meio (perde 1 quando a fala diz problema/erro/perde/difícil — com tremida e som de erro), pontuação à direita subindo a cada cena.
- **Modos**: `cam` (vídeo inteiro com a caixa de diálogo — gancho) · `moldura` (vídeo dentro de moldura preta grossa com sombra dura no centro, item de jogo "+1 PALAVRA" sobe e some com som de moeda; dá pra trocar o texto com `"item": "+1 CORTE"` na cena) · `anim` (cards de jogo: borda preta grossa, sombra dura 8 px, sem cantos arredondados).
- **Ritmo**: `cam` → alterna `anim`/`moldura` → fim em `moldura` com CTA.
- **Legenda**: caixa de diálogo branca com borda preta grossa, **digitando letra por letra** em caixa alta, cursor piscando, palavra-chave azul.
- **Som**: blip 8-bit em cada entrada, moeda quando ganha ponto, erro quando perde vida.
- **Animações**: contador, timer, progresso (barra de XP), checklist (missões), carimbo ("LEVEL UP"), emoji, certoerrado.
