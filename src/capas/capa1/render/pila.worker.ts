// Worker de la pila visual: recibe cuántos granos soltar y devuelve qué se derrumbó.
import { LOTE, Pila } from './pila'
import { nuevaPila, type Geometria } from './grillas'
import { abrirFoto, bajarFotos, type FotoPila } from '../../../render/fotos'

/** foto ≥ 0: en vez de soltar, carga esa foto de la pila (scripts/snapshots.mjs). */
export interface Pedido {
  granos: number; reiniciar: boolean; gen: number; foto: number
  /** ms de trabajo de este pedido (I11: menos con la pila llena y "Ahorrar batería"). */
  presupuesto: number
  /** Cambiarla va siempre con `reiniciar` o con una foto. */
  geometria: Geometria
  /** El arreglo de alturas de una respuesta anterior, ya usado: se reusa en vez de crear uno nuevo (I11). */
  devuelto?: Uint8Array
}
export interface Respuesta {
  gen: number
  /** La foto cargada, o -1. Con foto, `celdas` son las de adentro con 0 granos (no se derrumbaron ahora). */
  foto: number
  /** Granos que llegó a soltar (puede ser menos que lo pedido: el resto se vuelve a pedir). */
  hechos: number
  /** Derrumbes de este pedido: el tamaño de la avalancha del cuadro. */
  tamano: number
  /** Índices (y × 513 + x) de las celdas que se derrumbaron. */
  celdas: Int32Array
  /** El color (0 a 3) de cada celda; en la Cruz, los granos (con una avalancha a medias pueden ser más de 3). */
  alturas: Uint8Array
  radio: number
  perdidos: number
  /** false: quedó una avalancha a medias; sigue en el próximo pedido (aunque sea de 0 granos). */
  estable: boolean
  ms: number
  /**
   * Avalanchas de un grano solo (derrumbes de cada una): uno por pedido se suelta aparte y se mide hasta que la pila
   * vuelve a estar estable. Es una muestra de la distribución real (la ley de potencias); el resto va en tandas.
   */
  muestras: number[]
  /** Las fotos no se pudieron cargar (sin red, sin DecompressionStream): no pedir más, soltar granos al ritmo máximo. */
  sinFotos?: boolean
}

const TOPE = 50_000 // derrumbes entre dos miradas al reloj (~1 ms)

let pila = nuevaPila()
let geo: Geometria | undefined
let midiendo = false // el grano de muestra todavía se está derrumbando (puede seguir en el próximo pedido)
let muestra = 0

/** La pila de la foto; devuelve las celdas de adentro con 0 granos. */
function cargar(f: FotoPila): Int32Array {
  pila = nuevaPila(geo)
  pila.radio = f.radio
  pila.h.set(f.h)
  return Int32Array.from(f.dentro.keys()).filter((i) => f.dentro[i] && !f.h[i])
}

let libres: Uint8Array[] = []
/** Una copia de las alturas en un arreglo reusado si hay (sin basura de 263 KB por respuesta). */
function copiaAlturas() {
  const a = libres.pop() ?? new Uint8Array(pila.h.length)
  if (pila instanceof Pila) a.set(pila.h)
  else pila.copiar(a)
  return a
}

onmessage = async (e: MessageEvent<Pedido>) => {
  const { granos, reiniciar, gen, foto, presupuesto, devuelto, geometria } = e.data
  if (devuelto?.length === pila.h.length) libres = [devuelto]
  if (geometria !== geo) { geo = geometria; if (geo !== 'cruz') pila = nuevaPila(geo); bajarFotos(geo).catch((e) => console.warn(e)) }
  if (foto >= 0) {
    const t0 = performance.now()
    // null si falla (I6): sin esto el pedido de foto no contesta nunca y la pila queda congelada.
    const q = await abrirFoto(geometria, foto).catch(() => null)
    if (!q) {
      const r: Respuesta = { gen, foto: -1, hechos: 0, tamano: 0, celdas: new Int32Array(0), alturas: copiaAlturas(), radio: pila.radio, perdidos: pila.perdidos, estable: pila.estable, ms: 0, muestras: [], sinFotos: true }
      postMessage(r, { transfer: [r.alturas.buffer] })
      return
    }
    midiendo = false // M12: la muestra a medias era de la pila de antes
    const celdas = cargar(q)
    const alturas = copiaAlturas()
    const r: Respuesta = { gen, foto, hechos: 0, tamano: 0, celdas, alturas, radio: pila.radio, perdidos: 0, estable: true, ms: performance.now() - t0, muestras: [] }
    postMessage(r, { transfer: [celdas.buffer, alturas.buffer] })
    return
  }
  if (reiniciar) (pila = nuevaPila(geo)), (midiendo = false)
  const t0 = performance.now()
  let hechos = 0, tamano = 0, muestreado = false
  const muestras: number[] = []
  do {
    if (pila.estable) {
      if (midiendo) muestras.push(muestra), (midiendo = false)
      if (hechos >= granos) break
      // El primer grano de cada pedido va solo, para medir su avalancha.
      const n = muestreado ? Math.min(granos - hechos, LOTE) : 1
      if (!muestreado) (midiendo = muestreado = true), (muestra = 0)
      pila.soltar(n)
      hechos += n
    }
    const d = pila.estabilizar(TOPE)
    tamano += d
    if (midiendo) muestra += d
  } while (performance.now() - t0 < presupuesto)
  const celdas = pila.tomarCeldas()
  const alturas = copiaAlturas()
  const r: Respuesta = {
    gen, foto, hechos, tamano, celdas, alturas,
    radio: pila.radio, perdidos: pila.perdidos, estable: pila.estable, ms: performance.now() - t0, muestras,
  }
  postMessage(r, { transfer: [celdas.buffer, alturas.buffer] })
}
