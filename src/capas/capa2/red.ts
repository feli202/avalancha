// SPEC_CAPA1 §6: la Red. Los nodos (posición, efectos por nivel, costo del anillo 3) se leen de config_capa2.json:
// agregar un nodo no requiere tocar código.
import Decimal from 'break_infinity.js'
import { CFG1, precioLog10 } from '../capa1/config'
import { CFG2 } from './config'
import { CFG3 } from '../capa3/config'
import { cristalesVidrioLog10, defectosCompletos, enVidrio } from './defectos'
import { fuerzaFuego } from '../capa3/optica'
import { ecoFrio } from '../capa3/bifurcaciones'
import { bono, rebajado } from '../../core/recompensas'
import type { State } from '../../core/state'

/** Un nodo: posición en el rombo y, por cada efecto, un arreglo con el valor de cada nivel (1..4). */
export type Nodo = { pos: number[]; costo_base_log10?: number; paso_log10?: number; costos_log10?: number[] } & Record<string, unknown>

export const NODOS: Record<string, Nodo> = { ...CFG2.red.nodos, ...CFG2.red['anillo3_1.2'] }
/** Los de la 1.2: grises con candado de hielo hasta que se abra la Escarcha. */
export const ANILLO3 = new Set(Object.keys(CFG2.red['anillo3_1.2']))
export const NIVEL_MAX_RED = 4
/** Un nodo abre a sus vecinos más lejos del centro al llegar a este nivel (§6.1). */
export const ABRE_RED = CFG2.red.abre_con_nivel
export const CENTRO = 'memoria'

const POR_POS = new Map(Object.entries(NODOS).map(([id, n]) => [n.pos.join(','), id]))
export const anillo = (id: string) => Math.abs(NODOS[id].pos[0]) + Math.abs(NODOS[id].pos[1])
export const nivelRed = (s: State, id: string) => s.red[id] ?? 0

/** Vecinos ortogonales que existen. */
export const vecinos = (id: string) => {
  const [x, y] = NODOS[id].pos
  return [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].map((p) => POR_POS.get(p.join(','))).filter((v): v is string => !!v)
}

/** El anillo 3 se abre con la Escarcha (hito de la 1.1). */
export const escarchaAbierta = (s: State) => s.escarcha.abierta

/** Lo que pide el nodo además del vecino (`requiere` en config: Estratos pide Ruptura nv1). Solo para abrirlo: un
 * guardado que ya lo tenía sigue subiéndolo. */
export const requisitoRed = (s: State, id: string) =>
  nivelRed(s, id) > 0 ||
  Object.entries((NODOS[id].requiere ?? {}) as Record<string, number>).every(([n, lv]) => nivelRed(s, n) >= lv)

/** Se puede comprar: Memoria siempre; el resto, con un vecino ortogonal más cercano al centro en nivel ABRE_RED. */
export const abierto = (s: State, id: string) =>
  id === CENTRO ||
  ((!ANILLO3.has(id) || escarchaAbierta(s)) && requisitoRed(s, id) &&
    vecinos(id).some((v) => anillo(v) < anillo(id) && nivelRed(s, v) >= ABRE_RED))

/** log10 del costo del nivel n → n+1 (§6.2); con `s`, lo que cuesta en esa partida (los logros abaratan nodos, niveles y anillos). */
export function costoRedLog10(id: string, n: number, s?: State) {
  const r = anillo(id)
  const div = s ? bono(s, `div.red.${id}`) + bono(s, `div.red.${id}.${n + 1}`) + bono(s, `div.anillo${r}`) : 0
  const lista = NODOS[id].costos_log10 // v1.0: costo por nivel explícito (Defectos)
  if (lista) return rebajado(precioLog10(lista[n]), div)
  return rebajado(precioLog10((NODOS[id].costo_base_log10 ?? CFG2.red.costo_anillo_log10[r]) + (NODOS[id].paso_log10 ?? CFG2.red.paso_nivel_log10[r]) * n), div)
}

// Los Cristales son enteros: un costo chico se redondea para arriba (10^0,15 = 1,41 → 2), como los Cristales del Infinito (§4).
export const cristalesDe = (l: number) => (l < 6 ? new Decimal(Math.ceil(10 ** l - 1e-9)) : Decimal.pow10(l))
export const costoRed = (id: string, n: number, s?: State) => cristalesDe(costoRedLog10(id, n, s))

export const puedeComprarRed = (s: State, id: string) =>
  id in NODOS && nivelRed(s, id) < NIVEL_MAX_RED && abierto(s, id) && s.cristales.gte(costoRed(id, nivelRed(s, id), s))

/** Compra un nivel; si no se puede, devuelve el mismo estado. */
export function comprarRed(s: State, id: string): State {
  if (!puedeComprarRed(s, id)) return s
  const n = nivelRed(s, id)
  const t = { ...s, cristales: s.cristales.sub(costoRed(id, n, s)), red: { ...s.red, [id]: n + 1 } }
  // Memoria: si la corrida está más abajo de lo que el nodo conserva, salta ahí ya (como sim_capa2.py,
  // que compra antes de armar la corrida). La corrida sigue con lo que tenía; solo sube la Densidad (la pila implosiona).
  const tope = Math.min(compresionesConservadas(t), CFG1.compresion.umbrales_log10.length)
  return tope > t.compresiones ? { ...t, compresiones: tope } : t
}

/** Autocomprador de la Red (hito 1 de Fundición): sube los nodos hasta nv4, lo más barato primero con la prioridad del bot
 * (do_shop de sim_capa2.py), mientras alcancen los Cristales. */
export function comprarRedSolo(s: State): State {
  const pr = CFG2.red.prioridad_bot
  const c = (x: State, id: string) => costoRedLog10(id, nivelRed(x, id), x) - (pr[id] ?? 0)
  for (;;) {
    const ids = Object.keys(NODOS).filter((id) => puedeComprarRed(s, id))
    if (!ids.length) return s
    s = comprarRed(s, ids.reduce((a, b) => (c(s, b) < c(s, a) ? b : a)))
  }
}

/** Una compra que cambia mucho la partida: abre a los vecinos (ABRE_RED) o Memoria salta la corrida. Comprar manteniendo
 *  apretado frena ahí y no sigue de largo. */
export const compraGrande = (antes: State, nuevo: State, id: string) =>
  nivelRed(nuevo, id) === ABRE_RED || nuevo.compresiones !== antes.compresiones

/** El valor del efecto `clave` del nodo en su nivel actual, o `def` si está en 0 (como `v()` de sim_capa2.py). */
export function efectoRed(s: State, id: string, clave: string, def = 0, n = nivelRed(s, id)): number {
  const v = NODOS[id]?.[clave]
  return n > 0 && Array.isArray(v) ? v[n - 1] : def
}

// ---------- efectos que ya usa la Arena (los de Estratos, Defectos, Relicario y Escarcha llegan con su hito) ----------
export const memoria = (s: State) => nivelRed(s, CENTRO)
/** Compresiones que conserva el Infinito (Memoria). */
export const compresionesConservadas = (s: State) => efectoRed(s, CENTRO, 'conservar_compresiones')
/** Densidad fija de la Red (Compactación); la de Compactación II depende de los anillos y se suma en `densidad`. */
export const densidadRed = (s: State) => efectoRed(s, 'compactacion', 'densidad')
/** Sedimentación: lo que la Compresión ya no reinicia (nv1 Caudal, nv2 colores, nv3 Cascada) y, con nv4, las Mutaciones
 * en el Infinito. `que` es la clave `conserva_*` del nodo en config. */
export const conserva = (s: State, que: 'caudal' | 'colores' | 'cascada' | 'mutaciones') => efectoRed(s, 'sedimentacion', `conserva_${que}`) > 0
export const cascadaExtra = (s: State) => efectoRed(s, 'cascada_plus', 'nivel_max_extra')
export const mutacionExtra = (s: State) => efectoRed(s, 'mutacion_plus', 'nivel_max_extra')
/** Eco: + p × log10(Cristales totales) a log10 V. Resonancia (Eco de fuego, Capa 3): también + p × 300 × Brasas totales^0,2;
 * Eco frío (su lado de hielo): + p × 300 × log10(Esquirlas totales). */
export const ecoLog10 = (s: State) => (enVidrio(s) ? 0 : efectoRed(s, 'eco', 'p') * (Math.max(0, s.cristalesTotales.log10()) +
  CFG3.red_fuego.eco.res_x * s.fuego.brasasTotales ** CFG3.red_fuego.eco.res_exp * fuerzaFuego(s, 'eco') + ecoFrio(s)))
/** Multiplicador de Cristales en log10 (Ruptura, Cristalografía y Cristalografía II, que crece con los Defectos completos). */
export const cristalesRedLog10 = (s: State) => Math.log10(bono(s, 'cristales_x')) + (enVidrio(s) ? 0 : // Vidrio: sin bonos de Cristales (como crys_mult del simulador), salvo los de los logros
  cristalesVidrioLog10(s) + efectoRed(s, 'ruptura', 'cristales_log10') + efectoRed(s, 'cristalografia', 'cristales_log10') +
  efectoRed(s, 'cristalografia2', 'cristales_log10_por_defecto') * defectosCompletos(s))
