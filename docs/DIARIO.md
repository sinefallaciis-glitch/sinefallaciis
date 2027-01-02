# Diario de mejoras

## 2027-01-02 (sábado, encargo aparte de Miguel, 2.ª parte) · «La Bruma»: casas, árboles, vecinos y bruma

(Miguel probó la primera parte en su móvil: 61 imágenes por segundo en calidad media. Dio el visto bueno para seguir.)

**Hecho**
- **Casas:** ladrillo, revoco, chapa y tejas; ventanas con marco, contraventanas, balcones y flores. Los adornos cambian cada vez que se abre el juego.
- **Árboles y setos** con hojas que se mecen. Toldos y ropa que ondean, barcos que cabecean.
- **Vecinos** con ropa, peinados y complementos distintos, y cada uno anda a su ritmo. Con bruma van encogidos. Quien juega lleva siempre gorra y abrigo rojos.
- **Bruma con volumen:** sube en espiral y se arrastra por el suelo.
- **Corregido** lo que se veía en las capturas del móvil: charcos que parecían pintura, punteado en la lupa y el marcador de pruebas encima del personaje. También un fallo antiguo: al repetir partida, la memoria usada no dejaba de crecer.
- **QA técnico** (el mismo revisor aparte): mismos sitios por donde se puede andar, misma velocidad y controles; ningún obligatorio. Sus cinco sugerencias, hechas; no las ha releído. Después repetí tres partidas completas.

**Coste:** en calidad media, más del doble de triángulos que en la primera parte; alrededor de un 20 % más de tiempo por imagen, medido sin tarjeta gráfica.

**Sin comprobar**: la fluidez de esta segunda parte en un móvil de verdad, y Safari.

## 2027-01-02 (sábado, encargo aparte de Miguel) · «La Bruma»: luz de atardecer y suelo mojado

(Miguel enseñó un ejemplo de escena 3D con aspecto de cine y pidió probar algo así en el juego. Primera parte: solo la luz y el suelo.)

**Hecho**
- **Luz:** sol bajo de atardecer, farolas y escaparates que alumbran la acera, linterna más viva y sombras de contacto. El cielo sigue oscureciéndose con la bruma, ahora poco a poco.
- **Suelo mojado:** charcos irregulares que reflejan de verdad casas, farolas y vecinos; asfalto con grano, pintura gastada, losas y sombras de hojas que se mueven.
- **Tres calidades** (alta, media y baja). Baja sola si el dispositivo va justo, sin contar los tirones sueltos. Para probar: `juego.html?medir=1`, `?calidad=alta|media|baja` y `?sin=reflejos,charcos…` (lista en `luz.js`).
- Todo está en `public/juegos/la-bruma/luz.js`. Sin librerías nuevas, imágenes, peticiones a otras empresas ni nada nuevo guardado en el dispositivo. Reglas, textos, controles y ciudad, igual.
- **QA técnico** (un revisor aparte): mismas colisiones, recorrido y velocidad que antes; ningún fallo obligatorio. Uno que convenía arreglar, hecho: un solo tirón bajaba la calidad para siempre. No ha releído el arreglo; después repetí tres partidas completas.

**Sin comprobar**: la fluidez en un móvil o un ordenador de verdad (aquí no hay tarjeta gráfica) y en Safari.

**Siguiente** (si a Miguel le convence y va fluido): casas y árboles menos iguales, movimiento con ritmos distintos y bruma con más volumen.

## 2027-01-01 (viernes, 8.ª revisión) · «Porquesí»: la oca de la aduana, replanteada

(Miguel aprobó y publicó hoy la PR #125. Después, jugando en el puerto, no entendió el reto de la oca: se decía «4 llevaban queso» y acto seguido se preguntaba cuántos llevaban queso.)

**Hecho**
- Ahora **primero se ven los 16 graznidos** entre cien barcos y se pregunta en cuántos había queso. Los 4 no se dicen hasta después. La respuesta es sobre 16, no «de cada 100», y una pantalla nueva explica por qué hay tantas falsas alarmas. Una pantalla menos en total.
- Un revisor (rigor, lector escéptico y voz alta, sobre el texto): dos obligatorios y tres sugerencias, hechos. Probado en cuatro tamaños, uno con letra al 200 %.

**Siguiente**: don Porfirio, a su manera; otro cuento animado.

## 2027-01-01 (viernes, 7.ª revisión) · «Porquesí»: dos jefes que ya no son un duelo

(Miguel aprobó y publicó hoy la PR #124. Sigue lo que pidió esta tarde: que el juego no se repita.)

**Hecho**
- **Doña Ganga** (mercado): ahora hay que **desinflarle el cartel**. Cada frase sube el precio de la campana; se le pregunta cómo lo sabe y se decide si la frase se queda o qué trampa es. Dos son buenas razones. Al final, hay que descubrir lo que el cartel se calla.
- **Su Canto, el gallo** (bosque): ya no se le discute, **se hace la prueba**. Quien juega elige qué probar, dice antes qué tendría que pasar y lo mira. Una prueba no sirve, porque saldría igual en los dos casos. Hay que convencerlo para que calle una mañana.
- **Los dos se juegan sueltos** (`juego.html?ir=ganga` y `?ir=gallo`, unos cinco minutos), para clase y para revisarlos sin jugar una hora.
- Al fallar se explica y se vuelve a intentar, sin pistas ni comodines. Código en `jefes.js`.
- **Lector escéptico, pedagógica y voz alta** (un revisor, jugando antes de ver el código): siete obligatorios, hechos (una regla sobre los tigres llevaba a la misma trampa que enseñaba; se trataba como error desconfiar con razón). No ha releído los arreglos.
- **Rigor lógico y QA** (otro revisor, 192 partidas): un obligatorio, hecho, y el modo Reto ahora quita más aguante, porque casi no se podía perder. Después repetí yo 18 partidas y probé las entradas sueltas.
- Sin *issues* de lectores. PR #54 sin tocar.

**Sin comprobar**: si se hace menos repetitivo para una persona. En un móvil de verdad, en Safari y con lector de pantalla. La web publicada respondió, pero la copia que se pudo leer era de esta mañana.

**KPIs antes → después**
- Jefes con su propia forma de jugar 0 → 2 de 7 · fichas 79 y páginas 150 (sin cambios) · /juegos/porquesi/ 6,5 → 7,4 de 10 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ · privacidad, los tres a 0 ✅ · Lighthouse 100 en todo. Audiencia: 3 cargas reales en 30 días.

**Siguiente**: don Porfirio, el jefe del hotel, también a su manera; otro cuento animado. Domingo 3: resumen semanal y primera revisión legal.

## 2027-01-01 (viernes, 6.ª revisión) · «Porquesí»: se aprende fallando

(Miguel aprobó y publicó hoy la PR #123. Después, jugando, no entendió las mejoras de nivel ni las pistas, y no le gusta que existan: se aprende fallando y viendo el error, no saltándoselo.)

**Hecho**
- **Fuera las pistas** (los botones azules) y la pantalla de elegir mejora al subir de nivel.
- **El fallo enseña**: si se toca un trozo que no es, el juego lo dice, cuenta qué contesta esa persona a «¿Cómo lo sabes?» y deja volver a intentarlo. Al segundo fallo, enseña dónde estaba la trampa y por qué.
- **En el modo Paseo ya no se pierde un duelo.** La barra verde, que ahora se llama «aguante», solo sale en el modo Reto y crece sola con el nivel.
- Las preguntas que se ganan con los trozos de campana siguen en la historia, pero como algo para usar fuera del juego.
- Norma nueva en `CLAUDE.md`: en los juegos, ni pistas ni comodines.

**Siguiente**: que los jefes también se jueguen de otra forma; otro cuento animado.

## 2027-01-01 (viernes, 5.ª revisión) · «Porquesí», más corto, más variado y sin rey

(Miguel aprobó y publicó hoy la PR #122. Después jugó en su móvil y pidió tres cambios.)

**Hecho**
- **Fuera la «corazonada»**: era una carta que brillaba y a veces se equivocaba, a propósito, para que nadie se fiara de la primera impresión. No se entendía y no aportaba nada. La cuarta pregunta de la campana, que servía para quitarla, ahora es «¿Y si tuviera razón?» y dice si hay trampa.
- **Fuera el rey**: se podía leer como un ataque a la monarquía. El castillo es ahora el Gran Hotel de Paja y el último jefe, su dueño, don Porfirio, que se quejaba porque la campana no dejaba dormir a los huéspedes. También salen la corte, la ministra, el duque, la reina vecina, los alcaldes y la palabra «reino». Las partidas guardadas siguen valiendo.
- **Duelos más cortos y variados**: solo la primera ronda tiene los tres pasos (encontrar, nombrar, contestar). Después se alternan, y lo que ya se reconoce bien no se vuelve a preguntar. Con los vecinos entran tres rondas nuevas: reconocer una trampa entre tres frases de hoy, **arreglar** una mala razón y elegir cuál de dos se sostiene. 48 frases y 15 razones nuevas.
- **Dos reglas nuevas en `CLAUDE.md`**: nada de monarquía ni otras instituciones, tampoco en broma; y variar y acortar antes de añadir más de lo mismo.
- **Revisión** (un revisor: lógica, lector escéptico, pedagógica y voz alta, sobre el texto, sin jugar): trece obligatorios, hechos (frases que podían pasar por otra falacia, una razón «buena» que no sostenía la idea, un manto que aún parecía de rey).
- **QA** (hecho por mí, con un programa que juega): las zonas de la aventura, el puerto, el molino y seis vecinos del barrio, en varios tamaños; la aldea y el hotel, también con letra al 200 %. Sin bloqueos.

**Sin comprobar**: si de verdad se hace menos repetitivo, que solo lo puede decir una persona jugando. Tampoco en Safari.

**KPIs antes → después**
- Toques para ganar todos los duelos de la aventura y del barrio sin fallar 341 → 252 (un vecino, de 12-15 a 9; un jefe, de 23 a 16) · enlaces rotos 0 · demasiado largas 0 ✅ · privacidad, los tres a 0 ✅.

**Siguiente**: que los jefes también se jueguen de otra forma; otro cuento animado.

## 2027-01-01 (viernes, 4.ª revisión) · «Porquesí»: no basta con pillar la trampa, hay que comprobar si es verdad

(Miguel aprobó y publicó hoy la PR #121, el cuento del hipopótamo Hugo.)

**Hecho** (sigue ampliándose el juego grande, otra vez con una forma de jugar distinta)
- **Chema y el grupo del barrio**, en «Tu barrio» (/juegos/porquesi/, también suelto en `juego.html?ir=barrio`; `comprobar.js`). Tres mensajes y batería para tres comprobaciones cada vez. Quien juega dice qué pinta tiene, elige qué mirar y decide qué se contesta en el grupo.
  Uno tiene mala pinta y es verdad; otro está muy bien hecho y no demuestra nada; del tercero, que acusa a un vecino, no se puede saber. Volver a ver el vídeo o contar pulgares también gasta batería, y no sirve. Al final se ve qué era una prueba, qué una pista y qué no servía.
- **Dani y el curso para hacerse rico revendiendo zapatillas**: un duelo nuevo de cuatro mensajes, el último con razón. Con él llegan al barrio las tres falacias del puerto, que solo salían allí.
- El barrio tiene siete vecinos. Con cinco se abre el final, así que las partidas empezadas no se alargan.
- **Rigor** (un revisor): tres obligatorios, hechos (un cartel en el portal no es una prueba hasta que llamas al teléfono del recibo). Leyó las fuentes mediante extractos.
- **Lector escéptico, pedagógica y voz alta** (otro revisor, jugando antes de ver el código): cinco obligatorios, hechos (se regañaba a quien decía con razón «ese vídeo no demuestra nada»; una explicación no cuadraba con la ficha del francotirador). Releyó: sin obligatorios.
- **QA** (otro revisor, antes de los arreglos): un obligatorio, hecho (al recargar se perdía lo avanzado con Chema). Tras los arreglos repetí el barrio entero en móvil, a Chema y a Dani en pantallas pequeñas y con letra al 200 %, y la recarga a mitad.
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí.

**Sin comprobar**: en un móvil de verdad ni en Safari, con un lector de pantalla real, y cuánto dura jugado por una persona.

**KPIs antes → después**
- Vecinos en «Tu barrio» 5 → 7 · argumentos en «Porquesí» 162 → 166, más 3 mensajes que se comprueban · fichas 79 y páginas 150 (sin cambios) · /juegos/porquesi/ 6,1 → 6,3 de 10 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ · privacidad, los tres a 0 ✅ · Lighthouse 99-100 en todo. Audiencia: 3 cargas reales en 30 días.

**Siguiente**: otro cuento animado (quedan 7 que solo se leen). Domingo 3: resumen semanal y primera revisión legal.

## 2027-01-01 (viernes, 3.ª revisión) · «El hipopótamo Hugo y el paso de cebra», ahora para tocar, y la web con letra grande

(Miguel aprobó y publicó hoy la PR #120, «¿Aire o agua?».)

**Hecho**
- **Undécimo cuento animado** (/cuentos/el-hipopotamo-hugo-y-el-paso-de-cebra/; `public/cuentos-animados/el-hipopotamo-hugo-y-el-paso-de-cebra/`; 4-8 años, hombre de paja). Quien juega pone los coches del atasco, ayuda al loro Leo a repetir lo que Zoe ha dicho de verdad, dice cuántos coches cree que hay que quitar, los mueve, los cuenta y hace el paso de cebra.
  Lo que pidió Zoe sale siempre en una nube igual de pequeña; lo que Hugo cuenta, en otra que crece cada vez. Unos 4 minutos si se ve solo. Dibujos, 71 frases y música propios; tres sonidos de dominio público.
- **Cambios en el texto del cuento**: son seis coches, y siguen siendo seis al final; primero Hugo hace sitio y luego se le ocurre el paso de cebra; «a eso no le digo que no» (antes, «no sé decirle que no»).
- **La actividad «el loro Leo»** (cuento y guía de cuentos): ahora agranda siempre el adulto, y los niños lo pillan. Antes un niño hacía de exagerado, y eso chocaba con la norma del 31-12 (nunca del lado del que engaña).
- **Letra al 200 % en el móvil**: 97 de 129 páginas se salían por los lados; ahora, ninguna. Con la letra normal, las páginas quedan igual (comparadas una a una en móvil y ordenador).
- **Lector escéptico, pedagógica y voz alta** (un revisor, jugando antes de ver el código): seis obligatorios, hechos (las caras no casaban con el enfado; «hueco» significaba dos cosas; una pregunta trataba mal una respuesta razonable). Releyó: sin obligatorios.
- **QA** (otro revisor, antes de los arreglos): 20 partidas al azar en cuatro tamaños, sin bloqueos, y una entera con teclado; un obligatorio, hecho (al contar no se veía el número 2). Tras los arreglos repetí yo 16 partidas y el corto con las voces. Sin datos nuevos: no ha hecho falta revisión de rigor.
- Sin *issues* de lectores. PR #54 sin tocar. sinefallaciis.com responde y enseña la última versión (comprobado con la herramienta de lectura web).

**Sin comprobar**: cómo suenan las voces y los sonidos (un programa que transcribe sí entiende las frases), en un móvil de verdad ni en Safari, y con un lector de pantalla real. La letra grande se ha simulado, y solo en el primer pantallazo de cada página, no dentro de los juegos.

**KPIs antes → después**
- Cuentos que solo se leen 8 → 7 de 18 · páginas que se salen con letra al 200 % 97 → 0 · fichas 79 (sin cambios) · páginas 149 → 150 · /cuentos/ 5,9 de 10 pantallas; la ficha, 12,7 de 16 · enlaces rotos 0 · demasiado largas 0 ✅ · privacidad, los tres a 0 ✅ · Lighthouse 99-100 en todo. Audiencia: 4 cargas reales en 30 días.

**Siguiente**: seguir con «Porquesí». Domingo 3: resumen semanal y primera revisión legal.

## 2027-01-01 (viernes, 2.ª revisión) · «¿Aire o agua?»: la historia de John Snow ahora se investiga

(Miguel aprobó y publicó las PR #118, «Privacidad», y #119, el molino de «Porquesí». Como «Porquesí» ya creció esta mañana, hoy tocaba otra cosa.)

**Hecho** (segunda historia que se investiga, después de la de Hans)
- **«¿Aire o agua?»** (dentro de /historias/john-snow-y-el-colera/ y suelto en /juegos/experimentos/aire-o-agua/; desde 9 años, unos 10 minutos; `src/components/FuenteSnow.astro`). Quien juega ayuda a Snow: elige una pregunta que no dé la respuesta, visita siete sitios diciendo antes qué tendría que pasar según cada idea
  y los apunta en un cuaderno. Después convence a un médico que culpa al aire: **solo valen las pruebas que la otra idea no puede explicar**. Uno de los sitios no cuadra con el agua, a propósito, y hay que contarlo. Al final, una gráfica con los primeros días tapados: ¿fue la manivela?
- **La ficha, corregida**: decía que Snow buscó pruebas mejores por la duda de la manivela, y ya las estaba buscando antes. Dos frases más, suavizadas según la fuente. Una fuente nueva (Paneth y otros, 1998). La guía de 9-12 enlaza el experimento.
- **Rigor** (un revisor): cinco obligatorios, hechos (un dato sin respaldo; 143 eran casos mortales, no enfermos; la nota de «qué es real» decía de más). Releyó: visto bueno. Consultó el libro de Snow por tramos con una herramienta que lo resume, no el texto bruto.
- **Lector escéptico, pedagógica y voz alta** (otro revisor, jugando antes de ver el código): ocho obligatorios, hechos (el juego rechazaba pruebas buenas según el orden; preguntar por el olor se trataba como un error y no lo es). Releyó: siete frases más, hechas.
- **QA** (otro revisor): 32 partidas sin bloqueos; un obligatorio, hecho (el cuaderno se salía de la pantalla del móvil). Tras los arreglos repetí 24 partidas al azar en cuatro tamaños y con letra al 200 %, sin fallos.
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad ni en Safari, y con un lector de pantalla real.

**KPIs antes → después**
- Experimentos para tocar 9 → 10 · historias que se investigan 1 → 2 de 6 · fichas 79 (sin cambios) · páginas 148 → 149 · la ficha, 14,4 de 16 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ · privacidad, los tres a 0 ✅ · Lighthouse 100 en todo. Audiencia: 4 cargas reales en 30 días.

**Siguiente**: otro cuento animado (quedan 8 que solo se leen). Domingo 3: resumen semanal y primera revisión legal.

## 2026-12-31 (jueves, 4.ª revisión) · Privacidad, y los lectores escriben en privado

**Petición de Miguel**: que la web cumpla siempre la ley que le toque, y prometer solo lo que se pueda demostrar. (Hoy aprobó y publicó las PR #114, #115, #116 y #117.)

**Hecho**
- **El formulario público se retira** y lo sustituye un botón para escribir por correo, en las mismas páginas. Los mensajes ya no se publican en GitHub y no se carga nada de Cloudflare para filtrarlos. En un mes habían llegado tres. Miguel quería seguir recibiendo comentarios y dejó la forma a nuestro criterio.
- **Página nueva y corta, /privacidad/**, enlazada en el pie: quién responde, qué datos se tratan, quién los recibe, cuánto tiempo, derechos, uso de IA y licencia. Los datos de contacto, en `src/data/contacto.ts`.
- **«Sobre»** dice que se hace con ayuda de IA. La licencia aclara que letras, sonidos y voces ajenos tienen la suya.
- **Para que no se olvide**: sección «Legalidad» en `CLAUDE.md` y tres KPIs de privacidad, con objetivo 0.
- Revisores: rigor legal, y lector escéptico con pedagógica y voz alta (dos rondas).

**Sin comprobar**: la web publicada (dirección bloqueada desde aquí), así que no se sabe qué cookies salen de verdad. No lo ha visto un abogado.

**KPIs**: páginas 147 → 148 · cosas de otras empresas que se cargan solas 0 · cookies nuestras 0 · páginas sin enlace a Privacidad 0 · enlaces rotos 0 ✅ · Lighthouse 99-100 en todo (antes, 96 en buenas prácticas por el filtro antirrobots)

**El responsable** figura como «Miguel, su creador» y un correo. La revisión legal recomienda nombre y apellidos: puede considerarse incompleto. Miguel lo sabe, no quiere mostrarlos por ahora y lo ha dejado a nuestro criterio; se propone así, y consultarlo con un profesional.

**Siguiente**: seguir con «Porquesí».

## 2026-12-30 (miércoles, 3.ª revisión) · «Porquesí» tiene puerto: discutir con números y gráficas

**Hecho** (Miguel aprobó y publicó hoy la PR #113; sigue ampliándose el juego grande)
- **«Puerto de los Números»**, zona nueva y opcional de «Porquesí» (/juegos/porquesi/), al este del mercado. También se juega suelta, una media hora (`juego.html?ir=puerto`), pensada para clase de Matemáticas. Un puerto donde basta con decir un número para tener razón.
  **Tres falacias nuevas** con su bicho: francotirador, composición y falsa equivalencia. **Dos sesgos que se juegan**: los barcos que vuelven llenos de golpes (superviviente) y la oca de la aduana, con cien barcos (tasa base).
  El jefe, Don Redondo, **discute con gráficas**: se le baja el eje hasta el cero y se le piden los meses que faltan. A veces su gráfica es buena, también cuando no empieza en cero.
- **Encaja con la historia**: la gráfica tramposa es la que se usó para recoger las firmas contra la campana.
- **La pregunta «¿Comparado con qué?» trae ahora un dato** (en el puerto). Dos falacias que se confunden con razón ya no salen juntas como cartas.
- **Arreglo en todo el juego**: en pantallas pequeñas, la respuesta podía quedar debajo del borde y parecía que el botón no hacía nada. Ahora se baja hasta ella.
- **Rigor** (un revisor): cinco obligatorios, hechos. El mejor: los barcos no cuadraban entre sí (cien al mes, trescientos, 636 al año), justo en la zona que enseña a revisar números. Y el cuñado que decía «hoy sube» acertaba siempre: la marea sube todos los días.
- **Lector escéptico, pedagógica y voz alta** (otro revisor, jugando antes de ver el código): doce obligatorios, hechos (se castigaba a quien tocaba un trozo razonable). Releyó: uno más, hecho; sus cuatro sugerencias, también.
- **QA** (otro revisor, antes de los arreglos): partidas antiguas, historia entera con y sin puerto, cuatro tamaños y solo teclado; dos obligatorios, hechos. Tras los arreglos repetí yo el puerto en tres tamaños, «Tu barrio» y la historia entera.
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad ni en Safari, con un lector de pantalla real, y cuánto dura jugado por una persona. No se hizo un control de plagio completo (textos propios).

**KPIs antes → después**
- Falacias en «Porquesí» 12 → 15 y sesgos 4 → 6 · fichas 79 y páginas 145 (sin cambios) · /juegos/ 8,9 de 10 pantallas · /juegos/porquesi/ 5,2 · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 3 cargas reales en 30 días.

**Siguiente**: jugar entero «El Trilero» y pulirlo, u otro cuento animado.

## 2027-01-01 (viernes) · «Porquesí» tiene molino: tener razón no es lo mismo que explicarla bien

(Ayer Miguel aprobó y publicó las PR #114 a #117. Sigue pendiente la #118, «Privacidad».)

**Hecho** (sigue ampliándose el juego grande; esta vez, con una forma de jugar distinta)
- **«Molino de las Razones»**, zona nueva y opcional de «Porquesí» (/juegos/porquesi/), al este del bosque. También suelta, una media hora (`juego.html?ir=molino`). Hasta ahora el juego solo enseñaba a pillar trampas.
  Aquí se **eligen razones**: cada razón es un saco, se mira dentro, se decide si vale y se saca una conclusión que no diga más ni menos de lo que dan los sacos. Cuatro casos: uno en el que no vale ningún saco y otro con buenas razones en los dos lados.
- **Falacia nueva: la falacia de la falacia** («tu razón es mala, así que es falso»), la trampa de quien acaba de aprender falacias. La lleva el Bachiller Pillatodo, que pone el sello de «FALSO» sin mirar nada.
- **Encaja con la historia**: la decisión sobre la campana también tiene buenas razones en los dos lados, y el final lo recuerda a quien ha pasado por aquí. El final dice además dónde están las falacias que faltan.
- **Rigor** (un revisor): seis obligatorios, hechos (se castigaba fiarse de un boticario para lavar una herida; dos explicaciones se contradecían con sus sacos).
- **Lector escéptico, pedagógica y voz alta** (otro revisor, jugando antes de ver el código): nueve obligatorios, hechos (se penalizaba a quien tocaba otra trampa que sí estaba; «Ahora no» borraba lo hecho). Releyó: sin obligatorios; sus cuatro sugerencias, hechas.
- **QA** (otro revisor): aventura entera con y sin molino, partidas antiguas, teclado y cuatro tamaños; un obligatorio, hecho (letra al 200 %). Tras los arreglos repetí tres aventuras enteras y las tres zonas sueltas, sin bloqueos.
- Sin *issues* de lectores. PR #54 y #118 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad ni en Safari, con un lector de pantalla real, y cuánto dura jugado por una persona.

**KPIs antes → después**
- Falacias en «Porquesí» 15 → 16 y argumentos 144 → 162, más 20 sacos · fichas 79 y páginas 147 (sin cambios) · /juegos/porquesi/ 5,2 → 6,1 de 10 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 99-100/100/96-100/100 (el 96, el antirrobots). Audiencia: 4 cargas reales en 30 días.
- `data/pantallas.json` no se guarda hoy: chocaría con la PR #118.

**Siguiente**: otro cuento animado o investigar otra historia (John Snow y la fuente). Domingo 3: resumen semanal y, si se aprueba la #118, primera revisión legal.

## 2026-12-30 (miércoles, 2.ª revisión) · «Porquesí» sale a la calle: los casos de hoy

**Hecho** (Miguel aprobó y publicó hoy las PR #110, #111 y #112; toca ampliar el juego grande)
- **«Tu barrio»**, zona nueva al final de «Porquesí» (/juegos/porquesi/). Al terminar se abre un camino al sur de la aldea y se llega a una calle de hoy. Cinco vecinos enseñan su móvil: un rumor en el grupo de clase, una llamada del «banco», el anuncio de una aplicación para
  aprobar, reseñas de restaurantes y una discusión por mensajes. **Aquí los bichos no se ven** hasta que se pillan: solo quedan las palabras, como fuera del juego. Cada caso cuenta una historia y acaba con un mensaje que tiene razón. Al final, el Sinfín: tu propio móvil. 22 mensajes, unos 20 minutos.
- **Se puede jugar suelto**, sin la hora anterior: segundo botón en la página, pensado para clase. No toca las partidas guardadas. Las partidas ya terminadas siguen desde donde estaban.
- **Arreglos en todo el juego**: el contorno de los bichos estaba corrido y dejaba una línea suelta. En `Juego.astro`, dos botones en una misma página ya no se estorban.
- **Rigor** (un revisor): cuatro obligatorios, hechos (una reseña «sin trampa» sí la llevaba; una encuesta comparaba con gente a la que no había preguntado). Consejos sobre el banco comprobados con el Banco de España, el INCIBE y la EBA.
- **Lector escéptico, pedagógica y voz alta** (otro revisor, jugando antes de ver el código): once obligatorios, hechos (dar el código al estafador era el fallo más barato; lo fallado volvía después del desenlace; quien entraba directo no sabía quién era Tilín). Releyó: sin obligatorios.
- **QA** (otro revisor, antes de los arreglos): sin obligatorios; partida antigua, teclado y cuatro tamaños. Tras los arreglos repetí yo siete partidas enteras del barrio y seis duelos de las zonas de antes, sin bloqueos.
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad ni en Safari, con un lector de pantalla real, y cuánto dura jugado por una persona.

**KPIs antes → después** (la línea «antes» es la del 29-12)
- Cuentos que solo se leen 10 → 9 de 18 (por la PR #112) · fichas 79 · páginas 145 · /juegos/ y lo demás, dentro del máximo · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días, casi sin datos reales.

**Siguiente**: jugar entero «El Trilero» y pulirlo, u otro cuento animado; en «Porquesí», la zona de los números.

## 2026-12-31 (jueves, 3.ª revisión) · «El caballo que sumaba»: ahora Hans se investiga

(Miguel aprobó y publicó hoy las PR #115 y #116. La PR #114, el puerto de «Porquesí», sigue pendiente: por eso hoy no se ha ampliado el juego grande.)

**Hecho** (una historia que solo se leía ahora se investiga; es la primera historia con experimento)
- **«El caballo que sumaba»** (dentro de /historias/el-caballo-hans/ y suelto en /juegos/experimentos/el-caballo-que-sumaba/; desde 9 años; `src/components/Caballo.astro`). Quien juega prepara las pruebas (quién pregunta, si alguien sabe la respuesta, si Hans le ve), dice qué espera y lo apunta en un cuaderno.
  Elegir la explicación buena no basta: hay que tener las pruebas que descartan las otras. Después le toca **ser Hans**: no entiende la pregunta y tiene que parar mirando a quien pregunta. La última persona no sabe la respuesta y no hay señal.
- **La ficha, corregida**: decía que Hans leía «la tensión» y «el alivio»; el libro de Pfungst describe otra cosa (inclinarse y levantar apenas la cabeza). Se añaden dos cifras del libro, y Pfungst pasa de «psicólogo» a «investigador». La guía de 9-12 enlaza el experimento.
- **Rigor** (un revisor): un obligatorio, hecho. Consultó el libro por tramos con una herramienta que lo resume, no el texto bruto. La prueba que cambia dos cosas a la vez no consta en el libro: es deducida.
- **Lector escéptico, pedagógica y voz alta** (otro revisor, jugando antes de ver el código): seis obligatorios, hechos (el juego animaba más a quien elegía la idea buena sin pruebas; «¿y si las anteojeras le molestan?» no tenía respuesta). Releyó: uno más, de una frase, hecho.
- **QA** (otro revisor): 31 partidas sin bloqueos; tres obligatorios, hechos (un toque doble podía sacar del juego; en pantallas bajas no se veía golpear a Hans; con letra al 200 % se salía). Tras los arreglos repetí 28 partidas al azar, el toque doble, el teclado y la letra grande, sin fallos.
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad ni en Safari, y con un lector de pantalla real.

**KPIs antes → después**
- Experimentos para tocar 8 → 9 · fichas 79 (sin cambios) · páginas 146 → 147 · la ficha, 8,6 de 16 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 99-100/100/96-100/100. Audiencia: 4 cargas reales en 30 días. La línea de hoy no se guarda en `data/`: chocaría con la PR #114.
- El KPI «con un experimento para tocar» solo cuenta falacias y sesgos: sigue en 8.

**Siguiente**: si Miguel aprueba el puerto, seguir con «Porquesí»; si no, otro cuento animado o investigar otra historia (John Snow y la fuente).

## 2026-12-31 (jueves, 2.ª revisión) · «El puercoespín Fermín y la ventana», ahora para tocar

(Miguel aprobó y publicó hoy la PR #115. La PR #114, el puerto de «Porquesí», sigue pendiente: por eso hoy no se ha ampliado el juego grande.)

**Hecho** (nada nuevo que leer: otro cuento que solo era texto pasa a ser un juego)
- **Décimo cuento animado** (/cuentos/el-puercoespin-fermin-y-la-ventana/; `public/cuentos-animados/el-puercoespin-fermin-y-la-ventana/`; 4-8 años, pendiente resbaladiza). Lola quiere abrir un poquito la ventana y Fermín imagina que entrará el otoño entero.
  Quien juega tira del hilo con «¿Y luego?», dice cuántas hojas cree que entrarán, ordena la cadena, abre la ventana un palmo, espera y cuenta. Lo imaginado sale siempre en una nube; lo que pasa de verdad, en la ventana. Unos 3 minutos y medio si se ve solo.
  Dibujos, 64 frases y música propios; dos sonidos de dominio público.
- **Cambios en el texto del cuento**: la seño dice «En el tejado, no» (antes, «Hoy no»: parecía que otro día sí), y al final Fermín pide «más hojas».
- **Lector escéptico, pedagógica y voz alta** (un revisor, jugando antes de ver el código): dos obligatorios, hechos (el resumen sonaba a que lo que hoy no pasa no pasará nunca; quien elegía «Barrer» no oía que la cadena se puede parar) y ocho sugerencias, hechas. Releyó: sin obligatorios; sus tres sugerencias, hechas.
- **QA** (otro revisor, antes de los arreglos): 22 partidas al azar en cuatro tamaños, sin bloqueos; el cuento entero, solo con teclado; un obligatorio, hecho (en móviles pequeños un botón tapaba la cara de la seño). Tras los arreglos repetí yo 16 partidas y el corto con las voces. Sin datos nuevos: no ha hecho falta revisión de rigor.
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: cómo suenan las voces y los sonidos (un programa que transcribe sí entiende las frases), en un móvil de verdad y con un lector de pantalla real.

**KPIs antes → después**
- Cuentos que solo se leen 9 → 8 de 18 · fichas 79 (sin cambios) · páginas 145 → 146 · /cuentos/ 5,9 de 10 pantallas; la ficha, 12,8 de 16 · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 3 cargas reales en 30 días. La línea de hoy no se guarda en `data/`: chocaría con la PR #114.

**Siguiente**: si Miguel aprueba el puerto, seguir con «Porquesí»; si no, jugar entero «El Trilero» y pulirlo.

## 2026-12-31 (jueves) · Arreglos en «El Trilero» y una idea descartada

(La PR #114, el puerto de «Porquesí», sigue pendiente de Miguel. Esta entrada va debajo de las del 30-12 para que las dos PR se puedan aprobar sin chocar.)

**Descartado por Miguel**: «Al otro lado de la mesa», una parte nueva en la que quien jugaba montaba los trucos de la urraca y luego buscaba la pregunta que los desmontaba. No quiere juegos que inciten o enseñen a manipular. Retirada entera; la norma queda en `CLAUDE.md`.

**Hecho** (en «El Trilero», /juegos/el-trilero/, tal como está publicado)
- En iPhone o iPad con un sistema anterior a iOS 17.5 casi no se leía (letra clara sobre fondo claro). Arreglado.
- En la revancha, un doble toque ya no se salta la explicación, y quien falla los seis tratos ya no lee «se te escapó algún trato».
- La explicación del virus decía de más sobre el experimento de 1981 (los grupos eran distintos). Corregida por el revisor de rigor.
- La cabecera cabe con letra grande y en móviles pequeños.
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un iPhone antiguo de verdad (se ha simulado).

**KPIs antes → después**: sin cambios (fichas 79, páginas 145, enlaces rotos 0, demasiado largas 0 ✅, Lighthouse 96-100). Audiencia: 3 cargas reales en 30 días. La línea de hoy no se guarda en `data/`: chocaría con la PR #114.

**Siguiente**: otro cuento animado (quedan 9 que solo se leen) o, si Miguel aprueba el puerto, seguir con «Porquesí».

## 2026-12-30 (miércoles) · «El koala Nico y los rotuladores», ahora para tocar

**Hecho** (nada nuevo que leer: otro cuento que solo era texto pasa a ser un juego, y es el que lleva un experimento dentro)
- **Noveno cuento animado** (/cuentos/el-koala-nico-y-los-rotuladores/; `public/cuentos-animados/el-koala-nico-y-los-rotuladores/`; 4-8 años, *tu quoque*: «¡pues anda que tú!»). Quien juega pinta el dragón, dice si el consejo de Celia le parece bueno y **monta la prueba**: con qué rotuladores
  (uno viejo no vale, y Nico explica por qué), a cuál le pone la tapa y qué espera ver al día siguiente. En los globos se ve que Celia piensa en el rotulador y Nico, en Celia. La tapa morada está en el pelo de Nico desde el primer dibujo. Unos 4 minutos si se ve solo.
  Dibujos, 79 frases grabadas y música propios; dos sonidos de dominio público.
- **Cambios en el texto del cuento**: es Nico quien pide que los dos rotuladores de la prueba sean nuevos e iguales; y sus rotuladores, que llevaban un día destapados, también pintan flojito (antes, «un poquito menos», y eso no casaba con el amarillo nuevo). Una pregunta de la guía de cuentos, más clara.
- **En todos los cuentos animados** (`motor.js`): tocar dos veces seguidas «Otra vez» ya no se salta la portada.
- **Lector escéptico, pedagógica y voz alta** (un revisor, jugando antes de ver el código): un obligatorio (el de los rotuladores de Nico) y ocho sugerencias, hechas. **QA** (otro revisor, antes de los arreglos): 40 partidas al azar en cuatro tamaños, sin bloqueos; el cuento entero, solo con teclado;
  un obligatorio, hecho (los dos amarillos cambiaban de lado de un día para otro). Los arreglos los he comprobado yo, con 28 partidas más y las voces puestas. Sin datos nuevos: no ha hecho falta revisión de rigor.
- Sin *issues* de lectores. Siguen pendientes de Miguel las PR #110 («Los calcetines») y #111 («Porquesí»): no se han tocado, y por eso hoy no se ha ampliado «Porquesí». PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: cómo suenan las voces y los sonidos (un programa que transcribe sí entiende todas las frases), en un móvil de verdad y con un lector de pantalla real.

**KPIs antes → después**
- Cuentos que solo se leen 10 → 9 de 18 · fichas 79 (sin cambios) · páginas 140 → 141 · /cuentos/ 6,3 de 10 pantallas; la ficha, 12,7 de 16 · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 99-100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días, casi sin datos reales. La línea de hoy no se guarda en `data/kpis-historico.jsonl` ni en `data/pantallas.json`: chocaría con las PR #110 y #111, y Miguel no podría aprobar las dos cosas sin ayuda.

**Siguiente**: si Miguel aprueba «Porquesí», su duelo final con casos de hoy; si no, lo que diga de él.

Registro de cada revisión. Lo más reciente, arriba.

## 2026-12-29 (martes, 3.ª revisión) · «Porquesí», el juego grande

**Peticiones de Miguel**: «Los calcetines» le pareció simplón; pidió un juego avanzado, de 30 minutos a una hora, con historias, escenarios, subniveles y partida guardada, que se mejore en cada iteración. La primera respuesta, un periódico de pueblo («Se dice, se comenta»), la descartó: genérica, básica y sin
enseñar falacias. Tenía razón: la trampa iba en la trama y casi no se nombraba. Eligió una aventura con duelos, en 2D y moviendo al personaje. «Los calcetines» se queda como juego corto (PR #110).

**Hecho**
- **«Porquesí»** (/juegos/porquesi/, desde 12 años). Un reino donde nadie pregunta por qué. Cada falacia es un bicho con nombre, definición, forma de pillarla y duelo: se busca el trozo que no se sostiene, se le pone nombre y se contesta. A veces no hay trampa y hay que dar la razón. Cinco zonas, 12 falacias, 95 argumentos,
  cuatro jefes que las mezclan, cuaderno, niveles, tres partidas y tres finales. Cuatro sesgos en retos donde nadie engaña (anclaje, la regla de Wason, coste hundido, punto ciego) y un juicio en el que lo correcto es no acusar. Repite más lo que peor se da. Todo el arte, por código.
- **Lector escéptico, pedagógica y voz alta** (dos lecturas): el juego regañaba a veces a quien razonaba bien, el final cometía la trampa que enseña y en «Paseo» se ganaba sin leer. Hecho todo; se reescribieron unas 120 respuestas y ahora quien no lee se atasca en el primer jefe.
- **Rigor** (otro revisor): nueve obligatorios, hechos (la moraleja de Wason era engañosa; el paraguas es causa común, no al revés). No pudo leer Pronin (2002); se apoya en Scopelliti (2015).
- **QA** (otro revisor, dos pasadas): ocho obligatorios y uno de la segunda, hechos (una pregunta delataba si había trampa). 960 duelos simulados sin bloqueos y tres partidas enteras andando. Los últimos cambios de texto los he comprobado yo.
- Sin *issues* de lectores.

**Sin comprobar**: en un móvil de verdad ni en Safari, con un lector de pantalla real, cómo suena y cuánto dura jugado por una persona (la hora es una estimación por palabras y pantallas).

**KPIs antes → después**
- Juegos 8 → 9 · páginas 142 → 144 · /juegos/ 8,2 → 8,9 de 10 pantallas · /para/adultos/ 9,9 · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots).

**Siguiente**: un duelo final con casos de hoy y la siguiente zona de «Porquesí».

## 2026-12-29 (martes, 2.ª revisión) · «El caso de los calcetines»: cuando la primera idea sí es buena

**Hecho** (juego nuevo, pareja de «El poto mustio», donde la primera idea falla: jugando solo a aquel se podía aprender que la primera idea siempre está mal)
- **«El caso de los calcetines»** (/juegos/el-caso-de-los-calcetines/; `public/juegos/el-caso-de-los-calcetines/juego.html`; desde 9 años, unos 5 minutos). Faltan calcetines en la azotea: ¿el viento o Trufa, la perra de Noa? Quien juega **prepara la prueba** de cada noche
  (pinzas sí o no, puerta abierta o cerrada; unas noches sopla y otras no), dice qué espera ver con cada idea y por la mañana compara. Si espera lo mismo con las dos, el juego le pregunta qué va a saber mañana. Acertar no basta: «Acertaste sin saber si acertabas».
  Cuatro finales, tres lupas y un reto con una sola noche. No guarda ni envía nada (solo si hay sonido).
- Enlazado desde /juegos/, /para/9-12/, «El poto mustio» y «Sesgo de confirmación» (en la ficha, solo cambia una frase). La imagen para compartir de /cuentos/ se ha puesto al día con el dibujo nuevo de Rufo.
- **Lector escéptico, pedagógica y voz alta** (un revisor, jugando antes de ver el código; dos lecturas): seis obligatorios, hechos. Los mejores: el juego daba por buena una comparación en la que se habían cambiado dos cosas a la vez, y no aguantaba la pregunta
  «¿y por qué no miraron en el árbol el lunes?». Releyó: sin obligatorios; sus tres sugerencias, hechas y comprobadas por mí.
- **QA** (otro revisor, antes de los arreglos): las 216 combinaciones de tres noches contra un modelo propio, sin discrepancias; 300 partidas al azar en cuatro tamaños y una entera con teclado. Tres obligatorios, hechos (el cuaderno chivaba una respuesta). Tras los arreglos repetí yo las partidas al azar. Sin datos nuevos: no ha hecho falta revisión de rigor.
- PR #109 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad, con un lector de pantalla real y cómo suena el viento.

**KPIs antes → después**
- Juegos 7 → 8 · páginas 140 → 142 (la del juego y su marco) · fichas 79 (sin cambios) · /juegos/ 7,7 → 8,2 de 10 pantallas · /para/9-12/ 9,7 → 9,8 · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 4 cargas reales registradas en 30 días.

**Siguiente**: otro cuento animado («El koala Nico», que lleva un experimento dentro) o jugar entero «El Trilero» y pulirlo.

## 2026-12-29 (martes) · «El armadillo Rufo y la torre de bloques», ahora para tocar

**Hecho** (nada nuevo que leer: un cuento que solo era texto pasa a ser un juego)
- **Octavo cuento animado** (/cuentos/el-armadillo-rufo-y-la-torre-de-bloques/; `public/cuentos-animados/el-armadillo-rufo-y-la-torre-de-bloques/`; 4-8 años, ataque a la persona). Quien juega pone los bloques, dice qué cree que hará la torre
  y la ve caer. Matilde da una idea sobre la torre y Rufo contesta siempre sobre las canicas: se ve en los globos, ella piensa en bloques y él en canicas. Dora pregunta «¿qué ha dicho ella?» y, al final, lo decide la torre, de once bloques.
  Dibujos, 74 frases grabadas, música y dos sonidos de madera propios o de dominio público. También se ve solo, como un corto (unos 4 minutos).
- **Arreglo en todos los cuentos animados** (`motor.js`): si se quitaba la voz a mitad de una acción, el cuento se quedaba unos 12 segundos parado. Ahora sigue. Probado en tres.
- El texto del cuento cambia dos frases: «que te había prestado yo» y, al final, Dora dice «¡Y se ve desde lejos!», que es lo que quería Rufo desde el principio.
- **Lector escéptico y pedagógica** (un revisor, jugando antes de ver el código): cinco obligatorios, hechos. El mejor: Matilde «se estiraba» para poner el último bloque y no llegaba. Releyó los cambios: sin obligatorios; sus dos últimas sugerencias, hechas y comprobadas por mí.
- **QA** (otro revisor, antes de los arreglos): 68 partidas al azar en cuatro tamaños de pantalla, sin errores; el cuento entero, solo con teclado. Sin datos nuevos: no ha hecho falta revisión de rigor.
- PR #108 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: cómo suenan las voces y los golpes (hay que oírlos; un programa que transcribe sí entiende todas las frases), en un móvil de verdad y con un lector de pantalla real.

**KPIs antes → después**
- Cuentos que solo se leen 11 → 10 de 18 · fichas 79 (sin cambios) · /cuentos/ 6,6 → 6,2 de 10 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 99-100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días, casi sin datos reales.

**Siguiente**: un segundo caso de «El poto mustio» en el que la primera idea sí sea la buena, u otro cuento animado («El koala Nico», que lleva un experimento dentro).

## 2026-12-28 (lunes, 3.ª revisión) · «El poto mustio»: ahora se juega a cambiar de idea

**Hecho** (nada nuevo que leer: jugar entero un juego que ya hay y pulir lo que fallaba)
- **«El caso del poto mustio»** (/juegos/el-poto-mustio/; `public/juegos/el-poto-mustio/juego.html`) va de cambiar de idea, pero «Tu idea: es el frío» seguía igual toda la partida, se viera lo que se viera. Ahora, tras cada pista, se decide del 1 al 5
  cuánto convence todavía lo del frío (un toque, que sustituye al botón «Seguir investigando»). Al final, en «Ver qué decía de verdad cada pista», sale la gráfica de la semana y un comentario por pista: con cuál se cambió de idea y si lo merecía. No hay nota ni número correcto.
- El juego ya no pone en boca del jugador «Lo que yo decía: es el frío» si ha dicho que ya no se lo cree. Omar, Valeria y Nico hablan y ponen caras. En el móvil, el dibujo se encoge para que la pregunta se vea sin bajar.
- «Para pensar» y la caja de docentes cuentan cómo usar el número en clase por parejas.
- **Lector escéptico, pedagógica y QA** (un solo revisor, jugando antes de ver el código; tres lecturas): diez obligatorios, hechos. El mejor: el juego pedía cuentas («¿por qué lo protegiste del frío?») a quien no había encontrado otra salida.
  Los dos últimos, copiados tal cual, los he comprobado yo. Sin datos nuevos: no ha hecho falta revisión de rigor.
- 600 partidas al azar en cuatro tamaños de pantalla, sin errores.
- PR #107 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad y con un lector de pantalla real. En pantallas muy pequeñas (320 × 568), en la pista más larga hay que bajar un poco para ver los números.

**KPIs antes → después**
- Fichas 79, páginas 139 y experimentos 8 (sin cambios) · la página del juego, 3,3 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días, casi sin datos reales.

**Siguiente**: un segundo caso con la misma forma de jugar, en el que la primera idea sí sea la buena (para no enseñar que la primera idea siempre falla); o pasar a animado uno de los cuentos que solo se leen.

## 2026-12-28 (lunes, 2.ª revisión) · «Efecto Barnum» empieza jugando: el búho adivino

**Hecho** (ninguna ficha nueva: una idea que solo era texto, y algo fácil de enseñar en enero)
- **«Efecto Barnum» empieza con un experimento** (/sesgos/efecto-barnum/ y /juegos/experimentos/el-buho-adivino/; `src/components/Buho.astro`; adolescentes y adultos). Un búho de feria hace cuatro preguntas raras y te da «tu» retrato. ¿Cómo comprobar si de verdad
  lee tus respuestas? Hay tres pruebas y solo una lo aclara: cambiarlas todas. Sale el mismo papel. Después se arregla al búho eligiendo tres frases que distingan a seis personas; algunas parecen personales y le valen a cualquiera. Las respuestas no se guardan ni se envían.
- Es el octavo experimento, con su dibujo y su imagen para compartir. El botón «Pasárselo a alguien» no cuenta el truco: dos personas lo descubren al comparar sus retratos.
- **La ficha, recortada** para que quepa el juego (sale el ejemplo del test de la saga, que ahora se juega). Dos precisiones: el nombre, de Meehl, partió de una idea de su colega Paterson; y lo de Carlson se cuenta como conclusión de su autor.
- **`docs/DIFUSION.md`**: propuesta de mensaje para amigos y familia. Pendiente de Miguel.
- **Lector escéptico y pedagógica** (un revisor, jugando antes de ver el código): cinco obligatorios, hechos. El mejor: el juego decía que repetir con las mismas respuestas «no aclara nada», y sí descarta algo. Releyó en voz alta: uno más, hecho.
- **Rigor y QA** (otro revisor): datos de la ficha correctos; 500 partidas sin errores y ningún envío de datos. Dos obligatorios, hechos (en móviles muy estrechos se salía un botón). El artículo de Carlson solo se ha visto a través de otros autores. Los arreglos posteriores los he comprobado yo.
- PR #106 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad, con un lector de pantalla real y el botón de compartir del móvil.

**KPIs antes → después**
- Falacias y sesgos con experimento 7 → 8 · la ficha, 14,9 → 15,8 de 16 pantallas · páginas 138 → 139 · fichas 79 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días, casi sin datos reales.

**Siguiente**: jugar entero uno de los juegos que ya hay y pulir lo que aburra; y lo que decida Miguel sobre darse a conocer en enero.

## 2026-12-28 (lunes) · «Causa falsa» empieza jugando: la casa de los cables

**Hecho** (ninguna ficha nueva: mejorar una de las ideas más importantes, que solo era texto)
- **«Causa falsa» empieza con un experimento** (/falacias/causa-falsa/ y /juegos/experimentos/la-casa-de-los-cables/; `src/components/Cables.astro`; desde 9 años). En casa de una inventora, dos aparatos se ponen en marcha siempre juntos.
  ¿Uno mueve al otro, es al revés o los mueve algo que no se ve? Esperar otra noche no lo aclara; tocar uno y mirar qué hace el otro, sí. Tres habitaciones, la última con una cadena de tres, y un caso de la vida diaria (la planta de Bruno).
  Si se acierta sin haberlo probado, el juego lo dice: «¿cómo lo sabías?», y enseña qué otra respuesta seguía siendo posible. Al repetir cambian los aparatos y los cables. Sin JavaScript queda la explicación escrita.
- Es el séptimo experimento de /juegos/experimentos/ (cuarto desde 9 años), con su dibujo y su imagen para compartir.
- **Lector escéptico y pedagógica** (un solo revisor, jugando antes de ver el código): tres obligatorios, hechos. El mejor: en la habitación 3 se daba por mala una respuesta que era cierta («el robot pone en marcha las otras dos»); ahora las respuestas dicen
  por dónde van los cables. Releyó después los textos en voz alta: sin obligatorios; sus tres frases, cambiadas.
- **Rigor y QA** (otro revisor): 336 habitaciones al azar contra un modelo propio, sin errores de lógica. Tres obligatorios, hechos (el dibujo de la cadena parecía otra cosa; «la piedra no hace nada» exageraba con cinco plantas). La definición de causa falsa no la pudo contrastar con una fuente
  abierta; no ha cambiado en la ficha. Los arreglos posteriores los he comprobado yo, no el segundo revisor.
- PR #105 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad y con un lector de pantalla real.

**KPIs antes → después**
- Falacias y sesgos con experimento 6 → 7 · la ficha, 13,2 → 14,7 de 16 pantallas · páginas 137 → 138 · fichas 79 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días.

**Siguiente**: dejar preparado el primer paso para darse a conocer en enero (`docs/DIFUSION.md`).

## 2026-12-27 (domingo, 10.ª revisión) · Cada enlace que se comparte enseña su dibujo, y las barajas también

**Hecho** (nada nuevo que leer: preparar la web para enseñarla en enero)
- **Imágenes al compartir un enlace** (WhatsApp, X…): antes eran solo texto, y casi todos los juegos, los experimentos y las páginas por edad enseñaban la misma. Ahora cada ficha, juego, experimento y página por edad lleva la suya, con su
  dibujo; la portada enseña la viñeta de la urraca («¿Y cómo lo sabes?»). Son 107, con nuestros propios dibujos (`npm run og`). «El juicio del dragón» conserva la que tenía.
- **Las 24 cartas de las dos barajas llevan dibujo**, en pantalla y al imprimir (`src/components/Cartas.astro`). Siguen saliendo 12 cartas en dos hojas.
- **Reglas de las barajas**: se dice que no se enseñe la carta, porque el dibujo también da pistas. La carta del sesgo del superviviente cambia las casas viejas por la nevera de la abuela, como su ficha y su dibujo.
- «El bote de caramelos» y «El rumor del patio» ya no dicen en su resumen qué trampa esconden: destripaba el misterio.
- El barquito de la portada de «El faro» salía cortado: arreglado.
- **QA y lector escéptico** (un solo revisor, que no había hecho los cambios): miró las 107 imágenes y las barajas en tres tamaños y en PDF. Un obligatorio (avisar de no enseñar la carta), hecho, y cinco de sus siete sugerencias. Releyó después los textos corregidos.
  No hay datos ni fuentes nuevos que verificar.
- PR #104 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: las imágenes dentro de WhatsApp y X (pueden tardar días en cambiar en enlaces ya enviados) y las barajas en una impresora de verdad.

**KPIs antes → después**
- Juegos y experimentos sin imagen propia para compartir 13 → 0 ✅ (el KPI los cuenta desde hoy) · fichas 79 y páginas 137 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 99-100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días.

**Siguiente**: preparar con Miguel el primer paso para darse a conocer en enero (`docs/DIFUSION.md`).

## 2026-12-27 (domingo, 9.ª revisión) · «Experimentos»: seis juegos cortos que no destripan la trampa

**Hecho** (nada nuevo que aprender: lo que ya había, más fácil de encontrar y con más gracia)
- **Página «Experimentos»** (/juegos/experimentos/; textos en `src/data/experimentos.ts`). Los seis experimentos estaban escondidos dentro de sus fichas, donde el título ya da la pista. Ahora cada uno tiene su página: se juega primero y
  la explicación, plegada, viene al final, con el nombre de la trampa, el enlace a su ficha y una pregunta para pensar. Tres son desde 9 años y tres para adolescentes y adultos. Siete dibujos propios.
- **Enlaces**: primera tarjeta de /juegos/ y de «Para jugar» en la portada (sale «La Bruma», que sigue en /juegos/), una línea en /para/docentes/ y otra en las seis fichas.
- **El texto ya no salta al cargar** un experimento, tampoco en sus fichas (antes, hasta 0,25 de salto; ahora, 0,07 como mucho en las que se han medido).
- **Lector escéptico y pedagógica** (un revisor, jugando): tres obligatorios, hechos. El mejor: se decía «descubre en qué trampa has caído», y hay quien no cae. **Rigor y QA** (otro revisor): cinco obligatorios, hechos; el mejor,
  «ocho de cada diez que triunfan madrugan» parecía un dato real en la tarjeta. Las definiciones de cinco de las seis trampas las contrastó con nuestras fichas, no con fuentes nuevas.
- PR #103 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad y con un lector de pantalla real.

**KPIs antes → después**
- Fichas 79 (sin cambios) · páginas 130 → 137 · /juegos/ 7 → 7,6 de 10 pantallas · portada 8,8 (igual) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (medido antes de los cambios). Audiencia: 10 visitas estimadas en 7 días.

**Siguiente**: preparar con Miguel el primer paso para darse a conocer en enero (`docs/DIFUSION.md`).

## 2026-12-27 (domingo, 8.ª revisión) · «Generalización apresurada» empieza jugando: ¿playa o montaña?

**Hecho** (ninguna ficha nueva: mejorar una de las básicas, que solo era texto)
- **«Generalización apresurada» empieza con un experimento** (/falacias/generalizacion-apresurada/; `src/components/Patio.astro`; desde 9 años). Un patio con 100 alumnos: ¿qué excursión prefieren? Se pregunta a 3; luego se comparan diez libretas
  de 3 respuestas (no se ponen de acuerdo) con diez de 30 (casi siempre sí). Al final llega Vero con 20 respuestas que dicen lo contrario: preguntó solo en la cola de la pared de escalar. Enseña las dos mitades de la idea: pocos casos, y casos que
  no se parecen al resto. El azar es de verdad. Sin JavaScript queda la explicación escrita.
- **Lector escéptico, pedagógica y lectura en voz alta** (un solo revisor, sin haber visto la redacción): un obligatorio, hecho, y sus nueve sugerencias. La mejor: si quien juega preguntó solo en la cola, el juego ahora se lo dice. Releyó los textos corregidos: sin obligatorios.
- **Rigor y QA** (otro revisor): probabilidades calculadas y correctas; 1.500 partidas sin errores. Un obligatorio, hecho: un toque doble se saltaba la pantalla siguiente. Se añade que algunos libros cuentan la *muestra sesgada* aparte. De Walton solo se vieron el índice y un
  resumen; la página de Fallacy Files aparece en el buscador, pero no se pudo abrir. Los últimos arreglos del juego los he comprobado yo (25 partidas), no el segundo revisor. El hueco del juego se reserva mientras carga, para que el texto no salte.
- PR #102 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad y con un lector de pantalla real.

**KPIs antes → después**
- Falacias y sesgos con experimento 5 → 6 · la ficha, 10,4 → 11,5 de 16 pantallas · fichas 79 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días.

**Siguiente**: preparar con Miguel el primer paso para darse a conocer en enero (`docs/DIFUSION.md`).

## 2026-12-27 (domingo, 7.ª revisión) · «Sesgo de confirmación» empieza jugando: la máquina de la regla secreta

**Hecho** (ninguna ficha nueva: mejorar una de las más importantes)
- **«Sesgo de confirmación» empieza con un experimento** (/sesgos/sesgo-de-confirmacion/; `src/components/Maquina.astro`; desde 9 años). Una máquina se enciende con unas palabras y con otras no, y hay que descubrir su regla.
  Antes de cada prueba se dice qué se espera. Al final, cinco palabras comprueban si la regla era esa, y se ve si solo se probó lo que daba la razón. Tres máquinas, sin prisa. Adapta el experimento de Wason (1960), que la ficha solo contaba,
  con palabras en vez de números: así sirve también a quien ya lo conocía o lo jugó en «El Trilero».
- **Ejemplo «En redes» cambiado**: antes elegía la aplicación, no la persona, y no ilustraba bien la idea. El experimento famoso y el ejemplo del cargador, más cortos.
- **Rigor** (con búsqueda web, sobre el artículo original): Wason, correcto (de 29 personas, 22 dijeron primero una regla equivocada). **QA** (el mismo revisor): cinco obligatorios, hechos. Los mejores: varias reglas falsas acertaban
  las cinco palabras del final, y un doble toque contestaba también la siguiente.
- **Lector escéptico y pedagógica** (otro revisor, jugando sin saber la solución): seis obligatorios, hechos (las respuestas seguían siempre el orden sí-no-sí-no-sí; elogios de más por una sola prueba).
- **Relectura en voz alta** (un tercer lector): siete obligatorios, hechos. Entre ellos, otras tres reglas falsas que aún acertaban las cinco palabras. Las palabras definitivas y estos últimos retoques los he comprobado yo, no otro revisor.
- PR #101 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad y con un lector de pantalla real.

**KPIs antes → después**
- Falacias y sesgos con experimento 4 → 5 · la ficha, 15 → 15,7 de 16 pantallas (no alargarla) · fichas 79 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots; medido antes de los cambios). Audiencia: 10 visitas estimadas en 7 días.

**Siguiente**: preparar con Miguel el primer paso para darse a conocer en enero (`docs/DIFUSION.md`).

## 2026-12-27 (domingo, 6.ª revisión) · «Las piedras del mapache Toni», séptimo cuento animado, y listas de cuentos más cortas

**Hecho** (nada nuevo: un cuento que solo era texto pasa a cuento animado)
- **Cuento animado: «Las piedras del mapache Toni»** (/cuentos/las-piedras-del-mapache-toni/), sobre fijarse solo en lo que nos da la razón. Toni decide a primera hora que es un día de mala suerte. El niño le pone el jersey, salta en los charcos,
  guarda una piedra gris por cada cosa mala y una blanca por cada cosa buena, sopla las nubes hasta que sale el arcoíris y apuesta cuántas blancas habrá antes de contarlas. También se ve solo, en menos de 5 minutos. 97 frases grabadas y música propia.
- **Cambios en la historia, también en el cuento escrito:** Toni dice en voz alta cuántas grises lleva y nunca cuántas blancas; por eso cree que son «dos o tres» y son seis. A la mañana siguiente no hay charcos (gris), pero sí un montón de hojas (blanca).
- **Los cuentos animados ya no salen dos veces** en /cuentos/ ni en /para/peques/: arriba, los animados; debajo, los que son para leer en voz alta.
- **En los siete cuentos animados**: las respuestas dicen quién habla; al apagar y encender la voz se repite la frase correcta; y nadie cruza la escena volando la primera vez que sale.
- **Lector escéptico y pedagógica** (un solo revisor, sin haber visto la redacción): cinco obligatorios, hechos. El mejor: Toni celebraba cada piedra blanca y luego no se acordaba de ellas; ahora las señala Clara y él ni las mira. También se corrigió la actividad de los
  botes («los lunes siempre llueve» no se puede contar en una semana) en el cuento y en la guía.
- **QA y lectura en voz alta** (otro revisor): dos obligatorios, hechos (con las animaciones desactivadas, las salpicaduras se quedaban sobre las caras). Los arreglos posteriores los he comprobado yo, no un segundo revisor.
- No hay datos ni fuentes nuevos que verificar. PR #100 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: cómo suenan las voces, la música y los tres sonidos nuevos (piedra, charco y hojas), y el cuento en un móvil de verdad.

**KPIs antes → después**
- Cuentos que solo se leen 12 → 11 de 18 · animados 6 → 7 · /cuentos/ 9,5 → 6,6 y /para/peques/ 9,2 → 7,1 de 10 pantallas; la ficha, 12,2 → 13,6 de 16 · fichas 79 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas
  estimadas en 7 días.

**Siguiente**: preparar con Miguel el primer paso para darse a conocer en enero (`docs/DIFUSION.md`).

## 2026-12-27 (domingo, 5.ª revisión) · «El juicio del dragón», segundo caso: «Las lenguas azules»

**Hecho** (mejorar un juego que ya existe)
- **Segundo caso, «Las lenguas azules»** (/juegos/el-juicio-del-dragon/, unos 10 minutos). Brasa invita a sopa y al día siguiente medio pueblo tiene la lengua azul. Siete testigos: cuatro hacen trampa, dos razonan bien y una afirma algo que no es verdad.
  Trampas: generalización apresurada, apelación a la mayoría, petición de principio, hombre de paja y pendiente resbaladiza.
- **Forma nueva de jugar: enseñar el cuaderno.** Si alguien dice algo que un hecho desmiente, se le enseña ese hecho. Y el final se resuelve **comparando**: qué tomó cada uno y de qué color tiene la lengua. La jueza lo comprueba después con una prueba.
- Don Severo hace dos trampas distintas y hay que descubrir las dos. Fermín, que en el primer caso hacía trampa, aquí es un buen testigo.
- Los personajes sacan la lengua, hay una peluquera nueva (Berta), una mesa con lo que había en la fiesta y el reloj ha vuelto a la torre.
- Se elige caso al empezar y en el menú. Enlaces nuevos desde «Hombre de paja» y «Petición de principio».
- **Lector escéptico y pedagógica** (un solo revisor): 7 de 7 a ciegas y la causa; cinco obligatorios, hechos. **Rigor**: etiquetas y lógica correctas; tres obligatorios, hechos (coincidían con los del otro). El mejor hallazgo: la jueza decía que Piñón
  sabe de sopas «porque sale en la tele», justo la trampa del primer caso. **Lectura en voz alta** (otro revisor): sin obligatorios; cuatro sugerencias, hechas.
- **QA**: el primer caso sigue igual; un obligatorio, hecho (en móviles muy estrechos los botones tapaban las frases). También arreglado: con el tabulador ya no se sale uno del juego sin querer. Estos retoques los he comprobado yo, no un segundo revisor.
- PR #99 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad, con un lector de pantalla real y cómo suena.

**KPIs antes → después**
- Casos en «El juicio del dragón» 1 → 2 · juegos 7 y fichas 79 (sin cambios) · la página del juego, 4 → 4,5 pantallas; /juegos/ 7 y portada 8,8 de 10 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días.

**Siguiente**: lo que diga Miguel al jugarlo. Si no hay cambios, preparar con él el primer paso para darse a conocer en enero (`docs/DIFUSION.md`).

## 2026-12-27 (domingo, 4.ª revisión) · «El juicio del dragón»: un juego donde pensar es el juego

**Dos propuestas descartadas por Miguel hoy**: una clase preparada con la página de docentes rehecha (PR #97) y «A la caza del bulo», una persecución en 3D (PR #98): «demasiado dinámico; pone el foco en pulsar botones y no tanto en el pensamiento crítico y las falacias».
Aprendizaje: en un juego nuevo, reconocer trampas y razonar tiene que ser la forma de jugar, no una parada entre acción y acción. Y enseñar primero una partida corta antes de construirlo entero.

**Hecho**
- **«El juicio del dragón»** (/juegos/el-juicio-del-dragon/, desde 9 años, unos 10 minutos), elegido por Miguel entre tres ideas. Primer caso, completo. Se defiende a un dragón acusado de comerse el reloj del ayuntamiento. Cada testigo dice tres o cuatro frases, siempre a la vista y sin tiempo:
  se le pregunta, se protesta (y hay que decir por qué) o se le cree. Dos de los siete razonan bien, y uno de ellos no conviene a la defensa. Al final se decide, con los hechos del cuaderno, qué es lo más probable. Trampas: causa falsa, ad hominem, apelación a la autoridad, rumor y falso dilema; cierra con la carga de la prueba.
- **Dibujo propio para los 10 recursos** (de la PR #97, a petición de Miguel); el KPI «sin dibujo» los cuenta desde hoy.
- El juego sale el primero en /juegos/ y en la portada (sustituye allí a «El poto mustio», que sigue en /juegos/).
- **Rigor, lector escéptico, pedagógica y lectura en voz alta** (un solo revisor): las falacias, correctas; once obligatorios, hechos (pistas que daban mal la instrucción, una testigo que se contradecía y un destripe del final). Acertó todo a la primera, así que los motivos malos ahora tientan más.
- **QA** en dos rondas: ocho obligatorios, hechos (sobre todo, que tocar deprisa elegía sin querer). Los últimos retoques los he comprobado yo.
- PR #96 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: en un móvil de verdad, con un lector de pantalla real y cómo suena.

**KPIs antes → después**
- Juegos 6 → 7 · recursos con dibujo 0 → 10 de 10 · fichas 79 (sin cambios) · portada 8,8 → 8,8, /juegos/ 6,4 → 7 y /recursos/ 4,6 → 5,2 de 10 pantallas · enlaces rotos 0 · demasiado largas 0 ✅. Audiencia: 10 visitas estimadas en 7 días.

**Siguiente**: lo que diga Miguel al jugarlo. Si gusta, un segundo caso con otras falacias.

## 2026-12-27 (domingo, 3.ª revisión) · Reto del día: 16 casos nuevos, y a veces no hay trampa

**Hecho** (ninguna ficha nueva: mejorar algo que ya existe)
- **16 casos nuevos en el Reto del día** (/reto/), uno cada dos días del 30 de diciembre al 29 de enero. Desde mañana solo quedaban casos que ya están en /practica/. Van desde un batido de plátano, queso y gominolas hasta
  alguien que juega al Reto y cree que los sesgos ya no le afectan.
- **Pregunta nueva: «¿Hay trampa?»**, en ocho de ellos. En cuatro la respuesta es «Ninguna: razona bien». Quien aprende falacias tiende a verlas en todas partes; reconocer un buen razonamiento también es pensar críticamente.
- **Fallo corregido**: el orden de los días se calculaba con las listas de /practica/. Al añadir allí un caso se movían los retos, y desde el 28 se habrían movido también los de días ya jugados. Ahora el orden está escrito a mano y la compilación avisa si falta un caso.
- **Modo de revisión** solo en la vista previa: `/reto/?revisar=2026-12-30` enseña juntos los casos que aún no han llegado, con su fecha.
- **Lector escéptico**: 16 de 16 a ciegas; seis obligatorios, hechos. Entre ellos, la lubina podía ser barata de verdad para ese restaurante y el encargado que presumía de croquetas quizá estaba dando una excusa válida (ahora es una pastelería).
- **Rigor y pedagógica** (un solo revisor): soluciones y cuentas correctas; siete obligatorios de redacción, hechos.
- **Relectura en voz alta** de la versión corregida, por un lector nuevo: un obligatorio (el truco de la lubina aconsejaba lo que Félix ya había hecho) y tres sugerencias, hechos. Estos últimos retoques los he comprobado yo.
- **QA**: sin fallos; los días ya jugados enseñan el mismo caso que antes. Hecha una de sus sugerencias (el texto de compartir).
- PR #95 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**KPIs antes → después**
- Casos del Reto 70 → 86 (propios 14 → 30); da la vuelta el 22 de febrero → 10 de marzo · /reto/ 4,7 de 20 pantallas · fichas 79 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots; medido antes de
  los cambios, no incluye /reto/). Audiencia: 10 visitas estimadas en 7 días.

**Siguiente**: preparar con Miguel el primer paso para darse a conocer en enero (`docs/DIFUSION.md`).

## 2026-12-27 (domingo, 2.ª revisión) · «El misterio del bocadillo de la osa Olga», sexto cuento animado

**Hecho** (nada nuevo: un cuento que solo era texto pasa a cuento animado)
- **Cuento animado: «El misterio del bocadillo de la osa Olga»** (/cuentos/el-bocadillo-de-la-osa-olga/), sobre acusar a alguien por lo que es y no por lo que ha hecho. El niño dice de quién sospecha, desentierra a la topo Mía,
  distingue qué es una pista, mira en la cesta de Leo, sigue veinte migas, encuentra una pluma y reparte manzanas. También se ve solo, en unos 4 minutos. 86 frases grabadas.
- **Cambios en la historia, también en el cuento escrito y en la guía:**
  - Antes bastaba con ver a la gaviota para darla por culpable. Ahora Mía le pregunta primero, y ella lo cuenta y se disculpa.
  - El conejo vuelve a caer («¡las gaviotas siempre roban!») y Mía repite su pregunta: así no se cambia un prejuicio por otro.
  - Leo dice cómo se ha sentido y los demás le piden perdón.
  - Final con broma: Olga cree que le han robado el sombrero, y lo lleva puesto desde la primera escena.
- **Lector escéptico y pedagógica** (un solo revisor, sin haber visto la redacción): cuatro obligatorios, hechos. Entre ellos, señalar a la gaviota por su barriga repetía el error que el cuento critica: ahora la delatan las migas
  del pico. También se aplicaron sus seis sugerencias.
- **QA** (otro revisor): dos obligatorios, hechos (el bocadillo del final quedaba tapado y el aro que invita a tocar el montículo caía fuera). Los arreglos posteriores los he comprobado yo, no un segundo revisor.
- No hay datos nuevos que verificar. PR #94 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: cómo suenan las voces y la música (un programa ha comprobado que las frases se entienden) y el cuento en un móvil de verdad.

**KPIs antes → después**
- Cuentos que solo se leen 13 → 12 de 18 · animados 5 → 6 · /cuentos/ 9,6 → 9,5 y /para/peques/ 9,3 → 9,2 de 10 pantallas; la ficha, 8,6 → 11,4 de 16 · fichas 79 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ ·
  Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días (una sola carga registrada).

**Siguiente**: casos nuevos para el Reto del día, que da la vuelta el 31 de enero.

## 2026-12-27 (domingo) · Puntería a ciegas en «Falacia del francotirador», un dibujo para cada cuento y revisión de la semana

**Hecho** (ninguna ficha nueva: mejorar las que hay)
- **«Falacia del francotirador» empieza con un experimento** (/falacias/falacia-del-francotirador/; `src/components/Diana.astro`; desde 9 años). Se tiran 5 bolas de pintura con los ojos vendados y se pinta una diana
  alrededor de cada mancha: 5 de 5 en el centro. Luego se vuelve a tirar con las dianas ya pintadas, y casi ninguna acierta. El azar es de verdad. Sin JavaScript queda la explicación escrita.
- **Miguel, al probar la primera versión** (30 bolas y una sola diana grande): parecía mala puntería. Rehecho. Un lector nuevo lo jugó sin conocer el cambio: dos obligatorios, hechos (se veían aciertos que no se
  contaban y una frase inexacta). Aprendizaje: antes de proponer un experimento, mirar solo las imágenes, sin leer, y ver si dicen lo que queremos.
- **Dibujos propios para los 13 cuentos sin animar**, en /cuentos/, /para/peques/ y la cabecera de cada cuento. Los animados enseñan su portada en los listados.
- **Arreglo para iPhone y iPad antiguos** (iOS anterior a 16.4): no entendían cómo se escribían los estilos adaptados al móvil. Corregido en `astro.config.mjs` para toda la web.
- **Rigor** (sin haber visto la redacción): fuentes y datos, correctos (Thompson y Gilovich no se pudieron leer enteros). Dos obligatorios, hechos («muchas menos» exageraba y un texto invitaba a tirar cuando ya no había botón). También se
  aclara en la caja de Snow que contó fallecidos y que el brote ya estaba bajando.
- **Lector escéptico y pedagógica** (un solo revisor): los 13 animales, reconocidos a ciegas. Dos obligatorios, hechos: la explicación se perdía si la primera repetición salía con suerte, y una frase confundía.
- **QA**: sin fallos en el juego ni en los dibujos; el obligatorio (volver a medir el largo de las páginas), hecho. Los retoques finales (textos, mapache y marmota) los he comprobado yo, no un segundo revisor.
- PR #93 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: el arreglo en un iPhone antiguo de verdad.

**KPIs antes → después**
- Cuentos con dibujo o portada en los listados 0 → 18 de 18 · fichas con experimento para tocar 3 → 4 · /cuentos/ 8,6 → 9,6 y /para/peques/ 8,4 → 9,3 de 10 pantallas; la ficha, 13,4 → 14,4 de 16 · fichas 79 (sin cambios) ·
  enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días (una sola carga registrada).

**La semana (21 al 27 de diciembre)**
- Fichas 74 → 79 · páginas 106 → 126 · ideas clave con puerta de entrada, 32 de 32 toda la semana · seis juegos en /juegos/, cinco cuentos animados con voces, cuatro experimentos y un dibujo en cada falacia, sesgo, historia, libro y cuento.
- Lo que no se mueve: la audiencia. Seis cargas registradas en 30 días.
- **Revisión de los KPIs** (`docs/KPIS.md`): dos datos nuevos sin meta (cuentos que solo se leen, 13 de 18; experimentos, 4) y «Páginas por visita» no sale en rojo con menos de 100 cargas al mes.
- **Prioridades de la semana que viene**: 1) «El misterio del bocadillo de la osa Olga», animado; 2) preparar con Miguel el primer paso para darse a conocer en enero (`docs/DIFUSION.md`); 3) casos nuevos para el Reto del día, que da la vuelta el 31 de enero.

**Siguiente**: «El misterio del bocadillo de la osa Olga» como cuento animado.

## 2026-12-26 (sábado, 5.ª revisión) · El remedio que nunca falla: «Olvido de la regresión a la media», y «El faro», jugado entero

**Hecho**
- **Ficha nueva: «Olvido de la regresión a la media»** (/sesgos/olvido-de-la-regresion-a-la-media/; adolescentes y adultos). Explica por qué tras un día malísimo casi cualquier remedio parece funcionar. Solo estaba en el
  glosario. Empieza con un **experimento para tocar** (`src/components/Remedio.astro`): se elige un remedio (bronca, plátano, calcetines rojos o nada) para los 5 peores de un equipo, y casi siempre mejoran, porque el juego no
  hace caso al remedio. El azar es de verdad: si alguna vez no mejoran (1 de cada 55), el texto lo dice. Sin JavaScript queda la explicación escrita.
- Con su dibujo, dos casos de práctica (el botón de Rosa y el espejo del aparcamiento) y enlaces desde «Causa falsa», «Falacia del jugador», el libro de Kahneman y el glosario.
- **«El faro de las trampas», jugado entero por primera vez** (móvil, ordenador y solo teclado). Se termina bien. Arreglado:
  - Al pasar el lápiz sin frotar se guardaba la pista clave sin enseñar lo que decía.
  - Dos explicaciones tras un fallo no correspondían a la frase elegida.
  - Se podían ganar plumas repitiendo la misma pregunta, y borrar un fallo saliendo y volviendo.
  - «Empezar de nuevo» borraba la partida sin avisar.
  - También: el botón final quedaba tapado, el corcho en el móvil pequeño iba en una sola columna, el teclado perdía el sitio, el puerto apunta que la sirena tampoco sonó a las 22:00, y Carmela ya no sonríe al hablar del difunto.
- **Rigor** (sin haber visto la redacción): las tres fuentes, confirmadas; el artículo de 1973 se leyó en su versión previa de 1972. Dos cambios obligatorios, hechos.
- **Lector escéptico y pedagógica** (un solo revisor para las dos, sin haber visto la redacción): cinco obligatorios, hechos. Entre ellos, la actividad de los dados podía enseñar lo contrario y el megáfono del dibujo estaba al revés.
- **QA de «El faro»**, en dos rondas: tres obligatorios, hechos. El experimento y los retoques finales los he comprobado yo, no un segundo revisor.
- PR #92 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: «El faro» en un móvil de verdad y cómo suena.

**KPIs antes → después**
- Fichas 78 → 79 · sesgos 14 → 15, todos con práctica y dibujo · /sesgos/ 6,5 → 6,8 de 10 pantallas; la ficha, 13,3 de 16 · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots).
  Audiencia: 10 visitas estimadas en 7 días (una sola carga registrada).

**Siguiente**: resumen de la semana y revisión de los KPIs (domingo).

## 2026-12-26 (sábado, 4.ª revisión) · El pódcast de los que triunfan: un experimento para tocar, y dibujos en historias y libros

**Hecho** (ninguna ficha nueva: mejorar las que hay)
- **«Sesgo del superviviente» empieza con un experimento** (/sesgos/sesgo-del-superviviente/; `src/components/Podcast.astro`). Un pódcast inventado entrevista a las 10 personas que viven de su canal: 8 madrugan.
  ¿Madrugar ayuda? Se pregunta a las otras 90 y luego se prueban dos finales: en uno madrugar no se nota y en el otro sí, y el pódcast es idéntico en los dos. Sin JavaScript queda la cuenta escrita.
  Sustituye al párrafo de los consejos de famosos, que decía lo mismo.
- **Diez viñetas propias**: las 6 historias y los 4 libros (nunca la portada del libro). El KPI «sin dibujo» cuenta ahora también historias y libros, y la guía de estilo lo pide para las nuevas.
- **Arreglo**: la ficha de Piltdown se salía por la derecha en el móvil por una dirección web larga en las fuentes (ya pasaba antes). Corregido para todas las fichas.
- **Rigor y pedagógica** (sin haber visto la redacción): las cuentas, rehechas y correctas; tres cambios obligatorios de texto, hechos. No hay datos reales nuevos que verificar.
- **Lector escéptico**: 9 de 10 dibujos reconocidos a ciegas. Uno obligatorio: en el de Franklin, el chico tocaba el árbol «magnetizado», al revés que en la historia. Redibujado.
- **QA**: dos obligatorios, hechos (Piltdown y que la respuesta del experimento podía quedar por debajo de la pantalla).
- Los retoques finales y los tres dibujos rehechos (Franklin, Piltdown y «El arte de pensar») los he mirado yo, no un segundo revisor.
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**KPIs antes → después**
- Historias y libros con dibujo 0 → 10 de 10 · fichas 78 (sin cambios) · la ficha, 14,2 → 15,1 de 16 pantallas; /historias/ 2,8 → 3,1 y /libros/ 2,5 → 2,7 de 10 · enlaces rotos 0 · demasiado largas 0 ✅ ·
  Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia: 10 visitas estimadas en 7 días (una sola carga registrada).

**Siguiente**: resumen de la semana y revisión de los KPIs (domingo).

## 2026-12-26 (sábado, 3.ª revisión) · «Olvido de la tasa base»: por qué una buena alarma puede acusar a inocentes

**Hecho**
- **Ficha nueva: «Olvido de la tasa base»** (/sesgos/olvido-de-la-tasa-base/; adolescentes y adultos). Ninguna ficha explicaba los falsos positivos. Empieza con un **experimento para tocar**: un detector de
  textos hechos con IA, inventado, que acierta 9 de cada 10 marca 18 trabajos, entre ellos el de Alba. Quien lee dice cuántos cree que son de tramposos, ve que son 9 de 18 y cambia cuántos
  alumnos usan IA. Componente `Detector.astro`; sin JavaScript queda la cuenta escrita.
- Con su dibujo, dos casos de práctica (el arco de la biblioteca y el pájaro de Martín), «Falso positivo» en el glosario y enlaces desde «Sesgo de disponibilidad» y el libro de Kahneman.
- **Rigor** (sin haber visto la redacción): las cinco fuentes, confirmadas con búsqueda web (los originales completos de 1973, 1978 y 1996 no se pudieron leer: se usaron resúmenes y estudios posteriores). Dos cambios
  obligatorios, hechos: a Koehler (1996) se le atribuía algo que su resumen no dice, y el caso del arco tenía un fallo de lógica.
- **Lector escéptico**: nueve cambios obligatorios, hechos. Entre ellos: faltaba decir que el trabajo era sin IA; en el caso del pájaro, Martín podía tener razón; y el aviso del banco no prevenía de las estafas por mensaje.
- **Pedagógica**: siete obligatorios, hechos; el principal, quitar 9-12 del público (es densa en números para esa edad).
- **QA**: nada obligatorio; hechas tres de sus cuatro sugerencias (los botones ya no se mueven al pulsarlos y el lector de pantalla anuncia las cifras). Los retoques finales los he mirado yo, no un segundo revisor.
- **Miguel, tras leerla: «falsa alarma» no es lo mismo que «falso positivo».** En textos técnicos se usan como sinónimos, pero en el habla corriente una falsa alarma es un susto que acaba en nada, y un trabajo mal
  marcado no es eso. Ahora la ficha, el experimento, la práctica y el glosario dicen «falso positivo» o «por error», y la tasa base está definida de otra forma. Releído por un revisor nuevo.
- **Miguel, segunda lectura: no se entendía el planteamiento.** El experimento pedía una probabilidad antes de enseñar nada. Rehecho: primero se ven los 100 trabajos (10 con trampa y 90 sin ella), se pregunta cuántos
  de los marcados serán de tramposos y luego se ven los 18 marcados. Probado por un lector nuevo, que lo ha entendido y ha encontrado una ambigüedad en los botones, corregida. Aprendizaje: las ideas con números, enseñarlas antes
  de preguntar, y contar personas en lugar de probabilidades.
- PR #90 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**KPIs antes → después**
- Fichas 77 → 78 · sesgos con práctica y con dibujo 100 % · /sesgos/ 6,1 → 6,4 de 10 pantallas; la ficha, 15 de 16 · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots).
  Audiencia: 10 visitas estimadas en 7 días (una sola carga registrada).

**Siguiente**: resumen de la semana y revisión de los KPIs (domingo).

## 2026-12-26 (sábado, 2.ª revisión) · Un dibujo para cada falacia y cada sesgo

**Hecho** (ninguna ficha nueva: que las que hay entren por los ojos)
- **39 viñetas propias**, una por falacia (26) y por sesgo (13), en /falacias/, /sesgos/ y arriba de cada ficha. Cada una cuenta la idea: el anzuelo dentro de la pregunta, la serpiente que se
  muerde la cola, la tercera puerta que nadie menciona. Están en `src/data/dibujos.ts` (componente `DibujoFicha.astro`).
- El sesgo del superviviente no lleva el avión con puntos rojos: la propia ficha explica que es una ilustración moderna de un relato simplificado. Lleva la nevera de la abuela.
- **Lector escéptico, a ciegas** (sin títulos): 34 de 39 reconocidas sin duda. Dos cambios obligatorios, hechos (falsa equivalencia: no se leía el «=»; falacia genética: parecía un *ad hominem*), y nueve
  sugerencias, también hechas (p. ej. en «Pendiente resbaladiza» solo es real la primera bola; las demás van punteadas). Los dibujos corregidos los he mirado yo, no un segundo revisor.
- **QA**: sin fallos obligatorios. Ningún solape en las 39 fichas en siete anchos de pantalla, ni al imprimir; el resto de la web, igual que antes.
- KPI nuevo: «Falacias y sesgos sin dibujo» (0). Añadido a la guía de estilo de CLAUDE.md que una falacia o un sesgo nuevo lleve su dibujo.
- No hay datos nuevos que verificar. PR #89 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**KPIs antes → después**
- Fichas de falacias y sesgos con dibujo 0 → 39 de 39 · /falacias/ 7,3 → 9,0 y /sesgos/ 5,2 → 6,1 de 10 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100 (el 96, el antirrobots).
  Audiencia: 10 visitas estimadas en 7 días (una sola carga registrada).

**Siguiente**: resumen de la semana y revisión de los KPIs (domingo); dibujos para cuentos, historias y libros.

## 2026-12-26 (sábado) · «El canguro Simón», quinto cuento animado, y un fallo de lógica corregido

**Hecho** (nada nuevo: un cuento que solo era texto pasa a cuento animado)
- **Cuento animado: «El canguro Simón y los pañuelos de colores»** (/cuentos/el-canguro-simon-y-los-panuelos/), sobre el sesgo de grupo. El niño saca los pañuelos de la caja, pinta el pez
  de Rocío con sus veinte burbujas (el mismo que luego Simón llama «normalito»), adivina qué dirá Simón, descubre qué ha cambiado comparando un «antes» y un «ahora», y al final pinta
  su propio dibujo para el mural. También se ve solo, en algo menos de 4 minutos. 70 frases grabadas.
- **Cambio en la historia, también en el cuento escrito y en la guía.** Antes, en el segundo sorteo Simón pasaba a los verdes y seguía prefiriendo a los amarillos: eso no es favorecer a
  tu equipo. Ahora Rocío lleva verde las dos veces y quien cambia de equipo es Simón: su pez pasa de «normalito» a «superchulísimo», y el dibujo de Mateo, al revés.
- Los pañuelos se distinguen también sin ver los colores: lunares el amarillo, rayas el verde.
- Actividad para casa o clase, redactada más clara (caja y guía).
- **En los cinco cuentos animados:** una nube invisible se tragaba algunos toques en el dibujo. Arreglado en el motor común.
- Tarjetas de cuentos animados, preparadas para cinco: en una fila en pantallas anchas; en el móvil, la última ocupa la fila.
- Lector escéptico, pedagógico y QA (sin haber visto el trabajo): ocho cambios obligatorios, hechos. Entre ellos, los pañuelos que quedaban en la caja no cuadraban con los que
  se habían sacado, y la pregunta clave dependía solo de la memoria. No hay datos nuevos que verificar.
- PR #88 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: cómo suenan las voces y la música (un programa ha comprobado que las frases se entienden) y el cuento en un móvil de verdad.

**KPIs antes → después**
- Cuentos animados 4 → 5 · fichas 77 y juegos 6 (sin cambios) · /cuentos/ 8,2 → 8,6 y /para/peques/ 7,9 → 8,4 de 10 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ ·
  Lighthouse 100/100/96-100/100 (el 96, el antirrobots). Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: resumen de la semana y revisión de los KPIs (domingo); un dibujo por ficha en los listados.

## 2026-12-25 (viernes, 5.ª revisión) · Sonidos de verdad en cinco juegos y una urraca que parece urraca

**Hecho** (nada nuevo: mejorar los juegos que ya hay)
- **Fuera los pitidos de los cinco juegos que aún los tenían.** Todo son grabaciones (CC0) e instrumentos grabados; origen en `public/juegos/sonidos/CREDITOS.md`.
  - *El Trilero*: cubiletes que se posan y se arrastran, monedas al encontrar la bola, tictac en la ruleta y en la cuenta atrás.
  - *La Bruma*: el soplo del viento cuando la bruma alcanza a otro vecino.
  - *Ya que estamos…*: la cámara de fotos, y cada escena del corto suena a lo que es (lluvia, viento, salto en el charco, pájaros cuando sale el sol).
  - *El poto mustio*: el «chof» de la tierra empapada y las páginas del libro y del cuaderno.
  - *El faro de las trampas*: sirena de niebla (tuba y trombón), pasos, chimenea, mar y el lápiz al frotar la hoja.
- **La urraca, redibujada** en la portada y en El Trilero: se confundía con un pingüino.
- **El Trilero**: hay que probar tres tríos distintos antes de decir la regla, y las respuestas ya quedan a la vista en el móvil (antes salían por debajo de la pantalla).
- Motor común en `public/juegos/sonidos/sonido.js`; si no carga, el juego sigue sin sonido.
- QA y revisión de textos, sin haber visto el trabajo: 3 avisos obligatorios y 4 sugerencias, todo resuelto. Entre ellos: el tictac seguía al cambiar de pestaña, y el libro del
  poto sonaba más alegre con la búsqueda buena que con la otra. La 3.ª ronda de cubiletes no se delata por el sonido.
- PR #87 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: cómo suena (aquí no se puede escuchar: se han medido volumen, duración y tono, y cuándo salta cada sonido) y los juegos en un móvil de verdad. En La Bruma y El faro no
se ha jugado una partida entera; sí las acciones que hacen sonar algo.

**KPIs antes → después**
- Juegos con pitidos 5 → 0 · fichas 77 y juegos 6 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100 en portada, listados y 9-12. Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: «El canguro Simón» como cuento animado.

## 2026-12-25 (viernes, 4.ª revisión) · «La encuesta del brócoli», cuarto cuento animado

**Hecho** (nada nuevo: un cuento que solo era texto pasa a cuento animado)
- **Cuento animado: «La encuesta del brócoli»** (/cuentos/la-encuesta-del-brocoli/), sobre la generalización apresurada. El niño dice qué cree, cuenta a cuántos ha preguntado
  Bruno, decide a quién preguntar después, pone cada piedra en su cesta (también tocando la cesta del dibujo), ayuda con la cabra que se come el cartel, cuenta las piedras y pone la suya
  (o ninguna, si no lo ha probado). También se ve solo, en unos 4 minutos. 80 frases grabadas, con una voz para cada personaje.
- **Final nuevo**, también en el cuento escrito: mamá pregunta si le gusta y Bruno contesta que todavía no, que tiene la boca llena. Nadie obliga a comer.
- **Caja para adultos reescrita**, más clara, y guía de docentes ajustada.
- **Los cuentos animados, en cuadritos** en /cuentos/ y /para/peques/ (dos por fila en el móvil): con cuatro, la lista grande empujaba todo hacia abajo.
- En los móviles pequeños, las opciones de los cuentos animados ocupan menos y se ve mejor el dibujo (los cuatro cuentos).
- En «Para jugar» de la portada entra este cuento y sale «La morsa» (sigue en /cuentos/ y /para/peques/).
- Lector escéptico y pedagógico (sin haber visto el trabajo): 20 avisos obligatorios, contando repetidos, todos resueltos. El principal: las ardillas no salían con la boca llena justo cuando
  contestaban, y esa es la pista del cuento. También: nadie explicaba por qué volver por la tarde.
- QA: partidas completas en varios tamaños de pantalla, con teclado, tocando el dibujo, con toques repetidos y viéndolo solo; sin errores ni frases mudas. Los otros tres cuentos, repasados.
- PR #86 aprobada por Miguel y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: cómo suenan las voces (un programa ha comprobado que se entienden; la menos clara, «¡Puaj!») y el cuento en un móvil de verdad.

**KPIs antes → después**
- Cuentos animados 3 → 4 · fichas 77 y juegos 6 (sin cambios) · /cuentos/ en 8,2 y /para/peques/ en 7,9 de 10 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100/100/96-100/100
  (el 96, el antirrobots). Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: cambiar los pitidos de El Trilero y La Bruma por sonidos grabados; después, «El canguro Simón» animado.

## 2026-12-25 (viernes, 3.ª revisión) · Haz tu propio corto en «Ya que estamos…» y voces grabadas en «Galletas»

**Hecho** (nada nuevo: dos juegos que ya había, mejorados)
- **«Ya que estamos…»: quien juega hace su propio corto.** Elige color y nombre del dinosaurio, lo arrastra, le cambia el gesto, hace las fotos y ve moverse su escena. Cada medio día de
  rodaje es una escena distinta (lluvia, viento, charco, sol). Así, dejarlo cuesta de verdad: el coste hundido se nota, no solo se lee. Quien tenga prisa puede pedir que lo haga Leo. Los
  siete finales y las cuentas no cambian.
- **«El misterio de las galletas»: fuera la voz robótica y los pitidos.** 439 frases grabadas, con una voz para cada personaje. Tocando la cara de quien habla se repite lo que ha dicho.
  Las tarjetas de quienes todavía pueden ser brillan, para quien no sabe leer. Instrucciones más cortas. Las tres pistas y los seis sospechosos caben en la pantalla del móvil.
- **Arreglo en los cuentos animados y en Galletas:** en iPhone y iPad con sistema anterior a marzo de 2023 podían no arrancar (deducido del código; sin probar en uno).
- Lector escéptico, pedagógico y QA (ninguno había visto el trabajo): 12 cambios obligatorios y 6 fallos técnicos, corregidos. Entre ellos: el final bueno se veía con lluvia
  aunque el texto decía que salía el sol, y una frase ponía en boca de quien juega algo que quizá no pensaba.
- PR #84 y #85 aprobadas por Miguel y publicadas. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**Sin comprobar**: cómo suenan las voces (un programa ha comprobado que se entienden) y los juegos en un móvil de verdad.

**KPIs antes → después**
- Fichas 77 y juegos 6 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse de las páginas tocadas 100/100/96-100/100 (el 96, el antirrobots). Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: «La encuesta del brócoli» como cuento animado.

## 2026-12-25 (viernes, 2.ª revisión) · Sonidos y música de verdad en los cuentos animados

**Hecho** (Miguel: las voces están mejor, pero los ruidos y las risas suenan muy artificiales)
- Fuera todos los ruidos hechos con pitidos. Grillos, bocado, soplo y «plop» son grabaciones reales; la clase que grita «¡El alto!» está hecha con las voces de los personajes.
- La narración ya no lee risas ni ruidos («ja, ja», «cri, cri», «fffff», «ñam»): siguen escritos, pero no se dicen.
- La música de fondo y las notas se tocan con piano y violonchelos grabados. Ya no suena un arpegio cada vez que habla un personaje.
- Todo es CC0; el origen de cada sonido está en `public/cuentos-animados/sonidos/CREDITOS.md`.
- El canto del gallo es una grabación real de BigSoundBank (CC0) que ha descargado Miguel.
- QA: los tres cuentos vistos enteros con voz, sin frases mudas ni errores. **Sin comprobar**: cómo suena (aquí no se puede escuchar).
- PR #84 aprobada por Miguel y publicada.

**Siguiente**: voces nuevas en «El misterio de las galletas».

## 2026-12-25 (viernes) · «Los dos tarros de la rana Rita», tercer cuento animado, y arreglos en cuatro juegos

**Hecho**
- **Cuento animado: «Los dos tarros de la rana Rita»** (/cuentos/los-dos-tarros-de-la-rana-rita/). El niño dice qué tarro cree que tiene más nueces, decide si grita con los demás
  o mira los tarros, y luego saca las nueces una a una: 12 en el alto y 20 en el gordo. Después comprueba la piña y la pluma y cuenta galletas. También se
  ve solo (unos 3 minutos).
- Cambios en el cuento escrito para que cuadre: los tarros son de barro, las galletas son cuatro y cuatro, y al final tocan a dos cada uno (antes, los primos se quedaban sin nada).
- Lector escéptico y pedagógico: diez cambios obligatorios, hechos. El principal: con los primeros dibujos se veía que el tarro gordo tenía más, y la clase parecía tonta. Ahora el
  alto es altísimo y no se ve lo que hay dentro. Gus responde a lo que dijo el niño, sea lo que sea.
- **Jugados enteros los cuatro juegos que faltaban** y arreglado lo encontrado:
  - *El misterio de las galletas*: ya no se gana tocando tarjetas al azar. Hay que decir qué pista no encaja (o «Puede ser»). Clea ya parece una tortuga.
  - *El Trilero*: el final pasa de casi 8 pantallas a menos de 3; el aviso de puntos ya no tapa respuestas; quien se queda sin tiempo ve «Sin respuesta» y no «Resististe».
  - *Ya que estamos…*: ya no ofrece «mirar dos cosas» cuando no queda ninguna; las caras cambian si el fin de semana va mal.
  - *El poto mustio*: la mesa ya no flota.
  - En los cuatro, un doble toque ya no contesta lo que acaba de aparecer.
- QA: 600 misterios de las galletas resueltos por un programa sin incoherencias, 190 toques dobles en «Ya que estamos…» y una revancha entera de El Trilero sin saltos, cuento
  entero solo con teclado y en cinco tamaños de pantalla.
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

- **Correcciones de Miguel sobre los cuentos animados (mismo día):**
  - *El gallo Ramón*: no tenía lógica que no pudiera ir a la playa, a la feria o a la boda, porque podía cantar y marcharse después. Ahora lo que no puede hacer es **dormir hasta
    tarde**. Al final duerme, el sol sale sin él y el niño elige con qué sueña. Cambiado en el cuento animado y en el escrito.
  - *La voz era muy robótica y aburría*: fuera la voz del móvil. Cada frase está grabada con una voz neuronal, distinta para cada personaje y para quien narra, en los tres cuentos.

**Sin comprobar**: cómo suenan las voces (aquí no se puede escuchar; un programa ha comprobado que las palabras se entienden).

**KPIs antes → después**
- Cuentos animados 2 → 3 · fichas 77 y juegos 6 (sin cambios) · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse de las páginas tocadas 100/100/96-100/100 (el 96, el antirrobots). Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: «Ya que estamos…», que el jugador haga su propio corto (idea en el backlog); después, «La encuesta del brócoli» animada.

## 2026-12-24 (jueves, 6.ª revisión) · «El gallo Ramón», segundo cuento animado

**Hecho** (Miguel aprueba el formato y la PR #82, publicada)
- **Cuento animado: «El gallo Ramón y el sol dormilón»** (/cuentos/el-gallo-ramon-y-el-sol/). El niño hace cantar a Ramón y ve salir el sol, dos mañanas seguidas. Luego hace las
  dos pruebas: cantar en mitad de la noche (antes dice qué cree que pasará) y taparse el pico hasta que amanece. Elige el viaje de Ramón: playa, feria o
  boda. También se ve solo, como un corto de unos 3 minutos. El cuento escrito sigue debajo.
- Lector escéptico y pedagógico: cinco cambios obligatorios, hechos. El principal: la prueba de noche se veía igual que las mañanas normales, y así
  contestar «sí, saldrá» era lo lógico. Ahora las mañanas ya clarean.
- **Motor común** para los cuentos animados, con el de la morsa pasado a él. Un doble toque ya no se salta escenas (en los dos cuentos).

**Sin comprobar**: la voz y la música, en un móvil de verdad.

**Siguiente**: «Los dos tarros de la rana Rita» en este formato; jugar enteros los demás juegos.

## 2026-12-24 (jueves, 5.ª revisión) · «El faro de las trampas» y el primer cuento animado

(En la misma propuesta que la 4.ª, la PR #82.)

**Hecho** (petición de Miguel del 24-12)
- **Juego nuevo de Miguel: «El faro de las trampas»** (/juegos/el-faro-de-las-trampas/; desde 9 años; unos 30 min). Cada trampa cazada enlaza a su ficha,
  y las doce fichas enlazan al juego. Letras servidas desde la propia web (antes, desde Google). Cambios tras la revisión de rigor y lector escéptico: la coartada
  del alcalde ya se puede comprobar (Carmela oye el portazo a las 21:10); se aclara que no había nadie más en la isla; la primera frase del
  segundo argumento del alcalde también era una trampa; en el móvil no se veía la explicación al fallar; al volver, el botón grande es «Seguir donde lo dejé».
  La historia trata de una muerte, sin violencia: decisión de Miguel; la página lo avisa.
- **Primer cuento animado: «La morsa que nunca vino»** (/cuentos/la-morsa-que-nunca-vino/). Miguel avisa de que los cuentos solo de texto no interesan. El
  niño lleva la noticia de un animal a otro y ve cómo cambia, le pone el sombrero a la morsa y luego sigue el rastro hasta quien lo dijo primero. También
  se ve solo, como un corto de unos 3 minutos. Dibujos, animación, música y sonidos propios; voz del dispositivo. El cuento escrito sigue debajo. Lector escéptico y
  pedagógico: apto con seis cambios obligatorios, hechos. Va arriba en /cuentos/ y /para/peques/, y en la portada.
- **Regla nueva en CLAUDE.md:** los cuentos nuevos, nunca solo texto.
- En «Para jugar» de la portada entran los dos nuevos y salen ¿Te la cuelan? y El Trilero (siguen en /juegos/, /practica/ y las páginas por edad).

**Sin comprobar**: la voz y la música, en un móvil de verdad.

**Siguiente**: si gusta el formato, pasar a cuento animado «El gallo Ramón y el sol dormilón».

## 2026-12-24 (jueves, 4.ª revisión) · Una portada con dibujos y una ciudad de verdad en La Bruma

**Hecho** (petición de Miguel del 24-12: mejorar lo que ya hay y que la web sea más bonita; ninguna pieza nueva)
- **Portada rediseñada.** Era todo texto. Ahora abre con una viñeta propia: la urraca vende una planta mustia («lo dice todo el mundo») y el
  erizo pregunta «¿Y cómo lo sabes?». Justo debajo, el reto rápido. Dibujos en las tarjetas por edad y en los juegos (entra El Trilero);
  secciones en dos columnas en el móvil; «Lo último» pasa de seis fichas a tres; el buscador baja a «Secciones».
- **«Un reto rápido» se juega tocando** (portada, 9-12, adolescentes y adultos): antes era una lista que no se podía pulsar. Sin JavaScript sigue
  funcionando con «Ver la solución».
- **La Bruma, con ciudad nueva.** Era un suelo casi vacío. Ahora hay cuatro barrios (Las Huertas, Las Torres, El Puerto y El Mercado), aceras, pasos
  de peatones, tiendas, puestos, coches, barcos y vecinos distintos. Los edificios que tapan al jugador se transparentan, la linterna ilumina
  el suelo y, si el dispositivo va lento, el juego quita sombras solo. Las frases y las reglas no cambian.
- **Arreglos pequeños:** «el que más goles mete»; en el caso de Álvaro (sesgos) se explica también por qué no es disponibilidad.
- Lector escéptico y pedagógico (sin haber visto el trabajo): apto con un cambio obligatorio (el suelo cambiaba de color en las esquinas),
  corregido, y nueve sugerencias, ocho aplicadas. QA: una partida automática ganada en cada nivel, cinco anchos de pantalla, sin JavaScript y teclado.
  No se ha probado en un móvil real.
- Vistos los cinco juegos (pantalla inicial; entera solo La Bruma): los otros cuatro tienen mejor aspecto. Sin *issues* de lectores. PR #54 sin tocar.
  No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**KPIs antes → después**
- Portada 8,9 → 8,7 de 10 pantallas · enlaces rotos 0 · demasiado largas 0 ✅ · Lighthouse 100 en portada, 9-12 y adultos; La Bruma 100/100/96/100
  (el 96, el antirrobots). Fichas 77 y juegos 5 (sin cambios). Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: jugar enteros los otros cuatro juegos y pulir el que más lo necesite; dibujos en los listados; cuento de la semana desde el 28-12.

## 2026-12-24 (jueves, 3.ª revisión) · La página de docentes, ordenada por tiempo

**Hecho**
- **Mejora: «Para familias y docentes» empieza por «¿Cuánto tiempo tienes?»** (5 minutos, 15-30, una sesión o varias semanas), en lugar de cuatro
  párrafos llenos de enlaces.
- **Arreglo pequeño:** la descripción de /juegos/ para buscadores solo hablaba de dos juegos; ahora, de los cinco.
- **Plan para darse a conocer** entre docentes en enero: `docs/DIFUSION.md`, aprobado por Miguel.
- **Descartado por Miguel:** la pieza nueva propuesta, «¿Cambias de idea?» (casos para votar en clase). No se publica. Lo demás, aprobado.
- **Lo que pide Miguel:** no hace falta un juego nuevo en cada revisión. Elegir con criterio lo que haga la web más atractiva, bonita e interesante;
  mejorar y depurar un juego que ya existe puede valer más que hacer otro mediocre. Cambiado en CLAUDE.md (paso 3) y en el backlog.
- PR #80 aprobada y publicada. Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**KPIs antes → después**
- Fichas 77 y juegos 5 (sin cambios) · enlaces rotos 0 · fuera del mapa del sitio 0 · demasiado largas 0 ✅ · Lighthouse de las páginas tocadas
  100/100/96-100/100 (el 96, el antirrobots). Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: jugar los cinco juegos enteros y mejorar a fondo el que más lo necesite; cuento de la semana desde el 28-12.

## 2026-12-24 (jueves, 2.ª revisión) · La página de juegos, con dibujos

**Hecho**
- **Mejora: /juegos/ con dibujos.** Cada tarjeta lleva la portada de su juego. Los dibujos están ahora en un solo sitio
  (`src/components/PortadaJuego.astro`), que usan también las páginas de cada juego.
- **Arreglo pequeño:** «Falacia del jugador» ya no dice que «casi todo el mundo» siente lo mismo (no había dato).
- **Descartado por Miguel:** la pieza nueva propuesta, «El bombo sin memoria» (juego sobre el azar y la lotería). No le gusta el tema para
  adolescentes y llegaba tarde. No se publica. Lo demás, aprobado.
- PR #77, #78 y #79 aprobadas por Miguel y publicadas. Sin *issues* de lectores. No se pudo abrir sinefallaciis.com desde aquí (dirección
  bloqueada).

**KPIs antes → después**
- Fichas 77 y juegos 5 (sin cambios) · enlaces rotos 0 · fuera del mapa del sitio 0 · demasiado largas 0 ✅ · Lighthouse de las páginas
  tocadas 100/100/96/100 (el 96, el antirrobots). Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: plan sencillo para darse a conocer entre docentes, para la vuelta a clase en enero; cuento de la semana desde el 28-12.

## 2026-12-23 (miércoles, 5.ª revisión) · «Juegos», en el menú

**Hecho** (Miguel avisa de que los juegos son difíciles de encontrar)
- «Juegos» es ahora la primera opción del menú, en todas las páginas, y la portada tiene un segundo botón, «Ir a los juegos», junto a
  «Empieza aquí». Antes solo se llegaba desde la mitad de la portada, el pie y algunas páginas por edad.
- PR #76 (El Trilero y «La revancha») aprobada por Miguel y publicada.

**KPIs**: portada 8,6 → 8,7 de 10 pantallas · enlaces rotos 0 · demasiado largas 0 ✅.

**Siguiente**: historia con opciones para adolescentes en videojuego; cuento de la semana desde el 28-12.

## 2026-12-23 (miércoles, 4.ª revisión) · El Trilero cobra vida y ofrece la revancha

**Hecho** (petición de Miguel del 23-12: dedicar tiempo a los videojuegos y hacerlos más atractivos)
- **Pieza nueva: «La revancha», segunda parte de El Trilero** (/juegos/el-trilero/). Seis tratos por partida, sacados al azar de 17:
  once con trampa y seis limpios. Se levanta el cubilete que mejor explica lo que dice la urraca y debajo aparece (o no) la bola, con
  la explicación y la ficha. Los tratos limpios están para que no gane quien desconfía de todo. Récord solo en el dispositivo.
- **Mejora: El Trilero deja de ser solo texto.** Una urraca con bombín que habla y reacciona, tres rondas de cubiletes que se mezclan
  de verdad (en la tercera hace trampa y lo confiesa al final), sonido que se puede quitar y opción «Mezclar despacio y con texto»
  para quien no puede seguir el movimiento o usa lector de pantalla.
- **Arreglos en El Trilero:** un doble toque se saltaba la prueba siguiente; los tres números de la regla secreta salían partidos en dos
  filas en el móvil; el botón de salir va en su propia franja; «5/7 trucos te la colaron» no era una frase correcta.
- Rigor (con búsqueda web): visto bueno con cambios (catarro: una semana, más o menos; aviso sobre el trile de la calle, más prudente;
  precio tachado y descargas, sin afirmar de más). De paso, confirmada la cita de Lopez (1993) en «Franklin». Lector escéptico, pedagógico y
  lectura en voz alta: apto con 24 retoques, casi todos aplicados (el principal: el formato de las opciones delataba la solución).
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**KPIs antes → después**
- Fichas 77 y juegos 3 (sin cambios; uno con segunda parte) · enlaces rotos 0 · fuera del mapa del sitio 0 · demasiado largas 0 ✅ ·
  Lighthouse de las páginas tocadas 100/100/96/100 (el 96, el antirrobots) y 100. Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: historia con opciones para adolescentes en videojuego (móvil y mensajes); cuento de la semana desde el 28-12.

## 2026-12-23 (miércoles, 6.ª revisión) · Videojuego «Ya que estamos…» y el doble de vecinos con bruma

(Va debajo de la 4.ª para no chocar con la PR #77, la 5.ª, que seguía abierta.)

**Hecho**
- **Pieza nueva: videojuego «Ya que estamos…»** (/juegos/ya-que-estamos/; adolescentes y adultos; ~5 min; dibujos SVG propios). Segunda
  historia con opciones en formato videojuego (petición de Miguel del 23-12), sobre el **coste hundido**. Tres semanas con un corto de
  plastilina, un fin de semana para entregarlo y un grupo que discute en el chat. El jugador hace doce fotos (un segundo de corto), mira
  datos en el móvil y decide cada medio día. Tres fines de semana distintos: en dos conviene cambiar de plan y en otro se puede terminar,
  para no enseñar que abandonar siempre es lo listo. Siete finales, con las cuentas hechas, y «El chat, por dentro»: seis frases que
  miran atrás (lo gastado) o adelante (lo que queda).
  Rigor (con búsqueda web) y lector escéptico: apto con cambios. Los dos vieron lo mismo: un final castigaba a quien elegía con buenos
  datos el corto que más le gustaba (cambiado). También: «coste hundido» es lo gastado, no el empujón; «a mucha gente», no «a casi
  todos»; las bases cierran la salida fácil de alargar el vídeo; se explica por qué no quedan el viernes. Pedagógico y lectura en voz
  alta: apto con 21 retoques, aplicados. QA: 600 partidas automáticas en cada versión, sin errores y con los siete finales alcanzables.
- **Mejora: La Bruma, con el doble de frases** (24 → 48; cuatro por falacia), para que no se repitan entre partidas. Revisadas por rigor,
  lector escéptico y lectura en voz alta (cambiadas cinco: la del bingo podía ser verdad).
- **Arreglo pequeño: «Falacia del coste hundido» más corta** (16 → 15,7 pantallas de 16): sale el ejemplo del proyecto de empresa y entra el
  enlace al juego. «Nos pasa a casi todos» → «nos puede pasar a todos», como dice su propia caja de matices.
- «Ya que estamos…» entra en «Para jugar» de la portada en lugar de la sala de escape (que sigue en /juegos/ y /recursos/) y en
  /para/adolescentes/ y /para/docentes/.
- Sin *issues* de lectores. PR #54 y #77 sin tocar ni comentarios. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**KPIs antes → después**
- Juegos 3 → 4 · fichas 77 (sin cambios) · enlaces rotos 0 · fuera del mapa del sitio 0 · demasiado largas 0 ✅ · Lighthouse de las páginas
  tocadas 100/100/96-100/100 (el 96, el antirrobots). Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: darse a conocer (docentes, para la vuelta a clase en enero); cuento de la semana desde el 28-12.

## 2026-12-23 (miércoles, 3.ª revisión) · Videojuego «El caso del poto mustio» y La Bruma por niveles

**Hecho** (petición de Miguel del 23-12: historias con opciones en formato videojuego y juegos más atractivos)
- **Pieza nueva: videojuego «El caso del poto mustio»** (/juegos/el-poto-mustio/; desde 9 años; ~5 min; dibujos SVG propios).
  Tres sitios que se tocan (ventana, clase y biblioteca), cinco recreos y una pista por recreo; después se elige la cura y se ve
  qué le pasa a la planta. Siete finales que se coleccionan, tres lupas por partida, reto de tres recreos y una sorpresa los
  jueves. Al acabar, «Tu cuaderno, por dentro» enseña qué pistas habrían dicho lo mismo de todas formas (**sesgo de
  confirmación**) y qué final no aclara nada por cambiarlo todo a la vez. El libro-juego sigue, para leer en voz alta.
  Rigor (con búsqueda web: Universidad de Maryland, RHS, Wisconsin, Penn State): datos de plantas correctos; cambios en frases
  que concluían de más o hablaban de algo no visto. Lector escéptico: apto con cambios (la planta tras la cortina se
  encontraba por azar: ahora se nombra; macetero explicado; textos de «Te falta»). Pedagógico: apto con 4 retoques. QA: 628 partidas
  automáticas sin errores, los siete finales alcanzables.
- **Mejora: La Bruma, con tres niveles** (Paseo, sin contagio y con seis falacias; Ciudad; Bruma cerrada), sonido que se puede
  quitar, racha de aciertos (más luz y más velocidad), récord por nivel y, al final, lista de falacias para repasar.
- **Arreglos en La Bruma:** 15 parejas de falacias parecidas ya no salen juntas como opciones (a veces valían las dos); en móviles
  pequeños la frase del vecino se cortaba por arriba; con Espacio mantenido se contestaba sin leer.
- Portada, /para/ y la ficha «Sesgo de confirmación» enlazan al videojuego.
- Sin *issues* de lectores. PR #54 sin tocar. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada).

**KPIs antes → después**
- Juegos 2 → 3 · fichas 77 (sin cambios) · enlaces rotos 0 · fuera del mapa del sitio 0 · demasiado largas 0 ✅ · Lighthouse de las
  páginas de juegos 100/100/96/100 (el 96, el antirrobots), portada 100. Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: dar vida a El Trilero (personaje, cubiletes que se mueven); historia con opciones para adolescentes en videojuego;
cuento de la semana desde el 28-12.

## 2026-12-24 (jueves) · «El misterio de las galletas», primer juego para peques, y ocho tratos nuevos en El Trilero

(Va debajo de las del 23-12 para no chocar con las PR #77 y #78, que seguían abiertas.)

**Hecho**
- **Pieza nueva: «El misterio de las galletas»** (/juegos/el-misterio-de-las-galletas/; 4-8 años con una persona adulta; dibujos SVG
  propios). No había ningún juego para esa edad. Se miran huellas, un trocito de bufanda y un armario, y se apartan las tarjetas de
  quienes no pueden ser. Los vecinos dicen quién ha sido «¡seguro!», y hay que preguntarles **«¿y cómo lo sabes?»**: unos lo han visto y
  otros no (**carga de la prueba**). En algunos misterios la mejor respuesta es «todavía no lo sabemos» y toca buscar más. Cada misterio
  se crea al azar, con una sola solución. Puede leerlo en voz alta el propio móvil. Quien cogió la galleta tenía un buen motivo.
  Rigor: visto bueno con cambios («nadie lo ha visto» era falso si otro vecino sí lo había visto). Lector escéptico: apto con cambios
  (pistas con dibujo, para quien no lee; Olivia pide que otra vez le pregunten antes). Pedagógico y lectura en voz alta: apto con 11
  cambios. Todos los obligatorios, aplicados. QA: 20.000 misterios generados con solución única, 60 partidas automáticas acabadas, móvil,
  ordenador y teclado. La voz no se ha podido oír desde aquí.
- **Mejora: «La revancha» de El Trilero, de 17 a 25 tratos** (dieciséis con trampa y nueve limpios). Nuevos: verdad ilusoria, efecto
  halo, equívoco, pregunta compleja y efecto Barnum, y tres limpios. Rigor (con búsqueda web para el del chicle): visto bueno con cambios;
  cuatro tratos reescritos tras las revisiones.
- **Arreglo pequeño:** «Para peques», la portada y los cuentos «El lagarto Gil» y «La osa Olga» enlazan al juego.
- Sin *issues* de lectores. PR #54, #77 y #78 sin comentarios: no se han tocado. No se pudo abrir sinefallaciis.com desde aquí.

**KPIs antes → después**
- Juegos 3 → 4 (5 con la PR #78) · edades con juego propio: peques, por primera vez · fichas 77 (sin cambios) · enlaces rotos 0 · fuera del
  mapa del sitio 0 · demasiado largas 0 ✅ (portada 8,6 → 8,8 de 10) · Lighthouse 100/100/96/100 en el juego (el 96, el
  antirrobots), 100 en portada y peques. Audiencia sin cambios (0 visitas en 7 días).
- Hoy no se guardan `data/kpis-historico.jsonl` ni `data/pantallas.json`: chocarían con las PR #77 y #78. La próxima medición los pone al día.

**Siguiente**: algo sobre la lotería antes del sorteo del Niño (6 de enero); cuento de la semana desde el 28-12.

## 2026-12-23 (miércoles, 2.ª revisión) · Juegos en la portada y fuentes confirmadas

**Hecho**
- **Mejora (navegación): bloque «Para jugar» en la portada**, con cuatro formatos que antes no se veían desde allí (¿Te la
  cuelan?, La Bruma, El poto mustio y la sala de escape), y apartado «Para jugar en compañía» en /juegos/.
- **Arreglo pequeño:** fuentes de «Los rayos N» (Wood, Klotz) y «Franklin» (Herr) confirmadas en línea, sin contradicciones con
  las fichas. De Lopez (1993) siguen sin confirmar volumen y páginas. Textos de /para/adultos/ algo más cortos.
- **Descartado por Miguel:** la pieza nueva propuesta, «El último trozo de tarta» (juegos de sobremesa). No se publica.
- **Lo que pide Miguel:** le gusta «El poto mustio»; las próximas historias con opciones, mejor en formato videojuego.
  Y dedicar tiempo a mejorar los videojuegos. Apuntado en CLAUDE.md y arriba del backlog.
- Sin *issues* de lectores. No se pudo abrir sinefallaciis.com desde aquí (dirección bloqueada en esta sesión).

**KPIs antes → después**
- Fichas 77 (sin cambios) · enlaces rotos 0 · huérfanas 0 · demasiado largas 0 ✅ · portada 7,7 → 8,6 de 10 pantallas.
- Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: mejorar los videojuegos (La Bruma y El Trilero); cuento de la semana desde el 28-12.

## 2026-12-23 (miércoles) · «Sala de escape: el armario de la música», glosario más corto y erratas

**Hecho**
- **Pieza nueva (formato nuevo): «Sala de escape: el armario de la música»**
  (/recursos/sala-de-escape-el-armario-de-la-musica/; 9-12 y docentes; 11,9 pantallas de 16). Cuatro sobres, cada uno con una
  cifra, y un candado que se abre en la propia página: probar cada opción (solo una frase es verdad), qué cajas hay que mirar
  para saber si se cumple una regla (tarea de selección de Wason, 1968), cuántas personas lo han comprobado de verdad
  (**apelación a la mayoría**) y cambiar una sola cosa cada vez (**causa falsa**). Pistas plegadas; al tercer intento el
  candado dice qué sobre repasar. Impresa: cada sobre entero para recortar, sin pistas y con las soluciones en hoja aparte.
  Sin JavaScript se juega igual, mirando las soluciones al final.
  Rigor (con búsqueda web): VISTO BUENO con cambios (sobres 1, 2 y 4 resueltos por código: solución única; en el 3 no se sabía
  quién llevaba los cascos; un *kazoo* no es una flauta; el parecido con el sesgo de confirmación, más prudente; el
  dato de Wason, solo para la versión clásica). El DOI y el número (3) de la revista no se pudieron abrir desde aquí.
  Lector escéptico, pedagógico y lectura en voz alta: apto con cambios (la pregunta del sobre 2 no era la que había que
  contestar; «eso» sin referente; un solo adulto para toda la clase; sobres que se partían al imprimir). QA: apto con
  cambios (avisos del candado que se quedaban viejos; soluciones al imprimir sin JavaScript).
- **Mejora: glosario más corto** (19,1 → 16,7 pantallas de 20): las fichas «Más en» van ahora dentro del desplegable del
  ejemplo. Vuelve a haber sitio para palabras nuevas.
- **Navegación:** la sala entra en la ruta de 9-12 de «Empieza aquí» (en lugar de «El bote de caramelos», que sigue en la de
  docentes) y en /para/9-12/ y /para/docentes/. En las páginas por edad, las secciones se pliegan a partir de 8 fichas
  (antes 9), para no pasar de 10 pantallas.
- **Arreglos pequeños:** frase repetida en «El poto mustio» («cada uno lee su regla… cada uno dice su regla»); espacios que
  faltaban en «Empieza aquí» («lasfalacias», «a¿Qué falacia es?») y en el glosario («elbuscador»).
- Sin *issues* de lectores. PR #54 sin comentarios nuevos: no se ha tocado. No se pudo comprobar sinefallaciis.com desde
  aquí (dirección bloqueada en esta sesión).

**KPIs antes → después**
- Fichas 76 → 77 · recursos 9 → 10 · glosario 19,1 → 16,7 pantallas · enlaces rotos 0 · huérfanas 0 · demasiado largas 0 ✅
  (/para/9-12/ 9,8 de 10) · Lighthouse de las páginas tocadas ≥99/100/96/100 (el 96, el antirrobots de siempre) y 100 en el resto.
- Audiencia: sin datos nuevos (0 visitas en 7 días, medido el 22-12).

**Siguiente**: darse a conocer (X y docentes, para la vuelta a clase en enero); cuento de la semana desde el 28-12.

## 2026-12-22 (martes, 4.ª revisión) · «¿Te la cuelan?» tanda 3, mapa del sitio y material educativo para buscadores

**Hecho**
- **Pieza nueva: «¿Te la cuelan?», tanda 3** (/practica/te-la-cuelan/tanda-3/; adolescentes, adultos y docentes; 11,9
  pantallas de 16). Seis publicaciones inventadas (16-21) de grupos de amigos, vecinos, familia y un foro de
  videojuegos: la cafetera de cápsulas que «sale igual de cara» (**falsa equivalencia**), la estantería de libros del
  portal que acabará en «vertedero» (**pendiente resbaladiza**), la encuesta del foro que «no hace falta probar»
  (**apelación a la mayoría**), una cadena de avisos sobre repetir contraseñas que **no tiene trampa** (parecía
  pendiente resbaladiza), la cena del equipo que se mantiene el viernes por los 150 € ya pagados (**coste hundido**)
  y los fines de semana en que «llueve siempre» (**sesgo de disponibilidad**). Las fichas de falsa equivalencia y
  coste hundido enlazan ya a su publicación (eran las únicas de esas ideas).
  Rigor (con búsqueda web): VISTO BUENO con cambios (cifras del café atadas al caso: 35 y 10 céntimos de esa tienda;
  contraseñas: «muchas» cuentas, no «todas», porque los bancos piden algo más; fuentes INCIBE, NCSC y OWASP
  confirman robo de contraseñas, relleno de credenciales y recuperación por correo; nombres inventados sin
  coincidencias). Lector escéptico: apto con cambios («dos por 60 €» se leía como oferta; la encuesta es una pista
  para saber qué probar, no una prueba; la lluvia parecía generalización con 3 de 3 → Mario recuerda los planes con
  sol; «y un miércoles también puede llover»). Pedagógico y lectura en voz alta: apto con 11 retoques («lo» sin
  referente, repeticiones, «¿Te saltaste la segunda tanda?»). QA: apto (Lighthouse 100/100/96/100, el 96 por el
  antirrobots; probado en móvil y escritorio: trampa, no trampa y «Aquí no hay trampa»).
- **Mejora (SEO para docentes):** los ejercicios, el reto del día, los dos juegos y la hoja de los palitos se declaran
  ahora a los buscadores como **material educativo** (`LearningResource`, prop `material` en `Base.astro`), como ya
  se hacía con los recursos. Y el **mapa del sitio** incluye por fin las tres tandas de «¿Te la cuelan?» y la tanda 2
  de «¿Qué sesgo es?», que faltaban (Google podía no encontrarlas).
- **Mejora del sistema:** nuevo KPI técnico «Páginas fuera del mapa del sitio» en `npm run kpis` (avisa si una
  página pública no está en /sitemap.xml). Estaba en 4, ahora 0.
- **Arreglo pequeño:** glosario con **«Regresión a la media»** (sale en «Efecto Dunning-Kruger» y ya aparece en su
  recuadro «Palabras de esta ficha»), revisado por rigor (Galton, 1886) y lectura en voz alta. En «¿Te la cuelan?»,
  «¿Quieres más?» decía «¿Te saltaste la primera?» para cualquier tanda anterior: ahora nombra bien cada tanda.
- Sin *issues* de lectores. PR #54 sin comentarios nuevos: no se ha tocado.

**KPIs antes → después**
- Fichas 76 (sin cambios) · publicaciones de «¿Te la cuelan?» 15 → 21 · páginas fuera del mapa del sitio 4 → 0 ✅ ·
  enlaces rotos 0 · huérfanas 0 · demasiado largas 0 ✅ (glosario 18,6 → 19,1 de 20) · Lighthouse tanda 3
  100/100/96/100, glosario 100.
- Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: darse a conocer (X y docentes); el glosario está a 0,9 pantallas del máximo: antes de otro término,
plegar las definiciones o partirlo; cuento de la semana desde el 28-12.

## 2026-12-22 (martes, 3.ª revisión) · Libro-juego «Elige tu camino: el poto mustio», ruta de docentes y tarjeta de encuadre

**Hecho**
- **Pieza nueva (formato nuevo): «Elige tu camino: el poto mustio»** (/recursos/elige-tu-camino-el-poto-mustio/;
  9-12 y docentes; 8 pantallas). Primer **libro-juego** de la web, sobre el **sesgo de confirmación**: el poto de
  5.º está mustio y «tú» crees que es por el frío de la ventana. Once pasos y tres finales: los caminos que solo
  buscan pistas que encajan (un libro, las hojas, la abuela de Omar) acaban en finales amables («la muralla de
  cartulina», «Gustavo con bufanda»); el que mira el poto gemelo sano en la misma ventana descubre que lo riegan dos
  personas y se encharca, y la clase pone a prueba la idea nueva dejándolo junto al cristal frío. Con explicación
  plegada («léelo cuando hayas llegado al final»), actividad «la caza de los no» (adaptación de la tarea 2-4-6 de
  Wason), «Para pensar» y caja para docentes (proyectarlo y votar cada decisión). Se ve **un paso cada vez** solo
  con CSS (enlaces `#paso-N`, sin JavaScript); en navegadores antiguos o al imprimir se ven todos seguidos. Enlazado
  desde «Sesgo de confirmación».
  Rigor (con búsqueda web): VISTO BUENO con cambios (Wason 1960 correcto; «el frío no era» → «no era el problema
  principal»; hoja nueva en diciembre, más prudente; «las plantas de interior suelen necesitar menos agua»; Wason:
  «casi siempre», no «solo»). Lector escéptico: apto con cambios (la caja para adultos destripaba la solución; la
  actividad desvelaba la regla y no se podía puntuar; «si te da pereza» trataba de vago a quien elige; la clase ya
  no se ríe de Valeria; se explica por qué el exceso de agua pone mustia la planta; se quita la maceta del macetero
  sin agujero; se comprueba que en la otra punta no hay radiador; opciones «buenas» menos evidentes; sin masculino
  genérico). Pedagógico y lectura en voz alta: apto con 8 cambios obligatorios («la misma planta» → «el mismo tipo
  de planta», leísmo con la planta, «se lo preguntas» sin referente, concordancias). QA: compila, 0 enlaces rotos,
  Lighthouse 99/100/96/100 (el 96, el antirrobots de siempre; se arregló el orden de títulos, que daba 98), probado
  en el móvil.
- **Mejora (navegación y material de clase):** la ruta «Familias y docentes» de «Empieza aquí» cambia la historia
  del caballo Hans (que sigue en otra ruta) por el libro-juego, pensado para leer en voz alta votando. El índice «En
  esta ficha» ya no lista los pasos numerados de un libro-juego.
- **Arreglo pequeño:** la actividad de «Efecto de encuadre» usaba «80 % sin grasa», una etiqueta que no se permite
  en la UE. Ahora son dos tarjetas de una jugadora inventada: «Encesta 7 de cada 10 tiros libres» / «Falla 3 de cada
  10» (el tipo de ejemplo que recoge la revisión de Levin, Schneider y Gaeth, 1998, ya citada en la ficha).
- Sin *issues* de lectores. PR #54 sin comentarios nuevos: no se ha tocado.

**KPIs antes → después**
- Fichas 75 → 76 · recursos 8 → 9 · enlaces rotos 0 · huérfanas 0 · demasiado largas 0 ✅ · «Efecto de encuadre»
  15,5 → 15,6 de 16 · «Sesgo de confirmación» 14,8 → 15 · Lighthouse de las páginas tocadas ≥96 en todo.
- Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: darse a conocer (X y docentes); si el libro-juego gusta, uno para adolescentes; cuento de la semana
desde el 28-12; tanda 3 de «¿Te la cuelan?».

## 2026-12-22 (martes, 2.ª revisión) · Baraja de sesgos, datos de «material educativo» para buscadores y resúmenes largos

**Hecho**
- **Pieza nueva: «Baraja de sesgos»** (/recursos/baraja-de-sesgos/; 9-12, adolescentes, adultos y docentes; 15 de 20
  pantallas; al imprimir, 5 hojas como la de falacias). Doce cartas, una por sesgo (todos menos el punto ciego, que
  sale en «Para pensar»), con ejemplo, pista y **antídoto** (la pregunta que conviene hacerse), y tres juegos:
  «¿Qué sesgo es?», «Me pasó a mí» (contar una vez en que caíste tú, nunca otra persona; se puede pasar) y «El
  antídoto». Completa O1-KR3 (material imprimible de clase).
  Rigor (con búsqueda web): VISTO BUENO con cambios (en la UE no se puede etiquetar «X % sin grasa» → el yogur pasa
  a dos campamentos; la pista del Dunning-Kruger ya no habla de «empezar» sino de saber poco; el antídoto de
  confirmación apuntaba al lado equivocado; «en clase» mezclaba fiarse de una fuente). Lector escéptico: apto con
  cambios (en confirmación y coste hundido el personaje podía tener razón → Leo recoge y no se le cree; el libro
  pasa a monedas de un juego; el primo «que aprendió ayer»; el halo, con el examen de inglés; las cabañas, sin
  conocer a nadie; reglas: decide un tercero si hay dudas, se puede pasar, la lista de nombres a la vista; la
  cuenta de los reversos). Pedagógico y lectura en voz alta: apto con 17 retoques («la suya» sin referente, «¡Lo ha
  clavado!», «repiten» se leía como repetir curso, pasos con varias ideas). QA: apto (una coma; nivel educativo
  vacío en las guías; 0 enlaces rotos; Lighthouse 100/100/96/100, el 96 como siempre por el antirrobots).
- **Mejora (SEO para docentes):** los recursos (barajas, guías, retos de clase) se declaran ahora a los buscadores
  como **material educativo** (`LearningResource`: tipo, uso «actividad de aula» y nivel: Primaria, Secundaria,
  adultos), y todas las fichas como gratuitas (`isAccessibleForFree`). Ayuda a salir en búsquedas de material de
  aula, que es por donde pueden llegar docentes (prioridad «darse a conocer»). Enlaces a la baraja nueva desde
  /para/docentes/, /recursos/, la chuleta de sesgos y la baraja de falacias.
- **Arreglos pequeños:** el resumen de «El armadillo Rufo» tenía 28 palabras (máx. 25): ahora 24. `npm run kpis`
  avisa ya de cualquier resumen de más de 25 palabras (nuevo KPI, en 0). En la baraja de falacias, «imprime solo esa
  hoja dos veces» daba 27 reversos: ahora «una vez más: 18, sobran seis».
- Sin *issues* de lectores. PR #54 sin comentarios nuevos: no se ha tocado.

**KPIs antes → después**
- Fichas 74 → 75 · recursos 7 → 8 · resúmenes de más de 25 palabras 1 → 0 ✅ · enlaces rotos 0 · huérfanas 0 ·
  páginas demasiado largas 0 ✅ · Lighthouse baraja de sesgos 100/100/96/100, /para/docentes/ 100.
- Audiencia sin cambios (0 visitas en 7 días).

**Siguiente**: darse a conocer (X y docentes); cuento de la semana desde el 28-12; tanda 3 de «¿Te la cuelan?».

## 2026-12-22 (martes) · «¿Te la cuelan?» tanda 2, juegos en las páginas por edad y fuentes de «Equívoco»

**Hecho**
- **Pieza nueva: «¿Te la cuelan?», tanda 2** (/practica/te-la-cuelan/tanda-2/; adolescentes, adultos y docentes;
  11 pantallas de 20). Seis publicaciones inventadas (publicaciones 10-15): dos mandos que cuentan sus averías por
  lados distintos (**efecto de encuadre**), «todas las series de esa plataforma son un tostón» tras un capítulo
  (**generalización apresurada**), una prueba de miniaturas con reparto al azar que **no tiene trampa** (parecía causa
  falsa), el «perfil de oyente» de una app de música (**efecto Barnum**), un aspecto dorado del videojuego que «trae
  la racha» (**causa falsa**) y la pantalla de cancelar una suscripción que da pena con la mascota (**apelación a la
  emoción**). Cierra con la actividad «Dale la vuelta». Las fichas de esas cinco ideas enlazan ya a su publicación.
  Rigor (con búsqueda web): VISTO BUENO con cambios (no afirmar que las marcas miden igual; frase ambigua de las
  miniaturas; no dar por segura la causa alternativa; ningún nombre inventado coincide con marcas reales). Lector
  escéptico: apto con cambios (el perfil de Marta sí salía de sus datos → perfil nuevo de verdad vago; la réplica de
  Tomás apuntaba al trozo equivocado; el aspecto ya no se compra, toca en un cofre, y se suaviza el tiempo de juego;
  la prueba de miniaturas comprueba también que la gente se queda a ver el vídeo). Pedagógico y lectura en voz
  alta: apto con 18 retoques (concordancias, «lo»/«ahí» sin referente, preguntas que se entienden solas). QA: apto
  (faltaba un espacio antes de un enlace; porcentajes que se partían en el móvil).
- **Mejora (navegación):** «¿Te la cuelan?» pasa a funcionar por tandas (un componente, una página por tanda, con
  navegación entre tandas; la URL de la tanda 1 no cambia). Las páginas por edad enlazan por primera vez a los
  juegos: La Bruma en 9-12, adolescentes y docentes; El Trilero en adolescentes, adultos y docentes (hasta ahora solo
  se llegaba desde el pie y desde /practica/).
- **Arreglos pequeños:** en la tanda 1, la nota de fuentes decía que la Gran Muralla era la «publicación 6» y es la 7
  (se descuadró al añadir la publicación sin trampa); ahora el número se calcula solo. Fuentes de «Equívoco»
  confirmadas en línea (rigor): se quita la línea Bekker exacta no verificada (165b23 → 165b), la ciudad no
  verificada de Damer, y se matiza «*light*… en general, al menos un 30 % menos».
- **Audiencia:** confirmado el muestreo (intervalo medio 10): en 30 días se registraron **5 cargas de página reales**,
  y 0 en los últimos 7. Las «50 visitas» son 5 × 10. La medida ya está clara: lo que falta es que la web se conozca.
- Sin *issues* de lectores abiertas. PR #54 sigue abierta sin comentarios nuevos: no se ha tocado.

**KPIs antes → después**
- Fichas 74 (sin cambios) · publicaciones de «¿Te la cuelan?» 9 → 15 · enlaces rotos 0 · huérfanas 0 · páginas
  demasiado largas 0 ✅ (tanda 2: 11 de 20; «Efecto de encuadre» 15,4 → 15,5 de 16) · Lighthouse de las páginas
  tocadas 100/100/96/100 (el 96, el antirrobots de Cloudflare bloqueado aquí) y 100 en /para/adultos/ y portada.
- Audiencia: 5 cargas reales en 30 días (10 → 0 visitas estimadas en 7 días).

**Siguiente**: darse a conocer (publicaciones de X con casos de la tanda 2; pensar con Miguel en docentes);
material imprimible de clase (baraja de sesgos); cuento de la semana desde el 28-12.

## 2026-12-21 (lunes) · Cuento «El canguro Simón y los pañuelos de colores», muestreo de la audiencia y páginas de los juegos

**Hecho**
- **Pieza nueva: cuento «El canguro Simón y los pañuelos de colores»** (/cuentos/el-canguro-simon-y-los-panuelos/;
  4-8 años y docentes; 522 palabras, 12,9 pantallas). Cuento de la semana, sobre el **sesgo de grupo**: la seño
  sortea pañuelos amarillos y verdes; Simón llama «chulísimo» al pez de los suyos y «normalito» al de Rocío (con
  veinte burbujas). Se vuelve a sortear y ese mismo pez le parece «superchulísimo». Al final mira los peces sin
  pañuelos (y descubre que el «pez» que alabó era un pulpo). Con «Para hablar después», caja para adultos
  (grupo mínimo de Tajfel; Dunham, Baron y Carey 2011 con niños de unos cinco años), actividad «los dibujos sin
  pañuelo» y su apartado 18 en la guía didáctica de cuentos. **Ideas clave con puerta: peques 9/10 → 10/10; total
  32/32.**
  Rigor (con búsqueda web): VISTO BUENO (las tres referencias correctas; se precisa que los chicos de Tajfel tenían
  14 y 15 años). Lector escéptico: apto con cambios (la seño ya no pone a un solo niño a juzgar a los demás; «metió
  la pata» se leía como «se equivocó»; solo el canguro tiene bolsillo; el pulpo de Mateo no queda como burla;
  «Tú sabrás» sonaba cortante; la actividad dejaba dibujos sin comentario y el segundo sorteo no se veía).
  Pedagógico y lectura en voz alta: apto con 10 retoques (la «foto del mural» no explicaba el segundo paseo; «se
  me ha olvidado»; la guía contaba cosas que el cuento ya no decía). QA: compila, 0 enlaces rotos, sin errores en
  la consola, revisado en móvil.
- **Ajuste por longitud:** «Sesgo de grupo» pasaba a 16,1 pantallas (máx. 16) al sumar el cuento enlazado; se quita
  el ejemplo del audio del grupo de la familia, que repetía lo que ya dice «Mira la prueba, no al mensajero».
- **Mejora (medida de audiencia, prioridad 2 de la semana):** las visitas salen siempre en múltiplos exactos de 10.
  Lo más probable no son robots, sino **muestreo**: con tan pocas visitas, Cloudflare guarda una de cada ~10 y la
  multiplica. La descarga diaria pide ahora también el intervalo de muestreo (si la API no lo da, sigue sin él) y
  `npm run kpis` avisa de cuántas cargas se registraron de verdad. Se sabrá tras la descarga de mañana.
- **Arreglo pequeño:** el KPI «Páginas sin meta descripción» marcaba 2 desde los juegos: eran los marcos
  `/juegos/*/juego.html`, que no salen en buscadores (noindex). El KPI ya no los cuenta: 2 → 0.
- Sin *issues* de lectores abiertas. PR #54 (cuenta de X) sigue abierta sin comentarios nuevos: no se ha tocado.
  Las PR #66 y #67 (juegos) ya están publicadas.

**KPIs antes → después**
- Fichas 73 → 74 · cuentos 17 → 18 · ideas clave con puerta 31/32 → 32/32 ✅ · páginas sin descripción 2 → 0 ✅ ·
  enlaces rotos 0 · huérfanas 0 · demasiado largas en el móvil 0 ✅ · Lighthouse (muestra habitual) 100 en
  listados y 100/100/96/100 en fichas (el 96, como siempre, por el antirrobots de Cloudflare bloqueado aquí).
- Audiencia: 10 visitas en 7 días, 50 en 30 (probablemente 1 carga registrada por día × 10).

**Siguiente**: comprobar mañana el muestreo en `data/visitas.json`; material imprimible de clase (O1-KR3: baraja de
sesgos u hoja del «mapa de flechas»); segunda tanda de «¿Te la cuelan?».

## 2026-12-20 (domingo, encargo aparte de Miguel) · Sección «Juegos»: «La Bruma» (3D) y «El Trilero»

**Hecho** (rama `revision-2026-12-20-juegos`, PR aparte de la revisión diaria; si las dos se aprueban, esta entrada
del diario puede chocar con la de la revisión del día: basta con dejar las dos)
- **Sección nueva /juegos/** (no está en el menú principal: se llega desde el pie de todas las páginas y desde
  «¿Quieres más?» de /practica/; está en el mapa del sitio). Cada juego tiene su página con explicación, fichas
  relacionadas, actividad para clase y cuadro de comentarios; el juego se abre a pantalla completa al pulsar «Jugar»
  (solo entonces se descarga), con «Salir del juego» y Escape.
- **«La Bruma»** (/juegos/la-bruma/; desde 9 años): juego en 3D. El jugador recorre una ciudad con una linterna;
  12 falacias de la web (con sus nombres y enlaces a sus fichas), 24 frases de vecinos. Si aciertas, la bruma se
  disipa; si fallas, se contagia a otro vecino. Cada opción muestra su definición corta. Récord guardado solo en el
  dispositivo. Three.js (MIT) servido desde la propia web, sin fuentes ni librerías de fuera. Aviso si el
  dispositivo no puede mostrar 3D.
- **«El Trilero»** (/juegos/el-trilero/; adolescentes y adultos): ocho pruebas con trampas escondidas (anclaje,
  falacia del jugador, encuadre, sesgo de confirmación, superviviente, conjunción, apelación a la mayoría con prisa)
  y un marcador de puntos falso; al final, una autopsia explica cada truco con hipótesis («probablemente»,
  «puede que te la colara»), no veredictos, y enlaza a las fichas. La solución para docentes va plegada.
- **Revisiones.** Rigor (con búsqueda web): VISTO BUENO con cambios (máquina de peluches → podía tener razón;
  farola y gato → la luz sí influye en la muda; «el jefe tiene razón porque es el jefe» se confundía con autoridad;
  Montecarlo como «se cuenta»; «95 % libre de grasa vende más» → estudio de Levin y Gaeth sobre valoraciones;
  Wason sin la frase política, con su dato de 1960; el encuadre solo cuenta el cambio típico seguro→riesgo; 54
  países de la ONU, 55 según la Unión Africana). Lector escéptico: apto con cambios (fuera «esa chica siempre va
  despeinada», «turistas maleducados», «agua del grifo envenenada» y los carriles bici; Javier sin el estereotipo
  de contable y con la opción «toque jazz o no»; Wason valora si probaste tríos fuera del patrón; quedarse sin
  tiempo ya no cuenta como caer). Pedagógico y lectura en voz alta: apto con 18 retoques (concordancias, «que que»,
  finales que invitan a pensar). QA: apto con cambios (Escape no cerraba; «Salir» tapaba botones; dos agujeros del
  avión caían en los motores y contradecían la solución; espacios perdidos antes de enlaces; contraste del rojo y el
  verde del Trilero; foco al cambiar de prueba). Todo corregido y vuelto a probar.
- **Medidas:** pantallas /juegos/ 3 (de 10), /juegos/la-bruma/ 4,8 y /juegos/el-trilero/ 2,7 (de 16). Lighthouse
  de las tres páginas 100/100/96/100 (el 96 es el aviso del formulario de comentarios, igual que en el resto de la
  web). El juego 3D en sí da 49 de rendimiento por la librería 3D, que solo se descarga al pulsar «Jugar».

**Siguiente paso**
- Que Miguel pruebe los dos juegos en su móvil y decida si «Juegos» va al menú principal (🔒 cambio de menú).
- Medir si se visitan. Si gustan: niveles por barrios o «temporadas» de El Trilero con trampas nuevas, y sonido.

## 2026-12-20 (domingo) · «¿Te la cuelan?», enlaces desde las fichas y fuentes de «Sesgo del superviviente»

**Hecho**
- **Pieza nueva y formato nuevo: «¿Te la cuelan?»** (/practica/te-la-cuelan/; adolescentes, adultos y docentes;
  10,1 pantallas al cargar, 16,1 con todo resuelto, de 20). Siete publicaciones inventadas (grupo de clase,
  comentarios de un vídeo, anuncios de tiendas online, el vídeo de una cocinera) partidas en trozos: hay que tocar
  el trozo donde está la trampa. Si se toca uno inocente, se explica por qué no engaña y se sigue buscando; al dar
  con la trampa, su nombre, la explicación (y en qué se distingue de la que más se confunde), la pregunta para que
  no te la cuelen y su ficha. Marcador de «pilladas a la primera» (no se guarda nada). Ideas: falso dilema, hombre
  de paja, apelación a la autoridad, efecto halo, anclaje, verdad ilusoria (el mito de la Muralla china vista desde
  el espacio, con fuentes de la NASA y Scientific American) y sesgo del superviviente. Cierra con la actividad
  «Fábrica de anuncios tramposos» y una nota para docentes. Sin JavaScript funciona con «Ver la solución».
  Cubre las tres ideas clave de adolescentes que no tenían puerta: **adolescentes 8/11 → 11/11**.
  Rigor (con búsqueda web): VISTO BUENO con cambios (precisar el dato de la Muralla; suavizar «casi todos los vídeos
  de recetas llevan música»; «Nébula X» se parecía a marcas reales → «Ondina X»). Lector escéptico: apto con
  cambios (Alba nombraba la trampa ella sola; el trozo «inocente» de los postres podía discutirse → «de media»;
  dos nombres casi iguales, Marcos y Marco → Hugo; «zapatillas para subir escaleras» no sonaba a invento).
  Pedagógico y lectura en voz alta: apto con 4 retoques de frases. QA: apto (faltaba un espacio en el recuadro de
  las fichas; el sombreado se quedaba pegado al tocar en el móvil); Lighthouse 100/100/100/100.
- **Mejora de la web: enlaces a la práctica de redes.** El recuadro «Ponte a prueba» de las 7 fichas de esas ideas
  ofrece «¿Y en las redes? Busca la trampa en una publicación inventada», que lleva directo a su publicación. También
  se enlaza desde /para/adolescentes/, /para/adultos/, /para/docentes/ y los «¿Quieres más?» de las prácticas.
- **Arreglo pequeño: fuentes de «Sesgo del superviviente» comprobadas con búsqueda web.** Mangel y Samaniego (1984)
  y Jarry (2020) correctas; se añade Casselman (AMS, 2016), que respalda que los informes de Wald no decían dónde
  blindar (Jarry cuenta la versión simplificada). «Según revisaron» → «según explican».
- Sin *issues* de lectores abiertas. PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel: no se ha tocado.
- No se ha podido abrir sinefallaciis.com desde esta sesión (la red no lo permite), pero la última publicación de
  `main` (PR #65) se compiló y desplegó bien en Cloudflare.

- **Cambios pedidos por Miguel (misma mañana, en la PR).** 1) «¿Te la cuelan?» no tenía cuadro de comentarios: se
  añade, y también a las demás páginas de práctica y al Reto del día (antes solo lo tenían las fichas). Queda como
  regla en CLAUDE.md: toda página nueva de contenido lleva el cuadro. 2) «Todos los ejemplos tienen trampa, y en la
  vida real no es así»: cada publicación tiene ahora un botón «Aquí no hay trampa» y hay dos publicaciones bien
  razonadas que lo parecen (una autora que aclara una regla de su juego y da la página del reglamento: parece
  apelación a la autoridad; alguien que desconfía de lo que dice una marca y propone buscar opiniones: parece ad
  hominem). Su solución explica a qué se parecían y por qué no lo son, y que esperar una trampa hace verla donde no
  está (algo parecido al sesgo de confirmación). Lector escéptico: eligió 2 de 3 candidatas (descartó una en la que
  un trozo sí podía verse como trampa) y corrigió las fichas enlazadas; rigor: nombres inventados comprobados
  («Duna 3» → «Brisa 3»); pedagógico: 4 retoques; QA: apto, Lighthouse 100/100/96/100. 9 publicaciones, 14
  pantallas.

**KPIs antes → después**
- Fichas 73 (sin cambio: es una página de práctica) · ideas clave con puerta: adolescentes 8/11 → 11/11 ✅ (total
  28/32 → 31/32; solo falta el cuento del sesgo de grupo) · enlaces rotos 0 · huérfanas 0 · demasiado largas en el
  móvil 0 ✅ · Lighthouse página nueva 100/100/100/100.
- Audiencia: 10 visitas en 7 días, 50 en 30 días (cifras de muestra, poco fiables).

**Resumen de la semana (14-20 de diciembre)**
- Nuevo: Reto del día (y retos de días anteriores), baraja de falacias, cuento «La marmota Bárbara», hoja de los
  palitos, «Conclusión irrelevante», «Efecto Dunning-Kruger», «Efecto Barnum», «Punto ciego del sesgo», «Efecto de verdad ilusoria», tanda 2
  de «¿Qué sesgo es?», «El rumor del patio» y «¿Te la cuelan?». Lista de ideas clave por edad (18-12).
- Tendencia: fichas 65 → 73; ideas clave con puerta 27/32 (18-12) → 31/32; técnicos siempre en verde; audiencia
  plana y aún sin medida fiable (parece contar robots).
- Prioridades de la semana del 21-12: 1) cuento del sesgo de grupo (la única idea clave sin puerta); 2) arreglar la
  medida de audiencia o proponer a Miguel cómo hacerlo; 3) un material imprimible para clase (KR3: baraja de sesgos u
  hoja del «mapa de flechas»).

**Siguiente**: cuento de la semana sobre el **sesgo de grupo** (fuentes ya confirmadas el 19-12).

## 2026-12-19 (sábado) · «El rumor del patio», retos de días anteriores y fuentes de «Sesgo de grupo»

**Hecho**
- **Pieza nueva: «El rumor del patio»** (/recursos/el-rumor-del-patio/; 9-12 y docentes; ~890 palabras, 10,6
  pantallas). Misterio con un calentamiento y dos retos: Aitana oye cuatro veces en un día que van a poner un
  tobogán gigante en el patio y lo da por hecho. Con la tabla de «quién se lo contó a quién» hay que rastrear el
  rumor: cuatro veces, pero una sola fuente (Wilson, que oyó media frase de la conserje: era un toldo). Idea: «cuenta
  fuentes, no veces», el efecto de verdad ilusoria y en qué se distingue de la apelación a la mayoría. Experimento
  «El mapa de flechas» con salvaguardas (temas del cole o la familia, que no traten de nadie ni den miedo, visto
  bueno de un adulto, el rumor no se cuenta a nadie más). Cubre la idea clave de 9-12 que no tenía puerta.
  Enlazada desde «Tres preguntas antes de compartir».
  Rigor (con búsqueda web): VISTO BUENO con 3 retoques (no exagerar «le pasa a todo el mundo»; en el estudio de
  Fazio y Sherry bastaba con oír una frase una vez antes; la frase sobre la apelación a la mayoría chocaba con la
  historia). Lector escéptico: apto con cambios (Wilson decía «esta mañana» al día siguiente; «su hermano» ambiguo;
  el reto 2 admitía «Rosa» como respuesta; el experimento podía difundir rumores o interrogar a vecinos; la conserje
  se reía del dibujo; el reto 1 era obvio → «calentamiento»). Pedagógico y lectura en voz alta: apto con 4 arreglos
  de frases. QA: apto (en el móvil la tabla se cortaba → se quitó la columna «Cuándo»).
- **Mejora de la web: retos de días anteriores** en /reto/. Al pie, «¿Te has perdido alguno?» con los últimos 7
  días; cada uno abre /reto/?dia=AAAA-MM-DD con «El reto del viernes, 18 de diciembre». Se puede jugar y compartir,
  pero no cuenta para la racha ni guarda nada. Las fechas futuras se ignoran (no se adelantan retos). QA lo probó
  en 7 zonas horarias, sin JavaScript y con teclado; arregló un fallo de fechas en zonas UTC+12 o más.
- **Arreglo pequeño: fuentes de «Sesgo de grupo» comprobadas con búsqueda web** (Tajfel 1970, Tajfel et al. 1971,
  Brewer 1999, Marques et al. 1988): correctas, y también el reparto al azar del estudio Klee/Kandinsky. Una frase de
  la caja de matices era interpretación y se suaviza («lo que parecía pesar era que los suyos quedaran por delante,
  más que hacer daño a los otros»). Útil antes del cuento del lunes sobre esta idea.
- Sin *issues* de lectores abiertas. PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel: no se ha tocado.

**KPIs antes → después**
- Fichas 72 → 73 · recursos 6 → 7 · ideas clave con puerta: 9-12 10/11 → 11/11 ✅ (total 27/32 → 28/32) · enlaces
  rotos 0 · huérfanas 0 · demasiado largas en el móvil 0 ✅ · Lighthouse ficha nueva 99/100/96/100 y /reto/
  99/100/100/100 (el 96, como siempre, por el antirrobots de Cloudflare bloqueado en esta sesión).
- Audiencia: 10 visitas en 7 días, 50 en 30 días (cifras de muestra, poco fiables).

**Siguiente**: cuento de la semana del 21-12 sobre el **sesgo de grupo** (fuentes ya confirmadas); un caso de
redes para adolescentes de hombre de paja, verdad ilusoria y superviviente; formato nuevo de enero («¿Te la
cuelan?»).

## 2026-12-18 (viernes) · «Efecto de verdad ilusoria», lista de ideas clave por edad y fuentes de «Equívoco»

**Hecho**
- **Ficha nueva: «Efecto de verdad ilusoria»** (/sesgos/efecto-de-verdad-ilusoria/; 9-12, adolescentes y adultos;
  ~1.210 palabras, 15,6 pantallas de 16). Lo que oímos muchas veces nos parece más cierto, aunque sea falso: el
  rumor del examen que llega tres veces desde el mismo sitio, la cadena «reenvía o te cierran la cuenta», el
  eslogan de una marca inventada y la frase hecha de la oficina. Por qué ocurre (fluidez), en qué se distingue del
  sesgo de disponibilidad y de la apelación a la mayoría, cinco estudios (Hasher et al. 1977, Dechêne et al. 2010,
  Fazio et al. 2015, Pennycook et al. 2018, Fazio y Sherry 2020 con niños de 5 y 10 años), cómo protegerse y una
  caja de matices: repetido no significa falso, el efecto tiene límites y desmentir un bulo sí funciona (el «efecto
  rebote» es raro). Actividad «El juego del me suena». Casos nuevos en las dos tandas de «¿Qué sesgo es?» (la joroba
  del camello; el enlace de las ofertas, más sutil), pregunta para la chuleta (sigue en 1 hoja) y enlaces desde «Sesgo de
  disponibilidad» y «Apelación a la mayoría».
  Rigor (con búsqueda web, 7 fuentes y los 5 mitos comprobados): VISTO BUENO con un matiz (pensar si algo es verdad
  al leerlo protege sobre todo si se sabe del tema). Lector escéptico: apto con cambios (la cadena usaba la frase de
  la apelación a la mayoría; el eslogan del zumo no afirmaba nada comprobable; la actividad con solo mitos famosos
  hacía pensar poco; nombres repetidos en la misma tanda). Pedagógico: apto con cambios («marquesinas», «lo dedujo»,
  «falsos reales»). Resumen suavizado («a veces, aunque sepamos la respuesta»). La abuela crédula → «el tío Andrés»
  (no asociar edad con credulidad).
- **Mejora: lista de ideas clave por edad (O1-KR2)** en `data/ideas-clave.json`, con su aviso en `npm run kpis`:
  ~10 ideas por edad y su puerta de entrada (peques: un cuento; 9-12: acertijo, juego o historia; adolescentes: un
  caso de redes, publicidad o compras con dirección fija). El script comprueba que cada puerta existe. Resultado:
  peques 9/10 (falta sesgo de grupo), 9-12 10/11 (falta verdad ilusoria), adolescentes 8/11 (faltan hombre de
  paja, verdad ilusoria y superviviente). Sustituye al antiguo «% de ideas con cuento» como guía de qué hacer.
- **Arreglo pequeño: fuentes de «Equívoco» comprobadas con búsqueda web** (Aristóteles cap. 4, Damer 7.ª ed., Bennett
  y Reglamento (CE) 1924/2006: «light» = al menos un 30 % menos; «sin azúcares añadidos» como dice la ficha). Todo
  correcto, sin cambios.
- **Corrección a petición de Miguel (misma mañana).** Dos textos se colaron mal: en el ejemplo de la oficina
  («los informes del lunes no los lee nadie») Elena parecía tener razón, y el caso de Óscar tenía frases raras
  («se ha convertido en frase hecha», «la dice…, y alguien…») y también parecía una decisión sensata. El lector
  escéptico había visto lo de Elena («podría defenderse») y lo dejó pasar. Ahora: ejemplo del mito del chicle
  «siete años en el estómago» y caso «El enlace de las ofertas» (frase absoluta sin origen, con los datos a mano).
  Revisados de nuevo por un lector escéptico independiente: aptos.
  **Lección**: si un revisor ve que el personaje podría tener razón, el ejemplo se cambia, no se deja; fiarse
  de compañeros veteranos sobre normas de su empresa es razonable, no un sesgo; y cada caso se lee en voz alta
  buscando referentes y frases raras antes de proponerlo.
- Sin *issues* de lectores abiertas. PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel: no se ha tocado.

**KPIs antes → después**
- Fichas 71 → 72 · sesgos 12 → 13, todos con caso en las dos tandas ✅ · casos de sesgos 24 → 26 · enlaces rotos 0 ·
  huérfanas 0 · demasiado largas en el móvil 0 ✅ · Lighthouse ficha nueva 100/100/96/100 (el 96, como siempre, por
  el antirrobots de Cloudflare bloqueado en esta sesión) · ideas clave con puerta: 27/32 (dato nuevo).
- Audiencia: 10 visitas en 7 días, 50 en 30 días (cifras de muestra, poco fiables).

**Siguiente**: cuento de la semana del 21-12 sobre el **sesgo de grupo** (única idea clave de peques sin puerta);
un caso de redes para adolescentes de hombre de paja, verdad ilusoria y superviviente; formato nuevo de enero
(«¿Te la cuelan?»).

## 2026-12-17 (jueves, 2.ª ronda) · «Punto ciego del sesgo», un caso más difícil en cada ficha de sesgos y fuentes de «Conclusión irrelevante»

**Hecho**
- **Ficha nueva: «Punto ciego del sesgo»** (/sesgos/punto-ciego-del-sesgo/; adolescentes, adultos y docentes; 14,9
  pantallas). Vemos enseguida los sesgos de los demás y casi nunca los nuestros: el penalti dudoso, el youtuber
  con el móvil regalado, «la gente se cree cualquier cosa» seguido de compartir sin leer. Experimentos de Pronin,
  Lin y Ross (2002) y Scopelliti et al. (2015: 661 adultos, más del 85 % lo muestra), ilusión de introspección,
  realismo ingenuo y una caja de matices clave: «estás sesgado» no es un argumento (ataque personal) y ser listo
  no te vacuna. Actividad «Encuesta del espejo» para clase, anónima. Casos nuevos en las dos tandas de «¿Qué sesgo
  es?» (la encuesta de tutoría; el tribunal de Beatriz, más sutil), pregunta para la chuleta (sigue en 1 hoja) y
  enlaces desde «Sesgo de confirmación» y «El arte de pensar».
  Rigor (con búsqueda web, las 4 fuentes y todas las cifras comprobadas): VISTO BUENO con un cambio (West et al.
  midieron capacidad intelectual, no conocer sesgos → «Ser listo no te vacuna», «si acaso»). Lector escéptico:
  apto con cambios (ejemplos ambiguos, lógica de la encuesta: «los demás de este grupo»; la tanda 2 delataba el
  truco con «Lo mío es distinto»). Pedagógico: apto con cambios (frases largas, «tiña»). QA: apto.
- **Mejora de la web: «Prueba uno más difícil»** en el recuadro «Ponte a prueba» de las 12 fichas de sesgos: tras
  el caso de la tanda 1, lleva directo al caso más sutil de la tanda 2. Antes la tanda 2 solo se encontraba desde
  /practica/.
- **Arreglo pequeño: fuentes de «Conclusión irrelevante» comprobadas con búsqueda web.** Gredos completada
  (traducción de Miguel Candel Sanmartín, 1982, Biblioteca Clásica Gredos 51); Hamblin (Methuen, 1970), Copi y
  Bennett, correctas; capítulos de Aristóteles correctos.
- *Issue* #50 (la bici de *non sequitur*) ya se arregló el 13-12 y está publicada, pero seguía abierta: se cierra.
- PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel: no se ha tocado.
- El Reto del día cambia el orden a partir del día 37 (19-01-2027) por el caso nuevo de la tanda 1; ningún día
  pasado ni cercano cambia.

**KPIs antes → después**
- Fichas 70 → 71 · sesgos 11 → 12, todos con caso en las dos tandas ✅ · casos de sesgos 22 → 24 · enlaces rotos 0 ·
  huérfanas 0 · demasiado largas en el móvil 0 ✅ · Lighthouse ficha nueva 100/100/96/100 (el 96, como siempre,
  por el antirrobots de Cloudflare bloqueado en esta sesión).
- Audiencia: 10 visitas en 7 días, 50 en 30 días (cifras de muestra, poco fiables).

**Siguiente**: lista de ideas clave por edad (O1-KR2); formato nuevo de enero («¿Te la cuelan?»); a partir del
21-12, el siguiente cuento.

## 2026-12-17 (jueves) · «¿Qué sesgo es?» tanda 2, material para imprimir a mano y fuente de «Apelación a la tradición»

**Hecho**
- **Pieza nueva: tanda 2 de «¿Qué sesgo es?»** (/practica/sesgos/tanda-2/; adolescentes y adultos; 12,1
  pantallas). Once casos más, uno por sesgo, más sutiles que la tanda 1: nadie dice la frase que delata el truco
  (un hermano que «ya sabía» que el móvil bajaría, una tienda con cajas bonitas y devoluciones de pago, una
  aplicación de turnos que no se abandona «ya que hemos llegado hasta aquí», la misma entrada en un partido de
  veteranos juzgada según la camiseta, una radio de clásicos…). Cada explicación da una pregunta práctica y dice
  por qué no es la opción más tentadora. Navegación entre tandas en las dos páginas; los recuentos de /sesgos/ y
  /para/ pasan a 22 casos; «Un reto rápido» de /para/adultos/ usa las dos tandas, y el Reto del día los añade al
  final de su lista (no cambia ningún día ya pasado; ahora da la vuelta más tarde).
  Rigor: VISTO BUENO (un retoque: «parece haber olvidado»). Lector escéptico: apto con cambios (el móvil bajaba en
  noviembre, mes del Black Friday → «tres semanas después, sin ninguna campaña»; «le he sacado más del doble» podía
  leerse como encuadre; «lo he mirado a fondo» invitaba a Dunning-Kruger; reconocer que el fallo de Marina sí
  merece estar en la evaluación). Pedagógico: apto con cambios («cuelga» en una venta por mensajes, «un viernes»).
- **Mejora de la web: material para imprimir más a mano.** /recursos/ abre con una línea «Para imprimir» (chuletas
  de falacias y sesgos y la hoja de los palitos, que no salía en el listado) y /para/docentes/ enlaza también la
  hoja. Los estilos de las tandas pasan a la hoja de estilos común (los usan las dos prácticas).
- **Arreglo pequeño: fuentes comprobadas con búsqueda web.** «Apelación a la tradición»: Damer (7.ª ed., 2013)
  correcta, con el capítulo añadido a la cita; Bennett y Harvey, correctas. «Sesgo retrospectivo»: todo lo que se
  atribuye a Roese y Vohs (2012) es fiel, incluido que pedir muchos finales alternativos puede aumentar el sesgo
  (la ficha ya lo decía). Pendientes del backlog cerrados.
- **Incluye la PR #61** (ejemplo de «doble cara» en «Efecto Barnum», pedido por Miguel) para que las dos PR no
  choquen en este diario: se puede aprobar cualquiera de las dos primero.
- Sin *issues* de lectores abiertas. PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel: no se ha tocado.

**KPIs antes → después**
- Fichas 70 (sin cambios) · casos de práctica de sesgos 11 → 22 · Reto del día 48 → 59 casos · enlaces rotos 0 ·
  huérfanas 0 · demasiado largas en el móvil 0 ✅ · Lighthouse 100 en rendimiento, accesibilidad y SEO (96 en
  «buenas prácticas» en fichas con formulario: el antirrobots de Cloudflare no carga desde esta sesión).
- Audiencia: 10 visitas en 7 días, 50 en 30 días (cifras de muestra, poco fiables).

**Siguiente**: lista de ideas clave por edad (O1-KR2); formato nuevo de enero («¿Te la cuelan?»); a partir del
21-12, el siguiente cuento.

## 2026-12-16 (miércoles, 2.ª ronda) · Ejemplo de «doble cara» corregido en «Efecto Barnum»

**Hecho**
- **Arreglo a petición de Miguel**: el ejemplo de frase «de doble cara» («Puedes ser muy sociable, pero también
  necesitas tus ratos a solas») no servía: quien se considera tímido no se reconoce en «sociable», y una frase
  Barnum funciona justo porque nadie se queda fuera. Ahora: «Con la gente de confianza te sueltas, pero con
  desconocidos al principio te cuesta», que vale para tímidos y abiertos. «¿A que también les va?» → «¿No les
  valdría también?» (no dar por hecho lo que piensa el lector).
- Lección para los ejemplos Barnum (y para las publicaciones de X): comprobar que la frase no deja fuera a un
  grupo grande de gente (tímidos, gente sin hermanos, etc.).

**KPIs**: sin cambios (70 fichas, 0 enlaces rotos).

## 2026-12-16 (miércoles) · «Efecto Barnum», hoja de los palitos para imprimir y fuentes de «Falso término medio»

**Hecho**
- **Ficha nueva: «Efecto Barnum»** (adolescentes y adultos; 14,5 pantallas). Por qué nos reconocemos en
  descripciones que valen para casi cualquiera: test de «qué personaje eres», horóscopo de una app, lectura de la
  mano en la feria, test de piel de una tienda. El experimento de Forer contado con datos comprobados (1948, mismo
  informe para todos, frases de un libro de astrología de quiosco, nota media 4,26 sobre 5), el origen del nombre
  (Meehl, 1956) y el estudio a ciegas de Carlson (1985). Caja de matices respetuosa con quien disfruta del
  horóscopo y experimento final con cuidado ético (contar el truco enseguida, nada de salud ni dinero). Caso nuevo
  en /practica/sesgos/ («El informe de la letra»), pregunta para la chuleta y enlace desde «Falacia del
  francotirador».
  Rigor (con búsqueda web y el artículo original de Forer): VISTO BUENO con cambios (el experimento fue en 1948;
  quitado «ni siquiera había mirado sus respuestas», que el artículo no dice; citas de Meehl y Carlson afinadas).
  Lector escéptico: apto con cambios («la mujer que lee la mano» podía sonar a estereotipo → «quien lee la mano»;
  una frase sin base convertida en pregunta; el caso hacía subir una foto de la firma a una web desconocida, mal
  hábito de seguridad → letra a mano). Pedagógico y QA: apto (un retoque de frase).
- **Mejora de la web: «La hoja de los palitos», lista para imprimir** (/recursos/hoja-de-los-palitos/). La actividad
  de «La marmota Bárbara» pedía dibujar a mano una hoja con seis columnas; ahora sale hecha, con las caras del dado
  dibujadas, en un solo folio y sin fondos de color. Notas para el adulto coherentes con la guía (nadie gana ni
  pierde). Enlazada desde el cuento y la guía didáctica. QA (móvil, escritorio, impresión en 1 hoja, lectores de
  pantalla) y pedagógico: apto.
- **Arreglo pequeño: fuentes de «Falso término medio» confirmadas con búsqueda web** (Bennett, «Argument to
  Moderation», correcta) y segunda fuente añadida (Sterling, capítulo «Middle Ground» de *Bad Arguments*, 2018).
- Sin *issues* de lectores abiertas. PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel: no se ha tocado.

**KPIs antes → después**
- Fichas 69 → 70 · sesgos 10 → 11, todos con caso de práctica ✅ · enlaces rotos 0 · huérfanas 0 · demasiado
  largas en el móvil 0 ✅ · imagen para compartir 0 pendientes. Lighthouse: 100 en rendimiento, accesibilidad y SEO
  (96 en «buenas prácticas» en fichas con formulario: el antirrobots de Cloudflare no carga desde esta sesión).
- Audiencia: 10 visitas en 7 días, 50 en 30 días (cifras de muestra, poco fiables).

**Siguiente**: lista de ideas clave por edad (O1-KR2); formato nuevo de enero («¿Te la cuelan?»); a partir del
21-12, el siguiente cuento.

## 2026-12-15 (martes, 3.ª ronda) · «Efecto Dunning-Kruger», índice «En esta ficha» y fuentes de dos falacias

**Hecho**
- **Ficha nueva: «Efecto Dunning-Kruger»** (adolescentes y adultos; ~1.225 palabras). Quien menos sabe de algo
  suele sobreestimar su nivel; según los autores, porque le faltan justo las habilidades para ver sus fallos.
  Cuatro ejemplos (examen de Física, videojuego, paella «a ojo», empleado nuevo), el estudio de 1999 contado con
  cifras exactas («superaban a 10-13 de cada 100 y creían superar a 55-68») y una caja de matices que la convierte
  en ejercicio de pensamiento crítico: el debate estadístico sigue abierto (regresión a la media), la curva del
  «monte de la estupidez» de las redes no sale del estudio, no dice que los que menos saben se crean los mejores,
  y usar «eso es Dunning-Kruger» para callar a alguien es un ataque personal. Reto de la predicción al final.
  Caso nuevo en /practica/sesgos/ («El torneo de ajedrez») y pregunta para la chuleta de sesgos. Enlazada desde
  «Sesgo de confirmación» y «Falacia de la falacia».
  Rigor (con búsqueda web, las 6 fuentes y las cifras comprobadas en el artículo original): VISTO BUENO con
  cambios (la explicación de los autores pasa a «según sus autores», porque se discute). Lector escéptico: apto
  con cambios («puesto 10-13» se leía al revés; jerga de videojuegos; Daniela decía «entre los primeros», que
  contradecía la propia ficha → «en la mitad de arriba»). Pedagógico: apto con cambios (explicada «regresión a la
  media», faltaba un espacio en el caso).
- **Mejora de la web: índice plegable «En esta ficha»** en las fichas con 4 o más apartados (50 páginas; no en
  cuentos). Lleva directo a «Cómo responder», «Para pensar» o «Fuentes» sin bajar 15 pantallas en el móvil. Plegado,
  ocupa una línea; no sale al imprimir. QA (móvil y escritorio, teclado, impresión, enlaces con tildes,
  contraste 5,4:1): todo OK.
- **Arreglo pequeño: fuentes confirmadas con búsqueda web** de «Falacia genética» (Damer y Bennett, correctas) y
  «Falacia de composición» (Damer correcta; en Bennett las entradas se llaman «Fallacy of Composition» y «Fallacy
  of Division»: corregido).
- Sin *issues* de lectores abiertas. PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel: no se ha tocado.

**KPIs antes → después**
- Fichas 68 → 69 · sesgos 9 → 10, todos con caso de práctica ✅ · enlaces rotos 0 · huérfanas 0 · demasiado largas
  en el móvil 0 ✅ (la más larga, 15,7 de 16) · imagen para compartir 0 pendientes. Lighthouse: 100 en rendimiento,
  accesibilidad y SEO; 96 en «buenas prácticas» en las fichas con formulario (el antirrobots de Cloudflare no carga
  desde esta sesión).
- Audiencia: 10 visitas en 7 días, 50 en 30 días (cifras de muestra, poco fiables).

**Siguiente**: lista de ideas clave por edad (O1-KR2); a partir del 21-12, el siguiente cuento.

## 2026-12-15 (martes, 2.ª ronda) · «Conclusión irrelevante», reverso para la baraja y fuentes de «Non sequitur»

**Hecho**
- **Ficha nueva: «Conclusión irrelevante»** (*ignoratio elenchi*; 9-12, adolescentes y adultos; ~1.200 palabras,
  14,8 pantallas). Demostrar otra cosa, a veces muy bien, y presentarla como si zanjara lo que se discutía. Cuatro
  ejemplos (Daniel llega tarde sin avisar, un trabajo con un párrafo copiado, una marca de juguetes que no contesta
  lo de las piezas pequeñas, un jefe que responde a un fallo grave hablando del esfuerzo del equipo), caja de
  matices (diferencias con *non sequitur*, hombre de paja y pista falsa; cuándo lo «otro» sí importa), reto «¿Viene
  al caso?» con dos casos que no son falacia, y caso nuevo en /practica/tanda-3/ («Los auriculares del youtuber»).
  «Non sequitur» ya enlaza a ella. La chuleta de falacias sigue en 1 hoja con 26 (era el máximo calculado).
  Rigor (con búsqueda web): VISTO BUENO con cambios (la cita de Bennett estaba mal: la *ignoratio elenchi* aparece
  como otro nombre de «Red Herring», y «Missing the Point» como otro nombre de «Avoiding the Issue»; hombre de paja
  «se parece», no «es un caso concreto»; reto 1 ambiguo). Lector escéptico: apto con cambios (Daniel sonaba a
  pista falsa → ahora ofrece una conclusión, «¡ha merecido la pena!»; Inés ya no acusa a un compañero en el grupo de
  clase; reto del hámster admitía otra lectura; distractor «apelación a la tradición» demasiado obvio → ad
  hominem). Pedagógico: apto con tres retoques de frases.
- **Mejora de la web: reverso común para la baraja de falacias** (P2 del backlog). Al imprimir, la última hoja trae
  nueve reversos iguales («?», «Sine Fallaciis · Baraja de falacias», «¿Y cómo lo sabemos?») para recortar y pegar
  detrás de cada carta: así nadie ve qué carta es cuando están boca abajo. Se pega en vez de imprimir a doble cara
  porque cada impresora encaja las caras de forma distinta. En pantalla se ve uno de muestra. Hecho solo con bordes
  y texto, para que salga aunque la impresora no imprima fondos. La baraja impresa pasa de 4 a 5 hojas. El juego 3
  decía «¡escribidla detrás!»; ahora «¡apuntadla y guardadla con la baraja!».
- **Arreglo pequeño: fuentes de «Non sequitur» confirmadas con búsqueda web** (Bennett 2012 y Copi, Cohen y
  McMahon 2011, correctas; afinada la editorial: Pearson Education, sello Prentice Hall, también en la ficha nueva).
- Sin *issues* de lectores abiertas. PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel: no se ha tocado.

**KPIs antes → después**
- Fichas 67 → 68 · falacias 25 → 26, todas con caso de práctica ✅ · enlaces rotos 0 · huérfanas 0 · demasiado
  largas en el móvil 0 ✅ · imagen para compartir 0 pendientes. Lighthouse: 100 en rendimiento, accesibilidad y SEO;
  96 en «buenas prácticas» en las fichas con formulario (el antirrobots de Cloudflare no carga desde esta sesión).
- Audiencia: 10 visitas en 7 días, 50 en 30 días (cifras de muestra, poco fiables).

**Siguiente**: lista de ideas clave por edad (O1-KR2); a partir del 21-12, el siguiente cuento. La chuleta de
falacias ya está llena: antes de la 27.ª falacia, decidir qué se quita al imprimir.

## 2026-12-15 (martes) · Baraja de falacias para recortar, «Compartir el reto de hoy» y dos fuentes confirmadas

**Hecho**
- **Material de clase nuevo: «Baraja de falacias»** (/recursos/baraja-de-falacias/; O1-KR3, «una baraja o material
  imprimible de clase»). Doce cartas para imprimir y recortar (ad hominem, hombre de paja, falso dilema, causa
  falsa, generalización apresurada, pendiente resbaladiza, mayoría, autoridad, emoción, tu quoque, carga de la
  prueba y pregunta compleja). Cada carta: un ejemplo nuevo de cómo suena, una pista para pillarla y un
  «contraataque» amable. Tres juegos: «¿Qué falacia es?» por equipos, «Inventa la tuya» (en grupo, sin nombres de
  gente real) y «Contraataque» por parejas (sin ganador). Al imprimir salen como naipes de 6,3 × 8,8 cm con línea
  de corte, 6 por hoja en las dos primeras (4 hojas en total con las reglas). En el móvil, 12,4 pantallas.
  Enlazada desde /para/docentes/, la chuleta de falacias y «Detectives de falacias».
  Rigor (con búsqueda web): VISTO BUENO con cambios (quitada la marca inventada «Mimitos», que se parece a marcas
  reales de mascotas; la pista de autoridad decía que «fiarse» es la trampa → ahora «usar como prueba»; el falso
  dilema se leía como «verdadero escocés» → ejemplo nuevo; «9 a 17 años»). Lector escéptico: apto con cambios
  (pendiente resbaladiza demasiado absurda y parecida al reto de su ficha → ejemplo del balón; carga de la prueba
  y pregunta compleja se parecían a los de sus fichas → ejemplos nuevos; reglas para 25 alumnos: nombres en la
  pizarra, portavoz que rota, grupos de 4-5, cartas por pareja; aviso de no usar nombres de compañeros).
  Pedagógico: apto con cambios (reglas más claras al leerlas en voz alta, «desmientas» → «demuestres que es
  falso», pregunta final sobre uno mismo).
- **Mejora de la web: botón «Compartir el reto de hoy»** en /reto/ (P2 del backlog). Comparte el caso y las
  opciones, **nunca la solución**, para que quien lo reciba pueda pensarlo sin salir del mensaje (misma idea que
  las publicaciones de X). Con el menú de compartir del móvil o, si no hay, copiando el texto. Probado.
- **Arreglo pequeño: fuentes confirmadas con búsqueda web** de «Falacia del jugador» (las tres, correctas; añadida
  Miller y Sanjurjo, 2018, que respalda «estudios posteriores han revisado sus cálculos») y «Apelación a la
  novedad» (Bennett, correcta; añadida Pirie, 2015, como segunda fuente).
- Sin *issues* de lectores abiertas. PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel: no se ha tocado.
  Desde esta sesión no se puede abrir sinefallaciis.com (la red de la sesión no lo permite).

**KPIs antes → después**
- Fichas 66 → 67 · enlaces rotos 0 · huérfanas 0 · demasiado largas en el móvil 0 ✅ · imagen para compartir 0
  pendientes. Lighthouse: 100 en rendimiento, accesibilidad y SEO; «buenas prácticas» 96 en las fichas con
  formulario de comentarios, porque desde esta sesión no carga el antirrobots de Cloudflare (no es un fallo de la web).
- Audiencia: 0 visitas en 7 días, 40 en 30 días (cifras de muestra, poco fiables).

**Siguiente**: lista de ideas clave por edad (O1-KR2); a partir del 21-12, el siguiente cuento. Si la baraja gusta,
una segunda baraja de sesgos.

## 2026-12-14 (lunes, 2.ª ronda) · Cuento del «ya toca», libros verificados con búsqueda web y «Saltar al contenido»

**Hecho**
- **Cuento nuevo: «La marmota Bárbara y el seis que no llegaba»** (4-8 años, ~560 palabras; primera puerta de
  entrada para peques a la [falacia del jugador](/falacias/falacia-del-jugador/), O1-KR2). Bárbara lleva cinco
  tiradas sin el seis que necesita para salir y está segura de que el dado «se lo debe». La lechuza Uma mezcla el
  dado con otro idéntico recién sacado de la caja: «¿cuál es el que te debe el seis?». Al final salen dos seises
  seguidos (el seis tampoco «descansa»). Es un juego inventado, no el parchís (allí se sale con un cinco). Con
  «Para hablar después», caja para adultos (también enlaza a causa falsa por lo de soplar el dado) y actividad de
  apuntar tiradas con palitos; apartado 17 en la guía didáctica de cuentos. Es el cuento de esta semana.
  Rigor: VISTO BUENO con cambios (la variante de 7-8 años de la guía podía enseñar lo contrario: con muchas
  tiradas las diferencias en palitos crecen aunque las proporciones se igualen → ahora compara si algún número se
  queda sin salir; «casi todos los adultos» → «muchos»). Lector escéptico: apto con cambios (los «dos seises
  seguidos» no cuadraban con los turnos; «un cinco» distraía a quien juega al parchís; Bárbara deja de soplar el
  dado; un razonamiento flojo de la caja; pregunta «al revés» tras un seis para no reforzar el «tocaba»; nadie
  se tapa la risa). Pedagógico: apto con retoques de frases. QA: 12 pantallas en el móvil, Lighthouse 100/100.
- **Mejora de la web: enlace «Saltar al contenido»** (accesibilidad). Invisible hasta que se pulsa el tabulador;
  lleva directamente al contenido sin recorrer el menú. No sale al imprimir. Probado en móvil y escritorio.
- **Arreglo pequeño: «Factfulness» y «El arte de pensar» verificados con búsqueda web** (se publicaron el 13-12
  sin ella). Confirmados títulos, editoriales, traducciones, los diez instintos, el test y los capítulos de
  Dobelli. Corregido: la pregunta de pobreza extrema ahora da el dato del libro (Banco Mundial: 34 % en 1993 →
  10,7 % en 2013) y deja claro que habla de los veinte años anteriores al libro; quitado que la edición inglesa
  «reúne dos libros alemanes» (no verificable) y los «capítulos de dos o tres páginas»; la crítica a Dobelli,
  concretada (2013, ideas y pasajes de otros autores sin citar con detalle).
- Sin *issues* de lectores abiertas. PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel.

**KPIs antes → después**
- Fichas 65 → 66 · ideas con cuento (solo dato) 38 % → 41 % · enlaces rotos 0 · huérfanas 0 · demasiado largas en
  el móvil 0 ✅ · Lighthouse 100 en accesibilidad en las páginas tocadas.
- Audiencia: sin datos nuevos fiables.

**Siguiente**: lista de ideas clave por edad (O1-KR2) para elegir las próximas puertas de entrada; a partir del
21-12, el siguiente cuento.

## 2026-12-14 (lunes) · Reto del día: un caso nuevo cada día y racha de días seguidos

**Hecho**
- **Formato nuevo: «Reto del día»** (/reto/; O1-KR1 de diciembre y O2-KR2, «un motivo para volver»). Cada día, un
  caso corto, el mismo para todos, que mezcla falacias y sesgos. Lo elige el navegador con la fecha del lector,
  así que **cambia a medianoche aunque no se publique nada**. Botones, corrección y explicación como en /practica/
  y una **racha de días seguidos** que cuenta días jugados, no aciertos (fallar uno difícil también enseña). La
  racha se guarda solo en el propio navegador: sin cuentas, sin cookies, nada se envía. Sin JavaScript se ve el
  caso del día de la compilación con «Ver la solución». 3,1 pantallas en el móvil.
  **14 casos nuevos escritos para el reto** (dos semanas; no salen en /practica/): ad hominem, hombre de paja,
  falso dilema, causa falsa, generalización apresurada, pendiente resbaladiza, mayoría, carga de la prueba, tu
  quoque, confirmación, disponibilidad, halo, superviviente y anclaje. 6 con adolescentes, 6 con adultos, 2 con
  niños. Después siguen, alternos, los 34 de /practica/: 48 días antes de repetir.
  Rigor (sin búsqueda web): VISTO BUENO con correcciones (impresora «mucho más papel», no «el doble»; caso de las
  libretas tenía dos respuestas defendibles → se cambió la opción de halo; el anclaje con número de participante
  es el menos sólido en los estudios → caso nuevo de la jirafa con la pregunta «¿más de X, o menos?», como los
  experimentos clásicos). Lector escéptico: aptos con cambios (tres casos se parecían a otros ya publicados;
  entrenadora con un dilema más claro; Teo: «no sabes quién hay detrás de esas cuentas»; marcas inventadas
  quitadas porque no se podía comprobar que no existen; «cuñado» → «hermano» para evitar el tópico; el sushi ya
  no empuja a comer lo que no gusta). Pedagógico: apto con cambios (en la jirafa, «más o menos de 12 metros» se
  leía como «unos 12»; la profe avisa de que los números son al azar; tres frases más claras).
- **Mejora de la web: el reto, enlazado donde se practica.** «Un reto rápido» (portada y /para/), /empieza/,
  /practica/ y /practica/sesgos/ enlazan el Reto del día, y está en el mapa del sitio. Los estilos de los
  ejercicios pasan a un archivo común (src/styles/practica.css) para que /reto/ y /practica/ se vean igual.
- **Arreglo pequeño:** «Un reto rápido» decía «Prueba los 25 retos», pero /practica/ enseña 10 por página. Ahora
  dice «25 casos en 3 tandas».
- QA: compilación, 0 enlaces rotos, Lighthouse 100 en /reto/, /practica/ y /practica/sesgos/; racha probada con
  días seguidos, día saltado, cambio de hora (29-03-2027), almacenamiento bloqueado y datos guardados corruptos
  (arreglado: ya no da error). Mensaje corregido: tras perder una racha ya no dice «¡Primer día!».
- Sin *issues* de lectores. PR #54 (cuenta de X) sigue abierta sin comentarios de Miguel: no se ha tocado. Sin
  búsqueda web ni acceso a sinefallaciis.com desde esta sesión.

**KPIs antes → después**
- Fichas 65 → 65 (hoy la pieza es un juego, no una ficha) · casos para practicar 34 → 48 · huérfanas 0 · enlaces
  rotos 0 · demasiado largas en móvil 0 ✅ · Lighthouse 100 en las páginas tocadas.
- O1-KR1 (un formato nuevo al mes): diciembre ✅ · O2-KR2 (motivo para volver): primer paso ✅.
- Audiencia: sin datos nuevos fiables (7 días: 0 visitas; 30 días: 40, todas «directo» desde EE. UU.).

**Siguiente**: el 15-12, una puerta de entrada para peques o 9-12 (lista de ideas clave por edad, O1-KR2). El
reto tiene casos para 48 días; antes del 29-01-2027, añadir casos nuevos al final de la secuencia.

## 2026-12-13 (domingo, 2.ª ronda, a petición de Miguel) · Revisión de los KPIs y transparencia con los comentarios

**Hecho**
- **Comentarios de lectores, con transparencia.** Miguel preguntó cómo se sabía que los comentarios del formulario
  (los dos libros, la bici de *non sequitur*) eran suyos. No se sabía: son anónimos. Se aceptaron por lo que
  decían (el de la bici tenía razón y pasó las revisiones; el de los libros coincidía con una petición suya del
  backlog), pero el informe no lo explicaba bien. Desde hoy, CLAUDE.md pide juzgar cada comentario por su
  contenido y contar en cada informe qué escribió cada lector, qué se decidió y por qué.
- **KPIs revisados** (docs/KPIS.md): el «% de ideas con cuento» pasa a ser solo un dato (bajaba al publicar
  falacias y empujaba a escribir cuentos por cumplir); «≥8 fichas al mes», también. El nuevo O1 es «Que apetezca»:
  un formato nuevo y original al mes (reto del día, juegos, baraja de clase…) y una puerta de entrada para cada
  edad en las ideas que de verdad le sirven. Retirada la propuesta de «dos cuentos por semana». CLAUDE.md: la
  pieza diaria puede ser una ficha o un juego/reto/actividad, y decide la misión, no el KPI.
- Backlog: lista de formatos nuevos en P1.

**Siguiente**: el 14-12, primer formato nuevo (propuesta: reto del día) en vez de un cuento por cumplir.

## 2026-12-13 (domingo) · Factfulness y El arte de pensar, buscador el doble de ligero y la bici de *non sequitur*

**Hecho**
- **Dos libros nuevos en /libros/** (los pidieron Miguel el 12-12 y un lector en la *issue* #51; adultos y
  docentes): **«Factfulness»** (Rosling, 2018; ~690 palabras, 10,1 pantallas) y **«El arte de pensar»** (Dobelli,
  2011; ~600 palabras, 8,9 pantallas). Factfulness: el test inicial, los diez «instintos», «mal y mejor a la vez»,
  los cuatro niveles de ingresos, el matiz de las críticas a su optimismo (y los cinco riesgos globales que el
  libro sí toma en serio) y una pregunta de pobreza extrema con nota sobre cómo se mide. Dobelli: divulgación
  rápida, no un estudio; crítica neutral de que a veces resume ideas ajenas sin citarlas con detalle; aviso del
  «punto ciego del sesgo» (Pronin, Lin y Ross, 2002) y plan de un sesgo por semana con /practica/sesgos/.
  Las enlazan «Sesgo de disponibilidad», «Coste hundido» y «Pensar rápido, pensar despacio». Libros 2 → 4.
  Rigor (sin búsqueda web): VISTO BUENO con correcciones en los dos (la respuesta de pobreza como «la opción que
  más se acerca», instintos «se parecen a» sesgos, conexiones marcadas como nuestras; «no es psicólogo ni
  investigador», aviso menos tajante, «aparecen en el libro» en vez de «tienen capítulo»). Lector escéptico:
  aptas con cambios (pregunta con fechas, «veinte años anteriores a 2017», para que no engañe en 2026; menos tono
  de reseña; ejemplo del plato → libro). Pedagógico: aptas con cambios (resumen de Factfulness decía que los
  instintos «ayudan»).
- **Mejora de la web: el índice del buscador pesa la mitad** (437 → 216 KB; comprimido, 149 → 82 KB). Guarda
  cada palabra de cada ficha una sola vez, ya sin tildes, y quita las que caben dentro de otra más larga. Encuentra
  exactamente lo mismo (comprobado con una batería de búsquedas) y los resultados llegan antes en el móvil.
- **Arreglo: solución 4 del reto de *non sequitur*** (*issue* #50 de un lector, prioridad máxima). Ahora explica
  que la bici en el patio es una buena pista y que «seguramente ha venido» sería razonable con otra razón más;
  lo que no se sigue es darlo por hecho. Y la conecta con el ejemplo del pijama de la caja: allí la razón que
  falta es casi siempre verdad; aquí es dudosa.
- QA: compilación, 0 enlaces rotos, 0 huérfanas, Lighthouse 100 en listados y 99-100/100/96/100 en fichas (el 96
  es el formulario de lectores bloqueado en local). Sin búsqueda web ni acceso a sinefallaciis.com desde esta
  sesión.

**KPIs antes → después**
- Fichas 63 → 65 · libros 2 → 4 · huérfanas 0 · enlaces rotos 0 · demasiado largas en móvil 0 ✅.
- *Issues* de lectores abiertas 2 → 0 (se cierran al publicar) ✅ · índice del buscador 437 → 216 KB.
- Falacias y sesgos con cuento 38 % ⚠️ (sin cambio; el cuento de la semana, desde mañana).

**Resumen de la semana (07-12 → 13-12)**: fichas 54 → 65. Siete falacias (genética, composición, falso término
medio, jugador, equívoco, *non sequitur*…), un sesgo (grupo), una historia (los rayos N: cumple el KR2), una guía
didáctica de 9-12, dos libros y un cuento. Técnica: buscador con filtro por edad, sinónimos y sin saltos;
listados más cortos en el móvil; glosario con ejemplos plegables. Tendencia: calidad técnica estable en verde;
el porcentaje de ideas con cuento **baja** (45 % → 38 %) porque crecen las falacias más rápido que los cuentos
(uno por semana). La audiencia sigue sin datos fiables.

**Siguiente**: el 14-12, cuento de una idea sin cuento. Prioridades de la semana: (1) cuento; (2) frenar falacias
nuevas y dar cuento/práctica a las que ya hay; (3) entender la audiencia (parece contar robots).

## 2026-12-12 (sábado, 3.ª ronda, lanzada a mano) · Non sequitur, los rayos N en la guía de 9-12 y buscador sin saltos (de verdad)

**Hecho**
- **Nueva falacia: «Non sequitur»** («no se sigue»; 9-12, adolescentes y adultos; ~1.285 palabras, 14,1 de 16
  pantallas): la conclusión no sale de las razones, aunque las razones sean ciertas. Ejemplos inventados: la profe
  simpática que «seguro» no pone examen, la crema en frasco reciclado, Lucía y el mensaje sin contestar, Raúl y el
  programa bonito. Caja de matices: la «familia grande» de las falacias, afirmar el consecuente (calle mojada:
  como pista vale, como demostración no), la premisa que no se dice pero es razonable, la diferencia con la
  conclusión irrelevante, el efecto halo detrás de muchos saltos y la falacia de la falacia. Reto de 5 casos (dos
  razonan bien; el 3 y el 4 son pareja trampa) y actividad. Caso nuevo en /practica/tanda-3/ («La letra de
  Mario»). La enlazan equívoco y falacia del jugador. Falacias 24 → 25.
  Rigor (sin búsqueda web): VISTO BUENO con correcciones (calle mojada y bici como «pista, no prueba»; solución del
  bolígrafo menos absoluta; tiempos verbales del caso 3; matiz de que no todos los libros separan igual la
  conclusión irrelevante). Lector escéptico: apta con cambios (casi todos los ejemplos eran efecto halo → caja
  que lo distingue y enlace; tareas de Mario realistas para un niño; «no tienen nada que ver» exageraba; reto 5
  admitía otra lectura). Pedagógico: apta con cambios (el reto 2 del euro encontrado se confundía con
  superstición → «Mi hermana ya ha terminado sus deberes. Así que yo ya puedo ponerme a jugar»).
- **Mejora de la web: el buscador ya no salta, tampoco en escritorio.** La causa real: el código que reserva el
  hueco iba al final de la página, después del pie, y a veces el navegador pintaba el pie antes. Ahora un
  script pequeño va justo tras la lista. Saltos medidos (CLS) con «anuncio», «mayoria» y una búsqueda sin
  resultados: de hasta 0,12 (escritorio) y 0,26 (móvil) a 0 en todos.
- **Arreglo pequeño: «Los rayos N» en la guía didáctica de 9-12** (estaba en el backlog). Apartado 8 nuevo con la
  actividad de los 6 folios adaptada a clase (grupos de tres, sobre cerrado con la clave, recuento por ronda y
  nunca por persona, tiempos orientativos, debate sobre si fue justo no avisar). La práctica pasa a ser el
  apartado 9 y ahora menciona la tercera tanda. «Nueve sesiones» en la guía y en «Empieza aquí». Lector
  escéptico: apta con cambios (acercarse de frente en vez de andar hacia atrás; quien mira en 2.º y 3.º lugar ya
  conoce el truco; el resultado puede salir al revés y se dice qué hacer).
- QA: compilación, 0 enlaces rotos (185 revisados), Lighthouse 100 en listados y 100/100/96/100 en fichas (el 96
  es el formulario de lectores bloqueado en local). El QA pilló que con 25 falacias **la chuleta impresa pasaba a 2
  hojas**: márgenes e interlineado de impresión algo más ajustados, vuelve a 1 hoja (caben 26; con 27, no).
  El buscador da 94 en rendimiento en local porque el servidor de prueba no comprime el índice (437 KB); con
  compresión, como Cloudflare, da 100.
- Sin *issues* ni PRs abiertas. Sin búsqueda web ni acceso a sinefallaciis.com desde esta sesión.

**KPIs antes → después**
- Fichas 62 → 63 · falacias 24 → 25 · huérfanas 0 · enlaces rotos 0 · demasiado largas en móvil 0 ✅.
- Falacias con caso de práctica 100 % → 100 % ✅ · /falacias/ 6,8 → 7 pantallas (máx. 10).
- Falacias y sesgos con cuento 39 % → 38 % ⚠️ (el próximo cuento, desde el 14-12).

**Siguiente**: el 14-12, cuento de una idea sin cuento. La chuleta de falacias solo admite 1 más en una hoja.

## 2026-12-12 (sábado, 2.ª ronda, lanzada a mano) · Los rayos N, listados más cortos en el móvil y buscador sin saltos

**Hecho**
- **Nueva historia: «Los rayos N, la luz que solo veían algunos»** (9-12, adolescentes y adultos; ~1.000
  palabras, 12,6 de 16 pantallas). Blondlot anuncia en Nancy (1903) unos rayos que se «ven» como un leve aumento
  de brillo juzgado a ojo; en 1904 R. W. Wood retira a oscuras el prisma de aluminio y Blondlot sigue dando las
  mismas medidas. Sin burla ni lectura nacional («no fue cosa de un país ni de ser poco listo»). Actividad en
  grupos de tres: 6 folios (3 con un punto casi invisible), ronda con pistas y ronda a ciegas con un tercero que
  baraja sin mirar. Pregunta sobre si fue justo hacerlo sin avisar. La enlazan Hans, Franklin y «A ciegas» del
  glosario. Historias 5 → 6: **cumple el KR2 del trimestre**.
  Rigor (sin búsqueda web): VISTO BUENO con correcciones (las medidas las daba Blondlot, no «Blondlot y su
  ayudante»; en Francia el interés tardó unos años más en apagarse; resumen ≤25 palabras). Lector escéptico:
  apta con cambios (la actividad de 2 folios no podía mostrar el efecto → 6 folios, distancia en la que se duda,
  ronda a ciegas de verdad; explicar por qué quitar el prisma demuestra algo; «se lo guardó» → «lo apartó»).
  Pedagógico: apta con cambios (comparación de la actividad con Wood mal hecha; apuntar el número del folio;
  «las pruebas a ciegas» activaba «Prueba» del glosario con otro sentido → «los experimentos a ciegas»).
- **Mejora de la web: listados más cortos en el móvil.** En los listados de sección, en pantallas estrechas, las
  tarjetas ya no enseñan las etiquetas (no eran enlaces) y tienen menos relleno. /falacias/ 9,3 → 6,8 pantallas
  y /cuentos/ 8,3 → 6,8: ya caben ~6 falacias más sin pasar de 10. En escritorio no cambia nada. El QA pilló que
  la primera versión ocultaba también la sección en el buscador, los contadores de la portada y «Sigue pensando»:
  corregido (solo afecta a los listados de sección).
- **Arreglo pequeño: el buscador ya no salta al llegar los resultados** (estaba en el backlog). Con /buscar/?q=…
  se reserva sitio mientras cargan. Saltos medidos (CLS): móvil 0 en todos los casos; escritorio de 0,03-0,25 a
  0-0,13.
- QA: compilación, 0 enlaces rotos, 0 huérfanas, Lighthouse 100 en listados y 100/100/96/100 en fichas (el 96 es
  el formulario de lectores bloqueado en local). Sin *issues* ni PRs abiertas (la #47 de esta mañana ya está
  publicada). Sin búsqueda web en esta sesión.

**KPIs antes → después**
- Fichas 61 → 62 · historias 5 → 6 ✅ (KR2) · huérfanas 0 · enlaces rotos 0 · demasiado largas en móvil 0 ✅.
- Listado más largo en el móvil 9,3 → 8,7 pantallas (ahora /empieza/; /falacias/ 6,8).
- Falacias y sesgos con cuento 39 % ⚠️ (sin cambio; el próximo cuento, desde el 14-12).

**Siguiente**: el 14-12, cuento de una idea sin cuento. Ya hay sitio en /falacias/ para *non sequitur*.

## 2026-12-12 (sábado) · Equívoco, buscador por edades y «Endogrupo» en el glosario

**Hecho**
- **Nueva falacia: «Equívoco»** (falacia de equivocación o de ambigüedad; 9-12, adolescentes y adultos;
  ~1.300 palabras, 14,9 de 16 pantallas): usar una palabra con un sentido al principio del razonamiento y con
  otro al final. Ejemplos inventados y cotidianos: el ratón (animal / del ordenador), «recoge tu cuarto»
  (ordenar / meterlo todo debajo de la cama), un juego «gratis» con gemas de pago, patatas *light* (que en la UE
  significa al menos un 30 % menos que un producto parecido, no «poco») y «es solo una teoría». Caja de matices:
  los chistes no son falacia, diferencia con la anfibología, cuándo se junta con el hombre de paja, la letra
  pequeña que engaña sin cambiar de sentido («hasta un 50 %»), y la falacia de la falacia. Reto de 5 casos (dos
  razonan bien) y actividad con palabras de anuncios. Caso nuevo en /practica/tanda-3/ («La mente abierta»). La
  enlaza el hombre de paja. Falacias 23 → 24; la chuleta sigue cabiendo en 1 hoja.
  Rigor (sin búsqueda web): VISTO BUENO con correcciones (cita de Aristóteles, *Refutaciones sofísticas* cap. 4,
  solo con su inicio 165b23; en el juego «para seguir rápido» → «para seguir jugando», porque si no Leo tenía
  razón). Lector escéptico: apta con cambios (el caso «tema libre» era un cambio de alcance, no de sentido →
  «Entrada libre» del museo; la caja destripaba un caso del reto; fuera «natural», que no era equívoco;
  «corazonada» → «suposición»; Sergio, el de los 2.000 «amigos», con 16 años). Pedagógico: apta con cambios
  («haz la prueba de la sustitución» activaba «Prueba» del glosario con otro sentido: reescrito).
- **Mejora de la web: el buscador filtra por edades.** Debajo de la caja hay botones «¿Para quién?» (Todas ·
  Peques · 9-12 · Adolescentes · Adultos · Docentes), como en los listados. Se recuerdan en la dirección
  (/buscar/?q=anuncio&para=9-12), así que se puede enlazar una búsqueda para una edad. Si no hay nada para esa
  edad pero sí para otras, lo dice. Probado en móvil, escritorio y con teclado.
- **Arreglo pequeño: «Endogrupo» en el glosario** (estaba en el backlog), con ejemplo del campamento; sale en el
  recuadro de palabras del sesgo de grupo.
- QA: compilación, 0 enlaces rotos, 0 huérfanas, Lighthouse 100 en listados, buscador y glosario y
  100/100/96/100 en fichas (el 96 es el formulario de lectores bloqueado en local).
- Sin *issues* ni PRs abiertas. Sin búsqueda web ni acceso a sinefallaciis.com desde esta sesión. Sin cuento: el
  de esta semana fue el del 07-12.

**KPIs antes → después**
- Fichas 60 → 61 · falacias 23 → 24 · huérfanas 0 · enlaces rotos 0 · demasiado largas en móvil 0 ✅.
- Falacias con caso de práctica 100 % → 100 % ✅ · /falacias/ 8,9 → 9,3 pantallas (máx. 10) · glosario 18,2 → 18,6 (máx. 20).
- Falacias y sesgos con cuento 41 % → 39 % ⚠️ (el equívoco aún no tiene cuento; el próximo, desde el 14-12).
- Visitas últimos 7 días: 0 (datos del 11-12).

**Siguiente**: desde el 14-12, un cuento de una idea sin cuento. /falacias/ ya está en 9,3 de 10 pantallas: antes
de la próxima falacia, compactar el listado.

## 2026-12-11 (viernes) · Sesgo de grupo, chuleta de falacias en una hoja y «Sucesos independientes» en el glosario

**Hecho**
- **Nuevo sesgo: «Sesgo de grupo»** (favoritismo endogrupal, «los nuestros primero»; 9-12, adolescentes y adultos;
  ~1.320 palabras, 15,5 de 16 pantallas): valoramos mejor, creemos más y tratamos mejor a quienes sentimos de
  nuestro grupo, aunque el grupo se haya formado por algo sin importancia. Ejemplos inventados y cotidianos (murales
  de 5.º A y 5.º B, dos cabañas de campamento que se saltan la misma prueba, el penalti según la camiseta, dos
  equipos de un trabajo, un audio del grupo de la familia). Experimentos de «grupo mínimo» de Tajfel (Bristol,
  Klee y Kandinsky, reparto al azar). Caja de matices: pertenecer a un grupo no es malo; el sesgo es más favorecer
  a los nuestros que perjudicar a los otros (Brewer, 1999); diferencia con el efecto halo; generalización
  apresurada; efecto oveja negra. Actividad «murales sin nombre» pensada para que nadie quede señalado ni sea un
  concurso. Caso nuevo en /practica/sesgos/ («El plan de la excursión»). La enlazan el efecto halo y el sesgo de
  confirmación. Sesgos 8 → 9. Sin colectivos reales ni el experimento de la cueva de los ladrones (enfrentamiento).
  Rigor (sin búsqueda web): VISTO BUENO con correcciones (los chicos sí se conocían, pero trabajaban a solas; sabían
  el grupo de cada número; también intentaban ser justos; frases tajantes suavizadas). Lector escéptico: apta con
  cambios (el ejemplo del campamento acusaba sin base; en el caso, Irene no podía desconocer el cartel de su clase
  → estuvo con gripe; la actividad podía señalar a un niño; penalti más realista; matiz de que fiarse de quien sabe
  es razonable). Pedagógico: apta con cambios (actividad con el mismo número de trabajos por grupo y sin premio;
  «cubículo» → «espacio separado»; «murales a ciegas» → «sin nombre», porque activaba el término «A ciegas» del
  glosario).
- **Mejora de la web: la chuleta de falacias vuelve a caber en una hoja A4.** Con 23 falacias ya ocupaba dos. Al
  imprimir, de los «otros nombres» de cada falacia sale solo el primero (en pantalla siguen los tres). Queda sitio
  para ~2 falacias más; la de sesgos (9) sigue en una hoja.
- **Arreglo pequeño: «Sucesos independientes» en el glosario** (estaba en el backlog, para la falacia del jugador),
  enlazado desde esa ficha. Al hacerlo salió un fallo: los términos de varias palabras no se reconocían si el texto
  los partía en dos líneas o llevaban un enlace en medio. Arreglado: ahora salen también «Muestra» en
  generalización apresurada y superviviente, y «Fuente» en disponibilidad (todas bien usadas).
- QA: compilación, 0 enlaces rotos, 0 huérfanas, Lighthouse 99-100/100/96/100 en fichas (el 96 es el formulario de
  lectores bloqueado en local) y 100 en listados; capturas en móvil revisadas.
- Sin *issues* ni PRs abiertas. Sin búsqueda web ni acceso a sinefallaciis.com desde esta sesión. Sin cuento: el
  de esta semana fue el del 07-12.

**KPIs antes → después**
- Fichas 59 → 60 · sesgos 8 → 9 · huérfanas 0 · enlaces rotos 0 · demasiado largas en móvil 0 ✅.
- Sesgos con caso de práctica 100 % → 100 % ✅ · chuleta de falacias 2 → 1 hoja ✅ · glosario 17,6 → 18,2 pantallas (máx. 20).
- Falacias y sesgos con cuento 42 % → 41 % ⚠️ (el sesgo nuevo aún no tiene cuento; el próximo, desde el 14-12).

**Siguiente**: desde el 14-12, un cuento de una idea sin cuento. Sexta historia cuando haya búsqueda web.

## 2026-12-10 (jueves) · Falacia del jugador, listados más compactos y John Snow en la ruta de docentes

**Hecho**
- **Nueva falacia: «Falacia del jugador»** (falacia de Montecarlo, «ya toca»; 9-12, adolescentes y adultos;
  ~1.250 palabras, 15 de 16 pantallas): creer que, en sucesos al azar que no dependen unos de otros, lo que ha
  salido antes cambia lo que saldrá ahora. Ejemplos inventados y cotidianos: el cinco del parchís, un sorteo de
  plazas de campamento (con el matiz de leer las bases por si dan prioridad) y un aviso sobrio para adultos sobre
  apuestas y lotería (prohibidas a menores; sin cifras ni nada que las haga atractivas; «si alguien cercano no
  puede dejar de jugar, hay ayuda»). Explica por qué «a la larga se iguala» no significa que el azar compense:
  las rachas se diluyen. Caja de matices: cuando las cosas sí dependen unas de otras (caramelos sin devolver a la
  bolsa) «ya toca» puede ser razonable; la «mano caliente» con su debate científico abierto; y sospechar de un
  dado que sale demasiado no es caer en la falacia. Reto de 5 casos (dos razonan bien) y actividad de 20 tiradas
  de moneda sin apostar nada. Caso nuevo en /practica/tanda-3/ («La flecha de los temas»). La enlaza la falacia
  del francotirador. Falacias 22 → 23.
  Rigor: VISTO BUENO con correcciones (Montecarlo es un barrio de Mónaco y el nombre viene de su casino; el caso 1
  no se sostenía sin decir que había salido cruz; sin búsqueda web: volumen y páginas de Tversky y Kahneman 1971,
  Croson y Sundali 2005 y Gilovich et al. 1985, por confirmar en línea). Lector escéptico: apta con cambios (la
  actividad podía «demostrar» la falacia con pocas tiradas; fuera el caso de los bebés y el sexo de los hijos, por
  delicado; galletas «para compartir en el recreo»; tono más suave en «Cómo responder»; el caso de práctica era
  demasiado fácil y ahora tiene la falacia del francotirador como opción tentadora). Pedagógico: apta (dos frases
  más claras).
- **Mejora de la web: listados más compactos en el móvil.** Cuando todas las fichas de una sección son para las
  mismas edades (falacias e historias), «Todas para: 9-12 · Adolescentes · Adultos» sale una vez arriba en lugar
  de repetirse en cada tarjeta. /falacias/ estaba en 9,9 de 10 pantallas y la ficha nueva lo habría pasado; ahora,
  con 23 falacias, ocupa 8,9 y hay sitio para unas cuantas más. En cuentos, sesgos y recursos (edades distintas)
  todo sigue igual y el filtro por edad funciona.
- **Arreglo pequeño: «John Snow y la fuente de Broad Street» en la ruta de docentes de «Empieza aquí»** (tenía
  5 paradas; estaba en el backlog): una historia real para enseñar a comparar grupos.
- QA: compilación, 0 enlaces rotos (~350 revisados), capturas en móvil y escritorio sin problemas, Lighthouse 100
  en listados y 99-100/100/96/100 en fichas (el 96 es el formulario de lectores bloqueado en local).
- Sin *issues* ni PRs abiertas. Esta rama parte de `main`. Sin búsqueda web ni acceso a sinefallaciis.com desde esta
  sesión. Sin cuento: el de esta semana fue el del 07-12.

**KPIs antes → después**
- Fichas 58 → 59 · falacias 22 → 23 · huérfanas 0 · enlaces rotos 0 · demasiado largas en móvil 0 ✅.
- /falacias/ 9,9 → 8,9 pantallas (máx. 10) ✅.
- Falacias y sesgos con cuento 43 % → 42 % ⚠️ (la falacia nueva aún no tiene cuento; el próximo, desde el 14-12).
- Falacias con caso de práctica 100 % ✅.

**Siguiente**: desde el 14-12, un cuento de una idea sin cuento. Sexta historia cuando haya búsqueda web.

## 2026-12-09 (miércoles, 2.ª revisión, lanzada a mano) · Falso término medio, cuentos por idea y «Retrospectivo» en el glosario

**Hecho**
- **Nueva falacia: «Falso término medio»** (argumento del punto medio, *argumentum ad temperantiam*; 9-12,
  adolescentes y adultos; ~1.290 palabras): creer que, entre dos posturas, la verdad o lo mejor tiene que estar en
  el medio solo por estar en el medio. Ejemplos inventados y cotidianos: el puente de 100 o 300 metros («pues
  200», cuando se puede medir), el tiempo de horno de un bizcocho de sobre, una aplicación que promete «dinero
  fácil» («será normalita») y la trampa de exagerar a propósito para mover el medio (un comprador de segunda mano
  que ofrece muy poco para que el «medio» le favorezca, contado desde quien vende, para aprender a reconocerlo; enlaza al efecto anclaje). Petición de Miguel: fuera el ejemplo de la jefa que parte la fecha de
  entrega y el del reparto de tareas entre hermanos, porque no parecían reales; tampoco convencieron
  una cuenta de pizzería ni una adolescente que pide de más para volver más tarde (enseñaba a manipular). El caso 3 del reto
  (una vendedora que pedía de más por un patinete) pasa a ser una foto trucada de un tiburón en una calle
  inundada, por el mismo motivo y para no repetir escenario. Caja de matices: a veces el medio es lo mejor por buenas razones (media hora de
  consola cada uno), negociar no es caer en la falacia, el falso dilema es casi su contrario y la falsa
  equivalencia su pariente. Reto de 5 casos (dos razonan bien) y actividad. Caso nuevo en /practica/tanda-3/
  («La edad del castillo»). La enlazan el falso dilema y la falsa equivalencia. Falacias 21 → 22.
  Rigor: VISTO BUENO con correcciones (dos soluciones del reto que no eran lógicamente exactas y el caso 5, que
  admitía otra lectura; sin búsqueda web: la entrada «Argument to Moderation» de Bennett 2012 queda por confirmar
  en línea). Lector escéptico: apta con cambios (el ejemplo del «dinero fácil» ya no invita a preguntar «quién la
  ha probado» y añade que lo prudente es desconfiar y consultar a un adulto de confianza; consola de 1 hora, no 3; el
  caso de práctica era demasiado obvio). Pedagógico: apta (un «él» → «ella» que quedó suelto; nombre del caso).
- **Mejora de la web: «Buscar un cuento por idea» en /cuentos/.** Un desplegable (cerrado por defecto, funciona
  sin JavaScript) con cada falacia o sesgo que tiene cuento y qué cuento lo trabaja (13 ideas, orden alfabético).
  Para que una familia o un docente que quiere trabajar «causa falsa» encuentre su cuento sin leer todas las
  tarjetas. Se rellena solo con el campo `ideas` de cada cuento. /cuentos/ 8,1 → 8,3 pantallas (máx. 10).
- **Arreglo pequeño: «Retrospectivo» en el glosario** (estaba en el backlog): ya sale en «Palabras de esta ficha»
  del sesgo retrospectivo. Glosario 16,8 → 17,6 pantallas (máx. 20).
- QA: compilación, 0 enlaces rotos, 0 huérfanas, Lighthouse 100 en listados y 99-100/100/96/100 en fichas (el 96 es
  el formulario de lectores bloqueado en local), capturas en móvil revisadas.
- Sin *issues* ni PRs abiertas. La revisión de esta mañana (PR #43) ya estaba publicada; esta rama
  (`revision-2026-12-09-b`) parte de `main`. Sin búsqueda web ni acceso a sinefallaciis.com desde esta sesión.

**KPIs antes → después**
- Fichas 57 → 58 · falacias 21 → 22 · huérfanas 0 · enlaces rotos 0 · demasiado largas en móvil 0 ✅.
- Falacias y sesgos con cuento 45 % → 43 % ⚠️ (la falacia nueva aún no tiene cuento; el próximo, desde el 14-12).
- Falacias con caso de práctica 100 % ✅.

**Siguiente**: sexta historia (necesita búsqueda web para el rigor). Desde el 14-12, un cuento de una idea sin cuento.

## 2026-12-09 (miércoles) · Falacia de composición, reto de sesgos para adultos y guía de 9-12 en «Empieza aquí»

**Hecho**
- **Nueva falacia: «Falacia de composición»** (con su pareja, la falacia de división; 9-12, adolescentes y adultos;
  ~1.290 palabras): suponer que lo que vale para cada parte vale para el todo, o al revés. Ejemplos inventados y
  cotidianos: el restaurante con buena fama, los cinco que más encestan, el carro del súper «todo es barato, así que
  hoy gastaré poquísimo», la ropa favorita que junta no pega, el collage de fotos y, de división, el coro premiado
  («estar en un buen coro es una pista, no una garantía»). Caja de matices: a veces sí se transmite (piezas rojas →
  torre roja), cualidades que se suman frente a las que aparecen al combinar, diferencia con la generalización
  apresurada y «caer en la falacia no hace falsa la conclusión». Reto de 5 casos (dos razonan bien, para que no sea
  obvio) y actividad. Caso nuevo en /practica/tanda-3/ («El equipo de estrellas»). La enlaza la generalización
  apresurada. Falacias 20 → 21.
  Rigor: VISTO BUENO con correcciones («barato» es relativo: el error es creer que gastará poco; el puzle de madera
  en vez de LEGO, que admitía pegatinas; un ejemplo de actividad que no se sostenía; sin búsqueda web: Damer 2013 y
  Bennett 2012 por confirmar en catálogo). Lector escéptico: apta con cambios (fuera la pizza de chocolate con
  anchoas, que invitaba a probar mezclas raras; el collage, para la pared y no para redes, porque la ficha es
  también para 9-12; baloncesto del cole en vez de «fichar» rivales; diccionarios en vez de libros cualesquiera).
  Pedagógico: apta (quitó un paréntesis que desvelaba un reto; «a el» → «al»).
- **Mejora de la web: «Un reto rápido» de sesgos en /para/adultos/.** El bloque de la portada y de 9-12 y
  adolescentes ahora puede sacar un caso de «¿Qué sesgo es?» (`<RetoRapido tipo="sesgos" />`). En la página de
  adultos sale uno distinto cada día, con la solución en un desplegable y enlace a la ficha del sesgo y a los 8
  casos. Funciona sin JavaScript. /para/adultos/ 7,7 → 8,7 pantallas (máx. 10). QA: compilación y enlaces OK,
  captura en móvil revisada.
- **Arreglo pequeño: la guía didáctica de 9-12 entra en la ruta de docentes de «Empieza aquí»** (publicada ayer y
  aún sin parada), en lugar de «Detectives de falacias», que ya está en la ruta de 9-12 y dentro de la propia guía.
- Sistema: las cifras de audiencia salen siempre en múltiplos de 10 (10 visitas un día, 0 otros). Probablemente es
  el muestreo de Cloudflare: cada «10» sería una sola visita real multiplicada por 10. Anotado en `docs/KPIS.md`
  para no sacar conclusiones de esas cifras hasta que haya más tráfico.
- Sin *issues* ni PRs abiertas. Esta rama parte de `main`. Sin búsqueda web ni acceso a sinefallaciis.com desde esta
  sesión. Sin cuento: el de esta semana fue el del 07-12.

**KPIs antes → después**
- Fichas 56 → 57 · falacias 20 → 21 · páginas 78 → 80 · huérfanas 0 · enlaces rotos 0.
- Falacias y sesgos con cuento 46 % → 45 % ⚠️ (baja porque la falacia nueva aún no tiene cuento).
- Falacias con caso de práctica 100 % ✅ · demasiado largas 0 ✅ (ficha nueva 14,4 de 16).
- Lighthouse 100 en todo (96 en buenas prácticas en fichas con formulario: solo en local).
- Audiencia: 10 visitas en 7 días, páginas por visita 1 ⚠️ (todo «directo»; ver la nota del muestreo).

**Siguiente**: sexta historia (cumple O1 KR2; necesita una sesión con búsqueda web). Desde el 14-12, cuento de una
idea sin cuento (efecto halo, sesgo retrospectivo, falacia genética o composición).

## 2026-12-08 (martes) · Falacia genética, guía didáctica para 9-12 años y glosario con «Efecto cuerno»

**Hecho**
- **Nueva falacia: «Falacia genética»** (o falacia del origen; 9-12, adolescentes y adultos; ~1.200 palabras):
  juzgar una idea solo por de dónde viene, no por sus razones. Aclara al principio que no tiene nada que ver con
  los genes («génesis» = origen). Ejemplos inventados y cotidianos: el truco de las capitales de un videojuego, la
  salsa que nació de un despiste, el truco de internet para quitar pegamento de un tarro, descalzarse al entrar en casa y el truco de
  doblar ropa de un anuncio. Caja de matices: el origen es una pista, no una prueba; a veces el origen es justo la
  pregunta (¿es auténtico este cuadro?); relación con el ad hominem; la trampa al revés. Reto de 5 casos y
  actividad. Caso nuevo en /practica/tanda-2/ («La canción del arcoíris»). La enlaza la apelación a la tradición.
  Falacias 19 → 20. Rigor: VISTO BUENO con correcciones (el ad hominem ataca «a quien defiende la idea», no solo
  a quien discute; algunos autores lo ven como un tipo de falacia genética; sin búsqueda web: Damer 2013 y
  Bennett 2012 por confirmar en línea). Lector escéptico: apta con cambios (aclarar «genética» antes, la prueba
  del truco es probarlo, nada de «dibujos para bebés» en el caso). Pedagógico: apta.
- **Mejora (OKR O1 KR3): Guía didáctica para 9-12 años** (/recursos/guia-didactica-9-12/, ~4.200 palabras,
  12 pantallas con desplegables): ocho sesiones de 45-55 min con las cinco historias, «Detectives de falacias»,
  «El bote de caramelos» y las prácticas; para cada una, la idea para el docente, preguntas antes, durante y
  después, una actividad de aula y enlaces. Cierra con una secuencia de 8 sesiones (o 4) y una rúbrica de
  conductas observables que no pone nota. Enlazada desde /para/docentes/, Detectives y la historia de Hans.
  Rigor: VISTO BUENO con correcciones (Pfungst, la mandíbula de Piltdown, la comparación de Snow en el sur de
  Londres). Lector escéptico: apta con cambios (la actividad de Hans se rehízo en grupos de tres con tarjetas
  para que quien pregunta de verdad no sepa el número; votar con tarjetas a la vez, nunca a mano alzada; normas
  de la cata de agua y alternativa sin beber; tiempos realistas). Pedagógico: apta.
- **Arreglo pequeño: «Efecto cuerno» en el glosario** (estaba en el backlog): el halo al revés; sale en
  «Palabras de esta ficha» del efecto halo. Glosario 16,8 → 17,2 pantallas.
- Tras revisar la vista previa, Miguel pidió cambiar el ejemplo del horario «que salió de una broma» por poco
  realista; la segunda versión (rechazar mover una reunión «porque lo hace la competencia») tampoco le
  convenció. Ahora es un ejemplo de casa: «si lo has sacado de internet, no funcionará» (un truco para quitar
  pegamento de un tarro, que se comprueba en un minuto).
- Sistema: `scripts/kpis.mjs` mide la guía nueva como página de consulta (máximo 20 pantallas, como la de cuentos).
- Sin *issues* ni PRs abiertas. Esta rama parte de `main`. Sin búsqueda web ni acceso a sinefallaciis.com desde
  esta sesión. Sin cuento: el de esta semana fue el del 07-12.

**KPIs antes → después**
- Fichas 54 → 56 · falacias 19 → 20 · recursos 4 → 5 · páginas 76 → 78 · huérfanas 0 · enlaces rotos 0.
- Falacias y sesgos con cuento 48 % → 46 % ⚠️ (baja porque la falacia nueva aún no tiene cuento).
- Falacias con caso de práctica 100 % ✅ · demasiado largas 0 ✅ (ficha nueva 14,4 de 16; guía 12 de 20).
- O1 KR3 (guía didáctica 9-12): hecha, pendiente de que Miguel la apruebe.
- Lighthouse 100 en todo (96 en buenas prácticas en fichas con formulario: solo en local).
- Audiencia: 10 visitas en 7 días, páginas por visita 1 ⚠️ (todo «directo»).

**Siguiente**: sexta historia (cumple O1 KR2; mejor en una sesión con búsqueda web). Próximo cuento desde el 14-12
(efecto halo, sesgo retrospectivo o falacia genética).

## 2026-12-07 (lunes) · Cuento «El conejo Lalo y la caja del abuelo» y glosario con ejemplos plegables

**Hecho**
- **Nuevo cuento (el de esta semana): «El conejo Lalo y la caja del abuelo»** (4-8 años; ~540 palabras), primer
  cuento del **sesgo del superviviente**. En la caja del abuelo Anselmo no hay ningún juguete roto y Lalo concluye
  que «antes nunca se rompían»; una foto de su sexto cumpleaños muestra ocho juguetes y en la caja hay tres: los
  que se rompieron o se perdieron no llegaron a la caja. Final sin moraleja: Lalo guarda en su caja los juguetes
  que aguantan y también dibujos de los que se le rompieron, «para que se puedan contar todos». Apartado 16 en la
  guía didáctica (actividad «el bote de los rotuladores»). Cuentos 15 → 16.
  Rigor: VISTO BUENO con correcciones (no igualarlo con el cuento de Toni, que es confirmación; «se rompían o se
  perdían»; actividad con premisa condicional; fuente de la ficha del sesgo). Lector escéptico: apto con cambios
  (la caja final de Lalo solo con rotos repetía el error al revés; ceras partidas no se tiran; barco de cartón;
  pregunta que aplica la idea). Pedagógico: apta (dos retoques en la guía).
- **Mejora de la web: glosario con ejemplos plegables.** Estaba a 19,9 de 20 pantallas. Ahora cada palabra enseña
  su definición y «Ver un ejemplo» se abre al pulsar; botón «Abrir todos los ejemplos»; quien llega desde
  «Palabras de esta ficha» (/glosario/#palabra) ve el ejemplo ya abierto; al imprimir salen todos. **19,9 → 16,8
  pantallas con un término más**: hay sitio para unos 10 términos más. QA: Lighthouse 100 en todo, probado con y
  sin JavaScript, teclado y tamaño táctil (los botones de letra pasan de 41 a 44 px).
- **Arreglo pequeño: término «Encuadre»** en el glosario (estaba en el backlog), con ejemplo de «9 de cada 10
  recomiendan» frente a «1 de cada 10 no recomienda»; ya sale en «Palabras de esta ficha» del efecto de encuadre.
  Además, «Correlación» estaba fuera del orden alfabético (después de «Coste hundido»): corregido.
- Sin *issues* ni PRs abiertas. Esta rama parte de `main`. Sin búsqueda web en esta sesión, así que no se hizo la
  sexta historia (necesita verificar fechas y datos) ni se pudo comprobar sinefallaciis.com desde aquí.

**KPIs antes → después**
- Fichas 53 → 54 · cuentos 15 → 16 · páginas 75 → 76 · huérfanas 0 · enlaces rotos 0.
- Falacias y sesgos con cuento 44 % → 48 % ⚠️ (meta 60 %).
- Glosario 19,9 → 16,8 pantallas (máx. 20) · demasiado largas 0 ✅ · cuento nuevo 12 de 16.
- Lighthouse 100 en todo (96 en buenas prácticas en fichas con formulario: solo en local).
- Audiencia: 20 visitas en 7 días, páginas por visita 1 ⚠️ (todo «directo»).

**Siguiente**: sexta historia (cumple el KR; mejor en una sesión con búsqueda web) y empezar la guía didáctica de
9-12 (O1 KR3). Próximo cuento, la semana que viene (efecto halo o sesgo retrospectivo).

## 2026-12-06 (domingo, 2.ª) · Historia «Franklin y el fluido invisible», /practica/ en dos tandas y glosario con «placebo» y «a ciegas»

**Hecho**
- **Nueva historia: «Franklin y el fluido invisible»** (9-12, adolescentes y adultos; ~1.000 palabras): en 1784,
  una comisión con Franklin, Lavoisier y Bailly puso a prueba el «magnetismo animal» de Mesmer en las sesiones
  de su discípulo Deslon. Con los ojos vendados, quien creía que lo magnetizaban reaccionaba aunque nadie lo
  hiciera, y al revés no notaba nada; en el jardín de Franklin en Passy, un chico de 12 años se desmayó junto a un
  árbol que no estaba «magnetizado». Idea central: **prueba a ciegas** y poder de las expectativas (antecedente
  del efecto placebo, con el matiz de que no cura enfermedades). Actividad: cata a ciegas de agua del grifo o de
  botella con diez vasos sorteados con moneda y aviso sobre el azar, más una variante «agua de manantial
  especial». Historias 4 → 5 (el KR pide 6). La enlazan Hans y James Lind.
  Rigor: VISTO BUENO con correcciones (la pregunta de la comisión deja de parecer cita literal; «Mesmer se mantuvo
  al margen» en vez de «no quiso colaborar»; «no hace falta pensar que fingiera»; la expresión «efecto placebo» es
  posterior; sin búsqueda web: volúmenes y páginas de Lopez 1993 y Herr 2005 por confirmar). Lector escéptico:
  apta con cambios (con 3 y 3 vasos se podía deducir y acertar por suerte; aclarar que «magnetizar» no es de
  imanes; «comisarios» sonaba a policía; primera pregunta que haga pensar). Pedagógico: apta con recortes, INFLESZ 78.
- **Mejora de la web: «¿Qué falacia es?» en dos tandas.** /practica/ (17,3 pantallas de 20, a un caso del
  límite) se parte en tandas de 10: /practica/ con las falacias más habituales (10,5 pantallas) y
  /practica/tanda-2/ con las menos conocidas (10,3). Botones para pasar de una tanda a otra, numeración seguida
  (casos 11-19), marcador por tanda y «Ponte a prueba» de cada falacia enlaza a su caso en la tanda que toque. Los
  casos nuevos van solos a la última tanda y, al llenarse, se crea otra página sin tocar nada. URL de siempre
  intacta. En el mapa del sitio. QA: Lighthouse 100 en las dos tandas, ejercicio probado con y sin JavaScript.
- **Arreglo pequeño: glosario con «A ciegas» y «Placebo»** (estaban en el backlog), enlazados desde la historia.
  Rigor/pedagógico: apto con cambios (el placebo no cura «las leves» tampoco; en el grupo placebo también mejora
  quien se cura solo; el doble ciego es que tampoco lo sepa quien prepara, para no dar pistas). Para que el
  glosario no pasara de 20 pantallas (llegó a 20,9), espaciado más compacto: 19,9.
- Sin *issues* ni PRs abiertas; la PR #39 de esta mañana ya está publicada y esta rama parte de `main`. No se pudo
  comprobar sinefallaciis.com desde aquí (sin acceso a la web). Sin cuento: toca el lunes.

**KPIs antes → después**
- Fichas 52 → 53 · historias 4 → 5 · páginas 73 → 75 · huérfanas 0 · enlaces rotos 0.
- Página de práctica más larga 17,3 → 10,5 pantallas · glosario 19,6 → 19,9 (máx. 20) · demasiado largas 0 ✅.
- Falacias y sesgos con cuento 44 % ⚠️ (sin cambio) · con caso de práctica 100 % ✅.
- INFLESZ: peques 90,8 · 9-12 82,7 · adolescentes 81,4 · adultos 81. Ninguna en alarma.
- Lighthouse 100 en todo (96 en buenas prácticas en fichas con formulario: solo en local).
- Audiencia: 20 visitas en 7 días, páginas por visita 1 ⚠️ (todo «directo»).

**Siguiente**: lunes, cuento de una idea sin cuento (efecto halo o sesgo del superviviente); sexta historia
(cumple el KR); el glosario necesita una solución de fondo antes de añadir más términos.

## 2026-12-06 (domingo) · Falacia «Apelación a la novedad», chuleta de sesgos y todas las falacias con caso de práctica

**Hecho**
- **Nueva falacia: «Apelación a la novedad»** (*argumentum ad novitatem*; 9-12, adolescentes y adultos; ~1.180
  palabras): dar algo por mejor solo porque es nuevo. Es la trampa contraria a la apelación a la tradición y
  comparte su error: la edad de una idea no dice si es buena. Ejemplos: la consola «de la generación anterior»,
  el champú «nueva fórmula», el jefe que cambia la hoja de turnos por una app «más moderna», el diccionario del
  móvil «pasadísimo» y las zapatillas de esta temporada. Caja de matices (lo nuevo a veces sí es mejor: una
  actualización que arregla un fallo de seguridad; el gusto no es falacia), reto «¿Novedad o razón?» y actividad
  de tapar la palabra «nuevo» en un anuncio. La enlaza la apelación a la tradición. Falacias 18 → 19.
  Rigor: VISTO BUENO con correcciones (nada de «las marcas quieren…», no es «una forma de» apelación a la emoción,
  rechazar lo nuevo «se parece» a la tradición; sin búsqueda web: la entrada de Bennett queda por confirmar).
  Lector escéptico: apta con cambios (el ejemplo de una app de mensajes se cambió por un diccionario, porque en
  una app para hablar con amigos «está todo el mundo» sí es una razón). Pedagógico: apta (una errata).
- **Mejora de la web: Chuleta de sesgos** (/sesgos/chuleta/): los 8 sesgos en una hoja para imprimir, cada uno
  con su resumen y una pregunta para no caer («Si no hubiera gastado nada todavía, ¿elegiría esto hoy?»). Se
  genera sola: cada sesgo nuevo aparece con su campo `pregunta` (nuevo, opcional). Enlazada desde /sesgos/,
  /para/docentes/, /para/adultos/ y /practica/sesgos/; en el mapa del sitio. QA: Lighthouse 100/100/100/100,
  4,4 pantallas en el móvil, PDF de 1 hoja A4 con media hoja libre. Pedagógico: apta (la pregunta del
  superviviente, más clara sin la metáfora de «la foto»).
- **Arreglo pequeño: tres casos nuevos en /practica/**: carga de la prueba («El cromo del mercadillo»), falacia
  de la falacia («¿Metro o coche?») y apelación a la novedad («La agenda de papel»). El lector escéptico y el de
  rigor pararon el del metro: la tía comete una apelación a la mayoría y esa era una opción, así que había dos
  respuestas buenas; ahora el caso pregunta qué falacia comete Carla y la opción cambió. **Falacias con caso
  89 % → 100 %.**
- Sin *issues* ni PRs abiertas; la PR #38 ya está publicada. Esta rama parte de `main`. No se pudo comprobar
  sinefallaciis.com desde aquí (sin acceso a la web). Sin cuento: el de esta semana fue el del 05-12.

**KPIs antes → después**
- Fichas 51 → 52 · falacias 18 → 19 · páginas 71 → 73 · huérfanas 0 · enlaces rotos 0.
- Falacias con caso en /practica/ 89 % → 100 % ✅ · sesgos con caso 100 % ✅.
- Falacias y sesgos con cuento 46 % → 44 % ⚠️ (baja porque la falacia nueva aún no tiene cuento).
- Páginas demasiado largas en el móvil 0 ✅ (ficha nueva 13,7 de 16; /practica/ 17,3 de 20; chuleta 4,4).
- INFLESZ: peques 90,8 · 9-12 82,9 · adolescentes 81,5 · adultos 81,1. Ninguna en alarma.
- Lighthouse 100 en todo (96 en buenas prácticas en fichas con formulario: solo en local).
- Audiencia: 30 visitas en 7 días, páginas por visita 1 ⚠️ (todo «directo»).

**Resumen de la semana (30-11 a 06-12)**: la web pasó de 19 a 52 fichas (19 falacias, 8 sesgos, 15 cuentos,
4 historias), con las dos prácticas («¿Qué falacia es?» y «¿Qué sesgo es?») cubriendo ya todas las ideas, la
guía didáctica de cuentos, las chuletas, «Empieza aquí» y páginas por edad. Se fijaron los OKR del trimestre.
Tendencia: calidad y técnica en verde y estables; el hueco está en cuentos por idea (44 %, meta 60 %) e historias
(4 de 6). **Prioridades de la semana que viene**: (1) cuento de una idea sin cuento (lunes); (2) historias 5 y 6;
(3) guía didáctica de 9-12 (O1 KR3).

**Siguiente**: lunes, cuento (efecto halo o sesgo del superviviente) y una historia (efecto placebo, mejor con
búsqueda web).

## 2026-12-05 (sábado, 4.ª) · Historia «James Lind y los doce marineros» y caso de petición de principio

**Hecho**
- **Nueva historia: «James Lind y los doce marineros»** (9-12, adolescentes y adultos; ~1.020 palabras): en 1747,
  a bordo del HMS Salisbury, Lind repartió seis remedios contra el escorbuto entre seis parejas de marineros con
  la misma comida y el mismo sitio; la de las naranjas y el limón mejoró en pocos días. Cuenta la idea de **prueba
  justa** y **grupo de comparación**, por qué dos por grupo es poco (generalización apresurada), que Lind no sacó
  la conclusión clara y que la Marina tardó hasta 1795. Actividad sin riesgos: dos aviones de papel, primero dos
  lanzamientos y luego diez. Historias 3 → 4 (el KR pide 6). La enlazan John Snow y la generalización apresurada.
  Rigor: VISTO BUENO con correcciones (Lind dio el agua de mar a dos de los más graves; «poco o nada»; el «rob» se
  calentaba durante horas; en 1795 el reparto se fue extendiendo, no fue «toda la flota de golpe»; resumen sin
  «el primero»). Sin búsqueda web en esta sesión: se quitaron volumen y páginas de dos artículos por no poder
  confirmarlos. Lector escéptico: apta con cambios (aclarar que el agua de mar sienta mal y que la sidra lleva
  alcohol; no decir que Lind «cae» en la generalización; «remedios de costumbre» para que encaje la apelación a
  la tradición; no había pareja sin remedio). Pedagógico: apta con cambios, INFLESZ 79,4.
- **Mejora de la web: guía didáctica de cuentos, ir directo a cada apartado.** En la tabla «Resumen», bajo cada
  título sale «Ver guía ↓», que salta a su apartado y lo abre (el título sigue llevando al cuento). Va bajo el
  título y no en una columna nueva para que se vea en el móvil sin desplazar la tabla. Con etiqueta accesible
  («Ver guía de «…»»). Lighthouse 100/100/96/100 (el 96, solo en local).
- **Arreglo pequeño: caso de petición de principio en /practica/** («El canal más fiable»: es fiable porque no
  miente y no miente porque es el que más se puede creer). Su ficha ya muestra «Ponte a prueba». Lector
  escéptico y pedagógico: aptos con cambios (la última respuesta cambia de palabras para que haya que pensar;
  «probar varios trucos», no «un par»). Falacias con caso 83 % → 89 %.
- Sin *issues* ni PRs abiertas; la PR #37 de hoy ya está publicada. Esta rama parte de `main`. No se pudo
  comprobar sinefallaciis.com desde aquí (sin acceso a la web en esta sesión). Sin cuento: esta semana ya hubo.

**KPIs antes → después**
- Fichas 50 → 51 · historias 3 → 4 · páginas 70 → 71 · huérfanas 0 · enlaces rotos 0.
- Falacias con caso en /practica/ 83 % → 89 % ✅ · sesgos con caso 100 % ✅.
- Falacias y sesgos con cuento 46 % (sin cambio; regla de un cuento por semana).
- Páginas demasiado largas en el móvil 0 ✅ (historia nueva 13,1 de 16; guía 13,7 → 13,8 de 20).
- INFLESZ: peques 90,8 · 9-12 82,8 · adolescentes 81,4 · adultos 80,9. Ninguna en alarma.
- Audiencia: 30 visitas en 7 días, páginas por visita 1 ⚠️ (todo «directo»).

**Siguiente**: otra historia (efecto placebo, mejor con búsqueda web); casos de carga de la prueba y falacia de
la falacia; guía didáctica de 9-12 (O1 KR3). El lunes empieza semana: toca cuento (p. ej. efecto halo o sesgo del
superviviente).

## 2026-12-05 (sábado, 3.ª) · Sesgo «Sesgo retrospectivo» y ejercicio «¿Qué sesgo es?»

**Hecho**
- **Nuevo sesgo: «Sesgo retrospectivo»** (el efecto «ya lo sabía yo»; 9-12, adolescentes y adultos; ~1.250
  palabras): cuando ya sabemos cómo acabó algo, nos parece que se veía venir y «recordamos» que lo sabíamos.
  Ejemplos: la final que Hugo daba por ganada y el lunes «se veía venir» perdida, el tema del examen, las pistas de
  una serie al volver a verla y la excursión con un 20 % de probabilidad de lluvia (mala suerte, no mala decisión).
  Estudios: Fischhoff (1975), Fischhoff y Beyth (1975), Guilbault et al. (2004, metaanálisis), Roese y Vohs (2012).
  Actividades: «reto del adivino» (apuntar predicciones antes y comprobar sin mirar) y experimento en clase (¿Roma o
  Nueva York, cuál está más al norte?). Sesgos 7 → 8: **cumple la fase 1 y el KR2 de sesgos del trimestre**.
  Rigor: VISTO BUENO con una corrección («imaginar otros finales» *suele* reducir el sesgo; si cuesta imaginar
  muchos, puede aumentarlo; sin búsqueda web en esta sesión). Lector escéptico: apta con cambios (se quita una
  frase sobre el coste hundido que despistaba; el experimento de la ballena se cambió porque todos acertarían y
  no enseñaba nada; diferencia con el sesgo de confirmación más clara). Pedagógico: apta con cambios (apartado de
  experimentos más sencillo), INFLESZ 77,5. La enlazan el sesgo de confirmación y la falacia del francotirador.
- **Mejora de la web: ejercicio nuevo «¿Qué sesgo es?»** (/practica/sesgos/): 8 casos, uno por sesgo (un libro
  aburrido que costó 18 €, cómics del mercadillo y una subasta de 2.000 €, una academia que «aprueba el 80 %» o
  «suspende uno de cada cinco», la goleadora que guardará el bote, los calcetines de la suerte, el grupo de clase
  tras un examen, la encuesta de una academia de baile y la tienda de juegos de mesa que «estaba cantado» que
  cerraría). El motor del ejercicio pasa a ser un componente reutilizable (`Ejercicio.astro`) que usan las dos
  prácticas; /practica/ se ve igual que antes. Las 8 fichas de sesgos muestran ya la caja «Ponte a prueba»;
  enlaces nuevos en /sesgos/ y en las páginas de 9-12, adolescentes, adultos y docentes. Lector escéptico: aptos
  con cambios (la goleadora «llegó al equipo este año», para que la confianza no venga de conocerla; a Lola el
  examen le ha ido bien, para que no exagere por su nota; la tienda de patinetes pasa a juegos de mesa, porque
  las cuestas sí podían importar). Pedagógico: aptos. QA: OK, Lighthouse 100/100/100/100 en /practica/sesgos/ y
  /practica/; la ficha nueva 100/100/96/100 (el 96, solo en local por el antispam del formulario).
- **Arreglo pequeño: caso de pregunta compleja en /practica/** («¿Ya has dejado de usar trucos?» a quien gana
  tres carreras seguidas). Su ficha ya muestra «Ponte a prueba». Falacias con caso 78 % → 83 %.
- **Mejora del sistema**: el KPI «Sesgos con práctica (≥1 tanda)» pasa a «Sesgos con caso en /practica/sesgos/
  (≥80 %)», igual que el de falacias, para que cada sesgo nuevo traiga su caso.
- Sin *issues* ni PRs abiertas; las PR #35 y #36 de hoy ya están publicadas. Esta rama parte de `main`.
  No se pudo comprobar sinefallaciis.com desde aquí (sin acceso a la web en esta sesión).

**KPIs antes → después**
- Fichas 49 → 50 · sesgos 7 → 8 ✅ · páginas 68 → 70 · huérfanas 0 · enlaces rotos 0.
- Falacias con caso en /practica/ 78 % → 83 % ✅ (O2 KR1 cumplido) · sesgos con práctica 0 → 100 % ✅ (O2 KR2).
- Falacias y sesgos con cuento 48 % → 46 % ⚠️ (baja porque el sesgo nuevo aún no tiene cuento; esta semana ya hubo cuento).
- Páginas demasiado largas en el móvil 0 ✅ (ficha nueva 15,1 de 16; /practica/sesgos/ 9,3 de 20).
- INFLESZ: peques 90,8 · 9-12 82,9 · adolescentes 81,4 · adultos 81. Ninguna en alarma.
- Audiencia: 30 visitas en 7 días, páginas por visita 1 ⚠️ (todo «directo»).

**Siguiente**: historias (hay 3; el KR pide 6): el efecto placebo o la talidomida y los ensayos clínicos; caso de
práctica de petición de principio; guía didáctica de 9-12 (O1 KR3).

## 2026-12-05 (sábado, 2.ª) · Sesgo «Efecto de encuadre», guía didáctica plegable y tres casos de práctica

**Hecho**
- **Nuevo sesgo: «Efecto de encuadre»** (9-12, adolescentes y adultos; ~1.200 palabras): lo mismo dicho de dos
  formas («75 % magra» o «25 % grasa», «se salvan 200» o «mueren 400») nos hace decidir distinto. Ejemplos: una
  nota contada en casa, las valoraciones de un móvil, una oferta, el yogur «0 % azúcares añadidos» (como pariente
  cercano: elegir qué poner delante). Estudios: Tversky y Kahneman (1981), Levin y Gaeth (1988), McNeil et al.
  (1982), McKenzie y Nelson (2003). Caja de matices (todo va en algún marco; a veces el marco da información) y
  actividades: reto del súper o del móvil y experimento en clase con dos tarjetas. Sesgos 6 → 7 (la fase 1 pide 8).
  Rigor: VISTO BUENO con una corrección (en Levin y Gaeth, unos probaron la carne y otros solo la vieron
  descrita; sin búsqueda web en esta sesión). Lector escéptico: apta con cambios («1 de cada 20 valoraciones no
  es positiva», no «compradores»; el yogur pasa al final; el experimento, con gente que no haya leído la ficha).
  Pedagógico: apta con cambios («lo apetecible» en vez de «lo sano», «magra» explicada). «Efecto anclaje» y
  «Efecto halo» la enlazan.
- **Mejora de la web: la guía didáctica de cuentos ya no es eterna en el móvil** (47,5 → 13,7 pantallas). Cada
  cuento va en un desplegable (título con flecha); la tabla «Resumen», los consejos y el final siguen a la vista.
  Al imprimir salen todos abiertos (PDF de 14 páginas) y los enlaces directos a un apartado (#3-la-encuesta…) lo
  abren solos. La URL no cambia. QA: Lighthouse 100/100/96/100 (el 96, solo en local), teclado y foco visibles.
- **Mejora de la web (forzada por la regla de pantallas): /para/adolescentes/ pasaba a 10,1 pantallas** con la
  ficha nueva. En las páginas por edad con más de 20 fichas, las secciones largas enseñan las 6 primeras (las
  básicas) y un botón «Ver 12 falacias más». Adolescentes 9,4 → 7,4; 9-12 8,8 → 6,9; adultos 8,8 → 6,8. Peques y
  docentes se ven enteras, como antes.
- **Arreglo pequeño: tres casos nuevos en /practica/** (falsa equivalencia: el reparto de tareas de casa;
  francotirador: la lista de «preguntas que van a caer»; apelación a la emoción: el vídeo de la mochila). Sus
  fichas ya muestran la caja «Ponte a prueba». Lector escéptico y pedagógico: aptos (dos retoques de redacción).
- Sin *issues* ni PRs abiertas; las PR #30, #32 y #35 ya están publicadas. Esta rama parte de `main`.
  No se pudo comprobar sinefallaciis.com desde aquí (sin acceso a la web en esta sesión).

**KPIs antes → después**
- Fichas 48 → 49 · sesgos 6 → 7 · páginas 67 → 68 · huérfanas 0 · enlaces rotos 0 · enlaces internos 5,9.
- Páginas demasiado largas en el móvil 1 → 0 ✅ (O3 KR1 cumplido).
- Falacias con caso en /practica/ 61 % → 78 % ⚠️ (falta uno para el 80 %).
- Falacias y sesgos con cuento 50 % → 48 % ⚠️ (baja porque el sesgo nuevo aún no tiene cuento; normal).
- INFLESZ: peques 90,8 · 9-12 83,2 · adolescentes 81,6 · adultos 81,1. Ninguna en alarma.
- Lighthouse: todas las páginas medidas 99-100 en rendimiento, 100 en accesibilidad y SEO.
- Audiencia: 30 visitas en 7 días, páginas por visita 1 ⚠️ (todo «directo»).

**Siguiente**: un caso de práctica de petición de principio o pregunta compleja (pasa el 80 %); tanda «¿Qué sesgo
es?»; octavo sesgo (Dunning-Kruger o endogrupo).

## 2026-12-05 (sábado) · Cuento «El koala Nico y los rotuladores» y cuentos enlazados con su falacia

**Hecho**
- **Nuevo cuento para peques: «El koala Nico y los rotuladores»** (*tu quoque*, ~509 palabras). Celia le dice a
  Nico que tape los rotuladores; él contesta tres veces «¡pues anda que tú!», porque ella también se los deja
  destapados. Celia lo reconoce sin ofenderse («verde fantasma») y, cuando Nico duda, prueban con dos amarillos
  nuevos: uno con tapa y otro sin ella. Sección 15 en la guía didáctica (actividad «Los dos soles» y juego «¿Tiene
  razón?»). Rigor: VISTO BUENO con una corrección (la actividad avisa de que, según la marca, puede hacer falta más
  de una noche; mejor un color oscuro; sin búsqueda web en esta sesión). Lector escéptico: apto con un cambio (la
  tapa perdida va enredada en el pelo, no en la oreja: a esa edad meterse cosas en el oído es un riesgo real).
  Pedagógico: apto con cambios menores, INFLESZ ~87.
- **Mejora de la web: cada cuento dice qué idea trabaja, y cada falacia ofrece su cuento.** Campo nuevo `ideas` en
  los cuentos. Se ve en tres sitios: «Idea de fondo: …» en las tarjetas de /cuentos/ y /para/peques/; «Idea de
  fondo, para adultos: …» arriba de cada cuento, con enlace; y un recuadro «Para contárselo a los peques» en las 12
  fichas de falacias y sesgos que tienen cuento. Si un cuento apunta a una ficha que no existe, la compilación
  falla. Objetivo: más enlaces entre públicos (familias que leen una falacia encuentran el cuento) y páginas por
  visita. «La morsa que nunca vino» no tiene idea asignada (trata de rumores; no hay ficha que le encaje).
  Pedagógico: apto con cambios («mayores» → «adultos», «trabaja» → «idea de fondo/muestra»). QA: OK (Lighthouse
  100/100/96/100 en las fichas, el 96 solo en local; /cuentos/ 100; sin desbordes a 375 px).
- Arreglo pequeño: en «Empieza aquí», la ruta de adolescentes cambia «Pregunta compleja» por «Efecto halo»
  (*influencers* y anuncios; la ruta no tenía ningún sesgo). La ficha de pregunta compleja sigue publicada.
- Sin *issues* ni comentarios de Miguel. PR #30 y #32 siguen pendientes; esta rama parte de `main`.
  No se pudo comprobar sinefallaciis.com desde aquí (sin acceso a la web en esta sesión).

**KPIs antes → después**
- Fichas 45 → 46 · cuentos 14 → 15 · peques 14 → 15 · educadores 17 → 18 · públicos 5/5 ✅ · páginas 64 → 65 ·
  huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,9.
- INFLESZ: peques 91 → 90,8 · 9-12 83,1 · adolescentes 81,3 · adultos 80,8. Ninguna en alarma.
- Lighthouse: portada 100/100/100/100; /cuentos/ 100/100/100/100; cuento y tu quoque 100/100/96/100.
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️ (datos del 04-12, sin novedades).

**Además (por la tarde, a raíz de una pregunta de Miguel sobre cuentos repetidos y páginas largas)**: nuevos
objetivos del trimestre (OKR en `docs/KPIS.md`) y nuevos KPIs «Aprender y equilibrio» en `npm run kpis`: cuentos
por idea (55 % de falacias y sesgos con cuento; 3 ideas con 2 cuentos, ninguna con más), casos de práctica por
falacia (59 %), equilibrio de lo publicado y largo de cada página en el móvil (script nuevo `npm run pantallas`).
Primer hallazgo: la guía didáctica de cuentos ocupa 47 pantallas de móvil; el glosario, 19; las fichas, 13-15.
Regla nueva en CLAUDE.md: como mucho un cuento por semana y solo de ideas sin cuento. Se propuso medir los
aciertos de /practica/ y Miguel lo descartó con buen criterio: empujaría a hacer casos fáciles; los KPIs nuevos
son avisos, no notas que subir (explicado en `docs/KPIS.md`).

**Siguiente**: partir la guía didáctica (47 pantallas); práctica de sesgos y casos para las falacias que no
tienen; otro sesgo (encuadre o Dunning-Kruger).

## 2026-12-04 (viernes, 5.ª) · Sesgo «Efecto halo» y «Un reto rápido» en las páginas por edad

**Hecho**
- **Nuevo sesgo: «Efecto halo»** (9-12, adolescentes y adultos; ~1.280 palabras): una cualidad que nos gusta
  (simpatía, fama, un envase bonito) tiñe todo lo demás. Ejemplos: un futbolista que anuncia un banco, un móvil
  bonito y su batería, el compañero simpático en el trabajo de grupo, una entrevista de trabajo y una *influencer*
  con una crema. Experimentos de Thorndike (1920) y Nisbett y Wilson (1977), caja de matices (efecto cuerno; a
  veces dos rasgos sí van juntos: «pista, no prueba») y actividades: reto del anuncio y experimento de la
  redacción limpia o con borrones. Sesgos 4 → 5 (la fase 1 pide 8). «Apelación a la autoridad» lo enlaza.
  Rigor: VISTO BUENO con correcciones (Thorndike no «inventó» el fenómeno, solo lo bautizó; resultados de Nisbett
  y Wilson ajustados al estudio; sin búsqueda web en esta sesión). Lector escéptico: apto con un cambio (el
  experimento cambiaba dos cosas a la vez y cada persona veía las dos versiones). Pedagógico: apto con cambios
  (resumen a 25 palabras; el experimento ya no da la respuesta), INFLESZ 80,4.
- **Mejora de la web: «Un reto rápido» también en /para/9-12/ y /para/adolescentes/**. El bloque de la portada
  pasa a ser un componente reutilizable; cada página muestra un caso distinto el mismo día. Objetivo: que quien
  entra por su edad practique antes de elegir ficha (KPI páginas por visita = 1). QA: Lighthouse 100 en
  /para/9-12/ y la portada, sin desbordes en móvil 375 px.
- Arreglo pequeño: en /practica/, la explicación del «móvil de 900 euros» partida en frases más cortas.
- Sin *issues* ni comentarios de Miguel. PR #30 y #32 siguen pendientes; esta rama parte de `main`.
  No se pudo comprobar sinefallaciis.com desde aquí (sin acceso a la web en esta sesión).

**KPIs antes → después**
- Fichas 44 → 45 · sesgos 4 → 5 · 9-12 24 → 25 · adolescentes 26 → 27 · adultos 27 → 28 · públicos 5/5 ✅ ·
  páginas 63 → 64 · huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,9.
- INFLESZ: peques 91 · 9-12 83,1 → 83 · adolescentes 81,3 · adultos 80,8. Ninguna en alarma.
- Lighthouse: portada y /para/9-12/ 100/100/100/100; efecto halo 100/100/96/100 (el 96, como siempre, solo en local).
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️ (sin datos nuevos).

**Siguiente**: otro sesgo (Dunning-Kruger o encuadre) hacia los 8 de la fase 1; cuento de *tu quoque*; guía
didáctica de 9-12.

## 2026-12-04 (viernes, 4.ª) · Cuento «El puercoespín Fermín», «Un reto rápido» en la portada

**Hecho**
- **Nuevo cuento para peques: «El puercoespín Fermín y la ventana»** (pendiente resbaladiza, ~556 palabras).
  Después del recreo hace calor y la llama Lola pide abrir un poco la ventana; Fermín imagina que entrará una
  hoja, luego diez, luego el otoño entero, y acabarán dando clase en el tejado. La hormiga Elena pregunta por cada
  paso («¿y eso pasaría de verdad?»): entra una hoja (ese paso sí), luego otra y ya no más, y si entraran muchas se
  cierra la ventana y se barre. Sección 14 en la guía didáctica (actividad «La cadena de Fermín», con anillas de
  papel) y enlace desde la ficha «Pendiente resbaladiza». Rigor: VISTO BUENO con una corrección en la caja (sin
  búsqueda web en esta sesión). Lector escéptico: apto con cambios (hojas coherentes, signos, aviso de «nunca de
  miedo ni sobre un compañero» en la actividad). Pedagógico: apto, INFLESZ 87,8 (historia).
- **Mejora de la web: «Un reto rápido» en la portada**: uno de los casos de «¿Qué falacia es?» con sus tres
  opciones y la solución en un desplegable, y un enlace a todos los retos. Cambia de caso cada día que se publica
  la web. Funciona sin JavaScript y no guarda nada. Objetivo: que quien entra por la portada (la mitad de las
  visitas) haga algo más que mirar (KPI páginas por visita = 1). Pedagógico: apto con cambio («¿Quieres más?»).
  QA: Lighthouse 100/100/100/100, sin desbordes en móvil 375 px.
- Arreglo pequeño: en la guía didáctica faltaba una coma en la frase de presentación.
- Sin *issues* ni comentarios de Miguel. PR #30 y #32 siguen pendientes; esta rama parte de `main` y es
  independiente (si se aprueban varias, puede haber que encajar el diario y el backlog).
  No se pudo comprobar sinefallaciis.com desde aquí (sin acceso a la web en esta sesión).

**KPIs antes → después**
- Fichas 43 → 44 · cuentos 13 → 14 · peques 13 → 14 · educadores 16 → 17 · públicos 5/5 ✅ · páginas 62 → 63 ·
  huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,8 → 5,9.
- INFLESZ: peques 91,5 → 91 · 9-12 83,1 · adolescentes 81,3 · adultos 80,8. Ninguna en alarma.
- Lighthouse: portada 100/100/100/100; cuento 100/100/96/100 (el 96, como siempre, solo en local).
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️ (sin datos nuevos).

**Siguiente**: medir si el reto de la portada sube las páginas por visita; cuento de *tu quoque* o del sesgo del
superviviente; guía didáctica de 9-12.

## 2026-12-04 (viernes, 3.ª) · Falacia «Apelación a la tradición» y caja «Ponte a prueba» en las falacias

**Hecho**
- **Nueva falacia: «Apelación a la tradición»** (*argumentum ad antiquitatem*; 9-12, adolescentes y adultos;
  ~1.200 palabras): «siempre se ha hecho así» como única razón. Ejemplos: una reunión de dos horas en la oficina,
  el bizcocho de la abuela, un anuncio de galletas «de toda la vida», el capitán del equipo del cole y una app de
  deberes. Dato histórico: Galeno y Harvey (1628). Caja de matices (lo nuevo tampoco gana por ser nuevo; que algo
  dure es una pista, no una prueba; las costumbres que son gusto están muy bien y unen a familias) y reto
  «¿Tradición o razón?» con 5 casos. Rigor: VISTO BUENO con correcciones (Galeno explicado con exactitud;
  quitada una fuente cuya dirección no se pudo confirmar; sin búsqueda web en esta sesión). Lector escéptico:
  apta con cambios (el caso de guardar dinero en una lata cambiado por el camino al cole; las costumbres, en
  positivo; «proponer» probar otra forma, no cambiarla por su cuenta). Pedagógico: apta, INFLESZ 85,5.
- **Mejora de la web: caja «Ponte a prueba» en las fichas de falacias.** Si el ejercicio «¿Qué falacia es?» tiene
  un caso de esa falacia, la ficha termina con un enlace directo a ese caso (11 fichas la tienen). El caso
  enlazado se resalta al llegar. Busca más páginas por visita (KPI en rojo). Además, el número de casos ya no está
  escrito a mano en cuatro sitios: se calcula solo.
- **Ejercicio: caso 11 nuevo** («La libreta del club», apelación a la tradición). Lector escéptico: apto con
  cambios (motivo de Lucía más sólido; la explicación reconoce que la libreta puede tener ventajas).
- Arreglo pequeño: explicación del caso del móvil de 900 euros, en frases más cortas (pendiente del backlog);
  «Apelación a la mayoría» enlaza a su «prima» la apelación a la tradición; los títulos de las cajas ya no dejan
  hueco arriba.
- Sin *issues*. PR #30 (coste hundido) sigue pendiente; esta rama parte de `main` y es independiente.
  No se pudo comprobar sinefallaciis.com desde aquí (sin acceso a la web en esta sesión).

**KPIs antes → después**
- Fichas 43 → 44 · falacias 17 → 18 · 9-12 24 → 25 · adolescentes 26 → 27 · adultos 27 → 28 · públicos 5/5 ✅ ·
  páginas 62 → 63 · huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,8 → 5,9.
- INFLESZ: peques 91,5 · 9-12 83,1 → 83,2 · adolescentes 81,3 → 81,5 · adultos 80,8 → 80,9. Ninguna en alarma.
- Lighthouse: ficha nueva 100/100/96/100 (el 96, como siempre, solo en local); /practica/ y /empieza/ 100/100/100/100.
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️ (sin datos nuevos).

*(Propuesta en la PR #32; publicada el 05-12-2026 junto a lo posterior.)*

**Siguiente**: falacia genética; un cuento para peques (tu quoque o pendiente resbaladiza); guía didáctica de 9-12.

## 2026-12-04 (viernes, 2.ª) · Cuento «El armadillo Rufo», ejercicio «¿Qué falacia es?» y enlace a practicar

**Hecho**
- **Nuevo cuento para peques: «El armadillo Rufo y la torre de bloques»** (ataque a la persona, ~571 palabras).
  La torre de Rufo se cae una y otra vez; la marmota Matilde propone poner los bloques grandes abajo y Rufo dice
  que no porque esa mañana ella le ganó a las canicas. La mariquita Dora pregunta qué ha dicho Matilde, no quién
  lo dice («los bloques no saben quién ha ganado a las canicas»). Lo prueban, la torre aguanta y Rufo pide perdón.
  Distinto del bocadillo de la osa Olga (allí, prejuicio sobre un grupo; aquí, un enfado personal). Sección 13 en
  la guía didáctica (actividad «¿Quién o qué?», siempre con motivos inventados y nunca sobre un compañero real).
  Rigor: VISTO BUENO (sin búsqueda web en esta sesión; datos de marmotas, mariquitas y estabilidad comprobados
  con las fichas y conocimiento general). Lector escéptico: apto con cambios (Rufo habla a Matilde, no de ella;
  Dora no se ríe de él; pregunta personal sin señalar a nadie; ejemplo de la actividad sin aludir al aspecto).
  Pedagógico: apto con cambios (preguntas más abiertas), INFLESZ 86,6.
- **Mejora de la web: ejercicio interactivo «¿Qué falacia es?»** (/practica/; 9-12, adolescentes y docentes):
  10 casos cotidianos con 3 opciones; al pulsar, se marca acierto o fallo (con texto e icono, no solo color), se
  explica y al final sale «Has acertado X de 10» con un mensaje amable y «Volver a empezar». Sin JavaScript, cada
  caso tiene su «Ver la solución». No guarda datos del lector ni usa servicios externos. Los nombres de las falacias
  salen de sus fichas y la compilación falla si alguno no existe. Enlazado desde /falacias/, /para/9-12/,
  /para/adolescentes/, /para/docentes/ y el sitemap; no está en el menú. Rigor: VISTO BUENO. Lector escéptico:
  apto con un cambio (explicación del caso de la cantante). Pedagógico: apto, INFLESZ 85. QA: OK (Lighthouse
  100/100/100/100, teclado y móvil 360 px).
- Arreglo pequeño: «Empieza aquí» termina invitando a practicar con el ejercicio; «Ataque a la persona» enlaza al
  cuento nuevo.
- Sin *issues*. PR #30 (revisión de esta mañana) sigue pendiente; esta rama parte de `main` y es independiente.
  No se pudo comprobar sinefallaciis.com desde aquí (sin acceso a la web en esta sesión).

**KPIs antes → después**
- Fichas 42 → 43 · cuentos 12 → 13 · peques 12 → 13 · educadores 15 → 16 · públicos 5/5 ✅ · páginas 60 → 62 ·
  huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,8 → 5,8.
- INFLESZ: peques 91,8 → 91,5 · 9-12 83,1 · adolescentes 81,3 · adultos 80,8. Ninguna en alarma.
- Lighthouse: /practica/ 100/100/100/100; cuento 100/100/96/100 (el 96, como siempre, solo en local).
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️ (sin datos nuevos; parecen robots).

**Siguiente**: medir si se usa /practica/ y ampliarla con una segunda tanda (sesgos, más casos); falacia
«apelación a la tradición»; guía didáctica de 9-12.

## 2026-12-04 (viernes) · Sesgo «Falacia del coste hundido» y botón «Compartir esta ficha»

**Hecho**
- **Nuevo sesgo: «Falacia del coste hundido»** (9-12, adolescentes y adultos; ~1.350 palabras): seguir con algo
  solo porque ya hemos puesto en ello dinero, tiempo o esfuerzo. Ejemplos: un concierto pagado con fiebre y
  lluvia, un videojuego de 40 horas que ya no gusta, la guitarra como extraescolar, la reparación del coche y un
  proyecto de trabajo. Experimentos de Arkes y Blumer (1985: abonos de teatro y viaje de esquí) y Staw (1976:
  escalada del compromiso), el origen del nombre «falacia del Concorde» y el hallazgo de que los niños pequeños
  caen menos (Arkes y Ayton, 1999). Caja de matices: no confundir con la perseverancia; a veces seguir es lo
  sensato; el efecto es más débil con dinero real (Friedman y otros, 2007). Reto de cuatro casos con soluciones.
  Rigor: VISTO BUENO con correcciones (Dawkins y Carlisle compararon el error con el Concorde, pero no acuñaron la
  expresión; el Concorde «no estaba claro que fuera a ser rentable», no «ya se veía»). Lector escéptico: apta con
  cambios (con fiebre: «¿te pondrás peor?, ¿contagiarás?»; la guitarra no es «si cuesta, déjalo»; las averías
  del coche sí informan del futuro). Pedagógico: apta con retoques, INFLESZ 82,9. QA: OK.
- **Mejora de la web: botón «Compartir esta ficha»** en todas las fichas, debajo de «Imprimir». En el móvil abre
  el menú de compartir del teléfono (WhatsApp, correo…); en el ordenador copia el enlace y lo avisa. Sin servicios
  externos ni recogida de datos. Sin JavaScript no aparece y no sale al imprimir. QA: OK (44 px de alto,
  contraste 15:1, aviso accesible para lectores de pantalla). Busca el KPI de alcance (fase 4).
- Arreglo pequeño: término «Coste hundido» en el glosario; «Efecto anclaje» enlaza al sesgo nuevo.
- Sin *issues*. La PR #29 (03-12, 2.ª) sigue pendiente de Miguel: esta rama parte de `main` y no la toca.
  sinefallaciis.com responde con la versión de la PR #28.

**KPIs antes → después**
- Fichas 40 → 41 · sesgos 4 → 5 · 9-12 23 → 24 · adolescentes 25 → 26 · adultos 26 → 27 · públicos 5/5 ✅ ·
  páginas 57 → 58 · huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,6 · palabras medias 968 → 978.
- INFLESZ: adultos 80,7 → 80,8; resto igual. Ninguna en alarma.
- Lighthouse: todo 100 salvo «buenas prácticas» 96 en fichas (solo en local, como siempre).
- Audiencia: 40 visitas en 7 días, todas directas, páginas por visita 1 ⚠️ (sin datos nuevos).

*(Propuesta en la PR #30; publicada el 05-12-2026 junto a lo posterior.)*

**Siguiente**: otro sesgo (efecto halo); apelación a la tradición o falacia genética; guía didáctica de 9-12.

## 2026-12-03 (jueves, 2.ª) · Falacia de la falacia, cuento «El hipopótamo Hugo» y chuleta de falacias

**Hecho**
- **Nueva falacia: «Falacia de la falacia»** (*argumentum ad logicam*; 9-12, adolescentes y adultos; ~1.300
  palabras): concluir que algo es falso porque el argumento que lo defendía era malo. Ejemplos: las ballenas, la
  caries, el casco de bici, un anuncio de zapatillas y un proveedor en la oficina. Lema: «falla el camino, no el
  destino». Caja de matices (un mal argumento sí es motivo para no dejarse convencer todavía: «aún no lo sé»;
  carga de la prueba) y reto de 5 casos con soluciones. Rigor: VISTO BUENO con correcciones (quitada una fuente
  que no trataba esta falacia —Pirie—; añadidas Fischer 1970 y The Fallacy Files; traducción «argumento a la
  lógica»; ejemplo de las zapatillas rehecho porque no ilustraba la falacia; solución de la rodilla suavizada).
  Lector escéptico: apta con cambios (equivocarse no es mentir; frases más claras). Pedagógico: apta, INFLESZ
  82,5. QA: OK.
- **Nuevo cuento para peques: «El hipopótamo Hugo y el paso de cebra»** (hombre de paja, ~557 palabras). Zoe
  pide «un caminito libre» en el atasco de coches de juguete de Hugo; él se lo cuenta al loro Leo cada vez más
  grande («¡que nadie juegue nunca más con coches, ni los domingos!»). Zoe pregunta a qué le está diciendo que
  no, Leo repite lo que pidió de verdad y Hugo inventa un paso de cebra. A diferencia del pingüino Pepe
  (malentendido), aquí se agranda a propósito. Rigor: VISTO BUENO (cita de la caja corregida). Lector
  escéptico: apto con cambios (Zoe mira a los dos lados antes de cruzar; loro coherente; pregunta de Zoe más
  sencilla; pregunta personal en «Para hablar después»). Pedagógico: apto, INFLESZ 90,2. Sección 12 en la
  guía didáctica de cuentos (actividad «el loro Leo»), revisada por pedagógico y lector escéptico.
- **Mejora de la web: «Chuleta de falacias» para imprimir** (/falacias/chuleta/): las 17 falacias en una hoja
  A4 a dos columnas (nombre, resumen y otros nombres) con «Tres preguntas que sirven para la mayoría». Se genera
  sola: cada falacia nueva aparece sin tocar nada. Enlazada desde /falacias/ y /para/docentes/, y en el mapa
  del sitio. No está en el menú. QA: OK (Lighthouse 100/100/100/100, 1 hoja A4, sin desbordes en móvil).
- Arreglo pequeño: «Hombre de paja» enlaza al cuento nuevo; «Apelación a la ignorancia» explica en su caja el
  error parecido (falacia de la falacia) y la enlaza.
- Sin *issues* ni PR abiertas. sinefallaciis.com responde con la versión de la PR #28.

**KPIs antes → después**
- Fichas 40 → 42 · falacias 16 → 17 · cuentos 11 → 12 · peques 11 → 12 · 9-12 23 → 24 · adolescentes 25 → 26 ·
  adultos 26 → 27 · educadores 14 → 15 · públicos 5/5 ✅ · páginas 57 → 60 · huérfanas 0 · enlaces rotos 0 ·
  enlaces internos por ficha 5,6 → 5,8 · palabras medias 968 → 977.
- INFLESZ: peques 92,1 → 91,8 · 9-12 83,2 → 83,1 · adolescentes 81,3 → 81,3 · adultos 80,7 → 80,8. Ninguna en alarma.
- Lighthouse: 100 / 100 / 100 / 100 en la chuleta; 100 / 100 / 96 / 100 en las fichas nuevas (el 96, como
  siempre, solo en local).
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️ (sin datos nuevos).

**Siguiente**: un sesgo nuevo (coste hundido o efecto halo); guía didáctica de 9-12; medir si se visita la chuleta.

## 2026-12-03 (jueves) · Falacia «Apelación a la ignorancia», cuento «El lagarto Gil» y recuadro de palabras más útil

**Hecho**
- **Nueva falacia: «Apelación a la ignorancia»** (9-12, adolescentes y adultos; ~1.200 palabras): «nadie ha
  demostrado que sea falso, así que es verdad» y su forma inversa. Ejemplos: un audio en el grupo familiar, la
  etiqueta de un batido, un dibujo acusado de copia, un horario nuevo en la oficina y el último yogur. Sección
  propia para distinguirla de la carga de la prueba, caja de matices (cuándo la falta de pruebas sí cuenta:
  «si fuera verdad, ¿lo habríamos encontrado?»; la presunción de inocencia como regla para decidir) y reto
  «¿Salto o búsqueda?» con soluciones. Rigor: VISTO BUENO con corrección (Locke usó el nombre en 1690 con un
  sentido algo distinto al de hoy). Lector escéptico: apta con cambios (ejemplo de la lluvia con «mira si el
  suelo está mojado»; el yogur, más realista; los fantasmas del reto cambiados por un monstruo del lago para no
  rozar creencias). Pedagógico: apta, INFLESZ 84,3. QA: OK.
- **Nuevo cuento para peques: «El lagarto Gil y las nubes de algodón de azúcar»** (carga de la prueba, ~550
  palabras). Gil suelta ideas sorprendentes y a cada «¿cómo lo sabes?» responde «¡demuéstrame tú que no!». La
  tejona Bea le devuelve la frase con un guiño y luego enseña ella lo que dijo (luciérnagas, de noche y con la
  mamá de Gil, mirando sin tocar). Al día siguiente Gil trae él mismo la prueba de lo que cuenta. Sección 11 en
  la guía didáctica (actividad «¿Me lo enseñas?»). Rigor: VISTO BUENO (luciérnagas y caracoles comprobados).
  Lector escéptico: apto con cambios (lo del gorro sí se puede comprobar: ahora es pregunta para pensar; aviso
  en la caja de que «enseñar» también puede ser «lo leí en un libro», para no fomentar desconfiar de todo).
  Pedagógico: apto, INFLESZ 94.
- **Mejora de la web: recuadro «Palabras de esta ficha» más útil.** Ya no sale el término que es el propio
  título de la ficha; los términos que aparecen en más de la mitad de las fichas («Falacia», «Prueba») solo
  rellenan huecos; un término no cuenta si solo aparece dentro de otro más largo («experimento» dentro de
  «experimento natural»); orden alfabético, como en el glosario. QA: OK con ese arreglo.
- Arreglo pequeño: glosario con «Brote» y «Experimento natural» (salen en la historia de John Snow).
  «Carga de la prueba» enlaza a la falacia y al cuento nuevos.
- Sin *issues* ni PR abiertas. sinefallaciis.com responde con la versión de la PR #27.

**KPIs antes → después**
- Fichas 38 → 40 · falacias 15 → 16 · cuentos 10 → 11 · peques 10 → 11 · 9-12 22 → 23 · adolescentes 24 → 25 ·
  adultos 25 → 26 · educadores 13 → 14 · públicos 5/5 ✅ · páginas 55 → 57 · huérfanas 0 · enlaces rotos 0 ·
  enlaces internos por ficha 5,5 → 5,6 · palabras medias 950 → 968.
- INFLESZ: peques 92,2 → 92,1 · 9-12 83,1 → 83,2 · adolescentes 81,1 → 81,3 · adultos 80,6 → 80,7. Ninguna en alarma.
- Lighthouse (páginas tocadas): 100 / 100 / 96 / 100 (el 96 de buenas prácticas, como siempre, solo en local).
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️ (sin datos nuevos).

**Siguiente**: falacia de la falacia (*ad logicam*); un sesgo nuevo (coste hundido o efecto halo); guía
didáctica de 9-12.

## 2026-12-02 (miércoles, 7.ª) · Historia «John Snow y la fuente de Broad Street» y recuadro «Palabras de esta ficha»

**Hecho**
- **Nueva historia: «John Snow y la fuente de Broad Street»** (9-12, adolescentes y adultos; ~950 palabras).
  El brote de cólera de Londres en 1854: la teoría del «mal aire», los casos que no encajaban (la cervecería,
  el asilo con pozo propio, la señora de Hampstead que pedía agua de esa bomba), por qué quitar la manivela no
  demostró nada por sí solo (el brote ya bajaba: enlaza con *causa falsa*), la comparación de las dos compañías
  de agua como «experimento natural» y Henry Whitehead, el escéptico que cambió de opinión. Termina con «Qué nos
  enseña» y una actividad («¿quien se sienta en primera fila saca mejores notas?»). Fuentes: Snow (1855), Brody
  et al. (2000, *The Lancet*), Vinten-Johansen et al. (2003), UCLA y OMS. Rigor: VISTO BUENO con correcciones
  (la señora de Hampstead no había vivido en Broad Street; la cifra de 8-9 veces vale para las siete primeras
  semanas; el pozo negro estaba a menos de un metro). Lector escéptico: apta con cambios (actividad del desayuno
  sustituida para no señalar a familias; matiz sobre la cerveza; frase tranquilizadora: hoy el cólera se trata
  y el agua del grifo se analiza). Pedagógico: apta con retoques, INFLESZ 78,2. QA: OK.
- **Mejora de la web: recuadro «Palabras de esta ficha».** Al final de cada ficha (no en los cuentos) salen,
  como botones, las palabras del glosario que aparecen en el texto (hasta 6), con enlace a su explicación. Se
  detectan solas: al añadir un término al glosario, aparece en todas las fichas que lo usan. Las palabras con
  otro significado corriente («fuente» de agua, «muestra» del verbo mostrar, «prueba» del verbo probar) solo
  cuentan en formas sin ambigüedad. La lista de términos pasa a `src/data/glosario.ts`; la página /glosario/
  queda idéntica. Sale en 27 páginas. QA: OK (25 pruebas de detección, contraste 5,9:1, botones de 41 px, no
  sale al imprimir).
- Arreglo pequeño: quitadas las líneas «Usad la opción Imprimir del navegador…» de la guía de cuentos y de «Tres
  preguntas antes de compartir» (el botón «Imprimir esta ficha» ya lo cubre). «Causa falsa» enlaza a la
  historia nueva (salía huérfana).
- Sin *issues* ni PR abiertas. sinefallaciis.com responde con la versión de la PR #26.

**KPIs antes → después**
- Fichas 37 → 38 · historias 2 → 3 · 9-12 21 → 22 · adolescentes 23 → 24 · adultos 24 → 25 · públicos 5/5 ✅ ·
  páginas 54 → 55 · huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,5 · palabras medias 951 → 950.
- INFLESZ: 9-12 83,4 → 83,1 · adolescentes 81,3 → 81,1 · adultos 80,7 → 80,6. Ninguna en alarma.
- Lighthouse: todo 100 salvo «buenas prácticas» 96 en fichas (solo en local, por el antispam).
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️ (sin datos nuevos).

**Siguiente**: apelación a la ignorancia; otro cuento para peques (apelación a la emoción o carga de la
prueba); añadir al glosario «experimento natural» y «brote».

## 2026-12-02 (miércoles, 6.ª) · Cuento «Las piedras del mapache Toni», «Sesgo de confirmación» ampliado y botón «Imprimir»

**Hecho**
- **Nuevo cuento para peques: «Las piedras del mapache Toni»** (sesgo de confirmación, ~566 palabras). Toni
  decide que es «un día de mala suerte»; la urraca Clara le propone guardar una piedra gris por cada cosa mala y
  una blanca por cada cosa buena, todas. Al contar salen 5 grises y 6 blancas: las grises «valen» (no es «piensa
  en positivo»), y al día siguiente, con sol, Toni tampoco decide antes de contar. Caja para adultos y sección 10
  en la guía didáctica (actividad «los dos botes»). Rigor: VISTO BUENO. Lector escéptico: apto con cambios (Toni
  no podía «no haber visto» piedras que guardó él: ahora «creía que eran poquitas»; «la ayuda de Pipo»).
  Pedagógico: apto, INFLESZ 94,3. QA: OK.
- **«Sesgo de confirmación» ampliado** (de ~300 a ~1.150 palabras; ahora también para 9-12): las tres formas
  (buscar, interpretar, recordar), ejemplos de cole, casa, redes y compras, la tarea 2-4-6 de Wason (1960),
  cómo protegerse, caja de matices (con Klayman y Ha, 1987) y reto «¿sesgo o buena comprobación?» con
  soluciones. Enlaza al cuento nuevo. Rigor: VISTO BUENO con corrección (Klayman y Ha no dicen «empezar»;
  comprobado en los artículos originales). Lector escéptico: apta. Pedagógico: apta con retoque, INFLESZ 83,2.
  Misma URL. Con esto quedan ampliadas las cuatro fichas «de 1 minuto».
- **Mejora de la web: botón «Imprimir esta ficha»** en todas las fichas (para docentes y familias). Al imprimir
  se despliegan las soluciones de los retos y después se vuelven a plegar; en papel no salen menú, formulario ni
  «Sigue pensando», y los recuadros no se parten entre páginas. Sin JavaScript el botón no aparece. QA: OK con
  arreglos (las soluciones se quedaban abiertas si el navegador avisaba dos veces; la frase «se muestran las
  soluciones» solo sale en fichas que las tienen).
- Arreglo pequeño: en el ejemplo de las compras, se dice en qué forma actúa el sesgo (como en los demás).
- Sin *issues* ni PR abiertas. sinefallaciis.com responde con la versión de la PR #25.

**KPIs antes → después**
- Fichas 36 → 37 · cuentos 9 → 10 · peques 9 → 10 · 9-12 20 → 21 · educadores 12 → 13 · públicos 5/5 ✅ ·
  páginas 53 → 54 · huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,5 · palabras medias 916 → 951.
- INFLESZ: peques 92,1 → 92,2 · 9-12 83,4 · adolescentes 80,9 → 81,3 · adultos 80,3 → 80,7. Ninguna en alarma.
- Lighthouse: todo 100 salvo «buenas prácticas» 96 en fichas (solo en local, por el antispam).
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️ (sin datos nuevos).

**Siguiente**: John Snow como historia; apelación a la ignorancia; quitar las líneas «Usad la opción Imprimir
del navegador…» de la guía de cuentos y de «Tres preguntas», ahora redundantes con el botón.

## 2026-12-02 (miércoles, 5.ª) · Falacia «Carga de la prueba», «Falso dilema» ampliado y rutas al día

**Hecho**
- **Nueva falacia: «Carga de la prueba»** (9-12, adolescentes y adultos; ~1.120 palabras): «demuéstrame tú que
  no». Ejemplos: una pulsera magnética anunciada en redes, el rumor de que se cancela un examen, un compañero de
  oficina que «sabe» que apagar el ordenador lo estropea y el dragón invisible del armario del hermano pequeño.
  Metáfora de la mochila (la lleva quien afirma), cómo responder con frases amables, caja con matices (lo
  extraordinario pide más pruebas; buscar bien y no encontrar sí es una pista; relación con la apelación a la
  ignorancia; la presunción de inocencia como regla elegida a propósito) y reto «¿Quién tiene que demostrarlo?»
  con dos escenas sin trampa. Se quitó la tetera de Russell para no rozar temas religiosos (el dragón cubre la
  idea). Fuentes: Walton (1988, 2008), Copi, Cohen y McMahon (2011). Rigor: VISTO BUENO con corrección («juicios
  penales»). Lector escéptico: apta con cambios (rumor del examen más realista, reto del bocadillo sin
  conclusión de más, «mostrar» en vez de «enseñar» al perro, frase sobre lo incomprobable suavizada).
  Pedagógico: apta con retoques, INFLESZ 84,2. QA: OK.
- **«Falso dilema» ampliado** (de ~330 a ~1.150 palabras): variantes (extremos sin término medio, opciones que
  se pueden hacer a la vez, «solo hoy»), cinco ejemplos (cumple, excursión, informe de trabajo, seguro, vídeo de
  «come como yo o te envenenas»), cinco preguntas para detectarlo, cómo responder, «regla del tres» para tus
  decisiones, caja «contradictorios y contrarios» y reto «¿dilema de verdad o falso dilema?» (incluye una norma
  de casa que no es falacia y un dilema real). Fuentes: Walton (2008), Copi et al. (2011), Damer (2009), Engel
  (2000); Tindale se retiró porque no trata el falso dilema. Rigor: VISTO BUENO con correcciones (fuentes).
  Lector escéptico: apta con cambios (un ejemplo con castigo chocaba con el reto; seguro sin «ahorra por tu
  cuenta»; consejo de preguntar en casa o al médico sobre comida; «cuéntaselo a un adulto» si el chat se pone
  feo). Pedagógico: apta con retoques, INFLESZ 86,3. Misma URL.
- **Mejora de la web: rutas de «Empieza aquí».** Peques: «La pelota de Carola» en lugar de «La morsa que nunca
  vino» (más larga de lo que pide la guía; sigue enlazada desde otras fichas). Adolescentes: «Carga de la
  prueba» en lugar de «Falsa equivalencia» (rumores y productos milagro).
- Arreglo pequeño: el glosario («Carga de la prueba») enlaza a la ficha nueva, y «Petición de principio» y
  «Apelación a la autoridad» también (la ficha nueva salía huérfana).
- Sin *issues* ni PR abiertas. sinefallaciis.com responde con la versión de la PR #24.

**KPIs antes → después**
- Fichas 35 → 36 · falacias 14 → 15 · 9-12 19 → 20 · adolescentes 22 → 23 · adultos 23 → 24 · públicos 5/5 ✅ ·
  páginas 52 → 53 · huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,4 → 5,5 · palabras medias
  883 → 915.
- INFLESZ: 9-12 82,7 → 83,4 · adolescentes 80,2 → 80,9 · adultos 79,6 → 80,3. Ninguna en alarma.
- Lighthouse: todo 100 salvo «buenas prácticas» 96 en fichas (solo en local, por el antispam).
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️ (sin datos nuevos).

**Siguiente**: ampliar *Sesgo de confirmación* (la última de las fichas de 1 minuto); John Snow como historia;
cuento para peques sobre apelación a la emoción o sesgo de confirmación.

## 2026-12-02 (miércoles, 4.ª) · Cuento «La pelota de Carola», *Ad hominem* ampliado y edades en los listados

**Hecho**
- **Nuevo cuento para peques: «La pelota de Carola y la torre de Tomás»** (falso dilema, ~525 palabras). La
  cebra Carola quiere pelota y el hipopótamo Tomás, torre: «o lo mío, o no juego». La caracola Sole solo
  pregunta cuántos juegos caben en una pelota y unos bloques, y ellos encuentran bolos, portería y una torre con
  cucurucho; al final Tomás cambia su «o… o…» por muchos «o». Caja para adultos (a veces sí hay solo dos
  opciones) y sección 9 en la guía didáctica. Rigor: VISTO BUENO con corrección («pata», no «pezuña», en una
  cebra). Lector escéptico: apto con cambios (los goles se paran con las patas y no con la tripa; sin cuerda en
  la actividad para 4-5 años; ejemplo de la caja cambiado por uno de cumpleaños; coherencia entre cuento y guía
  sobre quién tiene cada idea). Pedagógico: apto, INFLESZ 88,2. QA: OK.
- **«Ad hominem» ampliado** (de ~300 a ~1.110 palabras; ahora también para 9-12): cuatro variantes (ataque
  directo, circunstancial, *tu quoque* y envenenar el pozo), cinco ejemplos cotidianos (juego de mesa, casco en
  una tienda de bicis, reunión de trabajo, vídeo de ahorro, anuncio de champú), «prueba del cambio», cómo
  responder y cómo no hacerlo tú, caja «a veces la persona sí importa» (testigos, intereses, saber del tema,
  historial) y reto «¿persona o idea?» con soluciones. Fuentes: Walton (1998, 2008), Copi, Cohen y McMahon
  (2011). Rigor: VISTO BUENO con corrección (el reto de Iker no chocaba con la caja del historial). Lector
  escéptico: apta con cambios (el amigo del casco ahora sí rechaza el consejo; ejemplos de la compañera y del
  vídeo de ahorro con rasgos de verdad irrelevantes; respuesta que un niño puede decir a un adulto). Pedagógico:
  apta, INFLESZ 85,3. Misma URL.
- **Mejora de la web: edades en los listados.** Cada tarjeta de /falacias/, /cuentos/, /recursos/… dice para
  quién es («Para: 9-12 · Adolescentes · Adultos»). En las secciones con edades distintas (hoy Cuentos y
  Recursos) salen botones «¿Para quién?» que filtran; se recuerda en la dirección (`?para=9-12`) y sin
  JavaScript se ve todo. QA: OK con arreglos (el filtro solo sale donde filtra algo; borde de botones con más
  contraste).
- Arreglo pequeño: **«Falso dilema» enlaza al cuento nuevo** como versión para peques.
- Sin *issues* ni PR abiertas. sinefallaciis.com responde con la versión de la PR #23.

**KPIs antes → después**
- Fichas 34 → 35 · cuentos 8 → 9 · peques 8 → 9 · 9-12 18 → 19 · educadores 11 → 12 · públicos 5/5 ✅ ·
  páginas 51 → 52 · huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,3 → 5,4 · palabras medias
  847 → 883.
- INFLESZ: peques 92,6 → 92,1 · 9-12 82,6 → 82,7 · adolescentes 79,8 → 80,2 · adultos 79,2 → 79,6. Ninguna en alarma.
- Lighthouse: todo 100 salvo «buenas prácticas» 96 en fichas (solo en local, por el antispam).
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️.

**Visto de paso**: todas las falacias y todos los sesgos tienen los mismos públicos (9-12, adolescentes,
adultos), así que en esas secciones el filtro no aportaría nada y no se muestra. Si alguna ficha se marca solo
para adultos o adolescentes, el filtro aparecerá solo.

**Siguiente**: ampliar *Falso dilema* (la siguiente de las fichas de 1 minuto); John Snow como historia; acertijo
de pregunta compleja en «Detectives».

## 2026-12-02 (miércoles, 3.ª) · Falacia «pregunta compleja», «Hombre de paja» ampliado y rutas al día

**Hecho**
- **Nueva falacia: «Pregunta compleja»** (9-12, adolescentes y adultos): preguntas que esconden algo no
  demostrado («¿Ya has dejado de comerte las uñas?»). Ejemplos: los juguetes en el salón, una encuesta de zumos
  sin opción «no me gusta», el comentario «¿cuánto te han pagado…?» y un debate de clase sobre los deberes. Cómo
  responder con frases naturales, caja con matices (presuposiciones normales, primas: petición de principio,
  falso dilema, hombre de paja; el «¡contesta sí o no!») y el experimento de Loftus y Palmer (1974). Reto
  «desarma la pregunta». ~990 palabras. Rigor: VISTO BUENO con corrección (los cristales rotos son de una
  segunda prueba con «se estrellaron», «golpearon» o sin pregunta; Aristóteles citado por capítulos). Lector
  escéptico: apta con cambios (responder a un padre sin replicar, encuesta y eslogan creíbles, distinguir
  «¿es un vídeo patrocinado?» de la pregunta cargada). Pedagógico: apta con retoques, INFLESZ 85,4. QA: OK. A petición de Miguel, el reto final pasa a ser
  «¿trampa o pregunta normal?»: avisa de que hay preguntas normales, da la regla, pone cada pregunta en una
  escena y trae soluciones desplegables.
- **«Hombre de paja» ampliado** (de ~300 a ~1.040 palabras; ahora también para 9-12): cuatro formas de
  fabricar el muñeco (exagerar, quitar condiciones, elegir al peor defensor, inventar una postura), cinco
  ejemplos cotidianos (pantallas, trabajo en grupo, reseña de un móvil, titular que pierde la condición,
  anuncio), cómo no hacerlo tú (reglas de Rapoport según Dennett) y matices. Fuentes nuevas: Talisse y Aikin
  (2006), Aikin y Casey (2011), Dennett (2013). Rigor: VISTO BUENO (Rapoport descrito con exactitud). Lector
  escéptico: apta con cambios (el ejemplo de clase ya no acusa a un niño de vago; el titular del zumo ahora tiene
  quien ataca la frase deformada y no deja la idea de «zumo = fruta»). Pedagógico: apta, INFLESZ 82,2. Misma URL.
- **Mejora de la web: rutas de «Empieza aquí» al día.** 9-12: «El bote de caramelos» en lugar de «El caballo
  Hans» (que sigue en adultos y docentes). Adolescentes: «Pregunta compleja» en lugar de «Sesgo de
  confirmación» (sigue en adultos). Docentes: «El bote de caramelos» como quinta parada (experimento de clase).
- Arreglo pequeño: **glosario con «Equilibrio falso» y «Presuposición»**, enlazados desde «Falsa equivalencia»
  y «Pregunta compleja». «Petición de principio» enlaza ya a la ficha nueva.
- Sin *issues* ni PR abiertas. sinefallaciis.com responde con la versión de la PR #22.

**KPIs antes → después**
- Fichas 33 → 34 · falacias 13 → 14 · 9-12 16 → 18 · adolescentes 21 → 22 · adultos 22 → 23 · públicos 5/5 ✅ ·
  páginas 50 → 51 · huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,2 → 5,3 · palabras medias
  811 → 840.
- INFLESZ: 9-12 82,3 → 82,4 · adolescentes 79,4 → 79,7 · adultos 78,8 → 79,2. Ninguna en alarma.
- Lighthouse: todo 100 salvo «buenas prácticas» 96 en fichas (solo en local, por el antispam).
- Audiencia: 40 visitas en 7 días, páginas por visita 1 ⚠️.

**Siguiente**: ampliar *Ad hominem* (la siguiente de las fichas de 1 minuto); John Snow como historia; otro
cuento para peques (falso dilema).

## 2026-12-02 (miércoles, 2.ª) · Reto «El bote de caramelos», tiempo de lectura y datos para buscadores

**Hecho**
- **Nuevo reto para 9-12 y docentes: «El bote de caramelos»** (el efecto anclaje llega por fin a los niños de
  9-12). En la feria del cole, Nora pregunta a 5.ºA «¿más o menos de 600?» y Bruno a 5.ºB «¿más o menos de 80?»;
  las dos clases miran el mismo bote y escriben cifras muy distintas. Solución desplegable, tres retos más
  (zapatillas con precio tachado, deberes, cambio de cromos), cómo esquivar el ancla, experimento para clase con
  garbanzos y papeles de dos colores (comparando medianas) y caja para docentes con el estudio de la rueda de la
  fortuna (Tversky y Kahneman, 1974) y Many Labs (2014). ~900 palabras. Rigor: VISTO BUENO con correcciones
  (capas y no filas para estimar; mediana con número par; el paso «¿mayor o menor?» del experimento original;
  cuántos objetos meter; matiz de que el efecto es de los mejor replicados). Lector escéptico: apta con cambios
  (que el 600 y el 80 no parezcan pistas: el número está en un sobre que nadie del puesto conoce; reto de los
  deberes creíble; hacer el experimento antes de leer la ficha; 20 segundos para mirar el bote). Pedagógico:
  apta con retoques, INFLESZ 88,6. QA: OK (precio tachado que se partía en móvil, arreglado). Enlazada desde
  «Efecto anclaje» y el glosario.
- **Mejora de la web: tiempo de lectura y datos para buscadores.** Cada ficha muestra «Lectura: unos X min»
  (en los cuentos, «El cuento, en voz alta: unos X min», contando solo el cuento). Además, cada página lleva
  datos estructurados (schema.org) que explican a Google qué es: artículo, fecha, público, imagen y migas
  (Inicio › Sección › Ficha); en la portada, el sitio y su buscador. No cambia nada visible salvo la línea de
  lectura. QA: JSON-LD válido en las 33 fichas; `/buscar/?q=anclaje` funciona.
- Arreglo pequeño: **glosario con «Ancla» y «Mediana»**, enlazados desde «Efecto anclaje» y el reto.
- Sin *issues* ni PR abiertas. sinefallaciis.com responde (200) con la versión de la PR #21.

**KPIs antes → después**
- Fichas 32 → 33 · recursos 3 → 4 · 9-12 15 → 16 · educadores 10 → 11 · públicos 5/5 ✅ · páginas 49 → 50 ·
  huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,3 → 5,2 · fichas sin imagen para compartir 0.
- INFLESZ: 9-12 81,8 → 82,3 · educadores 90,7 → 90,5. Ninguna en alarma.
- Lighthouse: todo 100 salvo «buenas prácticas» 96 en fichas (solo en local, por el antispam).
- Audiencia: 30 visitas en 7 días, páginas por visita 1 ⚠️ (siguen pareciendo robots).

**Visto de paso**: el tiempo de lectura destapa que las primeras fichas (Hombre de paja, *Ad hominem*, Falso
dilema, Sesgo de confirmación) se leen en 1 minuto: son las más buscadas y las más cortas. Añadido al backlog.

**Siguiente**: ampliar «Hombre de paja» (o *Ad hominem*) al nivel de las fichas nuevas; falacia «pregunta
compleja»; John Snow como historia.

## 2026-12-02 (miércoles) · Cuento del pingüino Pepe, rutas de «Empieza aquí» al día y glosario

**Hecho**
- **Nuevo cuento para peques (4-8): «El pingüino Pepe y las palabras exactas»** (primer paso del hombre de paja:
  entender algo más grande de lo que se dijo y enfadarse con esa versión). Jacinta dice «hoy no me apetece jugar
  al pilla-pilla, prefiero pintar»; Pepe lo cuenta tres veces y acaba en «ya no es mi amiga». La elefanta Ema
  propone preguntárselo a Jacinta y repasar sus palabras una a una; Pepe pide perdón y al final pregunta él solo
  «¿has dicho "a lo mejor" o "seguro"?». ~580 palabras. Rigor: VISTO BUENO con correcciones (la caja distingue
  malentendido y falacia; la frase que lo enlaza desde «Hombre de paja» ya no dice «la misma idea»). Lector
  escéptico: apto con cambios (que se pregunte a Jacinta en vez de depender de una testigo que lo oye todo, que
  Pepe pida perdón, «a lo mejor» en vez de «igual», Jacinta invita a pintar desde el principio). Pedagógico: apto,
  INFLESZ de peques 92,6.
- **«Empieza aquí» al día**: las rutas no incluían las fichas de los últimos días. Peques + Pepe, 9-12 + «Causa
  falsa», adolescentes + «Falsa equivalencia», adultos + «Sesgo de disponibilidad» (rutas de 6 paradas).
  Pedagógico: apto con retoques en los textos.
- **Guía didáctica de cuentos**: sección 8 (Pepe) con la actividad «¿es eso lo que has dicho?»; ahora «ocho
  cuentos».
- Arreglo pequeño: **glosario con «Analogía» y «Heurística»**, enlazados desde «Falsa equivalencia» y «Sesgo de
  disponibilidad».
- Sin *issues* ni PR abiertas. sinefallaciis.com responde (200) con la versión de la PR #20.

**KPIs antes → después**
- Fichas 31 → 32 · cuentos 7 → 8 · peques 7 → 8 · educadores 9 → 10 · públicos 5/5 ✅ · páginas 48 → 49 ·
  huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,3 · fichas sin imagen para compartir 0.
- INFLESZ: peques 93,1 → 92,6 · adultos 78,7 → 78,8 · educadores 90,9 → 90,7. Ninguna en alarma.
- Lighthouse: todo 100 salvo «buenas prácticas» 96 en fichas (solo en local, por el antispam).
- Audiencia: 30 visitas en 7 días, páginas por visita 1 ⚠️ (siguen pareciendo robots).

**Siguiente**: reto del bote de caramelos (anclaje para 9-12); John Snow como historia; falacia «pregunta
compleja».

## 2026-12-01 (martes, 7.ª) · Sesgo de disponibilidad, historia del hombre de Piltdown e imágenes por ficha

**Hecho**
- **Nuevo sesgo: «Sesgo de disponibilidad»** (adolescentes y adultos): creemos frecuente lo que nos viene antes a la
  cabeza. Ejemplos: el miedo a volar tras ver un accidente en las noticias (y las ~350 muertes de tráfico de más en
  EE. UU. en los tres meses tras el 11-S, Gigerenzer 2004), el grupo del barrio que «no para de contar robos», las
  parejas que creen hacer cada una más de la mitad de las tareas (Ross y Sicoly 1979) y el *feed* que hace parecer
  que «todo el mundo» vive de las criptomonedas. Caja: el atajo suele acertar; el experimento de las letras de
  Tversky y Kahneman (1973), con la crítica de Sedlmeier, Hertwig y Gigerenzer (1998). Rigor: VISTO BUENO con
  correcciones (cifra exacta y periodo de Gigerenzer, las cinco letras del experimento, Schwarz 1991 como «pequeño
  experimento», Ross y Sicoly con parejas casadas y «por poco»). Lector escéptico: apta con cambios (no dar a
  entender que la preocupación por los robos es infundada; en salud, preguntar a un profesional; reto con riesgos
  de los que se habla y no con miedos propios). Pedagógico: apta, INFLESZ 77,3, ~1.100 palabras. Enlazada desde
  «Efecto anclaje», «Pensar rápido, pensar despacio» y el glosario.
- **Nueva historia: «El hombre de Piltdown, el fósil que nadie quiso mirar de cerca»** (9-12, adolescentes y
  adultos; la sección Historias tenía solo una ficha). Un fósil falso que encajaba con lo que se esperaba y engañó
  cuarenta años, hasta la prueba del flúor (1949) y el informe de 1953; en 2016 se apuntó a Charles Dawson como
  autor más probable. Rigor: VISTO BUENO con correcciones (la tinción de casi todas las piezas se demostró en 1955,
  no en 1953; «algunos expertos» y no «bastantes»; nombre de una autora en las fuentes). Lector escéptico: apta
  con cambios (explicar «fósil», «eslabón perdido» y «medio millón»; no insinuar la culpa antes de las pruebas).
  Pedagógico: apta, INFLESZ 73,0, ~1.050 palabras. Enlazada desde «Hans, el caballo que sabía contar»,
  «Sesgo de confirmación» y el glosario.
- **Imagen para compartir propia de cada ficha**: al pegar el enlace de una ficha en WhatsApp o redes sale una
  tarjeta con su título y su resumen (antes, la genérica de la sección). Hechas con HTML/CSS propio
  (`npm run og`); si una ficha nueva aún no la tiene, se usa la de su sección. Nuevo KPI técnico «Fichas sin
  imagen para compartir» para no olvidarlo.
- Arreglo pequeño: **glosario con «Azar» y «Patrón»**, enlazados desde la «Falacia del francotirador» (revisión
  pedagógica: aptos).
- Sin *issues* abiertas. La PR #19 (6.ª revisión) sigue pendiente, sin comentarios; esta rama sale de `main` y no
  la toca. sinefallaciis.com responde (200) con la versión de la PR #18.

**KPIs antes → después**
- Fichas 27 → 31 (con las dos de la PR #19) · sesgos 3 → 4 · historias 1 → 2 · públicos 5/5 ✅ · páginas 44 → 48 · huérfanas 0 ·
  enlaces rotos 0 · enlaces internos por ficha 5,1 → 5,2 · fichas sin imagen para compartir 0.
- INFLESZ: 9-12 82,4 → 81,8 · adolescentes 79,5 → 79,1 · adultos 78,8 → 78,6. Ninguna en alarma.
- Lighthouse: fichas nuevas 100/100/96/100 (el 96, solo en local, por el antispam); glosario e Historias 100.
- Páginas por visita: 1 ⚠️ (sin datos nuevos de audiencia).

**Siguiente**: reto del bote de caramelos (anclaje para 9-12); John Snow como historia; cuento para peques
(correlación no es causa).

Miguel aprobó las PR #19 y #20; se fusionaron juntas, se combinaron diario y KPIs y se generaron las imágenes
para compartir de las dos fichas de la #19.
## 2026-12-01 (martes, 6.ª) · Falsa equivalencia, cuento de la nutria Lupe y buscador con sinónimos

**Hecho**
- **Nueva falacia: «Falsa equivalencia»** (9-12, adolescentes y adultos): Iker compara olvidar los deberes con
  copiar en un examen, dos faltas leves frente a veinte duras, las galletas «con fruta» que «son como una manzana» y
  el vídeo de redes frente a la dentista sobre el limón. Caja: comparar no es malo; diferencia con la falsa analogía
  y con el «y tú más»; el «equilibrio falso» en los medios (debate inventado con la Tierra plana y el estudio de
  Boykoff y Boykoff 2004 sobre la prensa de EE. UU. y el calentamiento global); y no gritar «¡falsa equivalencia!» a
  la ligera. Reto «la balanza». Rigor: VISTO BUENO con correcciones (datos exactos del estudio: 636 artículos de
  cuatro periódicos, 1988-2002, más de la mitad con espacio parecido a dos posturas; fuentes SEP, Govier 2010 y
  Boykoff comprobadas). Lector escéptico: apta con cambios (fuera la pareja zumo/refresco, que en realidad se
  parecen en azúcar; falsa analogía y *tu quoque* mejor separadas). Pedagógico: apta, INFLESZ 82,6, ~1.160 palabras.
  Enlazada desde «Tu quoque» y «Falso dilema».
- **Nuevo cuento para peques (4-8): «La nutria Lupe y el columpio rojo»** (apelación a la emoción: la pena dice que
  alguien está triste, no de quién es el turno). Primero el abrazo, después las razones; al final Lupe da una
  razón… a favor de Teo. ~550 palabras. Rigor y lector escéptico: apto con cambios (frenar antes de bajarse, contar
  desde el banco, nadie empuja, la broma es sobre la regla absurda y no sobre el llanto, frase de crianza
  suavizada). Pedagógico: apta, INFLESZ 92,9 (la abuela pasa a ser nutria, como su nieta). Enlazado desde
  «Apelación a la emoción».
- **Buscador más listo**: entiende sinónimos (lógica → argumento, profesor → docente y clase, trampa → falacia,
  publicidad ↔ anuncio, juego → reto y acertijo…) y busca también por público («adolescentes», «niños», «docentes»).
  QA: sin errores, Lighthouse 100 en todo.
- Arreglo pequeño: la **guía didáctica de cuentos** incluye el séptimo cuento, y se quitan las frases que contaban
  los cuentos con un número ya falso («los otros cuatro», «los cinco cuentos»).
- Sin *issues* ni PR abiertas. sinefallaciis.com responde (200) con la versión de la PR #18.

**KPIs antes → después**
- Fichas 27 → 29 · falacias 12 → 13 · cuentos 6 → 7 · peques 6 → 7 · públicos 5/5 ✅ · páginas 44 → 46 ·
  huérfanas 0 · enlaces rotos 0 · enlaces internos por ficha 5,1 → 5,2.
- INFLESZ: peques 93,4 → 93,1 · adolescentes 79,5 → 79,7 · adultos 78,8 → 79,0. Ninguna en alarma.
- Lighthouse: fichas nuevas 100/100/96/100 (el 96, solo en local, por el antispam); buscador 100 en todo.
- Páginas por visita: 1 ⚠️ (sin datos nuevos de audiencia).

**Siguiente**: sesgo de disponibilidad; reto del bote de caramelos (anclaje para 9-12); glosario «patrón» y «azar».
## 2026-12-01 (martes, 5.ª) · Falacia del francotirador, guía con el sexto cuento y la 404 fuera de buscadores

**Hecho**
- **Nueva falacia: «Falacia del francotirador»** (pintar la diana después de disparar; 9-12, adolescentes y
  adultos): el horóscopo que «acierta» si lo lees después, el *youtuber* que enseña solo las predicciones
  acertadas, la camiseta de la suerte de Leo («esta vez no cuenta») y el concurso de clase en el que «los de la
  A» quedan arriba por puro azar. Caja: buscar patrones no es malo si fijas la idea antes y la compruebas con datos
  nuevos; John Snow y la bomba de Broad Street (1854) como ejemplo de agrupación real bien investigada. Rigor: VISTO
  BUENO con correcciones (nombre impreso por primera vez en 1977 y historias parecidas más antiguas; Thompson 2009
  en *Law, Probability and Risk* 8(3); Gilovich 1991 «lo explicó», no «lo estudió»; Snow anotó sobre todo
  fallecidos; «es muy probable», no «siempre»). Lector escéptico: apta con cambios (fuera el ejemplo de los gatos
  negros, que podía ser un grupo real —una camada— y arrastraba superstición; frase que distingue esta falacia del
  sesgo de confirmación). Pedagógico: apta, INFLESZ 83,8, ~970 palabras. Enlazada desde «Causa falsa», «Sesgo del
  superviviente» y «Sesgo de confirmación».
- **Página de error (404) fuera de buscadores y redes**: ya no se declara como página propia (sin canónica ni
  `og:url`) y lleva `noindex`. El resto de páginas no cambia.
- Arreglo pequeño: la **guía didáctica de cuentos** incluye «El ruiseñor Tino y la pipa de girasol» (ahora «seis
  cuentos»), con preguntas, actividad «¿quién sabe de esto?» y niveles 4-5 y 7-8. Revisión pedagógica: apta.
- Sin *issues* ni PR abiertas. sinefallaciis.com responde (200) con la versión de la PR #17.

**KPIs antes → después**
- Fichas 26 → 27 · falacias 11 → 12 · públicos 5/5 ✅ · páginas 43 → 44 · huérfanas 0 · enlaces rotos 0.
- INFLESZ: 9-12 82,3 → 82,4 · adolescentes 79,3 → 79,5 · adultos 78,6 → 78,8. Ninguna en alarma.
- Lighthouse: ficha nueva 100/100/96/100 (el 96, solo en local, por el antispam); portada, listados y glosario 100.
- Páginas por visita: 1 ⚠️ (30 visitas en 7 días, casi todas a la portada y desde «directo»).

**Siguiente**: falsa equivalencia; sesgo de disponibilidad; reto del bote de caramelos (anclaje para 9-12).
## 2026-12-01 (martes, 4.ª) · Efecto anclaje e imágenes para compartir en redes

**Hecho**
- **Nuevo sesgo: «Efecto anclaje»** (adolescentes y adultos): el precio tachado «antes 99 €, ahora 49 €», el
  compañero que suelta «te doy 60 €» por tu móvil antes de que digas nada, y tres experimentos (la rueda de Tversky
  y Kahneman, los agentes inmobiliarios de Northcraft y Neale, los jueces y los dados de Englich, Mussweiler y
  Strack). Cómo protegerse: tener tu cifra informada antes, considerar lo contrario, negociar con una cifra que
  puedas justificar (no inflada) y desconfiar de las prisas. Caja: no todo punto de partida es trampa (el mecánico
  que da un rango), la experiencia no vacuna y el anclaje resiste bien las réplicas, salvo cuando el número solo
  está de fondo. Reto con experimento casero (habitantes de Noruega) que termina contando el truco. Rigor: VISTO
  BUENO con correcciones (la rueda «trucada» la contó Kahneman después; caja apoyada en Shanks y otros 2020;
  Noruega 5,6 millones según SSB; ley española del precio tachado comprobada). Lector escéptico: apta con cambios
  (fuera el ejemplo del examen, la app de segunda mano y el consejo de «decir tu cifra primero» sin informarse).
  Pedagógico: apta, INFLESZ 74,4. Enlazada desde «Sesgo de confirmación», «Pensar rápido, pensar despacio» y el
  glosario.
- **Imágenes para compartir en redes**: al pegar un enlace de la web en WhatsApp, redes o correo ahora sale una
  tarjeta con imagen propia (una general y una por sección, hechas con HTML/CSS, sin imágenes ajenas) y el tipo
  «artículo» en las fichas. Se regeneran con `npm run og`. QA: apto, PNG de 1200×630, URL absolutas.
- Arreglo pequeño: dos términos nuevos en el glosario, «Anécdota» y «Razonamiento circular» (revisión pedagógica:
  aptos).
- Miguel aprobó la PR #16 (cuento del ruiseñor Tino) y esta; se fusionaron juntas y se resolvió el solape en el
  diario, el backlog y los KPIs.
  Sin *issues* abiertas. sinefallaciis.com responde (200) con la versión de la PR #15.

**KPIs antes → después**
- Fichas 24 → 26 (con el cuento de la PR #16) · sesgos 2 → 3 · públicos 5/5 ✅ · páginas 41 → 43 · huérfanas 0 · enlaces rotos 0.
- Enlaces internos por ficha 4,9 → 4,9.
- INFLESZ: adolescentes 79,6 → 79,3 · adultos 78,9 → 78,5. Ninguna en alarma.
- Lighthouse: ficha nueva 100/100/96/100 (el 96, solo en local, por el antispam); portada y glosario 100 en todo.
- Páginas por visita: 1 ⚠️ (sin datos nuevos de audiencia).

**Siguiente**: falsa equivalencia o francotirador; sesgo de disponibilidad; material para docentes del sesgo del
superviviente.
## 2026-12-01 (martes, 3.ª) · Cuento «El ruiseñor Tino y la pipa de girasol» y Lighthouse de lo cambiado

**Hecho**
- **Nuevo cuento para peques (4-8): «El ruiseñor Tino y la pipa de girasol»** (apelación a la autoridad: saber
  mucho de una cosa no es saber de todo). Nuri y Bruno preguntan cómo plantar una pipa al cantante más famoso del
  bosque; la coneja Berta, que tiene huerto, les enseña sus girasoles al sol; en la fiesta, Tino canta (de eso sí
  sabe) y pide que le enseñen a plantar. ~580 palabras. Rigor: VISTO BUENO con correcciones (profundidad «como la
  punta de un dedo», nacen dos hojitas, etimología gira + sol; fuentes: extensión de U. Minnesota y U. Georgia,
  Atamian et al. 2016 en *Science*, BTO, MITECO). Lector escéptico: apta con cambios (la ardilla sabe esconder
  pipas pero no plantarlas, ya no se cava debajo de una piedra, riego diario, ejemplo del deportista y un banco en
  vez de un colchón, actividad con semillas de sobre, junto a la ventana y lavándose las manos). Pedagógico: apta,
  INFLESZ peques 93,4. Enlazado desde «Apelación a la autoridad» y «Los dos tarros de la rana Rita».
- **`npm run lighthouse` mide lo que se toca**: además de portada, listados y la primera ficha de cada sección, mide
  el glosario y las fichas nuevas o cambiadas en la rama; también acepta páginas sueltas
  (`npm run lighthouse -- /glosario/`). Explicado en el README.
- Arreglo pequeño: los dos enlaces al cuento nuevo desde fichas relacionadas (sin ellos habría quedado huérfano).
- Sin *issues* ni PR abiertas. sinefallaciis.com responde (200) con la versión de la PR #15.

**KPIs antes → después**
- Fichas 24 → 25 · cuentos 5 → 6 · peques 5 → 6 · educadores 7 → 8 · públicos 5/5 ✅ · páginas 41 → 42 ·
  huérfanas 0 · enlaces rotos 0.
- INFLESZ: peques 94,2 → 93,4 (objetivo ≥80) · 9-12 82,3 · adolescentes 79,6 · adultos 78,9.
- Lighthouse: 100 en todo en portada, `/empieza/`, `/falacias/`, `/para/9-12/`, `/glosario/`; las 10 fichas medidas
  (incluidas las tres tocadas hoy) 100/100/96/100 (el 96, solo en local, por el antispam).
- Páginas por visita: 1 ⚠️ (sin datos nuevos de audiencia desde el 30-11).

**Siguiente**: añadir el cuento a la guía didáctica; falsa equivalencia o francotirador; cuento sobre la apelación a
la emoción.
## 2026-12-01 (martes, 2.ª) · Petición de principio y glosario enlazado desde las fichas

**Hecho**
- **Nueva falacia: «Petición de principio»** (*petitio principii*, razonamiento circular; 9-12, adolescentes,
  adultos): el champú «el mejor porque ninguno es mejor», Nora y Lucas («es de fiar porque él dice que nunca
  miente»), la serie «aburrida porque no tiene nada interesante» y su prima la pregunta cargada («¿por qué los
  videojuegos de ahora son peores?»). Caja: las definiciones no son argumentos, una razón parecida puede aportar un
  dato, fiarse de quien ya ha cumplido no es un círculo y «eso plantea una pregunta» no es la falacia. Rigor: VISTO
  BUENO con correcciones (Aristóteles, Primeros analíticos II 16 y Tópicos VIII 13; Walton 1991 en Westport; la
  pregunta compleja aclarada como falacia aparte; relación con el sesgo de confirmación suavizada). Lector
  escéptico: apta con cambios (fuera la regañina «el móvil te vuelve vago», el reto ya no sugiere que los gustos
  necesiten pruebas). Pedagógico: apta (quitado el ejemplo de trabajo, ~960 palabras), INFLESZ 81,1. Enlazada desde
  «Falso dilema», «Apelación a la autoridad» y el glosario (premisa, conclusión).
- **Glosario enlazado desde las fichas**: 35 enlaces en 18 fichas (no en los cuentos) a la primera aparición de
  cada término con su sentido técnico, máximo 3 por ficha y sin cambiar el texto (se evitan «muestra» como verbo o
  «prueba» como test). QA: apto, los 39 enlaces al glosario apuntan a términos que existen; sin desbordes en móvil.
- Arreglo pequeño: «Pendiente resbaladiza» entra en la ruta de adultos de «Empieza aquí» (sustituye a «Apelación
  a la autoridad», que sigue en la de 9-12).
- Sin *issues* ni PR abiertas. sinefallaciis.com responde (200) con la versión de la PR #14.

**KPIs antes → después**
- Fichas 23 → 24 · falacias 10 → 11 · públicos 5/5 ✅ · páginas 40 → 41 · huérfanas 0 · enlaces rotos 0.
- Enlaces internos por ficha 4,8 → 4,9 (el KPI no cuenta los del glosario).
- INFLESZ: 9-12 82,4 → 82,3 · adolescentes 79,5 → 79,6 · adultos 78,7 → 78,9. Ninguna en alarma.
- Lighthouse: 100 en todo en portada, `/empieza/`, `/falacias/`, `/para/9-12/`, `/glosario/`; fichas 100/100/96/100
  (el 96, solo en local, por el antispam).
- Páginas por visita: 1 ⚠️ (sin datos nuevos de audiencia).

**Siguiente**: cuento para peques (el público con menos fichas: 5); `lighthouse` que mida también las fichas nuevas;
falsa equivalencia o francotirador.
## 2026-12-01 (martes) · Tu quoque y glosario

**Hecho**
- **Nueva falacia: «Tu quoque»** («tú también»; 9-12, adolescentes, adultos): el padre que fuma y aconseja no
  fumar, Pablo y el móvil en la cena (su madre lo ha mirado en la mesa: la norma debería valer para todos, pero
  sigue siendo buena), Marta y la puntualidad, y la *youtuber* que aconseja descansos de pantalla. Caja: la
  incoherencia sí importa para saber si alguien lo dice en serio, señalar una hipocresía puede ser justo, hay
  normas que no son para todos (horas de sueño) y «¡eso es tu quoque!» no es un escudo. Rigor: VISTO BUENO (Walton
  1998 y 2008; Copi, Cohen y McMahon 2011; suavizó «la versión más común»). Lector escéptico: apta con cambios
  (la madre ya incumple la norma de verdad, la *youtuber* ya no juzga las galletas, respuestas menos desafiantes,
  el reto no invita a «pillar» a la familia). Pedagógico: apta (explica «incoherente»). Enlazada desde «Ad hominem».
- **Glosario** (`/glosario/`): 18 palabras clave (argumento, premisa, correlación, muestra, sesgo cognitivo…) con
  definición corta, ejemplo cotidiano y enlace a la ficha que lo trata. Enlazado desde el pie, «Empieza aquí» y el
  buscador; no se ha tocado el menú. Rigor y escéptico: VISTO BUENO con correcciones («prueba» en vez de
  «evidencia», como recomienda la Fundéu; «muestra representativa»; experimento sin simplificar de más; quitado un
  enlace flojo). Lighthouse: 100 en todo.
- Arreglo pequeño: `/buscar/` y `/glosario/` añadidos al mapa del sitio para buscadores.
- Sin *issues* ni PR abiertas. sinefallaciis.com responde (200) con la versión de la PR #13.

**KPIs antes → después**
- Fichas 22 → 23 · falacias 9 → 10 · públicos 5/5 ✅ · páginas 38 → 40 · huérfanas 0 · enlaces rotos 0.
- INFLESZ: 9-12 81,8 → 82,4 · adolescentes 78,8 → 79,5 · adultos 78,0 → 78,7. Ninguna en alarma.
- Lighthouse: 100 en todo en portada, `/empieza/`, `/falacias/`, `/para/9-12/`, `/glosario/`; fichas 100/100/96/100.
- Páginas por visita: 1 ⚠️ (sin datos nuevos de audiencia desde el 30-11).

**Siguiente**: petición de principio; enlazar términos del glosario desde las fichas; «Tu quoque» o «Causa falsa» en
una ruta de «Empieza aquí».
## 2026-11-30 (lunes, 2.ª) · Apelación a la emoción y puerta «Por edad» en la portada

**Hecho**
- **Nueva falacia: «Apelación a la emoción»** (*ad passiones*; 9-12, adolescentes, adultos): el anuncio de coche
  con piano y abuelo, la cadena de WhatsApp «si lo borras, es que no te importa», el vendedor de seguros que mete
  prisa y Lucas pidiendo otra hora de consola (su pena es real; la razón buena es «mañana es sábado»). Caja: las
  emociones no son el enemigo (humo en la cocina: alejarse y avisar a un adulto; donar por emoción está bien si
  se comprueba a dónde va) y descartar algo «porque es emocional» también es un error. Rigor: VISTO BUENO (cinco
  obras comprobadas: Walton 1992, 1997, 2000 y 2008; Copi, Cohen y McMahon 2011; precisó la relación con el sesgo
  de confirmación). Lector escéptico: apta («mañana seguirá siendo buena» ya no vale ante un peligro real).
  Pedagógico: apta (explica «ONG» y qué cubre un seguro), INFLESZ 85,6. Enlazada desde «Apelación a la mayoría»
  y en la ruta de adolescentes de «Empieza aquí» (sustituye a «Apelación a la autoridad», que sigue en las rutas de
  9-12 y adultos).
- **Bloque «Por edad» en la portada**: cinco tarjetas hacia las páginas `/para/` con cuántas fichas tiene cada
  grupo. No se ha tocado el menú. QA: apto, Lighthouse portada 100 en todo, sin desbordes en móvil.
- Arreglo pequeño: «Causa falsa» enlazada desde «Sesgo del superviviente» (el rasgo compartido) y «Pendiente
  resbaladiza» (cada eslabón).
- Sin *issues* ni PR abiertas. sinefallaciis.com responde (200) con la versión de la PR #12.

**KPIs antes → después**
- Fichas 21 → 22 · falacias 8 → 9 · públicos 5/5 ✅ · páginas 37 → 38 · huérfanas 0 · enlaces rotos 0.
- INFLESZ: 9-12 81,3 → 81,8 · adolescentes 78,2 → 78,8 · adultos 77,4 → 78,0. Ninguna en alarma.
- Lighthouse: 100 en todo en portada, `/empieza/`, `/falacias/`, `/para/9-12/`; fichas 100/100/96/100 (el 96, solo en
  local, por el antispam).
- Páginas por visita: 1 ⚠️ (30 visitas, parecen robots).

**Siguiente**: «Pendiente resbaladiza» en una ruta de «Empieza aquí»; tu quoque o petición de principio; glosario.
## 2026-11-30 (lunes) · Pendiente resbaladiza, sesgo del superviviente y buscador

**Hecho**
- **Nueva falacia: «Pendiente resbaladiza»** (9-12, adolescentes, adultos): la hora de dormir (el padre tiene
  razón en que dormir importa, pero una noche no cambia la norma), el móvil para el grupo de clase, un día de
  teletrabajo y el espray antimanchas. Caja: no toda cadena es falaz (la leche fuera de la nevera) y descartar
  cualquier aviso también es un error. Rigor: VISTO BUENO (Walton 1992 y 2008 comprobados; quitó «argumento de
  la cuña», sin uso documentado en español, y dejó «efecto dominó» y «efecto bola de nieve»). Lector escéptico:
  el «freno» de la respuesta ya no le da la razón al padre (era «todos los viernes»), escuchar antes de
  replicar, el teletrabajo no suena a trato desigual y los avisos graves no exigen «más pruebas». Pedagógico:
  apta (explica «eslabones»), INFLESZ 82,8. Enlazada desde «Falso dilema».
- **Nuevo sesgo: «Sesgo del superviviente»** (adolescentes, adultos): quien lo dejó todo y vive de sus vídeos,
  la nevera de la abuela, los bares de toda la vida, la app que solo enseña ganadores y los famosos que madrugan.
  Caja: Abraham Wald y los aviones, con matices (el dibujo de los puntos rojos es moderno y sus informes no
  decían dónde blindar). Rigor: VISTO BUENO (Mangel y Samaniego 1984; grupo de Columbia «al servicio de las
  fuerzas armadas», no «del ejército»; añadida fuente de la Universidad McGill). Lector escéptico: no desanima a
  intentarlo («con un plan B»), el reto no manda a buscar capturas de ganancias y la regla del rasgo compartido
  es ahora correcta («en la misma proporción»). Pedagógico: apta, INFLESZ 74,0. Enlazado desde «Sesgo de
  confirmación» y «Generalización apresurada».
- **Buscador** (`/buscar/`, sin servicios externos ni datos de nadie): busca en títulos, resúmenes, etiquetas y
  texto de todas las fichas, sin importar tildes ni mayúsculas. Caja de búsqueda en la portada y enlaces en el
  pie y en la página de error. No se ha tocado el menú. QA: apto (corrigió el contraste del borde de la caja y
  un mensaje para búsquedas de una letra). Lighthouse `/buscar/`: 100 en todo.
- Arreglo pequeño: enlaces internos nuevos en tres fichas antiguas para que las nuevas no queden huérfanas.
- Sin *issues*. La PR #11 (causa falsa, páginas por edad) estaba pendiente; Miguel aprobó las dos y se publicó primero la #11. Esta parte de
  `main`, así que no enlaza todavía a «Causa falsa» ni a las páginas `/para/`.

**KPIs antes → después**
- Fichas 19 → 21 (contando la PR #11) · falacias 7 → 8 · sesgos 1 → 2 · públicos 5/5 ✅ · páginas 34 → 37.
- Enlaces internos por ficha 4,5 → 4,7 ✅ · huérfanas 0 · enlaces rotos 0.
- INFLESZ: 9-12 80,6 · adolescentes 77,4 → 77,5 · adultos 76,5 → 76,7. Ninguna en alarma.
- Lighthouse: 100 en todo en portada, `/empieza/`, `/falacias/` y `/buscar/`; fichas 100/100/96/100 (el 96, solo en
  local, por el antispam).
- Páginas por visita: 1 ⚠️ (20 visitas, todas a la portada: sigue pareciendo tráfico de robots).

**Siguiente**: cuando se publique la PR #11, añadir «Pendiente resbaladiza» a una ruta de «Empieza aquí» y
enlazar «Causa falsa» con las fichas nuevas; apelación a la emoción; glosario.
## 2026-11-29 (noche, 3.ª) · Causa falsa, páginas por edad y tablas en móvil

**Hecho**
- **Nueva falacia: «Causa falsa»** (*post hoc* y *cum hoc*; 9-12, adolescentes, adultos): boli de la suerte,
  leche con miel y resfriado, helados y rescates (el calor como tercera causa), zapatillas de un anuncio y
  clases de refuerzo («¿podría ser al revés?»). Caja: ir antes es necesario pero no basta; los científicos
  comparan con grupos al azar; y no usar «correlación no es causa» para no creer nada. Rigor: VISTO BUENO
  (cuatro manuales comprobados; corrigió «el resfriado se pasa en unos días» → «una semana o dos», suavizó
  «ejemplo clásico» y ajustó lo de Hans a su ficha). Lector escéptico: el reto ya no invita a probar «con y sin»
  una medicina, la leche con miel no queda como inútil y el anuncio explica que las marcas pagan a quien ya
  gana. Pedagógico: apta. Enlazada desde la caja del cuento del gallo Ramón.
- **Páginas por edad** (`/para/peques/`, `/para/9-12/`, `/para/adolescentes/`, `/para/adultos/`,
  `/para/docentes/`): todas las fichas de cada público, agrupadas por sección. Se llega desde la línea «Para:»
  de cada ficha (ahora con enlaces) y desde «Ver todas las fichas de este grupo →» en cada ruta de «Empieza
  aquí». En el mapa del sitio. No se ha tocado el menú.
- **Tablas en móvil**: bordes y, en pantallas estrechas, desplazamiento lateral en vez de columnas aplastadas
  (la tabla de la guía didáctica). Lighthouse mide ahora también `/para/9-12/` y `/falacias/causa-falsa/`.
- Sin *issues* ni PR abiertas. sinefallaciis.com responde (200) con la versión de la PR #10.

**KPIs antes → después**
- Fichas 18 → 19 · falacias 6 → 7 · públicos cubiertos 5/5 ✅ · páginas generadas 28 → 34.
- Enlaces internos por ficha 4,4 → 4,5 ✅ · huérfanas 0 · enlaces rotos 0.
- INFLESZ: 9-12 80,6 → 81,3 · adolescentes 77,4 → 78,2 · adultos 76,5 → 77,3. Ninguna en alarma.
- Lighthouse: `/para/9-12/` 100 en todo; causa falsa 100/100/96/100 (el 96, solo en local, por el antispam).
- Páginas por visita: 1 ⚠️ (20 visitas, todas a la portada: sigue pareciendo tráfico de robots).

**Siguiente**: pendiente resbaladiza o apelación a la emoción; segunda tanda de «Detectives» con autoridad,
mayoría y causa falsa; glosario.

## 2026-11-29 (noche, 2.ª) · Apelación a la mayoría, guía didáctica de los cuentos y RSS

**Hecho**
- **Nueva falacia: «Apelación a la mayoría»** (*ad populum*; 9-12, adolescentes, adultos): examen tipo test,
  «el colchón más vendido», cinco millones de «me gusta», «todos mis amigos se acuestan a las doce», y el
  experimento de Asch (1951) contado sin cifras. Caja: lo que hace mucha gente a veces sí es una pista (reseñas,
  convenciones), el acuerdo de expertos no es una votación y rechazar algo por popular también es un error.
  Rigor: VISTO BUENO (Walton 1999 y 2008, Asch 1951 y 1956 comprobados; corrigió «los mismos participantes, solos»,
  que no era exacto, y cambió «falacia del carro ganador», sin uso documentado, por «subirse al carro»).
  Lector escéptico: cambió un ejemplo de la caja que no era una costumbre de todos y una contradicción.
  Pedagógico: apta. Enlazada desde «Apelación a la autoridad» y desde la caja del cuento de la rana Rita.
- **Guía didáctica: cinco cuentos para pensar** (`/recursos/guia-didactica-cuentos/`, familias y docentes):
  tabla resumen y, por cuento, antes/durante/después de leer, actividad y adaptación a 4-5 y 7-8 años.
  Rigor: VISTO BUENO (Piaget y Szeminska 1941 incluye los trasvases de líquido; fidelidad con los cinco cuentos
  comprobada; cuatro precisiones). Lector escéptico, con cambios de seguridad y convivencia: huellas de papel
  pegadas con cinta, sin comida en la encuesta (alergias y no señalar a nadie), agua lejos de enchufes, nadie
  queda en evidencia por fallar, el «teléfono escacharrado» no busca culpables, y una pregunta previa que
  soltaba la moraleja. Pedagógico: apta. Primera parada de la ruta «Familias y docentes».
- **Fuente RSS** (`/rss.xml`, sin servicios externos): las últimas 30 fichas, para seguir la web con cualquier
  lector de noticias. Aviso en la cabecera de todas las páginas (lo detectan los navegadores y lectores) y enlace en el pie.
- «Empieza aquí»: la ruta de adolescentes cambia «Hombre de paja» (sigue en la de adultos) por «Apelación a la
  mayoría»; la de docentes empieza por la guía.
- Sin *issues*. PR #9 (cambio del manual) sigue abierta, sin tocar; esta revisión ya sigue su ritmo propuesto.

**KPIs antes → después**
- Fichas 16 → 18 · falacias 5 → 6 · recursos 2 → 3 · públicos cubiertos 5/5 ✅.
- Enlaces internos por ficha 3,6 → 4,4 ✅ · huérfanas 0 · enlaces rotos 0.
- INFLESZ: 9-12 80,7 → 80,6 · adolescentes 77,1 → 77,4 · adultos 76,2 → 76,5 · educadores 91,6 → 91,0. Ninguna en alarma.
- Lighthouse: 100 en todo en portada, `/empieza/` y `/falacias/`; fichas 96 en buenas prácticas solo en local (Turnstile).
- Páginas por visita: 1 ⚠️ (sigue pareciendo tráfico de robots).

**Siguiente**: causa falsa (*post hoc*) para mayores, que enlaza con el cuento del gallo Ramón; glosario.
## 2026-11-29 (noche) · Más ritmo por revisión (decisión de Miguel)

**Hecho**
- Miguel aprobó y publicó la PR #8 («Empieza aquí» y «Apelación a la autoridad»); la web responde con los cambios.
- Miguel notó que cada revisión avanzaba poco. Acordado: meta mínima por revisión (una ficha completa + una mejora
  de la web + un arreglo pequeño), fichas y revisores **en paralelo**, y revisiones según el riesgo (las cuatro en
  contenido con datos o para menores; solo QA, y pedagógica si lo leen menores, en cambios técnicos). Cambiado en
  `CLAUDE.md`.

**Siguiente**: aplicar el nuevo ritmo: guía didáctica de los cuentos + una falacia nueva en paralelo.

## 2026-11-29 (domingo, cierre) · «Empieza aquí» y apelación a la autoridad

**Hecho**
- **Página «Empieza aquí»** (`/empieza/`) con cinco rutas de lectura por edad (peques, 9-12, adolescentes,
  adultos, familias y docentes), de 4-5 paradas cada una y un consejo por ruta. El botón principal de la portada
  pasa de «Empieza por las falacias» a «Empieza aquí: elige tu edad», y el pie de todas las páginas la enlaza.
  Si una ficha de una ruta desaparece, la compilación avisa (no se publican enlaces rotos). No se ha tocado el menú.
  Revisor pedagógico: ordenó la ruta 9-12 de fácil a difícil (los acertijos, al final) y ajustó dos descripciones.
- **Nueva falacia: «Apelación a la autoridad»** (9-12, adolescentes, adultos): futbolista y colchón, *influencer*
  y champú, primo médico y móviles, «nueve de cada diez expertos» y la profe de mates con los perros. Caja: fiarse
  de expertos de verdad es sensato; rechazarlos a todos, también es un error. Revisor de rigor: VISTO BUENO (tres
  libros de Walton comprobados; corrigió la traducción de *verecundia* y la frase sobre Hans para que coincida con
  su ficha; verificó que los perros distinguen colores). Lector escéptico: cambió dos ejemplos que no ilustraban
  bien la falacia (un médico sí sabe algo de cerebro; el doblaje es cuestión de gustos) y una pregunta del reto
  que un niño no podía responder. Revisor pedagógico: palabras más sencillas. Enlazada desde «Ad hominem».
- Lighthouse mide ahora también `/empieza/`. Sin *issues* ni PR abiertas. sinefallaciis.com responde (200).

**KPIs antes → después**
- Fichas 15 → 16 · falacias 4 → 5 · públicos cubiertos 5/5 ✅.
- Enlaces internos por ficha 3,3 → 3,6 ✅ · huérfanas 0 · enlaces rotos 0.
- Legibilidad INFLESZ: 9-12 80,4 → 80,7 · adolescentes 76,4 → 77,1 · adultos 75,4 → 76,2. Ninguna en alarma.
- Lighthouse: 100 en todo en portada, `/empieza/` y `/falacias/` (las fichas, 96 en buenas prácticas solo en
  local por el antispam de Cloudflare, como ayer).
- Páginas por visita: 1 ⚠️ (los datos aún parecen de robots; habrá que ver si la nueva portada lo mueve).

**Resumen de la semana (23-29 nov)**: de 9 a 16 fichas; 5/5 públicos cubiertos; 3,6 enlaces internos por ficha
y cero huérfanas; legibilidad medida ya con INFLESZ; formulario de comentarios activo; bloque «Sigue pensando» y
página «Empieza aquí» para que la gente pase de la portada a leer. Punto débil: no hay visitas reales que medir.

**Siguiente** (prioridades de la semana): 1) guía didáctica de los cinco cuentos para docentes; 2) más falacias
habituales (causa falsa, pendiente resbaladiza, *ad populum* para mayores); 3) compartir la web para tener visitas
reales y que el KPI de audiencia sirva.

## 2026-11-29 (última) · 5.º cuento para peques y bloque «Sigue pensando»

**Hecho**
- Nuevo cuento para peques: «La morsa que nunca vino» (rumores: el mensaje cambia de boca en boca; la salida es
  ir a quien lo dijo primero). La gaviota Greta trae «tarta de moras»; Quique, con arena en los oídos, oye
  «morsas», y cada uno añade un poquito hasta «una morsa gigante que baila con sombrero». Redactor + revisor de
  rigor (VISTO BUENO; fuentes Bartlett 1932 y Allport y Postman 1947 comprobadas; precisó que en Bartlett cada
  persona *recordaba y reescribía* la historia) + lector escéptico (cambió el eco final del «agua helada», que
  podía enseñar a comprobar un aviso de peligro metiéndose en el mar, por uno con el último trozo de tarta;
  quitó contradicciones y «zarzas») + revisor pedagógico (coherencia del final, preguntas y caja; resumen sin «cala»).
  Título cambiado de «La morsa que nadie invitó» (gramaticalmente flojo) a «La morsa que nunca vino».
- Enlazado desde «Tres preguntas antes de compartir» (pregunta 1, «un amigo de un amigo no es una fuente»).
- **Bloque «Sigue pensando»** al pie de cada ficha: tres fichas relacionadas, elegidas solas por etiquetas,
  público y sección, dando preferencia a las que la ficha aún no enlaza. No se imprime. Busca subir las páginas
  por visita.
- Sin *issues* ni PR abiertas. sinefallaciis.com responde (200) y ya muestra el formulario de comentarios.

**KPIs antes → después**
- Fichas 14 → 15 · peques 4 → 5 ✅ · **públicos cubiertos 4/5 → 5/5 ✅** (North Star completo).
- Enlaces internos por ficha 3,2 → 3,3 (sin contar el bloque nuevo) · huérfanas 0 · enlaces rotos 0.
- Legibilidad INFLESZ: peques 94,3 (cuento nuevo dentro), ninguna ficha en alarma.
- Lighthouse: 100 en rendimiento, accesibilidad y SEO. «Buenas prácticas» baja a 96 en las fichas solo en la
  medición local: el entorno de prueba no puede cargar el antispam de Cloudflare (Turnstile) y lo apunta como
  error de consola. En la web real no ocurre.

**Mejora del sistema (para Miguel)**: las visitas de Cloudflare son 10 al día exactas, todas desde EE. UU., en
ordenador, directas y solo a la portada. Parece tráfico automático (comprobaciones de robots), no lectores. Hasta
tener visitas reales, ese KPI no sirve para decidir. Propuesta: mirarlo con desconfianza y revisarlo cuando se
comparta la web.

**Siguiente**: página «Empieza aquí» con rutas por edad; guía didáctica de los cinco cuentos para docentes;
más falacias (apelación a la autoridad, *ad populum* para mayores).

## 2026-11-29 (noche) · Decisiones de Miguel: publicado, nueva legibilidad y formulario de comentarios

**Hecho**
- Miguel aprobó la PR #3 y se publicó (cuento de la rana Rita).
- **Legibilidad**: Miguel pidió que el KPI tenga sentido o se quite. Se cambia la fórmula antigua (castigaba las
  frases cortas) por **INFLESZ** (Szigriszt-Pazos, escala validada por Barrio-Cantalejo et al., 2008), que premia
  frases y palabras cortas. Además deja de ser una meta: es solo una **alarma** por ficha (peques 80 · 9-12 70 ·
  adolescentes 65 · adultos 55) y nunca se cambian palabras solo por la nota. El script cuenta ahora títulos y
  puntos de lista como frases separadas. Las cifras anteriores del histórico no son comparables.
- **Comentarios (opción C, *issue* #2)**: formulario propio al pie de cada ficha que crea una *issue* «[Lector]»
  sin cuenta, sin datos personales, con Turnstile contra el *spam* y borrado automático de correos y teléfonos.
  Está programado y probado (lógica con pruebas simuladas, aspecto en móvil), pero **apagado**: la web sigue
  mostrando el enlace a GitHub hasta que Miguel siga `docs/ACTIVAR-COMENTARIOS.md` y pase la clave pública.
- CLAUDE.md: las *issues* «[Lector]» son texto de lectores; si traen datos personales o algo inapropiado, se cierran.

**KPIs**
- Legibilidad INFLESZ (nueva): peques 95,8 · 9-12 79,9 · adolescentes 76,1 · adultos 75,2. Ninguna ficha en alarma.
- Lighthouse: 95-100 en rendimiento y 100 en lo demás (las variaciones de rendimiento son ruido de medición).
- Resto sin cambios: 14 fichas, 4/5 públicos, 0 enlaces rotos, 0 huérfanas.

**Siguiente**: cuando Miguel active los comentarios, poner la clave pública y probar en la vista previa; después,
5.º cuento para peques y «Fichas relacionadas».

## 2026-11-29 (tarde) · Cuento de la mayoría, Olga al objetivo y propuesta de comentarios

**Hecho**
- Nuevo cuento para peques: «Los dos tarros de la rana Rita» (apelación a la mayoría, *ad populum*): toda la clase
  grita que el tarro alto tiene más nueces; Rita propone contarlas (12 frente a 20). Luego, con la piña y la pluma,
  la mayoría acierta, pero lo comprueban igual. Redactor + revisor de rigor (VISTO BUENO; fuentes Piaget y
  Raghubir y Krishna 1999; desaconsejó citar a Wansink por sus retractaciones) + revisor pedagógico + lector
  escéptico (hizo visible el contagio: «Yo he mirado a Dani»; la prueba piña/pluma ahora compara de verdad; la
  escena de la abuela recupera a la mayoría con los primos; caja en tres párrafos con nota sobre los 4-5 años).
- Enlazado desde «La encuesta del brócoli» (cero huérfanas).
- «Olga»: palabras más sencillas (olió, rojo, pronto…) en el cuento y la caja: legibilidad 83,9 → ≥85 ✅.
- *Issue* #2 (petición de Miguel): propuesta de tres formas de dejar comentarios sin cuenta de GitHub en
  `docs/PROPUESTA-COMENTARIOS.md`. Recomendada: formulario propio que crea una *issue* (la revisión diaria la lee).
  No se implanta nada sin su decisión.
- sinefallaciis.com responde (200) y sirve ya el cuento del brócoli. Lighthouse 99-100 en las 8 páginas.

**KPIs antes → después**
- Fichas 13 → 14 · peques 3 → 4 · docentes 4 → 5 ✅ · públicos cubiertos 3/5 → 4/5 ✅ (falta peques: 1 cuento).
- Legibilidad peques 85,6 → 87,1 · ninguna ficha bajo objetivo ✅ · enlaces por ficha 3,0 → 3,2 · huérfanas 0.
- Audiencia: 20 visitas en 30 días (antes 10), todas a la portada y directas; 1 página por visita ⚠️.

**Resumen de la semana (23-29 nov)**: la web pasó de 9 a 14 fichas, de 0 a 3,2 enlaces internos por ficha, y de
2/5 a 4/5 públicos cubiertos. Se añadieron el lector escéptico y la aprobación de Miguel antes de publicar.
Lighthouse estable en 97-100. Punto débil: la gente entra en la portada y no sigue leyendo.

**Siguiente**: 5.º cuento para peques (el rumor que crece) → 5/5 públicos; bloque «Fichas relacionadas» y página
«Empieza aquí» para subir las páginas por visita; formulario de comentarios si Miguel elige la opción C.

## 2026-11-29 · Generalización apresurada para mayores y peques, y mapa del sitio

**Hecho**
- Nueva falacia: «Generalización apresurada» (9-12, adolescentes y adultos), con ejemplos de videojuegos, cole,
  reseñas, trabajo y redes, y un reto final. Revisor de rigor: VISTO BUENO; quitó el nombre latino *secundum quid*
  (se asocia sobre todo a la falacia del accidente), añadió «accidente inverso» y una segunda fuente verificada
  (Fallacy Files). Comprobó que Walton (2008) trata la falacia en su capítulo 8.
- Nuevo cuento para peques: «La encuesta del brócoli» (el erizo Bruno pregunta solo a dos amigos que comen pastel).
  Revisor pedagógico: frase de Bruno más rítmica, cuentas de las cestas cuadradas, sin palabras difíciles.
- Las dos fichas se enlazan entre sí, con Ramón, Olga, Detectives y el sesgo de confirmación (que ahora enlaza a la
  falacia nueva).
- SEO: mapa del sitio automático (`/sitemap.xml`, se actualiza solo con cada ficha) y `robots.txt`.
- Sin *issues* abiertas. sinefallaciis.com responde (200).

**KPIs antes → después**
- Fichas 11 → 13 · peques 2 → 3 · 9-12: 4 → 5 ✅ · públicos cubiertos 2/5 → 3/5 ✅ (faltan peques y docentes).
- Enlaces internos por ficha 2,9 → 3,0 ✅ · huérfanas 0 · enlaces rotos 0.
- Legibilidad: peques 85,6 (cuento nuevo 85,6) · 9-12: 78,6 → 80,3. Siguen bajo objetivo «Olga» (83,8) y
  «Falso dilema» (74,9).
- Lighthouse (antes de los cambios): 97-100 en las 8 páginas medidas.
- Audiencia: los datos de Cloudflare siguen siendo los del 27-11 (10 visitas, 1 página por visita).

**Mejora del sistema (propuesta para Miguel)**: el revisor pedagógico detectó que la fórmula de legibilidad usa la
versión original de Fernández-Huerta, que resta «frases por cada 100 palabras»: así, **cuantas más frases cortas,
peor nota**, justo lo contrario de lo que pide la guía de estilo. La versión corregida usa «palabras por frase».
Cambiarla movería todas las notas y quizá los objetivos, así que no la toco sin tu visto bueno.

**Siguiente**: completar peques (2 cuentos más: el rumor que crece, *ad populum*) y docentes (guía didáctica de los
cuentos), y subir «Falso dilema» y «Olga» al objetivo.

## 2026-11-28 (noche) · Acertijos para 9-12 y Lighthouse por sección

**Hecho**
- Nuevo recurso para 9-12 años: «Detectives de falacias», seis acertijos cotidianos con solución oculta y nota
  para docentes. Revisor pedagógico (lupa con 4 preguntas, caso del hombre de paja sin mezcla con pendiente
  resbaladiza, humor sin dejar a nadie de lado) y revisor de rigor (VISTO BUENO; matizó la definición de sesgo).
- Enlazado desde las tres falacias y desde el cuento del gallo Ramón (cero huérfanas).
- Mejora del sistema: `npm run lighthouse` mide ahora una ficha de cada sección (8 páginas en vez de 5).
- Sin *issues* abiertas. sinefallaciis.com responde (200) y ya sirve el cuento de Ramón.

**KPIs antes → después**
- Fichas 10 → 11 · 9-12: 3 → 4 · docentes 2 → 3 · públicos cubiertos 2/5 → 2/5.
- Enlaces internos por ficha 2,2 → 2,9 ✅ · huérfanas 0 · enlaces rotos 0.
- Legibilidad 9-12: 77,8 → 79 ✅. Lighthouse: 99-100 en las 8 páginas (la nueva pasó de 98 a 100 tras corregir
  el orden de títulos).

**Siguiente**: una ficha más para 9-12 (llega a 5/5 de ese público) y la guía para docentes de los cuentos.

## 2026-11-28 (tarde) · Primera revisión diaria: enlaces, actividades y un cuento nuevo

**Hecho**
- Nuevo cuento para peques: «El gallo Ramón y el sol dormilón» (correlación no es causa / *post hoc*). Revisado por
  revisor pedagógico y de rigor/originalidad (cambios aplicados: coherencia lógica con la cerda Fina, la bufanda
  ahora la acepta Ramón, traducción de *post hoc*).
- Todas las fichas enlazan ya a 2-3 fichas relacionadas (antes ninguna). Revisor de rigor: matizó Hans (efecto
  Hans el Listo, no solo sesgo de confirmación), el dato del bate y la pelota (universitarios) y la relación
  entre falacias.
- Actividad final en los dos libros (tres preguntas del «kit» de Sagan; reto del bate y la pelota, con fuente
  Frederick 2005) y en «Tres preguntas antes de compartir» (actividad para casa o clase, no se imprime).
- Accesibilidad: orden de títulos corregido en listados y cuentos; espacio que faltaba antes de «Cuéntanoslo».
- Sin *issues* abiertas. La web no se pudo comprobar desde el entorno de trabajo (acceso de red bloqueado a
  sinefallaciis.com); los datos de Cloudflare muestran visitas el 27-11, así que responde.

**KPIs antes → después**
- Fichas 9 → 10 · peques 1 → 2 · públicos cubiertos 2/5 → 2/5.
- Actividad 67% → 100% ✅ · enlaces internos por ficha 0 → 2,2 ✅ · huérfanas 9 → 0 ✅.
- Legibilidad: peques 83,5 → 85,8 ✅; solo «Olga» queda por debajo (83,8). Falso dilema y Hans ya cumplen.
- Lighthouse accesibilidad: 98 → 100 en todas las páginas medidas.
- Audiencia: 10 visitas (30 d), 1 página por visita: los enlaces internos deberían subirla.

**Mejora del sistema (propuesta)**: `npm run lighthouse` solo mide las 3 primeras fichas por orden alfabético;
convendría medir una de cada sección. Ajuste menor pendiente.

**Siguiente**: contenido para 9-12 (acertijos «¿qué falacia es?») y una ficha para docentes (guía de los cuentos).

## 2026-11-28 · Puesta en marcha del sistema de mejora continua

**Hecho**
- Nuevo cuento «El misterio del bocadillo de la osa Olga» (sustituye a «El zorro que vio un dragón», que Miguel
  no veía convincente).
- Campo `publico` (edades) y `fuentes` en todas las fichas; se muestran en cada página.
- Enlace «Cuéntanoslo» en cada ficha para reportar errores o sugerencias (GitHub Issues).
- Estrategia (`docs/ESTRATEGIA.md`), KPIs (`docs/KPIS.md`), backlog (`docs/BACKLOG.md`) y reglas de trabajo (`CLAUDE.md`).
- Scripts de medición: `npm run kpis` y `npm run lighthouse`.
- Revisión diaria automática programada.

**KPIs de partida**
- 9 fichas · públicos cubiertos 2/5 · fuentes 100% · actividad 67% · enlaces internos 0 · huérfanas 9.
- Lighthouse: 100 / 98-100 / 100 / 100.

**Siguiente**: enlazar fichas entre sí y crear contenido para peques y para 9-12.
