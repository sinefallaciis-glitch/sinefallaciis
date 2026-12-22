// «¿Te la cuelan?» (/practica/te-la-cuelan/, 20-12-2026): publicaciones inventadas (redes, anuncios, grupos de
// mensajes) partidas en trozos. En cada publicación, exactamente UN trozo es la trampa (trampa: true); los demás
// llevan porQueNo (por qué ese trozo no engaña), que se enseña si el lector lo toca.
// Publicaciones SIN trampa (sinTrampa: true, petición de Miguel del 20-12-2026): como en la vida real, alguna está
// bien razonada aunque lo parezca; ningún trozo es trampa y se resuelven con el botón «Aquí no hay trampa». Su
// `idea` es la trampa a la que SE PARECÍA (la página dice «Parecía…»), y la explicación dice por qué no lo es.
// No las pongas ni al principio ni al final, para no dar pistas.
// - idea: «coleccion/slug» de la falacia o el sesgo; si no existe la ficha, la compilación falla.
// - Marcas, cuentas y personas inventadas (comprobado que no coinciden con marcas o famosos reales).
// - Las publicaciones nuevas se añaden AL FINAL (sus direcciones #publicacion-<id> se usan como puertas de entrada
//   en data/ideas-clave.json y desde las fichas).
// - Tandas (22-12-2026): cada página enseña una tanda (máx. ~10 publicaciones, por el largo en el móvil). Sin campo
//   `tanda` es la 1 (/practica/te-la-cuelan/); con `tanda: 2`, /practica/te-la-cuelan/tanda-2/. Para abrir una tanda
//   nueva, sube TANDAS_TE_LA_CUELAN y crea su página en src/pages/practica/te-la-cuelan/ (copia la de la tanda 2).

export interface Trozo {
  texto: string;
  trampa?: true;
  porQueNo?: string;
}
export interface Mensaje {
  autor: string;
  usuario?: string;
  trozos: Trozo[];
}
export interface Publicacion {
  id: string;
  formato: string;
  sinTrampa?: true;
  mensajes: Mensaje[];
  tanda?: number;
  idea: string; // 'falacias/hombre-de-paja'
  explicacion: string;
  pregunta: string;
}

export const publicacionesTeLaCuelan: Publicacion[] = [
  {
    id: 'la-votacion-de-la-excursion',
    formato: 'Grupo de mensajes de clase',
    mensajes: [
      {
        autor: 'Nerea',
        trozos: [
          {
            texto: 'La tutora nos ha pasado una lista con cinco sitios para la excursión de fin de trimestre. Hay que votar antes del jueves.',
            porQueNo: 'Es información: quién decide, entre cuántas opciones y hasta cuándo.',
          },
          {
            texto: 'Yo voto por el parque de aventuras: tirolinas, puentes colgantes y comida en el merendero.',
            porQueNo: 'Es su preferencia y explica por qué le gusta; cada uno puede votar otro sitio.',
          },
          {
            texto: 'O vamos al parque de aventuras o nos quedamos en el insti haciendo fichas, así que no hay mucho que pensar.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Marcos',
        trozos: [
          {
            texto: '¿Alguien sabe cuánto cuesta cada sitio? Lo digo para votar con todo claro.',
            porQueNo: 'Es una pregunta útil para decidir, no una afirmación.',
          },
        ],
      },
    ],
    idea: 'falacias/falso-dilema',
    explicacion:
      'La lista tiene cinco sitios, pero Nerea habla como si solo hubiera dos: el que le gusta y uno malísimo que ni siquiera está en la lista. Así su opción parece la única sensata. Que prefiera el parque de aventuras es legítimo; lo tramposo es hacer desaparecer las otras cuatro opciones. No es hombre de paja: no deforma lo que ha dicho otra persona, sino que recorta las opciones.',
    pregunta: '¿De verdad solo hay estas dos opciones, o falta alguna?',
  },
  {
    id: 'el-modo-sin-conexion',
    formato: 'Comentarios de un vídeo',
    mensajes: [
      {
        autor: 'Carla Juega',
        usuario: '@carla.juega',
        trozos: [
          {
            texto: 'Llevo 200 horas en Reino Brumoso y me encanta. Para mí, el mejor juego del año.',
            porQueNo: 'Es su opinión y cuenta su experiencia; no ataca ni deforma nada.',
          },
          {
            texto: 'Solo echo de menos una cosa: un modo sin conexión para jugar en el tren, donde casi nunca hay cobertura.',
            porQueNo: 'Es una propuesta concreta y da su motivo; se puede estar de acuerdo o no.',
          },
        ],
      },
      {
        autor: 'Dani',
        usuario: '@dani_kraken',
        trozos: [
          {
            texto: 'Pues a mí lo que más me gusta es jugar online con mis amigos.',
            porQueNo: 'Es su gusto, y no choca con lo que pide Carla: el modo online y el modo sin conexión pueden existir a la vez.',
          },
          {
            texto: 'Si quitan el online para que tú puedas jugar en el tren, nos fastidian el juego a todos.',
            trampa: true,
          },
        ],
      },
    ],
    idea: 'falacias/hombre-de-paja',
    explicacion:
      'Carla pide añadir un modo sin conexión, no quitar el online. Dani responde a algo que ella no ha dicho y que es mucho más fácil de rechazar. No es ad hominem: no ataca a Carla como persona, sino una versión deformada de su propuesta.',
    pregunta: '¿Esa respuesta contesta a lo que se dijo de verdad, o a una versión exagerada?',
  },
  {
    id: 'la-silla-del-mago',
    formato: 'Anuncio de una tienda online',
    mensajes: [
      {
        autor: 'Muebles Nube',
        usuario: '@mueblesnube',
        trozos: [
          {
            texto: 'Silla Trono Pro: respaldo reclinable, reposabrazos regulables y cinco colores.',
            porQueNo: 'Son características que puedes comprobar en la ficha del producto.',
          },
          {
            texto: 'La recomienda Tomás Centella, el mago más famoso del país: si él dice que es la mejor para tu espalda, no hay más que hablar.',
            trampa: true,
          },
          {
            texto: 'Tienes 30 días para devolverla si no te convence, y vamos a recogerla a tu casa.',
            porQueNo: 'Es una condición de compra (conviene leer la letra pequeña), pero no intenta demostrar nada.',
          },
          {
            texto: 'Se monta en unos 15 minutos, con las herramientas incluidas.',
            porQueNo: 'Es un dato práctico que se comprueba al montarla.',
          },
        ],
      },
    ],
    idea: 'falacias/apelacion-a-la-autoridad',
    explicacion:
      'Tomás Centella sabe mucho de magia, pero eso no lo convierte en experto en espaldas ni en sillas. Además, sale en un anuncio: lo normal es que le paguen por recomendar la silla. Se usa su fama como prueba, y el «no hay más que hablar» corta las preguntas. No es apelación a la mayoría: no se dice que mucha gente compre la silla, sino que la recomienda alguien famoso.',
    pregunta: '¿Sabe de esto quien lo recomienda, o es famoso por otra cosa?',
  },
  {
    id: 'la-caja-de-los-auriculares',
    formato: 'Comentarios de un vídeo',
    mensajes: [
      {
        autor: 'Abre Conmigo',
        usuario: '@abreconmigo',
        trozos: [
          {
            texto: 'Abro los auriculares Ondina X: caja magnética, funda de tela y hasta una nota escrita a mano.',
            porQueNo: 'Describe lo que se ve en el vídeo: es un dato, no una conclusión.',
          },
          {
            texto: 'La prueba de sonido y de batería la subo el viernes, que hoy no me ha dado tiempo.',
            porQueNo: 'Avisa de que aún no ha probado el sonido ni la batería, y eso es justo lo que haría falta para opinar de los auriculares.',
          },
        ],
      },
      {
        autor: 'Lucía',
        usuario: '@lucia.mp3',
        trozos: [
          {
            texto: 'Con una caja tan cuidada, seguro que suenan de maravilla y la batería dura un montón. Me los pido ya.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Pol',
        usuario: '@pol_ok',
        trozos: [
          {
            texto: '¿Funcionan también con cable o solo inalámbricos?',
            porQueNo: 'Es una pregunta; no saca ninguna conclusión.',
          },
        ],
      },
    ],
    idea: 'sesgos/efecto-halo',
    explicacion:
      'A Lucía le encanta la caja, y esa buena impresión se extiende a cosas que no tienen nada que ver: el sonido y la batería, que todavía nadie ha probado. Una caja bonita dice que la marca cuida la presentación, no cómo suenan los auriculares. No es apelación a la autoridad: Lucía no se fía de nadie por ser quien es, sino que deja que una cualidad del producto tiña las demás.',
    pregunta: '¿Qué estás juzgando exactamente, y qué sabes de eso en concreto?',
  },
  {
    id: 'la-regla-de-las-torres',
    formato: 'Foro de un juego de mesa',
    sinTrampa: true,
    mensajes: [
      {
        autor: 'Gael',
        usuario: '@gael.dados',
        trozos: [
          {
            texto: 'En Torres de Sal, ¿se pueden construir dos torres en el mismo turno? En mi grupo lo discutimos en cada partida.',
            porQueNo: 'Es una pregunta: todavía nadie afirma nada.',
          },
        ],
      },
      {
        autor: 'Inés (autora del juego)',
        usuario: '@ines.torresdesal',
        trozos: [
          {
            texto: 'Soy quien diseñó el juego, así que te lo puedo aclarar: no, solo una torre por turno.',
            porQueNo: 'Habla de las reglas de su propio juego: de eso sabe más que nadie. Y no pide que la creas sin más, porque luego dice dónde comprobarlo.',
          },
          {
            texto: 'Lo pone en la página 6 del reglamento, en el apartado «Tu turno», por si queréis comprobarlo.',
            porQueNo: 'Da una fuente que cualquiera puede mirar en su caja. Así no hace falta fiarse de ella, ni siquiera de que sea la autora.',
          },
          {
            texto: 'Lo decidimos así porque, en las partidas de prueba, con dos torres por turno casi siempre ganaba quien empezaba.',
            porQueNo: 'Explica por qué existe la regla, no intenta demostrar que existe (eso ya lo hace el reglamento). Y probar un juego muchas veces es justo como se ajustan sus reglas.',
          },
        ],
      },
    ],
    idea: 'falacias/apelacion-a-la-autoridad',
    explicacion:
      'Pero no lo es: Inés habla de las reglas de su propio juego, que es justo de lo que sabe, y además dice dónde comprobarlo. Fiarse de quien sabe del tema no es una trampa. La trampa sería gritar «¡apelación a la autoridad!» y dar por falsa su respuesta: eso es la falacia de la falacia.',
    pregunta: '¿Sabe de esto quien lo dice, y te da una forma de comprobarlo?',
  },
  {
    id: 'el-reloj-valorado-en-300',
    formato: 'Anuncio de una tienda online',
    mensajes: [
      {
        autor: 'Tienda Pinzón',
        usuario: '@tiendapinzon',
        trozos: [
          {
            texto: 'Reloj deportivo Pulso 3: cuenta pasos, mide tu ritmo al correr y aguanta el agua de la piscina.',
            porQueNo: 'Son funciones concretas que puedes comparar con las de otros relojes.',
          },
          {
            texto: 'Valorado en 300 €. ¡Hoy es tuyo por solo 89 €!',
            trampa: true,
          },
          {
            texto: 'Envío en 48 horas y devolución gratis durante 14 días.',
            porQueNo: 'Son condiciones de compra: conviene comprobarlas, pero no intentan convencerte de un precio.',
          },
        ],
      },
      {
        autor: 'Iván',
        usuario: '@ivan.corre',
        trozos: [
          {
            texto: 'Lo uso desde hace un mes. La batería me dura unos cinco días y la correa es cómoda.',
            porQueNo: 'Es la experiencia de una persona: sirve como pista y no pretende ser más.',
          },
        ],
      },
    ],
    idea: 'sesgos/efecto-anclaje',
    explicacion:
      '«Valorado en 300 €» no dice quién lo ha valorado ni con qué se compara. Pero esa cifra se queda pegada y hace que 89 € parezca una ganga, aunque otros relojes con las mismas funciones podrían costar mucho menos. No es efecto de encuadre: no se cuenta el mismo dato de dos maneras, sino que se pone delante una cifra que sirve de punto de partida.',
    pregunta: '¿Qué precio te parecería justo si no hubieras visto la primera cifra?',
  },
  {
    id: 'la-muralla-desde-el-espacio',
    formato: 'Grupo de mensajes de un trabajo de clase',
    mensajes: [
      {
        autor: 'Alba',
        trozos: [
          {
            texto: 'Yo hago la parte de la Gran Muralla china: cuándo se construyó, para qué servía y cuánto mide.',
            porQueNo: 'Es el reparto del trabajo; todavía no afirma nada dudoso.',
          },
          {
            texto: 'Y de titular pongo que es lo único hecho por personas que se ve desde el espacio. Lo he oído un montón de veces, no hace falta buscarlo.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Iker',
        trozos: [
          {
            texto: 'Yo me encargo de los mapas. ¿Hacemos la presentación con fotos grandes y poco texto?',
            porQueNo: 'Es una propuesta sobre la forma del trabajo; no dice nada que haya que comprobar.',
          },
        ],
      },
      {
        autor: 'Sara',
        trozos: [
          {
            texto: 'Vale. Y apuntamos de dónde sacamos cada dato, que la profe siempre lo pide.',
            porQueNo: 'Es una buena costumbre: saber de dónde sale cada dato es justo lo que protege de esta trampa.',
          },
        ],
      },
    ],
    idea: 'sesgos/efecto-de-verdad-ilusoria',
    explicacion:
      'Alba se lo cree porque le suena, no porque lo haya comprobado: lo que se oye muchas veces parece más cierto. Y es falso: desde la Estación Espacial, a unos 400 km de altura, la Muralla es muy difícil de distinguir a simple vista, porque es estrecha y de un color parecido al del terreno. En cambio, otras cosas hechas por personas, como las ciudades iluminadas de noche, los aeropuertos o los grandes embalses, se ven mucho mejor. No es apelación a la mayoría: Alba no dice «lo cree todo el mundo», sino que le suena de oírlo muchas veces.',
    pregunta: '¿Te lo crees porque lo has comprobado o porque lo has oído muchas veces?',
  },
  {
    id: 'la-tienda-de-campana',
    formato: 'Grupo de mensajes de la familia',
    sinTrampa: true,
    mensajes: [
      {
        autor: 'Leire',
        trozos: [
          {
            texto: 'Para la acampada he encontrado esta tienda de campaña: la Brisa 3, de Quelvia. En la web de Quelvia dicen que no se cala ni con lluvia fuerte.',
            porQueNo: 'Cuenta lo que ha encontrado y dice de dónde sale la información: de la web de la marca.',
          },
        ],
      },
      {
        autor: 'Bruno',
        trozos: [
          {
            texto: 'Ojo: eso lo dice la propia marca, que quiere venderla.',
            porQueNo: 'Parece un ataque a la marca, pero señala un dato que importa: quien vende algo tiene motivos para hablar bien de ello. Y Bruno no insulta ni desprecia a nadie.',
          },
          {
            texto: 'No digo que sea mentira; digo que no me basta como prueba.',
            porQueNo: 'Aquí está la diferencia con el ad hominem: no concluye que la Brisa 3 se cale, solo que hace falta algo más para saberlo.',
          },
          {
            texto: '¿Miramos opiniones de gente que haya usado la Brisa 3 con lluvia antes de comprarla?',
            porQueNo: 'Propone buscar pruebas de otras personas, que no la venden. Es justo lo que conviene hacer.',
          },
        ],
      },
    ],
    idea: 'falacias/ad-hominem',
    explicacion:
      'Bruno se fija en quién dice algo, pero no lo usa para dar por falso lo que dice la marca, sino para pedir una prueba más, y propone dónde buscarla. Tener en cuenta los intereses de quien habla es prudente; la trampa sería concluir «lo dice la marca, así que es mentira».',
    pregunta: '¿Se fija en quién lo dice para darlo por falso, o solo para pedir más pruebas?',
  },
  {
    id: 'los-videos-de-recetas',
    formato: 'Publicación en una red de vídeos',
    mensajes: [
      {
        autor: 'Rita en la cocina',
        usuario: '@rita.cocina',
        trozos: [
          {
            texto: 'Un año subiendo recetas fáciles y hoy llego a 3.000 seguidores. ¡Gracias por estar ahí!',
            porQueNo: 'Es contexto: cuenta cómo le va, sin sacar ninguna conclusión.',
          },
          {
            texto: 'Mis vídeos de postres tienen, de media, el doble de visitas que los de verdura, así que voy a subir más postres.',
            porQueNo: 'Compara la media de todos sus vídeos, los que funcionaron y los que no: no se fija solo en los ganadores.',
          },
          {
            texto: 'He visto los 20 vídeos de recetas más vistos del año y todos llevan música de fondo. Ese es el secreto: a partir de ahora, música en todo.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Hugo',
        usuario: '@hugo_hornea',
        trozos: [
          {
            texto: 'Pues yo prefiero los vídeos con una voz que explica los pasos: se siguen mejor.',
            porQueNo: 'Es su gusto y da una razón; no saca conclusiones de ninguna lista.',
          },
        ],
      },
    ],
    idea: 'sesgos/sesgo-del-superviviente',
    explicacion:
      'Rita solo mira los vídeos que triunfaron. Muchísimos vídeos de recetas llevan música de fondo, y seguramente también muchos de los que casi nadie vio; pero esos no salen en la lista de los más vistos. Si los que fracasan también llevan música, la música no puede ser el secreto. No es generalización apresurada: el problema no es que 20 sean pocos, sino que la lista solo tiene ganadores. Con sus propios vídeos lo hace mejor, porque los compara todos.',
    pregunta: '¿Dónde están los que hicieron lo mismo y no lo consiguieron?',
  },
  // --- Tanda 2 (22-12-2026): /practica/te-la-cuelan/tanda-2/ ---
  {
    id: 'los-dos-mandos',
    formato: 'Grupo de mensajes de amigos',
    tanda: 2,
    mensajes: [
      {
        autor: 'Jon',
        trozos: [
          {
            texto: 'Me quiero pillar un mando nuevo para la consola y dudo entre dos. Cuestan lo mismo, 45 €.',
            porQueNo: 'Es contexto: qué quiere comprar y que el precio no decide nada, porque es igual.',
          },
          {
            texto: 'Del Tifón, en su web dicen que el 92 % de los compradores no ha tenido ninguna avería en el primer año.',
            porQueNo: 'Es un dato y dice de dónde sale: de la propia marca, algo que conviene tener en cuenta. Pero Jon solo lo repite tal cual; no saca ninguna conclusión.',
          },
          {
            texto: 'Y del Garra, en la suya, que solo un 5 % ha tenido alguna avería en el primer año.',
            porQueNo: 'Otro dato sacado de la web de su marca, y sobre lo mismo que el del Tifón: averías en el primer año. Así, al menos, los dos se pueden comparar. El «solo» lo pone la marca para que suene a poco; Jon repite el dato, no elige.',
          },
        ],
      },
      {
        autor: 'Maite',
        trozos: [
          {
            texto: 'El Tifón, clarísimo. «92 % sin averías» suena a mando que no falla nunca, y el Garra ya te está hablando de averías.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Rober',
        trozos: [
          {
            texto: '¿Y cuál aguanta más con la batería? Es lo que más me fastidia del mío.',
            porQueNo: 'Es una pregunta sobre otra cosa que importa al elegir; no saca ninguna conclusión.',
          },
        ],
      },
    ],
    idea: 'sesgos/efecto-de-encuadre',
    explicacion:
      'Dale la vuelta a la frase del Tifón: si 92 de cada 100 no han tenido ninguna avería, 8 de cada 100 sí han tenido alguna. Del Garra, 5 de cada 100. Con el mismo precio, y si las dos marcas cuentan las averías igual, el Garra sale mejor. Pero una marca cuenta lo bueno y la otra lo malo, y a Maite le convence la que suena mejor, no la que tiene mejores números. No es efecto anclaje: ninguna cifra sirve de punto de partida para juzgar otra; es que cada dato está contado por un lado distinto.',
    pregunta: 'Si le doy la vuelta al dato, ¿me sigue sonando igual de bien?',
  },
  {
    id: 'el-primer-capitulo',
    formato: 'Grupo de mensajes de amigos',
    tanda: 2,
    mensajes: [
      {
        autor: 'Irene',
        trozos: [
          {
            texto: 'Anoche empecé Los relojes de Ulda, la serie de la que habla todo el mundo.',
            porQueNo: 'Es contexto: cuenta qué serie ha empezado, sin sacar ninguna conclusión.',
          },
          {
            texto: 'El primer capítulo se me hizo lentísimo: cuarenta minutos y casi no pasa nada. Creo que la dejo.',
            porQueNo: 'Cuenta su experiencia con lo que ha visto y decide sobre su propio tiempo: dejar una serie que no te engancha es cosa de cada uno.',
          },
          {
            texto: 'Y ya no pruebo nada más de Brizna: las series de esa plataforma son todas un tostón.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Tomás',
        trozos: [
          {
            texto: 'Pues yo en Brizna he visto una de misterio y otra de cocina, y me han encantado. Aunque esta no la he probado.',
            porQueNo: 'Cuenta su propia experiencia, reconoce que esta serie no la ha visto y no dice que a todo el mundo le vaya a pasar lo mismo.',
          },
        ],
      },
    ],
    idea: 'falacias/generalizacion-apresurada',
    explicacion:
      'Irene ha visto un capítulo de una serie y ya opina de todas las series de la plataforma, que tiene muchísimas, de temas muy variados y hechas por equipos distintos. Un caso no dice cómo es el resto. Que deje la serie, o que no le apetezca probar más, es decisión suya; lo tramposo es afirmar que «todas son un tostón» habiendo visto un solo capítulo de una. No es efecto halo: el halo sería pensar que, como el capítulo es lento, también son malos los actores o la música de esa misma serie. Aquí el salto es de un caso a todos.',
    pregunta: '¿Cuántos casos he visto de verdad, y se parecen al resto?',
  },
  {
    id: 'las-dos-miniaturas',
    formato: 'Publicación en una red de vídeos',
    tanda: 2,
    sinTrampa: true,
    mensajes: [
      {
        autor: 'Mapas con Leo',
        usuario: '@mapasconleo',
        trozos: [
          {
            texto: 'Llevaba meses dudando si a mis vídeos les iban mejor las miniaturas con el mapa a todo color o las de fondo blanco.',
            porQueNo: 'Es contexto: plantea una duda, todavía no afirma nada.',
          },
          {
            texto: 'Así que lo he probado: la app tiene una opción que reparte al público al azar en dos mitades y enseña a cada mitad una miniatura distinta.',
            porQueNo: 'Al repartir al azar, los dos grupos se parecen y ven el mismo vídeo el mismo día: lo único que cambia es la miniatura.',
          },
          {
            texto: 'De 10.000 personas que vieron la de colores, entraron 900. De las 10.000 que vieron la blanca, 500. Y en los dos grupos se quedaron a verlo más o menos el mismo rato.',
            porQueNo: 'Compara los dos grupos a la vez y con muchísimos casos, en vez de mirar solo qué pasó después de cambiar la miniatura. Y comprueba que quien entra se queda a verlo: la miniatura no engaña.',
          },
          {
            texto: 'Lo he repetido con otros dos vídeos y ha salido parecido, así que en los próximos me paso a los colores.',
            porQueNo: 'Repite la prueba antes de decidir, y su conclusión se queda en lo que ha probado: sus propios vídeos.',
          },
        ],
      },
      {
        autor: 'Sonia',
        usuario: '@sonia.dibuja',
        trozos: [
          {
            texto: '¡Qué buena idea! ¿Con qué programa haces los mapas?',
            porQueNo: 'Es una pregunta; no saca ninguna conclusión.',
          },
        ],
      },
    ],
    idea: 'falacias/causa-falsa',
    explicacion:
      'Pero no lo es: Leo no dice «cambié la miniatura y luego tuve más visitas», que podría deberse a cualquier otra cosa (el tema, el día, la época del año). Compara dos grupos repartidos al azar que ven el mismo vídeo a la vez, así que lo único distinto es la miniatura. Y con miles de personas y tres vídeos, tampoco es una generalización apresurada. La trampa sería despachar la prueba con un «correlación no es causa»: comparar con un grupo parecido repartido al azar es justo como se averigua una causa.',
    pregunta: '¿Se ha comparado con otro grupo parecido en el que solo cambiaba lo que se quiere probar?',
  },
  {
    id: 'el-perfil-de-oyente',
    formato: 'Publicación en una red social',
    tanda: 2,
    mensajes: [
      {
        autor: 'Marta',
        usuario: '@marta.oye',
        trozos: [
          {
            texto: 'Ya ha salido mi resumen del año en Tararea: 31.000 minutos de música y mi canción más repetida, ¡212 veces!',
            porQueNo: 'Son datos de lo que ha escuchado: la app los saca de su historial y se pueden comprobar.',
          },
          {
            texto: 'Lo de la canción lo ha clavado: la ponía cada mañana en el bus.',
            porQueNo: 'Aquí sí acierta, pero porque la app tiene el dato: sabe qué canción puso Marta y cuántas veces. No es una descripción vaga.',
          },
          {
            texto: 'Y mi perfil de oyente: «Sientes la música más que la mayoría. Hay días que te piden energía y otros, calma, y tú siempre encuentras la canción justa». ¡Soy yo total! Esta app me conoce mejor que mis amigas.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Olga',
        usuario: '@olga_vinilo',
        trozos: [
          {
            texto: '¿Cuál es la canción? Pásamela, que busco música para el camino a clase.',
            porQueNo: 'Es una pregunta; no saca ninguna conclusión.',
          },
        ],
      },
    ],
    idea: 'sesgos/efecto-barnum',
    explicacion:
      'Los minutos y la canción salen del historial de Marta: son datos suyos. El «perfil de oyente», en cambio, valdría para cualquiera: casi todo el mundo cree que la música le llega más que a los demás, y todos tenemos días de marcha y días de calma. Y nada de eso sale del historial: ni los minutos ni la canción dicen cómo siente nadie la música. Los datos exactos hacen que el perfil parezca igual de exacto, pero son cosas distintas. No es sesgo de confirmación: Marta no busca pruebas que le den la razón; es que la frase es tan vaga que encaja con ella como encajaría con cualquiera de sus amigas.',
    pregunta: '¿Esto vale solo para mí, o para casi cualquier persona?',
  },
  {
    id: 'el-aspecto-dorado',
    formato: 'Grupo de mensajes de amigos',
    tanda: 2,
    mensajes: [
      {
        autor: 'Álex',
        trozos: [
          {
            texto: '¡Este mes he subido de Plata a Oro en Asalto Prisma!',
            porQueNo: 'Es un dato de su perfil del juego; todavía no explica a qué se debe.',
          },
          {
            texto: 'Como el día 1 empezaron las vacaciones, he jugado muchas más partidas que en todo el trimestre.',
            porQueNo: 'Cuenta cuánto ha jugado: es información, no una conclusión. Y es una pista importante.',
          },
          {
            texto: 'Y el día 1 me tocó en un cofre el aspecto dorado para el arquero. Ya sé que solo cambia el color, pero desde que lo llevo no paro de ganar. Esa racha es cosa del aspecto, os lo digo yo.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Noa',
        trozos: [
          {
            texto: '¡Enhorabuena! ¿Jugamos una partida esta noche?',
            porQueNo: 'Es una felicitación y una propuesta; no saca ninguna conclusión.',
          },
        ],
      },
    ],
    idea: 'falacias/causa-falsa',
    explicacion:
      'Álex gana más desde que lleva el aspecto dorado, pero también desde que empezaron las vacaciones y juega muchas más partidas. Lo que más cambió ese mes fue cuánto practicaba; el aspecto, como él mismo dice, solo cambia el color. Que una cosa llegue antes que otra no la convierte en su causa. No es sesgo de confirmación: Álex no se queda solo con las partidas que le dan la razón (ha subido de verdad); da por causa algo que coincidió en el tiempo con otro cambio que lo explica mucho mejor: cuánto juega.',
    pregunta: '¿Qué más cambió a la vez, y podría ser eso la causa?',
  },
  {
    id: 'la-gata-que-se-queda-sola',
    formato: 'Pantalla de una aplicación',
    tanda: 2,
    mensajes: [
      {
        autor: 'Garabato',
        trozos: [
          {
            texto: 'Vas a cancelar tu suscripción a Garabato Plus (4,99 € al mes).',
            porQueNo: 'Dice qué estás haciendo y cuánto cuesta: es información.',
          },
          {
            texto: 'Si cancelas, a final de mes dejarás de tener los pinceles premium. Tus dibujos seguirán guardados.',
            porQueNo: 'Explica qué pierdes y qué no: justo lo que necesitas saber para decidir.',
          },
          {
            texto: 'Mina, tu gata dibujante, se va a quedar muy solita… ¿De verdad quieres abandonarla?',
            trampa: true,
          },
        ],
      },
    ],
    idea: 'falacias/apelacion-a-la-emocion',
    explicacion:
      'Mina es solo la mascota dibujada de la app: no se queda sola ni triste. La frase busca que te sientas culpable para que sigas pagando, en lugar de darte una razón para quedarte (por ejemplo, recordarte para qué te sirven los pinceles premium). Lo que sí sirve para decidir ya te lo ha dicho: cuánto cuesta y qué pierdes. No es efecto de encuadre: no cuenta un dato de forma que suene peor; en esa frase no hay ningún dato, solo pena y culpa.',
    pregunta: 'Aparte de lo que me hace sentir, ¿qué razón me da?',
  },
  // --- Tanda 3 (22-12-2026): /practica/te-la-cuelan/tanda-3/ ---
  {
    id: 'la-cafetera-del-piso',
    formato: 'Grupo de mensajes de un piso compartido',
    tanda: 3,
    mensajes: [
      {
        autor: 'Sergio',
        trozos: [
          {
            texto: 'Se ha roto la cafetera. En la tienda de abajo hay dos a 60 € cada una: una de cápsulas y otra de café molido.',
            porQueNo: 'Es información: qué ha pasado y qué opciones hay.',
          },
          {
            texto: 'Me da igual cuál cojamos: las dos hacen café y cuestan lo mismo, así que nos van a salir igual de caras.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Paula',
        trozos: [
          {
            texto: 'Yo prefiero la de cápsulas: por las mañanas es más rápida y no hay que limpiar nada.',
            porQueNo: 'Es su preferencia y da razones. La comodidad es una diferencia real, y pagar algo más por ella puede ser razonable si se sabe cuánto más.',
          },
        ],
      },
      {
        autor: 'Iván',
        trozos: [
          {
            texto: 'Ojo, que las cápsulas de esa tienda salen a 35 céntimos cada una. Y un paquete de café molido de 3 € da para unas 30 tazas.',
            porQueNo: 'Son datos concretos que se pueden comprobar en la tienda: justo lo que hace falta para comparar cuánto cuesta cada taza.',
          },
        ],
      },
    ],
    idea: 'falacias/falsa-equivalencia',
    explicacion:
      'Las dos cafeteras se parecen en algo: hacen café y cuestan lo mismo al comprarlas. Pero se diferencian justo en lo que decide si algo sale caro: lo que se gasta en café cada día. Con las cápsulas de esa tienda, 35 céntimos por taza; con el paquete de 3 €, unos 10 (3 € entre 30 tazas). Con tres cafés al día, esos 25 céntimos de diferencia por taza suman más de 250 € al año. Elegir las cápsulas por comodidad puede tener sentido; lo tramposo es decir que las dos salen igual. No es efecto anclaje: ninguna cifra sirve de punto de partida para juzgar otra; es que Sergio compara solo el precio de la cafetera y deja fuera lo que más cuesta.',
    pregunta: '¿En qué se parecen las dos opciones, y es eso lo que importa para lo que estamos decidiendo?',
  },
  {
    id: 'la-estanteria-del-portal',
    formato: 'Grupo de mensajes de los vecinos',
    tanda: 3,
    mensajes: [
      {
        autor: 'Pilar (2.º B)',
        trozos: [
          {
            texto: 'Propongo poner en el portal una estantería pequeña para dejar y coger libros. La monto yo y la reviso cada semana.',
            porQueNo: 'Es una propuesta concreta, y dice quién se encarga.',
          },
          {
            texto: 'Si os parece, la probamos tres meses y, si da problemas, la quitamos.',
            porQueNo: 'Pone un freno desde el principio: un plazo para probar y una forma de echarse atrás.',
          },
        ],
      },
      {
        autor: 'Ramón (1.º A)',
        trozos: [
          {
            texto: '¿Dónde iría? El portal es estrecho y con el carro de la compra ya cuesta pasar.',
            porQueNo: 'Avisa de un problema concreto y cercano, que se comprueba midiendo el portal. No es una cadena de pasos, sino una sola pregunta.',
          },
        ],
      },
      {
        autor: 'Julián (3.º A)',
        trozos: [
          {
            texto: 'Hoy son libros; mañana alguien deja una tele vieja, luego bolsas de basura, y en dos meses tenemos cucarachas y el portal hecho un vertedero. Yo voto que no.',
            trampa: true,
          },
        ],
      },
    ],
    idea: 'falacias/pendiente-resbaladiza',
    explicacion:
      'Julián encadena pasos sin explicar ninguno: ¿por qué unos libros llevarían a una tele vieja, y una tele a bolsas de basura? Y en cada paso hay sitio para pararse: Pilar revisa la estantería cada semana y, si sale mal, se quita a los tres meses. Que alguien deje algún trasto es posible; que el portal acabe hecho un vertedero no está justificado en absoluto. No es falso dilema: Julián no reduce las opciones a dos; da por seguro que un primer paso pequeño lleva sin remedio a un desastre.',
    pregunta: '¿Por qué cada paso llevaría al siguiente, y dónde se podría parar?',
  },
  {
    id: 'la-espada-de-cristal',
    formato: 'Foro de un videojuego',
    tanda: 3,
    mensajes: [
      {
        autor: 'Tomeu',
        usuario: '@tomeu.pixel',
        trozos: [
          {
            texto: 'En Sendas de Ámbar, ¿la espada de cristal aparece si hablas con la herrera antes de cruzar el puente? He hecho una encuesta en el foro.',
            porQueNo: 'Plantea una pregunta y cuenta qué ha hecho para averiguarlo; todavía no concluye nada.',
          },
          {
            texto: 'Han votado 1.400 personas, y el 81 % dice que sí.',
            porQueNo: 'Es el resultado de la encuesta, contado tal cual: dice cuánta gente cree que sí. El problema estaría en lo que se concluya con ese dato.',
          },
          {
            texto: 'Con tanta gente diciendo que sí, no hace falta probarlo: es así. Ya lo he puesto en la guía del foro.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Nora',
        usuario: '@nora.mapas',
        trozos: [
          {
            texto: 'Yo lo intenté anoche: hablé con la herrera, crucé el puente y nada. Igual hice algo mal; esta tarde lo pruebo otra vez y os cuento.',
            porQueNo: 'Cuenta lo que ha probado ella misma y no saca una regla de un solo intento: propone repetirlo.',
          },
        ],
      },
    ],
    idea: 'falacias/apelacion-a-la-mayoria',
    explicacion:
      'Votar en una encuesta es un clic: nadie tiene que decir si lo ha probado, y mucha gente vota lo que ha leído en otro comentario. Así que el 81 % dice cuánta gente lo cree, no cuánta lo ha comprobado: es una buena pista para saber qué probar primero, pero no una prueba de que la espada aparezca. Y en un juego comprobarlo cuesta poco: basta con probarlo varias veces, como propone Nora. Lo tramposo es tomar los votos como prueba y, encima, apuntarlo en la guía, que leerán muchos más. No es efecto de verdad ilusoria: Tomeu no se lo cree porque lo haya oído muchas veces, sino porque lo ha votado mucha gente.',
    pregunta: '¿Cómo lo sabe toda esa gente: lo ha comprobado o solo lo cree?',
  },
  {
    id: 'la-misma-contrasena',
    formato: 'Grupo de mensajes de la familia',
    tanda: 3,
    sinTrampa: true,
    mensajes: [
      {
        autor: 'Andrés',
        trozos: [
          {
            texto: 'Yo uso la misma contraseña para todo: el correo, el banco, las tiendas… Así no se me olvida.',
            porQueNo: 'Cuenta lo que hace y por qué; todavía no hay ningún razonamiento que juzgar.',
          },
        ],
      },
      {
        autor: 'Carmen',
        trozos: [
          {
            texto: 'El problema es este: de vez en cuando roban las contraseñas de alguna web, y eso no depende de ti, sino de lo bien que las proteja esa web.',
            porQueNo: 'El primer paso está justificado: pasa de vez en cuando, y suele salir en las noticias. Y no dice que le vaya a pasar seguro, sino que puede pasar.',
          },
          {
            texto: 'Quien las roba no se queda ahí: prueba esas mismas contraseñas en correos y en otras webs, con programas que lo hacen solos.',
            porQueNo: 'Explica por qué un paso lleva al siguiente: probar la misma contraseña en otros sitios es fácil y barato, y por eso se hace.',
          },
          {
            texto: 'Y si entran en tu correo, pueden darle a «he olvidado mi contraseña» en muchas de tus otras cuentas y cambiarlas.',
            porQueNo: 'Otro paso que cualquiera puede comprobar: muchísimas webs (tiendas, redes) mandan al correo el enlace para cambiar la contraseña. Los bancos suelen pedir algo más.',
          },
          {
            texto: 'Por eso: una contraseña distinta para cada sitio, con un gestor que las recuerde por ti si hace falta. Y la verificación en dos pasos en el correo y en el banco.',
            porQueNo: 'Propone frenos concretos para cortar la cadena, en vez de solo asustar con el final.',
          },
        ],
      },
    ],
    idea: 'falacias/pendiente-resbaladiza',
    explicacion:
      'Pero no lo es: la cadena es corta y cada paso tiene su porqué. A veces roban las contraseñas de una web; probarlas en otros sitios es fácil, y por eso se hace; y el correo abre la puerta a cambiar muchas de las demás. Carmen no dice que vaya a pasar sin remedio, sino que repetir la contraseña permite que un solo robo llegue a muchas cuentas, y explica cómo cortar la cadena. Avisar así es sensato; la trampa sería despacharlo con un «eso es una pendiente resbaladiza».',
    pregunta: '¿Se explica por qué cada paso lleva al siguiente, y se dice cómo pararlo?',
  },
  {
    id: 'la-cena-del-equipo',
    formato: 'Grupo de mensajes de un equipo de baloncesto',
    tanda: 3,
    mensajes: [
      {
        autor: 'Marina',
        trozos: [
          {
            texto: 'Para la cena de fin de temporada ya pagué 150 € por el alquiler del reservado del mesón, el viernes 20. No los devuelven.',
            porQueNo: 'Es información: qué se ha pagado y que no se puede recuperar.',
          },
          {
            texto: 'Pero en la encuesta, de los 14 del equipo, solo 4 podemos el viernes. El sábado 21 podemos casi todos.',
            porQueNo: 'Es el dato que más importa. Aquí contar votos sí sirve: la cena es para juntarse, y la encuesta dice qué día puede venir más gente.',
          },
        ],
      },
      {
        autor: 'Edu',
        trozos: [
          {
            texto: 'El bar de la plaza nos hace la cena el sábado al mismo precio por persona, sin pagar nada por adelantado.',
            porQueNo: 'Es una opción nueva, y mira hacia delante: lo que costaría cenar el sábado a partir de ahora.',
          },
        ],
      },
      {
        autor: 'Marina',
        trozos: [
          {
            texto: 'Ya, pero son 150 €. Mantenemos el viernes aunque seamos cuatro: si no, los habré tirado.',
            trampa: true,
          },
        ],
      },
    ],
    idea: 'sesgos/coste-hundido',
    explicacion:
      'Los 150 € no vuelven, se cene el viernes o el sábado. Lo que queda por decidir es qué plan es mejor a partir de ahora: el viernes, cuatro personas; el sábado, casi todo el equipo y al mismo precio. Cenar el viernes no recupera el dinero; solo deja fuera a diez. Otra cosa sería preguntar en el mesón si pueden pasar la reserva al sábado: eso sí mira hacia delante. No es efecto anclaje: los 150 € no sirven de punto de partida para juzgar otro precio; pesan porque ya están gastados.',
    pregunta: 'Si no hubiéramos pagado nada todavía, ¿qué plan elegiríamos hoy?',
  },
  {
    id: 'los-fines-de-semana-de-lluvia',
    formato: 'Grupo de mensajes de amigos',
    tanda: 3,
    mensajes: [
      {
        autor: 'Nuria',
        trozos: [
          {
            texto: '¿Cuándo hacemos por fin la ruta del pantano?',
            porQueNo: 'Es una pregunta; todavía no afirma nada.',
          },
          {
            texto: 'Yo propongo un miércoles, que aquí los fines de semana llueve siempre. Desde septiembre, la lluvia ya nos ha fastidiado tres planes.',
            trampa: true,
          },
        ],
      },
      {
        autor: 'Leo',
        trozos: [
          {
            texto: 'Entre semana yo trabajo hasta las tres. Si salimos a las cuatro, se nos hace de noche a mitad de ruta.',
            porQueNo: 'Es un problema práctico y concreto, que se comprueba mirando a qué hora anochece.',
          },
        ],
      },
      {
        autor: 'Mario',
        trozos: [
          {
            texto: 'He mirado el historial de la app del tiempo: desde septiembre, de 16 fines de semana ha llovido en 3. ¿No os acordáis de la sierra o del mercadillo medieval? Hizo un sol estupendo.',
            porQueNo: 'Es un dato que cuenta todos los fines de semana, no solo los que se recuerdan, y además menciona planes que sí salieron bien.',
          },
        ],
      },
    ],
    idea: 'sesgos/sesgo-de-disponibilidad',
    explicacion:
      'Los fines de semana en que llovió y se fastidió un plan son fáciles de recordar: hubo un disgusto. Los que hizo bueno, como el de la sierra o el del mercadillo, no dejaron huella. Por eso a Nuria le parece que llueve siempre, aunque desde septiembre solo ha llovido en 3 de 16. Para elegir día, sirve más mirar la previsión de esa semana que fiarse de la impresión (y un miércoles también puede llover). No es generalización apresurada: el problema no es que Nuria haya visto pocos casos (ha vivido los 16 fines de semana, y la lluvia solo cayó en 3), sino que unos se le han quedado grabados y los demás no.',
    pregunta: '¿Me acuerdo porque pasa mucho, o porque me llamó la atención cuando pasó?',
  },
];

/** Número de tandas (cada una tiene su página). */
export const TANDAS_TE_LA_CUELAN = 3;
export const tandaDe = (p: Publicacion) => p.tanda ?? 1;
export const rutaTanda = (n: number) => (n === 1 ? '/practica/te-la-cuelan/' : `/practica/te-la-cuelan/tanda-${n}/`);

/** Dirección directa a una publicación (en la página de su tanda). */
export const urlPublicacion = (id: string) => {
  const p = publicacionesTeLaCuelan.find((x) => x.id === id);
  if (!p) throw new Error(`«¿Te la cuelan?»: no existe la publicación «${id}».`);
  return `${rutaTanda(tandaDe(p))}#publicacion-${id}`;
};
