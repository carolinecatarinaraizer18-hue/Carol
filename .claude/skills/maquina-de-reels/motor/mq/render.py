# Máquina de Reels © Igor Henrique · @igao.ia — renderização: prévia rápida e vídeo final (−14 LUFS)
import os, sys, json, math, time, glob, shutil, subprocess
from .base import ler, grava, ff, diz, FORMATOS, MOTOR, projeto_dir, tempo_humano, estilo_dir
from . import pagina, sfx, audio
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'

def _modos_pessoa(proj):
    ed = estilo_dir(proj.get('estilo', ''))
    base = ler(os.path.join(ed, 'estilo.json'), {}).get('base', os.path.basename(ed))
    return {'lime-split': ['pessoa']}.get(base, [])

def preparar_matte(trab, proj):
    modos = _modos_pessoa(proj)
    if not modos or not proj.get('temVideo'): return
    words = ler(os.path.join(trab, 'palavras.json'), [])
    cenas = sorted(proj.get('plano', {}).get('cenas', []), key=lambda c: c['de'])
    faixas = []
    for k, c in enumerate(cenas):
        if c.get('modo') not in modos: continue
        a = max(0, words[c['de']]['s'] - .4) if words else 0
        b = words[cenas[k + 1]['de']]['s'] + .2 if k + 1 < len(cenas) and words else proj['dur']
        faixas.append((max(1, int(a * 30)), min(proj['camN'], int(b * 30) + 2)))
    falta = [(a, b) for a, b in faixas if not all(os.path.exists(os.path.join(trab, 'matte', f'a{i:05d}.png')) for i in (a, b))]
    if falta:
        from .seg import matte
        matte(trab, falta)

def _workers(html, n_quadros, pasta, fps, escala, w, h, procs):
    procs = max(1, min(procs, 2))
    os.makedirs(pasta, exist_ok=True)
    for f in glob.glob(os.path.join(pasta, '_prog_*.txt')): os.remove(f)
    lim = [round(n_quadros * k / procs) for k in range(procs + 1)]
    ps = []
    for k in range(procs):
        log = open(os.path.join(pasta, f'_log{k}.txt'), 'w')
        ps.append((subprocess.Popen([sys.executable, '-m', 'mq.quadros', html, str(lim[k]), str(lim[k + 1]), pasta, str(fps), str(escala), str(w), str(h)],
                                    cwd=MOTOR, stdout=log, stderr=subprocess.STDOUT), log))
    t0 = time.time(); ult = 0
    while any(p.poll() is None for p, _ in ps):
        time.sleep(2)
        feitos = len(glob.glob(os.path.join(pasta, 'f*.jpg')))
        if time.time() - ult > 20 and feitos:
            ult = time.time(); el = time.time() - t0; resta = el / max(1, feitos) * (n_quadros - feitos)
            diz('  renderizando: %d%% (faltam ~%s)', 100 * feitos // n_quadros, tempo_humano(resta))
    for p, log in ps:
        log.close()
        if p.returncode != 0:
            raise RuntimeError('o render parou: ' + open(log.name, encoding='utf-8', errors='replace').read()[-1500:])
    avisos = ''.join(open(l.name, encoding='utf-8', errors='replace').read() for _, l in ps)
    if 'AVISO' in avisos: diz('  ' + avisos.strip()[:600])

def render(pasta_proj, previa=False, formato=None, procs=2, saida=None):
    proj_dir, trab = projeto_dir(pasta_proj)
    proj = ler(os.path.join(trab, 'projeto.json'))
    formato = formato or proj.get('formato', '9:16'); w, h = FORMATOS[formato]
    fps = 15 if previa else 30; escala = .5 if previa else 1.0
    preparar_matte(trab, proj)
    tag = ('previa' if previa else 'final') + ('' if formato == '9:16' else '-' + formato.replace(':', 'x'))
    rd = os.path.join(trab, 'render-' + tag); shutil.rmtree(rd, ignore_errors=True)
    html = pagina.montar(trab, proj, rd, w, h, previa)
    # efeitos sonoros pedidos pela página + teste de velocidade
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b, pg, erros = pagina.abrir(pw, html, w, h, escala)
        info = pg.evaluate('() => ({cues: window.CUES, dur: window.DUR})')
        t0 = time.time()
        for k in range(4): pg.evaluate('t => window.seek(t)', k * .7); pg.screenshot(type='jpeg', quality=80)
        por = (time.time() - t0) / 4
        b.close()
    if erros: diz('  AVISO na cena: %s', ' | '.join(sorted(set(erros)))[:500])
    dur = proj['dur']; n = int(math.ceil(dur * fps))
    est = por * n / max(1, min(procs, 2)) * 1.15 + 15
    diz('%s: %d quadros, tempo estimado ~%s', 'Prévia' if previa else 'Render final', n, tempo_humano(est))
    fr = os.path.join(rd, 'fr')
    _workers(html, n, fr, fps, escala, w, h, procs)
    # áudio: voz + efeitos discretos → master −14 LUFS
    mix = os.path.join(rd, 'mix.wav'); mst = os.path.join(rd, 'master.wav')
    mus = proj.get('musica'); mus = mus if mus and os.path.exists(mus) else None
    sfx.mixar(info['cues'] or [], dur, os.path.join(trab, 'voz.wav'), mix, nivel_db=proj.get('sfx_db', 0), musica=mus)
    audio.master(mix, mst, alvo=-18 if proj.get('semVoz') and not mus else -14)
    nome = saida or os.path.join(proj_dir, ('previa' if previa else 'reels-final') + ('' if formato == '9:16' else '-' + formato.replace(':', 'x')) + '.mp4')
    vargs = ['-c:v', 'libx264', '-preset', 'veryfast' if previa else 'medium', '-crf', '26' if previa else '18', '-pix_fmt', 'yuv420p']
    ff(['-framerate', str(fps), '-i', os.path.join(fr, 'f%05d.jpg'), '-i', mst, *vargs, '-c:a', 'aac', '-b:a', '128k' if previa else '192k',
        '-t', f'{dur:.3f}', '-map_metadata', '-1', '-movflags', '+faststart', nome])
    if not previa:
        from .extras import srt
        srt(proj_dir)
        shutil.rmtree(fr, ignore_errors=True)      # libera espaço; o vídeo final já está salvo
    diz('OK: %s', nome)
    return nome
