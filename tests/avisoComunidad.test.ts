// El pop-up de comunidad: sale a la 1 h y a las 2 h de juego activo, a las 3 h el de las donaciones, nunca una cuarta vez, y la cuenta va en el guardado.
import { describe, expect, it } from 'vitest'
import { estadoInicial } from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'
import { CADA_S, VECES, avisoVacio, contar, esApoyo, leerAviso, mostrado, toca, type AvisoComunidad } from '../src/ui/avisoComunidad'

/** Lo que hace PopComunidad.svelte cada segundo de juego activo; `libre(t)` = no hay otro cartel en el segundo t. */
function jugar(a: AvisoComunidad, segundos: number, salidas: number[], libre = (_t: number) => true) {
  for (let i = 0; i < segundos; i++) {
    if (a.vistas.length >= VECES) break
    a = contar(a)
    if (toca(a) && libre(a.jugado)) (a = mostrado(a)), salidas.push(a.jugado)
  }
  return a
}

const partida = (comunidad?: AvisoComunidad): Partida =>
  ({ estado: estadoInicial(), guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, ...(comunidad && { comunidad }) })
const recargar = (p: Partida) => deserializar(serializar(p))

describe('pop-up de comunidad', () => {
  it('sale a la 1 h, a las 2 h y a las 3 h de juego, y nunca una cuarta vez; el tercero es el de las donaciones', () => {
    const salidas: number[] = []
    const a = jugar(avisoVacio(), 100 * 3600, salidas)
    expect(salidas).toEqual([CADA_S, 2 * CADA_S, 3 * CADA_S])
    expect(a.vistas).toEqual([3600, 7200, 10800])
    expect(esApoyo(a)).toBe(true)
    expect(esApoyo({ ...a, vistas: [3600, 7200] })).toBe(false)
    expect(toca({ ...a, jugado: 1e9 })).toBe(false)
  })

  it('no sale antes de la hora', () => {
    const salidas: number[] = []
    jugar(avisoVacio(), CADA_S - 1, salidas)
    expect(salidas).toEqual([])
  })

  it('si otro cartel la demora, la siguiente espera una hora desde la anterior', () => {
    const salidas: number[] = []
    jugar(avisoVacio(), 5 * 3600, salidas, (t) => t >= 4000)
    expect(salidas).toEqual([4000, 4000 + CADA_S, 4000 + 2 * CADA_S])
  })

  it('sobrevive a recargar: la cuenta y las veces van en el guardado', () => {
    const salidas: number[] = []
    let a = jugar(avisoVacio(), 5000, salidas)
    expect(salidas).toEqual([3600])
    a = recargar(partida(a)).comunidad!
    expect(a).toEqual({ jugado: 5000, vistas: [3600] })
    a = jugar(a, 10 * 3600, salidas)
    expect(salidas).toEqual([3600, 7200, 10800])
    // Ya salió tres veces: después de recargar tampoco vuelve.
    a = recargar(partida(a)).comunidad!
    jugar(a, 10 * 3600, salidas)
    expect(salidas).toEqual([3600, 7200, 10800])
  })

  it('migración: un guardado de antes arranca de cero sin perder nada de la partida', () => {
    const vieja = partida()
    const leida = recargar(vieja)
    expect(leida.comunidad).toBeUndefined() // juego.svelte.ts: `p.comunidad ?? avisoVacio()`
    expect(recargar(partida(avisoVacio())).comunidad).toEqual({ jugado: 0, vistas: [] })
    expect(leida.estado.tiempoTotal).toBe(vieja.estado.tiempoTotal)
    expect(leida.record).toBe(vieja.record)
  })

  it('un guardado roto o editado no deja valores imposibles', () => {
    expect(leerAviso({ jugado: -5, vistas: 'x' })).toEqual({ jugado: 0, vistas: [] })
    expect(leerAviso({ jugado: NaN, vistas: [1, 2, 3, 4] })).toEqual({ jugado: 0, vistas: [1, 2, 3] })
    expect(leerAviso(null)).toEqual(avisoVacio())
  })
})
