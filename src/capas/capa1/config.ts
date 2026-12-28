// Única puerta de entrada a las constantes de balance: nadie más importa config_capa1.json.
import crudo from '../../../balance/config_capa1.json'

export type MutId = 'caudal' | 'colores' | 'expansion' | 'cascada'
export const MUTACIONES: MutId[] = ['caudal', 'colores', 'expansion', 'cascada']

/** Costo en log10: c0 + g·n (+ s·n²/2 si hay s). */
interface Curva { c0: number; g: number }

export interface Config1 {
  K_derrumbes_por_grano: number
  granos_iniciales: number
  infinito_log10: number
  caudal: Curva & { s: number; granos_base: number; mult_por_nivel: number }
  colores: (Curva & { s: number; id: string; mult_por_nivel: number; desbloqueo_log10: number })[]
  hito_colores: { cada: number; mult: number }
  anillos: { granos_primer_anillo: number; mult_por_anillo: number }
  cascada: Curva & {
    compresiones_para_desbloquear: number; c_por_nivel: number; nivel_max: number
    exp_G: number; exp_penal: number
  }
  compresion: { umbrales_log10: number[]; densidad_por_nivel: number }
  mutaciones: {
    compresiones_para_desbloquear: number; energia_para_desbloquear_log10: number; nivel_max: number
  } & Record<MutId, Curva & { por_nivel: number }>
  /** Compresiones necesarias para cada autocomprador (caudal, id de color, compresion_auto). */
  autocompradores: Record<string, number>
  /** Bloque 10: intervalo base (y mínimo) de los autocompradores, en s. */
  automatizacion: { intervalo_s: number }
  /** SPEC 5: cuándo aparece cada parte de la interfaz (Energía máxima; `minutos`, de juego). */
  revelado: {
    tienda: number; ambar: number; ambar_solo: number; compresion_log10: number
    primer_toque_s: number; uno_cada_s: number; minutos: Record<string, number>
  }
  punado: { granos: number; max_por_segundo: number }
  fuera_de_linea: { paso_s: number; max_pasos: number; tope_horas: number; eficiencia: number }
  /** SPEC 7: umbrales de los logros (sin efecto en el balance). */
  logros: {
    granos_pila: number; avalancha: number; anillo: number; densidad: number; anillo_grande: number
    avalancha_record: number; infinito_rapido_horas: number
    alud: number; anillo_medio: number; compresiones: number; corrida_rapida_min: number; densidad_alta: number
  }
  /** Lo que da cada logro (core/recompensas.ts). `umbrales_desde`: div.umbrales baja los de esta Compresión en adelante. */
  recompensas: Record<string, Record<string, number>>
  umbrales_desde: number
  /** Logros secretos (cosméticos): umbrales, nombre para Steam y recompensa [tipo, id]. Los lee src/ui/secretos.ts. */
  secretos: Record<string, { api: string; recompensa: string[] } & Record<string, unknown>>
  /** Fondos de la pila en orden: id -> logro que lo da (null = de inicio). */
  fondos: Record<string, string | null>
  /** El marco de la pila gira despacio (cosmético). */
  marco: { segundos_por_vuelta: number }
  objetivo_minutos: Record<string, number>
  /** Mejoras de la Arena: por encima de este precio (log10) cada nivel extra multiplica ×10 el siguiente. */
  softcap_desde_log10: number
}

export const CFG1: Config1 = crudo

/** Todo precio del juego es 1eN con N entero: el exponente se redondea al entero más cercano (SPEC §4). */
export const precioLog10 = (x: number) => Math.floor(x + 0.5 + 1e-9)
