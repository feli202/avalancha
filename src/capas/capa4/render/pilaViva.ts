// La pila diminuta del Vacío y la de la Antiarena: arena de verdad en una grilla chica, que crece mientras dura la visita. Es lo que se ve; la Energía sale de vacio.ts.
import { LADO } from '../../capa1/render/pila'
import { PilaGeo, type Geometria } from '../../capa1/render/grillas'
import type { Foto } from './estrella'

export class PilaViva {
  readonly geo: Geometria
  private p: PilaGeo
  private dentro = new Uint8Array(LADO * LADO)
  private niveles = new Uint8Array(LADO * LADO)

  constructor(geo: Geometria, R: number) { this.geo = geo; this.p = new PilaGeo(geo, R) }
  /** El lugar que tiene, en celdas, y hasta dónde llegó. */
  get R() { return this.p.R }
  get radio() { return this.p.radio }
  /** Más lugar: la arena que había queda donde estaba. */
  agrandar(R: number) { const p = new PilaGeo(this.geo, R); p.heredar(this.p); this.p = p }
  private soltar(n: number) { for (; n > 0; n -= 4) { this.p.soltar(Math.min(n, 4)); this.p.estabilizar() } }
  /** n antigranos en el centro: el derrumbe al revés. Donde pasó, una celda sin granos se ve vacía. */
  sacar(n: number): Foto { this.p.invertir(); this.soltar(n); this.p.invertir(); return this.ver(0) }
  echar(n: number): Foto { this.soltar(n); return this.ver() }
  private ver(queda = 1): Foto {
    for (const i of this.p.tomarCeldas()) this.dentro[i] = queda
    this.p.copiar(this.niveles)
    // La hexagonal se guarda inclinada: ocupa hasta 2 / √3 más.
    const vivas = Math.ceil(this.R * 1.16) + 1, C = LADO >> 1, celdas = new Uint8Array(LADO * LADO)
    let area = 0
    for (let y = C - vivas; y <= C + vivas; y++) for (let i = y * LADO + C - vivas, e = i + 2 * vivas; i <= e; i++) if (this.dentro[i] || this.p.h[i]) { celdas[i] = this.niveles[i] + 1; area++ }
    return { celdas, radio: this.R, area, geo: this.geo, vivas }
  }
}
