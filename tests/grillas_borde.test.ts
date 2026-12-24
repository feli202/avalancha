// La Expansión (Capa 4) corre el borde de la pila sin armar otra tabla (render/grillas.ts, PilaGeo.borde).
import { describe, expect, it } from 'vitest'
import { GEOMETRIAS, PilaGeo, distancia } from '../src/capas/capa1/render/grillas'

const echar = (p: PilaGeo, n: number) => { for (; n > 0; n -= 4) { p.soltar(4); p.estabilizar() } return p }
const suma = (p: PilaGeo) => p.h.reduce((a, b) => a + b, 0)
describe.each(GEOMETRIAS.map((g) => [g]))('%s', (g) => {
  it('con el borde corrido es la misma pila que una armada de ese tamaño', () => {
    const a = new PilaGeo(g, 30), b = new PilaGeo(g, 16)
    a.borde(16)
    echar(a, 4000); echar(b, 4000)
    expect(a.h).toEqual(b.h)
    expect(a.perdidos).toBe(b.perdidos); expect(a.perdidos).toBeGreaterThan(0)
  })
  it('al crecer no se pierde ni se inventa arena, y llega hasta el borde nuevo sin pasarlo', () => {
    const p = new PilaGeo(g, 30)
    p.borde(16)
    echar(p, 2400)
    const antes = suma(p), perdidos = p.perdidos
    p.borde(20)
    expect(suma(p)).toBe(antes)
    echar(p, 4000)
    expect(suma(p) + p.perdidos - perdidos).toBe(antes + 4000)
    const lejos = Math.max(...Array.from(p.h.keys()).filter((i) => p.h[i]).map((i) => distancia(g, i)))
    expect(lejos).toBeGreaterThanOrEqual(18); expect(lejos).toBeLessThan(20)
  })
})
