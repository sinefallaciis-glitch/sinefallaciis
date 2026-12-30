# «Porquesí»: cómo está hecho y cómo ampliarlo

El juego grande de la web (Miguel, 29-12-2026). Aventura 2D con duelos: las falacias son bichos con nombre, definición y duelo; los sesgos, retos en los que la trampa
te la haces tú. Desde 12 años y adultos. **Se mejora un poco en cada revisión, igual que la web.**

- `datos.js`: lo que se aprende. `FAL` y `SES` (definición, cómo pillarla, cómo contestar, ejemplo real, ficha), `ARG` (argumentos), `JEFES`, `ESPEJO` y `PREG`.
- `mundo.js`: mapas, habitantes y guiones. `duelo.js`: los duelos. `retos.js`: anclaje, confirmación, coste hundido y el juicio. `pixel.js`: todo el arte, por código. `motor.js`: lo demás.

## Añadir
- **Un argumento**: a `ARG`, con `t` (trozos), `k` (dónde está la trampa), `p` (qué contesta a «¿Cómo lo sabes?»), `r` (buena, [trampa, cuál], floja) y `e`. Sin trampa: `f:null` y `z` (zona). Al final de los suyos: las partidas guardan su número de orden (`usados`).
- **Una falacia**: `FAL`, cinco argumentos o más, su bicho en `pixel.js` (`B`) y alguien que la lleve encima en `mundo.js` (`bicho` y `duelo.pool`).
- **Una zona**: otro bloque de `mundo.js`, su paleta en `PAL`, `FON` y `COL`, y una salida. Comprobar que se llega a todo.

## Reglas
- Una falacia no se nombra hasta que se ha visto en acción. Se vence al bicho, nunca a la persona.
- Siempre tiene que haber argumentos buenos: dar la razón a quien la tiene es parte del juego.
- Sin prisas ni reflejos. Sin política de partidos.
- Si cambia la partida (`nueva()`), rellenar lo que falte o subir `V` en `motor.js`.
