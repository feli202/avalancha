// Animación de la Compresión a velocidad alta (Lecho infinito, beta): no se reinicia en cada compresión, cuenta ×N,
// una animación cada CICLO_MS y la pila solo implota en la primera de una ráfaga.
import { describe, expect, it } from 'vitest'
import { CICLO_MS, Rafaga, SEGUIDA_MS, type Vista } from '../src/ui/rafaga'

/** Comprime `por` veces en cada cuadro de `paso` ms durante `ms`; devuelve [ms, vista] de las que animan. */
function comprimir(r: Rafaga, ms: number, paso: number, beta = true, desde = 0, por = 1) {
  const vistas: [number, Vista][] = []
  for (let t = desde; t < desde + ms; t += paso) {
    const v = r.comprimir(por, t, beta)
    if (v) vistas.push([t, v])
  }
  return vistas
}

describe('Compresión a velocidad alta', () => {
  it('una compresión por cuadro a 60 fps: una animación por ciclo, solo la primera implota, el contador suma todas', () => {
    const r = new Rafaga()
    const vistas = comprimir(r, 10_000, 16) // ~60 fps, 625 cuadros justos
    expect(vistas[0]).toEqual([0, 'completa'])
    expect(vistas.slice(1).every(([, v]) => v === 'ligera')).toBe(true)
    expect(vistas.length).toBe(Math.ceil(10_000 / CICLO_MS))
    for (let i = 1; i < vistas.length; i++) expect(vistas[i][0] - vistas[i - 1][0]).toBeGreaterThanOrEqual(CICLO_MS)
    expect(r.n).toBe(625)
  })

  it('muchas compresiones en un solo cuadro (60 por tick a 120 fps) suman al contador sin animar de más', () => {
    const r = new Rafaga()
    const vistas = comprimir(r, 3000, 1000 / 120, true, 0, 60)
    expect(vistas.length).toBe(2)
    expect(r.n).toBe(360 * 60)
  })

  it('compresiones espaciadas (más de SEGUIDA_MS) son completas y el contador no pasa de 1', () => {
    const r = new Rafaga()
    const vistas = comprimir(r, 30_000, SEGUIDA_MS + 1)
    expect(vistas.every(([, v]) => v === 'completa')).toBe(true)
    expect(vistas.length).toBe(10)
    expect(r.n).toBe(1)
  })

  it('el contador se va tras una pausa y la ráfaga siguiente empieza completa', () => {
    const r = new Rafaga()
    comprimir(r, 2000, 16)
    expect(r.vencer(2000)).toBe(false)
    expect(r.vencer(2000 + SEGUIDA_MS)).toBe(true)
    expect(r.n).toBe(0)
    expect(r.comprimir(1, 2000 + SEGUIDA_MS + 10, true)).toBe('completa')
  })

  it('sin la marca de beta, cada compresión anima completa como siempre', () => {
    const r = new Rafaga()
    const vistas = comprimir(r, 1000, 100, false)
    expect(vistas.length).toBe(10)
    expect(vistas.every(([, v]) => v === 'completa')).toBe(true)
    expect(r.n).toBe(0)
  })

  it('al volver de una ausencia la próxima es completa', () => {
    const r = new Rafaga()
    comprimir(r, 500, 16)
    r.olvidar()
    expect(r.comprimir(1, 520, true)).toBe('completa')
    expect(r.n).toBe(1)
  })
})
