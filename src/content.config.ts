// Define las colecciones de contenido de la web.
// Cada colección es una carpeta dentro de src/content/ con archivos Markdown (.md).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Campos comunes a todas las fichas
const base = z.object({
  titulo: z.string(),
  resumen: z.string(), // una o dos frases; aparece en los listados
  fecha: z.coerce.date(),
  etiquetas: z.array(z.string()).default([]),
  borrador: z.boolean().default(false), // true = no se publica
  // A quién va dirigida: ninos (hasta 8), mayores (9-12), jovenes (13-17), adultos, educadores
  publico: z.array(z.enum(['ninos', 'mayores', 'jovenes', 'adultos', 'educadores'])).default([]),
  fuentes: z.array(z.string()).default([]), // referencias que respaldan los datos de la ficha
  orden: z.number().optional(), // opcional, para ordenar a mano
});

const coleccion = (carpeta: string, extra = {}) =>
  defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${carpeta}` }),
    schema: base.extend(extra),
  });

export const collections = {
  falacias: coleccion('falacias', {
    nombreLatin: z.string().optional(),
    tambienLlamada: z.array(z.string()).default([]),
  }),
  sesgos: coleccion('sesgos', {
    // Una pregunta corta para protegerse del sesgo (sale de su «Cómo protegerse»). Se muestra en la chuleta
    // de sesgos (/sesgos/chuleta/). Opcional: si falta, la chuleta enseña solo el resumen.
    pregunta: z.string().optional(),
  }),
  historias: coleccion('historias', {
    epoca: z.string().optional(),
  }),
  libros: coleccion('libros', {
    autor: z.string(),
    anio: z.number().optional(),
  }),
  cuentos: coleccion('cuentos', {
    edad: z.string().optional(), // p. ej. "4-8 años"
    // Falacias o sesgos que trabaja el cuento, como "seccion/ficha" (p. ej. "falacias/tu-quoque").
    // Se muestran en los listados de cuentos y, al revés, en la ficha de esa falacia o sesgo
    // («Para contárselo a los peques»). Si alguna no existe, la compilación falla.
    // Versión animada para tocar o ver como un corto: carpeta de public/cuentos-animados/ (con cuento.html y portada.svg).
    animado: z.string().optional(),
    ideas: z.array(z.string().regex(/^(falacias|sesgos)\/[a-z0-9-]+$/)).default([]),
  }),
  recursos: coleccion('recursos', {
    archivo: z.string().optional(), // ruta a un descargable dentro de public/
    formato: z.string().optional(),
  }),
};
