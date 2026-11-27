# Máquina de Reels © Igor Henrique · @igao.ia — Fábrica de Capas (foto recortada ou só texto; 3 variações)
import os, re, json, pathlib
from .base import ler, diz, RAIZ, CASA, projeto_dir, perfil, estilo_dir
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'
U = lambda p: pathlib.Path(os.path.abspath(p)).as_uri()
esc = lambda s: str(s).replace('&', '&amp;').replace('<', '&lt;')

def avatar(foto, saida=None):
    """Recorta cabeça e ombros num quadrado centrado no rosto (detecção de rosto), sem exagerar no zoom."""
    import cv2, numpy as np
    from PIL import Image, ImageOps
    saida = saida or os.path.join(RAIZ, 'avatar.png'); os.makedirs(os.path.dirname(saida), exist_ok=True)
    im = ImageOps.exif_transpose(Image.open(foto)).convert('RGB'); W, H = im.size
    g = cv2.cvtColor(np.asarray(im.resize((max(1, W // 2), max(1, H // 2)))), cv2.COLOR_RGB2GRAY)
    from .base import detector_rosto
    det = detector_rosto()
    f = det.detectMultiScale(g, 1.1, 5, minSize=(40, 40)) if det is not None else []
    if len(f):
        x, y, w, h = [v * 2 for v in max(f, key=lambda r: r[2] * r[3])]
        lado = min(W, H, int(h * 2.5)); cx, cy = x + w / 2, y + h * .62
    else:
        lado = min(W, H); cx, cy = W / 2, min(H / 2, lado / 2 + H * .05)
    x0 = int(min(max(0, cx - lado / 2), W - lado)); y0 = int(min(max(0, cy - lado / 2), H - lado))
    im.crop((x0, y0, x0 + lado, y0 + lado)).resize((400, 400), Image.LANCZOS).save(saida)
    diz('Avatar salvo: %s (%s)', saida, 'rosto encontrado' if len(f) else 'rosto não encontrado: recorte central')
    return saida

def _icones(titulo, n=3):
    from .plano import ICONES
    low = titulo.lower(); out = [v for k, v in ICONES if re.search(k, low)]
    for x in ['sparkles', 'zap', 'star', 'rocket', 'target']:
        if len(out) >= n: break
        if x not in out: out.append(x)
    return out[:n]

def _html(cfg, titulo, destaque, foto_png, var, icones, pf):
    T = titulo.upper() if cfg.get('maiusc') else titulo
    ws = T.split(); dk = (destaque or '').lower().strip()
    if not dk:  # palavra mais forte = a mais longa
        dk = max(ws, key=lambda w: len(re.sub(r'\W', '', w))).lower()
    def chave(w):
        if w.lower().strip('.,!?') != dk.strip('.,!?'): return esc(w)
        c = cfg['chave']
        if c == 'sel': return f'<span class="sel"><b><i></i><i></i></b><span>{esc(w)}</span></span>'
        if c == 'papel': return f'<span style="font-family:\'TeX Gyre Termes\';font-style:italic;border-bottom:12px solid #D40012;padding-bottom:4px">{esc(w)}</span>'
        return f'<span style="{c}">{esc(w)}</span>'
    tit = ' '.join(chave(w) for w in ws)
    sel = cfg.get('sel', '#0D99FF')
    fundo = f"background:{cfg['fundo']};"
    grade = f"<div style=\"position:absolute;inset:0;background-image:linear-gradient({cfg['grade']} 1px,transparent 1px),linear-gradient(90deg,{cfg['grade']} 1px,transparent 1px);background-size:{cfg['passo']}px {cfg['passo']}px\"></div>" if cfg.get('grade') else ''
    papel = '<svg style="position:absolute;inset:0;opacity:.1;mix-blend-mode:multiply" width="100%" height="100%"><filter id="p"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3"/></filter><rect width="100%" height="100%" filter="url(#p)"/></svg>' if cfg.get('papel') else ''
    ink = cfg['tinta']; fz = cfg['fonte']
    ital = 'font-style:italic;' if cfg.get('italico') else ''
    contorno = '-webkit-text-stroke:12px rgba(10,10,12,.95);paint-order:stroke fill;' if cfg.get('contorno') else ''
    # posições por variação (dentro da área 3:4 do grid: y 260–1660)
    if foto_png:
        foto_css = {1: 'left:50%;bottom:0;height:1180px;transform:translateX(-50%)', 2: 'right:-60px;bottom:0;height:1250px', 3: 'left:50%;bottom:0;height:1450px;transform:translateX(-50%)'}[var]
        tit_css = {1: 'left:70px;right:70px;top:300px;text-align:center', 2: 'left:70px;right:430px;top:360px;text-align:left', 3: 'left:70px;right:70px;top:1180px;text-align:center'}[var]
    else:
        foto_css = ''
        tit_css = {1: 'left:80px;right:80px;top:560px;text-align:center', 2: 'left:80px;right:80px;top:420px;text-align:left', 3: 'left:80px;right:80px;top:700px;text-align:center'}[var]
        if cfg.get('_quadro'): tit_css = {1: 'left:80px;right:80px;top:300px;text-align:center', 2: 'left:80px;right:80px;top:300px;text-align:left', 3: 'left:80px;right:80px;top:1080px;text-align:center'}[var]
    ics = ''
    if cfg.get('icones') != 'nenhum':
        from .base import WEB
        pos = [(90, 1000), (840, 940), (840, 1420)] if foto_png else [(140, 300), (800, 1300), (180, 1350)]
        if var == 3 and foto_png: pos = [(110, 320), (830, 380), (860, 900)]
        for k, (ic, (x, y)) in enumerate(zip(icones, pos)):
            bg = {'pixel': f'background:#FFD23F;border:6px solid #1B1B1F;border-radius:0;box-shadow:8px 8px 0 #1B1B1F;color:#1B1B1F',
                  'polaroid': 'background:#FBF7EF;border:4px solid #141210;border-radius:6px;box-shadow:8px 8px 0 #141210;color:#141210',
                  'heroi': f'background:linear-gradient(160deg,#7aa7ff,{sel});border-radius:28%;box-shadow:0 0 60px {sel};color:#fff'}.get(cfg['icones'], 'background:var(--card);border-radius:28%;box-shadow:0 20px 40px rgba(0,0,0,.18);color:var(--acc)')
            ics += f'<div class="ic" style="left:{x}px;top:{y}px;transform:rotate({[-8, 7, -4][k]}deg);{bg}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-ic="{ic}"></svg></div>'
    jan = '<div style="position:absolute;left:50px;right:50px;top:240px;height:1000px;border-radius:24px;background:#171A21;border:1px solid rgba(255,255,255,.08)"><div style="height:44px;background:#1D212A;border-radius:24px 24px 0 0;display:flex;gap:10px;align-items:center;padding-left:18px"><i style="width:14px;height:14px;border-radius:50%;background:#FF5F57"></i><i style="width:14px;height:14px;border-radius:50%;background:#FEBC2E"></i><i style="width:14px;height:14px;border-radius:50%;background:#28C840"></i></div></div>' if cfg.get('janela') else ''
    kick = f'<div style="position:absolute;left:80px;right:80px;top:250px;display:flex;justify-content:space-between;font:700 26px \'Inter Tight\';letter-spacing:.22em;color:{ink};border-bottom:3px solid {ink};padding-bottom:12px"><span>{esc(cfg["kicker"])}</span><span>{esc("@" + pf["arroba"]) if pf.get("arroba") else ""}</span></div>' if cfg.get('kicker') else ''
    foto = f'<img src="{U(foto_png)}" style="position:absolute;{foto_css};filter:{cfg.get("sombraFoto", "none")}">' if foto_png else ''
    return f'''<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="{U(os.path.join(RAIZ, 'fontes', 'fontes.css'))}">
<style>*{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1920px;overflow:hidden;position:relative;{fundo}--card:{cfg.get('card', '#fff')};--acc:{cfg.get('acento', sel)}}}
.t{{position:absolute;{tit_css};font:{fz};{ital}letter-spacing:-.02em;color:{ink};{contorno}z-index:3}}
.ic{{position:absolute;width:150px;height:150px;display:grid;place-items:center;z-index:2}}.ic svg{{width:58%;height:58%}}
.sel{{position:relative;display:inline-block;padding:0 .14em;font-family:'Instrument Serif';font-style:italic;font-weight:400}}.sel>b{{position:absolute;inset:0;border:4px solid {sel};background:color-mix(in srgb,{sel} 18%,transparent)}}
.sel>b>i{{position:absolute;width:22px;height:22px;background:#fff;border:4px solid {sel}}}.sel>b>i:first-child{{left:-13px;top:-13px}}.sel>b>i:last-child{{right:-13px;bottom:-13px}}.sel>span{{position:relative}}</style></head>
<body>{grade}{papel}{jan}{kick}{ics}{foto}<div class="t" id="t">{tit}</div>
<script src="{U(os.path.join(RAIZ, 'motor', 'web', 'lib', 'icones.js'))}"></script>
<script>document.querySelectorAll('[data-ic]').forEach(s=>s.innerHTML=(window.ICONES||{{}})[s.dataset.ic]||'');
const t=document.getElementById('t');document.fonts.ready.then(()=>{{let fs=parseFloat(getComputedStyle(t).fontSize);const maxH={'560' if foto_png else '820'};
while((t.scrollHeight>maxH||t.scrollWidth>t.clientWidth+2)&&fs>40){{fs-=4;t.style.fontSize=fs+'px';}}window.PRONTO=1;}});</script></body></html>'''

def capa(pasta, titulo, foto=None, destaque=None, variacoes=1, estilo=None, com_foto=None, quadro=None):
    proj_dir, trab = projeto_dir(pasta); os.makedirs(trab, exist_ok=True)
    proj = ler(os.path.join(trab, 'projeto.json'), {}); pf = perfil()
    est = estilo or proj.get('estilo') or pf.get('estilo') or 'papel-split'
    ed = estilo_dir(est); base = ler(os.path.join(ed, 'estilo.json'), {}).get('base', est)
    cfg = ler(os.path.join(RAIZ, 'capas', base + '.json'), None) or ler(os.path.join(RAIZ, 'capas', 'papel-split.json'))
    cfg = dict(cfg, **ler(os.path.join(ed, 'capa.json'), {}))
    if quadro is not None:   # fundo = um quadro do vídeo pronto (estilos 100% animação), escurecido onde fica o título
        import subprocess
        src = os.path.join(proj_dir, 'reels-final.mp4')
        if not os.path.exists(src): raise SystemExit('Para usar --quadro, renderize o vídeo antes (reels-final.mp4).')
        qj = os.path.join(trab, 'quadro-capa.jpg')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(float(quadro)), '-i', src, '-frames:v', '1', '-vf', 'scale=1080:1920', '-q:v', '2', qj], check=True)
        cfg = dict(cfg, fundo=f"linear-gradient(180deg,rgba(0,0,0,.62) 0%,rgba(0,0,0,.18) 34%,rgba(0,0,0,0) 55%),url('{U(qj)}') center/cover", grade=None, papel=False, icones='nenhum', _quadro=True)
        com_foto = False
    if com_foto is None: com_foto = pf.get('capa_foto', True)
    foto = foto or (pf.get('foto') if com_foto else None)
    png = None
    if foto and com_foto:
        if not os.path.exists(foto): raise SystemExit(f'Foto não encontrada: {foto}')
        from .seg import recorte_foto
        png = os.path.join(trab, 'capa-recorte.png')
        if not os.path.exists(png) or os.path.getmtime(png) < os.path.getmtime(foto): diz('Tirando o fundo da foto (%s)...', recorte_foto(foto, png))
    from playwright.sync_api import sync_playwright
    from .pagina import navegador
    saidas = []
    with sync_playwright() as pw:
        b = navegador(pw); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        for v in range(1, max(1, min(3, variacoes)) + 1):
            h = os.path.join(trab, f'capa{v}.html'); open(h, 'w', encoding='utf-8').write(_html(cfg, titulo, destaque, png, v, _icones(titulo), pf))
            pg.goto(pathlib.Path(h).as_uri()); pg.wait_for_function('() => window.PRONTO', timeout=20000)
            s = os.path.join(proj_dir, 'capa.jpg' if v == 1 else f'capa-{v}.jpg'); pg.screenshot(path=s, type='jpeg', quality=92); saidas.append(s)
        b.close()
    diz('Capa pronta: %s', ', '.join(saidas)); return saidas
