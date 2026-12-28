// Compresiones seguidas (Lecho infinito, la entrada a un Defecto con una partida fuerte): la animación que corre no se reinicia en cada una; se cuentan (×N) y cada
// CICLO_MS arranca otra, ligera, que no implota la pila (la pila y el fondo se siguen viendo aunque comprima en cada cuadro).

import type Decimal from 'break_infinity.js'

/** Más cerca que esto de la anterior, la compresión es "seguida". */
export const SEGUIDA_MS = 3000
/** Una animación (completa o ligera) cada tanto: lo que tardan la estela y el destello. */
export const CICLO_MS = 1500

/** Cuánto sostiene el pico: una corrida dura menos que el muestreo de los números, y con menos se colaban ceros. */
export const PICO_MS = 10_000

/** El mayor valor de los últimos PICO_MS mientras `sostener`; si no, el de ahora. */
export class Pico {
  /** Candidatos, de mayor a menor y del más viejo al más nuevo. */
  private c: { x: Decimal; en: number }[] = []
  ver(x: Decimal, ahora: number, sostener: boolean): Decimal {
    this.c = sostener ? this.c.filter((p) => ahora - p.en <= PICO_MS && p.x.gt(x)) : []
    this.c.push({ x, en: ahora })
    return this.c[0].x
  }
}

export type Vista = 'completa' | 'ligera' | null

export class Rafaga {
  /** Compresiones de la ráfaga actual (el contador ×N); 0 sin ráfaga. */
  n = 0
  private ultima = -Infinity
  private hasta = -Infinity

  /** Llegaron `n` compresiones en `ahora` (ms). Devuelve qué animar; null = sigue la que está corriendo. */
  comprimir(n: number, ahora: number): Vista {
    const seguida = ahora - this.ultima < SEGUIDA_MS
    this.ultima = ahora
    this.n = seguida ? this.n + n : n
    if (ahora < this.hasta) return null
    this.hasta = ahora + CICLO_MS
    return seguida ? 'ligera' : 'completa'
  }

  /** Pasado SEGUIDA_MS sin compresiones, el contador se va. Devuelve si cambió. */
  vencer(ahora: number): boolean {
    if (!this.n || ahora - this.ultima < SEGUIDA_MS) return false
    this.n = 0
    return true
  }

  /** Vuelta de una ausencia: lo de afuera no cuenta. */
  olvidar() {
    this.n = 0
    this.ultima = this.hasta = -Infinity
  }
}
