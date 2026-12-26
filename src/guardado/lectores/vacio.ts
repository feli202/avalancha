// Lector de la Capa 4 (Vacío). Las partidas de antes no traen `estrella`: completar() pone la del modelo, apagada y en cero.
import { CFG4, ELEMENTOS, PLANETAS, RECOMPENSAS, bono, TIPOS_ESTRELLA, canal, espera, estadoInicial, salirVacio, tReq, techoTiempo, type MejoraEspacio, type State } from '../../core'
import { ent, pos } from './comun'

/** El papel del Sismógrafo más largo que se puede tener (con el logro). */
const PAPEL_MAX = CFG4.criticalidad.papel + bono({ logros: Object.keys(RECOMPENSAS) }, 'papel')

/** Gigantes y nubes: de ahí en más la secuencia sin azar pierde los decimales, la espera da 0 y el tick no termina nunca. */
const CUENTA_MAX = 1e9

const nivelesDe = <K extends string>(x: Record<K, number>, modelo: Record<K, number>) => Object.fromEntries(Object.keys(modelo).map((k) => [k, ent(x[k as K])])) as Record<K, number>
const tipoDe = (t: State['estrella']['tipo']) => (TIPOS_ESTRELLA.includes(t) ? t : 'supergigante')

function leerVacio(v: State['estrella']['vacio']): State['estrella']['vacio'] {
  const cero = estadoInicial().estrella.vacio, radTotal = pos(v.radTotal)
  return { adentro: v.adentro === true, segundos: pos(v.segundos), halo: Math.min(CFG4.estelar.nodos.abismo.max_s!, pos(v.halo)), reloj: pos(v.reloj), total: pos(v.total), pico: Math.min(CFG4.vacio.ordenes_por_cifra, pos(v.pico)), gastado: pos(v.gastado), niveles: nivelesDe(v.niveles, cero.niveles),
    rad: Math.min(radTotal, pos(v.rad)), radTotal, record: pos(v.record), cifras: ent(v.cifras), mejoras: nivelesDe(v.mejoras, cero.mejoras) }
}

/** Sin entrar a la Capa 4 no hay nada ganado; la Masa solar para gastar nunca pasa de la total. `cruda`: la estrella como vino en el
 * guardado, sin completar; `tMax`, la Temperatura máxima del Fuego. */
export function leerEstrella(x: State['estrella'], cruda: Partial<State['estrella']> | undefined, tMax: number): State['estrella'] {
  const cero = estadoInicial().estrella
  if (!x.encendida) return cero
  const masaTotal = ent(x.masaTotal), colapsos = ent(x.colapsos), n = ent(x.criticalidad.n, CUENTA_MAX)
  const { radio_min, radio_max } = CFG4.planetas
  const e: State['estrella'] = {
    encendida: true, colapsos, masa: ent(x.masa, masaTotal), masaTotal, elementos: ent(x.elementos, ELEMENTOS.length), fusion: Math.min(1, pos(x.fusion)),
    tRecord: Math.max(pos(x.tRecord), colapsos ? tReq(colapsos) : 0), // las partidas de antes del Núcleo no lo guardaban: al menos lo que pidió su último Colapso
    tVuelta: pos(x.tVuelta), tAntes: Math.max(pos(x.tAntes), colapsos ? tReq(colapsos) : 0), neb: pos(x.neb), nebulosa: nivelesDe(x.nebulosa, cero.nebulosa), telescopio: nivelesDe(x.telescopio, cero.telescopio),
    estelar: [...new Set(x.estelar)].filter((id) => id in CFG4.estelar.nodos), tipo: tipoDe(x.tipo), tipoProximo: tipoDe(x.tipoProximo), brasasAntes: pos(x.brasasAntes),
    orbitas: { ...cero.orbitas }, hereda: { ...cero.hereda }, cometa: pos(x.cometa) % (CFG4.planetas.cometa.cada_min * 60), gemelo: PLANETAS.includes(x.gemelo) ? x.gemelo : 'cauce', regente: PLANETAS.includes(x.regente) ? x.regente : 'cauce',
    espacio: { reloj: pos(x.espacio.reloj), guardado: 0, niveles: { ...cero.espacio.niveles } }, vacio: leerVacio(x.vacio),
    criticalidad: { falta: Math.min(espera(n), pos(x.criticalidad.falta)), n, papel: ent(x.criticalidad.papel, PAPEL_MAX), vuelta: pos(x.criticalidad.vuelta), visita: pos(x.criticalidad.visita), anterior: pos(x.criticalidad.anterior) },
    antiarena: { antigranos: ent(x.antiarena.antigranos), centro: Math.min(CFG4.antiarena.centro_s, pos(x.antiarena.centro)), rebobinada: x.antiarena.rebobinada === true, implosiones: ent(x.antiarena.implosiones) },
    oscura: { junta: pos(x.oscura.junta), n: ent(x.oscura.n, CUENTA_MAX), queda: Math.min(1, pos(x.oscura.queda)) || 1, mira: Math.min(radio_max, Math.max(radio_min, pos(x.oscura.mira))), leida: x.oscura.leida === true },
    expansion: pos(x.expansion),
  }
  for (const k of Object.keys(cero.espacio.niveles) as MejoraEspacio[]) e.espacio.niveles[k] = ent(x.espacio.niveles[k], CFG4.mejoras[k].max)
  e.espacio.guardado = Math.min(techoTiempo({ estrella: e }), pos(x.espacio.guardado))
  for (const p of PLANETAS) {
    e.orbitas[p] = { xp: pos(x.orbitas[p].xp), radio: Math.min(radio_max, Math.max(radio_min, pos(x.orbitas[p].radio))), quieta: pos(x.orbitas[p].quieta) }
    e.hereda[p] = ent(x.hereda[p])
  }
  // Guardada adentro del Vacío: vuelve afuera, con lo que esa visita ya había ganado.
  Object.assign(e, salirVacio({ ...estadoInicial(), estrella: e }).estrella)
  // Las de antes de la Nebulosa sacaban la máxima de la vuelta de la del Fuego por la Gravedad: que no pierdan un Colapso ya listo.
  return cruda?.tVuelta === undefined ? { ...e, tVuelta: tMax * 10 ** canal({ ...estadoInicial(), estrella: e }, 'T') } : e
}
