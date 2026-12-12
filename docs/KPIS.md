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

**O1. Cada idea, para cada edad.** Que una falacia o un sesgo se pueda trabajar en casa con peques, en clase con
9-12 años y a solas siendo adulto.
- KR1: falacias y sesgos con cuento para peques ≥60 % (hoy 45 %), sin repetir idea mientras otras no tengan cuento.
- KR2: 8 sesgos (hoy 9 ✅) y 6 historias (hoy 6 ✅, desde el 12-12).
- KR3: guía didáctica para 9-12 años publicada (propuesta el 08-12: /recursos/guia-didactica-9-12/, pendiente de aprobar).

**O2. Pasar de leer a practicar.** Se aprende haciendo, no leyendo.
- KR1: falacias con al menos un caso en /practica/ ≥80 % (hoy 89 % ✅).
- KR2: una tanda de práctica de sesgos («¿Qué sesgo es?», /practica/sesgos/: hecha el 05-12 ✅, un caso por sesgo).
- KR3: páginas por visita ≥2 (hoy 1) cuando haya visitas reales (aviso, no meta: ver abajo).

**O3. Cómoda de leer en el móvil.** Que nadie se pierda haciendo *scroll*.
- KR1: 0 páginas por encima del máximo de pantallas en el móvil (hoy 0 ✅: la guía didáctica pasó de 47 a 14 con desplegables).
- KR2: Lighthouse ≥95 en todo y 0 enlaces rotos (se mantiene).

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
| Fichas nuevas en 30 días | ≥8 | Ritmo sostenido |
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
| Falacias y sesgos con cuento para peques (campo `ideas` de los cuentos) | ≥60 %, subiendo | Cada idea llega también a los más pequeños |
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
| Fichas sin imagen para compartir (`public/og/<sección>/<ficha>.png`; se arregla con `npm run og`) | 0 |
| Lighthouse: rendimiento, accesibilidad, buenas prácticas, SEO | ≥95 en todas |

## 4. Audiencia

Cloudflare Web Analytics está activo (sin cookies, respetuoso con la privacidad). Cada mañana la acción de GitHub
«Analítica diaria» (`.github/workflows/analitica.yml` + `scripts/analitica.mjs`) descarga los datos a
`data/visitas.json` y `data/visitas-historico.jsonl`, y `npm run kpis` los incluye en el informe.
Necesita los secretos `CLOUDFLARE_API_TOKEN` (solo lectura de analítica) y `CLOUDFLARE_ACCOUNT_ID` en GitHub.

| KPI | Objetivo inicial |
|---|---|
| Visitantes únicos semanales | Establecer línea base y crecer |
| Páginas vistas por visita | ≥2 |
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
