# Backlog de mejoras

Lista priorizada. Cada día se toma lo de arriba que más mueva los KPIs. Al terminar algo, se borra de aquí y
se apunta en `docs/DIARIO.md`. Se pueden añadir ideas nuevas en cualquier momento.

Prioridad: **P1** = mueve un KPI en rojo · **P2** = mejora clara · **P3** = idea para más adelante.
Las marcadas con 🔒 necesitan aprobación de Miguel (se hacen en una rama con *pull request*).

## P1
- **Páginas por visita = 1**: hechos «Sigue pensando» y «Empieza aquí». Siguiente paso: medir si suben cuando haya visitas reales; si no, probar un enlace «Empieza aquí» en el menú (🔒 cambio de menú).
- Más falacias habituales: pregunta compleja (ya citada en «Petición de principio»), falacia de la falacia.
- **Peques sigue siendo el público con menos fichas (7)**: otro cuento (correlación no es causa con otro ejemplo, o generalización apresurada).

## P2
- Valorar «Tu quoque» en la ruta de adolescentes de «Empieza aquí» y «Petición de principio» en alguna.
- Buscador: hechos sinónimos y búsqueda por público; si se usa, ampliar la lista de sinónimos con lo que busque la gente.
- Para docentes: material de clase sobre el sesgo del superviviente (actividad «¿quién no aparece en la foto?»).
- Guía didáctica de las fichas de 9-12 (falacias y «Detectives»), como la de los cuentos.
- Cuentos largos para 4 años: «La morsa que nunca vino» (~1.080 palabras) y «Los dos tarros» (~940) superan las 600 de la guía de estilo; valorar versión más corta o partir la lectura en dos.
- Añadir cada falacia nueva a la ruta que toque en `src/pages/empieza.astro` (las rutas se eligen a mano). «Causa falsa» aún no está en ninguna ruta (todas tienen 5 paradas); valorar si sustituye a otra en la de 9-12 o adolescentes. Ya aparece en `/para/`.
- Guía didáctica de cuentos: al publicar cada cuento nuevo, añadir su sección (ya están los siete).
- Comprobar a diario las *issues* «[Lector]» que lleguen por el formulario de comentarios (activo desde el 29-11).
- Más cuentos para peques (ya hay 6): correlación no es causa con otro ejemplo.
- Revisar el KPI de audiencia: hoy parece contar robots (10 visitas/día exactas, EE. UU., solo portada).
- Imágenes para compartir: al publicar una ficha nueva, ejecutar `npm run og` (el KPI «Fichas sin imagen para compartir» lo avisa).
- Glosario: añadir términos nuevos (ensayo controlado, placebo, mediana, ancla) y enlazarlos desde las fichas nuevas al escribirlas.
- Más sesgos (ya hay 4): efecto Dunning-Kruger (con sus matices), efecto halo, falacia del coste hundido.
- **Más historias (solo hay 2)**: John Snow y el cólera, el efecto placebo, la talidomida y los ensayos clínicos.

- KPI de fichas huérfanas: solo cuenta enlaces desde otras fichas, no desde «Empieza aquí» ni `/para/` (está bien así: obliga a enlazar entre fichas).
- Añadir «Falsa equivalencia» a la ruta de adolescentes de «Empieza aquí» (va bien con redes y debates).
- Glosario: «analogía» y «equilibrio falso», enlazados desde la ficha de falsa equivalencia.

- Cuento o reto para 9-12 sobre el anclaje («¿cuántos caramelos hay en el bote?»), para que el sesgo llegue también a ese público.

- Ruta de «Empieza aquí»: valorar «Falacia del francotirador» en la de adolescentes (va bien con *youtubers* y predicciones).
- Glosario: «fósil» y «heurística» (salen en las fichas del 01-12, 7.ª).
- Historia de Piltdown (~1.050 palabras) supera las 900 de la guía para 9-12: si se lee poco en esa edad, valorar recortar «Qué nos enseña».

## P3
- Segunda tanda de «Detectives de falacias»: ya hay falacias suficientes (autoridad, *ad populum*, causa falsa, generalización).
- Ejercicio interactivo «¿Qué falacia es?» con puntuación.
- Versión en audio de los cuentos.
- 🔒 Activar Cloudflare Web Analytics y medir audiencia.
- 🔒 Boletín por correo.
- 🔒 Perfil en redes sociales.
- 🔒 Podcast y vídeos.
