// Capa 4: la Materia oscura y la Expansión (docs/capa4/endgame.md), igual que lugar_oscuro, acierto, materia, espacio_nuevo y estira de
// balance/sim_capa4.py. Como espacio.ts, vive en el núcleo: los planetas, el Pozo y los canales preguntan acá sin importar la Capa 4. Lo que
// mueve a la Materia oscura y la curva que se dibuja, en capas/capa4/oscura.ts. Sin Vanadio ni Manganeso todo da lo de siempre.
import { CFG4 } from '../capas/capa4/config'
import { tieneElemento } from './elementos'
import type { State } from './state'

const O = CFG4.oscura, X = CFG4.expansion
type ConEstrella = Pick<State, 'estrella'>

// ---------- Materia oscura ----------
export const hayOscura = (s: ConEstrella) => tieneElemento(s, 'V')
/** A qué radio (UA) está la nube `n`. Sin azar, con la razón áurea: cada una queda lejos de la anterior. */
export const lugarOscuro = (n: number) => O.donde[0] + (O.donde[1] - O.donde[0]) * ((0.5 + (n + 1) * 0.6180339887498949) % 1)
/** Qué parte de lo que podría junta el Telescopio apuntado a `mira`. No se muestra. */
export const aciertoOscuro = (n: number, mira: number) => Math.exp(-(((mira - lugarOscuro(n)) / O.ancho) ** 2))
/** Cuánta hay en el halo, en niveles. NUNCA se muestra como número: se deduce de la curva, del Pozo y de las resonancias. */
export const materiaOscura = (s: ConEstrella) => (hayOscura(s) ? O.k * s.estrella.oscura.junta ** O.exp : 0)
/** Lo que multiplica a la fuerza del Pozo y a las resonancias. */
export const oscuraPozo = (s: ConEstrella) => 1 + O.pozo * materiaOscura(s)
export const oscuraResonancia = (s: ConEstrella) => 1 + O.resonancia * materiaOscura(s)

// ---------- Expansión ----------
export const hayExpansion = (s: ConEstrella) => tieneElemento(s, 'Mn')
/** El corrimiento al rojo del borde: crece parejo con los segundos de la vuelta. */
export const corrimiento = (s: ConEstrella) => (hayExpansion(s) ? s.estrella.expansion / X.t0_s : 0)
export const hubble = (s: ConEstrella) => 1 + s.estrella.espacio.niveles.hubble
/** La geometría Radial (la última) aprovecha mejor las celdas nuevas. */
export const radialX = (s: ConEstrella) => (s.estrella.vacio.cifras >= CFG4.geometrias.multiplicador.length - 1 ? X.radial_x : 1)
/** Lo que rinden todas las celdas nuevas juntas. Aparecen siempre al mismo ritmo, pero la que está a z rinde 1 / (1 + z): la suma es un logaritmo. */
export const espacioNuevo = (s: ConEstrella) => hubble(s) * Math.log10(1 + corrimiento(s)) * radialX(s)
/** Por cuánto crecieron en esta vuelta el radio de la grilla y el de las órbitas. */
export const estira = (s: ConEstrella) => Math.min(X.radio_max, Math.sqrt(1 + X.area * espacioNuevo(s)))
/** Lo que la Expansión suma en un canal. */
export const canalExpansion = (s: ConEstrella, c: string) => (X.canales[c] ?? 0) * espacioNuevo(s)
/** Lo que agranda a la pila del Vacío: el exponente de su energía. */
export const expansionVacio = (s: ConEstrella) => (hayExpansion(s) ? 1 + CFG4.vacio.expansion * hubble(s) : 1)
/** El corrimiento al rojo de las celdas que aparecieron cuando el radio era `r` veces el del principio (1 a `estira`): espacioNuevo al revés. */
export const corrimientoEn = (s: ConEstrella, r: number) => (hayExpansion(s) ? 10 ** (Math.max(0, r * r - 1) * rojoPorArea(s)) - 1 : 0)
/** Órdenes de magnitud de 1 + z por cada vez que la grilla suma el área con la que empezó. */
export const rojoPorArea = (s: ConEstrella) => 1 / (X.area * hubble(s) * radialX(s))
