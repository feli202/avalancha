// Capa 4 (beta): lo que mueve al espacio-tiempo (docs/capa4/espacio_tiempo.md), igual que tick y comprar4 de balance/sim_capa4.py: el reloj del
// Pozo, el tiempo que se guarda y las mejoras con Masa solar. Lo que da y las cuentas del pulso, en core/espacio.ts; la suelta, en vacio.ts.
import { hayPozo, hayTiempo, nivelEspacio, pozoSiempre, pulsoPozo, segundosActivos, techoTiempo } from '../../core/espacio'
import { tieneElemento } from '../../core/elementos'
import type { State } from '../../core/state'
import { CFG4, type MejoraEspacio } from './config'

const M = CFG4.mejoras
export const MEJORAS_ESPACIO: MejoraEspacio[] = ['pozo_dura', 'pozo_recarga', 'pozo_fuerza', 'luz', 'tiempo', 'suelta']
// Las de la Criticalidad y la Antiarena se compran con las mismas funciones; sus listas, en criticalidad.ts y antiarena.ts.
export const hayMejoraEspacio = (s: State, k: MejoraEspacio) => tieneElemento(s, M[k].con)
export const costoEspacio = (k: MejoraEspacio, nivel: number) => M[k].c0 * M[k].x ** nivel
/** No queda nada para mejorar: en su máximo o, las dos del pulso, con el Pozo activo siempre. */
export const topeEspacio = (s: State, k: MejoraEspacio) => nivelEspacio(s, k) >= M[k].max || ((k === 'pozo_dura' || k === 'pozo_recarga') && pozoSiempre(s))
export const puedeEspacio = (s: State, k: MejoraEspacio) => hayMejoraEspacio(s, k) && !topeEspacio(s, k) && s.estrella.masa >= costoEspacio(k, nivelEspacio(s, k))
export function mejorarEspacio(s: State, k: MejoraEspacio): State {
  if (!puedeEspacio(s, k)) return s
  const e = s.estrella, n = e.espacio.niveles[k]
  return { ...s, estrella: { ...e, masa: e.masa - costoEspacio(k, n), espacio: { ...e.espacio, niveles: { ...e.espacio.niveles, [k]: n + 1 } } } }
}

/** dt segundos del Pozo, también fuera de línea; ningún Colapso lo reinicia. Adentro del Vacío no corre (tick.ts): no se guarda tiempo ahí. */
export function avanzarEspacio(s: State, dt: number): State {
  if (!hayPozo(s)) return s
  const e = s.estrella.espacio, { dura, recarga } = pulsoPozo(s)
  const juntando = segundosActivos(s, dt) - segundosActivos(s, Math.min(dt, s.estrella.antiarena.centro)) // con el centro vacío (implosión) no se guarda
  const guardado = hayTiempo(s) ? Math.min(techoTiempo(s), e.guardado + juntando * CFG4.tiempo.por_s) : 0
  return { ...s, estrella: { ...s.estrella, espacio: { ...e, reloj: (e.reloj + dt) % (dura + recarga), guardado } } }
}
