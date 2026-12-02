// Pulido de la Capa 2, fase 5 (pulido/calor_temple.md 3): Calentar / Enfriar, ciclos y Temple, Refrigerante, Tiro, Termostato,
// la Escarcha eterna al enfriar y lo que da el Temple. Contra sim_capa2.py (ref_capa2.py → fixtures/capa2_temple.json).
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG2, INFINITO, autoDisponible, brasasAlFundir, cambiarModo, comprarRefrigerante, costoRefrigeranteLog10, crecimientoEscarcha, enfriando,
  estadoInicial, golpeCalor, limitarTermostato, precioFuego, proximoUmbralTemple, puedeEnfriar, tEquilibrio, templadoX, temperar, termostato, tick,
  type State,
} from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'
import REF from './fixtures/capa2_temple.json'

const i0 = estadoInicial()
const T0 = CFG2.temperatura.inicial
const PT = CFG2.pulido.temperatura
const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const conFuego = (s: State, f: Partial<State['fuego']>): State => ({ ...s, fuego: { ...s.fuego, fundiciones: 1, ...f } })
const partida = (estado: State): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, beta: MARCA })

describe('contra sim_capa2.py', () => {
  it.each(REF.pasos)('$nombre', (c) => {
    const s = conFuego({ ...i0, granos: 10 ** c.granos_log10, cascada: c.cascada }, {
      brasasTotales: c.Btot, nodos: c.deshielo ? ['frio', 'deshielo'] : ['frio'], horno: { ...i0.fuego.horno, tiro: c.tiro }, refrigerante: c.refrigerante,
      enfriando: c.enfriando, tAct: c.Ta0, tMax: c.pico0, pico: c.pico0, alto: c.alto0, temple: c.temple0,
    })
    expect(tEquilibrio(s)).toBeCloseTo(c.Teq, 9)
    const t = temperar(s, c.dt)
    expect(t.tAct).toBeCloseTo(c.Ta, 9)
    expect(t.tMax).toBeCloseTo(c.Tmax, 9)
    expect(t.pico).toBeCloseTo(c.pico, 9)
    expect(t.alto).toBe(c.alto)
    expect(t.temple).toBeCloseTo(c.temple, 9)
    expect(t.ciclos).toBe(c.ciclos)
  })
  it('costos de Refrigerante (log10 de Esquirlas)', () => {
    expect(REF.refrigerante.map((_, L) => costoRefrigeranteLog10(L))).toEqual(REF.refrigerante)
  })
  it.each(REF.reliquias)('reliquias con Temple $temple y Recocido $templado: ×$relic_x', (c) => {
    expect(templadoX(conFuego(i0, { temple: c.temple, horno: { ...i0.fuego.horno, templado: c.templado } }))).toBeCloseTo(c.relic_x, 12)
  })
  it.each(REF.escarcha)('enfriando a $Ta K la Escarcha eterna crece ×$x', (c) => {
    const s = conFuego({ ...i0, escarcha: { ...i0.escarcha, abierta: true, logX: 50 } }, { brasasTotales: c.Btot, nodos: ['frio'], tAct: c.Ta, tMax: c.Ta })
    expect(crecimientoEscarcha(cambiarModo(s, true)) / crecimientoEscarcha(s)).toBeCloseTo(c.x, 12)
  })
})

describe('Calentar y Enfriar', () => {
  const base = conFuego({ ...i0, granos: 1e12, energia: new Decimal(1), colores: [5, 0, 0, 0], caudal: 3 }, { brasasTotales: 600 })
  const eterna = { ...base, fuego: { ...base.fuego, nodos: ['frio'] } }
  it('sin Escarcha eterna no hay Enfriar (ni Temple)', () => {
    expect(puedeEnfriar(base)).toBe(false)
    expect(cambiarModo(base, true)).toBe(base)
    expect(enfriando({ ...base, fuego: { ...base.fuego, enfriando: true } })).toBe(false)
    expect(puedeEnfriar(eterna) && enfriando(cambiarModo(eterna, true))).toBe(true)
  })
  it('a mano: calentar, enfriar y volver a calentar cierra un ciclo y da Temple; la máxima no baja', () => {
    let s = eterna
    for (let k = 0; k < 2000 && s.fuego.tAct < 0.9 * tEquilibrio(s); k++) s = tick(s, 1)
    expect(s.fuego.alto).toBe(true)
    const tMax = s.fuego.tMax
    s = cambiarModo(s, true)
    for (let k = 0; k < 2000 && s.fuego.ciclos === 0; k++) s = tick(s, 1)
    expect(s.fuego.ciclos).toBe(1)
    expect(s.fuego.temple).toBeGreaterThan(0)
    expect(s.fuego.tMax).toBe(tMax)
    expect(s.fuego.tAct).toBeLessThan(PT.bajo * tEquilibrio(s))
    expect(s.fuego.valle).toBe(s.fuego.tAct)
    // las Brasas suben con el Temple
    const lista = { ...s, cristalesTotales: INFINITO }
    expect(brasasAlFundir(lista)).toBeGreaterThanOrEqual(brasasAlFundir({ ...lista, fuego: { ...lista.fuego, temple: 0 } }))
  })
  it('enfriando no hay golpe de calor', () => {
    const e = cambiarModo({ ...eterna, fuego: { ...eterna.fuego, tAct: 900 } }, true)
    expect(golpeCalor(e)).toBe(e)
    expect(golpeCalor(cambiarModo(e, false)).fuego.tAct).toBeGreaterThan(900)
  })
  it('Deshielo de fuego da 5 niveles de Refrigerante gratis (enfría más rápido) y ya no da los autocompradores de la Escarcha', () => {
    const e = cambiarModo({ ...eterna, fuego: { ...eterna.fuego, tAct: 2000 } }, true)
    const d = { ...e, fuego: { ...e.fuego, nodos: ['frio', 'deshielo'] } }
    expect(temperar(d, 10).tAct).toBeLessThan(temperar(e, 10).tAct)
    const conEscarcha = { ...d, escarcha: { ...d.escarcha, abierta: true } }
    expect(autoDisponible({ ...conEscarcha, fuego: { ...conEscarcha.fuego, fundiciones: 2 } }, 'escarcha_mejoras')).toBe(false)
    expect(autoDisponible({ ...conEscarcha, fuego: { ...conEscarcha.fuego, fundiciones: 3 } }, 'escarcha_mejoras')).toBe(true)
  })
  it('Refrigerante se compra con Esquirlas, con la Escarcha eterna', () => {
    const c = 10 ** costoRefrigeranteLog10(0)
    const s = { ...eterna, escarcha: { ...eterna.escarcha, abierta: true, esquirlas: c } }
    const r = comprarRefrigerante(s)
    expect([r.fuego.refrigerante, r.escarcha.esquirlas]).toEqual([1, 0])
    expect(comprarRefrigerante(r)).toBe(r) // no alcanza
    expect(comprarRefrigerante({ ...s, fuego: { ...s.fuego, nodos: [] } }).fuego.refrigerante).toBe(0)
  })
  it('el próximo umbral de Temple (Lupa y lados de hielo)', () => {
    const u = CFG2.pulido.temple.umbrales
    expect(proximoUmbralTemple(conFuego(i0, { temple: 0 }))).toBe(u[0])
    expect(proximoUmbralTemple(conFuego(i0, { temple: u[1] }))).toBe(u[2])
    expect(proximoUmbralTemple(conFuego(i0, { temple: u.at(-1)! }))).toBeUndefined()
  })
  it('la Escarcha eterna cuesta lo del config (más temprano)', () => {
    expect(precioFuego('frio')).toBe(CFG2.red_fuego.frio.precio)
  })
})

describe('Termostato', () => {
  const s0 = conFuego({ ...i0, granos: 1e12, energia: new Decimal(1), colores: [5, 0, 0, 0], caudal: 3 },
    { brasasTotales: 600, nodos: ['frio'], fundiciones: CFG2.pulido.hitos.termostato })
  const prendido = { ...s0, auto: { ...s0.auto, termostato: true } }
  it('se gana con su hito y pide Enfriar', () => {
    expect(autoDisponible(s0, 'termostato')).toBe(true)
    expect(autoDisponible({ ...s0, fuego: { ...s0.fuego, fundiciones: CFG2.pulido.hitos.termostato - 1 } }, 'termostato')).toBe(false)
    expect(autoDisponible({ ...s0, fuego: { ...s0.fuego, nodos: [] } }, 'termostato')).toBe(false)
  })
  it('alterna solo con los umbrales del jugador y cierra ciclos', () => {
    const teq = tEquilibrio(s0)
    const caliente = { ...prendido, fuego: { ...prendido.fuego, tAct: 0.95 * teq, tMax: 0.95 * teq } }
    expect(enfriando(termostato(caliente))).toBe(true)
    const frio = { ...prendido, fuego: { ...prendido.fuego, enfriando: true, tAct: 0.2 * teq } }
    expect(enfriando(termostato(frio))).toBe(false)
    let s: State = prendido
    for (let k = 0; k < 6000; k++) s = tick(s, 1)
    expect(s.fuego.ciclos).toBeGreaterThanOrEqual(2)
    // apagado no cambia de modo
    let a = s0
    for (let k = 0; k < 2000; k++) a = tick(a, 1)
    expect([a.fuego.enfriando, a.fuego.ciclos]).toEqual([false, 0])
  })
  it('los umbrales quedan entre los límites (un ciclo pide pasar el 70 % y bajar del 30 %)', () => {
    expect(limitarTermostato(0.5, 0.6)).toEqual({ alto: PT.alto, bajo: PT.bajo })
    expect(limitarTermostato(2, 0)).toEqual({ alto: PT.termostato.alto_max, bajo: PT.termostato.bajo_min })
    expect(limitarTermostato(0.85, 0.2)).toEqual({ alto: 0.85, bajo: 0.2 })
  })
})

describe('guardado', () => {
  const s = conFuego({ ...i0, cristales: INFINITO }, { brasasTotales: 600, nodos: ['frio'], tAct: 1500, tMax: 2000, temple: 7.5 })
  it('una partida de la fase 4 arranca calentando, sin ciclos ni Refrigerante; el primer tick lleva el pico a su T actual', () => {
    const d = JSON.parse(serializar(partida(s)))
    for (const k of ['enfriando', 'pico', 'valle', 'alto', 'ciclos', 'refrigerante']) delete d.estado.fuego[k]
    delete d.estado.automat.termostato
    const c = deserializar(JSON.stringify(d)).estado
    expect(c.fuego).toMatchObject({ enfriando: false, pico: T0, valle: T0, alto: false, ciclos: 0, refrigerante: 0, tAct: 1500, tMax: 2000, temple: 7.5 })
    expect(temperar(c, 0.1).pico).toBeGreaterThanOrEqual(1500)
    expect(c.automat.termostato).toEqual({ alto: PT.termostato.alto, bajo: PT.termostato.bajo })
  })
  it('se conserva todo; lo imposible se corrige', () => {
    const p = { ...s, fuego: { ...s.fuego, enfriando: true, pico: 1800, valle: 600, alto: true, ciclos: 4, refrigerante: 3 }, automat: { ...s.automat, termostato: { alto: 0.8, bajo: 0.1 } } }
    const c = deserializar(serializar(partida(p))).estado
    expect(c.fuego).toMatchObject({ enfriando: true, pico: 1800, valle: 600, alto: true, ciclos: 4, refrigerante: 3 })
    expect(c.automat.termostato).toEqual({ alto: 0.8, bajo: 0.1 })
    const raro = { ...p, fuego: { ...p.fuego, nodos: [], pico: 100, valle: 9000, ciclos: -2, refrigerante: 1.7 }, automat: { ...p.automat, termostato: { alto: 0.1, bajo: 0.9 } } }
    const r = deserializar(serializar(partida(raro))).estado
    expect(r.fuego).toMatchObject({ enfriando: false, pico: T0, valle: 9000, ciclos: 0, refrigerante: 1 })
    expect(r.automat.termostato).toEqual({ alto: PT.alto, bajo: PT.bajo })
  })
  it('fundir conserva el Temple, el modo y el Refrigerante', async () => {
    const { fundir } = await import('../src/core')
    const p = { ...s, cristalesTotales: INFINITO, fuego: { ...s.fuego, enfriando: true, ciclos: 4, refrigerante: 3 } }
    expect(fundir(p).fuego).toMatchObject({ enfriando: true, ciclos: 4, refrigerante: 3, temple: 7.5 })
  })
  it('sin la marca de beta no hay fuego', () => {
    const d = JSON.parse(serializar(partida(s)))
    delete d.beta; d.estado.fuego.fundiciones = 0
    expect(deserializar(JSON.stringify(d)).estado.fuego).toMatchObject({ enfriando: false, ciclos: 0, refrigerante: 0 })
  })
})
