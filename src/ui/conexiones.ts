// Limpieza de la Capa 3 (docs/capa3/pulido/limpieza.md): cada pantalla de la Capa 3 muestra de dónde viene lo que usa y a
// dónde va lo que da, con el número de ahora y un toque que lleva a esa pantalla (Conexiones.svelte). Solo lecturas del núcleo.
import Decimal from 'break_infinity.js'
import {
  tiposReliquia, aporteEscarcha, calorPila, tiroX, brasasAlFundir, cristalesAlInfinito, densidad, escarchaEterna, extraSector, hornoEncendido, nivelOptica,
  piezaAbierta, presion, produccion, refrigeranteX, relicarioFuego, reliquiasPorInfinito, sectorAbierto, templadoX, tieneFuego, vidrioPorSegundo, type Sector, type State,
} from '../core'
import { descargaPorSegundo } from '../capas/capa3/motorPagina'
import { txt } from '../strings'
import { formato, formatoMult } from './formato'

/** A dónde lleva el toque: una capa, una pantalla de la Cristalización y, en Estratos, directo al Horno. */
export interface Destino { capa: 'arena' | 'motor' | 'cristalizacion' | 'capa4'; pantalla?: string; horno?: boolean }
/** Una conexión: `id` (nombre y explicación en strings), su número de ahora (`valor`, a la vista: siempre con su unidad; `detalle`,
 * solo en el tooltip), el ícono (ICONOS o 'llama'), adónde lleva y si es del
 * lado frío (hielo) o caliente (fuego). */
export interface Enlace { id: string; valor?: string; detalle?: string; icono: string; ir: Destino; frio?: boolean }

const t = () => txt.fuego.conexiones
const ARENA: Destino = { capa: 'arena' }, MOTOR: Destino = { capa: 'motor' }
const HORNO: Destino = { capa: 'cristalizacion', pantalla: 'estratos', horno: true }
const x = (v: number | Decimal) => `×${formatoMult(v)}`
/** El sector del Motor que multiplica este sistema, si está abierto. */
const sector = (s: State, k: Sector): Enlace[] => (sectorAbierto(s, k) ? [{ id: 'motor', valor: x(extraSector(s, k)), icono: 'motor', ir: MOTOR }] : [])

/** Producción de la Arena con las engarzadas ÷ sin ellas (×1,00 si no hay ninguna o no hay producción). */
export function aporteReliquias(s: State) {
  const sin = produccion({ ...s, relicario: { ...s.relicario, equipadas: [] } })
  return x(sin.gt(0) ? produccion(s).div(sin) : new Decimal(1))
}

/** Lo que entra y lo que sale de cada pantalla de la Cristalización con fuego (`horno`: Estratos está mirando el Horno). */
export function conexiones(s: State, pantalla: string, horno = false): { entra: Enlace[]; sale: Enlace[] } {
  switch (pantalla) {
    case 'relicario': {
      const conRecocido = { ...s, fuego: { ...s.fuego, horno: { ...s.fuego.horno, templado: 0 } } }
      const temple = templadoX(conRecocido) - 1, recocido = templadoX(s) - 1 - temple
      return {
        entra: [
          { id: 'infinito', valor: t().reliquias(relicarioFuego(s) ? tiposReliquia(s).length : reliquiasPorInfinito(s)), icono: 'pila', ir: ARENA, frio: true },
          ...(tieneFuego(s, 'estratos') ? [{ id: 'recocido', valor: `+${formatoMult(recocido)}`, icono: 'estratos', ir: HORNO }] : []),
          ...(temple > 0 ? [{ id: 'temple', valor: `+${formatoMult(temple)}`, icono: 'temple', ir: MOTOR }] : []),
          ...sector(s, 'relicario'),
        ],
        // Lo que las engarzadas multiplican la producción de la Arena (con y sin ellas), no solo lo que multiplica a las reliquias.
        sale: [{ id: 'arena', valor: aporteReliquias(s), icono: 'pila', ir: ARENA, frio: true }],
      }
    }
    case 'estratos': {
      if (horno) return {
        entra: [{ id: 'calor', valor: txt.fuego.kelvin(s.fuego.tAct), icono: 'llama', ir: MOTOR }, ...sector(s, 'estratos')],
        sale: [
          { id: 'vidrio', valor: t().porSeg(formato(vidrioPorSegundo(s))), icono: 'estratos', ir: HORNO },
          tiposReliquia(s).length ? { id: 'recocido', valor: x(templadoX(s)), icono: 'relicario', ir: { capa: 'cristalizacion', pantalla: 'relicario' }, frio: true }
            : { id: 'recocido_planetas', valor: x(templadoX(s)), icono: 'relicario', ir: { capa: 'capa4', pantalla: 'planetas' }, frio: true }, // Capa 4: ya no quedan reliquias
          ...(nivelOptica(s, 'lupa') ? [{ id: 'lupa', icono: 'lupa', ir: MOTOR }] : []),
        ],
      }
      return {
        entra: [{ id: 'cristales', icono: 'red', ir: { capa: 'cristalizacion', pantalla: 'red' }, frio: true }, ...sector(s, 'estratos')],
        sale: [
          { id: 'presion', valor: `×${formato(Decimal.pow10(presion(s) * densidad(s)))}`, icono: 'pila', ir: ARENA, frio: true },
          ...(tieneFuego(s, 'estratos') ? [{ id: 'horno', valor: hornoEncendido(s) ? t().porSeg(formato(vidrioPorSegundo(s))) : undefined, icono: 'estratos', ir: HORNO }] : []),
        ],
      }
    }
    case 'escarcha': {
      if (!escarchaEterna(s)) return { entra: sector(s, 'escarcha'), sale: [{ id: 'produccion', icono: 'pila', ir: ARENA, frio: true }] }
      const descarga = descargaPorSegundo(s)
      return {
        entra: [{ id: 'enfriar', valor: descarga > 0 ? `${formato(descarga)} K/s` : undefined, icono: 'temple', ir: MOTOR, frio: true }, ...sector(s, 'escarcha')],
        sale: [
          { id: 'produccion', valor: `×${formato(Decimal.pow10(aporteEscarcha(s)))}`, icono: 'pila', ir: ARENA, frio: true },
          { id: 'refrigerante', valor: x(refrigeranteX(s)), icono: 'temple', ir: MOTOR, frio: true },
          ...(piezaAbierta(s, 'lente') ? [{ id: 'lente', icono: 'estratos', ir: HORNO, frio: true }] : []),
        ],
      }
    }
    case 'red':
      return {
        entra: [
          { id: 'cristales', detalle: t().cristalesInf(formato(cristalesAlInfinito(s))), icono: 'pila', ir: ARENA, frio: true },
          { id: 'fundicion', detalle: t().brasasFund(formato(brasasAlFundir(s))), icono: 'llama', ir: ARENA },
          ...sector(s, 'red'),
          ...(nivelOptica(s, 'espejo') ? [{ id: 'espejo', icono: 'estratos', ir: HORNO }] : []),
        ],
        sale: [{ id: 'arena', icono: 'pila', ir: ARENA, frio: true }],
      }
    case 'defectos': {
      const hechas = (n: number) => s.fuego.cargas.filter((c) => c >= n).length
      return {
        entra: [{ id: 'energia', detalle: t().energiaHay(formato(s.energia)), icono: 'pila', ir: ARENA, frio: true }],
        sale: [
          { id: 'brasas', valor: t().cargas(hechas(1)), icono: 'llama', ir: ARENA },
          ...(tieneFuego(s, 'estratos') && hechas(4) ? [{ id: 'optica', valor: t().niveles(hechas(4)), icono: 'estratos', ir: HORNO }] : []),
          ...(hechas(5) ? [{ id: 'ciclo', valor: t().cargas(hechas(5)), icono: 'temple', ir: MOTOR }] : []),
        ],
      }
    }
  }
  return { entra: [], sale: [] }
}

/** La Arena: el calor que suben sus avalanchas (lo que mueve el Motor), con el Tiro; también arriba del equilibrio. */
export const calorArena = (s: State) => t().avalanchas(formatoMult(calorPila(s) * tiroX(s))) // con decimales: abajo de 1 K/s, formato daba "+0"
