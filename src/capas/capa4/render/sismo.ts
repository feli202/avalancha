// El Sismógrafo de la Criticalidad (docs/capa4/arte.md): una pila de verdad, llena, a la que le cae un grano por vez. La aguja anota cada avalancha
// en una escala log y las cuenta por tamaño: sin ajustar nada, sale una ley de potencia. Las gigantes de la economía las anota la pantalla.
import { PilaGeo, type Geometria } from '../../capa1/render/grillas'
import { POR_DECADA } from '../../../guardado/historial'

const R = 40 // celdas: alcanza para cuatro décadas, y un grano cuesta 0,1 ms
export class Sismo {
  /** Avalanchas por tamaño: la casilla k va de 10^(k/POR_DECADA) a la siguiente, como en Estadísticas. */
  casillas: number[] = []
  total = 0
  private p: PilaGeo
  constructor(geo: Geometria) { this.p = new PilaGeo(geo, R) }
  /** Un grano más: los derrumbes que causó. Mientras la pila se llena no anota nada. */
  grano(): number {
    const { p } = this
    if (p.perdidos < R * R) { p.soltar(200); p.estabilizar(); return 0 }
    p.soltar(1)
    const d = p.estabilizar()
    this.total++
    if (d) { const k = Math.floor(Math.log10(d) * POR_DECADA); this.casillas[k] = (this.casillas[k] ?? 0) + 1 }
    return d
  }
}

/** La altura (log10 de cuántas) de la ley de potencia P(S ≥ s) ~ s^-exp en el tamaño 0, ajustada a lo contado; hasta una décima de la mayor,
 * que más arriba manda el tamaño de la pila. */
export function ajuste(casillas: number[], exp: number) {
  const hasta = casillas.length - POR_DECADA, ys: number[] = []
  for (let k = POR_DECADA; k < hasta; k++) if (casillas[k]) ys.push(Math.log10(casillas[k]) + (exp * (k + 0.5)) / POR_DECADA)
  return ys.length ? ys.reduce((a, b) => a + b) / ys.length : 0
}
