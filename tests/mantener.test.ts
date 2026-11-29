import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { PASO_MIN_MS, PAUSA_MS, espera, mantener } from '../src/ui/mantener'

// Un botón falso: EventTarget con caja de 100×40 en (0, 0).
function boton() {
  const el = new EventTarget() as EventTarget & { getBoundingClientRect: () => object }
  el.getBoundingClientRect = () => ({ left: 0, top: 0, right: 100, bottom: 40 })
  return el as unknown as HTMLElement
}
const ev = (tipo: string, p: Record<string, number> = {}) => Object.assign(new Event(tipo, { cancelable: true }), { button: 0, clientX: 50, clientY: 20, detail: 1, ...p })

describe('comprar manteniendo apretado', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('ritmo: pausa inicial, se acelera y tiene tope de 20 por segundo', () => {
    expect(espera(1)).toBe(PAUSA_MS)
    for (let n = 2; n < 40; n++) expect(espera(n + 1)).toBeLessThanOrEqual(espera(n))
    expect(espera(3)).toBeLessThan(espera(2))
    expect(espera(100)).toBe(PASO_MIN_MS)
    expect(1000 / PASO_MIN_MS).toBe(20)
  })

  it('una compra al apretar, nada durante la pausa y después cada vez más seguido', () => {
    const el = boton(), comprar = vi.fn(() => true)
    mantener(el, comprar)
    el.dispatchEvent(ev('pointerdown'))
    expect(comprar).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(PAUSA_MS - 1)
    expect(comprar).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(1)
    expect(comprar).toHaveBeenCalledTimes(2)
    vi.advanceTimersByTime(espera(2))
    expect(comprar).toHaveBeenCalledTimes(3)
    // a los 10 s ya va al tope: 20 por segundo
    vi.advanceTimersByTime(10_000)
    const antes = comprar.mock.calls.length
    vi.advanceTimersByTime(1000)
    expect(comprar.mock.calls.length - antes).toBe(20)
  })

  it('se corta al soltar, al salir del botón y al quedarse sin recursos', () => {
    for (const salir of [ev('pointerup'), ev('pointerleave'), ev('pointercancel'), ev('pointermove', { clientX: 150 })]) {
      const el = boton(), comprar = vi.fn(() => true)
      mantener(el, comprar)
      el.dispatchEvent(ev('pointerdown'))
      vi.advanceTimersByTime(PAUSA_MS)
      el.dispatchEvent(salir)
      vi.advanceTimersByTime(5000)
      expect(comprar, salir.type).toHaveBeenCalledTimes(2)
    }
    // moverse adentro del botón no corta
    const el = boton(), comprar = vi.fn(() => true)
    mantener(el, comprar)
    el.dispatchEvent(ev('pointerdown'))
    el.dispatchEvent(ev('pointermove', { clientX: 90, clientY: 35 }))
    vi.advanceTimersByTime(PAUSA_MS)
    expect(comprar).toHaveBeenCalledTimes(2)

    let plata = 3
    const pobre = boton(), compra = vi.fn(() => plata-- > 0)
    mantener(pobre, compra)
    pobre.dispatchEvent(ev('pointerdown'))
    vi.advanceTimersByTime(5000)
    expect(compra).toHaveBeenCalledTimes(4) // 3 compras y el intento que falla
  })

  it('el clic del puntero no compra de nuevo; el del teclado sí; el menú contextual se cancela; destroy corta', () => {
    const el = boton(), comprar = vi.fn(() => true)
    const a = mantener(el, comprar)
    el.dispatchEvent(ev('pointerdown'))
    el.dispatchEvent(ev('pointerup'))
    el.dispatchEvent(ev('click'))
    expect(comprar).toHaveBeenCalledTimes(1)
    el.dispatchEvent(ev('click', { detail: 0 }))
    expect(comprar).toHaveBeenCalledTimes(2)
    const menu = ev('contextmenu')
    el.dispatchEvent(menu)
    expect(menu.defaultPrevented).toBe(true)
    el.dispatchEvent(ev('pointerdown', { button: 2 }))
    expect(comprar).toHaveBeenCalledTimes(2)
    el.dispatchEvent(ev('pointerdown'))
    a.destroy()
    vi.advanceTimersByTime(5000)
    expect(comprar).toHaveBeenCalledTimes(3)
  })
})
