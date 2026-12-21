import { describe, it, expect } from 'vitest'
import { marco } from '../src/capas/capa1/render/marcos'

// Contexto 2D falso: anota las llamadas que importan para el marco "exponent".
function ctxFalso() {
  const log: { f: string; a: number[] }[] = []
  const g: Record<string, unknown> = {
    measureText: (t: string) => ({ width: t.length * 10, actualBoundingBoxAscent: 14, actualBoundingBoxDescent: 0 }),
    beginPath() {}, stroke() {}, fill() {},
    arc: (...a: number[]) => log.push({ f: 'arc', a }),
    fillRect: (...a: number[]) => log.push({ f: 'fillRect', a }),
    fillText: (_t: string, ...a: number[]) => log.push({ f: 'fillText', a }),
  }
  return { g: g as unknown as CanvasRenderingContext2D, log }
}

describe('marco exponent', () => {
  for (const [nombre, r, u] of [['PC', 300, 300], ['celular', 80, 80], ['foto', 900, 900]] as const) {
    it(`${nombre}: arco con hueco abajo, sin recuadro, eˣ centrado en el hueco`, () => {
      const { g, log } = ctxFalso()
      marco(g, 'exponent', 1000, r, '#fff', u)
      expect(log.some((l) => l.f === 'fillRect')).toBe(false)
      const arcos = log.filter((l) => l.f === 'arc')
      expect(arcos).toHaveLength(1)
      const [, , rr, ini, fin] = arcos[0].a
      const h = ini - Math.PI / 2
      expect(h).toBeGreaterThan(0)
      expect(fin).toBeCloseTo(Math.PI / 2 - h) // hueco simétrico alrededor de abajo (π/2)
      expect(rr * 2 * h).toBeGreaterThan(20) // el hueco es más ancho que el texto (2 letras × 10 px)
      const texto = log.find((l) => l.f === 'fillText')!
      expect(texto.a[0]).toBe(1000)
      expect(texto.a[1]).toBeCloseTo(1000 + rr + 7) // la tinta queda centrada sobre la línea
    })
  }
})
