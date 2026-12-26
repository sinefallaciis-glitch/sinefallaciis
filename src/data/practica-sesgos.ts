// Casos del ejercicio «¿Qué sesgo es?»: tanda 1 en /practica/sesgos/ y tanda 2 (más sutil) en /practica/sesgos/tanda-2/.
//
// Mismo formato que src/data/practica.ts, pero opciones y correcta son slugs de src/content/sesgos/.
// Cada caso ilustra UN sesgo, de forma que ninguna de las otras dos opciones sea defendible.
// Pares que se confunden y no deben ir juntos como opciones si el caso admite las dos:
//   confirmación / disponibilidad, superviviente / disponibilidad, anclaje / encuadre, retrospectivo / confirmación, tasa base / confirmación.

import type { CasoPractica } from './practica';

export const casosSesgos: CasoPractica[] = [
  {
    id: 'el-libro-de-carla',
    caso:
      'Carla se compró por 18 € el primer libro de una saga de fantasía. Lleva 120 páginas y se aburre tanto que cada noche lo abre sin ganas y apenas avanza. ' +
      '«Me costó mi dinero: me lo termino aunque tarde dos meses». Mientras, en la estantería esperan dos libros que le apetecen muchísimo.',
    opciones: ['sesgo-de-confirmacion', 'coste-hundido', 'efecto-anclaje'],
    correcta: 'coste-hundido',
    explicacion:
      'Los 18 € ya están gastados, lo termine o no. Lo que decide ahora es en qué pasa sus próximas noches de lectura: ¿le compensa seguir con este o empezar uno de los que le apetecen? Puede dejarlo, prestarlo o cambiarlo. No es efecto anclaje: el precio no le sirve para calcular ninguna otra cifra, sino que la ata a una decisión pasada.',
  },
  {
    id: 'los-comics-de-valeria',
    caso:
      'Valeria va a vender sus cómics viejos en el mercadillo solidario del cole. Pensaba pedir 1 € por cada uno. ' +
      'Esa mañana, su primo le enseña una noticia: un cómic antiguo de superhéroes se ha subastado por 2.000 €. ' +
      'Valeria cambia las etiquetas a 8 € y aun así le parecen una ganga.',
    opciones: ['efecto-anclaje', 'efecto-de-encuadre', 'efecto-halo'],
    correcta: 'efecto-anclaje',
    explicacion:
      'Una cifra que no tiene nada que ver con sus cómics (la de una pieza rarísima de coleccionista) se le ha quedado pegada y ha arrastrado sus precios hacia arriba. Al lado de 2.000 €, 8 € parece poco; al lado de lo que suele costar un cómic usado en un mercadillo, es mucho. Para poner precio, mejor mirar a cuánto se venden cómics parecidos de segunda mano. No es efecto de encuadre: nadie le ha contado el mismo dato de otra forma; es una cifra ajena que le sirve de punto de partida.',
  },
  {
    id: 'la-academia-de-ingles',
    caso:
      'Andrea duda si apuntarse a una academia de inglés para preparar el examen oficial. Su prima le cuenta: «Allí aprueba el 80 %», y Andrea piensa: «¡Me apunto!». ' +
      'Al día siguiente, un vecino le dice de la misma academia: «Ojo, que allí suspende uno de cada cinco». Y a Andrea se le quitan las ganas.',
    opciones: ['efecto-anclaje', 'coste-hundido', 'efecto-de-encuadre'],
    correcta: 'efecto-de-encuadre',
    explicacion:
      'Que aprueben 80 de cada 100 y que suspenda uno de cada cinco es exactamente el mismo dato: solo cambia si se cuenta lo bueno o lo malo. Andrea puede darle la vuelta a la frase cada vez que oiga un porcentaje y decidir por lo que importa: el precio, el horario, cómo explican los profesores o cómo les va a los alumnos de otras academias. No es efecto anclaje: ninguna cifra le sirve de punto de partida para calcular otra; es la misma cifra contada de dos maneras.',
  },
  {
    id: 'el-bote-del-equipo',
    caso:
      'El equipo de fútbol sala de Claudia tiene que elegir quién guarda el bote para la cena de fin de temporada: cada jugadora pone 10 € al mes. ' +
      'Casi todas votan a Vera, que llegó al equipo este año: «Es la máxima goleadora de la liga. Con lo bien que juega, seguro que lleva las cuentas perfectas».',
    opciones: ['sesgo-de-disponibilidad', 'efecto-halo', 'sesgo-de-confirmacion'],
    correcta: 'efecto-halo',
    explicacion:
      'Meter goles es un mérito enorme, pero no tiene nada que ver con apuntar pagos ni guardar dinero: el brillo del campo se extiende a algo distinto. El equipo podría preguntarse quién es ordenada con el dinero o quién lo ha hecho bien otras veces, y apuntar las cuentas en una hoja que vean todas. No es sesgo de confirmación: nadie tenía antes una idea sobre Vera y las cuentas que ahora quiera confirmar; es una cualidad que tiñe otra que no tiene que ver.',
  },
  {
    id: 'los-calcetines-de-german',
    caso:
      'Germán está convencido de que sus calcetines naranjas le dan suerte en baloncesto. Si su equipo gana con ellos puestos: «¿Veis? Los calcetines». ' +
      'Si pierde con ellos: «Es que hoy el árbitro estaba fatal». Y si gana sin ellos: «Hoy hemos tenido suerte, nada más».',
    opciones: ['sesgo-de-confirmacion', 'sesgo-de-disponibilidad', 'efecto-de-encuadre'],
    correcta: 'sesgo-de-confirmacion',
    explicacion:
      'Germán ya tiene una idea y explica cada resultado de forma que encaje con ella: lo que le da la razón cuenta como prueba y lo que se la quita, como excepción. Podría hacer la prueba en serio: apuntar todos los partidos, con y sin calcetines, y contar al final de la temporada. No es sesgo de disponibilidad: el problema no es qué recuerda con más facilidad, sino cómo interpreta cada partido en el momento.',
  },
  {
    id: 'el-examen-de-mates',
    caso:
      'Después del examen de mates, en el grupo de la clase no paran los audios y los memes de quienes creen que les ha salido fatal. Los demás casi no escriben. ' +
      'A Lola le ha salido bastante bien, pero le dice a su padre: «Ha suspendido casi toda la clase». Una semana después salen las notas: han suspendido 4 de 26.',
    opciones: ['efecto-de-encuadre', 'sesgo-retrospectivo', 'sesgo-de-disponibilidad'],
    correcta: 'sesgo-de-disponibilidad',
    explicacion:
      'Lola calcula cuántos han suspendido por lo que más ha visto y oído, no por un dato. Quienes están preocupados hacen mucho ruido y nadie escribe «a mí me ha salido normal». Antes de decir «casi todos», podría preguntarse: ¿cuántos han escrito de verdad? ¿Y cuántos somos en clase? No es sesgo retrospectivo: Lola no dice después que el resultado se veía venir; se equivoca al calcular antes de tenerlo.',
  },
  {
    id: 'la-encuesta-de-baile',
    caso:
      'En junio, la academia de baile del barrio pregunta a sus alumnos qué tal el curso, y al 95 % le encanta. Lo pone en un cartel. ' +
      'Jimena lo lee y piensa: «Si le encanta a casi todo el mundo, me apunto». En septiembre se habían apuntado 40 alumnos; en junio quedaban 22.',
    opciones: ['efecto-anclaje', 'sesgo-del-superviviente', 'coste-hundido'],
    correcta: 'sesgo-del-superviviente',
    explicacion:
      'La encuesta solo pregunta a quienes siguen. Los 18 que lo dejaron por el camino, quizá porque no les gustaba, no salen en el cartel. Ese 95 % de 22 son unos 21 alumnos: más o menos la mitad de los 40 que empezaron. Jimena podría preguntar: «¿Cuántos empezaron y por qué se fueron los que se fueron?», o pedir una clase de prueba. No es efecto anclaje: el 95 % no le sirve de punto de partida para calcular otra cifra; el problema es a quién se le preguntó.',
  },
  {
    id: 'la-tienda-de-juegos',
    caso:
      'En marzo abre una tienda de juegos de mesa en la calle de Sergio. Su padre comenta: «Buena idea: por aquí pasa muchísima gente». ' +
      'En septiembre la tienda cierra. Al ver el cartel, el padre dice muy seguro: «Estaba cantado. ¿Quién va a comprar juegos de mesa hoy en día, con tanto móvil?». ' +
      'Los móviles ya existían en marzo.',
    opciones: ['sesgo-retrospectivo', 'efecto-halo', 'coste-hundido'],
    correcta: 'sesgo-retrospectivo',
    explicacion:
      'Saber cómo ha acabado hace que el padre de Sergio vea el cierre como evidente y se olvide de que en marzo le parecía un acierto. Con lo que se sabía entonces, la tienda podía salir bien o mal; puede haber cerrado por la competencia de las pantallas, por el alquiler o por otra cosa. Una buena pregunta es: «¿Qué pensaba yo antes de saber el final?». No es coste hundido: nadie sigue con nada por lo ya gastado; lo que cambia es cómo se recuerda lo que parecía probable.',
  },
  {
    id: 'el-plan-de-la-excursion',
    caso:
      'Para la excursión de fin de curso, cada clase de 3.º cuelga en el pasillo un cartel sin firmar con su plan, y luego vota todo el curso. ' +
      'Irene estuvo con gripe la semana en que su clase preparó el cartel. Lee el de ir a un parque de aventuras y dice: «Qué plan más visto». ' +
      'Por la tarde se entera de que ese cartel es el de su clase, 3.º C. Al día siguiente lo relee y ya le parece otro: «Es el más divertido con diferencia. ¿Cómo no lo vi ayer?».',
    opciones: ['efecto-halo', 'sesgo-de-grupo', 'sesgo-del-superviviente'],
    correcta: 'sesgo-de-grupo',
    explicacion:
      'El plan es exactamente el mismo; lo único que ha cambiado es saber que es de «los suyos». Irene podría hacer lo que hizo sin querer el primer día: leer los carteles sin mirar de quién son y votar el que mejor le parezca por lo que propone (precio, distancia, qué se hace allí). No es efecto halo: no hay ninguna cualidad de una persona que tiña las demás; lo que pesa es a qué grupo pertenece el plan.',
  },
  {
    id: 'el-torneo-de-ajedrez',
    caso:
      'Daniela lleva tres semanas aprendiendo ajedrez con una aplicación. Ya le gana a su hermano pequeño y a la aplicación en nivel fácil. ' +
      'Se apunta al torneo abierto del club de su barrio, donde juega gente que lleva años: «Seguro que quedo en la mitad de arriba, ya controlo bastante». ' +
      'Todavía no ha jugado nunca contra nadie del club.',
    opciones: ['efecto-anclaje', 'efecto-dunning-kruger', 'coste-hundido'],
    correcta: 'efecto-dunning-kruger',
    explicacion:
      'Con tres semanas de práctica, Daniela aún no tiene con qué medir su nivel: no ve los errores que un jugador del club detectaría en cada partida, así que no sabe lo que le falta. Una sola persona no demuestra el efecto (es un patrón que se ve al comparar a muchas), pero su caso encaja con lo que describe. Podría jugar antes unas partidas amistosas en el club o pedir a alguien que repase sus partidas con ella, y apuntarse al torneo para aprender, no para ganar. No es efecto anclaje: ninguna cifra le sirve de punto de partida; el problema es que le faltan referencias para juzgarse.',
  },  {
    id: 'el-informe-de-la-letra',
    caso:
      'Lucía, de 16 años, encuentra una web que «analiza tu personalidad por tu letra». Sube una foto de una frase escrita a mano y a los dos minutos recibe un informe: ' +
      '«Eres una persona creativa, aunque a veces te frena el miedo a equivocarte. Te gusta estar con gente, pero valoras tus momentos de soledad». ' +
      'Se lo enseña a su madre: «¡Es increíble, me ha clavado!». Su hermano sube una nota que escribió su abuelo y le llega casi el mismo texto.',
    opciones: ['efecto-anclaje', 'efecto-barnum', 'sesgo-del-superviviente'],
    correcta: 'efecto-barnum',
    explicacion:
      'Las frases del informe son vagas, halagadoras y de doble cara («te gusta estar con gente, pero valoras la soledad»): valen para casi cualquiera, y por eso Lucía se reconoce en ellas. Lo que le pasó a su hermano es la mejor prueba: si la letra del abuelo da casi el mismo resultado, el texto no sale de la letra. Lucía podría preguntarse qué frase del informe podría haber fallado, o comparar varios informes sin saber de quién es cada uno. No es sesgo del superviviente: no se trata de fijarse solo en los casos que quedan tras una criba, sino de sentir como personal una descripción que vale para todos.',
  },
  {
    id: 'la-encuesta-de-tutoria',
    caso:
      'En tutoría, la profesora explica cinco sesgos y pide a cada alumno que puntúe del 1 al 10 cuánto le afectan a él y cuánto al resto de la clase. ' +
      'Nico se pone un 2 y a la clase un 7: «Yo es que lo pienso todo mucho; los demás se dejan llevar más». Al recoger los papeles, casi todos han hecho lo mismo que él.',
    opciones: ['sesgo-de-grupo', 'punto-ciego-del-sesgo', 'efecto-anclaje'],
    correcta: 'punto-ciego-del-sesgo',
    explicacion:
      'Nico, como casi toda la clase, ve los sesgos mucho más en los demás que en sí mismo. Pero si casi todos se ponen por debajo del resto, alguien se equivoca: no pueden estar casi todos por debajo de la media de su propia clase. Una pregunta útil: «¿Qué haría yo para comprobar si me afectan, en vez de fiarme de lo que siento?». No es sesgo de grupo: «los demás» son su propia clase, no un grupo rival; lo que cambia es mirarse a uno mismo o mirar a otros.',
  },
  {
    id: 'la-joroba-del-camello',
    caso:
      'Para el trabajo sobre animales del desierto, Maya escribe: «Los camellos guardan agua en la joroba». El profesor le pregunta dónde lo ha leído. ' +
      '«En ningún sitio concreto, pero lo he oído un montón de veces: en unos dibujos, a mi abuelo, en un concurso de la tele… Si me suena tanto, será verdad». ' +
      'Al buscarlo en la enciclopedia de clase, descubre que la joroba guarda sobre todo grasa.',
    opciones: ['sesgo-de-confirmacion', 'efecto-de-verdad-ilusoria', 'efecto-anclaje'],
    correcta: 'efecto-de-verdad-ilusoria',
    explicacion:
      'Maya confunde «me suena» con «es cierto»: ha oído la frase muchas veces, pero nunca ha visto una prueba, y ni siquiera recuerda bien quién se la dijo. Antes de escribir un dato, ayuda preguntarse: ¿de dónde lo sé? ¿Lo he comprobado o solo lo he oído muchas veces? No es sesgo de confirmación: Maya no tenía una idea que quisiera defender ni buscó solo lo que le daba la razón; ha sido la repetición la que ha hecho que la frase le pareciera cierta.',
  },
  {
    id: 'el-arco-de-la-biblioteca',
    caso:
      'La biblioteca del instituto estrena un arco que pita si alguien sale con un libro sin registrar. «Es buenísimo: solo pita sin motivo con 1 de cada 20 personas», explica el conserje. ' +
      'Cada día pasan 400 personas y, antes de poner el arco, solo faltaban unos dos libros al mes. Sale Darío y el arco pita. «Si casi nunca falla, algo te llevas», le dice el conserje.',
    opciones: ['sesgo-de-disponibilidad', 'olvido-de-la-tasa-base', 'sesgo-retrospectivo'],
    correcta: 'olvido-de-la-tasa-base',
    explicacion:
      'El conserje piensa en lo poco que falla el arco y se olvida de lo raro que es que alguien se lleve un libro. Con 400 personas al día, 1 de cada 20 son unos 20 pitidos sin motivo cada día; libros que faltaban antes del arco, unos dos al mes. Casi todos los pitidos son errores del arco. Mirar la mochila de Darío tiene sentido; darlo por culpable, no. No es sesgo de disponibilidad: no calcula con los casos que más recuerda, sino con un dato verdadero al que le falta otro.',
  },
  {
    id: 'el-boton-de-rosa',
    caso:
      'Rosa tiene una tienda en internet. Las ventas suben y bajan: unas semanas recibe 40 pedidos y otras, 60. Esta semana solo han llegado 22, su peor semana del año. ' +
      'Cambia el color del botón de «Comprar» y, a la semana siguiente, recibe 48. «¡El problema era el botón!», dice.',
    opciones: ['efecto-halo', 'olvido-de-la-regresion-a-la-media', 'sesgo-de-grupo'],
    correcta: 'olvido-de-la-regresion-a-la-media',
    explicacion:
      'Con 48 pedidos, Rosa ha vuelto a una semana de las de siempre. Después de la peor semana del año, eso era lo más probable también con el botón antiguo. Quizá el color ayude, pero así no se sabe: podría enseñar cada botón a la mitad de los clientes, al azar, y comparar. No es efecto halo: Rosa no se deja llevar por una buena impresión general, sino por un cambio que llegó justo después de una semana muy mala.',
  },
];

// Tanda 2 (/practica/sesgos/tanda-2/, 17-12-2026): otro caso por sesgo, más sutil (sin la frase que delata el truco).
// Añadir casos nuevos AL FINAL: el Reto del día (src/data/reto.ts) los usa en este orden.
export const casosSesgosTanda2: CasoPractica[] = [
  {
    id: 'el-movil-de-carmen',
    caso:
      'En septiembre, Carmen le pregunta a su hermano Luis si compra ya el móvil que quiere. Luis le contesta por WhatsApp: «Cómpralo ya, que no va a bajar». ' +
      'Tres semanas después, sin ninguna campaña de por medio, el mismo móvil aparece 60 € más barato. Luis: «Tendrías que haber esperado, estaba clarísimo que lo iban a rebajar».',
    opciones: ['efecto-anclaje', 'sesgo-retrospectivo', 'coste-hundido'],
    correcta: 'sesgo-retrospectivo',
    explicacion:
      'Ahora que sabe que hubo rebaja, Luis la ve como algo evidente y parece haber olvidado que en septiembre pensaba lo contrario. Con lo que se sabía entonces, el precio podía bajar o no, y él mismo apostaba a que no. El chat de septiembre es justo lo que ayuda: apuntar lo que uno cree antes de saber el final y compararlo después. No es efecto anclaje: hay dos precios, pero ninguno arrastra un cálculo de Luis; lo que cambia es cómo recuerda lo que parecía probable.',
  },
  {
    id: 'la-tienda-de-las-cajas',
    caso:
      'Sofía sigue en redes a una tienda online de ropa. Su web es preciosa y en sus vídeos se ve cómo envían cada pedido en cajas recicladas con una nota escrita a mano. ' +
      'Pide dos pantalones sin leer las condiciones: «Una marca que cuida tanto los detalles no te va a poner pegas». Uno no le vale y descubre que la devolución la paga ella.',
    opciones: ['sesgo-de-disponibilidad', 'efecto-halo', 'sesgo-de-confirmacion'],
    correcta: 'efecto-halo',
    explicacion:
      'Lo bonito del envoltorio y de los vídeos se extiende a algo que no tiene nada que ver: cómo son sus condiciones de devolución. Una tienda puede cuidar mucho la imagen y tener normas poco favorables, o al revés. Antes de pagar, basta con buscar dos datos: quién paga la devolución y en qué plazo. No es sesgo de confirmación: Sofía no tenía una idea previa que ahora busque confirmar; una cualidad visible tiñe otra que no ha comprobado.',
  },
  {
    id: 'la-aplicacion-de-turnos',
    caso:
      'El equipo de Raúl lleva ocho meses programando una aplicación propia para organizar los turnos del almacén, y aún falla a menudo. ' +
      'La jefa prueba una aplicación gratuita que hace lo mismo y reconoce que va mejor. Aun así, decide seguir con la suya: «Ya que hemos llegado hasta aquí, la terminamos».',
    opciones: ['sesgo-de-confirmacion', 'coste-hundido', 'efecto-halo'],
    correcta: 'coste-hundido',
    explicacion:
      'Los ocho meses ya están invertidos, sigan o no. La pregunta útil mira hacia delante: a partir de hoy, ¿qué opción da mejores turnos con menos esfuerzo? Lo aprendido programando no se pierde aunque cambien de herramienta. No es sesgo de confirmación: la jefa no descarta las pruebas en contra, al contrario, admite que la otra va mejor; lo que pesa en su decisión es lo que ya han gastado.',
  },
  {
    id: 'el-test-del-viajero',
    caso:
      'Rubén hace en la web de una agencia de viajes el test «¿Qué tipo de viajero eres?». Le sale «Explorador equilibrado: te gusta llevar algo planeado, pero dejas hueco para improvisar. ' +
      'Disfrutas descubriendo rincones con encanto, aunque también necesitas ratos para desconectar». ' +
      'Rubén: «Soy yo total. Pues me fío y reservo el viaje que me recomiendan».',
    opciones: ['efecto-barnum', 'efecto-de-encuadre', 'sesgo-de-confirmacion'],
    correcta: 'efecto-barnum',
    explicacion:
      'El perfil está hecho de frases amables y de doble cara (algo planeado, pero hueco para improvisar) en las que casi cualquiera se reconoce, planifique mucho o poco. Por eso le suena tan personal. Rubén podría preguntarse: ¿había algún perfil en ese test que no me pegara? O hacerlo marcando otras opciones y comparar. No es sesgo de confirmación: no defiende una idea previa sobre sí mismo; se reconoce en un texto que vale para casi todos.',
  },
  {
    id: 'la-entrada-de-edu',
    caso:
      'En la liga de fútbol de veteranos, un rival se lanza a cortar un balón y se lleva por delante al delantero del equipo de Javi. Javi grita: «¡Eso es tarjeta!». ' +
      'En la segunda parte, su compañero Edu hace una entrada casi calcada. Javi: «Ha ido al balón, es fútbol. No seáis blanditos».',
    opciones: ['sesgo-de-grupo', 'efecto-halo', 'efecto-de-encuadre'],
    correcta: 'sesgo-de-grupo',
    explicacion:
      'La jugada es casi la misma; lo único que cambia es la camiseta de quien la hace. Javi juzga con una vara a los suyos y con otra a los rivales. Un truco útil es imaginar la jugada al revés: «Si me la hubieran hecho a mí, ¿qué pitaría?». No es efecto de encuadre: nadie le cuenta la misma jugada con palabras distintas para influirle; es él quien cambia de criterio según el equipo.',
  },
  {
    id: 'la-bici-de-ana',
    caso:
      'Ana vende su bici de montaña en una aplicación de segunda mano. Ha mirado anuncios de bicis parecidas y se venden por unos 150 €. ' +
      'El primer mensaje que recibe dice: «¿Me la dejas en 40 €?». Después de regatear, cierran el trato en 90 € y Ana está contentísima: «Pensaba que no pasaría de 50 o 60; 90 está genial».',
    opciones: ['efecto-anclaje', 'efecto-de-encuadre', 'efecto-barnum'],
    correcta: 'efecto-anclaje',
    explicacion:
      'La primera cifra, 40 €, se ha convertido en el punto de partida de toda la negociación, y Ana mide su éxito contra ella en vez de contra los 150 € que había averiguado. Ayuda fijar antes un precio mínimo y, ante una oferta muy baja, volver a su cifra: «Se venden por 150; la dejo en 140». No es efecto de encuadre: nadie le presenta el mismo dato de dos formas; es una cifra ajena que arrastra las demás.',
  },
  {
    id: 'la-radio-de-clasicos',
    caso:
      'En el coche, el padre de Teresa pone una emisora de clásicos de los ochenta. Suena un éxito tras otro. ' +
      '«¿Lo ves? Antes casi todas las canciones eran buenas. Ahora pones la radio y la mitad son de usar y tirar». ' +
      'Teresa, de 15 años, no sabe qué contestar.',
    opciones: ['sesgo-del-superviviente', 'efecto-de-encuadre', 'sesgo-retrospectivo'],
    correcta: 'sesgo-del-superviviente',
    explicacion:
      'Esa emisora pone las canciones que han aguantado cuarenta años; las miles que se olvidaron enseguida ya no suenan en ninguna parte. Él compara lo mejor de entonces con todo lo de ahora. Que le guste más esa música es cuestión de gustos, pero la radio no lo demuestra. Teresa podría preguntar: «¿Te acuerdas de las canciones que no triunfaron en los ochenta?». No es sesgo retrospectivo: su padre no dice que algo se veía venir; habla solo de lo que ha sobrevivido.',
  },
  {
    id: 'el-fotografo-de-la-boda',
    caso:
      'Álvaro lleva un mes haciendo fotos con el móvil y retocándolas con filtros; en redes le ponen bastantes «me gusta». ' +
      'Su prima comenta que el fotógrafo de su boda cobra 1.200 €, y Álvaro se ofrece: «Eso te lo hago yo igual. Total, es apuntar y disparar con una cámara más cara».',
    opciones: ['efecto-halo', 'efecto-dunning-kruger', 'sesgo-de-disponibilidad'],
    correcta: 'efecto-dunning-kruger',
    explicacion:
      'Con un mes de práctica, Álvaro aún no ve lo que no sabe: la luz de un salón, los momentos que no se repiten, las copias de seguridad. Por eso el trabajo le parece fácil. Un solo caso no demuestra el efecto, pero encaja con lo que describe. Le ayudaría ver un reportaje completo de boda o acompañar a un fotógrafo un día. No es efecto halo: no es que una cualidad distinta tiña otra; se equivoca al juzgar su nivel en lo mismo. Tampoco es sesgo de disponibilidad: no calcula si algo es frecuente por los ejemplos que recuerda.',
  },
  {
    id: 'la-carrera-del-recargo',
    caso:
      'El club de atletismo de Lorena organiza cada año una carrera popular. Antes la anunciaba a 20 €, con 5 € de descuento para quien se inscribiera antes del 1 de marzo. ' +
      'Este año la anuncia a 15 €, «con un recargo de 5 € a partir del 1 de marzo». El grupo del club se llena de quejas: «¡Ahora encima nos cobran recargos!».',
    opciones: ['sesgo-de-confirmacion', 'efecto-de-encuadre', 'coste-hundido'],
    correcta: 'efecto-de-encuadre',
    explicacion:
      'Las cuentas salen igual: 15 € antes del 1 de marzo y 20 € después, los dos años. Solo ha cambiado la palabra: «descuento» suena a regalo y «recargo», a castigo. Ante un cambio de condiciones, conviene traducirlo a números: ¿cuánto pagaré yo y cuándo? No es sesgo de confirmación: nadie defendía una idea previa sobre la carrera; la misma oferta, contada de otra forma, provoca otra reacción.',
  },
  {
    id: 'la-investigacion-de-iker',
    caso:
      'Iker ya ha elegido los auriculares que quiere pedir por su cumpleaños. Antes de decírselo a sus padres, los «investiga»: busca «por qué son los mejores auriculares», ' +
      've tres vídeos con ese título y, en la tienda online, ordena las opiniones de más a menos estrellas. «Está clarísimo: todo el mundo dice que son geniales».',
    opciones: ['efecto-dunning-kruger', 'sesgo-de-confirmacion', 'efecto-anclaje'],
    correcta: 'sesgo-de-confirmacion',
    explicacion:
      'Iker ha buscado de forma que solo podía encontrar lo que ya pensaba: la búsqueda, los vídeos y el orden de las opiniones están elegidos para darle la razón. Le habría ayudado buscar también «problemas de» esos auriculares, leer primero las opiniones de dos y tres estrellas y compararlos con otro modelo. No es efecto Dunning-Kruger: no se trata de que se crea más hábil de lo que es; el fallo está en que solo ha buscado lo que le daba la razón.',
  },
  {
    id: 'la-evaluacion-de-marina',
    caso:
      'Al rellenar la evaluación anual de Marina, su jefe escribe: «Fiabilidad: mejorable». Está pensando en un viernes de noviembre en que la web estuvo caída dos horas por un error de Marina, del que se habló en toda la empresa. ' +
      'No abre el registro de tareas, donde constan once meses de entregas a tiempo.',
    opciones: ['sesgo-retrospectivo', 'sesgo-de-disponibilidad', 'efecto-anclaje'],
    correcta: 'sesgo-de-disponibilidad',
    explicacion:
      'El jefe juzga todo el año por lo que le viene antes a la cabeza: un fallo reciente, llamativo y comentado por todos. Ese fallo merece aparecer en la evaluación, pero es uno solo; once meses de trabajo correcto no hacen ruido y por eso casi no cuentan. Antes de evaluar, ayuda repasar los datos de todo el periodo o apuntar aciertos y fallos a lo largo del año. No es sesgo retrospectivo: el jefe no dice que el error se veía venir; calcula mal lo habitual a partir de lo más fácil de recordar.',
  },
  {
    id: 'el-tribunal-de-beatriz',
    caso:
      'Beatriz forma parte del tribunal que elige al nuevo técnico del laboratorio. Al ver que un compañero del tribunal fue profesor de uno de los candidatos, pide que no lo entreviste: «Así nadie podrá dudar del resultado». ' +
      'Esa tarde descubre que otra candidata es la hija de su vecina, a la que conoce desde pequeña. «Yo me fijaré solo en el currículum y en la entrevista». Y la entrevista ella.',
    opciones: ['efecto-halo', 'punto-ciego-del-sesgo', 'coste-hundido'],
    correcta: 'punto-ciego-del-sesgo',
    explicacion:
      'Beatriz ve enseguida que conocer a un candidato puede influir en su compañero, pero da por hecho que a ella no le pasará: le basta con su intención de ser justa. Su compañero podría haber dicho lo mismo. La pregunta que la ayudaría es: «Si fuera él quien conociera a esta candidata, ¿le pediría que se apartara?». No es efecto halo: nadie está juzgando a un candidato por una cualidad que contagie lo que piensa de las demás; el fallo está en aplicar una vara a los demás y otra a sí misma.',
  },
  {
    id: 'el-enlace-de-las-ofertas',
    caso:
      'En la oficina de Óscar se repite mucho una frase: «Los clientes nunca pinchan en los enlaces del final del boletín». Se la ha oído a un compañero en el café y a otro en una reunión, y alguien la puso en una diapositiva sin decir de dónde salía. ' +
      'Así que, al preparar el boletín de primavera, Óscar quita del final el enlace a las ofertas. Inés le pregunta: «¿Eso de dónde sale? El programa de envíos dice en qué enlaces pincha la gente». ' +
      'Óscar se da cuenta de que nunca lo ha mirado: la frase le sonaba tanto que no se le ocurrió.',
    opciones: ['sesgo-de-confirmacion', 'efecto-anclaje', 'efecto-de-verdad-ilusoria'],
    correcta: 'efecto-de-verdad-ilusoria',
    explicacion:
      'Óscar no tiene ningún dato: solo ha oído la frase varias veces, sin que nadie dijera de dónde salía, y eso le basta para que le suene a hecho. Los clics estaban a la vista en el programa de envíos. La pregunta útil: «¿Esto lo sabemos o solo lo decimos mucho?». No es sesgo de confirmación: Óscar no tenía una idea propia que quisiera defender ni ha buscado pruebas que le den la razón; ni siquiera se lo ha planteado, porque la frase ya le sonaba a verdad.',
  },
  {
    id: 'el-pajaro-de-martin',
    caso:
      'Martín graba un canto en el parque del barrio y lo pasa por una aplicación que solo compara sonidos: no sabe dónde ni cuándo se ha grabado. ' +
      'Le propone dos pájaros que cantan casi igual. El primero encaja un poco mejor. ' +
      'Su abuela, que lleva años saliendo a ver pájaros, le avisa: «Del primero vemos aquí uno cada varios años. Del segundo hay docenas en este parque». Martín apunta el primero en su cuaderno: «Es el que más se parece».',
    opciones: ['efecto-de-verdad-ilusoria', 'efecto-de-encuadre', 'olvido-de-la-tasa-base'],
    correcta: 'olvido-de-la-tasa-base',
    explicacion:
      'Martín se queda con el parecido del canto y no tiene en cuenta qué pájaro es más habitual en ese parque. Si los dos cantan casi igual, una pequeña diferencia de parecido pesa poco al lado de «uno cada varios años» frente a «docenas». Podría ser el raro, pero para apuntarlo haría falta una pista mejor, como verlo. No es efecto de encuadre: nadie le ha contado el mismo dato de dos formas; tenía dos datos distintos y solo ha usado uno.',
  },
  {
    id: 'el-espejo-del-aparcamiento',
    caso:
      'En el aparcamiento de un supermercado hay entre 3 y 6 golpes entre coches al año. El año pasado hubo 11, y la encargada mandó poner un espejo en la salida. ' +
      'Este año ha habido 5. En la reunión enseña los dos números: «El espejo nos ha ahorrado seis golpes. Pongamos otro en cada tienda».',
    opciones: ['sesgo-retrospectivo', 'sesgo-de-disponibilidad', 'olvido-de-la-regresion-a-la-media'],
    correcta: 'olvido-de-la-regresion-a-la-media',
    explicacion:
      'Lo raro fue el año de los 11 golpes. Con 5, el aparcamiento ha vuelto a sus cifras de siempre, las que ya tenía sin espejo. Puede que el espejo ayude, pero esos dos números no lo demuestran, y mucho menos que haya evitado seis golpes. Mejor mirar varios años y comparar con aparcamientos parecidos que no lo tengan. No es sesgo de disponibilidad: la encargada no calcula con lo que más recuerda, sino con datos verdaderos a los que les falta lo habitual.',
  },
];

export const todosCasosSesgos: CasoPractica[] = [...casosSesgos, ...casosSesgosTanda2];
