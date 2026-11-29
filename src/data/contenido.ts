// Funciones para leer el contenido publicado de cada sección
import { getCollection } from 'astro:content';
import { secciones, type SeccionId } from './secciones';

/** Fichas publicadas de una sección (sin borradores), ordenadas. */
export async function fichasDe(id: SeccionId) {
  const fichas = await getCollection(id, ({ data }) => !data.borrador);
  return fichas.sort((a, b) => {
    if (a.data.orden != null && b.data.orden != null) return a.data.orden - b.data.orden;
    if (a.data.orden != null) return -1;
    if (b.data.orden != null) return 1;
    return a.data.titulo.localeCompare(b.data.titulo, 'es');
  });
}

/** Las últimas fichas publicadas de todas las secciones. */
export async function ultimasFichas(n = 6) {
  const todas = (await Promise.all(secciones.map((s) => fichasDe(s.id)))).flat();
  return todas.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime()).slice(0, n);
}

export const formatoFecha = (d: Date) =>
  d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * Fichas relacionadas con una dada, para el bloque «Sigue pensando» al pie de cada ficha.
 * Puntúa: etiquetas en común (×3), públicos en común (×1) y misma sección (+1).
 * Da preferencia a las que la ficha todavía no enlaza en su texto, para que el bloque descubra algo nuevo.
 */
export async function relacionadas(f: { id: string; collection: string; body?: string; data: any }, n = 3) {
  const todas = (await Promise.all(secciones.map((s) => fichasDe(s.id)))).flat();
  const texto = f.body ?? '';
  const candidatas = todas
    .filter((o) => !(o.id === f.id && o.collection === f.collection))
    .map((o) => {
      const etiquetas = o.data.etiquetas.filter((e: string) => f.data.etiquetas.includes(e)).length;
      const publico = o.data.publico.filter((p: string) => f.data.publico.includes(p)).length;
      const puntos = etiquetas * 3 + publico + (o.collection === f.collection ? 1 : 0);
      const yaEnlazada = texto.includes(`/${o.collection}/${o.id}/`);
      return { o, puntos, yaEnlazada };
    })
    .filter((c) => c.puntos > 0)
    .sort(
      (a, b) =>
        Number(a.yaEnlazada) - Number(b.yaEnlazada) ||
        b.puntos - a.puntos ||
        b.o.data.fecha.getTime() - a.o.data.fecha.getTime(),
    );
  return candidatas.slice(0, n).map((c) => c.o);
}
