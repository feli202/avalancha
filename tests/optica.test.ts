// Pulido de la Capa 2, fase 6 (pulido/optica.md): la Óptica. Costos, Lupa, Prisma, Espejo y Lente contra sim_capa2.py
// (ref_capa2.py → fixtures/capa2_optica.json); compras, el Espejo apuntado, la Lupa sola (hito), Flujo, Qué te frena y guardado.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG2, ESPEJABLES, HITOS, PIEZAS, SECTORES, apuntarEspejo, autoDisponible, calor, comprarPieza, costoOptica, crecimientoEscarcha, densidadFuego,
  estadoInicial, flujo, frenos, fuerzaFuego, magma, piezaAbierta, ponerLupa, prismaX, puedeComprarPieza, tEfectiva, tick, type PiezaOptica, type State,
} from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'
import REF from './fixtures/capa2_optica.json'

const i0 = estadoInicial()
const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const conFuego = (s: State, f: Partial<State['fuego']>): State => ({ ...s, fuego: { ...s.fuego, fundiciones: 1, ...f } })
const niveles = (o: Partial<Record<PiezaOptica, number>>) => ({ ...i0.fuego.optica, ...o })
const partida = (estado: State): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, beta: MARCA })

describe('contra sim_capa2.py', () => {
  it.each(PIEZAS)('costos de %s (Vidrio, Brasas y Esquirlas)', (p) => {
    const c = REF.costos[p].map((_, L) => { const x = costoOptica(p, L); return [x.vidrioLog10, x.brasas, x.esquirlasLog10] })
    expect(c).toEqual(REF.costos[p])
  })
  it.each(REF.calor)('calor de cada sector: $nombre', (c) => {
    const rep = SECTORES.map((k) => (c.reparto as Record<string, number>)[k] ?? 0)
    const s = conFuego(i0, { brasasTotales: c.Btot, nodos: ['estratos', 'frio', 'engarces'], tAct: c.Ta, tMax: c.Ta, pico: c.Ta,
      repartos: [rep, rep, rep], lupa: c.lupa, optica: niveles({ lupa: c.nivel }) })
    for (const k of SECTORES) expect(calor(s, k)).toBeCloseTo((c.calor as Record<string, number>)[k], 12)
  })
  it.each(REF.tef)('Lente y Prisma: $nombre', (c) => {
    const s = conFuego(i0, { nodos: ['frio'], enfriando: c.enfriando, tAct: c.Ta, pico: c.pico, tMax: c.pico, optica: niveles({ lente: c.lente, prisma: c.prisma }) })
    expect(tEfectiva(s)).toBeCloseTo(c.Tef, 9)
    expect(prismaX(s)).toBeCloseTo(c.prisma_x, 12)
  })
  it.each(REF.densidad)('Densidad con el Espejo nv$espejo en Densidad ígnea', (c) => {
    const s = conFuego(i0, { nodos: ['compactacion', 'ruptura'], tMax: c.Tmax, optica: niveles({ espejo: c.espejo }), espejo: 'compactacion' })
    expect(densidadFuego(s)).toBeCloseTo(c.densidad, 12)
  })
})

describe('comprar', () => {
  const rico = conFuego({ ...i0, escarcha: { ...i0.escarcha, esquirlas: 1e30 } }, { nodos: ['estratos'], vidrio: Decimal.pow10(100), brasas: 1000 })
  it('cada pieza se abre con lo suyo: Horno, Temple 5, Fusión del Infinito, Escarcha eterna', () => {
    expect(PIEZAS.map((p) => piezaAbierta(rico, p))).toEqual([false, true, false, false])
    expect(piezaAbierta({ ...i0 }, 'prisma')).toBe(false) // sin El Horno, nada
    const todo = conFuego(rico, { nodos: ['estratos', 'ruptura', 'frio'], temple: CFG2.pulido.temple.umbrales[0] })
    expect(PIEZAS.every((p) => piezaAbierta(todo, p))).toBe(true)
  })
  it('cobra Vidrio, Brasas (Espejo) y Esquirlas (Lente) y sube un nivel', () => {
    const s = conFuego(rico, { nodos: ['estratos', 'ruptura', 'frio'] })
    const e = comprarPieza(s, 'espejo')
    expect(e.fuego.optica.espejo).toBe(1)
    expect(e.fuego.brasas).toBe(1000 - REF.costos.espejo[0][1]!)
    expect(e.fuego.vidrio.log10()).toBeCloseTo(Math.log10(1e100 - 10 ** REF.costos.espejo[0][0]!), 9)
    const l = comprarPieza(s, 'lente')
    expect(l.escarcha.esquirlas).toBeCloseTo(1e30 - 10 ** REF.costos.lente[0][2]!, -14)
    expect(l.fuego.optica.lente).toBe(1)
  })
  it('sin Vidrio, Brasas o Esquirlas no compra', () => {
    const s = conFuego(rico, { nodos: ['estratos', 'ruptura', 'frio'] })
    expect(puedeComprarPieza({ ...s, fuego: { ...s.fuego, vidrio: new Decimal(1) } }, 'prisma')).toBe(false)
    expect(comprarPieza({ ...s, fuego: { ...s.fuego, brasas: 5 } }, 'espejo').fuego.optica.espejo).toBe(0)
    expect(comprarPieza({ ...s, escarcha: { ...s.escarcha, esquirlas: 10 } }, 'lente').fuego.optica.lente).toBe(0)
  })
})

describe('Espejo', () => {
  const s = conFuego(i0, { nodos: ['estratos', 'ruptura', 'presion', 'sedimentacion'], tAct: 2300, optica: niveles({ espejo: 3 }) })
  it('se apunta solo a un nodo con fuego y efecto con número', () => {
    expect(apuntarEspejo(s, 'presion').fuego.espejo).toBe('presion')
    expect(apuntarEspejo(s, 'sedimentacion')).toBe(s) // Lecho infinito: sí o no
    expect(apuntarEspejo(s, 'germen')).toBe(s) // sin su fuego
    const sinEspejo = conFuego(s, { optica: niveles({}) })
    expect(apuntarEspejo(sinEspejo, 'presion')).toBe(sinEspejo) // sin Espejo comprado
    expect(ESPEJABLES).not.toContain('ruptura2')
  })
  it('copia 0,5 + 0,1 × (nivel − 1) del efecto: Magma con nv3', () => {
    const a = apuntarEspejo(s, 'presion'), f = CFG2.pulido.optica.espejo
    expect(fuerzaFuego(a, 'presion')).toBeCloseTo(1 + f.base + 2 * f.fuerza_paso, 12)
    expect(magma(a) - 1).toBeCloseTo((magma(s) - 1) * fuerzaFuego(a, 'presion'), 12)
    expect(fuerzaFuego(a, 'germen')).toBe(0)
  })
})

describe('Lente de hielo', () => {
  it('la Escarcha eterna recibe el calor de la actual de verdad, no el que guarda la Lente', () => {
    const s = conFuego({ ...i0, escarcha: { ...i0.escarcha, abierta: true, logX: 50 } }, { brasasTotales: 600, nodos: ['frio'], tAct: 900, pico: 3000, tMax: 3000, enfriando: true })
    expect(crecimientoEscarcha(conFuego(s, { optica: niveles({ lente: 6 }) }))).toBeCloseTo(crecimientoEscarcha(s), 12)
    expect(tEfectiva(conFuego(s, { optica: niveles({ lente: 6 }) }))).toBeGreaterThan(900)
  })
})

describe('Lupa', () => {
  it('ponerla en otro sector mueve el calor concentrado', () => {
    const rep = [0.5, 0.5, 0, 0, 0]
    const s = conFuego(i0, { brasasTotales: 600, tAct: 2000, repartos: [rep, rep, rep], optica: niveles({ lupa: 4 }) })
    const r = ponerLupa(s, 'red')
    expect(calor(r, 'red') / calor(s, 'red')).toBeCloseTo((1 + 0.3 * 2) / 0.9, 12)
  })
  it(`se mueve sola con el hito de ${HITOS.lupa_auto} Fundiciones: Pila antes del primer Infinito, después el sector con más calor`, () => {
    const rep = [0.2, 0.5, 0.3, 0, 0]
    let s = conFuego({ ...i0, energia: new Decimal(1) }, { fundiciones: HITOS.lupa_auto - 1, nodos: ['estratos'], repartos: [rep, rep, rep], lupa: 'estratos', optica: niveles({ lupa: 1 }) })
    s = { ...s, auto: { ...s.auto, lupa: true } }
    expect(autoDisponible(s, 'lupa')).toBe(false)
    expect(tick(s, 0.1).fuego.lupa).toBe('estratos')
    s = conFuego(s, { fundiciones: HITOS.lupa_auto })
    expect(autoDisponible(s, 'lupa')).toBe(true)
    expect(autoDisponible(conFuego(s, { optica: niveles({}) }), 'lupa')).toBe(false) // sin Lupa comprada
    expect(tick(s, 0.1).fuego.lupa).toBe('pila')
    expect(tick({ ...s, infinitos: 1 }, 0.1).fuego.lupa).toBe('red')
    expect(tick({ ...s, infinitos: 1, auto: { ...s.auto, lupa: false } }, 0.1).fuego.lupa).toBe('estratos')
  })
})

describe('Motor: Flujo y Qué te frena', () => {
  const rep = [0.5, 0, 0, 0.5, 0] // con parte para la Escarcha y lejos del equilibrio: sin los otros avisos
  const s = conFuego(i0, { nodos: ['estratos', 'ruptura', 'frio'], temple: 10, vidrio: Decimal.pow10(8), brasas: 0, brasasTotales: 600, repartos: [rep, rep, rep] })
  it('el Vidrio, las Brasas y las Esquirlas suman su gasto en la Óptica', () => {
    const f = Object.fromEntries(flujo(s).map((m) => [m.id, m.gastos.map((v) => v.id)]))
    expect(f.vidrio).toContain('optica')
    expect(f.brasas).toContain('espejo')
    expect(f.esquirlas).toContain('lente')
    expect(f.calor).not.toContain('lupa')
    expect(flujo(conFuego(s, { optica: niveles({ lupa: 1 }) })).find((m) => m.id === 'calor')!.gastos.map((v) => v.id)).toContain('lupa')
  })
  it('avisa: alcanza para una pieza, el Espejo sin nodo, la Lupa sobre un sector sin calor', () => {
    expect(frenos(s).map((f) => f.id)).toContain('optica')
    expect(frenos(conFuego(s, { vidrio: new Decimal(0), optica: niveles({ espejo: 1 }) })).map((f) => f.id)).toContain('espejo_suelto')
    const sinCalor = conFuego(s, { vidrio: new Decimal(0), lupa: 'red', optica: niveles({ lupa: 1 }) })
    expect(frenos(sinCalor).map((f) => f.id)).toContain('lupa_sin_calor')
    expect(frenos(ponerLupa(sinCalor, 'pila')).map((f) => f.id)).not.toContain('lupa_sin_calor')
  })
})

describe('guardado', () => {
  const s = conFuego(i0, { nodos: ['estratos', 'ruptura', 'presion'], optica: niveles({ lupa: 2, prisma: 3, espejo: 1, lente: 0 }), lupa: 'red', espejo: 'presion' })
  it('se guarda y se carga igual', () => {
    const c = deserializar(serializar(partida(s))).estado.fuego
    expect([c.optica, c.lupa, c.espejo]).toEqual([s.fuego.optica, 'red', 'presion'])
  })
  it('una partida beta de antes de la Óptica carga sin piezas, con la Lupa en Pila y el Espejo sin nodo', () => {
    const d = JSON.parse(serializar(partida(s)))
    delete d.estado.fuego.optica; delete d.estado.fuego.lupa; delete d.estado.fuego.espejo
    const c = deserializar(JSON.stringify(d)).estado.fuego
    expect([c.optica, c.lupa, c.espejo]).toEqual([i0.fuego.optica, 'pila', ''])
  })
  it('valores imposibles se corrigen: niveles negativos, sector o nodo que no existen, Espejo en un nodo sin fuego', () => {
    const d = JSON.parse(serializar(partida(s)))
    d.estado.fuego.optica.prisma = -3; d.estado.fuego.optica.lupa = 2.7; d.estado.fuego.lupa = 'cocina'; d.estado.fuego.espejo = 'germen'
    const c = deserializar(JSON.stringify(d)).estado.fuego
    expect([c.optica.prisma, c.optica.lupa, c.lupa, c.espejo]).toEqual([0, 2, 'pila', ''])
  })
})
