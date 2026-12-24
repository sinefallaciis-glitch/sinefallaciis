// Genera las imágenes para compartir en redes (Open Graph, 1200×630) en public/og/:
// una general (sine-fallaciis.png), una por sección (falacias.png, sesgos.png…)
// y una por ficha con su título (public/og/<sección>/<ficha>.png).
// Se hacen con HTML y CSS propios (sin imágenes ajenas) y se guardan en el repositorio,
// así que hay que volver a ejecutarlo al publicar una ficha nueva o cambiar un título:
//   npm run og
// Si una ficha no tiene imagen propia, la web usa la de su sección (y `npm run kpis` lo avisa).
// Necesita Playwright con Chromium (no es dependencia de la web: Cloudflare no lo usa).
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, readdirSync, existsSync } from 'node:fs';
import { parse as parseYaml } from 'yaml';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

// Lee nombres y descripciones de src/data/secciones.ts sin compilar TypeScript
const ts = readFileSync(new URL('../src/data/secciones.ts', import.meta.url), 'utf8');
const secciones = [...ts.matchAll(/id: '([^']+)',\s*nombre: '([^']+)',\s*singular: '([^']+)',[\s\S]*?descripcion: '([^']+)'/g)].map(
  ([, id, nombre, singular, descripcion]) => ({ id, nombre, singular, descripcion }),
);
if (secciones.length < 6) throw new Error('No se han podido leer las secciones');

const tarjetas = [
  { id: 'sine-fallaciis', antetitulo: 'Pensamiento crítico para todas las edades', titulo: 'Sine Fallaciis', texto: 'Falacias, sesgos, historias, libros y cuentos para aprender a pensar mejor.' },
  ...secciones.map((s) => ({ id: s.id, antetitulo: 'Sine Fallaciis', titulo: s.nombre, texto: s.descripcion })),
];

// Una tarjeta por ficha publicada (sin borradores): título y resumen
for (const s of secciones) {
  const dir = new URL(`../src/content/${s.id}/`, import.meta.url);
  if (!existsSync(dir)) continue;
  for (const archivo of readdirSync(dir).filter((a) => a.endsWith('.md')).sort()) {
    const m = readFileSync(new URL(archivo, dir), 'utf8').match(/^---\n([\s\S]*?)\n---/);
    const datos = m ? parseYaml(m[1]) ?? {} : {};
    if (!datos.titulo || datos.borrador) continue;
    tarjetas.push({ id: `${s.id}/${archivo.replace(/\.md$/, '')}`, antetitulo: s.singular, titulo: datos.titulo, texto: datos.resumen ?? '', ficha: true });
  }
}

// Páginas sueltas con imagen propia (las que se comparten mucho y no son fichas de src/content)
tarjetas.push({ id: 'recursos/cambias-de-idea', antetitulo: 'Para clase', titulo: '¿Cambias de idea?', texto: 'Diez arranques de clase de unos cinco minutos: votar, hablar y volver a votar. De 9 a 16 años.', ficha: true });

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = (t) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; background: #f7f3ec; color: #1f1b16;
    font-family: Georgia, 'DejaVu Serif', 'Times New Roman', serif; position: relative; overflow: hidden; }
  .franja { position: absolute; left: 0; top: 0; bottom: 0; width: 28px; background: #a8432a; }
  .caja { position: absolute; left: 110px; right: 110px; top: 110px; }
  .ante { font-family: system-ui, 'DejaVu Sans', Arial, sans-serif; font-size: 30px; letter-spacing: 0.06em;
    text-transform: uppercase; color: #a8432a; font-weight: 700; }
  h1 { font-size: 108px; line-height: 1.05; margin-top: 26px; font-weight: 700; letter-spacing: -0.01em; }
  p { font-size: 40px; line-height: 1.3; margin-top: 30px; color: #5b5248; max-width: 900px; }
  .pie { position: absolute; left: 110px; bottom: 56px; font-family: system-ui, 'DejaVu Sans', Arial, sans-serif;
    font-size: 28px; color: #5b5248; }
  .ficha h1 { font-size: 84px; }
  .ficha.largo h1 { font-size: 68px; }
  .ficha.muylargo h1 { font-size: 56px; }
  .ficha p { font-size: 34px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .ficha .caja { top: 90px; }
  .sello { position: absolute; right: 90px; bottom: 44px; width: 96px; height: 96px; border-radius: 22px;
    background: #a8432a; color: #f7f3ec; font-size: 50px; font-weight: 700; display: flex;
    align-items: center; justify-content: center; }
</style></head><body class="${t.ficha ? `ficha ${t.titulo.length > 55 ? 'muylargo' : t.titulo.length > 30 ? 'largo' : ''}` : ''}">
  <div class="franja"></div>
  <div class="caja"><div class="ante">${esc(t.antetitulo)}</div><h1>${esc(t.titulo)}</h1><p>${esc(t.texto)}</p></div>
  <div class="pie">sinefallaciis.com</div>
  <div class="sello" aria-hidden="true">SF</div>
</body></html>`;

const salida = new URL('../public/og/', import.meta.url);
mkdirSync(salida, { recursive: true });
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const t of tarjetas) {
  await pagina.setContent(html(t));
  const destino = new URL(`${t.id}.png`, salida);
  mkdirSync(new URL('.', destino), { recursive: true });
  await pagina.screenshot({ path: destino.pathname, type: 'png' });
  console.log(`public/og/${t.id}.png`);
}
await navegador.close();
