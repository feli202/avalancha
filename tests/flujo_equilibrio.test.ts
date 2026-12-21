// "Avalanchas de la pila 0,00 K/s" con la Temperatura alta: el calor de la pila corre en el núcleo (tick → temperar) sin
// importar la pantalla; lo que pasaba es que pegado al equilibrio el ritmo ∝ (T_eq − T) redondea a 0. El Flujo lo dice.
import { render } from 'svelte/server'
import { describe, expect, it, vi } from 'vitest'
import { estadoInicial, tEquilibrio, tick, type State } from '../src/core'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica', calma: false }, avisoActivo: () => true, quieto: () => false, uiMs: () => 100 }))
const { juego } = await import('../src/ui/juego.svelte')
const { default: MotorFlujo } = await import('../src/capas/capa3/pantallas/MotorFlujo.svelte')

const i0 = estadoInicial()
const fundida = (tAct: number): State => ({ ...i0, granos: 1e6, fuego: { ...i0.fuego, fundiciones: 3, brasasTotales: 400, tAct, tMax: tAct } })

describe('calor de la pila', () => {
  it('el tick (sin pila visual ni pantalla) sube la Temperatura hacia el equilibrio', () => {
    const s = fundida(300)
    const t = tick(s, 10)
    expect(t.fuego.tAct).toBeGreaterThan(300)
    expect(t.fuego.tAct).toBeLessThanOrEqual(tEquilibrio(s))
  })
  it('lejos del equilibrio el Flujo dice K/s; pegado a él, "en equilibrio" (no 0,00 K/s)', () => {
    juego.s = juego.ver = fundida(300)
    expect(render(MotorFlujo).body).toMatch(/K\/s/)
    const teq = tEquilibrio(fundida(300))
    juego.s = juego.ver = fundida(teq - 0.1)
    const { body } = render(MotorFlujo)
    expect(body).toContain('en equilibrio')
    expect(body).not.toMatch(/>0,00 K\/s</)
  })
})
