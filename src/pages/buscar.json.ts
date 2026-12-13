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

/** Minúsculas y sin tildes, igual que hace /buscar/ con lo que escribe el lector. */
const normal = (t = '') => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/**
 * Índice más ligero (13-12-2026): del texto de cada ficha solo guardamos cada palabra una vez, ya en minúsculas y
 * sin tildes, y quitamos las que ya están dentro de otra más larga («falacia» está dentro de «falacias»). El
 * buscador mira si lo que escribes aparece dentro del texto, palabra a palabra, así que encuentra exactamente lo
 * mismo que con el texto completo, pero el archivo pesa la mitad (437 KB → ~210 KB) y los resultados llegan antes.
 */
const palabrasDe = (texto: string) => {
  const unicas = [...new Set(normal(texto).split(/\s+/).filter((p) => p.length > 1))].sort((a, b) => b.length - a.length);
  const quedan: string[] = [];
  for (const p of unicas) if (!quedan.some((q) => q.includes(p))) quedan.push(p);
  return quedan.join(' ');
};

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
        x: palabrasDe(textoPlano(f.body)),
      });
    }
  }
  return new Response(JSON.stringify(fichas), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
