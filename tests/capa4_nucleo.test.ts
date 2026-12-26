// Capa 4: el Núcleo dentro de la partida (tick, reinicios, guardado). Los números contra el simulador están en capa4_sim.test.ts.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG4, compresionNucleo, autoDisponible, avanzarNucleo, colapsar, comprarElemento, elementoListo, estadoInicial, fundir, fusionando, infinito, memoria, puedeAbrir, puedeComprarElemento, tNucleoRecord, tReq, tick, type State,
} from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'

const i0 = estadoInicial()
const con = (e: Partial<State['estrella']>, x: Partial<State> = {}): State => ({ ...i0, ...x, estrella: { ...i0.estrella, encendida: true, ...e } })
const guardar = (s: State): Partida => ({ estado: s, guardadoEn: 1, vistos: {}, record: 0, logros: {} })
const andar = (s: State, segundos: number, paso = 10) => { for (let t = 0; t < segundos; t += paso) s = tick(s, paso, false); return s }

describe('el Núcleo en la partida', () => {
  it('sin entrar a la Capa 4 no pasa nada', () => { const s = { ...i0, infinitos: 5 }; expect(avanzarNucleo(s, 1e9)).toBe(s) })
  it('el primer Infinito da el Hidrógeno; el Helio llega solo y sin Masa solar', () => {
    let s = con({}, { energia: new Decimal('1.8e308'), maxEnergia: new Decimal('1.8e308') })
    expect(andar(s, 3600).estrella.elementos).toBe(0)
    s = tick(infinito(s), 1)
    expect([s.estrella.elementos, fusionando(s), memoria(s)]).toEqual([1, true, 0])
    const min = CFG4.nucleo.min[1] * 60 // a 300 K va a ×1
    s = andar(s, min - 60)
    expect(s.estrella.elementos).toBe(1)
    s = andar(s, 120)
    expect([s.estrella.elementos, s.estrella.fusion, memoria(s)]).toEqual([2, 0, 4])
    expect(autoDisponible(s, 'infinito') && autoDisponible(s, 'cascada')).toBe(true) // la Capa 1 sola, en el momento
    expect(fusionando(s)).toBe(false) // el Litio pide más calor
  })
  it('fusiona también con la Arena frenada en 1e308', () => {
    const s = con({ elementos: 1 }, { infinitos: 1, energia: new Decimal('1.8e308'), maxEnergia: new Decimal('1.8e308') })
    expect(tick(s, 60, false).estrella.fusion).toBeGreaterThan(0)
  })
  it('desde el Litio espera al jugador, y sin Masa solar no se compra', () => {
    const s = avanzarNucleo(con({ elementos: 2, tRecord: 2500, fusion: 0.999, masa: 3, masaTotal: 3 }, { fuego: { ...i0.fuego, tAct: 2500, tMax: 2500 } }), 600)
    expect([s.estrella.elementos, elementoListo(s), puedeComprarElemento(s)]).toEqual([2, true, false])
    expect(comprarElemento(s)).toBe(s)
    expect(avanzarNucleo(s, 1e6)).toBe(s) // terminado, no sigue
    const t = comprarElemento({ ...s, estrella: { ...s.estrella, masa: 10 } })
    expect([t.estrella.elementos, t.estrella.masa, t.estrella.masaTotal]).toEqual([3, 6, 3])
  })
  it('la mínima se alcanza una vez: después de un Colapso frío sigue, más lento', () => {
    const s = colapsar(avanzarNucleo(con({ elementos: 2 }, { fuego: { ...i0.fuego, tAct: 6000, tMax: 6000 } }), 1))
    expect([s.estrella.colapsos, s.fuego.tMax]).toEqual([1, 300])
    expect(tNucleoRecord(s)).toBeGreaterThanOrEqual(6000)
    expect(avanzarNucleo(s, 60).estrella.fusion).toBeGreaterThan(s.estrella.fusion)
  })
  it('con los 26 el Núcleo para', () => { const s = con({ elementos: 26, tRecord: 1e9, tVuelta: 1e9 }); expect(avanzarNucleo(s, 1e9)).toBe(s) })
  it('Nitrógeno y Neón también valen después de fundir; Aluminio deja el Vidrio y la Óptica', () => {
    const base = con({ elementos: 13 }, { cristalesTotales: new Decimal('1e320'), fuego: { ...i0.fuego, tAct: 9000, tMax: 9000, vidrio: new Decimal('1e20'), optica: { ...i0.fuego.optica, lupa: 3 } } })
    const f = fundir(base), c = colapsar(base), sin = colapsar({ ...base, estrella: { ...base.estrella, elementos: 12 } })
    for (const t of [f, c]) { expect(Object.values(t.red).every((n) => n === 4)).toBe(true); expect(t.defectos.completos.length).toBe(8); expect(puedeAbrir(t)).toBe(false) }
    expect([c.fuego.vidrio.toString(), c.fuego.optica.lupa, c.fuego.brasas]).toEqual(['100000000000000000000', 3, 0])
    expect([sin.fuego.vidrio.toNumber(), sin.fuego.optica.lupa]).toEqual([0, 0])
  })
})

describe('guardado', () => {
  it('una partida beta de antes del Núcleo recibe el Hidrógeno y la mínima de su último Colapso', () => {
    const d = JSON.parse(serializar(guardar(con({ colapsos: 3, masa: 40, masaTotal: 310 }))))
    for (const k of ['elementos', 'fusion', 'tRecord', 'tVuelta', 'tAntes', 'neb', 'nebulosa', 'telescopio', 'estelar', 'tipo', 'tipoProximo', 'brasasAntes']) delete d.estado.estrella[k]
    delete d.estado.automat.colapso
    const s = deserializar(JSON.stringify(d)).estado
    expect(s.estrella).toEqual({ ...i0.estrella, encendida: true, colapsos: 3, masa: 40, masaTotal: 310, tRecord: tReq(3), tAntes: tReq(3), tVuelta: 300 * compresionNucleo(s) })
    expect(s.automat.colapso).toEqual(i0.automat.colapso)
    expect(tick(s, 1).estrella.elementos).toBe(1)
  })
  it('va y vuelve a mitad de una fusión, con lo que dan los elementos', () => {
    const s = tick(comprarElemento(con({ elementos: 9, fusion: 1, masa: 90, masaTotal: 500, tRecord: 8000 }, { infinitos: 1 })), 60)
    expect([s.estrella.elementos, s.estrella.fusion > 0]).toEqual([10, true])
    expect(deserializar(serializar(guardar(s))).estado).toEqual(s)
  })
})
