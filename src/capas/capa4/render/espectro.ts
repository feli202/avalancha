// El espectro de emisión de un elemento, como en una placa: líneas verticales finas en su longitud de onda real.
import datos from '../espectros.json'
import { colorDeOnda, css, type RGB } from './color'

export type Linea = [nm: number, rel: number]
export const VISIBLE = [380, 780] as const
export const LINEAS = Object.fromEntries(datos.elementos.map((e) => [e.s, e.lineas as Linea[]]))
/** De longitud de onda a posición en un ancho w. */
export const xDeOnda = (nm: number, w: number) => ((nm - VISIBLE[0]) / (VISIBLE[1] - VISIBLE[0])) * w

/**
 * Dibuja `lineas` en un canvas de w×h. `gris`: placa sin revelar (elemento que todavía no se tiene), en ese color y sin tono propio.
 * El brillo va comprimido (rel^0,35): entre la línea más fuerte y la más débil de NIST hay factores de mil.
 */
export function dibujarEspectro(ctx: CanvasRenderingContext2D, lineas: Linea[], w: number, h: number, grosor = 1, gris?: RGB) {
  ctx.globalCompositeOperation = 'lighten' // dos líneas en el mismo píxel: queda la más fuerte
  for (const [nm, rel] of lineas) {
    ctx.fillStyle = css(gris ?? colorDeOnda(nm), rel ** 0.35)
    ctx.fillRect(Math.round(xDeOnda(nm, w - grosor)), 0, grosor, h)
  }
  ctx.globalCompositeOperation = 'source-over'
}
