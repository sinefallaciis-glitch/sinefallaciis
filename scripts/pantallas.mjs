// Mide cuánto hay que desplazarse en el móvil para ver cada página entera, en «pantallas»
// (alto total de la página ÷ alto de un móvil normal, 375 × 667 px).
//
// Uso: npm run build && npm run pantallas
// Guarda el resultado en data/pantallas.json; `npm run kpis` lo lee y avisa de las páginas demasiado largas.
// Necesita Playwright con Chromium. Si no está, avisa y termina sin error (como `npm run lighthouse`).
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(RAIZ, 'dist');
const SALIDA = path.join(RAIZ, 'data/pantallas.json');
const ALTO = 667;

let chromium;
try {
  const require = createRequire(import.meta.url);
  ({ chromium } = require('playwright'));
} catch {
  console.log('Pantallas: Playwright no está disponible, se omite.');
  process.exit(0);
}
if (!fs.existsSync(DIST)) {
  console.log('Pantallas: no hay carpeta dist/; ejecuta `npm run build` antes.');
  process.exit(1);
}

// Servidor mínimo de dist/ para que el navegador cargue estilos y fuentes como en la web real.
const tipos = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2', '.xml': 'application/xml' };
const servidor = http.createServer((req, res) => {
  let p = path.join(DIST, decodeURIComponent(req.url.split('?')[0]));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': tipos[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((ok) => servidor.listen(0, ok));
const base = `http://localhost:${servidor.address().port}`;

const listar = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? listar(p) : e.name === 'index.html' ? [p] : [];
});
const paginas = listar(DIST).map((h) => '/' + path.relative(DIST, h).replace(/index\.html$/, '')).sort();

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 375, height: ALTO } });
const resultado = {};
for (const ruta of paginas) {
  await pagina.goto(base + ruta, { waitUntil: 'load' });
  const alto = await pagina.evaluate(() => document.documentElement.scrollHeight);
  resultado[ruta] = Math.round((alto / ALTO) * 10) / 10;
}
await navegador.close();
servidor.close();

fs.writeFileSync(SALIDA, JSON.stringify({ fecha: new Date().toISOString().slice(0, 10), altoPantalla: ALTO, paginas: resultado }, null, 1) + '\n');
const orden = Object.entries(resultado).sort((a, b) => b[1] - a[1]);
console.log('Páginas más largas en el móvil (pantallas de 375 × 667 px):');
for (const [r, n] of orden.slice(0, 12)) console.log(`  ${String(n).padStart(5)}  ${r}`);
console.log(`Guardado en data/pantallas.json (${paginas.length} páginas).`);
