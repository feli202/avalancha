// SPEC_CAPA1 §7.1–7.3: los Estratos. Ocho pilas debajo de la principal; cada una guarda s_k (log10 de granos), que no se
// pierde en el Infinito. Igual que el bloque de estratos de play_arena y Player.mods de balance/sim_capa2.py.
import { precioLog10 } from '../capa1/config'
import { CFG2 } from './config'
import { cristalesDe, efectoRed } from './red'
import { enVidrio } from './defectos'
import { CFG3 } from '../capa3/config'
import { flujoFuego, inerciaEterna, magma } from '../capa3/fuego'
import { bono, rebajado } from '../../core/recompensas'
import { estratosLlenosYa } from '../../core/elementos'
import type { State } from '../../core/state'

const E = CFG2.estratos
export const ESTRATOS = E.cantidad
/** Los Estratos existen con el nodo Estratos de la Red (nv1+). */
export const hayEstratos = (s: State) => efectoRed(s, 'estratos', 'flujo_x') > 0

/** Impulso de Inercia: sube lineal con el tiempo desde el último Infinito hasta impulso_x a los impulso_s segundos. */
export const impulso = (s: State) =>
  1 + (efectoRed(s, 'inercia', 'impulso_x', 1) * inerciaEterna(s) - 1) * Math.min(1, s.tiempoInfinito / E.impulso_s) // Inercia eterna
/** flujo (log10/s) = γ × Estratos × Impulso × fuego (Tiro y sector Estratos del Motor; 1 sin fuego). */
export const flujoEstratos = (s: State) => E.gamma_log10_por_s * efectoRed(s, 'estratos', 'flujo_x') * impulso(s) * flujoFuego(s) * bono(s, 'flujo_x')
/** Separación: un estrato llega como mucho a s_(k−1) − esto (Capilaridad la achica). */
export const separacion = (s: State) => efectoRed(s, 'capilaridad', 'separacion', E.separacion_log10)
/** Empuje: el estrato de abajo acelera al de arriba, × (1 + empuje × s_(k+1)). El último abierto no tiene. */
export const empuje = (s: State, k: number, sk = s.estratos.s) =>
  k + 1 < s.estratos.abiertos ? 1 + E.empuje_por_estrato_inferior * Math.max(0, sk[k + 1]) : 1

/** f1: más Caudal, más rápido se llena el primero. */
export const factorCaudal = (logCaudal: number) => Math.min(E.factor_caudal.max, Math.max(E.factor_caudal.min, logCaudal / E.factor_caudal.div))

/** Capa 3, escalado (escalado_ignicion.md): cada nivel de Permeabilidad rinde ×(1 + 0,3 × Fundiciones); pasadas 20, cuenta la
 * raíz de las de más (escalado de sim_capa3.py). La Presión no escala. */
export function escaladoPermeabilidad(s: State) {
  const { estratos_por_fundicion: x, softcap_fundiciones: c } = CFG3.escalado, f = s.fuego.fundiciones
  return 1 + x * (f <= c ? f : c + Math.sqrt(f - c))
}
/** γ_k (log10/s) del estrato k (0..7); `logCaudal` = log10 del Caudal de la Arena; `sk`: los s_k con los que se empuja. */
export const gammaEstrato = (s: State, k: number, logCaudal: number, sk = s.estratos.s) =>
  flujoEstratos(s) * (1 + E.permeabilidad.suma_gamma * escaladoPermeabilidad(s) * s.estratos.perm[k]) * (k === 0 ? factorCaudal(logCaudal) : 1) * empuje(s, k, sk)

/** Avanza los estratos abiertos dt segundos de Arena, de arriba a abajo (como sim_capa2.py). Un estrato nunca pasa al de
 * arriba menos la separación, ni baja. */
export function crecerEstratos(s: State, dt: number, logCaudal: number): State['estratos'] {
  const ll = abrirLlenos(s)
  if (ll !== s.estratos) s = { ...s, estratos: ll }
  const e = s.estratos
  if (!e.abiertos || !flujoEstratos(s) || enVidrio(s)) return e // Vidrio: los estratos quedan quietos
  const n = [...e.s], sep = separacion(s)
  for (let k = 0; k < e.abiertos; k++) {
    let x = n[k] + gammaEstrato(s, k, logCaudal, n) * dt
    if (k > 0) x = Math.min(x, n[k - 1] - sep)
    n[k] = Math.max(n[k], x)
  }
  return { ...e, s: n }
}

/** Capa 3 (escalado_ignicion.md): desde la primera Fundición (en la Capa 4, con Nitrógeno, siempre), con el nodo Estratos nv1 se abren los 8 juntos y llenos:
 * s_8 = 290,9 y cada uno la separación más que el de abajo (como estratos_llenos de sim_capa3.py). */
export function abrirLlenos(s: State): State['estratos'] {
  const e = s.estratos
  if (!(s.fuego.fundiciones || estratosLlenosYa(s)) || e.abiertos >= ESTRATOS || !hayEstratos(s)) return e
  const sep = separacion(s), s8 = CFG3.escalado.estratos_llenos_s8
  return { ...e, abiertos: ESTRATOS, s: e.s.map((x, k) => Math.max(x, s8 + (ESTRATOS - 1 - k) * sep)) }
}

/** El estrato está en su tope (s_(k−1) − separación). El primero no tiene tope: cuenta siempre como lleno (Abismo). */
export const lleno = (s: State, k: number) => k === 0 || s.estratos.s[k] >= s.estratos.s[k - 1] - separacion(s) - 1e-9
/** Lo que aporta el estrato k a la Presión: w_base × (k+1)^e × Presión × (1 + suma_w × nivel) × Abismo si está lleno × s_k. */
export const presionEstrato = (s: State, k: number) =>
  k < s.estratos.abiertos && hayEstratos(s)
    ? E.w_base_por_profundidad * (k + 1) ** efectoRed(s, 'sedimento2', 'exp_profundidad', 1) * efectoRed(s, 'presion', 'w_x', 1) * magma(s) *
      (1 + E.presion.suma_w * s.estratos.pres[k]) * (lleno(s, k) ? efectoRed(s, 'abismo', 'lleno_x', 1) : 1) *
      Math.max(0, s.estratos.s[k]) ** E.exponente_presion
    : 0
/** Presión: se suma a log10 V (§10), así que queda multiplicada por la Densidad. */
export const presion = (s: State) => s.estratos.s.reduce((p, _, k) => p + presionEstrato(s, k), 0)

// ---------- compras (§7.3), en Cristales ----------
export type MejoraEstrato = 'perm' | 'pres'
const CURVA = { perm: E.permeabilidad, pres: E.presion }
/** log10 del costo de abrir el próximo estrato (Infinity si ya están todos). */
export const costoAbrirLog10 = (s: State) => rebajado(precioLog10(E.abrir_log10[s.estratos.abiertos] ?? Infinity), bono(s, 'div.abrir'))
/** log10 del costo del nivel L → L+1 de Permeabilidad o Presión del estrato k: c0 + k + paso × L + cub × L³ / 6;
 * con `s`, lo que cuesta en esa partida (un logro los abarata). */
export function costoMejoraLog10(que: MejoraEstrato, k: number, L: number, s?: State) {
  const c = CURVA[que]
  return rebajado(precioLog10(c.c0 + c.por_profundidad * k + c.paso * L + (c.cub * L ** 3) / 6), s ? bono(s, 'div.estratos') : 0)
}
export const costoAbrir = (s: State) => cristalesDe(costoAbrirLog10(s))
export const costoMejora = (s: State, que: MejoraEstrato, k: number) => cristalesDe(costoMejoraLog10(que, k, s.estratos[que][k], s))

/** Desde la primera Fundición no se abren de a uno: los abre abrirLlenos, juntos y llenos (si no, comprando el nodo y las 8 aperturas
 * en la misma pasada, antes del tick, quedaban abiertos sin llenar para toda la vuelta). */
export const puedeAbrir = (s: State) => hayEstratos(s) && !s.fuego.fundiciones && !estratosLlenosYa(s) && s.estratos.abiertos < ESTRATOS && s.cristales.gte(costoAbrir(s))
export const puedeMejorar = (s: State, que: MejoraEstrato, k: number) =>
  hayEstratos(s) && k >= 0 && k < s.estratos.abiertos && s.cristales.gte(costoMejora(s, que, k))

/** Abre el próximo estrato y lo llena de golpe hasta su tope: s_1 = s1_inicial, s_k = s_(k−1) − separación.
 * Si no se puede, devuelve el mismo estado. */
export function abrirEstrato(s: State): State {
  if (!puedeAbrir(s)) return s
  const k = s.estratos.abiertos, n = [...s.estratos.s]
  n[k] = Math.max(n[k], k === 0 ? E.s1_inicial : n[k - 1] - separacion(s))
  return { ...s, cristales: s.cristales.sub(costoAbrir(s)), estratos: { ...s.estratos, abiertos: k + 1, s: n } }
}

/** Autocomprador de Permeabilidad o Presión (Capa 3, beta): sube el estrato más barato mientras cueste a lo sumo
 * Cristales / 10^autocompradores_umbral_log10, para dejar Cristales para la Red (como la Cascada deja Energía). */
export function mejorarEstratosSolo(s: State, que: MejoraEstrato): State {
  for (;;) {
    let k = 0
    for (let i = 1; i < s.estratos.abiertos; i++) if (costoMejoraLog10(que, i, s.estratos[que][i]) < costoMejoraLog10(que, k, s.estratos[que][k])) k = i
    if (!puedeMejorar(s, que, k) || s.cristales.log10() < costoMejoraLog10(que, k, s.estratos[que][k], s) + CFG2.autocompradores_umbral_log10) return s
    s = mejorarEstrato(s, que, k)
  }
}

/** Sube un nivel de Permeabilidad o Presión del estrato k; si no se puede, devuelve el mismo estado. */
export function mejorarEstrato(s: State, que: MejoraEstrato, k: number): State {
  if (!puedeMejorar(s, que, k)) return s
  const niveles = [...s.estratos[que]]
  niveles[k]++
  return { ...s, cristales: s.cristales.sub(costoMejora(s, que, k)), estratos: { ...s.estratos, [que]: niveles } }
}
