// Pulido de la Capa 2: Defectos con giro (docs/capa2/pulido/defectos_giro.md). Carga 4 combinada con su pareja, carga 5
// fundida con una regla de calor, premios de Óptica y del ciclo térmico, y las cargas ya hechas se conservan.
import { describe, expect, it } from 'vitest'
import {
  CFG1, CFG2, DEFECTOS, calorPila, calorProduccionLog10, cascadaX, colorSinEfecto, costoPieza, coloresX, densidadFija, densidadX,
  derrumbesTope, ecoTempleX, enVidrio, enfriando, estadoInicial, falta, fatigaLog10, nivelOptica, nivelesRefrigerante, pareja,
  presionX, reglaCalor, sinMutaciones, sinPresion, tEquilibrio, type DefectoId, type State,
} from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'

const D = CFG1.defectos, PD = CFG2.pulido.defectos
const i0 = estadoInicial()
const conCargas = (c: Partial<Record<DefectoId, number>>) => DEFECTOS.map((d) => c[d] ?? 0)
const beta = (c: Partial<Record<DefectoId, number>> = {}, x: Partial<State['fuego']> = {}): State => ({
  ...i0, infinitos: 5, granos: 1e6, tiempoCorrida: 600, defectos: { completos: [...DEFECTOS], actual: '', reintento: {} },
  fuego: { ...i0.fuego, fundiciones: 1, nodos: ['defectos', 'defectos2', 'frio'], cargas: conCargas(c), tAct: 3000, tMax: 3000, ...x },
})
/** Adentro de la carga n del Defecto (la n − 1 hecha). */
const enCarga = (id: DefectoId, n: number, x: Partial<State['fuego']> = {}): State => {
  const s = beta({ [id]: n - 1 }, x)
  return { ...s, defectos: { ...s.defectos, actual: id } }
}

describe('carga 4, combinada', () => {
  it('la pareja es la de 4 lugares más allá (1+5, 2+6, 3+7, 4+8), solo en la carga 4', () => {
    expect(DEFECTOS.map((d) => pareja(enCarga(d, 4)))).toEqual(['fatiga', 'frontera', 'inclusion', 'vidrio', 'vacancia', 'dislocacion', 'macla', 'impureza'])
    for (const n of [2, 3, 5]) expect(pareja(enCarga('vacancia', n))).toBe('')
    expect(pareja(beta())).toBe('')
  })
  it('suma la regla de carga 1 de la pareja, sin quitar la propia', () => {
    const vac = enCarga('vacancia', 4)
    expect(fatigaLog10(vac)).toBeCloseTo(600 / D.fatiga.decada_s) // fuerza 1, no 4
    expect(colorSinEfecto(vac, 0)).toBe(true) // la propia, de fuerza 4: ningún color multiplica
    expect(densidadFija(enCarga('dislocacion', 4))).toBe(true)
    expect(presionX(enCarga('dislocacion', 4))).toBeCloseTo(D.dislocacion.presion_x ** 4)
    expect(sinPresion(enCarga('macla', 4))).toBe(true)
    expect(enVidrio(enCarga('impureza', 4))).toBe(true)
    const fat = enCarga('fatiga', 4)
    expect([colorSinEfecto(fat, 2), colorSinEfecto(fat, 3)]).toEqual([false, true])
    const fro = enCarga('frontera', 4)
    expect([cascadaX(fro), presionX(fro)]).toEqual([D.dislocacion.cascada_x, D.dislocacion.presion_x])
    const inc = enCarga('inclusion', 4)
    expect([sinMutaciones(inc), densidadX(inc), presionX(inc)]).toEqual([D.macla.sin_mutaciones, D.macla.densidad_x, 0])
    const vid = enCarga('vidrio', 4)
    expect([coloresX(vid), derrumbesTope(vid)]).toEqual([D.impureza.colores_x, 10 ** D.impureza.derrumbes_tope_log10])
  })
  it('en la carga 3 no hay pareja', () => {
    expect(fatigaLog10(enCarga('vacancia', 3))).toBe(0)
    expect(densidadFija(enCarga('dislocacion', 3))).toBe(false)
  })
})

describe('carga 5, fundida', () => {
  it('cada Defecto pone su regla de calor de config', () => {
    for (const d of DEFECTOS) expect(reglaCalor(enCarga(d, 5))).toBe(PD.calor5[d])
    expect(reglaCalor(enCarga('vacancia', 4))).toBe('')
  })
  it('sin Enfriar: aunque elijas Enfriar, calienta', () => {
    expect(enfriando(beta({}, { enfriando: true }))).toBe(true)
    expect(enfriando(enCarga('vacancia', 5, { enfriando: true }))).toBe(false)
  })
  it('siempre frío: enfría aunque elijas Calentar (con Escarcha eterna)', () => {
    expect(enfriando(enCarga('dislocacion', 5, { enfriando: false }))).toBe(true)
    const sinFrio = enCarga('dislocacion', 5)
    expect(enfriando({ ...sinFrio, fuego: { ...sinFrio.fuego, nodos: ['defectos', 'defectos2'] } })).toBe(false)
  })
  it('sin calor de la pila: las avalanchas no calientan', () => {
    expect(calorPila(beta())).toBeGreaterThan(0)
    expect(calorPila(enCarga('macla', 5))).toBe(0)
  })
  it('Horno apagado: la Temperatura no multiplica la producción', () => {
    expect(calorProduccionLog10(beta())).toBeGreaterThan(0)
    expect(calorProduccionLog10(enCarga('impureza', 5))).toBe(0)
  })
})

describe('premios', () => {
  it('cada carga 4 sube un nivel de su pieza de Óptica; el precio sigue por los comprados', () => {
    const s = beta({}, { optica: { lupa: 2, prisma: 0, espejo: 0, lente: 0 } })
    const c4 = beta({ vacancia: 4, fatiga: 5 }, { optica: { lupa: 2, prisma: 0, espejo: 0, lente: 0 } }) // las dos mejoran la Lupa
    expect(nivelOptica(c4, 'lupa')).toBe(4)
    expect(nivelOptica(c4, 'prisma')).toBe(0)
    expect(costoPieza(c4, 'lupa')).toEqual(costoPieza(s, 'lupa'))
  })
  it('cada carga 5 da su mejora del ciclo térmico', () => {
    const s = beta(), c5 = beta(Object.fromEntries(DEFECTOS.map((d) => [d, 5])))
    const prod = (k: string) => DEFECTOS.reduce((a, d) => a * ((PD.ciclo5[d] as Record<string, number>)[k] ?? 1), 1)
    const suma = (k: string) => DEFECTOS.reduce((a, d) => a + ((PD.ciclo5[d] as Record<string, number>)[k] ?? 0), 0)
    expect(tEquilibrio(c5) - tEquilibrio(s)).toBeCloseTo(suma('teq_K'))
    expect(nivelesRefrigerante(c5) - nivelesRefrigerante(s)).toBe(suma('refrig'))
    expect(ecoTempleX(c5) / ecoTempleX(s)).toBeCloseTo(prod('temple_x'))
    expect(calorPila(c5) / calorPila(s)).toBeCloseTo(prod('calor_x'))
    expect(tEquilibrio(beta({ vacancia: 4 }))).toBe(tEquilibrio(s)) // la 4 no da mejora del ciclo
  })
})

describe('partidas beta', () => {
  it('las cargas ya hechas quedan hechas (fuego.cargas no se toca) y dan sus premios', () => {
    const s = beta({ vacancia: 5, dislocacion: 4, macla: 3 })
    const partida: Partida = { estado: s, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, beta: { codigo: 'ABCD2345', desde: 1.71e12 } }
    const e = deserializar(serializar(partida)).estado
    expect(e.fuego.cargas.slice(0, 3)).toEqual([5, 4, 3])
    expect(falta(e, 'vacancia')).toBe('hecho')
    expect(nivelOptica(e, PD.optica4.vacancia as 'lupa')).toBe(1)
  })
})
