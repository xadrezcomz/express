#!/usr/bin/env python3
"""A trilha e os efeitos sonoros de um episódio, sintetizados aqui (sem direito autoral).

Uso (quem chama é o videos/historia.js):  python3 som.py pedido.json musica.wav efeitos.wav
O pedido diz a duração, as partes da música e cada efeito, com o segundo:
  {"dur": 41.5, "musica": [{"t": 0, "parte": "intro"}, ...], "efeitos": [{"t": 1.2, "tipo": "whoosh"}, ...]}
Partes: intro, dentro, pulso, tensao, silencio, final.
Efeitos: veja EFEITOS no fim do arquivo.
Tudo sai igual toda vez (o "acaso" tem semente fixa).
"""
import json
import sys

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt, sawtooth

TX = 48000
rng = np.random.default_rng(7)


def tempo(d):
    return np.arange(int(d * TX)) / TX


def filtro(x, tipo, f, ordem=2):
    w = [x / (TX / 2) for x in f] if np.ndim(f) else f / (TX / 2)
    sos = butter(ordem, w, btype=tipo, output='sos')
    return sosfilt(sos, x, axis=0)


def env(n, a=0.01, r=0.3, forma=1.0):
    """envelope ataque/queda exponencial, n amostras"""
    t = np.arange(n) / TX
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / max(r, 1e-4)) ** forma
    return e


def ruido(d):
    return rng.standard_normal(int(d * TX))


def estereo(m, pan=0.0):
    """mono -> estéreo (pan de -1 a 1)"""
    if np.ndim(pan) == 0:
        pan = np.full(len(m), pan)
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    return np.stack([m * l, m * r], axis=1)


def reverb(x, dur=2.2, mix=0.3, brilho=5000):
    n = int(dur * TX)
    ir = rng.standard_normal((n, 2)) * np.exp(-np.arange(n) / TX * 6.9 / dur)[:, None]
    ir = filtro(ir, 'low', brilho)
    ir /= np.sqrt((ir ** 2).sum(axis=0))
    molhado = np.stack([fftconvolve(x[:, k], ir[:, k])[:len(x)] for k in range(2)], axis=1)
    return x * (1 - mix) + molhado * mix


def nota(n):
    """número MIDI -> Hz"""
    return 440.0 * 2 ** ((n - 69) / 12)


# ---------------------------------------------------------------- efeitos
def whoosh(d=1.2, f0=300, f1=3000, pan0=-0.7, pan1=0.7, grave=False):
    n = int(d * TX)
    x = ruido(d)
    out = np.zeros(n)
    # um filtro passa-banda que varre de f0 a f1 (em blocos)
    bloco = 1024
    for i in range(0, n, bloco):
        p = i / n
        fc = f0 * (f1 / f0) ** p
        out[i:i + bloco] = filtro(x[max(0, i - 4096):i + bloco], 'band', [fc * 0.6, min(fc * 1.6, 20000)])[-len(out[i:i + bloco]):]
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
    out *= e
    if grave:
        t = tempo(d)
        out += 0.8 * np.sin(2 * np.pi * (45 + 30 * t / d) * t) * e
    return estereo(out / (np.abs(out).max() + 1e-9), np.linspace(pan0, pan1, n))


def riser(d=2.0):
    t = tempo(d)
    n = len(t)
    p = t / d
    x = filtro(ruido(d), 'high', 800) * p ** 2.5 * 0.6
    f = 200 * 2 ** (3 * p)
    x += 0.35 * np.sin(2 * np.pi * np.cumsum(f) / TX) * p ** 2
    x[-int(0.03 * TX):] *= np.linspace(1, 0, int(0.03 * TX))
    return estereo(x / (np.abs(x).max() + 1e-9))


def ronco(d=3.0):
    t = tempo(d)
    x = filtro(ruido(d), 'low', 140) * 3 + 0.5 * np.sin(2 * np.pi * 52 * t) + 0.3 * np.sin(2 * np.pi * 78 * t)
    x *= np.sin(np.pi * t / d) ** 2
    return estereo(x / (np.abs(x).max() + 1e-9), np.linspace(-0.8, 0.8, len(t)))


def boom(d=2.5, f0=70, f1=28):
    t = tempo(d)
    f = f1 + (f0 - f1) * np.exp(-t * 6)
    x = np.sin(2 * np.pi * np.cumsum(f) / TX) * np.exp(-t * 2.2)
    x += filtro(ruido(d), 'low', 400) * np.exp(-t * 9) * 0.8
    x[:int(0.004 * TX)] *= np.linspace(0, 1, int(0.004 * TX))
    return estereo(x / (np.abs(x).max() + 1e-9))


def prato(d=3.0):
    t = tempo(d)
    x = filtro(ruido(d), 'high', 4000) * np.exp(-t * 1.6)
    return reverb(estereo(x / (np.abs(x).max() + 1e-9)), 2.0, 0.4)


def clac(d=0.12, f=1900):
    t = tempo(d)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 70) + filtro(ruido(d), 'band', [2000, 6000]) * np.exp(-t * 180) * 0.6
    return estereo(x / (np.abs(x).max() + 1e-9), rng.uniform(-0.5, 0.5))


def sino(f=1760, d=1.6, pan=0.0):
    t = tempo(d)
    x = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (2.5 + k)) for k, a in [(1, 1), (2.0, 0.4), (3.01, 0.25), (4.2, 0.12)])
    x[:int(0.002 * TX)] *= np.linspace(0, 1, int(0.002 * TX))
    return reverb(estereo(x / (np.abs(x).max() + 1e-9), pan), 1.8, 0.35)


def brilho(d=1.4):
    out = np.zeros((int(d * TX), 2))
    for k, n in enumerate([84, 88, 91, 96, 100]):
        s = sino(nota(n), d - k * 0.07, pan=-0.6 + 0.3 * k) * (0.7 - 0.08 * k)
        i = int(k * 0.07 * TX)
        out[i:i + len(s)] += s[:len(out) - i]
    return out


def apito(d=1.6, f0=380, f1=1100):
    t = tempo(d)
    p = t / d
    f = f0 * (f1 / f0) ** (p ** 0.8) * (1 + 0.02 * np.sin(2 * np.pi * 7 * t))
    x = np.sin(2 * np.pi * np.cumsum(f) / TX) * np.sin(np.pi * p) ** 0.5
    return estereo(x * 0.8, np.linspace(0, 0.6, len(t)))


def boing(d=0.6, f=220):
    t = tempo(d)
    fr = f * (1 + 0.35 * np.sin(2 * np.pi * 18 * t) * np.exp(-t * 5))
    x = np.sin(2 * np.pi * np.cumsum(fr) / TX) * np.exp(-t * 5)
    return estereo(x)


def pop(d=0.18):
    t = tempo(d)
    f = 300 + 900 * t / d
    x = np.sin(2 * np.pi * np.cumsum(f) / TX) * np.exp(-t * 25)
    return estereo(x)


def bipes(d=1.6):
    out = np.zeros(int(d * TX))
    t = tempo(d)
    estatica = filtro(ruido(d), 'band', [1500, 4500]) * 0.25 * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * t))
    estalo = (rng.random(len(t)) > 0.9993) * rng.standard_normal(len(t)) * 2
    out += estatica + filtro(estalo, 'high', 1000)
    for ini in [0.05, 0.22, 0.9]:
        i, n = int(ini * TX), int(0.09 * TX)
        out[i:i + n] += 0.6 * np.sin(2 * np.pi * 1250 * tempo(0.09))
    out *= np.minimum(1, np.minimum(t / 0.05, (d - t) / 0.2))
    return estereo(out / (np.abs(out).max() + 1e-9), 0.2)


def telemetria(d=2.0):
    out = np.zeros(int(d * TX))
    for k in range(int(d / 0.18)):
        if rng.random() < 0.6:
            i, n = int(k * 0.18 * TX), int(0.05 * TX)
            out[i:i + n] += np.sin(2 * np.pi * rng.choice([880, 1320, 1760]) * tempo(0.05)) * np.exp(-tempo(0.05) * 30)
    return estereo(out * 0.6, 0.3)


def blips(d=0.5):
    out = np.zeros(int(d * TX))
    for k in range(5):
        i, n = int(k * 0.07 * TX), int(0.04 * TX)
        out[i:i + n] += np.sin(2 * np.pi * (1500 + 300 * k) * tempo(0.04)) * np.exp(-tempo(0.04) * 40)
    return estereo(out * 0.7)


def cometa(d=1.5):
    w = whoosh(d, 600, 6000, -0.6, 0.6)
    t = tempo(d)
    brilhos = sum(np.sin(2 * np.pi * f * t) for f in [2637, 3136, 3951]) * np.sin(np.pi * t / d) ** 2 * 0.15
    return reverb(w * 0.7 + estereo(brilhos), 1.5, 0.3)


def coracao(d=2.0, bpm=90):
    out = np.zeros((int(d * TX), 2))
    batida = boom(0.35, 80, 40) * 0.9
    per = 60 / bpm
    k = 0
    while k * per < d:
        for dt, a in [(0, 1.0), (0.18, 0.7)]:
            i = int((k * per + dt) * TX)
            if i < len(out):
                s = batida * a * min(1, 0.5 + k * 0.15)
                out[i:i + len(s)] += s[:len(out) - i]
        k += 1
    return out


def clunk(d=0.4):
    t = tempo(d)
    x = np.sin(2 * np.pi * 160 * t) * np.exp(-t * 18) + filtro(ruido(d), 'band', [300, 1500]) * np.exp(-t * 30)
    return reverb(estereo(x / (np.abs(x).max() + 1e-9)), 0.8, 0.25)


EFEITOS = {
    'whoosh': lambda e: whoosh(e.get('d', 1.0)),
    'whoosh_grave': lambda e: whoosh(e.get('d', 2.2), 120, 1500, -0.3, 0.3, grave=True),
    'corte': lambda e: whoosh(0.5, 800, 5000, 0.5, -0.5) * 0.6,
    'riser': lambda e: riser(e.get('d', 2.0)),
    'ronco': lambda e: ronco(e.get('d', 3.0)),
    'boom': lambda e: boom(),
    'impacto': lambda e: boom(3.0, 90, 26) + prato(3.0) * 0.5,
    'clac': lambda e: clac(),
    'sino': lambda e: sino(e.get('f', 1760)),
    'brilho': lambda e: brilho(e.get('d', 1.4)),
    'apito': lambda e: apito(e.get('d', 1.6)),
    'boing': lambda e: boing(),
    'pop': lambda e: pop(),
    'bipes': lambda e: bipes(e.get('d', 1.6)),
    'telemetria': lambda e: telemetria(e.get('d', 2.0)),
    'blips': lambda e: blips(),
    'cometa': lambda e: cometa(e.get('d', 1.5)),
    'coracao': lambda e: coracao(e.get('d', 2.0)),
    'clunk': lambda e: clunk(),
}


# ---------------------------------------------------------------- música
def pad(acorde, d, corte=900, det=0.006, vol=1.0):
    t = tempo(d)
    out = np.zeros((len(t), 2))
    for n in acorde:
        f = nota(n)
        for k, lado in enumerate([(1 - det), (1 + det)]):
            out[:, k] += sawtooth(2 * np.pi * f * lado * t + rng.uniform(0, 6)) + 0.5 * sawtooth(2 * np.pi * f * (2 - lado) * t)
    out = filtro(out, 'low', corte, 2)
    a = min(1.2, d / 3)
    e = np.minimum(1, np.minimum(t / a, (d - t) / a))
    return out * e[:, None] * vol / len(acorde)


def arpejo(acordes, d, bpm=100, oit=12, vol=0.5):
    out = np.zeros((int(d * TX), 2))
    passo = 60 / bpm / 2
    k = 0
    while k * passo < d:
        ac = acordes[int(k * passo / d * len(acordes)) % len(acordes)]
        n = ac[k % len(ac)] + oit
        s = sino(nota(n), 0.9, pan=0.5 * np.sin(k)) * vol
        i = int(k * passo * TX)
        out[i:i + len(s)] += s[:len(out) - i]
        k += 1
    return out


def tiques(d, bpm=110, vol=0.25):
    out = np.zeros((int(d * TX), 2))
    passo = 60 / bpm / 4
    tique = filtro(ruido(0.04), 'high', 7000) * np.exp(-tempo(0.04) * 120)
    for k in range(int(d / passo)):
        i = int(k * passo * TX)
        a = vol * (1.0 if k % 4 == 0 else 0.45)
        out[i:i + len(tique), :] += estereo(tique * a, 0.3 if k % 2 else -0.3)[:len(out) - i]
    return out


def baixo(nota_midi, d, bpm=110, vol=0.6):
    out = np.zeros(int(d * TX))
    passo = 60 / bpm
    t1 = tempo(passo)
    s = np.sin(2 * np.pi * nota(nota_midi) * t1) * np.exp(-t1 * 4)
    for k in range(int(d / passo) + 1):
        i = int(k * passo * TX)
        out[i:i + len(s)] += s[:len(out) - i]
    return estereo(out * vol)


def parte(nome, d):
    x = _parte(nome, d)
    n = int(d * TX)
    return x[:n] if len(x) >= n else np.concatenate([x, np.zeros((n - len(x), 2))])


def _parte(nome, d):
    # ré menor: Dm, Bb, F, C; no final abre para o maior
    if nome == 'intro':
        x = pad([38, 50, 57, 64], d, 700, vol=1.0) + estereo(np.sin(2 * np.pi * nota(26) * tempo(d)) * 0.5)
        return reverb(x, 3, 0.45)
    if nome == 'dentro':
        meio = d / 2
        x = np.concatenate([pad([46, 53, 57, 62], meio, 1100), pad([41, 53, 57, 60], d - meio, 1100)])
        a = arpejo([[62, 65, 69, 72], [60, 65, 69, 72]], d, 100, 12, 0.22)
        k = min(len(x), len(a)); x = x[:k] + a[:k]
        x = x  # noqa([[62, 65, 69, 72], [60, 65, 69, 72]], d, 100, 12, 0.22)
        return reverb(x, 2.5, 0.35)
    if nome == 'pulso':
        x = pad([38, 50, 53, 57], d, 900, vol=0.8) + tiques(d) + baixo(26, d)
        return reverb(x, 2, 0.25)
    if nome == 'tensao':
        x = pad([37, 49, 52, 56], d, 600, vol=0.9) + riser(d) * 0.35
        return reverb(x, 2.5, 0.35)
    if nome == 'silencio':
        return np.zeros((int(d * TX), 2))
    if nome == 'final':
        q = d / 4
        x = np.concatenate([pad(a, q if k < 3 else d - 3 * q, 1500, vol=1.0) for k, a in enumerate([[46, 58, 62, 65], [41, 57, 60, 65], [48, 55, 60, 64], [38, 54, 57, 62]])])
        a = arpejo([[70, 74, 77], [69, 72, 77], [67, 72, 76], [66, 69, 74]], d, 120, 12, 0.2)
        k = min(len(x), len(a)); x = x[:k] + a[:k]
        t = np.arange(k) / TX
        x *= np.minimum(1, (d - t) / 1.5)[:, None]
        return reverb(x, 3.5, 0.45)
    return np.zeros((int(d * TX), 2))


def main():
    pedido = json.load(open(sys.argv[1]))
    dur = pedido['dur']
    n = int(dur * TX) + TX
    musica = np.zeros((n, 2))
    partes = sorted(pedido.get('musica', []), key=lambda p: p['t'])
    x_fade = int(0.6 * TX)
    for k, p in enumerate(partes):
        ini = p['t']
        fim = partes[k + 1]['t'] if k + 1 < len(partes) else dur
        d = max(0.2, fim - ini) + 0.6
        s = parte(p['parte'], d)
        i = int(ini * TX)
        e = np.ones(len(s))
        e[-x_fade:] = np.linspace(1, 0, x_fade)
        s = s * e[:, None]
        musica[i:i + len(s)] += s[:n - i]
    efeitos = np.zeros((n, 2))
    for e in pedido.get('efeitos', []):
        s = EFEITOS[e['tipo']](e) * e.get('vol', 1.0)
        i = int(max(0, e['t']) * TX)
        efeitos[i:i + len(s)] += s[:n - i]
    for nome, x, alvo in [(sys.argv[2], musica, 0.5), (sys.argv[3], efeitos, 0.7)]:
        pico = np.abs(x).max()
        if pico > 0:
            x = x / pico * alvo
        wavfile.write(nome, TX, (x[:int(dur * TX)] * 32767).astype(np.int16))


if __name__ == '__main__':
    main()
