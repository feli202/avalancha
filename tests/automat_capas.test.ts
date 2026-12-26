// Automatización en pestañas por capa: cada automático va en la pestaña de su capa, se ve donde tiene que verse y conserva
// su interruptor (el estado sigue en `s.auto` / `s.automat`; la pestaña elegida va en los ajustes, no en la partida).
import { describe, expect, it } from 'vitest'
import { AUTOS, AUTOS_BETA, COMPRAS_AUTO, HITOS, estadoInicial, type State } from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'
import { GRUPOS_AUTO, gruposVisibles, tieneAuto } from '../src/ui/automatCapas'
import { capasVisibles, type CapaId } from '../src/ui/logros'
import MITAD_CAPA2 from './fixtures/mitad_capa2.json?raw'

const CAPAS: CapaId[] = ['pila', 'cristalizacion', 'fuego', 'vacio']
const deCapa = (c: CapaId) => GRUPOS_AUTO[c].flat().flatMap((g) => g.autos)
const visibles = (s: State, beta: boolean, c: CapaId) => gruposVisibles(s, beta, c).flat().flatMap((g) => g.autos)
const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const partida = (estado: State, beta = false): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, ...(beta ? { beta: MARCA } : {}) })

describe('Automatización: cada automático en la pestaña de su capa', () => {
  it('cada interruptor está en una sola pestaña', () => {
    const todos = CAPAS.flatMap(deCapa).filter((k) => k !== 'regla')
    expect([...todos].sort()).toEqual([...AUTOS].sort())
    expect(new Set(todos).size).toBe(todos.length)
  })
  it('Capa 1: Arena (Caudal, colores, Cascada, Mutaciones) y Compresión', () => {
    expect(GRUPOS_AUTO.pila.flat().map((g) => [g.id, g.autos])).toEqual([['arena', COMPRAS_AUTO], ['compresion', ['compresion_auto']]])
  })
  it('Capa 2: Infinito, Escarcha y la regla de reliquias', () => {
    expect(deCapa('cristalizacion').sort()).toEqual(['escarcha', 'escarcha_mejoras', 'infinito', 'regla'])
  })
  it('Capa 3: Fundición, la Red, los Estratos (Permeabilidad y Presión) el Termostato y la Lupa', () => {
    expect(GRUPOS_AUTO.fuego.flat().map((g) => [g.id, g.autos])).toEqual([['fundicion', ['fundicion']], ['red', ['red']], ['estratos', ['estratos_perm', 'estratos_pres']], ['temple', ['termostato', 'bifurcaciones']], ['optica', ['lupa']]])
  })
  it('Capa 4: la estrella y el Vacío', () => {
    expect(GRUPOS_AUTO.vacio.flat().map((g) => [g.id, g.autos])).toEqual([['colapso', ['colapso', 'elementos', 'nebulosa', 'orbitas']], ['vacio', ['vacio', 'suelta', 'papel', 'antiarena', 'seguimiento']]])
  })
  it('la pestaña de la Capa 3 existe solo con la marca de beta', () => {
    const s = estadoInicial(), ids = (beta: boolean, t: State) => capasVisibles(beta, t).map((c) => c.id)
    expect(ids(false, s)).toEqual(['pila', 'cristalizacion'])
    expect(ids(true, s)).toEqual(['pila', 'cristalizacion', 'fuego']) // la de la Capa 4, ni su silueta hasta encender la estrella
    expect(ids(true, { ...s, estrella: { ...s.estrella, encendida: true } })).toEqual(CAPAS)
  })
})

describe('Automatización: qué se ve en cada pestaña', () => {
  it('partida nueva: la siguiente de cada capa como silueta, nada más', () => {
    const s = estadoInicial()
    expect(visibles(s, false, 'pila')).toEqual(['caudal'])
    expect(visibles(s, false, 'cristalizacion')).toEqual(['infinito'])
  })
  it('a mitad de la Capa 2: todo lo que tiene aparece en su pestaña y en ninguna otra', () => {
    const s = deserializar(MITAD_CAPA2).estado
    const tiene = AUTOS.filter((k) => tieneAuto(s, false, k))
    expect(tiene.length).toBeGreaterThan(5)
    for (const k of tiene) {
      const en = CAPAS.filter((c) => c !== 'fuego' && visibles(s, false, c).includes(k))
      expect(en, k).toEqual([CAPAS.find((c) => deCapa(c).includes(k))])
    }
  })
  it('Estratos: en la pestaña de fuego solo con la marca; cerrados antes de la 2.ª Fundición', () => {
    const s = { ...estadoInicial(), fuego: { ...estadoInicial().fuego, fundiciones: 1 } }
    expect(visibles(s, true, 'fuego')).toEqual(['fundicion', ...AUTOS_BETA])
    for (const k of AUTOS_BETA) expect(visibles(s, false, 'fuego')).not.toContain(k)
    for (const k of ['estratos_perm', 'estratos_pres']) expect(tieneAuto(s, true, k)).toBe(false)
    const n = { ...s, fuego: { ...s.fuego, fundiciones: HITOS.estratos_auto } }
    for (const k of AUTOS_BETA.filter((k) => !['termostato', 'lupa', 'bifurcaciones'].includes(k))) expect(tieneAuto(n, true, k)).toBe(true)
    // el Termostato: su hito, con la Escarcha eterna (Enfriar)
    const t = { ...s, fuego: { ...s.fuego, fundiciones: HITOS.termostato, nodos: ['frio'] } }
    expect([tieneAuto(n, true, 'termostato'), tieneAuto(t, true, 'termostato'), tieneAuto(t, false, 'termostato')]).toEqual([false, true, false])
    // la Lupa sola: su hito, con la Lupa comprada (pulido fase 6)
    const l = { ...s, fuego: { ...s.fuego, fundiciones: HITOS.lupa_auto, optica: { ...s.fuego.optica, lupa: 1 } } }
    expect([tieneAuto(t, true, 'lupa'), tieneAuto(l, true, 'lupa'), tieneAuto(l, false, 'lupa')]).toEqual([false, true, false])
    // las bifurcaciones solas: su hito, con Enfriar (pulido fase 7)
    const b = { ...t, fuego: { ...t.fuego, fundiciones: HITOS.bifurcaciones_auto } }
    expect([tieneAuto(t, true, 'bifurcaciones'), tieneAuto(b, true, 'bifurcaciones'), tieneAuto(b, false, 'bifurcaciones')]).toEqual([false, true, false])
  })
})

describe('Automatización: los interruptores quedan como estaban', () => {
  it('guardar y cargar conserva cada interruptor y cada ajuste, también en la beta', () => {
    for (const beta of [false, true]) {
      const base = deserializar(MITAD_CAPA2).estado
      const auto = Object.fromEntries(AUTOS.map((k, i) => [k, i % 3 !== 0]))
      const automat = { ...base.automat, intervalo: { ...base.automat.intervalo, caudal: 7 }, cantidad: { ...base.automat.cantidad, jade: 10 as const } }
      const s = deserializar(serializar(partida({ ...base, auto, automat }, beta))).estado
      expect(s.auto).toEqual(auto)
      expect(s.automat).toEqual(automat)
    }
  })
  it('una partida guardada antes de las pestañas carga con los mismos interruptores', () => {
    const texto = MITAD_CAPA2
    const guardados = JSON.parse(texto).estado.auto as Record<string, boolean>
    const s = deserializar(texto).estado
    for (const [k, v] of Object.entries(guardados)) expect(s.auto[k], k).toBe(v)
  })
})
