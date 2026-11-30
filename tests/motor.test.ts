// Capa 2, fase 4: el Motor de Brasas, el reparto del calor y sus efectos (sectores Pila y Red), contra temperatura_motor.md.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG2, INFINITO, SECTORES, abiertos, calor, cristalesAlInfinito, elegirReparto, estadoInicial, etapaMotor, extraSector, moverBorde,
  desenrollar, fraccionAngulo, partes, ponerBorde, ponerParte, posBorde, ponerReparto, redLog10Motor, tEquilibrio, valor, type State,
} from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'

const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const conFuego = (s: State, f: Partial<State['fuego']>): State => ({ ...s, fuego: { ...s.fuego, ...f } })
/** Primera vuelta: una Fundición, 32 Brasas totales (~1.680 K), todo el calor en el reparto 0. */
const vuelta = (rep: number[], nodos: string[] = []) =>
  caliente(conFuego({ ...estadoInicial(), colores: [40, 30, 20, 10], coloresDesbloqueados: 4, infinitos: 3, energia: INFINITO }, { fundiciones: 1, brasasTotales: 32, nodos, repartos: [rep, [1, 0, 0, 0, 0], [0, 1, 0, 0, 0]], reparto: 0 }))
const caliente = (s: State): State => ({ ...s, fuego: { ...s.fuego, tAct: tEquilibrio(s), tMax: tEquilibrio(s) } })
const suma = (p: number[]) => p.reduce((a, b) => a + b, 0)
const PILA_RED = [true, true, false, false, false]

describe('reparto del calor', () => {
  it('las partes suman 1 entre los abiertos; los cerrados no cuentan; sin nada, todo a Pila', () => {
    expect(partes([1, 3, 5, 0, 0], PILA_RED)).toEqual([0.25, 0.75, 0, 0, 0])
    expect(partes([0, 0, 1, 1, 1], PILA_RED)).toEqual([1, 0, 0, 0, 0])
    expect(partes([-2, 1, 0, 0, 0], PILA_RED)).toEqual([0, 1, 0, 0, 0])
  })
  it('poner un porcentaje reparte el resto en proporción, o igual si los otros estaban en 0', () => {
    const ab = [true, true, true, true, false]
    const p = ponerParte([0.5, 0.3, 0.2, 0, 0], 0, 0.75, ab)
    expect(p[0]).toBe(0.75); expect(p[1]).toBeCloseTo(0.15, 12); expect(p[2]).toBeCloseTo(0.1, 12); expect(p[3]).toBe(0)
    const q = ponerParte([1, 0, 0, 0, 0], 0, 0.4, ab)
    expect(q.map((x) => +x.toFixed(9))).toEqual([0.4, 0.2, 0.2, 0.2, 0])
    expect(suma(ponerParte([1, 0, 0, 0, 0], 1, 7, ab))).toBeCloseTo(1, 12) // se recorta a 0–1
    expect(ponerParte([0.3, 0.7, 0, 0, 0], 0, 0.5, [true, false, false, false, false])).toEqual([1, 0, 0, 0, 0]) // solo uno abierto
  })
  it('arrastrar un borde pasa calor entre dos vecinos sin salirse de 0–1', () => {
    const p = moverBorde([0.6, 0.4, 0, 0, 0], 1, 0, 0.1, PILA_RED)
    expect(p[0]).toBeCloseTo(0.5, 12); expect(p[1]).toBeCloseTo(0.5, 12)
    expect(moverBorde([0.6, 0.4, 0, 0, 0], 1, 0, 5, PILA_RED)).toEqual([0, 1, 0, 0, 0])
    expect(moverBorde([0.6, 0.4, 0, 0, 0], 1, 0, -5, PILA_RED)).toEqual([1, 0, 0, 0, 0])
  })
  it('control circular: el ángulo del puntero (atan2 desde el centro) da la fracción, 0 arriba y en el sentido del reloj', () => {
    expect(fraccionAngulo(0, -10)).toBeCloseTo(0, 12) // arriba
    expect(fraccionAngulo(10, 0)).toBeCloseTo(0.25, 12) // derecha
    expect(fraccionAngulo(0, 10)).toBeCloseTo(0.5, 12) // abajo
    expect(fraccionAngulo(-10, 0)).toBeCloseTo(0.75, 12) // izquierda
    expect(fraccionAngulo(-0.001, -10)).toBeGreaterThan(0.99) // apenas a la izquierda de arriba: casi 1, nunca negativo
    // El % sale del ángulo: con Pila y Red, el borde en 3/8 de vuelta deja 38 % a Pila (y no depende de dónde estaba).
    const p = ponerBorde([0.9, 0.1, 0, 0, 0], 0, 1, fraccionAngulo(Math.SQRT1_2, Math.SQRT1_2), PILA_RED)
    expect(p[0]).toBeCloseTo(0.375, 12); expect(p[1]).toBeCloseTo(0.625, 12)
    expect(ponerBorde(p, 0, 1, 0.375, PILA_RED)).toEqual(p) // el mismo puntero dos veces no suma nada (el error de antes)
    // Con tres abiertos el borde del medio se mide desde arriba: Pila 0,2 + Red 0,3 ⇒ en 0,5; moverlo a 0,6 pasa 0,1 de Estratos a Red.
    const ab3 = [true, true, true, false, false]
    expect(posBorde([0.2, 0.3, 0.5, 0, 0], 1, ab3)).toBeCloseTo(0.5, 12)
    expect(ponerBorde([0.2, 0.3, 0.5, 0, 0], 1, 2, 0.6, ab3).map((x) => +x.toFixed(9))).toEqual([0.2, 0.4, 0.4, 0, 0])
  })
  it('control circular: topes, dar la vuelta no salta de 100 % a 0 % ni de 0 % a 100 %', () => {
    expect(desenrollar(0.98, 0.02)).toBeCloseTo(-0.02, 12) // pasar por arriba hacia la izquierda sigue siendo "antes de 0"
    expect(desenrollar(0.02, 0.97)).toBeCloseTo(1.02, 12)
    expect(desenrollar(0.4, 0.35)).toBeCloseTo(0.4, 12)
    // Arrastrar Pila hasta casi 100 % y seguir de largo por arriba: queda en 100 % y no vuelve a 0.
    let rep = [0.5, 0.5, 0, 0, 0], antes = posBorde(rep, 0, PILA_RED)
    for (const f of [0.7, 0.9, 0.99, 0.02, 0.1, 0.3, 0.45]) { antes = desenrollar(f, antes); rep = ponerBorde(rep, 0, 1, antes, PILA_RED) }
    expect(rep).toEqual([1, 0, 0, 0, 0])
    // Volviendo por el mismo camino, recién al cruzar arriba de nuevo empieza a bajar.
    for (const f of [0.3, 0.1, 0.02]) { antes = desenrollar(f, antes); rep = ponerBorde(rep, 0, 1, antes, PILA_RED) }
    expect(rep).toEqual([1, 0, 0, 0, 0])
    for (const f of [0.95, 0.8]) { antes = desenrollar(f, antes); rep = ponerBorde(rep, 0, 1, antes, PILA_RED) }
    expect(rep[0]).toBeCloseTo(0.8, 12)
    // Lo mismo hacia 0 %: pasar de largo por arriba hacia la izquierda deja 0 %.
    for (const f of [0.4, 0.1, 0.98, 0.8, 0.6]) { antes = desenrollar(f, antes); rep = ponerBorde(rep, 0, 1, antes, PILA_RED) }
    expect(rep).toEqual([0, 1, 0, 0, 0])
    // Un borde del medio no pasa a sus vecinos: Red no puede quedar negativa ni comerse a Pila.
    const ab3 = [true, true, true, false, false]
    expect(ponerBorde([0.2, 0.3, 0.5, 0, 0], 1, 2, 0.1, ab3)).toEqual(partes([0.2, 0, 0.8, 0, 0], ab3))
    expect(ponerBorde([0.2, 0.3, 0.5, 0, 0], 1, 2, 1.3, ab3).map((x) => +x.toFixed(9))).toEqual([0.2, 0.8, 0, 0, 0])
  })
  it('3 repartos guardados: editar cambia solo el activo, cambiar es un toque', () => {
    let s = vuelta([1, 0, 0, 0, 0])
    s = ponerReparto(elegirReparto(s, 2), [0.2, 0.8, 0, 0, 0])
    expect(s.fuego.reparto).toBe(2)
    expect(s.fuego.repartos).toEqual([[1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [0.2, 0.8, 0, 0, 0]])
    expect(elegirReparto(s, 3).fuego.reparto).toBe(2) // no existe
  })
})

describe('sectores y etapas', () => {
  it('sin Fundición el Motor está cerrado; después abren Pila y Red, y cada fuego abre su sector', () => {
    expect(etapaMotor(estadoInicial())).toBe(0)
    expect(abiertos(estadoInicial())).toEqual([false, false, false, false, false])
    expect(etapaMotor(vuelta([1, 0, 0, 0, 0]))).toBe(1)
    expect(abiertos(vuelta([1, 0, 0, 0, 0]))).toEqual(PILA_RED)
    expect(etapaMotor(vuelta([1, 0, 0, 0, 0], ['estratos', 'frio']))).toBe(3)
    expect(etapaMotor(vuelta([1, 0, 0, 0, 0], ['estratos', 'frio', 'engarces']))).toBe(4)
  })
  it('calor h = parte × (T − 300) / 1000', () => {
    const s = vuelta([0.25, 0.75, 0, 0, 0])
    const kK = (s.fuego.tAct - 300) / 1000 // reparte la Temperatura actual
    expect(calor(s, 'pila')).toBeCloseTo(0.25 * kK, 12)
    expect(calor(s, 'red')).toBeCloseTo(0.75 * kK, 12)
    expect(calor(s, 'estratos')).toBe(0)
    expect(SECTORES.reduce((a, k) => a + calor(s, k), 0)).toBeCloseTo(kK, 12)
  })
})

describe('efectos desde config_capa2.json', () => {
  it('Pila: colores y cauce en log10 V × (1 + 1,2 h)', () => {
    const fria = vuelta([0, 1, 0, 0, 0]), pila = vuelta([1, 0, 0, 0, 0])
    const x = 1 + CFG2.motor.efecto.pila * calor(pila, 'pila')
    expect(extraSector(pila, 'pila')).toBeCloseTo(x, 12)
    expect(valor(pila).log10()).toBeCloseTo(valor(fria).log10() * x, 6) // sin anillos, cascada ni Eco: V son solo los colores
  })
  it('Red: Cristales por Infinito × 10^h', () => {
    const grande = (s: State): State => ({ ...s, red: { ...s.red, ruptura: 4, cristalografia: 4, cristalografia2: 4 }, defectos: { completos: ['vacancia', 'dislocacion', 'macla', 'impureza'], actual: '', reintento: {} } }) // pasado 1e6: sin redondeo a enteros
    const fria = grande(vuelta([1, 0, 0, 0, 0])), red = grande(vuelta([0, 1, 0, 0, 0]))
    expect(cristalesAlInfinito(fria).log10()).toBeGreaterThan(6)
    expect(redLog10Motor(red)).toBeCloseTo(CFG2.motor.efecto.red * calor(red, 'red'), 12)
    expect(cristalesAlInfinito(red).log10() - cristalesAlInfinito(fria).log10()).toBeCloseTo(redLog10Motor(red), 6)
  })
  it('sin fuego (el juego público) nada cambia', () => {
    const s = { ...estadoInicial(), colores: [40, 30, 20, 10], infinitos: 3, energia: Decimal.pow10(400) }
    expect(extraSector(s, 'pila')).toBe(1)
    expect(redLog10Motor(s)).toBe(0)
  })
})

describe('guardado del reparto', () => {
  const partida = (estado: State, beta = true): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, ...(beta && { beta: MARCA }) })
  const sinFundir = (s: State): State => ({ ...s, fuego: { ...s.fuego, fundiciones: 0 } }) // 2.1: una pública que ya fundió queda marcada sola
  it('ida y vuelta en la beta', () => {
    const s = elegirReparto(vuelta([0.3, 0.7, 0, 0, 0]), 1)
    expect(deserializar(serializar(partida(s))).estado.fuego).toEqual(s.fuego)
  })
  it('una partida de la fase 3 (sin repartos) migra con los de config', () => {
    const viejo = JSON.parse(serializar(partida(vuelta([1, 0, 0, 0, 0]))))
    delete viejo.estado.fuego.repartos; delete viejo.estado.fuego.reparto
    const f = deserializar(JSON.stringify(viejo)).estado.fuego
    expect(f.repartos).toEqual(CFG2.motor.repartos_iniciales)
    expect(f.reparto).toBe(0)
    expect(f.brasasTotales).toBe(32)
  })
  it('valores rotos se sanean (negativos a 0, más de 1 a 1, reparto fuera de rango)', () => {
    const viejo = JSON.parse(serializar(partida(vuelta([1, 0, 0, 0, 0]))))
    viejo.estado.fuego.repartos[0] = [-1, 9, 0.5, 0, 0]; viejo.estado.fuego.reparto = 7
    const f = deserializar(JSON.stringify(viejo)).estado.fuego
    expect(f.repartos[0]).toEqual([0, 1, 0.5, 0, 0])
    expect(f.reparto).toBe(2)
  })
  it('sin la marca de beta, los repartos de una partida nueva', () => {
    const f = deserializar(serializar(partida(sinFundir(ponerReparto(vuelta([0, 1, 0, 0, 0]), [0, 1, 0, 0, 0])), false))).estado.fuego
    expect(f).toEqual(estadoInicial().fuego)
  })
})
