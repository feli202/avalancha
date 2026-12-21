// Las grillas de la pila (capa1/render/grillas.ts): solo la cuadrada de 4 vecinos está implementada; las demás avisan claro.
import { describe, expect, it } from 'vitest'
import { GRILLAS, grillaPorId } from '../src/capas/capa1/render/grillas'

describe('grillas de la pila', () => {
  it('sin pedir nada: la cuadrada de 4 vecinos de siempre', () => expect(grillaPorId()).toMatchObject({ id: 'cuadrada4', vecinos: 4, umbral: 4 }))
  it('las otras están nombradas pero no implementadas', () => {
    for (const id of ['cuadrada8', 'hexagonal', 'radial'] as const) { expect(GRILLAS[id].implementada).toBe(false); expect(() => grillaPorId(id)).toThrow(/no implementada/) }
  })
  it('una grilla que no existe falla', () => expect(() => grillaPorId('x' as any)).toThrow(/desconocida/))
})
