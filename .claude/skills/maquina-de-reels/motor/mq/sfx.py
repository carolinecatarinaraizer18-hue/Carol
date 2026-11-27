# Máquina de Reels © Igor Henrique · @igao.ia — biblioteca de efeitos SINTETIZADOS (nenhum áudio de terceiros) + mixagem sob a voz
import json, wave, numpy as np
from scipy import signal
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'
sr = 48000
_rng = np.random.default_rng(7)
TOB = np.array([50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000, 12500, 16000.])
BANDS = {
 'shot': [-17.5, -11.6, -4.7, -1.7, 0.0, -0.1, -4.8, -8.0, -6.8, -4.4, -5.3, -10.4, -10.7, -12.1, -12.3, -14.7, -14.2, -11.4, -8.6, -6.2, -5.6, -6.0, -8.2, -11.3, -14.4, -15.6],
 'boom': [-10.8, -14.4, -18.4, -16.9, -12.4, -13.2, -14.7, -15.5, -6.7, -1.1, 0.0, -4.6, -7.7, -9.8, -8.0, -9.2, -11.0, -15.3, -14.9, -14.6, -16.5, -22.2, -25.6, -27.0, -28.4, -29.8],
 'shatter': [-17.9, -15.8, -16.1, -20.2, -23.2, -19.4, -13.3, -10.7, -9.0, -9.4, -13.0, -22.4, -31.2, -32.5, -28.0, -20.7, -15.7, -16.4, -15.2, -9.6, -2.1, 0.0, -6.5, -16.7, -25.4, -30.2],
 'key': [-25.4, -26.2, -28.7, -33.2, -32.0, -26.2, -20.2, -17.8, -17.7, -12.7, -7.4, -1.8, 0.0, -2.9, -12.6, -24.1, -29.5, -25.0, -17.7, -11.7, -13.1, -21.1, -31.6, -38.8, -40.0, -40.0],
 'cut': [-23.9, -21.1, -18.0, -17.0, -15.5, -11.3, -12.0, -12.7, -12.6, -10.1, -4.2, -2.3, 0.0, -1.9, -8.5, -14.0, -17.7, -17.8, -14.6, -13.0, -11.4, -16.9, -26.0, -33.5, -36.6, -36.5],
 'tick': [-25.1, -23.0, -21.1, -22.4, -23.6, -27.6, -31.0, -27.4, -23.6, -14.6, -10.6, -3.0, 0.0, -1.8, -10.6, -21.1, -28.0, -24.4, -17.4, -14.1, -14.8, -23.2, -31.6, -40.0, -40.0, -40.0],
}
# nível de cada efeito (dB do pico RMS-10ms vs p99 RMS-10ms da voz)
LEVEL = {'shot': 1.2, 'boom': .3, 'whistle': .3, 'shatter': -4.7, 'cut': -2.9, 'key': -6.8, 'tick': -4.9, 'click': -6, 'pop': -6, 'pop2': -6,
         'snap': -6, 'swish': -9, 'whoosh': -9, 'zoomin': -9, 'rec': -8, 'ding': -8, 'drop': -4, 'rewind': -8, 'error': -6, 'blip': -7,
         'notif': -7, 'coin': -8, 'riser': -10, 'impact': -3, 'stamp': -3, 'thud': -4, 'shimmer': -11, 'zap': -8, 'spin': -9, 'giz': -11}
GLOBAL_DB = -7.0                      # tudo bem abaixo da voz (regra aprovada: efeitos discretos)
EXTRA_DB = {'key': -3.0, 'tick': -3.0}
MIN_GAP = {'giz': .25, 'key': .09, 'tick': .13, 'blip': .08, 'pop': .06}
MAX_RUN = {'giz': 6, 'key': 8, 'tick': 5, 'blip': 6, 'pop': 8}

def _env(n, a=.001, d=.05): t = np.arange(n) / sr; return np.minimum(1, t / a) * np.exp(-t / d)
def _sweep(f0, f1, d, dec, shape='sin'):
    n = int(d * sr); f = np.geomspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / sr
    w = np.sin(ph) if shape == 'sin' else np.sign(np.sin(ph)) * .5
    return w * _env(n, .002, dec)
def _nz(d): return _rng.standard_normal(int(d * sr))
def _bp(x, lo, hi, o=2): b, a = signal.butter(o, [lo / (sr / 2), min(hi, sr / 2 - 100) / (sr / 2)], 'band'); return signal.lfilter(b, a, x)
def _lp(x, f, o=2): b, a = signal.butter(o, f / (sr / 2)); return signal.lfilter(b, a, x)
def _norm(x, pk=1.0): return x / (np.abs(x).max() + 1e-9) * pk
def _shaped(d, bands):
    n = int(d * sr); N = 1 << int(np.ceil(np.log2(n + 1024))); X = np.fft.rfft(_rng.standard_normal(N))
    f = np.fft.rfftfreq(N, 1 / sr); g = np.interp(np.log2(np.maximum(f, 20)), np.log2(TOB), np.array(bands), left=bands[0] - 12, right=bands[-1] - 12)
    g = g - 10 * np.log10(np.maximum(f, 20) / 1000)
    return np.fft.irfft(X * 10 ** (g / 20), N)[:n]
def key():
    n = int(.05 * sr); x = _shaped(.05, BANDS['key']) * _env(n, .0004, .016)
    x[int(.0015 * sr):] += .35 * _shaped(.05, BANDS['key'])[:n - int(.0015 * sr)] * _env(n - int(.0015 * sr), .0003, .004)
    return _norm(x * (.85 + .3 * _rng.random()))
def tick(): n = int(.03 * sr); return _norm(_shaped(.03, BANDS['tick']) * _env(n, .0003, .009))
def click():
    a = _shaped(.02, BANDS['tick']) * _env(int(.02 * sr), .0003, .0025)
    x = np.zeros(int(.04 * sr)); x[:len(a)] += a; x[int(.009 * sr):int(.009 * sr) + len(a)] += .6 * a; return _norm(x)
def pop(): return _norm(_sweep(380, 1100, .09, .03) + .2 * _bp(_nz(.09), 800, 3000) * _env(int(.09 * sr), .0005, .006))
def pop2(): return _norm(_sweep(170, 420, .14, .05))
def swish():
    n = int(.28 * sr); x = _nz(.28); tt = np.linspace(0, 1, n); f = np.geomspace(700, 3200, n)
    x = np.concatenate([_bp(x[i:i + 1200], f[i] * .7, f[i] * 1.4) for i in range(0, n, 1200)])[:n]
    return _norm(x * np.sin(np.pi * tt) ** 2, .9)
def whoosh():
    n = int(.42 * sr); x = _nz(.42); tt = np.linspace(0, 1, n); f = np.geomspace(300, 2400, n)
    x = np.concatenate([_bp(x[i:i + 1200], f[i] * .6, f[i] * 1.5) for i in range(0, n, 1200)])[:n]
    return _norm(x * np.sin(np.pi * tt) ** 2.2, .9)
def zoomin():
    n = int(.4 * sr); tt = np.linspace(0, 1, n); x = _nz(.4)
    x = np.concatenate([_bp(x[i:i + 1200], 300 + 4000 * (i / n) ** 2, 900 + 7000 * (i / n) ** 2) for i in range(0, n, 1200)])[:n]
    return _norm(x * tt ** 1.5 + .25 * _sweep(120, 60, .4, .3) * tt, .9)
def rec(): return _norm(np.concatenate([_sweep(1046, 1046, .08, .05), np.zeros(int(.02 * sr)), _sweep(1568, 1568, .12, .07)]), .9)
def ding(): return _norm(_sweep(1760, 1760, .5, .18) + .45 * _sweep(2637, 2637, .5, .12), .8)
def cut():
    n = int(.3 * sr); x = np.zeros(n)
    for t0, g, d in ((0, .55, .018), (.10, 1., .07)):
        i = int(t0 * sr); m = n - i; x[i:] += g * _shaped(m / sr, BANDS['cut']) * _env(m, .0008, d)
    return _norm(x + .12 * _sweep(2900, 2500, .3, .04))
def drop(): return _norm(np.concatenate([.4 * swish()[:int(.18 * sr)], _sweep(140, 55, .25, .08) + .3 * _lp(_nz(.25), 400) * _env(int(.25 * sr), .001, .03)]))
def snap(): return _norm(np.concatenate([click()[:int(.012 * sr)], _sweep(2200, 2600, .05, .015)]))
def rewind():
    n = int(.22 * sr); tt = np.linspace(0, 1, n)
    x = _sweep(300, 2400, .22, 1, 'sq') * (.4 + .6 * np.abs(np.sin(2 * np.pi * 38 * tt))) + .4 * _bp(_nz(.22), 1000, 5000)
    return _norm(x * np.sin(np.pi * tt) ** .7, .8)
def error(): b = _lp(_sweep(196, 180, .11, .06, 'sq'), 1800); return _norm(np.concatenate([b, np.zeros(int(.03 * sr)), b]))
def shot(): n = int(.3 * sr); return _norm(_shaped(.3, BANDS['shot']) * _env(n, .0008, .12) + .2 * _sweep(150, 50, .3, .06))
def boom():
    n = int(.9 * sr); tt = np.arange(n) / sr
    return _norm(_shaped(.9, BANDS['boom']) * np.minimum(1, tt / .006) * np.exp(-tt / .33) + .15 * _sweep(70, 35, .9, .4))
def shatter():
    n = int(.48 * sr); x = np.zeros(n)
    for _ in range(140):
        i = int(min(.42, _rng.gamma(2.2, .07)) * sr); g = int(_rng.uniform(.004, .02) * sr)
        s = _shaped(g / sr + .001, BANDS['shatter'])[:g] * _env(g, .0002, _rng.uniform(.002, .006)); x[i:i + g] += s[:n - i] * _rng.uniform(.4, 1)
    return _norm(x)
def whistle():
    d = .67; n = int(d * sr); tt = np.arange(n) / sr; f = 2450 * (820 / 2450) ** (tt / d); ph = 2 * np.pi * np.cumsum(f) / sr
    a = np.minimum(1, tt / .15) * 10 ** ((6 * tt / d) / 20); return _norm((np.sin(ph) + .32 * np.sin(2 * ph)) * a)
def blip(): return _norm(np.concatenate([_sweep(1320, 1320, .045, .03, 'sq'), _sweep(990, 990, .06, .04, 'sq')]), .8)
def notif(): return _norm(np.concatenate([_sweep(880, 880, .09, .05), _sweep(1320, 1320, .2, .08)]), .8)
def coin(): return _norm(np.concatenate([_sweep(988, 988, .06, .05, 'sq'), _sweep(1319, 1319, .22, .09, 'sq')]), .7)
def riser():
    n = int(.55 * sr); tt = np.linspace(0, 1, n); x = _lp(_nz(.55), 3000)
    return _norm(x * tt ** 2 + .3 * np.sin(2 * np.pi * np.cumsum(np.linspace(200, 1200, n)) / sr) * tt ** 3, .9)
def impact():
    t = _sweep(90, 40, .5, .18) * 1.6; n = _lp(_nz(.12), 900) * _env(int(.12 * sr), .001, .05) * .6
    t[:len(n)] += n; return _norm(t)
def stamp(): t = _sweep(140, 60, .25, .08) * 1.4; n = _lp(_nz(.08), 1500) * _env(int(.08 * sr), .0005, .02) * .5; t[:len(n)] += n; return _norm(t)
def thud(): return _norm(_sweep(120, 55, .22, .07))
def shimmer(): return _norm(sum(_sweep(f, f, .7, .3) for f in (1760, 2217, 2637)), .7)
def giz(d=.38):
    # giz no quadro: ruído agudo em rajadas de "agarra e solta" (stick-slip), com toque leve no começo
    n = int(d * sr); t = np.arange(n) / sr; ss = np.zeros(n); k = 0
    while k < n:
        k += int(sr / (38 + 30 * _rng.random())); w = int(.004 * sr)
        if k < n: ss[k:k + w] += np.hanning(w * 2)[w:][:n - k] * (.6 + .4 * _rng.random())
    ss = .35 + ss; env = np.minimum(1, t / .03) * np.minimum(1, (d - t) / .08) * (1 + .3 * np.sin(2 * np.pi * 2.6 * t))
    x = _bp(_nz(d), 1500, 5200, 3) * ss * env + .4 * _bp(_nz(d), 5200, 9000) * env * ss ** 2
    tap = _lp(_nz(.02), 2500) * _env(int(.02 * sr), .0003, .004); x[:len(tap)] += .8 * tap
    return _norm(x)
def zap(): return _norm(_sweep(300, 1500, .25, .1), .8)
def spin(): return _norm(whoosh()[:int(.35 * sr)], .8)
S = dict(key=key, tick=tick, click=click, pop=pop, pop2=pop2, swish=swish, whoosh=whoosh, zoomin=zoomin, rec=rec, ding=ding, cut=cut, drop=drop,
         snap=snap, rewind=rewind, error=error, shot=shot, boom=boom, shatter=shatter, whistle=whistle, blip=blip, notif=notif, coin=coin,
         riser=riser, impact=impact, stamp=stamp, thud=thud, shimmer=shimmer, zap=zap, spin=spin, giz=giz)

def _rms10(x): n = int(.01 * sr); return np.sqrt(np.convolve(x ** 2, np.ones(n) / n, 'same'))

def _le_wav(p):
    wf = wave.open(p); ch = wf.getnchannels(); vsr = wf.getframerate(); bw = wf.getsampwidth()
    raw = wf.readframes(wf.getnframes())
    x = np.frombuffer(raw, np.int16 if bw == 2 else np.int32).astype(float) / (32768 if bw == 2 else 2 ** 31)
    if ch == 2: x = x.reshape(-1, 2).mean(1)
    if vsr != sr: x = signal.resample_poly(x, sr, vsr)
    return x

def mixar(cues, dur, voz_wav, saida, nivel_db=0.0, musica=None, musica_db=-24):
    """Põe cada efeito no nível medido × v, bem abaixo da voz (sem música por padrão)."""
    y = np.zeros(int((dur + .9) * sr))
    vx = _le_wav(voz_wav)[:len(y)]; vx = vx / (np.abs(vx).max() + 1e-9) * .89
    vref = np.percentile(_rms10(vx)[::100], 99) if len(vx) > 4800 else .1
    if vref < 1e-4: vref = .12      # projeto sem voz: efeitos num nível fixo
    last, run, kept = {}, {}, 0
    for t, n, v in sorted(cues, key=lambda q: q[0]):
        if n not in S: continue
        if n in MIN_GAP:
            if n in last and t - last[n] < MIN_GAP[n]: continue
            run[n] = run.get(n, 0) + 1 if n in last and t - last[n] < .35 else 1
            last[n] = t
            if run[n] > MAX_RUN[n]: continue
        kept += 1
        g = v * 10 ** ((GLOBAL_DB + nivel_db + EXTRA_DB.get(n, 0)) / 20)
        s = S[n](); s = s / (_rms10(s).max() + 1e-12) * vref * 10 ** (LEVEL.get(n, -8) / 20) * g
        i = int(t * sr)
        if 0 <= i < len(y): y[i:i + len(s)] += s[:len(y) - i]
    m = y.copy(); m[:len(vx)] += vx
    if musica:
        mu = _le_wav(musica); reps = int(np.ceil(len(m) / max(1, len(mu)))); mu = np.tile(mu, reps)[:len(m)]
        env = np.convolve(np.abs(np.pad(vx, (0, len(m) - len(vx)))), np.ones(4800) / 4800, 'same')
        duck = 1 - .5 * np.clip(env / .05, 0, 1)
        m += mu / (np.abs(mu).max() + 1e-9) * 10 ** (musica_db / 20) * duck
    pk = np.abs(m).max()
    if pk > .98: m *= .98 / pk
    with wave.open(saida, 'w') as o:
        o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((m * 32767).astype(np.int16).tobytes())
    return kept
