// Colores físicos de la Capa 4 (src/capas/capa4/render): contra tablas publicadas, no contra lo que da el código.
import { describe, expect, it } from 'vitest'
import { colorDeOnda, cromaticidad, cuerpoNegro, DRAPER } from '../src/capas/capa4/render/color'
import datos from '../src/capas/capa4/espectros.json'

describe('cuerpo negro', () => {
  // Iluminante A de la CIE (2.856 K) y tabla de M. Charity, observador de 2° (vendian.org/mncharity/dir3/blackbody).
  it.each([[2000, 0.5267, 0.4173], [2856, 0.4476, 0.4074], [4000, 0.3827, 0.382], [5800, 0.3281, 0.3392], [10000, 0.2824, 0.2898], [40000, 0.2487, 0.2438]])('cromaticidad a %i K', (T, x, y) => {
    const [a, b] = cromaticidad(T)
    expect(Math.abs(a - x)).toBeLessThan(0.006)
    expect(Math.abs(b - y)).toBeLessThan(0.006)
  })
  it.each([[1000, 0xff3300], [3000, 0xffb969], [5800, 0xfff1e7], [10000, 0xcfdaff], [20000, 0xadc1ff], [40000, 0xa1b7ff]])('sRGB a %i K', (T, hex) => {
    cuerpoNegro(T).forEach((v, i) => expect(Math.abs(v - ((hex >> (16 - 8 * i)) & 255)), `canal ${i} de ${cuerpoNegro(T)}`).toBeLessThanOrEqual(8))
  })
  it('vale en todo el rango del juego: del frío a las temperaturas del último Colapso', () => {
    for (const T of [0, 1, 300, DRAPER, 5778, 1e6, 1e8, 1e12]) for (const v of cuerpoNegro(T)) { expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(255) }
    expect(cuerpoNegro(0)).toEqual(cuerpoNegro(DRAPER))
  })
})

describe('espectros', () => {
  const de = (s: string) => datos.elementos.find((e) => e.s === s)!.lineas
  const tiene = (s: string, nm: number) => de(s).some(([l]) => Math.abs(l - nm) < 0.15)
  it('los 26 elementos, en orden, con líneas dentro de lo visible y la más fuerte en 1', () => {
    expect(datos.elementos.map((e) => e.z)).toEqual(Array.from({ length: 26 }, (_, i) => i + 1))
    for (const e of datos.elementos) {
      expect(e.lineas.length, e.s).toBeGreaterThan(0)
      expect(Math.max(...e.lineas.map((l) => l[1])), e.s).toBe(1)
      for (const [nm, rel] of e.lineas) { expect(nm).toBeGreaterThanOrEqual(380); expect(nm).toBeLessThanOrEqual(780); expect(rel).toBeGreaterThan(0) }
    }
  })
  it('las líneas que cualquier manual da por conocidas', () => {
    for (const nm of [656.28, 486.13, 434.05, 410.17]) expect(tiene('H', nm), `H ${nm}`).toBe(true) // Balmer
    for (const [s, nm] of [['He', 587.56], ['Li', 670.78], ['Na', 589], ['Na', 589.59], ['Mg', 518.36], ['K', 766.49], ['Ca', 422.67], ['Ne', 640.22], ['Fe', 526.95]] as const) expect(tiene(s, nm), `${s} ${nm}`).toBe(true)
  })
  it('cada onda tiene su color', () => {
    const [r, g, b] = colorDeOnda(589)
    expect(r).toBeGreaterThan(g); expect(g).toBeGreaterThan(b); expect(b).toBe(0) // sodio: ámbar
    expect(colorDeOnda(530)[1]).toBe(255) // verde
    expect(colorDeOnda(450)[2]).toBe(255) // azul
    expect(colorDeOnda(700).slice(1)).toEqual([0, 0]) // rojo puro
  })
})
