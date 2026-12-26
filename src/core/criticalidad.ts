// Capa 4: cuándo cae cada avalancha gigante y de qué tamaño (docs/capa4/endgame.md), igual que espera, tamano y ritmo_gigantes de
// balance/sim_capa4.py. Vive en el núcleo porque el estado inicial y los canales preguntan acá. Lo que pasa al caer, en capas/capa4/criticalidad.ts.
import { CFG4 } from '../capas/capa4/config'
import { estelarX } from './elementos'
import type { State } from './state'

const K = CFG4.criticalidad
/** Sin azar: la secuencia R2 reparte bien dos números entre 0 y 1 por gigante, así nadie tiene mala suerte y el simulador ve las mismas. */
const r2 = (n: number, paso: number) => (0.5 + (n + 1) * paso) % 1
/** Cuánto se espera la gigante `n` (0 = la primera), en esperas promedio: la de un suceso al azar. */
export const espera = (n: number) => -Math.log(1 - r2(n, 0.7548776662466927))
/** Su tamaño, en veces `desde`: la ley de potencia de la pila, entre 1 y `max`. */
export const tamano = (n: number) => (1 - r2(n, 0.5698402909980532) * (1 - K.max ** -K.exp)) ** (-1 / K.exp)
type ConEstrella = Pick<State, 'estrella'>
/** Gigantes por segundo, en promedio. */
export const ritmoGigantes = (s: ConEstrella) => (1 + s.estrella.espacio.niveles.criticalidad) / K.cada_s
/** Segundos que faltan para la próxima. */
export const faltaGigante = (s: ConEstrella) => s.estrella.criticalidad.falta / ritmoGigantes(s)
/** Lo que multiplican a la Masa solar las que cayeron en esta vuelta y, con Réplicas (Eco II estelar), parte de las de la anterior. */
export const masaGigantes = (s: ConEstrella) => 1 + K.masa * (s.estrella.criticalidad.vuelta + estelarX(s, 'eco2') * s.estrella.criticalidad.anterior)
/** Lo que multiplican a los Radianes de la visita las que cayeron adentro del Vacío (más, con Marea: Defectos II estelar). */
export const radianesGigantes = (s: ConEstrella) => 1 + estelarX(s, 'defectos2', K.rad_x) * K.masa * s.estrella.criticalidad.visita
