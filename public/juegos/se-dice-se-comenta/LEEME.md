# «Se dice, se comenta»: cómo está hecho y cómo ampliarlo

Es el juego grande de la web (petición de Miguel, 29-12-2026): largo, con historias y escenarios, partida guardada, y **se mejora poco a poco en cada
revisión, igual que la web**. Público: desde 12 años y adultos.

- `arte.js`: personajes (`GENTE`) y escenarios (`E`). `motor.js`: mapa, conversaciones, portada, balance, finales y guardado. `subniveles.js`: los ocho retos.
- `caso1.js`, `caso2.js`, `caso3.js`: un capítulo cada uno. Para añadir otro, copiar uno, sumarlo en `juego.html` y revisar `prox()`, `calcula()` y la foto de `plana()` en `motor.js`.

## Un capítulo
- `horas`: pistas que se pueden seguir (siempre menos que las que hay: elegir es parte del juego). `medio`: tras cuántas sale la decisión `avance`.
- `lugares`: `g` = personas `[quién, x, y, nodo, coste, escala]`; `c` = cosas `[nombre, x%, y%, nodo, coste, condición]`; `si` y `no` cierran un sitio según lo publicado antes.
- `nodos`: `l` textos («quien:» delante si habla alguien), `o` opciones `[texto, nodo]`, `da` apuntes, `sub` subnivel, `ir` lo siguiente, `tool` herramienta,
  `c`/`k` confianza y lectores, `f`/`fl` marcas que recuerda la partida, `rel` relación, `est` punto de olfato, `libera` devuelve la pista. `l`, `o` e `ir` pueden ser funciones de `G`.
- `titulares`: `v` (`ok`, `prudente`, `falso`, `insinua`, `injusto`, `equilibrio`), `pide` (apuntes que lo sostienen), `contra` (los que lo desmienten), `necesita`.
- `manana`: qué pasa al día siguiente con cada titular.

## Reglas
- Acertar no basta: cuenta en qué te apoyas. Siempre hay un titular prudente que también está bien.
- Si cambia la forma de la partida (`nueva()`), subir `V` en `motor.js` o rellenar lo que falte: las partidas de otra versión no se cargan.
- Nada de política de partidos ni de menores señalados con nombre.
