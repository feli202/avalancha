// Las 5 geometrías de la pila (docs/capa4/vacio_pi.md): a quién le tira granos cada celda y con cuántos se derrumba (tantos como reparte).
// Pura, como pila.ts. La Cruz de tamaño entero sigue en pila.ts, con su ciclo optimizado; las otras cuatro, y las pilas chicas del Vacío,
// usan PilaGeo. Todas guardan sus celdas en la misma grilla de LADO × LADO; dónde cae cada una en pantalla, en geometriaGl.ts y donde().
import { CENTRO, LADO, Pila } from './pila.ts'

export const GEOMETRIAS = ['cruz', 'espiral', 'hexagonal', 'diagonal', 'radial'] as const
export type Geometria = (typeof GEOMETRIAS)[number]

const TAM = LADO * LADO, C = LADO >> 1, MASCARA = (1 << 19) - 1, ALTO_HEX = Math.sqrt(3) / 2
const RECTOS = [[1, 0], [-1, 0], [0, 1], [0, -1]], DIAG = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
const PASOS = { cruz: RECTOS, espiral: RECTOS, hexagonal: [...RECTOS, [1, -1], [-1, 1]], diagonal: [...RECTOS, ...DIAG] }
/** Umbral de una celda del sumidero: más que cualquier vecina, y entra en la cola antes de desbordar. */
const SUMIDERO = 255

/** Radio (en celdas) de la pila más grande: la hexagonal se guarda inclinada y ocupa más grilla. */
export const radioTope = (g: Geometria) => (g === 'hexagonal' ? Math.floor(C * ALTO_HEX) - 1 : C)

// Radial: anillos de round(2πr) celdas de área ~1. El anillo r va en el marco cuadrado a distancia r del centro (8r lugares), estirado: así las
// celdas vecinas quedan cerca también en la grilla y sus mipmaps sirven de resplandor.
export const enAnillo = (r: number) => (r ? Math.round(2 * Math.PI * r) : 1)
/** Cuánto gira cada anillo, en fracción de celda: si todos empezaran en el mismo ángulo, ahí la pila tendría una muesca. */
export const giroAnillo = (r: number) => (r & 1) / 2
/** El lugar s (0 a 8r − 1, desde la derecha y en el sentido en que crece y) del marco r. */
const lugar = (r: number, s: number) => {
  const [x, y] = s < r ? [r, s] : s < 3 * r ? [2 * r - s, r] : s < 5 * r ? [-r, 4 * r - s] : s < 7 * r ? [s - 6 * r, -r] : [r, s - 8 * r]
  return CENTRO + x + y * LADO
}
/** La celda i del anillo r: el primero de sus lugares. */
const celdaRadial = (r: number, i: number) => (r ? lugar(r, Math.ceil((i * 8 * r) / enAnillo(r))) : CENTRO)

/** Al revés: el anillo y el número de la celda dueña del lugar (x, y). */
function numero(x: number, y: number): [number, number] {
  const r = Math.max(Math.abs(x), Math.abs(y))
  if (!r) return [0, 0]
  const s = x === r && y >= 0 ? y : y === r ? 2 * r - x : x === -r ? 4 * r - y : y === -r ? 6 * r + x : 8 * r + y
  return [r, Math.floor((s * enAnillo(r)) / (8 * r))]
}
/** Radial: la celda dueña de un lugar de la grilla (cada una llena uno o dos; vale el primero). */
export const duena = (i: number) => celdaRadial(...numero((i % LADO) - C, Math.floor(i / LADO) - C))

/** Dónde se ve la celda: x, y desde el centro, en celdas. */
export function donde(g: Geometria, i: number): [number, number] {
  const x = (i % LADO) - C, y = Math.floor(i / LADO) - C
  if (g === 'hexagonal') return [x + y / 2, y * ALTO_HEX]
  if (g !== 'radial') return [x, y]
  const [r, n] = numero(x, y)
  if (!r) return [0, 0]
  const a = (2 * Math.PI * (n + 0.5 + giroAnillo(r))) / enAnillo(r)
  return [r * Math.cos(a), r * Math.sin(a)]
}
/** La celda que se ve en (x, y) desde el centro, en celdas: la inversa de donde(); -1 si ahí ya no hay grilla. */
export function celdaEn(g: Geometria, x: number, y: number): number {
  if (g === 'hexagonal') {
    const b = y / ALTO_HEX, a = x - b / 2, c = -a - b
    let ra = Math.round(a), rb = Math.round(b)
    const rc = Math.round(c), da = Math.abs(ra - a), db = Math.abs(rb - b), dc = Math.abs(rc - c)
    if (da > db && da > dc) ra = -rb - rc
    else if (db > dc) rb = -ra - rc
    return Math.max(Math.abs(ra), Math.abs(rb)) > C ? -1 : CENTRO + ra + rb * LADO
  }
  if (g !== 'radial') return CENTRO + Math.round(x) + Math.round(y) * LADO
  const r = Math.round(Math.hypot(x, y)), t = Math.atan2(y, x) / (2 * Math.PI)
  const n = enAnillo(r)
  return r > C ? -1 : celdaRadial(r, (Math.floor((t < 0 ? t + 1 : t) * n - giroAnillo(r)) + n) % n)
}

/** A qué distancia del centro se ve la celda guardada en el lugar i. */
export const distancia = (g: Geometria, i: number) => {
  const x = (i % LADO) - C, y = Math.floor(i / LADO) - C
  return g === 'radial' ? Math.max(Math.abs(x), Math.abs(y)) : g === 'hexagonal' ? Math.sqrt(x * x + y * y + x * y) : Math.hypot(x, y)
}

/** El color (0 a 3) de una celda con h granos que se derrumba con `umbral`: en la Cruz, los granos; en las otras, repartidos en tres. */
export const nivelDe = (h: number, umbral: number) => (h ? Math.min(3, 1 + Math.floor(((h - 1) * 3) / (umbral - 1))) : 0)

interface Tabla { ini: Int32Array; vecinas: Int32Array; umbral: Uint8Array; dist: Float32Array; sumidero: Int32Array }
function tabla(g: Geometria, R: number): Tabla {
  const dist = new Float32Array(TAM).fill(Infinity), ady: number[][] = [], caja: number[] = []
  // Alcanza con el cuadrado que contiene el círculo (la hexagonal, inclinada, ocupa hasta 2/√3 más).
  const B = Math.min(C, Math.ceil(g === 'hexagonal' ? R / ALTO_HEX : R) + 2)
  for (let y = -B; y <= B; y++) for (let x = -B; x <= B; x++) caja.push(CENTRO + x + y * LADO)
  if (g === 'radial') {
    dist[CENTRO] = 0; ady[CENTRO] = []
    for (let r = 1; r <= R; r++) for (let i = 0; i < enAnillo(r); i++) { const c = celdaRadial(r, i); dist[c] = r; ady[c] = [] }
    for (let r = 1; r <= R; r++) {
      const n = enAnillo(r), m = enAnillo(r - 1), g = giroAnillo(r), G = giroAnillo(r - 1)
      for (let i = 0; i < n; i++) {
        const c = celdaRadial(r, i), sig = celdaRadial(r, (i + 1) % n)
        ady[c].push(sig); ady[sig].push(c)
        // Las del anillo de adentro que toca en ángulo.
        for (let j = Math.floor(((i + g) * m) / n - G + 1e-9); j < Math.ceil(((i + 1 + g) * m) / n - G - 1e-9); j++) { const d = celdaRadial(r - 1, (j + m) % m); if (!ady[c].includes(d)) { ady[c].push(d); ady[d].push(c) } }
      }
    }
  } else for (const i of caja) dist[i] = distancia(g, i)
  // Sumidero: las de afuera del círculo que tocan una de adentro (también en diagonal, por la Espiral).
  const ini = new Int32Array(TAM + 1), umbral = new Uint8Array(TAM), vec: number[] = [], borde = new Set<number>()
  for (const i of caja) {
    if (!(dist[i] < R)) continue
    ini[i] = vec.length
    const v = g === 'radial' ? ady[i] : PASOS[g].map(([x, y]) => i + x + y * LADO)
    vec.push(...v)
    ini[i + 1] = vec.length
    umbral[i] = v.length + (g === 'espiral' ? 1 : 0)
    for (const j of g === 'espiral' ? [...v, ...DIAG.map(([x, y]) => i + x + y * LADO)] : v) if (!(dist[j] < R)) borde.add(j)
  }
  for (const j of borde) umbral[j] = SUMIDERO
  return { ini, vecinas: Int32Array.from(vec), umbral, dist, sumidero: Int32Array.from(borde) }
}

const TOCADA = 1
/** Se arman una vez: hacer la pila de nuevo (cada Compresión) no espera. */
const tablas = new Map<string, Tabla>()
/** La misma pila que `Pila` (mismo uso), con las vecinas de una tabla. `R`: el radio del círculo que la contiene. */
export class PilaGeo {
  readonly h = new Uint16Array(TAM)
  derrumbes = 0
  perdidos = 0
  radio = 0
  estable = true
  readonly geo: Geometria
  R: number
  private t: Tabla
  /** La tabla sin tocar: la comparten todas las pilas iguales. */
  private entera: Tabla
  /** Espiral: a qué diagonal le toca el próximo grano. */
  private giro: Uint8Array | null
  private cola = new Int32Array(MASCARA + 1)
  private ini = 0
  private fin = 0
  private meta = new Uint8Array(TAM)
  private niveles: Uint8Array[] = []

  constructor(geo: Geometria, R = radioTope(geo)) {
    this.geo = geo
    this.R = R
    const k = `${geo} ${R}`
    this.t = this.entera = tablas.get(k) ?? tablas.set(k, tabla(geo, R)).get(k)!
    this.giro = geo === 'espiral' ? new Uint8Array(TAM) : null
    for (const u of new Set(this.t.umbral)) if (u) this.niveles[u] = Uint8Array.from({ length: 256 }, (_, h) => (u === SUMIDERO ? 0 : nivelDe(h, u)))
  }

  /** Suelta n granos en el centro. Solo con la pila estable; después hay que estabilizar(). */
  soltar(n: number) {
    if ((this.h[CENTRO] += n) < this.t.umbral[CENTRO]) return
    this.cola[this.fin] = CENTRO
    this.fin = (this.fin + 1) & MASCARA
    this.estable = false
  }

  /** Derrumba hasta `tope` celdas de la cola y devuelve los derrumbes. En orden de llegada, como Pila: la avalancha sale como una onda. */
  estabilizar(tope = Infinity): number {
    const { h, cola, meta, giro } = this, { ini: desde, vecinas, umbral } = this.t
    let { ini, fin } = this, total = 0
    for (; ini !== fin && tope > 0; tope--) {
      const i = cola[ini], u = umbral[i], v = h[i]
      ini = (ini + 1) & MASCARA
      if (u === SUMIDERO) { this.perdidos += v; h[i] = 0; continue }
      const k = (v / u) | 0
      h[i] = v - k * u
      meta[i] = TOCADA
      total += k
      for (let p = desde[i], e = desde[i + 1]; p < e; p++) {
        const j = vecinas[p], w = h[j]
        h[j] = w + k
        if (w < umbral[j] && w + k >= umbral[j]) { cola[fin] = j; fin = (fin + 1) & MASCARA }
      }
      if (giro) {
        for (let d = 0; d < 4; d++) {
          const antes = (giro[i] - d + 3) & 3, m = ((k + antes) >> 2) - (antes >> 2)
          if (!m) continue
          const j = i + DIAG[d][0] + DIAG[d][1] * LADO, w = h[j]
          h[j] = w + m
          if (w < umbral[j] && w + m >= umbral[j]) { cola[fin] = j; fin = (fin + 1) & MASCARA }
        }
        giro[i] = (giro[i] + k) & 3
      }
    }
    this.ini = ini
    this.fin = fin
    this.estable = ini === fin
    if (this.estable) for (const b of this.t.sumidero) { this.perdidos += h[b]; h[b] = 0 }
    this.derrumbes += total
    return total
  }

  /** Celdas que se derrumbaron desde la última llamada. */
  tomarCeldas(): Int32Array {
    const { meta } = this, { dist } = this.t, r: number[] = []
    for (let i = 0; i < TAM; i++) if (meta[i]) { meta[i] = 0; r.push(i); if (dist[i] > this.radio) this.radio = dist[i] }
    return Int32Array.from(r)
  }

  /** Copia el color (0 a 3) de cada celda. */
  copiar(a: Uint8Array) {
    const { h, niveles } = this, { umbral } = this.t
    for (let i = 0; i < TAM; i++) a[i] = h[i] ? niveles[umbral[i]][Math.min(h[i], 255)] : 0
  }

  /** La pila al revés (Antiarena): cada celda pasa a tener lo que le falta para derrumbarse. Dos veces, la misma: sacar granos es soltarlos
   * con la pila dada vuelta. */
  invertir() {
    const { h } = this, { umbral } = this.t
    for (let i = 0; i < TAM; i++) if (umbral[i] && umbral[i] !== SUMIDERO) h[i] = umbral[i] - 1 - h[i]
  }

  /** La Expansión (Capa 4): el sumidero pasa a estar a R celdas, hasta las que tenía al armarse, sin hacer otra tabla. Solo con la pila estable. */
  borde(R: number) {
    const { ini, vecinas, dist } = this.entera, umbral = this.entera.umbral.slice(), borde = new Set<number>()
    for (let i = 0; i < TAM; i++) {
      if (!(dist[i] < R && dist[i] >= R - 2) || !umbral[i] || umbral[i] === SUMIDERO) continue
      for (let p = ini[i]; p < ini[i + 1]; p++) if (!(dist[vecinas[p]] < R)) borde.add(vecinas[p])
      if (this.giro) for (const [x, y] of DIAG) { const j = i + x + y * LADO; if (!(dist[j] < R)) borde.add(j) }
    }
    for (const j of borde) umbral[j] = SUMIDERO
    this.R = R
    this.t = { ...this.entera, umbral, sumidero: Int32Array.from(borde) }
    this.niveles[SUMIDERO] ??= new Uint8Array(256)
  }

  /** Sigue desde los granos de otra pila de la misma geometría (Más lugar agranda el círculo). */
  heredar(p: PilaGeo) {
    this.h.set(p.h)
    if (this.giro && p.giro) this.giro.set(p.giro)
    this.radio = p.radio; this.derrumbes = p.derrumbes; this.perdidos = p.perdidos
  }
}

export type PilaDe = Pila | PilaGeo
export const nuevaPila = (geo: Geometria = 'cruz', R?: number): PilaDe => (geo === 'cruz' && !R ? new Pila() : new PilaGeo(geo, R))
