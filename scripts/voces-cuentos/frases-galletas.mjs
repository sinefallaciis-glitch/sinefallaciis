// Juega miles de misterios de «El misterio de las galletas» tocando al azar y apunta cada frase que se lee en voz alta, con quién la dice.
// Uso: node scripts/voces-cuentos/frases-galletas.mjs > frases.json      Con «comprueba», dice qué frases no están grabadas.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = new URL('../../public/juegos/el-misterio-de-las-galletas/juego.html', import.meta.url).href;
const b = await chromium.launch(), p = await b.newPage(), fallos = [];
p.on('pageerror', (e) => fallos.push(e.message));
await p.goto(url);
const r = await p.evaluate((partidas) => {
  const vistas = new Set(), $$ = (s) => [...document.querySelectorAll(s)];
  document.addEventListener('frase', (e) => e.detail.forEach((x) => vistas.add(x)));
  son = false; document.body.style.display = 'none'; // sin dibujar va mucho más rápido
  let finales = 0, atascos = 0;
  for (let n = 0; n < partidas; n++) {
    if (n % 4 < 3) num = n % 4; // los tres primeros misterios tienen frases propias
    nueva(); let k = 0;
    for (; k < 400 && document.getElementById('final').hidden; k++) {
      pausa = 0; const bs = $$('#botones button'), t = bs.length && Math.random() < 0.75 ? bs : $$('.sitio,.tarj,#botones button');
      t[Math.floor(Math.random() * t.length)].click();
    }
    document.getElementById('final').hidden ? atascos++ : finales++;
  }
  return { vistas: [...vistas].sort(), finales, atascos, faltan: [...vistas].filter((x) => !window.VOCES?.[x]) };
}, +(process.env.PARTIDAS || 6000));
await b.close();
console.error(r.finales, 'misterios resueltos;', r.atascos, 'sin acabar;', r.vistas.length, 'frases;', fallos.length, 'errores', fallos[0] || '');
console.log(process.argv[2] === 'comprueba' ? 'Sin grabar: ' + r.faltan.length + '\n' + r.faltan.join('\n') : JSON.stringify({ 'el-misterio-de-las-galletas': r.vistas }, null, 1));
