// Lector de lo compartido por todas las capas: la Automatización (se conserva en todos los reinicios menos la entrada a la Capa 4).
import { CFG1, estadoInicial, limitarTermostato, type State } from '../../core'
import { pos } from './comun'

/** Bloque 10: la configuración de los autocompradores, con modos que existen e intervalos y esperas posibles. */
export function leerAutomat(x: State['automat']): State['automat'] {
  const base = estadoInicial().automat
  const min = CFG1.automatizacion.intervalo_s
  const de = <T,>(v: T, ok: readonly T[], d: T) => (ok.includes(v) ? v : d)
  return {
    intervalo: Object.fromEntries(Object.keys(base.intervalo).map((k) => [k, Math.max(min, Math.floor(x.intervalo[k]))])),
    cantidad: Object.fromEntries(Object.keys(base.cantidad).map((k) => [k, de(x.cantidad[k], [0, 1, 10], 0)])) as State['automat']['cantidad'],
    compresion: { modo: de(x.compresion.modo, ['umbral', 'esperar'], 'umbral'), segundos: pos(x.compresion.segundos) },
    // v1.0: 'optimo' ya no está en la interfaz; el que lo tenía pasa a "Apenas llegás" (con ×10 en la 1.1 casi no habría Infinitos).
    infinito: { modo: de(x.infinito.modo, ['llegar', 'multiplicar', 'cristales'], 'llegar'), log10: pos(x.infinito.log10), mult: pos(x.infinito.mult) },
    fundicion: { modo: de(x.fundicion.modo, ['llegar', 'multiplicar'], 'llegar'), x: Math.max(1, x.fundicion.x) }, // fase 9: completar() la pone
    colapso: { modo: de(x.colapso.modo, ['llegar', 'multiplicar'], 'llegar'), x: Math.max(1, x.colapso.x) },
    termostato: limitarTermostato(x.termostato.alto, x.termostato.bajo), // pulido fase 5: completar() pone los de config
    segundos: Math.floor(pos(x.segundos)),
    espera: pos(x.espera),
  }
}
