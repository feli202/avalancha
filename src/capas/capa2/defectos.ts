// SPEC_CAPA1 §8: los Defectos. Un Defecto es un Infinito con una regla rota: se entra desde su pantalla (sale de la corrida
// sin Cristales), se gana al llegar a la meta de Energía (Cristales normales + recompensa permanente + reliquia) y se puede
// abandonar cuando quieras. Las reglas son las de Arena.logV_parts, Arena.lograte, Arena.D y buy_mut de balance/sim_capa2.py.
// Este archivo solo dice qué cambia; las fórmulas (formulas.ts, shop.ts, tick.ts) lo consultan.
import { CFG1 } from '../capa1/config'
import { CFG2 } from './config'
import { CFG3 } from '../capa3/config'
import type { State } from '../../core/state'

const D = CFG2.defectos
const DC = CFG3.defectos
/** Los Defectos en el orden en que se hacen: el grupo de la 1.1 (Defectos) y el de la 1.2 (Defectos II), de a 4. */
export const DEFECTOS = ['vacancia', 'dislocacion', 'macla', 'impureza', 'fatiga', 'frontera', 'inclusion', 'vidrio'] as const
export type DefectoId = (typeof DEFECTOS)[number]
/** Los 4 de la 1.1: con ellos y el Estrato 8 lleno se abre la Escarcha. */
export const DEFECTOS_11 = DEFECTOS.slice(0, 4)

export const enDefecto = (s: State, id?: DefectoId) => (id ? s.defectos.actual === id : s.defectos.actual !== '')
export const completo = (s: State, id: string) => s.defectos.completos.includes(id)
/** Cristalografía II crece con esto. */
export const defectosCompletos = (s: State) => s.defectos.completos.length
const PD = CFG3.pulido.defectos
/** Meta de la carga n: meta_1 + k × (n − 1) × k_x (k_x solo en las cargas 4 y 5, uno por Defecto; pulido/defectos_giro.md). */
export const metaLog10 = (id: DefectoId, n = 1) => D[id].meta_log10 + (n > 1 ? DC.k[id] * (n - 1) * (PD.k_x[n]?.[id] ?? 1) : 0)

// ---------- cargas (Capa 3, fase 8, docs/capa3/defectos_cargas.md; fuego solo existe en la beta) ----------
/** Cargas por Defecto; la 1 es la de la Capa 2 (se rehace en cada vuelta salvo con Fallas: fuego.cargas = 1), las 2–5 quedan para siempre en fuego.cargas. */
export const CARGAS = DC.brasas_por_carga.length - 1
/** La carga más alta hecha (0: ninguna). */
export const cargaHecha = (s: State, id: DefectoId) => Math.max(s.fuego.cargas[DEFECTOS.indexOf(id)] ?? 0, completo(s, id) ? 1 : 0)
/** Fallas abre las cargas 2–5 de los Defectos 1–4; Fallas profundas, las de los 5–8. */
export const cargasAbiertas = (s: State, id: DefectoId) => s.fuego.nodos.includes(DEFECTOS.indexOf(id) < 4 ? 'defectos' : 'defectos2')
/** La carga del Defecto en curso (0 sin Defecto): si ya estaba completo, la siguiente a la hecha. */
export function cargaActual(s: State) {
  const id = s.defectos.actual as DefectoId
  return !id ? 0 : completo(s, id) ? cargaHecha(s, id) + 1 : 1
}
/** Carga 4, combinada (pulido/defectos_giro.md): además pone la regla de carga 1 de su pareja (1+5, 2+6, 3+7, 4+8). '' si no. */
export const pareja = (s: State): DefectoId | '' =>
  cargaActual(s) === 4 ? DEFECTOS[(DEFECTOS.indexOf(s.defectos.actual as DefectoId) + 4) % DEFECTOS.length] : ''
/** Carga 5, fundida: además una regla de calor (config: pulido.defectos.calor5). '' si no. */
export const reglaCalor = (s: State): string => (cargaActual(s) === 5 ? PD.calor5[s.defectos.actual] : '')
/** Enfriando de verdad (lo leen fuego.ts, optica.ts y bifurcaciones.ts): el modo elegido, salvo que una carga 5 lo fuerce
 * (sin Enfriar / siempre frío). Sin Escarcha eterna no hay Enfriar. */
export const enfriandoEf = (s: State) =>
  s.fuego.nodos.includes('frio') && (reglaCalor(s) === 'siempre_frio' || (s.fuego.enfriando && reglaCalor(s) !== 'sin_enfriar'))
/** La regla de `id` está puesta: dentro de su Defecto o como pareja de una carga 4. */
const regla = (s: State, id: DefectoId) => enDefecto(s, id) || pareja(s) === id
/** Fuerza de la regla de `id`: la carga en curso dentro de su Defecto; como pareja, la de carga 1. */
const n = (s: State, id: DefectoId) => (enDefecto(s, id) ? Math.max(1, cargaActual(s)) : 1)
/** Cargas 2–5 completas, de todos los Defectos (M_B ×1,002 cada una y Facetas de fuego). */
export const cargasCompletas = (s: State) => s.fuego.cargas.reduce((a, c) => a + Math.max(0, c - 1), 0)
/** La recompensa de la Capa 2 se eleva a 1 + 0,375 × (n − 1), con n la carga más alta hecha (carga 5: ^2,5). */
export const recExp = (s: State, id: DefectoId) =>
  1 + ((DC.recompensa_exp_carga5 - 1) * (Math.max(1, cargaHecha(s, id)) - 1)) / (CARGAS - 1)

/** Premio de las cargas 4 (pulido/defectos_giro.md): niveles extra de la pieza de Óptica `p`, uno por Defecto con la carga 4 hecha. */
export const opticaCargas = (s: State, p: string) => DEFECTOS.filter((d, k) => (s.fuego.cargas[k] ?? 0) >= 4 && PD.optica4[d] === p).length
/** Premio de las cargas 5: la mejora del ciclo térmico `k` (temple_x y calor_x multiplican desde 1; teq_K y refrig suman desde 0). */
export function cicloCargas(s: State, k: 'temple_x' | 'teq_K' | 'refrig' | 'calor_x') {
  const x = k.endsWith('_x')
  return DEFECTOS.reduce((a, d, i) => {
    const v = (s.fuego.cargas[i] ?? 0) >= 5 ? PD.ciclo5[d][k] : undefined
    return v === undefined ? a : x ? a * v : a + v
  }, x ? 1 : 0)
}

// ---------- reglas (solo dentro de su Defecto) ----------
/** Vacancia: Violeta se compra, pero no suma. */
export const colorSinEfecto = (s: State, i: number) => regla(s, 'vacancia') && i > D.vacancia.color_sin_efecto - n(s, 'vacancia') // carga n: los n más caros
/** Dislocación: la Cascada no funciona (su c × 0) y la Presión vale la mitad. */
export const cascadaX = (s: State) => (regla(s, 'dislocacion') ? D.dislocacion.cascada_x : 1)
export const presionX = (s: State) => (regla(s, 'inclusion') ? 0 : regla(s, 'dislocacion') ? D.dislocacion.presion_x ** n(s, 'dislocacion') : 1)
/** Macla: no hay Mutaciones y la Densidad vale ×0,85. */
export const sinMutaciones = (s: State) => regla(s, 'macla') && D.macla.sin_mutaciones
export const densidadX = (s: State) => (regla(s, 'macla') ? D.macla.densidad_x ** n(s, 'macla') : 1)
/** Impureza: derrumbes por grano con tope y colores a la mitad (su log10, Cauce incluido, × colores_x). */
export const derrumbesTope = (s: State) => (regla(s, 'impureza') ? 10 ** D.impureza.derrumbes_tope_log10 : Infinity)
export const coloresX = (s: State) => (regla(s, 'impureza') ? D.impureza.colores_x ** n(s, 'impureza') : 1)
/** Fatiga: log10 de lo que se pierde, −t/600 con t la corrida desde la última Compresión (÷10 cada 10 min). */
export const fatigaLog10 = (s: State) => (regla(s, 'fatiga') ? (n(s, 'fatiga') * s.tiempoCorrida) / D.fatiga.decada_s : 0)
/** Frontera: Densidad = 1. */
export const densidadFija = (s: State) => regla(s, 'frontera')
/** Inclusión: la Presión de los Estratos no funciona. */
export const sinPresion = (s: State) => regla(s, 'inclusion')
/** Vidrio: sin Relicario, sin Eco, sin Escarcha, los estratos quietos y sin los bonos de Cristales de la Red. */
export const enVidrio = (s: State) => regla(s, 'vidrio')

// ---------- recompensas (permanentes) ----------
/** Vacancia: el hito de color ×4 → ×6. */
export const hitoColor = (s: State) => (completo(s, 'vacancia') ? D.vacancia.recompensa_hito_mult ** recExp(s, 'vacancia') : CFG1.hito_colores.mult)
/** Dislocación: cada anillo ×1,10 → ×1,12. */
export const baseAnillo = (s: State) => (completo(s, 'dislocacion') ? D.dislocacion.recompensa_anillo_mult ** recExp(s, 'dislocacion') : CFG1.anillos.mult_por_anillo)
/** Macla: el término cuadrático del costo de los colores ×0,9. */
export const colorSX = (s: State) => (completo(s, 'macla') ? D.macla.recompensa_color_s_x ** recExp(s, 'macla') : 1)
/** Impureza: +0,1 a la c de la Cascada (si tiene al menos un nivel, como las otras sumas a c). */
export const cascadaCExtra = (s: State) => (completo(s, 'impureza') ? D.impureza.recompensa_cascada_c * recExp(s, 'impureza') : 0)
/** Frontera: Densidad +0,2. */
export const densidadExtra = (s: State) => (completo(s, 'frontera') ? D.frontera.recompensa_densidad * recExp(s, 'frontera') : 0)
/** Vidrio: Cristales ×1000 (log10). Fatiga e Inclusión ayudan a la Escarcha (escarcha.ts). */
export const cristalesVidrioLog10 = (s: State) => (completo(s, 'vidrio') ? D.vidrio.cristales_log10 * recExp(s, 'vidrio') : 0)

// ---------- entrar, abandonar, ganar ----------
/** Lo que falta para poder entrar ('' = se puede). Dentro de cada grupo se hacen en orden. */
export function falta(s: State, id: DefectoId): '' | 'hecho' | 'otro' | 'anterior' | 'red' | 'estratos' | 'cristales' {
  const rq = D.requisitos[id], i = DEFECTOS.indexOf(id)
  if (completo(s, id)) return !cargasAbiertas(s, id) || cargaHecha(s, id) >= CARGAS ? 'hecho' : enDefecto(s) ? 'otro' : '' // la carga siguiente
  if (enDefecto(s)) return 'otro'
  if (i % 4 > 0 && !completo(s, DEFECTOS[i - 1])) return 'anterior' // dentro de cada grupo, en orden
  if ((s.red[rq.red[0]] ?? 0) < Number(rq.red[1])) return 'red'
  if (s.estratos.abiertos < (rq.estratos_abiertos ?? 0)) return 'estratos'
  if (s.cristalesTotales.log10() < (rq.cristales_totales_log10 ?? -Infinity)) return 'cristales'
  return ''
}
/** Cumple los requisitos de la Red, los estratos y los Cristales totales (sin mirar el orden). */
const abierto = (s: State, id: DefectoId) => {
  const rq = D.requisitos[id]
  return (s.red[rq.red[0]] ?? 0) >= Number(rq.red[1]) && s.estratos.abiertos >= (rq.estratos_abiertos ?? 0) &&
    s.cristalesTotales.log10() >= (rq.cristales_totales_log10 ?? -Infinity)
}
/** Fallas (fuego de Defectos): la carga 1 queda hecha para siempre (fuego.cargas = 1) en los Defectos 1–4 y en los 5–8 apenas se
 * abren. El Defecto en curso la toma al salir. Corre en cada tick y al cargar (migración). */
export function cargas1(s: State): State {
  if (!s.fuego.nodos.includes('defectos')) return s
  const nuevos = DEFECTOS.filter((id, k) => id !== s.defectos.actual && (s.fuego.cargas[k] < 1 || !completo(s, id)) && (k < 4 || completo(s, id) || abierto(s, id)))
  if (!nuevos.length) return s
  return { ...s, defectos: { ...s.defectos, completos: [...new Set([...s.defectos.completos, ...nuevos])] },
    fuego: { ...s.fuego, cargas: s.fuego.cargas.map((c, k) => (nuevos.includes(DEFECTOS[k]) ? Math.max(c, 1) : c)) } }
}
export const puedeEntrar = (s: State, id: DefectoId) => s.infinitos > 0 && falta(s, id) === ''
/** Llegó a la meta del Defecto en curso. */
export const metaAlcanzada = (s: State) => enDefecto(s) && s.energia.log10() >= metaLog10(s.defectos.actual as DefectoId, cargaActual(s)) - 1e-9
/** Si fallás, volvé con ~30 veces más Cristales totales (log10 del objetivo; null si no hay sugerencia). */
export const volverCon = (s: State, id: DefectoId): number | null => s.defectos.reintento[id] ?? null
export const conReintento = (s: State, id: DefectoId) => ({
  ...s.defectos.reintento, [id]: Math.max(0, s.cristalesTotales.log10()) + D.reintento_cristales_totales_log10,
})
