// La pestaña "Hitos" del Motor en la PC: la tarjeta de la columna derecha compartía el área de la grilla con las pestañas y,
// al venir después, las tapaba (el toque caía en su padding-top). Sin DOM en los tests: se controla la regla que lo arregla y
// que la escalera muestra el progreso.
import CSS from '../src/capas/capa3/pantallas/Motor.svelte?raw'
import { render } from 'svelte/server'
import { describe, expect, it, vi } from 'vitest'
import { HITOS, LISTA_HITOS, estadoInicial, proximoHito, type State } from '../src/core'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica', calma: false }, avisoActivo: () => true, quieto: () => false, uiMs: () => 100 }))
const { juego } = await import('../src/ui/juego.svelte')
const { default: HitosFundicion } = await import('../src/capas/capa3/pantallas/HitosFundicion.svelte')

const con = (f: number): State => { const s = estadoInicial(); return { ...s, fuego: { ...s.fuego, fundiciones: f } } }

describe('Motor: la pestaña Hitos', () => {
  it('las pestañas quedan encima de la tarjeta que comparte su área (si no, el clic no llega)', () => {
    const regla = CSS.match(/\n\s*\.vistas \{[^}]*\}/)?.[0] ?? ''
    expect(regla).toMatch(/grid-area: der/)
    expect(regla).toMatch(/position: relative/)
    expect(regla).toMatch(/z-index: [1-9]/)
  })
  it('la escalera de hitos de Fundición muestra los ganados, el próximo y el progreso', () => {
    juego.s = juego.ver = con(6)
    const { body } = render(HitosFundicion)
    const prox = proximoHito(juego.ver)!
    const ganados = LISTA_HITOS.filter((k) => HITOS[k] <= 6).length
    expect(body).toContain(`${ganados} / ${LISTA_HITOS.length}`)
    expect(body).toContain(`6 / ${HITOS[prox]} Fundiciones`)
    expect(body.match(/<li class="[^"]*\bsi\b/g)?.length).toBe(ganados)
    expect(body).toMatch(/aria-current="step"/)
  })
})
