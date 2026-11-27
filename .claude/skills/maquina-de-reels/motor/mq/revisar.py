# Máquina de Reels © Igor Henrique · @igao.ia — revisão independente: folhas quadro a quadro, área segura, sincronia da legenda, volume
import os, re, json, math, glob, shutil
from PIL import Image, ImageDraw, ImageFont
from .base import ler, grava, ff, diz, projeto_dir, lufs, FORMATOS, sonda
from . import pagina
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'

JS_SAFE = r"""(t) => { const v = []; const S = window.MQ.SAFE, H = window.MQ.H, W = window.MQ.W, vert = window.MQ.vert;
  const vis = e => { let n = e; while (n && n.id !== 'app') { const cs = getComputedStyle(n); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity < .05) return false; n = n.parentElement; } return true; };
  const caixa = e => { const cs = getComputedStyle(e); const fundo = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0 || cs.boxShadow !== 'none' || ['IMG', 'SVG', 'CANVAS', 'svg'].includes(e.tagName);
    if (fundo) return e.getBoundingClientRect(); const rg = document.createRange(); rg.selectNodeContents(e); const r = rg.getBoundingClientRect(); return r.width > 0 ? r : e.getBoundingClientRect(); };
  const chk = (e, nome, texto) => { if (!e || !vis(e)) return; const r = caixa(e); if (r.width < 4 || r.height < 4) return;
    if (r.top < S.y0 - 6) v.push(`${nome} acima da área segura (topo ${Math.round(r.top)} px)`);
    if (texto && r.bottom > S.y1 + 6) v.push(`${nome} abaixo da área segura (base ${Math.round(r.bottom)} px)`);
    if (r.left < S.x0 - 16 || r.right > S.x1 + 16) v.push(`${nome} encosta na lateral (${Math.round(r.left)}–${Math.round(r.right)} px)`);
    if (vert && texto && r.top + r.height / 2 > H / 2 && r.right > S.x1baixo + 6) v.push(`${nome} passa de x 960 na metade de baixo (vai ${Math.round(r.right)} px)`); };
  const leg = document.querySelector('#mq-leg .mq-leg-linha'); if (leg && leg.firstElementChild) chk(leg.firstElementChild, 'legenda', true);
  document.querySelectorAll('.mq-palco').forEach(p => { if (!vis(p)) return;
    const filhos = [...p.querySelectorAll('.mq-in > *:not(.dec)')];
    if (filhos.length && !filhos.some(e => vis(e) && e.getBoundingClientRect().width > 4)) v.push('cena vazia: o painel da animação está sem nada visível (a animação começa tarde demais na cena)'); p.querySelectorAll('.mq-in > *:not(.dec)').forEach(e => chk(e, 'animação', true)); });
  [...document.querySelectorAll('#mq-frente > *:not(.dec), #mq-palcos > .abs:not(.dec)')].forEach(e => chk(e, 'elemento', true));
  [...document.querySelectorAll('#mq-hud > *')].forEach(e => chk(e, 'HUD', true));
  document.querySelectorAll('.kit-cena [data-importante]').forEach(e => chk(e, 'objeto da cena', true));
  return v; }"""

JS_SYNC = r"""([i, t]) => { const e = document.querySelector(`#mq-leg [data-i="${i}"]`); if (!e) return 'ausente';
  let n = e; while (n && n.id !== 'app') { const cs = getComputedStyle(n); if (cs.visibility === 'hidden' || cs.display === 'none') return 'oculta'; n = n.parentElement; }
  return +getComputedStyle(e).opacity > .5 ? 'visivel' : 'transparente'; }"""

def _folhas(video, tempos, pasta, rot='t'):
    os.makedirs(pasta, exist_ok=True); ims = []
    for t in tempos:
        p = os.path.join(pasta, f'{rot}{t:07.2f}.jpg')
        try: ff(['-ss', f'{t:.3f}', '-i', video, '-frames:v', '1', '-vf', 'scale=270:-2', '-q:v', '3', p])
        except RuntimeError: continue
        if os.path.exists(p): ims.append((t, p))
    if not ims: return []
    cols = 8; out = []
    for k in range(0, len(ims), 32):
        grupo = ims[k:k + 32]; im0 = Image.open(grupo[0][1]); w, h = im0.size
        S = Image.new('RGB', (cols * w, math.ceil(len(grupo) / cols) * (h + 22)), 'white'); d = ImageDraw.Draw(S)
        for j, (t, p) in enumerate(grupo):
            x, y = (j % cols) * w, (j // cols) * (h + 22); S.paste(Image.open(p), (x, y + 22)); d.text((x + 6, y + 4), f'{t:.2f}s', fill='black')
        f = os.path.join(os.path.dirname(pasta), f'folha-{rot}-{k // 32 + 1:02d}.jpg'); S.save(f, quality=88); out.append(f)
    shutil.rmtree(pasta, ignore_errors=True)
    return out

def revisar(pasta, video=None, passo=.5):
    proj_dir, trab = projeto_dir(pasta); proj = ler(os.path.join(trab, 'projeto.json'))
    video = video or os.path.join(proj_dir, 'reels-final.mp4')
    if not os.path.exists(video): video = os.path.join(proj_dir, 'previa.mp4')
    rv = os.path.join(trab, 'revisao'); shutil.rmtree(rv, ignore_errors=True); os.makedirs(rv)
    words = ler(os.path.join(trab, 'palavras.json')); dur = proj['dur']; prob = []
    tipos = [c['anim']['tipo'] for c in proj.get('plano', {}).get('cenas', []) if c.get('anim')]
    rep = sorted({t for t in tipos if tipos.count(t) > 1 and not (t == 'icone' and proj.get('estilo') == 'selecao-azul')})
    if rep: prob.append('LAYOUT REPETIDO no vídeo: ' + ', '.join(rep) + ' (troque por outra animação)')
    # 1) folhas: a cada 0,5 s + logo antes/depois de cada troca de cena e de cada corte
    folhas = []
    if os.path.exists(video):
        vd = sonda(video)['dur']
        folhas += _folhas(video, [round(x * passo, 2) for x in range(int((min(dur, vd) - .06) / passo) + 1)], os.path.join(rv, '_a'), 't')
        tr = sorted({round(words[c['de']]['s'] - .1, 2) for c in proj.get('plano', {}).get('cenas', []) if c['de'] < len(words)} | {round(c, 2) for c in proj.get('cortes', [])})
        ts = sorted({max(0, round(t + d, 2)) for t in tr for d in (-.07, .1) if t + d < vd - .05})
        if ts: folhas += _folhas(video, ts, os.path.join(rv, '_b'), 'troca')
        # 2) volume
        I, TP = lufs(video)
        alvo = -18 if proj.get('semVoz') and not proj.get('musica') else -14
        if I is None or abs(I - alvo) > 1.0: prob.append(f'volume fora do padrão: {I} LUFS (alvo {alvo})')
        if TP is not None and TP > -1.0: prob.append(f'pico alto: {TP} dBFS (máximo −1)')
        if abs(vd - dur) > .25: prob.append(f'duração do vídeo {vd:.2f}s ≠ fala {dur:.2f}s')
    else:
        I = TP = None; prob.append('vídeo não encontrado para revisar (rode a prévia ou o render)')
    # 3) área segura + 4) sincronia da legenda (direto na cena, quadro exato)
    w, h = FORMATOS[proj.get('formato', '9:16')]
    html = pagina.montar(trab, proj, os.path.join(trab, 'render-revisao'), w, h, True)
    from playwright.sync_api import sync_playwright
    safe, sync = {}, []
    with sync_playwright() as pw:
        b, pg, erros = pagina.abrir(pw, html, w, h, .25)
        if proj.get('formato', '9:16') == '9:16':
            t = 0.0
            while t < dur:
                pg.evaluate('t => window.seek(t)', t)
                for v in pg.evaluate(JS_SAFE, t): safe.setdefault(re.sub(r'\(.*', '', v).strip(), []).append((round(t, 2), v))
                t += .25
        if proj.get('legenda', True) is not False:
            for i, wd in enumerate(words):
                pg.evaluate('t => window.seek(t)', wd['s'] + .02); a = pg.evaluate(JS_SYNC, [i, wd['s'] + .02])
                pg.evaluate('t => window.seek(t)', max(0, wd['s'] - .12)); c = pg.evaluate(JS_SYNC, [i, wd['s'] - .12])
                pg.evaluate('t => window.seek(t)', max(wd['s'] + .02, wd['e'] - .02)); e = pg.evaluate(JS_SYNC, [i, wd['e'] - .02])
                if a != 'visivel': sync.append(f'"{wd["w"]}" ({wd["s"]:.2f}s) não aparece quando é falada [{a}]')
                if c == 'visivel' and wd['s'] > .15: sync.append(f'"{wd["w"]}" ({wd["s"]:.2f}s) aparece ANTES de ser falada')
                if e != 'visivel': sync.append(f'"{wd["w"]}" some antes de terminar de ser falada ({wd["e"]:.2f}s) [{e}]')
        b.close()
    for k, lst in safe.items():
        if k.startswith('cena vazia'):
            ts = [t for t, _ in lst]; ini = ts[0]; ult = ts[0]
            for t in ts[1:] + [1e9]:
                if t - ult > .3:
                    if ult - ini >= .45: prob.append(f'CENA VAZIA de {ini:.2f}s a {ult:.2f}s: a animação demora a aparecer — dispare o 1º elemento numa palavra do começo da cena')
                    ini = t
                ult = t
        else: prob.append(f'ÁREA SEGURA: {lst[0][1]} — em {len(lst)} momentos, a partir de {lst[0][0]}s')
    prob += ['LEGENDA: ' + s for s in sync[:15]]
    if len(sync) > 15: prob.append(f'LEGENDA: +{len(sync) - 15} problemas de sincronia')
    if erros: prob.append('ERRO NA CENA: ' + ' | '.join(sorted(set(erros)))[:400])
    rel = [f'REVISÃO de {os.path.basename(video)}', f'volume: {I} LUFS, pico {TP} dBFS', f'folhas: ' + ', '.join(folhas), '']
    rel += (['PROBLEMAS:'] + ['  - ' + p for p in prob]) if prob else ['Nenhum problema automático encontrado. Agora OLHE as folhas quadro a quadro (layout repetido? texto cortado? animação parada? algo cobrindo o rosto?).']
    open(os.path.join(rv, 'relatorio.txt'), 'w', encoding='utf-8').write('\n'.join(rel) + '\n')
    diz('\n'.join(rel))
    return prob, folhas
