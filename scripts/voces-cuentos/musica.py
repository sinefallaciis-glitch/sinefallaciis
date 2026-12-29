"""Toca la música de fondo de los cuentos animados con instrumentos grabados de verdad (piano de pared y violonchelos de VSCO-2-CE, CC0).
Uso: python3 scripts/voces-cuentos/musica.py <carpeta-con-las-muestras-wav> [cuento]     La melodía y el bajo salen de `mel` y `baj` de cada cuento."""
import glob, json, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
R, PASO = 44100, .3
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/cuentos-animados')
def lee(f):
    a, r = sf.read(f, dtype='float32'); a = a.mean(1) if a.ndim > 1 else a
    a = np.interp(np.arange(0, len(a), r / R), np.arange(len(a)), a) if r != R else a
    return a[max(0, np.argmax(abs(a) > .02 * abs(a).max()) - 80):]
def tono(a):
    x = a[4000:4000 + 16384]; z = np.fft.irfft(abs(np.fft.rfft(x * np.hanning(len(x)), 65536)) ** 2)[:3000]
    lo = 12; lo += np.argmax(z[lo:] < 0); p = lo + np.argmax(z[lo:]); c = np.flatnonzero(z[lo:p + 1] > .93 * z[p]) + lo
    p = c[0] + np.argmax(z[c[0]:c[0] + 6]) if len(c) else p
    d = (z[p + 1] - z[p - 1]) / (2 * (2 * z[p] - z[p - 1] - z[p + 1]) + 1e-9); return R / (p + d)
M = sys.argv[1]
# Las muestras del piano van de tercera mayor en tercera mayor desde el la más grave (27,5 Hz).
piano = sorted(((27.5 * 2 ** (int(f[-7:-4]) / 6), lee(f)) for f in glob.glob(M + '/**/Upright Piano/*.wav', recursive=True)), key=lambda x: x[0])
N = {n: i for i, n in enumerate('C C# D D# E F F# G G# A A# B'.split())}
def hz(f): n, o = re.search(r'spic_([A-G]#?)(\d)', f).groups(); return 440 * 2 ** ((N[n] - 9) / 12 + int(o) - 3)   # estas muestras se numeran una octava por debajo
chelo = sorted(((hz(f), lee(f)) for f in glob.glob(M + '/**/spic/*_v1_RR1.wav', recursive=True)), key=lambda x: x[0])
def nota(inst, f, dur, cola):
    f0, a = min(inst, key=lambda x: abs(np.log2(x[0] / f))); k = f / f0
    x = np.interp(np.arange(0, min(len(a) - 1, (dur + cola) * R * k), k), np.arange(len(a)), a); n = len(x); e = np.ones(n)
    c = min(n, int(cola * R)); e[n - c:] = np.cos(np.linspace(0, np.pi / 2, c)) ** 2
    return x * e / (abs(a).max() + 1e-9)
def pon(p, x, t, v):
    i = int(t * R); idx = (i + np.arange(len(x))) % len(p); np.add.at(p, idx, x * v)   # da la vuelta: el bucle no se nota
def guarda(p, nombre, ganancia, kb='64k'):
    with tempfile.NamedTemporaryFile(suffix='.wav') as f:
        sf.write(f.name, p / abs(p).max() * ganancia, R); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f.name, '-ac', '1', '-c:a', 'libmp3lame', '-b:a', kb, '-map_metadata', '-1', nombre], check=True)
if __name__ == '__main__':
    print('piano', [round(x[0]) for x in piano]); print('chelo', [round(x[0]) for x in chelo])
    for h in glob.glob(BASE + f"/{sys.argv[2] if len(sys.argv) > 2 else '*'}/cuento.html"):
        s = open(h).read(); m = re.search(r'mel:(\[[^\]]*\]),baj:(\[[^\]]*\])', s); mel, baj = json.loads(m[1]), json.loads(m[2]); L = len(mel)
        p = np.zeros(int(2 * L * PASO * R)); g = np.random.default_rng(3)
        for v in (0, 1):
            for i, f in enumerate(mel):
                if f: pon(p, nota(piano, f * 2 if v == 0 or i % 8 < 4 else f, .5, .7), (v * L + i) * PASO + g.uniform(0, .012), .5 + .12 * (i % 4 == 0) + g.uniform(-.05, .05))
                if v and f and i % 8 == 0: pon(p, nota(piano, f, .6, .8), (L + i) * PASO, .3)
            for i in range(L // 4): pon(p, nota(chelo, baj[i % len(baj)], .35, .25), (v * L + 4 * i) * PASO, .42); pon(p, nota(chelo, baj[i % len(baj)] * 1.5, .3, .2), (v * L + 4 * i + 2) * PASO, .2)
        # Un segundo y medio de más, para que el bucle caiga siempre dentro del archivo.
        guarda(np.concatenate([p, p[:int(1.5 * R)]]), os.path.join(os.path.dirname(h), 'musica.mp3'), .7)
        print(os.path.basename(os.path.dirname(h)), round(len(p) / R, 2), 's')
    if len(sys.argv) > 2: sys.exit()
    d = BASE + '/sonidos/'; os.makedirs(d, exist_ok=True)
    guarda(nota(piano, 523.25, .5, .8), d + 'nota.mp3', .8)
    q = np.zeros(int(2.6 * R))
    for i, f in enumerate([523.25, 659.25, 783.99, 1046.5]):
        x = nota(piano, f, .5 + .5 * (i == 3), .9); j = int(i * .13 * R); x = x[:len(q) - j]; q[j:j + len(x)] += x
    guarda(q, d + 'gana.mp3', .8)
