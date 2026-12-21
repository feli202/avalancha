// Las grillas de la pila: cómo se cuentan los vecinos de una celda y cuándo se derrumba. Hoy solo existe `cuadrada4` (la de siempre:
// 4 vecinos, se derrumba con 4 granos). Las otras están nombradas para que una capa nueva las pida sin tocar el worker: implementarlas
// es escribir su clase de pila (vecinos, sumidero, foto) en este archivo y marcar `implementada`. El ciclo caliente de `pila.ts` no cambia.
export type GrillaId = 'cuadrada4' | 'cuadrada8' | 'hexagonal' | 'radial'
export interface Grilla { id: GrillaId; vecinos: number; umbral: number; implementada: boolean }

export const GRILLAS: Record<GrillaId, Grilla> = {
  cuadrada4: { id: 'cuadrada4', vecinos: 4, umbral: 4, implementada: true },
  cuadrada8: { id: 'cuadrada8', vecinos: 8, umbral: 8, implementada: false },
  hexagonal: { id: 'hexagonal', vecinos: 6, umbral: 6, implementada: false },
  radial: { id: 'radial', vecinos: 4, umbral: 4, implementada: false }, // anillos concéntricos: los vecinos de cada celda dependen del anillo
}
export const GRILLA_INICIAL: GrillaId = 'cuadrada4'

/** La grilla pedida, si está implementada; si no, un error claro (el worker lo avisa en vez de simular otra cosa). */
export function grillaPorId(id: GrillaId = GRILLA_INICIAL): Grilla {
  const g = GRILLAS[id]
  if (!g) throw new Error(`grilla desconocida: ${id}`)
  if (!g.implementada) throw new Error(`grilla "${id}" todavía no implementada`)
  return g
}
