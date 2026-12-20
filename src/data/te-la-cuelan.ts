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
];

/** Dirección directa a una publicación. */
export const urlPublicacion = (id: string) => `/practica/te-la-cuelan/#publicacion-${id}`;
