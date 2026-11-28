// Tiempo estimado hasta la meta de Compresión (o el Infinito), estable: la tasa de log10(Energía) sale de un ajuste de
// mínimos cuadrados sobre los últimos ~45 s (las compras gastan Energía y la serie tiene dientes), el texto se recalcula
// una vez por segundo de juego como mucho y la unidad (s, min, h) solo cambia si la nueva se sostiene unos segundos.
// Puro (sin DOM ni reloj): el tiempo entra como argumento.

export const VENTANA_S = 45
/** Muestras mínimas (≈ segundos) después de reiniciar antes de dar un número. */
export const MIN_MUESTRAS = 10
/** Segundos que una unidad nueva tiene que sostenerse antes de mostrarse. */
export const CAMBIO_S = 5
/** Por debajo de esto: "¡ya casi!". */
export const YA_CASI_S = 5
/** Si la tasa de una mitad de la ventana es más de esto veces la de la otra, la estimación no es confiable. */
const VARIACION_MAX = 4

export type Unidad = 's' | 'min' | 'h'
export type Lectura = { tipo: 'calculando' } | { tipo: 'casi' } | { tipo: 'tiempo'; seg: number; unidad: Unidad }

const unidadDe = (seg: number): Unidad => (seg < 60 ? 's' : seg < 3600 ? 'min' : 'h')

/** Pendiente por mínimos cuadrados de [t, y]. */
function pendiente(m: [number, number][]) {
  const n = m.length, mt = m.reduce((a, [t]) => a + t, 0) / n, my = m.reduce((a, [, y]) => a + y, 0) / n
  let num = 0, den = 0
  for (const [t, y] of m) { num += (t - mt) * (y - my); den += (t - mt) ** 2 }
  return den > 0 ? num / den : 0
}

export class Estimador {
  private muestras: [number, number][] = []
  private clave = ''
  private unidad: Unidad | null = null
  private candidata: Unidad | null = null
  private desde = 0
  lectura: Lectura = { tipo: 'calculando' }

  /** Una vez por cuadro: t = tiempo de juego (s), logE = log10(Energía), meta = log10 de la meta, clave = cambia al reiniciar
   * la corrida (Compresión, Infinito). Devuelve true si la lectura cambió. */
  medir(t: number, logE: number, meta: number, clave: string): boolean {
    if (clave !== this.clave) { this.muestras = []; this.clave = clave; this.unidad = this.candidata = null }
    const ult = this.muestras.at(-1)
    if (ult && t - ult[0] < 1) return false // el texto cambia como mucho una vez por segundo
    this.muestras.push([t, logE])
    while (this.muestras.length && t - this.muestras[0][0] > VENTANA_S) this.muestras.shift()
    const antes = JSON.stringify(this.lectura)
    this.lectura = this.leer(t, logE, meta)
    return JSON.stringify(this.lectura) !== antes
  }

  private leer(t: number, logE: number, meta: number): Lectura {
    const m = this.muestras
    if (m.length < MIN_MUESTRAS) return { tipo: 'calculando' }
    const r = pendiente(m), mitad = m.length >> 1
    const a = pendiente(m.slice(0, mitad)), b = pendiente(m.slice(mitad))
    if (r <= 0 || a <= 0 || b <= 0 || Math.max(a, b) / Math.min(a, b) > VARIACION_MAX) return { tipo: 'calculando' }
    const seg = Math.max(0, (meta - logE) / r)
    if (seg < YA_CASI_S) return { tipo: 'casi' }
    // Histéresis: la unidad nueva tiene que sostenerse CAMBIO_S antes de reemplazar a la que se ve.
    const u = unidadDe(seg)
    if (this.unidad === null) this.unidad = u
    else if (u === this.unidad) this.candidata = null
    else if (u !== this.candidata) { this.candidata = u; this.desde = t }
    else if (t - this.desde >= CAMBIO_S) { this.unidad = u; this.candidata = null }
    return { tipo: 'tiempo', seg, unidad: this.unidad }
  }
}
