// En una ráfaga (corridas de menos de unos segundos, todo automático) la Energía pasa casi todo el tiempo en 0 porque se acaba de
// reiniciar: los números de la Arena muestran su pico reciente. Fuera de la ráfaga, el valor de siempre.
import { produccion } from '../core'
import { juego } from './juego.svelte'
import { Pico } from './rafaga'

const energia = new Pico(), porSegundo = new Pico()
export const enPantalla = {
  get energia() { return energia.ver(juego.ver.energia, performance.now(), juego.enRafaga) },
  get porSegundo() { return porSegundo.ver(produccion(juego.ver), performance.now(), juego.enRafaga) },
}
