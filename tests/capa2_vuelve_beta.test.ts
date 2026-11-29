// 2.1: la Capa 2 vuelve a estar detrás de la marca de beta. Las partidas que fundieron en la 2.0 (pública) quedan marcadas
// solas y no pierden nada; las que llegaron a 1e308 sin fundir quedan en el fin de la Capa 1 con la puerta de la beta.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { render } from 'svelte/server'
import { INFINITO, estadoInicial, finCapa1, puedeComprarFuego, type State } from '../src/core'
import { codigoValido, leerAntesDeBeta } from '../src/guardado/beta'
import { CODIGO_AUTO, avisarVueltaBeta, deserializar, serializar, type Partida } from '../src/guardado/guardado'
import type { Almacen } from '../src/guardado/almacen'
import MITAD_CAPA1 from './fixtures/mitad_capa1.json?raw'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica', calma: false }, avisoActivo: () => true, quieto: () => false, uiMs: () => 100 }))
const { FUNDICION_MS, comprarFuegoYa, fundirYa, juego } = await import('../src/ui/juego.svelte')
const { default: Beta } = await import('../src/ui/Beta.svelte')

const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const enTope = (): State => ({ ...estadoInicial(), infinitos: 40, cristales: INFINITO, cristalesTotales: INFINITO })
const fundida = (): State => {
  const s = enTope()
  return { ...s, fuego: { ...s.fuego, brasas: 7, brasasTotales: 30, fundiciones: 3, nodos: ['memoria', 'sedimentacion'] }, red: { ...s.red, memoria: 4, sedimentacion: 4 } }
}
const partida = (estado: State, beta?: Partida['beta'], vistos: Record<string, boolean> = {}): Partida =>
  ({ estado, guardadoEn: 1.72e12, vistos, record: 0, logros: {}, ...(beta && { beta }) })
const ida = (p: Partida) => deserializar(serializar(p))
const vacio = (): Almacen => { const m = new Map<string, string>(); return { leer: (k) => m.get(k) ?? null, escribir: (k, v) => void m.set(k, v) } }

afterEach(() => { vi.useRealTimers(); juego.beta = undefined; juego.cinematica = '' })

describe('partida que llegó a 1e308 sin fundir', () => {
  it('queda en el fin de la Capa 1, sin marca y sin perder nada', () => {
    const s = enTope()
    const p = ida(partida(s))
    expect(p.beta).toBeUndefined()
    expect(avisarVueltaBeta(p)).toBe(false)
    expect(p.estado.cristales.eq(s.cristales)).toBe(true)
    expect(p.estado.infinitos).toBe(40)
    expect(finCapa1(p.estado)).toBe(true)
  })

  it('ve la puerta de la beta (Jugar beta), no el botón de fundir, y fundir no hace nada', () => {
    juego.s = juego.ver = enTope()
    expect(render(Beta).body).toContain('Jugar beta')
    vi.useFakeTimers()
    fundirYa()
    vi.advanceTimersByTime(FUNDICION_MS)
    expect(juego.s.fuego.fundiciones).toBe(0)
    expect(juego.cinematica).toBe('')
  })
})

describe('partida que ya fundió en la 2.0 (sin marca)', () => {
  it('queda marcada sola y conserva todo el fuego, la Red y los Cristales', () => {
    const s = fundida()
    const p = ida(partida(s))
    expect(p.beta?.codigo).toBe(CODIGO_AUTO)
    expect(p.estado.fuego).toEqual(s.fuego)
    expect([p.estado.red.memoria, p.estado.red.sedimentacion]).toEqual([4, 4])
    expect(p.estado.cristales.eq(s.cristales)).toBe(true)
    expect(ida(p).beta).toEqual(p.beta) // la marca queda en el guardado
  })

  it('el aviso sale una sola vez', () => {
    const p = ida(partida(fundida()))
    expect(avisarVueltaBeta(p)).toBe(true)
    expect(avisarVueltaBeta(ida({ ...p, vistos: { ...p.vistos, vueltaBeta: true } }))).toBe(false)
  })

  it('la marca automática no es un código de la puerta ni deja "volver a antes de la beta"', async () => {
    expect(await codigoValido(CODIGO_AUTO)).toBe(false)
    expect(leerAntesDeBeta(vacio())).toBeNull()
  })
})

describe('partida con código de beta', () => {
  it('conserva su código y su fuego, y no recibe el aviso', () => {
    const s = fundida()
    const p = ida(partida(s, MARCA))
    expect(p.beta).toEqual(MARCA)
    expect(p.estado.fuego).toEqual(s.fuego)
    expect(avisarVueltaBeta(p)).toBe(false)
  })

  it('en el fin de la Capa 1 ve Fundir, y funde', () => {
    juego.s = juego.ver = enTope()
    juego.beta = MARCA
    expect(render(Beta).body).not.toContain('Jugar beta')
    vi.useFakeTimers()
    fundirYa()
    vi.advanceTimersByTime(FUNDICION_MS)
    expect(juego.s.fuego.fundiciones).toBe(1)
  })
})

describe('juego público sin la Capa 2', () => {
  it('una partida real de mitad de Capa 1 no es beta ni tiene fuego', () => {
    const p = deserializar(MITAD_CAPA1)
    expect(p.beta).toBeUndefined()
    expect(p.estado.fuego).toEqual(estadoInicial().fuego)
  })

  it('un guardado público con fuego pero sin Fundiciones (editado a mano) juega sin él', () => {
    const s = fundida()
    const p = ida(partida({ ...s, fuego: { ...s.fuego, fundiciones: 0 } }))
    expect(p.beta).toBeUndefined()
    expect(p.estado.fuego).toEqual(estadoInicial().fuego)
  })

  it('sin la marca no se encienden nodos de fuego', () => {
    const f = fundida()
    const s = { ...f, red: { ...f.red, eco: 4 }, fuego: { ...f.fuego, brasas: 1e9 } }
    const id = 'eco'
    expect(puedeComprarFuego(s, id)).toBe(true)
    juego.s = juego.ver = s
    comprarFuegoYa(id)
    expect(juego.s).toBe(s)
    juego.beta = MARCA // con la marca, la misma compra sí se hace
    comprarFuegoYa(id)
    expect(juego.s.fuego.nodos).toContain(id)
  })
})
