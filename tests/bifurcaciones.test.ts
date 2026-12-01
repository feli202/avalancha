// Pulido de la Capa 2, fase 7 (pulido/bifurcaciones.md): los lados de hielo contra sim_capa2.py (ref_capa2.py →
// fixtures/capa2_bifurcaciones.json), el cambio de lado (gratis al fundir, con Brasas a mitad de vuelta), los lados solos del
// hito, Cristal templado, los nodos fusionados y el guardado.
import { describe, expect, it } from 'vitest'
import {
  BIFURCACIONES, CFG2, HITOS, INFINITO, cambiarLado, costoCambio, densidadFuego, ecoLog10, efectoRed, esquirlasPorSegundo, estadoInicial,
  estratosLlenos, flujo, flujoFuego, fuerzaFuego, fundir, hieloAbierto, infinito, ladoHielo, magma, temperar, tick, umbralHielo, type State,
} from '../src/core'
import Decimal from 'break_infinity.js'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'
import REF from './fixtures/capa2_bifurcaciones.json'

const i0 = estadoInicial()
const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const conFuego = (s: State, f: Partial<State['fuego']>): State => ({ ...s, fuego: { ...s.fuego, fundiciones: 1, ...f } })
const hielo = (lado: string, id: string) => (lado === 'h' ? [id] : [])
const partida = (estado: State): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, beta: MARCA })

describe('contra sim_capa2.py', () => {
  it.each(REF.densidad)('Compactación ($lado, Temple $temple, logX $logX)', (c) => {
    const s = conFuego({ ...i0, escarcha: { ...i0.escarcha, logX: c.logX } }, { nodos: ['compactacion'], temple: c.temple, tMax: c.Tmax, hielo: hielo(c.lado, 'compactacion') })
    expect(densidadFuego(s)).toBeCloseTo(c.densidad, 12)
  })
  it.each(REF.flujo)('Presión: Glaciar o Magma ($lado, enfriando $fracEnf)', (c) => {
    const s = conFuego(i0, { brasasTotales: 600, nodos: ['presion'], temple: 50, hielo: hielo(c.lado, 'presion'), fracEnf: c.fracEnf, tAct: c.Ta, tMax: c.Ta, pico: c.Ta })
    expect(flujoFuego(s)).toBeCloseTo(c.flujo_x, 12)
  })
  it('Magma solo del lado de fuego (el sim: w_x con fuego / con hielo, a la misma T)', () => {
    const s = (h: string[]) => conFuego(i0, { nodos: ['presion'], temple: 50, hielo: h, tAct: 2000 })
    expect(magma(s([]))).toBeCloseTo(REF.flujo[0].w_x / REF.flujo[1].w_x, 12)
    expect(magma(s(['presion']))).toBe(1)
  })
  it.each(REF.eco)('Eco: Resonancia o Eco frío ($lado)', (c) => {
    const s = conFuego({ ...i0, red: { ...i0.red, eco: c.eco }, escarcha: { ...i0.escarcha, total: 10 ** c.esq_tot_log10 } },
      { brasasTotales: c.Btot, nodos: ['eco'], temple: 100, hielo: hielo(c.lado, 'eco') })
    expect(ecoLog10(s)).toBeCloseTo(c.extra, 8) // sin Cristales totales: todo el Eco es lo que suma el fuego o el hielo
  })
  it.each(REF.esquirlas)('Esquirlas/s con Abismo ($lado, $llenos llenos)', (c) => {
    const s = conFuego({ ...i0, escarcha: { ...i0.escarcha, abierta: true, logX: c.logX }, estratos: { ...i0.estratos, abiertos: 8, s: c.s } },
      { nodos: ['estratos', 'frio', 'abismo'], temple: 300, hielo: hielo(c.lado, 'abismo') })
    expect(estratosLlenos(s)).toBe(c.llenos)
    expect(Math.log10(esquirlasPorSegundo(s))).toBeCloseTo(c.esq_log, 10)
  })
  it.each(REF.eco_temple)('Eco del temple (Eco II de fuego: $eco2): el ciclo da × 1,1 de Temple', (c) => {
    const s = conFuego({ ...i0, granos: 1e15 }, { brasasTotales: c.Btot, nodos: c.eco2 ? ['frio', 'eco2'] : ['frio'], enfriando: true, pico: c.pico, tMax: c.pico, tAct: c.Ta0, alto: true })
    const t = temperar(s, c.dt)
    expect(t.tAct).toBeCloseTo(c.Ta, 9)
    expect(t.temple).toBeCloseTo(c.temple, 12)
  })
})

describe('elegir el lado', () => {
  const base = conFuego(i0, { nodos: [...BIFURCACIONES], brasas: 100, brasasTotales: 1000, temple: 0, vuelta: 0 })
  it('el hielo de cada una se abre con su umbral de Temple (5, 40, 80, 150, 250)', () => {
    expect(BIFURCACIONES.map(umbralHielo)).toEqual(CFG2.pulido.temple.umbrales)
    for (const id of BIFURCACIONES) {
      const u = umbralHielo(id)
      expect([hieloAbierto({ ...base, fuego: { ...base.fuego, temple: u - 0.01 } }, id), hieloAbierto({ ...base, fuego: { ...base.fuego, temple: u } }, id)]).toEqual([false, true])
      expect(cambiarLado({ ...base, fuego: { ...base.fuego, temple: u - 0.01 } }, id).fuego.hielo).toEqual([])
    }
    expect(hieloAbierto(conFuego(i0, { temple: 1000 }), 'eco')).toBe(false) // sin el fuego del nodo, no hay bifurcación
  })
  it('gratis al empezar la vuelta, con Brasas a mitad de vuelta; ida y vuelta', () => {
    const s = { ...base, fuego: { ...base.fuego, temple: 300 } }
    const a = cambiarLado(s, 'eco')
    expect([a.fuego.hielo, a.fuego.brasas, ladoHielo(a, 'eco')]).toEqual([['eco'], 100, true])
    const tarde = { ...a, fuego: { ...a.fuego, vuelta: CFG2.pulido.bifurcaciones.cambio_gratis_s } }
    expect(costoCambio(tarde)).toBe(Math.ceil(CFG2.pulido.bifurcaciones.cambio_brasas_frac * 1000))
    const b = cambiarLado(tarde, 'eco')
    expect([b.fuego.hielo, b.fuego.brasas]).toEqual([[], 100 - costoCambio(tarde)])
    expect(cambiarLado({ ...tarde, fuego: { ...tarde.fuego, brasas: 0 } }, 'eco')).toEqual({ ...tarde, fuego: { ...tarde.fuego, brasas: 0 } }) // sin Brasas, nada
  })
  it('del lado de hielo el fuego no cuenta, salvo lo que copie el Espejo', () => {
    const s = { ...base, fuego: { ...base.fuego, temple: 300, hielo: ['compactacion'] } }
    expect(fuerzaFuego(s, 'compactacion')).toBe(0)
    const e = { ...s, fuego: { ...s.fuego, espejo: 'compactacion', optica: { ...s.fuego.optica, espejo: 1 } } }
    expect(fuerzaFuego(e, 'compactacion')).toBeCloseTo(CFG2.pulido.optica.espejo.base, 12)
  })
  it('Cristal templado: cada Infinito suma Temple en vez de Vidrio', () => {
    const s = conFuego({ ...i0, energia: INFINITO, estratos: { ...i0.estratos, abiertos: 8 } }, { nodos: ['estratos', 'cristalografia'], temple: 200, vidrio: new Decimal(0) })
    const f = infinito(s).fuego, h = infinito({ ...s, fuego: { ...s.fuego, hielo: ['cristalografia'] } }).fuego
    expect([f.temple, f.vidrio.gt(0)]).toEqual([200, true])
    expect([h.temple, h.vidrio.eq(0)]).toEqual([200 + CFG2.pulido.bifurcaciones.cristalografia.temple_por_infinito, true])
  })
  it('fundir conserva los lados', () => {
    const s = { ...base, cristalesTotales: Decimal.pow10(308), fuego: { ...base.fuego, temple: 300, hielo: ['eco', 'abismo'] } }
    expect(fundir(s).fuego.hielo).toEqual(['eco', 'abismo'])
  })
  it('el Flujo del Motor muestra Cristal templado y el gasto de Brasas de las bifurcaciones', () => {
    const s = conFuego(i0, { nodos: ['frio', 'cristalografia', 'estratos'], temple: 200, hielo: ['cristalografia'] })
    const m = Object.fromEntries(flujo(s).map((x) => [x.id, x]))
    expect(m.temple.fuentes.map((v) => v.id)).toEqual(['ciclo', 'templado'])
    expect(m.vidrio.fuentes.map((v) => v.id)).toEqual(['horno'])
    expect(m.brasas.gastos.map((v) => v.id)).toContain('bifurcaciones')
  })
})

describe('hito: los lados cambian solos según el modo', () => {
  const s = conFuego(i0, { fundiciones: HITOS.bifurcaciones_auto, nodos: ['frio', ...BIFURCACIONES], temple: 100, tAct: 1000, tMax: 1000, pico: 1000 })
  const con = { ...s, auto: { ...s.auto, bifurcaciones: true } }
  it('enfriando, hielo en las que tienen el hielo abierto; calentando, fuego; apagado, no toca nada', () => {
    expect(tick({ ...con, fuego: { ...con.fuego, enfriando: true } }, 0.1).fuego.hielo).toEqual(['compactacion', 'presion', 'eco'])
    expect(tick({ ...con, fuego: { ...con.fuego, hielo: ['eco'] } }, 0.1).fuego.hielo).toEqual([])
    expect(tick({ ...s, fuego: { ...s.fuego, enfriando: true, hielo: ['eco'] } }, 0.1).fuego.hielo).toEqual(['eco'])
  })
  it('sin el hito no hay automático', () => {
    const n = { ...con, fuego: { ...con.fuego, fundiciones: HITOS.bifurcaciones_auto - 1, enfriando: true } }
    expect(tick(n, 0.1).fuego.hielo).toEqual([])
  })
})

describe('nodos fusionados', () => {
  it('Corriente térmica (Capilaridad de fuego): el calor de la pila acelera los estratos, ya no la T', () => {
    const s = conFuego({ ...i0, granos: 1e12 }, { nodos: ['capilaridad'], tAct: 3000 })
    const frio = { ...s, fuego: { ...s.fuego, tAct: 300 } }
    expect(flujoFuego(s)).toBe(flujoFuego(frio))
    expect(flujoFuego(s)).toBeGreaterThan(1)
  })
  it('Colada (Sedimento II de fuego) se lleva el Eco del Vidrio; Eco II de fuego ya no lo toca', () => {
    const s = conFuego({ ...i0, red: { ...i0.red, eco: 4 }, cristalesTotales: Decimal.pow10(700), estratos: { ...i0.estratos, abiertos: 8, s: Array(8).fill(600) } }, { nodos: ['estratos'] })
    const v = (n: string[]) => flujo(conFuego(s, { nodos: ['estratos', ...n] })).find((m) => m.id === 'vidrio')!.fuentes[0].porSegundo as Decimal
    expect(v(['eco2']).eq(v([]))).toBe(true)
    expect(v(['sedimento2']).log10() - v([]).log10()).toBeGreaterThan(CFG2.pulido.nodos.sedimento2.vidrio_log_por_eco * efectoRed(s, 'eco', 'p') * 699)
  })
})

describe('guardado', () => {
  it('los lados, Glaciar y las Esquirlas totales sobreviven', () => {
    const s = conFuego({ ...i0, escarcha: { ...i0.escarcha, total: 1234 } }, { nodos: ['eco', 'presion'], temple: 100, hielo: ['eco'], fracEnf: 0.4 })
    const c = deserializar(serializar(partida(s))).estado
    expect([c.fuego.hielo, c.fuego.fracEnf, c.escarcha.total]).toEqual([['eco'], 0.4, 1234])
  })
  it('una partida de antes: todo del lado de fuego, los nodos fusionados siguen y ninguna Brasa se pierde', () => {
    const s = conFuego({ ...i0, escarcha: { ...i0.escarcha, abierta: true, esquirlas: 500 } }, { nodos: ['capilaridad', 'sedimento2', 'eco2', 'eco'], brasas: 77, brasasTotales: 5000 })
    const d = JSON.parse(serializar(partida(s)))
    delete d.estado.fuego.hielo; delete d.estado.fuego.fracEnf; delete d.estado.escarcha.total
    const c = deserializar(JSON.stringify(d)).estado
    expect([c.fuego.hielo, c.fuego.fracEnf, c.escarcha.total, c.fuego.brasas, c.fuego.nodos]).toEqual([[], 0, 500, 77, ['capilaridad', 'sedimento2', 'eco2', 'eco']])
  })
  it('un lado de hielo de un nodo sin fuego o que no es bifurcación se descarta', () => {
    const d = JSON.parse(serializar(partida(conFuego(i0, { nodos: ['eco'] }))))
    d.estado.fuego.hielo = ['eco', 'abismo', 'frio', 'eco', 7]
    expect(deserializar(JSON.stringify(d)).estado.fuego.hielo).toEqual(['eco'])
  })
})
