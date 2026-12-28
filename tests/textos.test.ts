// Los textos: las mismas claves en los dos idiomas, sin jerga del proyecto, y cada número con su tooltip.
import { expect, it, vi } from 'vitest'
import { estadoInicial } from '../src/core'
import { en } from '../src/strings/en'
import { es } from '../src/strings/es'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica' } }))
const { ayudaNumero } = await import('../src/ui/ayudas.svelte')

/** [ruta, texto]; de una función, su código (trae las palabras). */
const hojas = (x: unknown, ruta = ''): [string, string][] =>
  x && typeof x === 'object' ? Object.entries(x).flatMap(([k, v]) => hojas(v, `${ruta}.${k}`)) : [[ruta, String(x)]]

it('las mismas claves en español y en inglés', () => {
  const claves = (x: unknown) => hojas(x).map(([r]) => r).sort()
  expect(claves(en)).toEqual(claves(es))
})

it('sin nombres internos ni palabras de otro sistema', () => {
  const sin = (x: object, malas: RegExp) => hojas(x).filter(([r, t]) => !r.startsWith('.debug') && malas.test(t)).map(([r]) => r)
  expect(sin(es, /\b1\.[12]\b|M_B|\bfase\b|proporcionalmente|equipar|equipada/)).toEqual([])
  expect(sin(en, /\b1\.[12]\b|M_B|\bphase\b|Network|Furnace|Tempering|toppling[s]|set relic/)).toEqual([])
})

it('cada número tiene nombre y de dónde sale, al empezar y con la estrella encendida', () => {
  const s = estadoInicial()
  for (const e of [s, { ...s, estrella: { ...s.estrella, encendida: true } }])
    for (const k of Object.keys(es.guia.numero) as (keyof typeof es.guia.numero)[]) {
      const t = ayudaNumero(e, k)
      expect(t.titulo && t.que, k).toBeTruthy()
      expect(t.ahora ?? '', k).not.toMatch(/NaN|undefined|Infinity/)
    }
})
