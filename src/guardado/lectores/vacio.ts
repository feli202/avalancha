// Lector de la Capa 4 (Vacío). Las partidas de antes no traen `estrella`: completar() pone la del modelo, apagada y en cero.
import { estadoInicial, type State } from '../../core'
import { ent } from './comun'

/** Sin entrar a la Capa 4 no hay nada ganado; la Masa solar para gastar nunca pasa de la total. */
export function leerEstrella(x: State['estrella']): State['estrella'] {
  if (!x.encendida) return estadoInicial().estrella
  const masaTotal = ent(x.masaTotal)
  return { encendida: true, colapsos: ent(x.colapsos), masa: ent(x.masa, masaTotal), masaTotal }
}
