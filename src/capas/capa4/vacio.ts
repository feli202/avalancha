// Capa 4 (beta): el Vacío y la medición de π (docs/capa4/vacio_pi.md), igual que fuerza_vacio, paso_vacio y entrar_vacio de balance/sim_capa4.py.
// Lo que da afuera (la geometría y los Radianes) está en core/gravedad.ts. Que no se pueda romper depende de cuatro reglas, todas acá o en
// tick.ts: afuera no corre nada mientras estás adentro, los Radianes pagan solo la diferencia con tu récord, lo comprado adentro se pierde al
// salir, y cerrar el juego adentro es salir.
import { radianesGigantes } from '../../core/criticalidad'
import { estelarX, tieneElemento } from '../../core/elementos'
import { hayTiempo, picoDe, techoTiempo } from '../../core/espacio'
import { canal } from '../../core/gravedad'
import type { State } from '../../core/state'
import { expansionVacio } from '../../core/universo'
import { autoActivo } from '../capa1/compress'
import { CFG4, type MejoraAdentro, type MejoraVacio } from './config'

const V = CFG4.vacio
export const MEJORAS_ADENTRO = Object.keys(V.adentro).filter((k) => k !== 'max') as MejoraAdentro[]
export const MEJORAS_VACIO = Object.keys(V.mejoras) as MejoraVacio[]
type Vacio = State['estrella']['vacio']
const conVacio = (s: State, v: Partial<Vacio>): State => ({ ...s, estrella: { ...s.estrella, vacio: { ...s.estrella.vacio, ...v } } })

export const hayVacio = (s: State) => tieneElemento(s, 'Na')
export const enVacio = (s: State) => s.estrella.vacio.adentro

// ---------- adentro: todo en log10, menos lo gastado ----------
const suma = (a: number, b: number) => Math.max(a, b) + Math.log10(1 + 10 ** -Math.abs(a - b))
const resta = (a: number, b: number) => (a > b ? a + Math.log10(1 - 10 ** (b - a)) : -Infinity)
const L = (reloj: number) => Math.log10(1 + reloj / V.tau0_s)

/** log10 de la energía que junta la pila diminuta en 10 minutos, sin las mejoras de adentro. */
export const fuerzaVacio = (s: State) =>
  V.base * V.exponente * (1 + canal(s, 'prod')) * (1 + V.mejoras.fuerza.suma * s.estrella.vacio.mejoras.fuerza) *
  CFG4.geometrias.multiplicador[geometria(s)] ** V.geo_exp * (tieneElemento(s, 'S') ? V.azufre_x : 1) * expansionVacio(s)
/** log10 de la energía que queda para gastar. */
export const saldoVacio = ({ total, gastado }: Vacio) => resta(total, Math.log10(gastado))
export const costoAdentroLog10 = (k: MejoraAdentro, nivel: number) => V.adentro[k].c0 + V.adentro[k].paso * nivel
export const puedeAdentro = (s: State, k: MejoraAdentro) => {
  const v = s.estrella.vacio
  return v.adentro && v.niveles[k] < V.adentro.max && saldoVacio(v) >= costoAdentroLog10(k, v.niveles[k])
}
/** Lo gastado no baja el récord: cuenta toda la energía que juntaste en la visita. */
export function comprarAdentro(s: State, k: MejoraAdentro): State {
  if (!puedeAdentro(s, k)) return s
  const v = s.estrella.vacio
  return conVacio(s, { gastado: v.gastado + 10 ** costoAdentroLog10(k, v.niveles[k]), niveles: { ...v.niveles, [k]: v.niveles[k] + 1 } })
}

const AFUERA = { adentro: false, segundos: 0, reloj: 0, total: 0, pico: 0, gastado: 0, niveles: { granos: 0, seguido: 0, lugar: 0 } }
/** Cada visita se mide con papel nuevo en el Sismógrafo, y al salir también. */
const papelNuevo = (s: State): State => ({ ...s, estrella: { ...s.estrella, criticalidad: { ...s.estrella.criticalidad, papel: 0, visita: 0 } } })
export const entrarVacio = (s: State): State => (hayVacio(s) && !enVacio(s) ? papelNuevo(conVacio(s, { ...AFUERA, adentro: true })) : s)

/** dt segundos adentro: lo único que corre (tick.ts). La energía crece como (1 + reloj / tau0)^a, así que da lo mismo en pasos chicos o en uno. */
export function avanzarVacio(s: State, dt: number): State {
  const v = s.estrella.vacio, D = V.adentro
  const a = (fuerzaVacio(s) / L(600)) * (1 + D.lugar.suma * v.niveles.lugar), reloj = v.reloj + dt * (1 + D.seguido.suma * v.niveles.seguido)
  s = conVacio(s, { segundos: v.segundos + dt, reloj, total: suma(v.total, v.niveles.granos * Math.log10(D.granos.x) + resta(a * L(reloj), a * L(v.reloj))) })
  if (autoActivo(s, 'suelta') && convieneSoltar(s)) s = soltarTiempo(s)
  if (!autoActivo(s, 'vacio')) return s
  // Argón: compra solo, lo más barato primero.
  for (;;) {
    const n = s.estrella.vacio.niveles, [k] = MEJORAS_ADENTRO.filter((m) => puedeAdentro(s, m)).sort((x, y) => costoAdentroLog10(x, n[x]) - costoAdentroLog10(y, n[y]))
    if (!k) return s
    s = comprarAdentro(s, k)
  }
}

// ---------- el tiempo guardado ----------
/** log10 de la energía que cuenta para π y los Radianes: la juntada, por el pico del tiempo soltado. Aparte de `total` a propósito: así da lo
 * mismo soltar al entrar que al salir, y el pico no compra mejoras de adentro. */
export const energiaVisita = (s: State) => s.estrella.vacio.total + s.estrella.vacio.pico
export const puedeSoltar = (s: State) => enVacio(s) && hayTiempo(s) && s.estrella.espacio.guardado > 0
/** Suelta todo lo guardado: un solo pico, de un decimal como mucho. Adentro no se junta más tiempo, así que hay uno por visita. */
export function soltarTiempo(s: State): State {
  if (!puedeSoltar(s)) return s
  const e = s.estrella
  return conVacio({ ...s, estrella: { ...e, espacio: { ...e.espacio, guardado: 0 } } }, { pico: Math.min(V.ordenes_por_cifra, e.vacio.pico + picoDe(e.espacio.guardado)) })
}
/** El mejor momento, para la suelta automática: cuando el pico completa un decimal que la pila sola no mide, o con el techo lleno (esperar ya
 * no suma) si alcanza para superar tu mejor visita. */
export function convieneSoltar(s: State) {
  if (!puedeSoltar(s)) return false
  const { cifras, record } = s.estrella.vacio, g = s.estrella.espacio.guardado, ya = precisionPi(s), con = energiaVisita(s) + picoDe(g)
  return (ya < cifras + 1 && ya + picoDe(g) / V.ordenes_por_cifra >= cifras + 1) || (g >= techoTiempo(s) && con > record)
}

// ---------- la medición de π y los Radianes ----------
/** Cuántos decimales de π mide la pila, con fracción: la redondez de la geometría, el Redondeo y la energía de la visita. */
export const precisionPi = (s: State) => {
  const v = s.estrella.vacio
  return V.redondez[geometria(s)] + V.mejoras.redondeo.suma * v.mejoras.redondeo + energiaVisita(s) / V.ordenes_por_cifra
}
/** Los que quedan si salís ahora: a lo sumo uno más por visita (la geometría nueva cambia la pila). */
export const cifrasAlSalir = (s: State) => s.estrella.vacio.cifras + (enVacio(s) && precisionPi(s) >= s.estrella.vacio.cifras + 1 ? 1 : 0)
/** log10 de la energía total que hace falta en una visita para el próximo decimal. */
export const energiaProxima = (s: State) => {
  const v = s.estrella.vacio
  return (v.cifras + 1 - V.redondez[geometria(s)] - V.mejoras.redondeo.suma * v.mejoras.redondeo) * V.ordenes_por_cifra
}
const DECIMALES = '14159265358979323846264338327950'
export const PI_TEXTO = `3.${DECIMALES}`
/** La estimación que se muestra, con punto decimal: los decimales medidos y, atrás, cuánto falta para el que sigue (siempre mal hasta alcanzarlo). */
export function estimacionPi(s: State, cola = 4) {
  const p = precisionPi(s), n = Math.min(Math.floor(p), s.estrella.vacio.cifras + 1, DECIMALES.length - 1)
  const falta = Math.floor(+DECIMALES[n] * Math.min(0.99, p - n) * 10 ** (cola - 1))
  return { texto: `3.${DECIMALES.slice(0, n)}${String(falta).padStart(cola, '0')}`, bien: n }
}

const radianesDe = (e: number) => (e > 0 ? V.rad_M * 10 ** (e / V.rad_ordenes) : 0)
/** Lo que pagaría salir ahora: solo lo que supera a la mejor visita de la partida. */
export const radianesAlSalir = (s: State) => {
  const { record } = s.estrella.vacio, total = energiaVisita(s)
  return total > record ? (radianesDe(total) - radianesDe(record)) * radianesGigantes(s) * (tieneElemento(s, 'S') ? V.azufre_rad_x : 1) * (1 + estelarX(s, 'defectos')) : 0
}
export function salirVacio(s: State): State {
  if (!enVacio(s)) return s
  const v = s.estrella.vacio, gana = radianesAlSalir(s)
  // Radiación de Hawking (Abismo estelar): afuera, por los segundos que estuviste adentro
  const halo = estelarX(s, 'abismo') ? Math.min(CFG4.estelar.nodos.abismo.max_s!, v.segundos) : 0
  return papelNuevo(conVacio(s, { ...AFUERA, halo, rad: v.rad + gana, radTotal: v.radTotal + gana, record: Math.max(v.record, energiaVisita(s)), cifras: cifrasAlSalir(s) }))
}

// ---------- afuera ----------
/** Qué geometría tiene la pila (0 Cruz a 4 Radial): una por cada decimal logrado. El orden es el de GEOMETRIAS (capa1/render/grillas.ts). */
export const geometria = (s: Pick<State, 'estrella'>) => Math.min(s.estrella.vacio.cifras, CFG4.geometrias.multiplicador.length - 1)
export const costoVacio = (k: MejoraVacio, nivel: number) => V.mejoras[k].c0 * V.mejoras[k].x ** nivel
export const puedeMejorarVacio = (s: State, k: MejoraVacio) => hayVacio(s) && !enVacio(s) && s.estrella.vacio.rad >= costoVacio(k, s.estrella.vacio.mejoras[k])
export function mejorarVacio(s: State, k: MejoraVacio): State {
  if (!puedeMejorarVacio(s, k)) return s
  const v = s.estrella.vacio
  return conVacio(s, { rad: v.rad - costoVacio(k, v.mejoras[k]), mejoras: { ...v.mejoras, [k]: v.mejoras[k] + 1 } })
}
