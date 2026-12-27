// Capa 4: nunca más de 3 destellos por segundo (WCAG 2.3.1). La pila viva del caso peor, la Expansión llenándose, con la luz de cada celda como la
// dibuja estrella.ts. La medida de verdad, sobre la pantalla: scripts/medir-destellos-capa4.mjs.
import { describe, expect, it } from 'vitest'
import { fundir } from '../src/capas/capa4/render/estrella'
import { PilaViva } from '../src/capas/capa4/render/pilaViva'

const FPS = 30, LUZ = [0.005, 1, 0.04, 0.25] // brillo de cada altura, contra la más clara

/** Destellos en el peor segundo: pares de cuadros en los que un cuarto de la pila cambia al menos 0,1 de luz. */
function destellos(conFundido: boolean) {
  const pila = new PilaViva('radial', 36), n = pila.echar(1).celdas.length
  const va = new Float32Array(4 * n), luz = new Float32Array(n), sentido = new Int8Array(n), cambios: number[] = []
  for (let f = 0; f < 4 * FPS; f++) {
    const { celdas, area } = pila.echar(90), meta = new Uint8Array(4 * n)
    celdas.forEach((v, i) => { if (v) meta[4 * i + v - 1] = 255 })
    if (conFundido) fundir(va, meta, 1 / FPS)
    else va.set(meta)
    let cuantas = 0
    for (let i = 0; i < n; i++) {
      const y = LUZ.reduce((a, l, h) => a + (l * va[4 * i + h]) / 255, 0), d = y - luz[i]
      if (Math.abs(d) >= 0.1 && Math.sign(d) !== sentido[i]) { sentido[i] = Math.sign(d); luz[i] = y; cuantas++ }
      else if (Math.sign(d) === sentido[i]) luz[i] = y
    }
    if (f >= FPS) cambios.push(+(cuantas >= area / 4)) // el primer segundo la pila todavía es un punto
  }
  return Math.max(...cambios.slice(FPS - 1).map((_, i) => cambios.slice(i, i + FPS).reduce((a, b) => a + b) / 2))
}

describe('destellos de una pila viva', () => {
  it('sin fundir se pasa y fundida no', () => {
    expect(destellos(false)).toBeGreaterThan(3)
    expect(destellos(true)).toBeLessThanOrEqual(3)
  })
  it('fundir llega justo a la altura nueva, y de golpe con el reloj quieto', () => {
    const meta = new Uint8Array([255, 0, 0, 255]), va = new Float32Array([0, 255, 0, 255])
    let vueltas = 0
    while (fundir(va, meta, 1 / FPS)) vueltas++
    expect([...va]).toEqual([...meta])
    expect(vueltas).toBeLessThan(2 * FPS)
    const quieta = new Float32Array(4)
    fundir(quieta, meta, Infinity)
    expect([...quieta]).toEqual([...meta])
  })
})
