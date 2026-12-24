// La tabla periódica de verdad, del Hidrógeno al Hierro (docs/capa4/tabla_periodica.md): lugar, familia y color de llama. Son datos de
// química, no de balance: lo que cuesta y da cada elemento está en config_capa4.json.
import type { RGB } from './render/color'

/** Grupo (columna) y periodo (fila) del elemento z. */
export const grupo = (z: number) => (z === 1 ? 1 : z === 2 ? 18 : z <= 4 ? z - 2 : z <= 10 ? z + 8 : z <= 12 ? z - 10 : z <= 18 ? z : z - 18)
export const periodo = (z: number) => (z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : 4)

export const FAMILIAS = ['alcalino', 'alcalinoterreo', 'transicion', 'metal', 'metaloide', 'nometal', 'halogeno', 'noble'] as const
export type Familia = (typeof FAMILIAS)[number]
export const familia = (z: number): Familia => {
  const g = grupo(z)
  return z === 1 ? 'nometal' : g === 1 ? 'alcalino' : g === 2 ? 'alcalinoterreo' : g === 17 ? 'halogeno' : g === 18 ? 'noble' : g < 13 ? 'transicion'
    : z === 13 ? 'metal' : z === 5 || z === 14 ? 'metaloide' : 'nometal'
}
const CIRCULO = 'M-3.3 0a3.3 3.3 0 1 0 6.6 0 3.3 3.3 0 1 0-6.6 0'
/** La marca de cada familia (viewBox -5 -5 10 10). Las redondas cuentan la última capa de electrones: llena en los nobles, con uno menos en los
 * halógenos. `lleno`: además del trazo, relleno. */
export const MARCAS: Record<Familia, { d: string; lleno?: string }> = {
  alcalino: { d: 'M0-3.6 3.7 3H-3.7Z', lleno: 'M0-3.6 3.7 3H-3.7Z' },
  alcalinoterreo: { d: 'M-4.6 1.4 4.6-1.4', lleno: 'M-2.4 0a2.4 2.4 0 1 0 4.8 0 2.4 2.4 0 1 0-4.8 0' },
  transicion: { d: 'M-3-3H3V3H-3Z', lleno: 'M-3-3H3V3H-3Z' },
  metal: { d: 'M-3-3H3V3H-3Z' },
  metaloide: { d: 'M0-3.8 3.8 0 0 3.8-3.8 0Z', lleno: 'M0-3.8V3.8L-3.8 0Z' },
  nometal: { d: CIRCULO },
  halogeno: { d: 'M1.9-2.7A3.3 3.3 0 1 0 1.9 2.7' },
  noble: { d: CIRCULO, lleno: CIRCULO },
}

/** Ensayo a la llama: el color que se ve en el laboratorio. Berilio y Magnesio no tiñen la llama. */
export const LLAMA: Partial<Record<string, RGB>> = { Li: [232, 36, 58], Na: [255, 176, 0], K: [190, 146, 214], Ca: [240, 92, 38] }
