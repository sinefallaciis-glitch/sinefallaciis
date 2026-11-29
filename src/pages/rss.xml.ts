// Fuente RSS: /rss.xml
// Lista las últimas fichas publicadas para quien quiera seguir las novedades
// con un lector de noticias (Feedly, Inoreader, el de su móvil…). Se genera sola al compilar.
import type { APIRoute } from 'astro';
import { getSeccion } from '../data/secciones';
import { ultimasFichas } from '../data/contenido';

const escapar = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  const fichas = await ultimasFichas(30);
  const items = fichas
    .map((f) => {
      const url = `${base}/${f.collection}/${f.id}/`;
      const tipo = getSeccion(f.collection as any).singular;
      return [
        '    <item>',
        `      <title>${escapar(f.data.titulo)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${f.data.fecha.toUTCString()}</pubDate>`,
        `      <category>${escapar(tipo)}</category>`,
        `      <description>${escapar(f.data.resumen)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n' +
    '  <channel>\n' +
    '    <title>Sine Fallaciis</title>\n' +
    `    <link>${base}/</link>\n` +
    `    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />\n` +
    '    <description>Novedades de Sine Fallaciis: falacias, sesgos, historias, libros y cuentos para pensar mejor.</description>\n' +
    '    <language>es-es</language>\n' +
    items +
    '\n  </channel>\n</rss>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
