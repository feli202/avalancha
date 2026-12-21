// Pulido de la Capa 2, fase 6: la Óptica (docs/capa2/pulido/optica.md), el segundo gasto del Vidrio. Cuatro piezas con
// niveles en la ficha del Horno: Lupa (concentra el calor de un sector del Motor), Prisma (colores de la pila), Espejo (copia
// el fuego de un nodo) y Lente de hielo (enfriando, la producción guarda parte del pico). Fórmulas de sim_capa2.py
// (costo_optica, optica_abierta, Fuego.calor, Fuego.Tef, Fuego.espejo, Arena.D). Sin imports de fuego.ts: la usan fuego.ts y red.ts.
import Decimal from 'break_infinity.js'
import { precioLog10 } from '../capa1/config'
import { CFG2 } from './config'
import { ladoHielo } from './bifurcaciones'
import { enfriandoEf, opticaCargas } from '../capa2/defectos'
import type { State } from '../../core/state'

export type PiezaOptica = 'lupa' | 'prisma' | 'espejo' | 'lente'
export const PIEZAS: PiezaOptica[] = ['lupa', 'prisma', 'espejo', 'lente']
const OP = CFG2.pulido.optica, T0 = CFG2.temperatura.inicial
const tiene = (s: State, id: string) => s.fuego.nodos.includes(id)

/** Nodos cuyo fuego puede copiar el Espejo: los de efecto con número (fuego.ts, red.ts, estratos.ts y escarcha.ts leen
 * `fuerzaFuego`). Los de sí o no (Lecho infinito, Desborde, la Fusión…) no se pueden copiar a media fuerza; Ruptura II queda
 * afuera porque sube el exponente de las Brasas (el simulador solo probó el Espejo en Densidad ígnea). */
export const ESPEJABLES = ['memoria', 'eco', 'cristalografia', 'compactacion', 'inercia', 'presion', 'germen', 'cristalografia2', 'capilaridad',
  'sedimento2', 'compactacion2', 'eco2', 'abismo']

/** Nivel que rinde: el comprado más uno por cada carga 4 que mejora esta pieza. */
export const nivelOptica = (s: State, p: PiezaOptica) => s.fuego.optica[p] + opticaCargas(s, p)
/** Se compran en la ficha del Horno. Lupa: Temple 5 (el primer umbral); Espejo: Fusión del Infinito; Lente: Escarcha eterna. */
export const piezaAbierta = (s: State, p: PiezaOptica) =>
  tiene(s, 'estratos') && (p !== 'lupa' || s.fuego.temple >= CFG2.pulido.temple.umbrales[0]) && (p !== 'espejo' || tiene(s, 'ruptura')) && (p !== 'lente' || tiene(s, 'frio'))

/** Costo del nivel L → L+1: log10 del Vidrio = c0 + paso × L + cub × L³ / 6 (al entero); Espejo además round(20 × 2^L) Brasas;
 * Lente además 10^round(6 + 2 L) Esquirlas. */
export function costoOptica(p: PiezaOptica, L: number) {
  const q = OP[p] as { c0: number; paso: number; cub: number; brasas0?: number; brasas_x?: number; esq0?: number; esq_paso?: number }
  return {
    vidrioLog10: precioLog10(q.c0 + q.paso * L + (q.cub * L ** 3) / 6),
    brasas: q.brasas0 ? Math.round(q.brasas0 * q.brasas_x! ** L) : 0,
    esquirlasLog10: q.esq0 !== undefined ? precioLog10(q.esq0 + q.esq_paso! * L) : null,
  }
}
export const costoPieza = (s: State, p: PiezaOptica) => costoOptica(p, s.fuego.optica[p]) // el precio, por los niveles comprados
export function puedeComprarPieza(s: State, p: PiezaOptica) {
  const c = costoPieza(s, p)
  return piezaAbierta(s, p) && s.fuego.vidrio.gte(Decimal.pow10(c.vidrioLog10)) && s.fuego.brasas >= c.brasas &&
    (c.esquirlasLog10 === null || s.escarcha.esquirlas >= 10 ** c.esquirlasLog10)
}
export function comprarPieza(s: State, p: PiezaOptica): State {
  if (!puedeComprarPieza(s, p)) return s
  const c = costoPieza(s, p)
  return {
    ...s,
    ...(c.esquirlasLog10 !== null && { escarcha: { ...s.escarcha, esquirlas: s.escarcha.esquirlas - 10 ** c.esquirlasLog10 } }),
    fuego: { ...s.fuego, vidrio: s.fuego.vidrio.sub(Decimal.pow10(c.vidrioLog10)), brasas: s.fuego.brasas - c.brasas, optica: { ...s.fuego.optica, [p]: s.fuego.optica[p] + 1 } },
  }
}
/** Alcanza para alguna pieza (Qué te frena). */
export const algunaPieza = (s: State) => PIEZAS.find((p) => puedeComprarPieza(s, p))

// --- Lupa ---
/** Lo que la Lupa hace con el calor de un sector: el suyo × (1 + 0,3 × √nivel), los otros × 0,9 (sin Lupa, ×1). */
export function lupaX(s: State, k: string) {
  const n = nivelOptica(s, 'lupa')
  return !n ? 1 : k === s.fuego.lupa ? 1 + OP.lupa.x * Math.sqrt(n) : 1 - OP.lupa.otros
}
export const ponerLupa = (s: State, k: string): State => (k === s.fuego.lupa ? s : { ...s, fuego: { ...s.fuego, lupa: k } })

// --- Prisma ---
/** Colores y cauce × (1 + 0,01 × nivel × (1 + (T − 300) / 1000)), con la T que rinde (la Lente incluida). */
export const prismaX = (s: State) => 1 + OP.prisma.x * nivelOptica(s, 'prisma') * (1 + Math.max(0, (tEfectiva(s) - T0) / 1000))

// --- Espejo ---
/** Fuerza con que el Espejo copia: 0,5 + 0,1 × (nivel − 1); 0 sin Espejo. */
export const fuerzaEspejo = (s: State) => (nivelOptica(s, 'espejo') ? OP.espejo.base + OP.espejo.fuerza_paso * (nivelOptica(s, 'espejo') - 1) : 0)
/** Cuántas veces cuenta el fuego de un nodo: 0 sin fuego, 1 con fuego (0 del lado de hielo de una bifurcación), + fuerza si el
 * Espejo lo copia (también del lado de hielo, como Fuego.dens de sim_capa2.py). */
export const fuerzaFuego = (s: State, id: string) => (!tiene(s, id) ? 0 : (ladoHielo(s, id) ? 0 : 1) + (s.fuego.espejo === id ? fuerzaEspejo(s) : 0))
export const puedeApuntar = (s: State, id: string) => nivelOptica(s, 'espejo') > 0 && ESPEJABLES.includes(id) && tiene(s, id)
export const apuntarEspejo = (s: State, id: string): State =>
  puedeApuntar(s, id) && s.fuego.espejo !== id ? { ...s, fuego: { ...s.fuego, espejo: id } } : s

// --- Lente de hielo ---
/** La Temperatura que rinde (reparto, Horno, Magma, producción): la actual; enfriando, la Lente guarda 1 − 0,8^nivel de lo que
 * bajó desde el pico del ciclo. El ciclo, el Termostato y la Escarcha usan la actual de verdad. */
export function tEfectiva(s: State) {
  const f = s.fuego, n = nivelOptica(s, 'lente')
  return enfriandoEf(s) && n ? f.tAct + (1 - OP.lente.q ** n) * Math.max(0, f.pico - f.tAct) : f.tAct
}
