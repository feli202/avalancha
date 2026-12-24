// Capa 3 (beta), fase 3: la Fundición, las Brasas, la Temperatura y el quinto nivel (de fuego) de los nodos de la Red.
// docs/capa3/fundicion.md, temperatura_motor.md y red_fuego.md; las fórmulas son las de sim_capa3.py (brasas_al_fundir, Fuego.T).
// La marca de beta vive en la partida, no acá: sin beta `fuego` queda en cero (guardado.ts) y nada de esto cambia el juego.
import Decimal from 'break_infinity.js'
import { CFG1, precioLog10 } from '../capa1/config'
import { CFG2 } from '../capa2/config'
import { CFG3 } from './config'
import { DEFECTOS, cargasCompletas, cicloCargas, enfriandoEf, reglaCalor } from '../capa2/defectos'
import { NIVEL_MAX_RED, compresionesConservadas, efectoRed, nivelRed } from '../capa2/red'
import { lleno } from '../capa2/estratos'
import { cascadaC } from '../capa1/formulas'
import { arranqueHitos, cristalesHito } from './hitos'
import { fuerzaFuego, lupaX, ponerLupa, tEfectiva } from './optica'
import { densidadHelada, glaciarX } from './bifurcaciones'
import { bono, rebajado } from '../../core/recompensas'
import { conElementos, templeElementos } from '../../core/elementos'
import { brasasMemoria, canal } from '../../core/gravedad'
import { reiniciar } from '../../core/reinicios'
import { type CompraEsquirla, type MejoraHorno, type State } from '../../core/state'

const FU = CFG3.fundicion
const HO = CFG3.horno
const TP = CFG3.temperatura
const ESQ = CFG3.esquirlas_fuego
const RF = CFG3.red_fuego
/** Los 25 nodos con nivel de fuego, en el orden de config (desde la fase 9 funcionan todos). */
export const NODOS_FUEGO = Object.keys(RF)

export const tieneFuego = (s: State, id: string) => s.fuego.nodos.includes(id)
/** Brasas de un nodo de fuego; con `s`, lo que cuesta en esa partida (los logros dividen algunos). */
export const precioFuego = (id: string, s?: State) => Math.ceil(CFG3.red_fuego[id].precio / (s ? bono(s, `entre.${id}`) : 1))

// --- Las tres temperaturas (pulido/calor_temple.md 1–2; Fuego.Teq, calor_pila y tick de sim_capa3.py) ---
const PU = CFG3.pulido
const sinCompras = (s: State) => RF.compactacion2.K_por_compresion * s.fuego.compresiones * Math.max(1, fuerzaFuego(s, 'compactacion2')) + HO.mejoras.calor_latente.K * s.fuego.horno.calor_latente
/** Temperatura de equilibrio en K, el techo de la actual: 300 + 700 × Brasas totales^0,12 + Compresión térmica + Calor latente + cargas 5 + logros. */
export const tEquilibrio = (s: State) => TP.inicial + TP.por_brasa * s.fuego.brasasTotales ** TP.exp_brasas + sinCompras(s) + cicloCargas(s, 'teq_K') + bono(s, 'teq_K')
/** La Temperatura de antes del pulido (con `esq` niveles de Esquirla de fuego): al cargar una partida vieja pasa a ser la máxima. */
export const tVieja = (s: State, esq = 0) =>
  TP.inicial + TP.vieja.por_brasa * s.fuego.brasasTotales ** TP.vieja.exp_brasas * TP.vieja.esquirla.x ** esq + sinCompras(s)
/** Brasas gastadas en `L` niveles de Esquirla de fuego, que salió (limpieza.md): al cargar se devuelven. */
export function brasasEsquirlaFuego(L: number) {
  let b = 0
  for (let i = 0; i < Math.min(L, 2000); i++) b += Math.round(TP.vieja.esquirla.costo0 * TP.vieja.esquirla.costo_x ** i)
  return b
}
/** Temperatura máxima: el pico de la actual, nunca baja. */
export const tMaxima = (s: State) => s.fuego.tMax
/** Ignición (escalado_ignicion.md): 5.778 K de Temperatura máxima, el fin de la Capa 3. */
export const ignicion = (s: State) => s.fuego.tMax >= TP.ignicion
/** El calor actual en miles de K: (T − 300) / 1000 con la T que rinde (la actual; enfriando, con la Lente de hielo): lo que
 * reparte el Motor y lo que leen Magma y los demás "por kK". */
export const milesK = (s: State) => (tEfectiva(s) - TP.inicial) / 1000
/** Lo que la Temperatura máxima suma a la Densidad: (T máx − 300) × 0,001; Densidad ígnea (Compactación de fuego) ×1,5
 * (con el Espejo, 1 + 0,5 × (1 + fuerza)). */
export const densidadFuego = (s: State) =>
  (s.fuego.tMax - TP.inicial) * TP.densidad_por_K * (1 + (CFG3.red_fuego.compactacion.densidad_x - 1) * fuerzaFuego(s, 'compactacion')) + densidadHelada(s)
/** Calor/s de la pila = k × L², L = log10 del tamaño medio de avalancha (derrumbes por grano × (1 + c de la Cascada)). */
export const calorPila = (s: State) => {
  if (reglaCalor(s) === 'sin_calor_pila') return 0 // carga 5 fundida
  const L = Math.max(0, Math.log10(CFG1.K_derrumbes_por_grano * s.granos)) * (1 + Math.max(0, cascadaC(s)))
  return PU.calor.k * L * L * cicloCargas(s, 'calor_x') * bono(s, 'calor_x') * 10 ** canal(s, 'calor')
}
/** dt segundos calentando: la actual se acerca a la de equilibrio a Calor/s × Tiro × (T_eq − T) / (T_eq − 300) y la máxima la sigue. */
export function calentar(s: State, dt: number): Pick<State['fuego'], 'tAct' | 'tMax'> {
  const teq = tEquilibrio(s), { tAct, tMax } = s.fuego
  const t = teq > tAct ? teq - (teq - tAct) * Math.exp((-calorPila(s) * tiroX(s) / (teq - TP.inicial)) * dt) : tAct
  return { tAct: t, tMax: Math.max(tMax, t) }
}
/** Una avalancha gigante de la pila: un golpe de calor de golpe_s segundos al instante (enfriando, el calor va a la Escarcha). */
export const golpeCalor = (s: State): State => (s.fuego.fundiciones > 0 && !enfriando(s) ? { ...s, fuego: { ...s.fuego, ...calentar(s, PU.calor.golpe_s) } } : s)

// --- El Temple: Calentar / Enfriar (pulido/calor_temple.md 3; tick, refrig_x, tiro_x y relic_x de sim_capa3.py) ---
const TT = PU.temperatura, TE = PU.temple
/** Enfriar descarga el calor en la Escarcha eterna: sin ella no hay Enfriar ni Temple. */
export const puedeEnfriar = (s: State) => tieneFuego(s, 'frio')
export const enfriando = enfriandoEf
export const cambiarModo = (s: State, enfriar: boolean): State =>
  enfriar === s.fuego.enfriando || (enfriar && !puedeEnfriar(s)) ? s : { ...s, fuego: { ...s.fuego, enfriando: enfriar } }
/** Niveles de Refrigerante que cuentan: los comprados con Esquirlas y los gratis de Deshielo (fuego) y los de las cargas 5. */
export const nivelesRefrigerante = (s: State) => s.fuego.refrigerante + (tieneFuego(s, 'deshielo') ? PU.nodos.deshielo.refrigerante_gratis : 0) + cicloCargas(s, 'refrig') + bono(s, 'refrigerante')
/** Enfriar × (1 + 0,3 × niveles de Refrigerante). */
export const refrigeranteX = (s: State) => 1 + PU.refrigerante.suma * nivelesRefrigerante(s)
/** Tiro (Horno, con Vidrio): Calentar × (1 + 0,15 × nivel). */
export const tiroX = (s: State) => 1 + PU.tiro.calor * s.fuego.horno.tiro
/** log10 del costo en Esquirlas del nivel L → L+1 de Refrigerante: 10^round(1 + 1,5 L). */
export const costoRefrigeranteLog10 = (L: number) => precioLog10(PU.refrigerante.c0 + PU.refrigerante.paso * L)
export const costoRefrigerante = (s: State) => 10 ** costoRefrigeranteLog10(s.fuego.refrigerante)
export const puedeComprarRefrigerante = (s: State) => puedeEnfriar(s) && s.escarcha.esquirlas >= costoRefrigerante(s)
export const comprarRefrigerante = (s: State): State =>
  puedeComprarRefrigerante(s)
    ? { ...s, escarcha: { ...s.escarcha, esquirlas: s.escarcha.esquirlas - costoRefrigerante(s) }, fuego: { ...s.fuego, refrigerante: s.fuego.refrigerante + 1 } }
    : s
/** Temple al cerrar un ciclo: M × ((pico − valle) / 1000)^exp × x (Eco del temple). */
export const templeCiclo = (pico: number, valle: number, x = 1) => TE.M * (Math.max(0, pico - valle) / 1000) ** TE.exp * x
/** Eco del temple (Eco II de fuego): cada ciclo da × (1 + 0,1) de Temple. shortcut: llega junto con el ciclo, no 30 s después
 * (el simulador lo modela así); si se quiere ver el eco, guardar el pendiente y sumarlo en el tick. */
export const ecoTempleX = (s: State) => (1 + PU.nodos.eco2.temple_eco * fuerzaFuego(s, 'eco2')) * cicloCargas(s, 'temple_x') * templeElementos(s) // y las cargas 5; en la Capa 4, el Oxígeno
/** El Temple que abre la Lupa y el lado de hielo de cada bifurcación, en orden (5, 40, 80, 150, 250). */
export const UMBRALES_TEMPLE = TE.umbrales
/** El próximo umbral de Temple que falta (undefined pasado el último). */
export const proximoUmbralTemple = (s: State) => UMBRALES_TEMPLE.find((u) => s.fuego.temple < u)
/** dt segundos del ciclo: calienta (hacia la de equilibrio) o enfría (hacia 300 K, × Refrigerante). Un ciclo es pasar alto × T_eq
 * y después bajar de bajo × T_eq; al cerrarlo, Temple += templeCiclo(pico, valle). `pico`: lo más alto del ciclo en curso;
 * `valle`: lo más bajo desde que cerró el anterior (hasta volver a pasar el alto). */
export function temperar(s: State, dt: number): Pick<State['fuego'], 'tAct' | 'tMax' | 'pico' | 'valle' | 'alto' | 'ciclos' | 'temple' | 'fracEnf'> {
  const f = s.fuego, teq = tEquilibrio(s)
  const fracEnf = f.fracEnf + (+enfriando(s) - f.fracEnf) * Math.min(1, dt / TT.frac_enf_s) // Glaciar
  const t = enfriando(s) ? TP.inicial + (f.tAct - TP.inicial) * Math.exp(-TT.enfriar_k * refrigeranteX(s) * dt) : calentar(s, dt).tAct
  const tMax = Math.max(f.tMax, t), pico = Math.max(f.pico, t)
  if (t >= TT.alto * teq) return { tAct: t, tMax, pico, valle: f.valle, alto: true, ciclos: f.ciclos, temple: f.temple, fracEnf }
  if (f.alto && t < TT.bajo * teq)
    return { tAct: t, tMax, pico: t, valle: t, alto: false, ciclos: f.ciclos + 1, temple: f.temple + templeCiclo(pico, t, ecoTempleX(s)), fracEnf }
  return { tAct: t, tMax, pico, valle: f.alto ? f.valle : Math.min(f.valle, t), alto: f.alto, ciclos: f.ciclos, temple: f.temple, fracEnf }
}
/** Termostato (hito de Fundición): enfría al llegar a alto × T_eq y calienta al bajar de bajo × T_eq (los umbrales del jugador).
 * −1 K: la actual se acerca a la de equilibrio sin llegar nunca. */
export function termostato(s: State): State {
  const teq = tEquilibrio(s), { alto, bajo } = s.automat.termostato, t = s.fuego.tAct
  return cambiarModo(s, enfriando(s) ? t >= bajo * teq : t >= alto * teq - 1)
}
/** Lo que el jugador puede elegir como umbral del Termostato: alto entre 0,7 y 0,99 de T_eq, bajo entre 0,05 y 0,3. */
export const limitarTermostato = (alto: number, bajo: number) => ({
  alto: Math.min(TT.termostato.alto_max, Math.max(TT.alto, alto)),
  bajo: Math.min(TT.bajo, Math.max(TT.termostato.bajo_min, bajo)),
})
/** La producción de Energía × 10^(0,5 × (T actual − 300) / 1000). */
export const calorProduccionLog10 = (s: State) => (reglaCalor(s) === 'horno_apagado' ? 0 : PU.temperatura.prod_exp * Math.max(0, milesK(s))) // carga 5: el calor no rinde

/** Requisito: 1e308 Cristales totales en esta vuelta (el tope de los Cristales). */
export const puedeFundir = (s: State) => s.cristalesTotales.log10() >= FU.requisito_log10
/** El botón Fundir de la Arena: desde el primer Infinito, bloqueado con su requisito. Tras entrar a la Capa 4 o colapsar, la Capa 3 empieza
 * de cero: no se ve hasta que se puede fundir. */
export const seVeFundir = (s: State) => s.fuego.fundiciones > 0 || (s.estrella.encendida ? puedeFundir(s) : s.infinitos > 0)

/** M_B = (1 + Crisol) × 1,002^cargas × (1 + 0,05 × cargas con Facetas de fuego), con las cargas 2–5 completas. */
export function multBrasas(s: State) {
  const c = cargasCompletas(s)
  const m = (FU.M_B + HO.mejoras.crisol.suma * s.fuego.horno.crisol) * CFG3.defectos.MB_x_por_carga ** c
  return m * (1 + CFG3.red_fuego.cristalografia2.MB_por_carga * c * fuerzaFuego(s, 'cristalografia2'))
}
/** Vuelta rápida: 60 / minutos de la vuelta, entre ×1 y ×3 (×1 antes de la Fusión del Infinito). */
export const vueltaRapida = (s: State) =>
  s.fuego.vuelta > 0 ? Math.min(tieneFuego(s, 'ruptura') ? PU.brasas.V_max + bono(s, 'v_max') : PU.brasas.V_max_sin_fusion, Math.max(1, 3600 / s.fuego.vuelta)) : 1
/** Brasas = max(3 la primera, ⌊M_B × (log10 C / 308)^q × √(1 + Temple) × V⌋), q = 5,2 (×1,387 con Fusión, Ruptura II de fuego)
 * (pulido/brasas.md). Con los Cristales frenados en el tope da M_B; con Fusión del Infinito pasan de 1e308 y las Brasas escalan.
 * En la Capa 4 las multiplica la Gravedad, y Memoria cósmica suma a la primera de la vuelta. */
export function brasasAlFundir(s: State) {
  const mb = multBrasas(s), q = FU.brasas_exp * (tieneFuego(s, 'ruptura2') ? RF.ruptura2.brasas_exp_x : 1)
  const x = Math.min(300, Math.log10(mb) + q * Math.log10(Math.max(1, s.cristalesTotales.log10() / FU.brasas_desde_log10)) +
    0.5 * Math.log10(1 + s.fuego.temple) + Math.log10(vueltaRapida(s)) + Math.log10(bono(s, 'brasas_x')))
  const b = Math.floor(10 ** x + 1e-9) + bono(s, 'brasas')
  return Math.floor((s.fuego.fundiciones ? b : Math.max(PU.brasas.primera_min, b)) * 10 ** canal(s, 'bras')) + (s.fuego.fundiciones ? 0 : brasasMemoria(s))
}

/** Un nodo con fuego queda en nv4 (Violeta) para siempre: al fundir y al cargar (también partidas de antes de este arreglo). */
export const redConFuego = (red: State['red'], nodos: string[]): State['red'] =>
  ({ ...red, ...Object.fromEntries(nodos.filter((id) => id in red).map((id) => [id, NIVEL_MAX_RED])) })
const LG = CFG3.logros
const todoEnEscarcha = (s: State) => repartoActivo(s)[SECTORES.indexOf('escarcha')] > 1 - 1e-6
/** Los logros que se ganan al fundir (por cómo fue la vuelta). La primera Fundición no cierra una vuelta: no cuenta. */
function hechosAlFundir(s: State) {
  const { vuelta, anterior, compro, soloEscarcha, fundiciones, hechos } = s.fuego
  if (!fundiciones) return hechos
  const ganados = [
    vuelta < LG.normales.relampagoFuego! * 60 && 'relampagoFuego',
    vuelta > LG.secretos.aFuegoLento! * 3600 && 'aFuegoLento',
    !compro && 'jugarConFuego',
    // Tres Fundiciones en la ventana: de la primera a la tercera van las dos últimas vueltas (fenix_fundiciones = 3).
    anterior > 0 && anterior + vuelta <= LG.secretos.fenix! * 60 && 'fenix',
    soloEscarcha && todoEnEscarcha(s) && 'hieloYFuego',
  ]
  return [...new Set([...hechos, ...ganados.filter((k): k is string => !!k)])]
}
/** El reloj de la vuelta (tick). */
export const avanzarVuelta = (s: State, dt: number) =>
  ({ vuelta: s.fuego.vuelta + dt, soloEscarcha: s.fuego.soloEscarcha && todoEnEscarcha(s) })

/** Funde las Capas 0 y 1: se conservan la Automatización (interruptores, su configuración y la regla de las reliquias), las
 * estadísticas y todo el fuego. Los nodos con fuego arrancan en nv4. Memoria eterna: también sus compresiones. Escarcha eterna: la
 * Escarcha (espesor, Esquirlas y mejoras) sigue entera. */
export function fundir(s: State): State {
  if (!puedeFundir(s)) return s
  const b = brasasAlFundir(s)
  const i = reiniciar('fundicion', s) // lo no conservado, en su estado inicial (ver reinicios.ts)
  const t: State = {
    ...i,
    red: redConFuego(i.red, s.fuego.nodos), automat: { ...s.automat, espera: 0 }, relicario: { ...i.relicario, regla: s.relicario.regla },
    ...(tieneFuego(s, 'frio') && { escarcha: s.escarcha }),
    defectos: { ...i.defectos, completos: DEFECTOS.filter((_, k) => s.fuego.cargas[k] > 0) }, // con una carga 2–5 hecha (o la 1 con Fallas), completo desde el inicio
    fuego: { ...s.fuego, brasas: s.fuego.brasas + b, brasasTotales: s.fuego.brasasTotales + b, fundiciones: s.fuego.fundiciones + 1, vuelta: 0, ultimoInfinitoLog10: 0,
      anterior: s.fuego.fundiciones ? s.fuego.vuelta : 0, compro: false, soloEscarcha: true, hechos: hechosAlFundir(s) },
  }
  // Hitos de Fundición (con las Fundiciones de después de esta): 1e50 Cristales; compresiones, Cascada y Mutaciones al máximo.
  const h = arranqueHitos(conElementos({ ...t, ...cristalesHito(t) }))
  if (!tieneFuego(h, 'memoria')) return h
  return { ...h, compresiones: Math.max(h.compresiones, Math.min(compresionesConservadas(h), CFG1.compresion.umbrales_log10.length)) }
}

/** El nivel de fuego se compra con Brasas, con el nodo en nv4 en esta vuelta; es permanente. */
export const puedeComprarFuego = (s: State, id: string) =>
  id in RF && !tieneFuego(s, id) && nivelRed(s, id) >= NIVEL_MAX_RED && s.fuego.brasas >= precioFuego(id, s)

export const comprarFuego = (s: State, id: string): State =>
  puedeComprarFuego(s, id) ? { ...s, fuego: { ...s.fuego, brasas: s.fuego.brasas - precioFuego(id, s), nodos: [...s.fuego.nodos, id], compro: true } } : s

/** Lecho infinito (Sedimentación de fuego): compresiones sin el tope de 17. */
export const lechoInfinito = (s: State) => tieneFuego(s, 'sedimentacion')
/** Desborde (Cascada+ de fuego) y Metamorfosis (Mutación+ de fuego): Cascada y Mutaciones sin nivel máximo. */
export const desborde = (s: State) => tieneFuego(s, 'cascada_plus')
export const metamorfosis = (s: State) => tieneFuego(s, 'mutacion_plus')
/** Inercia eterna: el impulso de los estratos × (1 + √(horas de la vuelta)). */
export const inerciaEterna = (s: State) =>
  1 + CFG3.red_fuego.inercia.impulso_por_raiz_h * Math.sqrt(s.fuego.vuelta / 3600) * fuerzaFuego(s, 'inercia')
/** Magma (Presión de fuego): el peso de los Estratos × (1 + 0,2 × (T − 300) / 1000). */
export const magma = (s: State) => 1 + CFG3.red_fuego.presion.w_por_kK * milesK(s) * fuerzaFuego(s, 'presion')

// --- El softcap fuerte de las liberaciones (liberaciones.md; efectivo y extra de sim_capa3.py) ---
const LIB = CFG3.liberaciones
/** Nivel que cuenta para el efecto: pasado el tope, cada nivel rinde × 0,5 en log10 (la raíz cuadrada del multiplicador). */
export const nivelLiberado = (n: number, tope: number) => (n <= tope ? n : tope + (n - tope) * LIB.rinde)
/** Órdenes que se suman al costo del nivel n → n+1: j(j+1)/2 con j = niveles pasados el tope contando este (×10, ×1.000, …). */
export function extraLiberado(n: number, tope: number) {
  const j = n - tope + 1
  return j > 0 ? (LIB.paso_extra * j * (j + 1)) / 2 : 0
}

/** Memoria eterna y el logro Piloto automático: los autocompradores, el doble de rápido cada uno. */
export const ritmoAuto = (s: State) => bono(s, 'ritmo_auto_x') * (1 + (CFG3.red_fuego.memoria.autocompradores_x - 1) * fuerzaFuego(s, 'memoria'))

// --- Motor de Brasas y reparto del calor (fase 4, temperatura_motor.md) ---

/** Los sectores del Motor, en el orden de las partes de cada reparto. */
export const SECTORES = ['pila', 'red', 'estratos', 'escarcha', 'relicario'] as const
export type Sector = (typeof SECTORES)[number]
/** El nodo de fuego que abre cada sector (Pila y Red abren con la primera Fundición). */
const ABRE: Record<Sector, string> = { pila: '', red: '', estratos: 'estratos', escarcha: 'frio', relicario: 'engarces' }

export const sectorAbierto = (s: State, k: Sector) => s.fuego.fundiciones > 0 && (!ABRE[k] || tieneFuego(s, ABRE[k]))
export const abiertos = (s: State) => SECTORES.map((k) => sectorAbierto(s, k))
/** Lo que falta para abrir un sector cerrado: su nodo en nv4 en esta vuelta y las Brasas de su fuego (null si ya está abierto
 * o si abre con la Fundición). Para la ficha del ícono cerrado en el Motor. */
export function requisitoSector(s: State, k: Sector) {
  const id = ABRE[k]
  if (!id || sectorAbierto(s, k)) return null
  return { id, nivel: Math.min(nivelRed(s, id), NIVEL_MAX_RED), nivelMax: NIVEL_MAX_RED, brasas: s.fuego.brasas, precio: precioFuego(id, s) }
}
/** Etapa del iris: 0 cerrado; 1 Pila y Red; 2 el Horno (Estratos); 3 Escarcha eterna; 4 Relicario de fuego, abierto del todo. */
export const etapaMotor = (s: State) => abiertos(s).filter(Boolean).length - (s.fuego.fundiciones > 0 ? 1 : 0)

/** Las partes del reparto entre los sectores abiertos, sumando 1 (los cerrados no cuentan; sin nada, todo a Pila). */
export function partes(rep: number[], ab: boolean[]): number[] {
  const p = SECTORES.map((_, i) => (ab[i] ? Math.max(0, rep[i] ?? 0) : 0))
  const t = p.reduce((a, b) => a + b, 0)
  return t > 0 ? p.map((x) => x / t) : SECTORES.map((_, i) => (i === 0 ? 1 : 0))
}
export const repartoActivo = (s: State) => partes(s.fuego.repartos[s.fuego.reparto], abiertos(s))

/** Calor de un sector: h = parte × (T − 300) / 1000, × la Lupa (el suyo más, los otros un poco menos). */
export const calor = (s: State, k: Sector) => repartoActivo(s)[SECTORES.indexOf(k)] * milesK(s) * lupaX(s, k)
/** Extra del sector: 1 + efecto × h (Pila: multiplica colores y cauce en log10 V). */
export const extraSector = (s: State, k: Sector) => 1 + CFG3.motor.efecto[k] * calor(s, k)
/** Sector Red: Cristales por Infinito ×10^h (en log10). */
export const redLog10Motor = (s: State) => CFG3.motor.efecto.red * calor(s, 'red')

/** Pone la parte de un sector en `v` (0–1) y reparte el resto entre los otros abiertos, en proporción (o igual, si no tenían). */
export function ponerParte(rep: number[], i: number, v: number, ab: boolean[]): number[] {
  const p = partes(rep, ab)
  const x = Math.min(1, Math.max(0, v))
  const otros = SECTORES.map((_, j) => j !== i && ab[j])
  const n = otros.filter(Boolean).length
  if (!n) return p
  const resto = p.reduce((a, b, j) => a + (otros[j] ? b : 0), 0)
  return p.map((b, j) => (j === i ? x : otros[j] ? (resto > 0 ? (b / resto) * (1 - x) : (1 - x) / n) : 0))
}

/** Arrastrar el borde entre dos sectores: pasa `d` de la parte de `j` a la de `i` (sin dejar ninguna fuera de 0–1). */
export function moverBorde(rep: number[], i: number, j: number, d: number, ab: boolean[]): number[] {
  const p = partes(rep, ab)
  const x = Math.min(p[j], Math.max(-p[i], d))
  return p.map((b, k) => (k === i ? b + x : k === j ? b - x : b))
}

/** Fracción del círculo (0 arriba, en el sentido del reloj, 0–1) del punto (x, y) medido desde el centro (y hacia abajo). */
export const fraccionAngulo = (x: number, y: number) => ((Math.atan2(y, x) + Math.PI / 2) / (2 * Math.PI) + 1) % 1
/** Sigue al puntero sin saltar de 1 a 0 al pasar por arriba: la vuelta de `f` más cercana a `antes` (que puede salir de 0–1). */
export const desenrollar = (f: number, antes: number) => f - Math.round(f - antes)
/** Dónde está el borde entre `i` y el siguiente sector abierto: la suma de las partes hasta `i` (fracción del círculo). */
export const posBorde = (rep: number[], i: number, ab: boolean[]) => partes(rep, ab).slice(0, i + 1).reduce((a, b) => a + b, 0)
/** Pone el borde entre `i` y `j` (vecinos abiertos) en la fracción `f` del círculo. Topes: no pasa de los bordes de al lado
 * (ni de arriba, 0 o 1), así que dar la vuelta no salta de 100 a 0. */
export const ponerBorde = (rep: number[], i: number, j: number, f: number, ab: boolean[]) => moverBorde(rep, i, j, f - posBorde(rep, i, ab), ab)

/** La Lupa sola (hito de Fundición): antes del primer Infinito de la vuelta, sobre Pila; después, sobre el sector abierto con
 * más parte del reparto (poner_lupa de sim_capa3.py, sin mirar qué fuente pasa del 40 %). */
export function lupaSola(s: State): State {
  const r = repartoActivo(s)
  return ponerLupa(s, s.infinitos === 0 ? 'pila' : SECTORES.reduce((a, k, i) => (sectorAbierto(s, k) && r[i] > r[SECTORES.indexOf(a)] ? k : a), 'pila' as Sector))
}

/** Guarda el reparto en el lugar que se está usando. */
export const ponerReparto = (s: State, rep: number[]): State =>
  ({ ...s, fuego: { ...s.fuego, repartos: s.fuego.repartos.map((r, k) => (k === s.fuego.reparto ? rep : r)) } })
/** Cambia a otro de los 3 repartos guardados. */
export const elegirReparto = (s: State, k: number): State =>
  k >= 0 && k < s.fuego.repartos.length ? { ...s, fuego: { ...s.fuego, reparto: k } } : s

// --- El Horno y el Vidrio (fase 5, horno.md; igual que vidrio_log y costo_horno de sim_capa3.py) ---

export const MEJORAS_HORNO = Object.keys(HO.mejoras) as MejoraHorno[]
/** El Horno funde con El Horno encendido y los 8 estratos abiertos (el estrato 9 es el fondo del embudo). */
export const hornoEncendido = (s: State) => tieneFuego(s, 'estratos') && s.estratos.abiertos >= CFG2.estratos.cantidad
/** Estratos abiertos en su tope (Abismo). */
export const estratosLlenos = (s: State) => s.estratos.s.filter((_, k) => k < s.estratos.abiertos && lleno(s, k)).length
/** log10 del Vidrio/s = log10 v0 + 0,01 × s_8 (×1,5) + Temperatura del Horno × log10 2 + log10(1 + 0,5 × calor de Estratos)
 * + Abismo ardiente (×2 por estrato lleno) + Colada (Sedimento II de fuego: el ×1,5 de s_8 y 0,001 × p del Eco × log10 C).
 * −∞ con el Horno apagado. */
export const vidrioLog10 = (s: State) => !hornoEncendido(s) ? -Infinity
  : Math.log10(HO.v0) + Math.log10(bono(s, 'vidrio_x')) + HO.exp_s8 * Math.max(0, s.estratos.s[CFG2.estratos.cantidad - 1]) * (1 + (RF.sedimento2.exp_s8_x - 1) * fuerzaFuego(s, 'sedimento2')) +
    s.fuego.horno.temperatura * Math.log10(HO.mejoras.temperatura.x) + Math.log10(1 + CFG3.motor.efecto.estratos_vidrio * calor(s, 'estratos')) +
    estratosLlenos(s) * Math.log10(RF.abismo.lleno_x) * fuerzaFuego(s, 'abismo') +
    PU.nodos.sedimento2.vidrio_log_por_eco * efectoRed(s, 'eco', 'p') * Math.max(0, s.cristalesTotales.log10()) * fuerzaFuego(s, 'sedimento2') +
    PU.horno.vidrio_por_kK * Math.max(0, milesK(s)) + // con calor alto el Horno funde más: × 10^(3 × (T actual − 300) / 1000)
    canal(s, 'vid') // la Gravedad (Capa 4)
export const vidrioPorSegundo = (s: State) => (hornoEncendido(s) ? Decimal.pow10(vidrioLog10(s)) : new Decimal(0))
/** El Vidrio sube todo el tiempo (también fuera de línea, con el dt que le dé offline). */
export const fundirVidrio = (s: State, dt: number): State['fuego'] =>
  hornoEncendido(s) ? { ...s.fuego, vidrio: s.fuego.vidrio.add(vidrioPorSegundo(s).mul(dt)) } : s.fuego
/** Cristal fundido: cada Infinito suma 10 s de Vidrio. */
export const vidrioAlInfinito = (s: State): State['fuego'] =>
  tieneFuego(s, 'cristalografia') ? fundirVidrio(s, CFG3.red_fuego.cristalografia.vidrio_s_por_infinito * fuerzaFuego(s, 'cristalografia')) : s.fuego

/** log10 del costo del nivel L → L+1: c0 + paso × L + cub × L³ / 6, al exponente entero; con `s`, menos lo que baja un logro. */
export const costoHornoLog10 = (k: MejoraHorno, L: number, s?: State) => {
  const q = HO.mejoras[k]
  return rebajado(precioLog10(q.c0 + q.paso * L + (q.cub * L ** 3) / 6), s ? bono(s, 'div.horno') : 0)
}
export const costoHorno = (s: State, k: MejoraHorno) => Decimal.pow10(costoHornoLog10(k, s.fuego.horno[k], s))
export const puedeMejorarHorno = (s: State, k: MejoraHorno) => tieneFuego(s, 'estratos') && s.fuego.vidrio.gte(costoHorno(s, k))
export const mejorarHorno = (s: State, k: MejoraHorno): State =>
  puedeMejorarHorno(s, k)
    ? { ...s, fuego: { ...s.fuego, vidrio: s.fuego.vidrio.sub(costoHorno(s, k)), horno: { ...s.fuego.horno, [k]: s.fuego.horno[k] + 1 } } }
    : s
/** Lo que multiplica el flujo de los 8 estratos: Tiro (1 + 0,1 × nivel; con algún nivel, también la Convección:
 * 1 + 0,25 × (T − 300) / 1000), el sector Estratos del Motor (1 + 0,5 h), Corriente térmica (Capilaridad de fuego:
 * 1 + 0,05 × log10(1 + Calor/s de la pila)) y Glaciar (Presión de hielo). */
export const flujoFuego = (s: State) => (1 + HO.mejoras.tiro.suma * s.fuego.horno.tiro) * extraSector(s, 'estratos') *
  (s.fuego.horno.tiro ? 1 + PU.tiro.flujo_por_kK * milesK(s) : 1) *
  (1 + PU.nodos.capilaridad.flujo_por_logQ * Math.log10(1 + calorPila(s)) * fuerzaFuego(s, 'capilaridad')) * glaciarX(s)
/** El efecto de las reliquias engarzadas × (1 + Recocido + 3 × log10(1 + Temple)); Recocido (ex Templado, Horno) = 0,1 × nivel
 * × (1 + 0,5 × log10(1 + Temple)). */
export const templadoX = (s: State) => {
  const l = Math.log10(1 + s.fuego.temple)
  return 1 + HO.mejoras.templado.suma * s.fuego.horno.templado * (1 + TE.recocido * l) + TE.reliquias * l
}

// --- Fase 9: Fusión del Infinito, compras con Esquirlas y la Fundición automática (escalado_ignicion.md) ---

/** Fusión del Infinito (Ruptura de fuego): los Cristales pasan de 1e308. */
export const fusionInfinito = (s: State) => tieneFuego(s, 'ruptura')
/** El freno de los Cristales de un Infinito pasado el tope: tope + (lc − tope)^0,757 (soft_cristales de sim_capa3.py). */
export const frenoCristales = (lc: number) =>
  lc > CFG1.infinito_log10 + 1 ? CFG1.infinito_log10 + (lc - CFG1.infinito_log10) ** FU.cristales_soft_exp : lc

export const COMPRAS_ESQUIRLAS = Object.keys(ESQ).filter((k) => !k.startsWith('_')) as CompraEsquirla[]
/** Geoda: aparece con la primera Fundición; el nivel L cuesta round(costo0 × costo_x^L) Brasas, sin tope. */
export const hayComprasEsquirlas = (s: State) => s.fuego.fundiciones > 0
export const costoEsquirlaNivel = (k: CompraEsquirla, L: number) => Math.round(ESQ[k].costo0 * ESQ[k].costo_x ** L)
export const costoEsquirla = (s: State, k: CompraEsquirla) => costoEsquirlaNivel(k, s.fuego.compras[k])
export const puedeComprarEsquirla = (s: State, k: CompraEsquirla) => hayComprasEsquirlas(s) && s.fuego.brasas >= costoEsquirla(s, k)
export const comprarEsquirla = (s: State, k: CompraEsquirla): State =>
  puedeComprarEsquirla(s, k)
    ? { ...s, fuego: { ...s.fuego, brasas: s.fuego.brasas - costoEsquirla(s, k), compras: { ...s.fuego.compras, [k]: s.fuego.compras[k] + 1 } } }
    : s
/** Geoda: Esquirlas/s ×2 por nivel. */
export const geodaX = (s: State) => ESQ.geoda.x ** s.fuego.compras.geoda

/** Fundición automática: apenas llega o, con Fusión del Infinito, cuando las Brasas totales quedarían ×x (sin Fusión cada
 * Fundición da M_B, así que "multiplicar" no tiene sentido y funde apenas llega, como el Infinito automático sin Romper). */
export function fundicionAutoLista(s: State) {
  if (!puedeFundir(s)) return false
  const { modo, x } = s.automat.fundicion
  return modo === 'llegar' || !fusionInfinito(s) || s.fuego.brasasTotales + brasasAlFundir(s) >= x * s.fuego.brasasTotales - 1e-9
}
