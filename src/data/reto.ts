// «Reto del día» (/reto/): un caso corto cada día, el mismo para todos.
//
// - casosRetoNuevos: casos escritos para el reto (no salen en /practica/). Mismo formato que
//   src/data/practica.ts, más `coleccion` (falacias o sesgos), porque aquí se mezclan las dos.
// - secuenciaReto: el orden de los días. Primero los casos nuevos; después se alternan los de «¿Qué falacia es?»
//   y «¿Qué sesgo es?». Cuando se acaba la lista, vuelve a empezar. Los casos nuevos se añaden al final de
//   casosRetoNuevos solo mientras no se haya llegado a ellos; si no, se cambiaría el reto de días ya pasados.
//   Lo seguro es añadirlos al final de secuenciaReto (ver abajo).
// - El día 0 es INICIO_RETO. Cada lector ve el caso de SU fecha local (lo calcula el navegador), así que cambia a
//   medianoche aunque no se publique la web. Sin JavaScript se ve el caso del día en que se compiló.
import { casosPractica, type CasoPractica } from './practica';
import { casosSesgos, casosSesgosTanda2 } from './practica-sesgos';
export interface CasoReto extends CasoPractica { coleccion: 'falacias' | 'sesgos'; }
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
];

export const INICIO_RETO = '2026-12-14'; // día 0 del reto (fecha local del lector)

function alternar(a: CasoReto[], b: CasoReto[]): CasoReto[] {
  const r: CasoReto[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (i < a.length) r.push(a[i]);
    if (i < b.length) r.push(b[i]);
  }
  return r;
}

// Orden fijo: los nuevos y, detrás, los de práctica (falacia, sesgo, falacia, sesgo…; cuando se acaban los
// sesgos, siguen las falacias). Para añadir casos sin mover los días ya pasados, añadirlos AL FINAL de esta lista.
export const secuenciaReto: CasoReto[] = [
  ...casosRetoNuevos,
  ...alternar(
    casosPractica.map((c) => ({ ...c, coleccion: 'falacias' as const })),
    casosSesgos.map((c) => ({ ...c, coleccion: 'sesgos' as const })),
  ),
  // Añadidos el 17-12-2026 (tanda 2 de «¿Qué sesgo es?»), al final para no mover los días ya pasados.
  ...casosSesgosTanda2.map((c) => ({ ...c, coleccion: 'sesgos' as const })),
];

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
