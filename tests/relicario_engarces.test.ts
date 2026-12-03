// Engarces nv4 y Relicario de fuego (pedido de Feli, 2026-12-03): con "una de cada tipo" se engarza la mejor de cada tipo (no
// dos Cauce); el Relicario de fuego trae una reliquia de cada tipo cada cada_s segundos, ya fusionadas, y las engarzadas rinden
// × reliquias_x. Las partidas que tenían dos del mismo tipo se arreglan al cargar.
import { describe, expect, it, vi } from 'vitest'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica' } }))
import { importar } from '../src/guardado/guardado'
import REAL from '../docs/capa2/partidas/mi_partida_fin_capa1.txt?raw'
import { CFG2, TIPOS, efectoTipo, equipadas, equiparMejores, estadoInicial, ordenarResumen, tick, type Pieza, type State } from '../src/core'

const i0 = estadoInicial()
const pz = (id: number, tipo: string, nivel: number): Pieza => ({ id, tipo, nivel, foto: '', inf: 1 })
/** Dos Cauce altos engarzados, Cascada y Mutaciones más bajas, Engarces nv4 (3 espacios, una de cada tipo), ya fundida. */
const conDosCauce = (fuego = false): State => ({
  ...i0, infinitos: 5, granos: 1e6,
  red: { ...i0.red, engarces: 4 },
  relicario: { ...i0.relicario, piezas: [pz(1, 'cauce', 5), pz(2, 'cauce', 4), pz(3, 'cascada', 3), pz(4, 'mutaciones', 1)], equipadas: [1, 2, 3] },
  fuego: { ...i0.fuego, fundiciones: 3, nodos: fuego ? ['engarces'] : [] },
})
const tipos = (s: State) => equipadas(s).map((p) => p.tipo).sort()

describe('Engarces nv4: una de cada tipo', () => {
  it('engarza la mejor de cada tipo, no dos del mismo', () => {
    const s = equiparMejores(conDosCauce())
    expect(tipos(s)).toEqual([...TIPOS].sort())
    expect(equipadas(s).find((p) => p.tipo === 'cauce')!.nivel).toBe(5)
  })
  it('una partida con dos Cauce engarzados se arregla al cargar', () => {
    expect(tipos(ordenarResumen(conDosCauce()))).toEqual([...TIPOS].sort())
  })
})

describe('Relicario de fuego', () => {
  const C = CFG2.red_fuego.engarces
  it('cada cada_s segundos llega una reliquia de cada tipo', () => {
    const s = conDosCauce(true)
    const n = s.relicario.piezas.length + s.relicario.espera.length
    let t = s
    for (let k = 0; k < C.cada_s * 4; k++) t = tick(t, 0.25)
    expect(t.relicario.piezas.length + t.relicario.espera.length).toBe(n + TIPOS.length) // ni fusionadas todavía (una por tipo)
    expect(tipos(t)).toEqual([...TIPOS].sort())
  })
  it('un tick largo (fuera de línea) las trae ya fusionadas: los dígitos en base 3', () => {
    const s = { ...conDosCauce(true), relicario: { ...conDosCauce(true).relicario, piezas: [], equipadas: [] } }
    const t = tick(s, C.cada_s * 81) // 81 = 3^4: una de nivel 4 por tipo
    expect(t.relicario.piezas.map((p) => p.nivel)).toEqual(TIPOS.map(() => 4))
    expect(tipos(t)).toEqual([...TIPOS].sort())
  })
  it('las engarzadas rinden × reliquias_x', () => {
    const sin = equiparMejores(conDosCauce()), con = equiparMejores(conDosCauce(true))
    for (const t of TIPOS) expect(efectoTipo(con, t)).toBeCloseTo(efectoTipo(sin, t) * C.reliquias_x)
  })
})

describe('Relicario: "Potencia a: la Arena"', async () => {
  const { aporteReliquias } = await import('../src/ui/conexiones')
  it('dice cuánto multiplican las engarzadas la producción, no ×1,00', () => {
    const real = importar(REAL).estado // la partida real de fin de la Capa 1, con sus reliquias
    const s = equiparMejores({ ...real, red: { ...real.red, engarces: 4 }, fuego: { ...real.fuego, fundiciones: 3, nodos: ['engarces'] } })
    expect(aporteReliquias({ ...s, relicario: { ...s.relicario, equipadas: [] } })).toBe('×1,00')
    expect(aporteReliquias(s)).not.toBe('×1,00')
  })
})
