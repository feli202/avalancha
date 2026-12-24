// Capa 4: el espacio-tiempo (docs/capa4/espacio_tiempo.md), igual que pozo_pulso, techo, suelta y fuentes() de balance/sim_capa4.py. Como
// planetas.ts, vive en el núcleo: los canales de la estrella (gravedad.ts) preguntan acá sin importar la Capa 4. Lo que lo mueve, lo que se
// compra y la suelta están en capas/capa4/espacio.ts. Sin Flúor, Fósforo ni Cloro todo da cero.
import { CFG4, type MejoraEspacio } from '../capas/capa4/config'
import { tieneElemento } from './elementos'
import type { State } from './state'
import { oscuraPozo } from './universo'

const P = CFG4.pozo
type ConEstrella = Pick<State, 'estrella'>
export const hayPozo = (s: ConEstrella) => tieneElemento(s, 'F')
export const hayLuz = (s: ConEstrella) => tieneElemento(s, 'P')
export const hayTiempo = (s: ConEstrella) => tieneElemento(s, 'Cl')
export const nivelEspacio = (s: ConEstrella, k: MejoraEspacio) => s.estrella.espacio.niveles[k]

/** Segundos que dura un pulso del Pozo y los que tarda en recargarse. Cuando la duración alcanza a la recarga, queda activo siempre (recarga 0). */
export function pulsoPozo(s: ConEstrella) {
  const dura = P.dura_s * P.dura_x ** nivelEspacio(s, 'pozo_dura'), recarga = P.recarga_s * P.recarga_x ** nivelEspacio(s, 'pozo_recarga')
  return { dura, recarga: dura >= recarga ? 0 : recarga }
}
export const pozoSiempre = (s: ConEstrella) => pulsoPozo(s).recarga === 0
/** En qué va el ciclo: activo o recargando, y cuántos segundos quedan de eso. */
export function estadoPozo(s: ConEstrella) {
  const { dura, recarga } = pulsoPozo(s), t = s.estrella.espacio.reloj % (dura + recarga), activo = t < dura
  return { activo, falta: activo ? dura - t : dura + recarga - t, dura, recarga }
}
export const pozoActivo = (s: ConEstrella) => hayPozo(s) && estadoPozo(s).activo
/** Los segundos de `dt` que caen dentro de un pulso, contando desde ahora: da lo mismo de a pasos chicos que de uno. */
export function segundosActivos(s: ConEstrella, dt: number) {
  const { dura, recarga } = pulsoPozo(s), ciclo = dura + recarga, r = s.estrella.espacio.reloj % ciclo
  const hasta = (t: number) => Math.floor(t / ciclo) * dura + Math.min(t % ciclo, dura)
  return recarga ? hasta(r + dt) - hasta(r) : dt
}
/** Lo que multiplican la mejora de fuerza y la Materia oscura a lo que da el Pozo. */
export const fuerzaPozo = (s: ConEstrella) => (1 + P.fuerza_paso * nivelEspacio(s, 'pozo_fuerza')) * oscuraPozo(s)
/** Lo que el Pozo y la Velocidad de la luz suman en un canal. */
export const canalEspacio = (s: ConEstrella, c: string) => ({
  pozo: pozoActivo(s) ? (P.canales[c] ?? 0) * fuerzaPozo(s) : 0,
  luz: hayLuz(s) ? (CFG4.luz.canales[c] ?? 0) * (1 + nivelEspacio(s, 'luz')) : 0,
})

/** Segundos que se pueden guardar. */
export const techoTiempo = (s: ConEstrella) => CFG4.tiempo.techo_s * (1 + nivelEspacio(s, 'tiempo'))
/** log10 de lo que multiplica a la Energía de la visita soltar `seg` segundos: a lo sumo, un decimal de π. */
export const picoDe = (seg: number) => Math.min(1, seg / CFG4.tiempo.s_por_cifra) * CFG4.vacio.ordenes_por_cifra
