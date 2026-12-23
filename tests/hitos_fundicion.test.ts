// Pulido de la Capa 3: los hitos de Fundición (docs/capa3/pulido/hitos_autocompradores.md). Uno por hito, el guardado (las
// partidas que ya tienen Fundiciones los tienen al cargar) y una vuelta entera jugada solo por los automáticos.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import REAL from '../docs/capa3/partidas/mi_partida_fin_capa2.txt?raw'
import {
  AUTOS, CFG1, CFG2, CFG3, HITOS, LISTA_HITOS, NODOS, NIVEL_MAX_RED, autoDisponible, autocomprar, comprarRedSolo, costoRedLog10, estadoInicial,
  fundir, infinito, maxCascada, maxMutacion, nivelRed, puedeComprarRed, proximoHito, tick, tieneHito, type Hito, type State,
} from '../src/core'
import { deserializar, importar, serializar, type Partida } from '../src/guardado/guardado'

const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const COMPRESIONES = CFG1.compresion.umbrales_log10.length
const i0 = estadoInicial()
/** Un estado con `f` Fundiciones hechas (y lo demás de una partida nueva). */
const con = (f: number, s: State = i0): State => ({ ...s, fuego: { ...s.fuego, fundiciones: f } })
const prender = (s: State, ...ks: string[]): State => ({ ...s, auto: { ...s.auto, ...Object.fromEntries(ks.map((k) => [k, true])) } })
/** La partida real de fin de la Capa 2 (1e308 Cristales totales) con `f` Fundiciones: lista para fundir. */
const real = (f: number) => con(f, importar(REAL).estado)
const partida = (estado: State): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, beta: MARCA })

describe('Hitos de Fundición: la escalera', () => {
  it('en orden, cada uno con su cantidad de Fundiciones del config', () => {
    expect(LISTA_HITOS).toEqual(Object.keys(CFG3.pulido.hitos))
    const n = LISTA_HITOS.map((h) => HITOS[h])
    expect(n).toEqual([...n].sort((a, b) => a - b))
  })
  it('se gana justo en su Fundición y no se pierde', () => {
    for (const h of LISTA_HITOS) {
      expect(tieneHito(con(HITOS[h] - 1), h)).toBe(false)
      expect(tieneHito(con(HITOS[h]), h)).toBe(true)
      expect(tieneHito(con(HITOS[h] + 100), h)).toBe(true)
    }
  })
  it('el próximo es el primero que falta', () => {
    expect(proximoHito(con(0))).toBe('red_auto')
    expect(proximoHito(con(4))).toBe('compresiones')
    expect(proximoHito(con(HITOS.bifurcaciones_auto))).toBeUndefined()
  })
})

describe('Hito 1: la Red hasta nv4 y el Infinito automático', () => {
  const rica = (f: number) => ({ ...con(f), cristales: Decimal.pow10(308), cristalesTotales: Decimal.pow10(308), escarcha: { ...i0.escarcha, abierta: true } })
  it('antes de la primera Fundición no hay ninguno de los dos', () => {
    expect(autoDisponible(con(0), 'red')).toBe(false)
    expect(autoDisponible(con(0), 'infinito')).toBe(false) // sin Memoria nv4
    expect(autoDisponible(con(1), 'red')).toBe(true)
    expect(autoDisponible(con(1), 'infinito')).toBe(true) // sin Memoria: desde el inicio de la vuelta
  })
  it('arranca apagado y, prendido, sube todos los nodos que puede hasta nv4 y no más', () => {
    expect(autocomprar(rica(1)).red).toEqual(rica(1).red)
    const s = autocomprar(prender(rica(1), 'red'))
    for (const id of Object.keys(NODOS)) expect(nivelRed(s, id)).toBe(NIVEL_MAX_RED)
    expect(Object.keys(NODOS).some((id) => puedeComprarRed(s, id))).toBe(false)
  })
  it('en buen orden: lo más barato primero (con la prioridad del bot)', () => {
    const pr = CFG2.red.prioridad_bot
    const s = { ...con(1), cristales: new Decimal(1e4) }
    const t = comprarRedSolo(s)
    const comprados = Object.keys(NODOS).filter((id) => nivelRed(t, id) > nivelRed(s, id))
    expect(comprados.length).toBeGreaterThan(0)
    // Lo que quedó sin comprar y se podía abrir no era más barato que lo comprado.
    const caro = Math.max(...comprados.map((id) => costoRedLog10(id, nivelRed(t, id) - 1) - (pr[id] ?? 0)))
    for (const id of Object.keys(NODOS)) if (puedeComprarRed({ ...t, cristales: Decimal.pow10(300) }, id) && nivelRed(t, id) === nivelRed(s, id))
      expect(costoRedLog10(id, nivelRed(t, id)) - (pr[id] ?? 0)).toBeGreaterThanOrEqual(caro - 1e-9)
  })
})

describe('Hito 2: Estratos (Permeabilidad y Presión) y los estratos abiertos', () => {
  it('los autocompradores, desde la 2.ª Fundición', () => {
    for (const k of ['estratos_perm', 'estratos_pres']) {
      expect(autoDisponible(con(HITOS.estratos_auto - 1), k)).toBe(false)
      expect(autoDisponible(con(HITOS.estratos_auto), k)).toBe(true)
    }
  })
  it('con el nodo Estratos, los 8 se abren llenos en el primer tick de la vuelta', () => {
    const s = tick(prender({ ...con(HITOS.estratos_auto), cristales: Decimal.pow10(60), cristalesTotales: Decimal.pow10(60) }, 'red'), 1)
    expect(nivelRed(s, 'estratos')).toBe(NIVEL_MAX_RED)
    expect(tick(s, 1).estratos.abiertos).toBe(CFG2.estratos.cantidad)
  })
})

describe('Hito 3: las mejoras de la Escarcha', () => {
  const escarcha = (f: number) => ({ ...con(f), escarcha: { ...i0.escarcha, abierta: true, esquirlas: 1e9 } })
  it('desde la 3.ª Fundición, con la Escarcha abierta (sin Deshielo automático)', () => {
    expect(autoDisponible(escarcha(HITOS.escarcha_auto - 1), 'escarcha_mejoras')).toBe(false)
    expect(autoDisponible(escarcha(HITOS.escarcha_auto), 'escarcha_mejoras')).toBe(true)
    expect(autoDisponible(con(HITOS.escarcha_auto), 'escarcha_mejoras')).toBe(false) // Escarcha cerrada: nada que comprar
  })
  it('compra con las Esquirlas', () => {
    const s = tick(escarcha(HITOS.escarcha_auto), 1)
    expect(Object.values(s.escarcha.mejoras).reduce((a, b) => a + b, 0)).toBeGreaterThan(0)
    expect(s.escarcha.esquirlas).toBeLessThan(1e9)
  })
})

describe('Hito 4: la Fundición automática', () => {
  it('desde la 4.ª Fundición, sin Memoria eterna; prendida funde sola en el tope', () => {
    expect(autoDisponible(con(HITOS.fundicion_auto - 1), 'fundicion')).toBe(false)
    expect(autoDisponible(con(HITOS.fundicion_auto), 'fundicion')).toBe(true)
    const s = prender(real(HITOS.fundicion_auto), 'fundicion')
    expect(tick(s, 0.1).fuego.fundiciones).toBe(HITOS.fundicion_auto + 1)
    expect(tick({ ...s, auto: { ...s.auto, fundicion: false } }, 0.1).fuego.fundiciones).toBe(HITOS.fundicion_auto) // apagada, no
  })
  it('con Memoria eterna sigue como antes (aunque falte el hito)', () => {
    const s = { ...con(1), fuego: { ...con(1).fuego, nodos: ['memoria'] } }
    expect(autoDisponible(s, 'fundicion')).toBe(true)
  })
})

describe('Hito 5: compresiones, Cascada y Mutaciones al máximo', () => {
  const al = (s: State) => {
    expect(s.compresiones).toBe(COMPRESIONES)
    expect(s.cascada).toBe(maxCascada(s))
    for (const n of Object.values(s.mutaciones)) expect(n).toBe(maxMutacion(s))
  }
  it('la Fundición que lo gana ya arranca así; la de antes, no', () => {
    al(fundir(real(HITOS.compresiones - 1)))
    const antes = fundir(real(HITOS.compresiones - 2))
    expect(antes.compresiones).toBe(0)
    expect(antes.cascada).toBe(0)
  })
  it('y cada Infinito de la vuelta', () => {
    const s = fundir(real(HITOS.compresiones))
    const t = infinito({ ...s, energia: Decimal.pow10(CFG1.infinito_log10), maxEnergia: Decimal.pow10(CFG1.infinito_log10) })
    expect(t.infinitos).toBe(s.infinitos + 1)
    al(t)
  })
})

describe('Hito 16: cada vuelta arranca con 1e50 Cristales', () => {
  it('desde la Fundición que lo gana', () => {
    const e = CFG3.pulido.hitos_cristales_log10
    expect(fundir(real(HITOS.cristales_1e50 - 2)).cristales.eq(0)).toBe(true)
    const s = fundir(real(HITOS.cristales_1e50 - 1))
    expect(s.cristales.log10()).toBeCloseTo(e, 9)
    expect(s.cristalesTotales.log10()).toBeCloseTo(e, 9)
  })
})

describe('Hitos de Fundición: guardado', () => {
  /** Un guardado de antes de los hitos: sin el interruptor de la Red. */
  const viejo = (s: State) => {
    const d = JSON.parse(serializar(partida(s)))
    delete d.estado.auto.red
    return JSON.stringify(d)
  }
  it('una partida con Fundiciones tiene sus hitos al cargar, con el interruptor nuevo apagado y nada perdido', () => {
    for (const f of [1, 3, 5, 16, 200]) {
      const antes = { ...real(f), fuego: { ...real(f).fuego, brasas: 77, brasasTotales: 99 } }
      const p = deserializar(viejo(antes))
      for (const h of LISTA_HITOS as Hito[]) expect(tieneHito(p.estado, h)).toBe(f >= HITOS[h])
      expect(p.estado.auto.red).toBe(false)
      expect(autoDisponible(p.estado, 'red')).toBe(true)
      expect(p.estado.fuego.brasas).toBe(77)
      expect(p.estado.fuego.fundiciones).toBe(f)
      expect(p.estado.red).toEqual(antes.red)
      expect(p.beta).toEqual(MARCA)
    }
  })
  it('sin Fundiciones no hay hitos; el interruptor de la Red se guarda y vuelve igual', () => {
    const p = deserializar(viejo(i0))
    for (const h of LISTA_HITOS) expect(tieneHito(p.estado, h)).toBe(false)
    expect(deserializar(serializar(partida(prender(con(1), 'red')))).estado.auto.red).toBe(true)
  })
})

describe('Una vuelta completa con los hitos 1–16, solo con los automáticos', () => {
  it('funde, arranca con todo lo de los hitos y vuelve a fundir sola', () => {
    // La partida real de fin de la Capa 2 con 15 Fundiciones, ningún nodo de fuego y la carga 2 de los Defectos (completos desde
    // el inicio de la vuelta: así se abre la Escarcha y con ella el anillo 3). Todos los automáticos prendidos.
    const r = real(HITOS.cristales_1e50 - 1)
    let s = fundir(prender({ ...r, fuego: { ...r.fuego, cargas: r.fuego.cargas.map(() => 2) } }, ...AUTOS))
    expect(s.fuego.fundiciones).toBe(HITOS.cristales_1e50)
    expect(s.cristales.log10()).toBeCloseTo(CFG3.pulido.hitos_cristales_log10, 9)
    expect(s.compresiones).toBe(COMPRESIONES)
    let t = 0, red4 = false, estratos = 0, escarcha = 0
    while (s.fuego.fundiciones === HITOS.cristales_1e50 && t < 6 * 3600) {
      s = tick(s, 1)
      t++
      red4 ||= Object.keys(NODOS).every((id) => nivelRed(s, id) === NIVEL_MAX_RED)
      estratos = Math.max(estratos, s.estratos.abiertos)
      escarcha = Math.max(escarcha, Object.values(s.escarcha.mejoras).reduce((a, b) => a + b, 0))
    }
    expect(s.fuego.fundiciones).toBe(HITOS.cristales_1e50 + 1) // la Fundición automática
    expect(red4).toBe(true) // la Red llegó entera a nv4
    expect(estratos).toBe(CFG2.estratos.cantidad)
    expect(escarcha).toBeGreaterThan(0)
    // La vuelta nueva arranca otra vez con los hitos.
    expect(s.cristales.log10()).toBeCloseTo(CFG3.pulido.hitos_cristales_log10, 9)
    expect(s.compresiones).toBe(COMPRESIONES)
  })
})
