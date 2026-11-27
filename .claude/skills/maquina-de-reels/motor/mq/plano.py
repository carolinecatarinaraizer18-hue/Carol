# Máquina de Reels © Igor Henrique · @igao.ia — rascunho automático do plano de cenas (o diretor revisa e melhora)
import os, re, json
from .base import ler, grava, diz, RAIZ, projeto_dir, estilo_dir, perfil
from .transcrever import norm
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'
FRACAS = set('de da do das dos em no na nos nas e o a os as um uma que é pra para com por se ao à seu sua você me te mas ou nem já não isso esse essa eu ele ela vai foi ser ter tem mais muito tá então aí também porque quando como'.split())
# modos de cada estilo e o ritmo (ver estilos/<slug>/estilo.md)
RITMO = {
 'papel-split':  {'modos': ['anim', 'split'], 'inicio': 'anim', 'fim': 'split', 'anima': ['anim', 'split']},
 'clean-branco': {'modos': ['split', 'anim', 'cam'], 'inicio': 'cam', 'fim': 'split', 'anima': ['anim', 'split']},
 'editorial-zine': {'modos': ['split', 'split', 'anim'], 'inicio': 'cam', 'fim': 'split', 'anima': ['anim', 'split']},
 'pixel-art':    {'modos': ['anim', 'moldura'], 'inicio': 'cam', 'fim': 'moldura', 'anima': ['anim']},
 'simples':      {'modos': ['cam'], 'inicio': 'cam', 'fim': 'cam', 'anima': []},
 'selecao-azul': {'modos': ['anim'], 'inicio': 'anim', 'fim': 'anim', 'anima': ['anim']},
 'lime-split':   {'modos': ['anim'], 'inicio': 'split', 'fim': 'split', 'anima': ['anim', 'split'], 'virada': 'pessoa'},
 'tutorial-de-tela': {'modos': ['tela', 'anim'], 'inicio': 'tela', 'fim': 'tela', 'anima': ['anim']},
}
GENERICAS = ['destaque', 'icone', 'emoji', 'lista', 'checklist', 'progresso', 'linha', 'barras', 'carimbo', 'certoerrado', 'calendario', 'timer']
ICONES = [(r'temp|hora|minut|r[aá]pid', 'clock'), (r'dinheir|reais|grana|lucr|fatur|vend', 'banknote'), (r'ideia|dica|segred', 'lightbulb'), (r'\bia\b|intelig|rob[oô]|claude|chatgpt', 'bot'),
          (r'v[ií]deo|reels|grav', 'video'), (r'corte|cortar|edit', 'scissors'), (r'legend|texto', 'captions'), (r'foco|meta|objetiv', 'target'), (r'cresc|result|escal', 'trending-up'),
          (r'segur|prote', 'shield-check'), (r'celular|app', 'smartphone'), (r'mensag|conversa', 'message-circle'), (r'erro|problema|cuidado', 'triangle-alert'), (r'estud|aprend|aula|curso', 'graduation-cap')]
EMOJIS = [(r'fogo|bomb|viral', '🔥'), (r'dinheir|reais|grana', '💰'), (r'ideia|dica', '💡'), (r'temp|hora', '⏰'), (r'certo|pronto|feito', '✅'), (r'erro|errad', '❌'), (r'foguet|lan[cç]', '🚀'), (r'amor|gost', '❤️'), (r'cérebro|pens|mente', '🧠'), (r'ia\b|rob', '🤖')]

def _catalogo():
    c = ler(os.path.join(RAIZ, 'animacoes', 'catalogo.json'), [])
    if isinstance(c, dict): c = c.get('animacoes', [])
    return {x['tipo']: x for x in c}

def _cenas(words, alvo=2.6, minimo=1.3, maximo=3.6):
    """Quebra a fala em cenas de ~2,5 s nos finais de frase, vírgulas ou pausas (nunca depois de palavra fraca)."""
    cenas, ini, ult = [], 0, None
    def bom(i):
        return bool(re.search(r'[.!?…,;:]$', words[i]['w'])) or (i + 1 < len(words) and words[i + 1]['s'] - words[i]['e'] > .22)
    for i in range(len(words)):
        dur = words[i]['e'] - words[ini]['s']
        if i == len(words) - 1: cenas.append([ini, i]); break
        if bom(i) and dur >= minimo:
            ult = i
            if dur >= alvo or re.search(r'[.!?…]$', words[i]['w']): cenas.append([ini, i]); ini, ult = i + 1, None; continue
        if dur >= maximo:
            k = ult if ult is not None else (i if norm(words[i]['w']) not in FRACAS else i - 1)
            k = max(ini, k); cenas.append([ini, k]); ini, ult = k + 1, None
    if len(cenas) > 1 and words[cenas[-1][1]]['e'] - words[cenas[-1][0]]['s'] < 1.0: cenas[-2][1] = cenas[-1][1]; cenas.pop()
    return cenas

def _num(txt):
    m = re.search(r'(\d+[\d.,]*)\s*(%|mil|reais|horas?|minutos?|dias?|vezes)?', txt)
    return (m[1], m[2] or '') if m else (None, None)

def _forte(words, a, b):
    best, bi = -1, a
    for i in range(a, b + 1):
        w = norm(words[i]['w'])
        if w in FRACAS: continue
        sc = len(w) + (6 if re.search(r'\d', w) else 0) + (2 if i == b else 0)
        if sc > best: best, bi = sc, i
    return bi

def _params(tipo, words, a, b, pf):
    txt = ' '.join(w['w'] for w in words[a:b + 1]); low = txt.lower(); n, unid = _num(low); fi = _forte(words, a, b)
    limpa = lambda s: re.sub(r'[.,!?;:…"]', '', s)
    if tipo == 'contador': return {'valor': n or '100', 'sufixo': ('%' if unid == '%' else (' ' + unid if unid else '')), 'rotulo': limpa(' '.join(w['w'] for w in words[max(a, fi - 2):fi + 1]))[:28], 'v': 'gigante'}
    if tipo == 'dinheiro': return {'valor': (n or '1000').replace('.', ''), 'rotulo': 'Faturamento'}
    if tipo in ('destaque',): return {'texto': limpa(words[fi]['w']).upper(), 'palavra': fi, 'v': 'bloco'}
    if tipo == 'icone':
        ic = next((v for k, v in ICONES if re.search(k, low)), 'sparkles'); return {'icone': ic, 'rotulo': limpa(words[fi]['w'])[:16], 'palavra': fi}
    if tipo == 'emoji': return {'emojis': [next((v for k, v in EMOJIS if re.search(k, low)), '✨')], 'palavras': [fi]}
    if tipo in ('lista', 'checklist', 'numerada'):
        partes = [p.strip() for p in re.split(r',| e | depois | então ', limpa(txt)) if len(p.strip()) > 2][:4] or [limpa(txt)[:24]]
        return {'itens': [p[:26] for p in partes], 'titulo': 'Passo a passo'} if tipo != 'lista' else {'itens': [{'texto': p[:26]} for p in partes]}
    if tipo == 'progresso': return {'valor': int(float((n or '80').replace(',', '.'))) if n else 80, 'rotulo': limpa(txt)[:26]}
    if tipo == 'timer': return {'segundos': 60, 'rotulo': 'tempo'}
    if tipo == 'cta':
        m = re.search(r'coment\w*\s+(?:a palavra\s+)?["“]?(\w+)', low)
        return {'acao': 'comenta' if 'coment' in low else ('segue' if re.search('segu|sig', low) else 'comenta'), 'palavra': (m[1] if m else pf.get('cta', 'QUERO')).upper()}
    if tipo == 'busca': return {'consulta': limpa(' '.join(w['w'] for w in words[a:min(b, a + 5) + 1]))}
    if tipo == 'carimbo': return {'texto': limpa(words[fi]['w']).upper()[:12], 'cor': 'bad' if re.search('proib|reprov|errad|nunca', low) else 'ok'}
    if tipo == 'certoerrado': return {'errado': 'Do jeito antigo', 'certo': 'Do jeito certo'}
    if tipo == 'linha': return {'titulo': limpa(txt)[:24], 'valor': ('+' + n + '%') if n else '+240%'}
    if tipo == 'barras': return {'titulo': limpa(txt)[:24], 'itens': [{'rotulo': 'Antes', 'valor': 30}, {'rotulo': 'Depois', 'valor': 90}]}
    if tipo == 'calendario': return {'titulo': 'Este mês', 'dias': int(n) if n and n.isdigit() and int(n) <= 30 else 30}
    if tipo == 'logo':
        marcas = [s for s in ['instagram', 'whatsapp', 'youtube', 'tiktok', 'google', 'claude', 'spotify', 'netflix', 'nubank', 'chatgpt'] if s[:5] in low]
        return {'marcas': [('openai' if m == 'chatgpt' else m) for m in marcas] or ['instagram']}
    return {'palavra': fi}

def gerar(pasta, estilo=None, cta=True):
    proj_dir, trab = projeto_dir(pasta); proj = ler(os.path.join(trab, 'projeto.json'))
    if estilo: proj['estilo'] = estilo
    ed = estilo_dir(proj['estilo']); cfg = ler(os.path.join(ed, 'estilo.json'), {})
    base = cfg.get('base', os.path.basename(ed))
    R = RITMO.get(base) or {'modos': cfg.get('layouts', ['anim', 'split', 'cam']), 'inicio': cfg.get('layouts', ['anim'])[0], 'fim': cfg.get('layouts', ['anim'])[-1], 'anima': ['anim', 'split']}
    words = ler(os.path.join(trab, 'palavras.json')); pf = perfil()
    if cfg.get('animacao100'):   # estilos 100% animação: um filme só, cena própria (kit), sem cards do catálogo
        blocos = _cenas(words)
        proj['plano'] = {'cenas': [{'de': 0, 'modo': 'anim', 'custom': 'filme', 'texto': ' '.join(w['w'] for w in words)}]}
        proj['chave'] = sorted({_forte(words, a, b) for a, b in blocos})
        grava(os.path.join(trab, 'projeto.json'), proj)
        linhas = [f"PLANO ({proj['estilo']}, {proj['dur']:.1f} s) — estilo 100% animação: 1 cena própria \"filme\" em .trabalho/cenas.js",
                  '  escreva o storyboard frase → ação (estilos/ANIMACAO.md + estilos/' + proj['estilo'] + '/estilo.md e exemplo.js) e mostre ao aluno:']
        for a, b in blocos: linhas.append(f"  {words[a]['s']:5.1f}s  \"{' '.join(w['w'] for w in words[a:b + 1])[:70]}\"")
        linhas.append('  destaques na legenda: ' + ', '.join(re.sub(r'[.,!?]', '', words[i]['w']) for i in proj['chave']))
        open(os.path.join(trab, 'plano.txt'), 'w', encoding='utf-8').write('\n'.join(linhas) + '\n')
        diz('\n'.join(linhas)); return
    cat = _catalogo(); usados = set(); cenas = []
    blocos = _cenas(words) if base != 'simples' else [[0, len(words) - 1]]
    N = len(blocos); tem = proj.get('temVideo')
    for k, (a, b) in enumerate(blocos):
        if k == 0: modo = R['inicio']
        elif k == N - 1: modo = R['fim']
        else: modo = R['modos'][(k - 1) % len(R['modos'])]
        if R.get('virada') and N >= 5 and k == N // 2: modo = R['virada']
        if not tem: modo = {'cam': 'anim', 'split': 'anim', 'pessoa': 'anim', 'moldura': 'anim', 'tela': 'anim'}.get(modo, modo)
        c = {'de': a, 'modo': modo, 'texto': ' '.join(w['w'] for w in words[a:b + 1])}
        if modo in R['anima'] or (not tem and R['anima']):
            low = ' ' + c['texto'].lower() + ' '; tipo = None
            if cta and k == N - 1 and re.search(r'coment|segue|siga|salva|link|direct', low): tipo = 'cta'
            if not tipo:
                melhor = 0
                for t, m in cat.items():
                    if t in usados or t in ('cta', 'direct', 'broll') or not m.get('gatilhos'): continue
                    pts = sum((.4 if g in ('\\d', '%') else 1) for g in m['gatilhos'] if g not in (',', ' e ', '\\?') and re.search(g, low))
                    if pts > melhor: melhor, tipo = pts, t
            if not tipo: tipo = next((g for g in GENERICAS if g not in usados), 'destaque')
            usados.add(tipo); c['anim'] = dict({'tipo': tipo}, **_params(tipo, words, a, b, pf))
        cenas.append(c)
    chave = sorted({_forte(words, a, b) for a, b in blocos})
    proj['plano'] = {'cenas': cenas}; proj['chave'] = chave
    grava(os.path.join(trab, 'projeto.json'), proj)
    linhas = [f"PLANO ({proj['estilo']}, {proj['dur']:.1f} s, {len(cenas)} cenas):"]
    for c in cenas:
        t = words[c['de']]['s']
        linhas.append(f"  {t:5.1f}s  [{c['modo']}] " + (f"{c['anim']['tipo']}" if 'anim' in c else 'vídeo') + f" — \"{c['texto'][:60]}\"")
    linhas.append('  destaques na legenda: ' + ', '.join(re.sub(r'[.,!?]', '', words[i]['w']) for i in chave))
    open(os.path.join(trab, 'plano.txt'), 'w', encoding='utf-8').write('\n'.join(linhas) + '\n')
    diz('\n'.join(linhas))
