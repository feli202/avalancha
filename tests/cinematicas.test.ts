// Las cinemáticas: la primera vez enteras, después se pueden saltar, y saltarla cobra lo mismo y una sola vez. Y los números que se cuentan.
import Decimal from 'break_infinity.js'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { INFINITO, estadoInicial, type State } from '../src/core'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica', calma: false }, avisoActivo: () => true, quieto: () => false, uiMs: () => 100 }))
const { COLAPSO_MS, FUNDICION_MS, colapsarYa, fundirYa, juego, saltarCinematica } = await import('../src/ui/juego.svelte')
const { entre, esSalto } = await import('../src/ui/suave')

const llena = (fundiciones: number): State => { const s = estadoInicial(); return { ...s, cristales: INFINITO, cristalesTotales: INFINITO, fuego: { ...s.fuego, fundiciones } } }
beforeEach(() => { vi.useFakeTimers(); juego.vistos = { guias: true }; juego.cinematica = '' })
afterEach(() => { vi.runAllTimers(); vi.useRealTimers(); juego.resumenFundicion = null; juego.s = juego.ver = estadoInicial() })

describe('saltar una cinemática', () => {
  it('la primera no se puede; la segunda sí, y cobra una sola vez', () => {
    juego.s = llena(0)
    fundirYa()
    expect(saltarCinematica()).toBe(false)
    expect(juego.cinematica).toBe('fundicion')
    vi.advanceTimersByTime(FUNDICION_MS)
    expect([juego.cinematica, juego.s.fuego.fundiciones]).toEqual(['', 1])

    juego.s = llena(1)
    fundirYa()
    vi.advanceTimersByTime(500)
    expect(saltarCinematica()).toBe(true)
    expect([juego.cinematica, juego.s.fuego.fundiciones]).toEqual(['', 2])
    juego.s = llena(2)
    vi.advanceTimersByTime(2 * FUNDICION_MS) // los relojes de la que se saltó no cobran de nuevo
    expect(juego.s.fuego.fundiciones).toBe(2)
    expect(saltarCinematica()).toBe(false)
  })

  it('una partida de antes que ya fundió la puede saltar de entrada', () => {
    juego.s = llena(7)
    fundirYa()
    expect(saltarCinematica()).toBe(true)
  })

  it('el Colapso cobra a la mitad; saltarlo antes o después suma uno solo', () => {
    for (const ms of [100, COLAPSO_MS * 0.75]) {
      const s = estadoInicial()
      juego.s = { ...s, fuego: { ...s.fuego, tAct: 1e9, tMax: 1e9 }, estrella: { ...s.estrella, encendida: true, colapsos: 1 } }
      colapsarYa()
      expect(juego.cinematica).toBe('colapso')
      vi.advanceTimersByTime(ms)
      expect(saltarCinematica()).toBe(true)
      expect([juego.cinematica, juego.s.estrella.colapsos]).toEqual(['', 2])
      vi.advanceTimersByTime(COLAPSO_MS)
      expect(juego.s.estrella.colapsos).toBe(2)
    }
  })
})

describe('contar hasta el valor nuevo', () => {
  const D = (x: number | string) => new Decimal(x)
  it('empieza y termina exacto, y pasa por el medio sin volver atrás', () => {
    for (const [a, b] of [[D(0), D(500)], [D('1e400'), D(10)], [D(12), D('3e2000')]]) {
      expect(entre(a, b, 1)).toBe(b)
      const pasos = [0, 0.1, 0.3, 0.6, 0.9, 1].map((t) => entre(a, b, t).add(1).log10())
      expect(pasos[0]).toBeCloseTo(a.add(1).log10(), 6)
      for (let i = 1; i < pasos.length; i++) expect(Math.sign(pasos[i] - pasos[i - 1])).toBe(Math.sign(b.sub(a).toNumber()) || 1)
    }
  })
  it('la producción de siempre no se anima; una compra o un reinicio, sí', () => {
    expect(esSalto(D(1000), D(1050))).toBe(false)
    expect(esSalto(D(1000), D(400))).toBe(true)
    expect(esSalto(D('1e300'), D(0))).toBe(true)
  })
})
