// Fallas (fuego de Defectos): además de abrir las cargas 2–5 de los Defectos 1–4, deja hecha para siempre la carga 1 de los 8
// (los 5–8, apenas se abren). docs/capa2/defectos_cargas.md.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import { CFG2, DEFECTOS, cargaActual, cargaHecha, cargas1, entrarDefecto, estadoInicial, falta, fundir, tick, type DefectoId, type State } from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'

const i0 = estadoInicial()
const D14 = DEFECTOS.slice(0, 4), D58 = DEFECTOS.slice(4)
/** Partida beta ya fundida, sin Defectos hechos en la vuelta; `defectos2` = nivel del nodo Defectos II de la Red. */
const partida = (nodos = ['defectos'], defectos2 = 0, ctotLog10 = 0, x: Partial<State> = {}): State => ({
  ...i0, infinitos: 5, red: { ...i0.red, defectos: 4, defectos2 }, cristalesTotales: Decimal.pow10(ctotLog10),
  estratos: { ...i0.estratos, abiertos: 8 }, ...x, fuego: { ...i0.fuego, fundiciones: 1, nodos },
})
const c = (s: State, id: DefectoId) => s.fuego.cargas[DEFECTOS.indexOf(id)]
const enFundir = (s: State) => ({ ...s, cristalesTotales: Decimal.pow10(CFG2.fundicion.requisito_log10) })

describe('Fallas: carga 1 permanente', () => {
  it('los Defectos 1–4 quedan con la carga 1; los 5–8 cerrados, no; sin Fallas, nada', () => {
    const s = cargas1(partida())
    expect(D14.map((d) => c(s, d))).toEqual([1, 1, 1, 1])
    expect(D58.map((d) => c(s, d))).toEqual([0, 0, 0, 0])
    expect(s.defectos.completos).toEqual([...D14])
    const sin = partida([], 4, 200)
    expect(cargas1(sin)).toBe(sin)
  })
  it('los Defectos 5–8 la reciben apenas se abren (también en el tick)', () => {
    let s = tick(partida(['defectos'], 1, 59), 0.1)
    expect(c(s, 'fatiga')).toBe(0) // falta 1e60 de Cristales totales
    s = tick({ ...s, cristalesTotales: Decimal.pow10(80) }, 0.1)
    expect(D58.map((d) => c(s, d))).toEqual([1, 0, 0, 0]) // Frontera pide Defectos II nv2
    s = tick({ ...s, red: { ...s.red, defectos2: 4 }, cristalesTotales: Decimal.pow10(150) }, 0.1)
    expect(D58.map((d) => c(s, d))).toEqual([1, 1, 1, 1])
    expect([...s.defectos.completos].sort()).toEqual([...DEFECTOS].sort())
  })
  it('sigue hecha después de fundir, vuelta tras vuelta, sin rehacerla', () => {
    let s = cargas1(partida(['defectos'], 4, 150))
    for (let v = 0; v < 3; v++) {
      s = fundir(enFundir(s))
      expect(s.defectos.completos).toEqual([...DEFECTOS])
      expect(DEFECTOS.map((d) => cargaHecha(s, d))).toEqual(DEFECTOS.map(() => 1))
    }
  })
  it('un Defecto 5–8 que se abre después de fundir la recibe y la conserva', () => {
    let s = fundir(enFundir(cargas1(partida())))
    expect(s.defectos.completos).toEqual([...D14])
    s = cargas1({ ...s, red: { ...s.red, defectos2: 1 }, cristalesTotales: Decimal.pow10(60) })
    s = fundir(enFundir(s))
    expect(s.defectos.completos).toEqual([...D14, 'fatiga'])
  })
  it('no toca el Defecto en curso; lo toma al salir', () => {
    const s = partida(['defectos'], 0, 0, { defectos: { completos: [], actual: 'macla', reintento: {} } })
    const t = cargas1(s)
    expect([c(t, 'macla'), c(t, 'vacancia')]).toEqual([0, 1])
    expect(cargaActual(t)).toBe(1)
  })
  it('las cargas 2–5 ya hechas no bajan', () => {
    const s = partida(['defectos', 'defectos2'], 4, 150)
    const t = cargas1({ ...s, fuego: { ...s.fuego, cargas: DEFECTOS.map((_, k) => (k === 2 ? 4 : 0)) } })
    expect(t.fuego.cargas).toEqual([1, 1, 4, 1, 1, 1, 1, 1])
  })
})

describe('el efecto viejo de Fallas sigue igual', () => {
  it('abre las cargas 2–5 de los Defectos 1–4 (no las de los 5–8 sin Fallas profundas)', () => {
    const s = cargas1(partida(['defectos'], 4, 150))
    expect(falta(s, 'vacancia')).toBe('')
    expect(cargaActual(entrarDefecto(s, 'vacancia'))).toBe(2)
    expect(falta(s, 'fatiga')).toBe('hecho')
    const p = cargas1(partida(['defectos', 'defectos2'], 4, 150))
    expect(cargaActual(entrarDefecto(p, 'vidrio'))).toBe(2)
  })
})

describe('migración', () => {
  const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }
  const guardada = (estado: State, beta = true): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, ...(beta && { beta: MARCA }) })
  const cargar = (s: State, beta = true) => deserializar(serializar(guardada(s, beta))).estado
  it('una partida con Fallas recibe la carga 1 al cargar, sin perder lo que tenía', () => {
    const s = partida(['defectos'], 1, 70)
    const vieja = { ...s, fuego: { ...s.fuego, cargas: DEFECTOS.map((_, k) => (k === 1 ? 3 : 0)) } } // guardada antes del cambio
    const e = cargar(vieja)
    expect(e.fuego.cargas).toEqual([1, 3, 1, 1, 1, 0, 0, 0])
    expect([...e.defectos.completos].sort()).toEqual([...D14, 'fatiga'].sort())
    expect(cargar(e).fuego.cargas).toEqual(e.fuego.cargas) // guardar y volver a cargar no cambia nada
  })
  it('sin Fallas, o sin la marca de beta, nada cambia', () => {
    expect(cargar(partida([], 4, 150)).fuego.cargas).toEqual(DEFECTOS.map(() => 0))
    const publica = { ...partida(['defectos'], 4, 150), fuego: { ...partida().fuego, fundiciones: 0 } }
    expect(cargar(publica, false).fuego.cargas).toEqual(DEFECTOS.map(() => 0))
    expect(cargar(publica, false).defectos.completos).toEqual([])
  })
})
