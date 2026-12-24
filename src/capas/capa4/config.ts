// Única puerta de entrada a las constantes de la Capa 4: nadie más importa config_capa4.json.
// Se tipa lo que el código ya usa; cada prompt agrega lo suyo.
import crudo from '../../../balance/config_capa4.json'

/** Lo que potencia la Gravedad. `prod` y `cris` se suman a 1 y son exponentes; `bras`, `T` y `vid` son log10 de un multiplicador. */
export const CANALES = ['prod', 'cris', 'bras', 'T', 'vid'] as const
export type Canal = (typeof CANALES)[number]

/** Lo que da un elemento (config: `elementos`). `sistema`: el efecto es de un sistema que el juego todavía no hace ("próximamente"). */
export interface Efecto {
  sistema?: string; red?: Record<string, number>; red_todos?: number; fuego?: string[]; estratos_llenos?: boolean; defectos_hechos?: boolean
  hitos?: 'todos' | string[]; temple_x?: number; conserva?: string[]; auto?: string[]
}

export interface Config4 {
  colapso: { T1: number; x: number; n_tope: number; x_tras_tope: number; M: number; masa_exp: number; masa_T_exp: number; auto_x: number }
  parte_blanda: { desde: number; exp: number }
  /** [al entrar, por cada ×10 de Masa solar total, cuántos ×10 cuentan]. */
  gravedad: Record<Canal, [number, number, number]>
  /** Listas de H a Fe. `min`: minutos de fusión a velocidad ×1. */
  nucleo: { T_min: number[]; min: number[]; T_exp: number; T_x_max: number; costo: number[] }
  /** Por símbolo, de H a Fe (y `_nota`). */
  elementos: Record<string, Efecto>
}

export const CFG4 = crudo as unknown as Config4
