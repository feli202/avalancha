// Capa 4, prompt 12: los automáticos que dan los logros, su papel y su guardado, y la Supernova (docs/capa4/logros.md y supernova.md).
import { describe, expect, it, vi } from 'vitest'
import Decimal from 'break_infinity.js'
import { CFG4, ELEMENTOS, avanzarGigantes, comprarElemento, costoElemento, estadoInicial, papelLleno, proximamente, supernova, tick, type State } from '../src/core'
import { deserializar, serializar } from '../src/guardado/guardado'
import { en } from '../src/strings/en'
import { es } from '../src/strings/es'
import { LOGROS_C4, descLogro, nombreLogro, nuevosLogros } from '../src/ui/logros'

vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica' } }))
const { filasResumen } = await import('../src/ui/resumen')

const i0 = estadoInicial()
const partida = (elementos: number, mas: Partial<State['estrella']> = {}, logros: string[] = []): State =>
  ({ ...i0, infinitos: 1, logros, estrella: { ...i0.estrella, encendida: true, elementos, masa: 1e9, masaTotal: 1e9, ...mas } })

describe('los logros de la Capa 4', () => {
  it('nombre y descripción en los dos idiomas, sin porcentajes ni números sueltos', () => {
    for (const k of LOGROS_C4) {
      expect([es, en].every((t) => t.logros.lista[k]?.length === 2), k).toBe(true)
      expect(`${nombreLogro(k)} ${descLogro(k)}`, k).not.toMatch(/undefined|\bNaN\b|%|\{|[Ll]lave/)
    }
  })
  it('sin la estrella encendida o sin beta, ninguno', () => {
    const c4 = (s: State, beta: boolean) => nuevosLogros(s, 0, {}, beta).filter((k) => LOGROS_C4.includes(k))
    expect([c4(i0, true), c4(partida(26), false)]).toEqual([[], []])
    expect(c4(partida(1), true)).toEqual(['primeraLuz'])
  })
  it('No metales: los elementos se compran solos, pero nunca el Hierro; con el interruptor apagado, ninguno', () => {
    const listo = (z: number) => partida(z, { fusion: 1 }, ['noMetales']), z = (s: State) => tick(s, 0.05).estrella.elementos
    expect(z(listo(16))).toBe(17)
    expect(z(listo(24))).toBe(25)
    expect(z(listo(25))).toBe(25)
    expect(z({ ...listo(16), logros: [] })).toBe(16)
    expect(z({ ...listo(16), auto: { ...i0.auto, elementos: false } })).toBe(16)
    expect(z({ ...listo(16), estrella: { ...listo(16).estrella, masa: costoElemento(17) - 1 } })).toBe(16)
  })
  it('Metaloides: la Nebulosa y el Telescopio se compran solos, la más barata primero, y pagan', () => {
    const s = { ...partida(14, {}, ['metaloides']), fuego: { ...i0.fuego, vidrio: Decimal.pow10(1000) } }
    let t = s
    for (let i = 0; i < 12; i++) t = tick(t, 0.05)
    const n = { ...t.estrella.nebulosa, ...t.estrella.telescopio }
    expect(Object.values(n).reduce((a, b) => a + b, 0)).toBe(12)
    const Q = { ...CFG4.nebulosa.mejoras, ...CFG4.nebulosa.telescopio } as Record<string, { c0: number; paso: number }>
    const pagado = Math.max(...Object.entries(n).filter(([, v]) => v).map(([k, v]) => Q[k].c0 + Q[k].paso * (v - 1)))
    for (const [k, v] of Object.entries(n)) expect(Q[k].c0 + Q[k].paso * v, k).toBeGreaterThanOrEqual(pagado - 1e-9) // nada más barato quedó sin comprar
    expect(tick({ ...s, logros: [] }, 0.05).estrella.nebulosa).toEqual(i0.estrella.nebulosa)
  })
  it('Zona sísmica: el papel anota más gigantes, y un papel largo sobrevive al guardado', () => {
    const lleno = (logros: string[]) => { let s = partida(20, {}, logros); s = { ...s, auto: { ...s.auto, papel: false } }; for (let i = 0; i < 400; i++) s = avanzarGigantes(s, 60); return s }
    const a = lleno([]), b = lleno(['zonaSismica']), K = CFG4.criticalidad.papel
    expect([a, b].map((s) => [papelLleno(s), s.estrella.criticalidad.papel])).toEqual([[true, K], [true, K + CFG4.recompensas.zonaSismica.papel]])
    const p = deserializar(serializar({ estado: b, guardadoEn: 1.7e12, vistos: { capa5: true }, record: 0, logros: { zonaSismica: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 } }))
    expect([p.estado.estrella.criticalidad.papel, p.estado.logros, p.vistos.capa5]).toEqual([b.estrella.criticalidad.papel, ['zonaSismica'], true])
  })
})

describe('la Supernova', () => {
  it('llega al sumar el Hierro, ni antes ni sola', () => {
    const s = partida(25, { fusion: 1 })
    expect([supernova(s), supernova(tick(s, 60)), supernova(comprarElemento(s))]).toEqual([false, false, true])
    expect(proximamente(ELEMENTOS.length)).toBe(false)
  })
  it('el resumen: seis filas, con los decimales de π que se midieron', () => {
    const f = Object.fromEntries(filasResumen(partida(26, { colapsos: 56, vacio: { ...i0.estrella.vacio, cifras: 4 } }), 1234, 3))
    expect(Object.keys(f)).toHaveLength(6)
    expect([f[es.resumen.capa4.colapsos], f[es.resumen.capa4.elementos], f[es.resumen.capa4.pi]]).toEqual(['56', '26 / 26', '3,1415'])
  })
})
