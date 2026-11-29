# Propuesta: cómo pueden dejar comentarios los lectores

Respuesta a la *issue* #2 (petición de Miguel, 29-11-2026). **Es solo una propuesta: no se ha implantado nada.**
Recoger mensajes de lectores necesita tu decisión expresa (CLAUDE.md).

## El problema

Hoy el enlace «Cuéntanoslo» de cada ficha lleva a GitHub. Para escribir hace falta una cuenta de GitHub, algo que
casi ninguna familia, docente o niño tiene. Por eso no llega ningún comentario.

## Qué pedimos a cualquier solución

- **No pedir datos personales**: ni nombre, ni correo, ni edad. Solo el mensaje y, si quieren, la ficha de la que
  hablan. Así casi no hay datos que proteger. Ojo: en España, para tratar datos de menores de 14 años hace falta el
  permiso de sus padres (ley de protección de datos, art. 7). No pedir datos evita el problema.
- **Aviso claro** junto al formulario: «No escribas tu nombre, correo ni datos tuyos o de otros».
- **Freno al *spam***.
- **Gratis**.
- **Que la revisión diaria pueda leer los mensajes** y actuar (corregir un error, apuntar una idea).

## Opciones

### A. Formulario externo gratuito (Tally)

Un enlace «Cuéntanoslo» que abre un formulario de Tally (empresa europea; el plan gratuito permite formularios y
respuestas sin límite, según su web).

- ✅ Listo en 15 minutos. No hay que tocar la web más que el enlace.
- ✅ Freno al *spam* incluido. Los mensajes no son públicos.
- ❌ Hay que crear una cuenta en Tally (tú). Los mensajes quedan en otra empresa más.
- ❌ **La revisión diaria no los puede leer** salvo que me pases una clave de acceso a Tally o me los copies tú.

### B. Un correo de contacto (contacto@sinefallaciis.com)

Cloudflare puede reenviar gratis ese correo a tu buzón («Email Routing»).

- ✅ Lo más sencillo para quien escribe. Privado.
- ❌ Al escribir un correo, la gente envía su dirección: ya es un dato personal (y si es un niño, de un menor).
- ❌ Más *spam*. Y la revisión diaria **no puede leer tu correo**: tendrías que pasarme los mensajes.
- ❌ Hay que tocar un ajuste de Cloudflare (lo harías tú).

### C. Formulario propio que crea una *issue* sin cuenta de GitHub (recomendada)

Una cajita al pie de cada ficha: «¿Has visto un error o tienes una idea?». El mensaje llega a GitHub como *issue*
con la etiqueta «lector». Por dentro, un pequeño programa en Cloudflare (el mismo sitio donde ya vive la web) hace
de cartero.

- ✅ **La revisión diaria lo lee cada mañana** y responde o corrige, como ya hace con las *issues*.
- ✅ Gratis (cabe de sobra en el plan gratuito de Cloudflare). Sin cuentas nuevas para los lectores.
- ✅ Freno al *spam* con Cloudflare Turnstile (gratis, sin las «fotos de semáforos» de otros sistemas).
- ✅ El programa borra automáticamente cualquier cosa que parezca un correo o un teléfono antes de publicar.
- ❌ **Los mensajes son públicos** (el repositorio es público). Se avisa al lado de la caja: «Tu mensaje será
  visible». Si llega algo inapropiado, la revisión diaria lo cierra y te avisa.
- ❌ Hay que programarlo (lo hago yo, en una PR para que la revises) y tú tendrías que dar dos permisos una sola vez:
  una clave de GitHub que **solo** sirva para crear *issues* y activar Turnstile en Cloudflare. Te guiaría paso a paso.

## Recomendación

**C**, porque es la única que cierra el círculo: el lector escribe → la revisión diaria lo lee al día siguiente →
se corrige y se le contesta. Si prefieres algo inmediato mientras tanto, **A** sirve como puente.

## Lo que necesito de ti

Elegir A, B o C (o ninguna). Con C, en la siguiente revisión preparo el formulario en una PR (sin activar) y te
dejo las instrucciones para los dos permisos.
