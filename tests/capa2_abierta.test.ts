// 2.0 (otra vez): la Capa 2 es para todos y no mira la marca de beta. La puerta queda armada pero apagada (BETA_ABIERTA)
// para la beta de la Capa 3. Las partidas marcadas en la beta o solas en la 2.1 (BRASAS22) siguen igual.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { render } from 'svelte/server'
import { INFINITO, estadoInicial, type State } from '../src/core'
import { BETA_ABIERTA } from '../src/guardado/beta'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica', calma: false }, avisoActivo: () => true, quieto: () => false, uiMs: () => 100 }))
const { FUNDICION_MS, comprarFuegoYa, fundirYa, juego } = await import('../src/ui/juego.svelte')
const { default: Beta } = await import('../src/ui/Beta.svelte')

const enTope = (): State => ({ ...estadoInicial(), infinitos: 40, cristales: INFINITO, cristalesTotales: INFINITO })
const fundida = (): State => {
  const s = enTope()
  return { ...s, fuego: { ...s.fuego, brasas: 7, brasasTotales: 30, fundiciones: 3, nodos: ['memoria', 'sedimentacion'] }, red: { ...s.red, memoria: 4, sedimentacion: 4 } }
}
const partida = (estado: State, beta?: Partida['beta']): Partida => ({ estado, guardadoEn: 1.72e12, vistos: {}, record: 0, logros: {}, ...(beta && { beta }) })
const ida = (p: Partida) => deserializar(serializar(p))

afterEach(() => { vi.useRealTimers(); juego.beta = undefined; juego.cinematica = '' })

describe('Capa 2 pública', () => {
  it('sin marca, en el tope: no hay puerta de la beta y fundir funde', () => {
    expect(BETA_ABIERTA).toBe(false)
    juego.s = juego.ver = enTope()
    expect(render(Beta).body).not.toContain('Jugar beta')
    vi.useFakeTimers()
    fundirYa()
    vi.advanceTimersByTime(FUNDICION_MS)
    expect(juego.s.fuego.fundiciones).toBe(1)
  })

  it('una partida sin marca que ya fundió no se marca y conserva su fuego', () => {
    const s = fundida()
    const p = ida(partida(s))
    expect(p.beta).toBeUndefined()
    expect(p.estado.fuego).toEqual(s.fuego)
  })

  it('una marcada sola en la 2.1 (BRASAS22) o con código sigue igual', () => {
    for (const marca of [{ codigo: 'BRASAS22', desde: 1.71e12 }, { codigo: 'ABCD2345', desde: 1.71e12 }]) {
      const p = ida(partida(fundida(), marca))
      expect(p.beta).toEqual(marca)
      expect(p.estado.fuego).toEqual(fundida().fuego)
    }
  })

  it('sin marca se encienden nodos de fuego', () => {
    const f = fundida()
    juego.s = juego.ver = { ...f, red: { ...f.red, eco: 4 }, fuego: { ...f.fuego, brasas: 1e9 } }
    comprarFuegoYa('eco')
    expect(juego.s.fuego.nodos).toContain('eco')
  })
})
