// Comprar manteniendo apretado (Estratos, botón de mejora de la Red): una compra al apretar, pausa y después compras cada vez más rápidas.
// Se corta al soltar, al salir del botón o cuando `comprar` devuelve false (sin recursos).

export const PAUSA_MS = 300 // antes de la segunda compra
const PRIMER_PASO_MS = 150
const ACELERA = 0.85 // cada paso dura esto del anterior
export const PASO_MIN_MS = 50 // tope: 20 compras por segundo

/** Espera antes de la compra n + 1 (n = compras ya hechas en este apretón, n ≥ 1). */
export const espera = (n: number) => (n <= 1 ? PAUSA_MS : Math.max(PASO_MIN_MS, PRIMER_PASO_MS * ACELERA ** (n - 2)))

/** Acción: `comprar` devuelve si compró. El teclado (Enter / Espacio) sigue comprando de a una con el clic. */
export function mantener(el: HTMLElement, comprar: () => boolean) {
  let f = comprar, t: ReturnType<typeof setTimeout> | undefined, n = 0, apretado = false
  const cortar = () => { clearTimeout(t); t = undefined; apretado = false }
  const paso = () => {
    if (!apretado || !f()) return cortar()
    n++
    t = setTimeout(paso, espera(n))
  }
  const down = (e: PointerEvent) => {
    if (e.button !== 0) return
    cortar()
    apretado = true; n = 0
    paso()
  }
  // En táctil el puntero queda capturado y no hay pointerleave hasta soltar: se mira si el dedo sigue adentro.
  const move = (e: PointerEvent) => {
    if (!apretado) return
    const r = el.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) cortar()
  }
  // El clic del mouse o del dedo ya compró en pointerdown; solo el del teclado (detail 0) compra acá.
  const click = (e: MouseEvent) => { if (e.detail === 0) f() }
  const menu = (e: Event) => e.preventDefault() // mantener apretado en el celu no abre el menú contextual
  const ev: [string, EventListener][] = [
    ['pointerdown', down as EventListener], ['pointermove', move as EventListener], ['pointerup', cortar], ['pointerleave', cortar],
    ['pointercancel', cortar], ['lostpointercapture', cortar], ['click', click as EventListener], ['contextmenu', menu],
  ]
  for (const [nombre, h] of ev) el.addEventListener(nombre, h)
  return {
    update: (g: () => boolean) => void (f = g),
    destroy: () => { cortar(); for (const [nombre, h] of ev) el.removeEventListener(nombre, h) },
  }
}

export const RETARDO_NODO_MS = 400 // sobre un nodo del árbol: soltar antes de esto es un toque (elige el nodo, no compra)
export const DOBLE_MS = 350 // dos toques más juntos que esto son un doble toque
const QUIETO_PX = 5 // el mismo umbral con el que la Red empieza a arrastrar

/** Acción para un nodo del árbol (mouse y dedo): un toque no compra (el clic del nodo sigue eligiéndolo); doble toque
 *  compra 1 nivel; mantener quieto RETARDO_NODO_MS compra seguido con el ritmo de `mantener`. Si el puntero se mueve
 *  (arrastre) o baja otro dedo (pellizco), no compra. `comprar` devuelve si se puede seguir. */
export function apretarNodo(el: Element, comprar: () => boolean) {
  let f = comprar, t: ReturnType<typeof setTimeout> | undefined, n = 0, dedo: number | null = null, x0 = 0, y0 = 0
  let mantuvo = false, ultimo = -Infinity
  const cortar = () => {
    clearTimeout(t); t = undefined; dedo = null
    globalThis.removeEventListener?.('pointerdown', otro as EventListener, true)
  }
  const paso = () => {
    mantuvo = true
    if (dedo === null || !f()) return cortar()
    n++
    t = setTimeout(paso, espera(n))
  }
  const otro = (e: PointerEvent) => { if (e.pointerId !== dedo) cortar() } // segundo dedo: pellizco
  const down = (e: PointerEvent) => {
    if (e.button !== 0 || dedo !== null) return cortar()
    dedo = e.pointerId; x0 = e.clientX; y0 = e.clientY; n = 0; mantuvo = false
    t = setTimeout(paso, RETARDO_NODO_MS)
    globalThis.addEventListener?.('pointerdown', otro as EventListener, true)
  }
  const move = (e: PointerEvent) => { if (e.pointerId === dedo && Math.hypot(e.clientX - x0, e.clientY - y0) >= QUIETO_PX) cortar() }
  const suelta = (e: PointerEvent) => { if (e.pointerId === dedo) cortar() }
  // Llega solo si no hubo arrastre (la Red frena el clic después de arrastrar). Soltar después de mantener no es medio doble toque.
  const click = (e: MouseEvent) => {
    if (e.detail === 0) return // teclado: Enter elige el nodo, no compra
    if (mantuvo) { mantuvo = false; ultimo = -Infinity; return }
    const ahora = Date.now()
    if (ahora - ultimo < DOBLE_MS) { ultimo = -Infinity; f() } else ultimo = ahora
  }
  const menu = (e: Event) => e.preventDefault()
  const ev: [string, EventListener][] = [
    ['pointerdown', down as EventListener], ['pointermove', move as EventListener], ['pointerup', suelta as EventListener],
    ['pointerleave', suelta as EventListener], ['pointercancel', suelta as EventListener], ['click', click as EventListener], ['contextmenu', menu],
  ]
  for (const [nombre, h] of ev) el.addEventListener(nombre, h)
  return {
    update: (g: () => boolean) => void (f = g),
    destroy: () => { cortar(); for (const [nombre, h] of ev) el.removeEventListener(nombre, h) },
  }
}
