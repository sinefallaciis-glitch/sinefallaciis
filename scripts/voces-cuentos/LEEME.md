# Voces de los cuentos animados

Las frases están grabadas de antemano (no se usa la voz robótica del móvil). Las hace **Supertonic 3** (Supertone), un modelo gratuito que
funciona sin conexión. Licencia del modelo: OpenRAIL-M. Permite usar el audio; obliga, entre otras cosas, a **avisar de que la voz está
generada por ordenador** (lo dice la página de cada cuento: no quitarlo).

Si cambia una frase de un cuento, o hay uno nuevo:

1. En un cuento nuevo, cargar `voz/voces.js` antes que `motor.js`, pasar `voces:window.VOCES` a `Cuento.monta` y añadir sus personajes en `VOCES` (`voces.py`).
2. `node scripts/voces-cuentos/frases.mjs > frases.json` juega todos los cuentos y apunta cada frase (unos 10 minutos).
3. `python3 scripts/voces-cuentos/voces.py frases.json <modelo> <whisper>` graba solo las frases nuevas y borra las que sobran.

Hace falta `pip install sherpa-onnx soundfile faster-whisper` y `ffmpeg`. Los modelos no están en el repositorio (pesan mucho). Con npm (`npm pack --ignore-scripts`):
Supertonic 3 en `@3sln/donki-lle-voice-multi`, `-2` y `-3` (0.1.1; trozos en base64 que se unen según `voice.js`) y Whisper *small*, para comprobar
que se entiende cada frase, en `@tabatajahoda/clapia-whisper-small-p0` a `p3` (1.0.0; unir `model.bin.part0` a `part3`).

**Si algún día se graban voces de verdad**, basta con poner los MP3 en `voz/` y cambiar los nombres en `voces.js`.
