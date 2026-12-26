// Lo que dan los logros (config_capaN.json → recompensas): {efecto: valor}. Igual que balance/recompensas.py.
// `State.logros` son los conseguidos que dan algo; las fórmulas preguntan con `bono(s, efecto)`.
import { CFG1 } from '../capas/capa1/config'
import { CFG2 } from '../capas/capa2/config'
import { CFG3 } from '../capas/capa3/config'
import { CFG4 } from '../capas/capa4/config'
import type { State } from './state'

export const RECOMPENSAS: Record<string, Record<string, number>> = { ...CFG1.recompensas, ...CFG2.recompensas, ...CFG3.recompensas, ...CFG4.recompensas }

/** Los que terminan en `_x` y los `entre.*` (divisor de Brasas) se multiplican; el resto (también `div.*`, los órdenes de
 * magnitud que se restan a un precio) se suma. */
const multiplica = (k: string) => k.endsWith('_x') || k.startsWith('entre.')

const guardados = new WeakMap<string[], Record<string, number>>()
/** Lo que suman o multiplican los logros conseguidos para un efecto: 0 sin ninguno (1 en los que multiplican). */
export function bono(s: Pick<State, 'logros'>, k: string): number {
  let b = guardados.get(s.logros)
  if (!b) {
    b = {}
    for (const l of s.logros) for (const [e, v] of Object.entries(RECOMPENSAS[l] ?? {})) b[e] = multiplica(e) ? (b[e] ?? 1) * v : (b[e] ?? 0) + v
    guardados.set(s.logros, b)
  }
  return b[k] ?? (multiplica(k) ? 1 : 0)
}

/** Los logros conseguidos que van al estado: del registro del guardado, los que dan algo. */
export const logrosConPremio = (tiene: Record<string, boolean>) => Object.keys(RECOMPENSAS).filter((k) => tiene[k])
/** Un precio (log10) con lo que bajan los logros: nunca menos de 1. */
export const rebajado = (log10: number, div: number) => Math.max(0, log10 - div)
