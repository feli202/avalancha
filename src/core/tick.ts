import Decimal from 'break_infinity.js'
import { CFG1, MUTACIONES } from '../capas/capa1/config'
import { CFG2 } from '../capas/capa2/config'
import { crecerEstratos, mejorarEstratosSolo } from '../capas/capa2/estratos'
import { crecerEscarcha, escarchaActiva, escarchaEterna, mejorarEscarchaSola, puedeRomperEscarcha, romperEscarcha } from '../capas/capa2/escarcha'
import { cargas1, colorSinEfecto, enDefecto, metaAlcanzada } from '../capas/capa2/defectos'
import { ganarDefecto, infinito, infinitoAutoListo, sumarCristales } from '../capas/capa2/infinito'
import { elegirSola, fusionarSolas, reliquiasPorTiempo } from '../capas/capa2/relicario'
import { comprarRedSolo } from '../capas/capa2/red'
import { avanzarVuelta, fundicionAutoLista, fundir, fundirVidrio, hornoEncendido, lupaSola, ritmoAuto, temperar, termostato } from '../capas/capa3/fuego'
import { autoActivo, comprimir, puedeComprimir } from '../capas/capa1/compress'
import { ladosSolos } from '../capas/capa3/bifurcaciones'
import { colapsar, colapsoAutoListo } from '../capas/capa4/colapso'
import { avanzarNucleo, elementosSolos } from '../capas/capa4/nucleo'
import { crecerNebulosa, nebulosaSola } from '../capas/capa4/nebulosa'
import { avanzarPlanetas } from '../capas/capa4/planetas'
import { avanzarEspacio } from '../capas/capa4/espacio'
import { avanzarGigantes } from '../capas/capa4/criticalidad'
import { antiarenaSola } from '../capas/capa4/antiarena'
import { avanzarOscura } from '../capas/capa4/oscura'
import { avanzarVacio, enVacio, salirVacio } from '../capas/capa4/vacio'
import { GRANOS_MAX, INFINITO, caudal, congelada, enInfinito, energiaPorGrano, infinitoRoto, produccion } from '../capas/capa1/formulas'
import { MAX_COMPRAS, comprar, comprarMax, comprarN, costo, puedeComprar, type ItemId } from '../capas/capa1/shop'
import { conGravedad } from './gravedad'
import { bono } from './recompensas'
import type { State } from './state'
import { hayExpansion } from './universo'

/** SPEC 4.8 y bloque 10: cada autocomprador encendido compra, cada `intervalo` segundos, su `cantidad` (×1, ×10 o el máximo). */
export function autocomprar(s: State): State {
  const { segundos, intervalo, cantidad } = s.automat
  const toca = (k: string) => autoActivo(s, k) && segundos % Math.max(1, Math.round(intervalo[k] / CFG1.automatizacion.intervalo_s)) === 0
  const compra = (t: State, k: string, id: ItemId) =>
    cantidad[k] === 0 ? comprarMax(t, id) : cantidad[k] === 1 ? comprar(t, id) : comprarN(t, id, cantidad[k])
  if (toca('caudal')) s = compra(s, 'caudal', 'caudal')
  CFG1.colores.forEach((c, i) => {
    if (toca(c.id) && !colorSinEfecto(s, i)) s = compra(s, c.id, `color${i}`) // Vacancia: Violeta a mano sí, solo no
  })
  // Memoria nv2 y nv3 (SPEC_CAPA1 §6.3): Cascada y Mutaciones automáticas, lo más barato primero y dejando un margen
  // de Energía (como sim_capa2.py), para no frenar a los colores.
  const n = (k: string) => cantidad[k] || Infinity
  if (toca('cascada')) s = comprarConMargen(s, ['cascada'], n('cascada'))
  if (toca('mutaciones')) s = comprarConMargen(s, MUTACIONES.map((m): ItemId => `mut_${m}`), n('mutaciones'))
  // Capa 3 (beta, hitos de Fundición): la Red hasta nv4 y después Permeabilidad y Presión, en cada paso (sin intervalo ni cantidad)
  if (autoActivo(s, 'red')) s = comprarRedSolo(s)
  if (autoActivo(s, 'estratos_perm')) s = mejorarEstratosSolo(s, 'perm')
  if (autoActivo(s, 'estratos_pres')) s = mejorarEstratosSolo(s, 'pres')
  return s
}

/** Deshielo automático (fuego): las mejoras de la Escarcha, en cada tick (también con la Arena frenada en 1e308). */
const deshieloSolo = (s: State) => (autoActivo(s, 'escarcha_mejoras') ? mejorarEscarchaSola(s) : s)

const MARGEN = Decimal.pow10(CFG2.autocompradores_umbral_log10)
export function comprarConMargen(s: State, ids: ItemId[], max: number): State {
  for (let i = 0; i < Math.min(max, MAX_COMPRAS); i++) {
    const ok = ids.filter((id) => puedeComprar(s, id) && s.energia.gte(costo(s, id).mul(MARGEN)))
    if (!ok.length) return s
    s = comprar(s, ok.reduce((a, b) => (costo(s, b).lt(costo(s, a)) ? b : a)))
  }
  return s
}

/** Bloque 10: la Compresión automática, al llegar al umbral o `segundos` después. */
function comprimirSola(s: State, dt: number): State {
  if (!autoActivo(s, 'compresion_auto')) return s
  const { modo, segundos } = s.automat.compresion
  if (modo === 'umbral') return comprimir(s)
  const espera = puedeComprimir(s) ? s.automat.espera + dt : 0
  if (espera > 0 && espera >= segundos) return comprimir(s) // comprimir deja la espera en 0
  return espera === s.automat.espera ? s : { ...s, automat: { ...s.automat, espera } }
}

/** Lo que se cierra cuando el jugador se va: irse adentro del Vacío es salir de él, y el tiempo de la ausencia corre afuera. */
export const alIrse = salirVacio

/** Avanza la economía dt segundos (Euler explícito, igual que balance/sim_capa1.py). `autoInfinito = false`: fuera de línea, sin
 * Infinito automático (la Energía espera en el umbral). */
export function tick(s: State, dt: number, autoInfinito = true): State {
  if (enVacio(s)) return avanzarVacio(avanzarGigantes(s, dt), dt) // Capa 4: adentro del Vacío la vuelta entera queda congelada, también sus relojes; las gigantes siguen cayendo
  s = antiarenaSola(avanzarGigantes(avanzarEspacio(nebulosaSola(crecerNebulosa(avanzarPlanetas(elementosSolos(avanzarNucleo(s, dt)), dt), dt)), dt), dt)) // Capa 4: el Núcleo fusiona, los planetas giran, el Pozo late y las gigantes caen siempre, también con la Arena frenada, en un Defecto y fuera de línea
  s = avanzarOscura(s, dt)
  if (s.estrella.vacio.halo > 0) s = { ...s, estrella: { ...s.estrella, vacio: { ...s.estrella.vacio, halo: Math.max(0, s.estrella.vacio.halo - dt) } } }
  if (hayExpansion(s)) s = { ...s, estrella: { ...s.estrella, expansion: s.estrella.expansion + dt } }
  s = cargas1(fusionarSolas(s)) // Fallas: la carga 1 de los Defectos abiertos, para siempre // Engarces II: fusionar solas corre en el bucle, no solo al elegir (también lo que ya estaba)
  // Con Memoria nv4 y el interruptor, el Infinito se hace solo cuando lo diga su modo (bloque 10 y C6). Elige su reliquia
  // con la regla (SPEC_CAPA1 §5). Sin Romper, la economía queda congelada en 1e308 hasta el Infinito.
  // Dentro de un Defecto el Infinito automático no corre: solo termina en la meta (ganar, con la misma regla de reliquia).
  if (autoInfinito && !enDefecto(s) && enInfinito(s) && autoActivo(s, 'infinito') && infinitoAutoListo(s)) return elegirSola(infinito(s))
  // Capa 4: el Colapso automático, con las mismas reglas (lo da el Cromo).
  if (autoInfinito && !enDefecto(s) && autoActivo(s, 'colapso') && colapsoAutoListo(s)) return colapsar(s)
  // Capa 3: la Fundición automática, con las mismas reglas (fuera de línea no funde; dentro de un Defecto, tampoco).
  if (autoInfinito && !enDefecto(s) && autoActivo(s, 'fundicion') && fundicionAutoLista(s)) return fundir(s)
  if (metaAlcanzada(s)) return autoActivo(s, 'infinito') ? elegirSola(ganarDefecto(s)) : ganarDefecto(s)
  if (autoActivo(s, 'termostato')) s = termostato(s) // Calentar / Enfriar solo, con los umbrales del jugador
  if (autoActivo(s, 'lupa')) s = lupaSola(s) // la Lupa se mueve sola según la etapa de la vuelta
  if (autoActivo(s, 'bifurcaciones')) s = ladosSolos(s) // fuego al calentar, hielo al enfriar
  if (congelada(s)) { // el Horno funde, la pila calienta y la Escarcha eterna crece aunque la Arena espere (también fuera de línea)
    const eterna = escarchaEterna(s) && escarchaActiva(s)
    if (!hornoEncendido(s) && !eterna && !s.fuego.fundiciones) return s
    const fuego = s.fuego.fundiciones > 0 ? { ...fundirVidrio(s, dt), ...temperar(s, dt) } : s.fuego
    return deshieloSolo({ ...s, fuego, escarcha: eterna ? crecerEscarcha(s, dt) : s.escarcha })
  }
  const suma = s.energia.add(produccion(s).mul(dt))
  const energia = infinitoRoto(s) ? suma : Decimal.min(INFINITO, suma) // sin Romper, se frena en 1e308
  const granos = Math.min(GRANOS_MAX, caudal(s) * dt)
  let n: State = {
    ...s,
    energia,
    granos: Math.min(GRANOS_MAX, Math.max(bono(s, 'granos_arranque'), s.granos) + granos), // la corrida arranca con los del logro
    granosTotales: Math.min(GRANOS_MAX, s.granosTotales + granos),
    tiempoCorrida: s.tiempoCorrida + dt,
    tiempoTotal: s.tiempoTotal + dt,
    tiempoInfinito: s.tiempoInfinito + dt,
    maxEnergia: Decimal.max(s.maxEnergia, energia),
    estratos: crecerEstratos(s, dt, Math.log10(caudal(s))), // §7.2: por segundo de juego de Arena
    fuego: s.fuego.fundiciones > 0 ? { ...fundirVidrio(s, dt), ...avanzarVuelta(s, dt), ...temperar(s, dt) } : s.fuego, // Capa 3: el Horno, el reloj de la vuelta (Inercia eterna) y el ciclo del Temple
    escarcha: crecerEscarcha(s, dt), // §9: también fuera de línea y dentro de los Defectos (menos Vidrio)
    relojAuto: s.relojAuto + dt,
    enfriamientoPunado: Math.max(0, s.enfriamientoPunado - dt),
  }
  while (
    n.coloresDesbloqueados < CFG1.colores.length &&
    n.maxEnergia.log10() >= CFG1.colores[n.coloresDesbloqueados].desbloqueo_log10
  )
    n.coloresDesbloqueados++
  if (s.fuego.fundiciones > 0) n = reliquiasPorTiempo(n, s.fuego.vuelta, dt) // Relicario de fuego: una de cada tipo cada 5 s
  if (autoInfinito) n = sumarCristales(n, dt) // hito de Temperatura (Capa 3); fuera de línea no, como los Infinitos
  if (autoActivo(n, 'escarcha') && puedeRomperEscarcha(n)) n = romperEscarcha(n) // Deshielo
  n = deshieloSolo(n)
  if (congelada(n)) return n
  const paso = CFG1.automatizacion.intervalo_s / ritmoAuto(n) // Memoria eterna y Piloto automático: más seguido
  if (n.relojAuto >= paso) {
    n.relojAuto %= paso
    n = autocomprar({ ...n, automat: { ...n.automat, segundos: n.automat.segundos + 1 } })
  }
  return comprimirSola(n, dt)
}

/** SPEC 4.10: suelta un puñado de granos; cada uno rinde como un grano del Caudal. */
export function punado(s: State): State {
  if (enVacio(s) || congelada(s) || s.enfriamientoPunado > 0) return s
  const n = CFG1.punado.granos + bono(s, 'punado_granos')
  const suma = s.energia.add(conGravedad(s, energiaPorGrano(s).mul(n)))
  const energia = infinitoRoto(s) ? suma : Decimal.min(INFINITO, suma)
  return {
    ...s,
    energia,
    maxEnergia: Decimal.max(s.maxEnergia, energia),
    granos: s.granos + n,
    granosTotales: s.granosTotales + n,
    enfriamientoPunado: 1 / CFG1.punado.max_por_segundo,
  }
}
