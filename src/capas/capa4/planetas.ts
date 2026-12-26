// Capa 4 (beta): lo que mueve a los planetas (docs/capa4/planetas.md), igual que vel, acomodar y ganar de balance/sim_capa4.py. Lo que dan,
// sus niveles y las resonancias están en core/planetas.ts.
import { PLANETAS, esPlaneta, hayCometa, nivelPlaneta, periodoOrbita, planetas, resonancias, resonanciaX } from '../../core/planetas'
import { estelarX } from '../../core/elementos'
import type { State } from '../../core/state'
import { autoActivo } from '../capa1/compress'
import { equiparMejores, nivelEngarzado, relicarioResumen, tiposReliquia } from '../capa2/relicario'
import { CFG4, type Planeta } from './config'
import { tieneEstelar } from './estelar'
import { polvo } from './nebulosa'

const R = CFG4.planetas

/** Segundos de nivel que junta por segundo: cerca gira más rápido, y el Polvo y las resonancias lo aceleran. Órbita estable (Inercia estelar) lo
 * acelera de a poco mientras no se mueve, y Protoplaneta (Germen), al más atrasado. */
export const velocidadPlaneta = (s: State, p: Planeta) =>
  ((1 + polvo(s)) * (1 + resonanciaX(s) * resonancias(s).filter(([a, b]) => a === p || b === p).length)) / periodoOrbita(s.estrella.orbitas[p].radio) *
  estableX(s, p) * (p === atrasado(s) ? estelarX(s, 'germen', 1) : 1)
/** Lo que lo acelera Órbita estable ahora. */
export const estableX = (s: State, p: Planeta) => 1 + estelarX(s, 'inercia') * Math.min(1, s.estrella.orbitas[p].quieta / CFG4.estelar.nodos.inercia.llega_s!)
const atrasado = (s: State) => planetas(s).reduce((a, b) => (s.estrella.orbitas[b].xp < s.estrella.orbitas[a].xp ? b : a))
/** Segundos que faltan para el próximo nivel a la velocidad de ahora. */
export const faltaNivel = (s: State, p: Planeta) =>
  Math.max(0, 3600 * ((nivelPlaneta(s, p) + 1) / R.nivel_k) ** (1 / R.nivel_exp) - s.estrella.orbitas[p].xp) / velocidadPlaneta(s, p)

/** El mismo estado con el planeta en otra órbita, sin pagar: para mover y para mostrar cómo quedaría. */
export const conRadio = (s: State, p: Planeta, radio: number): State =>
  ({ ...s, estrella: { ...s.estrella, orbitas: { ...s.estrella.orbitas, [p]: { ...s.estrella.orbitas[p], radio, quieta: 0 } } } })
export const puedeMoverOrbita = (s: State, p: Planeta, radio: number) =>
  esPlaneta(s, p) && radio >= R.radio_min && radio <= R.radio_max && radio !== s.estrella.orbitas[p].radio && s.estrella.masa >= R.costo_orbita
/** Cambia el radio por Masa solar; el nivel no se pierde. */
export function moverOrbita(s: State, p: Planeta, radio: number): State {
  if (!puedeMoverOrbita(s, p, radio)) return s
  const n = conRadio(s, p, radio)
  return { ...n, estrella: { ...n.estrella, masa: s.estrella.masa - R.costo_orbita } }
}
/** Argón: arma la cadena 1:2:4 desde la órbita más cercana. Si el jugador ya encadenó a todos, la deja como está. */
export function acomodarOrbitas(s: State): State {
  const ps = planetas(s)
  if (ps.length > 1 && resonancias(s).length >= ps.length - 1) return s
  return ps.reduce((n, p, i) => moverOrbita(n, p, R.radio_min * 2 ** ((2 * i) / 3)), s)
}

/** Sistema planetario (Engarces estelar): el quinto planeta repite el efecto del que elija el jugador. */
export const elegirGemelo = (s: State, p: Planeta): State =>
  tieneEstelar(s, 'engarces') && esPlaneta(s, p) ? { ...s, estrella: { ...s.estrella, gemelo: p } } : s
/** Planeta regente (Engarces II estelar): el que alimenta más a la estrella. */
export const elegirRegente = (s: State, p: Planeta): State =>
  tieneEstelar(s, 'engarces2') && esPlaneta(s, p) ? { ...s, estrella: { ...s.estrella, regente: p } } : s

/** Lo mejor engarzado de cada tipo en esta vuelta: el planeta que lo reemplace hereda ese nivel hasta el próximo Colapso. */
export function anotarReliquias(s: State): State {
  const hereda = { ...s.estrella.hereda }
  let cambia = false
  for (const p of PLANETAS) { const n = nivelEngarzado(s, p); if (n > hereda[p]) { hereda[p] = n; cambia = true } }
  return cambia ? { ...s, estrella: { ...s.estrella, hereda } } : s
}
/** Los planetas reemplazan a las reliquias de su tipo: heredan lo engarzado y las piezas se van. Corre al formarse un planeta y al cargar
 * (partidas beta que ya tenían el elemento). Repetirlo no cambia nada. */
export function reemplazarReliquias(s: State): State {
  if (!planetas(s).length) return s
  s = anotarReliquias(s)
  const rel = s.relicario, queda = (q: { tipo: string }) => !esPlaneta(s, q.tipo), piezas = rel.piezas.filter(queda)
  const sin = tiposReliquia(s).length ? {} : { pendiente: 0, faltan: 0, foto: '' }
  if (piezas.length === rel.piezas.length && rel.espera.every(queda) && !(rel.pendiente && !tiposReliquia(s).length)) return s
  const n = { ...s, relicario: { ...rel, piezas, espera: rel.espera.filter(queda), equipadas: rel.equipadas.filter((id) => piezas.some((q) => q.id === id)), ...sin } }
  return relicarioResumen(n) || n.relicario.regla.equipar ? equiparMejores(n) : n // las que quedan ocupan los engarces libres
}

/** dt segundos de todas las órbitas y del Cometa; también fuera de línea, y ningún Colapso las reinicia. */
export function avanzarPlanetas(s: State, dt: number): State {
  if (!s.estrella.encendida) return s
  s = anotarReliquias(s)
  const ps = planetas(s)
  if (!ps.length) return s
  if (autoActivo(s, 'orbitas')) s = acomodarOrbitas(s)
  const orbitas = { ...s.estrella.orbitas }
  for (const p of ps) orbitas[p] = { ...orbitas[p], xp: orbitas[p].xp + velocidadPlaneta(s, p) * dt, quieta: orbitas[p].quieta + dt }
  return { ...s, estrella: { ...s.estrella, orbitas, cometa: hayCometa(s) ? (s.estrella.cometa + dt) % (R.cometa.cada_min * 60) : 0 } }
}
