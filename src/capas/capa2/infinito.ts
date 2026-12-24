// SPEC_CAPA1 §3 y §4: el Infinito da Cristales y reinicia la Arena.
import Decimal from 'break_infinity.js'
import { CFG1 } from '../capa1/config'
import { CFG2 } from './config'
import { compresionesConservadas, conserva, cristalesRedLog10, efectoRed } from './red'
import { INFINITO, enInfinito, infinitoRoto, produccion } from '../capa1/formulas'
import { CFG3 } from '../capa3/config'
import { DEFECTOS, cargaActual, conReintento, enDefecto, enVidrio, metaAlcanzada, puedeEntrar, type DefectoId } from './defectos'
import { relicarioFuego, reliquiasDeFuego, reliquiasDelInfinito } from './relicario'
import { frenoCristales, fusionInfinito, redLog10Motor, vidrioAlInfinito } from '../capa3/fuego'
import { templeAlInfinito } from '../capa3/bifurcaciones'
import { type State } from '../../core/state'
import { canal, horizonteX } from '../../core/gravedad'
import { reiniciar } from '../../core/reinicios'
import { arranqueHitos } from '../capa3/hitos'

const C = CFG2.cristales
/** SPEC_CAPA1 §1: el fin de la Capa 2, 1e308 Cristales totales (`infinito_log10`, como el simulador). */
export const finCapa2 = (s: State) => s.cristalesTotales.gte(INFINITO)
/** Capa 3: tope duro de Cristales y Cristales totales (el único lugar donde se define). Fusión del Infinito (Ruptura de fuego)
 * lo levanta (fase 9). Nunca menor que el umbral de finCapa2: si no, el fin no llegaría nunca (como el Infinito trabado en 99 %). */
export const topeCristales = (s: State): Decimal => (fusionInfinito(s) ? Decimal.MAX_VALUE : INFINITO)
/** Q: órdenes de Energía más allá de 1e308 por cada ×10 de Cristales; Ruptura II lo baja. */
export const ordenesQ = (s: State) => C.Q_ordenes_por_x10 - efectoRed(s, 'ruptura2', 'Q_resta')
/** log10 de los Cristales antes del blando: mult + base + (E − INF)/Q (lo que pasa de 1e308 solo cuenta con Romper). */
const lcBruto = (s: State) =>
  cristalesRedLog10(s) + (enVidrio(s) ? 0 : redLog10Motor(s)) + C.base_log10 + // sector Red del Motor (Vidrio: sin bonos)
    (infinitoRoto(s) ? Math.max(0, s.energia.log10() - CFG1.infinito_log10) / ordenesQ(s) : 0) ** C.beta
const blando = (lc: number) => (lc > C.blando_desde_log10 ? C.blando_desde_log10 + (lc - C.blando_desde_log10) * C.blando_factor : lc)

/** Cristales del próximo Infinito (SPEC_CAPA1 §4, igual que infinity_reward de sim_capa2.py): enteros por debajo de 1e6;
 * el primero de la partida da primer_infinito. Con Fusión del Infinito, pasado el tope se frenan (^0,757, como sim_capa3.py).
 * Capa 3: el primero de cada vuelta (al fundir los Infinitos vuelven a 0) da los normales, como en sim_capa3.py, que está
 * calibrado así: con primer_infinito el nodo Estratos llegaba un Infinito más tarde en cada vuelta y la capa se atrasaba ~1 h.
 * Capa 4: también el primero de cada vuelta, y se elevan a 1 + la Gravedad antes del freno (como sim_capa4.py). */
export function cristalesAlInfinito(s: State): Decimal {
  if (s.infinitos === 0 && !s.fuego.fundiciones && !s.estrella.encendida) return new Decimal(C.primer_infinito)
  let lc = blando(lcBruto(s))
  if (s.estrella.encendida) lc = enteros(lc).log10() * (1 + canal(s, 'cris'))
  return enteros(fusionInfinito(s) ? frenoCristales(lc) : lc)
}
/** 10^lc Cristales, enteros por debajo de 1e6. 1e-9: que 10^log10(197) dé 197. */
const enteros = (lc: number) => (lc < 6 ? new Decimal(Math.floor(10 ** lc + 1e-9)) : Decimal.pow10(lc))

/** §4: los Cristales por segundo (10^lc / t) dejaron de subir: d lc/dt ≤ d log10(t)/dt. Con d log10E/dt = P/(E ln10),
 * queda (P/E) × t × k / Q ≤ 1, con k el factor del blando. Solo con el Infinito roto y pasado 1e308.
 * shortcut: supone beta = 1 (lo que dice config); si beta cambia, derivar (x/Q)^beta. */
export function enElOptimo(s: State): boolean {
  if (!infinitoRoto(s) || !enInfinito(s) || s.infinitos === 0) return false
  const k = (lcBruto(s) > C.blando_desde_log10 ? C.blando_factor : 1) * (1 + canal(s, 'cris'))
  return produccion(s).div(s.energia).toNumber() * s.tiempoInfinito * k <= ordenesQ(s)
}

/** Reinicia todo lo de la Arena y conserva lo de la Capa 2 (§3): el Infinito y entrar o salir de un Defecto. */
function reiniciarArena(s: State): State {
  return arranqueHitos({
    ...reiniciar('infinito', s),
    ...(conserva(s, 'mutaciones') ? { mutaciones: s.mutaciones } : {}), // Sedimentación nv4
    compresiones: Math.min(compresionesConservadas(s), CFG1.compresion.umbrales_log10.length),
  })
}

/** Cobra los Cristales, trae la reliquia y reinicia la Arena. */
function cerrarInfinito(s: State): State {
  const c = cristalesAlInfinito(s)
  return {
    ...reiniciarArena(s),
    // Bloque 8: cada Infinito trae una reliquia que espera su tipo; si quedaba una sin elegir, se elige sola antes.
    // La pila de este Infinito la pone la interfaz (conFoto).
    // Relicario de fuego: una de cada tipo, sin elegir; se fusionan y engarzan solas.
    relicario: relicarioFuego(s) ? reliquiasDeFuego(s, s.infinitos + 1).relicario
      : reliquiasDelInfinito(s, s.infinitos + 1).relicario, // Engarces nv3: dos a elegir; nv4: una de cada tipo
    infinitos: s.infinitos + 1,
    // Cristal fundido (Vidrio) o templado (Temple); el último Infinito, para el hito de Cristales/s
    fuego: { ...vidrioAlInfinito(s), temple: s.fuego.temple + templeAlInfinito(s), ultimoInfinitoLog10: Math.max(0, c.log10()) },
    cristales: Decimal.min(topeCristales(s), s.cristales.add(c)),
    cristalesTotales: Decimal.min(topeCristales(s), s.cristalesTotales.add(c)),
  }
}

/** Hito de Temperatura (Capa 3): desde `cristales_por_segundo.temperatura`, fuera de los Defectos, los Cristales crecen
 * x × los del último Infinito por segundo (`fuego.ultimoInfinitoLog10`; fundir lo pone en 0). No los del próximo: esos
 * crecen a la par de lo que suman y el Infinito automático en "multiplicar ×N" no llegaba nunca.
 * Horizonte de sucesos (Capa 4) los da sin el hito y por más. */
export const hitoCristales = (s: State) => s.fuego.fundiciones > 0 && s.fuego.tMax >= CFG3.cristales_por_segundo.temperatura
export const cristalesPorSegundo = (s: State): Decimal =>
  (hitoCristales(s) || horizonteX(s)) && !enDefecto(s) && s.infinitos > 0 ? Decimal.pow10(s.fuego.ultimoInfinitoLog10).mul(horizonteX(s) || CFG3.cristales_por_segundo.x) : new Decimal(0)
export function sumarCristales(s: State, dt: number): State {
  const c = cristalesPorSegundo(s)
  if (c.lte(0)) return s
  const tope = topeCristales(s)
  return { ...s, cristales: Decimal.min(tope, s.cristales.add(c.mul(dt))), cristalesTotales: Decimal.min(tope, s.cristalesTotales.add(c.mul(dt))) }
}

/** Cobra los Cristales y reinicia todo lo de la Arena; si la Energía no llegó al Infinito, o si hay un Defecto en curso
 * (solo termina en la meta o abandonando, §8), devuelve el mismo estado. */
export const infinito = (s: State): State => (!enInfinito(s) || enDefecto(s) ? s : cerrarInfinito(s))

/** §8: entra al Defecto. Sale de la corrida actual sin Cristales ni reliquia. Si no se puede, devuelve el mismo estado. */
export const entrarDefecto = (s: State, id: DefectoId): State =>
  puedeEntrar(s, id) ? { ...reiniciarArena(s), defectos: { ...s.defectos, actual: id } } : s

/** §8: abandona sin castigo (y sin Cristales); anota con cuántos Cristales totales conviene volver (~×30). */
export const abandonarDefecto = (s: State): State =>
  enDefecto(s)
    ? { ...reiniciarArena(s), defectos: { ...s.defectos, actual: '', reintento: cargaActual(s) > 1 ? s.defectos.reintento : conReintento(s, s.defectos.actual as DefectoId) } }
    : s

/** §8: llegó a la meta. Queda completo (la recompensa es permanente y Cristalografía II ya lo cuenta) y se cierra como un
 * Infinito: Cristales normales y una reliquia. Si no llegó, devuelve el mismo estado. */
export function ganarDefecto(s: State): State {
  if (!metaAlcanzada(s)) return s
  const id = s.defectos.actual as DefectoId, n = cargaActual(s)
  const { [id]: _, ...reintento } = s.defectos.reintento
  if (n > 1) { // Capa 3: carga n completa para siempre; da sus Brasas una sola vez
    const b = CFG3.defectos.brasas_por_carga[n]
    const fuego = { ...s.fuego, brasas: s.fuego.brasas + b, brasasTotales: s.fuego.brasasTotales + b, cargas: s.fuego.cargas.map((c, i) => (DEFECTOS[i] === id ? n : c)) }
    return cerrarInfinito({ ...s, fuego, defectos: { ...s.defectos, actual: '', reintento } })
  }
  return cerrarInfinito({ ...s, defectos: { completos: [...s.defectos.completos, id], actual: '', reintento } })
}

/** Bloque 10 y C6: el Infinito automático ya puede hacerse. Sin Romper, apenas llega; con el Infinito roto, al llegar a X
 * Cristales o (v1.0) cuando daría N veces los Cristales actuales. 'optimo' solo lo usa el bot del test de balance. */
export function infinitoAutoListo(s: State): boolean {
  const { modo, log10, mult } = s.automat.infinito
  if (!infinitoRoto(s) || modo === 'llegar') return true
  if (modo === 'optimo') return enElOptimo(s)
  const c = cristalesAlInfinito(s).log10()
  // En el tope de Cristales ya no se multiplican: sin esto, la Arena se reiniciaría sin parar para nada.
  if (modo === 'multiplicar') return s.cristales.lt(topeCristales(s)) && c >= Math.max(0, s.cristales.log10()) + mult - 1e-9 // con 0 Cristales cuenta como 1
  return c >= log10 - 1e-9 // 1e-9: que 10^3 alcance para 1000
}
