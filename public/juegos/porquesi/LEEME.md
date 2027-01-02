# «Porquesí»: cómo está hecho y cómo ampliarlo

El juego grande de la web (Miguel, 29-12-2026). Aventura 2D con duelos: las falacias son bichos con nombre, definición y duelo; los sesgos, retos en los que la trampa
te la haces tú. Desde 12 años y adultos. **Se mejora un poco en cada revisión, igual que la web.**

- `datos.js`: lo que se aprende. `FAL` y `SES` (definición, cómo pillarla, cómo contestar, ejemplo real, ficha), `ARG` (argumentos), `JEFES`, `ESPEJO` y `PREG`.
- También en `datos.js`: `HOY`, los casos de «Tu barrio», y `JEFES.sinfin` (30-12-2026). Llevan `de` (de dónde sale el mensaje), `p` cuenta lo que se ve al mirar un poco más y `x` son falacias que también podrían valer y por eso no salen como opción.
- `numeros.js`: lo del Puerto de los Números (30-12-2026): `GRAF` (gráficas de barras) y tres retos: el eje, los barcos que vuelven (superviviente) y la oca de la aduana (tasa base).
- `razones.js`: lo del Molino de las Razones (1-1-2027): `MOLER`, los cuatro casos de sacos, y su reto.
- `mundo.js`: mapas, habitantes y guiones. `duelo.js`: los duelos. `rondas.js`: las rondas cortas (`FRASES`, `ARREGLA` y la pareja). `jefes.js`: los jefes que no son un duelo. `retos.js`: anclaje, confirmación, coste hundido y el juicio. `pixel.js`: todo el arte, por código. `motor.js`: lo demás.

## Añadir
- **Un argumento**: a `ARG`, con `t` (trozos), `k` (dónde está la trampa), `p` (qué contesta a «¿Cómo lo sabes?»), `r` (buena, [trampa, cuál], floja) y `e`. Sin trampa: `f:null` y `z` (zona). Al final de los suyos: las partidas guardan su número de orden (`usados`).
- **Una falacia**: `FAL`, cinco argumentos o más, su bicho en `pixel.js` (`B`) y alguien que la lleve encima en `mundo.js` (`bicho` y `duelo.pool`).
- **Una zona**: otro bloque de `mundo.js`, su paleta en `PAL`, `FON` y `COL`, y una salida. Comprobar que se llega a todo.

- **Un caso de hoy**: a la lista de una persona de `HOY` (de tres a cuatro mensajes que cuenten una historia, y el último, sin trampa). Lo fallado vuelve antes del último, para que la historia acabe bien. Se gana al resolverlos todos; `conv` solo mueve la barra (unos 35 por mensaje).

## «Tu barrio»: los casos de hoy
- Se abre al terminar (camino del sur de la aldea). Aquí los bichos **no se ven** hasta que se pillan, y la trampa va en el mensaje, no en la persona que lo enseña.
- Se puede jugar suelto en `juego.html?ir=barrio` (no guarda nada ni toca las partidas): para clase, y para revisarlo sin jugar la hora entera.
- El asfalto (`k`) no se pisa: se cruza por el paso de cebra (`z`).

- **Siete vecinos; con cinco se abre el final** (`LL` en `mundo.js` y `objetivo` en `motor.js`). Las falacias del puerto salen con Dani.
- **Chema** (`comprobar.js`, 1-1-2027): aquí no se busca la trampa, se **comprueba** si un mensaje es verdad. Un mensaje nuevo es otra entrada de `GRUPO`. Que siga habiendo de los tres: verdadero con mala pinta,
  falso con buena pinta y uno que no se pueda saber. La contestación buena no puede decir más de lo que demuestra una sola prueba.

## Puerto de los Números (opcional)
- Se abre al ganar en el mercado, por el este. También suelto, en `juego.html?ir=puerto` (no guarda nada). Las zonas sueltas están en `SUELTAS` (`motor.js`); las falacias que solo salen aquí, en `NUEVAS`.
- Sus argumentos llevan `c`: el dato que se enseña al fallar, con «¿Comparado con qué?». Con `g`, llevan una gráfica; con `g2`, la completa, que sale al fallar y al acabar. Sus limpias llevan `z:4`.
- `PARECEN` (`datos.js`): parejas de falacias que se confunden con razón y no pueden salir juntas como cartas. Al añadir una falacia, revisarla, y también los argumentos que ya hay (`x`).
- **Los números tienen que cuadrar entre sí**: el puerto recibe entre 28 y 99 barcos al mes, 636 este año; son 2000 marineros; la oca, 4 + 12 de 100.

## Molino de las Razones (opcional)
- Se abre al ganar en el bosque, por el este. También suelto, en `juego.html?ir=molino` (no guarda nada).
- Es la otra mitad de pensar bien: no cazar trampas, sino **elegir razones buenas y no concluir de más**. Por eso la gente de aquí suele tener razón y la explica mal.
- Un caso nuevo: otra entrada en `MOLER` (se explica arriba, en `razones.js`) y una persona en `mundo.js` con `{reto:'nombre'}`. Lo de fuera del saco no debe delatar si vale: se decide por lo de dentro.
  Que haya casos en los que no vale ningún saco, y conclusiones que se pasan y que se quedan cortas.
- El jefe (`JEFES.sello`) pilla las trampas de verdad: su fallo es dar por falso lo que no ha mirado. Dos de sus frases son buenas.

## Que no se repita (1-1-2027, a Miguel se le hacía repetitivo)
- Un vecino se gana en unas 4 rondas y 9 toques; un jefe, en unos 16. Si se añade algo, no pasar de ahí.
- Solo la primera ronda tiene los tres pasos (encontrar, nombrar, contestar). Después se alternan, y lo que ya se reconoce bien no se vuelve a preguntar.
- Con los vecinos entran rondas cortas: «¿Cuál de estas es…?» (tres frases de hoy), «Arréglalo» (cambiar la mala razón por una buena) y «Dos a la vez». Una falacia nueva necesita sus tres `FRASES`, revisar `CERCA` y, si se puede, su `ARREGLA`.
- El juego no señala respuestas que pueden ser falsas: la «corazonada» se quitó porque no se entendía.

## Se aprende fallando (Miguel, 1-1-2027)
- Ni pistas, ni comodines, ni mejoras que ayuden a saltarse el error: se quitaron. Al fallar se enseña qué contesta la otra persona a «¿Cómo lo sabes?» (`p`), se tacha lo que no era y se vuelve a intentar; al segundo fallo se dice dónde estaba la trampa y por qué (`e`).
- En Paseo no se pierde un duelo. En Reto hay una barra de aguante, que crece sola con el nivel.
- Las cuatro preguntas de la campana (`PREG`) se ganan con los trozos y son para llevárselas fuera del juego, no botones.

## Jefes con su propia forma de jugar (`jefes.js`, 1-1-2027)
- `PLANTA[jefe] = {f, que, juega(J)}`. Si un jefe está ahí, `duelo.js` pone la barra, el principio y el final, y lo de en medio lo lleva `juega`. Los demás jefes siguen con sus frases de `JEFES`.
- **Doña Ganga** (`CARTEL`, `CALLA`): un cartel hinchado. Cada frase sube el precio; se tachan las que no dicen nada de la campana y se busca lo que el cartel se calla. Dos frases son buenas. **Las cuentas tienen que cuadrar**: 90 − 66 de trampas = 24; − 14 por estar rota = 10.
- **Su Canto** (`NOCHE`, `CADENA`): se hace la prueba. Se elige qué probar, se dice antes qué tendría que pasar si él tuviera razón y se mira. Una de las pruebas no sirve porque saldría igual en los dos casos.
- Al fallar se explica y se vuelve a intentar; en Reto baja el aguante. Unos 15-18 toques sin fallar: no pasar de ahí.
- Se juegan sueltos en `juego.html?ir=ganga` y `?ir=gallo` (no guarda nada): para clase y para revisarlos sin jugar una hora.
- **Don Porfirio** (`NOTA`, `VUELTA`, `ENSAYO`; suelto en `?ir=porfirio`): entenderse. Se tacha lo que él ha añadido a lo que has dicho (hombre de paja), se le repite bien lo suyo, se busca qué «porque» repite una tarjeta de antes (petición de principio), se contesta a su «y tú más» y se le ayuda a contestar a los huéspedes. Cada tarjeta lleva **solo su motivo**, sin repetir la anterior: si no, dos dirían «prohibido». Que no conteste a la hora pasa de verdad en `mundo.js`, justo antes.
- Quedan por cambiar: don Redondo, el Bachiller Pillatodo y el Sinfín.

## Reglas
- Nada de reyes, gobiernos ni otras instituciones, ni de broma. El último jefe es el dueño de un hotel. Por dentro se sigue llamando `rey`, y su zona `castillo`, para no romper las partidas guardadas.
- Una falacia no se nombra hasta que se ha visto en acción. Se vence al bicho, nunca a la persona.
- Siempre tiene que haber argumentos buenos: dar la razón a quien la tiene es parte del juego.
- Sin prisas ni reflejos. Sin política de partidos.
- Si cambia la partida (`nueva()`), rellenar lo que falte o subir `V` en `motor.js`.
