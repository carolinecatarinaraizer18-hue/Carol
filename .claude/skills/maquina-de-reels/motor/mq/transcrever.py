# Máquina de Reels © Igor Henrique · @igao.ia — transcrição palavra por palavra (faster-whisper, modelo small, português)
import os, re, difflib, unicodedata
from .base import MODELOS, diz
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'

def _modelo():
    loc = os.path.join(MODELOS, 'whisper-small')
    if os.path.exists(os.path.join(loc, 'model.bin')): return loc
    return 'small'

def transcrever(wav, roteiro=None):
    from faster_whisper import WhisperModel
    nucleos = max(1, min(8, (os.cpu_count() or 2)))
    m = WhisperModel(_modelo(), device='cpu', compute_type='int8', cpu_threads=nucleos)
    dica = None
    if roteiro: dica = ' '.join(roteiro.split()[:120])
    # decodifica com o ffmpeg da Máquina (não depende do PyAV)
    import subprocess, numpy as np
    from .base import ffmpeg
    raw = subprocess.run([ffmpeg(), '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    segs, info = m.transcribe(audio, language='pt', word_timestamps=True, vad_filter=True, vad_parameters={'min_silence_duration_ms': 250},
                              beam_size=5, initial_prompt=dica, condition_on_previous_text=False)
    words = []
    for s in segs:
        for w in (s.words or []):
            t = w.word.strip()
            if not t: continue
            words.append({'w': t, 's': round(w.start, 3), 'e': round(max(w.end, w.start + .06), 3), 'p': round(w.probability, 3)})
    # nunca sobrepor
    for a, b in zip(words, words[1:]):
        if a['e'] > b['s']: a['e'] = max(a['s'] + .04, b['s'])
    return words

def norm(w):
    w = unicodedata.normalize('NFD', w.lower()); w = ''.join(c for c in w if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9%$]', '', w)

def alinhar_roteiro(words, roteiro):
    """Usa o texto do roteiro (grafia certa) com os tempos da fala. Palavras do roteiro que não foram ditas somem;
    trechos ditos que não estão no roteiro (erros, repetições) ficam marcados p/ corte (fora=True)."""
    R = roteiro.split(); a = [norm(w['w']) for w in words]; b = [norm(x) for x in R]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    # o roteiro pode ter sido dito mais de uma vez em partes: escolhe, para cada trecho do roteiro, a ÚLTIMA tomada
    usados = [None] * len(R)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size): usados[blk.b + k] = blk.a + k
    # trechos do roteiro sem correspondência: casa por similaridade com vizinhos
    out = [dict(w, fora=True) for w in words]
    for j, i in enumerate(usados):
        if i is not None: out[i]['fora'] = False; out[i]['w'] = R[j]
    # palavras não casadas entre duas casadas, perto e parecidas (erro de reconhecimento): mantém com a grafia do roteiro
    for j, i in enumerate(usados):
        if i is None and 0 < j < len(R) - 1 and usados[j - 1] is not None and usados[j + 1] is not None and usados[j + 1] - usados[j - 1] == 2:
            k = usados[j - 1] + 1; out[k]['fora'] = False; out[k]['w'] = R[j]
    return out
