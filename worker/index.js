// «Cartero» de comentarios de lectores.
//
// Recibe el formulario «¿Has visto un error o tienes una idea?» de cada ficha y lo convierte en una issue de GitHub
// (etiqueta «lector»), que la revisión diaria lee cada mañana. El resto de la web son archivos estáticos (dist/).
//
// No guarda nada más: ni nombre, ni correo, ni IP. Antes de publicar borra lo que parezca un correo, un teléfono o un DNI (si cambia, cambiar también /privacidad/).
//
// Necesita tres valores en Cloudflare (Workers → sinefallaciis → Settings → Variables and Secrets):
//   GITHUB_TOKEN      (secreto) clave de GitHub con permiso SOLO para crear issues en este repositorio
//   TURNSTILE_SECRET  (secreto) clave secreta de Cloudflare Turnstile (freno al spam)
// Sin ellos, el formulario responde «todavía no está activo» y no hace nada.

const REPO = 'sinefallaciis-glitch/sinefallaciis';
const MAX = 2000;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/comentario') {
      if (request.method !== 'POST') return json({ ok: false, error: 'Método no permitido' }, 405);
      try {
        return await comentario(request, env);
      } catch (e) {
        return json({ ok: false, error: 'No se ha podido enviar. Inténtalo más tarde.' }, 500);
      }
    }
    return env.ASSETS.fetch(request);
  },
};

async function comentario(request, env) {
  if (!env.GITHUB_TOKEN || !env.TURNSTILE_SECRET) {
    return json({ ok: false, error: 'El formulario todavía no está activo.' }, 503);
  }
  const datos = await request.formData();

  // Trampa para robots: un campo oculto que las personas no rellenan.
  if ((datos.get('web') || '').toString().trim()) return json({ ok: true });

  const mensaje = (datos.get('mensaje') || '').toString().trim().slice(0, MAX);
  if (mensaje.length < 5) return json({ ok: false, error: 'Escribe un poco más, por favor.' }, 400);

  let pagina = (datos.get('pagina') || '').toString();
  if (!/^\/[a-z0-9\-\/]*$/.test(pagina) || pagina.length > 200) pagina = '/';

  // Freno al spam: Cloudflare Turnstile.
  const verificacion = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret: env.TURNSTILE_SECRET,
      response: (datos.get('cf-turnstile-response') || '').toString(),
    }),
  }).then((r) => r.json());
  if (!verificacion.success) return json({ ok: false, error: 'No hemos podido comprobar que eres una persona. Recarga la página y prueba otra vez.' }, 400);

  const limpio = anonimizar(mensaje);
  const cita = limpio.split('\n').map((l) => '> ' + l).join('\n');
  const respuesta = await fetch(`https://api.github.com/repos/${REPO}/issues`, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      accept: 'application/vnd.github+json',
      'user-agent': 'sinefallaciis-comentarios',
    },
    body: JSON.stringify({
      title: `[Lector] ${pagina}`,
      body: `Comentario anónimo enviado desde el formulario de https://sinefallaciis.com${pagina}\n\n${cita}\n\n---\n_Un programa intenta borrar correos, teléfonos y DNI; puede fallar._`,
      labels: ['lector'],
    }),
  });
  if (!respuesta.ok) return json({ ok: false, error: 'No se ha podido enviar. Inténtalo más tarde.' }, 502);
  return json({ ok: true });
}

// Borra correos, teléfonos y enlaces a perfiles, y evita menciones (@usuario) que avisarían a gente en GitHub.
export function anonimizar(texto) {
  return texto
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[correo borrado]')
    .replace(/\b(\d{8}|\d{1,2}\.\d{3}\.\d{3}|[XYZ][ -]?\d{7})[ -]?[A-HJ-NP-TV-Z]\b/gi, '[DNI borrado]')
    .replace(/(\+?\d[\d\s.-]{7,}\d)/g, '[número borrado]')
    .replace(/@(?=\w)/g, '@​');
}

function json(datos, estado = 200) {
  return new Response(JSON.stringify(datos), {
    status: estado,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}
