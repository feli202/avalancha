// Pulido de la Capa 3, fase 4 (pulido/calor_temple.md 1–2, brasas.md): el calor de la pila, la Temperatura actual, máxima y de
// equilibrio, el golpe de las avalanchas gigantes y la migración de la Temperatura vieja. Contra sim_capa3.py (ref_capa3.py).
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG1, CFG3, INFINITO, calentar, calorPila, cascadaC, densidad, estadoInicial, golpeCalor, ignicion, milesK, produccion, tEquilibrio, tVieja, tick,
  type State,
} from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'
import REF from './fixtures/capa3_calor.json'

const i0 = estadoInicial()
const T0 = CFG3.temperatura.inicial
const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const conFuego = (s: State, f: Partial<State['fuego']>): State => ({ ...s, fuego: { ...s.fuego, fundiciones: 1, ...f } })
const partida = (estado: State): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, beta: MARCA })

describe('calor de la pila contra sim_capa3.py', () => {
  it.each(REF)('G 1e$granos_log10, Cascada $cascada: mismo Calor/s y misma Temperatura actual tras $dt s', (c) => {
    const s = conFuego({ ...i0, granos: 10 ** c.granos_log10, cascada: c.cascada }, { brasasTotales: c.Btot, tAct: c.Ta0, tMax: c.Tmax0 })
    expect(cascadaC(s)).toBeCloseTo(c.cascada * CFG1.cascada.c_por_nivel, 12)
    expect(tEquilibrio(s)).toBeCloseTo(c.Teq, 9)
    expect(calorPila(s)).toBeCloseTo(c.calor, 9)
    const t = calentar(s, c.dt)
    expect(t.tAct).toBeCloseTo(c.Ta, 9)
    expect(t.tMax).toBeCloseTo(c.Tmax, 9)
  })
})

describe('las tres temperaturas', () => {
  const caliente = conFuego({ ...i0, granos: 1e12, energia: new Decimal(1), colores: [5, 0, 0, 0], caudal: 3 }, { brasasTotales: 600 })
  it('la actual sube sola hacia la de equilibrio, sin pasarla; la máxima la sigue y nunca baja', () => {
    let s = caliente
    for (let k = 0; k < 600; k++) s = tick(s, 1)
    expect(s.fuego.tAct).toBeGreaterThan(T0)
    expect(s.fuego.tAct).toBeLessThanOrEqual(tEquilibrio(s))
    expect(s.fuego.tMax).toBe(s.fuego.tAct)
    // Una actual más baja que la máxima (como después de enfriar) no baja la máxima.
    const frio = tick({ ...s, fuego: { ...s.fuego, tAct: T0 } }, 1)
    expect(frio.fuego.tMax).toBe(s.fuego.tMax)
  })
  it('sin Fundiciones ni granos no hay calor', () => {
    expect(tick(conFuego(i0, { fundiciones: 0 }), 10).fuego.tAct).toBe(T0)
    expect(calorPila(caliente) > 0 && calorPila({ ...caliente, granos: 0 }) === 0).toBe(true)
  })
  it('la actual multiplica la producción × 10^(0,5 kK); la máxima suma a la Densidad e Ignición', () => {
    // todo el calor a la Red, para que el sector Pila no mueva la producción
    const t = { ...caliente, fuego: { ...caliente.fuego, tAct: 2300, tMax: 2300, repartos: [[0, 1, 0, 0, 0], [0, 1, 0, 0, 0], [0, 1, 0, 0, 0]] } }
    expect(milesK(t)).toBeCloseTo(2, 12)
    expect(produccion(t).div(produccion({ ...t, fuego: { ...t.fuego, tAct: T0 } })).log10()).toBeCloseTo(CFG3.pulido.temperatura.prod_exp * 2, 9)
    expect(densidad(t) - densidad({ ...t, fuego: { ...t.fuego, tMax: T0 } })).toBeCloseTo(2 * CFG3.temperatura.densidad_por_K * 1000, 9)
    expect(densidad(t)).toBe(densidad({ ...t, fuego: { ...t.fuego, tAct: T0 } })) // la Densidad no baja al enfriar
    expect(ignicion({ ...t, fuego: { ...t.fuego, tMax: CFG3.temperatura.ignicion } })).toBe(true)
    expect(ignicion({ ...t, fuego: { ...t.fuego, tAct: CFG3.temperatura.ignicion } })).toBe(false)
  })
  it('una avalancha gigante da un golpe de golpe_s segundos de calor al instante', () => {
    const g = golpeCalor(caliente)
    expect(g.fuego.tAct).toBeCloseTo(calentar(caliente, CFG3.pulido.calor.golpe_s).tAct, 12)
    expect(g.fuego.tAct).toBeGreaterThan(T0)
    expect(golpeCalor(conFuego(i0, { fundiciones: 0 }))).toEqual(conFuego(i0, { fundiciones: 0 }))
  })
})

describe('guardado', () => {
  const vieja = conFuego({ ...i0, cristales: INFINITO }, { brasasTotales: 600, fundiciones: 3, compresiones: 100 })
  it('la Temperatura vieja (con Esquirla de fuego) pasa a ser la máxima; la actual arranca en 300 K', () => {
    const d = JSON.parse(serializar(partida(vieja)))
    delete d.estado.fuego.tAct; delete d.estado.fuego.tMax; delete d.estado.fuego.temple
    d.estado.fuego.compras = { esquirla_fuego: 4, geoda: 0 } // de antes de la limpieza: sus niveles cuentan para la T vieja
    const s = deserializar(JSON.stringify(d)).estado
    expect(s.fuego.tMax).toBeCloseTo(tVieja(vieja, 4), 9)
    expect(s.fuego.tMax).toBeGreaterThan(tEquilibrio(vieja)) // nadie pierde: la vieja era más alta que el equilibrio nuevo
    expect([s.fuego.tAct, s.fuego.temple]).toEqual([T0, 0])
  })
  it('una partida nueva conserva las tres; valores imposibles se corrigen', () => {
    const p = { ...vieja, fuego: { ...vieja.fuego, tAct: 1500, tMax: 2000, temple: 7.5 } }
    expect(deserializar(serializar(partida(p))).estado.fuego).toMatchObject({ tAct: 1500, tMax: 2000, temple: 7.5 })
    const raro = { ...vieja, fuego: { ...vieja.fuego, tAct: 2500, tMax: 100, temple: -3 } }
    expect(deserializar(serializar(partida(raro))).estado.fuego).toMatchObject({ tAct: 2500, tMax: 2500, temple: 0 })
  })
  it('sin la marca de beta no hay fuego', () => {
    const d = JSON.parse(serializar(partida(vieja)))
    delete d.beta; d.estado.fuego.fundiciones = 0
    expect(deserializar(JSON.stringify(d)).estado.fuego).toMatchObject({ tAct: T0, tMax: T0 })
  })
})
