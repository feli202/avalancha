// Capa 4 (beta): la Nebulosa (Boro) y el Telescopio (Silicio), docs/capa4/nebulosa_constelacion.md. Las fórmulas son polvo, fuentes
// (nebulosa) y comprar4 de balance/sim_capa4.py. Lo que calienta la Nebulosa está en core/gravedad.ts (canal T).
import Decimal from 'break_infinity.js'
import { estelarX, tieneElemento } from '../../core/elementos'
import { planetas } from '../../core/planetas'
import type { State } from '../../core/state'
import { estira } from '../../core/universo'
import { autoActivo } from '../capa1/compress'
import { enfriando } from '../capa3/fuego'
import { CFG4, type MejoraNebulosa, type PiezaTelescopio } from './config'
import { sistemaHecho } from './sistemas'

const N = CFG4.nebulosa
export const MEJORAS_NEBULOSA = Object.keys(N.mejoras) as MejoraNebulosa[]
export const PIEZAS_TELESCOPIO = Object.keys(N.telescopio) as PiezaTelescopio[]
export type CompraNebulosa = MejoraNebulosa | PiezaTelescopio

export const hayNebulosa = (s: State) => tieneElemento(s, 'B')
export const hayTelescopio = (s: State) => tieneElemento(s, 'Si')
const esPieza = (k: CompraNebulosa): k is PiezaTelescopio => k in N.telescopio
/** Horas de Nebulosa que junta por hora: la placa la hace crecer más rápido y enfriar, el doble; Nube molecular (Frío estelar) suma más enfriando. */
export const ritmoNebulosa = (s: State) =>
  N.crece * (1 + N.telescopio.placa.x * s.estrella.telescopio.placa) * (1 + (enfriando(s) ? N.enfriar_x : 0)) + (enfriando(s) ? estelarX(s, 'frio') : 0)
/** Polvo: lo que acelera a los planetas (velocidad × (1 + Polvo)). Las órbitas lejanas le dejan más espacio: cuenta el radio medio, y la Expansión las agranda. */
export function polvo(s: State) {
  const ps = planetas(s)
  if (!ps.length) return 0
  const espacio = ((estira(s) * ps.reduce((r, p) => r + s.estrella.orbitas[p].radio, 0)) / ps.length) ** N.espacio_exp
  return N.polvo * espacio * Math.sqrt(s.estrella.neb) * (1 + N.mejoras.condensacion.x * s.estrella.nebulosa.condensacion) * (1 + N.telescopio.espejo.x * s.estrella.telescopio.espejo)
}

export const nivelNebulosa = (s: State, k: CompraNebulosa) => (esPieza(k) ? s.estrella.telescopio[k] : s.estrella.nebulosa[k])
export const costoNebulosaLog10 = (k: CompraNebulosa, nivel: number) => {
  const q = esPieza(k) ? N.telescopio[k] : N.mejoras[k]
  return q.c0 + q.paso * nivel
}
/** Acreción alimenta a los planetas: se abre con ellos. */
export const nebulosaProximamente = (k: CompraNebulosa) => !esPieza(k) && !sistemaHecho(N.mejoras[k].sistema)
export const puedeComprarNebulosa = (s: State, k: CompraNebulosa) =>
  (esPieza(k) ? hayTelescopio(s) : hayNebulosa(s)) && !nebulosaProximamente(k) && s.fuego.vidrio.gte(Decimal.pow10(costoNebulosaLog10(k, nivelNebulosa(s, k))))
/** Se paga con Vidrio de verdad: compite con el Horno y la Óptica. */
export function comprarNebulosa(s: State, k: CompraNebulosa): State {
  if (!puedeComprarNebulosa(s, k)) return s
  const n = nivelNebulosa(s, k), vidrio = Decimal.max(0, s.fuego.vidrio.sub(Decimal.pow10(costoNebulosaLog10(k, n)))), e = s.estrella
  return { ...s, fuego: { ...s.fuego, vidrio }, estrella: esPieza(k) ? { ...e, telescopio: { ...e.telescopio, [k]: n + 1 } } : { ...e, nebulosa: { ...e.nebulosa, [k]: n + 1 } } }
}
/** Con todos los metaloides: sola, siempre la más barata de la Nebulosa y el Telescopio (comprar4 del simulador). */
export function nebulosaSola(s: State): State {
  if (!autoActivo(s, 'nebulosa')) return s
  const costo = (k: CompraNebulosa) => costoNebulosaLog10(k, nivelNebulosa(s, k))
  return comprarNebulosa(s, [...MEJORAS_NEBULOSA, ...(hayTelescopio(s) ? PIEZAS_TELESCOPIO : [])].reduce((a, b) => (costo(b) < costo(a) ? b : a)))
}
/** Crece con el tiempo (también fuera de línea) y ningún Colapso la reinicia. */
export const crecerNebulosa = (s: State, dt: number): State =>
  hayNebulosa(s) ? { ...s, estrella: { ...s.estrella, neb: s.estrella.neb + (ritmoNebulosa(s) * dt) / 3600 } } : s
