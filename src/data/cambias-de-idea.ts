// Casos de «¿Cambias de idea?» (/recursos/cambias-de-idea/): arranques de clase de unos cinco minutos.
// Se vota, se habla en parejas y se vuelve a votar. Por eso cada caso necesita:
// - una sola respuesta que se pueda defender con los datos del caso, y
// - al menos otra opción que tiente de verdad (si acierta toda la clase a la primera, no hay nada que hablar).
// ideas: fichas de la web para seguir (la compilación falla si alguna ruta no existe).
export interface CasoClase {
  id: string;
  nivel: '9-12' | '12-16';
  titulo: string;
  caso: string[]; // párrafos
  pregunta: string;
  opciones: [string, string, string];
  correcta: 0 | 1 | 2;
  porque: string; // la explicación que se proyecta
  tentacion: string; // solo para el docente: por qué se elige otra opción y qué preguntar si se atascan
  seguir: string; // pregunta para seguir hablando
  ficha?: string; // ruta de la ficha relacionada, sin barras: «falacias/causa-falsa». Si ninguna trata la idea, se deja sin poner
}

export const casosClase: CasoClase[] = [
  {
    id: 'la-llave',
    nivel: '9-12',
    titulo: 'La llave del gimnasio',
    caso: [
      'En conserjería hay un llavero azul. Todas las llaves del llavero azul abren el gimnasio.',
      'Vera encuentra una llave suelta en el pasillo. La prueba y abre el gimnasio.',
    ],
    pregunta: '¿Es una de las llaves del llavero azul?',
    opciones: ['Sí, seguro.', 'No, seguro que no.', 'Con lo que sabemos, no se puede saber.'],
    correcta: 2,
    porque:
      'Todas las llaves del llavero azul abren el gimnasio, pero nadie ha dicho que sean las únicas. La profesora de Educación Física, por ejemplo, puede tener la suya. La llave puede ser del llavero azul o no serlo.',
    tentacion:
      'Es fácil darle la vuelta a la frase sin darse cuenta. Si se atascan: «Todos los gatos tienen cuatro patas. Este animal tiene cuatro patas. ¿Es un gato?».',
    seguir: '¿Qué tendría que decir el caso para que la respuesta fuera «sí, seguro»?',
    ficha: 'falacias/non-sequitur',
  },
  {
    id: 'la-pulsera',
    nivel: '9-12',
    titulo: 'La pulsera de los partidos',
    caso: [
      'Nora cree que su pulsera verde da suerte a su equipo y lo ha apuntado todo.',
      'Con la pulsera han jugado 10 partidos y han ganado 7. Sin la pulsera han jugado 20 y han ganado 14.',
    ],
    pregunta: '¿Qué dicen los apuntes de Nora?',
    opciones: [
      'Que ganan igual de a menudo con pulsera que sin ella.',
      'Que la pulsera ayuda: con ella ganan 7 de cada 10.',
      'Que ganan más a menudo sin la pulsera: 14 es más que 7.',
    ],
    correcta: 0,
    porque:
      'Con la pulsera ganan 7 de cada 10. Sin ella, 14 de 20, que también son 7 de cada 10. Es un buen equipo, con pulsera y sin ella. Para saber si algo ayuda no basta con mirar qué pasa cuando está: hay que compararlo con lo que pasa cuando no está.',
    tentacion:
      'Quien solo mira los partidos con pulsera elige la B, y quien compara 14 con 7 sin mirar cuántos partidos son elige la C. Si se atascan: «Si hubieran jugado otros 10 partidos con la pulsera, al mismo ritmo, ¿cuántos habrían ganado?».',
    seguir: 'Si Nora solo hubiera apuntado los partidos con pulsera, ¿qué habría creído?',
    ficha: 'falacias/causa-falsa',
  },
  {
    id: 'la-excursion',
    nivel: '9-12',
    titulo: '¿Se cancela la excursión?',
    caso: [
      'Leo dice que se cancela la excursión: se lo han contado tres amigos. Los tres lo han leído en el mismo mensaje de un grupo, y ninguno sabe quién lo escribió.',
      'Mar dice que no se cancela: se lo han contado dos amigas. Una acaba de preguntar en secretaría y la otra acaba de hablar con la profesora que la organiza.',
    ],
    pregunta: '¿Quién tiene mejores razones para creer lo que dice?',
    opciones: [
      'Leo: se lo han contado más personas.',
      'Mar: lo suyo viene de dos personas que pueden saberlo.',
      'Los dos igual: ninguno lo ha visto con sus propios ojos.',
    ],
    correcta: 1,
    porque:
      'Los tres amigos de Leo repiten un solo mensaje, y nadie sabe quién lo escribió. Las amigas de Mar han preguntado cada una por su lado a alguien que puede saberlo. Mar podría equivocarse, pero sus razones son mejores. No solo importa cuánta gente lo dice, sino de dónde lo ha sacado cada uno.',
    tentacion:
      'Tres parecen más que dos. Y la C suena prudente, pero no todo lo que nos cuentan vale lo mismo. Si se atascan: «Si quien escribió el mensaje se equivocó, ¿cuántos de los tres amigos de Leo se equivocan también?».',
    seguir: '¿Qué podría hacer Leo para salir de dudas en un minuto?',
    ficha: 'recursos/el-rumor-del-patio',
  },
  {
    id: 'la-cola-del-comedor',
    nivel: '9-12',
    titulo: 'La cola del comedor',
    caso: [
      'En un cole comen 200 alumnos. Para saber si les gusta la comida, Hugo pregunta a los 20 primeros de la cola. 18 dicen que les encanta.',
      'Hugo escribe en el mural: «A casi todo el cole le encanta la comida».',
    ],
    pregunta: '¿Qué le dirías a Hugo?',
    opciones: [
      'Que 20 alumnos elegidos por sorteo le habrían dado una idea mejor.',
      'Que está bien: 18 de 20 es muchísimo.',
      'Que solo puede saber algo si pregunta a los 200.',
    ],
    correcta: 0,
    porque:
      'Quizá los primeros de la cola son los que más ganas tienen de comer, o son todos de la misma clase. En un sorteo le puede tocar a cualquiera. No hace falta preguntar a los 200 para hacerse una idea; hace falta que todos tengan las mismas posibilidades de que les pregunten.',
    tentacion:
      'La C tienta a quien ya ha visto que algo falla. Pero cuando se prueba la sopa basta una cucharada, si antes se ha removido bien. Si se atascan: «¿Quién corre para llegar el primero al comedor? ¿Y quién llega el último?».',
    seguir: 'Si quisieras saber cuál es el deporte favorito del cole, ¿dónde NO preguntarías?',
    ficha: 'falacias/generalizacion-apresurada',
  },
  {
    id: 'los-pies',
    nivel: '9-12',
    titulo: 'Pies grandes, lectura rápida',
    caso: [
      'En un cole miden el pie a todo el alumnado, de 1.º a 6.º de Primaria. También miran quién lee más rápido.',
      'Resultado: los que tienen los pies más grandes suelen leer más rápido.',
    ],
    pregunta: 'Si ahora miramos solo a los de 5.º, ¿qué es lo más probable?',
    opciones: [
      'Lo mismo: los de pies más grandes leerán bastante más rápido.',
      'Al revés: los de pies más pequeños leerán más rápido.',
      'Que el tamaño del pie ya no diga casi nada sobre quién lee más rápido.',
    ],
    correcta: 2,
    porque:
      'En todo el cole, los de pies grandes suelen ser los mayores, y los mayores llevan más años leyendo. Lo que cuenta es la edad, no el pie. En 5.º casi todos tienen una edad parecida, así que el pie deja de servir como pista.',
    tentacion:
      'El resultado es verdad, y por eso cuesta ver que el pie no es la causa. Si se atascan: «¿En qué curso están los pies más pequeños del cole? ¿Cuánto tiempo llevan leyendo allí?».',
    seguir: '¿Se te ocurren otras dos cosas que crezcan a la vez sin que una cause la otra?',
    ficha: 'falacias/causa-falsa',
  },
  {
    id: 'el-casco',
    nivel: '12-16',
    titulo: 'El argumento del casco',
    caso: [
      'Carla le dice a su primo: «Tienes que llevar casco en la bici, porque este año los cascos están de moda».',
      'Su primo contesta: «Que algo esté de moda no es una razón. Así que no hace falta llevar casco».',
    ],
    pregunta: '¿Tiene razón el primo?',
    opciones: [
      'Sí: si la razón de Carla no vale, no hace falta casco.',
      'En la primera frase, sí; en la segunda, no.',
      'No: si está de moda, por algo será.',
    ],
    correcta: 1,
    porque:
      'El primo acierta en la primera frase: la moda no dice si el casco sirve. Pero de ahí no sale que no haga falta. Hay razones mucho mejores para llevarlo, como proteger la cabeza en una caída. Desmontar un mal argumento no demuestra que lo contrario sea verdad.',
    tentacion:
      'La primera frase del primo es buena y arrastra a la segunda. Si se atascan: «Si yo digo que 2 + 2 son 4 porque lo he soñado, ¿dejan de ser 4?».',
    seguir: '¿Qué podría haber contestado el primo para tener razón en las dos frases?',
    ficha: 'falacias/falacia-de-la-falacia',
  },
  {
    id: 'el-titular',
    nivel: '12-16',
    titulo: 'El doble de peligro',
    caso: [
      'Titular inventado: «Las zapatillas sin cordones DOBLAN el riesgo de esguince».',
      'En el estudio, también inventado, repartieron por sorteo zapatillas con y sin cordones a muchísima gente. En un año, con cordones se hizo un esguince 1 de cada 1.000 personas. Sin cordones, 2 de cada 1.000.',
    ],
    pregunta: '¿Qué dirías del titular?',
    opciones: [
      'Que dice la verdad, pero se calla que el riesgo sigue siendo muy pequeño.',
      'Que es mentira: de 1 a 2 no hay casi diferencia.',
      'Que es verdad, y que por eso llevar zapatillas sin cordones es muy peligroso.',
    ],
    correcta: 0,
    porque:
      'Dos es el doble de uno: el titular no miente. Pero sin cordones, 998 de cada 1.000 personas pasaron el año sin esguince. «El doble» dice muy poco hasta que sabemos el doble de cuánto.',
    tentacion:
      'Quien nota la trampa suele pasarse y elegir la B. Si se atascan: «¿Preferirías el doble de un euro o la mitad de cien?».',
    seguir: 'Escribe un titular que cuente lo mismo sin asustar y sin esconder nada.',
    ficha: 'sesgos/efecto-de-encuadre',
  },
  {
    id: 'las-academias',
    nivel: '12-16',
    titulo: 'Dos academias',
    caso: [
      'Academia Norte: «¡Aprueba el 90 % de quienes terminan el curso!». Academia Sur: «Aprueba el 60 % de quienes terminan el curso».',
      'Vas a preguntar y te cuentan algo más. En Norte empezaron 100 personas y terminaron 20. En Sur empezaron 100 y terminaron 90. Quien no termina el curso no se presenta al examen.',
    ],
    pregunta: 'De las 100 personas que empezaron en cada una, ¿dónde aprobaron más?',
    opciones: [
      'En Norte: 90 % es mucho más que 60 %.',
      'En Sur, y con mucha diferencia.',
      'No se puede saber con estos datos.',
    ],
    correcta: 1,
    porque:
      'En Norte aprobó el 90 % de 20 personas: 18. En Sur, el 60 % de 90: 54. El anuncio de Norte no miente, pero deja fuera a las 80 personas que no terminaron. Cuando veas un porcentaje, pregunta: ¿de quiénes?',
    tentacion:
      'El 90 % se queda en la cabeza y cuesta soltarlo. Si se atascan: «¿Cuántas personas son ese 90 %?». Ojo: esto no demuestra que Sur enseñe mejor; puede que a cada academia vaya gente distinta.',
    seguir: '¿Qué más querrías saber antes de elegir academia?',
    ficha: 'sesgos/sesgo-del-superviviente',
  },
  {
    id: 'la-bronca',
    nivel: '12-16',
    titulo: 'La bronca que funciona',
    caso: [
      'Un entrenador lo tiene claro: «Llevo años viéndolo. Si jugamos fatal, les echo la bronca y el siguiente partido casi siempre sale mejor. Si jugamos de maravilla, los felicito y el siguiente casi siempre sale peor. La bronca funciona y felicitar, no».',
    ],
    pregunta: '¿Demuestra eso que la bronca funciona?',
    opciones: [
      'No: quizá habría pasado lo mismo sin decirles nada.',
      'Sí: lo ha visto durante años, una y otra vez.',
      'A medias: solo demuestra que felicitar los relaja.',
    ],
    correcta: 0,
    porque:
      'Jugar fatal es raro, y jugar de maravilla también. Lo raro no suele pasar dos veces seguidas: después de un partido malísimo, lo normal es que el siguiente sea menos malo; después de uno buenísimo, menos bueno. Quizá la bronca influya o quizá no: lo que ha visto el entrenador no lo demuestra. En estadística se llama «regresión a la media».',
    tentacion:
      'Lo que cuenta el entrenador es verdad; lo que falla es la explicación. Si se atascan: «Si hoy sacas la peor nota de tu vida, ¿la siguiente será probablemente mejor o peor?».',
    seguir: '¿Cómo podría comprobar el entrenador si la bronca sirve de algo?',
    ficha: 'falacias/causa-falsa',
  },
  {
    id: 'la-foto-falsa',
    nivel: '12-16',
    titulo: 'El detector de fotos falsas',
    caso: [
      'Una aplicación detecta fotos falsas. Acierta 9 de cada 10 veces, tanto con las falsas como con las verdaderas.',
      'Le pasan 1.000 fotos. Solo 10 son falsas. Coges una al azar de las que la aplicación marca como «FALSA».',
    ],
    pregunta: '¿Qué es lo más probable?',
    opciones: [
      'Que sea falsa: la aplicación acierta 9 de cada 10 veces.',
      'Las dos cosas son igual de probables: que sea falsa o que sea verdadera.',
      'Que sea verdadera, aunque la aplicación diga lo contrario.',
    ],
    correcta: 2,
    porque:
      'De las 10 falsas, marca unas 9. De las 990 verdaderas, se equivoca con 1 de cada 10: marca unas 99. En total marca unas 108 fotos, y solo 9 son falsas. Hay tantas fotos verdaderas que los fallos con ellas suman más que todos los aciertos con las falsas.',
    tentacion:
      'Es el caso más difícil: mejor a partir de 14 años y con dos o tres minutos para hablar. Puede fallar casi toda la clase, y no pasa nada. Si se atascan, dibujad las 1.000 fotos en la pizarra: 10 a un lado y 990 al otro. ¿Cuántas marca de cada lado?',
    seguir: 'Entonces, ¿la aplicación no sirve para nada? ¿Cómo la usarías?',
  },
];
