// Casos del ejercicio «¿Qué sesgo es?» (/practica/sesgos/).
//
// Mismo formato que src/data/practica.ts, pero opciones y correcta son slugs de src/content/sesgos/.
// Cada caso ilustra UN sesgo, de forma que ninguna de las otras dos opciones sea defendible.
// Pares que se confunden y no deben ir juntos como opciones si el caso admite las dos:
//   confirmación / disponibilidad, superviviente / disponibilidad, anclaje / encuadre, retrospectivo / confirmación.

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
];
