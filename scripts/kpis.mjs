// Mide los KPIs internos de la web (contenido, calidad y salud técnica).
//
// Uso:
//   npm run build && node scripts/kpis.mjs            → muestra el informe
//   npm run build && node scripts/kpis.mjs --guardar  → además lo añade a data/kpis-historico.jsonl
//
// Las definiciones y objetivos de cada KPI están en docs/KPIS.md.
import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIBUJOS = fs.readFileSync(path.join(RAIZ, 'src/data/dibujos.ts'), 'utf8');
const CONTENIDO = path.join(RAIZ, 'src/content');
const DIST = path.join(RAIZ, 'dist');
const HOY = new Date();

// Objetivos (ver docs/KPIS.md)
const OBJ = {
  // Legibilidad: solo una alarma. No se persigue subir la nota: basta con no quedar por debajo.
  legibilidad: { ninos: 80, mayores: 70, jovenes: 65, adultos: 55, educadores: 55 },
  fichasPorPublico: 5,
  fichasNuevas30d: 8,
  // Aprender, no solo leer. El % de ideas con cuento es solo un dato desde el 13-12-2026 (no tiene meta): bajaba cada
  // vez que se publicaba una falacia y empujaba a escribir cuentos por cumplir. Y no todas las ideas tienen sentido
  // para peques (equívoco, petición de principio…). Ver docs/KPIS.md.
  ideasConPractica: 80, // % de falacias con al menos un caso en /practica/
  cuentosPorIdeaMax: 2, // más cuentos de una misma idea = repetirse mientras otras no tienen ninguno
  // Equilibrio: en los últimos 14 días, ninguna sección debería llevarse más de la mitad de lo nuevo
  equilibrioMaxPct: 50,
  // Largo en el móvil (pantallas de 375 × 667 px; lo mide `npm run pantallas`)
  pantallasMax: { listado: 10, ficha: 16, consulta: 20 },
};
// Páginas de consulta (se leen a saltos, con índice): pueden ser más largas que una ficha
const PAGINAS_CONSULTA = ['/glosario/', '/falacias/chuleta/', '/sesgos/chuleta/', '/recursos/guia-didactica-cuentos/', '/recursos/guia-didactica-9-12/', '/practica/', '/practica/sesgos/', '/reto/']; // y las tandas /practica/tanda-N/ y /practica/sesgos/tanda-N/
const SECCIONES_CON_FUENTES = ['falacias', 'sesgos', 'historias'];
const MARCAS_ACTIVIDAD = /para hablar despu[eé]s|para pensar|c[oó]mo responder|c[oó]mo protegerse|qu[eé] nos ense[nñ]a|actividad/i;

// ---------- utilidades ----------
const leer = (p) => fs.readFileSync(p, 'utf8');
const listar = (dir, ext) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const p = path.join(dir, e.name);
        return e.isDirectory() ? listar(p, ext) : p.endsWith(ext) ? [p] : [];
      })
    : [];

// Rutas de las páginas de juegos y experimentos ya compiladas (p. ej. juegos/la-bruma), sin los listados
const paginasDeJuego = (dir = 'juegos') => {
  const abs = path.join(RAIZ, 'dist', dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs, { withFileTypes: true }).filter((e) => e.isDirectory()).flatMap((e) => {
    const id = `${dir}/${e.name}`;
    return [...(fs.existsSync(path.join(RAIZ, 'dist', id, 'index.html')) ? [id] : []), ...paginasDeJuego(id)];
  });
};
function separarFrontmatter(texto) {
  const m = texto.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  return m ? { datos: parseYaml(m[1]) ?? {}, cuerpo: m[2] } : { datos: {}, cuerpo: texto };
}

function textoPlano(md) {
  return md
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s.*$/gm, ' ') // títulos fuera
    .replace(/[*_>`#|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Sílabas en español (aproximación: grupos vocálicos, separando hiatos de vocales fuertes)
function silabas(palabra) {
  const p = palabra.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');
  if (!p) return 0;
  const grupos = p.match(/[aeiouáéíóúü]+/g) || [];
  let n = 0;
  for (const g of grupos) {
    let s = 1;
    for (let i = 1; i < g.length; i++) {
      const a = g[i - 1], b = g[i];
      const fuerte = (c) => 'aeoáéóíú'.includes(c); // í/ú acentuadas rompen diptongo
      if (fuerte(a) && fuerte(b)) s++;
    }
    n += s;
  }
  return Math.max(1, n);
}

// Legibilidad INFLESZ (fórmula de Szigriszt-Pazos con la escala validada por Barrio-Cantalejo et al., 2008).
// Más alto = más fácil: <40 muy difícil · 40-55 algo difícil · 55-65 normal · 65-80 bastante fácil · >80 muy fácil.
// Premia palabras cortas y frases cortas, igual que la guía de estilo. Sustituye a la versión de Fernández-Huerta
// que se usaba antes, que restaba «frases por 100 palabras» y por eso castigaba las frases cortas.
// Recibe el Markdown para no unir en una sola «frase» los títulos y los puntos de las listas.
function inflesz(md) {
  const texto = md
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s.*$/gm, '.') // títulos fuera (cortan frase)
    .replace(/^\s*([-*]|\d+\.)\s+/gm, '.') // cada punto de lista empieza frase
    .replace(/\n\s*\n/g, '.\n') // cada párrafo termina frase
    .replace(/[*_>`#|]/g, ' ');
  const esPalabra = (w) => /[a-záéíóúüñ]/i.test(w);
  const palabras = texto.split(/\s+/).filter(esPalabra);
  const frases = texto.split(/[.!?¿¡…:;]+/).filter((f) => f.split(/\s+/).some(esPalabra));
  if (palabras.length < 30) return null;
  const sil = palabras.reduce((t, w) => t + silabas(w), 0);
  const valor = 206.835 - 62.3 * (sil / palabras.length) - palabras.length / Math.max(1, frases.length);
  return Math.round(valor * 10) / 10;
}

const media = (xs) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const dias = (d) => Math.floor((HOY - new Date(d)) / 86400000);

// ---------- contenido ----------
const fichas = listar(CONTENIDO, '.md')
  .map((archivo) => {
    const rel = path.relative(CONTENIDO, archivo);
    const [seccion] = rel.split(path.sep);
    const { datos, cuerpo } = separarFrontmatter(leer(archivo));
    const plano = textoPlano(cuerpo);
    return {
      id: rel.replace(/\.md$/, ''),
      seccion,
      datos,
      cuerpo,
      palabras: plano.split(/\s+/).filter(Boolean).length,
      legibilidad: inflesz(cuerpo),
    };
  })
  .filter((f) => !f.datos.borrador);

const porSeccion = {};
const porPublico = { ninos: 0, mayores: 0, jovenes: 0, adultos: 0, educadores: 0 };
const legPorPublico = { ninos: [], mayores: [], jovenes: [], adultos: [], educadores: [] };
for (const f of fichas) {
  porSeccion[f.seccion] = (porSeccion[f.seccion] || 0) + 1;
  for (const p of f.datos.publico || []) {
    if (p in porPublico) porPublico[p]++;
    if (p in legPorPublico && f.legibilidad != null) legPorPublico[p].push(f.legibilidad);
  }
}

const conFuentesAplicables = fichas.filter((f) => SECCIONES_CON_FUENTES.includes(f.seccion));
const conFuentes = conFuentesAplicables.filter((f) => (f.datos.fuentes || []).length > 0);
const conActividad = fichas.filter((f) => MARCAS_ACTIVIDAD.test(f.cuerpo));
const conPublico = fichas.filter((f) => (f.datos.publico || []).length > 0);

// Enlaces internos entre fichas
const rutas = new Set(fichas.map((f) => `/${f.id}/`));
const enlazadas = new Set();
const enlacesPorFicha = fichas.map((f) => {
  const enlaces = [...f.cuerpo.matchAll(/\]\((\/[a-z0-9-]+\/[a-z0-9-]+\/?)\)/g)].map((m) => m[1].replace(/\/?$/, '/'));
  enlaces.forEach((e) => rutas.has(e) && e !== `/${f.id}/` && enlazadas.add(e));
  return enlaces.length;
});
const huerfanas = fichas.filter((f) => !enlazadas.has(`/${f.id}/`)).map((f) => f.id);

const fechas = fichas.map((f) => new Date(f.datos.fecha)).filter((d) => !isNaN(d));
const ultima = fechas.length ? new Date(Math.max(...fechas)) : null;

// ---------- técnico (web generada) ----------
let tecnico = { terceros: [], cookies: [], sinPrivacidad: [], paginas: 0, enlacesRotos: [], imagenesSinAlt: 0, sinDescripcion: [], fueraDelMapa: [] };
if (fs.existsSync(DIST)) {
  const htmls = listar(DIST, '.html');
  const existe = (href) => {
    const limpio = href.split(/[?#]/)[0];
    if (!limpio || limpio === '/') return fs.existsSync(path.join(DIST, 'index.html'));
    const p = path.join(DIST, limpio);
    return fs.existsSync(p) || fs.existsSync(path.join(p, 'index.html')) || fs.existsSync(p + '.html');
  };
  tecnico.paginas = htmls.length;
  for (const h of htmls) {
    const html = leer(h);
    const pagina = '/' + path.relative(DIST, h).replace(/index\.html$/, '');
    for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
      if (!existe(m[1])) tecnico.enlacesRotos.push(`${pagina} → ${m[1]}`);
    }
    tecnico.imagenesSinAlt += [...html.matchAll(/<img(?![^>]*\balt=)[^>]*>/g)].length;
    // Las páginas con noindex (p. ej. el marco de cada juego, /juegos/*/juego.html) no salen en buscadores: no necesitan descripción.
    const noIndexar = /<meta name="robots" content="[^"]*noindex/.test(html);
    if (!/<meta name="description" content="[^"]{20,}"/.test(html) && !pagina.includes('404') && !noIndexar) tecnico.sinDescripcion.push(pagina);
  }
  // Privacidad (31-12-2026): lo que se carga solo de otra empresa al abrir una página, el uso de cookies en nuestro código y las páginas sin enlace a
  // /privacidad/ (los marcos de los juegos, con noindex, no lo necesitan). Si algo sube de 0, hay que mirar «Legalidad» en CLAUDE.md antes de proponerlo.
  // No ve lo que Cloudflare añade al publicar (su contador de visitas, sin cookies).
  tecnico.terceros = [];
  tecnico.cookies = [];
  tecnico.sinPrivacidad = [];
  for (const h of [...htmls, ...listar(DIST, '.js')]) {
    const t = leer(h);
    const pagina = '/' + path.relative(DIST, h).replace(/index\.html$/, '');
    for (const m of t.matchAll(/<(?:script|iframe|img|audio|video|source|embed)\b[^>]*?\ssrc="((?:https?:)?\/\/[^"]+)"/g)) tecnico.terceros.push(`${pagina} → ${m[1]}`);
    for (const m of t.matchAll(/<link\b(?=[^>]*\brel="(?:stylesheet|preload|preconnect|modulepreload)")[^>]*\bhref="(https?:[^"]+)"/g)) tecnico.terceros.push(`${pagina} → ${m[1]}`);
    if (/document\.cookie|cookieStore/.test(t)) tecnico.cookies.push(pagina);
    if (h.endsWith('.html') && !/<meta name="robots" content="[^"]*noindex/.test(t) && !t.includes('href="/privacidad/"')) tecnico.sinPrivacidad.push(pagina);
  }
  // Páginas fuera del mapa del sitio (22-12-2026): toda página pública (index.html, sin noindex ni 404) debe estar
  // en /sitemap.xml para que los buscadores la encuentren. Se añadió al ver que faltaban las tandas de práctica.
  const mapa = path.join(DIST, 'sitemap.xml');
  if (fs.existsSync(mapa)) {
    const enMapa = new Set([...leer(mapa).matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]));
    for (const h of htmls.filter((h) => h.endsWith('index.html'))) {
      const pagina = '/' + path.relative(DIST, h).replace(/index\.html$/, '');
      if (pagina.includes('404') || /<meta name="robots" content="[^"]*noindex/.test(leer(h))) continue;
      if (!enMapa.has(pagina)) tecnico.fueraDelMapa.push(pagina);
    }
  }
}

// ---------- aprendizaje y equilibrio ----------
// Ideas (falacias y sesgos) con cuento para peques y con caso de práctica
const ideasTodas = fichas.filter((f) => ['falacias', 'sesgos'].includes(f.seccion)).map((f) => f.id);
const cuentosPorIdea = Object.fromEntries(ideasTodas.map((i) => [i, 0]));
for (const f of fichas.filter((f) => f.seccion === 'cuentos')) {
  for (const i of f.datos.ideas || []) if (i in cuentosPorIdea) cuentosPorIdea[i]++;
}
const ideasSinCuento = ideasTodas.filter((i) => cuentosPorIdea[i] === 0);
const ideasRepetidas = Object.entries(cuentosPorIdea).filter(([, n]) => n > OBJ.cuentosPorIdeaMax).map(([i, n]) => `${i} (${n})`);
const PRACTICA = path.join(RAIZ, 'src/data/practica.ts');
const casosPorFalacia = {};
if (fs.existsSync(PRACTICA)) {
  for (const m of leer(PRACTICA).matchAll(/correcta:\s*'([a-z0-9-]+)'/g)) casosPorFalacia[m[1]] = (casosPorFalacia[m[1]] || 0) + 1;
}
const falaciasTodas = ideasTodas.filter((i) => i.startsWith('falacias/'));
const falaciasSinPractica = falaciasTodas.filter((i) => !casosPorFalacia[i.replace('falacias/', '')]);
// Práctica de sesgos («¿Qué sesgo es?», /practica/sesgos/): casos en src/data/practica-sesgos.ts
const PRACTICA_SESGOS = path.join(RAIZ, 'src/data/practica-sesgos.ts');
const casosPorSesgo = {};
if (fs.existsSync(PRACTICA_SESGOS)) {
  for (const m of leer(PRACTICA_SESGOS).matchAll(/correcta:\s*'([a-z0-9-]+)'/g)) casosPorSesgo[m[1]] = (casosPorSesgo[m[1]] || 0) + 1;
}
const sesgosTodos = ideasTodas.filter((i) => i.startsWith('sesgos/'));
const sesgosSinPractica = sesgosTodos.filter((i) => !casosPorSesgo[i.replace('sesgos/', '')]);

// Ideas clave por edad (O1-KR2): lista editorial en data/ideas-clave.json. Cada idea necesita una «puerta de
// entrada» para esa edad que exista de verdad en la web (página y, si lleva #, el ancla). Peques: cuenta sola
// cualquier cuento con esa idea en su campo `ideas`.
const IDEAS_CLAVE = path.join(RAIZ, 'data/ideas-clave.json');
let ideasClave = null;
if (fs.existsSync(IDEAS_CLAVE)) {
  const lista = JSON.parse(leer(IDEAS_CLAVE));
  const cuentosDe = (idea) => fichas.filter((f) => f.seccion === 'cuentos' && (f.datos.ideas || []).includes(idea)).map((f) => `/${f.id}/`);
  const puertaExiste = (url) => {
    const [ruta, ancla] = url.split('#');
    const html = path.join(DIST, ruta, 'index.html');
    if (!fs.existsSync(html)) return false;
    return !ancla || leer(html).includes(`id="${ancla}"`);
  };
  ideasClave = {};
  for (const [edad, ideas] of Object.entries(lista).filter(([k]) => !k.startsWith('_'))) {
    const sinPuerta = [], puertasRotas = [];
    for (const { idea, puertas } of ideas) {
      const todas = [...(puertas || []), ...(edad === 'peques' ? cuentosDe(idea) : [])];
      const buenas = todas.filter(puertaExiste);
      puertasRotas.push(...todas.filter((u) => !puertaExiste(u)).map((u) => `${idea} → ${u}`));
      if (!buenas.length) sinPuerta.push(idea);
    }
    ideasClave[edad] = { total: ideas.length, conPuerta: ideas.length - sinPuerta.length, sinPuerta, puertasRotas };
  }
}

// Equilibrio de lo publicado en los últimos 14 días, por sección
const nuevas14 = fichas.filter((f) => !isNaN(new Date(f.datos.fecha)) && dias(f.datos.fecha) <= 14);
const nuevas14PorSeccion = {};
for (const f of nuevas14) nuevas14PorSeccion[f.seccion] = (nuevas14PorSeccion[f.seccion] || 0) + 1;
const [seccionDominante, nDominante] = Object.entries(nuevas14PorSeccion).sort((a, b) => b[1] - a[1])[0] || ['—', 0];

// Largo en el móvil (si se ha ejecutado `npm run pantallas` después de la compilación)
const PANTALLAS = path.join(RAIZ, 'data/pantallas.json');
let pantallas = null;
if (fs.existsSync(PANTALLAS)) {
  const datos = JSON.parse(leer(PANTALLAS));
  const tipo = (r) => (PAGINAS_CONSULTA.includes(r) || /^\/practica\/(sesgos\/)?tanda-\d+\/$/.test(r) ? 'consulta' : r.split('/').filter(Boolean).length >= 2 && !r.startsWith('/para/') ? 'ficha' : 'listado');
  const largas = Object.entries(datos.paginas)
    .filter(([r, n]) => n > OBJ.pantallasMax[tipo(r)])
    .sort((a, b) => b[1] - a[1])
    .map(([r, n]) => `${r} (${n}; máx. ${OBJ.pantallasMax[tipo(r)]})`);
  const deTipo = (t) => Object.entries(datos.paginas).filter(([r]) => tipo(r) === t).map(([, n]) => n);
  pantallas = {
    fecha: datos.fecha,
    largas,
    maxListado: Math.max(...deTipo('listado')),
    maxFicha: Math.max(...deTipo('ficha')),
    mediaFicha: media(deTipo('ficha')),
  };
}

// ---------- resultado ----------
const kpis = {
  fecha: HOY.toISOString().slice(0, 10),
  contenido: {
    totalFichas: fichas.length,
    porSeccion,
    porPublico,
    publicosCubiertos: Object.values(porPublico).filter((n) => n >= OBJ.fichasPorPublico).length,
    fichasNuevas7d: fechas.filter((d) => dias(d) <= 7).length,
    fichasNuevas30d: fechas.filter((d) => dias(d) <= 30).length,
    diasDesdeUltima: ultima ? dias(ultima) : null,
  },
  calidad: {
    pctConFuentes: pct(conFuentes.length, conFuentesAplicables.length),
    sinFuentes: conFuentesAplicables.filter((f) => !conFuentes.includes(f)).map((f) => f.id),
    pctConActividad: pct(conActividad.length, fichas.length),
    pctConPublico: pct(conPublico.length, fichas.length),
    legibilidadPorPublico: Object.fromEntries(Object.entries(legPorPublico).map(([k, v]) => [k, media(v)])),
    legibilidadBajaObjetivo: fichas
      .filter((f) => f.legibilidad != null && (f.datos.publico || []).some((p) => f.legibilidad < OBJ.legibilidad[p]))
      .map((f) => `${f.id} (${f.legibilidad})`),
    enlacesInternosMedios: media(enlacesPorFicha),
    fichasHuerfanas: huerfanas.length,
    palabrasMedias: media(fichas.map((f) => f.palabras)),
    // Guía de estilo: resumen de 25 palabras como mucho (sale en listados, buscadores y al compartir).
    resumenLargo: fichas
      .filter((f) => String(f.datos.resumen || '').split(/\s+/).filter(Boolean).length > 25)
      .map((f) => f.id),
  },
  aprendizaje: {
    pctIdeasConCuento: pct(ideasTodas.length - ideasSinCuento.length, ideasTodas.length),
    ideasSinCuento,
    ideasRepetidas,
    // Cuentos que solo se pueden leer (sin versión animada) y fichas de ideas con un experimento para tocar dentro (27-12-2026; solo datos)
    cuentosSoloTexto: fichas.filter((f) => f.seccion === 'cuentos' && !f.datos.animado).length,
    fichasConExperimento: fichas.filter((f) => /^(falacias|sesgos)\//.test(f.id) && /^<div class="[\w-]+" data-(detector|podcast|remedio|diana|maquina|patio|cables|buho|caballo|fuente-snow)>/m.test(leer(path.join(RAIZ, 'src/content', `${f.id}.md`)))).map((f) => f.id),
    pctFalaciasConPractica: pct(falaciasTodas.length - falaciasSinPractica.length, falaciasTodas.length),
    falaciasSinPractica,
    pctSesgosConPractica: pct(sesgosTodos.length - sesgosSinPractica.length, sesgosTodos.length),
    sesgosSinPractica,
    nuevas14PorSeccion,
    pctSeccionDominante14d: pct(nDominante, nuevas14.length),
    seccionDominante14d: seccionDominante,
    ...(ideasClave ? { ideasClave } : {}),
  },
  ...(pantallas ? { movil: pantallas } : {}),
  tecnico: {
    paginas: tecnico.paginas,
    enlacesRotos: tecnico.enlacesRotos.length,
    detalleEnlacesRotos: tecnico.enlacesRotos.slice(0, 20),
    imagenesSinAlt: tecnico.imagenesSinAlt,
    paginasSinDescripcion: tecnico.sinDescripcion,
    paginasFueraDelMapa: tecnico.fueraDelMapa,
    cargasDeTerceros: tecnico.terceros,
    archivosConCookies: tecnico.cookies,
    paginasSinPrivacidad: tecnico.sinPrivacidad,
    // Fichas sin imagen propia para compartir (public/og/<sección>/<ficha>.png): se arregla con `npm run og`
    // y juegos y experimentos (public/og/juegos/…), desde el 27-12-2026
    juegosSinImagenOg: paginasDeJuego().filter((j) => !fs.existsSync(path.join(RAIZ, 'public/og', `${j}.png`))),
    fichasSinImagenOg: fichas.filter((f) => !fs.existsSync(path.join(RAIZ, 'public/og', `${f.id}.png`))).map((f) => f.id),
    // Fichas de todas las secciones (menos los cuentos animados, que usan su portada; recursos, desde el 27-12) sin viñeta en src/data/dibujos.ts (26 y 27-12-2026)
    fichasSinDibujo: fichas.filter((f) => /^(falacias|sesgos|historias|libros|cuentos|recursos)\//.test(f.id) && !f.datos.animado && !DIBUJOS.includes(`'${f.id}':`)).map((f) => f.id),
  },
};

// Informe legible
const ok = (c) => (c ? '✅' : '⚠️');
const c = kpis.contenido, q = kpis.calidad, t = kpis.tecnico;
console.log(`# KPIs internos · ${kpis.fecha}

## Contenido
| KPI | Valor | Objetivo |
|---|---|---|
| Fichas publicadas | ${c.totalFichas} | crecer |
| Públicos con ≥${OBJ.fichasPorPublico} fichas | ${c.publicosCubiertos}/5 ${ok(c.publicosCubiertos === 5)} | 5/5 |
| Fichas nuevas (7 d / 30 d) | ${c.fichasNuevas7d} / ${c.fichasNuevas30d} ${ok(c.fichasNuevas30d >= OBJ.fichasNuevas30d)} | ≥${OBJ.fichasNuevas30d} al mes |
| Días desde la última ficha | ${c.diasDesdeUltima} ${ok(c.diasDesdeUltima <= 7)} | ≤7 |

Por sección: ${Object.entries(c.porSeccion).map(([k, v]) => `${k} ${v}`).join(' · ')}
Por público: ${Object.entries(c.porPublico).map(([k, v]) => `${k} ${v}`).join(' · ')}

## Calidad
| KPI | Valor | Objetivo |
|---|---|---|
| Fichas con fuentes (falacias, sesgos, historias) | ${q.pctConFuentes}% ${ok(q.pctConFuentes === 100)} | 100% |
| Fichas con actividad o preguntas finales | ${q.pctConActividad}% ${ok(q.pctConActividad >= 90)} | ≥90% |
| Fichas con público asignado | ${q.pctConPublico}% ${ok(q.pctConPublico === 100)} | 100% |
| Enlaces internos por ficha (media) | ${q.enlacesInternosMedios} ${ok(q.enlacesInternosMedios >= 2)} | ≥2 |
| Fichas huérfanas (nadie las enlaza) | ${q.fichasHuerfanas} ${ok(q.fichasHuerfanas === 0)} | 0 |
| Palabras por ficha (media) | ${q.palabrasMedias} | — |
| Fichas con resumen de más de 25 palabras | ${q.resumenLargo.length} ${ok(q.resumenLargo.length === 0)} | 0 |

Legibilidad INFLESZ por público (alarma si una ficha baja de: ninos 80, mayores 70, jovenes 65, adultos 55):
${Object.entries(q.legibilidadPorPublico).map(([k, v]) => `${k} ${v ?? '—'}`).join(' · ')}
${q.legibilidadBajaObjetivo.length ? 'Por debajo del objetivo: ' + q.legibilidadBajaObjetivo.join(', ') : ''}
${q.sinFuentes.length ? 'Sin fuentes: ' + q.sinFuentes.join(', ') : ''}
${q.resumenLargo.length ? 'Resumen de más de 25 palabras: ' + q.resumenLargo.join(', ') : ''}

## Aprender y equilibrio
| KPI | Valor | Objetivo |
|---|---|---|
| Falacias y sesgos con cuento para peques (solo dato) | ${kpis.aprendizaje.pctIdeasConCuento}% | — |
| Cuentos que solo se leen, sin versión animada (solo dato) | ${kpis.aprendizaje.cuentosSoloTexto} de ${c.porSeccion.cuentos ?? 0} | — |
| Falacias y sesgos con un experimento para tocar en la ficha (solo dato) | ${kpis.aprendizaje.fichasConExperimento.length} | — |
| Ideas con más de ${OBJ.cuentosPorIdeaMax} cuentos (repetición) | ${kpis.aprendizaje.ideasRepetidas.length} ${ok(kpis.aprendizaje.ideasRepetidas.length === 0)} | 0 |
| Falacias con caso en /practica/ | ${kpis.aprendizaje.pctFalaciasConPractica}% ${ok(kpis.aprendizaje.pctFalaciasConPractica >= OBJ.ideasConPractica)} | ≥${OBJ.ideasConPractica}% |
| Sesgos con caso en /practica/sesgos/ | ${kpis.aprendizaje.pctSesgosConPractica}% ${ok(kpis.aprendizaje.pctSesgosConPractica >= OBJ.ideasConPractica)} | ≥${OBJ.ideasConPractica}% |
| Sección con más fichas nuevas (14 d) | ${kpis.aprendizaje.seccionDominante14d} ${kpis.aprendizaje.pctSeccionDominante14d}% ${ok(kpis.aprendizaje.pctSeccionDominante14d <= OBJ.equilibrioMaxPct)} | ≤${OBJ.equilibrioMaxPct}% |
${pantallas ? `| Página más larga en el móvil: listados / fichas (pantallas) | ${pantallas.maxListado} / ${pantallas.maxFicha} | ≤${OBJ.pantallasMax.listado} / ≤${OBJ.pantallasMax.ficha} |
| Páginas demasiado largas en el móvil | ${pantallas.largas.length} ${ok(pantallas.largas.length === 0)} | 0 |` : '| Largo en el móvil | sin medir (ejecuta `npm run pantallas`) | — |'}

${ideasClave ? `Ideas clave con puerta de entrada para su edad (O1-KR2, data/ideas-clave.json): ${Object.entries(ideasClave).map(([e, v]) => `${e} ${v.conPuerta}/${v.total}${v.conPuerta === v.total ? ' ✅' : ''}`).join(' · ')}
${Object.entries(ideasClave).filter(([, v]) => v.sinPuerta.length).map(([e, v]) => `Sin puerta (${e}): ${v.sinPuerta.join(', ')}`).join('\n')}
${Object.values(ideasClave).some((v) => v.puertasRotas.length) ? '⚠️ Puertas que no existen: ' + Object.values(ideasClave).flatMap((v) => v.puertasRotas).join(', ') : ''}
` : ''}Nuevas en 14 días por sección: ${Object.entries(kpis.aprendizaje.nuevas14PorSeccion).map(([k, v]) => `${k} ${v}`).join(' · ') || '—'}
Sin cuento todavía: ${kpis.aprendizaje.ideasSinCuento.join(', ') || '—'}
Falacias sin caso de práctica: ${kpis.aprendizaje.falaciasSinPractica.join(', ') || '—'}
Sesgos sin caso de práctica: ${kpis.aprendizaje.sesgosSinPractica.join(', ') || '—'}
${pantallas?.largas.length ? 'Demasiado largas en el móvil: ' + pantallas.largas.join(', ') : ''}

## Técnico
| KPI | Valor | Objetivo |
|---|---|---|
| Páginas generadas | ${t.paginas} | — |
| Enlaces internos rotos | ${t.enlacesRotos} ${ok(t.enlacesRotos === 0)} | 0 |
| Imágenes sin texto alternativo | ${t.imagenesSinAlt} ${ok(t.imagenesSinAlt === 0)} | 0 |
| Páginas sin meta descripción | ${t.paginasSinDescripcion.length} ${ok(t.paginasSinDescripcion.length === 0)} | 0 |
| Fichas y juegos sin imagen para compartir | ${t.fichasSinImagenOg.length + t.juegosSinImagenOg.length} ${ok(t.fichasSinImagenOg.length + t.juegosSinImagenOg.length === 0)} | 0 |
| Fichas sin dibujo (los cuentos animados usan su portada) | ${t.fichasSinDibujo.length} ${ok(t.fichasSinDibujo.length === 0)} | 0 |
| Páginas fuera del mapa del sitio (sitemap.xml) | ${t.paginasFueraDelMapa.length} ${ok(t.paginasFueraDelMapa.length === 0)} | 0 |
| Cosas de otras empresas que se cargan solas al abrir una página | ${t.cargasDeTerceros.length} ${ok(t.cargasDeTerceros.length === 0)} | 0 |
| Archivos nuestros que usan cookies | ${t.archivosConCookies.length} ${ok(t.archivosConCookies.length === 0)} | 0 |
| Páginas sin enlace a Privacidad | ${t.paginasSinPrivacidad.length} ${ok(t.paginasSinPrivacidad.length === 0)} | 0 |
${[...t.cargasDeTerceros, ...t.archivosConCookies, ...t.paginasSinPrivacidad].length ? '\n⚠️ Privacidad: ' + [...t.cargasDeTerceros, ...t.archivosConCookies, ...t.paginasSinPrivacidad].slice(0, 10).join(', ') + '\n' : ''}${t.paginasFueraDelMapa.length ? '\nFuera del mapa del sitio: ' + t.paginasFueraDelMapa.join(', ') + '\n' : ''}${t.juegosSinImagenOg.length ? '\nJuegos sin imagen para compartir (ejecuta `npm run og`): ' + t.juegosSinImagenOg.join(', ') + '\n' : ''}${t.fichasSinImagenOg.length ? '\nSin imagen para compartir (ejecuta `npm run og`): ' + t.fichasSinImagenOg.join(', ') + '\n' : ''}${t.fichasSinDibujo.length ? '\nSin dibujo (añádelo en src/data/dibujos.ts): ' + t.fichasSinDibujo.join(', ') + '\n' : ''}${t.detalleEnlacesRotos.length ? '\nEnlaces rotos:\n' + t.detalleEnlacesRotos.map((e) => '- ' + e).join('\n') : ''}
${t.paginas === 0 ? '\n⚠️ No hay carpeta dist/: ejecuta `npm run build` antes.' : ''}`);

// ---------- audiencia (si la acción de GitHub ha descargado los datos) ----------
const VISITAS = path.join(RAIZ, 'data/visitas.json');
if (fs.existsSync(VISITAS)) {
  const v = JSON.parse(leer(VISITAS));
  kpis.audiencia = {
    actualizado: v.actualizado,
    visitas7d: v.visitas7d,
    visitas30d: v.visitas30d,
    paginasPorVisita30d: v.paginasPorVisita30d,
    top5: (v.paginasMasVistas || []).slice(0, 5).map((p) => `${p.requestPath} (${p.paginasVistas})`),
    muestreo: v.muestreo ?? null,
  };
  const a = kpis.audiencia;
  // Con menos de 100 cargas registradas, el aviso ⚠️ de páginas por visita no significa nada (27-12-2026).
  const pocosDatos = a.muestreo?.intervaloMedio > 1 && (a.muestreo.cargasRegistradas30d ?? 0) < 100;
  console.log(`
## Audiencia (Cloudflare Web Analytics, datos del ${String(a.actualizado).slice(0, 10)})
| KPI | Valor | Objetivo |
|---|---|---|
| Visitas últimos 7 días | ${a.visitas7d} | crecer semana a semana |
| Visitas últimos 30 días | ${a.visitas30d} | crecer mes a mes |
| Páginas por visita (30 d) | ${a.paginasPorVisita30d ?? '—'} ${pocosDatos ? '(muy pocos datos para valorarlo)' : ok((a.paginasPorVisita30d ?? 0) >= 2)} | ≥2 |

Páginas más vistas: ${a.top5.join(' · ') || '—'}
Procedencia: ${(v.procedencia || []).slice(0, 5).map((r) => `${r.refererHost || 'directo'} (${r.visitas})`).join(' · ') || '—'}
${a.muestreo?.intervaloMedio > 1
    ? `⚠️ Cifras estimadas por muestreo: Cloudflare registró ${a.muestreo.cargasRegistradas30d} cargas en 30 días y multiplica cada una por ~${a.muestreo.intervaloMedio}. Con tan pocas, las cifras son muy poco fiables.`
    : a.muestreo ? 'Sin muestreo: cifras reales.' : 'Muestreo: sin dato (aparece tras la próxima descarga diaria).'}`);
} else {
  console.log('\n## Audiencia\nSin datos todavía (data/visitas.json no existe: falta activar la acción «Analítica diaria» en GitHub).');
}

if (process.argv.includes('--guardar')) {
  const historico = path.join(RAIZ, 'data/kpis-historico.jsonl');
  fs.mkdirSync(path.dirname(historico), { recursive: true });
  // Una línea por día: si ya hay una de hoy, se sustituye
  const lineas = fs.existsSync(historico) ? leer(historico).split('\n').filter(Boolean) : [];
  const resto = lineas.filter((l) => !l.startsWith(`{"fecha":"${kpis.fecha}"`));
  fs.writeFileSync(historico, [...resto, JSON.stringify(kpis)].join('\n') + '\n');
  console.log(`\nGuardado en data/kpis-historico.jsonl`);
}
