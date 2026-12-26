// Capa 4 (beta): la Antiarena (docs/capa4/endgame.md), igual que implosionar, rebobinar y bot_anti de balance/sim_capa4.py. Los antigranos los
// dejan las gigantes (criticalidad.ts) y vuelven algunos de cada implosión, siempre menos de los que cuesta: ninguna cadena se paga sola.
import { ritmoGigantes } from '../../core/criticalidad'
import { tieneElemento } from '../../core/elementos'
import { brasasEco, ecoRebobinar, ecoMemoria } from '../../core/gravedad'
import type { State } from '../../core/state'
import { autoActivo } from '../capa1/compress'
import { CFG4, type MejoraEspacio } from './config'

const A = CFG4.antiarena
export const MEJORAS_ANTIARENA: MejoraEspacio[] = ['rebobinar', 'antiarena']
export const hayAntiarena = (s: Pick<State, 'estrella'>) => tieneElemento(s, 'Sc')

/** Con el centro vacío no hay nada que implosionar. */
export const puedeImplosionar = (s: State) => hayAntiarena(s) && s.estrella.antiarena.centro === 0 && s.estrella.antiarena.antigranos >= A.implosion
/** El derrumbe al revés: vacía el centro, trae la próxima gigante y, afuera, el Pozo empieza un pulso (adentro del Vacío está en pausa). */
export function implosionar(s: State): State {
  if (!puedeImplosionar(s)) return s
  const e = s.estrella
  return { ...s, estrella: { ...e, antiarena: { ...e.antiarena, antigranos: e.antiarena.antigranos - A.implosion + A.devuelve, centro: A.centro_s, implosiones: e.antiarena.implosiones + 1 },
    criticalidad: { ...e.criticalidad, falta: Math.min(e.criticalidad.falta, A.llega_s * ritmoGigantes(s)) },
    espacio: e.vacio.adentro ? e.espacio : { ...e.espacio, reloj: 0 } } }
}

/** Las Brasas que suma Rebobinar en esta vuelta, además de las de Memoria cósmica. */
export const brasasRebobinar = (s: State) => brasasEco(s, ecoMemoria(s) + ecoRebobinar(s)) - brasasEco(s, ecoMemoria(s))
/** Una vez por vuelta, y con una vuelta anterior de la que traer algo. */
export const puedeRebobinar = (s: State) => {
  const e = s.estrella
  return hayAntiarena(s) && !e.vacio.adentro && !e.antiarena.rebobinada && e.brasasAntes >= 1 && e.antiarena.antigranos >= A.rebobinar
}
/** Antes de la primera Fundición las suma ella (brasasMemoria); después, llegan en el acto. */
export function rebobinar(s: State): State {
  if (!puedeRebobinar(s)) return s
  const e = s.estrella, b = s.fuego.fundiciones ? brasasRebobinar(s) : 0
  return { ...s, fuego: { ...s.fuego, brasas: s.fuego.brasas + b, brasasTotales: s.fuego.brasasTotales + b },
    estrella: { ...e, antiarena: { ...e.antiarena, antigranos: e.antiarena.antigranos - A.rebobinar, rebobinada: true } } }
}

/** La Antiarena automática: rebobina apenas puede e implosiona solo con lo que sobra para la próxima rebobinada. */
export function antiarenaSola(s: State): State {
  if (!autoActivo(s, 'antiarena')) return s
  s = rebobinar(s)
  return s.estrella.antiarena.antigranos >= A.implosion + A.rebobinar ? implosionar(s) : s
}
