# Máquina de Reels © Igor Henrique · @igao.ia — utilidades comuns
import os, sys, json, subprocess, shutil, re, platform, glob, time
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'
MOTOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAIZ = os.path.dirname(MOTOR)                     # pasta maquina-de-reels/
WEB = os.path.join(MOTOR, 'web')
ESTILOS = os.path.join(RAIZ, 'estilos')
CASA = os.environ.get('MAQUINA_CASA') or os.path.join(os.path.expanduser('~'), '.maquina-de-reels')
MODELOS = os.path.join(CASA, 'modelos')
FPS = 30
FORMATOS = {'9:16': (1080, 1920), '4:5': (1080, 1350), '16:9': (1920, 1080), '1:1': (1080, 1080)}

def diz(msg, *a):
    print(msg % a if a else msg, flush=True)

def ler(p, padrao=None):
    try:
        with open(p, encoding='utf-8') as f: return json.load(f)
    except FileNotFoundError:
        if padrao is not None: return padrao
        raise

def grava(p, obj):
    os.makedirs(os.path.dirname(os.path.abspath(p)), exist_ok=True)
    tmp = p + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f: json.dump(obj, f, ensure_ascii=False, indent=1)
    os.replace(tmp, p)

_FF = None
def ffmpeg():
    """ffmpeg do sistema; se não houver, o que veio pelo pip (imageio-ffmpeg)."""
    global _FF
    if _FF: return _FF
    c = shutil.which('ffmpeg')
    if not c:
        try:
            import imageio_ffmpeg; c = imageio_ffmpeg.get_ffmpeg_exe()
        except Exception: c = None
    if not c: raise SystemExit('ERRO: ffmpeg não encontrado. Rode: python3 motor/maquina.py doutor --consertar')
    _FF = c; return c

def ff(args, silencioso=True):
    cmd = [ffmpeg(), '-hide_banner', '-y'] + (['-v', 'error'] if silencioso else []) + list(args)
    r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace')
    if r.returncode != 0: raise RuntimeError('ffmpeg falhou: ' + ' '.join(map(str, args))[:300] + '\n' + r.stderr[-1500:])
    return r

def sonda(caminho):
    """Lê duração, tamanho, fps e se tem vídeo/áudio usando só o ffmpeg (sem ffprobe)."""
    r = subprocess.run([ffmpeg(), '-hide_banner', '-i', caminho], capture_output=True, text=True, encoding='utf-8', errors='replace')
    s = r.stderr; info = {'dur': 0.0, 'w': 0, 'h': 0, 'fps': 30.0, 'video': False, 'audio': False, 'rot': 0}
    m = re.search(r'Duration: (\d+):(\d+):([\d.]+)', s)
    if m: info['dur'] = int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3])
    for ln in s.splitlines():
        if 'Stream #' in ln and 'Video:' in ln and 'attached pic' not in ln and not info['video']:
            info['video'] = True
            mm = re.search(r', (\d{2,5})x(\d{2,5})', ln)
            if mm: info['w'], info['h'] = int(mm[1]), int(mm[2])
            mf = re.search(r'([\d.]+) fps', ln) or re.search(r'([\d.]+) tbr', ln)
            if mf: info['fps'] = float(mf[1])
        if 'Stream #' in ln and 'Audio:' in ln: info['audio'] = True
    mr = re.search(r'rotate\s*:\s*(-?\d+)', s) or re.search(r'rotation of (-?[\d.]+) degrees', s)
    if mr:
        info['rot'] = int(float(mr[1])) % 360
        if info['rot'] in (90, 270): info['w'], info['h'] = info['h'], info['w']
    return info

def lufs(wav):
    r = subprocess.run([ffmpeg(), '-hide_banner', '-nostats', '-i', wav, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf-8', errors='replace')
    s = r.stderr[r.stderr.rfind('Summary:'):]
    I = re.search(r'I:\s+(-?[\d.]+) LUFS', s); TP = re.search(r'Peak:\s+(-?[\d.]+) dBFS', s)
    return (float(I[1]) if I else None, float(TP[1]) if TP else None)

def projeto_dir(p):
    """Aceita a pasta do vídeo (Reels/<nome>) ou a .trabalho dentro dela."""
    p = os.path.abspath(p)
    if os.path.basename(p) == '.trabalho': return os.path.dirname(p), p
    return p, os.path.join(p, '.trabalho')

def estilo_dir(slug):
    for base in (ESTILOS, os.path.join(CASA, 'estilos')):
        d = os.path.join(base, slug)
        if os.path.isdir(d): return d
    raise SystemExit(f'Estilo "{slug}" não existe. Estilos: ' + ', '.join(listar_estilos()))

def listar_estilos():
    out = []
    for base in (ESTILOS, os.path.join(CASA, 'estilos')):
        for d in sorted(glob.glob(os.path.join(base, '*', 'tema.css'))): out.append(os.path.basename(os.path.dirname(d)))
    return out

def perfil():
    """perfil.md do aluno (perguntado uma vez): nome, @, palavra do CTA, cores, capa com/sem foto, foto."""
    cand = [os.path.join(CASA, 'perfil.md'), os.path.join(RAIZ, 'perfil.md')]   # o da pasta da Máquina vale por último
    txt = '\n'.join(open(c, encoding='utf-8').read() for c in cand if os.path.exists(c))
    d = {}
    txt = re.sub(r'<!--.*?-->', '', txt, flags=re.S)
    for ln in txt.splitlines():
        m = re.match(r'\s*[-*]?\s*\**([A-Za-zÀ-ú @/()0-9]+?)\**\s*:\s*(.*)$', ln)
        if not m: continue
        k = m[1].strip().lower(); v = re.sub(r'\s+\(.*\)\s*$', '', m[2]).strip().strip('`').strip()
        if not v or v.startswith('('): continue
        if k.startswith('nome'): d['nome'] = v
        elif k.startswith('@') or 'arroba' in k or 'instagram' in k: d['arroba'] = v.lstrip('@')
        elif 'cta' in k or 'palavra' in k: d['cta'] = v.upper()
        elif 'cor' in k and 'destaque' in k: d['cor'] = v
        elif 'capa' in k: d['capa_foto'] = not re.search(r'sem', v, re.I)
        elif 'foto' in k: d['foto'] = os.path.expanduser(v)
        elif 'estilo' in k: d['estilo'] = v
    for av in (os.path.join(RAIZ, 'avatar.png'), os.path.join(CASA, 'avatar.png')):
        if os.path.exists(av): d['avatar_arquivo'] = av; break
    return d

def tempo_humano(seg):
    seg = int(round(seg)); return f'{seg // 60} min {seg % 60:02d} s' if seg >= 60 else f'{seg} s'

def detector_rosto():
    """Haar do OpenCV (arquivo incluído no pacote: o OpenCV 5 não traz mais)."""
    import cv2
    for c in (os.path.join(MOTOR, 'modelos', 'rosto-haar.xml'), os.path.join(getattr(cv2, 'data', None) and cv2.data.haarcascades or '', 'haarcascade_frontalface_default.xml')):
        if os.path.exists(c):
            d = cv2.CascadeClassifier(c)
            if not d.empty(): return d
    return None
