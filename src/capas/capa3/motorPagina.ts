// Pulido de la Capa 3: el Motor como página de la capa (docs/capa3/pulido/motor.md). Dos lecturas del estado para la
// interfaz, puras: el Flujo (de dónde sale y a dónde va cada moneda, con los mismos números por segundo que usa el tick)
// y "Qué te frena" (avisos cortos con reglas de config_capa3.json → pulido.frenos).
import type Decimal from 'break_infinity.js'
import { CFG3 } from './config'
import { escarchaEterna, esquirlasPorSegundo } from '../capa2/escarcha'
import {
  NODOS_FUEGO, SECTORES, brasasAlFundir, calorPila, enfriando, hornoEncendido, nivelesRefrigerante, puedeComprarFuego, puedeComprarRefrigerante,
  puedeEnfriar, puedeFundir, refrigeranteX, repartoActivo, sectorAbierto, tEquilibrio, templeCiclo, ecoTempleX, tieneFuego, tiroX, vidrioPorSegundo,
} from './fuego'
import { cristalesAlInfinito, cristalesPorSegundo, hitoCristales } from '../capa2/infinito'
import { horizonteX } from '../../core/gravedad'
import { autoActivo } from '../capa1/compress'
import { PIEZAS, algunaPieza, fuerzaFuego, nivelOptica, piezaAbierta } from './optica'
import { BIFURCACIONES, hieloAbierto, templeAlInfinito } from './bifurcaciones'
import type { State } from '../../core/state'

const TP = CFG3.temperatura, PT = CFG3.pulido.temperatura

/** Una fuente o un gasto de una moneda. `porSegundo`: ritmo continuo (el mismo del tick); `vez`: lo que da cada vez (al
 * fundir, por ciclo, por Infinito), sin ritmo. Sin ninguno de los dos: solo el nombre (un gasto que elegís vos). */
export interface Via { id: string; porSegundo?: number | Decimal; vez?: number | Decimal }
export interface Moneda { id: 'calor' | 'vidrio' | 'esquirlas' | 'brasas' | 'temple' | 'cristales'; fuentes: Via[]; gastos: Via[] }

/** K/s que suma el calor de la pila ahora (calentando): Calor/s × Tiro × (T_eq − T) / (T_eq − 300), la derivada de `calentar`. */
export function calorPorSegundo(s: State) {
  const teq = tEquilibrio(s), t = s.fuego.tAct
  return enfriando(s) || teq <= t ? 0 : (calorPila(s) * tiroX(s) * (teq - t)) / (teq - TP.inicial)
}
/** K/s que se descargan en la Escarcha eterna (enfriando): enfriar_k × Refrigerante × (T − 300), la derivada de `temperar`. */
export const descargaPorSegundo = (s: State) => (enfriando(s) ? PT.enfriar_k * refrigeranteX(s) * (s.fuego.tAct - TP.inicial) : 0)

/** El mapa de las monedas (pulido/mapa.md) hecho datos: solo las monedas y las vías cuyo sistema ya existe en la partida. */
export function flujo(s: State): Moneda[] {
  const f = s.fuego, teq = tEquilibrio(s)
  const m: Moneda[] = [{
    id: 'calor',
    fuentes: [{ id: 'pila', porSegundo: calorPorSegundo(s) }],
    gastos: [...(puedeEnfriar(s) ? [{ id: 'escarcha', porSegundo: descargaPorSegundo(s) }] : []), { id: 'horno' }, { id: 'motor' }, ...(nivelOptica(s, 'lupa') ? [{ id: 'lupa' }] : [])],
  }]
  if (tieneFuego(s, 'estratos')) m.push({
    id: 'vidrio',
    fuentes: [{ id: 'horno', porSegundo: hornoEncendido(s) ? vidrioPorSegundo(s) : 0 }, ...(fuerzaFuego(s, 'cristalografia') ? [{ id: 'cristalografia' }] : [])],
    gastos: [{ id: 'mejoras_horno' }, ...(PIEZAS.some((p) => piezaAbierta(s, p)) ? [{ id: 'optica' }] : [])],
  })
  if (escarchaEterna(s)) m.push({
    id: 'esquirlas',
    fuentes: [{ id: 'escarcha', porSegundo: esquirlasPorSegundo(s) }],
    gastos: [{ id: 'refrigerante' }, { id: 'mejoras_escarcha' }, ...(piezaAbierta(s, 'lente') ? [{ id: 'lente' }] : [])],
  })
  if (puedeEnfriar(s)) m.push({
    id: 'temple',
    fuentes: [{ id: 'ciclo', vez: templeCiclo(Math.max(f.pico, f.tAct), PT.bajo * teq, ecoTempleX(s)) }, ...(templeAlInfinito(s) ? [{ id: 'templado', vez: templeAlInfinito(s) }] : [])],
    gastos: [{ id: 'brasas' }, { id: 'reliquias' }],
  })
  m.push({ id: 'brasas', fuentes: [{ id: 'fundicion', vez: brasasAlFundir(s) }], gastos: [{ id: 'nodos' }, { id: 'geoda' }, ...(piezaAbierta(s, 'espejo') ? [{ id: 'espejo' }] : []),
    ...(BIFURCACIONES.some((id) => hieloAbierto(s, id)) ? [{ id: 'bifurcaciones' }] : [])] })
  m.push({
    id: 'cristales',
    fuentes: [{ id: 'infinito', vez: cristalesAlInfinito(s) }, ...(hitoCristales(s) || horizonteX(s) ? [{ id: horizonteX(s) ? 'horizonte' : 'hito', porSegundo: cristalesPorSegundo(s) }] : [])],
    gastos: [{ id: 'red' }, ...(s.estratos.abiertos > 0 ? [{ id: 'estratos' }] : [])],
  })
  return m
}

// --- Qué te frena ---
type ReglaFreno = (typeof CFG3.pulido.frenos.reglas)[number]
export interface Freno { id: string; x?: number }
const FR = CFG3.pulido.frenos
const NO = undefined

/** Cada regla: devuelve el aviso (con su número, si lleva) o nada. Las claves son los `id` de pulido.frenos.reglas. */
const REGLAS: Record<string, (s: State, r: ReglaFreno) => Freno | undefined> = {
  // La próxima Fundición multiplica las Brasas totales por x o más.
  fundir_da: (s, r) => {
    const b = s.fuego.brasasTotales, x = b > 0 ? (b + brasasAlFundir(s)) / b : 0
    return puedeFundir(s) && x >= (r.x ?? Infinity) ? { id: r.id, x } : NO
  },
  // Arriba de todo y calentando a mano: enfriar cierra un ciclo (x = el Temple que daría).
  cerrar_ciclo: (s, r) => {
    const teq = tEquilibrio(s)
    return puedeEnfriar(s) && !enfriando(s) && !autoActivo(s, 'termostato') && s.fuego.tAct >= (r.alto ?? 1) * teq
      ? { id: r.id, x: templeCiclo(s.fuego.pico, PT.bajo * teq, ecoTempleX(s)) } : NO
  },
  // Enfriando con el ciclo ya cerrado: seguir enfriando no da más Temple.
  recalentar: (s, r) => (enfriando(s) && !autoActivo(s, 'termostato') && !s.fuego.alto && s.fuego.tAct < PT.bajo * tEquilibrio(s) ? { id: r.id } : NO),
  // El Horno encendido con la Temperatura actual baja: funde poco Vidrio.
  horno_frio: (s, r) => (hornoEncendido(s) && s.fuego.tAct < (r.bajo ?? 0) * tEquilibrio(s) ? { id: r.id } : NO),
  // La Escarcha eterna abierta en el Motor sin parte del calor.
  escarcha_sin_calor: (s, r) =>
    sectorAbierto(s, 'escarcha') && repartoActivo(s)[SECTORES.indexOf('escarcha')] < (r.bajo ?? 0) ? { id: r.id } : NO,
  // El Espejo comprado y sin nodo: no copia nada.
  espejo_suelto: (s, r) => (nivelOptica(s, 'espejo') > 0 && !s.fuego.espejo ? { id: r.id } : NO),
  // La Lupa sobre un sector sin parte del calor (y sin moverse sola): concentra nada.
  lupa_sin_calor: (s, r) => nivelOptica(s, 'lupa') > 0 && !autoActivo(s, 'lupa') &&
    (repartoActivo(s)[SECTORES.indexOf(s.fuego.lupa as (typeof SECTORES)[number])] ?? 0) < (r.bajo ?? 0) ? { id: r.id } : NO,
  // Alcanza para una pieza de la Óptica.
  optica: (s, r) => (algunaPieza(s) ? { id: r.id } : NO),
  // Brasas para un nodo de fuego que ya está en nv4.
  nodo_fuego: (s, r) => (NODOS_FUEGO.some((id) => puedeComprarFuego(s, id)) ? { id: r.id } : NO),
  // Esquirlas para un nivel de Refrigerante (x = el nivel que tendrías).
  refrigerante: (s, r) => (puedeComprarRefrigerante(s) ? { id: r.id, x: nivelesRefrigerante(s) + 1 } : NO),
}

/** Los avisos que corresponden ahora, en el orden de la config, como mucho `max` (2). Sin Fundiciones, ninguno. */
export const frenos = (s: State): Freno[] =>
  s.fuego.fundiciones > 0 ? FR.reglas.map((r) => REGLAS[r.id]?.(s, r)).filter((f): f is Freno => !!f).slice(0, FR.max) : []
