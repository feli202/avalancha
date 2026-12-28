// El gesto de los botones: todos se hunden apenas al apretarlos y lo recién comprado salta. Uno solo para todo el juego y con la
// API de animaciones: también se ve en un toque más corto que un cuadro y no pisa las transiciones de cada botón.
import { quieto } from './ajustes.svelte'

const mueve = (el: Element, scale: string[], duration: number) => { if (!quieto()) el.animate({ scale }, { duration, easing: 'ease-out' }) }

/** Lo que cambió con una compra (el nivel) crece y vuelve. */
export const salta = (el: Element | null | undefined) => el && mueve(el, ['1', '1.35', '1'], 260)

const hundir = (e: Event) => {
  const b = e.target instanceof Element && e.target.closest('button')
  if (b && !b.disabled && b.getAttribute('aria-disabled') !== 'true') mueve(b, ['1', '0.97', '1'], 160)
}
if (typeof document !== 'undefined') {
  document.addEventListener('pointerdown', (e) => e.button === 0 && hundir(e), { capture: true, passive: true })
  document.addEventListener('click', (e) => e.detail === 0 && hundir(e), true) // teclado
}
