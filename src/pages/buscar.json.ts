// Índice para el buscador de la web: /buscar.json
// Se genera solo al compilar con todas las fichas publicadas. La página /buscar/ lo descarga
// la primera vez que alguien escribe, y busca en el propio navegador (sin servicios externos).
import type { APIRoute } from 'astro';
import { secciones } from '../data/secciones';
import { fichasDe } from '../data/contenido';

/** Quita el formato Markdown y el HTML para quedarnos con el texto que se lee. */
const textoPlano = (md = '') =>
  md
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const GET: APIRoute = async () => {
  const fichas = [];
  for (const s of secciones) {
    for (const f of await fichasDe(s.id)) {
      const d: any = f.data;
      fichas.push({
        u: `/${s.id}/${f.id}/`,
        t: d.titulo,
        r: d.resumen,
        s: s.singular,
        p: d.publico,
        // Palabras clave: etiquetas, otros nombres y nombre latino (pesan más que el texto)
        k: [...d.etiquetas, ...(d.tambienLlamada ?? []), d.nombreLatin ?? '', d.autor ?? ''].join(' '),
        x: textoPlano(f.body),
      });
    }
  }
  return new Response(JSON.stringify(fichas), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
