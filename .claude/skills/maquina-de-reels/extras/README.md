<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Extras (comandos do `motor/maquina.py`)

| Para quê | Comando | Observações |
|---|---|---|
| Conferir o gancho (3 primeiros segundos) | `gancho <proj>` | fala começa em < 0,5 s? tem promessa/pergunta/número? algo muda na tela? Sugere trocar a ordem das frases. |
| Legenda do post + hashtags | `post <proj> --titulo "…"` | rascunho em `legenda-do-post.txt`; reescreva na voz do aluno com o CTA do perfil. |
| Isca do comentário (guia PDF) | `guia <proj> --titulo "…" --itens "item 1;item 2;item 3" --sub "…"` | PDF A4 no visual do estilo, com nome/@ do aluno. Combine com a cena `cta` e a `direct`. |
| Legenda em arquivo | `srt <proj>` | `legenda.srt` (já sai junto com o render final). |
| Vídeo de apoio (b-roll) | `broll <proj> --busca "avião decolando" --chave <chave Pexels>` | só com a chave GRÁTIS do próprio aluno (pexels.com/api). Sem chave, não usar. Depois use a cena `{"tipo":"broll","pasta":"broll/<id>","n":<quadros>}`. Créditos do autor aparecem no terminal. |
| Logos reais de marcas | cena `logo` com `"marcas": ["whatsapp","instagram"]` | Simple Icons (CC0), lista em `motor/web/lib/LOGOS.txt`. Só marcas citadas na fala. |
| Vários vídeos de uma vez | `lote <pasta> --estilo <slug>` | plano automático (sem revisão de diretor). Revise ao menos as prévias. |
| Formatos | `render <proj> --formato 4:5` ou `16:9` | 4:5 feed, 16:9 YouTube. 9:16 é o padrão. |
