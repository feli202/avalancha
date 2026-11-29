// Motor: cada sector del Reparto del calor tiene su propio color (beta), y sin la marca quedan los de antes.
import { describe, expect, it } from 'vitest'
import { SECTORES } from '../src/core'
import { COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector } from '../src/ui/sectores'

describe('colores de los sectores del Motor', () => {
  it('cada sector tiene un color asignado, en hex', () => {
    for (const k of SECTORES) expect(COLOR_SECTOR[k]).toMatch(/^#[0-9a-f]{6}$/)
    expect(Object.keys(COLOR_SECTOR).sort()).toEqual([...SECTORES].sort())
  })
  it('ningún sector repite color', () => {
    const c = SECTORES.map((k) => COLOR_SECTOR[k])
    expect(new Set(c).size).toBe(SECTORES.length)
  })
  it('beta usa la paleta nueva; sin la marca, la de siempre', () => {
    expect(coloresSector(true)).toBe(COLOR_SECTOR)
    expect(coloresSector(false)).toBe(COLOR_SECTOR_PUBLICO)
    expect(COLOR_SECTOR_PUBLICO.red).toBe('#ff6a3d')
  })
})
