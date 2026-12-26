// Glosario: palabras básicas del pensamiento crítico (las usa /glosario/ y el recuadro
// «Palabras de esta ficha» de cada ficha, salvo los cuentos).
//
// Cada término puede enlazar a fichas reales («sección/id»): si una no existe, la compilación falla.
// Para el recuadro de las fichas, cada término se reconoce en el texto por su nombre y su plural
// (sin distinguir mayúsculas). Las palabras con otros significados corrientes («fuente» de agua,
// «muestra» del verbo mostrar, «prueba» del verbo probar…) y los términos compuestos tienen sus
// formas en `formasEspeciales`, al final de este archivo. Un término nuevo funciona sin tocar nada más.
//
// Qué términos salen en el recuadro «Palabras de esta ficha» (máximo 6, ver `palabrasDeFichas`):
// 1. Se buscan todos los términos que aparecen en el texto de la ficha. Se quita el que coincide con
//    el título de la propia ficha (en «Carga de la prueba» no aporta enseñar «Carga de la prueba»).
// 2. Se cuenta en cuántas fichas con recuadro sale cada término. Los que salen en más de la mitad
//    («Falacia», «Argumento», «Prueba»…) son «comunes»: casi todo el mundo los ve en todas partes.
// 3. Primero entran los términos específicos, empezando por los menos frecuentes en la web (los más
//    propios de esa ficha). Los comunes solo rellenan los huecos que queden: no quitan sitio a palabras
//    más útiles, pero una ficha con pocos términos sigue enseñando, por ejemplo, «Falacia» a quien no la
//    conozca.
// 4. Los elegidos se muestran en orden alfabético, como en /glosario/.
// Todo se calcula al compilar la web, así que se ajusta solo cuando se añaden fichas o términos.

export type Termino = {
  id: string;
  termino: string;
  definicion: string;
  ejemplo: string;
  mas?: string[];
};

export const terminos: Termino[] = [
  {
    id: 'a-ciegas',
    termino: 'A ciegas',
    definicion: 'Una prueba es «a ciegas» cuando quien la recibe no sabe qué le están dando o haciendo. Así es más difícil que lo que espera cambie el resultado. Si tampoco lo saben quienes la preparan y miden, se llama «doble ciego»: así no pueden dar pistas sin querer.',
    ejemplo: 'Para saber si alguien distingue dos refrescos, se le dan en vasos iguales, en un orden que no conoce. Si quien sirve los vasos tampoco sabe cuál es cuál, es doble ciego.',
    mas: ['historias/franklin-y-el-magnetismo-animal', 'historias/el-caballo-hans', 'historias/los-rayos-n'],
  },
  {
    id: 'analogia',
    termino: 'Analogía',
    definicion: 'Comparar dos cosas que se parecen en algo para explicar una de ellas o sacar una conclusión. Una analogía es buena si se parecen justo en lo que importa para lo que se quiere decir.',
    ejemplo: '«El corazón funciona como una bomba de agua» ayuda a entender que empuja la sangre. Pero no sirve para concluir que el corazón se arregla con una llave inglesa.',
    mas: ['falacias/falsa-equivalencia'],
  },
  {
    id: 'ancla',
    termino: 'Ancla',
    definicion: 'La primera cifra que oyes o ves antes de calcular algo que no sabes. Aunque no tenga nada que ver, tu respuesta suele quedarse cerca de ella, como un barco atado a su ancla.',
    ejemplo: 'Si alguien pregunta «¿cuesta más o menos de 100 €?», es fácil que tu cálculo acabe más alto que si hubiera dicho 10 €. Para evitarlo, piensa tu número antes de oír el suyo.',
    mas: ['sesgos/efecto-anclaje', 'recursos/el-bote-de-caramelos'],
  },
  {
    id: 'anecdota',
    termino: 'Anécdota',
    definicion: 'Un caso concreto que alguien cuenta porque le pasó a él o a alguien que conoce. Sirve para ilustrar una idea, pero un solo caso no basta para sacar una regla general.',
    ejemplo: '«Mi primo aprobó Mates sin estudiar, así que estudiar no hace falta». Es una anécdota: no dice nada de cuántos lo intentaron sin estudiar y suspendieron.',
    mas: ['falacias/generalizacion-apresurada', 'sesgos/sesgo-del-superviviente'],
  },
  {
    id: 'argumento',
    termino: 'Argumento',
    definicion: 'Una o varias razones que se dan para apoyar una idea. No es lo mismo que una pelea: es explicar por qué piensas algo.',
    ejemplo: '«Deberíamos llevar paraguas, porque el cielo está muy nublado y la previsión dice que lloverá».',
    mas: ['falacias/hombre-de-paja'],
  },
  {
    id: 'azar',
    termino: 'Azar',
    definicion: 'Lo que pasa por casualidad, sin que nada lo cause a propósito ni se pueda prever. Cuando hay muchos intentos, el azar también produce rachas y coincidencias que parecen tener un motivo.',
    ejemplo: 'Si tiras una moneda diez veces, puede salir cara cuatro veces seguidas. No significa que la moneda esté trucada: con suficientes tiradas, las rachas son normales.',
    mas: ['falacias/falacia-del-francotirador', 'falacias/causa-falsa'],
  },
  {
    id: 'brote',
    termino: 'Brote',
    definicion: 'Cuando una enfermedad aparece de golpe en muchas más personas de lo normal, en un mismo sitio y en poco tiempo. (Las plantas también echan brotes, pero aquí hablamos de enfermedades.)',
    ejemplo: 'Si muchos invitados de una misma boda se ponen malos de la tripa al día siguiente, es un brote. Los médicos preguntan qué comió cada uno para encontrar qué tenían en común los que enfermaron.',
    mas: ['historias/john-snow-y-el-colera', 'falacias/falacia-del-francotirador'],
  },
  {
    id: 'carga-de-la-prueba',
    termino: 'Carga de la prueba',
    definicion: 'Quien afirma algo es quien tiene que aportar pruebas. No vale decir «demuéstrame tú que no es verdad».',
    ejemplo: 'Si un amigo dice que su pulsera da suerte, le toca a él enseñar pruebas; no tienes que demostrar tú que no funciona.',
    mas: ['falacias/carga-de-la-prueba'],
  },
  {
    id: 'causa',
    termino: 'Causa',
    definicion: 'Lo que hace que algo ocurra. Que una cosa pase antes que otra no basta para saber que la ha provocado.',
    ejemplo: 'Apretar los frenos es la causa de que la bici se pare. Llevar calcetines rojos el día que ganas un partido no es la causa de ganar.',
    mas: ['falacias/causa-falsa', 'cuentos/el-gallo-ramon-y-el-sol'],
  },
  {
    id: 'conclusion',
    termino: 'Conclusión',
    definicion: 'La idea a la que se llega a partir de las razones de un argumento. Es lo que se quiere demostrar.',
    ejemplo: 'En «el suelo está mojado y hay charcos, así que ha llovido», la conclusión es «ha llovido». (Aunque también podrían haber regado la calle).',
    mas: ['falacias/peticion-de-principio'],
  },
  {
    id: 'contraargumento',
    termino: 'Contraargumento',
    definicion: 'Una razón que va en contra de un argumento. Pensar bien incluye buscar los contraargumentos a tus propias ideas.',
    ejemplo: '«Los deberes ayudan a repasar». Un contraargumento: «si son demasiados, quitan tiempo para descansar y jugar».',
    mas: ['falacias/hombre-de-paja'],
  },
  {
    id: 'correlacion',
    termino: 'Correlación',
    definicion: 'Cuando dos cosas suelen cambiar a la vez. Que vayan juntas no significa que una cause la otra: puede haber una tercera cosa detrás, o ser casualidad.',
    ejemplo: 'Los días que se venden más helados también hay más quemaduras de sol. Los helados no queman: las dos cosas aumentan porque hace calor.',
    mas: ['falacias/causa-falsa'],
  },
  {
    id: 'coste-hundido',
    termino: 'Coste hundido',
    definicion: 'Lo que ya has gastado (dinero, tiempo o esfuerzo) y no puedes recuperar decidas lo que decidas. Como no cambia, no debería pesar al elegir qué hacer a partir de ahora: lo que cuenta es lo que viene.',
    ejemplo: 'Pagaste la entrada de una película y a la media hora te aburre. Esos euros ya no vuelven, te quedes o te vayas. La pregunta útil es: ¿qué prefiero hacer con la hora y media que queda?',
    mas: ['sesgos/coste-hundido'],
  },
  {
    id: 'efecto-cuerno',
    termino: 'Efecto cuerno',
    definicion: 'El efecto halo al revés: un solo rasgo que no nos gusta de alguien o de algo hace que veamos peor todo lo demás, aunque no tenga nada que ver. También se llama «halo inverso».',
    ejemplo: 'Un compañero nuevo llega el primer día con la camiseta manchada, y desde entonces te parece que todo lo que propone en el trabajo de grupo es peor. La mancha no dice nada de sus ideas.',
    mas: ['sesgos/efecto-halo'],
  },
  {
    id: 'encuadre',
    termino: 'Encuadre',
    definicion: 'La forma de presentar una información: las palabras que se eligen, qué se pone delante o si se habla de lo que se gana o de lo que se pierde. Con los mismos datos, un encuadre distinto puede hacer que pensemos o elijamos distinto.',
    ejemplo: '«9 de cada 10 clientes recomiendan esta mochila» y «1 de cada 10 clientes no la recomienda» dicen lo mismo. Pero la primera frase anima a comprarla y la segunda hace pensar en las quejas. Truco: dale la vuelta a la frase. Si al girarla cambias de opinión, el encuadre te estaba empujando.',
    mas: ['sesgos/efecto-de-encuadre', 'falacias/apelacion-a-la-emocion'],
  },
  {
    id: 'endogrupo',
    termino: 'Endogrupo',
    definicion: 'El grupo al que sentimos que pertenecemos: «los nuestros». Puede ser la clase, el equipo, el barrio o los fans de algo. A los demás grupos se les llama exogrupos.',
    ejemplo: 'En un campamento te toca la cabaña azul por sorteo. Al día siguiente ya dices «los azules» como si fuera tu equipo de siempre: es tu endogrupo, aunque se haya formado por casualidad.',
    mas: ['sesgos/sesgo-de-grupo', 'sesgos/efecto-halo'],
  },
  {
    id: 'equilibrio-falso',
    termino: 'Equilibrio falso',
    definicion: 'Dar el mismo espacio o el mismo tiempo a dos posturas como si tuvieran el mismo apoyo, cuando una tiene muchas más pruebas que la otra. Parece justo, pero hace creer que los que saben del tema están divididos, cuando no lo están.',
    ejemplo: 'Un programa invita a una médica que explica lo que dicen cientos de estudios y a un invitado que solo trae su opinión, y los presenta como «dos puntos de vista igual de válidos».',
    mas: ['falacias/falsa-equivalencia'],
  },
  {
    id: 'experimento',
    termino: 'Experimento',
    definicion: 'Una prueba preparada para comprobar una idea: se cambia algo a propósito y se observa qué pasa. En los más sencillos se cambia una sola cosa y se deja todo lo demás igual, para saber a qué se debe el resultado.',
    ejemplo: 'Siembras semillas iguales en dos macetas, con la misma tierra y la misma agua, pero pones una al sol y otra a oscuras, para ver si la luz influye en cómo crecen.',
    mas: ['historias/el-caballo-hans', 'cuentos/el-gallo-ramon-y-el-sol'],
  },
  {
    id: 'experimento-natural',
    termino: 'Experimento natural',
    definicion: 'Una situación en la que, sin que nadie lo prepare, la vida real separa a las personas en grupos muy parecidos que solo se diferencian en una cosa. Comparar esos grupos ayuda a saber si esa cosa influye. Como nadie lo ha controlado, hay que comprobar bien que los grupos se parecen de verdad.',
    ejemplo: 'Por una avería, una parte de un pueblo se queda un mes sin farolas y la otra no. Si en las calles a oscuras hay más tropiezos de noche, y antes de la avería había los mismos en las dos partes, eso apunta a que la luz ayuda. Nadie apagó las farolas para averiguarlo.',
    mas: ['historias/john-snow-y-el-colera', 'falacias/causa-falsa'],
  },
  {
    id: 'falacia',
    termino: 'Falacia',
    definicion: 'Un error de razonamiento que hace que un argumento parezca convincente sin serlo. A veces es sin querer y a veces es un truco para convencer.',
    ejemplo: '«Este juego es el mejor porque lo tiene todo el mundo» suena bien, pero que sea popular no demuestra que sea el mejor.',
    mas: ['falacias/apelacion-a-la-mayoria', 'recursos/detectives-de-falacias'],
  },
  {
    id: 'falso-positivo',
    termino: 'Falso positivo',
    definicion: 'El resultado de una prueba o un detector que dice «sí» cuando la respuesta correcta es «no». El error contrario, decir «no» cuando es que sí, se llama «falso negativo».',
    ejemplo: 'El filtro marca como correo basura un mensaje de tu abuela: es un falso positivo. Si deja pasar un anuncio basura, es un falso negativo.',
    mas: ['sesgos/olvido-de-la-tasa-base'],
  },
  {
    id: 'fuente',
    termino: 'Fuente',
    definicion: 'El lugar o la persona de donde sale una información. Conviene preguntarse quién lo dice, cómo lo sabe y si tiene algún interés.',
    ejemplo: 'Un vídeo que dice «los científicos han descubierto…» sin decir quiénes ni dónde no te deja comprobar la fuente.',
    mas: ['recursos/tres-preguntas-antes-de-compartir', 'cuentos/la-morsa-que-nunca-vino'],
  },
  {
    id: 'generalizacion',
    termino: 'Generalización',
    definicion: 'Sacar una regla para muchos casos a partir de algunos. Es útil, pero si se hace con muy pocos casos se convierte en un error.',
    ejemplo: '«Dos perros me han ladrado, así que todos los perros son peligrosos» es generalizar demasiado rápido.',
    mas: ['falacias/generalizacion-apresurada', 'cuentos/la-encuesta-del-brocoli'],
  },
  {
    id: 'grupo-de-control',
    termino: 'Grupo de control',
    definicion: 'En un experimento, el grupo al que no se le aplica lo que se quiere probar. Sirve para comparar y ver si el cambio se debe de verdad a eso.',
    ejemplo: 'Para saber si un abono ayuda a crecer a las plantas, se abona la mitad y la otra mitad no. Esa otra mitad es el grupo de control.',
  },
  {
    id: 'hecho-y-opinion',
    termino: 'Hecho y opinión',
    definicion: 'Una afirmación sobre un hecho se puede comprobar, y resulta verdadera o falsa. Una opinión expresa lo que alguien piensa o siente, y otra persona puede pensar distinto.',
    ejemplo: '«El partido terminó 2 a 1» es un hecho. «Fue el partido más emocionante del año» es una opinión.',
    mas: ['cuentos/los-dos-tarros-de-la-rana-rita'],
  },
  {
    id: 'heuristica',
    termino: 'Heurística',
    definicion: 'Un atajo mental: una regla rápida que usamos para decidir sin pararnos a pensar despacio. Ahorra tiempo y muchas veces funciona bien, pero en algunos casos nos lleva a equivocarnos sin darnos cuenta.',
    ejemplo: 'Pensar que algo es frecuente porque te vienen a la cabeza muchos casos es una heurística. Suele funcionar, pero falla si esos casos los recuerdas porque salieron mucho en las noticias.',
    mas: ['sesgos/sesgo-de-disponibilidad', 'sesgos/efecto-anclaje'],
  },
  {
    id: 'hipotesis',
    termino: 'Hipótesis',
    definicion: 'Una posible explicación que todavía hay que comprobar. Una buena hipótesis se puede poner a prueba y podría resultar falsa.',
    ejemplo: '«Creo que la planta se ha puesto amarilla porque le falta luz». Para comprobarlo, la pones junto a la ventana y observas qué pasa.',
    mas: ['historias/el-caballo-hans'],
  },
  {
    id: 'mediana',
    termino: 'Mediana',
    definicion: 'El número que queda justo en el centro cuando ordenas todos los datos de menor a mayor. Si quedan dos en el centro, es el que está a mitad de camino entre ellos. A diferencia de la media, no se descoloca por un dato muy raro.',
    ejemplo: 'Cinco amigos estiman los caramelos de un bote: 90, 120, 150, 160 y 2.000. La mediana es 150. La media sería 504, porque el 2.000 tira de ella hacia arriba.',
    mas: ['recursos/el-bote-de-caramelos', 'sesgos/efecto-anclaje'],
  },
  {
    id: 'muestra',
    termino: 'Muestra',
    definicion: 'La parte de un grupo que se estudia para sacar conclusiones sobre el grupo entero. Para que sirva, tiene que parecerse al grupo entero (ser representativa) y no ser demasiado pequeña.',
    ejemplo: 'Si para saber el deporte favorito del colegio solo preguntas al equipo de baloncesto, tu muestra no representa a todo el colegio.',
    mas: ['cuentos/la-encuesta-del-brocoli', 'sesgos/sesgo-del-superviviente'],
  },
  {
    id: 'patron',
    termino: 'Patrón',
    definicion: 'Algo que se repite, o dos cosas que suelen ir juntas. Conocer un patrón nos ayuda a prever lo que vendrá. Nuestra mente encuentra patrones muy deprisa, a veces incluso donde solo hay azar.',
    ejemplo: '«Cada vez que se nubla así, llueve» es un patrón útil si lo has comprobado muchas veces. «Cuando llevo los calcetines verdes, gano», aunque haya pasado dos o tres veces, seguramente es casualidad.',
    mas: ['falacias/falacia-del-francotirador', 'cuentos/el-gallo-ramon-y-el-sol'],
  },
  {
    id: 'placebo',
    termino: 'Placebo',
    definicion: 'Algo que parece un tratamiento pero no tiene nada que pueda actuar, como una pastilla de azúcar. En los experimentos sirve para comparar: muchas personas mejoran de todos modos, porque esperan mejorar o porque el malestar se pasa solo. Esperar mejorar puede cambiar sobre todo cómo nos sentimos (cuánto nos duele algo), pero no cura enfermedades.',
    ejemplo: 'Para probar una pastilla contra el dolor de cabeza, unos investigadores reparten a adultos voluntarios en dos grupos: uno toma la de verdad y otro una igual pero de azúcar, sin saber cuál le toca. Si los dos mejoran igual, la pastilla no aporta nada más.',
    mas: ['historias/franklin-y-el-magnetismo-animal'],
  },
  {
    id: 'premisa',
    termino: 'Premisa',
    definicion: 'Cada una de las razones de las que parte un argumento. Si una premisa es falsa, la conclusión puede fallar aunque el razonamiento parezca correcto.',
    ejemplo: 'En «o vamos al cine o nos aburrimos toda la tarde», la premisa escondida es que solo hay dos opciones. Y hay muchas más.',
    mas: ['falacias/falso-dilema', 'falacias/peticion-de-principio'],
  },
  {
    id: 'presuposicion',
    termino: 'Presuposición',
    definicion: 'Lo que una frase o una pregunta da por hecho sin decirlo. Es normal cuando los dos ya estáis de acuerdo en ello; se convierte en trampa cuando lo que se da por hecho no está demostrado.',
    ejemplo: '«¿Has terminado ya los deberes?» da por hecho que tenías deberes. «¿Por qué has vuelto a dejar la luz encendida?» da por hecho que fuiste tú y que no es la primera vez, y eso habría que comprobarlo.',
    mas: ['falacias/pregunta-compleja'],
  },
  {
    id: 'prueba',
    termino: 'Prueba (o evidencia)',
    definicion: 'Los datos o las observaciones que apoyan o desmienten una idea. Unas pruebas son más fuertes que otras: no es lo mismo «lo he medido» que «me lo contó un primo».',
    ejemplo: 'Para saber quién se comió las galletas, las migas en la camiseta de alguien son una pista mejor que «tiene cara de culpable».',
    mas: ['cuentos/el-bocadillo-de-la-osa-olga', 'historias/el-hombre-de-piltdown'],
  },
  {
    id: 'razonamiento-circular',
    termino: 'Razonamiento circular',
    definicion: 'Un argumento que da como razón lo mismo que quiere demostrar, dicho con otras palabras. Parece que avanza, pero vuelve al punto de partida.',
    ejemplo: '«Este libro es el más divertido porque ningún otro libro es tan divertido». La razón y la conclusión dicen lo mismo.',
    mas: ['falacias/peticion-de-principio'],
  },
  {
    id: 'refutar',
    termino: 'Refutar',
    definicion: 'Demostrar con razones o pruebas que una idea o un argumento es incorrecto. Se refuta lo que alguien dice, no a la persona.',
    ejemplo: 'Si alguien dice que el agua siempre hierve a la misma temperatura, puedes refutarlo explicando que en lo alto de una montaña hierve a menos grados.',
    mas: ['falacias/ad-hominem', 'falacias/tu-quoque'],
  },
  {
    id: 'regresion-a-la-media',
    termino: 'Regresión a la media',
    definicion: 'Cuando algo depende en parte del azar, a un resultado muy extremo suele seguirle otro más cercano a lo normal. Ese regreso a lo normal no necesita una causa especial: la buena (o mala) suerte de la primera vez no suele repetirse.',
    ejemplo: 'Un jugador que hace el mejor partido de su vida suele jugar peor el siguiente, aunque siga igual de en forma. Si justo en ese partido estrena botas nuevas, es fácil echarles la culpa a las botas. Y al revés: tras un partido malísimo, lo normal es mejorar aunque no se haga nada.',
    mas: ['sesgos/olvido-de-la-regresion-a-la-media', 'sesgos/efecto-dunning-kruger', 'falacias/causa-falsa'],
  },
  {
    id: 'retrospectivo',
    termino: 'Retrospectivo',
    definicion: 'Que mira hacia atrás, a lo que ya pasó. Cuando ya sabemos cómo acabó algo, solemos creer que era más fácil de adivinar de lo que era en realidad: eso es el sesgo retrospectivo.',
    ejemplo: 'Cuando el partido ya ha terminado, alguien dice: «Se veía venir que ganaríamos». Pero antes del partido no lo tenía tan claro.',
    mas: ['sesgos/sesgo-retrospectivo'],
  },
  {
    id: 'sesgo-cognitivo',
    termino: 'Sesgo cognitivo',
    definicion: 'Una tendencia de la mente a equivocarse una y otra vez en la misma dirección, normalmente sin darnos cuenta. Nos pasa a todos.',
    ejemplo: 'Si crees que tu equipo es el mejor, te fijas más en sus victorias y te olvidas de sus derrotas.',
    mas: ['sesgos/sesgo-de-confirmacion', 'sesgos/efecto-anclaje', 'sesgos/sesgo-de-disponibilidad', 'libros/pensar-rapido-pensar-despacio'],
  },
  {
    id: 'sucesos-independientes',
    termino: 'Sucesos independientes',
    definicion: 'Dos cosas que pasan al azar son independientes cuando lo que sale en una no cambia las posibilidades de la otra. La moneda o el dado no «recuerdan» lo que salió antes.',
    ejemplo: 'Si una moneda ha salido cara tres veces seguidas, en la siguiente tirada sigue teniendo las mismas posibilidades de salir cara que de salir cruz.',
    mas: ['falacias/falacia-del-jugador', 'falacias/falacia-del-francotirador'],
  },
];

// Formas concretas para los términos ambiguos o compuestos (ver la explicación de arriba).
const formasEspeciales: Record<string, string[]> = {
  'falso-positivo': ['falso positivo', 'falsos positivos'],
  causa: ['causas', 'la causa', 'una causa', 'causa falsa'],
  fuente: ['fuentes de información', 'fuente de información', 'fuente fiable', 'fuentes fiables'],
  'hecho-y-opinion': ['hecho y opinión', 'hechos y opiniones'],
  muestra: ['muestras', 'la muestra', 'muestra pequeña', 'muestra representativa'],
  patron: ['patrones', 'un patrón', 'el patrón'],
  prueba: ['pruebas', 'evidencia', 'evidencias'],
  refutar: ['refutar', 'refutarlo', 'refutarla', 'refutó', 'refuta'],
  'sesgo-cognitivo': ['sesgo cognitivo', 'sesgos cognitivos'],
  'razonamiento-circular': ['razonamiento circular', 'razonamientos circulares'],
  'carga-de-la-prueba': ['carga de la prueba'],
  'equilibrio-falso': ['equilibrio falso'],
  'grupo-de-control': ['grupo de control', 'grupos de control'],
  'experimento-natural': ['experimento natural', 'experimentos naturales'],
  'coste-hundido': ['coste hundido', 'costes hundidos'],
  'a-ciegas': ['a ciegas', 'doble ciego'],
  'regresion-a-la-media': ['regresión a la media'],
  // «Independiente» sola también es una persona o una fuente independiente: solo cuentan las formas del azar.
  'sucesos-independientes': ['sucesos independientes', 'suceso independiente', 'son independientes', 'no son independientes'],
  endogrupo: ['endogrupo', 'endogrupos', 'endogrupal', 'endogrupales'],
  // «Brote» sola también es el de una planta: solo se reconocen formas que hablan de enfermedades
  // o de un brote ya mencionado («el brote», «del brote»).
  brote: ['brote de cólera', 'brotes de cólera', 'brote de una enfermedad', 'brotes de enfermedades', 'el brote', 'del brote'],
};

const plural = (t: string) => (/[aeiouáéó]$/.test(t) ? `${t}s` : `${t}es`);
const sinTildeFinal = (t: string) => t.replace(/ó(n)$/, 'o$1').replace(/í(s)$/, 'i$1');

function formasDe(t: Termino): string[] {
  if (formasEspeciales[t.id]) return formasEspeciales[t.id];
  const base = t.termino.toLowerCase();
  // «Hipótesis» no cambia en plural; «conclusión» → «conclusiones» (pierde la tilde).
  if (/s$/.test(base)) return [base];
  return [base, plural(sinTildeFinal(base))];
}

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Texto legible de una ficha: sin HTML, sin direcciones de enlaces ni marcas de Markdown. Los espacios y
// saltos de línea seguidos se juntan en uno, para que un término de varias palabras se reconozca aunque
// el Markdown lo parta en dos líneas o lleve un enlace en medio («no son [independientes](…)»).
const limpiar = (t: string) =>
  t
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#>*_~`\[\]|]/g, ' ')
    .replace(/\s+/g, ' ');

/**
 * Términos del glosario que aparecen en un texto, en el orden en que salen por primera vez.
 * Si un término solo aparece dentro de otro más largo («experimento» dentro de «experimento
 * natural», «prueba» dentro de «carga de la prueba»), no cuenta: solo cuenta el largo.
 */
export function terminosEn(texto: string): Termino[] {
  const limpio = limpiar(texto);
  // Todas las apariciones de cada término (inicio y fin en el texto).
  const apariciones = terminos.map((t) => {
    const trozos: { ini: number; fin: number }[] = [];
    for (const forma of formasDe(t)) {
      const re = new RegExp(`(?<![\\p{L}\\p{N}])${escapar(forma)}(?![\\p{L}\\p{N}])`, 'giu');
      for (const m of limpio.matchAll(re)) trozos.push({ ini: m.index!, fin: m.index! + m[0].length });
    }
    return { t, trozos };
  });
  const dentroDeOtro = (yo: Termino, a: { ini: number; fin: number }) =>
    apariciones.some(
      (o) =>
        o.t !== yo &&
        o.trozos.some((b) => b.ini <= a.ini && b.fin >= a.fin && b.fin - b.ini > a.fin - a.ini),
    );
  const hallados: { t: Termino; pos: number }[] = [];
  for (const { t, trozos } of apariciones) {
    const validos = trozos.filter((a) => !dentroDeOtro(t, a)).map((a) => a.ini);
    if (validos.length > 0) hallados.push({ t, pos: Math.min(...validos) });
  }
  return hallados.sort((a, b) => a.pos - b.pos).map((h) => h.t);
}

// Para comparar sin mayúsculas ni tildes («Generalización» = «generalizacion»).
const normal = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

/**
 * Elige los términos del recuadro «Palabras de esta ficha» de cada ficha (reglas en la cabecera
 * de este archivo). Recibe todas las fichas con recuadro y devuelve, para cada `clave`, su lista.
 */
export function palabrasDeFichas(
  fichas: { clave: string; titulo: string; texto: string }[],
  max = 6,
): Map<string, Termino[]> {
  // 1. Términos de cada ficha, sin el que repite su título.
  const halladosPorFicha = fichas.map((f) => ({
    clave: f.clave,
    hallados: terminosEn(f.texto).filter((t) => normal(t.termino) !== normal(f.titulo)),
  }));

  // 2. En cuántas fichas sale cada término; cuentan las fichas que tienen al menos uno.
  const conRecuadro = halladosPorFicha.filter((f) => f.hallados.length > 0).length;
  const veces = new Map<string, number>();
  for (const f of halladosPorFicha) for (const t of f.hallados) veces.set(t.id, (veces.get(t.id) ?? 0) + 1);
  const esComun = (t: Termino) => (veces.get(t.id) ?? 0) > conRecuadro / 2;

  // 3. Primero los específicos (los menos frecuentes antes) y, si queda sitio, los comunes.
  //    Con la misma frecuencia, va antes el que sale antes en el texto (el orden de `hallados`).
  const porFrecuencia = (lista: Termino[]) =>
    [...lista].sort((a, b) => (veces.get(a.id) ?? 0) - (veces.get(b.id) ?? 0));
  const resultado = new Map<string, Termino[]>();
  for (const f of halladosPorFicha) {
    const especificos = porFrecuencia(f.hallados.filter((t) => !esComun(t)));
    const comunes = porFrecuencia(f.hallados.filter(esComun));
    const elegidos = [...especificos, ...comunes].slice(0, max);
    // 4. Se muestran en orden alfabético.
    resultado.set(f.clave, elegidos.sort((a, b) => a.termino.localeCompare(b.termino, 'es')));
  }
  return resultado;
}
