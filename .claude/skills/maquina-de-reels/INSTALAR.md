<!-- Máquina de Reels v1.0 © 2026 Igor Henrique · @igao.ia — Millions Empreendimentos Digitais LTDA. Licença pessoal e intransferível. -->
# Instalar a Máquina de Reels (instruções para a IA)

O aluno mandou este pacote e pediu algo como **"Instala a Máquina de Reels desse arquivo e me avisa quando estiver pronto."**
Você faz tudo sozinho. Não faça perguntas técnicas. Fale em português simples, mande atualizações curtas ("📦 Instalando… 1/4"). Leva ~3 minutos com internet boa (o modelo de voz tem ~470 MB e só baixa uma vez).
Se o sistema pedir autorização (criar pasta, instalar, usar a internet), explique em 1 linha: "Pode tocar em Permitir: eu só mexo na pasta da Máquina."

## 1. Descobrir onde estou (sem perguntar ao aluno)
Rode um comando simples para identificar o ambiente:
- `uname -s 2>/dev/null || ver` →
  - **Darwin** = Mac (Claude Code desktop ou Codex no Mac)
  - **Linux** = nuvem (Claude Code no celular/web, Codex na nuvem) ou Linux de mesa
  - **Windows** (`ver` responde "Microsoft Windows") = PC
- **Codex**: se a internet estiver bloqueada na tarefa (downloads falham com "network"/"blocked"), diga ao aluno: "Preciso de internet só para instalar. Toque em **permitir acesso à rede** (ou ative internet nas configurações do ambiente do Codex) e me avise." Depois continue.
- Pasta de trabalho = a pasta aberta na conversa (a pasta **Reels** da Aula 1). Se não houver pasta (nuvem), use a pasta atual.

## 2. Garantir Python 3.9+
Teste: `python3 --version` (Windows: `py --version` ou `python --version`).
Se não existir:
- **Mac**: `curl -LsSf https://astral.sh/uv/install.sh | sh` e depois `~/.local/bin/uv python install 3.12`; use `~/.local/bin/uv run --python 3.12 python` no lugar de `python3` (ou o caminho que o uv mostrar). Alternativa: `xcode-select --install` (abre uma janela; peça ao aluno para clicar em Instalar).
- **Windows**: `winget install -e --id Python.Python.3.12 --silent --accept-package-agreements --accept-source-agreements`; feche e reabra o terminal da conversa se precisar; use `py`.
- **Linux/nuvem**: quase sempre já existe. Se faltar o pip/venv e você for root: `apt-get update && apt-get install -y python3 python3-venv python3-pip`.

## 3. Colocar a Máquina no lugar certo
1. Descompacte o pacote (`maquina-de-reels.zip`) **dentro da pasta de trabalho**, em `.claude/skills/maquina-de-reels/`:
   - Mac/Linux: `mkdir -p .claude/skills && unzip -oq <caminho-do-zip> -d .claude/skills/` (o zip já contém a pasta `maquina-de-reels/`).
   - Windows (PowerShell): `New-Item -ItemType Directory -Force .claude\skills | Out-Null; Expand-Archive -Force <zip> .claude\skills\`
   - Se veio a pasta já aberta (não o zip), copie a pasta `maquina-de-reels` para `.claude/skills/`.
   - Se já existia uma versão: **Atualizar** = descompactar por cima, mas antes guarde `perfil.md`, `avatar.png` (foto de perfil recortada) e as pastas de estilos criadas pelo aluno (`estilos/*` que não estão em `estilos/README.md`) e devolva depois.
2. Agentes (Claude Code): copie `.claude/skills/maquina-de-reels/.claude/agents/*.md` para `.claude/agents/` da pasta de trabalho.
3. Lembrete permanente na pasta de trabalho (crie ou acrescente, sem apagar o que já existe):
   - `CLAUDE.md` e `AGENTS.md` com a linha:
     `Para editar vídeos, use a Máquina de Reels: leia .claude/skills/maquina-de-reels/SKILL.md (Claude Code) ou .claude/skills/maquina-de-reels/AGENTS.md (Codex).`

Daqui pra frente `MAQ` = `.claude/skills/maquina-de-reels` (caminho completo).

## 4. Instalar o motor e fazer o autoteste
`python3 "$MAQ/motor/instalar.py"` (Windows: `py "%MAQ%\motor\instalar.py"`)

Ele faz sozinho, mostrando o progresso:
- usa o Python atual se já tiver tudo (nuvem) ou cria um ambiente próprio em `~/.maquina-de-reels/venv`;
- instala: numpy, scipy, pillow, faster-whisper, opencv, playwright, imageio-ffmpeg (traz o **ffmpeg** se o computador não tiver);
- navegador de render: reaproveita o Chromium do Playwright se já existir; senão baixa; se não der, usa o Chrome ou o Edge do computador;
- modelo de transcrição **whisper small (português)** em `~/.maquina-de-reels/modelos/` (Hugging Face; se estiver bloqueado, usa um espelho no registro do npm, conferido por SHA-256);
- recorte de fundo das fotos (rembg) instala sozinho na primeira capa com foto (ou já agora com `--com-extras`); se não der, a capa usa o recorte local (MediaPipe, já incluído);
- fontes: já vêm no pacote (licenças livres);
- roda o **autoteste de 5 s** (animação + voz sintética, sem internet). Sucesso = a linha **`✅ Máquina pronta`**.

**Node.js não é necessário**: o render usa o Playwright do Python, então não instale Node (menos coisa para dar errado). Se o computador já tiver Node, tudo bem — não é usado. O Chromium que já vem na nuvem (Claude Code no celular, Codex) é reaproveitado: o instalador usa a mesma versão do Playwright que já está lá.

### Se der erro
1. `python3 "$MAQ/motor/maquina.py" doutor --consertar` — diagnostica (Python, bibliotecas, ffmpeg com os filtros certos, navegador, modelo de voz, fontes, estilos, perfil, espaço em disco) e reinstala o que faltar.
2. Leia a última linha do erro e resolva você mesmo (falta de internet → ver Codex acima; falta de espaço → peça para liberar 2 GB; navegador → `python3 -m playwright install chromium`, ou no Linux root `python3 -m playwright install --with-deps chromium`).
3. Só fale com o aluno se precisar de um clique dele (permitir, instalar Python no Mac). Nunca peça para ele digitar comando.

## 5. Avisar e pegar o perfil
Quando aparecer `✅ Máquina pronta`, responda:
> Prontinho! Máquina de Reels instalada. ✅ Cortes automáticos · Legendas · Animações e efeitos · Capas. Pode mandar sua gravação.
> Antes do primeiro vídeo, 5 perguntinhas rápidas (pode pular): seu nome, seu @, a palavra do seu CTA (ex.: QUERO), cor preferida, e se a capa vai com sua foto (se sim, me manda uma foto sua de rosto).

Salve as respostas em `$MAQ/perfil.md`. Com a foto: `maquina.py avatar <foto>`.

## Celular / nuvem (Claude Code no app, Codex na nuvem)
- Funciona igual. O ambiente da nuvem pode ser apagado entre conversas: se em uma conversa nova `maquina.py doutor` falhar, reinstale com o mesmo arquivo (o aluno manda de novo: "Usa a Máquina de Reels pra editar esse vídeo. Se ela não estiver instalada, instala de novo pelo arquivo.").
- Sempre faça a **prévia** antes do final (é mais rápida) e envie o arquivo para o aluno salvar na galeria.
