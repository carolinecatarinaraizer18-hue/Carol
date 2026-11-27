#!/usr/bin/env python3
# Máquina de Reels © Igor Henrique · @igao.ia — instalador (só biblioteca padrão; roda com qualquer Python 3.9+)
# uso: python3 motor/instalar.py      (Windows: py motor\instalar.py)
import os, sys, json, subprocess, platform, shutil, hashlib, tarfile, io, urllib.request, time, venv
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'
for _s in (sys.stdout, sys.stderr):      # Windows: acentos e emojis no terminal
    try: _s.reconfigure(encoding='utf-8', errors='replace')
    except Exception: pass
os.environ.setdefault('PYTHONIOENCODING', 'utf-8')
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
CASA = os.environ.get('MAQUINA_CASA') or os.path.join(os.path.expanduser('~'), '.maquina-de-reels')
MODELOS = os.path.join(CASA, 'modelos'); WIN = platform.system() == 'Windows'
PACOTES = ['numpy', 'scipy', 'pillow', 'faster-whisper', 'opencv-python-headless<5', 'playwright', 'imageio-ffmpeg']
OPCIONAIS = ['rembg', 'onnxruntime']
def diz(m): print(m, flush=True)
def roda(cmd, **kw): return subprocess.run(cmd, capture_output=True, text=True, **kw)

def py_tem_tudo(py):
    r = roda([py, '-c', 'import numpy, scipy, PIL, faster_whisper, cv2, playwright; cv2.CascadeClassifier; print("ok")'])
    return r.returncode == 0 and 'ok' in r.stdout

def escolher_python():
    """1) Python atual já com tudo (ex.: nuvem do Claude Code)  2) venv próprio em ~/.maquina-de-reels/venv."""
    limpo = os.environ.get('MAQUINA_VENV_LIMPO') == '1'      # força um ambiente zerado (teste/conserto)
    if not limpo and py_tem_tudo(sys.executable): return sys.executable
    vd = os.path.join(CASA, 'venv'); py = os.path.join(vd, 'Scripts' if WIN else 'bin', 'python.exe' if WIN else 'python')
    if not os.path.exists(py):
        diz('• Criando o ambiente da Máquina (uma vez só)...')
        try: venv.EnvBuilder(with_pip=True, system_site_packages=not limpo).create(vd)
        except Exception as e:
            diz(f'  não deu pra criar ambiente separado ({e}); vou usar o Python do sistema.'); return sys.executable
    return py

def pip(py, pacotes, opcional=False):
    base = [py, '-m', 'pip', 'install', '-q', '--disable-pip-version-check']
    r = roda(base + pacotes)
    if r.returncode != 0 and not opcional:
        r = roda(base + ['--user'] + pacotes) if py == sys.executable else r
        if r.returncode != 0:
            r2 = roda(base + ['--break-system-packages'] + pacotes)
            if r2.returncode != 0: raise SystemExit('ERRO ao instalar pacotes Python:\n' + (r.stderr or r2.stderr)[-1500:])
    return r.returncode == 0

def versao_playwright_local():
    """Se o Python do computador já tem Playwright com navegador baixado (nuvem do Claude Code/Codex), usa a MESMA versão
    no ambiente da Máquina — assim o Chromium que já está instalado é reaproveitado (sem baixar 150 MB)."""
    r = roda([sys.executable, '-c', 'import importlib.metadata as m; print(m.version("playwright"))'])
    v = r.stdout.strip() if r.returncode == 0 else ''
    return v if v and v[0].isdigit() else ''

def ffmpeg_ok(py):
    if shutil.which('ffmpeg'): return 'sistema'
    r = roda([py, '-c', 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'])
    return 'pip' if r.returncode == 0 else None

def chromium(py):
    teste = 'from playwright.sync_api import sync_playwright\nimport sys\nwith sync_playwright() as p:\n  for kw in ({},{"channel":"chrome"},{"channel":"msedge"}):\n    try:\n      b=p.chromium.launch(**kw); b.close(); print("ok", kw); sys.exit(0)\n    except Exception as e: pass\nsys.exit(1)'
    r = roda([py, '-c', teste])
    if r.returncode == 0 and not ('channel' in r.stdout): return 'chromium'
    diz('• Baixando o navegador de render (Chromium)...')
    r2 = roda([py, '-m', 'playwright', 'install', 'chromium'])
    if r2.returncode != 0 and not WIN and hasattr(os, 'geteuid') and os.geteuid() == 0:
        roda([py, '-m', 'playwright', 'install', '--with-deps', 'chromium'])
    r = roda([py, '-c', teste])
    if r.returncode == 0: return 'chromium' if 'channel' not in r.stdout else ('Chrome do computador' if 'chrome' in r.stdout else 'Edge do computador')
    return None

NPM = 'https://registry.npmjs.org/@skillninja/shortmovie-telop-model-p{k}/-/shortmovie-telop-model-p{k}-1.0.0.tgz'
SHA = 'ca732cb1379efc49417d028465f543d83a39de2c61f3027678de103dc404ce73'
def modelo_whisper(py):
    d = os.path.join(MODELOS, 'whisper-small')
    if os.path.exists(os.path.join(d, 'model.bin')): return 'já instalado'
    os.makedirs(d, exist_ok=True)
    diz('• Baixando o modelo de transcrição em português (whisper small, ~470 MB, uma vez só)...')
    r = roda([py, '-c', f'from huggingface_hub import snapshot_download as s; s("Systran/faster-whisper-small", local_dir=r"{d}")'])
    if r.returncode == 0 and os.path.exists(os.path.join(d, 'model.bin')): return 'Hugging Face'
    # plano B: espelho no registro do npm (4 partes, conferidas por SHA-256)
    partes = []
    for k in range(4):
        try:
            with urllib.request.urlopen(NPM.format(k=k), timeout=120) as u: data = u.read()
        except Exception as e:
            return None
        with tarfile.open(fileobj=io.BytesIO(data)) as t:
            for m in t.getmembers():
                n = os.path.basename(m.name)
                if n.startswith('model.bin.part'): partes.append((n, t.extractfile(m).read()))
                elif n in ('config.json', 'tokenizer.json', 'vocabulary.json', 'preprocessor_config.json'):
                    open(os.path.join(d, n), 'wb').write(t.extractfile(m).read())
    partes.sort(); h = hashlib.sha256(); tmp = os.path.join(d, 'model.bin.tmp')
    with open(tmp, 'wb') as f:
        for _, b in partes: f.write(b); h.update(b)
    if h.hexdigest() != SHA: os.remove(tmp); return None
    os.replace(tmp, os.path.join(d, 'model.bin')); return 'espelho npm'

def main():
    t0 = time.time(); os.makedirs(MODELOS, exist_ok=True)
    diz(f'Máquina de Reels v1.0 — instalando ({platform.system()} {platform.machine()}, Python {platform.python_version()})')
    if sys.version_info < (3, 9): raise SystemExit('ERRO: precisa de Python 3.9 ou mais novo.')
    py = escolher_python()
    if not py_tem_tudo(py):
        v = versao_playwright_local(); pk = [('playwright==' + v if (x == 'playwright' and v) else x) for x in PACOTES]
        diz('• Instalando as bibliotecas (transcrição, imagem, navegador)...'); pip(py, pk)
    else:
        pip(py, ['imageio-ffmpeg'], opcional=True)
    ff = ffmpeg_ok(py)
    if not ff: pip(py, ['imageio-ffmpeg']); ff = ffmpeg_ok(py)
    nav = chromium(py)
    mw = modelo_whisper(py)
    cfg = {'python': py, 'raiz': RAIZ, 'versao': '1.0', 'ffmpeg': ff, 'navegador': nav, 'whisper': mw, 'instalado_em': time.strftime('%Y-%m-%d %H:%M')}
    json.dump(cfg, open(os.path.join(CASA, 'config.json'), 'w'), indent=1)
    diz(f'  ffmpeg: {ff or "FALTANDO"} | navegador: {nav or "FALTANDO"} | modelo de voz: {mw or "FALTANDO (vai baixar no 1º vídeo)"}')
    # recorte de foto de alta qualidade (opcional; sem ele a capa usa o recorte local)
    if '--com-extras' in sys.argv:
        diz('• Instalando o recorte de fundo das fotos (opcional)...')
        cfg['rembg'] = pip(py, OPCIONAIS, opcional=True); json.dump(cfg, open(os.path.join(CASA, 'config.json'), 'w'), indent=1)
    diz(f'Instalação concluída em {int(time.time() - t0)} s. Rodando o autoteste...')
    r = subprocess.run([py, os.path.join(AQUI, 'maquina.py'), 'teste'])
    sys.exit(r.returncode)

if __name__ == '__main__': main()
