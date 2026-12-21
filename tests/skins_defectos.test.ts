import { describe, expect, it } from 'vitest'
import { DEFECTOS } from '../src/capas/capa2/defectos'
import { FRAG_PANTALLA, SKIN_DEFECTO } from '../src/capas/capa1/render/lienzo'

describe('skins de los Defectos sobre la pila', () => {
  it('cada Defecto tiene su skin, distinta de las demás y de "ninguno"', () => {
    const skins = DEFECTOS.map((id) => SKIN_DEFECTO[id])
    for (const n of skins) expect(n).toBeGreaterThan(0)
    expect(new Set(skins).size).toBe(DEFECTOS.length)
    expect(Object.keys(SKIN_DEFECTO).sort()).toEqual([...DEFECTOS].sort())
  })

  it('el shader dibuja cada skin', () => {
    for (const id of DEFECTOS) expect(FRAG_PANTALLA, id).toContain(`k == ${SKIN_DEFECTO[id]})`)
    // pulido/defectos_giro.md: la carga 4 pinta también la skin de la pareja y la 5, la pila fundida
    expect(FRAG_PANTALLA).toContain('marcaDefecto(u_defecto2, col, fondo, a, q)')
    expect(FRAG_PANTALLA).toContain('col = fundidaEn(col, a, q)')
  })

  it('las skins se quedan quietas con Reducir destellos (se mueven con u_ahora × u_destello)', () => {
    const skins = FRAG_PANTALLA.slice(FRAG_PANTALLA.indexOf('vec2 deforma('), FRAG_PANTALLA.indexOf('vec3 escarchaEn('))
    expect(skins.match(/u_ahora/g)).toEqual(['u_ahora', 'u_ahora', 'u_ahora']) // solo en las tres líneas t = u_ahora * u_destello (la última, la fundida)
    expect(skins).toContain('float t = u_ahora * u_destello;')
  })
})
