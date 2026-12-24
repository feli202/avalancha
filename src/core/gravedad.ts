// Capa 4: lo que la Gravedad potencia en las Capas 1–3 (docs/capa4/colapso.md), igual que Estrella.fuentes() y ablandar() de
// balance/sim_capa4.py. Como recompensas.ts, vive en el núcleo: las fórmulas de abajo preguntan acá sin importar la Capa 4.
// Sin la estrella encendida todo devuelve lo mismo que recibe: las partidas que no entraron a la Capa 4 no cambian.
import Decimal from 'break_infinity.js'
import { CFG4, type Canal } from '../capas/capa4/config'
import type { State } from './state'

/** Los ×10 de Masa solar total que cuentan para la Gravedad. */
export const masaLog10 = (masaTotal: number) => Math.log10(1 + masaTotal)
/** Lo que da un canal con esa Masa solar total. */
export const canalCon = (masaTotal: number, c: Canal) => {
  const [a, b, tope] = CFG4.gravedad[c]
  return a + b * Math.min(masaLog10(masaTotal), tope)
}
export const canal = (s: Pick<State, 'estrella'>, c: Canal) => (s.estrella.encendida ? canalCon(s.estrella.masaTotal, c) : 0)

/** Energía^(1 + prod): solo por encima de 1 (por debajo, el exponente restaría). */
export const conGravedad = (s: State, e: Decimal) => (s.estrella.encendida && e.gt(1) ? e.pow(1 + canal(s, 'prod')) : e)

/** Tope blando de la Arena: cada fuente de log10 V crece normal hasta `desde` y después con un exponente. */
export const ablandar = (x: number) => {
  const { desde, exp } = CFG4.parte_blanda
  return x <= desde ? x : desde * (x / desde) ** exp
}
