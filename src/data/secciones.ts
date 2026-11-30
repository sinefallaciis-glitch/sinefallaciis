// Secciones de la web: nombre, descripción y orden en el menú.
// Para añadir una sección nueva: créala aquí, en src/content.config.ts
// y como carpeta en src/content/.
export const secciones = [
  {
    id: 'falacias',
    nombre: 'Falacias',
    singular: 'Falacia',
    descripcion: 'Trampas del razonamiento: qué son, cómo reconocerlas y cómo responder.',
  },
  {
    id: 'sesgos',
    nombre: 'Sesgos',
    singular: 'Sesgo',
    descripcion: 'Atajos de la mente que nos hacen equivocarnos de forma predecible.',
  },
  {
    id: 'historias',
    nombre: 'Historias',
    singular: 'Historia',
    descripcion: 'Casos reales en los que pensar bien (o mal) cambió las cosas.',
  },
  {
    id: 'libros',
    nombre: 'Libros',
    singular: 'Libro',
    descripcion: 'Lecturas recomendadas para entrenar el pensamiento crítico.',
  },
  {
    id: 'cuentos',
    nombre: 'Cuentos',
    singular: 'Cuento',
    descripcion: 'Minicuentos para leer con niños y hablar después.',
  },
  {
    id: 'recursos',
    nombre: 'Recursos',
    singular: 'Recurso',
    descripcion: 'Fichas, guías y material descargable para casa o clase.',
  },
] as const;

export type SeccionId = (typeof secciones)[number]['id'];

export const getSeccion = (id: string) => secciones.find((s) => s.id === id)!;

// Públicos (edades) a los que se dirige el contenido
export const publicos = {
  ninos: 'Peques (hasta 8 años)',
  mayores: 'Niños de 9 a 12',
  jovenes: 'Adolescentes',
  adultos: 'Adultos',
  educadores: 'Familias y docentes',
} as const;

// Direcciones de las páginas por público (/para/<slug>/) y su texto de presentación
export const paginasPublico = {
  ninos: { slug: 'peques', titulo: 'Para peques', intro: 'Cuentos cortos para leer juntos con niños de hasta 8 años, e ideas para hablar después.' },
  mayores: { slug: '9-12', titulo: 'De 9 a 12 años', intro: 'Trampas del razonamiento, acertijos e historias reales para leer por tu cuenta o en clase.' },
  jovenes: { slug: 'adolescentes', titulo: 'Para adolescentes', intro: 'Falacias y sesgos que vas a encontrar en redes, anuncios y discusiones.' },
  adultos: { slug: 'adultos', titulo: 'Para adultos', intro: 'Falacias, sesgos, historias y libros, con sus fuentes, para el trabajo, la casa y las noticias.' },
  educadores: { slug: 'docentes', titulo: 'Para familias y docentes', intro: 'Guías, actividades y fichas listas para usar en casa o en clase.' },
} as const;

export type PublicoId = keyof typeof paginasPublico;
export const urlPublico = (p: PublicoId) => `/para/${paginasPublico[p].slug}/`;
