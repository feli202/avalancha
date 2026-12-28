// Números que cambian de golpe (una compra, un reinicio, volver de una ausencia) y se cuentan hasta el nuevo valor (Numero.svelte).
import Decimal from 'break_infinity.js'

export const CONTAR_MS = 320
/** Cambios más chicos que esto (×1,15) son la producción de siempre: se muestran directo, sin animar cada dígito. */
const SALTO_LOG10 = 0.06
const log = (x: Decimal) => x.add(1).log10() // +1: el 0 también tiene logaritmo

export const esSalto = (a: Decimal, b: Decimal) => Math.abs(log(b) - log(a)) > SALTO_LOG10
/** El valor a mostrar con el avance t (0 a 1): en escala logarítmica, rápido al principio. Llega exacto. */
export function entre(a: Decimal, b: Decimal, t: number): Decimal {
  if (t >= 1) return b
  const k = 1 - (1 - Math.max(0, t)) ** 3
  return Decimal.pow10(log(a) + (log(b) - log(a)) * k).sub(1).max(0)
}
