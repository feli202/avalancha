// Pulido de la Capa 2: el Motor como página (docs/capa2/pulido/motor.md). El Flujo muestra los mismos números por segundo que
// mueve el tick, y "Qué te frena" sigue las reglas de config_capa2.json (orden de prioridad, como mucho 2).
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import REAL from '../docs/capa2/partidas/mi_partida_fin_capa1.txt?raw'
import { CFG2, brasasAlFundir, estadoInicial, flujo, frenos, ponerReparto, tEquilibrio, templeCiclo, tick, type State } from '../src/core'
import { importar } from '../src/guardado/guardado'

const PT = CFG2.pulido.temperatura
/** La partida real de fin de la Capa 1 con fuego: Horno encendido, Escarcha eterna, hito de Cristales/s; sin automáticos que
 * cierren el paso (Infinito, Fundición, Termostato) y con los Cristales lejos del tope, para que el tick los sume. */
function partida(f: Partial<State['fuego']> = {}): State {
  const e = importar(REAL).estado
  return {
    ...e, cristales: Decimal.pow10(77), cristalesTotales: Decimal.pow10(77), infinitos: Math.max(1, e.infinitos),
    auto: { ...e.auto, infinito: false, fundicion: false, termostato: false },
    fuego: { ...e.fuego, fundiciones: 3, brasas: 40, brasasTotales: 600, nodos: ['estratos', 'frio'], tMax: 3500, tAct: 1200, pico: 1200, valle: 400,
      alto: false, enfriando: false, ultimoInfinitoLog10: 80, ...f },
  }
}
const via = (s: State, moneda: string, id: string) => flujo(s).find((m) => m.id === moneda)?.fuentes.concat(flujo(s).find((m) => m.id === moneda)!.gastos).find((v) => v.id === id)
const num = (x: number | Decimal | undefined) => (x instanceof Decimal ? x.toNumber() : x ?? NaN)
const DT = 1e-3
/** La Temperatura se acerca en exponencial (a miles de K/s): su ritmo es la derivada, con un paso chiquito. */
const DT_T = 1e-8

describe('Flujo: los mismos números que el tick', () => {
  it('Vidrio/s, Esquirlas/s y Cristales/s son lo que suma un paso del tick', () => {
    const s = partida(), t = tick(s, DT)
    expect(num(via(s, 'vidrio', 'horno')!.porSegundo)).toBeGreaterThan(0)
    expect(num(via(s, 'esquirlas', 'escarcha')!.porSegundo)).toBeGreaterThan(0)
    expect(t.fuego.vidrio.sub(s.fuego.vidrio).div(DT).toNumber()).toBeCloseTo(num(via(s, 'vidrio', 'horno')!.porSegundo), 6)
    expect((t.escarcha.esquirlas - s.escarcha.esquirlas) / DT / num(via(s, 'esquirlas', 'escarcha')!.porSegundo)).toBeCloseTo(1, 9)
    expect(t.cristales.sub(s.cristales).div(DT).div(via(s, 'cristales', 'hito')!.porSegundo!).toNumber()).toBeCloseTo(1, 9)
  })
  it('calentando: K/s de la pila = lo que sube la Temperatura actual', () => {
    const s = partida(), t = tick(s, DT_T), k = num(via(s, 'calor', 'pila')!.porSegundo)
    expect(k).toBeGreaterThan(0)
    expect(num(via(s, 'calor', 'escarcha')!.porSegundo)).toBe(0)
    expect((t.fuego.tAct - s.fuego.tAct) / DT_T / k).toBeCloseTo(1, 3)
  })
  it('enfriando: K/s a la Escarcha = lo que baja la Temperatura actual (y la pila no calienta)', () => {
    const s = partida({ enfriando: true, alto: true, pico: 3000, tAct: 1500 }), t = tick(s, DT_T), k = num(via(s, 'calor', 'escarcha')!.porSegundo)
    expect(k).toBeGreaterThan(0)
    expect(num(via(s, 'calor', 'pila')!.porSegundo)).toBe(0)
    expect((s.fuego.tAct - t.fuego.tAct) / DT_T / k).toBeCloseTo(1, 3)
  })
  it('lo que da cada vez: Brasas al fundir y Temple al cerrar el ciclo', () => {
    const s = partida({ pico: 1700 })
    expect(via(s, 'brasas', 'fundicion')!.vez).toBe(brasasAlFundir(s))
    expect(via(s, 'temple', 'ciclo')!.vez).toBe(templeCiclo(1700, PT.bajo * tEquilibrio(s)))
  })
  it('solo las monedas cuyo sistema existe', () => {
    const ids = (s: State) => flujo(s).map((m) => m.id)
    expect(ids(partida())).toEqual(['calor', 'vidrio', 'esquirlas', 'temple', 'brasas', 'cristales'])
    expect(ids(partida({ nodos: [] }))).toEqual(['calor', 'brasas', 'cristales'])
  })
})

describe('Qué te frena', () => {
  const ids = (s: State) => frenos(s).map((f) => f.id)
  it('sin Fundiciones no hay avisos', () => {
    expect(frenos(estadoInicial())).toEqual([])
  })
  it('como mucho 2, en el orden de la config', () => {
    expect(CFG2.pulido.frenos.max).toBe(2)
    // Horno frío, Escarcha sin calor, Brasas para un nodo y Esquirlas para Refrigerante a la vez: salen los dos primeros.
    const s = partida({ tAct: 400, brasas: 1e9 })
    const todos = ['horno_frio', 'escarcha_sin_calor', 'nodo_fuego', 'refrigerante']
    expect(ids(s)).toEqual(todos.filter((k) => CFG2.pulido.frenos.reglas.some((r) => r.id === k)).slice(0, 2))
  })
  it('cada regla salta en su caso', () => {
    const teq = tEquilibrio(partida())
    const conCalor = (s: State) => ponerReparto(s, [0.5, 0, 0, 0.5, 0]) // la Escarcha recibe calor
    expect(ids(conCalor(partida({ tAct: 0.97 * teq, pico: 0.97 * teq, alto: true })))[0]).toBe('cerrar_ciclo')
    expect(ids(conCalor(partida({ enfriando: true, tAct: 0.2 * teq, alto: false })))[0]).toBe('recalentar')
    expect(ids(conCalor(partida({ tAct: 0.2 * teq })))[0]).toBe('horno_frio')
    expect(ids(partida({ tAct: 0.5 * teq }))[0]).toBe('escarcha_sin_calor')
    // La partida real está lista para fundir (1e308 Cristales); con Temple 99 la Fundición da ×10 Brasas: 10 sobre 1 Brasa total.
    const lista = importar(REAL).estado
    const f = frenos({ ...lista, fuego: { ...lista.fuego, fundiciones: 3, brasasTotales: 1, temple: 99 } })[0]
    expect(f.id).toBe('fundir_da')
    expect(f.x).toBeGreaterThanOrEqual(3)
  })
  it('con el Termostato prendido no pide calentar ni enfriar', () => {
    const teq = tEquilibrio(partida())
    const s = partida({ tAct: 0.97 * teq, pico: 0.97 * teq, alto: true })
    const termo = { ...s, fuego: { ...s.fuego, fundiciones: 200 }, auto: { ...s.auto, termostato: true } }
    expect(ids(termo)).not.toContain('cerrar_ciclo')
  })
})
