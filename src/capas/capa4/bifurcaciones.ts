// Pulido de la Capa 3, fase 7: las bifurcaciones fuego o hielo (docs/capa3/pulido/bifurcaciones.md). Cinco nodos de fuego tienen
// además un lado de hielo, que se abre con el Temple (5, 40, 80, 150, 250). `fuego.hielo`: los nodos que están del lado de hielo.
// Fórmulas de sim_capa3.py (Fuego.lado_ef, dens, flujo_x, esq_log, mods). Sin imports de fuego.ts ni optica.ts (las usan ellos).
import { CFG3 } from './config'
import { enfriandoEf } from '../capa3/defectos'
import type { State } from '../../core/state'

const B = CFG3.pulido.bifurcaciones
/** En el orden de los umbrales de Temple (BIF de sim_capa3.py). */
export const BIFURCACIONES = ['compactacion', 'presion', 'eco', 'cristalografia', 'abismo'] as const
export type Bifurcacion = (typeof BIFURCACIONES)[number]
export const esBifurcacion = (id: string): id is Bifurcacion => (BIFURCACIONES as readonly string[]).includes(id)

const tiene = (s: State, id: string) => s.fuego.nodos.includes(id)
export const umbralHielo = (id: string) => CFG3.pulido.temple.umbrales[(BIFURCACIONES as readonly string[]).indexOf(id)]
/** El lado de hielo se puede elegir: el nodo tiene fuego y el Temple llegó a su umbral. */
export const hieloAbierto = (s: State, id: string) => esBifurcacion(id) && tiene(s, id) && s.fuego.temple >= umbralHielo(id)
/** El nodo está del lado de hielo (si no, del de fuego). */
export const ladoHielo = (s: State, id: string) => hieloAbierto(s, id) && s.fuego.hielo.includes(id)

/** Gratis en los primeros segundos de la vuelta (al fundir); después, ceil(0,02 × Brasas totales) Brasas. */
export const costoCambio = (s: State) => (s.fuego.vuelta < B.cambio_gratis_s ? 0 : Math.ceil(B.cambio_brasas_frac * s.fuego.brasasTotales))
export const puedeCambiarLado = (s: State, id: string) => hieloAbierto(s, id) && s.fuego.brasas >= costoCambio(s)
export function cambiarLado(s: State, id: string): State {
  if (!puedeCambiarLado(s, id)) return s
  const hielo = ladoHielo(s, id) ? s.fuego.hielo.filter((k) => k !== id) : [...s.fuego.hielo, id]
  return { ...s, fuego: { ...s.fuego, brasas: s.fuego.brasas - costoCambio(s), hielo } }
}
/** Hito de Fundición: cambian solas y gratis según el modo (fuego al calentar, hielo al enfriar). */
export function ladosSolos(s: State): State {
  const frio = enfriandoEf(s)
  const hielo = frio ? BIFURCACIONES.filter((id) => hieloAbierto(s, id)) : []
  return hielo.length === s.fuego.hielo.length && hielo.every((id) => s.fuego.hielo.includes(id)) ? s : { ...s, fuego: { ...s.fuego, hielo } }
}

// --- Los lados de hielo (sus lados de fuego leen fuerzaFuego, que vale 0 del lado de hielo salvo lo que copie el Espejo) ---
/** Densidad helada: + 0,0003 × espesor de la Escarcha (logX). */
export const densidadHelada = (s: State) => (ladoHielo(s, 'compactacion') ? B.compactacion.densidad_por_logX * s.escarcha.logX : 0)
/** Glaciar: flujo × (1 + 0,3 × fracción del tiempo enfriando en los últimos 5 min). */
export const glaciarX = (s: State) => (ladoHielo(s, 'presion') ? 1 + B.presion.glaciar_x * s.fuego.fracEnf : 1)
/** Eco frío: lo que suma al Eco (antes de × p): 300 × log10(Esquirlas totales). */
export const ecoFrio = (s: State) => (ladoHielo(s, 'eco') ? B.eco.fr_x * Math.max(0, Math.log10(Math.max(1, s.escarcha.total))) ** B.eco.fr_exp : 0)
/** Cristal templado: Temple que suma cada Infinito. */
export const templeAlInfinito = (s: State) => (ladoHielo(s, 'cristalografia') ? B.cristalografia.temple_por_infinito : 0)
/** Abismo helado: Esquirlas × 2 por estrato lleno (log10). */
export const abismoHeladoLog10 = (s: State, llenos: number) => (ladoHielo(s, 'abismo') ? llenos * Math.log10(B.abismo.lleno_x) : 0)
