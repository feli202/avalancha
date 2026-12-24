// Bloque 8: la cara de cada reliquia es la pila del Infinito en que nació, guardada chica. Puro (sin DOM): lo usan
// el bucle del juego (al hacer Infinito) y el generador de miniaturas (miniPilas.ts).
import { celdaEn, distancia, type Geometria } from '../capas/capa1/render/grillas'
import { LADO } from '../capas/capa1/render/pila'

const C = LADO >> 1
/** Lado de la instantánea en celdas; 2 bits por celda = 256 bytes. */
const FOTO_LADO = 32, FR = FOTO_LADO >> 1
/** Radio mínimo (celdas) para que valga la pena: una pila más chica, agrandada, es un disco liso. */
export const RADIO_MIN = 12

/** La instantánea de la pila (alturas de LADO×LADO) en 32×32 celdas de 2 bits, en base64; '' si la pila es casi nada.
 * El radio se mide en las mismas alturas (el de la pila visual puede ser de antes de un Infinito, con la pila ya vacía).
 * Se muestrea el círculo de la pila entera: una grande se lee de a saltos (se ve el dibujo grande). */
export function instantanea(alturas: Uint8Array, geo: Geometria = 'cruz'): string {
  let radio = 0
  for (let i = 0; i < alturas.length; i++) if (alturas[i]) radio = Math.max(radio, distancia(geo, i))
  if (radio < RADIO_MIN) return ''
  const k = (2 * radio + 3) / FOTO_LADO
  const b = new Uint8Array((FOTO_LADO * FOTO_LADO) / 4)
  for (let y = 0; y < FOTO_LADO; y++)
    for (let x = 0; x < FOTO_LADO; x++) {
      const i = y * FOTO_LADO + x
      b[i >> 2] |= (alturas[celdaEn(geo, Math.floor((x - FR + 0.5) * k), Math.floor((y - FR + 0.5) * k))] & 3) << ((i & 3) * 2)
    }
  return btoa(String.fromCharCode(...b))
}
/** La instantánea como pila de LADO×LADO (32×32 celdas en el centro, recortadas en círculo) para el Lienzo. */
export function desdeFoto(foto: string) {
  const b = Uint8Array.from(atob(foto), (c) => c.charCodeAt(0))
  const alturas = new Uint8Array(LADO * LADO), dentro = new Uint8Array(LADO * LADO)
  for (let y = 0; y < FOTO_LADO; y++)
    for (let x = 0; x < FOTO_LADO; x++) {
      if ((x - FR + 0.5) ** 2 + (y - FR + 0.5) ** 2 > FR * FR) continue
      const i = y * FOTO_LADO + x, j = (C - FR + y) * LADO + C - FR + x
      dentro[j] = 1
      alturas[j] = (b[i >> 2] >> ((i & 3) * 2)) & 3
    }
  return { geometria: 'cruz' as const, alturas, dentro, radio: FR }
}

