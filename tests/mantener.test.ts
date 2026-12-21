import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Decimal from 'break_infinity.js'
import { CFG1, NIVEL_MAX_RED, comprarRed, compraGrande, estadoInicial, nivelRed, type State } from '../src/core'
import { DOBLE_MS, PASO_MIN_MS, PAUSA_MS, RETARDO_NODO_MS, apretarNodo, espera, mantener } from '../src/ui/mantener'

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

// Compra de la Red como la hace Red.svelte: devuelve si mantener apretado puede seguir.
function red(s: State, id: string) {
  const o = { s, compras: 0, comprar: () => {
    const nuevo = comprarRed(o.s, id)
    if (nuevo === o.s) return false
    const grande = compraGrande(o.s, nuevo, id)
    o.s = nuevo; o.compras++
    return !grande
  } }
  return o
}
// Con todas las compresiones hechas: Memoria no salta la corrida.
const rica = (red: Record<string, number>, compresiones = CFG1.compresion.umbrales_log10.length): State =>
  ({ ...estadoInicial(), cristales: new Decimal('1e300'), compresiones, red: { ...estadoInicial().red, ...red } })

describe('botón de mejora de la Red manteniendo apretado', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('sube hasta el nivel máximo (Violeta) y ahí para', () => {
    const el = boton(), o = red(rica({ memoria: 1, eco: 1 }), 'eco')
    mantener(el, o.comprar)
    el.dispatchEvent(ev('pointerdown'))
    vi.advanceTimersByTime(5000)
    expect(nivelRed(o.s, 'eco')).toBe(NIVEL_MAX_RED)
    expect(o.compras).toBe(NIVEL_MAX_RED - 1)
  })

  it('frena en la compra que abre a los vecinos (nivel 1) y no sigue de largo', () => {
    const el = boton(), o = red(rica({ memoria: 1 }), 'eco')
    mantener(el, o.comprar)
    el.dispatchEvent(ev('pointerdown'))
    vi.advanceTimersByTime(5000)
    expect(nivelRed(o.s, 'eco')).toBe(1)
  })

  it('compraGrande: abrir vecinos o que Memoria salte la corrida; un nivel común no', () => {
    const s = rica({ memoria: 1, eco: 1 })
    expect(compraGrande(s, comprarRed(s, 'eco'), 'eco')).toBe(false)
    const cero = rica({ memoria: 1 })
    expect(compraGrande(cero, comprarRed(cero, 'eco'), 'eco')).toBe(true)
    const m = rica({ memoria: 1 }, 0) // la corrida está más abajo de lo que Memoria conserva: salta
    expect(compraGrande(m, comprarRed(m, 'memoria'), 'memoria')).toBe(true)
  })
})

describe('nodo del árbol: toque, doble toque y mantener', () => {
  let ventana: EventTarget
  beforeEach(() => {
    vi.useFakeTimers()
    ventana = new EventTarget()
    vi.stubGlobal('addEventListener', ventana.addEventListener.bind(ventana))
    vi.stubGlobal('removeEventListener', ventana.removeEventListener.bind(ventana))
  })
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals() })
  const toque = (el: HTMLElement, p: Record<string, number> = {}) => {
    el.dispatchEvent(ev('pointerdown', p)); el.dispatchEvent(ev('pointerup', p)); el.dispatchEvent(ev('click', p))
  }

  it('un toque no compra (ni esperando después)', () => {
    const el = boton(), comprar = vi.fn(() => true)
    apretarNodo(el, comprar)
    toque(el)
    vi.advanceTimersByTime(5000)
    expect(comprar).not.toHaveBeenCalled()
  })

  it('doble toque o doble clic = 1 nivel; dos toques separados no compran', () => {
    const el = boton(), comprar = vi.fn(() => true)
    apretarNodo(el, comprar)
    toque(el); vi.advanceTimersByTime(DOBLE_MS - 50); toque(el, { detail: 2 })
    vi.advanceTimersByTime(5000)
    expect(comprar).toHaveBeenCalledTimes(1)
    // un tercer toque enseguida no vuelve a comprar (empieza otro doble)
    toque(el)
    expect(comprar).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(DOBLE_MS + 50); toque(el)
    expect(comprar).toHaveBeenCalledTimes(1)
  })

  it('un arrastre que empieza en el nodo no compra: ni manteniendo ni como doble toque', () => {
    const el = boton(), comprar = vi.fn(() => true)
    apretarNodo(el, comprar)
    el.dispatchEvent(ev('pointerdown'))
    el.dispatchEvent(ev('pointermove', { clientX: 58 }))
    vi.advanceTimersByTime(5000)
    el.dispatchEvent(ev('pointerup', { clientX: 58 })) // la Red frena el clic después de arrastrar: no llega
    expect(comprar).not.toHaveBeenCalled()
    // un temblor de menos de 5 px no corta
    el.dispatchEvent(ev('pointerdown'))
    el.dispatchEvent(ev('pointermove', { clientX: 53 }))
    vi.advanceTimersByTime(RETARDO_NODO_MS)
    expect(comprar).toHaveBeenCalledTimes(1)
  })

  it('pellizco: otro dedo que baja corta la compra seguida', () => {
    const el = boton(), comprar = vi.fn(() => true)
    apretarNodo(el, comprar)
    el.dispatchEvent(ev('pointerdown', { pointerId: 1 }))
    ventana.dispatchEvent(ev('pointerdown', { pointerId: 2 }))
    vi.advanceTimersByTime(5000)
    expect(comprar).not.toHaveBeenCalled()
  })

  it('mantener: espera de toque, compra, pausa de 0,3 s, cada vez más rápido y se corta al soltar', () => {
    const el = boton(), comprar = vi.fn(() => true)
    apretarNodo(el, comprar)
    el.dispatchEvent(ev('pointerdown'))
    vi.advanceTimersByTime(RETARDO_NODO_MS - 1)
    expect(comprar).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(comprar).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(PAUSA_MS - 1)
    expect(comprar).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(1)
    expect(comprar).toHaveBeenCalledTimes(2)
    vi.advanceTimersByTime(espera(2))
    expect(comprar).toHaveBeenCalledTimes(3)
    vi.advanceTimersByTime(espera(3) - 1)
    expect(comprar).toHaveBeenCalledTimes(3)
    vi.advanceTimersByTime(1)
    expect(comprar).toHaveBeenCalledTimes(4)
    el.dispatchEvent(ev('pointerup'))
    el.dispatchEvent(ev('click'))
    vi.advanceTimersByTime(5000)
    expect(comprar).toHaveBeenCalledTimes(4)
    // el clic al soltar no cuenta como medio doble toque
    toque(el)
    expect(comprar).toHaveBeenCalledTimes(4)
  })

  it('mantener sobre el nodo con la Red real: frena en el nivel 1 y después llega a Violeta y para', () => {
    const el = boton(), o = red(rica({ memoria: 1 }), 'eco')
    apretarNodo(el, o.comprar)
    el.dispatchEvent(ev('pointerdown'))
    vi.advanceTimersByTime(5000)
    el.dispatchEvent(ev('pointerup'))
    expect(nivelRed(o.s, 'eco')).toBe(1)
    el.dispatchEvent(ev('pointerdown'))
    vi.advanceTimersByTime(5000)
    expect(nivelRed(o.s, 'eco')).toBe(NIVEL_MAX_RED)
    expect(o.compras).toBe(NIVEL_MAX_RED)
  })
})
