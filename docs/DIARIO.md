# Diario de mejoras

Registro de cada revisión. Lo más reciente, arriba.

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
