import { describe, expect, it } from 'vitest'
import { DEFECTOS } from '../src/core/defectos'
import { FRAG_PANTALLA, SKIN_DEFECTO } from '../src/render/lienzo'

describe('skins de los Defectos sobre la pila', () => {
  it('cada Defecto tiene su skin, distinta de las demás y de "ninguno"', () => {
    const skins = DEFECTOS.map((id) => SKIN_DEFECTO[id])
    for (const n of skins) expect(n).toBeGreaterThan(0)
    expect(new Set(skins).size).toBe(DEFECTOS.length)
    expect(Object.keys(SKIN_DEFECTO).sort()).toEqual([...DEFECTOS].sort())
  })

  it('el shader dibuja cada skin', () => {
    for (const id of DEFECTOS) expect(FRAG_PANTALLA, id).toContain(`u_defecto == ${SKIN_DEFECTO[id]})`)
  })

  it('las skins se quedan quietas con Reducir destellos (se mueven con u_ahora × u_destello)', () => {
    const skins = FRAG_PANTALLA.slice(FRAG_PANTALLA.indexOf('vec2 deforma('), FRAG_PANTALLA.indexOf('vec3 escarchaEn('))
    expect(skins.match(/u_ahora/g)).toEqual(['u_ahora', 'u_ahora']) // solo en las dos líneas t = u_ahora * u_destello
    expect(skins).toContain('float t = u_ahora * u_destello;')
  })
})
