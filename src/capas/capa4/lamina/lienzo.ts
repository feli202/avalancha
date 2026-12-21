// Canvas 2D nítido: del tamaño de su caja en píxeles reales; se redibuja si cambia la caja o algo que lee `dibujar`.
import type { Attachment } from 'svelte/attachments'

export const lienzo = (dibujar: (ctx: CanvasRenderingContext2D, w: number, h: number, dpr: number) => void): Attachment<HTMLCanvasElement> => (el) => {
  const ver = () => {
    el.width = Math.round(el.clientWidth * devicePixelRatio); el.height = Math.round(el.clientHeight * devicePixelRatio)
    if (el.width && el.height) dibujar(el.getContext('2d')!, el.width, el.height, devicePixelRatio)
  }
  ver()
  const ro = new ResizeObserver(ver)
  ro.observe(el)
  return () => ro.disconnect()
}
