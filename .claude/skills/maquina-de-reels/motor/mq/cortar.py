# Máquina de Reels © Igor Henrique · @igao.ia — corta pausas, erros e repetições mantendo a sincronia quadro a quadro
import os, re, json, wave, glob, shutil, numpy as np
from .base import ff, ffmpeg, diz, grava, ler, FPS, sonda
from .transcrever import norm
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'
VICIOS = re.compile(r'^(é+|eh+|ã+h*|ah+|hum+|hm+|uhum|ahn|né)$')

def decidir(words, respiro=.30, folga_in=.06, folga_out=.09, tirar_repeticoes=True):
    """Devolve (trechos [[a,b]...] no tempo original, removidos [{tipo,texto,s,e}])."""
    rem = []; manter = [True] * len(words)
    for i, w in enumerate(words):
        if w.get('fora'): manter[i] = False
    if any(w.get('fora') for w in words):
        txt = ' '.join(w['w'] for w in words if w.get('fora'))
        if txt: rem.append({'tipo': 'fora do roteiro', 'texto': txt[:200]})
    n = [norm(w['w']) for w in words]
    for i, w in enumerate(words):
        if manter[i] and VICIOS.match(n[i] or '') and (n[i] != 'ne' or (i + 1 < len(words) and words[i + 1]['s'] - w['e'] > .25)):
            manter[i] = False; rem.append({'tipo': 'vício', 'texto': w['w'], 's': w['s']})
    if tirar_repeticoes and not any(w.get('fora') for w in words):
        i = 0
        while i < len(words):
            feito = False
            for j in range(i + 1, min(len(words), i + 14)):
                k = 0
                while j + k < len(words) and i + k < j and n[i + k] and n[i + k] == n[j + k]: k += 1
                curto = k == 1 and j == i + 1 and len(n[i]) >= 2      # gaguejo "eu eu"
                if (k >= 2 or curto) and all(manter[i:j]):
                    # recomeço: a 1ª tomada (i..j-1) sai; mantém a última
                    for q in range(i, j): manter[q] = False
                    rem.append({'tipo': 'repetição', 'texto': ' '.join(w['w'] for w in words[i:j]), 's': words[i]['s']})
                    i = j; feito = True; break
            if not feito: i += 1
    trechos = []
    for i, w in enumerate(words):
        if not manter[i]: continue
        a, b = w['s'] - folga_in, w['e'] + folga_out
        if trechos and a - trechos[-1][1] <= respiro - folga_in - folga_out and trechos[-1][2] == i - 1:
            trechos[-1][1] = b; trechos[-1][2] = i
        elif trechos and a <= trechos[-1][1]:
            trechos[-1][1] = max(trechos[-1][1], b); trechos[-1][2] = i
        else: trechos.append([max(0, a), b, i])
    return [[round(a, 3), round(b, 3)] for a, b, _ in trechos], rem

def _wav(p):
    wf = wave.open(p); sr = wf.getframerate(); x = np.frombuffer(wf.readframes(wf.getnframes()), np.int16); return x, sr

def _ajusta_no_silencio(trechos, x, sr):
    """Leva cada borda para o ponto mais silencioso a ±50 ms (corte limpo, sem estalo)."""
    e = np.abs(x.astype(np.float32)); n = int(.01 * sr); env = np.convolve(e, np.ones(n) / n, 'same')
    out = []
    for a, b in trechos:
        def mn(t, lado):
            lo, hi = int(max(0, t - .05) * sr), int(min(len(x) / sr, t + .05) * sr)
            if hi - lo < 10: return t
            return (lo + int(np.argmin(env[lo:hi]))) / sr
        out.append([mn(a, 0), mn(b, 1)])
    return out

def aplicar(trab, entrada, words, trechos, tem_video, w=1080, h=1920):
    """Gera voz.wav (já cortada), cam/ (quadros), palavras.json (tempo novo) e cortes."""
    voz_src = os.path.join(trab, 'voz_limpa.wav'); x, sr = _wav(voz_src)
    trechos = _ajusta_no_silencio(trechos, x, sr)
    # quadros inteiros a 30 fps (sincronia exata)
    fr = []
    for a, b in trechos:
        fa, fb = int(round(a * FPS)), int(round(b * FPS))
        if fb > fa: fr.append((fa, fb))
    # junta trechos que encostam
    m = []
    for fa, fb in fr:
        if m and fa <= m[-1][1]: m[-1] = (m[-1][0], max(m[-1][1], fb))
        else: m.append((fa, fb))
    fr = m
    # áudio
    out = []; L = len(x)
    for fa, fb in fr:
        s0, s1 = int(fa / FPS * sr), int(fb / FPS * sr); seg = x[s0:min(L, s1)].astype(np.float32)
        seg = np.pad(seg, (0, max(0, (s1 - s0) - len(seg))))
        f = min(len(seg) // 4, int(.008 * sr))
        if f > 2: seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        out.append(seg)
    y = np.concatenate(out) if out else np.zeros(sr, np.float32)
    with wave.open(os.path.join(trab, 'voz.wav'), 'w') as o:
        o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(np.clip(y, -32768, 32767).astype(np.int16).tobytes())
    # palavras no tempo novo
    off = 0.0; mp = []
    for fa, fb in fr: mp.append((fa / FPS, fb / FPS, off)); off += (fb - fa) / FPS
    novas = []
    for wd in words:
        if wd.get('fora'): continue
        for a, b, o in mp:
            if a - .02 <= wd['s'] <= b + .02:
                s = o + max(0, wd['s'] - a); e = o + min(b - a, wd['e'] - a)
                if e - s < .05: e = s + .05
                novas.append({'w': wd['w'], 's': round(s, 3), 'e': round(e, 3)}); break
    for p, q in zip(novas, novas[1:]):
        if p['e'] > q['s']: p['e'] = max(p['s'] + .03, q['s'])
    cortes = [round(o, 3) for _, _, o in mp[1:]]
    grava(os.path.join(trab, 'palavras.json'), novas)
    dur = round(len(y) / sr, 3)
    camN = 0
    if tem_video:
        cam = os.path.join(trab, 'cam'); shutil.rmtree(cam, ignore_errors=True); os.makedirs(cam)
        sel = '+'.join(f'between(n\\,{fa}\\,{fb - 1})' for fa, fb in fr)
        selfile = os.path.join(trab, 'sel.txt')
        with open(selfile, 'w') as f: f.write(f"fps={FPS},scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},select='{sel}',settb=1/{FPS},setpts=N")
        ff(['-i', entrada, '-an', '-filter_script:v', selfile, '-fps_mode', 'passthrough', '-q:v', '3', os.path.join(cam, 'c%05d.jpg')])
        camN = len(glob.glob(os.path.join(cam, 'c*.jpg')))
    return {'dur': dur, 'cortes': cortes, 'camN': camN, 'trechos': [[round(a / FPS, 3), round(b / FPS, 3)] for a, b in fr], 'palavras': len(novas)}

def rosto(trab, camN):
    """Onde está o rosto (fração do quadro): usado para enquadrar em split/zoom."""
    try:
        import cv2
        from .base import detector_rosto
        det = detector_rosto()
        xs, ys, hs = [], [], []
        for k in np.linspace(1, max(1, camN), 9).astype(int):
            im = cv2.imread(os.path.join(trab, 'cam', f'c{k:05d}.jpg'))
            if im is None: continue
            g = cv2.cvtColor(cv2.resize(im, (im.shape[1] // 3, im.shape[0] // 3)), cv2.COLOR_BGR2GRAY)
            f = det.detectMultiScale(g, 1.12, 5, minSize=(30, 30)) if det is not None else []
            if len(f):
                x, y, w, h = max(f, key=lambda r: r[2] * r[3]); xs.append((x + w / 2) / g.shape[1]); ys.append((y + h * .45) / g.shape[0]); hs.append(h / g.shape[0])
        if xs: return {'x': round(float(np.median(xs)), 3), 'y': round(float(np.median(ys)), 3), 'h': round(float(np.median(hs)), 3)}
    except Exception as e: diz('  (rosto não detectado: %s)', e)
    return {'x': .5, 'y': .36, 'h': .22}
