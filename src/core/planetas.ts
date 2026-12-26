// Capa 4: los planetas (docs/capa4/planetas.md), igual que los de Estrella en balance/sim_capa4.py. Reemplazan a las reliquias: cada uno, a
// la de su tipo. Como gravedad.ts, vive en el núcleo: el Relicario y los canales preguntan acá sin importar la Capa 4. Lo que los mueve y
// los hace subir de nivel está en capas/capa4/planetas.ts. Sin el elemento de cada uno, no hay planeta y nada cambia.
import { CFG4, type Planeta } from '../capas/capa4/config'
import { estelarX, tieneElemento } from './elementos'
import type { State } from './state'
import { oscuraResonancia } from './universo'

const R = CFG4.planetas
type ConEstrella = Pick<State, 'estrella'>
/** El elemento que forma cada planeta; la clave es el tipo de reliquia que reemplaza. El Calcio trae el Cometa. */
export const ELEMENTO_PLANETA: Record<Planeta, string> = { cauce: 'Li', cascada: 'Be', mutaciones: 'Mg' }
export const PLANETAS = Object.keys(ELEMENTO_PLANETA) as Planeta[]
export const esPlaneta = (s: ConEstrella, t: string): t is Planeta => t in ELEMENTO_PLANETA && tieneElemento(s, ELEMENTO_PLANETA[t as Planeta])
/** Los que ya hay, en el orden en que se formaron. */
export const planetas = (s: ConEstrella) => PLANETAS.filter((p) => esPlaneta(s, p))
export const hayCometa = (s: ConEstrella) => tieneElemento(s, 'Ca')

/** Kepler: con el radio en UA y una masa solar en el centro, en años. */
export const periodoOrbita = (radio: number) => radio ** 1.5
/** La resonancia de dos períodos: 2 (2:1), 1,5 (3:2) o 0. */
export function razonResonante(a: number, b: number) {
  const r = Math.max(a, b) / Math.min(a, b)
  return [2, 1.5].find((x) => Math.abs(r / x - 1) < R.tolerancia) ?? 0
}
export const hayResonancias = (s: ConEstrella) => tieneElemento(s, 'Mg')
/** Los pares de planetas en resonancia, con su razón. */
export function resonancias(s: ConEstrella): [Planeta, Planeta, number][] {
  if (!hayResonancias(s)) return []
  const ps = planetas(s), o = s.estrella.orbitas
  return ps.flatMap((p, i) => ps.slice(i + 1).map((q): [Planeta, Planeta, number] => [p, q, razonResonante(periodoOrbita(o[p].radio), periodoOrbita(o[q].radio))])).filter(([, , x]) => x)
}
/** Lo que suma cada resonancia a la velocidad de nivel de sus dos planetas (el doble con Titanio), más lo que las refuerza la Materia oscura. */
export const resonanciaX = (s: ConEstrella) => R.resonancia_x * (tieneElemento(s, 'Ti') ? R.titanio_x : 1) * oscuraResonancia(s)

/** El nivel del planeta: lo que ya giró, permanente. */
export const nivelPlaneta = (s: ConEstrella, p: Planeta) => Math.floor(R.nivel_k * (s.estrella.orbitas[p].xp / 3600) ** R.nivel_exp)
/** El nivel de reliquia que vale: hasta el próximo Colapso, nunca menos que lo mejor que hubo engarzado de su tipo en la vuelta. */
export const nivelReliquia = (s: ConEstrella, p: Planeta) => Math.max(Math.floor(nivelPlaneta(s, p) * R.nivel_reliquia), s.estrella.hereda[p])

const VUELTA = R.cometa.cada_min * 60
/** Segundos que dura el paso del Cometa (más, con Cola del cometa: Deshielo estelar). */
export const duraCometa = (s: ConEstrella) => R.cometa.dura_min * 60 * estelarX(s, 'deshielo', 1)
/** El Cometa está pasando cerca de la estrella: su golpe corre ahora. */
export const cometaCerca = (s: ConEstrella) => hayCometa(s) && s.estrella.cometa < duraCometa(s)
/** Segundos hasta que el Cometa cambie: hasta que se aleje si está cerca, hasta que vuelva si no. */
export const faltaCometa = (s: ConEstrella) => (s.estrella.cometa < duraCometa(s) ? duraCometa(s) : VUELTA) - s.estrella.cometa

/** Lo que los planetas suman en un canal, por fuente. */
export function canalPlanetas(s: ConEstrella, c: string) {
  const f = { planetas: 0, resonancias: 0, cometa: cometaCerca(s) ? R.cometa.canales[c] ?? 0 : 0 }, v = R.canales[c]
  if (v) {
    // Planeta regente (Engarces II estelar): los niveles del elegido cuentan más
    const niveles = planetas(s).reduce((n, p) => n + nivelPlaneta(s, p) * (p === s.estrella.regente ? estelarX(s, 'engarces2', 1) : 1), 0)
    f.planetas = Math.log10(1 + v * niveles * (1 + CFG4.nebulosa.mejoras.acrecion.x * s.estrella.nebulosa.acrecion))
    f.resonancias = ((R.resonancia_canales[c] ?? 0) * resonancias(s).length * resonanciaX(s)) / R.resonancia_x
  }
  return f
}
