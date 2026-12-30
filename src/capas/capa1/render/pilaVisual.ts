// La pila en pantalla (SPEC 6.1–6.3): habla con el worker y dibuja con WebGL2.
// No conoce la economía: recibe G, el Caudal y el brillo de cada altura.
import { LADO } from './pila'
import { FOTOS } from '../../../render/fotos'
import { radioTope, type Geometria } from './grillas'
import type { Pedido, Respuesta } from './pila.worker'
import { BRASA_S, ESTELA_S, Lienzo } from './lienzo'
import type { Toma } from './marcos'
import { COLORES_PILA } from '../../../render/paletas'
import { celdasLlena } from '../../../render/miniPilas'


/** SPEC 6.3: tope de granos por segundo de la simulación visual. */
export const RITMO_MAX = 3000
const ENTERO_DESDE = 3 // px reales por celda desde los que se redondea a un entero
const FUNDIDO_S = 0.2 // fundido al saltar a una foto
const FUNDIDO_POZO_S = 0.8 // el Pozo se hunde y vuelve fundiendo: estirar la pila de a poco hace titilar el dibujo fino (WCAG 2.3.1)
/** Tamaño máximo de una celda, en px CSS (para que el primer grano no ocupe la pantalla). Es también el zoom máximo. */
export const PX_MAX = 28
/** SPEC 6.2: una avalancha es "grande" si supera esta cantidad de veces el promedio. */
const AVALANCHA_GRANDE = 30
const AVALANCHAS_PARA_PROMEDIO = 20 // avalanchas antes de confiar en el promedio
const ALEJAR_S = 0.8 // animación de alejamiento al saltar de escala
const PRESUPUESTO_MS = 12 // trabajo del worker por pedido: deja margen dentro de un cuadro de 16,7 ms
// La pila decorativa (llena y cada grano vale 10^k granos, k ≥ 1): la economía no depende de ella, el worker trabaja menos.
const PRESUPUESTO_DECORATIVA_MS = 4
const PEDIDOS_DECORATIVA = 20 // por segundo (cada respuesta copia y sube la grilla entera)
// Modo ahorro de batería: la simulación al mínimo, pocos pasos por segundo.
const PRESUPUESTO_AHORRO_MS = 3
const PEDIDOS_AHORRO = 5
const DESTELLO_MAX_S = 0.9 // el destello de derrumbe más largo (lienzo.ts: Estela, 3 × 0,3 s)
const AMBIENTE_S = 1 / 15 // sin ahorro, la respiración de la arena (lenta) se redibuja a 15 fps aunque no caiga nada
const APAGANDO_S = 1 / 31 // sin granos nuevos, los destellos que se apagan se redibujan a 30 fps (a ojo, igual que a 60)
// WCAG 2.3.1, nunca más de 3 destellos por segundo (scripts/medir-destellos.mjs): cada celda se funde hacia su color nuevo
// con esta constante de tiempo (lienzo.ts, fundir), más lenta con "Reducir destellos"; el destello de derrumbe, más tenue.
const FUNDIDO_CELDA_S = 0.12
const FUNDIDO_CELDA_CALMA_S = 0.25
const FUERZA_CALMA = 0.5
// Con mucha actividad (más de estas celdas derrumbadas desde la última subida) la grilla se sube como mucho así de seguido:
// el parpadeo de una celda no depende de los fps.
const ACTIVA_CELDAS = 2000
const SUBIDAS_ACTIVA_S = 1 / 15
// Con la velocidad de la luz (Capa 4) los derrumbes salen del centro en ondas. Una sola a la vez y con la cresta fuerte: más seguidas o más suaves,
// la pila brilla pareja y no se ve viajar nada. Ninguna celda destella más de una vez por onda.
const ONDA_CADA_S = 1.6
const FUERZA_ONDA = 3
const FUERZA_ONDA_CALMA = 2

/** Altura de celda de cada color, en el orden de CFG1.colores (Ámbar, Coral, Jade, Violeta): la tienda baja 3, 2, 1, 0 granos. */
export const ALTURA_DE_COLOR = [3, 2, 1, 0]
/** Color CSS de cada altura de celda (SPEC 6.1; las variables cambian con la paleta para daltonismo). */
export const COLOR_CSS = ['var(--violeta)', 'var(--jade)', 'var(--coral)', 'var(--ambar)']

/** SPEC 6.2: brillo 0..1 a partir del log10 del multiplicador del color, saturando suave. */
export const brillo = (log10Mult: number) => log10Mult / (log10Mult + 4)

export interface Medidas {
  fps: number
  /** Cuadro más largo del último segundo, en ms. */
  peorCuadro: number
  /** Granos que el worker soltó en el último segundo. */
  granosSeg: number
  derrumbesSeg: number
  /** ms de trabajo del worker en el último segundo. */
  workerMs: number
  /** ms de hilo principal por cuadro (promedio): repartir granos, subir texturas y dibujar. */
  cuadroMs: number
}

export class PilaVisual {
  /** Derrumbes del último pedido al worker (el tamaño de la avalancha del cuadro). */
  avalancha = 0
  /** SPEC 6.3: k de "1 grano = 10^k granos"; 0 mientras la pila de pantalla es la real. */
  escalaK = 0
  alMedir?: (m: Medidas) => void
  /** SPEC 6.2: avalancha de más de 30× el promedio; recibe cuántas veces el promedio. */
  alAvalancha?: (veces: number) => void
  /** Avalancha de un grano solo (muestra de la distribución real, ver pila.worker.ts), con sus derrumbes. */
  alMuestra?: (derrumbes: number) => void
  /** Cada avalancha terminada, con sus derrumbes (el sismógrafo). */
  alTamano?: (derrumbes: number) => void
  /** Cámara: 1 = encuadre normal; menos de 1, más lejos (la pantalla de título). */
  zoom = 1
  /** Zoom del jugador: px CSS por celda; 0 = encuadre automático (la pila entera, que es también el zoom mínimo). */
  acercar = 0
  /** px CSS por celda del encuadre automático: el zoom mínimo. */
  pxAuto = PX_MAX
  /** Modo ahorro de batería: la simulación a pocos pasos por segundo y sin redibujar la respiración de la arena. */
  ahorro = false
  /** Ahorro y un minuto sin toques: la pila se queda quieta (ni worker ni dibujo; la economía sigue igual). */
  quieta = false
  /** px reales por px CSS del canvas: nunca más de 1 (la pila es pixel art; se agranda con "nearest"); 0,5 con ahorro. */
  set resolucion(k: number) {
    if (k === this.res) return
    this.res = k
    if (this.cajaCss) this.medirCanvas(this.cajaCss.w, this.cajaCss.h)
  }
  private res = 1
  private cajaCss: { w: number; h: number } | null = null
  /** Algo cambió fuera de los granos (colores, fondo, zoom, tamaño): el próximo cuadro dibuja. */
  private redibujar = true
  private dibujadoEn = -Infinity
  private derrumboEn = -Infinity
  private cambioEn = -Infinity
  private dibujadoAhora = -Infinity
  private subidoEn = -Infinity
  private activas = 0
  private tau = FUNDIDO_CELDA_S
  private pxDibujado = 0
  private brillosDibujados = ''
  private pedidoEn = -Infinity
  /** Radio máximo de la pila en px CSS (que no la tapen las columnas de la interfaz). */
  radioMax = Infinity

  private lz: Lienzo
  private worker = new Worker(new URL('./pila.worker.ts', import.meta.url), { type: 'module' })
  private obs: ResizeObserver

  private alturas: Uint8Array | null = new Uint8Array(LADO * LADO)
  private tDerrumbe = new Float32Array(LADO * LADO).fill(-1)
  private sucio = true
  private radio = 0
  private escala = 0
  private px = 0
  /** Radio en px reales del círculo donde la pila se ve nítida (el tamaño de la pila encuadrada). */
  private foco = 0
  private ultimas: Uint8Array = new Uint8Array(LADO * LADO)
  /** El arreglo de la última respuesta, ya copiado en `ultimas`: vuelve al worker con el próximo pedido. */
  private devolver: Uint8Array | null = null
  private destello = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1
  private alejarDesde = -1
  /** Llegó una foto: el próximo cuadro guarda lo que se veía antes de subirla, para fundir. */
  private fundir = false
  private fundidoDesde = -1
  private fundidoDura = FUNDIDO_S
  /** El worker no pudo cargar las fotos: la pila sigue soltando granos, sin saltar. */
  private sinFotos = false

  // --- avalanchas: una avalancha = pedidos seguidos hasta que la pila queda estable ---
  private avTamano = 0
  /** Segundo de la pila en que empezó la avalancha que se está midiendo (la estela de brasas sale de ahí). */
  private avDesde = 0
  private calorX = 0
  private conEstela = true
  private estelaHasta = -Infinity
  private avGranos = 0
  /** Promedio móvil de derrumbes por grano. */
  private avPromedio = 0
  private avCuenta = 0

  // --- granos ---
  private gen = 0
  private reiniciar = false
  private ocupado = false
  private estable = true
  /** Granos que faltan soltar. */
  private pendientes = 0
  private gAntes = 0
  /** min(G, pila llena): hasta dónde tiene que llegar la pila de pantalla. */
  private objetivo = 0
  private soltados = 0
  private geo: Geometria = 'cruz'
  private get fotos() { return FOTOS[this.geo] }
  /** Granos que entran hasta que el primero cae al sumidero. */
  private get capacidad() { return this.fotos.capacidad * this.parte ** 2 }
  /** Granos de la pila llena y redonda (la última foto: capacidad + 12 %, ver scripts/snapshots.mjs). */
  private get llena() { return this.fotos.granos[this.fotos.granos.length - 1] * this.parte ** 2 }

  /** Capa 4, la Expansión: qué parte del radio máximo tiene la grilla ahora (0 = no hay Expansión, entera). La arena que había queda donde estaba. */
  set grilla(x: number) {
    const { borde, parte, capacidad } = this
    this.grillaX = x
    if (this.borde === borde) return
    if (!borde || this.borde < borde) this.vaciar()
    else if (this.soltados >= capacidad) this.soltados *= (this.parte / parte) ** 2 // las celdas nuevas aparecen con su arena (pila.worker.ts)
  }
  private grillaX = 0
  /** A cuántas celdas está el borde (0 = la grilla entera) y qué parte del máximo es. */
  private get borde() { return Math.round(this.grillaX * radioTope(this.geo)) }
  private get parte() { return this.borde ? this.borde / radioTope(this.geo) : 1 }
  /** El corrimiento al rojo: [parte del radio máximo donde empieza, órdenes de 1 + z por cada vez que el área de ahí vuelve a entrar]. */
  set rojo([desde, k]: [number, number]) {
    if (desde === this.rojoX[0] && k === this.rojoX[1]) return
    this.rojoX = [desde, k]
    this.lz.rojo = [desde * radioTope(this.geo), k]
    this.redibujar = true
  }
  private rojoX = [0, 0]

  /** Velocidad del reloj de la pila: 1 normal, menos de 1 cámara lenta (destellos, granos y worker). Modo grabación. */
  ritmo = 1

  // --- tiempo y medidas ---
  private antesMs = performance.now()
  private ahora = 1 // ≥ 1 s: un derrumbe en t = 0 ya no destella (las fotos lo usan)
  private m: Medidas = { fps: 0, peorCuadro: 0, granosSeg: 0, derrumbesSeg: 0, workerMs: 0, cuadroMs: 0 }
  private mDesde = 0

  constructor(private canvas: HTMLCanvasElement) {
    this.worker.onmessage = (e: MessageEvent<Respuesta>) => this.recibir(e.data)
    // Tamaño en píxeles reales del dispositivo: sin esto, con zoom del 125 % la pila sale borrosa.
    this.obs = new ResizeObserver(([e]) => this.medirCanvas(e.contentRect.width, e.contentRect.height))
    this.obs.observe(canvas)

    this.lz = new Lienzo(canvas)
    this.lz.alRestaurar = () => {
      this.alturas = this.ultimas
      this.sucio = true
    }
    this.destellos = !this.destello
  }

  /** Tamaño del canvas: a lo sumo 1 px real por px CSS (nunca devicePixelRatio 2 o 3) por la resolución; el CSS lo agranda
   * con image-rendering: pixelated. */
  private medirCanvas(w: number, h: number) {
    const { canvas } = this
    this.cajaCss = { w, h }
    const k = Math.min(devicePixelRatio || 1, 1) * this.res
    canvas.width = Math.max(1, Math.round(w * k))
    canvas.height = Math.max(1, Math.round(h * k))
    // En el celular el canvas pasa la región de la pila (el fondo sigue arriba y abajo, Pila.svelte): la pila se encuadra y se
    // centra en la región, no en el canvas.
    const caja = canvas.parentElement, kk = canvas.width / (w || 1)
    this.k = kk || 1
    this.altoRegion = caja ? caja.clientHeight * kk : canvas.height
    this.lz.centroY = caja ? (canvas.offsetTop + canvas.offsetHeight / 2 - caja.clientHeight / 2) * kk : 0
    this.redibujar = true
  }

  /** px reales del canvas por px CSS (el "devicePixelRatio" de la pila). Se mide al cambiar de tamaño: leer clientWidth en
   * cada cuadro fuerza un layout. */
  private k = 1
  private get dpr() {
    return this.k
  }

  /** La geometría de la pila (Capa 4, el Vacío): la nueva arranca vacía y salta enseguida a la foto que le toca. */
  set geometria(g: Geometria) {
    if (g === this.geo) return
    this.geo = g
    this.lz.geometria = g
    this.lz.rojo = [this.rojoX[0] * radioTope(g), this.rojoX[1]]
    this.vaciar()
    if (this.conFractal) this.fractal()
  }

  /** Colores de cada altura (paletas.ts). */
  set paleta(p: number[]) {
    this.colores = p
    this.lz.colores = p
    this.redibujar = true
  }

  /** Efecto de avalancha (índice en EFECTOS). */
  set efecto(n: number) {
    this.efectoN = n
    this.lz.efecto = n
    this.redibujar = true
  }

  /** La skin del Defecto en curso (SKIN_DEFECTO de lienzo.ts; 0 ninguno). */
  set defecto(n: number) {
    if (n === this.defectoN) return // el efecto de Pila.svelte corre con cada estado nuevo
    this.defectoN = n
    this.lz.defecto = n
    this.redibujar = true
  }
  private defectoN = -1

  /** Carga 4 combinada: la skin de la pareja (0 ninguna). Carga 5: la pila fundida (0 / 1). */
  set defecto2(n: number) {
    if (n === this.defecto2N) return
    this.defecto2N = n
    this.lz.defecto2 = n
    this.redibujar = true
  }
  private defecto2N = -1
  set fundida(x: number) {
    if (x === this.fundidaX) return
    this.fundidaX = x
    this.lz.fundida = x
    this.redibujar = true
  }
  private fundidaX = -1

  /** Fatiga: hasta dónde llegan las grietas, 0..1. */
  set desgaste(x: number) {
    if (x === this.desgasteX) return
    this.desgasteX = x
    this.lz.desgaste = x
    this.redibujar = true
  }
  private desgasteX = -1

  /** SPEC_CAPA1 §9: la escarcha del borde, 0..1. */
  set escarcha(x: number) {
    if (x === this.escarchaX) return
    this.escarchaX = x
    this.lz.escarcha = x
    this.redibujar = true
  }
  private escarchaX = -1

  /** Capa 3, Enfriar (el Temple): la pila escarchada, 0..1. */
  set frio(x: number) {
    if (x === this.frioX) return
    this.frioX = x
    this.lz.frio = x
    this.redibujar = true
  }
  private frioX = 0

  /** Capa 4, el Pozo gravitatorio: cuánto está hundido el centro, 0..1. */
  set pozo(x: number) {
    if (x === this.pozoX) return
    this.pozoX = x // dibujar() se lo pasa al lienzo después de guardar lo que se veía
    this.fundir = true
    this.fundidoDura = FUNDIDO_POZO_S
  }
  private pozoX = 0

  /** Capa 4, la velocidad de la luz: a cuántas celdas por segundo viaja un derrumbe por la pila; 0 = llega a todos lados a la vez. */
  set luz(x: number) {
    const cambia = !x !== !this.luzX
    this.luzX = x
    if (cambia) this.ponerFuerza()
  }
  private luzX = 0
  /** Segundo en que salió la primera onda de la actividad en curso. */
  private ondaDesde = 0
  /** Anota los derrumbes: cada celda destella cuando le llega la próxima onda que sale del centro. */
  private derrumbar(celdas: ArrayLike<number>) {
    const { ahora, luzX: luz, tDerrumbe } = this
    if (!luz || !this.destello) {
      for (let k = 0; k < celdas.length; k++) tDerrumbe[celdas[k]] = ahora
      this.derrumboEn = ahora
      return
    }
    if (ahora - this.derrumboEn > ONDA_CADA_S) this.ondaDesde = ahora
    const C = LADO >> 1
    let ultimo = Math.max(this.derrumboEn, ahora)
    for (let k = 0; k < celdas.length; k++) {
      const i = celdas[k]
      if (tDerrumbe[i] > ahora - 0.75 * ONDA_CADA_S) continue // ya espera una onda, o la que le llegó todavía brilla
      const llega = this.ondaDesde + Math.hypot((i % LADO) - C, Math.floor(i / LADO) - C) / luz
      const t = llega + Math.max(0, Math.ceil((ahora - llega) / ONDA_CADA_S)) * ONDA_CADA_S
      tDerrumbe[i] = t
      if (t > ultimo) ultimo = t
    }
    this.derrumboEn = ultimo
  }

  /** Capa 4: granos de luz en vez de arena. */
  set cielo(si: boolean) {
    this.lz.cielo = si ? 1 : 0
    this.redibujar = true
  }

  /** Fondo detrás de la pila (FONDOS). El Fractal carga la pila llena la primera vez. */
  set fondo(id: string) {
    this.lz.fondo = id
    this.redibujar = true
    this.conFractal = id === 'fractal'
    if (this.conFractal) this.fractal()
  }
  private conFractal = false
  private fractal() {
    const g = this.geo
    celdasLlena(g).then((c) => { if (g === this.geo) { this.lz.fondoPila(c); this.redibujar = true } }, () => {}) // sin las fotos (sin red): Noche
  }

  /** SPEC 6.8 "Reducir movimiento": apaga destellos de derrumbe, mica y el alejamiento de cámara. */
  set destellos(reducir: boolean) {
    this.destello = reducir ? 0 : 1
    this.lz.destello = this.destello
    this.redibujar = true
  }

  /** Capa 3: la Temperatura actual, 0..1 (0 sin fuego). Las celdas que se derrumban quedan incandescentes. */
  set calor(x: number) {
    if (x === this.calorX) return
    this.calorX = x
    this.lz.calor = x
    this.redibujar = true
  }

  /** "Reducir destellos" de Ajustes: las celdas se funden más lento y el destello de derrumbe es más tenue; sin estela de brasas ni alejamiento de cámara
   * (salta el brillo y el dibujo fino barre la pantalla: hasta 6 destellos por segundo). */
  set calma(si: boolean) {
    this.conEstela = !si
    this.tau = si ? FUNDIDO_CELDA_CALMA_S : FUNDIDO_CELDA_S
    this.ponerFuerza()
    this.redibujar = true
  }
  private ponerFuerza() { this.lz.fuerza = this.conEstela ? (this.luzX ? FUERZA_ONDA : 1) : this.luzX ? FUERZA_ONDA_CALMA : FUERZA_CALMA }

  /** No hay WebGL2: la pila no se puede dibujar (Pila.svelte muestra un aviso). */
  get sinWebGL() {
    return !this.lz.gl
  }

  /** Radio de la pila en pantalla, en px CSS. */
  get radioCss() {
    // Por el tamaño real del canvas y no devicePixelRatio: con zoom o emulación no siempre coinciden.
    // Con zoom, lo que se ve nítido: el anillo de Compresión y los efectos rodean el foco.
    return (Math.min((this.radio + 0.5) * this.escala, this.foco)) / this.k
  }

  /** Color CSS de la altura más frecuente dentro de la pila. */
  colorDominante() {
    const n = [0, 0, 0, 0]
    const a = this.ultimas
    for (let i = 0; i < a.length; i++) if (a[i] || this.tDerrumbe[i] >= 0) n[Math.min(a[i], 3)]++
    return COLOR_CSS[n.indexOf(Math.max(...n))]
  }

  /** Hay una pantalla opaca encima: no se simula ni se dibuja (al destaparla, la pila salta a donde va). */
  set tapada(t: boolean) {
    if (t === this.estaTapada) return
    this.estaTapada = t
    if (!t) this.redibujar = true
  }
  get tapada() {
    return this.estaTapada
  }
  private estaTapada = false
  /** Alto en px reales de la región de la pila (el canvas puede ser más alto). */
  private altoRegion = 0

  /** Radio en px CSS del borde de la pila tal como se dibuja (con zoom, sin recortar al foco): el marco va pegado acá. */
  get bordeCss() {
    // radio es la celda derrumbada más lejana; sus vecinas tienen granos: +1 celda, y +0,5 hasta el borde de la celda.
    const c = (LADO >> 1) * LADO + (LADO >> 1), nada = !this.radio && !(this.tDerrumbe[c] >= 0) // un grano suelto en el centro
    return (((nada ? 0 : this.radio + 1) + 0.5) * this.px) / this.k
  }

  /** Radio en px CSS del círculo fijo de la pila en pantalla (el del desenfoque del zoom): no cambia con el zoom ni al crecer. */
  get focoCss() {
    return this.foco / this.k
  }

  /**
   * Un cuadro: reparte los granos que tocan y dibuja.
   * @param granos G de la economía  @param caudal F, granos por segundo
   * @param brillos brillo 0..1 de cada altura de celda (0 a 3)
   */
  cuadro(ahoraMs: number, granos: number, caudal: number, brillos: number[]) {
    const t0 = performance.now()
    const real = Math.max(0, ahoraMs - this.antesMs) / 1000
    this.antesMs = ahoraMs
    const dt = Math.min(0.1, real) // para las animaciones
    this.medir(ahoraMs, real * 1000)
    this.ahora += real * this.ritmo
    const ahora = this.ahora

    if (granos < this.gAntes) this.vaciar() // Compresión: la pila arranca de cero
    this.gAntes = granos
    // La pila de pantalla sigue a la real hasta llenarse (SPEC 6.3: mientras entra, cada grano). Si queda muy atrás,
    // pedir() salta a la foto más grande que no se pase.
    this.objetivo = Math.min(granos, this.llena)
    const falta = Math.floor(this.objetivo - this.soltados)
    if (falta >= 1 || this.soltados < this.capacidad) this.pendientes = Math.max(falta, 0)
    else {
      // Estado estacionario: sigue cayendo arena al ritmo del Caudal; si el worker no da abasto, no se acumula.
      this.pendientes = Math.min(this.pendientes + Math.min(caudal, RITMO_MAX) * real * this.ritmo, RITMO_MAX)
      const k = Math.max(0, Math.floor(Math.log10(granos / this.capacidad)))
      // Con una foto recién cargada el salto no es de escala sino de la pila entera: ya lo cubre el fundido.
      if (k > this.escalaK && this.destello && this.conEstela && !this.fundir && this.fundidoDesde < 0) this.alejarDesde = ahora
      this.escalaK = k
    }
    this.pedir()
    if (!this.tapada) this.dibujar(dt, brillos, ahoraMs)
    this.m.cuadroMs += performance.now() - t0
  }

  /** Con la pila llena: suelta de golpe n granos más en el centro (hasta RITMO_MAX), una avalancha gigante. */
  echar(n: number) {
    this.pendientes += n
  }

  destruir() {
    this.worker.terminate()
    this.obs.disconnect()
  }

  private vaciar() {
    this.gen++
    this.reiniciar = true
    this.estable = true
    this.pendientes = this.soltados = this.escalaK = this.radio = this.avalancha = 0
    this.avTamano = this.avGranos = this.avPromedio = this.avCuenta = 0
    this.ultimas.fill(0)
    this.alturas = this.ultimas
    this.tDerrumbe.fill(-1)
    this.sucio = true
  }

  private pedir() {
    if (this.ocupado) return
    // Tapada o quieta: el worker no trabaja (vaciar sí, para no quedarse con la pila de antes de comprimir).
    if ((this.tapada || this.quieta) && !this.reiniciar) return
    const foto = this.fotoQueConviene()
    if (foto < 0 && this.pendientes < 1 && this.estable && !this.reiniciar) return
    const llena = this.soltados >= this.capacidad
    const decorativa = llena && this.escalaK > 0
    const [presupuesto, porSeg] = this.ahorro ? [PRESUPUESTO_AHORRO_MS, PEDIDOS_AHORRO] : decorativa ? [PRESUPUESTO_DECORATIVA_MS, PEDIDOS_DECORATIVA] : [PRESUPUESTO_MS, 0]
    const ahora = performance.now()
    if (porSeg && !this.reiniciar && foto < 0 && ahora - this.pedidoEn < 1000 / porSeg / this.ritmo) return
    this.pedidoEn = ahora
    const p: Pedido = {
      granos: Math.floor(this.pendientes), reiniciar: this.reiniciar, gen: this.gen, foto, geometria: this.geo, radio: this.borde,
      presupuesto: presupuesto * this.ritmo,
      ...(this.devolver && { devuelto: this.devolver }),
    }
    this.worker.postMessage(p, this.devolver ? [this.devolver.buffer] : [])
    this.devolver = null
    this.reiniciar = false
    this.ocupado = true
  }

  /** La foto más grande que no pasa el objetivo, si la pila quedó más atrás de lo que alcanza en ~1 s; si no, -1. */
  private fotoQueConviene() {
    if (this.sinFotos || this.fundir || this.fundidoDesde >= 0 || this.objetivo - this.soltados <= RITMO_MAX) return -1
    const { granos } = this.fotos
    if (this.borde && this.objetivo >= this.llena) return this.soltados < this.capacidad ? granos.length - 1 : -1 // la llena, recortada al borde
    let i = granos.length - 1
    while (i >= 0 && granos[i] > this.objetivo) i--
    return i >= 0 && granos[i] > this.soltados ? i : -1
  }

  private recibir(r: Respuesta) {
    this.ocupado = false
    if (r.sinFotos) this.sinFotos = true
    if (r.gen === this.gen && r.foto >= 0) {
      this.soltados = Math.min(this.fotos.granos[r.foto], this.llena)
      this.pendientes = 0
      this.estable = true
      this.radio = r.radio
      this.tDerrumbe.fill(-1)
      for (const i of r.celdas) this.tDerrumbe[i] = 0 // adentro, sin destello
      this.guardarAlturas(r.alturas)
      this.avTamano = this.avGranos = 0
      this.fundir = this.sucio = true
      this.fundidoDura = FUNDIDO_S
      this.escala = 0 // encuadre de golpe: el fundido ya se ve con la escala nueva
    } else if (r.gen === this.gen) {
      this.pendientes -= r.hechos
      this.soltados += r.hechos
      this.estable = r.estable
      this.avalancha = r.tamano
      this.radio = r.radio
      if (r.celdas.length) this.derrumbar(r.celdas)
      if (r.hechos) this.cambioEn = this.ahora
      this.activas += r.celdas.length
      this.guardarAlturas(r.alturas)
      this.contarAvalancha(r)
      for (const m of r.muestras) this.alMuestra?.(m)
      this.sucio = true
      this.m.granosSeg += r.hechos
      this.m.derrumbesSeg += r.tamano
      this.m.workerMs += r.ms
    }
    // Si quedó trabajo, que el worker no espere al próximo cuadro; con la pila llena, no: un pedido por cuadro (I11).
    if (this.soltados < this.capacidad) this.pedir()
  }

  /** Copia las alturas a `ultimas` (la de la foto y el color dominante) y deja el arreglo para devolverlo al worker. */
  private guardarAlturas(a: Uint8Array) {
    this.ultimas.set(a)
    this.alturas = this.ultimas
    this.devolver = a
  }

  // shortcut: el worker suelta los granos en lotes y no separa avalanchas; con flujo continuo (estado estacionario)
  // se comparan derrumbes por grano de cada tanda, así que "Avalancha ×N" sale sobre todo con pocos granos por segundo.
  // Para separarlas de verdad, el worker tendría que medir cada grano.
  private contarAvalancha(r: Respuesta) {
    if (!this.avTamano) this.avDesde = this.ahora
    this.avTamano += r.tamano
    this.avGranos += r.hechos
    if (!r.estable || !this.avGranos) return
    this.alTamano?.(this.avTamano)
    const porGrano = this.avTamano / this.avGranos
    const veces = this.avPromedio ? porGrano / this.avPromedio : 0
    if (this.avCuenta >= AVALANCHAS_PARA_PROMEDIO && veces > AVALANCHA_GRANDE) {
      // Capa 3: las celdas de esta avalancha dejan una estela de brasas (no con Reducir destellos ni sin fuego).
      if (this.calorX > 0 && this.conEstela && this.destello) (this.estelaHasta = Math.max(this.ahora, this.derrumboEn)), (this.lz.estela = [this.avDesde, this.estelaHasta])
      this.alAvalancha?.(Math.round(veces))
    }
    // Promedio móvil: sigue al crecimiento de la pila (las avalanchas promedio crecen con el radio).
    this.avPromedio += (porGrano - this.avPromedio) / Math.min(++this.avCuenta, 200)
    this.avTamano = this.avGranos = 0
  }

  private dibujar(dt: number, brillos: number[], ahoraMs: number) {
    const { lz } = this
    if (!lz.gl) return
    const pxAntes = this.px
    const px = (this.px = this.encuadre(dt)) // px reales por celda
    // A demanda: si nada cambió, no se vuelve a dibujar. Cambia con granos nuevos, la cámara que se mueve, el brillo de los
    // colores, un ajuste o el fundido; un destello que todavía se apaga, a 30 fps; sin ahorro, la respiración, a 15 fps.
    const b = brillos.join()
    const hace = (ahoraMs - this.dibujadoEn) / 1000
    const igual = !this.sucio && !this.fundir && this.fundidoDesde < 0 && !this.redibujar
    if (igual && this.quieta) return // quieta: ni el brillo ni la cámara
    if (igual && px === this.pxDibujado && b === this.brillosDibujados) {
      // Hasta que se apague el último destello y cada celda llegue a su color (6 constantes de tiempo: < 0,3 %).
      const apagando = this.ahora - this.derrumboEn <= (this.calorX > 0 ? BRASA_S : DESTELLO_MAX_S) || this.ahora - this.cambioEn <= 6 * this.tau ||
        this.ahora - this.estelaHasta <= 3 * ESTELA_S // la incandescencia y la estela se apagan despacio
      const espera = apagando ? APAGANDO_S : this.ahorro ? Infinity : AMBIENTE_S
      if (hace < espera) return
    }
    this.redibujar = false
    this.pxDibujado = px
    this.brillosDibujados = b
    this.dibujadoEn = ahoraMs
    // Fundido de cada celda (lienzo.ts): cuánto se acerca a lo nuevo según el tiempo de la pila desde el dibujo anterior.
    let suave = Math.min(1, 1 - Math.exp(-(this.ahora - this.dibujadoAhora) / this.tau))
    this.dibujadoAhora = this.ahora
    if (this.fundir) {
      // Lo que se veía hasta ahora (texturas y escala viejas) queda en u_viejo y se funde con la foto nueva.
      this.fundir = false
      lz.pintar(pxAntes || px, brillos, 0, this.ahora, this.dpr, this.focoDe(pxAntes || px), suave)
      lz.guardarViejo()
      this.fundidoDesde = this.ahora
      suave = 1 // la foto nueva entra de golpe: el fundido de 0,2 s ya la funde con lo de antes
    }
    // Con mucha actividad, la grilla nueva espera a SUBIDAS_ACTIVA_S de la anterior (mientras tanto se sigue fundiendo).
    if (this.sucio && (this.activas < ACTIVA_CELDAS || this.ahora - this.subidoEn >= SUBIDAS_ACTIVA_S || suave === 1)) {
      this.sucio = false
      this.activas = 0
      this.subidoEn = this.ahora
      lz.subir(this.alturas, this.tDerrumbe)
      this.alturas = null
    }
    let f = 0
    if (this.fundidoDesde >= 0) {
      f = 1 - (this.ahora - this.fundidoDesde) / this.fundidoDura
      if (f <= 0) (this.fundidoDesde = -1), (f = 0)
    }
    this.ultimosBrillos = brillos
    lz.pozo = [this.pozoX, this.radio + 1]
    lz.pintar(px, brillos, f, this.ahora, this.dpr, this.focoDe(px), suave)
  }

  /** El foco para el shader, solo si la pila se sale de él: encuadrada entra entera y no hay nada que desenfocar. */
  private focoDe = (px: number) => ((this.radio + 1) * px > this.foco ? this.foco : 0)

  private ultimosBrillos = [0, 0, 0, 0]
  private colores = COLORES_PILA
  private efectoN = 0
  /** Foto del mandala: lo necesario para dibujar la pila de nuevo a otra resolución (marcos.ts). */
  foto(): Toma {
    return {
      geometria: this.geo, alturas: this.ultimas, tDerrumbe: this.tDerrumbe, radio: this.radio, brillos: this.ultimosBrillos, ahora: this.ahora,
      colores: this.colores, efecto: this.efectoN, destello: this.destello, cssPorCelda: this.px / this.dpr,
    }
  }

  /** Acerca la escala a la que corresponde (la pila en el 80 % del lado corto, sin pasar radioMax) y devuelve los px reales por celda. */
  private encuadre(dt: number) {
    const { canvas } = this
    // Encuadre: la pila entera en el 80 % del lado corto, con celdas de un número entero de píxeles (cuadradas y nítidas).
    const diametro = Math.min(0.8 * Math.min(canvas.width, this.altoRegion || canvas.height), 2 * this.radioMax * this.k)
    const entra = diametro / (2 * Math.min(this.radio + 2, LADO / 2) + 1)
    // Celdas de menos de ENTERO_DESDE px: tamaño fraccionario (la pila en el 80 % aunque no entren 2 px por celda).
    const dpr = this.dpr
    const max = Math.round(PX_MAX * dpr)
    const auto = entra >= ENTERO_DESDE ? Math.min(Math.floor(entra), max) : entra
    this.foco = diametro / 2
    this.pxAuto = auto / dpr
    // Zoom: siempre un número entero de px reales por celda (bordes de celda estables), entre el encuadre y el máximo.
    const objetivo = Math.min(Math.max(auto, Math.round(this.acercar * dpr)), max)
    this.escala = this.escala ? this.escala + (objetivo - this.escala) * (1 - Math.exp(-dt * 6)) : objetivo
    if (Math.abs(objetivo - this.escala) < 0.02) this.escala = objetivo
    // Salto de escala (SPEC 6.3): la cámara arranca cerca y se aleja.
    const t = this.alejarDesde < 0 ? 1 : (this.ahora - this.alejarDesde) / ALEJAR_S
    if (t >= 1) this.alejarDesde = -1
    const alejar = 1 + 0.6 * (1 - Math.min(t, 1)) ** 3
    return this.escala * alejar * this.zoom
  }

  private medir(ahoraMs: number, cuadroMs: number) {
    const m = this.m
    m.fps++
    m.peorCuadro = Math.max(m.peorCuadro, cuadroMs)
    if (ahoraMs - this.mDesde < 1000) return
    if (this.mDesde) this.alMedir?.({ ...m, fps: (m.fps * 1000) / (ahoraMs - this.mDesde), cuadroMs: m.cuadroMs / m.fps })
    this.mDesde = ahoraMs
    this.m = { fps: 0, peorCuadro: 0, granosSeg: 0, derrumbesSeg: 0, workerMs: 0, cuadroMs: 0 }
  }
}
