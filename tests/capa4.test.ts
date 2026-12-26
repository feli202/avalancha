// Capa 4 (beta): la entrada después de la Ignición, el Colapso, qué reinicia cada uno y el guardado de las partidas de antes.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG4, ELEMENTOS, LISTA_HITOS, NODOS_FUEGO, RECOMPENSAS, ablandar, autoDisponible, bono, colapsar, colapsoAutoListo, congelada, encenderTodo, entrarCapa4, estadoInicial, fundir, ignicion, infinito, logrosConPremio,
  masaAlColapsar, partesV, produccion, puedeColapsar, punado, seVeFundir, tick, tNucleo, tReq, valor, type State,
} from '../src/core'
import { COPIA_CAPA4, cargar, copiarAntesDeCapa4, deserializar, exportar, importar, leerCopias, serializar, type Partida } from '../src/guardado/guardado'
import type { Almacen } from '../src/guardado/almacen'
import { desglose, desgloseV } from '../src/ui/desglose'
import REAL from '../docs/capa3/partidas/mi_partida_fin_capa2.txt?raw'
import MITAD from './fixtures/mitad_capa2.json?raw'
import CAPA1 from './fixtures/guardado_capa1_infinito.json?raw'

const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const APAGADA = estadoInicial().estrella
const real = importar(REAL)
/** La partida real de Feli, llevada a la Ignición: con todo el fuego, Brasas, Vidrio, Temple y muchas Fundiciones. */
const enIgnicion = (beta: boolean): Partida => deserializar(serializar({ // leída una vez: así queda como la deja el juego al cargar
  ...real, vistos: { ...real.vistos, capa3: true, capa4: true }, beta: beta ? MARCA : undefined,
  logros: { ...real.logros, ...Object.fromEntries(Object.keys(RECOMPENSAS).map((k) => [k, true])) },
  estado: { ...real.estado, logros: logrosConPremio(Object.fromEntries(Object.keys(RECOMPENSAS).map((k) => [k, true]))), infinitos: 12, compresiones: 9,
    fuego: { ...real.estado.fuego, brasas: 5e4, brasasTotales: 4e5, fundiciones: 40, nodos: [...NODOS_FUEGO], vidrio: new Decimal('1e60'), temple: 120, tAct: 5100, tMax: 5900 } },
}))
/** El texto de un guardado de la versión anterior: sin nada de la Capa 4. */
const deAntes = (p: Partida) => {
  const d = JSON.parse(serializar(p))
  delete d.estado.estrella; delete d.estado.auto.colapso
  return JSON.stringify(d)
}
const memoria = (): Almacen & { m: Map<string, string> } => { const m = new Map<string, string>(); return { m, leer: (k) => m.get(k) ?? null, escribir: (k, v) => { m.set(k, v) } } }
const encendida = (masaTotal = 0, x: Partial<State> = {}): State => ({ ...estadoInicial(), ...x, estrella: { ...APAGADA, encendida: true, masa: masaTotal, masaTotal } })
const con = (s: State, tMax: number): State => ({ ...s, fuego: { ...s.fuego, tMax, tAct: tMax } })

describe('guardado: partidas de antes de la Capa 4', () => {
  it.each([['beta', true], ['pública', false]] as const)('una que ya está en la Ignición (%s) carga igual, con la estrella apagada', (_, beta) => {
    const p = enIgnicion(beta), q = deserializar(deAntes(p))
    expect(q.estado.estrella).toEqual(APAGADA)
    expect(q.estado.auto.colapso).toBe(false)
    expect(q.beta).toEqual(beta ? MARCA : undefined)
    expect(q.estado).toEqual(deserializar(serializar(p)).estado)
    expect(ignicion(q.estado)).toBe(true)
    expect(entrarCapa4(q.estado).estrella.encendida).toBe(true)
  })
  it.each([['fin de la Capa 2 (partida real)', () => importar(REAL)], ['mitad de la Capa 2', () => deserializar(MITAD)], ['Capa 1', () => deserializar(CAPA1)]])('%s: apagada, y no puede entrar', (_, f) => {
    const s = f().estado
    expect(s.estrella).toEqual(APAGADA)
    expect(entrarCapa4(s)).toBe(s)
    expect(colapsar(s)).toBe(s)
  })
  it('una partida dentro de la Capa 4 va y vuelve entera', () => {
    const s: State = { ...entrarCapa4(enIgnicion(true).estado), estrella: { encendida: true, colapsos: 3, masa: 40, masaTotal: 310, elementos: 7, fusion: 0.4, tRecord: 13000, tVuelta: 6100, tAntes: 12500, neb: 2.5, nebulosa: { condensacion: 2, brillo: 1, acrecion: 0 },
      telescopio: { espejo: 1, placa: 0 }, estelar: ['ruptura', 'mutacion_plus'], tipo: 'enana', tipoProximo: 'gigante', brasasAntes: 4e9,
      orbitas: { cauce: { xp: 7200, radio: 1, quieta: 900 }, cascada: { xp: 300, radio: 1.59, quieta: 0 }, mutaciones: { xp: 0, radio: 4, quieta: 0 } }, hereda: { cauce: 0, cascada: 3, mutaciones: 1 }, cometa: 0, gemelo: 'cascada', regente: 'mutaciones',
      espacio: { reloj: 41, guardado: 0, niveles: { pozo_dura: 1, pozo_recarga: 2, pozo_fuerza: 0, luz: 0, tiempo: 0, suelta: 0, criticalidad: 2, papel: 0, rebobinar: 1, antiarena: 0, oscura: 3, seguimiento: 0, hubble: 2 } },
      criticalidad: { falta: 0.04, n: 9, papel: 2, vuelta: 4.5, visita: 0, anterior: 7 }, antiarena: { antigranos: 14, centro: 12, rebobinada: true, implosiones: 2 }, oscura: { junta: 6.5, n: 4, queda: 0.35, mira: 3.2, leida: true }, expansion: 480,
      vacio: { adentro: false, segundos: 0, halo: 140, reloj: 0, total: 0, pico: 0, gastado: 0, niveles: { granos: 0, seguido: 0, lugar: 0 }, rad: 12.5, radTotal: 80, record: 21, cifras: 2, mejoras: { fuerza: 3, redondeo: 1 } } } }
    const p = { ...enIgnicion(true), estado: s }
    expect(deserializar(serializar(p)).estado).toEqual(s)
    expect(importar(exportar(p)).estado).toEqual(s)
  })
  it('un guardado editado no deja una estrella imposible', () => {
    const leer = (estrella: unknown) => { const d = JSON.parse(serializar(enIgnicion(true))); d.estado.estrella = estrella; return deserializar(JSON.stringify(d)).estado.estrella }
    expect(leer({ encendida: true, colapsos: -2, masa: 900, masaTotal: 10.7 })).toEqual({ ...APAGADA, encendida: true, masa: 10, masaTotal: 10, tVuelta: expect.any(Number) })
    expect(leer({ ...APAGADA, encendida: true, elementos: 99, fusion: 7, tRecord: -3 })).toEqual({ ...APAGADA, encendida: true, elementos: 26, fusion: 1, hereda: expect.any(Object) })
    expect(leer({ encendida: false, colapsos: 5, masa: 9, masaTotal: 9 })).toEqual(APAGADA)
    expect(leer({ encendida: true })).toEqual({ ...APAGADA, encendida: true, tVuelta: expect.any(Number) })
    expect(() => leer({ encendida: 'si', colapsos: 0, masa: 0, masaTotal: 0 })).toThrow()
  })
  it('antes de entrar queda una copia que se puede recuperar; sin lugar para la copia, tira', () => {
    const a = memoria(), p = enIgnicion(true)
    copiarAntesDeCapa4(a, p)
    expect(leerCopias(a).find((c) => c.clave === COPIA_CAPA4)!.partida.estado).toEqual(p.estado)
    expect((cargar(a, 0) as Partida).estado).toEqual(p.estado)
    const llena: Almacen = { ...memoria(), escribir: () => { throw new Error('lleno') } }
    expect(() => copiarAntesDeCapa4(llena, p)).toThrow()
  })
})

describe('la entrada', () => {
  const antes = deserializar(serializar(enIgnicion(true))).estado, s = entrarCapa4(antes)
  it('conserva los logros con sus recompensas y las estadísticas; reinicia todo lo demás, también lo permanente de Fuego', () => {
    const { logros, tiempoTotal, granosTotales, mejorCorrida, compresionesSinAmbar } = antes
    expect(s).toEqual({ ...estadoInicial(), granos: 0, logros, tiempoTotal, granosTotales, mejorCorrida, compresionesSinAmbar, estrella: { ...APAGADA, encendida: true } })
    expect(LISTA_HITOS.length).toBeGreaterThan(0)
    expect(bono(s, 'produccion_x')).toBe(bono(antes, 'produccion_x'))
  })
  it('una sola vez', () => expect(entrarCapa4(con(s, 9000))).toEqual(con(s, 9000)))
  it('la partida arranca: la Gravedad empuja desde el primer grano', () => {
    let a = s, b: State = { ...s, estrella: APAGADA }
    for (let i = 0; i < 3000; i++) { a = tick(a, 0.05); b = tick(b, 0.05) }
    expect(a.energia.gt(0)).toBe(true)
    const t = { ...s, caudal: 20, granos: 500, colores: [20, 5, 0, 0] }
    expect(produccion(t).log10()).toBeCloseTo(produccion({ ...t, estrella: APAGADA }).log10() * (1 + CFG4.gravedad.prod[0]), 9)
    expect(punado(t).energia.gt(punado({ ...t, estrella: APAGADA }).energia)).toBe(true)
  })
})

describe('el Colapso', () => {
  it('pide la Temperatura del Núcleo, no la del Fuego', () => {
    const s = con(encendida(1000), tReq(1) - 1)
    expect(tNucleo(s)).toBeGreaterThan(tReq(1))
    expect(puedeColapsar(s)).toBe(true)
    expect(puedeColapsar(con(encendida(0), tReq(1) - 1))).toBe(false)
    expect(masaAlColapsar(con(encendida(0), tReq(1) - 1))).toBe(0)
  })
  it('después del Colapso, Fundir no se ve hasta que se puede usar', () => {
    const s = colapsar(con(encendida(0, { fuego: { ...estadoInicial().fuego, fundiciones: 12 } }), 1e6))
    expect(s.estrella.colapsos).toBe(1)
    expect(seVeFundir({ ...s, infinitos: 3 })).toBe(false)
    expect(seVeFundir({ ...s, infinitos: 3, cristalesTotales: Decimal.pow10(309) })).toBe(true)
    expect(seVeFundir({ ...estadoInicial(), infinitos: 1 })).toBe(true) // sin Capa 4, como siempre: bloqueado con su requisito
  })
  it('cobra la Masa solar, reinicia las Capas 1–3 y deja la Automatización elegida', () => {
    const p = enIgnicion(true).estado
    const s: State = { ...p, estrella: { ...APAGADA, encendida: true, masa: 5, masaTotal: 20 }, auto: { ...p.auto, caudal: false }, automat: { ...p.automat, espera: 3, infinito: { modo: 'multiplicar', log10: 0, mult: 2 } },
      relicario: { ...p.relicario, regla: { ...p.relicario.regla, modo: 'subir' } } }
    const m = masaAlColapsar(s), t = colapsar(s)
    expect(m).toBeGreaterThanOrEqual(CFG4.colapso.M)
    expect(t.estrella).toEqual({ ...APAGADA, encendida: true, brasasAntes: 400000, tAntes: tNucleo(s), colapsos: 1, masa: 5 + m, masaTotal: 20 + m })
    expect(t.fuego).toEqual(estadoInicial().fuego)
    expect([t.infinitos, t.compresiones, t.granos, t.relicario.piezas.length]).toEqual([0, 0, 0, 0])
    expect([t.auto.caudal, t.automat.espera, t.automat.infinito.modo, t.relicario.regla.modo]).toEqual([false, 0, 'multiplicar', 'subir'])
    expect(t.logros).toBe(s.logros)
    expect(puedeColapsar(t)).toBe(false)
  })
  it('el Infinito y la Fundición no tocan la estrella', () => {
    const e = { ...APAGADA, encendida: true, colapsos: 2, masa: 40, masaTotal: 90 }, s = { ...enIgnicion(true).estado, estrella: e, energia: new Decimal('1e400'), cristalesTotales: new Decimal('1e320') }
    expect(infinito(s)).not.toBe(s)
    expect(infinito(s).estrella).toEqual(e)
    expect(fundir(s)).not.toBe(s)
    expect(fundir(s).estrella).toEqual(e)
  })
  it('el Colapso automático lo da el Cromo: apenas llega, o al multiplicar la Masa solar', () => {
    const s: State = con({ ...encendida(1000), auto: { ...estadoInicial().auto, colapso: true } }, 7000)
    expect(colapsoAutoListo(s)).toBe(true)
    expect(autoDisponible(s, 'colapso')).toBe(false)
    expect(tick(s, 0.05).estrella.colapsos).toBe(0)
    expect(encenderTodo(estadoInicial(), true, true).auto.colapso).toBe(false)
    const cromo = { ...s, estrella: { ...s.estrella, elementos: ELEMENTOS.indexOf('Cr') + 1 } }
    expect(tick(cromo, 0.05).estrella.colapsos).toBe(1)
    expect(tick(cromo, 0.05, false).estrella.colapsos).toBe(0) // fuera de línea no colapsa
    expect(tick({ ...cromo, automat: { ...cromo.automat, colapso: { modo: 'multiplicar', x: 2 } } }, 0.05).estrella.colapsos).toBe(0)
  })
})

describe('el tope blando de la Arena', () => {
  const base = enIgnicion(false).estado
  const s: State = { ...base, energia: new Decimal('1e300'), granos: 1e6, colores: [60000, 50000, 40000, 30000], cascada: 8, mutaciones: { caudal: 3, colores: 4, expansion: 2, cascada: 3 } }
  it('sin la Capa 4 no toca nada: las fuentes suman log10 V aunque pasen del tope', () => {
    const p = Object.values(partesV(s))
    expect(Math.max(...p)).toBeGreaterThan(CFG4.parte_blanda.desde)
    expect(p.reduce((a, x) => a + x, 0) / valor(s).log10()).toBeCloseTo(1, 9)
  })
  it('en la Capa 4 frena cada fuente por separado', () => {
    const t = { ...s, estrella: { ...APAGADA, encendida: true } }
    expect(valor(t).log10()).toBeCloseTo(Object.values(partesV(s)).reduce((a, x) => a + ablandar(x), 0), 6)
    expect(valor(t).lt(valor(s))).toBe(true)
  })
  it('Estadísticas: el desglose de V y el de la Energía/s cuentan la Gravedad y el tope', () => {
    const t = { ...s, estrella: { ...APAGADA, encendida: true, colapsos: 1, masa: 30, masaTotal: 30 } }
    // Con fuego, los desgloses de la Capa 3 ya no sumaban justo (no cuentan el sector Pila del Motor): esa diferencia tiene que quedar igual.
    const faltaV = (x: State) => valor(x).log10() - desgloseV(x).reduce((a, f) => a + f.log, 0)
    expect(faltaV(t) / valor(t).log10()).toBeCloseTo(faltaV(s) / valor(t).log10(), 9)
    const falta = (x: State) => produccion(x).log10() - desglose(x).reduce((a, f) => a + f.log, 0)
    expect(falta(t) / produccion(t).log10()).toBeCloseTo(falta(s) / produccion(t).log10(), 9)
    expect(desgloseV(t).at(-1)!.log).toBeLessThan(0)
    expect(desglose(s).some((f) => f.id === 'gravedad')).toBe(false)
  })
  it('una partida entera de la Capa 4 no se rompe: 10 min desde la entrada, todo finito', () => {
    let t: State = { ...entrarCapa4(deserializar(serializar(enIgnicion(true))).estado), caudal: 5 }
    for (let i = 0; i < 600; i++) { t = tick(t, 1); if (congelada(t)) t = infinito(t) }
    expect(Number.isFinite(t.energia.exponent)).toBe(true)
  })
})
