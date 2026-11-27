# Máquina de Reels © Igor Henrique · @igao.ia — doutor (diagnóstico + conserto) e autoteste
import os, sys, json, time, shutil, subprocess, wave, numpy as np
from .base import CASA, MODELOS, RAIZ, MOTOR, diz, grava, listar_estilos
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'

def doutor(consertar=False):
    ok = True; itens = []
    def item(nome, bom, dica, aviso=False):
        nonlocal ok; ok &= bool(bom) or aviso; itens.append((nome, bom, dica)); diz(('  ✅ ' if bom else ('  ⚠️ ' if aviso else '  ❌ ')) + nome + ('' if bom else ' — ' + dica))
    diz('DOUTOR da Máquina de Reels')
    item(f'Python {sys.version.split()[0]}', sys.version_info >= (3, 9), 'precisa de Python 3.9+')
    for mod, nome in [('numpy', 'numpy'), ('scipy', 'scipy'), ('PIL', 'pillow'), ('cv2', 'opencv'), ('faster_whisper', 'faster-whisper'), ('playwright', 'playwright')]:
        try: m = __import__(mod); assert mod != 'cv2' or hasattr(m, 'CascadeClassifier'); item(nome, True, '')
        except Exception: item(nome, False, 'biblioteca faltando')
    try:
        from .base import ffmpeg; f = ffmpeg(); r = subprocess.run([f, '-hide_banner', '-filters'], capture_output=True, text=True)
        item('ffmpeg', all(x in r.stdout for x in ('loudnorm', 'afftdn', 'ebur128')), 'ffmpeg sem os filtros de áudio')
    except BaseException: item('ffmpeg', False, 'não encontrado')
    try:
        from playwright.sync_api import sync_playwright
        from .pagina import navegador
        with sync_playwright() as pw: b = navegador(pw); b.close()
        item('navegador de render', True, '')
    except BaseException as e: item('navegador de render', False, 'Chromium não abre')
    item('modelo de transcrição (whisper small)', os.path.exists(os.path.join(MODELOS, 'whisper-small', 'model.bin')), 'vai baixar sozinho no primeiro vídeo ou no conserto')
    item('fontes', len(os.listdir(os.path.join(RAIZ, 'fontes', 'arquivos'))) > 20, 'pasta fontes/ incompleta: reinstale pelo arquivo')
    item('estilos', len(listar_estilos()) >= 8, 'pasta estilos/ incompleta: reinstale pelo arquivo')
    from .base import perfil as _pf
    pf = bool(_pf().get('nome') or _pf().get('arroba'))
    item('perfil do aluno', pf, 'pergunte nome, @, palavra do CTA, cores e capa com/sem foto (uma vez) e grave em perfil.md (pasta da Máquina)', aviso=True)
    livre = shutil.disk_usage(CASA if os.path.exists(CASA) else os.path.expanduser('~')).free / 1e9
    item(f'espaço livre {livre:.1f} GB', livre > 2, 'libere pelo menos 2 GB (cada minuto de vídeo usa ~300 MB enquanto edita)', aviso=True)
    if not ok and consertar:
        diz('Consertando...'); r = subprocess.run([sys.executable, os.path.join(MOTOR, 'instalar.py'), '--sem-extras'])
        return r.returncode == 0
    diz('Tudo certo.' if ok else 'Há itens para consertar. Rode: maquina.py doutor --consertar')
    return ok

def teste():
    """Autoteste de 5 s, sem internet e sem rosto de ninguém: só animação + voz sintética."""
    t0 = time.time(); d = os.path.join(CASA, 'autoteste'); shutil.rmtree(d, ignore_errors=True); trab = os.path.join(d, '.trabalho'); os.makedirs(trab)
    sr = 48000; tt = np.arange(int(5.2 * sr)) / sr
    env = (np.sin(2 * np.pi * 2.6 * tt) > -.2) * (tt < 5.0)
    x = (.25 * np.sin(2 * np.pi * 180 * tt) + .1 * np.sin(2 * np.pi * 360 * tt)) * env * np.minimum(1, tt * 20)
    with wave.open(os.path.join(trab, 'voz.wav'), 'w') as o: o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((x * 32767).astype(np.int16).tobytes())
    frase = 'Sua Máquina de Reels está pronta para editar 120 vídeos.'.split(); ws = []; t = .2
    for w in frase: dd = .22 + .04 * len(w); ws.append({'w': w, 's': round(t, 3), 'e': round(t + dd, 3)}); t += dd + .06
    grava(os.path.join(trab, 'palavras.json'), ws)
    grava(os.path.join(trab, 'projeto.json'), {'nome': 'autoteste', 'estilo': 'papel-split', 'formato': '9:16', 'dur': 5.2, 'camN': 0, 'temVideo': False, 'cortes': [],
          'plano': {'cenas': [{'de': 0, 'modo': 'anim', 'anim': {'tipo': 'icone', 'icone': 'clapperboard', 'palavra': 2}}, {'de': 5, 'modo': 'anim', 'anim': {'tipo': 'contador', 'valor': '120', 'rotulo': 'vídeos', 'palavra': 8, 'v': 'gigante'}}]},
          'chave': [3, 8]})
    from .render import render
    from .base import lufs
    out = render(d, previa=True, procs=1)
    I, TP = lufs(out)
    ok = os.path.exists(out) and os.path.getsize(out) > 20000 and I is not None and abs(I + 14) < 1.5
    try:
        from faster_whisper import WhisperModel
        mw = os.path.join(MODELOS, 'whisper-small'); WhisperModel(mw if os.path.exists(os.path.join(mw, 'model.bin')) else 'small', device='cpu', compute_type='int8')
        voz = 'ok'
    except Exception as e: voz = 'FALHOU (' + str(e).splitlines()[0][:80] + ')'
    diz(f'Autoteste: vídeo {"ok" if ok else "FALHOU"} ({I} LUFS) | transcrição {voz} | {int(time.time() - t0)} s')
    if ok and voz == 'ok': diz('✅ Máquina pronta'); return True
    diz('❌ Algo falhou. Rode: maquina.py doutor --consertar'); return False
