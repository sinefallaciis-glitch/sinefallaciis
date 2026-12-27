// «Reto del día» (/reto/): un caso corto cada día, el mismo para todos.
//
// - casosRetoNuevos: casos escritos para el reto (no salen en /practica/). Mismo formato que
//   src/data/practica.ts, más `coleccion` (falacias o sesgos), porque aquí se mezclan las dos.
// - ORDEN: qué caso toca cada día, escrito a mano (27-12-2026). Cuando se acaba la lista, vuelve a empezar. Antes se
//   calculaba mezclando las listas de /practica/, y al añadir un caso allí se movían los retos de otros días.
//   Un caso nuevo (aquí o en /practica/) se añade AL FINAL de ORDEN o en un día que aún no haya llegado.
//   Si a ORDEN le falta un caso o le sobra uno, la compilación falla y lo dice.
// - «¿Hay trampa?» (27-12-2026): si una de las opciones es NINGUNA, la pregunta es «¿Hay trampa?» y puede que el
//   personaje razone bien. Más o menos la mitad de esos casos no tienen trampa, para que ver «Ninguna» no dé la pista.
//   Si la correcta es NINGUNA, `tentadora` dice con qué ficha se confunde (es la que se enlaza en la solución).
// - El día 0 es INICIO_RETO. Cada lector ve el caso de SU fecha local (lo calcula el navegador), así que cambia a
//   medianoche aunque no se publique la web. Sin JavaScript se ve el caso del día en que se compiló.
import { casosPractica, type CasoPractica } from './practica';
import { casosSesgos, casosSesgosTanda2 } from './practica-sesgos';
export interface CasoReto extends CasoPractica { coleccion: 'falacias' | 'sesgos'; tentadora?: string; }

export const NINGUNA = 'ninguna';
export const NOMBRE_NINGUNA = 'Ninguna: razona bien';

export const casosRetoNuevos: CasoReto[] = [
  {
    id: 'la-impresora-de-la-oficina',
    coleccion: 'falacias',
    caso:
      'Inés lleva dos semanas de prácticas en una oficina y se da cuenta de que la impresora no está configurada para imprimir a doble cara: se gasta mucho más papel del necesario. ' +
      'Lo propone en la reunión y un compañero contesta: «¿Dos semanas aquí y ya nos vas a decir cómo hacer las cosas?». Nadie mira la impresora.',
    opciones: ['apelacion-a-la-tradicion', 'ad-hominem', 'falso-dilema'],
    correcta: 'ad-hominem',
    explicacion:
      'La respuesta habla del poco tiempo que lleva Inés, no de la impresora. La experiencia ayuda en muchas cosas, pero para decidir esto basta con mirar la propuesta: cuánto papel se ahorraría y si a alguien le estorba la doble cara. No es apelación a la tradición: el compañero no defiende la forma actual por ser la de siempre; descalifica a quien propone el cambio.',
  },
  {
    id: 'la-resena-del-juego',
    coleccion: 'falacias',
    caso:
      'Óscar, de 16 años, sube a sus redes una reseña de un juego que acaba de salir: «Está bien, pero 70 € me parece caro para unas ocho horas de partida». ' +
      'El comentario con más «me gusta» dice: «Claro, tú quieres que los que hacen juegos trabajen gratis».',
    opciones: ['hombre-de-paja', 'ad-hominem', 'pendiente-resbaladiza'],
    correcta: 'hombre-de-paja',
    explicacion:
      'Óscar dice que el precio es alto para lo que dura; el comentario le atribuye algo que no ha dicho (que no se pague nada), mucho más fácil de criticar. No es ad hominem: no ataca a Óscar como persona, sino una versión deformada de su opinión. Se puede discutir si 70 € es mucho, pero discutiendo lo que de verdad ha dicho.',
  },
  {
    id: 'baloncesto-o-violin',
    coleccion: 'falacias',
    caso:
      'Nora, de 11 años, entrena baloncesto lunes, miércoles y viernes. Quiere empezar violín, pero la única clase que queda libre es los miércoles. ' +
      'Su entrenadora le dice: «O vienes a todo, o es que el equipo te da igual. Así que elige: baloncesto o violín».',
    opciones: ['generalizacion-apresurada', 'tu-quoque', 'falso-dilema'],
    correcta: 'falso-dilema',
    explicacion:
      'Faltar un día por otra actividad no significa que el equipo le dé igual: entre «a todo» y «me da igual» hay más salidas, como entrenar dos días, jugar algo menos en los partidos o hablar con el equipo para buscar un arreglo. Puede que la entrenadora tenga buenas razones para pedir que se vaya a todos los entrenamientos, pero entonces habría que explicarlas, no reducirlo a «todo o nada».',
  },
  {
    id: 'la-musica-de-la-panaderia',
    coleccion: 'falacias',
    caso:
      'Desde hace un mes, Pilar pone música alegre en su panadería los sábados y los domingos, y esos días vende el doble que entre semana. ' +
      '«La música hace que la gente compre más», le cuenta a su vecino. No ha mirado cuánto vendía los fines de semana antes de ponerla.',
    opciones: ['apelacion-a-la-mayoria', 'causa-falsa', 'generalizacion-apresurada'],
    correcta: 'causa-falsa',
    explicacion:
      'Música y ventas van juntas, pero en muchas panaderías los fines de semana se vende más, con música o sin ella. Para saber si la música influye, Pilar tendría que comparar fines de semana con música y sin ella, o ponerla también entre semana. No es generalización apresurada: el problema no es sacar una regla de pocos casos, sino confundir lo que coincide con lo que causa.',
  },
  {
    id: 'el-sushi-de-noelia',
    coleccion: 'falacias',
    caso:
      'Noelia, de 13 años, prueba el sushi por primera vez en un bufé muy barato de su barrio. El arroz está duro y no le gusta nada. ' +
      'Cuando sus amigas proponen ir a un restaurante japonés por su cumpleaños, ella dice: «Ni loca. El sushi está malo, ya lo he probado».',
    opciones: ['generalizacion-apresurada', 'causa-falsa', 'falso-dilema'],
    correcta: 'generalizacion-apresurada',
    explicacion:
      'De un solo plato, en un solo sitio y con el arroz mal hecho, Noelia saca una conclusión sobre todo el sushi (que, además, es de muchos tipos). Puede elegir otro sitio para su cumpleaños, claro: no tiene que gustarle. Lo que falla es la frase «el sushi está malo»: con un solo caso no lo sabe.',
  },
  {
    id: 'el-balon-en-el-patio',
    coleccion: 'falacias',
    caso:
      'En la reunión de vecinos, Carmen propone dejar que los niños jueguen a la pelota en el patio interior los sábados de 11 a 13. ' +
      'Un vecino se opone: «Si hoy decimos que sí a esto, ya no podremos decirle que no a nada: cada uno pedirá el patio para lo suyo y acabaremos sin patio para nadie».',
    opciones: ['hombre-de-paja', 'falso-dilema', 'pendiente-resbaladiza'],
    correcta: 'pendiente-resbaladiza',
    explicacion:
      'El vecino encadena pasos cada vez peores sin explicar por qué uno lleva al siguiente: la comunidad puede decir que no a cada uno. No es hombre de paja: no cambia lo que propone Carmen, sino que predice adónde llevará. Si teme molestias concretas (ruido, golpes), se pueden tratar en serio: una pelota blanda, un horario claro y una prueba de un mes.',
  },
  {
    id: 'la-encuesta-del-pez',
    coleccion: 'falacias',
    caso:
      'Para un trabajo de Biología, Lara, de 15 años, pregunta en sus historias: «¿Los peces de colores solo recuerdan las cosas tres segundos?». ' +
      'Votan 300 seguidores y el 82 % dice que sí. Lara lo pone en el trabajo como dato: «Comprobado con una encuesta».',
    opciones: ['generalizacion-apresurada', 'apelacion-a-la-mayoria', 'apelacion-a-la-autoridad'],
    correcta: 'apelacion-a-la-mayoria',
    explicacion:
      'Una encuesta mide qué cree la gente, no cómo funciona la memoria de un pez. Aunque votaran tres millones, seguiría siendo una opinión repetida. No es generalización apresurada: el fallo no es que 300 sean pocos, sino usar votos como prueba. Para un trabajo de Biología hay que buscar experimentos con peces (los hay, y apuntan a que recuerdan bastante más).',
  },
  {
    id: 'el-precio-del-comedor',
    coleccion: 'falacias',
    caso:
      'En el grupo de familias de la clase, Ramón escribe: «En enero suben el comedor 20 € al mes». Otra madre le pregunta dónde lo ha leído, porque al cole no ha llegado ninguna circular. ' +
      'Ramón responde: «Si no es verdad, que lo desmienta alguien. Mientras tanto, yo lo doy por hecho».',
    opciones: ['carga-de-la-prueba', 'falso-dilema', 'causa-falsa'],
    correcta: 'carga-de-la-prueba',
    explicacion:
      'Quien anuncia la subida es Ramón, así que le toca a él enseñar de dónde sale: una circular, un correo del cole o lo que le dijeron en secretaría. Los demás no tienen que demostrar que no va a pasar. Puede que tenga razón, pero hasta que aparezca la fuente es un rumor, y se resuelve preguntando al cole.',
  },
  {
    id: 'la-ubicacion-de-teo',
    coleccion: 'falacias',
    caso:
      'Lucía, de 17 años, ve que su hermano Teo, de 13, comparte su ubicación en tiempo real en una aplicación con gente que no conoce en persona. ' +
      '«Quítalo, anda, que no sabes quién hay detrás de esas cuentas», le dice. Teo responde: «¿Y me lo dices tú, que subes historias desde cada sitio al que vas?».',
    opciones: ['pendiente-resbaladiza', 'hombre-de-paja', 'tu-quoque'],
    correcta: 'tu-quoque',
    explicacion:
      'Teo contesta señalando lo que hace su hermana, no si el consejo es bueno. Puede que Lucía también deba tener cuidado con lo que publica, y Teo hace bien en decírselo. Pero eso no quita que enseñar dónde estás, minuto a minuto, a desconocidos sea mala idea. Lo justo sería que los dos lo revisaran.',
  },
  {
    id: 'el-robot-aspirador',
    coleccion: 'sesgos',
    caso:
      'Julia ya ha decidido comprarse un robot aspirador concreto. Antes de pagar, busca en internet las ventajas de ese modelo y lee con calma las reseñas de cinco estrellas. ' +
      'Las de una estrella las salta: «Esas serán de gente que no sabe usarlo».',
    opciones: ['efecto-anclaje', 'sesgo-de-confirmacion', 'efecto-halo'],
    correcta: 'sesgo-de-confirmacion',
    explicacion:
      'Julia busca lo que le da la razón y descarta sin leerlo lo que se la quita. Las reseñas malas pueden ser injustas, pero también pueden avisar de algo útil (si se atasca con las alfombras, si la batería dura poco). Podría buscar también los problemas de ese modelo y leer unas cuantas de cada tipo. No es efecto halo: no hay una cualidad que deslumbre, sino una decisión que filtra lo que lee.',
  },
  {
    id: 'la-lavadora-del-hermano',
    coleccion: 'sesgos',
    caso:
      'Marta duda entre dos lavadoras. Una revista de consumo que ha analizado miles de aparatos dice que una de las dos marcas se estropea bastante menos que la otra. ' +
      'Pero en la comida del domingo su hermano cuenta, con todo detalle, cómo una lavadora de esa marca le inundó la cocina. Marta compra la otra: «Esas se estropean, mira lo que le pasó a él».',
    opciones: ['sesgo-de-disponibilidad', 'efecto-halo', 'efecto-anclaje'],
    correcta: 'sesgo-de-disponibilidad',
    explicacion:
      'Una historia vivida y bien contada se recuerda mucho más que una tabla de datos, y por eso pesa más de lo que debería. Una lavadora estropeada es un caso entre miles. La historia de su hermano no es inútil (puede servir para preguntar por la garantía), pero apenas cambia lo que dicen los datos de miles de aparatos.',
  },
  {
    id: 'la-hamburgueseria-nueva',
    coleccion: 'sesgos',
    caso:
      'En el barrio de Ana, de 16 años, abren una hamburguesería con una decoración preciosa: luces de neón, plantas colgando y unas fotos del local espectaculares en redes. ' +
      'Ni ella ni sus amigas la han probado, pero Ana ya la recomienda en el grupo: «Tiene que estar buenísima, mirad qué sitio».',
    opciones: ['sesgo-del-superviviente', 'sesgo-de-confirmacion', 'efecto-halo'],
    correcta: 'efecto-halo',
    explicacion:
      'Lo bonito del local se extiende a algo que no tiene que ver: el sabor de las hamburguesas. Cuidar la decoración puede indicar que cuidan otros detalles, pero también puede que el esfuerzo se haya ido a la imagen y no a la cocina. Para recomendarla, mejor probarla o leer qué dice quien ya ha comido allí. No es sesgo de confirmación: Ana no tenía una idea previa que ahora quiera defender.',
  },
  {
    id: 'las-libretas-de-los-millonarios',
    coleccion: 'sesgos',
    caso:
      'A Martín, de 17 años, le sale un vídeo: «Diez empresarios que se hicieron millonarios. ¿Qué tienen en común? Todos apuntan sus metas cada mañana en una libreta». ' +
      'Martín se compra una esa misma tarde: «Si a ellos les funcionó, es el hábito que hay que tener».',
    opciones: ['efecto-anclaje', 'sesgo-del-superviviente', 'coste-hundido'],
    correcta: 'sesgo-del-superviviente',
    explicacion:
      'El vídeo solo enseña a los que triunfaron. No sabemos cuánta gente apunta sus metas cada mañana y no se ha hecho rica, porque nadie hace vídeos sobre ellos. Apuntar metas puede ayudar a organizarse, pero estos diez casos no lo demuestran. No es coste hundido: Martín no sigue con algo en lo que ya ha gastado; saca una regla de una muestra en la que solo están los ganadores.',
  },
  {
    id: 'la-jirafa-de-clase',
    coleccion: 'sesgos',
    caso:
      'En clase de Ciencias, la profe reparte papelitos. En la mitad pone: «¿La jirafa más alta que se conoce mide más de 12 metros, o menos?». En la otra mitad: «¿Más de 2 metros, o menos?». ' +
      'La profe avisa de que los números están puestos al azar. Después, todos escriben cuánto creen que mide. Al comparar, quienes leyeron «12 metros» han puesto de media casi el doble que los del «2». Nadie sabía qué decía el papel de los demás.',
    opciones: ['efecto-anclaje', 'sesgo-de-confirmacion', 'sesgo-de-disponibilidad'],
    correcta: 'efecto-anclaje',
    explicacion:
      'El número de la pregunta era solo eso, una pregunta, y no daba ninguna pista sobre la jirafa. Aun así, cada mitad de la clase partió de su cifra y no se alejó lo bastante de ella. Con un grupo grande se ve lo que una sola persona no notaría. Para no caer en la trampa, mejor partir de algo que sí sepas: un piso mide unos 3 metros; ¿hasta qué piso llegaría la cabeza de una jirafa?',
  },
  // Escritos el 27-12-2026: ocho con la pregunta «¿Hay trampa?» (cuatro la tienen y cuatro no).
  {
    id: 'el-batido-de-julio',
    coleccion: 'falacias',
    caso:
      'Julio, de 11 años, va a hacer un batido para la merienda de su cumpleaños. En la batidora va a echar plátano, queso, patatas fritas y gominolas. Su prima lo mira con cara rara. «Tranquila», dice Julio, «cada cosa por separado me encanta, así que todo junto va a estar buenísimo».',
    opciones: ['generalizacion-apresurada', 'falacia-de-composicion', NINGUNA],
    correcta: 'falacia-de-composicion',
    explicacion:
      'Que cada ingrediente esté rico no dice cómo sabrá la mezcla: al juntarlos, unos sabores pueden tapar o estropear a otros. No es generalización apresurada: Julio no saca una regla de pocos casos, sino que pasa de las partes al todo. ¿Cómo saberlo? Batiendo primero un poquito de cada cosa y probándolo, antes de gastarlo todo.',
  },
  {
    id: 'la-experta-del-reto',
    coleccion: 'sesgos',
    caso:
      'Elsa lleva dos semanas jugando a este Reto del día. En la cena no deja pasar una: «Papá, eso es sesgo de confirmación. Abuela, lo tuyo es efecto halo». Su hermana le pregunta: «¿Y tú, esta semana, en cuál has caído?». Elsa se lo piensa un momento: «Yo, en ninguno. Como ya me los sé, a mí no me pasan».',
    opciones: ['efecto-barnum', 'efecto-halo', 'punto-ciego-del-sesgo'],
    correcta: 'punto-ciego-del-sesgo',
    explicacion:
      'Elsa ve los sesgos de toda la mesa menos los suyos. Conocerlos ayuda, pero no te libra: desde dentro no se notan, solo parece que tienes razón. Por eso la pregunta de su hermana es tan buena. ¿Y tú? ¿En cuál has caído esta semana?',
  },
  {
    id: 'los-frenos-de-vega',
    coleccion: 'falacias',
    caso:
      'Vega lleva su bici al taller porque chirría al frenar. La mecánica desmonta las pastillas de freno y se las enseña: están gastadas hasta el metal. «Así no frena bien. No la uses hasta que cambiemos las pastillas», le dice. Vega le escribe a su amigo: «Hoy voy andando. Me lo ha dicho la mecánica».',
    opciones: ['apelacion-a-la-autoridad', 'apelacion-a-la-emocion', NINGUNA],
    correcta: NINGUNA,
    tentadora: 'apelacion-a-la-autoridad',
    explicacion:
      'Vega se fía de alguien que sabe de bicis, que ha mirado la suya y que le ha enseñado el problema. Fiarse así es razonable: nadie puede ser experto en todo. Habría trampa si su única razón fuera que lo dice un famoso que no sabe de frenos. Tampoco es apelación a la emoción: la mecánica no la asusta para convencerla, le enseña las pastillas.',
  },
  {
    id: 'la-cola-de-la-noria',
    coleccion: 'sesgos',
    caso:
      'En la feria, Abel y su amiga Carlota llevan 40 minutos en la cola de la noria. Avisan por megafonía: hay una avería, tardarán al menos otra hora y no es seguro que vuelva a abrir. Al lado, los coches de choque, que les gustan igual que la noria, no tienen cola. «Ahora no nos vamos», dice Abel, «que llevamos aquí 40 minutos».',
    opciones: ['coste-hundido', 'efecto-anclaje', 'sesgo-de-disponibilidad'],
    correcta: 'coste-hundido',
    explicacion:
      'Los 40 minutos ya han pasado, se queden o se vayan: no los recuperan esperando más. Lo que cuenta es lo que viene ahora: una hora o más de cola, quizá para nada, o divertirse ya en los coches de choque. Si la noria les hiciera muchísima más ilusión, esperar podría tener sentido. Pero Abel no da esa razón, solo cuenta el tiempo gastado.',
  },
  {
    id: 'la-lubina-de-felix',
    coleccion: 'sesgos',
    caso:
      'Félix va a cenar fuera y sale de casa con una idea: no gastarse más de 15 € en el plato. Abre la carta y lo primero que lee, en grande, es «Arroz con bogavante: 58 €». Más abajo ve unos canelones a 14 € y una lubina a 29 €. «Uf, 58 €. Al lado de eso, la lubina sale barata», dice. Y la pide.',
    opciones: ['efecto-anclaje', 'sesgo-de-grupo', NINGUNA],
    correcta: 'efecto-anclaje',
    explicacion:
      'La lubina cuesta casi el doble de lo que Félix pensaba gastar, y más del doble que los canelones. Le parece barata porque la compara con los 58 € del arroz, el primer precio que ha visto. Puede cambiar de idea y darse un capricho, claro. Pero entonces la razón sería que le apetece, no que sea barata. Truco: no basta con llevar un tope pensado. Compara cada precio con él, no con el más caro de la carta.',
  },
  {
    id: 'los-dias-de-natacion',
    coleccion: 'falacias',
    caso:
      'Vera, de 10 años, quiere hacer el curso de natación de la piscina de su barrio. En la entrada les explican: «Para su edad solo hay dos grupos, el del lunes y el del miércoles, y no se pueden mezclar. Los demás días no hay curso». Su padre le dice: «Pues, si quieres hacer este curso, tienes que elegir: lunes o miércoles».',
    opciones: [NINGUNA, 'pregunta-compleja', 'falso-dilema'],
    correcta: NINGUNA,
    tentadora: 'falso-dilema',
    explicacion:
      'Para ese curso solo hay dos opciones, y se lo acaban de explicar en la piscina. Un falso dilema esconde otras salidas, y aquí el padre no esconde ninguna. Además, dice «si quieres hacer este curso»: Vera también puede no apuntarse o buscar otra piscina. Antes de gritar «¡falso dilema!», busca la tercera opción. Si no aparece, quizá no haya trampa.',
  },
  {
    id: 'la-pianista-de-la-serie',
    coleccion: 'sesgos',
    caso:
      'Gonzalo y sus amigas ven una serie de misterio y, tras cada capítulo, cada cual escribe en el chat del grupo quién cree que robó el cuadro. Gonzalo dijo que la vecina, luego que el chófer y luego otra vez que la vecina. En el último capítulo se descubre que fue la pianista. Gonzalo escribe: «¿Veis? Yo ya lo sabía desde el primer capítulo».',
    opciones: ['sesgo-de-confirmacion', 'sesgo-retrospectivo', 'sesgo-de-grupo'],
    correcta: 'sesgo-retrospectivo',
    explicacion:
      'Basta con subir por el chat: Gonzalo nunca nombró a la pianista. Ahora que conoce el final, las pistas le parecen evidentes y cree que ya lo sabía. No tiene por qué estar mintiendo: la memoria nos juega esa mala pasada a casi todos. Por eso es tan útil apuntar lo que piensas antes de saber el resultado.',
  },
  {
    id: 'la-pista-de-atras',
    coleccion: 'falacias',
    caso:
      'En el polideportivo, Iria, de 13 años, pregunta por qué no se puede usar la pista de atrás, que siempre está vacía. «Porque está prohibido», le contesta el encargado. «¿Y por qué está prohibido?», insiste Iria. «Pues porque ahí no se puede jugar».',
    opciones: ['apelacion-a-la-emocion', 'peticion-de-principio', 'causa-falsa'],
    correcta: 'peticion-de-principio',
    explicacion:
      '«Está prohibido» y «no se puede jugar» son lo mismo dicho de dos maneras. El encargado parece dar una razón, pero vuelve al punto de partida. Puede que haya una buena razón: el suelo roto, una obra, una gotera. Iria hace bien en no entrar mientras tanto y en seguir preguntando con educación: «¿Qué le pasa a la pista?».',
  },
  {
    id: 'la-pared-azul',
    coleccion: 'sesgos',
    caso:
      'Darío ha pintado de azul tres de las cuatro paredes de su cuarto. Entonces ve en una revista un verde que le gusta un poco más. Echa cuentas: «Terminar en azul es una hora, y ya tengo la pintura. Cambiar a verde son dos días más y otros 60 €. Para que me guste solo un poco más, no me compensa». Y termina en azul.',
    opciones: ['coste-hundido', NINGUNA, 'sesgo-de-confirmacion'],
    correcta: NINGUNA,
    tentadora: 'coste-hundido',
    explicacion:
      'Parece coste hundido, porque Darío sigue con lo que ya había empezado. Pero fíjate en su razón: no dice «con lo que ya llevo pintado…», sino que compara lo que le falta por gastar en cada caso, una hora frente a dos días y 60 €. Eso es mirar hacia delante. La pintura azul que le queda sí importa, pero porque le ahorra comprar más, no por lo que costó. Si odiara el azul, la misma cuenta podría salirle al revés.',
  },
  {
    id: 'la-mancha-del-techo',
    coleccion: 'falacias',
    caso:
      'En el techo del baño de Sonia ha salido una mancha de humedad que crece cada semana. Sonia sube a hablar con el vecino de arriba, que no ha mirado sus tuberías. «Nadie ha demostrado que yo tenga una fuga», contesta él. «Así que no tengo ninguna fuga».',
    opciones: [NINGUNA, 'apelacion-a-la-ignorancia', 'apelacion-a-la-tradicion'],
    correcta: 'apelacion-a-la-ignorancia',
    explicacion:
      'El vecino acierta en una cosa: todavía no está demostrado que la fuga sea suya. El agua podría venir de otro sitio, como una tubería del edificio. Pero de «no está demostrado» no se pasa a «no la tengo», y menos si nadie ha mirado. Lo honesto sería decir «no lo sé, vamos a comprobarlo» y avisar a alguien que lo revise.',
  },
  {
    id: 'el-autobus-de-las-740',
    coleccion: 'falacias',
    caso:
      'Candela, de 14 años, cree que el autobús de las 7:40 llega siempre tarde, pero no se fía de su impresión. Durante seis semanas apunta a qué hora pasa cada día de clase. En 26 de los 30 días llegó con más de diez minutos de retraso. «Ese autobús suele llegar tarde», concluye. «Los días de examen, que no quiero ir justa, cogeré el anterior».',
    opciones: ['generalizacion-apresurada', NINGUNA, 'causa-falsa'],
    correcta: NINGUNA,
    tentadora: 'generalizacion-apresurada',
    explicacion:
      'Treinta días de clase, contando también los cuatro en que no llegó tan tarde, son una buena base. Y Candela no exagera: dice «suele», no «siempre», y habla de ese autobús, no de todos. Tampoco dice por qué se retrasa, así que no hay causa falsa. Generalizar no es malo: lo malo es hacerlo con dos o tres casos, o con casos que no se parecen al resto.',
  },
  {
    id: 'la-prueba-del-gimnasio',
    coleccion: 'falacias',
    caso:
      'A la salida del metro, un chico con una carpeta para a Eva: «¡Hola! Tenemos una semana de prueba en el gimnasio nuevo. ¿Cuándo prefieres empezar, el lunes o el jueves?». Eva mira el calendario del móvil. «Mejor el jueves», contesta. Dos calles más allá se da cuenta de que ella no quería apuntarse a ningún gimnasio.',
    opciones: ['pregunta-compleja', 'hombre-de-paja', 'apelacion-a-la-mayoria'],
    correcta: 'pregunta-compleja',
    explicacion:
      'La pregunta da por hecho que Eva quiere ir, y eso nadie se lo ha preguntado. Diga lunes o jueves, ya ha dicho que sí. La salida es separar las dos preguntas y contestar primero la escondida: «Antes de hablar de días: no sé si quiero apuntarme». Es una técnica de venta conocida: elegir entre dos fechas parece inofensivo.',
  },
  {
    id: 'el-98-de-abril',
    coleccion: 'sesgos',
    caso:
      'Abril compite en gimnasia y suele sacar entre un 7 y un 8. Un sábado le sale todo redondo: 9,8, la mejor nota de su vida. El club cuelga su foto en la entrada. En la siguiente competición saca un 7,9. «Quitad la foto», dice su entrenador. «Desde que está ahí, se ha relajado».',
    opciones: ['efecto-halo', 'sesgo-de-disponibilidad', 'olvido-de-la-regresion-a-la-media'],
    correcta: 'olvido-de-la-regresion-a-la-media',
    explicacion:
      'El día del 9,8 fue excepcional. Después de un día así, lo normal es volver a lo de siempre, con foto o sin ella, y un 7,9 es de sus notas buenas. El entrenador le echa la culpa a la foto porque es lo que cambió entre medias. Para saber si influye, tendría que comparar muchas competiciones, no dos.',
  },
  {
    id: 'el-bocadillo-y-las-vacaciones',
    coleccion: 'falacias',
    caso:
      'Bruno, de 12 años, dice que puede demostrar que un bocadillo es mejor que las vacaciones: «No hay nada mejor que las vacaciones, ¿verdad? Pues un bocadillo es mejor que nada. Entonces, ¡un bocadillo es mejor que las vacaciones!». Su amiga Zoe sabe que algo falla, pero no sabría decir qué.',
    opciones: ['equivoco', 'causa-falsa', 'ad-hominem'],
    correcta: 'equivoco',
    explicacion:
      'El truco está en la palabra «nada». En la primera frase quiere decir «ninguna cosa»: ninguna cosa es mejor que las vacaciones. En la segunda quiere decir «quedarse sin comer». Es la misma palabra con dos sentidos, y Bruno salta de uno a otro. Prueba a cambiar «nada» por lo que significa en cada frase y verás cómo el razonamiento se deshace.',
  },
  {
    id: 'el-ascensor-de-tona',
    coleccion: 'sesgos',
    caso:
      'Esta semana, a Toña le han salido en el móvil cinco vídeos de gente atrapada en ascensores. Desde entonces sube andando a su casa, un octavo, cargada con la compra. «Es que los ascensores se paran cada dos por tres», le dice a su vecina. El de su edificio no se ha parado ni una vez en los doce años que lleva viviendo allí.',
    opciones: [NINGUNA, 'sesgo-de-disponibilidad', 'sesgo-de-grupo'],
    correcta: 'sesgo-de-disponibilidad',
    explicacion:
      'Toña tiene los vídeos frescos en la memoria, y por eso cree que los ascensores se paran a menudo. Pero casi nadie sube un vídeo de un ascensor que funciona. Además, cuando ves uno de estos vídeos, la aplicación suele enseñarte más. Y para decidir si coge el de su casa, tiene un dato mejor que los vídeos: doce años sin una sola parada. Subir andando puede ser buen ejercicio, pero esa sería otra razón.',
  },
  {
    id: 'la-tarta-de-raquel',
    coleccion: 'falacias',
    caso:
      'Raquel encargó una tarta de cumpleaños para las cinco. Son las cinco y media y la tarta no está. Le pregunta al pastelero qué ha pasado. «Mire», contesta él, «nuestras tartas han ganado tres premios y llevan el mejor chocolate que existe».',
    opciones: ['tu-quoque', 'conclusion-irrelevante', 'falso-dilema'],
    correcta: 'conclusion-irrelevante',
    explicacion:
      'Puede que las tartas estén buenísimas: tres premios son una buena pista. Pero Raquel no ha preguntado si están ricas, sino por qué la suya no está, y eso sigue sin respuesta. Es fácil que la conversación acabe en el chocolate y la queja se olvide. Para volver al tema basta una frase: «No lo dudo. ¿Y mi tarta?».',
  },
];

export const INICIO_RETO = '2026-12-14'; // día 0 del reto (fecha local del lector)

// El día 0 es el primero de la lista. No mover los que ya han pasado (se pueden volver a jugar con /reto/?dia=…).
const ORDEN: string[] = [
  'la-impresora-de-la-oficina', 'la-resena-del-juego', 'baloncesto-o-violin', 'la-musica-de-la-panaderia',
  'el-sushi-de-noelia', 'el-balon-en-el-patio', 'la-encuesta-del-pez', 'el-precio-del-comedor',
  'la-ubicacion-de-teo', 'el-robot-aspirador', 'la-lavadora-del-hermano', 'la-hamburgueseria-nueva',
  'las-libretas-de-los-millonarios', 'la-jirafa-de-clase', 'gorro-de-pollo', 'el-libro-de-carla',
  'el-batido-de-julio', 'el-plato-de-pablo', 'la-experta-del-reto', 'los-comics-de-valeria',
  'los-frenos-de-vega', 'la-app-de-la-cantante', 'la-cola-de-la-noria', 'la-academia-de-ingles',
  'la-lubina-de-felix', 'el-patinete-mas-vendido', 'los-dias-de-natacion', 'el-bote-del-equipo',
  'la-pianista-de-la-serie', 'helados-y-quemaduras', 'la-pista-de-atras', 'los-calcetines-de-german',
  'la-pared-azul', 'la-camiseta-manchada', 'la-mancha-del-techo', 'el-examen-de-mates',
  'el-autobus-de-las-740', 'el-movil-de-900-euros', 'la-prueba-del-gimnasio', 'la-encuesta-de-baile',
  'el-98-de-abril', 'moviles-en-la-comida', 'el-bocadillo-y-las-vacaciones', 'la-tienda-de-juegos',
  'el-ascensor-de-tona', 'musica-en-el-recreo', 'la-tarta-de-raquel', 'el-plan-de-la-excursion',
  'la-mochila-del-video', 'el-torneo-de-ajedrez', 'la-piscina-secreta', 'el-informe-de-la-letra',
  'la-libreta-del-club', 'la-encuesta-de-tutoria', 'la-basura-y-la-ropa', 'la-joroba-del-camello',
  'las-preguntas-de-bruno', 'el-arco-de-la-biblioteca', 'los-trucos-de-celia', 'el-boton-de-rosa',
  'el-cromo-del-mercadillo', 'metro-o-coche', 'el-youtuber-fiable', 'la-agenda-de-papel',
  'la-cancion-del-arcoiris', 'el-equipo-de-estrellas', 'la-edad-del-castillo', 'la-flecha-de-los-temas',
  'la-mente-abierta', 'la-letra-de-mario', 'los-auriculares-del-youtuber', 'el-movil-de-carmen',
  'la-tienda-de-las-cajas', 'la-aplicacion-de-turnos', 'el-test-del-viajero', 'la-entrada-de-edu',
  'la-bici-de-ana', 'la-radio-de-clasicos', 'el-fotografo-de-la-boda', 'la-carrera-del-recargo',
  'la-investigacion-de-iker', 'la-evaluacion-de-marina', 'el-tribunal-de-beatriz', 'el-enlace-de-las-ofertas',
  'el-pajaro-de-martin', 'el-espejo-del-aparcamiento',
];

const todos = new Map<string, CasoReto>(
  [
    ...casosRetoNuevos,
    ...casosPractica.map((c) => ({ ...c, coleccion: 'falacias' as const })),
    ...[...casosSesgos, ...casosSesgosTanda2].map((c) => ({ ...c, coleccion: 'sesgos' as const })),
  ].map((c) => [c.id, c]),
);
const enOrden = new Set(ORDEN);
const faltan = [...todos.keys()].filter((id) => !enOrden.has(id));
if (faltan.length) throw new Error(`Reto del día: añade al final de ORDEN (src/data/reto.ts): ${faltan.join(', ')}.`);

export const secuenciaReto: CasoReto[] = ORDEN.map((id) => {
  const c = todos.get(id);
  if (!c) throw new Error(`Reto del día: «${id}» está en ORDEN, pero ese caso no existe.`);
  return c;
});

/** Número de día (0, 1, 2…) de una fecha 'AAAA-MM-DD' contando desde INICIO_RETO. */
export function diaReto(fecha: string): number {
  const ms = (f: string) => { const [a, m, d] = f.split('-').map(Number); return Date.UTC(a, m - 1, d); };
  return Math.round((ms(fecha) - ms(INICIO_RETO)) / 86400000);
}

/** Caso que toca un día dado (también antes del inicio o tras dar la vuelta). */
export function indiceReto(dia: number): number {
  const n = secuenciaReto.length;
  return ((dia % n) + n) % n;
}
