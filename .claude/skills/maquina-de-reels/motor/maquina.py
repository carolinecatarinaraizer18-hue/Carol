#!/usr/bin/env python3
# Máquina de Reels © Igor Henrique · @igao.ia — Millions Empreendimentos Digitais LTDA. Licença pessoal e intransferível.
"""Máquina de Reels — comandos (quem roda é a IA; o aluno só conversa):
  instalar                         instala tudo e faz o autoteste ("Máquina pronta")
  doutor [--consertar]             diagnostica e conserta a instalação
  teste                            autoteste de 5 s
  novo <video|audio> [--pasta P] [--nome N] [--roteiro TXT] [--estilo E] [--formato 9:16|4:5|16:9] [--respiro 0.30] [--sem-cortes] [--limpar-forte]
  semvoz <roteiro.txt|"texto"> [--pasta P] [--nome N] [--estilo E] [--ritmo 2.6]   projeto só com animação, sem voz (roteiro/ideia)
  recortar <proj>                  reaplica os cortes de .trabalho/cortes.json
  trocar <proj> <errada> <certa>   corrige uma palavra da legenda
  plano <proj> [--estilo E]        rascunho do plano de cenas (o diretor revisa)
  previa <proj>                    prévia rápida (540x960, 15 fps)
  render <proj> [--formato F]      vídeo final −14 LUFS + legenda.srt
  revisar <proj>                   folhas quadro a quadro, área segura, sincronia, volume
  capa <proj> --titulo T [--foto F] [--destaque PALAVRA] [--variacoes 3] [--sem-foto] [--quadro SEG]
  avatar <foto>                    recorta a foto de perfil (cabeça e ombros) p/ os cards de CTA
  gancho <proj> | post <proj> [--titulo T] | srt <proj>
  guia <proj> --titulo T --itens "a;b;c" [--sub S]
  broll <proj> --busca "..." [--chave PEXELS]
  lote <pasta_com_videos> --estilo E [--formato F]
  estilos                          lista os estilos instalados
  medir <ref.mp4> <saida>          mede um Reels de referência (Criar meu estilo)"""
import os, sys, json, subprocess, platform
AQUI = os.path.dirname(os.path.abspath(__file__))
CASA = os.environ.get('MAQUINA_CASA') or os.path.join(os.path.expanduser('~'), '.maquina-de-reels')
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'
for _s in (sys.stdout, sys.stderr):      # Windows: acentos e emojis no terminal
    try: _s.reconfigure(encoding='utf-8', errors='replace')
    except Exception: pass
os.environ.setdefault('PYTHONIOENCODING', 'utf-8')

def _python_certo():
    cfg = os.path.join(CASA, 'config.json')
    if os.path.exists(cfg) and not os.environ.get('MAQUINA_DENTRO'):
        py = json.load(open(cfg)).get('python')
        if py and os.path.exists(py) and os.path.realpath(py) != os.path.realpath(sys.executable):
            env = dict(os.environ, MAQUINA_DENTRO='1')
            sys.exit(subprocess.call([py, os.path.abspath(__file__)] + sys.argv[1:], env=env))

def _op(args, nome, padrao=None, flag=False):
    if nome not in args: return padrao
    i = args.index(nome)
    if flag: args.pop(i); return True
    v = args[i + 1]; del args[i:i + 2]; return v

def main():
    a = sys.argv[1:]
    if not a or a[0] in ('-h', '--help', 'ajuda'): print(__doc__); return
    cmd = a.pop(0)
    if cmd == 'instalar': sys.exit(subprocess.call([sys.executable, os.path.join(AQUI, 'instalar.py')] + a))
    _python_certo()
    sys.path.insert(0, AQUI)
    from mq import base
    if cmd == 'doutor':
        from mq.doutor import doutor; sys.exit(0 if doutor(_op(a, '--consertar', flag=True)) else 1)
    if cmd == 'teste':
        from mq.doutor import teste; sys.exit(0 if teste() else 1)
    if cmd == 'estilos': print('\n'.join(base.listar_estilos())); return
    if cmd == 'novo':
        from mq.projeto import novo
        pasta, nome, rot, est = _op(a, '--pasta'), _op(a, '--nome'), _op(a, '--roteiro'), _op(a, '--estilo')
        fmt, resp = _op(a, '--formato', '9:16'), float(_op(a, '--respiro', '0.30'))
        semc, forte, tr = _op(a, '--sem-cortes', flag=True), _op(a, '--limpar-forte', flag=True), _op(a, '--transcricao')
        novo(a[0], pasta, nome, rot, est, fmt, resp, semc, forte, tr); return
    if cmd == 'semvoz':
        from mq.projeto import semvoz
        semvoz(a[0], _op(a, '--pasta'), _op(a, '--nome'), _op(a, '--estilo'), float(_op(a, '--ritmo', '2.6'))); return
    if cmd == 'recortar': from mq.projeto import recortar; recortar(a[0]); return
    if cmd == 'trocar': from mq.projeto import trocar_palavra; trocar_palavra(a[0], a[1], a[2]); return
    if cmd == 'plano': from mq.plano import gerar; gerar(a[0], _op(a, '--estilo')); return
    if cmd == 'previa': from mq.render import render; render(a[0], previa=True, procs=int(_op(a, '--procs', '2'))); return
    if cmd == 'render': from mq.render import render; render(a[0], previa=False, formato=_op(a, '--formato'), procs=int(_op(a, '--procs', '2'))); return
    if cmd == 'revisar':
        from mq.revisar import revisar; p, _ = revisar(a[0], _op(a, '--video')); sys.exit(1 if p else 0)
    if cmd == 'capa':
        from mq.capa import capa
        semf = _op(a, '--sem-foto', flag=True)
        capa(a[0], _op(a, '--titulo', 'Seu título aqui'), _op(a, '--foto'), _op(a, '--destaque'), int(_op(a, '--variacoes', '1')), _op(a, '--estilo'), False if semf else None, _op(a, '--quadro')); return
    if cmd == 'avatar': from mq.capa import avatar; avatar(a[0], _op(a, '--saida')); return
    if cmd == 'gancho': from mq.extras import gancho; gancho(a[0]); return
    if cmd == 'post': from mq.extras import legenda_post; legenda_post(a[0], _op(a, '--titulo')); return
    if cmd == 'srt': from mq.extras import srt; print(srt(a[0])); return
    if cmd == 'guia':
        from mq.extras import guia_pdf; guia_pdf(a[0], _op(a, '--titulo', 'Guia'), [x.strip() for x in _op(a, '--itens', '').split(';') if x.strip()], _op(a, '--sub', '')); return
    if cmd == 'broll': from mq.extras import broll; broll(a[0], _op(a, '--busca'), _op(a, '--chave'), int(_op(a, '--n', '1'))); return
    if cmd == 'medir':
        sys.exit(subprocess.call([sys.executable, os.path.join(base.RAIZ, 'criar-estilo', 'medir_ref.py')] + a))
    if cmd == 'lote':
        from mq.projeto import novo
        from mq.plano import gerar
        from mq.render import render
        est, fmt = _op(a, '--estilo'), _op(a, '--formato', '9:16'); pasta = os.path.abspath(a[0])
        vids = sorted(f for f in os.listdir(pasta) if f.lower().endswith(('.mp4', '.mov', '.m4v', '.webm', '.mkv')) and not f.startswith(('reels-final', 'previa')))
        for k, v in enumerate(vids, 1):
            base.diz('=== Lote %d/%d: %s', k, len(vids), v)
            pd = novo(os.path.join(pasta, v), pasta, None, None, est, fmt); gerar(pd, est); render(pd)
        return
    print('Comando desconhecido:', cmd); print(__doc__); sys.exit(2)

if __name__ == '__main__': main()
