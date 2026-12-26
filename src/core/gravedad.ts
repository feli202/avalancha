// Capa 4: lo que la Gravedad, la Nebulosa y la Constelación potencian en las Capas 1–3 (docs/capa4/colapso.md), igual que Estrella.fuentes() y ablandar() de
// balance/sim_capa4.py. Como recompensas.ts, vive en el núcleo: las fórmulas de abajo preguntan acá sin importar la Capa 4.
// Sin la estrella encendida todo devuelve lo mismo que recibe: las partidas que no entraron a la Capa 4 no cambian.
import Decimal from 'break_infinity.js'
import { densidad } from '../capas/capa1/formulas'
import { enfriandoEf } from '../capas/capa2/defectos'
import { CFG4, type Canal, type Empuje } from '../capas/capa4/config'
import { masaGigantes, ritmoGigantes } from './criticalidad'
import { estelarX, tieneElemento } from './elementos'
import { canalEspacio } from './espacio'
import { canalPlanetas } from './planetas'
import { bono } from './recompensas'
import type { State } from './state'
import { canalExpansion } from './universo'

/** Los ×10 de Masa solar total que cuentan para la Gravedad. */
export const masaLog10 = (masaTotal: number) => Math.log10(1 + masaTotal)
/** Lo que da un canal con esa Masa solar total. */
export const canalCon = (masaTotal: number, c: Canal) => {
  const [a, b, tope] = CFG4.gravedad[c]
  return a + b * Math.min(masaLog10(masaTotal), tope)
}
type ConEstrella = Pick<State, 'estrella'>
const NS = CFG4.estelar.nodos
/** Los niveles estelares que dependen de cómo va la vuelta: qué canal empuja cada uno y cuánto (log10) ahora. Igual que estelares() de
 * balance/sim_capa4.py; los demás están en el sistema que tocan (estelarX). */
const VIVOS: Record<string, (s: State) => [Empuje, number]> = {
  eco: (s) => ['fus', s.estrella.tVuelta < s.estrella.tAntes ? NS.eco.x! : 0], // Eco de luz
  compactacion: (s) => ['T', NS.compactacion.x! * Math.log10(Math.max(1, densidad(s)))], // Materia degenerada
  presion: (s) => (enfriandoEf(s) ? ['fus', NS.presion.fus!] : ['T', NS.presion.x!]), // Equilibrio
  cristalografia: (s) => ['vid', NS.cristalografia.x! * s.estrella.vacio.cifras], // Cristal de π
  capilaridad: (s) => ['fus', Math.log10(1 + NS.capilaridad.x! * gigantes(s))], // Convección
  sedimento2: (s) => ['vid', Math.log10(1 + NS.sedimento2.x! * gigantes(s))], // Polvo de estrellas
  compactacion2: (s) => ['T', Math.log10(NS.compactacion2.x!) * Math.min(NS.compactacion2.max!, s.estrella.antiarena.implosiones)], // Rebote
  abismo: (s) => ['T', s.estrella.vacio.halo > 0 ? Math.log10(NS.abismo.x!) : 0], // Radiación de Hawking
  ruptura2: (s) => ['fus', Math.log10(NS.ruptura2.x!) * s.estrella.elementos], // Nucleosíntesis
}
const gigantes = (s: State) => (tieneElemento(s, 'K') ? ritmoGigantes(s) : 0)
/** Lo que multiplica ahora el nivel estelar de un nodo, si depende de cómo va la vuelta (undefined: es fijo o está en otra pantalla). */
export const estelarAhora = (s: State, id: string) => (id in VIVOS ? 10 ** VIVOS[id](s)[1] : undefined)
/** Lo que da cada fuente en un canal. Los niveles estelares suman un poco de Temperatura cada uno y, algunos, lo suyo: Capas estelares
 * (Estratos), Lluvia de meteoros (Cascada+) y Evolución estelar (Mutación+). La Nebulosa calienta el Núcleo (Brillo estelar). Los
 * planetas, sus resonancias y el Cometa: planetas.ts. El Pozo y la Velocidad de la luz: espacio.ts. Las avalanchas gigantes: criticalidad.ts. La Expansión: universo.ts. El Vacío: la geometría de la pila (y los decimales de π de más) y los Radianes ganados. */
export function fuentesCanal(s: State, c: Empuje) {
  const e = s.estrella
  let estelar = c === 'T' ? CFG4.estelar.por_nodo * e.estelar.length
    : (c === 'fus' ? estelarX(s, 'estratos') : c === 'calor' ? estelarX(s, 'cascada_plus') : 0) + (e.estelar.includes('mutacion_plus') ? NS.mutacion_plus.tipos![e.tipo][c] ?? 0 : 0)
  for (const id of e.estelar) if (id in VIVOS) { const [k, x] = VIVOS[id](s); if (k === c) estelar += x }
  const G = CFG4.geometrias, tope = G.multiplicador.length - 1, n = e.vacio.cifras
  return {
    gravedad: e.encendida && c in CFG4.gravedad ? canalCon(e.masaTotal, c as Canal) : 0,
    nebulosa: c === 'T' ? Math.log10(1 + CFG4.nebulosa.mejoras.brillo.canales.T * Math.sqrt(e.neb) * (1 + e.nebulosa.brillo)) : 0,
    estelar,
    ...canalPlanetas(s, c),
    ...canalEspacio(s, c),
    expansion: canalExpansion(s, c),
    logros: bono(s, `canal.${c}`),
    criticalidad: c === 'masa' ? Math.log10(masaGigantes(s)) : 0,
    geometria: (G.canales[c] ?? 0) * (Math.log10(G.multiplicador[Math.min(n, tope)]) + Math.max(0, n - tope) * Math.log10(G.digito_extra_x)),
    radianes: (CFG4.vacio.afuera[c] ?? 0) * Math.log10(1 + e.vacio.radTotal),
  }
}
export const canal = (s: State, c: Empuje) => Object.values(fuentesCanal(s, c)).reduce((a, b) => a + b, 0)

/** Horizonte de sucesos (Ruptura): los Cristales por segundo son los del último Infinito por esto (0 sin el nodo). */
export const horizonteX = (s: ConEstrella) => estelarX(s, 'ruptura')
/** Las Brasas de la vuelta anterior a la `parte`: una parte de sus ×10. */
export const brasasEco = (s: ConEstrella, parte: number) => (parte && s.estrella.brasasAntes >= 1 ? Math.floor(10 ** (parte * Math.log10(s.estrella.brasasAntes))) : 0)
export const ecoMemoria = (s: ConEstrella) => estelarX(s, 'memoria')
export const ecoRebobinar = (s: ConEstrella) => Math.min(CFG4.antiarena.eco_max, CFG4.antiarena.eco * (1 + s.estrella.espacio.niveles.rebobinar))
/** Memoria cósmica y Rebobinar (Antiarena): las Brasas de más de la primera Fundición de la vuelta. */
export const brasasMemoria = (s: ConEstrella) => brasasEco(s, ecoMemoria(s) + (s.estrella.antiarena.rebobinada ? ecoRebobinar(s) : 0))

/** Energía^(1 + prod): solo por encima de 1 (por debajo, el exponente restaría). */
export const conGravedad = (s: State, e: Decimal) => (s.estrella.encendida && e.gt(1) ? e.pow(1 + canal(s, 'prod')) : e)

/** Tope blando de la Arena: cada fuente de log10 V crece normal hasta `desde` y después con un exponente. */
export const ablandar = (x: number) => {
  const { desde, exp } = CFG4.parte_blanda
  return x <= desde ? x : desde * (x / desde) ** exp
}
