// galaxy.click: Segundo embudo y Resonancia (docs/capa0/economia.md). Una compra cada una, se conservan siempre.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG, colorResonando, comprar, comprimir, disponibles, energiaPorGrano, estadoInicial, infinito, INFINITO, mandalasTocados, type State,
} from '../src/core'
import { deserializar, serializar } from '../src/guardado/guardado'
import { CENTRO, LADO, Pila } from '../src/render/pila'

const E = (log: number) => Decimal.pow10(log)
const base = (o: Partial<State> = {}): State => ({ ...estadoInicial(), energia: E(20), compresiones: 1, ...o })

describe('Segundo embudo', () => {
  it('aparece con la Compresión 1, cuesta 1e5 y se compra una vez', () => {
    expect(disponibles({ ...base(), compresiones: 0 })).not.toContain('embudo')
    expect(disponibles(base())).toContain('embudo')
    const s = comprar(base(), 'embudo')
    expect(s.embudo).toBe(1)
    expect(s.energia.toNumber()).toBeCloseTo(1e20 - 10 ** CFG.embudo.costo_log10, -10)
    expect(disponibles(s)).not.toContain('embudo')
    expect(comprar(s, 'embudo')).toBe(s)
  })
  it('los derrumbes valen ×1,25 solo con los mandalas tocándose', () => {
    const g = CFG.embudo.granos_toque
    const sin = base({ granos: g, colores: [1, 0, 0, 0] }), con = { ...sin, embudo: 1 }
    expect(mandalasTocados({ ...con, granos: g - 1 })).toBe(false)
    expect(energiaPorGrano({ ...con, granos: g - 1 }).div(energiaPorGrano({ ...sin, granos: g - 1 })).toNumber()).toBeCloseTo(1)
    expect(mandalasTocados(con)).toBe(true)
    expect(energiaPorGrano(con).div(energiaPorGrano(sin)).toNumber()).toBeCloseTo(CFG.embudo.mult)
  })
})

describe('Resonancia', () => {
  const { cada_s, dura_s, mult } = CFG.resonancia
  const s = base({ resonancia: 1, colores: [3, 2, 0, 1], granos: 1000 })
  it('cada cada_s, durante dura_s, resuena un color comprado por turno', () => {
    expect(colorResonando({ ...s, tiempoCorrida: cada_s - 0.1 })).toBe(-1)
    expect([1, 2, 3, 4].map((k) => colorResonando({ ...s, tiempoCorrida: k * cada_s + 0.5 }))).toEqual([0, 1, 3, 0]) // Jade en 0: no
    expect(colorResonando({ ...s, tiempoCorrida: cada_s + dura_s })).toBe(-1)
    expect(colorResonando({ ...s, resonancia: 0, tiempoCorrida: cada_s })).toBe(-1)
    expect(colorResonando({ ...s, colores: [0, 0, 0, 0], tiempoCorrida: cada_s })).toBe(-1)
  })
  it('multiplica la Energía por el mult del color, fuera de la Densidad', () => {
    const quieto = { ...s, tiempoCorrida: cada_s + dura_s + 1, compresiones: 10 }
    const violeta = { ...quieto, tiempoCorrida: 3 * cada_s + 0.5 }
    expect(energiaPorGrano(violeta).div(energiaPorGrano(quieto)).toNumber()).toBeCloseTo(mult[3])
  })
})

describe('se conservan siempre', () => {
  const s = base({ embudo: 1, resonancia: 1, energia: E(30), maxEnergia: E(30) })
  it('al comprimir', () => expect(comprimir(s)).toMatchObject({ embudo: 1, resonancia: 1 }))
  it('al hacer Infinito', () => expect(infinito({ ...s, energia: INFINITO, maxEnergia: INFINITO })).toMatchObject({ embudo: 1, resonancia: 1 }))
})

describe('guardado', () => {
  const partida = (estado: State) => ({ estado, guardadoEn: 1, vistos: {}, record: 0, logros: {} })
  it('una partida de antes (sin los campos) carga con los dos en 0', () => {
    const plano = JSON.parse(serializar(partida(base())))
    delete plano.estado.embudo
    delete plano.estado.resonancia
    expect(deserializar(JSON.stringify(plano)).estado).toMatchObject({ embudo: 0, resonancia: 0 })
  })
  it('se guardan y un valor editado a mano queda en 0 o 1', () => {
    expect(deserializar(serializar(partida(base({ embudo: 1, resonancia: 1 })))).estado).toMatchObject({ embudo: 1, resonancia: 1 })
    const plano = JSON.parse(serializar(partida(base())))
    plano.estado.embudo = 7
    plano.estado.resonancia = -3
    expect(deserializar(JSON.stringify(plano)).estado).toMatchObject({ embudo: 1, resonancia: 0 })
  })
})

describe('pila de pantalla con dos embudos', () => {
  it('no pierde granos y los dos mandalas salen espejados', () => {
    const p = new Pila(), d = 37
    for (let k = 0; k < 4000; k++) {
      p.soltar(1, CENTRO + (k % 2 ? d : -d))
      p.estabilizar()
    }
    expect(p.h.reduce((a, v) => a + v, 0) + p.perdidos).toBe(4000)
    const c = LADO >> 1
    for (let y = 0; y < LADO; y += 7) for (let x = 1; x < c; x += 5) expect(p.h[y * LADO + c - x]).toBe(p.h[y * LADO + c + x])
    // 2.000 granos cada uno: radio ~17 celdas < 37, todavía no se tocan (el centro, entre los dos, sin granos).
    expect(p.h[CENTRO]).toBe(0)
    expect([-1, 0, 1].reduce((a, k) => a + p.h[CENTRO - d + k] + p.h[CENTRO - d + k * LADO], 0)).toBeGreaterThan(0)
  })
})
