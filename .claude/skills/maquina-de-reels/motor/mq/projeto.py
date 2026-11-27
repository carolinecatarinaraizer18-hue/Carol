# Máquina de Reels © Igor Henrique · @igao.ia — cria o projeto de um vídeo: áudio limpo → transcrição → cortes
import os, re, json, shutil, unicodedata, time
from .base import ff, diz, grava, ler, sonda, FORMATOS, projeto_dir, perfil, tempo_humano
from . import audio, transcrever, cortar
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'

def slug(s):
    s = unicodedata.normalize('NFD', s); s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-zA-Z0-9]+', '-', s).strip('-').lower()[:40] or 'video'

def novo(entrada, pasta_reels=None, nome=None, roteiro=None, estilo=None, formato='9:16', respiro=.30, sem_cortes=False, limpar_forte=False, transcricao=None):
    entrada = os.path.abspath(entrada)
    if not os.path.exists(entrada): raise SystemExit(f'Arquivo não encontrado: {entrada}')
    pasta_reels = os.path.abspath(pasta_reels or os.path.dirname(entrada))
    nome = slug(nome or os.path.splitext(os.path.basename(entrada))[0])
    proj_dir = os.path.join(pasta_reels, nome); trab = os.path.join(proj_dir, '.trabalho'); os.makedirs(trab, exist_ok=True)
    t0 = time.time(); inf = sonda(entrada)
    if not inf['audio']: raise SystemExit('Esse arquivo não tem áudio. Mande o vídeo com a sua voz (ou um áudio).')
    tem_video = inf['video'] and inf['w'] > 0
    diz('1/4 Limpando o áudio (%s de gravação)...', tempo_humano(inf['dur']))
    bruto = os.path.join(trab, 'voz_bruta.wav'); audio.extrair(entrada, bruto)
    audio.limpar(bruto, os.path.join(trab, 'voz_limpa.wav'), forte=limpar_forte)
    rot = None
    if roteiro:
        rot = open(roteiro, encoding='utf-8').read() if os.path.exists(roteiro) else roteiro
    if transcricao and os.path.exists(transcricao):
        words = ler(transcricao); diz('2/4 Usando a transcrição pronta (%d palavras).', len(words))
    else:
        diz('2/4 Transcrevendo palavra por palavra (português)...')
        words = transcrever.transcrever(os.path.join(trab, 'voz_limpa.wav'), rot)
    if rot: words = transcrever.alinhar_roteiro(words, rot)
    grava(os.path.join(trab, 'palavras_brutas.json'), words)
    if not words: raise SystemExit('Não consegui ouvir fala nesse arquivo. Confira se o áudio está audível.')
    diz('3/4 Cortando pausas, erros e repetições...')
    if sem_cortes:
        trechos, rem = [[0, inf['dur']]], []
    else:
        trechos, rem = cortar.decidir(words, respiro=respiro)
    w, h = FORMATOS['16:9'] if formato == '16:9' else FORMATOS['9:16']
    r = cortar.aplicar(trab, entrada, words, trechos, tem_video, w, h)
    rosto = cortar.rosto(trab, r['camN']) if r['camN'] else {'x': .5, 'y': .36, 'h': .22}
    proj = ler(os.path.join(trab, 'projeto.json'), {})
    pf = perfil()
    proj.update({'versao': '1.0', 'entrada': entrada, 'nome': nome, 'estilo': estilo or proj.get('estilo') or pf.get('estilo') or 'papel-split', 'formato': formato,
                 'dur': r['dur'], 'camN': r['camN'], 'camW': w, 'camH': h, 'temVideo': bool(tem_video), 'rosto': rosto, 'cortes': r['cortes'],
                 'trechos': r['trechos'], 'respiro': respiro, 'removidos': rem})
    grava(os.path.join(trab, 'projeto.json'), proj)
    grava(os.path.join(trab, 'cortes.json'), {'manter': trechos, 'removidos': rem,
          'ajuda': 'Edite "manter" (segundos do arquivo ORIGINAL) e rode: maquina.py recortar <pasta>. Trechos fora de "manter" saem do vídeo.'})
    pausas = max(0, len(r['trechos']) - 1 - len([x for x in rem if x['tipo'] != 'vício']))
    txt = ' '.join(x['w'] for x in ler(os.path.join(trab, 'palavras.json')))
    diz('4/4 Pronto em %s.', tempo_humano(time.time() - t0))
    diz('RESUMO: %s → %s | %d trechos colados | %d pausas cortadas | %d erros/repetições tirados | %d palavras',
        tempo_humano(inf['dur']), tempo_humano(r['dur']), len(r['trechos']), pausas, len([x for x in rem if x['tipo'] != 'vício']), r['palavras'])
    for x in rem[:12]: diz('  - tirei (%s): "%s"', x['tipo'], x['texto'][:90])
    diz('FALA: %s', txt[:1200])
    diz('PASTA: %s', proj_dir)
    return proj_dir

def recortar(pasta):
    proj_dir, trab = projeto_dir(pasta); proj = ler(os.path.join(trab, 'projeto.json')); c = ler(os.path.join(trab, 'cortes.json'))
    words = ler(os.path.join(trab, 'palavras_brutas.json'))
    w, h = proj.get('camW', 1080), proj.get('camH', 1920)
    r = cortar.aplicar(trab, proj['entrada'], words, c['manter'], proj['temVideo'], w, h)
    proj.update({'dur': r['dur'], 'camN': r['camN'], 'cortes': r['cortes'], 'trechos': r['trechos']})
    proj.pop('plano', None); proj.pop('chave', None)
    grava(os.path.join(trab, 'projeto.json'), proj)
    diz('Recortado: %s, %d trechos. O plano foi zerado: rode "plano" de novo.', tempo_humano(r['dur']), len(r['trechos']))

def trocar_palavra(pasta, errada, certa):
    proj_dir, trab = projeto_dir(pasta); n = 0
    for arq in ('palavras.json', 'palavras_brutas.json'):
        p = os.path.join(trab, arq); ws = ler(p, [])
        for w in ws:
            pre = re.match(r'^\W*', w['w'])[0]; suf = re.search(r'\W*$', w['w'])[0]; core = w['w'][len(pre):len(w['w']) - len(suf) if suf else None]
            if core.lower() == errada.lower(): w['w'] = pre + certa + suf; n += arq == 'palavras.json'
        grava(p, ws)
    diz('Troquei %d ocorrência(s) de "%s" por "%s".', n, errada, certa)

def semvoz(texto, pasta_reels=None, nome=None, estilo=None, ritmo=2.6):
    """Projeto SEM VOZ a partir de um roteiro (ou ideia já escrita): só animação + legenda + efeitos.
    O tempo de cada palavra é estimado pelo tamanho dela (ritmo ≈ palavras por segundo) e pela pontuação."""
    import wave
    txt = open(texto, encoding='utf-8').read() if os.path.exists(texto) else texto
    txt = re.sub(r'\s+', ' ', txt).strip()
    if not txt: raise SystemExit('Roteiro vazio.')
    pasta_reels = os.path.abspath(pasta_reels or os.getcwd())
    nome = slug(nome or ' '.join(txt.split()[:5]))
    proj_dir = os.path.join(pasta_reels, nome); trab = os.path.join(proj_dir, '.trabalho'); os.makedirs(trab, exist_ok=True)
    k = 2.6 / max(1.2, float(ritmo)); ws = []; t = .35
    for w in txt.split():
        letras = len(re.sub(r'\W', '', w)) or 1
        d = (.16 + .045 * letras) * k; ws.append({'w': w, 's': round(t, 3), 'e': round(t + d, 3)}); t += d + .05 * k
        if re.search(r'[.!?…]$', w): t += .42 * k
        elif re.search(r'[,;:]$', w): t += .16 * k
    dur = round(ws[-1]['e'] + .9, 3); sr = 48000
    with wave.open(os.path.join(trab, 'voz.wav'), 'w') as o:
        o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(b'\x00\x00' * int(dur * sr))
    grava(os.path.join(trab, 'palavras.json'), ws); grava(os.path.join(trab, 'palavras_brutas.json'), ws)
    open(os.path.join(trab, 'roteiro.txt'), 'w', encoding='utf-8').write(txt)
    pf = perfil()
    proj = {'versao': '1.1', 'entrada': None, 'nome': nome, 'estilo': estilo or pf.get('estilo') or 'giz-no-quadro', 'formato': '9:16', 'dur': dur,
            'camN': 0, 'camW': 1080, 'camH': 1920, 'temVideo': False, 'semVoz': True, 'cortes': [], 'trechos': [[0, dur]], 'removidos': []}
    grava(os.path.join(trab, 'projeto.json'), proj)
    diz('Projeto sem voz: %d palavras, %s (ritmo %.1f palavras/s). Se o aluno gravar a voz depois, use "novo" com o áudio.', len(ws), tempo_humano(dur), float(ritmo))
    diz('PASTA: %s', proj_dir)
    return proj_dir
