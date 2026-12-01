# Backlog de mejoras

Lista priorizada. Cada día se toma lo de arriba que más mueva los KPIs. Al terminar algo, se borra de aquí y
se apunta en `docs/DIARIO.md`. Se pueden añadir ideas nuevas en cualquier momento.

Prioridad: **P1** = mueve un KPI en rojo · **P2** = mejora clara · **P3** = idea para más adelante.
Las marcadas con 🔒 necesitan aprobación de Miguel (se hacen en una rama con *pull request*).

## P1
- **Páginas por visita = 1**: hechos «Sigue pensando» y «Empieza aquí». Siguiente paso: medir si suben cuando haya visitas reales; si no, probar un enlace «Empieza aquí» en el menú (🔒 cambio de menú).
- Más falacias habituales: falacia del francotirador, falsa equivalencia, pregunta compleja (ya citada en «Petición de principio»).
- **Peques es el público con menos fichas (5)**: un cuento nuevo (p. ej. apelación a la emoción o autoridad que no sabe del tema).

## P2
- Valorar «Tu quoque» en la ruta de adolescentes de «Empieza aquí» y «Petición de principio» en alguna.
- Buscador: si se usa, añadir sinónimos (p. ej. «lógica», «argumento») y buscar también en los otros nombres del público.
- Para docentes: material de clase sobre el sesgo del superviviente (actividad «¿quién no aparece en la foto?»).
- Guía didáctica de las fichas de 9-12 (falacias y «Detectives»), como la de los cuentos.
- Cuentos largos para 4 años: «La morsa que nunca vino» (~1.080 palabras) y «Los dos tarros» (~940) superan las 600 de la guía de estilo; valorar versión más corta o partir la lectura en dos.
- Añadir cada falacia nueva a la ruta que toque en `src/pages/empieza.astro` (las rutas se eligen a mano). «Causa falsa» aún no está en ninguna ruta (todas tienen 5 paradas); valorar si sustituye a otra en la de 9-12 o adolescentes. Ya aparece en `/para/`.
- Cuento para peques sobre la autoridad que no sabe del tema, para enlazar con «Apelación a la autoridad».
- Comprobar a diario las *issues* «[Lector]» que lleguen por el formulario de comentarios (activo desde el 29-11).
- Más cuentos para peques (ya hay 5): correlación no es causa con otro ejemplo.
- Revisar el KPI de audiencia: hoy parece contar robots (10 visitas/día exactas, EE. UU., solo portada).
- Imagen para compartir por ficha (con su título), si las de sección se quedan cortas. La 404 declara `og:url` y canónica `/404/`: quitarlas en esa página.
- Glosario: añadir términos nuevos (ensayo controlado, placebo, mediana, ancla) y enlazarlos desde las fichas nuevas al escribirlas.
- `npm run lighthouse` solo mide la primera ficha de cada sección: que mida también las fichas nuevas o acepte páginas por argumento.
- Más sesgos (ya hay 3): disponibilidad, efecto Dunning-Kruger (con sus matices), efecto halo, falacia del coste hundido.
- Más historias: John Snow y el cólera, el efecto placebo, la talidomida y los ensayos clínicos, el engaño del hombre de Piltdown.

- KPI de fichas huérfanas: solo cuenta enlaces desde otras fichas, no desde «Empieza aquí» ni `/para/` (está bien así: obliga a enlazar entre fichas).
- Cuento para peques sobre la apelación a la emoción (pedir con pena vs. dar una razón).

- Cuento o reto para 9-12 sobre el anclaje («¿cuántos caramelos hay en el bote?»), para que el sesgo llegue también a ese público.

## P3
- Segunda tanda de «Detectives de falacias»: ya hay falacias suficientes (autoridad, *ad populum*, causa falsa, generalización).
- Ejercicio interactivo «¿Qué falacia es?» con puntuación.
- Versión en audio de los cuentos.
- 🔒 Activar Cloudflare Web Analytics y medir audiencia.
- 🔒 Boletín por correo.
- 🔒 Perfil en redes sociales.
- 🔒 Podcast y vídeos.
