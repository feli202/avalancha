// El tiempo hasta la Compresión (eta.ts): estable con una tasa que oscila, "calculando…" al reiniciar, "¡ya casi!" al final.
import { describe, expect, it } from 'vitest'
import { CAMBIO_S, Estimador, MIN_MUESTRAS, type Lectura } from '../src/ui/eta'

/** Juega `seg` segundos a 10 cuadros/s con log10 E = e(t); devuelve [t, lectura] de cada cuadro. */
function jugar(e: (t: number) => number, meta: (t: number) => number, seg: number, est = new Estimador()) {
  const out: [number, Lectura][] = []
  for (let t = 0; t <= seg; t += 0.1) { est.medir(t, e(t), meta(t), 'a'); out.push([t, est.lectura]) }
  return out
}
const unidades = (l: [number, Lectura][]) => l.flatMap(([t, x]) => (x.tipo === 'tiempo' ? [[t, x.unidad] as const] : []))

describe('tiempo hasta la Compresión', () => {
  it('recién reiniciado dice "calculando" hasta tener muestras; con una tasa pareja da el tiempo justo', () => {
    const l = jugar((t) => 10 + 0.1 * t, () => 15, 30)
    expect(l.find(([t]) => t > MIN_MUESTRAS - 2)?.[1].tipo).toBe('calculando')
    const [, fin] = l.at(-1)!
    expect(fin).toMatchObject({ tipo: 'tiempo', unidad: 's' })
    expect(Math.abs((fin as { seg: number }).seg - (15 - 13) / 0.1)).toBeLessThan(1.5) // la última muestra es de hasta 1 s antes
  })

  it('con una tasa que oscila alrededor del borde min/s, la unidad no salta más de una vez cada varios segundos', () => {
    // La tasa oscila ×(1 ± 0,6) cada 6 s, con dientes de compras que gastan Energía cada 4 s; la meta queda a ~60 s.
    const r = 0.1
    const e = (t: number) => 50 + r * t + 0.6 * r * (6 / (2 * Math.PI)) * Math.sin((2 * Math.PI * t) / 6) - 0.05 * ((t % 4) / 4)
    const l = jugar(e, (t) => 50 + r * t + 6, 240)
    // La estimación cruza el borde de 60 s ida y vuelta (sin histéresis, el texto saltaría de unidad decenas de veces).
    const segs = l.flatMap(([, x]) => (x.tipo === 'tiempo' ? [x.seg] : []))
    expect(Math.min(...segs)).toBeLessThan(60)
    expect(Math.max(...segs)).toBeGreaterThan(60)
    const u = unidades(l)
    const cambios = u.filter(([, x], i) => i > 0 && x !== u[i - 1][1]).map(([t]) => t)
    for (let i = 1; i < cambios.length; i++) expect(cambios[i] - cambios[i - 1]).toBeGreaterThanOrEqual(CAMBIO_S)
    // El texto se recalcula como mucho una vez por segundo de juego.
    const est = new Estimador()
    let n = 0
    for (let t = 0; t < 60; t += 0.1) n += +est.medir(t, e(t), 50 + r * t + 6, 'a')
    expect(n).toBeLessThanOrEqual(61)
  })

  it('una unidad nueva que se sostiene sí se muestra (de horas a minutos cuando de verdad falta poco)', () => {
    const u = unidades(jugar((t) => 0.01 * t, () => 0.01 * 3700, 3700)).map(([, x]) => x)
    expect(u[0]).toBe('h')
    expect(u).toContain('min')
    expect(u.at(-1)).toBe('s')
  })

  it('a pocos segundos dice "¡ya casi!"; si la tasa cambia muchísimo, "calculando"; al reiniciar la corrida, de cero', () => {
    const est = new Estimador()
    jugar((t) => t, () => 63, 60, est)
    expect(est.lectura.tipo).toBe('casi')
    const salto = jugar((t) => (t < 25 ? 0.001 * t : 0.025 + 1 * (t - 25)), () => 1000, 40)
    expect(salto.at(-1)![1].tipo).toBe('calculando')
    est.medir(61, 0, 63, 'b')
    expect(est.lectura.tipo).toBe('calculando')
  })
})
