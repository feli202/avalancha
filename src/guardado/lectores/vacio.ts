// Lector de la Capa 4 (Vacío). Las partidas de antes no traen `estrella`: completar() pone la del modelo, apagada y en cero.
import { ELEMENTOS, estadoInicial, tReq, type State } from '../../core'
import { ent, pos } from './comun'

/** Sin entrar a la Capa 4 no hay nada ganado; la Masa solar para gastar nunca pasa de la total. */
export function leerEstrella(x: State['estrella']): State['estrella'] {
  if (!x.encendida) return estadoInicial().estrella
  const masaTotal = ent(x.masaTotal), colapsos = ent(x.colapsos)
  return {
    encendida: true, colapsos, masa: ent(x.masa, masaTotal), masaTotal, elementos: ent(x.elementos, ELEMENTOS.length), fusion: Math.min(1, pos(x.fusion)),
    tRecord: Math.max(pos(x.tRecord), colapsos ? tReq(colapsos) : 0), // las partidas de antes del Núcleo no lo guardaban: al menos lo que pidió su último Colapso
  }
}
