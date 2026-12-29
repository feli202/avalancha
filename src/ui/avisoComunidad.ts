// El pop-up de comunidad (PopComunidad.svelte): a la hora y a las dos horas de juego activo, y a las tres el de las donaciones; una vez cada uno y nunca más.
// Va en el guardado (`Partida.comunidad`), así sobrevive a recargar y una partida importada trae su cuenta.

export interface AvisoComunidad {
  /** Segundos de juego activo: pestaña visible y fuera del título. */
  jugado: number
  /** `jugado` en cada vez que salió: cuántas veces y cuándo. */
  vistas: number[]
}

export const CADA_S = 3600
export const VECES = 3

export const avisoVacio = (): AvisoComunidad => ({ jugado: 0, vistas: [] })

/** Una hora después de la última vez (o del comienzo), y solo las primeras VECES. */
export const toca = (a: AvisoComunidad) => a.vistas.length < VECES && a.jugado >= (a.vistas.at(-1) ?? 0) + CADA_S

/** Un segundo más de juego activo. */
export const contar = (a: AvisoComunidad): AvisoComunidad => ({ ...a, jugado: a.jugado + 1 })

/** Salió ahora. */
export const mostrado = (a: AvisoComunidad): AvisoComunidad => ({ ...a, vistas: [...a.vistas, a.jugado] })

/** El último aviso es el de las donaciones. */
export const esApoyo = (a: AvisoComunidad) => a.vistas.length === VECES

const seg = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) && x >= 0 ? x : 0)
/** Al cargar. Un guardado de antes no lo tiene: arranca en cero (sale a la hora de juego desde esta versión). */
export const leerAviso = (x: any): AvisoComunidad => ({
  jugado: seg(x?.jugado),
  vistas: Array.isArray(x?.vistas) ? x.vistas.slice(0, VECES).map(seg) : [],
})
