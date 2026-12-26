import Decimal from 'break_infinity.js'
import { CFG1 } from './config'
import { CFG3 } from '../capa3/config'
import { metaAlcanzada } from '../capa2/defectos'
import { tieneHito } from '../capa3/hitos'
import { congelada, infinitoRoto } from './formulas'
import { lechoInfinito, tieneFuego } from '../capa3/fuego'
import { conserva, efectoRed, memoria } from '../capa2/red'
import { AUTOS, AUTOS_BETA, type State } from '../../core/state'
import { bono } from '../../core/recompensas'
import { autoElemento, estelarX, tieneElemento } from '../../core/elementos'
import { reiniciar } from '../../core/reinicios'

const U = CFG1.compresion.umbrales_log10
/** log10 del umbral de la Compresión `n` + 1 (Infinity si ya no quedan). Con Lecho infinito, la 17 + j pide 300 × 1,25^j. Un logro
 * los baja desde la Compresión `umbrales_desde`. */
export const umbralDe = (s: State, n: number) =>
  (U[n] ?? (lechoInfinito(s) ? U[U.length - 1] * CFG3.liberaciones.lecho_umbral_x ** (n - U.length + 1) : Infinity)) -
  (n + 1 >= CFG1.umbrales_desde ? bono(s, 'div.umbrales') : 0)
export const umbralLog10 = (s: State) => umbralDe(s, s.compresiones)
/** La próxima Compresión pide más de lo que la Energía puede tener (no quedan, o sin Romper pasa de 1e308): la meta es el Infinito. */
export const ultimaCompresion = (s: State) => umbralLog10(s) === Infinity || (!infinitoRoto(s) && umbralLog10(s) > CFG1.infinito_log10)

// Contra la Energía y no su log10 (M4): la misma regla que las compras, sin el redondeo del logaritmo.
// Con la meta del Defecto alcanzada no se comprime: se gana en el tick siguiente. Si no, con un umbral más bajo que la meta
// (siempre lo hay con Lecho infinito) la Compresión dejaba la Energía en 0 antes de mirar la meta y el Defecto no terminaba.
export const puedeComprimir = (s: State) =>
  !congelada(s) && !metaAlcanzada(s) && umbralLog10(s) < Infinity && s.energia.gte(Decimal.pow10(umbralLog10(s)))

/** SPEC 4.7: reinicia la corrida y sube la Densidad; si no se llegó al umbral, devuelve el mismo estado. */
export function comprimir(s: State): State {
  if (!puedeComprimir(s)) return s
  const { caudal, colores, cascada, ...i } = reiniciar('compresion', s) // lo que reinicia: ver reinicios.ts
  return {
    ...i,
    // Sedimentación (SPEC_CAPA1 §6.3): con su nivel, la Compresión deja el Caudal, los colores y la Cascada como estaban.
    caudal: conserva(s, 'caudal') ? s.caudal : caudal, colores: conserva(s, 'colores') ? s.colores : colores,
    cascada: conserva(s, 'cascada') ? s.cascada : cascada,
    compresiones: s.compresiones + 1,
    // La corrida hasta la Compresión 1 (umbral bajo, ~5 min) no cuenta: si no, "Corrida relámpago" saldría sola.
    mejorCorrida: s.compresiones === 0 ? s.mejorCorrida : s.mejorCorrida > 0 ? Math.min(s.mejorCorrida, s.tiempoCorrida) : s.tiempoCorrida,
    compresionesSinAmbar: s.compresionesSinAmbar + (s.colores[0] === 0 ? 1 : 0),
    automat: { ...s.automat, espera: 0 },
    ...(tieneFuego(s, 'compactacion2') && { fuego: { ...s.fuego, compresiones: s.fuego.compresiones + 1 } }), // Compresión térmica
    ...(estelarX(s, 'sedimentacion') && tieneElemento(s, 'B') && { estrella: { ...s.estrella, neb: s.estrella.neb + estelarX(s, 'sedimentacion') / 3600 } }), // Disco de acreción
  }
}

/** Los autocompradores que da la Memoria (SPEC_CAPA1 §6.3): nivel de Memoria que necesita cada uno. */
export const POR_MEMORIA: Record<string, number> = { cascada: 2, mutaciones: 3, infinito: 4 }
/** El jugador tiene el autocomprador `clave`: por sus compresiones, o todos con Memoria nv1 (SPEC_CAPA1 §6.3), desde el
 * inicio de cada Infinito; Cascada, Mutaciones e Infinito, con su nivel de Memoria. La única regla: la usan la economía
 * (autoActivo), la tienda (el interruptor "auto") y el panel de Automatización. */
export const autoDisponible = (s: State, clave: string) =>
  clave === 'escarcha' ? efectoRed(s, 'deshielo', 'auto_ruptura') > 0 && !tieneFuego(s, 'frio') : // Romper la Escarcha: con Deshielo (§9); la eterna no se rompe
  clave === 'escarcha_mejoras' ? tieneHito(s, 'escarcha_auto') && s.escarcha.abierta : // hito 3 (Deshielo de fuego ahora da Refrigerante)
  clave === 'termostato' ? tieneHito(s, 'termostato') && tieneFuego(s, 'frio') : // Termostato: su hito, con Enfriar
  clave === 'lupa' ? tieneHito(s, 'lupa_auto') && s.fuego.optica.lupa > 0 : // la Lupa sola: su hito, con la Lupa comprada
  clave === 'bifurcaciones' ? tieneHito(s, 'bifurcaciones_auto') && tieneFuego(s, 'frio') : // los lados solos según el modo: su hito, con Enfriar
  clave === 'colapso' || clave === 'orbitas' || clave === 'vacio' ? autoElemento(s, clave) : // Capa 4: el Colapso automático (Cromo), las órbitas y el Vacío (Argón)
  clave === 'suelta' || clave === 'papel' || clave === 'antiarena' || clave === 'seguimiento' ? s.estrella.espacio.niveles[clave] > 0 : // Capa 4: soltar solo el tiempo guardado, el rollo continuo del Sismógrafo la Antiarena sola y el Telescopio que apunta solo, sus mejoras
  clave === 'nebulosa' || clave === 'elementos' ? bono(s, `auto_${clave}`) > 0 : // Capa 4: los dan los logros de los metaloides y los no metales
  clave === 'fundicion' ? tieneHito(s, 'fundicion_auto') || tieneFuego(s, 'memoria') : // Fundición automática: hito 4 (o Memoria eterna, de antes)
  clave === 'red' ? tieneHito(s, 'red_auto') : // la Red hasta nv4: hito 1
  AUTOS_BETA.includes(clave) ? tieneHito(s, 'estratos_auto') : // Permeabilidad / Presión: hito 2
  clave === 'infinito' && tieneHito(s, 'red_auto') ? true : // hito 1: el Infinito automático desde el inicio de la vuelta
  clave in POR_MEMORIA ? memoria(s) >= POR_MEMORIA[clave] : memoria(s) >= 1 || s.compresiones >= ((clave === 'caudal' && bono(s, 'auto_caudal')) || CFG1.autocompradores[clave])
/** Lo tiene y está prendido: compra solo. */
export const autoActivo = (s: State, clave: string) => autoDisponible(s, clave) && s.auto[clave]

/** Bloque 10, "Encender todo" / "Apagar todo": todos los autocompradores que el jugador tiene (los de la beta, solo con `beta`). */
export const encenderTodo = (s: State, si: boolean, beta = false): State =>
  ({ ...s, auto: { ...s.auto, ...Object.fromEntries(AUTOS.filter((k) => autoDisponible(s, k) && (beta || !AUTOS_BETA.includes(k))).map((k) => [k, si])) } })
