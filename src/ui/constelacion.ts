// La Red dentro de la Capa 4: cada nodo es una estrella real (capas/capa4/constelacion.json, Wikidata CC0). Posiciones por proyección
// estereográfica desde el centro de la lámina, norte arriba y este a la izquierda, como en un atlas. En pasos de la Red.
import DATOS from '../capas/capa4/constelacion.json'

export interface Astro { x: number; y: number; r: number; nombre: Record<string, string>; bayer: string; v: number }
const RAD = Math.PI / 180
const [RA0, D0] = DATOS.centro.map((g) => g * RAD)
/** Tamaño del punto por magnitud, en escalones de lámina: cinco clases, de la más brillante a la más tenue. */
const CLASES: [number, number][] = [[0.5, 9.5], [1.3, 8], [2, 6.5], [3, 5.2], [99, 4]]
export const CONSTELACION: Record<string, Astro> = Object.fromEntries(Object.entries(DATOS.estrellas).map(([id, e]) => {
  const a = e.ra * RAD - RA0, d = e.dec * RAD, cd = Math.cos(d)
  const f = 2 / (1 + Math.sin(D0) * Math.sin(d) + Math.cos(D0) * cd * Math.cos(a)) / RAD / DATOS.grados_por_paso
  return [id, {
    x: -f * cd * Math.sin(a), y: -f * (Math.cos(D0) * Math.sin(d) - Math.sin(D0) * cd * Math.cos(a)), r: CLASES.find(([m]) => e.v < m)![1],
    nombre: { es: e.es, en: e.en }, bayer: e.bayer, v: e.v,
  }]
}))
/** El sexto cuadro de cada nodo: una estrella de cuatro puntas (viewBox -6 -7 12 14, como LLAMA y CRISTAL). */
export const ESTRELLA = 'M0-6.2 1.5-1.5 6.2 0 1.5 1.5 0 6.2-1.5 1.5-6.2 0-1.5-1.5Z'
