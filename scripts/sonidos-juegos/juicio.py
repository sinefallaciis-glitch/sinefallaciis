"""Música y sonidos de «El juicio del dragón» (public/juegos/el-juicio-del-dragon/sonidos/), con instrumentos y grabaciones de verdad (CC0).
Uso: python3 scripts/sonidos-juegos/juicio.py <carpeta>     la misma carpeta de muestras que sonidos.py. El origen, en CREDITOS.md."""
import glob, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
M = sys.argv[1]; AQUI = os.path.dirname(os.path.abspath(__file__)); R = 44100
D = os.path.join(AQUI, '../../public/juegos/el-juicio-del-dragon/sonidos'); os.makedirs(D, exist_ok=True)
sys.path[:0] = [os.path.join(AQUI, '../voces-cuentos'), AQUI]
from musica import nota, piano, chelo, lee as crudo, pon
import sonidos as so
so.D = D; P, g = so.paq, so.guarda
f = lambda m: 440 * 2 ** ((m - 69) / 12)
clave = crudo(glob.glob(f'{M}/**/wood_click_pp_rr1.wav', recursive=True)[0]); clave = clave / abs(clave).max()
# De puntillas: violonchelos cortos que caminan y un piano que pregunta y contesta. 16 compases en bucle, a 104.
NEG = 60 / 104; COR = NEG / 2; L = 16 * 4 * NEG; p = np.zeros(int(L * R)); az = np.random.default_rng(4); hum = lambda: az.uniform(0, .01)
baj = [(45, 52), (45, 52), (50, 57), (52, 47), (45, 52), (53, 48), (50, 52), (45, 52)]
mel = {0: [(0, 0, 69), (0, 1, 72), (0, 2, 76), (0, 5, 75), (0, 6, 76)], 1: [(1, 0, 72), (1, 3, 69)], 2: [(2, 0, 74), (2, 1, 77), (2, 2, 81), (2, 5, 80), (2, 6, 81)], 3: [(3, 0, 76), (3, 3, 71), (3, 6, 68)],
       4: [(4, 0, 69), (4, 1, 72), (4, 2, 76), (4, 5, 75), (4, 6, 76)], 5: [(5, 0, 77), (5, 2, 76), (5, 4, 72)], 6: [(6, 0, 74), (6, 2, 72), (6, 4, 71), (6, 6, 68)], 7: [(7, 0, 69)]}
for v in (0, 1):
    for c in range(8):
        t0 = (v * 8 + c) * 4 * NEG; a, b = baj[c]
        for i, n in enumerate((a, b, a, b)): pon(p, nota(chelo, f(n), .2, .2), t0 + i * NEG + hum(), .5 if i % 2 == 0 else .34)
        for i in (1, 3): pon(p, nota(chelo, f(b + 12), .1, .1), t0 + i * NEG + COR + hum(), .16)
        for i in range(8): pon(p, clave, t0 + i * COR + hum(), (.08, .02, .05, .02)[i % 4])
        for _, i, n in mel[c]: pon(p, nota(piano, f(n + (12 if v and c < 4 else 0)), .22, .5), t0 + i * COR + hum(), .4 + .06 * (i == 0))
p = np.concatenate([p[-int(.1 * R):], p, p[:int(.1 * R)]])
with tempfile.NamedTemporaryFile(suffix='.wav') as w:
    sf.write(w.name, p / abs(p).max() * .7, R); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w.name, '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '64k', '-map_metadata', '-1', f'{D}/musica.mp3'], check=True)
print('musica', L)
m = P('impact-sounds/impactWood_heavy_002'); g('mazo', so.mezcla((m, 0, 1), (m, .26, .8)), .24, .9)
g('protesto', so.mezcla((P('opengameart/whoosh-4'), 0, .5), (P('impact-sounds/impactPunch_heavy_001'), .12, 1)), .24, .7); g('sello', P('impact-sounds/impactPlank_medium_002'), .22, .4)
g('murmullo', P('opengameart/crowd-1'), .12, 2.4, .3, 1); g('aplauso', P('opengameart/applause-1'), .16, 3, .05, 1.2); g('puerta', P('rpg-audio/doorOpen_1'), .16, 1, 0, .3); g('fuego', P('opengameart/breath-3'), .12, 1.2, .05, .4)
