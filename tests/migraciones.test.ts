// El registro de migraciones del guardado (guardado/migraciones.ts): cada paso lleva de una versión a la siguiente.
import { describe, expect, it } from 'vitest'
import { deserializar, VERSION } from '../src/guardado/guardado'
import { MIGRACIONES, migrar } from '../src/guardado/migraciones'
import CAPA0 from './fixtures/guardado_capa0_infinito.json'

describe('migraciones del guardado', () => {
  it('la cadena llega a la versión actual sin saltos', () => {
    let v = 1
    for (const m of MIGRACIONES) { expect(m.desde).toBe(v); v = m.hasta }
    expect(v).toBe(VERSION)
  })
  it('versión 1: estadísticas y logros nuevos', () => {
    const d: any = JSON.parse(JSON.stringify(CAPA0)); d.version = 1; delete d.logros; delete d.estado.granosTotales; delete d.estado.mejorCorrida; delete d.estado.compresionesSinAmbar
    const p = deserializar(JSON.stringify(d))
    expect(p.logros).toEqual({}); expect(p.estado.granosTotales).toBe(d.estado.granos)
  })
  it('versión 2 sin logros (desarrollo del hito 5b)', () => {
    const d: any = JSON.parse(JSON.stringify(CAPA0)); delete d.logros
    expect(migrar(d).logros).toEqual({}); expect(d.version).toBe(3)
  })
  it('saca el Segundo embudo y la Resonancia', () => {
    const d: any = { version: 3, estado: { embudo: 1, resonancia: 2, otro: 3 } }
    expect(migrar(d).estado).toEqual({ otro: 3 })
  })
})
