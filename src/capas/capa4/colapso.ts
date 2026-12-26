// Capa 4 (beta): la entrada y el Colapso (docs/capa4/colapso.md). Las fórmulas son T_req y masa_colapso de balance/sim_capa4.py; lo que
// potencia la Gravedad está en core/gravedad.ts. Puro: la marca de beta la mira la interfaz (sin entrar, nada de esto corre).
import { conElementos, conservaElemento } from '../../core/elementos'
import { canal } from '../../core/gravedad'
import { reiniciar } from '../../core/reinicios'
import { estadoInicial, type State } from '../../core/state'
import { ignicion } from '../capa3/fuego'
import { arranqueHitos } from '../capa3/hitos'
import { CFG4 } from './config'

const C = CFG4.colapso

/** Temperatura del Núcleo que pide el Colapso `n` (1 = el primero). */
export const tReq = (n: number) => C.T1 * C.x ** (Math.min(n, C.n_tope) - 1) * C.x_tras_tope ** Math.max(0, n - C.n_tope)
/** Masa solar (sin redondear) del Colapso `n` con el Núcleo a `T`; 0 si no llega. */
export function masaColapso(n: number, T: number) {
  const r = tReq(n)
  return T < r ? 0 : C.M * (T / r) ** C.masa_exp * (r / C.T1) ** C.masa_T_exp
}

/** El número del próximo Colapso. */
export const proximoColapso = (s: State) => s.estrella.colapsos + 1
/** Lo que comprime la Gravedad: la Temperatura del Núcleo es la del Fuego por esto. */
export const compresionNucleo = (s: State) => 10 ** canal(s, 'T')
/** La Temperatura del Núcleo más alta de la vuelta: la que cuenta para el requisito y la Masa solar.
 * La Nebulosa y los niveles estelares mueven la compresión dentro de la vuelta: el máximo lo guarda avanzarNucleo. */
export const tNucleo = (s: State) => Math.max(s.estrella.tVuelta, s.fuego.tAct * compresionNucleo(s))
/** Adentro del Vacío no: la vuelta está en pausa. */
export const puedeColapsar = (s: State) => s.estrella.encendida && !s.estrella.vacio.adentro && tNucleo(s) >= tReq(proximoColapso(s))
/** La Masa solar que daría colapsar ahora (entera). */
export const masaAlColapsar = (s: State) => (s.estrella.encendida ? Math.floor(masaColapso(proximoColapso(s), tNucleo(s)) * 10 ** canal(s, 'masa')) : 0)

/** Entrar a la Capa 4, después de la Ignición: las Capas 1–3 de cero (también lo permanente de Fuego) y la estrella encendida. */
export const entrarCapa4 = (s: State): State =>
  ignicion(s) && !s.estrella.encendida ? { ...reiniciar('entrada', s), estrella: { ...s.estrella, encendida: true } } : s

/** El Colapso: cobra la Masa solar y vuelve a empezar las Capas 1–3. Quedan la Automatización elegida, la regla de las reliquias y
 * lo que dan los elementos. */
export function colapsar(s: State): State {
  if (!puedeColapsar(s)) return s
  const m = masaAlColapsar(s), i = reiniciar('colapso', s)
  const fuego = { ...i.fuego, ...(conservaElemento(s, 'vidrio') && { vidrio: s.fuego.vidrio }), ...(conservaElemento(s, 'optica') && { optica: s.fuego.optica }) } // Aluminio
  return arranqueHitos(conElementos({
    ...i, fuego, automat: { ...s.automat, espera: 0 }, relicario: { ...i.relicario, regla: s.relicario.regla },
    estrella: { ...s.estrella, colapsos: s.estrella.colapsos + 1, masa: s.estrella.masa + m, masaTotal: s.estrella.masaTotal + m,
      tVuelta: 0, tAntes: tNucleo(s), tipo: s.estrella.tipoProximo, brasasAntes: s.fuego.brasasTotales, hereda: estadoInicial().estrella.hereda,
      criticalidad: { ...s.estrella.criticalidad, papel: 0, vuelta: 0, anterior: s.estrella.criticalidad.vuelta }, antiarena: { ...s.estrella.antiarena, rebobinada: false, implosiones: 0 }, expansion: 0 },
  }))
}

/** Colapso automático (lo da el Cromo: autoDisponible): apenas llega o cuando la Masa solar total quedaría ×x. */
export function colapsoAutoListo(s: State) {
  const { modo, x } = s.automat.colapso
  return puedeColapsar(s) && (modo === 'llegar' || s.estrella.masaTotal + masaAlColapsar(s) >= x * s.estrella.masaTotal)
}
