# Cómo activar el formulario de comentarios (opción C)

Miguel eligió la opción C el 29-11-2026 (ver `PROPUESTA-COMENTARIOS.md`). El formulario ya está programado, pero
**no aparece en la web** hasta que se hagan estos pasos. Solo los puede hacer Miguel, porque son claves de sus cuentas.
Unos 10 minutos. Las claves secretas **nunca** se escriben en el repositorio ni en el chat: van directas a Cloudflare.

## 1. Freno al *spam* (Cloudflare Turnstile, gratis)

1. Entra en el panel de Cloudflare → menú **Turnstile** → **Add widget**.
2. Nombre: `sinefallaciis`. Dominios: `sinefallaciis.com` y `sinefallaciis.workers.dev` (este último, para que
   funcione también en las vistas previas). Modo: **Managed**. Guarda.
3. Verás dos claves:
   - **Site Key** (pública): cópiala y mándamela; esta sí se puede compartir.
   - **Secret Key** (secreta): no la compartas. Ve a **Workers & Pages → sinefallaciis → Settings → Variables and
     Secrets → Add**, tipo **Secret**, nombre `TURNSTILE_SECRET`, y pega la clave.

## 2. Permiso para crear *issues* (GitHub, gratis)

1. En GitHub: tu foto → **Settings → Developer settings → Personal access tokens → Fine-grained tokens →
   Generate new token**.
2. Nombre: `comentarios-sinefallaciis`. Caducidad: 1 año (apúntalo; la revisión diaria te avisará si deja de funcionar).
3. **Repository access**: *Only select repositories* → `sinefallaciis`.
4. **Permissions → Repository permissions → Issues: Read and write**. Nada más.
5. Genera la clave, cópiala y, en Cloudflare (mismo sitio que antes), añade otro **Secret** llamado `GITHUB_TOKEN`.

## 3. Avísame

Dime «comentarios activados» y pásame la **Site Key**. La pongo en `src/data/comentarios.ts` en una PR, compruebo en
la vista previa que un mensaje de prueba llega como *issue* y, cuando la apruebes, el formulario aparece en todas
las fichas en lugar del enlace a GitHub.

## Qué hace el formulario

- Pide solo el mensaje (máx. 2.000 caracteres). Ni nombre, ni correo, ni edad.
- Aviso junto a la caja: el mensaje será público y sin nombre; no escribir datos personales; menores de 14, con un adulto.
- Borra automáticamente lo que parezca un correo o un teléfono antes de publicarlo.
- Lo publica como *issue* «[Lector] /ruta-de-la-ficha/» con la etiqueta `lector`. La revisión diaria las lee cada
  mañana, corrige lo que proceda y cierra lo inapropiado.
- Código: `worker/index.js` (el «cartero») y `src/components/Comentario.astro` (la caja).
