// Capa 4: mismo estado => misma Masa solar, misma Gravedad y misma producción que balance/sim_capa4.py (balance/ref_capa4.py escribe la referencia).
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CANALES, RECOMPENSAS, ablandar, brasasAlFundir, canal, canalCon, colapsar, cristalesAlInfinito, estadoInicial, hornoEncendido, masaColapso, partesV, produccion, puedeColapsar, redConFuego, tEquilibrio,
  tNucleo, tReq, vidrioLog10, type State,
} from '../src/core'
import REF from './fixtures/capa4_sim.json'

const i0 = estadoInicial()
/** Iguales salvo redondeos (el simulador usa 0,30103 y 0,4771 por log10 de 2 y 3). */
const cerca = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b), `${a} vs ${b}`).toBeLessThanOrEqual(tol * Math.max(1, Math.abs(b)))

type Caso = (typeof REF.estados)[number]
/** El estado del juego que describe un caso de ref_capa4.py. */
function estado(c: Caso): State {
  const s: State = {
    ...i0, logros: Object.keys(RECOMPENSAS).filter((k) => k !== 'sinAmbar'), // los que conserva el simulador
    energia: Decimal.pow10(c.E), maxEnergia: Decimal.pow10(c.E), granos: 10 ** c.G, caudal: c.caudal, colores: c.colores, cascada: c.cascada, compresiones: c.compresiones, infinitos: 1,
    mutaciones: { caudal: c.mut[0], colores: c.mut[1], expansion: c.mut[2], cascada: c.mut[3] },
    red: redConFuego({ ...i0.red, ...(c.red as Record<string, number>) }, c.fuegos), // un nodo de fuego está en nv4
    cristales: Decimal.pow10(c.Ctot), cristalesTotales: Decimal.pow10(c.Ctot),
    estratos: { ...i0.estratos, abiertos: c.sk ? 8 : 0, s: i0.estratos.s.map(() => c.sk) },
    estrella: { encendida: true, colapsos: 0, masa: c.masa, masaTotal: c.masa },
    fuego: { ...i0.fuego, brasasTotales: c.Btot, fundiciones: c.nF, nodos: c.fuegos, temple: c.temple, vuelta: c.vuelta, cargas: i0.fuego.cargas.map(() => 1), repartos: i0.fuego.repartos.map(() => [1, 0, 0, 0, 0]) },
  }
  const T = c.nF ? tEquilibrio(s) : s.fuego.tAct // antes de la primera Fundición no hay calor
  return { ...s, fuego: { ...s.fuego, tAct: T, tMax: T } }
}

describe('contra sim_capa4.py', () => {
  it('Temperatura que pide cada Colapso', () => { for (const c of REF.requisito) cerca(tReq(c.n), c.T) })
  it('Masa solar de cada Colapso, según cuánto se pasa', () => { for (const c of REF.masa) cerca(masaColapso(c.n, c.T), c.masa) })
  it('Gravedad de cada canal, con y sin tope', () => { for (const c of REF.gravedad) for (const k of CANALES) cerca(canalCon(c.masa, k), c[k]) })
  it('el tope blando de cada fuente de la Arena', () => { for (const c of REF.blando) cerca(ablandar(c.x), c.y) })
  it.each(REF.estados.map((c) => [c.nombre, c] as const))('%s: mismo estado, mismos números', (_, c) => {
    const s = estado(c)
    cerca(s.fuego.tMax, c.T)
    const p = partesV(s)
    for (const k of Object.keys(p) as (keyof typeof p)[]) cerca(ablandar(p[k]), c.partes[k], 1e-4)
    cerca(produccion(s).log10(), c.produccion, 1e-4)
    if (c.cristales !== null) cerca(cristalesAlInfinito(s).log10(), c.cristales, 1e-6)
    cerca(brasasAlFundir(s), c.brasas)
    if (c.vidrio === null) expect(hornoEncendido(s)).toBe(false)
    else cerca(vidrioLog10(s), c.vidrio)
    cerca(tNucleo(s), c.Tn)
    for (const { n, masa } of c.colapso) {
      const t = { ...s, estrella: { ...s.estrella, colapsos: n - 1 } }
      expect(puedeColapsar(t)).toBe(masa > 0)
      expect(colapsar(t).estrella).toEqual(masa ? { encendida: true, colapsos: n, masa: c.masa + masa, masaTotal: c.masa + masa } : t.estrella)
    }
  })
  it('sin entrar a la Capa 4, la Gravedad no da nada', () => { for (const k of CANALES) expect(canal(i0, k)).toBe(0) })
})
