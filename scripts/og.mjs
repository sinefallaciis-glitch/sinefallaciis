// Genera las imágenes para compartir en redes (Open Graph, 1200×630) en public/og/, con la misma ruta que la página:
// la general (sine-fallaciis.png, la portada), una por sección (falacias.png…), una por ficha (falacias/ad-hominem.png),
// una por juego y experimento (juegos/…) y una por página de edad (para/…). Desde el 27-12-2026 llevan dibujo.
// Se hacen con HTML, CSS y nuestros propios dibujos, y se guardan en el repositorio, así que hay que volver a
// ejecutarlo al publicar una ficha o un juego, o al cambiar un título, un resumen o un dibujo:
//   npm run og               (todas)
//   npm run og -- cuentos    (solo las que contienen ese texto en la ruta)
// Si una página no tiene imagen propia, la web usa la de su sección o la general (y `npm run kpis` lo avisa).
// Necesita Playwright con Chromium y Node 22.18 o posterior (no es dependencia de la web: Cloudflare no lo usa).
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, readdirSync, existsSync } from 'node:fs';
import { parse as parseYaml } from 'yaml';
import { dibujoDe } from '../src/data/dibujos.ts';
import { secciones, paginasPublico } from '../src/data/secciones.ts';
import { experimentos } from '../src/data/experimentos.ts';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const leer = (ruta) => readFileSync(new URL(`../${ruta}`, import.meta.url), 'utf8');
// Un archivo de public/, incrustado en la imagen (setContent no tiene servidor del que descargarlo)
const TIPOS = { svg: 'image/svg+xml', jpg: 'image/jpeg', png: 'image/png' };
const incrustado = (ruta) => `data:${TIPOS[ruta.split('.').pop()]};base64,${readFileSync(new URL(`../public${ruta}`, import.meta.url)).toString('base64')}`;
const cuadro = ([fondo, svg]) => `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="${fondo}"/>${svg}</svg>`;

// Dibujos de los juegos y de las páginas de edad: se leen de sus componentes para no tenerlos dos veces
const deJuego = Object.fromEntries([...leer('src/components/PortadaJuego.astro').matchAll(/'([a-z0-9-]+)': `([\s\S]*?)`/g)]
  .map(([, id, dibujo]) => [id, dibujo.replace(/src="(\/[^"]+)"/, (_, ruta) => `src="${incrustado(ruta)}"`)]));
const deEdad = Object.fromEntries([...leer('src/components/DibujoPublico.astro').matchAll(/^ {2}(\w+): \['(#\w+)', '(.*)'\],?$/gm)]
  .map(([, id, fondo, svg]) => [id, [fondo, svg]]));
const escena = leer('src/components/EscenaPortada.astro').match(/<svg[\s\S]*?<\/svg>/)[0];
if (Object.keys(deEdad).length !== 5 || !deJuego.experimentos) throw new Error('No se han podido leer los dibujos de los componentes');

// Cada tarjeta: id (ruta), antetitulo, titulo, texto (opcional), dibujo (HTML) y forma: «lado» (dibujo cuadrado a la
// derecha), «escena» (dibujo apaisado a la derecha), «mosaico» (cuatro cuadros) o «banda» (dibujo ancho arriba)
const tarjetas = [
  { id: 'sine-fallaciis', antetitulo: 'Pensamiento crítico para todas las edades', titulo: 'Sine Fallaciis', texto: 'Juegos, cuentos, falacias y sesgos para aprender a pensar mejor.', dibujo: escena, forma: 'escena' },
];

// Una tarjeta por ficha publicada (sin borradores): título, resumen y su dibujo
for (const s of secciones) {
  const dir = new URL(`../src/content/${s.id}/`, import.meta.url);
  if (!existsSync(dir)) continue;
  const cuadros = [];
  for (const archivo of readdirSync(dir).filter((a) => a.endsWith('.md')).sort()) {
    const m = readFileSync(new URL(archivo, dir), 'utf8').match(/^---\n([\s\S]*?)\n---/);
    const datos = m ? parseYaml(m[1]) ?? {} : {};
    if (!datos.titulo || datos.borrador) continue;
    const ficha = archivo.replace(/\.md$/, '');
    const vineta = dibujoDe(s.id, ficha);
    const dibujo = vineta ? cuadro(vineta) : datos.animado ? `<img src="${incrustado(`/cuentos-animados/${datos.animado}/portada.svg`)}">` : '';
    if (!dibujo) console.warn(`Sin dibujo: ${s.id}/${ficha}`);
    if (dibujo) cuadros.push(dibujo);
    tarjetas.push({ id: `${s.id}/${ficha}`, antetitulo: s.singular, titulo: datos.titulo, texto: datos.resumen ?? '', dibujo, forma: 'lado' });
  }
  // La de la sección: cuatro de sus dibujos, repartidos por la lista
  const paso = cuadros.length / 4;
  tarjetas.push({ id: s.id, antetitulo: 'Sine Fallaciis', titulo: s.nombre, texto: s.descripcion, dibujo: [0, 1, 2, 3].map((i) => cuadros[Math.floor(i * paso)] ?? '').join(''), forma: 'mosaico' });
}

// Juegos (el título, de su página). «El juicio del dragón» tiene la suya, hecha con una captura del juego: no se toca.
for (const archivo of readdirSync(new URL('../src/pages/juegos/', import.meta.url)).filter((a) => a.endsWith('.astro') && a !== 'index.astro')) {
  const juego = archivo.replace('.astro', '');
  if (juego === 'el-juicio-del-dragon') continue;
  const titulo = leer(`src/pages/juegos/${archivo}`).match(/titulo="([^"]+)"/)?.[1];
  if (!titulo || !deJuego[juego]) throw new Error(`Falta el título o el dibujo del juego «${juego}»`);
  tarjetas.push({ id: `juegos/${juego}`, antetitulo: 'Juego', titulo, dibujo: deJuego[juego], forma: 'banda' });
}
tarjetas.push(
  { id: 'juegos', antetitulo: 'Sine Fallaciis', titulo: 'Juegos', texto: 'Para practicar el pensamiento crítico. Gratis y sin registro.', dibujo: deJuego['el-juicio-del-dragon'], forma: 'banda' },
  { id: 'juegos/experimentos', antetitulo: 'Juegos', titulo: 'Experimentos', texto: 'Juega primero y descubre después qué trampa escondían.', dibujo: deJuego.experimentos, forma: 'banda' },
  // La pregunta del experimento, nunca su explicación: la tarjeta no debe destripar la trampa
  ...experimentos.map((e) => ({ id: `juegos/experimentos/${e.id}`, antetitulo: 'Experimento', titulo: e.titulo, texto: e.pregunta, dibujo: deJuego[e.id], forma: 'banda' })),
  { id: 'practica/te-la-cuelan', antetitulo: 'Práctica', titulo: '¿Te la cuelan?', texto: 'Anuncios y mensajes inventados. ¿Dónde está la trampa?', dibujo: deJuego['te-la-cuelan'], forma: 'banda' },
);

// Páginas de edad (nombre, ruta y descripción, de src/data/secciones.ts)
for (const [id, p] of Object.entries(paginasPublico)) {
  tarjetas.push({ id: `para/${p.slug}`, antetitulo: 'Sine Fallaciis', titulo: p.titulo, texto: p.intro, dibujo: cuadro(deEdad[id]), forma: 'lado' });
}

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = (t) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; background: #f7f3ec; color: #1f1b16; position: relative; overflow: hidden;
    font-family: Georgia, 'DejaVu Serif', 'Times New Roman', serif; }
  .franja { position: absolute; left: 0; top: 0; bottom: 0; width: 20px; background: #a8432a; }
  .caja { position: absolute; left: 64px; top: 56px; bottom: 108px; width: 472px; display: flex; flex-direction: column; justify-content: center; }
  .ante, .pie { font-family: system-ui, 'DejaVu Sans', Arial, sans-serif; font-weight: 700; }
  .ante { font-size: 26px; letter-spacing: 0.06em; line-height: 1.25; text-transform: uppercase; color: #a8432a; }
  h1 { font-size: 84px; line-height: 1.08; margin-top: 16px; letter-spacing: -0.01em; }
  p { font-size: 32px; line-height: 1.32; margin-top: 22px; color: #5b5248; }
  .pie { position: absolute; left: 64px; bottom: 44px; font-size: 28px; color: #a8432a; }
  .dibujo { position: absolute; right: 0; top: 0; width: 630px; height: 630px; overflow: hidden; font-family: system-ui, 'DejaVu Sans', Arial, sans-serif; }
  .dibujo svg, .dibujo img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .escena .dibujo { background: linear-gradient(#ffe3b3 70%, #c98f5e 70%); display: flex; align-items: flex-end; }
  .escena .dibujo svg { height: auto; margin-bottom: 70px; }
  .mosaico .dibujo { display: grid; grid-template: 1fr 1fr / 1fr 1fr; }
  .mosaico .dibujo svg, .mosaico .dibujo img { height: 315px; }
  .banda .franja { display: none; }
  .banda .dibujo { width: 1200px; height: 376px; }
  .banda .caja { top: 376px; bottom: 0; width: 1072px; }
  .banda h1 { margin-top: 6px; font-size: 72px; }
  .banda p { margin-top: 10px; }
  .banda .ante { font-size: 24px; }
  .banda .pie { bottom: auto; top: 400px; left: auto; right: 64px; font-size: 26px; }
</style></head><body class="${t.forma}">
  <div class="franja"></div>
  <div class="caja"><div class="ante">${esc(t.antetitulo)}</div><h1>${esc(t.titulo)}</h1>${t.texto ? `<p>${esc(t.texto)}</p>` : ''}</div>
  <div class="dibujo">${t.dibujo}</div>
  <div class="pie">sinefallaciis.com</div>
</body></html>`;

// Encoge el título (y, si no basta, el texto) hasta que todo cabe en su caja
const ajustar = () => {
  const [caja, h1, p] = ['.caja', 'h1', 'p'].map((q) => document.querySelector(q));
  const cabe = () => caja.scrollHeight <= caja.clientHeight && [...caja.children].reduce((n, e) => n + e.offsetHeight, 0) < caja.clientHeight - 45 && h1.scrollWidth <= h1.clientWidth;
  let t = parseFloat(getComputedStyle(h1).fontSize), x = p ? parseFloat(getComputedStyle(p).fontSize) : 0;
  while (!cabe() && t > 44) h1.style.fontSize = `${(t -= 2)}px`;
  while (!cabe() && x > 24) p.style.fontSize = `${(x -= 1)}px`;
  return cabe();
};

const salida = new URL('../public/og/', import.meta.url);
const filtro = process.argv[2];
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
for (const t of tarjetas.filter((x) => !filtro || x.id.includes(filtro))) {
  await pagina.setContent(html(t), { waitUntil: 'load' });
  if (!(await pagina.evaluate(ajustar))) console.warn(`No cabe bien: ${t.id}`);
  const destino = new URL(`${t.id}.png`, salida);
  mkdirSync(new URL('.', destino), { recursive: true });
  await pagina.screenshot({ path: destino.pathname, type: 'png' });
  console.log(`public/og/${t.id}.png`);
}
await navegador.close();
