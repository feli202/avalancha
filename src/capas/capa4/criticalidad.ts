// Capa 4 (beta): la Criticalidad (docs/capa4/endgame.md), igual que avanzar_gigantes de balance/sim_capa4.py: las avalanchas gigantes que caen
// en la vuelta (Masa solar) o adentro del Vacío (Radianes, el doble), el papel del Sismógrafo y los antigranos que dejan.
import { espera, ritmoGigantes, tamano } from '../../core/criticalidad'
import { tieneElemento } from '../../core/elementos'
import { bono } from '../../core/recompensas'
import type { State } from '../../core/state'
import { autoActivo } from '../capa1/compress'
import { CFG4, type MejoraEspacio } from './config'

export const MEJORAS_CRITICALIDAD: MejoraEspacio[] = ['criticalidad', 'papel']
export const hayCriticalidad = (s: Pick<State, 'estrella'>) => tieneElemento(s, 'K')
/** Cuántas gigantes entran en un papel. */
export const papelTope = (s: State) => CFG4.criticalidad.papel + bono(s, 'papel')
/** Con el papel lleno, las que siguen pasan sin contar. */
export const papelLleno = (s: State) => s.estrella.criticalidad.papel >= papelTope(s)
export const cambiarPapel = (s: State): State =>
  s.estrella.criticalidad.papel ? { ...s, estrella: { ...s.estrella, criticalidad: { ...s.estrella.criticalidad, papel: 0 } } } : s

/** dt segundos, adentro y afuera del Vacío (tick.ts): el reloj de las gigantes y el del centro vacío de la Antiarena son los mismos. */
export function avanzarGigantes(s: State, dt: number): State {
  if (!hayCriticalidad(s)) return s
  const e = s.estrella, c = { ...e.criticalidad }, a = { ...e.antiarena }, solo = autoActivo(s, 'papel'), tope = papelTope(s), sc = tieneElemento(s, 'Sc')
  a.centro = Math.max(0, a.centro - dt)
  for (c.falta -= dt * ritmoGigantes(s); c.falta <= 0; c.falta += espera(c.n)) {
    const x = tamano(c.n++)
    if (solo) c.papel = 0
    if (c.papel >= tope) continue
    c.papel++
    c[e.vacio.adentro ? 'visita' : 'vuelta'] += x
    if (sc) a.antigranos += CFG4.antiarena.gigante
  }
  return { ...s, estrella: { ...e, criticalidad: c, antiarena: a } }
}
