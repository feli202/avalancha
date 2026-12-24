// Única puerta de entrada a las constantes de la Capa 4: nadie más importa config_capa4.json.
// Se tipa lo que el código ya usa; cada prompt agrega lo suyo.
import crudo from '../../../balance/config_capa4.json'

/** Lo que potencia la Gravedad. `prod` y `cris` se suman a 1 y son exponentes; `bras`, `T` y `vid` son log10 de un multiplicador. */
export const CANALES = ['prod', 'cris', 'bras', 'T', 'vid'] as const
export type Canal = (typeof CANALES)[number]

export interface Config4 {
  colapso: { T1: number; x: number; n_tope: number; x_tras_tope: number; M: number; masa_exp: number; masa_T_exp: number }
  parte_blanda: { desde: number; exp: number }
  /** [al entrar, por cada ×10 de Masa solar total, cuántos ×10 cuentan]. */
  gravedad: Record<Canal, [number, number, number]>
}

export const CFG4 = crudo as unknown as Config4
