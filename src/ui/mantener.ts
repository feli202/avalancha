// Comprar manteniendo apretado (Estratos): una compra al apretar, pausa y después compras cada vez más rápidas.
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
