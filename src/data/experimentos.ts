// Experimentos para tocar (/juegos/experimentos/, 27-12-2026): los mismos que hay dentro de algunas fichas, reunidos y sin decir
// antes qué trampa enseñan. En la ficha, el título ya da la pista; aquí se juega primero y la explicación viene al final.
// El juego en sí es el componente de la ficha (Maquina.astro, Patio.astro…): si se arregla allí, se arregla aquí.
// Un experimento nuevo: su entrada aquí, su componente en src/pages/juegos/experimentos/[experimento].astro y su dibujo en PortadaJuego.astro.
// Títulos, preguntas e introducciones nunca nombran la falacia ni el sesgo. Orden: del más fácil al más difícil dentro de cada grupo.
export interface Experimento {
  id: string;
  componente: 'maquina' | 'patio' | 'diana' | 'remedio' | 'podcast' | 'detector' | 'cables' | 'buho' | 'caballo' | 'fuente-snow';
  titulo: string;
  pregunta: string; // en la tarjeta del listado
  intro: string; // HTML: lo que hace falta saber para jugar
  desde9: boolean; // si no, adolescentes y adultos (como su ficha)
  duracion: string;
  explicacion: string; // HTML: qué ha pasado, plegado
  ficha: string; // la idea que enseña
  cierre?: string; // HTML: en lugar de «Esta trampa tiene nombre…», si no es una falacia ni un sesgo
  nombre: string; // con artículo, como se dice en la frase «Eso se llama…»
  pensar: string;
}

export const experimentos: Experimento[] = [
  {
    id: 'punteria-a-ciegas',
    componente: 'diana',
    titulo: 'Puntería a ciegas',
    pregunta: '¿Se puede acertar cinco de cinco con los ojos vendados?',
    intro: 'Vas a tirar bolas de pintura a una pared <strong>con los ojos vendados</strong>. Y aun así vas a presumir de puntería.',
    desde9: true,
    duracion: '2 minutos',
    explicacion: 'Las bolas caen siempre al azar. La primera vez pintaste cada diana donde ya había una mancha: era imposible fallar. Para medir la puntería, la diana tiene que estar pintada antes de tirar.',
    ficha: '/falacias/falacia-del-francotirador/',
    nombre: 'la falacia del francotirador',
    pensar: 'En diciembre, una vidente enseña tres predicciones que ha acertado este año. ¿Qué más le pedirías que enseñara?',
  },
  {
    id: 'playa-o-montana',
    componente: 'patio',
    titulo: '¿Playa o montaña?',
    pregunta: 'En un patio hay 100 alumnos. ¿A cuántos hay que preguntar para saber qué quieren?',
    intro: 'Un cole con 100 alumnos va a elegir excursión: playa o montaña. ¿Qué prefiere la mayoría? Averígualo sin preguntar a todos.',
    desde9: true,
    duracion: '3 minutos',
    explicacion: 'Con tres respuestas, la suerte manda mucho. Preguntar a más ayuda, pero no basta: a Vero, con 20 respuestas, le salió lo contrario que al cole entero. Había preguntado solo en la cola de la pared de escalar, y a quien le gusta escalar suele gustarle la montaña.',
    ficha: '/falacias/generalizacion-apresurada/',
    nombre: 'la generalización apresurada',
    pensar: '«En este cole casi todos juegan a ese juego», dice Leo, que ha preguntado a sus cinco mejores amigos. ¿Por qué puede estar equivocado? ¿A quién preguntarías tú?',
  },
  {
    id: 'la-casa-de-los-cables',
    componente: 'cables',
    titulo: 'La casa de los cables',
    pregunta: 'La lámpara se enciende y, un segundo después, canta el cuco. ¿Quién pone en marcha a quién?',
    intro: 'En casa de la tía Engracia, inventora, las cosas se ponen en marcha solas por la noche. Los cables van por dentro de las paredes. Averigua qué pasa en cada habitación <strong>sin abrir la pared</strong>.',
    desde9: true,
    duracion: '5 minutos',
    explicacion: 'En todas las habitaciones, las cosas se ponían en marcha juntas, y solo con mirar no se podía saber por qué. Unas veces ninguna movía a la otra: era el viento. Otras veces, una sí movía a la otra. Se descubre al tocar una sola cosa y mirar qué hacen las demás.',
    ficha: '/falacias/causa-falsa/',
    nombre: 'la causa falsa',
    pensar: 'En un cole de primaria, quienes calzan un número más grande leen más deprisa. ¿Los pies grandes ayudan a leer? ¿Qué puede haber detrás de las dos cosas?',
  },
  {
    id: 'el-caballo-que-sumaba',
    componente: 'caballo',
    titulo: 'El caballo que sumaba',
    pregunta: 'Un caballo contesta sumas dando golpes con la pata, y acierta. ¿Cómo lo hace?',
    intro: 'Esto pasó de verdad. Un caballo llamado Hans hacía cuentas delante del público y casi nunca fallaba. Prepara tus propias pruebas y averigua cómo lo hacía. <strong>Después te tocará ser el caballo.</strong>',
    desde9: true,
    duracion: '5-10 minutos',
    explicacion: 'Hans no sabía sumar. Quien le preguntaba agachaba un poco la cabeza para mirar los golpes y, al llegar al número, la levantaba sin darse cuenta. Hans lo veía y paraba. Por eso fallaba cuando no veía a esa persona o cuando nadie sabía la respuesta.',
    ficha: '/historias/el-caballo-hans/',
    cierre: 'Esas pistas que se dan sin querer tienen nombre: el <strong>efecto Hans el Listo</strong>. Lo que pasó en Berlín, en <a href="/historias/el-caballo-hans/">Hans, el caballo que sabía contar</a>.',
    nombre: 'el efecto Hans el Listo',
    pensar: 'Una amiga dice que su perro entiende la palabra «parque», porque se pone a saltar cada vez que ella la dice. ¿Qué probarías para saber si es la palabra o es otra cosa?',
  },
  {
    id: 'aire-o-agua',
    componente: 'fuente-snow',
    titulo: '¿Aire o agua?',
    pregunta: 'En un barrio enferma mucha gente a la vez y casi todos culpan al mal olor. ¿Cómo sabrías si tienen razón?',
    intro: 'Esto pasó de verdad, en Londres, en 1854. Recorre el barrio, decide qué preguntar y <strong>busca pruebas que convenzan a quien no está de acuerdo contigo</strong>.',
    desde9: true,
    duracion: '10 minutos',
    explicacion: 'Casi todos los enfermos vivían cerca de la fuente, pero eso encajaba con las dos ideas: bebían la misma agua y respiraban el mismo aire. Las pruebas que servían eran las que separaban una cosa de la otra: quien respiraba aquel aire y no enfermaba, y quien enfermó lejos de él. Y el brote ya estaba bajando cuando quitaron la manivela.',
    ficha: '/historias/john-snow-y-el-colera/',
    cierre: 'Creer que algo es la causa porque va antes, o porque va junto, es la <a href="/falacias/causa-falsa/">causa falsa</a>. La historia completa, en <a href="/historias/john-snow-y-el-colera/">John Snow y la fuente de Broad Street</a>.',
    nombre: 'la causa falsa',
    pensar: 'Varias personas se ponen malas del estómago después de una fiesta. Todas comieron tarta. ¿A quién más le preguntarías, además de a los enfermos?',
  },
  {
    id: 'la-regla-secreta',
    componente: 'maquina',
    titulo: 'La regla secreta',
    pregunta: 'Una máquina se enciende con CASA, MASA y TASA. ¿Seguro que ya sabes por qué?',
    intro: 'Una máquina se enciende con unas palabras y con otras no. ¿Cuál es su regla? Descúbrela probando, sin prisa. Hay tres máquinas.',
    desde9: true,
    duracion: '5-10 minutos',
    explicacion: 'Cuando creemos saber la regla, solemos probar palabras que la cumplen. Si la máquina se enciende, parece que tenemos razón, pero esas palabras pueden encajar también con otras reglas. Por eso conviene probar también palabras que, según nuestra regla, <em>no</em> deberían encenderla: si alguna la enciende, la regla no era esa.',
    ficha: '/sesgos/sesgo-de-confirmacion/',
    nombre: 'el sesgo de confirmación',
    pensar: 'Crees que una amiga está enfadada contigo y solo te fijas en lo seria que está. ¿En qué más podrías fijarte, o qué podrías preguntarle, para saber si te equivocas?',
  },
  {
    id: 'el-buho-adivino',
    componente: 'buho',
    titulo: 'El búho adivino',
    pregunta: 'Cuatro preguntas raras y un búho de feria te dice cómo eres. ¿Cuánto acierta?',
    intro: 'En la feria hay un búho mecánico que presume de conocer a todo el mundo. Contesta a sus cuatro preguntas y lee tu retrato. <strong>Después te tocará a ti ponerlo a prueba.</strong> Lo que contestes no se guarda ni se envía.',
    desde9: false,
    duracion: '3 minutos',
    explicacion: 'El búho le da el mismo retrato a todo el mundo, conteste lo que conteste. Parece que acierta porque sus frases le encajan a casi cualquiera y porque, al leerlas, buscamos en la memoria algo que encaje. Se descubre cambiando las respuestas o comparando tu retrato con el de otra persona.',
    ficha: '/sesgos/efecto-barnum/',
    nombre: 'el efecto Barnum',
    pensar: 'Un test de internet te dice: «La gente te juzga demasiado deprisa». ¿A quién no le valdría esa frase? ¿Qué frase te convencería de que el test te conoce de verdad?',
  },
  {
    id: 'el-remedio-que-nunca-falla',
    componente: 'remedio',
    titulo: 'El remedio que nunca falla',
    pregunta: 'Bronca, plátano o calcetines rojos: ¿qué ayuda más a los jugadores que menos canastas meten?',
    intro: 'Entrenas a un equipo de baloncesto inventado. Tus 20 jugadores lanzan 10 tiros cada uno. A los <strong>5 que menos canastas meten</strong> les aplicas un remedio, el que tú elijas, y vuelven a lanzar. <strong>Tu misión: averiguar qué remedio funciona mejor.</strong>',
    desde9: false,
    duracion: '3 minutos',
    explicacion: 'Los 20 jugadores eran igual de buenos y cada tiro entraba al azar. Los 5 que menos metieron habían tenido mala suerte. Al volver a lanzar, lo normal era que les fuera mejor, con remedio o sin él.',
    ficha: '/sesgos/olvido-de-la-regresion-a-la-media/',
    nombre: 'el olvido de la regresión a la media',
    pensar: 'Tras el peor partido del año, un equipo cambia de entrenador y el siguiente partido le sale mejor. ¿Qué mirarías para saber si ha sido por el cambio?',
  },
  {
    id: 'el-secreto-del-exito',
    componente: 'podcast',
    titulo: 'El secreto del éxito',
    pregunta: 'En un pódcast inventado, ocho de los diez invitados que triunfan con sus vídeos madrugan. ¿Pones ya el despertador?',
    intro: 'Cien personas abren a la vez su propio canal de vídeos. Cinco años después, <strong>10 viven de él</strong> y las otras 90 lo han dejado. Un pódcast invita a las 10 y les pregunta su secreto. <strong>Ocho dicen lo mismo: «Me levanto a las cinco de la mañana».</strong> Las otras dos no madrugan. (Es un caso inventado.)',
    desde9: false,
    duracion: '3 minutos',
    explicacion: 'Los invitados parecían dar un consejo clarísimo. Pero faltaban los 90 que lo dejaron. Sin saber cuántos de ellos madrugaban, no se puede saber si madrugar sirve de algo. Y aunque hubiera diferencia, podría deberse a otra cosa.',
    ficha: '/sesgos/sesgo-del-superviviente/',
    nombre: 'el sesgo del superviviente',
    pensar: '«Los muebles de antes duraban toda la vida: mira este armario de mi bisabuela». ¿Qué muebles de aquella época no estamos viendo?',
  },
  {
    id: 'el-detector-de-trabajos',
    componente: 'detector',
    titulo: 'El detector de trabajos',
    pregunta: 'Un detector de trabajos hechos con IA acierta 9 de cada 10 veces y señala el de Alba. ¿Ha hecho trampa?',
    intro: 'En un instituto, 100 alumnos entregan un trabajo. Había que hacerlo sin inteligencia artificial (IA), pero <strong>10 han hecho trampa</strong> y la han usado. Los otros <strong>90</strong> no. El profesor no sabe quiénes son, así que pasa los trabajos por un detector (inventado). Falla 1 de cada 10 veces: de cada 10 trabajos hechos con IA, se le escapa 1; de cada 10 hechos sin IA, marca 1 por error.',
    desde9: false,
    duracion: '3 minutos',
    explicacion: 'El detector falla poco, pero en el primer grupo había muchos más inocentes (90) que tramposos (10). Marcó por error a 1 de cada 10 inocentes: 9 personas. Y pilló a 9 tramposos. Por eso, de los 18 trabajos marcados, la mitad eran de inocentes.',
    ficha: '/sesgos/olvido-de-la-tasa-base/',
    nombre: 'el olvido de la tasa base',
    pensar: 'Pita la alarma de una tienda cuando sale una persona. ¿Qué te gustaría saber antes de pensar que se lleva algo sin pagar?',
  },
];

export const urlExperimento = (id: string) => `/juegos/experimentos/${id}/`;
export const experimentoDeFicha = (ruta: string) => experimentos.find((e) => e.ficha === ruta);
