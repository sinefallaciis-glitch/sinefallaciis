# Diario de mejoras

Registro de cada revisión. Lo más reciente, arriba.

## 2026-11-29 · Generalización apresurada para mayores y peques, y mapa del sitio

**Hecho**
- Nueva falacia: «Generalización apresurada» (9-12, adolescentes y adultos), con ejemplos de videojuegos, cole,
  reseñas, trabajo y redes, y un reto final. Revisor de rigor: VISTO BUENO; quitó el nombre latino *secundum quid*
  (se asocia sobre todo a la falacia del accidente), añadió «accidente inverso» y una segunda fuente verificada
  (Fallacy Files). Comprobó que Walton (2008) trata la falacia en su capítulo 8.
- Nuevo cuento para peques: «La encuesta del brócoli» (el erizo Bruno pregunta solo a dos amigos que comen pastel).
  Revisor pedagógico: frase de Bruno más rítmica, cuentas de las cestas cuadradas, sin palabras difíciles.
- Las dos fichas se enlazan entre sí, con Ramón, Olga, Detectives y el sesgo de confirmación (que ahora enlaza a la
  falacia nueva).
- SEO: mapa del sitio automático (`/sitemap.xml`, se actualiza solo con cada ficha) y `robots.txt`.
- Sin *issues* abiertas. sinefallaciis.com responde (200).

**KPIs antes → después**
- Fichas 11 → 13 · peques 2 → 3 · 9-12: 4 → 5 ✅ · públicos cubiertos 2/5 → 3/5 ✅ (faltan peques y docentes).
- Enlaces internos por ficha 2,9 → 3,0 ✅ · huérfanas 0 · enlaces rotos 0.
- Legibilidad: peques 85,6 (cuento nuevo 85,6) · 9-12: 78,6 → 80,3. Siguen bajo objetivo «Olga» (83,8) y
  «Falso dilema» (74,9).
- Lighthouse (antes de los cambios): 97-100 en las 8 páginas medidas.
- Audiencia: los datos de Cloudflare siguen siendo los del 27-11 (10 visitas, 1 página por visita).

**Mejora del sistema (propuesta para Miguel)**: el revisor pedagógico detectó que la fórmula de legibilidad usa la
versión original de Fernández-Huerta, que resta «frases por cada 100 palabras»: así, **cuantas más frases cortas,
peor nota**, justo lo contrario de lo que pide la guía de estilo. La versión corregida usa «palabras por frase».
Cambiarla movería todas las notas y quizá los objetivos, así que no la toco sin tu visto bueno.

**Siguiente**: completar peques (2 cuentos más: el rumor que crece, *ad populum*) y docentes (guía didáctica de los
cuentos), y subir «Falso dilema» y «Olga» al objetivo.

## 2026-11-28 (noche) · Acertijos para 9-12 y Lighthouse por sección

**Hecho**
- Nuevo recurso para 9-12 años: «Detectives de falacias», seis acertijos cotidianos con solución oculta y nota
  para docentes. Revisor pedagógico (lupa con 4 preguntas, caso del hombre de paja sin mezcla con pendiente
  resbaladiza, humor sin dejar a nadie de lado) y revisor de rigor (VISTO BUENO; matizó la definición de sesgo).
- Enlazado desde las tres falacias y desde el cuento del gallo Ramón (cero huérfanas).
- Mejora del sistema: `npm run lighthouse` mide ahora una ficha de cada sección (8 páginas en vez de 5).
- Sin *issues* abiertas. sinefallaciis.com responde (200) y ya sirve el cuento de Ramón.

**KPIs antes → después**
- Fichas 10 → 11 · 9-12: 3 → 4 · docentes 2 → 3 · públicos cubiertos 2/5 → 2/5.
- Enlaces internos por ficha 2,2 → 2,9 ✅ · huérfanas 0 · enlaces rotos 0.
- Legibilidad 9-12: 77,8 → 79 ✅. Lighthouse: 99-100 en las 8 páginas (la nueva pasó de 98 a 100 tras corregir
  el orden de títulos).

**Siguiente**: una ficha más para 9-12 (llega a 5/5 de ese público) y la guía para docentes de los cuentos.

## 2026-11-28 (tarde) · Primera revisión diaria: enlaces, actividades y un cuento nuevo

**Hecho**
- Nuevo cuento para peques: «El gallo Ramón y el sol dormilón» (correlación no es causa / *post hoc*). Revisado por
  revisor pedagógico y de rigor/originalidad (cambios aplicados: coherencia lógica con la cerda Fina, la bufanda
  ahora la acepta Ramón, traducción de *post hoc*).
- Todas las fichas enlazan ya a 2-3 fichas relacionadas (antes ninguna). Revisor de rigor: matizó Hans (efecto
  Hans el Listo, no solo sesgo de confirmación), el dato del bate y la pelota (universitarios) y la relación
  entre falacias.
- Actividad final en los dos libros (tres preguntas del «kit» de Sagan; reto del bate y la pelota, con fuente
  Frederick 2005) y en «Tres preguntas antes de compartir» (actividad para casa o clase, no se imprime).
- Accesibilidad: orden de títulos corregido en listados y cuentos; espacio que faltaba antes de «Cuéntanoslo».
- Sin *issues* abiertas. La web no se pudo comprobar desde el entorno de trabajo (acceso de red bloqueado a
  sinefallaciis.com); los datos de Cloudflare muestran visitas el 27-11, así que responde.

**KPIs antes → después**
- Fichas 9 → 10 · peques 1 → 2 · públicos cubiertos 2/5 → 2/5.
- Actividad 67% → 100% ✅ · enlaces internos por ficha 0 → 2,2 ✅ · huérfanas 9 → 0 ✅.
- Legibilidad: peques 83,5 → 85,8 ✅; solo «Olga» queda por debajo (83,8). Falso dilema y Hans ya cumplen.
- Lighthouse accesibilidad: 98 → 100 en todas las páginas medidas.
- Audiencia: 10 visitas (30 d), 1 página por visita: los enlaces internos deberían subirla.

**Mejora del sistema (propuesta)**: `npm run lighthouse` solo mide las 3 primeras fichas por orden alfabético;
convendría medir una de cada sección. Ajuste menor pendiente.

**Siguiente**: contenido para 9-12 (acertijos «¿qué falacia es?») y una ficha para docentes (guía de los cuentos).

## 2026-11-28 · Puesta en marcha del sistema de mejora continua

**Hecho**
- Nuevo cuento «El misterio del bocadillo de la osa Olga» (sustituye a «El zorro que vio un dragón», que Miguel
  no veía convincente).
- Campo `publico` (edades) y `fuentes` en todas las fichas; se muestran en cada página.
- Enlace «Cuéntanoslo» en cada ficha para reportar errores o sugerencias (GitHub Issues).
- Estrategia (`docs/ESTRATEGIA.md`), KPIs (`docs/KPIS.md`), backlog (`docs/BACKLOG.md`) y reglas de trabajo (`CLAUDE.md`).
- Scripts de medición: `npm run kpis` y `npm run lighthouse`.
- Revisión diaria automática programada.

**KPIs de partida**
- 9 fichas · públicos cubiertos 2/5 · fuentes 100% · actividad 67% · enlaces internos 0 · huérfanas 9.
- Lighthouse: 100 / 98-100 / 100 / 100.

**Siguiente**: enlazar fichas entre sí y crear contenido para peques y para 9-12.
