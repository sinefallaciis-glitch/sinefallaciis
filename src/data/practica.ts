// Casos del ejercicio «¿Qué falacia es?» (/practica/).
//
// Cada caso ilustra UNA falacia de la web, de forma que ninguna de las otras dos opciones sea defendible.
// - opciones y correcta son slugs (nombres de archivo) de src/content/falacias/: el nombre que se ve sale de la
//   propia ficha, así nunca se descuadra. Si un slug no existe, la compilación falla.
// - explicacion: 1-3 frases que dicen por qué es esa (y, si hace falta, por qué no la otra tentadora).
//   No hace falta repetir el nombre de la falacia: la página ya escribe «Respuesta: <nombre>».
// - Cuidado con pares que se confunden y no deben ir juntos como opciones si el caso admite las dos:
//   tu quoque / ad hominem, carga de la prueba / apelación a la ignorancia, miedo / pendiente resbaladiza.

// Tandas: para que la página no se haga eterna en el móvil, los casos se reparten en tandas de
// CASOS_POR_TANDA, en el orden de esta lista: los 10 primeros en /practica/, los siguientes en
// /practica/tanda-2/, etc. Los primeros son las falacias más habituales; los casos nuevos se añaden al final
// y van solos a la última tanda (si se llena, se crea otra página sin tocar nada más).

export interface CasoPractica {
  id: string;
  caso: string;
  opciones: [string, string, string];
  correcta: string;
  explicacion: string;
}

export const casosPractica: CasoPractica[] = [
  {
    id: 'gorro-de-pollo',
    caso:
      'En una partida en equipo, Martín propone un plan: «Dos defendemos la base y tres vamos a por la bandera por el río». ' +
      'Otro jugador contesta: «¿Tú? Si tu personaje lleva un gorro con forma de pollo». Y nadie vuelve a hablar del plan.',
    opciones: ['falso-dilema', 'ad-hominem', 'apelacion-a-la-autoridad'],
    correcta: 'ad-hominem',
    explicacion:
      'La respuesta habla de Martín (de su gorro), no de su plan. Lo que lleve puesto su personaje no dice nada sobre si la estrategia es buena: para saberlo hay que discutir el plan o probarlo.',
  },
  {
    id: 'el-plato-de-pablo',
    caso:
      'Después de cenar, Irene le pide a su hermano Pablo que lleve su plato al lavavajillas. ' +
      'Pablo responde: «¡Pues anda que tú, que esta mañana has dejado la taza del desayuno en el sofá!». Y el plato se queda en la mesa.',
    opciones: ['hombre-de-paja', 'falsa-equivalencia', 'tu-quoque'],
    correcta: 'tu-quoque',
    explicacion:
      'Pablo rechaza la petición porque Irene tampoco la cumple siempre («tú también»). Puede que Irene sea despistada con las tazas, pero eso no cambia que el plato tenga que ir al lavavajillas: recoger les toca a los dos.',
  },
  {
    id: 'la-app-de-la-cantante',
    caso:
      'Una cantante muy famosa sale en un anuncio de una aplicación para aprender idiomas: «Con ella aprendí inglés en un mes». ' +
      'Jaime lo tiene claro: «Si lo dice ella, seguro que funciona».',
    opciones: ['apelacion-a-la-mayoria', 'apelacion-a-la-autoridad', 'apelacion-a-la-emocion'],
    correcta: 'apelacion-a-la-autoridad',
    explicacion:
      'Jaime se fía por la fama de quien lo dice, no por pruebas. Cantar muy bien no convierte a nadie en experta en aprender idiomas, a ella le pagan por el anuncio y lo que le pasó a una persona no dice cómo le irá a los demás. No es apelación a la mayoría: aquí no se habla de cuánta gente usa la aplicación, sino de quién la anuncia.',
  },
  {
    id: 'el-patinete-mas-vendido',
    caso:
      'En la tienda de deportes, un cartel enorme dice: «¡El patinete más vendido del año!». ' +
      'Sofía le dice a su padre: «Tiene que ser el mejor: si lo compra tanta gente, por algo será». Todavía no ha mirado cuánto pesa, cómo frena ni cuánto cuesta.',
    opciones: ['apelacion-a-la-mayoria', 'generalizacion-apresurada', 'apelacion-a-la-autoridad'],
    correcta: 'apelacion-a-la-mayoria',
    explicacion:
      'Que mucha gente lo compre no demuestra que sea el mejor para ella: puede venderse mucho porque es barato o porque sale en muchos anuncios. Para elegir hay que mirar lo que de verdad importa: el peso, los frenos y el precio.',
  },
  {
    id: 'helados-y-quemaduras',
    caso:
      'En clase de matemáticas, la profe enseña una gráfica: los meses en los que más helados se venden son también los meses con más quemaduras de sol. ' +
      'Lucas levanta la mano: «¡Entonces los helados queman la piel!».',
    opciones: ['causa-falsa', 'generalizacion-apresurada', 'falacia-del-francotirador'],
    correcta: 'causa-falsa',
    explicacion:
      'Que dos cosas suban a la vez no significa que una cause la otra. En verano hace más calor y hay más sol: por eso se venden más helados y por eso hay más quemaduras. Hay una tercera causa detrás de las dos.',
  },
  {
    id: 'la-camiseta-manchada',
    caso:
      'Hugo pide dos camisetas a una tienda de internet. Una llega perfecta y la otra, con una mancha. ' +
      '«Comprar por internet es un desastre: todo llega estropeado», le dice a su abuela.',
    opciones: ['pendiente-resbaladiza', 'causa-falsa', 'generalizacion-apresurada'],
    correcta: 'generalizacion-apresurada',
    explicacion:
      'De una sola camiseta de una sola tienda, Hugo salta a «todo» y a «internet». Un caso no basta para saber cómo es el resto (y además la otra camiseta llegó bien). Sí tiene sentido reclamar a esa tienda.',
  },
  {
    id: 'el-movil-de-900-euros',
    caso:
      'Elena busca un móvil sencillo para llamar a su familia y hacer fotos. El dependiente le enseña uno: «¿Se lleva este de 900 euros o prefiere uno que se le rompa a la semana?». ' +
      'En el escaparate hay veinte modelos.',
    opciones: ['falso-dilema', 'apelacion-a-la-mayoria', 'pendiente-resbaladiza'],
    correcta: 'falso-dilema',
    explicacion:
      'El dependiente solo ofrece dos salidas: una carísima y otra horrible. Pero hay muchas más, porque el escaparate está lleno. Elena puede responder: «¿Qué otros modelos tienes para lo que necesito?».',
  },
  {
    id: 'moviles-en-la-comida',
    caso:
      'El padre de Leo propone: «Me gustaría que en la comida de los sábados dejáramos todos los móviles en otra habitación». ' +
      'Leo protesta: «¿O sea, que quieres que viva sin móvil, como en la Edad Media?».',
    opciones: ['hombre-de-paja', 'falso-dilema', 'tu-quoque'],
    correcta: 'hombre-de-paja',
    explicacion:
      'Leo cambia lo que ha dicho su padre (sin móviles en una comida a la semana, y para todos) por algo mucho más exagerado (sin móvil para siempre), que es más fácil de criticar. Para discutir de verdad hay que hablar de la propuesta real.',
  },
  {
    id: 'musica-en-el-recreo',
    caso:
      'La clase vota si poner música suave en el recreo de los viernes. Rubén avisa: «Si ponemos música los viernes, luego la querréis todos los días; ' +
      'luego, a todo volumen, y al final nadie podrá ni hablar en el patio».',
    opciones: ['peticion-de-principio', 'generalizacion-apresurada', 'pendiente-resbaladiza'],
    correcta: 'pendiente-resbaladiza',
    explicacion:
      'Rubén encadena pasos cada vez peores sin explicar por qué uno tiene que llevar al siguiente. La clase puede decidir solo los viernes, con el volumen bajo, y cambiarlo si molesta.',
  },
  {
    id: 'la-mochila-del-video',
    caso:
      'Alba necesita una mochila nueva para el cole. Su padre ve en el móvil un vídeo de una marca: un niño llega nervioso a su primer día de clase, ' +
      'su abuela le da un abrazo y una mochila, y él entra sonriendo mientras suena un piano. Al final aparece la frase «Para que llegue lejos». ' +
      'Al padre se le escapa una lagrimilla: «Ya está, Alba. Esta es la que hay que comprar». Todavía no sabe cuánto pesa ni cuánto cuesta.',
    opciones: ['apelacion-a-la-mayoria', 'apelacion-a-la-tradicion', 'apelacion-a-la-emocion'],
    correcta: 'apelacion-a-la-emocion',
    explicacion:
      'El vídeo emociona, pero no da ni una razón sobre la mochila: funcionaría igual con cualquier otra. El sentimiento ocupa el sitio de lo que importa, como el peso, si aguanta la lluvia o el precio. No es apelación a la mayoría (no dice cuánta gente la compra) ni a la tradición (no dice que sea la de toda la vida). Emocionarse no tiene nada de malo. Antes de comprar, Alba y su padre pueden comparar varias mochilas por lo que pesan, lo que aguantan y lo que cuestan.',
  },
  {
    id: 'la-piscina-secreta',
    caso:
      'En el patio corre el rumor de que en el sótano del cole hay una piscina secreta. Nadie la ha visto nunca. ' +
      'Inés lo tiene claro: «Nadie ha demostrado que no exista, así que existe».',
    opciones: ['falsa-equivalencia', 'apelacion-a-la-ignorancia', 'apelacion-a-la-autoridad'],
    correcta: 'apelacion-a-la-ignorancia',
    explicacion:
      'Que nadie haya demostrado que algo es falso no lo convierte en verdadero. Lo honesto sería decir «no lo sabemos»… y, con una piscina, lo normal es que alguien ya la hubiera visto.',
  },
  {
    id: 'la-libreta-del-club',
    caso:
      'En el club de ajedrez del barrio, los resultados del torneo se apuntan en una libreta. Lucía propone usar una hoja en el ordenador del club, para que no se pierdan y sea fácil buscar los de otros años. ' +
      'El monitor responde: «Llevamos veinte años con la libreta. Si siempre se ha hecho así, por algo será».',
    opciones: ['apelacion-a-la-mayoria', 'apelacion-a-la-tradicion', 'hombre-de-paja'],
    correcta: 'apelacion-a-la-tradicion',
    explicacion:
      'El monitor no dice qué tiene de bueno la libreta ni qué tiene de malo la hoja: solo que es lo de siempre. Que algo se haga desde hace años no demuestra que sea lo mejor. Puede que la libreta tenga ventajas de verdad (no hay que encender nada), pero entonces habría que decirlas y compararlas. No es apelación a la mayoría: no habla de cuánta gente lo hace, sino de cuánto tiempo lleva haciéndose.',
  },
  {
    id: 'la-basura-y-la-ropa',
    caso:
      'Sus padres les piden a Paula y a su hermano Gael que se repartan dos tareas de casa para esta semana. ' +
      'Paula se adelanta: «Yo bajo la basura y tú te encargas de la ropa. Una tarea cada uno: más justo, imposible». ' +
      'Bajar la basura son dos minutos por la noche. Encargarse de la ropa es poner la lavadora, tender la ropa, recogerla y doblarla.',
    opciones: ['falsa-equivalencia', 'falso-dilema', 'generalizacion-apresurada'],
    correcta: 'falsa-equivalencia',
    explicacion:
      'Paula mete las dos tareas en el mismo saco porque las dos son «una tarea». Pero para repartir con justicia lo que importa es cuánto trabajo da cada una, y en eso no se parecen nada. No es un falso dilema: Paula no obliga a Gael a elegir entre dos salidas. Gael puede responder: «Vale, una cada uno, pero ¿cuánto tiempo lleva cada una?». Y proponer, por ejemplo, hacer la ropa a medias.',
  },
  {
    id: 'las-preguntas-de-bruno',
    caso:
      'Antes de cada examen, Bruno escribe en el grupo de clase una lista de unas veinte preguntas: «Estas son las que van a caer». ' +
      'Después del examen, sube una captura con las dos o tres que sí salieron: «¡Otra vez acertando!». De las demás no vuelve a hablar. ' +
      'Noa está convencida: «Bruno siempre sabe lo que va a caer. Para el próximo examen, estudio solo su lista».',
    opciones: ['generalizacion-apresurada', 'falacia-del-francotirador', 'causa-falsa'],
    correcta: 'falacia-del-francotirador',
    explicacion:
      'Bruno enseña solo los aciertos y esconde los fallos: es como pintar la diana después de disparar. Con veinte preguntas sobre los mismos temas, acertar dos o tres tiene poco mérito. No es una generalización apresurada: el problema no es que haya pocos casos, sino que se eligen los buenos después de ver el examen. Noa puede preguntarle: «¿Cuántas de tu lista salieron y cuántas no?». O guardar la lista entera antes del próximo examen y contar al final.',
  },
  {
    id: 'los-trucos-de-celia',
    caso:
      'Celia lleva semanas practicando el mismo circuito de un juego de carreras, y hoy gana tres partidas seguidas a sus compañeros de clase. ' +
      'Íker le escribe en el grupo, delante de todos: «Oye, ¿ya has dejado de usar trucos o qué?». Celia no ha usado trucos nunca.',
    opciones: ['tu-quoque', 'pregunta-compleja', 'hombre-de-paja'],
    correcta: 'pregunta-compleja',
    explicacion:
      'La pregunta da por hecho que Celia usaba trucos. Si contesta «sí», reconoce que antes los usaba; si contesta «no», que los sigue usando. Lo mejor es no responder tal como viene: «No he usado trucos nunca. Si quieres, echamos otra partida y lo ves». No es un hombre de paja: Íker no deforma nada de lo que Celia haya dicho; esconde una acusación dentro de la pregunta.',
  },
  {
    id: 'el-cromo-del-mercadillo',
    caso:
      'En un mercadillo, Adrián ve un cromo de un futbolista que cuesta 40 euros. El vendedor le explica: «Es de una tirada especial: solo se imprimieron cien». ' +
      'Adrián le pregunta cómo lo sabe, si hay algún papel o alguna página donde lo ponga. El vendedor se cruza de brazos: «¿Y tú tienes algo que demuestre que no es de esa tirada?».',
    opciones: ['pregunta-compleja', 'tu-quoque', 'carga-de-la-prueba'],
    correcta: 'carga-de-la-prueba',
    explicacion:
      'Quien asegura que el cromo es especial (y lo cobra como tal) es el vendedor, así que le toca a él enseñar de dónde lo saca; Adrián no tiene que demostrar nada para no fiarse. No es tu quoque: aunque empiece por «¿Y tú…?», Adrián no ha afirmado nada, así que no hay nada que pueda estar haciendo «también». Tampoco es pregunta compleja, porque la pregunta del vendedor no esconde ninguna acusación: solo le pasa a Adrián la tarea de probar.',
  },
  {
    id: 'metro-o-coche',
    caso:
      'La familia de Carla va el sábado por la tarde a un concierto en el centro de la ciudad y discute cómo llegar. La tía Rosa propone: «En metro, que es lo más rápido: lo coge todo el mundo». ' +
      'Carla salta enseguida: «Que lo coja mucha gente no demuestra que sea rápido. Así que es más lento: mejor vamos en coche». ¿Qué falacia comete Carla?',
    opciones: ['apelacion-a-la-autoridad', 'hombre-de-paja', 'falacia-de-la-falacia'],
    correcta: 'falacia-de-la-falacia',
    explicacion:
      'Carla acierta al ver que la razón de su tía no vale, pero se pasa al concluir que el metro es más lento: un sábado por la tarde en el centro puede haber mucho tráfico y costar aparcar, así que el metro bien puede ser lo más rápido. Una razón mala no convierte en falsa la conclusión. Carla detecta bien la apelación a la mayoría de su tía; su error viene después. Para salir de dudas, basta con mirar en el móvil cuánto se tarda de cada forma.',
  },
  {
    id: 'el-youtuber-fiable',
    caso:
      'En el recreo discuten qué canal de vídeos da los mejores trucos para un juego de construir. Dani lo tiene claro: «El de MaxiBloques, porque es el más fiable». ' +
      'Sara le pregunta por qué. «Porque nunca dice nada que no sea verdad». «¿Y cómo sabes que nunca dice nada falso?». «Hombre, porque es el que más se puede creer de todos».',
    opciones: ['apelacion-a-la-mayoria', 'peticion-de-principio', 'generalizacion-apresurada'],
    correcta: 'peticion-de-principio',
    explicacion:
      'Dani da vueltas en círculo: dice que MaxiBloques es fiable porque no miente, y que no miente porque es el más fiable, así que su razón no añade nada nuevo. No es apelación a la mayoría: no dice que lo vea mucha gente. Para salir del círculo hace falta algo comprobable: probar varios de sus trucos o ver si lo que explica coincide con otras fuentes.',
  },
  {
    id: 'la-agenda-de-papel',
    caso:
      'Hugo apunta los deberes en una agenda de papel y nunca se le olvida ninguno. Su prima Lola, al verla, le dice: ' +
      '«¿Todavía con eso? Bájate la aplicación de tareas que acaba de salir. Es lo más moderno que hay, así que organiza mucho mejor».',
    opciones: ['apelacion-a-la-novedad', 'apelacion-a-la-tradicion', 'ad-hominem'],
    correcta: 'apelacion-a-la-novedad',
    explicacion:
      'La única razón de Lola es que la aplicación acaba de salir: no dice qué hace mejor que la agenda, que a Hugo le funciona bien. Quizá la aplicación tenga ventajas, pero para saberlo habría que nombrarlas y probarla. No es ad hominem: Lola no ataca a Hugo, sino a su agenda por vieja. Ni apelación a la tradición: nadie defiende la agenda por ser «la de siempre»; Hugo la usa porque le funciona.',
  },
  {
    id: 'la-cancion-del-arcoiris',
    caso:
      'Iván se sabe el orden de los colores del arcoíris. Lo aprendió con una canción de unos dibujos animados para peques. ' +
      'Su compañera Nerea le dice: «¿Eso lo has sacado de unos dibujos animados? Entonces seguro que el orden está mal». Y no mira si coincide con el de su libro.',
    opciones: ['ad-hominem', 'falacia-genetica', 'apelacion-a-la-novedad'],
    correcta: 'falacia-genetica',
    explicacion:
      'Nerea juzga el orden de los colores por dónde lo aprendió Iván, no por si es correcto. Y eso se comprueba en un momento: basta con compararlo con el libro. Que venga de unos dibujos no lo hace falso. Tampoco es ad hominem: Nerea no ataca a Iván, sino el sitio de donde salió la canción. Ni apelación a la novedad: nadie habla de si es nuevo o viejo.',
  },
  {
    id: 'el-equipo-de-estrellas',
    caso:
      'Para el torneo de fútbol del barrio, Rubén quiere juntar en su equipo al máximo goleador de cada clase. ' +
      '«Si cada uno es el que más goles mete en su clase, seremos el mejor equipo del torneo, seguro», dice. Ninguno de ellos ha jugado nunca de portero ni de defensa.',
    opciones: ['falacia-de-composicion', 'generalizacion-apresurada', 'apelacion-a-la-autoridad'],
    correcta: 'falacia-de-composicion',
    explicacion:
      'Rubén pasa de lo que vale para cada jugador a lo que vale para el equipo entero. Pero un equipo también necesita defensa, portero y que los jugadores se entiendan: ser bueno por separado no garantiza jugar bien juntos. No es generalización apresurada: Rubén no saca una regla de pocos casos, sino que supone que el todo hereda la cualidad de sus partes. Tampoco es apelación a la autoridad: Rubén no se apoya en lo que diga ningún experto.',
  },
  {
    id: 'la-edad-del-castillo',
    caso:
      'De visita en un castillo, Marta dice que tiene unos 300 años y su primo Joel, que unos 900. ' +
      'Su amiga Julia los corta: «Ni para ti ni para ti: tendrá 600, y asunto arreglado». Junto a la puerta hay un cartel con la fecha en que se construyó, pero nadie lo lee.',
    opciones: ['falso-dilema', 'falso-termino-medio', 'apelacion-a-la-mayoria'],
    correcta: 'falso-termino-medio',
    explicacion:
      'Julia da por buena la cifra del medio solo por estar entre las otras dos. Pero la edad del castillo es un dato que se puede comprobar en el cartel, y si una de las dos cifras fuera la buena, la del medio estaría equivocada. No es falso dilema: nadie reduce las opciones a dos, al contrario, Julia se inventa una tercera. Ni apelación a la mayoría: nadie dice qué piensa la mayoría de la gente.',
  },
  {
    id: 'la-flecha-de-los-temas',
    caso:
      'En un juego de preguntas, una flecha giratoria elige el tema: hay seis temas y todos ocupan lo mismo en la rueda. ' +
      'Los temas que ya han salido no se quitan: siguen en la rueda. Sara quiere que salga Deportes, que es su favorito, pero no ha salido en las últimas ocho vueltas. «Pues la próxima es Deportes seguro», dice. «Ya le toca.»',
    opciones: ['generalizacion-apresurada', 'falacia-del-jugador', 'falacia-del-francotirador'],
    correcta: 'falacia-del-jugador',
    explicacion:
      'La flecha no recuerda lo que ha salido antes: en cada vuelta, Deportes tiene las mismas posibilidades que siempre, una de seis. Que lleve ocho vueltas sin salir no lo hace más probable. No es generalización apresurada: Sara no saca una regla de pocos casos (eso sería decir «Deportes nunca sale»); al contrario, espera que la racha se rompa. Ni falacia del francotirador: Sara no elige después los resultados que le encajan; solo espera que el azar «compense».',
  },
  {
    id: 'la-mente-abierta',
    caso:
      'Por la mañana, Irene ha dicho en clase que a ella le gusta tener la mente abierta. Por la tarde, Nico manda al grupo de clase una cadena: «Si no la reenvías a diez personas, tendrás mala suerte una semana». ' +
      'Irene le contesta que eso no tiene sentido. Nico: «¿No decías que tenías la mente abierta? Pues entonces tendrías que creértelo».',
    opciones: ['apelacion-a-la-mayoria', 'equivoco', 'pendiente-resbaladiza'],
    correcta: 'equivoco',
    explicacion:
      'Nico cambia el sentido de «mente abierta»: para Irene es estar dispuesta a escuchar ideas y pensarlas; para Nico, creerse cualquier cosa sin pruebas. Solo con ese cambio parece que Irene se contradice. No es apelación a la mayoría (nadie dice que mucha gente se lo crea) ni pendiente resbaladiza (no hay una cadena de consecuencias cada vez peores).',
  },
  {
    id: 'la-letra-de-mario',
    caso:
      'En clase eligen quién organizará la excursión de fin de curso: hay que hacer la lista de quién va, recoger las autorizaciones firmadas y avisar a todos de la hora de salida. ' +
      'Andrea propone a Mario: «Tiene la letra más bonita de toda la clase. Así que lo organizará mejor que nadie».',
    opciones: ['generalizacion-apresurada', 'non-sequitur', 'apelacion-a-la-autoridad'],
    correcta: 'non-sequitur',
    explicacion:
      'Puede que Mario tenga una letra preciosa, pero eso dice muy poco de si se acordará de recoger las autorizaciones o de avisar a todos a tiempo: la conclusión no sale de la razón. Como mucho, cuidar la letra sería una pista floja de que es cuidadoso, pero no basta para decir «mejor que nadie». No es generalización apresurada: Andrea no saca una regla a partir de unos pocos casos. Ni apelación a la autoridad: nadie cita a un experto ni a alguien famoso para respaldar la idea.',
  },
  {
    id: 'los-auriculares-del-youtuber',
    caso:
      'Un youtuber recomienda unos auriculares en un vídeo y no dice que la marca le ha pagado por anunciarlos. ' +
      'Cuando se lo reprochan en los comentarios, responde: «Son buenísimos: los uso a diario, la batería dura dos días y suenan de maravilla».',
    opciones: ['ad-hominem', 'conclusion-irrelevante', 'falso-dilema'],
    correcta: 'conclusion-irrelevante',
    explicacion:
      'Le reprochaban no avisar de que era publicidad pagada, y él demuestra otra cosa: que los auriculares son buenos. Aunque lo sean, el vídeo seguía sin decir que era un anuncio. No es falso dilema, porque no plantea solo dos salidas, ni ad hominem, porque no ataca a quien le critica: habla de los auriculares.',
  },
];

export const CASOS_POR_TANDA = 10;

/** Los casos repartidos en tandas (la tanda 1 es casosPractica[0..9], etc.). */
export const tandasPractica: CasoPractica[][] = Array.from(
  { length: Math.ceil(casosPractica.length / CASOS_POR_TANDA) },
  (_, i) => casosPractica.slice(i * CASOS_POR_TANDA, (i + 1) * CASOS_POR_TANDA),
);

/** Dirección de una tanda (numerada desde 1): /practica/ para la primera, /practica/tanda-N/ para las demás. */
export const urlTanda = (n: number) => (n === 1 ? '/practica/' : `/practica/tanda-${n}/`);

/** Dirección directa a un caso, en la página de su tanda (p. ej. /practica/tanda-2/#caso-metro-o-coche). */
export function urlCaso(id: string): string {
  const i = casosPractica.findIndex((c) => c.id === id);
  if (i < 0) throw new Error(`Práctica: no existe el caso «${id}».`);
  return `${urlTanda(Math.floor(i / CASOS_POR_TANDA) + 1)}#caso-${id}`;
}
