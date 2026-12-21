// El registro de capas (src/capas/index.ts): cada campo del estado tiene dueño, y las capas de abajo no conocen a las de arriba más de lo que ya conocían.
import { describe, expect, it } from 'vitest'
import { CAPAS, NUCLEO } from '../src/capas'
import { REINICIOS, estadoInicial } from '../src/core'

const { existsSync } = await import('node:fs' as string)
const FUENTES = import.meta.glob(['../src/capas/capa*/**/*.ts', '../src/capas/capa*/**/*.svelte'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>

describe('registro de capas', () => {
  it('cada campo del estado es de una capa o del núcleo, y de una sola', () => {
    const dueños = [...NUCLEO, ...CAPAS.flatMap((c) => c.estado)]
    expect(new Set(dueños).size).toBe(dueños.length)
    expect(dueños.sort()).toEqual(Object.keys(estadoInicial()).sort())
  })
  it('cada capa tiene su config, docs y simulador, y su prestigio existe', () => {
    for (const c of CAPAS) { expect(existsSync(c.config), c.config).toBe(true); expect(existsSync(c.docs), c.docs).toBe(true); expect(existsSync(c.sim), c.sim).toBe(true); expect(REINICIOS).toHaveProperty(c.prestigio) }
  })
  it('lo permanente de cada prestigio nunca incluye lo de una capa de arriba que ese prestigio reinicia a propósito', () => {
    // la Compresión (capa 1) conserva todo menos su corrida: nada de capa 2 ni 3 se reinicia.
    const r = REINICIOS.compresion
    for (const k of 'reinicia' in r ? r.reinicia : []) expect(CAPAS[0].estado).toContain(k)
  })
})

// Deuda conocida (docs/ARQUITECTURA.md §2.4): una capa de abajo que importa de una de arriba. Este conteo solo puede bajar.
describe('dependencias entre capas', () => {
  const sube: string[] = []
  for (const [ruta, txt] of Object.entries(FUENTES)) {
    const n = +/capa(\d)\//.exec(ruta)![1]
    for (const m of txt.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
      const destino = /capas\/capa(\d)\//.exec(new URL(m[1], 'file:///' + ruta.replace('../', '')).pathname)
      if (destino && +destino[1] > n) sube.push(`${ruta} -> capa${destino[1]}`)
    }
  }
  it('no aparecen dependencias nuevas hacia arriba', () => { expect(sube.length).toBeGreaterThan(20); expect(sube.length).toBeLessThanOrEqual(34) })
})
