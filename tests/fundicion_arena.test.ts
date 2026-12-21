// Beta: Fundir en la Arena (sin pantalla de la Fundición) y el resumen de la Capa 2 solo tras la primera Fundición de la partida.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { render } from 'svelte/server'
import { INFINITO, estadoInicial, type State } from '../src/core'
import type { Almacen } from '../src/guardado/almacen'
import { cargar, guardar } from '../src/guardado/guardado'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica', calma: false }, avisoActivo: () => true, quieto: () => false, uiMs: () => 100 }))
const { FUNDICION_MS, fundirYa, hayCartel, juego } = await import('../src/ui/juego.svelte')
const { default: Fundicion } = await import('../src/capas/capa3/pantallas/Fundicion.svelte')

const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const conFundiciones = (n: number, llena = true): State => {
  const s = estadoInicial()
  return { ...s, ...(llena && { cristales: INFINITO, cristalesTotales: INFINITO }), fuego: { ...s.fuego, fundiciones: n } }
}
const poner = (s: State, beta = true) => { juego.s = juego.ver = s; juego.beta = beta ? MARCA : undefined; juego.cinematica = ''; juego.resumenFundicion = null }
const fundirHastaElFinal = () => { vi.useFakeTimers(); fundirYa(); vi.advanceTimersByTime(FUNDICION_MS) }

afterEach(() => { vi.useRealTimers(); juego.resumenFundicion = null; juego.beta = undefined })

describe('botón Fundir en la Arena (beta)', () => {
  it('bloqueado con el requisito y el avance a la vista mientras no hay 1e308 Cristales en la vuelta', () => {
    poner(conFundiciones(1, false))
    const { body } = render(Fundicion, { props: { arena: true } })
    expect(body).toMatch(/<button class="fundir[^"]*"[^>]*disabled/)
    expect(body).toContain('Con 1e308 Cristales en la vuelta')
    expect(body).toContain('0 %')
  })

  it('desbloqueado con 1e308: dice cuántas Brasas da y no fundió nada todavía (pide confirmación)', () => {
    poner(conFundiciones(1))
    const { body } = render(Fundicion, { props: { arena: true } })
    expect(body).toMatch(/<button class="fundir[^"]*\blista\b/)
    expect(body).not.toMatch(/<button class="fundir[^>]*disabled/)
    expect(body).toMatch(/da \d+ Brasas?<\/b>.* · 1 Fundición/)
    expect(juego.s.fuego.fundiciones).toBe(1)
  })
})

describe('resumen de la Capa 2 en pop-up', () => {
  it('sale en la primera Fundición de la partida, con las filas de la vuelta de antes de fundir, y tapa el juego', () => {
    poner({ ...conFundiciones(0), infinitos: 42 })
    fundirHastaElFinal()
    expect(juego.s.fuego.fundiciones).toBe(1)
    expect(juego.s.infinitos).toBe(0)
    expect(juego.resumenFundicion?.filas).toContainEqual(['Infinitos', '42'])
    expect(hayCartel()).toBe(true)
  })

  it('nunca más: la segunda Fundición no lo muestra', () => {
    poner(conFundiciones(0))
    fundirHastaElFinal()
    juego.resumenFundicion = null // el jugador lo cerró
    juego.s = conFundiciones(juego.s.fuego.fundiciones)
    fundirHastaElFinal()
    expect(juego.s.fuego.fundiciones).toBe(2)
    expect(juego.resumenFundicion).toBeNull()
  })

  it('desde la 2.0 también sin la marca de beta: la primera Fundición muestra el resumen', () => {
    poner(conFundiciones(0), false)
    fundirHastaElFinal()
    expect(juego.s.fuego.fundiciones).toBe(1)
    expect(juego.resumenFundicion).not.toBeNull()
  })

  it('una partida guardada que ya fundió (de antes de este cambio) carga igual y no lo ve al volver a fundir', () => {
    const m = new Map<string, string>()
    const a: Almacen = { leer: (k) => m.get(k) ?? null, escribir: (k, t) => void m.set(k, t) }
    guardar(a, { estado: conFundiciones(7), guardadoEn: 1.7e12, vistos: { guias: true, capa3: true }, record: 5, logros: {}, beta: MARCA })
    const p = cargar(a, 1.7e12)
    if (!p || p === 'corrupto') throw new Error('no cargó')
    expect(p.estado.fuego.fundiciones).toBe(7)
    expect(p.estado.cristalesTotales.eq(INFINITO)).toBe(true)
    poner(p.estado)
    fundirHastaElFinal()
    expect(juego.s.fuego.fundiciones).toBe(8)
    expect(juego.resumenFundicion).toBeNull()
  })
})
