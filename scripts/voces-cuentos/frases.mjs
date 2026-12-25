// Recorre los cuentos animados con todas las elecciones y apunta cada frase que se lee en voz alta, con quién la dice.
// Uso: node scripts/voces-cuentos/frases.mjs [cuento] > frases.json   (sirve la carpeta public/ él solo; sin nombre, recorre todos)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { readdirSync, existsSync } from 'node:fs';
const RAIZ = new URL('../../public/', import.meta.url);
const TIPO = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml' };
const srv = createServer(async (q, r) => {
  try { const u = q.url.split('?')[0]; const b = await readFile(new URL('.' + u, RAIZ)); r.writeHead(200, { 'content-type': TIPO[u.split('.').pop()] || 'application/octet-stream' }); r.end(b); }
  catch { r.writeHead(404); r.end(); }
}).listen(0);
const puerto = srv.address().port;
const b = await chromium.launch(), todo = {};
for (const c of readdirSync(new URL('cuentos-animados/', RAIZ)).filter((c) => (!process.argv[2] || c === process.argv[2]) && existsSync(new URL(`cuentos-animados/${c}/cuento.html`, RAIZ)))) {
  const vistas = new Map();
  // Cuatro partidas tocando (siempre la 1.ª, la 2.ª, la 3.ª o la 4.ª opción) y una viéndolo solo.
  await Promise.all([0, 1, 2, 3, 'solo'].map(async (k) => {
    const p = await b.newPage({ viewport: { width: 375, height: 667 } });
    await p.exposeFunction('apunta', (q, t) => t && vistas.set(q + '|' + t, 1));
    await p.addInitScript(() => document.addEventListener('frase', (e) => window.apunta(...e.detail)));
    await p.goto(`http://localhost:${puerto}/cuentos-animados/${c}/cuento.html`);
    await p.waitForTimeout(700);
    await p.click(k === 'solo' ? '[data-ini=peli]' : '[data-ini=toca]');
    for (let i = 0; i < 700 && !(await p.$('[data-otra]')); i++) {
      await p.waitForTimeout(k === 'solo' ? 1000 : 620);
      if (k !== 'solo') await p.evaluate((k) => { const o = document.querySelectorAll('#papel .op'); (o.length ? o[Math.min(k, o.length - 1)] : document.querySelector('#papel .go:not([disabled]):not([data-otra])'))?.click(); }, k);
    }
    if (!(await p.$('[data-otra]'))) throw new Error('No se llega al final: ' + c);
    await p.close();
  }));
  todo[c] = [...vistas.keys()];
}
console.log(JSON.stringify(todo, null, 1));
await b.close(); srv.close();
