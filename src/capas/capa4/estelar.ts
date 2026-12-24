// Capa 4 (beta): el nivel estelar de la Constelación (Carbono), docs/capa4/nebulosa_constelacion.md. Igual que `estelar` de
// balance/sim_capa4.py. Lo que suma cada nodo a la estrella está en core/gravedad.ts; Horizonte de sucesos, en capa2/infinito.ts.
import { tieneElemento } from '../../core/elementos'
import type { State } from '../../core/state'
import { tieneFuego } from '../capa3/fuego'
import { CFG4, TIPOS_ESTRELLA, type TipoEstrella } from './config'
import { sistemaHecho } from './sistemas'

const NODOS_ESTELARES = CFG4.estelar.nodos
export const hayEstelar = (s: State) => tieneElemento(s, 'C')
export const tieneEstelar = (s: State, id: string) => s.estrella.estelar.includes(id)
export const costoEstelar = (id: string) => NODOS_ESTELARES[id].costo
/** Sin efecto propio definido, o de un sistema que todavía no está. */
export const estelarProximamente = (id: string) => {
  const q = NODOS_ESTELARES[id]
  return !sistemaHecho(q.sistema) || (q.x === undefined && !q.tipos && !q.sistema)
}
/** Pide el nivel de fuego del nodo, como la llama pide el nv4. */
export const puedeComprarEstelar = (s: State, id: string) =>
  hayEstelar(s) && id in NODOS_ESTELARES && !estelarProximamente(id) && !tieneEstelar(s, id) && tieneFuego(s, id) && s.estrella.masa >= costoEstelar(id)
export const comprarEstelar = (s: State, id: string): State =>
  puedeComprarEstelar(s, id) ? { ...s, estrella: { ...s.estrella, masa: s.estrella.masa - costoEstelar(id), estelar: [...s.estrella.estelar, id] } } : s

/** Evolución estelar: el tipo elegido vale desde el próximo Colapso (si no, convendría cambiarlo a cada rato). */
export const elegirTipo = (s: State, tipo: TipoEstrella): State =>
  tieneEstelar(s, 'mutacion_plus') && TIPOS_ESTRELLA.includes(tipo) ? { ...s, estrella: { ...s.estrella, tipoProximo: tipo } } : s
