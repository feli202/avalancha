// Capa 4 (beta): el Núcleo (docs/capa4/tabla_periodica.md). El Horno fusiona el último elemento en el siguiente; las reglas son las de
// fundir_nucleo y ganar de balance/sim_capa4.py. Lo que da cada elemento está en core/elementos.ts.
import { ELEMENTOS, conElementos, efectoElemento } from '../../core/elementos'
import { canal } from '../../core/gravedad'
import type { State } from '../../core/state'
import { autoActivo } from '../capa1/compress'
import { tEfectiva } from '../capa3/optica'
import { compresionNucleo, tNucleo } from './colapso'
import { CFG4 } from './config'
import { reemplazarReliquias } from './planetas'
import { sistemaHecho } from './sistemas'

const N = CFG4.nucleo
/** Temperatura del Núcleo que pide fusionar el elemento z: alcanza con haber llegado una vez. */
export const tMinima = (z: number) => N.T_min[z - 1]
/** Masa solar que cuesta (0: gratis). */
export const costoElemento = (z: number) => N.costo[z - 1]
/** El que sigue en la tabla (0 con los 26). */
export const proximoElemento = (s: State) => (s.estrella.elementos < ELEMENTOS.length ? s.estrella.elementos + 1 : 0)
/** La Temperatura del Núcleo de este momento: mueve la velocidad (la Gravedad ya la comprime, así cuenta la Masa solar). */
export const tNucleoActual = (s: State) => tEfectiva(s) * compresionNucleo(s)
/** La más alta de toda la partida. */
export const tNucleoRecord = (s: State) => Math.max(s.estrella.tRecord, tNucleo(s))
/** El Hierro está en la tabla: la estrella estalló (el final de la capa). */
export const supernova = (s: State) => s.estrella.elementos >= ELEMENTOS.length

/** Ya se fusionó entero y espera que lo compren. */
export const elementoListo = (s: State) => proximoElemento(s) > 0 && s.estrella.fusion >= 1
/** El Núcleo está fusionando ahora: el Hidrógeno lo enciende, y hace falta haber llegado a la mínima. */
export const fusionando = (s: State) =>
  s.estrella.elementos > 0 && proximoElemento(s) > 0 && !elementoListo(s) && tNucleoRecord(s) >= tMinima(proximoElemento(s))
/** Velocidad de la fusión: (T actual / mínima)^0,5, hasta ×3, por lo que suman las Capas estelares y las enanas. */
export const velocidadFusion = (s: State) => Math.min(N.T_x_max, (tNucleoActual(s) / tMinima(proximoElemento(s))) ** N.T_exp) * 10 ** canal(s, 'fus')
/** Segundos que faltan a la velocidad de ahora. */
export const faltaFusion = (s: State) => ((1 - s.estrella.fusion) * N.min[proximoElemento(s) - 1] * 60) / velocidadFusion(s)

export const puedeComprarElemento = (s: State) => elementoListo(s) && s.estrella.masa >= costoElemento(proximoElemento(s))
/** Suma el elemento a la tabla para siempre; lo que da vale desde ya. */
export const comprarElemento = (s: State): State => (puedeComprarElemento(s) ? ganar(s) : s)
/** Con todos los no metales: los elementos se suman solos apenas alcanza la Masa solar. El Hierro no: es el final y lo elige el jugador. */
export const elementosSolos = (s: State) => (autoActivo(s, 'elementos') && proximoElemento(s) < ELEMENTOS.length ? comprarElemento(s) : s)
const ganar = (s: State) =>
  reemplazarReliquias(conElementos({ ...s, estrella: { ...s.estrella, masa: s.estrella.masa - costoElemento(s.estrella.elementos + 1), elementos: s.estrella.elementos + 1, fusion: 0 } }))

/** dt segundos del Núcleo. El Hidrógeno llega con el primer Infinito de la capa; los que no cuestan nada se suman solos. */
export function avanzarNucleo(s: State, dt: number): State {
  const e = s.estrella
  if (!e.encendida) return s
  if (!e.elementos) return s.infinitos || s.fuego.fundiciones || e.colapsos ? ganar(s) : s
  const tRecord = tNucleoRecord(s), tVuelta = tNucleo(s)
  if (!fusionando(s)) return tRecord > e.tRecord || tVuelta > e.tVuelta ? { ...s, estrella: { ...e, tRecord, tVuelta } } : s
  const z = proximoElemento(s), fusion = Math.min(1, e.fusion + (dt / 60 / N.min[z - 1]) * velocidadFusion(s))
  const t = { ...s, estrella: { ...e, tRecord, tVuelta, fusion } }
  return fusion >= 1 && !costoElemento(z) ? ganar(t) : t
}

export const proximamente = (z: number) => !sistemaHecho(efectoElemento(z).sistema)
