// Capa 4: los planetas reemplazan a las reliquias sin perder poder. Las fórmulas contra el simulador están en capa4_sim.test.ts.
import { describe, expect, it } from 'vitest'
import { CFG4, PLANETAS, avanzarPlanetas, colapsar, comprarElemento, efectoTipo, elegirGemelo, estadoInicial, moverOrbita, reliquiasDelInfinito, resonancias, tiposReliquia, type State } from '../src/core'
import { deserializar, serializar } from '../src/guardado/guardado'

const i0 = estadoInicial()
const piezas = PLANETAS.map((tipo, i) => ({ id: i + 1, tipo: tipo as string, nivel: 5 - i, foto: '', inf: 1 }))
const con = (elementos: number): State => ({ ...i0, infinitos: 3, red: { ...i0.red, engarces: 4, engarces2: 4 }, fuego: { ...i0.fuego, fundiciones: 2 },
  relicario: { ...i0.relicario, piezas, equipadas: [1, 2, 3] }, estrella: { ...i0.estrella, encendida: true, elementos, masa: 1e6, masaTotal: 1e6, fusion: 1 } })
const guardar = (s: State) => JSON.parse(serializar({ estado: s, guardadoEn: 1, vistos: {}, record: 0, logros: {} }))

describe('de reliquias a planetas', () => {
  it('formar un planeta no baja ningún efecto, y su tipo deja de dar reliquias', () => {
    const s = con(2), n = comprarElemento(s)
    expect(n.estrella.elementos).toBe(3)
    for (const t of PLANETAS) expect(efectoTipo(n, t)).toBeGreaterThanOrEqual(efectoTipo(s, t))
    expect([tiposReliquia(n), n.relicario.piezas.some((p) => p.tipo === 'cauce')]).toEqual([['cascada', 'mutaciones'], false])
  })
  it('una partida beta que ya tenía los tres elementos carga con el mismo poder, y cargar dos veces da lo mismo', () => {
    const d = guardar(con(14)), antes = con(2)
    for (const k of ['orbitas', 'hereda', 'cometa', 'gemelo']) delete d.estado.estrella[k]
    const r = deserializar(JSON.stringify(d)).estado
    for (const t of PLANETAS) expect(efectoTipo(r, t)).toBeCloseTo(efectoTipo(antes, t))
    expect([r.relicario.piezas, r.relicario.equipadas]).toEqual([[], []])
    expect(deserializar(JSON.stringify(guardar(r))).estado).toEqual(r)
    expect(reliquiasDelInfinito(r, 9)).toBe(r)
  })
  it('lo heredado dura hasta el Colapso; el nivel y la órbita quedan', () => {
    const s = con(14), listo = avanzarPlanetas({ ...s, relicario: i0.relicario, fuego: { ...s.fuego, tAct: 1e9, tMax: 1e9 }, estrella: { ...s.estrella, hereda: { cauce: 9, cascada: 9, mutaciones: 9 } } }, 3600)
    const c = colapsar(moverOrbita(listo, 'cauce', 1))
    expect(c.estrella.hereda).toEqual(i0.estrella.hereda)
    expect(c.estrella.orbitas).toEqual({ ...listo.estrella.orbitas, cauce: { ...listo.estrella.orbitas.cauce, radio: 1, quieta: 0 } })
  })
  it('con el Argón las órbitas se encadenan solas en 2:1; apagado, no las toca', () => {
    const s = con(18)
    expect(resonancias(s)).toHaveLength(0)
    expect(resonancias(avanzarPlanetas(s, 1)).map((r) => r[2])).toEqual([2, 2])
    expect(avanzarPlanetas({ ...s, auto: { ...s.auto, orbitas: false } }, 1).estrella.orbitas.cauce.radio).toBe(s.estrella.orbitas.cauce.radio)
  })
  it('el quinto planeta repite el efecto del elegido', () => {
    const s = avanzarPlanetas({ ...con(14), relicario: i0.relicario }, 36000), q = elegirGemelo({ ...s, estrella: { ...s.estrella, estelar: ['engarces'] } }, 'cascada')
    expect(q.estrella.gemelo).toBe('cascada')
    expect(efectoTipo(q, 'cascada')).toBeCloseTo(2 * efectoTipo(s, 'cascada'))
    expect(efectoTipo(q, 'cauce')).toBeCloseTo(efectoTipo(s, 'cauce'))
  })
  it('con dos tipos que siguen siendo reliquias, una de cada tipo no deja ninguna esperando', () => {
    const s = con(3), r = reliquiasDelInfinito({ ...s, relicario: i0.relicario }, 4)
    expect(r.relicario.pendiente).toBe(0)
    expect(r.relicario.piezas.map((p) => p.tipo).sort()).toEqual(['cascada', 'mutaciones'])
  })
  it('mover cuesta Masa solar y respeta los límites', () => {
    const s = con(14), R = CFG4.planetas
    expect(moverOrbita(s, 'cauce', 2).estrella.masa).toBe(s.estrella.masa - R.costo_orbita)
    for (const r of [R.radio_min - 0.1, R.radio_max + 0.1, R.radio_inicial]) expect(moverOrbita(s, 'cauce', r)).toBe(s)
  })
})
