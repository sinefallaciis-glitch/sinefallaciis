// Mapa del sitio para buscadores: /sitemap.xml
// Se genera solo con todas las páginas públicas (portada, secciones y fichas). Las páginas sueltas (prácticas,
// juegos…) se añaden a mano abajo: si se olvida alguna, `npm run kpis` lo avisa («Páginas fuera del mapa del sitio»).
import type { APIRoute } from 'astro';
import { secciones, paginasPublico } from '../data/secciones';
import { fichasDe } from '../data/contenido';
import { tandasPractica, urlTanda } from '../data/practica';
import { experimentos, urlExperimento } from '../data/experimentos';
import { TANDAS_TE_LA_CUELAN, rutaTanda } from '../data/te-la-cuelan';

export const GET: APIRoute = async ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  const urls: { loc: string; lastmod?: string }[] = [{ loc: '/' }, { loc: '/empieza/' }, { loc: '/sobre/' }, { loc: '/privacidad/' }, { loc: '/glosario/' }, { loc: '/buscar/' }, { loc: '/falacias/chuleta/' }, { loc: '/sesgos/chuleta/' }, { loc: '/recursos/hoja-de-los-palitos/' }, { loc: '/practica/' }, { loc: '/practica/sesgos/' }, { loc: '/reto/' }, { loc: '/juegos/' }, { loc: '/juegos/el-poto-mustio/' }, { loc: '/juegos/el-caso-de-los-calcetines/' }, { loc: '/juegos/porquesi/' }, { loc: '/juegos/la-bruma/' }, { loc: '/juegos/el-trilero/' }, { loc: '/juegos/ya-que-estamos/' }, ...tandasPractica.slice(1).map((_, i) => ({ loc: urlTanda(i + 2) })), { loc: '/practica/sesgos/tanda-2/' },
    // «¿Te la cuelan?»: una página por tanda (22-12-2026). `npm run kpis` avisa si alguna página se queda fuera del mapa.
    ...Array.from({ length: TANDAS_TE_LA_CUELAN }, (_, i) => ({ loc: rutaTanda(i + 1) })),
    { loc: '/juegos/el-misterio-de-las-galletas/' }, { loc: '/juegos/el-faro-de-las-trampas/' }, { loc: '/juegos/el-juicio-del-dragon/' },
    { loc: '/juegos/experimentos/' }, ...experimentos.map((e) => ({ loc: urlExperimento(e.id) }))];
  for (const p of Object.values(paginasPublico)) urls.push({ loc: `/para/${p.slug}/` });
  for (const s of secciones) {
    const fichas = await fichasDe(s.id);
    urls.push({ loc: `/${s.id}/` });
    for (const f of fichas) {
      urls.push({ loc: `/${s.id}/${f.id}/`, lastmod: f.data.fecha.toISOString().slice(0, 10) });
    }
  }
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map((u) => `  <url><loc>${base}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
      .join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
