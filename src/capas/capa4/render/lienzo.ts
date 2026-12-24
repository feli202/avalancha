// Canvas 2D nítido: del tamaño de su caja en píxeles reales; se redibuja si cambia la caja o algo que lee `dibujar`. `escala`: más píxeles, para lo que se mira con zoom.
import type { Attachment } from 'svelte/attachments'

export const lienzo = (dibujar: (ctx: CanvasRenderingContext2D, w: number, h: number, dpr: number) => void, escala = () => 1): Attachment<HTMLCanvasElement> => (el) => {
  const ver = () => {
    const dpr = devicePixelRatio * escala()
    el.width = Math.round(el.clientWidth * dpr); el.height = Math.round(el.clientHeight * dpr)
    if (el.width && el.height) dibujar(el.getContext('2d')!, el.width, el.height, dpr)
  }
  ver()
  const ro = new ResizeObserver(ver)
  ro.observe(el)
  return () => ro.disconnect()
}
