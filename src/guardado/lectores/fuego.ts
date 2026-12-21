// Lector de la Capa 4 (Fuego): valida y completa la parte `fuego` del guardado. Las partidas de antes no la tienen: el modelo la pone en cero.
import { CFG3, NODOS_FUEGO, DEFECTOS, MEJORAS_HORNO, COMPRAS_ESQUIRLAS, PIEZAS, SECTORES, ESPEJABLES, esBifurcacion, estadoInicial, tVieja, brasasEsquirlaFuego, CARGAS, type State } from '../../core'
import { deDec, ent, pos } from './comun'
import type { Plano } from '../guardado'

const T0 = CFG3.temperatura.inicial

/** `e`: el estado crudo ya completado con el modelo; `crudo`: el guardado tal como llegó (para saber qué campos traía). */
export function leerFuego(crudo: any, e: Plano['estado']): State['fuego'] {
  const M = estadoInicial().fuego
  const f = e.fuego
  const fuego: State['fuego'] = { brasas: ent(f.brasas), brasasTotales: ent(f.brasasTotales), fundiciones: ent(f.fundiciones), nodos: [...new Set(f.nodos.filter((id) => NODOS_FUEGO.includes(id)))],
        repartos: M.repartos.map((m: number[], k: number) => m.map((x, i) => Math.min(1, pos(f.repartos[k]?.[i] ?? x)))), reparto: ent(f.reparto, M.repartos.length - 1), // fase 3: completar() los pone
        vidrio: deDec(f.vidrio), horno: Object.fromEntries(MEJORAS_HORNO.map((k) => [k, ent(f.horno[k])])) as State['fuego']['horno'], vuelta: pos(f.vuelta), // fases 4–5: completar() los pone en 0
        cargas: DEFECTOS.map((_, i) => ent(f.cargas[i] ?? 0, CARGAS)), // fase 8
        compras: Object.fromEntries(COMPRAS_ESQUIRLAS.map((k) => [k, ent(f.compras[k])])) as State['fuego']['compras'], compresiones: ent(f.compresiones), ultimoInfinitoLog10: pos(f.ultimoInfinitoLog10), // fase 9 y el hito de Cristales/s: completar() los pone en 0
        anterior: pos(f.anterior), compro: f.compro, soloEscarcha: f.soloEscarcha, hechos: [...new Set(f.hechos.filter((k) => typeof k === 'string'))], // logros de fuego
        tAct: Math.max(T0, f.tAct), tMax: Math.max(T0, f.tAct, f.tMax), temple: pos(f.temple), // pulido: completar() pone 300 K y Temple 0
        // el Temple (fase 5): completar() pone Calentar, pico y valle en 300 K, sin ciclos ni Refrigerante. Enfriar pide la Escarcha eterna.
        enfriando: f.enfriando && f.nodos.includes('frio'), pico: Math.max(T0, f.pico), valle: Math.max(T0, f.valle), // el próximo tick los acomoda
        alto: f.alto, ciclos: ent(f.ciclos), refrigerante: ent(f.refrigerante),
        // la Óptica (pulido fase 6): completar() pone los niveles en 0, la Lupa en Pila y el Espejo sin nodo
        optica: Object.fromEntries(PIEZAS.map((k) => [k, ent(f.optica[k])])) as State['fuego']['optica'],
        lupa: (SECTORES as readonly string[]).includes(f.lupa) ? f.lupa : 'pila', espejo: ESPEJABLES.includes(f.espejo) && f.nodos.includes(f.espejo) ? f.espejo : '',
        // las bifurcaciones (pulido fase 7): completar() pone todo del lado de fuego. Capilaridad, Sedimento II y Eco II de fuego
        // siguen comprados con su efecto nuevo (Corriente térmica, Colada, Eco del temple): ninguna Brasa se pierde ni se devuelve.
        hielo: [...new Set(f.hielo.filter((id) => esBifurcacion(id) && f.nodos.includes(id)))], fracEnf: Math.min(1, pos(f.fracEnf)) }
  // Pulido (calor_temple.md): la Temperatura de antes pasa a ser la máxima (nadie pierde nada); la actual arranca en 300 K.
  // Limpieza: la Esquirla de fuego salió; sus niveles cuentan para esa Temperatura vieja y sus Brasas se devuelven.
  const esqFuego = ent(crudo.estado?.fuego?.compras?.esquirla_fuego ?? 0)
  if (crudo.estado?.fuego?.tMax === undefined) fuego.tMax = Math.max(fuego.tMax, tVieja({ ...estadoInicial(), fuego }, esqFuego))
  fuego.brasas += brasasEsquirlaFuego(esqFuego)
  return fuego
}
