# Máquina de Reels © Igor Henrique · @igao.ia — limpeza de áudio e master −14 LUFS
import os, re, json, subprocess
from .base import ff, ffmpeg, diz
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'

def extrair(entrada, saida):
    ff(['-i', entrada, '-vn', '-ac', '1', '-ar', '48000', '-c:a', 'pcm_s16le', saida])

def limpar(entrada_wav, saida_wav, forte=False):
    """Tira ronco/chiado e deixa a voz com corpo. arnndn só se houver modelo .rnnn em ~/.maquina-de-reels/modelos."""
    from .base import MODELOS
    rn = os.path.join(MODELOS, 'voz.rnnn')
    cadeia = ['highpass=f=75', 'lowpass=f=15000']
    if os.path.exists(rn): cadeia.append(f"arnndn=m='{rn}':mix={'0.9' if forte else '0.7'}")
    cadeia.append(f"afftdn=nf={-22 if forte else -28}:tn=1")
    cadeia += ['equalizer=f=180:t=q:w=1.2:g=-1.5', 'equalizer=f=3500:t=q:w=1.5:g=1.5', 'acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:makeup=2']
    ff(['-i', entrada_wav, '-af', ','.join(cadeia), '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', saida_wav])

def _medir(wav, alvo_tp=-1.3):
    r = subprocess.run([ffmpeg(), '-hide_banner', '-nostats', '-i', wav, '-af', f'loudnorm=I=-14:TP={alvo_tp}:LRA=11:print_format=json', '-f', 'null', '-'],
                       capture_output=True, text=True, encoding='utf-8', errors='replace')
    j = r.stderr[r.stderr.rfind('{'):r.stderr.rfind('}') + 1]
    return json.loads(j)

def master(mix_wav, saida_wav, alvo=-14):
    """Alvo do Instagram: −14 LUFS integrado, pico real ≤ −1 dBTP (mira −1,3 no WAV por causa do AAC). Sem voz (só efeitos): −18."""
    j = _medir(mix_wav); g = round(alvo + .3 - float(j['input_i']), 2)
    lim = saida_wav + '.lim.wav'
    ff(['-i', mix_wav, '-af', f'volume={g}dB,aresample=192000,alimiter=limit=0.80:attack=0.8:release=50:level=false,aresample=48000', '-c:a', 'pcm_s24le', lim])
    k = _medir(lim)
    ff(['-i', lim, '-af', f"loudnorm=I={alvo}:TP=-1.3:LRA=11:measured_I={k['input_i']}:measured_TP={k['input_tp']}:measured_LRA={k['input_lra']}:measured_thresh={k['input_thresh']}:offset={k['target_offset']}:linear=true,aresample=48000",
        '-c:a', 'pcm_s24le', saida_wav])
    os.remove(lim)
