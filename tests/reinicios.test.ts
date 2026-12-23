// Los reinicios por datos (core/reinicios.ts): sus claves existen y lo permanente es lo que se espera.
import { describe, expect, it } from 'vitest'
import { REINICIOS, conservadas, permanentes, reiniciar, estadoInicial, type Prestigio } from '../src/core'

describe('reinicios por datos', () => {
  const todas = Object.keys(estadoInicial())
  it('cada clave de la tabla es un campo del estado', () => {
    for (const r of Object.values(REINICIOS)) for (const k of 'conserva' in r ? r.conserva : r.reinicia) expect(todas).toContain(k)
  })
  it('lo permanente: Automatización, estadísticas y todo el fuego', () => {
    expect(permanentes().sort()).toEqual(['auto', 'automat', 'compresionesSinAmbar', 'fuego', 'granosTotales', 'logros', 'mejorCorrida', 'tiempoTotal'])
  })
  it('la Compresión conserva casi todo; la Fundición, poco', () => {
    expect(conservadas('compresion').length).toBe(todas.length - 6)
    expect(conservadas('fundicion')).not.toContain('cristales')
    expect(conservadas('infinito')).toContain('cristales')
  })
  it('lo no conservado vuelve al inicio y lo conservado queda', () => {
    const s = { ...estadoInicial(), infinitos: 5, tiempoTotal: 99 }
    for (const t of Object.keys(REINICIOS) as Prestigio[]) expect(reiniciar(t, s).tiempoTotal).toBe(99)
    expect(reiniciar('fundicion', s).infinitos).toBe(0)
    expect(reiniciar('infinito', s).infinitos).toBe(5)
  })
})
