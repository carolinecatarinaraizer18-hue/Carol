# Máquina de Reels © Igor Henrique · @igao.ia — extras: .srt, legenda do post, gancho, guia PDF, b-roll (Pexels)
import os, re, json, urllib.request, urllib.parse, pathlib
from .base import ler, grava, diz, projeto_dir, perfil, RAIZ, WEB, estilo_dir
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'

def _ts(t): t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f'{h:02d}:{m:02d}:{int(s):02d},{int(round((s - int(s)) * 1000)) % 1000:03d}'

def srt(pasta, max_palavras=4):
    proj_dir, trab = projeto_dir(pasta); ws = ler(os.path.join(trab, 'palavras.json'))
    blocos, cur = [], []
    for i, w in enumerate(ws):
        cur.append(w)
        if len(cur) >= max_palavras or re.search(r'[.!?,;:]$', w['w']) or (i + 1 < len(ws) and ws[i + 1]['s'] - w['e'] > .3): blocos.append(cur); cur = []
    if cur: blocos.append(cur)
    out = []
    for k, b in enumerate(blocos, 1):
        fim = min(b[-1]['e'] + .3, blocos[k][0]['s'] if k < len(blocos) else b[-1]['e'] + .6)
        out.append(f"{k}\n{_ts(b[0]['s'])} --> {_ts(fim)}\n{' '.join(w['w'] for w in b)}\n")
    p = os.path.join(proj_dir, 'legenda.srt'); open(p, 'w', encoding='utf-8').write('\n'.join(out)); return p

STOP = set('de da do das dos em no na nos nas e o a os as um uma que é pra para com por se ao à seu sua você me te mas ou nem já não isso esse essa eu ele ela vai foi ser ter tem mais muito tá então aí também porque quando como esse aqui ali vou vamos cada todo toda agora simples mesmo sempre depois ainda pode podem fazer faz coisa coisas forma ficar fica ficou assim antes ainda nunca muito muita gente tipo outro outra outros sobre entre aquele aquela deixa deixar quero quer está estão estava tinha onde qualquer todos todas apenas sabe falar falo exemplo minha meu nosso nossa vocês'.split())
import unicodedata
_sa = lambda x: ''.join(c for c in unicodedata.normalize('NFD', x) if unicodedata.category(c) != 'Mn')
TEMAS = [(r'reels|vídeo|video|edit', ['#edicaodevideo', '#reelsinstagram']), (r'intelig[eê]ncia artificial|\bia\b|chatgpt|claude', ['#inteligenciaartificial']), (r'vend|cliente|neg[oó]cio', ['#empreendedorismo']), (r'instagram|seguidor|engaj', ['#marketingdigital'])]
def legenda_post(pasta, titulo=None, hashtags_extra=None):
    """Rascunho da legenda do post: gancho + resumo + CTA + hashtags (o diretor reescreve com a voz do aluno)."""
    proj_dir, trab = projeto_dir(pasta); ws = ler(os.path.join(trab, 'palavras.json')); pf = perfil()
    txt = ' '.join(w['w'] for w in ws); frases = re.split(r'(?<=[.!?])\s+', txt)
    freq = {}
    for w in ws:
        k = re.sub(r'[^\wà-ú]', '', w['w'].lower())
        if len(k) >= 5 and k not in STOP: freq[k] = freq.get(k, 0) + 1
    low = txt.lower(); tema = [t for rx, ts in TEMAS if re.search(rx, low) for t in ts]
    top = [k for k, _ in sorted(freq.items(), key=lambda x: (-x[1], -len(x[0])))][:max(2, 6 - len(tema))]
    top = [k for k in top if not any(_sa(k) in t for t in tema)]
    tags = tema + ['#' + _sa(re.sub(r'\W', '', t)) for t in top] + ['#reels', '#dicas'] + [('#' + h.lstrip('#')) for h in (hashtags_extra or [])]
    cta = pf.get('cta')
    corpo = [titulo or frases[0], '', ' '.join(frases[1:3])[:300], '']
    corpo.append(f'💬 Comenta "{cta}" que eu te mando no direct.' if cta else '💾 Salva pra não esquecer e manda pra quem precisa ver isso.')
    corpo += ['', ' '.join(dict.fromkeys(tags))[:400]]
    p = os.path.join(proj_dir, 'legenda-do-post.txt'); open(p, 'w', encoding='utf-8').write('\n'.join(corpo).strip() + '\n')
    diz(open(p, encoding='utf-8').read()); return p

def gancho(pasta):
    """Confere os 3 primeiros segundos: fala começa logo, legenda aparece, tem movimento e uma promessa clara."""
    proj_dir, trab = projeto_dir(pasta); ws = ler(os.path.join(trab, 'palavras.json')); proj = ler(os.path.join(trab, 'projeto.json'))
    ini = [w for w in ws if w['s'] < 3.0]; txt = ' '.join(w['w'] for w in ini); notas = []
    if ws and ws[0]['s'] > .5: notas.append(f'A fala começa só em {ws[0]["s"]:.1f} s: corte o começo (o ideal é antes de 0,3 s).')
    if len(ini) < 5: notas.append('Pouca fala nos 3 primeiros segundos: comece pela frase mais forte.')
    if not re.search(r'\?|\d|você|voce|nunca|pare|erro|segredo|ninguém|como|por que|jeito', txt.lower()): notas.append('Falta gatilho no começo (pergunta, número, "você", erro comum, promessa). Sugira trocar a ordem das frases.')
    cen = (proj.get('plano') or {}).get('cenas', [])
    if cen and 'anim' not in cen[0] and cen[0].get('modo') in ('cam',) and len(cen) > 1 and ws[cen[1]['de']]['s'] > 3.2: notas.append('Nada muda na tela nos primeiros 3 s: ponha uma animação ou um punch-in no gancho.')
    diz('GANCHO (0–3 s): "%s"', txt)
    diz('\n'.join('  - ' + n for n in notas) if notas else '  Gancho OK: fala imediata, promessa clara e movimento.')
    return notas

def guia_pdf(pasta, titulo, itens, subtitulo='', saida=None):
    """Guia em PDF (isca do comentário) no visual do estilo do vídeo.
    Cada página é desenhada no navegador e salva como IMAGEM RGB (sem transparência) — abre igual no Preview do Mac, no celular e no Windows."""
    proj_dir, trab = projeto_dir(pasta); proj = ler(os.path.join(trab, 'projeto.json'), {}); pf = perfil()
    ed = estilo_dir(proj.get('estilo', 'papel-split')); U = lambda p: pathlib.Path(os.path.abspath(p)).as_uri()
    esc = lambda s: str(s).replace('&', '&amp;').replace('<', '&lt;')
    sec = lambda k, i: f'<section><b>{k:02d}</b><div><h2>{esc(i.get("titulo", i) if isinstance(i, dict) else i)}</h2><p>{esc(i.get("texto", "") if isinstance(i, dict) else "")}</p></div></section>'
    POR = 6; grupos = [itens[k:k + POR] for k in range(0, len(itens), POR)] or [[]]
    rod = (("@" + esc(pf["arroba"])) if pf.get("arroba") else esc(pf.get("nome", "")))
    pags = [f'<div class="A4 cp"><small>GUIA GRATUITO</small><h1>{esc(titulo)}</h1><p>{esc(subtitulo)}</p><p style="margin-top:56px;color:var(--ink)">{esc(pf.get("nome", ""))} {("· @" + esc(pf["arroba"])) if pf.get("arroba") else ""}</p></div>']
    for g, gr in enumerate(grupos):
        pags.append(f'<div class="A4 pg">{"".join(sec(g * POR + k, x) for k, x in enumerate(gr, 1))}<footer>{rod}</footer></div>')
    html = f'''<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="{U(os.path.join(RAIZ, 'fontes', 'fontes.css'))}"><link rel="stylesheet" href="{U(os.path.join(ed, 'tema.css'))}">
<style>html,body{{margin:0;background:#888}}.A4{{position:relative;width:794px;height:1123px;overflow:hidden;box-sizing:border-box;background:var(--bg);color:var(--ink);font-family:var(--f-ui);margin-bottom:20px}}
.cp{{display:flex;flex-direction:column;justify-content:center;padding:0 84px}}.cp small{{font:700 15px var(--f-mono);letter-spacing:.2em;color:var(--acc)}}.cp h1{{font:800 58px/1.02 var(--f-display);letter-spacing:-.03em;margin:30px 0}}.cp p{{font:500 20px var(--f-ui);color:var(--muted);margin:0}}
.pg{{padding:68px 76px}}section{{display:flex;gap:30px;background:var(--card);color:var(--card-ink);border-radius:19px;padding:26px 30px;margin-bottom:22px;box-shadow:0 8px 22px rgba(0,0,0,.10);border:var(--card-border,none)}}
section b{{font:800 30px var(--f-display);color:var(--acc)}}h2{{font:700 21px var(--f-ui);margin:4px 0 6px}}section p{{font:400 15px/1.5 var(--f-ui);margin:0}}footer{{position:absolute;left:0;right:0;bottom:44px;font:500 14px var(--f-ui);color:var(--muted);text-align:center}}</style></head>
<body>{"".join(pags)}</body></html>'''
    h = os.path.join(trab, 'guia.html'); open(h, 'w', encoding='utf-8').write(html)
    from playwright.sync_api import sync_playwright
    from PIL import Image
    import io
    from .pagina import navegador
    saida = saida or os.path.join(proj_dir, 'guia.pdf'); ims = []
    with sync_playwright() as pw:
        b = navegador(pw); pg = b.new_page(viewport={'width': 794, 'height': 1123}, device_scale_factor=2)
        pg.goto(pathlib.Path(h).as_uri()); pg.evaluate('() => document.fonts.ready'); pg.wait_for_timeout(150)
        for e in pg.query_selector_all('.A4'):
            ims.append(Image.open(io.BytesIO(e.screenshot(type='png'))).convert('RGB'))
        b.close()
    ims[0].save(saida, 'PDF', resolution=192, save_all=True, append_images=ims[1:], quality=92,
                title=titulo, author=pf.get('nome', '') or pf.get('arroba', ''), creator='', producer='')
    diz('OK: %s (%d páginas, imagens RGB)', saida, len(ims)); return saida

def broll(pasta, busca, chave=None, n=1):
    """Baixa vídeo de apoio do Pexels (grátis, com a chave do PRÓPRIO aluno: pexels.com/api). Sem chave, não faz nada."""
    chave = chave or os.environ.get('PEXELS_API_KEY') or perfil().get('pexels')
    if not chave: raise SystemExit('Para b-roll do Pexels, o aluno precisa criar uma chave grátis em https://www.pexels.com/api/ e me passar.')
    proj_dir, trab = projeto_dir(pasta); os.makedirs(os.path.join(trab, 'broll'), exist_ok=True)
    q = urllib.parse.urlencode({'query': busca, 'orientation': 'portrait', 'per_page': max(3, n), 'size': 'medium', 'locale': 'pt-BR'})
    req = urllib.request.Request('https://api.pexels.com/videos/search?' + q, headers={'Authorization': chave, 'User-Agent': 'maquina-de-reels'})
    d = json.load(urllib.request.urlopen(req, timeout=30)); out = []
    for v in d.get('videos', [])[:n]:
        fs = sorted([f for f in v['video_files'] if f.get('height') and f['height'] >= 960], key=lambda f: f['height'])
        if not fs: continue
        p = os.path.join(trab, 'broll', f"pexels-{v['id']}.mp4"); urllib.request.urlretrieve(fs[0]['link'], p)
        d2 = os.path.join(trab, 'broll', str(v['id'])); os.makedirs(d2, exist_ok=True)
        from .base import ff
        ff(['-i', p, '-t', '8', '-an', '-vf', 'fps=30,scale=720:-2', '-q:v', '4', os.path.join(d2, 'b%05d.jpg')])
        n_q = len([f for f in os.listdir(d2) if f.endswith('.jpg')]); out.append({'pasta': f"broll/{v['id']}", 'n': n_q})
        diz('b-roll pronto: use na cena  {"tipo":"broll","pasta":"broll/%s","n":%d}  (vídeo de %s no Pexels)', v['id'], n_q, v.get('user', {}).get('name', '?'))
    return out
