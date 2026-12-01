# Perfil do aluno (a IA pergunta uma vez e preenche; dá pra mudar quando quiser)
<!-- Máquina de Reels © Igor Henrique · @igao.ia -->

- Nome: Receitando IA
- @ do Instagram: @receitandoia
- Palavra do CTA: (chamada completa) "Entra no grupo de receitas no WhatsApp — link na bio" + produtos de cozinha na bio (ver "Final" abaixo)
- Cor de destaque: vermelho #E53935 (no Animação Premium a legenda continua branca, sem cor — o vermelho vai em destaques, capa e CTA)
- Capa: com foto
- Foto: 
- Nicho: receitas e dicas de culinária — salgados, doces, sobremesas, bolachas/biscoitos, carnes, tudo. Objetivo: VIRALIZAR.
- Gancho (OBRIGATÓRIO em todo vídeo): muito agressivo nos primeiros 2 s — cena 0 `{"tipo":"destaque"}` com frase curta de choque/curiosidade (ex.: "PARA de jogar dinheiro fora com bolo solado", "Ninguém te conta esse segredo do pão de queijo", "Você faz arroz ERRADO") + o prato desenhado entrando com impacto, zoom e som. Sem cortar a fala (regra sem cortes): o gancho é visual/texto por cima do começo. Legenda do post também abre com gancho agressivo.
- Final (OBRIGATÓRIO em todo vídeo): última cena `{"tipo":"cta"}` chamando para o GRUPO DE RECEITAS NO WHATSAPP e para os PRODUTOS DE COZINHA, ambos no link da bio. Texto: "Entra no grupo de receitas no WhatsApp 👉 link na bio" + "Produtos de cozinha que eu uso também na bio". Destaque em vermelho. Legenda do post termina com a mesma chamada.
- Fluxo padrão (SEM PARAR pra pedir aprovação, tudo em sequência): a aluna manda só o tema/prato →
  1) eu escrevo o ROTEIRO (30–50 s, ~90–130 palavras, PT-BR falado e animado): gancho agressivo na 1ª frase → receita/dica com ingredientes e passos claros → final "Entra no grupo de receitas no WhatsApp, link na bio… e os produtos de cozinha que eu uso também tão na bio!". Salvo em `<proj>/roteiro.txt`.
  2) NARRO no ElevenLabs com a voz **Carol Raizer** (voice_id `FVg6HLZRvv755PzTadnC`, modelo `eleven_multilingual_v2`, stability 0.45, similarity 0.8, style 0.3, speaker boost): `curl -X POST "https://api.elevenlabs.io/v1/text-to-speech/FVg6HLZRvv755PzTadnC?output_format=mp3_44100_128" -H "xi-api-key: dummy" -H "Content-Type: application/json" -d @req.json -o narracao.mp3` (o proxy põe a chave de verdade). Plano Creator: ~131 mil caracteres/mês — avisar se estiver acabando.
  3) `maquina.py novo narracao.mp3 --pasta Reels --estilo animacao-premium --roteiro roteiro.txt --sem-cortes` → plano → cenas → prévia → revisor → render → capa → legenda do post. Entregar vídeo + capa + legenda + roteiro.
- Marca d'água: "@receitandoia" em TODOS os vídeos (centralizada no alto, y≈232, branca semitransparente). Já está no `tema.css` do Animação Premium; em outro estilo, pôr o mesmo `#app::after` no `"css"` do projeto.json.
- Cortes: NENHUM — sempre usar `--sem-cortes` no `novo` (a aluna não quer cortes de fala nem de silêncio)
- Estilo padrão: animacao-premium (template Animação Premium — usar em TODAS as edições, salvo pedido contrário)

<!-- Exemplo preenchido:
- Nome: Ana Souza
- @ do Instagram: ana.edita
- Palavra do CTA: (chamada completa) "Entra no grupo de receitas no WhatsApp — link na bio" + produtos de cozinha na bio (ver "Final" abaixo)
- Cor de destaque: #22C55E
- Capa: com foto        (ou: sem foto)
- Foto: /caminho/da/foto-de-rosto.jpg   (a IA roda "maquina.py avatar <foto>" para o círculo dos cards finais)
- Estilo padrão: papel-split
-->
