// SPEC.md sección 4. Cada función es una fórmula de la spec, sin estado propio.
import Decimal from 'break_infinity.js'
import { CFG1, precioLog10, type MutId } from './config'
import { CFG3 } from '../capa3/config'
import { calorProduccionLog10, densidadFuego, desborde, extraSector, metamorfosis, nivelLiberado } from '../capa3/fuego'
import {
  baseAnillo, cascadaCExtra, cascadaX, colorSinEfecto, coloresX, densidadExtra, densidadFija, densidadX, derrumbesTope, fatigaLog10, hitoColor,
  presionX, sinMutaciones,
} from '../capa2/defectos'
import { aporteEscarcha } from '../capa2/escarcha'
import { prismaX } from '../capa3/optica'
import { presion } from '../capa2/estratos'
import { cascadaExtra, densidadRed, ecoLog10, efectoRed, mutacionExtra, nivelRed } from '../capa2/red'
import { cascadaRel, cauceRel, mutacionesRel } from '../capa2/relicario'
import { bono, rebajado } from '../../core/recompensas'
import { ablandar, conGravedad } from '../../core/gravedad'
import type { State } from '../../core/state'

type Exp = (n: number) => number
const curva = (c0: number, g: number, s = 0): Exp => (n) => c0 + g * n + (s * n * n) / 2

/** Exponente normal (sin redondeo ni softcap) del costo de cada mejora de la Arena, nivel n → n+1. */
export const expCaudal: Exp = curva(CFG1.caudal.c0, CFG1.caudal.g, CFG1.caudal.s)
/** `sx`: la recompensa de Macla abarata el término cuadrático (colorSX). */
export const expColor = (i: number, sx = 1): Exp => curva(CFG1.colores[i].c0, CFG1.colores[i].g, CFG1.colores[i].s * sx)
export const expCascada: Exp = curva(CFG1.cascada.c0, CFG1.cascada.g)
export const expMutacion = (id: MutId): Exp => curva(CFG1.mutaciones[id].c0, CFG1.mutaciones[id].g)

/** El precio normal del nivel n pasa de 1e308: la mejora está "más allá del Infinito". */
export const masAllaDelInfinito = (f: Exp, n: number) => f(n) > CFG1.softcap_desde_log10

/** log10 del costo con softcap: exp_normal(n) + max(0, n − n_1e308), redondeado (SPEC §4.11), menos `div` (lo que bajan los logros). */
export function precioArenaLog10(f: Exp, n: number, div = 0) {
  if (!masAllaDelInfinito(f, n)) return rebajado(precioLog10(f(n)), div)
  let lo = 0, hi = n // bisección: primer nivel cuyo exponente normal pasa de 1e308 (f es creciente)
  while (lo < hi) {
    const m = (lo + hi) >> 1
    if (masAllaDelInfinito(f, m)) hi = m
    else lo = m + 1
  }
  return rebajado(precioLog10(f(n) + n - hi), div)
}

// ---------- costos (nivel n → n+1) ----------
export const costoCaudal = (n: number) => Decimal.pow10(precioArenaLog10(expCaudal, n))
export const costoColor = (i: number, n: number, sx = 1) => Decimal.pow10(precioArenaLog10(expColor(i, sx), n))
export const costoCascada = (n: number) => Decimal.pow10(precioArenaLog10(expCascada, n))
export const costoMutacion = (id: MutId, n: number) => Decimal.pow10(precioArenaLog10(expMutacion(id), n))

// ---------- producción ----------
export const INFINITO = Decimal.pow10(CFG1.infinito_log10)
/** La Energía llegó a 1e308: ya se puede hacer Infinito. */
export const enInfinito = (s: State) => s.energia.gte(INFINITO)
/** Romper el Infinito: Ruptura nv1 (SPEC_CAPA1 §6.3). La Energía pasa de 1e308. */
export const infinitoRoto = (s: State) => nivelRed(s, 'ruptura') >= 1
/** Sin Romper, en 1e308 la economía se congela hasta el Infinito (SPEC_CAPA1 §4). */
export const congelada = (s: State) => enInfinito(s) && !infinitoRoto(s)

const N_COMP = CFG1.compresion.umbrales_log10.length
// Capa 3: las compresiones de Lecho infinito (pasadas las 17) suman lecho_densidad; la Temperatura suma (T − 300) / 1000.
export const densidad = (s: State) => densidadFija(s) ? 1 : // Frontera (§8)
  (1 + CFG1.compresion.densidad_por_nivel * Math.min(s.compresiones, N_COMP) + CFG3.liberaciones.lecho_densidad * Math.max(0, s.compresiones - N_COMP) +
  densidadFuego(s) + densidadRed(s) + densidadExtra(s) + bono(s, 'densidad') +
  efectoRed(s, 'compactacion2', 'densidad_por_anillo') * anillos(s.granos)) * densidadX(s) // Compactación II (§6.3); Macla (§8)

/** Nivel máximo de Cascada y de cada Mutación (Cascada+ y Mutación+ de la Red lo suben). */
export const maxCascada = (s: State) => CFG1.cascada.nivel_max + cascadaExtra(s)
export const maxMutacion = (s: State) => CFG1.mutaciones.nivel_max + mutacionExtra(s) + bono(s, 'mutacion_max')
/** Hasta dónde se puede comprar: el máximo, o sin límite con Desborde / Metamorfosis (Capa 3). */
export const limiteCascada = (s: State) => (desborde(s) ? Infinity : maxCascada(s))
export const limiteMutacion = (s: State) => (metamorfosis(s) ? Infinity : maxMutacion(s))
/** El nivel que cuenta para el efecto: con Desborde / Metamorfosis, pasado el máximo corre el softcap de las liberaciones. */
export const cascadaEf = (s: State) => (desborde(s) ? nivelLiberado(s.cascada, maxCascada(s)) : s.cascada)
export const mutEf = (s: State, m: MutId) => (metamorfosis(s) ? nivelLiberado(s.mutaciones[m], maxMutacion(s)) : s.mutaciones[m])

/** Tope de los granos (son `number`): con Sedimentación el Caudal no vuelve a 0 al comprimir y en la 1.2 pasa de nivel 1000
 * (2^1000 granos/s), que desborda a Infinity y deja la Arena en NaN (F y G entran como number en la producción).
 * shortcut: arriba de 1e300 granos los anillos y los derrumbes dejan de crecer (sim_capa2.py va en log10 y no tiene tope);
 * pasar los granos a log10 o Decimal si eso llega a pesar en el balance. */
export const GRANOS_MAX = 1e300

/** F: granos por segundo (con el tope de GRANOS_MAX). */
export const caudal = (s: State) => Math.min(GRANOS_MAX,
  CFG1.caudal.granos_base * CFG1.caudal.mult_por_nivel ** s.caudal *
  CFG1.mutaciones.caudal.por_nivel ** (mutEf(s, 'caudal') * (1 + mutacionesRel(s))) * bono(s, 'caudal_x')) // reliquia Mutaciones (SPEC_CAPA1 §5)

export function anillos(granos: number): number {
  const g0 = CFG1.anillos.granos_primer_anillo
  return granos >= g0 ? Math.floor(Math.log2(granos / g0)) + 1 : 0
}

/** `hito`: el multiplicador de cada hito de color (Vacancia lo sube: hitoColor). */
export const multColor = (i: number, nivel: number, hito = CFG1.hito_colores.mult) =>
  Decimal.pow(CFG1.colores[i].mult_por_nivel, nivel).mul(Decimal.pow(hito, Math.floor(nivel / CFG1.hito_colores.cada)))

export const multAnillos = (s: State) =>
  Decimal.pow(
    baseAnillo(s) + bono(s, 'anillo_mult') + CFG1.mutaciones.expansion.por_nivel * mutEf(s, 'expansion'), // Dislocación sube la base (§8)
    anillos(s.granos) + bono(s, 'anillos'), // el anillo de más del logro cuenta solo acá, no en los que se ven
  )

export const cascadaC = (s: State) =>
  (CFG1.cascada.c_por_nivel * cascadaEf(s) +
    (s.cascada >= 1 ? CFG1.mutaciones.cascada.por_nivel * mutEf(s, 'cascada') + cascadaRel(s) + cascadaCExtra(s) + bono(s, 'cascada_c') : 0)) * cascadaX(s)

export const multCascada = (s: State) =>
  s.granos > 0
    ? Decimal.pow10(Math.max(0, cascadaC(s) * (CFG1.cascada.exp_G * Math.log10(s.granos) - CFG1.cascada.exp_penal)))
    : new Decimal(1)

/** Las fuentes de V, en log10 (la reliquia Cauce, aparte de los colores): logV_parts de sim_capa3.py. */
export function partesV(s: State) {
  const colores = s.colores.reduce((a, n, i) => (colorSinEfecto(s, i) ? a : a + multColor(i, n, hitoColor(s)).log10()), 0) * coloresX(s) * extraSector(s, 'pila') * prismaX(s)
  return {
    colores, cauce: colores * cauceRel(s), anillos: multAnillos(s).log10(), cascada: multCascada(s).log10(),
    mutaciones: sinMutaciones(s) ? 0 : mutEf(s, 'colores') * (1 + mutacionesRel(s)) * Math.log10(CFG1.mutaciones.colores.por_nivel),
    eco: ecoLog10(s), presion: presion(s) * presionX(s), escarcha: aporteEscarcha(s),
  }
}

/** V: valor de cada derrumbe. En la Capa 4, cada fuente con su tope blando. */
export const valor = (s: State) => s.estrella.encendida ? Decimal.pow10(Object.values(partesV(s)).reduce((a, x) => a + ablandar(x), 0)) :
  s.colores
    .reduce((v, nivel, i) => (colorSinEfecto(s, i) ? v : v.mul(multColor(i, nivel, hitoColor(s)))), new Decimal(1))
    .pow((1 + cauceRel(s)) * coloresX(s) * extraSector(s, 'pila') * prismaX(s)) // Prisma (Óptica); reliquia Cauce: + colores_log10 × pct a log V; Impureza: colores a la mitad; sector Pila del Motor
    .mul(multAnillos(s))
    .mul(multCascada(s))
    .mul(Decimal.pow(CFG1.mutaciones.colores.por_nivel, sinMutaciones(s) ? 0 : mutEf(s, 'colores') * (1 + mutacionesRel(s)))) // Macla
    .mul(Decimal.pow10(ecoLog10(s) + presion(s) * presionX(s) + aporteEscarcha(s))) // Eco (§6.3), Presión (§7.2) y Escarcha (§9)

/** Energía que da un grano que cae ahora: (K × G) × V^D. */
export const energiaPorGrano = (s: State) =>
  valor(s).pow(densidad(s))
    .mul(Math.min(CFG1.K_derrumbes_por_grano * s.granos, derrumbesTope(s))).mul(bono(s, 'produccion_x')) // Impureza: tope; logros
    .mul(Decimal.pow10(-fatigaLog10(s))) // SPEC_CAPA1 §10: la Fatiga, fuera de la Densidad

/** Energía/s = F × (K × G) × V^D, × 10^(0,5 × kK actuales) con la Temperatura actual (Capa 3); en la Capa 4, a la Gravedad. */
export const produccion = (s: State) => conGravedad(s, energiaPorGrano(s).mul(caudal(s)).mul(Decimal.pow10(calorProduccionLog10(s))))
