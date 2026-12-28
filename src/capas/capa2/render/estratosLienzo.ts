// Correcciones Capa 2, bloque 11 (en 2D): la escena de los Estratos en canvas 2D, en pixel art como la pila.
// Arriba, la base de la pila principal (la pila llena de verdad, achatada); debajo, el embudo de embudo.ts, que corre en
// estratos.worker.ts. Se crea al entrar a la pantalla y se destruye al salir: el worker solo corre con la pantalla abierta.
// Dibuja cuando llegan celdas nuevas (20 por segundo) o hay una animación (roca que se rompe, veta); nada con la pestaña oculta.
import { ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA, VIDRIO, armarMuro, banda, type Banda } from './embudo'
import type { Entrada, Salida } from './estratos.worker'
import { celdasLlena } from '../../../render/miniPilas'
import { celdaEn, type Geometria } from '../../capa1/render/grillas'
import { Seleccion } from './seleccion'

export interface Datos extends Entrada {
  /** El estrato elegido (la ficha del costado). */
  foco: number
  /** Al tope: con la veta brillante. */
  tope: boolean[]
  /** Rótulo de la izquierda (número) y de la derecha (aporte, o el costo si está cerrado). */
  numeros: string[]
  derecha: string[]
  /** El próximo estrato se puede abrir: la roca ya se agrieta. */
  sePuedeAbrir: boolean
  /** Reducir destellos: sin veta que respira, sin grietas que laten ni roca que vuela. */
  quieta: boolean
  /** Capa 3: rótulo de la derecha del Horno (Vidrio/s); '' sin El Horno. El estrato 9 se puede elegir (foco 8). */
  hornoTexto: string
}

const MARGEN_ARRIBA = 0.11 // del alto: lugar para la base de la pila
const HIELO = [159, 227, 245], SED = [122, 78, 40], NOCHE = [4, 6, 13]
/** Con qué se dibuja todo lo que no es arena. `CIELO`, la piel de la Capa 4: una cuña del interior de la estrella, más caliente hacia el núcleo. */
interface Piel { hielo: number[]; sed: number[]; muro: number[]; rocas: number[][]; horno: number[]; brasa: number[]; ascua: number[]; vidrio: [number[], number[]]; veta: string; linea: string; calor: string; textoHorno: string; cielo: boolean }
const HIELO_PIEL = (): Piel => ({ hielo: HIELO, sed: SED, muro: MURO, rocas: ROCAS, horno: HORNO_C, brasa: HORNO_BRASA, ascua: ASCUA, vidrio: [[255, 150, 60], [255, 205, 130]], veta: '194 168 255', linea: '159 227 245', calor: '255 140 50', textoHorno: '255 176 112', cielo: false })
const pielCielo = (luz: number[], papel: number[]): Piel => {
  const k = (c: number[], f: number) => c.map((v) => Math.round(v * f))
  return { hielo: k(luz, 0.5), sed: luz, muro: [...k(papel, 0.36), 255], rocas: [0.03, 0.04, 0.05, 0.075].map((f) => [...k(papel, f), 255]), horno: [...k(luz, 0.25), 255], brasa: [...k(luz, 0.12), 255], ascua: luz,
    vidrio: [k(luz, 0.8), [255, 255, 255]], veta: luz.join(' '), linea: luz.join(' '), calor: luz.join(' '), textoHorno: luz.join(' '), cielo: true }
}
/** Cuánta luz tiene cada estrato: crece hacia el núcleo. */
const LUZ_ESTRATO = (k: number) => 0.5 + 0.07 * k
const mezcla = (a: number[], b: number[], t: number) => a.map((v, k) => Math.round(v + (b[k] - v) * t))
const hash = (i: number) => { const s = Math.sin(i * 127.1) * 43758.5; return s - Math.floor(s) }
const rgb = (c: number) => [c >> 16, (c >> 8) & 255, c & 255]

interface Trozo { x: number; y: number; vx: number; vy: number; c: string; t: number }

export class EstratosLienzo {
  /** El jugador tocó un estrato. */
  alFoco?: (k: number) => void
  private ctx: CanvasRenderingContext2D
  private worker = new Worker(new URL('./estratos.worker.ts', import.meta.url), { type: 'module' })
  private obs: ResizeObserver
  private grilla = document.createElement('canvas')
  private g: CanvasRenderingContext2D
  private img: ImageData
  private celdas: Uint8Array = new Uint8Array(ANCHO * ALTO)
  private muro = new Uint8Array(ANCHO * ALTO)
  private cuentas: number[] = []
  private poros: boolean[] = []
  private d?: Datos
  private tapado = false
  private colores: number[][] = []
  private piel = HIELO_PIEL()
  private madre?: HTMLCanvasElement
  private trozos: Trozo[] = []
  private cuadro = 0
  private sucio = false
  private abiertos = -1
  private sel = new Seleccion()
  private cel = 1; private ox = 0; private oy = 0; private W = 0; private H = 0; private angosto = false

  constructor(private canvas: HTMLCanvasElement, colores: number[], private geo: Geometria = 'cruz') {
    this.ctx = canvas.getContext('2d')!
    this.grilla.width = ANCHO; this.grilla.height = ALTO
    this.g = this.grilla.getContext('2d')!
    this.img = this.g.createImageData(ANCHO, ALTO)
    this.paleta(colores)
    this.worker.onmessage = (m: MessageEvent<Salida>) => { this.celdas = m.data.celdas; this.cuentas = m.data.cuentas; this.poros = m.data.poros; this.pedir() }
    this.obs = new ResizeObserver(() => this.medir())
    this.obs.observe(canvas)
    canvas.addEventListener('pointerdown', this.tocar)
    document.addEventListener('visibilitychange', this.verPausa)
    // La arena trae los colores en la misma proporción que la pila llena.
    celdasLlena(geo).then((h) => {
      const n = [0, 0, 0, 0]
      for (const v of h) if (v) n[v - 1]++
      const t = n.reduce((a, b) => a + b, 0)
      if (t) this.worker.postMessage({ pesos: n.map((v) => v / t) })
      this.alturas = h
      this.madre = undefined
      this.pedir()
    }).catch(() => {})
  }
  private alturas?: Uint8Array<ArrayBufferLike>

  /** Colores de la arena por altura (0 a 3), los de la pila equipada. */
  paleta(c: number[]) {
    this.colores = c.map(rgb)
    this.madre = undefined
    this.pedir()
  }

  /** Capa 4: el color de la estrella y el del papel (0 a 255). Sin nada, el hielo de siempre. */
  vestir(luz?: number[], papel?: number[]) {
    this.piel = luz && papel ? pielCielo(luz, papel) : HIELO_PIEL()
    this.pedir()
  }

  poner(d: Datos) {
    if (this.abiertos >= 0 && d.abiertos > this.abiertos && !d.quieta) for (let k = this.abiertos; k < d.abiertos; k++) this.romper(k)
    this.abiertos = d.abiertos
    // Elegir otro estrato: sus granos saltan una vez (en pintarGrilla) y le cae un poco de arena encima.
    if (this.sel.elegir(d.foco, performance.now()) && (d.foco < d.abiertos || (d.foco === FONDO && d.horno))) this.worker.postMessage({ caer: d.foco })
    this.d = d
    // Los estratos cerrados son roca también en el worker; el muro de acá es para dibujar.
    armarMuro(this.muro, d.abiertos)
    const e: Entrada = { abiertos: d.abiertos, objetivo: d.objetivo, chorro: d.chorro, horno: d.horno }
    this.worker.postMessage(e)
    this.pedir()
  }

  destruir() {
    cancelAnimationFrame(this.cuadro)
    this.worker.terminate()
    this.obs.disconnect()
    this.canvas.removeEventListener('pointerdown', this.tocar)
    document.removeEventListener('visibilitychange', this.verPausa)
    this.madre = undefined
  }

  /** Con un panel encima o la pestaña oculta, el worker no trabaja (sus temporizadores no se frenan solos). */
  tapar(si: boolean) { this.tapado = si; this.verPausa() }
  private verPausa = () => { this.worker.postMessage({ pausa: this.tapado || document.hidden }); this.pedir() }

  private medir() {
    const r = this.canvas.getBoundingClientRect(), dpr = Math.min(3, devicePixelRatio || 1)
    this.W = r.width; this.H = r.height
    this.canvas.width = Math.round(r.width * dpr); this.canvas.height = Math.round(r.height * dpr)
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    // Lugar para los rótulos: a la izquierda el número y a la derecha el aporte. v1.0: márgenes iguales, así el embudo queda
    // centrado y recto; en el celular el aporte va adentro de su estrato (angosto: el embudo ocupa casi todo el ancho).
    this.angosto = this.W < 500
    const arriba = Math.max(28, this.H * MARGEN_ARRIBA), izq = this.angosto ? 18 : 80, der = izq
    // Celdas de px físicos enteros (pixel art nítido también con densidad 2 o 3), salvo que no entre ni a 1 px.
    const c = Math.min((this.W - izq - der) / ANCHO, (this.H - arriba - 4) / ALTO)
    this.cel = c * dpr >= 1 ? Math.floor(c * dpr) / dpr : Math.max(0.5, c)
    this.ox = Math.round(izq + (this.W - izq - der - ANCHO * this.cel) / 2)
    // El casquete de la pila arriba (hasta un tercio de su radio) y el embudo debajo; el bloque, centrado en el alto.
    const casquete = ANCHO * this.cel * 0.5 * 0.34, alto = ALTO * this.cel
    const oy = Math.max(arriba, Math.min(casquete, this.H - 4 - alto))
    this.oy = Math.round(oy + Math.max(0, (this.H - 4 - alto - oy) / 2))
    this.madre = undefined
    this.pedir()
  }

  private tocar = (e: PointerEvent) => {
    const r = this.canvas.getBoundingClientRect(), y = (e.clientY - r.top - this.oy) / this.cel
    for (let k = this.d?.hornoTexto ? FONDO : BANDAS - 1; k >= 0; k--) if (y >= banda(k).y - 3) { this.alFoco?.(k); return }
  }

  /** La roca del estrato que se abre salta en pedazos. */
  private romper(k: number) {
    const b = banda(k)
    for (let n = 0; n < 160; n++) {
      const x = b.a + hash(n * 3.1 + k) * (b.b - b.a), y = b.y + hash(n * 7.7 + k) * (b.piso - b.y)
      this.trozos.push({ x, y, vx: (hash(n * 1.3) - 0.5) * 30, vy: -10 - hash(n * 5.9) * 25, c: `rgb(${this.piel.rocas[n & 3].slice(0, 3).join(' ')})`, t: 0 })
    }
  }

  private pedir() {
    if (this.sucio) return
    this.sucio = true
    this.cuadro = requestAnimationFrame(this.dibujar)
  }

  private ultimo = 0
  private dibujar = (t: number) => {
    // Hasta 30 cuadros por segundo: la arena llega a 20 y las vetas se mueven lento.
    if (t - this.ultimo < 31) return void (this.cuadro = requestAnimationFrame(this.dibujar))
    this.sucio = false
    const d = this.d, { ctx, cel, ox, oy } = this
    ctx.clearRect(0, 0, this.W, this.H)
    if (!d || !this.colores.length) return
    const dt = Math.min(0.05, (t - (this.ultimo || t)) / 1000); this.ultimo = t
    this.pintarMadre(ctx)
    this.pintarGrilla(d, d.quieta ? 0 : t)
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(this.grilla, ox, oy, ANCHO * cel, ALTO * cel)
    if (d.horno) this.brillo(ctx, d.quieta ? 0 : t)
    if (d.hornoTexto) this.rotuloHorno(ctx, d)
    let animando = false
    for (let k = 0; k < BANDAS; k++) {
      const b = banda(k), x0 = ox + b.a * cel, x1 = ox + (b.b + 1) * cel, y0 = oy + b.y * cel, y1 = oy + b.piso * cel
      if (k < d.abiertos && d.tope[k]) { this.veta(ctx, x0, x1, y1 + cel / 2, d.quieta ? 0 : t); animando ||= !d.quieta }
      if (k >= d.abiertos) this.grabado(ctx, b, d, k)
      if (k === d.abiertos && d.sePuedeAbrir) { this.grieta(ctx, b, d.quieta ? 0 : t); animando ||= !d.quieta }
      // rótulos
      const fs = Math.max(11, Math.min(14, cel * 3.4))
      ctx.font = `600 ${fs}px 'Space Grotesk', system-ui, sans-serif`; ctx.textBaseline = 'middle'
      ctx.textAlign = 'right'; ctx.fillStyle = k === d.foco ? `rgb(${this.piel.linea})` : k < d.abiertos ? 'rgb(232 233 243 / 0.7)' : 'rgb(232 233 243 / 0.35)'
      ctx.fillText(d.numeros[k], x0 - cel * 2 - 6, (y0 + y1) / 2)
      if (k < d.abiertos && this.angosto) { // adentro del estrato, a la derecha, con un halo oscuro para leerse sobre la arena
        ctx.textAlign = 'right'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgb(4 6 13 / 0.85)'; ctx.lineJoin = 'round'
        ctx.strokeText(d.derecha[k], x1 - cel * 2, (y0 + y1) / 2); ctx.fillStyle = `rgb(${this.piel.linea})`; ctx.fillText(d.derecha[k], x1 - cel * 2, (y0 + y1) / 2)
      } else if (k < d.abiertos) { ctx.textAlign = 'left'; ctx.fillStyle = `rgb(${this.piel.linea})`; ctx.fillText(d.derecha[k], x1 + cel * 2 + 6, (y0 + y1) / 2) }
    }
    animando = this.resaltar(ctx, d, t) || animando
    // pedazos de roca
    for (let i = this.trozos.length - 1; i >= 0; i--) {
      const p = this.trozos[i]
      p.t += dt; p.vy += 60 * dt; p.x += p.vx * dt; p.y += p.vy * dt
      if (p.t > 1.1) { this.trozos.splice(i, 1); continue }
      ctx.globalAlpha = 1 - p.t / 1.1; ctx.fillStyle = p.c
      ctx.fillRect(ox + p.x * cel, oy + p.y * cel, cel * 2, cel * 2)
    }
    ctx.globalAlpha = 1
    if ((animando && !this.tapado) || this.trozos.length) this.pedir()
  }

  /** La pila llena achatada, vista desde abajo: en sombra, con el aro claro, y la arena saliendo por el centro. */
  private pintarMadre(ctx: CanvasRenderingContext2D) {
    if (!this.alturas) return
    if (!this.madre) {
      const n = Math.round(Math.sqrt(this.alturas.length)), cv = document.createElement('canvas')
      cv.width = cv.height = n
      const g = cv.getContext('2d')!, im = g.createImageData(n, n)
      for (let i = 0; i < this.alturas.length; i++) {
        const v = this.alturas[celdaEn(this.geo, (i % n) - (n >> 1), Math.floor(i / n) - (n >> 1))]
        if (!v) continue
        const c = mezcla(this.colores[v - 1], NOCHE, this.piel.cielo ? 0.6 : 0.25)
        im.data.set([c[0], c[1], c[2], 255], i * 4)
      }
      g.putImageData(im, 0, 0)
      this.madre = cv
    }
    // Solo asoma el casquete de abajo: la pila está arriba, fuera de cuadro, y la arena sale por el centro.
    const R = ANCHO * this.cel * 0.5, cx = this.ox + (ANCHO * this.cel) / 2, cy = this.oy + 2 * this.cel - R
    ctx.save()
    ctx.beginPath(); ctx.rect(0, 0, this.W, this.oy + 2 * this.cel); ctx.clip() // nunca por encima de los estratos
    ctx.imageSmoothingEnabled = true
    ctx.drawImage(this.madre, cx - R, cy - R, 2 * R, 2 * R)
    const g = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R)
    g.addColorStop(0, 'rgb(4 6 13 / 0.5)'); g.addColorStop(1, 'rgb(4 6 13 / 0.05)')
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
    ctx.strokeStyle = 'rgb(234 246 255 / 0.55)'; ctx.lineWidth = 1
    ctx.beginPath(); ctx.arc(cx, cy, R + 1, 0, Math.PI * 2); ctx.stroke()
    ctx.restore()
  }

  private pintarGrilla(d: Datos, t: number) {
    const p = this.piel, px = this.img.data, cel = this.celdas, m = this.muro, f = banda(FONDO)
    // Fondo de cada bandeja abierta según lo llena que está: hielo claro → sedimento compacto, más hondo de color.
    const fondo: number[][] = [], piso: number[][] = [], espesor: number[] = []
    for (let k = 0; k < BANDAS; k++) {
      const ll = Math.min(1, (this.cuentas[k] ?? 0) / Math.max(1, (banda(k).b - banda(k).a + 1) * (banda(k).piso - banda(k).y)))
      fondo[k] = [...mezcla(mezcla(p.hielo, p.sed, ll), NOCHE, p.cielo ? 0.96 - k * 0.02 : 0.72 + k * 0.025), 255]
      piso[k] = [...mezcla(mezcla(p.hielo, p.sed, ll), NOCHE, p.cielo ? 0.6 - k * 0.05 : 0.25 + ll * 0.3), 255]
      espesor[k] = 1 + Math.round(ll * 2)
    }
    // El estrato elegido: los granos saltan una vez al elegirlo y después brillan suave (fijo con Reducir destellos).
    const sb = banda(d.foco), salta = !d.quieta && this.sel.saltando(t), luz = d.quieta ? 0.16 : 0.13 + 0.07 * Math.sin(t / 800)
    const bandaDe = new Int8Array(ALTO).fill(-1)
    for (let k = 0; k < BANDAS; k++) { const b = banda(k); for (let y = b.y; y <= b.piso + espesor[k]; y++) bandaDe[y] = k }
    for (let y = 0; y < ALTO; y++) {
      const k = bandaDe[y], b = k >= 0 ? banda(k) : null
      for (let x = 0; x < ANCHO; x++) {
        const i = y * ANCHO + x, o = i * 4, foco = y >= sb.y && y < sb.piso && x >= sb.a && x <= sb.b
        const sube = foco && salta ? this.sel.salto(x, sb.a, sb.b, t) : 0
        const v = sube ? (y + sube < sb.piso ? cel[i + sube * ANCHO] : 0) : cel[i]
        let c: number[] | null = null
        if (v === VIDRIO) c = gota(x, y, t, p.vidrio)
        else if (v && m[i] === HORNO) c = [...mezcla(this.colores[v - 1], p.ascua, 0.55), 255] // la arena que cae al Horno ya se calienta
        else if (v && m[i] !== ROCA) { const s = p.cielo && k >= 0 ? mezcla(this.colores[v - 1], NOCHE, 1 - LUZ_ESTRATO(k)) : this.colores[v - 1]; c = [s[0], s[1], s[2], 255] }
        else if (m[i] === ROCA) c = p.rocas[(Math.floor(hash(x * 7.1 + y * 131.3) * 3) + (Math.sin(y * 0.9 + Math.sin(x * 0.13) * 1.6) > 0.6 ? 1 : 0))]
        else if (m[i] === HORNO && d.horno) c = [...mezcla(p.horno.slice(0, 3), p.ascua, 0.22 + 0.6 * ((y - f.y) / (f.piso - f.y)) ** 1.5), 255] // encendido: más caliente abajo
        else if (m[i] === HORNO) c = y > f.piso - 2 ? p.brasa : p.horno // el fondo vacío, con un rescoldo apenas tibio
        else if (m[i] === PORO && this.poros[k]) c = null // poro abierto: hueco
        else if (m[i] === PARED || m[i] === PORO) c = b && y === b.piso ? piso[k] : p.muro
        else if (b && k < d.abiertos && x >= b.a && x <= b.b) c = y < b.piso ? fondo[k] : piso[k] // espesor del piso
        if (!c) { px[o + 3] = 0; continue }
        if (foco && v && m[i] !== ROCA) c = [...mezcla(c.slice(0, 3), BLANCO, luz + 0.12 * sube), 255]
        px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = c[3]
      }
    }
    this.g.putImageData(this.img, 0, 0)
  }

  /** El Horno encendido: un resplandor naranja que sube del fondo del embudo y late lento (quieto con Reducir destellos). */
  private brillo(ctx: CanvasRenderingContext2D, t: number) {
    const f = banda(FONDO), c = this.cel, cx = this.ox + ((f.a + f.b + 1) / 2) * c, cy = this.oy + f.piso * c
    const r = (f.b - f.a) * c * 0.8, a = (this.piel.cielo ? 0.35 : 0) + (t ? 0.5 + 0.1 * Math.sin(t / 650) + 0.05 * Math.sin(t / 211) : 0.52)
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
    const [x0, x1, x2] = this.piel.cielo ? [this.piel.calor, this.piel.calor, this.piel.calor] : [this.piel.calor, '230 80 30', '200 50 20']
    g.addColorStop(0, `rgb(${x0} / ${a})`); g.addColorStop(0.5, `rgb(${x1} / ${a * 0.4})`); g.addColorStop(1, `rgb(${x2} / 0)`)
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g
    ctx.fillRect(cx - r, cy - r, 2 * r, r + c * 2); ctx.restore()
  }

  /** Rótulos del estrato 9: el número a la izquierda, el Vidrio/s a la derecha y el marco si está elegido. */
  private rotuloHorno(ctx: CanvasRenderingContext2D, d: Datos) {
    const b = banda(FONDO), c = this.cel, x0 = this.ox + b.a * c, x1 = this.ox + (b.b + 1) * c, y0 = this.oy + b.y * c, y1 = this.oy + b.piso * c, ym = (y0 + y1) / 2
    ctx.font = `600 ${Math.max(11, Math.min(14, c * 3.4))}px 'Space Grotesk', system-ui, sans-serif`; ctx.textBaseline = 'middle'
    ctx.textAlign = 'right'; ctx.fillStyle = `rgb(${this.piel.textoHorno} / ${d.foco === FONDO ? 1 : 0.75})`
    ctx.fillText('9', x0 - c * 2 - 6, ym)
    if (this.angosto) {
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgb(4 6 13 / 0.85)'; ctx.lineJoin = 'round'
      ctx.strokeText(d.hornoTexto, x1 - c * 2, ym); ctx.fillStyle = `rgb(${this.piel.textoHorno})`; ctx.fillText(d.hornoTexto, x1 - c * 2, ym)
    } else { ctx.textAlign = 'left'; ctx.fillStyle = `rgb(${this.piel.textoHorno})`; ctx.fillText(d.hornoTexto, x1 + c * 2 + 6, ym) }
  }

  private focoAct = -2; private focoPrev = -1; private focoT = 0
  /**
   * El estrato elegido: marco con brillo que pulsa lento y los demás atenuados; al cambiar, el brillo pasa al nuevo en 0,26 s.
   * Con Reducir destellos: sin pulso ni transición, solo el borde marcado. Devuelve si hay que seguir animando.
   */
  private resaltar(ctx: CanvasRenderingContext2D, d: Datos, t: number): boolean {
    if (d.foco !== this.focoAct) { this.focoPrev = d.quieta ? -1 : this.focoAct; this.focoAct = d.foco; this.focoT = t }
    const x = d.quieta ? 1 : Math.min(1, (t - this.focoT) / 260), p = x * x * (3 - 2 * x), pulso = d.quieta ? 1 : 0.5 + 0.5 * Math.sin(t / 800)
    const c = this.cel, ultimo = d.hornoTexto ? FONDO : FONDO - 1
    const peso = (k: number) => (k === d.foco ? p : k === this.focoPrev ? 1 - p : 0)
    const caja = (k: number) => { const b = banda(k); return [Math.round(this.ox + b.a * c - c * 2.5) + 0.5, Math.round(this.oy + b.y * c - c * 1.5) + 0.5, Math.round((b.b + 1 - b.a) * c + c * 5), Math.round((b.piso - b.y) * c + c * 3)] }
    for (let k = 0; k <= ultimo; k++) { // los demás, apenas más apagados
      const [, y, , h] = caja(k), a = 0.4 * (1 - peso(k))
      if (a > 0.01 && k !== d.foco) { ctx.fillStyle = `rgb(4 6 13 / ${a})`; ctx.fillRect(0, y - 0.5, this.W, h + 1) }
    }
    for (let k = 0; k <= ultimo; k++) {
      const w = peso(k)
      if (w < 0.01) continue
      const [x, y, ancho, alto] = caja(k), col = k === FONDO && !this.piel.cielo ? '255 160 90' : this.piel.linea
      ctx.save()
      ctx.fillStyle = `rgb(${col} / ${0.06 * w * (0.6 + 0.4 * pulso)})`; ctx.fillRect(x, y, ancho, alto)
      ctx.strokeStyle = `rgb(${col} / ${w * (d.quieta ? 1 : 0.7 + 0.3 * pulso)})`; ctx.lineWidth = this.piel.cielo ? 1 : 2
      if (!d.quieta && !this.piel.cielo) { ctx.shadowColor = `rgb(${col})`; ctx.shadowBlur = (6 + 8 * pulso) * w }
      ctx.strokeRect(x, y, ancho, alto)
      ctx.restore()
    }
    return !d.quieta
  }

  /** La veta del estrato en su tope: una línea quebrada violeta que respira lento. */
  private veta(ctx: CanvasRenderingContext2D, x0: number, x1: number, y: number, t: number) {
    ctx.save()
    ctx.strokeStyle = `rgb(${this.piel.veta} / ${t ? 0.65 + 0.25 * Math.sin(t / 900) : 0.75})`; ctx.lineWidth = Math.max(1, this.cel * 0.5)
    if (!this.piel.cielo) { ctx.shadowColor = '#9b7bff'; ctx.shadowBlur = 6 }
    ctx.beginPath(); ctx.moveTo(x0, y)
    for (let k = 1; k <= 30; k++) ctx.lineTo(x0 + ((x1 - x0) * k) / 30, y + (hash(k * 3) - 0.5) * this.cel)
    ctx.stroke(); ctx.restore()
  }

  private grabado(ctx: CanvasRenderingContext2D, b: Banda, d: Datos, k: number) {
    if ((b.piso - b.y) * this.cel < 12) return // banda muy baja: el texto no entra (celulares chicos); el costo está en la ficha
    const cx = this.ox + ((b.a + b.b + 1) / 2) * this.cel, cy = this.oy + ((b.y + b.piso) / 2) * this.cel
    ctx.save(); ctx.font = `600 ${Math.max(10, Math.min(13, this.cel * 3))}px 'Space Grotesk', system-ui, sans-serif`
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    const txt = d.derecha[k]
    ctx.fillStyle = 'rgb(0 0 0 / 0.8)'; ctx.fillText(txt, cx, cy - 1)
    ctx.fillStyle = 'rgb(234 246 255 / 0.1)'; ctx.fillText(txt, cx, cy + 1)
    ctx.fillStyle = 'rgb(159 190 215 / 0.5)'; ctx.fillText(txt, cx, cy)
    ctx.restore()
  }

  private grieta(ctx: CanvasRenderingContext2D, b: Banda, t: number) {
    ctx.fillStyle = `rgb(${this.piel.linea} / ${t ? 0.35 + 0.2 * Math.sin(t / 700) : 0.45})`
    const c = this.cel
    let x = (b.a + b.b) / 2, y = b.y
    while (y < b.piso) { ctx.fillRect(this.ox + Math.round(x) * c, this.oy + y * c, c, c); x += Math.round((hash(y * 9 + x) - 0.5) * 3); y++ }
  }
}

const MURO = [58, 92, 118, 255], BLANCO = [255, 255, 255]
const HORNO_C = [7, 9, 15, 255], HORNO_BRASA = [26, 14, 12, 255], ASCUA = [255, 120, 40]
/** Una gota de vidrio fundido: ámbar claro con brillos que titilan (fijos con Reducir destellos). */
const gota = (x: number, y: number, t: number, [frio, claro]: [number[], number[]]) => {
  const h = hash(x * 3.7 + y * 17.3), brilla = hash(x * 1.3 + y * 5.1 + Math.floor(t / 180)) > 0.93
  return brilla ? [255, 240, 205, 255] : [...mezcla(frio, claro, h), 255]
}
const ROCAS = [[11, 14, 20, 255], [16, 20, 28, 255], [21, 26, 36, 255], [27, 33, 48, 255]]
