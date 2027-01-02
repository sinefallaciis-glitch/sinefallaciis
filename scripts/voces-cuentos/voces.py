"""Graba las frases de los cuentos animados con una voz neuronal (Supertonic 3) y las deja en public/cuentos-animados/<cuento>/voz/.
Uso: python3 scripts/voces-cuentos/voces.py frases.json <carpeta-del-modelo> [<carpeta-de-whisper>]     (ver LEEME.md)
Solo graba las frases nuevas. De cada una hace varias tomas y, con Whisper, se queda la que mejor se entiende."""
import difflib, hashlib, json, os, re, subprocess, sys, tempfile, unicodedata
import numpy as np, sherpa_onnx as so, soundfile as sf

# (voz del modelo, tono, velocidad). Voces 0-4, de mujer; 5-9, de hombre. El tono sube para los animales pequeños.
NARRA = (1, 1.0, .98)
VOCES = {
 'el-gallo-ramon-y-el-sol': {'ramon': (5, 1.1, 1.05), 'pita': (3, 1.32, .98), 'rosa': (2, .92, .95), 'fina': (0, 1.12, .95)},
 'la-morsa-que-nunca-vino': {'quique': (5, 1.2, 1.05), 'greta': (4, 1.24, 1.05), 'fina': (0, 1.06, 1), 'paco': (9, 1.08, 1), 'estela': (3, 1.34, 1)},
 'el-misterio-de-las-galletas': {'hormiga': (3, 1.34, 1), 'cabra': (4, 1.0, .98), 'gallina': (0, 1.1, 1), 'tortuga': (2, .95, .93), 'pato': (6, 1.16, 1),
  'zorro': (5, 1.14, 1.03), 'oso': (2, .92, .95), 'conejo': (8, 1.24, 1.03), 'tejon': (4, 1.12, 1), 'gato': (9, 1.06, .97), 'raton': (7, 1.34, 1.05), 'erizo': (6, 1.05, 1), 'perro': (0, 1.24, 1.03)},
 'la-encuesta-del-brocoli': {'bruno': (5, 1.2, 1.03), 'mama': (4, .98, .97), 'nita': (2, 1.02, .93), 'tico': (8, 1.28, 1.04), 'tana': (3, 1.32, 1), 'pepin': (6, 1.26, 1.04), 'lula': (0, 1.04, 1), 'quico': (7, 1.34, 1.03), 'paca': (0, 1.34, 1.02), 'lolo': (9, 1.26, 1)},
 'el-canguro-simon-y-los-panuelos': {'simon': (5, 1.22, 1.05), 'rocio': (3, 1.24, 1.02), 'mateo': (8, 1.32, 1.04), 'alba': (4, 1.0, .97), 'lina': (0, 1.2, 1)},
 'el-bocadillo-de-la-osa-olga': {'olga': (2, .92, .97), 'conejo': (8, 1.24, 1.03), 'ardilla': (3, 1.34, 1.04), 'jabali': (9, .97, .99), 'leo': (5, 1.14, 1.02), 'mia': (4, 1.3, .97), 'gaviota': (0, 1.2, 1.03)},
 'las-piedras-del-mapache-toni': {'toni': (5, 1.18, 1.04), 'clara': (3, 1.2, 1.0), 'pipo': (8, 1.34, 1.05), 'tula': (2, .95, .94)},
 'el-armadillo-rufo-y-la-torre-de-bloques': {'rufo': (6, 1.2, 1.04), 'matilde': (4, 1.12, 1.0), 'dora': (3, 1.36, 1.03)},
 'el-koala-nico-y-los-rotuladores': {'nico': (8, 1.16, 1.03), 'celia': (3, 1.26, 1.02)},
 'el-puercoespin-fermin-y-la-ventana': {'fermin': (5, 1.22, 1.05), 'lola': (0, 1.14, 1.0), 'brigida': (4, .98, .97), 'elena': (3, 1.36, 1.0)},
 'el-hipopotamo-hugo-y-el-paso-de-cebra': {'hugo': (6, 1.04, 1.02), 'zoe': (3, 1.22, 1.0), 'leo': (8, 1.34, 1.04)},
 'el-conejo-lalo-y-la-caja-del-abuelo': {'lalo': (8, 1.24, 1.04), 'abuelo': (9, .96, .95)},
 'los-dos-tarros-de-la-rana-rita': {'gus': (8, .95, .98), 'rita': (2, 1.2, 1), 'dani': (0, 1.3, 1.02), 'lia': (3, 1.32, 1.02), 'coco': (5, 1.1, 1), 'abuela': (4, .96, .95), 'leo': (4, 1.36, 1.05)},
}
# Lo que hay que escribir de otra manera para que suene bien.
DECIR = [('¡Fffff!', '¡Fuuu!'), ('¡puf!', '¡Puf!'), ('¡ñam!', '¡Ñam!'), ('«', ''), ('»', ''), ('Mmm… ', '')]
AQUI = os.path.dirname(os.path.abspath(__file__)); BASE = os.path.join(AQUI, '../../public/cuentos-animados')

frases, modelo = json.load(open(sys.argv[1])), sys.argv[2]
c = [os.path.join(modelo, x) for x in ('duration_predictor.onnx', 'text_encoder.onnx', 'vector_estimator.onnx', 'vocoder.onnx', 'tts.json', 'unicode_indexer.bin', 'voice.bin')]
tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(*c), num_threads=2)))
oido = None
if len(sys.argv) > 3:
    from faster_whisper import WhisperModel
    oido = WhisperModel(sys.argv[3], device='cpu', compute_type='int8')

def toma(t, sid, vel, pasos):
    g = so.GenerationConfig(); g.sid, g.speed, g.num_steps, g.extra = sid, vel, pasos, {'lang': 'es'}
    a = tts.generate(t, g); return np.array(a.samples, dtype='float32'), a.sample_rate
NUM = dict(zip('0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20'.split(), 'cero una dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve veinte'.split()))
def llano(t):
    t = ''.join(x for x in unicodedata.normalize('NFD', t.lower()) if not unicodedata.combining(x))
    return ' '.join(NUM.get(p, p) for p in re.findall(r'\w+', t))
def parecido(a, r, t):
    b = np.convolve(a, np.ones(3) / 3, 'same'); b = np.interp(np.arange(0, len(b), r / 16000), np.arange(len(b)), b).astype('float32')
    s, _ = oido.transcribe(b, language='es', beam_size=3, condition_on_previous_text=False); o = ' '.join(x.text for x in s)
    return difflib.SequenceMatcher(None, llano(t).replace(' ', ''), llano(o).replace(' ', '')).ratio(), o.strip()

flojas = []
for cuento, lista in frases.items():
    d = os.path.join(BASE, cuento) if os.path.isdir(os.path.join(BASE, cuento)) else os.path.join(BASE, '../juegos', cuento); d = os.path.join(d, 'voz'); os.makedirs(d, exist_ok=True); indice = {}
    for k in lista:
        q, t = k.split('|', 1)
        if 'ki-ri' in t.lower(): continue   # el canto del gallo es un sonido propio, no una voz
        sid, tono, vel = VOCES[cuento][q] if q else NARRA
        dice = t
        for a, b in DECIR: dice = dice.replace(a, b)
        dice = dice[0].upper() + dice[1:]
        if dice[-1] not in '.!?…': dice += '.'
        nombre = hashlib.sha1(f'{q}|{dice}|{sid}|{tono}|{vel}'.encode()).hexdigest()[:10] + '.mp3'; indice[k] = nombre
        if os.path.exists(os.path.join(d, nombre)): continue
        mejor = None
        for n in range(6 if oido else 1):
            a, r = toma(dice, sid, vel * (1 + (n + 1) // 2 * .04 * (-1) ** n), 16)
            p, o = parecido(a, r, dice) if oido else (1, '')
            if not mejor or p > mejor[0] + .01: mejor = (p, a, r, o)
            if p > .97: break
        p, a, r, o = mejor
        if p < .9: flojas.append((round(p, 2), cuento, q, dice, o))
        with tempfile.NamedTemporaryFile(suffix='.wav') as f:
            sf.write(f.name, a, r)
            corta = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse'
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f.name, '-af', f'{corta},asetrate={int(r * tono)},aresample={r},atempo={1 / tono ** .7:.4f},apad=pad_dur=0.05,loudnorm=I=-17:TP=-2,aresample=32000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '56k', '-map_metadata', '-1', os.path.join(d, nombre)], check=True)
    for f in os.listdir(d):
        if f.endswith('.mp3') and f not in indice.values(): os.remove(os.path.join(d, f))
    open(os.path.join(d, 'voces.js'), 'w').write('// Lo escribe scripts/voces-cuentos/voces.py. Voces generadas por ordenador (Supertonic 3).\nwindow.VOCES=' + json.dumps(indice, ensure_ascii=False, indent=0) + ';\n')
    print(cuento, len(indice), 'frases', flush=True)
print('Para revisar (se entienden peor):'); [print(*x, sep=' | ') for x in sorted(flojas)]
