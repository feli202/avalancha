// Lector de la Capa 4 (Vacío). Las partidas de antes no traen `estrella`: completar() pone la del modelo, apagada y en cero.
import { CFG4, ELEMENTOS, TIPOS_ESTRELLA, canal, estadoInicial, tReq, type State } from '../../core'
import { ent, pos } from './comun'

const nivelesDe = <K extends string>(x: Record<K, number>, modelo: Record<K, number>) => Object.fromEntries(Object.keys(modelo).map((k) => [k, ent(x[k as K])])) as Record<K, number>
const tipoDe = (t: State['estrella']['tipo']) => (TIPOS_ESTRELLA.includes(t) ? t : 'supergigante')

/** Sin entrar a la Capa 4 no hay nada ganado; la Masa solar para gastar nunca pasa de la total. `cruda`: la estrella como vino en el
 * guardado, sin completar; `tMax`, la Temperatura máxima del Fuego. */
export function leerEstrella(x: State['estrella'], cruda: Partial<State['estrella']> | undefined, tMax: number): State['estrella'] {
  const cero = estadoInicial().estrella
  if (!x.encendida) return cero
  const masaTotal = ent(x.masaTotal), colapsos = ent(x.colapsos)
  const e: State['estrella'] = {
    encendida: true, colapsos, masa: ent(x.masa, masaTotal), masaTotal, elementos: ent(x.elementos, ELEMENTOS.length), fusion: Math.min(1, pos(x.fusion)),
    tRecord: Math.max(pos(x.tRecord), colapsos ? tReq(colapsos) : 0), // las partidas de antes del Núcleo no lo guardaban: al menos lo que pidió su último Colapso
    tVuelta: pos(x.tVuelta), neb: pos(x.neb), nebulosa: nivelesDe(x.nebulosa, cero.nebulosa), telescopio: nivelesDe(x.telescopio, cero.telescopio),
    estelar: [...new Set(x.estelar)].filter((id) => id in CFG4.estelar.nodos), tipo: tipoDe(x.tipo), tipoProximo: tipoDe(x.tipoProximo), brasasAntes: pos(x.brasasAntes),
  }
  // Las de antes de la Nebulosa sacaban la máxima de la vuelta de la del Fuego por la Gravedad: que no pierdan un Colapso ya listo.
  return cruda?.tVuelta === undefined ? { ...e, tVuelta: tMax * 10 ** canal({ estrella: e }, 'T') } : e
}
