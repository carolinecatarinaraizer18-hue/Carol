<!-- Máquina de Reels © Igor Henrique · @igao.ia -->
# Biblioteca de Animações (Bônus 02)

35 animações prontas. Todas seguem as cores e fontes do estilo ativo, entram com movimento, flutuam e têm som discreto.
Uso no plano (`.trabalho/projeto.json` → `plano.cenas[]`): `{"de": <índice da palavra>, "modo": "<modo>", "anim": {"tipo": "<tipo>", ...parâmetros}}`.
`palavra` / `palavras` = índice(s) da(s) palavra(s) em `palavras.json` que disparam cada passo (a ação acontece quando a palavra é falada).
O aluno pede em português (coluna "Pedido pronto"); você traduz para o tipo e os parâmetros.

## Simular telas

| tipo | quando usar | Pedido pronto (aluno) | parâmetros |
|---|---|---|---|
| `celular` | Reels, post, app aberto, "no seu celular" | “quando eu falar de um aplicativo, mostra a tela do app aparecendo e sendo usada” | app (logo), legenda, curtidas, palavra |
| `site` | a fala cita um site, página, link, loja | “quando eu falar de um site, cria uma tela parecida com a página e mostra enquanto eu falo” | url, titulo, sub, botao, palavra |
| `chat` | conversa, mensagens, cliente perguntando, IA respondendo | “quando eu falar de uma conversa, simula as mensagens chegando na tela, uma por uma” | titulo, app, msgs:[{de:eu/outro,texto}], palavras |
| `direct` | mandar no direct, "te mando no direct", entrega do material | “quando eu falar que mando no direct, mostra a conversa do direct com a minha foto” | msgs:[{de:eu/outro,texto}], palavras |
| `busca` | pesquisar, procurar, jogar no Google | “quando eu falar que pesquisei algo, mostra uma barra de busca digitando o que eu falei” | consulta, resultados:[...], palavra |
| `cursor` | clicar, apertar um botão, publicar, comprar | “quando eu falar de clicar num botão, mostra o cursor indo até ele e clicando” | titulo, botao, feito, palavra |
| `timeline` | edição, corte, etapas no tempo, cronograma | “quando eu falar de cortar o vídeo, mostra a linha do tempo com o trecho sendo cortado” | titulo, palavra (momento do corte), etapas:[...] |
| `broll` | mostrar uma cena real do assunto (cidade, praia, trabalho) — só com a chave grátis do Pexels do aluno | “quando eu falar de viagem, coloca um vídeo de apoio de avião” | pasta (broll/<id>), n (quadros), rotulo |

## Números e gráficos

| tipo | quando usar | Pedido pronto (aluno) | parâmetros |
|---|---|---|---|
| `contador` | a fala cita um número (vendas, seguidores, horas, %) | “quando eu falar um número, mostra ele subindo na tela” | valor, de, prefixo, sufixo, rotulo, palavra, v:card/gigante |
| `dinheiro` | a fala cita valor em reais, faturamento, lucro | “quando eu falar de valor em reais, mostra o valor contando com R$ na frente” | valor, rotulo, palavra |
| `barras` | compara números, crescimento por período | “quando eu comparar números, mostra barras crescendo lado a lado” | itens:[{rotulo,valor}], titulo, palavras |
| `linha` | crescimento, resultado subindo, curva | “quando eu falar de crescimento, mostra um gráfico de linha subindo” | titulo, valor (ex.: +240%), palavra, cai:true |
| `rosca` | partes de um todo, "70% das pessoas", divisão | “quando eu falar de porcentagem de pessoas, mostra um gráfico de rosca se desenhando” | fatias:[{rotulo,valor}], palavra |
| `progresso` | porcentagem, quase lá, carregando, meta | “quando eu falar de porcentagem, mostra uma barra enchendo até o valor” | valor (0-100), rotulo, palavra, v:barra/anel |
| `timer` | tempo: minutos, horas, "em 5 minutos", prazo | “quando eu falar de tempo, mostra um cronômetro correndo” | segundos, rotulo, palavra, regressivo |
| `preco` | oferta, desconto, "de… por…" | “quando eu falar do preço, mostra o preço antigo riscado e o novo aparecendo” | de, por, rotulo, palavraPor |
| `calendario` | consistência, todo dia, 30 dias, rotina | “quando eu falar de postar todo dia, mostra um calendário marcando os dias” | titulo, dias (quantos marcar), palavra |
| `curtidas` | curtidas, seguidores, viralizou, alcance | “quando eu falar de curtidas ou seguidores, mostra notificações do Instagram pipocando” | valor, rotulo, palavra |
| `venda` | venda, Pix caiu, pagamento aprovado | “quando eu falar de venda, mostra uma notificação de venda aprovada” | valor, produto, n (quantas), palavra |

## Listas

| tipo | quando usar | Pedido pronto (aluno) | parâmetros |
|---|---|---|---|
| `lista` | a fala lista coisas | “quando eu listar coisas, mostra cada item aparecendo na hora em que eu falo” | itens:[{texto,icone}], palavras |
| `checklist` | passos, tarefas, "primeiro… depois…", requisitos | “quando eu falar de passos, mostra uma lista com check verde em cada passo” | titulo, itens:[...], palavras |
| `numerada` | "primeiro, segundo, terceiro", dicas numeradas | “quando eu falar primeiro, segundo, terceiro, mostra os números grandes na tela” | itens:[...], palavras |

## Comparação

| tipo | quando usar | Pedido pronto (aluno) | parâmetros |
|---|---|---|---|
| `comparativo` | a fala compara antes/depois, sem/com, eu/eles | “quando eu falar de antes e depois, mostra os dois lados da tela, lado a lado” | antes:{titulo,itens}, depois:{titulo,itens}, palavraDepois |
| `certoerrado` | jeito errado x jeito certo, mito x verdade | “quando eu falar do jeito errado e do certo, mostra um X vermelho e um check verde” | errado, certo, palavraErrado, palavraCerto |
| `tabela` | compara duas opções em vários pontos | “quando eu comparar duas opções, mostra uma tabelinha com as diferenças” | colunas:[A,B], linhas:[[rotulo,a,b]] (a/b: texto ou true/false), palavras |
| `enquete` | pergunta pro público, "você prefere", "sim ou não" | “quando eu fizer uma pergunta, mostra uma enquete com as barras enchendo” | pergunta, opcoes:[a,b], pct:[x,y], palavra |

## Notificações e prova social

| tipo | quando usar | Pedido pronto (aluno) | parâmetros |
|---|---|---|---|
| `notificacao` | alguém mandou mensagem, chegou um aviso, um alerta | “quando eu falar que alguém mandou mensagem, mostra uma notificação descendo do topo” | app, titulo, texto, itens:[{titulo,texto}], palavras |
| `comentario` | alguém comentou, elogio, depoimento, prova social | “quando eu falar do que me disseram, mostra o comentário aparecendo com curtida” | itens:[{nome,texto}], palavras |
| `cta` | final: "comenta X", "segue", "salva", "link na bio" | “no final, coloca uma chamada: comenta a palavra e recebe no direct” | acao:comenta/segue/salva, palavra (a palavra do CTA), palavraFala |
| `carimbo` | aprovação, resultado, veredito, "funciona", "proibido" | “quando eu falar que deu certo, carimba APROVADO na tela” | texto, cor:ok/bad, titulo, palavra |

## Ícones, logos e destaque

| tipo | quando usar | Pedido pronto (aluno) | parâmetros |
|---|---|---|---|
| `logo` | a fala cita um app ou marca (Instagram, WhatsApp, YouTube…) | “quando eu falar o nome de um app ou marca, mostra o ícone dela na hora” | marcas:[slug], palavras |
| `icone` | um conceito por vez: ideia, tempo, dinheiro, IA, foco | “mostra um ícone grande e brilhante do assunto enquanto eu falo” | icone (lucide) ou emoji, rotulo, cor, palavra |
| `emoji` | emoção, reação, ênfase leve | “coloca emojis que combinam com o que eu falo, entrando no ritmo da minha voz” | emojis:[...], palavras |
| `destaque` | frase de impacto, palavra mais forte da fala | “quando eu falar algo importante, faz a palavra crescer na tela com um efeito” | texto, sub, palavra, v:serifa/bloco/neon |
| `mapa` | lugar, cidade, endereço, "perto de você" | “quando eu falar de um lugar, mostra o mapa com um pin caindo nele” | lugar, sub, palavra |

## Dicas
- Duas ou três animações bem colocadas já deixam o vídeo profissional; animação demais cansa.
- Logos reais (Simple Icons, CC0) só quando a marca é citada. Lista de slugs: `motor/web/lib/LOGOS.txt`.
- Ícones (Lucide): `motor/web/lib/ICONES.txt`. Emojis (Twemoji): os mais comuns já vêm; outros caem para o emoji do sistema.
- Precisa de algo que não existe aqui? Escreva uma cena própria (`motor/web/API.md`).
