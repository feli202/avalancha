// Balance de la Capa 4 de punta a punta contra docs/capa4/ritmo.md: el bot de balance/sim_capa4.py (bot4.ts) juega con el núcleo real desde la
// entrada hasta la Supernova; al lado, los bots de control (sin Vacío, sin acomodar órbitas) y los tramposos. Un hilo por bot. Lento:
//   npm run test:capa4
// Para mirar un bot vuelta por vuelta: node tests/correr4.mjs normal 22. Si algo queda fuera, no se tocan números: se busca la diferencia con
// el simulador (python balance/sim_capa4.py).
import { beforeAll, describe, expect, it } from 'vitest'
import CFG from '../balance/config_capa4.json'
import { H, hm } from './bot3'
import type { Bot4, Partida4 } from './bot4'

const lento = import.meta.env.MODE !== 'lento'
// Horas de juego de cada uno: si el normal llega a las 20:30 (lo último en rango), 29 h ya son ×1,4 y 19 h, ×0,91
const TOPE: [Bot4, number][] = [['normal', 24], ['sin_vacio', 29], ['sin_orbitas', 29], ['bucle', 19], ['acumula', 19], ['implota', 19]]
const OBJETIVOS = CFG.objetivos as [string, number, number, string][]
const primera = (p: Partida4, ev: string) => p.eventos.find((e) => e[1] === ev)?.[0]

describe.skipIf(lento)('balance de la Capa 4 (sim_capa4.py con el núcleo real)', () => {
  const r = {} as Record<Bot4, Partida4>
  let fin = Infinity, desde = 7 * H
  beforeAll(async () => {
    // @ts-expect-error: módulo de Node sin tipos
    const { correr } = await import('./correr4.mjs')
    for (const p of await correr(TOPE) as Partida4[]) r[p.bot] = p
    fin = primera(r.normal, 'Supernova') ?? Infinity
    desde = primera(r.normal, 'cifra 1') ?? 7 * H
    const n = r.normal
    const filas = OBJETIVOS.map(([k, a, b, ev]) => { const t = primera(n, ev); return `${k.padEnd(28)} ${hm(a * H)}–${hm(b * H)}  ${t === undefined ? '--' : hm(t)}` })
    console.log([`normal: ${hm(n.t)}, ${n.s.colapsos} Colapsos, Masa ${n.s.masa.toExponential(3)}, ${n.s.cifras} cifras, ${n.s.gigantes} gigantes, ${n.s.nubes} nubes, ${n.s.logros.length} logros`, ...filas,
      `huecos: ${huecos(n).slice(0, 5).map(([d, t]) => `${(d / 60).toFixed(0)} min (${hm(t)})`).join(', ')}`,
      ...TOPE.slice(1).map(([b]) => `${b.padEnd(12)} ${primera(r[b], 'Supernova') === undefined ? '>' : ''}${hm(r[b].t)}  x${(r[b].t / fin).toFixed(2)}`)].join('\n'))
  }, 7_200_000)

  /** Ratos sin nada nuevo; en la primera vuelta todo cuenta (Fundiciones, fuegos, Defectos), como `chequear` del simulador. */
  const huecos = (p: Partida4) => {
    const t1 = primera(p, 'Colapso 1') ?? 0
    const ts = [0, ...p.eventos.filter(([t, , nuevo]) => nuevo || t < t1).map((e) => e[0])].sort((a, b) => a - b)
    return ts.slice(1).map((t, i) => [t - ts[i], ts[i]] as const).sort((a, b) => b[0] - a[0])
  }

  it.each(OBJETIVOS)('%s: entre %d y %d h (±30 min)', (_, a, b, ev) => {
    const t = (primera(r.normal, ev) ?? Infinity) / H
    expect(t).toBeGreaterThanOrEqual(a - 0.5)
    expect(t).toBeLessThanOrEqual(b + 0.5)
  })
  it('nunca más de 40 min sin algo nuevo', () => expect(huecos(r.normal)[0][0] / 60).toBeLessThanOrEqual(40))
  it.each(['T', 'fus', 'arena'] as const)('ninguna fuente pesa más del 40 %% desde el Vacío: %s', (canal) => {
    const peor = r.normal.pesos.filter((p) => p.t > desde).flatMap((p) => Object.entries(p[canal]).map(([k, v]) => ({ k, v, h: hm(p.t) }))).reduce((a, b) => (b.v > a.v ? b : a), { k: '', v: 0, h: '' })
    expect(peor.v, `${peor.k} a las ${peor.h}`).toBeLessThanOrEqual(0.4)
  })
  it.each(['sin_vacio', 'sin_orbitas'] as const)('%s tarda al menos ×1,4', (b) => expect(r[b].t / fin).toBeGreaterThanOrEqual(1.4))
  it.each(['bucle', 'acumula', 'implota'] as const)('el tramposo %s no gana (×0,91 o más)', (b) => expect(r[b].t / fin).toBeGreaterThanOrEqual(1 / 1.1))
})
