// La ficha del ícono de un sector cerrado en el Motor (beta): qué hace falta para abrirlo y cuánto llevás.
import { requisitoSector, type Sector, type State } from '../core'
import { txt } from '../strings'
import { formato } from './formato'

/** `p`: cuánto de esa fila ya está (0…1), para la barrita. Null si el sector ya está abierto. */
export function fichaSector(s: State, k: Sector, t: typeof txt = txt) {
  const r = requisitoSector(s, k)
  if (!r) return null
  const m = t.fuego.motor, nodo = t.cristal.red.nodos[r.id][0].replaceAll('­', '')
  return {
    titulo: m.sectores[k],
    que: m.seAbreCon(t.fuego.nombres[r.id], nodo),
    filas: [
      { texto: m.progresoNivel(nodo, r.nivel, r.nivelMax), p: r.nivel / r.nivelMax },
      { texto: m.progresoBrasas(formato(r.brasas), formato(r.precio)), p: Math.min(1, r.brasas / r.precio) },
    ],
  }
}
