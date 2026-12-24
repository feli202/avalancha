// Migraciones del guardado: un registro por capa, de a una versión por vez. Los campos nuevos los pone `completar()` (guardado.ts) con el
// modelo; acá solo va lo que NO se puede deducir del modelo (renombres, valores derivados, campos viejos que sobran).
// Una capa nueva agrega sus pasos acá con su `capa` (y sube VERSION en guardado.ts si cambia el formato de toda la partida).
export interface Migracion { capa: 1 | 2 | 3 | 4; desde: number; hasta: number; paso(d: any): void }

export const MIGRACIONES: Migracion[] = [
  { capa: 1, desde: 1, hasta: 2, paso(d) {
    // 2: estadísticas y logros (hito 5b). Los granos de corridas pasadas no se sabían: arranca con los de esta.
    if (typeof d.estado === 'object' && d.estado) { d.estado = { granosTotales: d.estado.granos, mejorCorrida: 0, compresionesSinAmbar: 0, ...d.estado }; d.logros = {} }
  } },
  // 3: Capa 2 (Cristalización). Los campos nuevos los pone completar(); el Infinito de la Capa 1 (Arena) se cobra en deserializar.
  { capa: 2, desde: 2, hasta: 3, paso(d) {
    // Guardados del desarrollo del hito 5b (código a medio recargar): versión 2 sin logros.
    if (d.logros === undefined) d.logros = {}
  } },
  // 4: numeración unificada (Capa 1 Arena, 2 Cristalización, 3 Fuego): las marcas de `vistos` que llevan número de capa.
  { capa: 1, desde: 3, hasta: 4, paso(d) {
    const v = d.vistos
    if (typeof v !== 'object' || v === null) return
    const cambio = (k: string) => k === 'capa3' ? 'capa4' : k === 'capa2' ? 'capa3' : k === 'capa1' ? 'capa2' : k.replace(/^c([12])_/, (_, n) => `c${+n + 1}_`)
    d.vistos = Object.fromEntries(Object.entries(v).map(([k, x]) => [cambio(k), x]))
  } },
]
/** Limpiezas que no cambian la versión: campos de builds retiradas que quedaron en partidas guardadas. */
export const LIMPIEZAS: { capa: 1 | 2 | 3; paso(d: any): void }[] = [
  // galaxy.click: la build de de0ebe8 (publicada y sacada el 2026-11-29) tenía Segundo embudo y Resonancia; quedaban en el estado.
  { capa: 1, paso(d) { if (d?.estado && typeof d.estado === 'object') { delete d.estado.embudo; delete d.estado.resonancia } } },
]

/** Lleva un guardado viejo a la versión actual, de a una versión por vez. */
export function migrar(d: any): any {
  for (const m of MIGRACIONES) if (d?.version === m.desde) { m.paso(d); d.version = m.hasta }
  for (const l of LIMPIEZAS) l.paso(d)
  return d
}
