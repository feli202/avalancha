// Pulido de la Capa 3: los hitos de Fundición (docs/capa3/pulido/hitos_autocompradores.md). Se ganan por cantidad de
// Fundiciones y no se pierden nunca: salen de `fuego.fundiciones`, que solo sube, así que una partida que ya tiene
// Fundiciones los tiene al cargar. Sin la marca de beta `fuego` queda en cero y no hay ninguno.
import Decimal from 'break_infinity.js'
import { CFG1 } from '../capa1/config'
import { CFG3 } from './config'
import { maxCascada, maxMutacion } from '../capa1/formulas'
import { bono } from '../../core/recompensas'
import { hitoElemento } from '../../core/elementos'
import type { State } from '../../core/state'

export type Hito = 'red_auto' | 'estratos_auto' | 'escarcha_auto' | 'fundicion_auto' | 'compresiones' | 'cristales_1e50' | 'termostato' | 'lupa_auto' | 'bifurcaciones_auto'
/** Fundiciones que pide cada hito, en el orden de la escalera. */
export const HITOS = CFG3.pulido.hitos
export const LISTA_HITOS = Object.keys(HITOS) as Hito[]
/** Los que el juego ya hace; los otros se muestran como "próximamente". */
export const HITOS_HECHOS: Hito[] = ['red_auto', 'estratos_auto', 'escarcha_auto', 'fundicion_auto', 'compresiones', 'cristales_1e50', 'termostato', 'lupa_auto', 'bifurcaciones_auto']

export const tieneHito = (s: State, h: Hito) => s.fuego.fundiciones >= HITOS[h] || hitoElemento(s, h) // Capa 4: Oxígeno y Neón
/** El próximo hito que falta (undefined con todos). */
export const proximoHito = (s: State) => LISTA_HITOS.find((h) => !tieneHito(s, h))

/** Hito 5: las compresiones de la Capa 2 conservadas y Cascada y Mutaciones en su máximo, al empezar cada Infinito y cada
 * vuelta (como Arena.__init__ de sim_capa3.py). */
export function arranqueHitos(s: State): State {
  if (!tieneHito(s, 'compresiones')) return s
  const c = maxCascada(s), m = maxMutacion(s)
  return {
    ...s, compresiones: Math.max(s.compresiones, CFG1.compresion.umbrales_log10.length), cascada: Math.max(s.cascada, c),
    mutaciones: Object.fromEntries(Object.entries(s.mutaciones).map(([k, n]) => [k, Math.max(n, m)])) as State['mutaciones'],
  }
}

/** Hito 16: cada vuelta arranca con 1e50 Cristales (también cuentan como totales de la vuelta, como en el simulador). */
export const cristalesHito = (s: State): Partial<State> => {
  if (!tieneHito(s, 'cristales_1e50')) return {}
  const c = Decimal.pow10(CFG3.pulido.hitos_cristales_log10 + bono(s, 'cristales_arranque')) // Ignición: 1e100
  return { cristales: c, cristalesTotales: c }
}
