// Capa 2, fase 3: la Fundición, las Brasas, la Temperatura, los nodos de fuego que ya funcionan (Memoria eterna, Lecho infinito,
// Resonancia) y su guardado. Brasas y Temperatura contra sim_capa2.py.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG, CFG1, CFG2, INFINITO, NIVEL_MAX_RED, NODOS, NODOS_FUEGO, brasasAlFundir, efectoRed, nivelRed, cristalesAlInfinito, comprarFuego, precioFuego, comprimir, densidad, ecoLog10, estadoInicial, fundir, infinito,
  puedeFundir, tEquilibrio, tick, umbralLog10, type State,
} from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'
// Lo escribe `python balance/ref_capa2.py`.
import SIM_JSON from './fixtures/capa2_sim.json'
import MITAD_CAPA1 from './fixtures/mitad_capa1.json?raw'

const SIM = SIM_JSON as { nombre: string; Ctot: number; Btot: number; temple: number; vuelta: number; fuegos: string[]; nF: number; brasas: number; T: number; dens: number }[]
const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
const N = CFG.compresion.umbrales_log10.length
const conFuego = (s: State, f: Partial<State['fuego']>): State => ({ ...s, fuego: { ...s.fuego, ...f } })
const caliente = (s: State): State => ({ ...s, fuego: { ...s.fuego, tAct: tEquilibrio(s), tMax: tEquilibrio(s) } }) // como caliente() de ref_capa2.py

const conRed = (s: State, red: Record<string, number>): State => ({ ...s, red: { ...s.red, ...red } })
/** Fin de una vuelta: Cristales en el tope, la Red entera, Estratos y Escarcha abiertos. */
const enTope = (): State => ({
  ...estadoInicial(), infinitos: 40, compresiones: N, cristales: INFINITO, cristalesTotales: INFINITO,
  red: Object.fromEntries(Object.keys(NODOS).map((k) => [k, 4])), estratos: { ...estadoInicial().estratos, abiertos: 8 },
  escarcha: { ...estadoInicial().escarcha, abierta: true, logX: 50 }, defectos: { completos: ['vacancia'], actual: '', reintento: {} },
})
const partida = (estado: State, beta = true): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, ...(beta && { beta: MARCA }) })

describe('Brasas y Temperatura contra sim_capa2.py', () => {
  it.each(SIM)('$nombre: mismas Brasas, Temperatura y Densidad', ({ Ctot, Btot, temple, vuelta, fuegos, nF, brasas, T, dens }) => {
    const s = caliente(conFuego({ ...estadoInicial(), cristalesTotales: Decimal.pow10(Ctot) }, { brasasTotales: Btot, temple, vuelta, nodos: fuegos, fundiciones: nF }))
    expect(brasasAlFundir(s)).toBe(brasas)
    expect(tEquilibrio(s)).toBeCloseTo(T, 6)
    // D_total = D de las Capas 0 y 1 + (T máx − 300) / 1000
    expect(densidad(s) - densidad({ ...s, fuego: estadoInicial().fuego })).toBeCloseTo(dens, 9)
  })
  it('sin Brasas la Temperatura es la ambiente y no cambia la Densidad', () => {
    expect(tEquilibrio(estadoInicial())).toBe(CFG2.temperatura.inicial)
    expect(densidad({ ...estadoInicial(), compresiones: 5 })).toBeCloseTo(1 + 5 * CFG.compresion.densidad_por_nivel, 12)
  })
})

describe('Fundición', () => {
  it('pide 1e308 Cristales totales en la vuelta', () => {
    const s = { ...enTope(), cristalesTotales: Decimal.pow10(300) }
    expect(puedeFundir(s)).toBe(false)
    expect(fundir(s)).toBe(s)
    expect(puedeFundir(enTope())).toBe(true)
  })

  it('reinicia las Capas 0 y 1, conserva la Automatización y suma Brasas para siempre', () => {
    const t = enTope()
    const antes: State = conFuego({
      ...t, auto: { ...t.auto, caudal: false }, automat: { ...t.automat, intervalo: { ...t.automat.intervalo, caudal: 7 } },
      relicario: { ...t.relicario, regla: { ...t.relicario.regla, modo: 'fijo' } }, tiempoTotal: 1234,
    }, { brasas: 3, brasasTotales: 10, fundiciones: 2, nodos: ['eco'] })
    const s = fundir(antes)
    expect(s.fuego).toMatchObject({ brasas: 4, brasasTotales: 11, fundiciones: 3, nodos: ['eco'] })
    expect(s.cristales.eq(0) && s.cristalesTotales.eq(0) && s.energia.eq(0)).toBe(true)
    expect([s.infinitos, s.compresiones, s.estratos.abiertos, s.escarcha.logX, s.defectos.completos.length]).toEqual([0, 0, 0, 0, 0])
    expect(Object.entries(s.red).every(([k, n]) => n === (k === 'eco' ? 4 : 0))).toBe(true) // el nodo con fuego queda en nv4
    expect(s.escarcha.abierta).toBe(false)
    expect(s.auto.caudal).toBe(false)
    expect(s.automat.intervalo.caudal).toBe(7)
    expect(s.relicario.regla.modo).toBe('fijo')
    expect(s.tiempoTotal).toBe(1234)
  })

  it('el primer Infinito de la partida da primer_infinito; el primero de cada vuelta después de fundir, los normales (como sim_capa2.py)', () => {
    const i = estadoInicial()
    expect(cristalesAlInfinito({ ...i, energia: INFINITO }).toNumber()).toBe(CFG1.cristales.primer_infinito)
    const s = fundir(enTope())
    expect(s.infinitos).toBe(0)
    expect(cristalesAlInfinito({ ...s, energia: INFINITO }).toNumber()).toBe(Math.floor(10 ** CFG1.cristales.base_log10))
  })

  it('el Infinito no toca el fuego (solo anota sus Cristales para el hito de Cristales/s)', () => {
    const s = conFuego({ ...enTope(), energia: INFINITO.mul(10), cristalesTotales: Decimal.pow10(100) }, { brasas: 2, nodos: ['memoria'] })
    const { ultimoInfinitoLog10, ...resto } = infinito(s).fuego
    expect({ ...resto, ultimoInfinitoLog10: s.fuego.ultimoInfinitoLog10 }).toEqual(s.fuego)
    expect(ultimoInfinitoLog10).toBeGreaterThan(0)
  })
})

describe('nivel de fuego de los nodos', () => {
  it('se compra con Brasas, con el nodo en nv4 (desde la fase 9 funcionan los 25)', () => {
    const s = conFuego(enTope(), { brasas: 1 })
    expect(comprarFuego(conRed(s, { memoria: 3 }), 'memoria').fuego.nodos).toEqual([])
    const c = comprarFuego(s, 'memoria')
    expect(c.fuego).toMatchObject({ brasas: 0, nodos: ['memoria'] })
    expect(comprarFuego(conFuego(c, { brasas: 9 }), 'memoria')).toEqual(conFuego(c, { brasas: 9 })) // ya lo tiene
    const pc = precioFuego('capilaridad')
    expect(comprarFuego(conFuego(s, { brasas: pc }), 'capilaridad').fuego.nodos).toEqual(['capilaridad']) // Convección (fase 9)
    expect(comprarFuego(conFuego(s, { brasas: precioFuego('eco') - 1 }), 'eco').fuego.nodos).toEqual([]) // sin las Brasas de Resonancia
  })

  it('Memoria eterna: la vuelta arranca con Memoria nv4 y sus compresiones; autocompradores el doble de seguido', () => {
    const s = fundir(conFuego(enTope(), { nodos: ['memoria'] }))
    expect(s.red.memoria).toBe(4)
    expect(s.compresiones).toBe((CFG1.red.nodos.memoria.conservar_compresiones as number[])[3])
    const medio = CFG.automatizacion.intervalo_s / 2
    expect(tick(s, medio).automat.segundos).toBe(1)
    expect(tick(fundir(enTope()), medio).automat.segundos).toBe(0)
  })

  it('un nodo con fuego queda en nv4 tras fundir, en cada vuelta (Lecho infinito igual que Memoria eterna)', () => {
    const nodos = ['memoria', 'sedimentacion', 'eco']
    let s = fundir(conFuego(enTope(), { nodos }))
    for (let v = 0; v < 3; v++) {
      expect([s.red.memoria, s.red.sedimentacion, s.red.eco, s.red.cascada_plus]).toEqual([4, 4, 4, 0])
      s = fundir({ ...s, cristales: INFINITO, cristalesTotales: INFINITO })
    }
  })

  // Antes solo Memoria eterna se ponía en nv4 al fundir (Desborde y Lecho infinito quedaban con la llama y los 4 cuadros vacíos).
  it.each(NODOS_FUEGO)('%s encendido con brasa: tras fundir arranca la vuelta en nv4 con el efecto de nv4 activo', (id) => {
    const s = comprarFuego(conFuego(enTope(), { brasas: 1e9 }), id)
    expect(s.fuego.nodos).toEqual([id])
    const t = fundir(s)
    expect(nivelRed(t, id)).toBe(NIVEL_MAX_RED)
    const efectos = Object.entries(NODOS[id]).filter(([, v]) => Array.isArray(v) && v.length === NIVEL_MAX_RED) as [string, number[]][]
    expect(efectos.length).toBeGreaterThan(0)
    for (const [k, v] of efectos) expect(efectoRed(t, id, k)).toBe(v[NIVEL_MAX_RED - 1])
  })

  it('Lecho infinito: compresiones pasadas las 17, la 17 + j pide 295 × 1,25^j y suma 0,03 de Densidad', () => {
    const u = CFG.compresion.umbrales_log10, L = CFG2.liberaciones
    const s = { ...estadoInicial(), compresiones: N }
    expect(umbralLog10(s)).toBe(Infinity)
    const l = conFuego(s, { nodos: ['sedimentacion'] })
    expect(umbralLog10(l)).toBeCloseTo(u[N - 1] * L.lecho_umbral_x, 9)
    expect(umbralLog10({ ...l, compresiones: N + 1 })).toBeCloseTo(u[N - 1] * L.lecho_umbral_x ** 2, 9)
    expect(densidad({ ...l, compresiones: N + 2 }) - densidad(l)).toBeCloseTo(2 * L.lecho_densidad, 12)
    // Con el Infinito roto la Energía llega: la compresión 18 se hace.
    const rota = conRed({ ...l, energia: Decimal.pow10(umbralLog10(l) + 1) }, { ruptura: 1 })
    expect(comprimir(rota).compresiones).toBe(N + 1)
  })

  it('Resonancia: el Eco suma p × 300 × Brasas totales^0,2', () => {
    const s = conFuego(conRed({ ...estadoInicial(), cristalesTotales: Decimal.pow10(50) }, { eco: 4 }), { brasasTotales: 32 })
    const p = (CFG1.red.nodos.eco.p as number[])[3]
    expect(ecoLog10(conFuego(s, { nodos: ['eco'] })) - ecoLog10(s)).toBeCloseTo(p * CFG2.red_fuego.eco.res_x * 32 ** CFG2.red_fuego.eco.res_exp, 9)
  })
})

describe('guardado del fuego', () => {
  const lleno = conFuego({ ...estadoInicial(), compresiones: N + 3 }, { brasas: 5, brasasTotales: 12, fundiciones: 4, nodos: ['memoria', 'sedimentacion', 'estratos'] })

  it('ida y vuelta en la beta (también nodos que esta versión todavía no hace y compresiones de Lecho)', () => {
    const p = deserializar(serializar(partida(lleno)))
    expect(p.estado.fuego).toEqual(lleno.fuego)
    expect(p.estado.compresiones).toBe(N + 3)
  })

  it('una partida beta de la fase 1B (sin fuego) migra con el fuego en cero', () => {
    const viejo = JSON.parse(serializar(partida(enTope())))
    delete viejo.estado.fuego
    const p = deserializar(JSON.stringify(viejo))
    expect(p.beta).toEqual(MARCA)
    expect(p.estado.fuego).toEqual(estadoInicial().fuego)
    expect(puedeFundir(p.estado)).toBe(true)
  })

  it('sin la marca de beta (y sin haber fundido) el fuego no existe (el juego público no cambia)', () => {
    const p = deserializar(serializar(partida({ ...lleno, fuego: { ...lleno.fuego, fundiciones: 0 } }, false)))
    expect(p.estado.fuego).toEqual(estadoInicial().fuego)
    expect(p.beta).toBeUndefined()
    expect(p.estado.compresiones).toBe(N)
    expect(deserializar(MITAD_CAPA1).estado.fuego).toEqual(estadoInicial().fuego)
  })

  it('migración: una partida con nodos de fuego en nivel bajo carga con esos nodos en nv4, sin tocar el resto', () => {
    const vieja = conRed(conFuego(enTope(), { nodos: ['memoria', 'sedimentacion'] }), { sedimentacion: 1, memoria: 4, eco: 2 })
    {
      const p = deserializar(serializar(partida(vieja)))
      expect([p.estado.red.memoria, p.estado.red.sedimentacion, p.estado.red.eco]).toEqual([4, 4, 2])
      expect(p.estado.cristales.eq(vieja.cristales)).toBe(true) // subir a nv4 no devuelve ni cobra Cristales
      expect(p.estado.fuego).toEqual(vieja.fuego)
    }
  })

  it('migración: con los 25 nodos encendidos y la Red en cualquier nivel, todos cargan en nv4', () => {
    const vieja = conFuego({ ...enTope(), red: Object.fromEntries(Object.keys(NODOS).map((k, j) => [k, j % 4])) }, { nodos: NODOS_FUEGO })
    {
      const p = deserializar(serializar(partida(vieja)))
      expect(NODOS_FUEGO.filter((id) => p.estado.red[id] !== NIVEL_MAX_RED)).toEqual([])
      expect(p.estado.fuego.nodos).toEqual(NODOS_FUEGO)
    }
  })

  it('valores rotos se sanean: enteros no negativos, nodos que existen y sin repetir', () => {
    const d = JSON.parse(serializar(partida(lleno)))
    d.estado.fuego = { brasas: -3, brasasTotales: 2.7, fundiciones: 1, nodos: ['eco', 'nada', 'eco', 7] }
    const texto = JSON.stringify(d)
    expect(deserializar(texto).estado.fuego).toMatchObject({ brasas: 0, brasasTotales: 2, fundiciones: 1, nodos: ['eco'] })
  })
})
