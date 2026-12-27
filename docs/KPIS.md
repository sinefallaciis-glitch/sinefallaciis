# KPIs de Sine Fallaciis

Los KPIs sirven para decidir **qué mejorar cada día**. Se miden con:

```bash
npm run build
npm run kpis -- --guardar   # KPIs internos → data/kpis-historico.jsonl
npm run lighthouse          # calidad técnica (si hay navegador)
npm run pantallas           # largo de cada página en el móvil → data/pantallas.json (si hay Playwright)
```

## Objetivos del trimestre (OKR, diciembre 2026 - febrero 2027)

La misión es que gente de todas las edades **aprenda** a pensar mejor, no solo que haya muchas fichas. Por eso
los objetivos miran tres cosas: que cada idea llegue a cada edad, que se pueda practicar y que la web sea cómoda
de usar. Se revisan a final de febrero (decisión del 05-12-2026).

**Revisión del 13-12-2026** (a petición de Miguel): el objetivo es que la gente se interese por pensar
críticamente y lo practique, no cumplir números. Al revisar los OKR se vio que dos empujaban mal: «≥60 % de ideas
con cuento» bajaba cada vez que se publicaba una falacia (y empujaba a escribir cuentos por cumplir, incluso de
ideas que no tienen sentido para peques), y «≥8 fichas al mes» premia el volumen. Con 25 falacias y 9 sesgos, lo
básico ya está; ahora importa más **que apetezca** y que se practique.

**Revisión del 27-12-2026** (domingo, con la pregunta de la misión: ¿qué haría que más gente se interese y practique?):
- Se añaden dos datos, **sin meta**: cuentos que solo se leen (Miguel, 24-12: a peques y padres no les interesan) y falacias y
  sesgos con un experimento para tocar en su ficha. No hay que llegar a ningún número: un experimento solo se hace si la idea se entiende mejor viéndola.
- «Páginas por visita» deja de salir en rojo mientras Cloudflare registre menos de 100 cargas al mes: con 6 no dice nada.
- Los demás se quedan igual.

**O1. Que apetezca: formatos que enganchen a cada edad.** Que alguien llegue por curiosidad y se quede jugando.
- KR1: un formato nuevo y original al mes, más allá de la ficha de texto (reto del día, juego de «pillar» la
  trampa en anuncios inventados, carnet de detective, baraja imprimible para clase…), probado en el móvil y con
  el visto bueno del lector escéptico.
- KR2: las ~10 ideas más útiles para cada edad tienen una puerta de entrada para esa edad (para peques, un cuento
  o juego; para 9-12, un acertijo o reto; para adolescentes, un caso de redes o publicidad). La lista de esas
  ideas por edad la decide el equipo editorial y se revisa; no es un porcentaje de todo el contenido.
  La lista está en `data/ideas-clave.json` (18-12-2026) y `npm run kpis` dice cuántas tienen puerta y cuáles no
  (hoy: peques 9/10, 9-12 10/11, adolescentes 8/11). Es un aviso de huecos, no una meta: si una idea de la lista
  resulta poco útil para esa edad, se cambia la lista, no se fuerza una puerta.
- KR3: guía didáctica para 9-12 años publicada ✅ (08-12) y una baraja o material imprimible de clase.

**O2. Pasar de leer a practicar.** Se aprende haciendo, no leyendo.
- KR1: falacias con al menos un caso en /practica/ ≥80 % (hoy 100 % ✅) y sesgos ≥80 % (hoy 100 % ✅).
- KR2: que la práctica dé un motivo para volver (un reto nuevo cada día o cada semana).
- KR3: páginas por visita ≥2 cuando haya visitas reales. Antes, **arreglar la medida**: hoy la audiencia parece
  contar robots (aviso, no meta).

**O3. Cómoda de leer en el móvil y rigurosa.**
- KR1: 0 páginas por encima del máximo de pantallas en el móvil (hoy 0 ✅).
- KR2: Lighthouse ≥95 en todo y 0 enlaces rotos (se mantiene).
- KR3: comentarios de lectores respondidos en ≤7 días y explicados a Miguel en cada informe.

Ya no son metas, solo datos del informe: número de fichas, fichas nuevas al mes, % de ideas con cuento e
historias publicadas (el antiguo KR2 de 8 sesgos y 6 historias ya se cumplió).

**Si la gente aprende no se mide con un número, y es a propósito** (decisión de Miguel, 05-12-2026). Se descartó
guardar los aciertos de /practica/: no sabemos quién juega por primera vez, fallar un caso difícil puede enseñar
más que acertar uno fácil y, si «más aciertos» fuera un objetivo, la forma más fácil de cumplirlo sería hacer
casos más obvios. Por eso los indicadores de arriba son **avisos para no dejar huecos, no notas que subir** (igual
que la legibilidad). Que un caso sea bueno, y no demasiado fácil, lo decide el lector escéptico. Para saber si la
web ayuda se usan señales cualitativas: lo que escriben los lectores en el formulario de las fichas, lo que
cuentan familias y docentes y, cuando haya visitas reales, si la gente vuelve y pasa de leer a practicar.

## Indicador principal (North Star)

**Fichas de calidad disponibles por público**: nº de públicos (de 5) con al menos 5 fichas que cumplen
todos los criterios de calidad. Cuando haya analítica (fase 4), pasará a ser **lecturas semanales de fichas**.

## 1. Contenido (crecimiento)

| KPI | Objetivo | Por qué importa |
|---|---|---|
| Fichas publicadas | Crecer cada semana | Más herramientas para pensar |
| Públicos con ≥5 fichas | 5/5 | La web es para todas las edades |
| Fichas nuevas en 30 días | solo dato (desde el 13-12) | Más fichas no es mejor por sí solo |
| Días desde la última ficha | ≤7 | La web está viva |

## 2. Calidad

| KPI | Objetivo | Por qué importa |
|---|---|---|
| Fichas con fuentes (falacias, sesgos, historias) | 100% | Rigor: predicar con el ejemplo |
| Fichas con actividad o preguntas finales | ≥90% | Pasar de leer a pensar |
| Fichas con público asignado | 100% | Que cada cual encuentre lo suyo |
| Legibilidad INFLESZ (solo alarma) | ninguna ficha por debajo de: peques 80 · 9-12 70 · adolescentes 65 · adultos 55 | Adaptado a cada edad |
| Enlaces internos por ficha | ≥2 | Una idea lleva a otra |
| Fichas huérfanas | 0 | Ninguna ficha queda escondida |
| Errores de contenido reportados y sin resolver | 0 a los 7 días | Corregir es parte del método |

La legibilidad se mide con el índice **INFLESZ** (fórmula de Szigriszt-Pazos, con la escala validada en España por
Barrio-Cantalejo et al., 2008): cuanto más alto, más fácil. Escala: menos de 40 muy difícil · 40-55 algo difícil ·
55-65 normal · 65-80 bastante fácil · más de 80 muy fácil. Premia palabras cortas y frases cortas, como pide la guía
de estilo.

**Es una alarma, no una meta.** No se persigue subir la nota: solo avisa si una ficha queda por debajo del umbral de
su público, y entonces el revisor pedagógico decide. Un texto puede puntuar bien y ser malo; la revisión manda.
Nunca se cambian palabras solo para subir la nota.

*Cambio del 29-11-2026*: antes se usaba una versión de Fernández-Huerta que restaba «frases por cada 100 palabras».
Con ella, partir una frase larga en dos **bajaba** la nota: premiaba lo contrario de la guía. El error de esa versión
está documentado (G. Law, LINGUIST List, 2011). Las cifras de legibilidad anteriores a esa fecha en
`data/kpis-historico.jsonl` no son comparables con las nuevas.

## 2 bis. Aprender y equilibrio (desde el 05-12-2026)

| KPI | Objetivo | Por qué importa |
|---|---|---|
| Falacias y sesgos con cuento para peques (campo `ideas` de los cuentos) | solo dato (desde el 13-12) | Ver O1-KR2: lo que importa es que las ideas clave para peques tengan su puerta de entrada |
| Cuentos que solo se leen (sin campo `animado`) | solo dato (desde el 27-12) | Los cuentos de solo texto no enganchan: pasarlos a animados poco a poco |
| Falacias y sesgos con un experimento para tocar en la ficha | solo dato (desde el 27-12) | Hacer entra mejor que leer. Un experimento nuevo se añade a la lista de `scripts/kpis.mjs` |
| Ideas con más de 2 cuentos | 0 | No repetir mientras otras ideas no tienen ninguno |
| Falacias con caso en /practica/ | ≥80 % | Practicar cada idea, no solo leerla |
| Sesgos con caso en /practica/sesgos/ | ≥80 % | Practicar también las trampas de la propia mente (hoy 100 %: al publicar un sesgo nuevo, añadir su caso) |
| Sección con más fichas nuevas en 14 días | ≤50 % de lo nuevo | Que la web crezca equilibrada (no solo cuentos o solo falacias). Tiene sentido desde mediados de diciembre: antes, todo es «nuevo» |
| Páginas demasiado largas en el móvil (`npm run pantallas`) | 0 | Cuántas pantallas de móvil hay que bajar para verla entera. Máximo: listados 10, fichas 16, páginas de consulta (glosario, guías, chuletas, las prácticas y cada tanda de /practica/) 20 |

Una «pantalla» es lo que cabe en un móvil normal (375 × 667 px). Una ficha de falacia hoy ocupa 13-15; la lista
de cuentos, 8.

## 3. Técnico

| KPI | Objetivo |
|---|---|
| Compilación sin errores | Siempre |
| Enlaces internos rotos | 0 |
| Imágenes sin texto alternativo | 0 |
| Páginas sin meta descripción | 0 |
| Fichas y juegos sin imagen para compartir (`public/og/`, misma ruta que la página; juegos, desde el 27-12; se arregla con `npm run og`) | 0 |
| Fichas sin dibujo, menos los cuentos animados (`src/data/dibujos.ts`; recursos, desde el 27-12) | 0 |
| Lighthouse: rendimiento, accesibilidad, buenas prácticas, SEO | ≥95 en todas |

## 4. Audiencia

Cloudflare Web Analytics está activo (sin cookies, respetuoso con la privacidad). Cada mañana la acción de GitHub
«Analítica diaria» (`.github/workflows/analitica.yml` + `scripts/analitica.mjs`) descarga los datos a
`data/visitas.json` y `data/visitas-historico.jsonl`, y `npm run kpis` los incluye en el informe.
Necesita los secretos `CLOUDFLARE_API_TOKEN` (solo lectura de analítica) y `CLOUDFLARE_ACCOUNT_ID` en GitHub.

| KPI | Objetivo inicial |
|---|---|
| Visitantes únicos semanales | Establecer línea base y crecer |
| Páginas vistas por visita | ≥2 (solo se valora con 100 cargas registradas al mes o más) |
| Fichas más y menos leídas | Revisar cada semana |
| Procedencia (buscadores, redes, directo) | Diversificar |
| Sugerencias y errores recibidos (GitHub Issues) | Responder en ≤7 días |

**Ojo con las cifras pequeñas** (09-12-2026): Cloudflare guarda solo una muestra de las visitas y multiplica para
estimar el total. Con poco tráfico, por eso salen siempre múltiplos de 10: «10 visitas» puede ser una sola visita
real. Hasta que haya bastante tráfico, estas cifras sirven para ver si llega alguien, no para comparar días.

## Cómo se usan

1. Cada día se miden los KPIs y se comparan con el día anterior (`data/kpis-historico.jsonl`).
2. Se elige la mejora con más impacto sobre los KPIs en rojo (⚠️), siguiendo `docs/BACKLOG.md`.
3. Se apunta en `docs/DIARIO.md` qué se hizo y cómo cambió cada KPI.
4. Una vez al mes se revisan los objetivos: si alguno se cumple siempre, se sube el listón.
