// Capa 4: la pantalla de la tabla periódica. Los datos de química, los textos y las guías están completos para los 26.
import { expect, it, vi } from 'vitest'
import { CFG4, ELEMENTOS, efectoElemento, estadoInicial, proximamente, type State } from '../src/core'
import { FAMILIAS, LLAMA, MARCAS, familia, grupo, periodo } from '../src/capas/capa4/tabla'
import { LINEAS, VISIBLE } from '../src/capas/capa4/render/espectro'
import { en } from '../src/strings/en'
import { es } from '../src/strings/es'
vi.hoisted(() => { globalThis.matchMedia = (() => ({ matches: false })) as unknown as typeof matchMedia }) // lo pide render/gl.ts
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica', calma: false }, avisoActivo: () => true, quieto: () => false, uiMs: () => 100 }))
const { guiaEnSuLugar, juego, revelar } = await import('../src/ui/juego.svelte')

const Z = ELEMENTOS.map((_, i) => i + 1), sim = (f: (z: number) => boolean) => Z.filter(f).map((z) => ELEMENTOS[z - 1]).join(' ')

it('cada elemento en su lugar de la tabla real, sin pisarse', () => {
  expect(new Set(Z.map((z) => `${periodo(z)}-${grupo(z)}`)).size).toBe(26)
  expect([1, 2, 3, 4].map((p) => sim((z) => periodo(z) === p))).toEqual(['H He', 'Li Be B C N O F Ne', 'Na Mg Al Si P S Cl Ar', 'K Ca Sc Ti V Cr Mn Fe'])
  expect(Object.fromEntries(FAMILIAS.map((f) => [f, sim((z) => familia(z) === f)]))).toEqual({
    alcalino: 'Li Na K', alcalinoterreo: 'Be Mg Ca', transicion: 'Sc Ti V Cr Mn Fe', metal: 'Al', metaloide: 'B Si', nometal: 'H C N O P S', halogeno: 'F Cl', noble: 'He Ne Ar',
  })
  expect(Object.keys(MARCAS).sort()).toEqual([...FAMILIAS].sort())
})

it('cada uno con su espectro visible y sus textos en los dos idiomas; los números salen del config', () => {
  for (const e of ELEMENTOS) {
    expect(LINEAS[e].length, e).toBeGreaterThan(0)
    expect(LINEAS[e].every(([nm]) => nm >= VISIBLE[0] && nm <= VISIBLE[1]), e).toBe(true)
    for (const l of [es, en]) {
      const t = l.vacio.tabla.elementos[e]
      expect(t.length === 3 && t.every(Boolean), e).toBe(true)
      expect(/\d/.test(t[1]), `${e}: número a mano`).toBe(false)
      const f = efectoElemento(ELEMENTOS.indexOf(e) + 1)
      expect(t[1].includes('{n}'), e).toBe(!!(f.red || f.red_todos || f.fuego?.length))
      expect(t[1].includes('{x}'), e).toBe(!!f.temple_x)
    }
  }
  expect(Object.keys(LLAMA)).toEqual(['Li', 'Na', 'K', 'Ca'])
})

it('"próximamente" es de los que dependen de un sistema que no existe', () => {
  expect(sim((z) => !proximamente(z))).toBe('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe')
  expect(Object.keys(CFG4.elementos).length).toBeGreaterThanOrEqual(26)
})

it('las guías salen la primera vez que se mira la tabla, en orden', () => {
  const s: State = { ...estadoInicial(), estrella: { ...estadoInicial().estrella, encendida: true, elementos: 1 } }
  juego.vistos = { guias: true }; juego.guias = []
  juego.capa = 'capa4'; juego.sistema = 'colapso'
  revelar(s)
  expect(juego.guias.filter((k) => k.startsWith('c4_') && guiaEnSuLugar(k))).toEqual(['c4_colapso'])
  juego.sistema = 'elementos'
  revelar(s)
  expect(juego.guias.filter((k) => k.startsWith('c4_') && guiaEnSuLugar(k))).toEqual(['c4_tabla', 'c4_nucleo', 'c4_familias'])
})
