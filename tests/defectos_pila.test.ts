// Desafíos de Defecto con "Comprimir sola al llegar a la meta" tildada: la Compresión automática nunca pasa por encima de la
// meta del Defecto (antes dejaba la Energía en 0 antes de mirarla y, con Lecho infinito, el Defecto no terminaba) y la pila crece.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  DEFECTOS, NODOS_FUEGO, anillos, comprimir, entrarDefecto, metaAlcanzada, metaLog10, puedeComprimir, tick, umbralLog10,
  type DefectoId, type State,
  CFG2,
} from '../src/core'
import { deserializar } from '../src/guardado/guardado'
import MITAD_CAPA1 from './fixtures/mitad_capa1.json?raw'

const base = deserializar(MITAD_CAPA1).estado as State
/** La partida de mitad de la Capa 1 con los Defectos anteriores a `id` hechos y sus requisitos, comprimiendo sola al umbral. */
function avanzada(id: DefectoId, x: Partial<State> = {}): State {
  const s: State = {
    ...base, ...x, red: { ...base.red, defectos: 4, defectos2: 4 }, estratos: { ...base.estratos, abiertos: 8 },
    cristalesTotales: Decimal.pow10(160), auto: { ...base.auto, compresion_auto: true },
    automat: { ...base.automat, compresion: { modo: 'umbral', segundos: 0 } },
    defectos: { ...base.defectos, completos: DEFECTOS.slice(0, DEFECTOS.indexOf(id)), actual: '' },
  }
  const e = entrarDefecto(s, id)
  expect(e.defectos.actual).toBe(id)
  return e
}
/** Con Lecho infinito y mucho fuego: siempre hay un umbral más y la Energía de un tick pasa la meta. */
const conFuego = (id: DefectoId) =>
  avanzada(id, { fuego: { ...base.fuego, fundiciones: 3, brasasTotales: 1e5, tAct: CFG2.temperatura.ignicion, tMax: CFG2.temperatura.ignicion, nodos: NODOS_FUEGO.filter((n) => !n.startsWith('defectos')) } })

describe('desafíos de Defecto con la Compresión automática', () => {
  it('con la meta alcanzada no se comprime, ni sola ni a mano', () => {
    const s = { ...conFuego('dislocacion'), compresiones: 17, energia: Decimal.pow10(metaLog10('dislocacion') + 1) }
    expect(umbralLog10(s)).toBeLessThan(metaLog10('dislocacion'))
    expect(metaAlcanzada(s)).toBe(true)
    expect(puedeComprimir(s)).toBe(false)
    expect(comprimir(s)).toBe(s)
  })

  it.each(DEFECTOS)('%s: con Lecho infinito, el tick que pasa la meta no comprime y el Defecto se gana', (id) => {
    let s = conFuego(id)
    let ticks = 0, pasoMeta = 0
    for (; ticks < 300 && s.defectos.actual; ticks++) {
      // El mismo tick sin la Compresión automática: si con él la Energía llega a la meta, el tick real no puede comprimir.
      const sinComp = tick({ ...s, auto: { ...s.auto, compresion_auto: false } }, 0.1)
      const t = tick(s, 0.1)
      if (metaAlcanzada(sinComp)) (pasoMeta++, expect(t.compresiones, 'comprimió con la meta pasada').toBe(s.compresiones))
      s = t
    }
    expect(pasoMeta).toBeGreaterThan(0)
    expect(s.defectos.completos).toContain(id)
    // Antes: 60–80 ticks comprimiendo con la meta ya pasada (Energía en 0, la pila sin crecer).
    expect(ticks).toBeLessThanOrEqual(30)
  })

  it.each(DEFECTOS)('%s: sin fuego comprime solo al llegar a cada umbral y después la pila crece', (id) => {
    let s = avanzada(id, { cristalesTotales: base.cristalesTotales })
    const meta = metaLog10(id)
    let ultimaComp = 0
    for (let i = 0; i < 3000 && s.defectos.actual; i++) { // 5 min
      const antes = s
      s = tick(s, 0.1)
      if (s.compresiones > antes.compresiones) {
        ultimaComp = i
        expect(antes.energia.add(1).log10()).toBeLessThan(meta) // nunca con la meta pasada
      }
    }
    if (!s.defectos.actual) return // ganado en los 5 min: nada más que mirar
    // La ráfaga de la entrada dura segundos; el resto del desafío la Energía y la pila crecen sin volver a 0.
    expect(ultimaComp).toBeLessThan(300)
    expect(s.energia.log10()).toBeGreaterThan(umbralLog10({ ...s, compresiones: s.compresiones - 1 }))
    expect(anillos(s.granos)).toBeGreaterThan(20)
    const t = tick(s, 60)
    expect(t.compresiones).toBe(s.compresiones)
    expect(t.granos).toBeGreaterThan(s.granos)
  })
})
