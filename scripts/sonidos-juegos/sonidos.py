"""Prepara los sonidos de los juegos (public/juegos/sonidos/) a partir de grabaciones CC0.
Uso: python3 scripts/sonidos-juegos/sonidos.py <carpeta>     con `npm pack --ignore-scripts` de game-sound-effects@0.2.5, @minicut/music-samples-1
y -2 descomprimidos dentro. Se quitan los graves que un móvil no
reproduce, y cada sonido se recorta, se iguala de volumen y termina en fundido. El origen está en CREDITOS.md."""
import glob, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
R = 44100; M = sys.argv[1]; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/juegos/sonidos')
os.makedirs(D, exist_ok=True)
def lee(f, corta=True):
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f, '-ac', '1', '-ar', str(R), *(['-af', 'highpass=f=130'] if '/sounds/' in f else []), t.name], check=True); a = sf.read(t.name, dtype='float32')[0]
    return a[max(0, np.argmax(abs(a) > .03 * abs(a).max()) - 60):] if corta else a
def paq(n): return lee(glob.glob(f'{M}/**/public/sounds/{n}.mp3', recursive=True)[0])
def fuerza(a):   # lo fuerte que suena: el trozo de 50 ms más alto
    n = int(.05 * R); a = np.pad(a, (0, max(0, n - len(a)))); return np.sqrt(np.convolve(a ** 2, np.ones(n) / n, 'valid').max())
def guarda(n, a, nivel, dur=None, entra=0, sale=.08):
    a = np.array(a[:int(dur * R)] if dur else a, dtype=float)
    s = min(len(a), int(sale * R)); a[-s:] *= np.cos(np.linspace(0, np.pi / 2, s)) ** 2
    if entra: e = min(len(a), int(entra * R)); a[:e] *= np.linspace(0, 1, e) ** 2
    a *= nivel / fuerza(a); p = abs(a).max(); a = a * .89 / p if p > .89 else a   # sin saturar
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        sf.write(t.name, a, R); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', t.name, '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '64k', '-map_metadata', '-1', f'{D}/{n}.mp3'], check=True)
    print(f'{n:10} {len(a) / R:5.2f} s   fuerza {fuerza(a):.2f}   pico {abs(a).max():.2f}')
def mezcla(*l):   # (sonido, segundo en que entra, volumen)
    p = np.zeros(max(int(t * R) + len(a) for a, t, _ in l))
    for a, t, v in l: i = int(t * R); p[i:i + len(a)] += a / fuerza(a) * v
    return p
if __name__ == '__main__':
    # El Trilero
    guarda('cubilete', paq('impact-sounds/impactWood_light_000'), .2)
    guarda('desliza', paq('casino-audio/card-shove-3'), .11, .4, 0, .15)
    guarda('monedas', paq('rpg-audio/handleCoins'), .16)
    guarda('tic', paq('interface-sounds/tick_001'), .14)
    # Pistas, cámara, agua, papel
    guarda('foto', paq('opengameart/camera-2'), .16)
    guarda('chof', paq('opengameart/squish-2'), .2)
    guarda('splash', paq('opengameart/splash-1'), .2)
    guarda('papel', paq('opengameart/page_turn-1'), .15)
    guarda('lapiz', paq('opengameart/pencil-1'), .14)
    pasos = [paq(f'impact-sounds/footstep_concrete_00{i}') for i in (0, 2, 3)]
    guarda('pasos', mezcla(*[(a, .34 * i, v) for i, (a, v) in enumerate(zip(pasos, (1, .85, .7)))]), .15)
    # Ambientes cortos: entran y se van poco a poco
    guarda('lluvia', paq('opengameart/rain-1'), .1, 5, .4, 2)
    guarda('viento', mezcla((paq('opengameart/wind-4'), 0, 1), (paq('opengameart/leaves-4'), .5, .5), (paq('opengameart/leaves-2'), 2.2, .4)), .12, 4, .4, 1.8)
    guarda('bruma', paq('opengameart/wind-1')[int(1.2 * R):], .13, 2.4, .3, 1.2)
    guarda('pajaros', paq('opengameart/bird-1'), .12, 4, .1, 1)
    guarda('olas', paq('opengameart/ocean_wave-1'), .14, 3.4, .3, 1.4)
    guarda('hoguera', paq('opengameart/campfire-2'), .12, 3.5, .3, 1.8)
    # Instrumentos: el fallo son dos notas graves de violonchelo que bajan; la sirena de niebla, una tuba y un trombón a la vez
    def ins(pat): return lee(sorted(glob.glob(f'{M}/**/{pat}', recursive=True))[0])
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../voces-cuentos')); from musica import nota, piano, chelo
    guarda('fallo', mezcla(*[(nota(i, f, .18, .4), t, v) for t, f in ((0, 261.6), (.19, 207.7)) for i, v in ((chelo, 1), (piano, .5))]), .16, None, 0, .2)
    guarda('sirena', mezcla((ins('Tuba/sus/*_A#0_v2*.wav')[:int(2.6 * R)], 0, 1), (ins('Tenor Trombone/sus/*_F1_*.wav')[:int(2.6 * R)], .03, .6)), .2, 2.6, .12, .7)
