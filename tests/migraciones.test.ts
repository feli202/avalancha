// El registro de migraciones del guardado (guardado/migraciones.ts): cada paso lleva de una versión a la siguiente.
import { describe, expect, it } from 'vitest'
import { deserializar, VERSION } from '../src/guardado/guardado'
import { MIGRACIONES, migrar } from '../src/guardado/migraciones'
import CAPA1 from './fixtures/guardado_capa1_infinito.json'

describe('migraciones del guardado', () => {
  it('la cadena llega a la versión actual sin saltos', () => {
    let v = 1
    for (const m of MIGRACIONES) { expect(m.desde).toBe(v); v = m.hasta }
    expect(v).toBe(VERSION)
  })
  it('versión 1: estadísticas y logros nuevos', () => {
    const d: any = JSON.parse(JSON.stringify(CAPA1)); d.version = 1; delete d.logros; delete d.estado.granosTotales; delete d.estado.mejorCorrida; delete d.estado.compresionesSinAmbar
    const p = deserializar(JSON.stringify(d))
    expect(p.logros).toEqual({}); expect(p.estado.granosTotales).toBe(d.estado.granos)
  })
  it('versión 2 sin logros (desarrollo del hito 5b)', () => {
    const d: any = JSON.parse(JSON.stringify(CAPA1)); delete d.logros
    expect(migrar(d).logros).toEqual({}); expect(d.version).toBe(VERSION)
  })
  it('4: las marcas de vistos con número de capa pasan a la numeración nueva (y solo una vez)', () => {
    const d: any = { version: 3, vistos: { capa2: true, capa3: true, c1_red: true, c2_motor: true, tienda: true }, estado: {} }
    expect(migrar(d).vistos).toEqual({ capa3: true, capa4: true, c2_red: true, c3_motor: true, tienda: true })
    expect(d.version).toBe(4)
    expect(migrar(d).vistos.capa4).toBe(true) // ya en la 4: no se vuelve a correr
    expect(d.vistos).not.toHaveProperty('capa5')
  })
  it('saca el Segundo embudo y la Resonancia', () => {
    const d: any = { version: 3, estado: { embudo: 1, resonancia: 2, otro: 3 } }
    expect(migrar(d).estado).toEqual({ otro: 3 })
  })
})
