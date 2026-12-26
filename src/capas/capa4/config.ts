// Única puerta de entrada a las constantes de la Capa 4: nadie más importa config_capa4.json.
// Se tipa lo que el código ya usa; cada prompt agrega lo suyo.
import crudo from '../../../balance/config_capa4.json'

/** Lo que potencia la Gravedad. `prod` y `cris` se suman a 1 y son exponentes; `bras`, `T` y `vid` son log10 de un multiplicador. */
export const CANALES = ['prod', 'cris', 'bras', 'T', 'vid'] as const
export type Canal = (typeof CANALES)[number]
/** Lo que además mueven la Constelación y la Nebulosa: calor de la pila, velocidad de fusión y Masa solar (log10 de un multiplicador). */
export type Empuje = Canal | 'calor' | 'fus' | 'masa'
export const TIPOS_ESTRELLA = ['enana', 'gigante', 'supergigante'] as const
export type TipoEstrella = (typeof TIPOS_ESTRELLA)[number]
export type MejoraNebulosa = 'condensacion' | 'brillo' | 'acrecion'
export type PiezaTelescopio = 'espejo' | 'placa'
/** El Vacío: lo que se compra adentro (se pierde al salir) y lo que se compra con Radianes (queda). */
export type MejoraAdentro = 'granos' | 'seguido' | 'lugar'
export type MejoraVacio = 'fuerza' | 'redondeo'
/** Lo que se compra con Masa solar: el espacio-tiempo (core/espacio.ts), la Criticalidad, la Antiarena, los Detectores del Telescopio y la constante de Hubble. */
export type MejoraEspacio = 'pozo_dura' | 'pozo_recarga' | 'pozo_fuerza' | 'luz' | 'tiempo' | 'suelta' | 'criticalidad' | 'papel' | 'rebobinar' | 'antiarena' | 'oscura' | 'seguimiento' | 'hubble'
/** Un planeta por tipo de reliquia (core/planetas.ts); el cuarto es el Cometa, que no se acomoda. */
export type Planeta = 'cauce' | 'cascada' | 'mutaciones'
/** `x`: lo propio de cada uno; `_nota` del bloque dice en qué se mide. */
interface NodoEstelar { costo: number; x?: number; fus?: number; max?: number; max_s?: number; llega_s?: number; tipos?: Record<TipoEstrella, Partial<Record<Empuje, number>>>; sistema?: string }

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
  /** Costos en log10 de Vidrio: c0 + paso × nivel. */
  nebulosa: {
    crece: number; enfriar_x: number; polvo: number; espacio_exp: number
    telescopio: Record<PiezaTelescopio, { c0: number; paso: number; x: number }>
    mejoras: { condensacion: { c0: number; paso: number; x: number; sistema?: string }; brillo: { c0: number; paso: number; canales: { T: number }; sistema?: string }; acrecion: { c0: number; paso: number; x: number; sistema?: string } }
  }
  estelar: { por_nodo: number; nodos: Record<string, NodoEstelar> }
  /** Radios en UA; canales en log10. */
  planetas: {
    radio_inicial: number; radio_min: number; radio_max: number; costo_orbita: number; tolerancia: number; resonancia_x: number; resonancia_canales: Record<string, number>; titanio_x: number
    nivel_k: number; nivel_exp: number; nivel_reliquia: number; canales: Record<string, number>; cometa: { cada_min: number; dura_min: number; canales: Record<string, number> }
  }
  /** La fórmula entera está en `_nota` del config. Costos de adentro en log10 de su energía; los de `mejoras`, en Radianes: c0 · x^nivel. */
  vacio: {
    exponente: number; base: number; tau0_s: number; geo_exp: number; ordenes_por_cifra: number; redondez: number[]; rad_M: number; rad_ordenes: number; azufre_x: number; azufre_rad_x: number; expansion: number
    adentro: { granos: { c0: number; paso: number; x: number }; seguido: { c0: number; paso: number; suma: number }; lugar: { c0: number; paso: number; suma: number }; max: number }
    mejoras: Record<MejoraVacio, { c0: number; x: number; suma: number }>
    /** Exponente de los Radianes en cada canal. */
    afuera: Record<string, number>
  }
  /** Las fórmulas, en `_nota` de cada bloque del config. Canales en log10. */
  pozo: { dura_s: number; recarga_s: number; dura_x: number; recarga_x: number; fuerza_paso: number; canales: Record<string, number> }
  luz: { canales: Record<string, number> }
  tiempo: { por_s: number; techo_s: number; s_por_cifra: number }
  criticalidad: { cada_s: number; exp: number; max: number; desde: number; masa: number; rad_x: number; papel: number; aviso_s: number }
  antiarena: { eco: number; eco_max: number; gigante: number; implosion: number; devuelve: number; rebobinar: number; centro_s: number; llega_s: number }
  /** `curva` es solo el dibujo: masas en masas de la estrella, radios en UA. */
  oscura: { pozo: number; resonancia: number; k: number; exp: number; nube_min: number; ancho: number; donde: [number, number]; mira: number; detector_x: number
    curva: { nube: number; halo: number; borde: number; puntos: number; punto_x: number; ruido: number; ruido_x: number } }
  expansion: { t0_s: number; radial_x: number; canales: Record<string, number>; area: number; radio_max: number }
  /** Con Masa solar: c0 · x^nivel, hasta `max`; `con`: el elemento que la abre. */
  mejoras: Record<MejoraEspacio, { con: string; c0: number; x: number; max: number }>
  /** Una por decimal de π: Cruz, Espiral, Hexagonal, Diagonal, Radial; los decimales de más multiplican por `digito_extra_x`. `canales`: exponente del multiplicador. */
  geometrias: { multiplicador: number[]; digito_extra_x: number; canales: Record<string, number> }
  logros: Record<string, Partial<Record<Pide, number | string>>>
  recompensas: Record<string, Record<string, number>>
}

/** Lo que pide un logro de la Capa 4: una sola de estas. */
export type Pide = 'encendida' | 'colapsos' | 'cifras' | 'resonancias' | 'estelar' | 'gigantes' | 'nubes' | 'z' | 'elemento'

export const CFG4 = crudo as unknown as Config4
