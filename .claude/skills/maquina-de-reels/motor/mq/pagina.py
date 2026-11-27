# Máquina de Reels © Igor Henrique · @igao.ia — monta a página de cena e abre o navegador
import os, re, json, pathlib
from .base import WEB, RAIZ, estilo_dir, ler, CASA, perfil as ler_perfil
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'
U = lambda p: pathlib.Path(os.path.abspath(p)).as_uri()

def montar(trab, proj, saida_dir, w, h, previa=False, extra_css=''):
    """Escreve index.html + proj.js em saida_dir. proj = conteúdo do projeto.json."""
    os.makedirs(saida_dir, exist_ok=True)
    ed = estilo_dir(proj.get('estilo', 'papel-split'))
    cfg = ler(os.path.join(ed, 'estilo.json'), {})
    base = cfg.get('base', os.path.basename(ed))
    bd = estilo_dir(base) if base != os.path.basename(ed) else ed
    pf = dict(proj.get('perfil') or ler_perfil())
    if pf.get('avatar_arquivo') and os.path.exists(pf['avatar_arquivo']): pf['avatar'] = U(pf['avatar_arquivo'])
    words = ler(os.path.join(trab, 'palavras.json'), [])
    P = {
        'w': w, 'h': h, 'fps': 30, 'dur': proj['dur'], 'words': words, 'temVideo': bool(proj.get('temVideo') and proj.get('camN')),
        'camN': proj.get('camN', 0), 'camDir': U(os.path.join(trab, 'cam')) + '/', 'matteDir': U(os.path.join(trab, 'matte')) + '/',
        'temMatte': os.path.isdir(os.path.join(trab, 'matte')) and bool(os.listdir(os.path.join(trab, 'matte'))),
        'camW': proj.get('camW', 1080), 'camH': proj.get('camH', 1920), 'rosto': proj.get('rosto'), 'cortes': proj.get('cortes', []),
        'plano': proj.get('plano', {'cenas': []}), 'chave': proj.get('chave', []), 'perfil': pf, 'previa': previa,
        'legenda': proj.get('legenda', True), 'trabDir': U(trab) + '/', 'legendaEscala': proj.get('legendaEscala', 1), 'legendaFonte': proj.get('legendaFonte'), 'legendaY': proj.get('legendaY'), 'estiloCfg': cfg, 'sfx': proj.get('sfx', None)
    }
    with open(os.path.join(saida_dir, 'proj.js'), 'w', encoding='utf-8') as f:
        f.write('window.PROJ=' + json.dumps(P, ensure_ascii=False) + ';')
    cores = proj.get('cores') or {}
    if not cores and re.match(r'^#[0-9a-fA-F]{6}$', str(pf.get('cor', ''))): cores = {'acc': pf['cor'], 'sel': pf['cor']}
    tok = ''.join(f'--{k}:{v};' for k, v in cores.items())
    css_extra = (f':root,#app{{{tok}}}' if tok else '') + extra_css + proj.get('css', '')
    LIBS = {'three': 'three.min.js', 'lottie': 'lottie.min.js', 'kit': 'kit-animacao.js'}
    libs = list(dict.fromkeys(list(cfg.get('libs', [])) + list(proj.get('libs', []))))   # o estilo pode pedir as suas (ex.: kit + three)
    extras = ''.join(f'<script src="{U(os.path.join(WEB, "lib", LIBS[l]))}"></script>' for l in libs if l in LIBS)
    cenas = os.path.join(trab, 'cenas.js')
    html = f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link rel="stylesheet" href="{U(os.path.join(RAIZ, 'fontes', 'fontes.css'))}">
<link rel="stylesheet" href="{U(os.path.join(WEB, 'base.css'))}">
<link rel="stylesheet" href="{U(os.path.join(bd, 'tema.css'))}">
{f'<link rel="stylesheet" href="{U(os.path.join(ed, "tema.css"))}">' if bd != ed else ''}
<style>{css_extra}</style></head><body><div id="app"></div>
<script src="{U(os.path.join(WEB, 'lib', 'icones.js'))}"></script>
<script src="{U(os.path.join(WEB, 'lib', 'gsap.min.js'))}"></script>
{extras}
<script src="proj.js"></script>
<script src="{U(os.path.join(WEB, 'motor.js'))}"></script>
<script src="{U(os.path.join(bd, 'estilo.js'))}"></script>
{f'<script src="{U(cenas)}"></script>' if os.path.exists(cenas) else ''}
<script>MQ.iniciar()</script></body></html>'''
    with open(os.path.join(saida_dir, 'index.html'), 'w', encoding='utf-8') as f: f.write(html)
    return os.path.join(saida_dir, 'index.html')

ARGS = ['--allow-file-access-from-files', '--disable-web-security', '--font-render-hinting=none', '--disable-gpu-compositing']

def navegador(pw):
    """Chromium do Playwright; se não houver, o Chrome ou o Edge do computador."""
    erros = []
    for kw in ({}, {'channel': 'chrome'}, {'channel': 'msedge'}):
        try: return pw.chromium.launch(args=ARGS, **kw)
        except Exception as e: erros.append(str(e).splitlines()[0])
    raise SystemExit('ERRO: navegador não encontrado. Rode: python3 motor/maquina.py doutor --consertar\n' + '\n'.join(erros))

def abrir(pw, html, w, h, escala=1.0):
    b = navegador(pw)
    pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=escala)
    erros = []
    pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.on('console', lambda m: erros.append(m.text) if m.type == 'error' else None)
    pg.goto(pathlib.Path(html).as_uri())
    pg.evaluate('() => window.READY')
    return b, pg, erros
