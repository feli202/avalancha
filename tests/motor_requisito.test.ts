// Motor (beta): la ficha de cada ícono cerrado dice qué fuego lo abre, el nivel del nodo y las Brasas, con el progreso.
import { describe, expect, it, vi } from 'vitest'
import { CFG2, estadoInicial, requisitoSector, type State } from '../src/core'
import { en } from '../src/strings/en'
import { es } from '../src/strings/es'

vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica' } }))
const { fichaSector } = await import('../src/ui/motorRequisito')

/** Primera vuelta fundida, 3 Brasas, el nodo Estratos en nv2, Frío en nv4 y Engarces sin comprar. */
const vuelta = (f: Partial<State['fuego']> = {}): State => {
  const s = estadoInicial()
  return { ...s, red: { ...s.red, estratos: 2, frio: 4 }, fuego: { ...s.fuego, fundiciones: 1, brasas: 3, ...f } }
}

describe('ficha de los sectores cerrados del Motor', () => {
  it('Pila y Red abren con la Fundición: no tienen ficha', () => {
    expect(requisitoSector(vuelta(), 'pila')).toBeNull()
    expect(fichaSector(vuelta(), 'red', es)).toBeNull()
  })

  it('Estratos (El Horno): nodo nv 2 / 4 y 3 / 1 Brasas (esa fila ya está)', () => {
    expect(CFG2.red_fuego.estratos.precio).toBe(1)
    expect(fichaSector(vuelta(), 'estratos', es)).toEqual({
      titulo: 'Estratos',
      que: 'Se abre al encender El Horno: la llama del nodo Estratos de la Red, con el nodo en nivel 4 en esta vuelta.',
      filas: [{ texto: 'Estratos nv 2 / 4', p: 0.5 }, { texto: '3 / 1 Brasas', p: 1 }],
    })
  })

  it('Escarcha (Escarcha eterna): nodo Frío completo, 3 Brasas de las que pide', () => {
    const f = fichaSector(vuelta(), 'escarcha', es)!
    expect(f.titulo).toBe('Escarcha')
    expect(f.que).toBe('Se abre al encender Escarcha eterna: la llama del nodo Frío de la Red, con el nodo en nivel 4 en esta vuelta.')
    const precio = CFG2.red_fuego.frio.precio
    expect(f.filas).toEqual([{ texto: 'Frío nv 4 / 4', p: 1 }, { texto: `3 / ${precio} Brasas`, p: Math.min(1, 3 / precio) }])
  })

  it('Relicario (Relicario de fuego): nodo Engarces en 0, 3 / su precio en Brasas; en inglés también', () => {
    const pr = CFG2.red_fuego.engarces.precio.toLocaleString('es-AR'), pe = pr // el formato de números no depende del idioma
    expect(fichaSector(vuelta(), 'relicario', es)!.filas.map((x) => x.texto)).toEqual(['Engarces nv 0 / 4', `3 / ${pr} Brasas`])
    const f = fichaSector(vuelta(), 'relicario', en)!
    expect(f.titulo).toBe('Reliquary')
    expect(f.que).toContain('Fire Reliquary: the flame of the Sockets node')
    expect(f.filas.map((x) => x.texto)).toEqual(['Sockets lv 0 / 4', `3 / ${pe} Embers`])
  })

  it('con el fuego encendido el sector abre y la ficha desaparece', () => {
    const s = vuelta({ nodos: ['estratos', 'frio', 'engarces'] })
    for (const k of ['estratos', 'escarcha', 'relicario'] as const) expect(fichaSector(s, k, es)).toBeNull()
  })
})
