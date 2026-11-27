#!/usr/bin/env python3
# Máquina de Reels © Igor Henrique · @igao.ia — Millions Empreendimentos Digitais LTDA. Licença pessoal e intransferível.
"""medir_ref.py — mede um Reels de referência e gera a pasta de análise usada no "Criar meu estilo" (Aula 5).

uso: python3 medir_ref.py <video.mp4> <pasta_saida> [--preset NOME]
Gera: guia-de-estilo.md, mapa.csv, receita.json, folha-de-quadros/ (1 qps), cortes-para-conferir.jpg,
      medidas/ (json de cortes, movimento, áudio, sfx, cor), overview.jpg
MEDIDO = conta feita no vídeo. ESTIMADO = dedução. NÃO DÁ PRA SABER = não inventar.
"""
import sys, os, json, subprocess, re, math, csv, datetime
import numpy as np, cv2
from PIL import Image

import shutil, tempfile
_AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(os.path.dirname(_AQUI), 'motor'))
try:
    from mq.base import ffmpeg as _ff; FF = _ff()
except Exception: FF = shutil.which('ffmpeg') or 'ffmpeg'
_TMP = tempfile.mkdtemp()
def sh(cmd):
    cmd = cmd.replace('ffmpeg ', f'"{FF}" ', 1) if cmd.startswith('ffmpeg ') else cmd
    return subprocess.run(cmd, shell=True, capture_output=True, text=True, encoding='utf-8', errors='replace')
def _probe(src):
    """sem ffprobe: usa OpenCV para tamanho/fps/duração e o ffmpeg para saber se há áudio"""
    cap = cv2.VideoCapture(src); w, h = int(cap.get(3)), int(cap.get(4)); f = cap.get(5) or 30; n = cap.get(7) or 0; cap.release()
    au = 'Audio:' in sh(f'ffmpeg -hide_banner -i "{src}"').stderr
    return {'streams': [{'codec_type': 'video', 'width': w, 'height': h, 'r_frame_rate': f'{int(round(f * 1000))}/1000'}] + ([{'codec_type': 'audio', 'codec_name': 'áudio', 'channels': '?', 'sample_rate': '?'}] if au else []), 'format': {'duration': n / f if f else 0}}

src, out = sys.argv[1], sys.argv[2]
preset = sys.argv[sys.argv.index('--preset')+1] if '--preset' in sys.argv else ''
os.makedirs(out, exist_ok=True); os.makedirs(f'{out}/medidas', exist_ok=True); os.makedirs(f'{out}/folha-de-quadros', exist_ok=True)
name = os.path.basename(src)
probe = _probe(src)
vs = [s for s in probe['streams'] if s['codec_type']=='video'][0]
aus = [s for s in probe['streams'] if s['codec_type']=='audio']
W, H = int(vs['width']), int(vs['height']); num, den = map(int, vs['r_frame_rate'].split('/')); fps = num/den
dur = float(probe['format']['duration'])

# ---------- vídeo: cortes, movimento, cor, rosto ----------
cap = cv2.VideoCapture(src); prev = None; diffs = []; hist_prev = None; scene = []; bright = []; sat = []
face = cv2.CascadeClassifier(os.path.join(os.path.dirname(_AQUI), 'motor', 'modelos', 'rosto-haar.xml'))
faces = []; huebins = np.zeros(18); i = 0; split_rows = []
while True:
    ok, fr = cap.read()
    if not ok: break
    sm = cv2.resize(fr, (180, 320)); g = cv2.cvtColor(sm, cv2.COLOR_BGR2GRAY)
    hsv = cv2.cvtColor(sm, cv2.COLOR_BGR2HSV)
    h = cv2.calcHist([hsv], [0, 1], None, [18, 8], [0, 180, 0, 256]); cv2.normalize(h, h)
    scene.append(0.0 if hist_prev is None else float(cv2.compareHist(hist_prev, h, cv2.HISTCMP_BHATTACHARYYA)))
    hist_prev = h
    diffs.append(0.0 if prev is None else float(np.mean(np.abs(g.astype(np.int16) - prev)) / 255))
    prev = g.astype(np.int16)
    bright.append(float(g.mean() / 255)); sat.append(float(hsv[..., 1].mean() / 255))
    m = hsv[..., 1] > 90; huebins += np.bincount((hsv[..., 0][m] // 10).ravel(), minlength=18)[:18]
    # linha horizontal forte (emenda de tela dividida)
    rowmean = g.mean(1); split_rows.append(int(np.argmax(np.abs(np.diff(rowmean.astype(float))))))
    if i % max(1, int(fps // 2)) == 0:
        fg = cv2.resize(fr, (360, 640)); gg = cv2.cvtColor(fg, cv2.COLOR_BGR2GRAY)
        f = face.detectMultiScale(gg, 1.15, 5, minSize=(40, 40))
        faces.append((i / fps, [list(map(int, x)) for x in f]))
    i += 1
N = len(diffs); t = np.arange(N) / fps
sc = np.array(scene); d = np.array(diffs)
cuts = [k for k in range(1, N) if sc[k] >= 0.35 and sc[k] == sc[max(0, k-3):k+4].max()]
weak = [k for k in range(1, N) if 0.2 <= sc[k] < 0.35 and sc[k] >= 6 * (np.median(sc[max(0, k-15):k+15]) + 1e-3) and sc[k] == sc[max(0, k-3):k+4].max()]
ct = [round(k / fps, 2) for k in cuts]; wt = [round(k / fps, 2) for k in weak]
shots = np.diff([0] + ct + [dur]) if True else []
face_secs = [x for x in faces if x[1]]; face_pct = len(face_secs) / max(1, len(faces))
fh = [max(b[3] for b in f) / 640 for _, f in face_secs]; fy = [(max(f, key=lambda b: b[3])[1] + max(f, key=lambda b: b[3])[3] * .4) / 640 for _, f in face_secs]
act = d * 100
# emenda: linha mais recorrente (em px de 1920)
rows = np.array(split_rows) * (1920 / 320); hist_rows = np.bincount((rows / 20).astype(int), minlength=100)
seam = int(np.argmax(hist_rows[10:90]) + 10) * 20; seam_share = hist_rows.max() / max(1, len(rows))
hue_names = ['vermelho', 'laranja', 'amarelo', 'lima', 'verde', 'verde', 'verde', 'ciano', 'ciano', 'ciano', 'azul', 'azul', 'azul', 'roxo', 'violeta', 'magenta', 'rosa', 'vermelho']  # faixas de 20° (0–360)
top_h = np.argsort(huebins)[::-1][:3]; acc = [f'{hue_names[k]} (~{k*20+10}°)' for k in top_h if huebins[k] > huebins.sum() * 0.08]

# ---------- áudio: loudness, onsets (sfx prováveis) ----------
aud = {}
if aus:
    ebu = sh(f'ffmpeg -nostats -i "{src}" -af ebur128 -f null - 2>&1').stdout + sh(f'ffmpeg -nostats -i "{src}" -af ebur128 -f null - 2>&1').stderr
    mI = re.findall(r'I:\s+(-?[\d.]+) LUFS', ebu); aud['lufs'] = float(mI[-1]) if mI else None
    raw = subprocess.run([FF, '-v', 'error', '-i', src, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    hop = 160; fr_ = len(x) // hop; win = 512
    X = np.lib.stride_tricks.sliding_window_view(np.pad(x, (0, win)), win)[::hop][:fr_]
    S = np.abs(np.fft.rfft(X * np.hanning(win), axis=1))
    hi = S[:, 64:].sum(1); flux = np.maximum(0, np.diff(np.log1p(S), axis=0)).sum(1)
    rms = np.sqrt((X ** 2).mean(1)); db = 20 * np.log10(rms + 1e-6)
    thr = np.median(flux) + 4 * np.std(flux)
    on = [k for k in range(2, len(flux) - 2) if flux[k] > thr and flux[k] == flux[k-5:k+6].max()]
    # sfx provável = onset com muita energia de agudo relativa ou sem voz contínua antes
    cent = (S * np.arange(S.shape[1])).sum(1) / (S.sum(1) + 1e-9) * 8000 / S.shape[1]
    sfx = [round(k * hop / 16000, 2) for k in on if cent[k] > 2500 or hi[k] > 3 * np.median(hi)]
    aud.update({'sfx_provaveis': sfx, 'pausas_db': float(np.percentile(db, 10)), 'fala_db': float(np.percentile(db, 90))})
    aud['sfx_por_minuto'] = round(len(sfx) / dur * 60, 1)
    aud['sfx_perto_de_cortes'] = sum(1 for s in sfx if any(abs(s - c) < .15 for c in ct))

# ---------- folha de quadros e conferência ----------
for s in range(int(dur)):
    sh(f'ffmpeg -v error -y -ss {s+.5} -i "{src}" -frames:v 1 -vf scale=270:-1 "{out}/folha-de-quadros/q{s:03d}.jpg"')
fs = sorted(os.listdir(f'{out}/folha-de-quadros'))
if fs:
    ims = [Image.open(f'{out}/folha-de-quadros/{f}') for f in fs]; w, h = ims[0].size; cols = 10; rws = math.ceil(len(ims) / cols)
    sheet = Image.new('RGB', (w * cols, h * rws))
    for k, im in enumerate(ims): sheet.paste(im, ((k % cols) * w, (k // cols) * h))
    sheet.save(f'{out}/overview.jpg', quality=82)
if wt:
    ims = []
    for c in wt[:12]:
        sh(f'ffmpeg -v error -y -ss {max(0,c-.1)} -i "{src}" -frames:v 1 -vf scale=270:-1 {_TMP}/_wc.jpg'); ims.append(Image.open(f'{_TMP}/_wc.jpg').copy())
    w, h = ims[0].size; s2 = Image.new('RGB', (w * len(ims), h)); [s2.paste(im, (k * w, 0)) for k, im in enumerate(ims)]; s2.save(f'{out}/cortes-para-conferir.jpg', quality=82)

# ---------- saídas ----------
json.dump({'cortes': ct, 'cortes_fracos': wt, 'cena': [round(v, 3) for v in sc.tolist()]}, open(f'{out}/medidas/cortes.json', 'w'))
json.dump({'atividade_pct_por_quadro': [round(v, 3) for v in act.tolist()], 'fps': fps}, open(f'{out}/medidas/movimento.json', 'w'))
json.dump(aud, open(f'{out}/medidas/audio.json', 'w'), indent=1)
json.dump({'acentos': acc, 'brilho_medio': round(float(np.mean(bright)), 3), 'saturacao_media': round(float(np.mean(sat)), 3), 'emenda_y_px': seam, 'emenda_frequencia': round(float(seam_share), 2)}, open(f'{out}/medidas/cor.json', 'w'), indent=1)
with open(f'{out}/mapa.csv', 'w', newline='') as fcsv:
    wr = csv.writer(fcsv); wr.writerow(['segundo', 'atividade_%', 'corte', 'sfx_provavel', 'rosto', 'brilho'])
    for s in range(int(dur) + 1):
        a, b = int(s * fps), int(min(N, (s + 1) * fps))
        wr.writerow([s, round(float(act[a:b].mean()) if b > a else 0, 2), sum(1 for c in ct if s <= c < s + 1), sum(1 for x in aud.get('sfx_provaveis', []) if s <= x < s + 1), int(any(f and s <= tt < s + 1 for tt, f in faces)), round(float(np.mean(bright[a:b])) if b > a else 0, 2)])
rec = {'arquivo': name, 'preset': preset, 'resolucao': [W, H], 'fps': round(fps, 2), 'duracao': round(dur, 2), 'cortes_por_minuto': round(len(ct) / dur * 60, 1), 'plano_medio_s': round(float(np.mean(shots)), 2) if len(shots) else None,
       'rosto_pct': round(face_pct * 100), 'rosto_altura_pct': round(float(np.median(fh)) * 100) if fh else None, 'olhos_y_pct': round(float(np.median(fy)) * 100) if fy else None,
       'emenda_y_px': seam if seam_share > .25 else None, 'atividade_media_pct': round(float(act.mean()), 2), 'acentos': acc, **{k: v for k, v in aud.items() if k != 'sfx_provaveis'}}
json.dump(rec, open(f'{out}/receita.json', 'w'), indent=1, ensure_ascii=False)
br = lambda v: f'{v:.2f}'.replace('.', ',')
md = f"""# Guia de estilo medido: {name}

Gerado em {datetime.datetime.now().strftime('%d/%m/%Y %H:%M')} pelo `medir_ref.py` (Máquina de Reels).{(' Preset: **' + preset + '**.') if preset else ''}
Serve para editar OUTRO vídeo com a mesma linguagem de edição. Não serve para copiar fala, promessa, marca, logo, música, pessoa ou números de resultado da referência.

Como ler:
- **MEDIDO**: saiu de uma conta feita no vídeo. Pode confiar, dentro da precisão indicada.
- **ESTIMADO**: dedução a partir das medidas. Pode errar. Confira em `overview.jpg` e na `folha-de-quadros/`.
- **NÃO DÁ PRA SABER**: não invente esses itens.

## Resumo

- Ritmo: {len(ct)} cortes em {br(dur)} s, {br(len(ct)/dur*60)} por minuto, um plano novo a cada {br(float(np.mean(shots)))} s em média. **MEDIDO**
- Mais {len(wt)} corte(s) fraco(s) para conferir em `cortes-para-conferir.jpg`. **ESTIMADO**
- Rosto na tela em {round(face_pct*100)}% dos meios-segundos{(f'; altura típica {round(float(np.median(fh))*100)}% do quadro, olhos a {round(float(np.median(fy))*100)}% do topo') if fh else ''}. **ESTIMADO**
- Movimento médio por quadro: {br(float(act.mean()))}% dos pixels mudando (pico {br(float(act.max()))}%). **MEDIDO**
- Áudio: {aud.get('lufs','?')} LUFS integrados. **MEDIDO**
- Efeitos sonoros prováveis: {len(aud.get('sfx_provaveis',[]))} ({aud.get('sfx_por_minuto','?')} por minuto), {aud.get('sfx_perto_de_cortes',0)} coladas em cortes. **ESTIMADO**

## 1. Ficha técnica (MEDIDO)

| Item | Valor |
| --- | --- |
| Arquivo | `{name}` |
| Duração | {br(dur)} s |
| Resolução | {W} x {H} |
| Quadros por segundo | {br(fps)} |
| Áudio | {(aus[0]['codec_name'] + ' ' + str(aus[0].get('channels','?')) + ' canal(is) ' + aus[0].get('sample_rate','?') + ' Hz') if aus else 'sem áudio'} |

## 2. Ritmo e cortes (MEDIDO)

| Medida | Valor |
| --- | --- |
| Cortes | {len(ct)} |
| Cortes por minuto | {br(len(ct)/dur*60)} |
| Plano médio / mediano | {br(float(np.mean(shots)))} s / {br(float(np.median(shots)))} s |
| Plano mais curto / mais longo | {br(float(np.min(shots)))} s / {br(float(np.max(shots)))} s |

Lista de cortes: {', '.join(f'{c:05.2f}' for c in ct) or 'nenhum'}.

## 3. Composição e cor

| Medida | Valor | Status |
| --- | --- | --- |
| Emenda horizontal dominante (tela dividida) | {(str(seam) + ' px de 1920 (' + str(round(seam_share*100)) + '% dos quadros)') if seam_share > .25 else 'sem emenda fixa'} | ESTIMADO |
| Brilho médio | {br(float(np.mean(bright)))} (0 = preto, 1 = branco) | MEDIDO |
| Saturação média | {br(float(np.mean(sat)))} | MEDIDO |
| Cores de destaque | {', '.join(acc) or 'quase neutro'} | MEDIDO (pixels saturados) |

## 4. Som (ESTIMADO)

- Picos com cara de efeito (transiente agudo): {', '.join(f'{s:05.2f}' for s in aud.get('sfx_provaveis',[])[:40]) or 'nenhum'}.
- Fala em ~{round(aud.get('fala_db',0))} dB, fundo/pausas em ~{round(aud.get('pausas_db',0))} dB (relativo).
- Tipo exato de cada efeito (whoosh, pop, clique): **ouvir** — o detector só acha o momento.

## 5. Arquivos desta pasta

- `overview.jpg` / `folha-de-quadros/`: 1 quadro por segundo.
- `mapa.csv`: por segundo, atividade, cortes, efeitos prováveis, rosto e brilho.
- `receita.json`: os números acima em formato de máquina.
- `medidas/`: séries completas (cortes, movimento por quadro, áudio, cor).

## NÃO DÁ PRA SABER

- Nome exato das fontes, curvas de easing e arquivos de efeito sonoro: comparar visualmente e recriar.
"""
open(f'{out}/guia-de-estilo.md', 'w').write(md)
open(f'{out}/analysis.log', 'w').write(f'{datetime.datetime.now()} ok {name} quadros={N}\n')
print(json.dumps(rec, ensure_ascii=False))
