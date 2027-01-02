# Backlog de mejoras

Lista priorizada. Cada día se toma lo de arriba que más mueva los KPIs. Al terminar algo, se borra de aquí y
se apunta en `docs/DIARIO.md`. Se pueden añadir ideas nuevas en cualquier momento.

Prioridad: **P1** = mueve un KPI en rojo · **P2** = mejora clara · **P3** = idea para más adelante.
Las marcadas con 🔒 necesitan aprobación de Miguel (se hacen en una rama con *pull request*).

## P1
- **Legalidad** (31-12; ver `CLAUDE.md`): primera revisión mensual, domingo 3 de enero de 2027. Comprobar en la web publicada, con un navegador, qué cookies hay. Tras publicar, Miguel puede borrar en GitHub la clave `comentarios-sinefallaciis` y en Cloudflare el filtro Turnstile: ya no se usan.
- **Nombre del responsable** en /privacidad/ (`src/data/contacto.ts`): preguntar a un profesional si basta el nombre de pila con un correo. Nunca poner los apellidos sin que Miguel lo diga.
- **Volver a un formulario anónimo** solo si faltan comentarios, y con los mensajes en privado (nunca en GitHub público).
- **Formatos que enganchen (O1, 13-12; uno al mes como mínimo, elegir por impacto):**
  - **«¿Te la cuelan?»** hecho el 20-12 (tanda 1, 9 publicaciones), **tanda 2 y tanda 3 el 22-12** (/practica/te-la-cuelan/tanda-3/,
    6: falsa equivalencia, pendiente resbaladiza, apelación a la mayoría, coste hundido, disponibilidad y una sin
    trampa). Siguiente: medir si se visita antes de una tanda 4 (ideas sin publicación: tu quoque, pregunta compleja,
    carga de la prueba, sesgo retrospectivo, Dunning-Kruger). Para abrir una tanda: campo `tanda`, `TANDAS_TE_LA_CUELAN`
    y `temasTanda`/pistas de «Dale la vuelta» en TeLaCuelan.astro + página en `src/pages/practica/te-la-cuelan/`
    (el mapa del sitio la incluye solo). Las publicaciones nuevas, AL FINAL.
    Investigación sobre juegos de «vacunación» contra bulos (*Bad News*, Roozenbeek y van der Linden, 2019):
    revisar con rigor antes de citarla.
  - **Juegos** hechos el 20-12 (/juegos/: «La Bruma» en 3D y «El Trilero»; enlazados desde /para/ el 22-12; /para/adultos/ en 9,6 de 10 pantallas). Siguiente: medir visitas; «Juegos» en el
    menú y en la portada propuesto el 23-12 a petición de Miguel; ideas para mejorarlos (ver la petición de Miguel, abajo): barrios con jefes que encadenan falacias, modo peques, sonido, temporadas del Trilero.
    Si cambia el nombre o la definición de una ficha, revisar las constantes FAL y CL de `public/juegos/la-bruma/juego.html`.
  - **Carnet de detective**: insignias al completar las tandas de práctica de cada idea (guardadas solo en el
    dispositivo) y un diploma imprimible para peques o para clase.
  - **Libro-juego** hecho el 22-12 (/recursos/elige-tu-camino-el-poto-mustio/, 9-12, sesgo de confirmación; un paso
    cada vez con CSS, clase `libro-juego` y secciones `paso-N`). El de adolescentes se hizo como videojuego el 23-12 («Ya que estamos…»). Los pasos van con títulos `## N` (el índice «En esta ficha» los ignora).
  - **Sala de escape** hecha el 23-12 (/recursos/sala-de-escape-el-armario-de-la-musica/, 9-12 y clase). Para otra: escribir
    en la ficha `<form class="candado" data-candado="1234" hidden>` y `<details class="armario">`; `Candado.astro` se carga
    solo. Siguiente: si se usa, una para adolescentes (capturas y mensajes) y abrir el DOI de Wason (1968) para confirmarlo.
  - **«Porquesí», el juego grande** (Miguel, 29-12; `public/juegos/porquesi/`, leer su `LEEME.md`): PRIORIDAD, algo en cada revisión. Hoy: 8 zonas, 16 falacias, 6 sesgos, 166 argumentos, 4 casos de sacos, 3 mensajes que se comprueban, 7 jefes, 3 finales. «Molino de las Razones», hecho el 1-1 (opcional, al este del bosque; suelto en `juego.html?ir=molino`): elegir razones y no concluir de más. «Puerto de los Números», hecho el 30-12 (opcional, al este del mercado; suelto en `juego.html?ir=puerto`). «Tu barrio», con los casos de hoy, hecho el 30-12 (se juega suelto en `juego.html?ir=barrio`).
    **Lo primero (Miguel, 1-1: se hace repetitivo): variedad antes que cantidad.** Hecho el 1-1: duelos más cortos y rondas distintas (`rondas.js`). Doña Ganga y el gallo, con su propia forma de jugar, hechos el 1-1 (`jefes.js`; sueltos en `?ir=ganga` y `?ir=gallo`). Siguiente, si gustan: don Porfirio (p. ej. averiguar de verdad qué le preocupa y buscar un acuerdo), luego don Redondo, el Bachiller y el Sinfín; «Tu barrio» sigue siendo duelos y más `FRASES` y `ARREGLA` (hoy 3 y 1 por falacia). Sin reyes ni instituciones.
    Siguiente, por orden: (1) «Comprobar mensajes» (Chema, hecho el 1-1, `comprobar.js`): si gusta, más mensajes en `GRUPO` (un consejo de salud, una venta de segunda mano, una captura recortada), una página propia en /juegos/, una versión en papel para clase (tarjetas de comprobaciones, tres por grupo) y «Tu barrio» en /practica/ y en la ruta de adolescentes; (2) si gusta el puerto: falso término medio con dos capitanes que regatean, porcentajes («un 50 % más» ¿de cuánto?) y una actividad de clase con gráficas que no empiezan en cero;
    si gusta el molino: más casos de sacos (con datos de hoy: una noticia, una compra, una norma de clase), una versión en papel para preparar un debate, y enlazarlo desde la ficha «Falacia de la falacia»;
    (3) que «¿Comparado con qué?» traiga un dato también fuera del puerto (campo `c`); (4) más argumentos por falacia (hoy 5), con la buena y las malas de largo parecido; (5) decisiones que pesen antes del final; (6) misiones secundarias y un duelo de repaso al día;
    (7) lector de pantalla: anunciar las barras. Si gusta: el primero de «Para jugar» en la portada (sustituyendo) y una ficha para clase, una zona por sesión.
  - El juego del periódico («Se dice, se comenta»): **descartado por Miguel el 29-12** («muy genérico y básico, y no enseña nada de falacias»). No volver a proponerlo.
  - **Mejorar los videojuegos y hacerlos más atractivos** (petición de Miguel, 23-12): PRIORIDAD. La Bruma: niveles, sonido, racha,
    repaso y cuatro frases por falacia hechos el 23-12; cuatro barrios hechos el 24-12 (función `obra` y `BARRIOS` de `juego.html`); probar en un móvil de verdad. **El Trilero**: urraca, cubiletes que se mueven,
    sonido y «La revancha» hechos el 23-12 (4.ª revisión). Siguiente: más tratos (constante `T` de `juego.html`, hoy 11 con trampa y 6
    limpios; faltan verdad ilusoria, efecto halo, equívoco…). Todo trato lleva dos opciones «Hay trampa:» y una «Juega limpio:».
    La Bruma, aspecto: luz, suelo mojado, casas, árboles, vecinos y bruma hechos el 2-1-2027 (`luz.js` y `juego.html`). Siguiente, si va fluido: agua de la fuente, sonido de ambiente y resplandor suave.
    Si se añade una falacia a La Bruma, revisar `PARECIDAS` (parejas que no pueden salir juntas como opciones).
  - **Historias con opciones, en formato videojuego** (Miguel, 23-12): hechas el 23-12 /juegos/el-poto-mustio/ (9-12) y /juegos/ya-que-estamos/
    (adolescentes, coste hundido; fines de semana en `MUNDOS`, textos en `CHAT`, `MIRAR` y `FINALES`). Si gustan, la siguiente para peques o sobre
    disponibilidad. Si cambia un dato del libro-juego, cambiarlo también en el videojuego.
  - **«El poto mustio», con «¿Cuánto te convence ahora lo del frío?»** tras cada pista (28-12; `pregunta`, `comenta` y `balance` en `juego.html`).
  - **«El caso de los calcetines»** (29-12; pareja del poto: aquí la primera idea es buena, pero hay que comprobarla). La lógica está en `espV`, `espT` y `separa` de `juego.html`; los finales, en `FINALES`.
    Si gusta: ponerlo en «Para jugar» de la portada (sustituyendo) o en la ruta de 9-12, y una versión para clase en papel (dos sospechosos, una tabla y «¿qué esperas ver con cada uno?»).
  - **«El juicio del dragón»** (27-12; `public/juegos/el-juicio-del-dragon/`): textos en `caso.js` y `caso2.js` (el segundo, «Las lenguas azules», 27-12), sala y personajes en `escena.js`, motor en `juego.html`, música en `scripts/sonidos-juegos/juicio.py`.
    Un caso nuevo es otro archivo que se añade a `CASOS`; con `cuaderno:true` se puede enseñar un hecho (`choca`), y con `partes` un testigo hace varias trampas. Si gusta: un tercer caso con ideas sin usar (falsa equivalencia, coste hundido, equívoco,
    sesgo del superviviente), mejor con un acusado distinto, y casos cortos de un solo testigo para clase.
  - **Juegos nuevos: el razonamiento es la forma de jugar** (Miguel, 27-12). Ni reflejos ni botones por pulsar. «A la caza del bulo» (persecución en 3D): **descartado por Miguel el 27-12** (PR #98). No volver a proponerlo.
  - Clase preparada «Puntería a ciegas» y página de docentes rehecha: **descartadas por Miguel el 27-12** (PR #97). No volver a proponerlas.
  - «Al otro lado de la mesa» (en El Trilero, montar tú los trucos para vender paraguas): **descartado por Miguel el 31-12** (PR #115): no quiere juegos que inciten o enseñen a manipular. No volver a proponerlo, tampoco en papel.
  - «El último trozo de tarta» (juegos de sobremesa): **descartado por Miguel el 23-12**. No volver a proponerlo.
  - **Bloque «Para jugar» en la portada** (23-12, con dibujos desde el 24-12; portada en 8,7 de 10 pantallas; /juegos/ en 8,9 desde el 29-12: caben ~2 más): cambiar sus seis enlaces de vez en cuando
    (constante `paraJugar` en `src/pages/index.astro`) y, cuando haya visitas, ver cuáles se abren.
- **Ideas clave sin puerta de entrada** (O1-KR2; lista en `data/ideas-clave.json`, hecha el 18-12, y aviso en
  `npm run kpis`): **32/32 desde el 21-12** (peques completo con «El canguro Simón y los pañuelos de colores»).
  Revisar la lista cada mes (¿faltan ideas importantes para alguna edad?).
- **Darse a conocer** (O2-KR3): 5 cargas reales en 30 días y 0 en 7. Plan sencillo propuesto el 24-12 en `docs/DIFUSION.md` (docentes conocidos, X
  y grupos de docentes, en enero). Depende de Miguel. 🔒 Search Console.
- «¿Cambias de idea?» (casos para votar en clase): **descartado por Miguel el 24-12**. No volver a proponerlo.
- **«Ya que estamos…»**: el corto propio, hecho el 25-12 (escenas en `GUION`, decorados en `DECO`). Si gusta: guardar el corto como vídeo o imagen para enseñarlo, y retos opcionales en cada escena
  («¿y si salta en el charco?»).
- **El misterio de las galletas**: voces grabadas hechas el 25-12 (439 frases, 6 MB). Si se cambia un texto, seguir `scripts/voces-cuentos/LEEME.md`.
- **Sonidos de los juegos**: grabados en todos desde el 25-12 (`public/juegos/sonidos/`, motor `sonido.js`; se preparan con `scripts/sonidos-juegos/sonidos.py`). Falta que Miguel los
  escuche: cambiar los que no convenzan. Un juego nuevo usa el mismo motor, nunca pitidos.
- No usar «lookbehind» (`(?<=`, `(?<!`) en el código que llega al navegador: los iPhone y iPad con iOS anterior a 16.4 no arrancan la página.
- **Pulir los juegos que ya hay antes de hacer otro** (Miguel, 24-12): jugar cada uno entero, en móvil y ordenador, y anotar qué aburre, qué no
  se entiende y qué queda feo. Mejorar uno a fondo cada vez. También cuenta que la web sea bonita:
  portada hecha el 24-12 (`EscenaPortada.astro`, `DibujoPublico.astro`); un dibujo por falacia y sesgo, hecho el 26-12 (`src/data/dibujos.ts`; si gustan: usarlos en /practica/; en las barajas y en las imágenes para compartir, hechos el 27-12). Historias y libros, hechos el 26-12 (4.ª revisión). Cuentos sin animar, hechos el 27-12. Los
  juegos, jugados enteros el 25-12 («El faro», el 26-12, con sus fallos corregidos; falta en un móvil de verdad). La urraca, redibujada el 25-12 (portada y El Trilero: si se retoca, en los dos sitios).
- **«Olvido de la tasa base»** hecha el 26-12 (15 de 16 pantallas; experimento en `src/components/Detector.astro`). Si gusta: el mismo tipo de experimento para tocar en otras fichas que se entienden mejor viéndolo
  («Sesgo del superviviente», hecho el 26-12 en `src/components/Podcast.astro`, 15,1 de 16 pantallas: no alargarla; siguiente, si acaso, la falacia del jugador, recortando antes porque está en 15,8; ojo, a Miguel no le gustan las piezas de lotería), una versión para 9-12 con el arco de la biblioteca, y valorarla en la ruta de adolescentes de «Empieza aquí» y en `data/ideas-clave.json`.
- **«Olvido de la regresión a la media»** hecha el 26-12 (13,3 de 16 pantallas; experimento en `src/components/Remedio.astro`). Si gusta: versión para 9-12 con la actividad de los dados, y valorarla en la ruta de adolescentes de «Empieza aquí» y en `data/ideas-clave.json`.
- «El bombo sin memoria» (juego sobre el azar y la lotería): **descartado por Miguel el 24-12**. No le gusta el tema para adolescentes y llegaba tarde (la
  lotería de Navidad ya había pasado). No volver a proponer nada de lotería. Las piezas ligadas a una fecha, proponerlas con semanas de antelación.
- **Páginas por visita = 1**: hechos «Sigue pensando» y «Empieza aquí». Siguiente paso: medir si suben cuando haya visitas reales; si no, probar un enlace «Empieza aquí» en el menú (🔒 cambio de menú).
- Más falacias habituales (hay 26; «Conclusión irrelevante» hecha el 15-12): afirmar el consecuente si se quiere aparte, pista falsa (*red herring*) aparte de la conclusión irrelevante. /falacias/ está en 9,0 de 10 pantallas con los dibujos (26-12): caben ~3 más; si hace falta sitio, dibujos más pequeños en el móvil. **La chuleta de falacias impresa ya tiene 26, su máximo en 1 hoja**: antes de la 27.ª, al imprimir quitar «También» o aceptar 2 hojas.
- **Cuentos animados** (Miguel, 24-12: los cuentos solo de texto no interesan ni a peques ni a padres; formato aprobado ese mismo día). Hechos: «La morsa que nunca
  vino», «El gallo Ramón», «Los dos tarros de la rana Rita», «La encuesta del brócoli» (25-12), «El canguro Simón» (26-12), «El bocadillo de la osa Olga» y «Las piedras del mapache Toni» (27-12), «El armadillo Rufo y la torre de bloques» (29-12; la torre, en `torre`, `MAL` y `BIEN`), «El koala Nico y los rotuladores» (30-12; el dragón, en `dragon`; la prueba, en `estante` y `soles`) y «El puercoespín Fermín y la ventana» (31-12; lo que imagina, en `VISTA`; la cadena, en `cadena`) y «El hipopótamo Hugo y el paso de cebra» (1-1; las nubes, en `VISTA` y `dice`; los coches, en `CAR`). En «Las piedras…», las cuentas de piedras están en `GRIS` y `BLANCA`.
  **Siguiente, si gustan: uno de los 7 que solo se leen** (p. ej. «La nutria Lupe» o «La marmota Bárbara»; las voces y la música se hacen en un rato, ver `scripts/voces-cuentos/LEEME.md`). Desde el 27-12 los animados no se repiten en las listas: /cuentos/ en 6,2 de 10 pantallas y /para/peques/ en 6,7 (29-12). Motor común en `public/cuentos-animados/motor.js` (al principio explica cómo se escribe un guion). Tarjetas
  de dos en dos en el móvil desde el 25-12 (`CuentoDestacado.astro`). Voces grabadas desde el 25-12 (`scripts/voces-cuentos/LEEME.md`), pendientes de que Miguel las escuche; si no convencen, grabarlas con personas. No escribir cuentos nuevos solo de texto.
- **«Falacia del francotirador»**, experimento hecho el 27-12 (`src/components/Diana.astro`, 14,4 de 16 pantallas). Si gusta: valorarla en las rutas de 9-12 y de adolescentes de «Empieza aquí», y en la guía de 9-12 (con pegatinas redondas en una cartulina y dianas pintadas después).
- **«Sesgo de confirmación»**, experimento hecho el 27-12 (`src/components/Maquina.astro`; 15,7 de 16 pantallas: no alargarla). Si gusta: más máquinas en `MAQUINAS` (el examen tiene que desmentir las ideas fáciles), una página propia en
  /juegos/ con diez o más, de menor a mayor dificultad, y una versión para clase (el docente hace de máquina).
- **«Generalización apresurada»**, experimento hecho el 27-12 (`src/components/Patio.astro`, 11,5 de 16 pantallas; el reparto del patio, en `crear`). Si gusta: versión para clase, sin pantalla (papelitos de dos colores en una caja), en la guía de 9-12.
  Abrir la fuente de Fallacy Files, que no se pudo leer.
- **«Causa falsa»**, experimento hecho el 28-12 (`src/components/Cables.astro`; 14,7 de 16 pantallas). Si gusta: más habitaciones (causa oculta que solo mueve dos de tres aparatos, o un aparato que falla a veces) y una versión para clase con
  tres alumnos que hacen de aparatos y una regla secreta.
- **«Efecto Barnum»**, experimento hecho el 28-12 (`src/components/Buho.astro`, «El búho adivino»; la ficha está en 15,7 de 16 pantallas: no alargarla). Si gusta: otra tanda de frases para arreglar al búho (`FRASES`) y una versión
  para clase en papel (el mismo retrato para todos, contando el truco al acabar). Leer el artículo de Carlson (1985), que solo se ha visto a través de otros autores.
- **«Experimentos»** (/juegos/experimentos/, 27-12): los ocho, reunidos y sin destripar la trampa. Uno nuevo: `src/data/experimentos.ts`, su componente en `[experimento].astro` y su dibujo en `PortadaJuego.astro`; reservar su hueco
  con `:empty` para que el texto no salte. Si gusta: enlazarlos en /para/9-12/ (está en 9,7 de 10: quitar algo antes).
- **«El caballo que sumaba»** (31-12; `src/components/Caballo.astro`, en la historia de Hans, 8,6 de 16 pantallas). Si gusta: investigar otras historias (James Lind: repartir a los marineros cambiando una sola cosa; los rayos N: quitar la pieza a escondidas).
- **«¿Aire o agua?»** (1-1; `src/components/FuenteSnow.astro`, en la historia de John Snow, 14,4 de 16 pantallas: no alargarla). Si gusta: una segunda parte con las dos compañías de agua (repartir casas y comparar por cada 10.000), una versión en papel para clase (una tarjeta por sitio) y el caso de la tarta de la fiesta, más corto, para practicar lo mismo con algo de hoy.
- **El faro de las trampas** (juego de Miguel, 24-12; /juegos/): textos en `T`, `C`, `DE`; enlaces a fichas en `FI` y `src/data/faro.ts`.

## P2
- **Letra al 200 % en el móvil**: hecho el 1-1 en todas las páginas (ninguna se sale). Falta mirar los juegos por dentro y valorar un KPI que avise si vuelve a pasar.
- **Glosario en 17,1 de 20 pantallas** (26-12, «Más en» dentro del desplegable): sitio para ~7 términos (ensayo controlado,
  grupo de comparación, encuadre…). /para/9-12/ en 9,8 de 10 y /para/adultos/ en 9,9: no añadir nada sin quitar algo. Fichas en 16,0 justas (verdad ilusoria): la medida
  varía ±0,3, vigilar que no salten.
- Mapa del sitio: las páginas sueltas se añaden a mano en `src/pages/sitemap.xml.ts`; el KPI «Páginas fuera del
  mapa del sitio» (22-12) avisa si falta alguna. Material educativo (`material` en `Base.astro`) para cada juego o
  ejercicio nuevo.
- Portadas de los juegos: un juego nuevo añade su dibujo en `src/components/PortadaJuego.astro` (si falta, la compilación falla y lo dice).
- **El misterio de las galletas** (24-12, /juegos/, 4-8 años): los textos están en `juego.html` (`COSAS`, `NADA`, `NADA2`). Si gusta:
  más sitios que mirar, un modo para mayores que pregunte «¿por qué no puede ser?», y versión en papel con tarjetas para
  clase. Probar la voz en un móvil de verdad.
- **El Trilero**: 25 tratos desde el 24-12 (16 con trampa y 9 limpios). Al añadir más, cambiar la cifra en `el-trilero.astro`.
- **Baraja de sesgos** hecha el 22-12 (12 cartas; faltan la tasa base, la regresión a la media y el punto ciego, que podría ser un «comodín»). Si gusta, valorar
  las dos barajas en la ruta de docentes de «Empieza aquí» y una hoja de reglas en una sola cara.
- Ficha «Efecto de encuadre» en 15,6 de 16 pantallas (22-12, tarjeta de tiros libres): no alargarla.
- Datos estructurados `LearningResource` en recursos (22-12): comprobarlos con Search Console cuando la haya (🔒).
- **Baraja de falacias** (15-12, 12 cartas): si gusta, segunda baraja con las otras falacias (reverso
  común para recortar y pegar hecho el 15-12; la hoja de reversos vale para cualquier baraja nueva); valorarla en la ruta de docentes de «Empieza aquí» (sustituyendo). Al
  imprimir salen 6 cartas por hoja en las dos primeras (la cabecera ocupa sitio en la 1.ª).
- Reto del día: retos de días anteriores (/reto/?dia=…) desde el 19-12: medir si alguien los abre (visitas a /reto/ con `?dia=`). Si se usan, valorar un «archivo» completo o que la portada diga «¿te perdiste el de ayer?».
- «El rumor del patio» (19-12, ~890 palabras, roza las 900): no alargarlo. Valorarlo en la ruta de 9-12 de «Empieza aquí» (sustituyendo) y en la guía didáctica de 9-12 (sesión sobre rumores). Si gusta, versión para peques (cuento) o una hoja imprimible del «mapa de flechas».
- Reto del día: botón «Compartir el reto de hoy» hecho el 15-12; ver si llegan visitas a /reto/ desde WhatsApp o redes.
- Hoja de los palitos (/recursos/hoja-de-los-palitos/, 16-12): enlazada desde /recursos/ y /para/docentes/ el 17-12. Si se usa, valorar hacer hojas parecidas para otros cuentos con actividad.
- **Reto del día** (/reto/, 14-12): 86 casos (30 propios + los 56 de /practica/) desde el 27-12; da la vuelta el 10-03-2027. El orden de los
  días está escrito a mano en `ORDEN` (`src/data/reto.ts`): un caso nuevo, aquí o en /practica/, se añade al final o en un día que no haya llegado
  (si se olvida, la compilación falla y lo dice). Ocho casos preguntan «¿Hay trampa?» y cuatro no la tienen. Del 31 de enero al 9 de marzo solo quedan casos
  de /practica/: si gusta, escribir otra tanda propia en enero e intercalarla. Para leerlos antes: `/reto/?revisar=AAAA-MM-DD` en la vista previa.
  Ideas: llevar «¿Hay trampa?» a /practica/, un reto del día para peques (con dibujo y para leer con un adulto) y medir si /reto/ trae visitas que vuelven. Si gusta, valorar un enlace en el menú (🔒).
  Si alguien deja la página abierta pasada la medianoche, el caso no cambia hasta recargar (aceptable).
- Más libros posibles: *El cisne negro* (Taleb), *Influencia* (Cialdini). Verificarlos con búsqueda web antes de proponerlos.
- Medir si se usa el botón «Imprimir» (no hay forma sin analítica de eventos; valorar con Miguel 🔒).
- «Sesgo de confirmación» (ampliado) en la futura guía didáctica de 9-12.
- Valorar «Tu quoque» en la ruta de adolescentes de «Empieza aquí» y «Petición de principio» en alguna.
- Buscador: hechos sinónimos y filtro por público (12-12); si se usa, ampliar la lista de sinónimos con lo que busque la gente. Saltos (CLS) a 0 desde el 12-12 (3.ª ronda). El índice `buscar.json` pesa 216 KB desde el 13-12 (palabras únicas; antes 437): si vuelve a crecer mucho, valorar quitar del índice las palabras muy comunes.
- Para docentes: material de clase sobre el sesgo del superviviente (actividad «¿quién no aparece en la foto?»).
- Guía didáctica de 9-12 (08-12, ocho sesiones): al publicar una historia nueva, añadir su apartado; valorar un apartado para las fichas de falacias más usadas en clase y otro para «Sesgo de confirmación», «Pregunta compleja» y «Carga de la prueba». Si algún docente lo pide, versión imprimible de las tarjetas A/B/C y de la plantilla de los aviones.
- Cuentos largos para 4 años: «La morsa que nunca vino» (~1.080 palabras) y «Los dos tarros» (~940) superan las 600 de la guía de estilo; valorar versión más corta o partir la lectura en dos.
- Añadir cada falacia nueva a la ruta que toque en `src/pages/empieza.astro` (las rutas se eligen a mano). Las rutas ya tienen 6 paradas: a partir de ahora, sustituir en vez de añadir.
- Guía didáctica de cuentos: al publicar cada cuento nuevo, añadir su sección (ya están los dieciocho).
- Cuento «El canguro Simón» (21-12, animado el 26-12; si se toca la historia, Rocío lleva verde las dos veces y cambia Simón): si gusta, hoja imprimible de la actividad «los dibujos sin pañuelo». La ficha «Sesgo de grupo» está en 15,7 de 16 pantallas: no alargarla.
- Imágenes para compartir (con dibujo desde el 27-12): al publicar una ficha o un juego, o al cambiar un título, un resumen o un dibujo, ejecutar `npm run og` (el KPI avisa si falta alguna, no si está anticuada). Sin imagen propia: /reto/, /empieza/, /glosario/ y las tandas de /practica/.
- Glosario: añadir términos nuevos (ensayo controlado, grupo de comparación) cuando tenga sitio (ver P1). «A ciegas» y «placebo», hechos el 06-12: vigilar que «a ciegas» en sentido figurado no active el recuadro.
- Más sesgos (hay 15; «Efecto de verdad ilusoria» hecho el 18-12): exceso de confianza, efecto de mera exposición (ojo: se parece a la verdad ilusoria; distinguir bien gustar de creer).
- «Efecto de verdad ilusoria» (18-12, 15,6 pantallas de 16): no alargarla. Valorarla en la ruta de adolescentes de «Empieza aquí» (cadenas, audios, bulos) y en la guía didáctica de 9-12 (el juego del «me suena»). Glosario posible: «fluidez». Cuento para peques posible (un rumor del patio que crece al repetirse, sin burla).
- «Punto ciego del sesgo» (17-12, 14,9 pantallas de 16): no alargarla. Valorarla en la ruta de adolescentes o de docentes de «Empieza aquí». Su ejemplo del penalti se parece al caso «La entrada de Edu» (sesgo de grupo): si confunde, cambiarlo. Cuento para peques posible (p. ej. «tú haces trampa, yo no» en un juego).
- «Prueba uno más difícil» (17-12, fichas de sesgos): medir si suben las visitas a /practica/sesgos/tanda-2/. Si funciona, lo mismo en falacias cuando haya una segunda tanda por falacia.
- «Efecto Barnum» (16-12, 14,5 pantallas): valorarla en la ruta de adolescentes de «Empieza aquí» (tests de redes, horóscopos de apps). Caso más sutil hecho en la tanda 2 de sesgos (17-12). Glosario posible: «lectura en frío».
- «Efecto Dunning-Kruger» (15-12, ~1.225 palabras): no alargarla. Valorarla en la ruta de adolescentes de «Empieza aquí» (videojuegos, exámenes). Caso más sutil hecho en la tanda 2 de sesgos (17-12).
- Índice «En esta ficha» (15-12): en la guía didáctica de cuentos solo lista los apartados generales, no los 17 cuentos (la tabla «Resumen» ya lleva a cada uno). Si se usa poco o estorba, quitarlo; si gusta, valorar que se abra solo en escritorio.
- Recuadro «Palabras de esta ficha»: «premisa» y «refutar» ya están en el glosario; faltan otros que salen en las fichas (presunción de inocencia, regresión a la media…).
- Glosario: las formas «el brote»/«del brote» saltarían también con el brote de una planta; vigilar si alguna ficha lo usa así.
- Historia de John Snow (~950 palabras) supera un poco las 900 de la guía para 9-12: si se lee poco en esa edad, recortar «Qué pasó después».

- KPI de fichas huérfanas: solo cuenta enlaces desde otras fichas, no desde «Empieza aquí» ni `/para/` (está bien así: obliga a enlazar entre fichas).

- «El bote de caramelos» y «Pregunta compleja» en la futura guía didáctica de 9-12.
- «Detectives de falacias»: añadir un acertijo de pregunta compleja en la segunda tanda.
- Datos estructurados: cuando haya Search Console (🔒), comprobar que Google lee bien artículos y migas.

- Ruta de «Empieza aquí»: valorar «Falacia del francotirador» en la de adolescentes (va bien con *youtubers* y predicciones).
- Glosario: «fósil» (ya se explica dentro de la historia de Piltdown; baja prioridad).
- Historia de Piltdown (~1.050 palabras) supera las 900 de la guía para 9-12: si se lee poco en esa edad, valorar recortar «Qué nos enseña».

- Cuento «El pingüino Pepe» (~580 palabras) roza el máximo de 600: si se alarga al revisarlo, recortar.
- Filtro por edad en listados: medir si se usa (`?para=` en visitas). Valorar marcar con más precisión el público de
  falacias y sesgos (hoy todas son 9-12 + adolescentes + adultos) para que el filtro sirva también ahí.
- Ruta de adultos de «Empieza aquí»: valorar «Carga de la prueba» (productos milagro, rumores en el trabajo).
- «Carga de la prueba», «Apelación a la ignorancia» y «Falso dilema» (ampliado) en la futura guía didáctica de 9-12; acertijo de carga de la prueba en la segunda tanda de «Detectives».
- Rutas de «Empieza aquí»: valorar «Apelación a la ignorancia» en la de adolescentes (rumores y audios reenviados).
- Cuento «El lagarto Gil» (~550 palabras): si se usa en clase, valorar una versión de la actividad «¿Me lo enseñas?» imprimible.
- Rutas de «Empieza aquí»: si crecen más, valorar mostrar 4-5 paradas y un «ver más».

- Chuletas de falacias y de sesgos (/falacias/chuleta/, /sesgos/chuleta/ desde el 06-12): medir si se visitan; si gustan, una versión para 9-12 con lenguaje más sencillo. La de sesgos cabe en 1 A4 con casi media hoja libre (sitio para ~6 sesgos más). Al publicar un sesgo nuevo, rellenar su campo `pregunta`. La de falacias (23) cabe en 1 hoja desde el 11-12 porque al imprimir solo sale el primero de los «otros nombres»; queda sitio para ~2 más. Si vuelve a pasar a 2 hojas, quitar también ese nombre al imprimir (deja sitio para ~6) o aceptar 2 hojas.
- «Falacia de la falacia» (~1.300 palabras) es larga para 9-12: si se lee poco en esa edad, quitar uno de los cinco ejemplos. Valorarla en la ruta de adolescentes de «Empieza aquí».

- Ejercicio «¿Qué falacia es?» (/practica/): medir si se visita; si gusta, segunda tanda con más casos y otra de sesgos. Al publicar una falacia nueva, valorar añadir un caso.
- Cuento «El armadillo Rufo» (~571 palabras): en la naturaleza solo el armadillo de tres bandas se hace bola entera; es licencia de cuento, pero se podría decir en la caja si algún lector lo pregunta.

- «Un reto rápido» (portada, /para/9-12/ y /para/adolescentes/; es el componente `RetoRapido.astro`): medir si suben las visitas a /practica/ y las páginas por visita. En /para/adultos/ sale un caso de sesgos desde el 09-12 (`tipo="sesgos"`); con solo 8 casos se repite cada 8 días: una segunda tanda de sesgos lo haría más variado.
- «Efecto halo»: caso del halo para una futura tanda de «¿Qué sesgo es?».
- Cuento «El puercoespín Fermín» (~556 palabras): «olía a carrera» y «daba los pasos de uno en uno» quizá no los capten los de 4 años; vigilar si los docentes lo comentan.

- «Idea de fondo» de los cuentos (campo `ideas`; índice «Buscar un cuento por idea» en /cuentos/ desde el 09-12: medir si se usa). Valorar si «La morsa que nunca vino» merece una ficha sobre rumores (teléfono escacharrado) para tener idea propia.
- «Pregunta compleja» salió de la ruta de adolescentes de «Empieza aquí» (entró «Efecto halo»): valorarla en la de adultos.
- Cuento «El koala Nico» (~509 palabras): la prueba de los rotuladores puede tardar más de una noche según la marca; si algún docente lo comenta, matizarlo también en el cuento.

- Botón «Compartir esta ficha» (04-12): ver si aparecen visitas desde WhatsApp/redes en la procedencia. Si nadie lo usa en un mes, valorar quitarlo.
- Rutas de «Empieza aquí»: valorar «Falacia del coste hundido» en la de adolescentes o adultos (videojuegos, suscripciones).
- Cuento para peques sobre el coste hundido (p. ej. un castillo de arena que ya no gusta).

- «Apelación a la tradición» (~1.200 palabras): fuentes confirmadas con búsqueda web el 17-12. Valorarla en la ruta de adultos de «Empieza aquí» (trabajo, «siempre se ha hecho así»).

- Guía didáctica de cuentos (con desplegables, 05-12; la tabla «Resumen» ya enlaza a cada apartado). Los apartados nuevos se añaden con `<details class="guia-cuento" id="…"><summary><h2>N. Título</h2></summary>` (ver los existentes).
- Páginas por edad (05-12): con más de 20 fichas, cada sección larga enseña 6 y «Ver N más». Si la lista de cuentos de peques pasa de 10 pantallas, bajar el umbral. Las 6 primeras son las de menor `orden`: revisar que sean las mejores para empezar.
- «Efecto de encuadre»: caso para la tanda «¿Qué sesgo es?»; cuento para peques (p. ej. «medio lleno o medio vacío»); glosario: «encuadre», «aversión a la pérdida». Valorarla en la ruta de adultos de «Empieza aquí» (compras, ofertas).
- Caso «La mochila del vídeo» (/practica/) se parece al anuncio de coches de la ficha de apelación a la emoción: si se hace otra tanda, variar el escenario.
- «¿Qué sesgo es?» (/practica/sesgos/, 05-12; tanda 2 más sutil en /practica/sesgos/tanda-2/ desde el 17-12): al publicar un sesgo nuevo, añadir su caso en las dos tandas de `src/data/practica-sesgos.ts` (tanda 2 siempre AL FINAL, por el Reto del día). Medir si alguien pasa a la tanda 2. Si gusta, valorar un «Reto del día» solo para adultos o una tanda 3 con casos de noticias y trabajo. En las opciones, el coste hundido sale como «Falacia del coste hundido» (título de su ficha): si confunde en un ejercicio de sesgos, valorar un nombre corto para la práctica.
- «Sesgo retrospectivo» (~1.250 palabras, 15,1 pantallas de 16): no alargarla; si crece, resumir «Lo que dicen los experimentos». Roese y Vohs (2012) confirmados con búsqueda web el 17-12. Valorarla en la ruta de adolescentes o adultos de «Empieza aquí» (resultados deportivos, decisiones). Cuento para peques posible (p. ej. «yo ya sabía que llovería»).
- `npm run pantallas` a veces da una medida absurda (1 pantalla en una ficha de 13): si sale una cifra rara, repetir.

- «Apelación a la novedad» (06-12): fuentes confirmadas con búsqueda web el 15-12 (Bennett + Pirie). Valorarla en la ruta de adolescentes de «Empieza aquí» (consolas, móviles, modas). Cuento para peques posible (p. ej. un juguete nuevo que hace lo mismo que el viejo).
- /practica/ en tandas de 10 (06-12): medir si la gente pasa a la tanda 2 (visitas a /practica/tanda-2/). Los textos «19 retos» de portada, /empieza/ y /para/ enlazan a la tanda 1; si confunde, decir «en dos tandas».

- Glosario con ejemplos plegables (07-12): 16,8 de 20 pantallas, sitio para ~10 términos. Siguientes («retrospectivo» hecho el 09-12; 17,6 de 20): «aversión a la pérdida», «ensayo clínico», «premisa»… Si vuelve a llenarse, plegar también «Más en» o partir en dos páginas.
- Cuento «El conejo Lalo» (07-12): su actividad (rotuladores) va justo después de la del koala Nico, también con rotuladores; si los docentes lo notan, variar (pegamentos de barra secos, ceras). Valorar «El conejo Lalo» para la actividad de docentes «¿quién no aparece en la foto?».

- «Falacia genética» (08-12): fuentes confirmadas con búsqueda web el 15-12. Valorarla en la ruta de adolescentes de «Empieza aquí» (bulos, «eso lo sacó de TikTok»). Cuento para peques posible (p. ej. una canción que se rechaza porque la inventó el hermano pequeño… sin que sea ad hominem).

- «Falacia de composición» (09-12): fuentes confirmadas con búsqueda web el 15-12. Su caso de práctica («El equipo de estrellas», fútbol) se parece al ejemplo del baloncesto de la ficha: si se hace otra tanda, variar el terreno (p. ej. una canción hecha con «los mejores trozos»). Cuento para peques posible (p. ej. una sopa con todos los ingredientes favoritos que no sabe bien junta, sin mezclas raras). Valorarla en la ruta de 9-12 de «Empieza aquí».

- «Falso término medio» (09-12): fuentes confirmadas con búsqueda web el 16-12 (Bennett + Sterling en *Bad Arguments*, 2018). Valorarla en la ruta de adultos de «Empieza aquí» (negociaciones, «la verdad está en el medio»). Cuento para peques posible (p. ej. dos amigos discuten cuántos patos hay en el estanque y alguien dice «pues la mitad», cuando basta con contarlos). Caso de práctica «La edad del castillo»: si se hace otra tanda, uno más sutil (alguien que exagera para mover el medio).

- «Falacia del jugador» (10-12): fuentes confirmadas con búsqueda web el 15-12. Cuento para peques posible (p. ej. un dado de juego de mesa que «ya tiene que» sacar el seis, sin apuestas). Valorarla en la ruta de adolescentes de «Empieza aquí».
- Listados: «Todas para…» sale una vez arriba cuando todas las fichas son para las mismas edades (10-12). Si alguna falacia pasa a tener otro público, vuelve a salir en cada tarjeta y /falacias/ crecerá ~1 pantalla: vigilar el máximo de 10.

- «Sesgo de grupo» (11-12): fuentes confirmadas con búsqueda web el 19-12 (también el reparto al azar del estudio Klee/Kandinsky). 15,7 de 16 pantallas: no alargarla. Cuento para peques posible (p. ej. dos equipos de colores en el recreo que ven «mejor» la torre propia hasta que se tapan los colores, sin enfrentamiento). Valorarla en la ruta de adolescentes de «Empieza aquí» (bandos en redes, fans).
- Glosario: desde el 11-12 reconoce términos de varias palabras aunque el texto los parta en dos líneas. Revisar si algún término compuesto aparece ahora donde no toca.

- «Equívoco» (12-12): fuentes confirmadas con búsqueda web el 22-12. Cuento para peques posible (p. ej.
  «recoge tu cuarto» y todo debajo de la cama, o «roba una carta»). Valorarla en la ruta de 9-12 o adolescentes
  de «Empieza aquí» (anuncios, «gratis»). La chuleta de falacias sigue en 1 hoja con 24: queda sitio para ~1 más.
- Glosario: «ambigüedad»/«anfibología» si más fichas hablan de lenguaje; «exogrupo» se menciona dentro de «Endogrupo».

- «Los rayos N» (12-12): fuentes Wood (1904) y Klotz (1980) confirmadas con búsqueda web el 23-12
  (la página final de Klotz, 175, solo en Wikipedia). Pendiente de confirmar si Wood se guardó el prisma en el bolsillo (relatos
  posteriores) y el premio de la Academia a Blondlot en 1904 (se dejó fuera). Apartado 8 de la guía de 9-12
  hecho el 12-12: si se usa, valorar una plantilla imprimible de los 6 folios. Valorarla en la ruta de 9-12 de «Empieza aquí». Más historias
  posibles: la talidomida y los ensayos clínicos.
- Listados: en el móvil las tarjetas ya no enseñan etiquetas (12-12). Si alguien echa de menos filtrar por
  etiqueta, valorar hacerlas enlaces a /buscar/?q=… en vez de volver a mostrarlas.

- «Non sequitur» (12-12): fuentes confirmadas con búsqueda web el 15-12. Caso de práctica en /practica/tanda-3/. Cuento para peques posible (p. ej. «mi hermana ya
  ha acabado, así que yo puedo jugar», sin tono de regañina). Valorarla en la ruta de adolescentes de «Empieza
  aquí» (anuncios que juntan dos frases sin relación). Para la guía de 9-12: buena pareja con «Equívoco».

- «Conclusión irrelevante» (15-12): fuentes confirmadas con búsqueda web el 17-12 (Gredos completada). Valorarla
  en la ruta de adultos de «Empieza aquí» (respuestas de empresas, reuniones). Caso «Los auriculares del youtuber»
  (/practica/tanda-3/): buen candidato para el reto del día.

## P3
- Historia «Franklin y el fluido invisible» (06-12, ~1.000 palabras, algo más de las 900 de 9-12): Herr (2005) confirmado con búsqueda web el 23-12 y Lopez (1993; 66(4), 325-331) también, el 23-12. Valorarla en la ruta de 9-12 de «Empieza aquí». Si se confirma en el informe de 1784 que Deslon respondió que todos los árboles tienen algo de fluido, es un buen ejemplo de excusa a posteriori para adolescentes.
- Segunda tanda de «Detectives de falacias»: ya hay falacias suficientes (autoridad, *ad populum*, causa falsa, generalización).
- Versión en audio de los cuentos.
- 🔒 Activar Cloudflare Web Analytics y medir audiencia.
- 🔒 Boletín por correo.
- 🔒 Perfil en redes sociales.
- 🔒 Podcast y vídeos.

- Historia «James Lind y los doce marineros» (05-12, ~1.020 palabras, algo más de las 900 de 9-12): si se lee poco en esa edad, recortar «Lo que Lind no vio». Cuando haya búsqueda web, confirmar volumen y páginas de Bartholomew (2002) y Baron (2009), que se quitaron por no poder verificarlos. Glosario: «ensayo clínico», «grupo de comparación». Valorarla en la ruta de 9-12 de «Empieza aquí» (sustituyendo una parada).
- Caso «El canal más fiable» (petición de principio, /practica/): si se hace otra tanda, un caso de razonamiento circular más sutil para adolescentes (p. ej. un anuncio).
