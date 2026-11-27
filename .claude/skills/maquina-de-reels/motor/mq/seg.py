# Máquina de Reels © Igor Henrique · @igao.ia — recorte da pessoa (MediaPipe no navegador, sem internet)
import os, base64, io, threading, functools, http.server, socketserver, numpy as np
from PIL import Image, ImageFilter
from .base import WEB, diz
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'

class _H(http.server.SimpleHTTPRequestHandler):
    raizes = {}
    def translate_path(self, path):
        path = path.split('?')[0]
        for pre, d in self.raizes.items():
            if path.startswith(pre): return os.path.join(d, path[len(pre):].lstrip('/'))
        return '/nao-existe'
    def log_message(self, *a): pass

def _servidor(raizes):
    H = type('H', (_H,), {'raizes': raizes, 'extensions_map': dict(_H.extensions_map, **{'.wasm': 'application/wasm', '.js': 'text/javascript'})})
    s = socketserver.ThreadingTCPServer(('127.0.0.1', 0), H); s.daemon_threads = True
    threading.Thread(target=s.serve_forever, daemon=True).start(); return s

def mascaras(imagens, w=540, h=960):
    """imagens: lista de caminhos. Devolve lista de arrays float (0..1) com a máscara da pessoa."""
    from playwright.sync_api import sync_playwright
    from .pagina import navegador
    pasta = os.path.dirname(os.path.abspath(imagens[0]))
    s = _servidor({'/seg/': os.path.join(WEB, 'seg'), '/img/': pasta}); porta = s.server_address[1]
    out = []
    try:
        with sync_playwright() as pw:
            b = navegador(pw); pg = b.new_page()
            pg.goto(f'http://127.0.0.1:{porta}/seg/seg.html'); pg.wait_for_function('() => window.ok', timeout=60000)
            for p in imagens:
                d = pg.evaluate('([s,w,h]) => window.run(s,w,h)', [f'http://127.0.0.1:{porta}/img/' + os.path.basename(p), w, h])
                im = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).split()[-1]
                out.append(np.asarray(im, dtype=np.float32) / 255)
            b.close()
    finally: s.shutdown()
    return out

def matte(trab, faixas):
    """faixas: [(quadro_ini, quadro_fim)] (1-based, inclusivo). Grava matte/aNNNNN.png (alfa = pessoa)."""
    md = os.path.join(trab, 'matte'); os.makedirs(md, exist_ok=True)
    for a, b in faixas:
        fs = [os.path.join(trab, 'cam', f'c{i:05d}.jpg') for i in range(a, b + 1)]
        fs = [f for f in fs if os.path.exists(f)]
        if not fs: continue
        diz('  recortando a pessoa: quadros %d–%d', a, b)
        ms = mascaras(fs, 288, 512); prev = None
        W0, H0 = Image.open(fs[0]).size
        for f, m in zip(fs, ms):
            m = np.clip((m - .35) / .3, 0, 1)
            if prev is not None: m = .6 * m + .4 * prev          # sem tremor
            prev = m
            al = Image.fromarray((m * 255).astype(np.uint8), 'L').filter(ImageFilter.GaussianBlur(1.2)).resize((W0, H0), Image.BICUBIC)
            im = Image.new('LA', (W0, H0), 255); im.putalpha(al)
            im.save(os.path.join(md, 'a' + os.path.basename(f)[1:-4] + '.png'))

def recorte_foto(foto, saida):
    """Foto do aluno sem fundo (PNG). Tenta rembg (melhor borda); sem ele, usa o MediaPipe local."""
    im = Image.open(foto).convert('RGB')
    try:
        import importlib.util, subprocess, sys
        if importlib.util.find_spec('rembg') is None:
            diz('  instalando o recorte de fundo de alta qualidade (só na primeira capa)...')
            subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'rembg', 'onnxruntime'], capture_output=True, timeout=600)
        from rembg import remove, new_session
        try: ses = new_session('u2net_human_seg')
        except Exception: ses = new_session('u2net')
        out = remove(im, session=ses, post_process_mask=True)
        out.save(saida); return 'rembg'
    except Exception as e:
        diz('  (rembg indisponível: %s — usando o recorte local)', str(e).splitlines()[0][:120])
    tmp = os.path.join(os.path.dirname(os.path.abspath(saida)), '_foto_tmp.jpg')
    w, h = im.size; esc = min(1, 1280 / max(w, h)); im2 = im.resize((int(w * esc), int(h * esc))); im2.save(tmp, quality=95)
    m = mascaras([tmp], im2.size[0], im2.size[1])[0]; os.remove(tmp)
    al = Image.fromarray((np.clip((m - .3) / .4, 0, 1) * 255).astype(np.uint8), 'L').filter(ImageFilter.GaussianBlur(1.5))
    out = im2.convert('RGBA'); out.putalpha(al); out.save(saida); return 'mediapipe'
