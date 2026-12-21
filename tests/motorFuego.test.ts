import { describe, expect, it } from 'vitest'
import { CERRADA, CIERRA, ABRE, ciclo, periodo, vibracion } from '../src/capas/capa3/render/motorFuego'

describe('placas del Motor (beta, solo dibujo)', () => {
  it('se cierran de golpe, quedan cerradas y vuelven a abrirse antes de la vuelta siguiente', () => {
    expect(ciclo(0).cierre).toBe(0)
    expect(ciclo(CIERRA / 2).cierre).toBeLessThan(0.2) // acelera: casi abiertas a mitad del cierre
    expect(ciclo(CIERRA).cierre).toBe(1)
    expect(ciclo(CIERRA + CERRADA).cierre).toBe(1)
    expect(ciclo(CIERRA + CERRADA + ABRE).cierre).toBe(0)
    expect(CIERRA + CERRADA + ABRE).toBeLessThan(periodo(1))
  })
  it('las chispas y el sacudón empiezan en el golpe; con Reducir destellos solo queda el zumbido suave', () => {
    expect(ciclo(CIERRA * 0.9).desdeGolpe).toBe(-1)
    expect(ciclo(CIERRA + 0.1).desdeGolpe).toBeCloseTo(0.1)
    const golpe = vibracion(1, 0, false), calma = vibracion(1, 0, true), quieta = vibracion(0, 5, false)
    expect(golpe).toBeGreaterThan(3)
    expect(calma).toBeLessThan(0.5)
    expect(quieta).toBeLessThan(0.5)
  })
})
