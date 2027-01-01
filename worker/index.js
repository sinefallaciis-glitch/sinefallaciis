// La web son archivos estáticos (dist/). Este programa solo contesta a la dirección del antiguo formulario de comentarios, retirado el 31-12-2026:
// quien tenga abierta una página vieja recibe un aviso y su mensaje no se guarda ni se envía a ningún sitio. No quitar el archivo sin comprobar antes
// en una vista previa que Cloudflare publica bien sin él.
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/api/comentario') {
      return new Response(JSON.stringify({ ok: false, error: 'El formulario ya no está activo y tu mensaje no se ha guardado. Escríbenos a sinefallaciis@gmail.com.' }), {
        status: 410,
        headers: { 'content-type': 'application/json; charset=utf-8' },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
