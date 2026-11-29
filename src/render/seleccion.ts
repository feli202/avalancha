// El estrato elegido en la pantalla de los Estratos: al elegir otro, sus granos dan un saltito (una sola vez, una onda del
// centro a los bordes) y después quedan con un brillo suave. Sin DOM: lo usa estratosLienzo.ts y lo prueban los tests.
export const SALTO_MS = 560
const ALTURA = 2.4 // filas que sube la cresta
const ONDA = 14 // columnas de ancho de la onda

const hash = (i: number) => { const s = Math.sin(i * 91.7) * 43758.5; return s - Math.floor(s) }

export class Seleccion {
  /** -1 hasta el primer foco: al entrar a la pantalla no salta. */
  foco = -1
  desde = -Infinity

  /** Cambia el foco; devuelve true solo si es una selección nueva (dispara el salto y la lluvia una vez). */
  elegir(k: number, t: number): boolean {
    if (k === this.foco) return false
    const nueva = this.foco >= 0
    this.foco = k
    if (nueva) this.desde = t
    return nueva
  }

  saltando(t: number) { return t - this.desde < SALTO_MS }

  /** Filas enteras que sube la columna x de una bandeja que va de a a b; 0 fuera del salto. */
  salto(x: number, a: number, b: number, t: number): number {
    const e = (t - this.desde) / SALTO_MS
    if (e < 0 || e >= 1) return 0
    const medio = (b - a) / 2, fase = (e * (medio + ONDA) - Math.abs(x - (a + b) / 2)) / ONDA
    if (fase <= 0 || fase >= 1) return 0
    return Math.round(ALTURA * Math.sin(Math.PI * fase) * (1 - 0.4 * e) * (0.7 + 0.6 * hash(x)))
  }
}
