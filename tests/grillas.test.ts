// Las cinco geometrías de la pila (capa1/render/grillas.ts): ninguna pierde granos, se dibujan donde están y dan las medidas del simulador.
import { describe, expect, it } from 'vitest'
import { GEOMETRIAS, PilaGeo, celdaEn, donde, enAnillo, nuevaPila, type Geometria } from '../src/capas/capa1/render/grillas'
import { CENTRO, LADO, LOTE, Pila } from '../src/capas/capa1/render/pila'
import { CFG4 } from '../src/capas/capa4/config'

const suma = (h: ArrayLike<number>) => { let n = 0; for (let i = 0; i < h.length; i++) n += h[i]; return n }
function llenar(p: ReturnType<typeof nuevaPila>, n: number) { for (let q = n; q > 0; q -= LOTE) { p.soltar(Math.min(q, LOTE)); while (!p.estable) p.estabilizar(1e6) } return p }
const medido = (CFG4.geometrias as unknown as { medido: { derrumbes_por_grano: number[] } }).medido

describe('geometrías de la pila', () => {
  it('la Cruz de siempre es la misma pila, y la genérica da celda por celda lo mismo', () => {
    const a = llenar(nuevaPila(), 5000), b = llenar(new PilaGeo('cruz'), 5000)
    expect(a).toBeInstanceOf(Pila)
    expect([...b.h].every((v, i) => v === a.h[i])).toBe(true)
    expect(b.derrumbes).toBe(a.derrumbes)
  })
  it.each(GEOMETRIAS)('%s: conserva los granos, queda estable y mide lo del simulador', (g) => {
    // El simulador mide los últimos 2.000 de 20.000: lo que cuesta cada grano crece con la pila.
    const p = llenar(nuevaPila(g), 18000), antes = p.derrumbes
    llenar(p, 2000)
    expect(suma(p.h)).toBe(20000)
    expect((p.derrumbes - antes) / 2000).toBeCloseTo(medido.derrumbes_por_grano[GEOMETRIAS.indexOf(g)], 0)
  })
  it.each(GEOMETRIAS)('%s: con lugar para pocos, lo que sobra se cae y nada más', (g) => {
    const p = llenar(nuevaPila(g, 16), 6000) as PilaGeo
    expect(suma(p.h) + p.perdidos).toBe(6000)
    expect(p.perdidos).toBeGreaterThan(0)
    const q = new PilaGeo(g, 20) // Más lugar: sigue con la misma arena
    q.heredar(p); llenar(q, 2000)
    expect(suma(q.h) + q.perdidos).toBe(8000)
  })
  it.each(GEOMETRIAS)('%s: cada celda se ve en un lugar, y en ese lugar está ella', (g: Geometria) => {
    const p = llenar(nuevaPila(g), 3000)
    for (let i = 0; i < p.h.length; i++) if (p.h[i]) expect(celdaEn(g, ...(donde(g, i) as [number, number]))).toBe(i)
    expect(celdaEn(g, 0, 0)).toBe(CENTRO)
    if (g === 'hexagonal' || g === 'radial') expect(celdaEn(g, 250, -250)).toBe(-1) // la esquina no da la vuelta a otra celda
  })
  it('Radial: el shader (32 bits) cuenta las mismas celdas por anillo', () => {
    const f = Math.fround
    for (let r = 1; r <= LADO >> 1; r++) expect(Math.trunc(f(f(f(6.283185307) * r) + 0.5))).toBe(enAnillo(r))
  })
})
