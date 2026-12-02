// Pulido de la Capa 2, auditoría (fase 10): una partida beta guardada en cada etapa del pulido, y la de la beta 2.1 publicada (antes
// del pulido), se carga con el código de hoy en un solo paso: nadie pierde Brasas, Vidrio ni Esquirlas, la Temperatura de antes
// queda como máxima, lo que se sacó se devuelve una sola vez y se puede seguir jugando y guardando.
import { describe, expect, it } from 'vitest'
import Decimal from 'break_infinity.js'
import { brasasEsquirlaFuego, campoInvalido, estadoInicial, tick, tVieja } from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'

const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const i0 = estadoInicial()
const hoy = (): Partida => ({
  beta: MARCA, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {},
  estado: {
    ...tick(estadoInicial(), 30),
    escarcha: { ...i0.escarcha, abierta: true, logX: 500, esquirlas: 12345, total: 20000 },
    fuego: { ...i0.fuego, brasas: 40, brasasTotales: 900, fundiciones: 30, nodos: ['memoria', 'estratos', 'frio', 'compactacion'], vidrio: new Decimal('1e12'),
      tAct: 1500, tMax: 2500, temple: 12, ciclos: 3, refrigerante: 2, optica: { lupa: 1, prisma: 0, espejo: 0, lente: 0 }, hielo: ['compactacion'] },
  },
})

// Lo que agregó cada etapa al guardado, de la más nueva a la más vieja (borrarlo es tener una partida de la etapa anterior).
const NUEVO: [string, (d: any) => void][] = [
  ['limpieza', (d) => { delete d.estado.escarcha.pulido; d.estado.fuego.compras.esquirla_fuego = 3 }], // antes: la Esquirla de fuego existía
  ['bifurcaciones', (d) => { delete d.estado.fuego.hielo; delete d.estado.fuego.fracEnf; delete d.estado.escarcha.total; delete d.estado.auto.bifurcaciones }],
  ['optica', (d) => { for (const k of ['optica', 'lupa', 'espejo']) delete d.estado.fuego[k]; delete d.estado.auto.lupa }],
  ['temple', (d) => { for (const k of ['enfriando', 'pico', 'valle', 'alto', 'ciclos', 'refrigerante']) delete d.estado.fuego[k]; delete d.estado.automat.termostato; delete d.estado.auto.termostato }],
  ['calor', (d) => { for (const k of ['tAct', 'tMax', 'temple']) delete d.estado.fuego[k] }],
  ['hitos', (d) => { delete d.estado.auto.red }], // = la beta 2.1 publicada
]

describe('partidas beta de cada etapa del pulido', () => {
  NUEVO.forEach(([, ], k) => {
    const de = k === NUEVO.length - 1 ? '2.1 publicada' : NUEVO[k + 1][0]
    it(`de ${de}`, () => {
      const d = JSON.parse(serializar(hoy()))
      for (const [, quitar] of NUEVO.slice(0, k + 1)) quitar(d)
      const p = deserializar(JSON.stringify(d))
      const f = p.estado.fuego, h = hoy().estado
      expect(p.beta).toEqual(MARCA)
      // nada se pierde; la Esquirla de fuego (de antes de la limpieza) devuelve sus Brasas
      expect(f.brasas).toBe(h.fuego.brasas + brasasEsquirlaFuego(3))
      expect([f.brasasTotales, f.fundiciones, f.nodos]).toEqual([h.fuego.brasasTotales, h.fuego.fundiciones, h.fuego.nodos])
      expect(f.vidrio.eq(h.fuego.vidrio)).toBe(true)
      expect(p.estado.escarcha.esquirlas).toBe(h.escarcha.esquirlas)
      expect(p.estado.escarcha.total).toBeGreaterThanOrEqual(p.estado.escarcha.esquirlas)
      // la Temperatura: la de antes del pulido pasa a máxima; desde el pulido se conserva
      if (k >= 4) expect(f.tMax).toBe(Math.max(300, tVieja({ ...i0, fuego: { ...i0.fuego, brasasTotales: 900 } }, 3)))
      else expect(f.tMax).toBe(h.fuego.tMax)
      if (k >= 3) expect([f.temple, f.ciclos, f.refrigerante, f.enfriando]).toEqual([k >= 4 ? 0 : h.fuego.temple, 0, 0, false])
      if (k >= 2) expect([f.optica, f.lupa, f.espejo]).toEqual([i0.fuego.optica, 'pila', ''])
      if (k >= 1) expect(f.hielo).toEqual([])
      expect(p.estado.auto.red).toBe(k >= NUEVO.length - 1 ? false : p.estado.auto.red) // interruptores nuevos: apagados
      // cargar dos veces da lo mismo (la devolución es una sola vez), se juega y se vuelve a guardar igual
      const otra = serializar(p)
      expect(deserializar(otra).estado.fuego.brasas).toBe(f.brasas)
      const s = tick(p.estado, 1)
      expect(campoInvalido(s)).toBe('')
      const t = serializar({ ...p, estado: s })
      expect(serializar(deserializar(t))).toBe(t)
    })
  })
  it('sin la marca de beta, el pulido no aparece: una partida pública con fuego (editada) juega sin él', () => {
    const d = JSON.parse(serializar({ ...hoy(), beta: undefined }))
    delete d.beta
    d.estado.fuego.fundiciones = 0 // una de la 2.1 que nunca fundió
    const p = deserializar(JSON.stringify(d))
    expect(p.beta).toBeUndefined()
    expect(p.estado.fuego).toEqual(i0.fuego)
  })
})
