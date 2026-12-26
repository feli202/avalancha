// Capa 4: la Materia oscura y la Expansión (docs/capa4/endgame.md). Los números contra el simulador están en capa4_sim.test.ts.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG4, aciertoOscuro, apuntar, autoActivo, autoDisponible, avanzarOscura, canal, colapsar, corrimiento, entrarVacio, espacioNuevo, estadoInicial, estira, lugarOscuro, materiaOscura, mediciones, mejorarEspacio, puedeEspacio,
  tReq, tick, velocidadKepler, velocidadReal, type State,
} from '../src/core'
import { deserializar, serializar } from '../src/guardado/guardado'

const i0 = estadoInicial(), O = CFG4.oscura, X = CFG4.expansion
const partida = (elementos: number, x: Partial<State['estrella']> = {}): State => ({
  ...i0, energia: new Decimal(1e6), maxEnergia: new Decimal(1e6), caudal: 40, granos: 5000, infinitos: 3, cristales: new Decimal(1e5), cristalesTotales: new Decimal(1e6),
  fuego: { ...i0.fuego, fundiciones: 2, brasas: 50, brasasTotales: 100, tAct: 900, tMax: 900 },
  estrella: { ...i0.estrella, encendida: true, colapsos: 5, masa: 1e12, masaTotal: 1e12, elementos, cometa: 1e3, ...x },
})
const osc = (s: State) => s.estrella.oscura
const NUBE = O.nube_min * 60

describe('la Materia oscura', () => {
  it('la abre el Vanadio: antes no se junta, no se apunta y no hay Detectores', () => {
    const s = partida(22)
    expect([avanzarOscura(s, 1e5) === s, apuntar(s, 3) === s, puedeEspacio(s, 'oscura'), materiaOscura(s)]).toEqual([true, true, false, 0])
    expect(puedeEspacio(partida(23), 'oscura')).toBe(true)
  })
  it('apuntando justo, una nube dura `nube_min`; al vaciarse, la siguiente está lejos y hay que volver a buscar', () => {
    let s = apuntar(partida(23), lugarOscuro(0))
    s = avanzarOscura(s, NUBE * 0.99)
    expect([osc(s).n, osc(s).leida]).toEqual([0, true])
    s = avanzarOscura(s, NUBE * 0.02)
    expect([osc(s).n, osc(s).leida]).toEqual([1, false])
    for (let n = 0; n < 50; n++) {
      expect(lugarOscuro(n)).toBeGreaterThanOrEqual(O.donde[0]); expect(lugarOscuro(n)).toBeLessThanOrEqual(O.donde[1])
      expect(aciertoOscuro(n + 1, lugarOscuro(n))).toBeLessThan(0.01) // quedarse quieto no sirve
    }
  })
  it('da lo mismo en un paso que en muchos', () => {
    const s = apuntar(partida(23), lugarOscuro(0) + 0.3), una = avanzarOscura(s, 3000)
    let muchas = s
    for (let t = 0; t < 3000; t++) muchas = avanzarOscura(muchas, 1)
    expect(osc(muchas).n).toBe(osc(una).n)
    expect(osc(muchas).junta).toBeCloseTo(osc(una).junta, 6); expect(osc(muchas).queda).toBeCloseTo(osc(una).queda, 6)
  })
  it('refuerza al Pozo y a las resonancias, y sobrevive a los Colapsos', () => {
    const espacio = { ...i0.estrella.espacio, reloj: 0 }, orbitas = { ...i0.estrella.orbitas, cauce: { xp: 1e5, radio: 1, quieta: 0 }, cascada: { xp: 1e5, radio: 2 ** (2 / 3), quieta: 0 } }
    const s = partida(23, { espacio, orbitas, tVuelta: tReq(6) * 1.01 }), t = { ...s, estrella: { ...s.estrella, oscura: { ...osc(s), junta: 25 } } }
    expect(canal(t, 'T')).toBeGreaterThan(canal(s, 'T'))
    const c = colapsar(t)
    expect([c.estrella.colapsos, osc(c)]).toEqual([6, osc(t)])
  })
  it('el Seguimiento, del Manganeso, apunta solo; apagado, no', () => {
    expect(autoDisponible(partida(25), 'seguimiento')).toBe(false)
    const s = mejorarEspacio(partida(25), 'seguimiento')
    expect([s.estrella.espacio.niveles.seguimiento, autoDisponible(s, 'seguimiento'), autoActivo(s, 'seguimiento')]).toEqual([1, true, s.auto.seguimiento])
    const on = { ...s, auto: { ...s.auto, seguimiento: true } }, off = { ...s, auto: { ...s.auto, seguimiento: false } }
    expect(osc(avanzarOscura(on, NUBE * 5.5)).n).toBe(5)
    expect(osc(avanzarOscura(off, NUBE * 5.5)).n).toBe(0)
  })
  it('la curva: sin nube es la de Kepler, la nube la levanta de golpe desde su radio, y baja a medida que se vacía', () => {
    const s = partida(23), r = lugarOscuro(0), con = (o: Partial<State['estrella']['oscura']>) => ({ ...s, estrella: { ...s.estrella, oscura: { ...osc(s), ...o } } })
    expect(velocidadReal(con({ queda: 0 }), 3)).toBeCloseTo(velocidadKepler(3), 9)
    const salto = (x: State) => velocidadReal(x, r + 0.5) / velocidadKepler(r + 0.5) / (velocidadReal(x, r - 0.5) / velocidadKepler(r - 0.5))
    expect(salto(s)).toBeGreaterThan(1.2)
    expect(salto(con({ queda: 0.3 }))).toBeLessThan(salto(s))
    expect(salto(con({ junta: 30 }))).toBeGreaterThan(1.2) // con halo, la pista sigue estando
  })
  it('los Detectores miden más puntos y con menos error; siempre los mismos para la misma nube', () => {
    const s = partida(23), t = { ...s, estrella: { ...s.estrella, espacio: { ...s.estrella.espacio, niveles: { ...s.estrella.espacio.niveles, oscura: 5 } } } }
    const error = (x: State) => { const m = mediciones(x); return m.reduce((a, p) => a + p.error / p.v, 0) / m.length }
    expect(mediciones(s)).toEqual(mediciones(s))
    expect(mediciones(t).length).toBeGreaterThan(mediciones(s).length)
    expect(error(t)).toBeLessThan(error(s) / 2)
  })
})

describe('la Expansión', () => {
  it('la abre el Manganeso, corre con la vuelta y el Colapso la vuelve a cero', () => {
    expect(tick(partida(24), 60).estrella.expansion).toBe(0)
    const s = tick(partida(25, { tVuelta: tReq(6) * 1.01 }), 60)
    expect([s.estrella.expansion, corrimiento(s), colapsar(s).estrella.expansion]).toEqual([60, 60 / X.t0_s, 0])
  })
  it('adentro del Vacío no corre: la vuelta está congelada', () => { const s = partida(25, { expansion: 90 }); expect(tick(entrarVacio(s), 60).estrella.expansion).toBe(90) })
  it('cada minuto rinde menos que el anterior, pero nunca nada; la Radial y la constante de Hubble la multiplican', () => {
    const en = (expansion: number, x: Partial<State['estrella']> = {}) => espacioNuevo(partida(25, { expansion, ...x }))
    expect(en(1200) - en(600)).toBeLessThan(en(600)); expect(en(1200)).toBeGreaterThan(en(600))
    expect(en(600, { vacio: { ...i0.estrella.vacio, cifras: 4 } })).toBeCloseTo(en(600) * X.radial_x, 12)
    expect(espacioNuevo(mejorarEspacio(partida(25, { expansion: 600 }), 'hubble'))).toBeCloseTo(en(600) * 2, 12)
  })
  it('la grilla nunca pasa de su máximo', () => { expect(estira(partida(25))).toBe(1); expect(estira(partida(25, { expansion: 1e30 }))).toBe(X.radio_max) })
})

describe('el guardado', () => {
  it('una partida beta de antes de la Materia oscura entra en cero y no pierde nada', () => {
    const s = partida(25), d = JSON.parse(serializar({ estado: s, guardadoEn: 1, vistos: {}, record: 0, logros: {} }))
    delete d.estado.estrella.oscura; delete d.estado.estrella.expansion
    for (const k of ['oscura', 'seguimiento', 'hubble']) delete d.estado.estrella.espacio.niveles[k]
    const e = deserializar(JSON.stringify(d))!.estado.estrella
    expect([e.oscura, e.expansion, e.elementos, e.masa]).toEqual([i0.estrella.oscura, 0, 25, 1e12])
  })
  it('una editada no rompe nada', () => {
    const d = JSON.parse(serializar({ estado: partida(25), guardadoEn: 1, vistos: {}, record: 0, logros: {} }))
    Object.assign(d.estado.estrella, { expansion: -5, oscura: { junta: -3, n: 2.7, queda: 9, mira: 500, leida: false } })
    const e = deserializar(JSON.stringify(d))!.estado.estrella
    expect([e.expansion, e.oscura]).toEqual([0, { junta: 0, n: 2, queda: 1, mira: CFG4.planetas.radio_max, leida: false }])
  })
})
