// Capa 2 (beta): autocomprador de Permeabilidad y Presión de los estratos. Se abre en la 2.ª Fundición, un interruptor por
// mejora, deja Cristales para la Red y las partidas de antes lo reciben al cargar sin perder nada.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import { CFG1, HITOS, autoActivo, autoDisponible, autocomprar, costoMejoraLog10, encenderTodo, estadoInicial, type State } from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'

const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const N = HITOS.estratos_auto
const AUTOS_BETA = ['estratos_perm', 'estratos_pres']
/** Una vuelta con los 8 estratos abiertos, Cristales de sobra y `fundiciones` Fundiciones hechas. */
const vuelta = (fundiciones: number, cristales = '1e60'): State => {
  const s = estadoInicial()
  return {
    ...s, cristales: new Decimal(cristales), cristalesTotales: new Decimal(cristales), red: { ...s.red, estratos: 1 },
    estratos: { ...s.estratos, abiertos: 8, s: s.estratos.s.map((_, k) => 20 - k) }, fuego: { ...s.fuego, fundiciones },
  }
}
const prender = (s: State, ...ks: string[]): State => ({ ...s, auto: { ...s.auto, ...Object.fromEntries(ks.map((k) => [k, true])) } })
const partida = (estado: State): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, beta: MARCA })

describe('Autocomprador de Estratos: desbloqueo', () => {
  it(`se abre con la Fundición número ${N}, no antes`, () => {
    for (const k of AUTOS_BETA) {
      expect(autoDisponible(vuelta(0), k)).toBe(false)
      expect(autoDisponible(vuelta(N - 1), k)).toBe(false)
      expect(autoDisponible(vuelta(N), k)).toBe(true)
      expect(autoDisponible(vuelta(N + 5), k)).toBe(true)
    }
  })
  it('arranca apagado: sin la marca de beta nadie lo prende y no compra nada', () => {
    const s = vuelta(N)
    for (const k of AUTOS_BETA) expect(autoActivo(s, k)).toBe(false)
    expect(autocomprar(s).estratos).toEqual(s.estratos)
  })
})

describe('Autocomprador de Estratos: interruptores', () => {
  it('Permeabilidad prendida sube solo Permeabilidad, el estrato más barato primero, y deja Cristales para la Red', () => {
    const s = autocomprar(prender(vuelta(N), 'estratos_perm'))
    expect(s.estratos.perm.every((n) => n > 0)).toBe(true)
    expect(s.estratos.pres).toEqual(vuelta(N).estratos.pres)
    // paró por el margen: lo próximo más barato cuesta más que Cristales / 10^umbral
    const prox = Math.min(...s.estratos.perm.map((L, k) => costoMejoraLog10('perm', k, L)))
    expect(prox + CFG1.autocompradores_umbral_log10).toBeGreaterThan(s.cristales.log10())
    expect(s.cristales.log10()).toBeGreaterThan(59) // gastó menos de una décima por compra
  })
  it('Presión prendida sube solo Presión', () => {
    const s = autocomprar(prender(vuelta(N), 'estratos_pres'))
    expect(s.estratos.pres.every((n) => n > 0)).toBe(true)
    expect(s.estratos.perm).toEqual(vuelta(N).estratos.perm)
  })
  it('prendido pero antes de la 2.ª Fundición no compra', () => {
    const s = prender(vuelta(N - 1), ...AUTOS_BETA)
    expect(autocomprar(s).estratos).toEqual(s.estratos)
  })
  it('"Encender todo" solo los toca en una partida beta', () => {
    expect(AUTOS_BETA.map((k) => encenderTodo(vuelta(N), true).auto[k])).toEqual([false, false])
    expect(AUTOS_BETA.map((k) => encenderTodo(vuelta(N), true, true).auto[k])).toEqual([true, true])
    expect(AUTOS_BETA.map((k) => encenderTodo(vuelta(N - 1), true, true).auto[k])).toEqual([false, false]) // todavía cerrados
  })
})

describe('Autocomprador de Estratos: guardado', () => {
  /** Un guardado de antes de este cambio: sin los dos interruptores. */
  const viejo = (s: State) => {
    const d = JSON.parse(serializar(partida(s)))
    for (const k of AUTOS_BETA) delete d.estado.auto[k]
    return JSON.stringify(d)
  }
  it(`una partida con ${N} o más Fundiciones lo tiene desbloqueado al cargar, apagado, sin perder progreso`, () => {
    const antes = { ...vuelta(N + 1), estratos: { ...vuelta(N + 1).estratos, perm: [5, 4, 3, 2, 1, 0, 0, 0], pres: [1, 1, 1, 1, 1, 1, 1, 1] } }
    const p = deserializar(viejo(antes))
    for (const k of AUTOS_BETA) {
      expect(p.estado.auto[k]).toBe(false)
      expect(autoDisponible(p.estado, k)).toBe(true)
    }
    expect(p.estado.estratos).toEqual(antes.estratos)
    expect(p.estado.fuego.fundiciones).toBe(N + 1)
    expect(p.estado.cristales.eq(antes.cristales)).toBe(true)
    expect(p.beta).toEqual(MARCA)
  })
  it('con menos Fundiciones queda cerrado', () => {
    for (const k of AUTOS_BETA) expect(autoDisponible(deserializar(viejo(vuelta(N - 1))).estado, k)).toBe(false)
  })
  it('los interruptores se guardan y vuelven igual', () => {
    const s = prender(vuelta(N), 'estratos_pres')
    const p = deserializar(serializar(partida(s)))
    expect(p.estado.auto.estratos_pres).toBe(true)
    expect(p.estado.auto.estratos_perm).toBe(false)
  })
})
