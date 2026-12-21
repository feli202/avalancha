// La estrella: la pila de arena abeliana de verdad (la de la Capa 1), pintada como un cuerpo negro. Píxeles enteros y tramado
// de Bayer en vez de degradés. Es la única cosa de la capa que emite luz.
import { LADO, Pila } from '../../capa1/render/pila'
import { css, cuerpoNegro, type RGB } from './color'

/** Umbral de tramado (0 a 1) de un píxel: matriz de Bayer de 8×8, armada intercalando los bits de x^y y de y. */
export function bayer(x: number, y: number): number {
  let v = 0
  for (let b = 0; b < 3; b++) v = (v << 2) | ((((x ^ y) >> b) & 1) << 1) | ((y >> b) & 1)
  return (v + 0.5) / 64
}
/** Los únicos brillos que existen; el tramado elige entre dos vecinos. El último está quemado hacia el blanco, como en una placa sobreexpuesta. */
const NIVELES = [0, 0.14, 0.32, 0.54, 0.78, 1]
const QUEMADO = 0.65

export interface Foto { h: Uint8Array; radio: number; area: number }
/** La pila estable de n granos: alturas, radio (celda más lejana) y celdas ocupadas. */
export function pilaDe(n: number): Foto {
  const p = new Pila()
  for (let q = n; q > 0; q -= 252) { p.soltar(Math.min(q, 252)); p.estabilizar() }
  const c = LADO >> 1
  let r2 = 0, area = 0
  p.h.forEach((v, i) => { if (v) { area++; r2 = Math.max(r2, ((i % LADO) - c) ** 2 + (Math.floor(i / LADO) - c) ** 2) } })
  return { h: p.h, radio: Math.sqrt(r2), area }
}

/** Nivel de una celda según sus granos: 0 es surco; 3 (la más común), el cuerpo; 1, la filigrana. Con esto se lee el mandala. */
const ALTURA = [2, 6, 4, 5]

/**
 * Dibuja la estrella centrada en (cx, cy); `px` = lado de cada celda en píxeles del canvas. `corona` = cuántos radios llega la
 * luz de afuera (0: nada, el Vacío). El borde es más oscuro y más frío que el centro (oscurecimiento de limbo, Eddington).
 */
export function dibujarEstrella(ctx: CanvasRenderingContext2D, foto: Foto, T: number, cx: number, cy: number, px: number, corona = 0) {
  const c = LADO >> 1, R = foto.radio, lejos = Math.ceil(R * Math.max(1, corona))
  const x0 = Math.round(cx - px / 2), y0 = Math.round(cy - px / 2)
  // Color por anillo de temperatura: 8 pasos alcanzan y evita integrar Planck por celda.
  const tonos = Array.from({ length: 9 }, (_, i) => cuerpoNegro(T * (0.75 * (i / 8 + 2 / 3)) ** 0.25))
  const quemados = tonos.map((t) => t.map((v) => v + (255 - v) * QUEMADO) as RGB)
  for (let y = -lejos; y <= lejos; y++) for (let x = -lejos; x <= lejos; x++) {
    const d = Math.hypot(x, y) / R
    const dentro = Math.abs(x) <= c && Math.abs(y) <= c && d <= 1.02
    const h = dentro ? foto.h[(y + c) * LADO + x + c] : 0
    const mu = Math.sqrt(Math.max(0, 1 - d * d))
    const u = bayer(x + c, y + c)
    // Adentro: el nivel de la altura menos lo que oscurece el limbo (hasta 3 niveles), tramado. En el centro no hay trama.
    // Afuera: puntos sueltos del nivel más bajo, cada vez más ralos.
    const n = h || d < 0.92 ? Math.max(1, ALTURA[h] - Math.floor(3 * (1 - mu) ** 1.5 + 1 - u)) : corona > 1 && d < corona && 0.75 * ((corona - d) / (corona - 1)) ** 2 > u ? 1 : 0
    if (!n) continue
    const i = Math.round(mu * 8)
    ctx.fillStyle = n === 6 ? css(quemados[i]) : css(tonos[i], NIVELES[n])
    ctx.fillRect(x0 + x * px, y0 + y * px, px, px)
  }
}
