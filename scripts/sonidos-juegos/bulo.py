"""Música y sonidos de «A la caza del bulo» (public/juegos/a-la-caza-del-bulo/sonidos/), con instrumentos y grabaciones de verdad (CC0).
Uso: python3 scripts/sonidos-juegos/bulo.py <carpeta>     la misma carpeta de muestras que sonidos.py. El origen, en CREDITOS.md."""
import glob, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
M = sys.argv[1]; AQUI = os.path.dirname(os.path.abspath(__file__)); R = 44100
D = os.path.join(AQUI, '../../public/juegos/a-la-caza-del-bulo/sonidos'); os.makedirs(D, exist_ok=True)
sys.path[:0] = [os.path.join(AQUI, '../voces-cuentos'), AQUI]
from musica import nota, piano, chelo, lee as crudo, N, pon
import sonidos as so
so.D = D
def busca(p): return sorted(glob.glob(f'{M}/**/{p}', recursive=True))
def familia(pat, rx, octava):   # instrumento sostenido: (frecuencia, muestra)
    r = []
    for f in busca(pat):
        n, o = re.search(rx, os.path.basename(f)).groups(); r.append((440 * 2 ** ((N[n] - 9) / 12 + int(o) - 4 + octava), crudo(f)))
    return sorted(r, key=lambda x: x[0])
trompa = familia('F Horn/sus/*_v3_1.wav', r'sus_([A-G]#?)(\d)', 1)
tuba = familia('Tuba/sus/*_v2_rr1_Mid.wav', r'sus_([A-G]#?)(\d)', 1)
violin = familia('Violin Section/susVib/*.wav', r'_([A-G]#?)(\d)', 1) or trompa
f = lambda m: 440 * 2 ** ((m - 69) / 12)
bombo = crudo(busca('bdrum_ff_1.wav')[0])[:int(.45 * R)]; bombo2 = crudo(busca('bdrum_fff_1.wav')[0])[:int(.9 * R)]
clave = crudo(busca('wood_click_f_rr1.wav')[0]); palma = so.paq('opengameart/clap-2')[:int(.2 * R)]
caja = so.paq('impact-sounds/impactTin_medium_001')[:int(.12 * R)]; caja = caja * np.exp(-np.arange(len(caja)) / R * 30)
norm = lambda a: a / abs(a).max()
bombo, bombo2, clave, palma, caja = map(norm, (bombo, bombo2, clave, palma, caja))
BPM = 152; NEG = 60 / BPM; COR = NEG / 2
def pista(modo, tonica, melodia, nombre):
    """32 compases en bucle. `modo`: acordes (grado en semitonos, menor?) por compás de ocho; `melodia`: (compás, corchea, semitonos, duración en corcheas)."""
    L = 32 * 8 * COR; p = np.zeros(int(L * R)); g = np.random.default_rng(5); hum = lambda: g.uniform(0, .006)
    for c in range(32):
        raiz, menor = modo[c % 8]; b = tonica + raiz; t3 = b + (3 if menor else 4); parte = c // 8; t0 = c * 8 * COR
        # Violonchelos en corcheas: el motor de la persecución.
        for i, n in enumerate([b, b, b + 12, b, t3 + 12 if parte % 2 else b, b, b + 12, b + 7]):
            pon(p, nota(chelo, f(n), .16, .14), t0 + i * COR + hum(), .5 + .18 * (i % 4 == 0))
        for t, d in ((0, 2.6), (3, 2.6), (6, 1.7)): pon(p, nota(tuba, f(b - 12), d * COR, .1), t0 + t * COR + hum(), .34)
        # Percusión: entra poco a poco y descansa al final de cada vuelta de ocho.
        for i in (0, 3, 4, 6) if parte else (0, 4): pon(p, bombo, t0 + i * COR, .75 if i % 4 == 0 else .4)
        for i in (2, 6): pon(p, palma, t0 + i * COR, .34); pon(p, caja, t0 + i * COR, .16)
        for i in range(8): pon(p, clave, t0 + i * COR + hum(), (.1, .03, .07, .05)[i % 4] * (1.3 if parte > 1 else 1))
        if c % 8 == 0: pon(p, bombo2, t0, .9)
        if c % 8 == 7:
            for i in range(4): pon(p, palma, t0 + (6 + i / 2) * COR, .2 + .06 * i)
        # Piano a contratiempo.
        if parte in (1, 3):
            for i in (1, 3, 5, 7):
                for n in (b + 24, t3 + 24, b + 31): pon(p, nota(piano, f(n), .1, .12), t0 + i * COR + hum(), .13)
    for vuelta in range(4):
        for c, i, n, d in melodia:
            t = (vuelta * 8 + c) * 8 * COR + i * COR; m = tonica + 24 + n
            if vuelta == 0: pon(p, nota(piano, f(m + 12), .25, .5), t, .42)
            if vuelta == 1: pon(p, nota(trompa, f(m), d * COR * .85, .12), t, .5)
            if vuelta == 2 and c % 2 == 0: pon(p, nota(chelo, f(m), .2, .2), t, .6); pon(p, nota(piano, f(m + 12), .2, .4), t, .3)
            if vuelta == 3: pon(p, nota(trompa, f(m), d * COR * .85, .12), t, .46); pon(p, nota(violin, f(m + 12), d * COR * .9, .15), t, .26)
    p = np.tanh(p / np.percentile(abs(p), 99.7) * .9)
    q = np.concatenate([p[-int(.1 * R):], p, p[:int(.1 * R)]])   # un poco de más por cada lado: el bucle exacto se marca en el juego
    with tempfile.NamedTemporaryFile(suffix='.wav') as w:
        sf.write(w.name, q * .8, R); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w.name, '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '80k', '-map_metadata', '-1', f'{D}/{nombre}.mp3'], check=True)
    print(nombre, round(L, 3), 's')
# Tejados: menor y con prisa. Puerto: mayor y saltarina. Noche: menor y misteriosa.
i, VI, III, VII, iv, V = (0, 1), (-4, 0), (3, 0), (-2, 0), (5, 1), (7, 0)
pista([i, i, VI, VII, i, i, iv, V], 38, [(0,0,0,2),(0,2,3,1),(0,3,7,3),(0,6,5,1),(0,7,3,1),(1,0,2,3),(1,3,3,1),(1,4,0,4),(2,0,-4,2),(2,2,0,1),(2,3,3,3),(2,6,2,2),(3,0,5,3),(3,3,3,1),(3,4,2,4),
  (4,0,7,2),(4,2,7,1),(4,3,12,3),(4,6,10,1),(4,7,7,1),(5,0,8,3),(5,3,7,1),(5,4,3,4),(6,0,5,2),(6,2,8,1),(6,3,12,3),(6,6,10,2),(7,0,11,3),(7,3,7,1),(7,4,11,4)], 'tejados')
pista([(0,0),(0,0),(5,0),(7,0),(-3,1),(5,0),(2,1),(7,0)], 36, [(0,0,7,1),(0,1,7,1),(0,2,4,1),(0,3,7,2),(0,5,9,1),(0,6,7,2),(1,0,4,3),(1,3,2,1),(1,4,0,4),(2,0,5,1),(2,1,5,1),(2,2,9,1),(2,3,12,2),(2,5,9,1),(2,6,5,2),(3,0,7,3),(3,3,11,1),(3,4,14,4),
  (4,0,12,1),(4,1,12,1),(4,2,9,1),(4,3,12,2),(4,5,16,1),(4,6,12,2),(5,0,9,3),(5,3,5,1),(5,4,9,4),(6,0,5,1),(6,1,9,1),(6,2,14,1),(6,3,12,2),(6,5,9,1),(6,6,5,2),(7,0,7,2),(7,2,9,2),(7,4,11,4)], 'puerto')
pista([i, VI, i, V, i, III, iv, V], 40, [(0,0,0,3),(0,3,7,3),(0,6,6,2),(1,0,3,3),(1,3,-4,1),(1,4,0,4),(2,0,0,3),(2,3,7,3),(2,6,8,2),(3,0,7,3),(3,3,2,1),(3,4,-1,4),(4,0,12,3),(4,3,7,3),(4,6,6,2),(5,0,7,3),(5,3,3,1),(5,4,10,4),(6,0,8,3),(6,3,5,3),(6,6,3,2),(7,0,2,3),(7,3,6,1),(7,4,7,4)], 'noche')
g, P = so.guarda, so.paq
g('salto', P('opengameart/whoosh-4'), .12, .5); g('cambia', P('opengameart/whoosh-4'), .08, .3); g('agacha', P('rpg-audio/cloth2'), .13, .4)
g('cae', P('impact-sounds/impactPlank_medium_002'), .13, .3); g('golpe', so.mezcla((P('impact-sounds/impactWood_heavy_001'), 0, 1), (P('opengameart/spring-2'), .08, .5)), .24, .9)
g('eco', so.mezcla((P('opengameart/pop-3'), 0, 1), (P('opengameart/squish-3'), .03, .6)), .22, .6); g('rugido', P('opengameart/roar-3'), .24, 1.6, 0, .5); g('gruñido'.replace('ñ', 'n'), P('opengameart/roar-1'), .15, 1, 0, .4)
g('turbo', so.mezcla((P('opengameart/whoosh-1'), 0, 1), (P('opengameart/steam_whistle-1'), .02, .12)), .22, 1.1, 0, .4); g('muelle', P('opengameart/spring-3'), .16, .6)
g('letrero', so.mezcla((P('opengameart/whoosh-5'), 0, .6), (P('impact-sounds/impactBell_heavy_002'), .1, .5)), .16, 1.2, 0, .5); g('aplauso', P('opengameart/applause-1'), .16, 3, .05, 1.2)
g('vaca', P('opengameart/cow-1'), .2, 1.8, 0, .3); 
b = P('opengameart/breath-3'); lento = np.interp(np.arange(0, len(b) - 1, .62), np.arange(len(b)), b); g('ronquido', lento, .2, 3.6, .1, .6)
g('agua', P('opengameart/pour-1'), .15, 1.6, .05, .5); g('explota', so.mezcla((P('opengameart/pop-1'), 0, 1), (P('opengameart/magic-3'), .05, .5), (P('opengameart/bubbles-2'), .1, .4)), .26, 1.6, 0, .6)
