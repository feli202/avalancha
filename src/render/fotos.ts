// Las fotos de la pila estable (scripts/snapshots.mjs): 7 tamaños por geometría, la última es la pila llena. Cada archivo se baja recién cuando se usa.
import { LADO } from '../capas/capa1/render/pila'
import { nivelDe, type Geometria } from '../capas/capa1/render/grillas'
import cruz from '../assets/pilas.json'
import espiral from '../assets/pilas_espiral.json'
import hexagonal from '../assets/pilas_hexagonal.json'
import diagonal from '../assets/pilas_diagonal.json'
import radial from '../assets/pilas_radial.json'
import urlCruz from '../assets/pilas.bin?url'
import urlEspiral from '../assets/pilas_espiral.bin?url'
import urlHexagonal from '../assets/pilas_hexagonal.bin?url'
import urlDiagonal from '../assets/pilas_diagonal.bin?url'
import urlRadial from '../assets/pilas_radial.bin?url'

/** `capacidad`: granos que entran hasta que el primero cae al sumidero; `granos` y `radio`, los de cada foto. */
export const FOTOS: Record<Geometria, { capacidad: number; granos: number[]; radio: number[] }> = { cruz, espiral, hexagonal, diagonal, radial }
const URLS: Record<Geometria, string> = { cruz: urlCruz, espiral: urlEspiral, hexagonal: urlHexagonal, diagonal: urlDiagonal, radial: urlRadial }

/**
 * Los bytes de pilas.bin (gzip) ya descomprimidos. Se mira la firma en vez de descomprimir siempre: itch.io sirve
 * los archivos gzip con `Content-Encoding: gzip`, el navegador los entrega abiertos y descomprimir de nuevo falla.
 */
export async function leerFotos(url: string): Promise<Uint8Array> {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`pilas.bin: ${r.status}`)
  const b = new Uint8Array(await r.arrayBuffer())
  if (b[0] !== 0x1f || b[1] !== 0x8b) return b // las fotos empiezan con una altura (0–4), nunca con 1f 8b
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
}

const bajadas: Partial<Record<Geometria, Promise<Uint8Array>>> = {}
/** Baja las fotos de una geometría (una vez; sin red, se reintenta la próxima). */
export const bajarFotos = (geo: Geometria) => (bajadas[geo] ??= leerFotos(URLS[geo]).catch((e) => { delete bajadas[geo]; throw e }))

/** Por celda de la grilla: los granos, el color (0 a 3) y si es de adentro de la pila (0 / 1). */
export interface FotoPila { h: Uint8Array; niveles: Uint8Array; dentro: Uint8Array; radio: number }
/** La foto n (−1, la pila llena), abierta. */
export async function abrirFoto(geo: Geometria, n: number): Promise<FotoPila> {
  if (n < 0) n += FOTOS[geo].granos.length
  const q = await bajarFotos(geo), TAM = LADO * LADO, C = LADO >> 1, Q = cruz.lado
  const h = new Uint8Array(TAM), niveles = new Uint8Array(TAM), dentro = new Uint8Array(TAM)
  if (geo !== 'cruz') for (let i = 0; i < TAM; i++) { const v = q[n * TAM + i]; h[i] = v & 15; niveles[i] = (v >> 4) & 3; dentro[i] = v >> 6 }
  // La Cruz: un cuadrante, espejado (es simétrica); 4 = adentro con 0 granos, 0 = afuera.
  else for (let y = -C; y <= C; y++) for (let x = -C; x <= C; x++) {
    const v = q[n * Q * Q + Math.abs(y) * Q + Math.abs(x)], i = (C + y) * LADO + C + x
    h[i] = v & 3; niveles[i] = nivelDe(v & 3, 4); dentro[i] = v ? 1 : 0
  }
  return { h, niveles, dentro, radio: FOTOS[geo].radio[n] }
}
