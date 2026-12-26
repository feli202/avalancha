// El bot de la Capa 3 (balance/sim_capa3.py con el núcleo real): lo usan balance_capa3.test.ts y bot4.ts, que le suma la Capa 4. Sin vitest: también
// corre en un worker.
import REAL from '../docs/capa3/partidas/mi_partida_fin_capa2.txt?raw'
import {
  AUTOS, BIFURCACIONES, CARGAS, CFG1, CFG2, HITOS, MEJORAS_ESCARCHA, MEJORAS_HORNO, MUTACIONES, NODOS_FUEGO, PIEZAS, SECTORES, UMBRALES_TEMPLE,
  abandonarDefecto, ablandar, aporteEscarcha, apuntarEspejo, brasasAlFundir, calorPila, cambiarLado, cambiarModo, cargaActual, cargaHecha,
  cargasAbiertas, cauceRel, colorSinEfecto, DEFECTOS, comprarConMargen, comprarEsquirla, comprarFuego, comprarPieza, comprarRefrigerante, comprarTodo,
  comprimir, completo, costoEsquirla, costoHornoLog10, costoMejoraEscarchaLog10, costoPieza, costoRefrigeranteLog10, cristalesAlInfinito,
  disponibles, ecoLog10, elegirSola, enDefecto, enElOptimo, enInfinito, entrarDefecto, equiparMejores, escarchaEterna, esquirlasPorSegundo,
  estadoInicial, extraSector, fundir, fusionAutomatica, fusionarTodo, fusionInfinito, hayEstratos, hieloAbierto, hitoColor, ignicion,
  infinito, infinitoRoto, ladoHielo, memoria, mejorarHorno, metaLog10, milesK, multAnillos, multCascada, multColor, mutEf, mutacionesRel,
  nivelOptica, nivelRed, piezaAbierta, ponerLupa, prismaX, ponerReparto, precioFuego, presion, puedeComprimir, puedeEnfriar, puedeEntrar, puedeFundir,
  puedeRomperEscarcha, refrigeranteX, repartoActivo, romperEscarcha, sectorAbierto, tEquilibrio, tick, tieneFuego, tieneHito, tiroX,
  vidrioLog10,
  type Bifurcacion, type DefectoId, type ItemId, type State,
} from '../src/core'
import { importar } from '../src/guardado/guardado'
import L2 from '../balance/config_capa3.json'
import { LOGROS_ARENA, conLogros, esquirlas, tienda } from './bot'

export const H = 3600
// El juego lee CFG3 (solo lo que usa); lo del bot y los objetivos están en el mismo archivo, sin tipo en config2.ts.
export const C2 = L2 as unknown as Omit<typeof L2, 'pulido'> & { pulido: Omit<typeof L2.pulido, 'objetivos'> & { objetivos: [string, number, number, string][] } }
export const PU = C2.pulido
const DF = C2.defectos, MOT = C2.motor, FU = C2.fundicion, TP = C2.temperatura, RF = C2.red_fuego
const REQ = FU.requisito_log10
const ARENA = ['energia', 'granos', 'caudal', 'colores', 'cascada', 'tiempoCorrida', 'compresiones', 'mutaciones', 'maxEnergia', 'coloresDesbloqueados'] as const

/** logV_parts de sim_capa2/sim_capa3 (mismas fuentes y mismo reparto que el simulador: el Cauce aparte, el sector Pila sobre colores
 * y Cauce, las recompensas de los Defectos dentro de cada fuente). La Densidad y la Temperatura multiplican todo y no son fuente. */
export function fuentes(s: State): Record<string, number> {
  const col = s.colores.reduce((a, n, i) => (colorSinEfecto(s, i) ? a : a + multColor(i, n, hitoColor(s)).log10()), 0)
  const pila = extraSector(s, 'pila') * prismaX(s) // el sector Pila y el Prisma, sobre colores y cauce (logV_parts de sim_capa3.py)
  const p: Record<string, number> = {
    colores: col * pila, cauce: col * cauceRel(s) * pila, anillos: multAnillos(s).log10(), cascada: multCascada(s).log10(),
    mutaciones: mutEf(s, 'colores') * (1 + mutacionesRel(s)) * Math.log10(CFG1.mutaciones.colores.por_nivel),
    presion: hayEstratos(s) ? presion(s) : 0, eco: ecoLog10(s), escarcha: aporteEscarcha(s),
  }
  // Con la Capa 4 cada parte tiene un tope blando (logV_parts de sim_capa4.py): sin él, el bot veía Colores pesar de más y le sacaba el calor a la Pila
  return s.estrella.encendida ? Object.fromEntries(Object.entries(p).map(([k, v]) => [k, ablandar(v)])) : p
}
export function pesos(p: Record<string, number>): Record<string, number> {
  const tot = Object.values(p).reduce((a, v) => a + Math.max(0, v), 0)
  return tot > 0 ? Object.fromEntries(Object.entries(p).map(([k, v]) => [k, Math.max(0, v) / tot])) : {}
}

/** siguiente_fuego: el nodo de fuego más barato que falta (empate: el orden de la tabla). */
const siguienteFuego = (s: State) => NODOS_FUEGO.filter((k) => !tieneFuego(s, k)).sort((a, b) => precioFuego(a, s) - precioFuego(b, s))[0] as string | undefined
/** Hay un nodo de fuego pagable esperando que su nodo llegue a nv4 en esta vuelta. */
const pendiente = (s: State) => { const k = siguienteFuego(s); return !!k && precioFuego(k, s) <= s.fuego.brasas && nivelRed(s, k) < 4 }

export type Bot = 'normal' | 'nunca_enfria' | 'siempre_fuego'
export interface Vuelta { nF: number; t0: number; dur: number }
export interface Partida2 {
  eventos: Record<string, number>; sentidas: number[]; vueltas: Vuelta[]; fuentes: { t: number; nF: number; w: Record<string, number> }[]
  s: State; t: number; usados: Record<string, Set<string>>
}

const TT = PU.temperatura, OBJ = MOT.bot_objetivo_fuente
const lg = (x: number) => (x > 0 ? Math.log10(x) : -Infinity)
/** pico_objetivo de sim_capa3.py: hasta bot_tmax del equilibrio si eso sube la T máxima; si no, el pico que da más Temple por segundo. */
function picoObjetivo(s: State, qm: number) {
  const teq = tEquilibrio(s), T0 = TP.inicial
  if (s.fuego.tMax < TT.bot_tmax * teq - 1) return TT.bot_tmax
  const rh = Math.max(1e-9, (qm * tiroX(s)) / (teq - T0)), kc = TT.enfriar_k * refrigeranteX(s), v = TT.bajo * teq
  let mejor = [0, TT.alto]
  for (let i = 0; i < 15; i++) {
    const p = (TT.alto + i * 0.02) * teq
    if (p >= teq || v <= T0) break
    const tt = Math.log((teq - v) / (teq - p)) / rh + Math.log((p - T0) / (v - T0)) / kc
    const r = (p - v) ** PU.temple.exp / tt
    if (r > mejor[0] || (r === mejor[0] && p / teq > mejor[1])) mejor = [r, p / teq]
  }
  return mejor[1]
}

/** Una vuelta de la Capa 4 (bot4.ts): arranca en `inicio`, con las Capas 1–3 de cero, y termina cuando `entre` lo dice. */
export interface Vuelta4 {
  inicio: State; t: number
  /** Después de cada paso de `dt` s. */
  cada: (s: State, t: number, dt: number) => State
  /** Entre dos corridas, después de comprar. `ultima`: la última corrida sin Defecto, para el desglose. */
  entre: (s: State, t: number, ultima: State | null) => { s: State; t: number; fin: boolean }
}
/** Port de _simular de sim_capa3.py (el pulido entero). El tiempo cuenta desde la primera Fundición (la partida real ya está en el
 * tope). Los autocompradores, la Compresión y el Infinito automáticos los hace tick() (el Infinito en el óptimo); el bot agrega la
 * regla del simulador (apenas da el tope o, pasado bot_infinito_s, apenas multiplica ×10 los Cristales totales), Calentar / Enfriar
 * (pico_objetivo; sin Termostato solo cuando mira), la Lupa, el Espejo en Densidad ígnea, los lados de las bifurcaciones (al fundir,
 * gratis), Horno y Óptica con Vidrio, Geoda y Refrigerante. `bot`: el principal o los de control del simulador. */
export function jugar2(revisa = 15, tmax = 14 * H, antesDeFundir?: (s: State, t: number) => void, bot: Bot = 'normal', c4?: Vuelta4): Partida2 {
  let s: State = c4?.inicio ?? { ...importar(REAL).estado, logros: [...LOGROS_ARENA, ...Object.keys(CFG2.recompensas)] } // como sim_capa3.py
  s = {
    ...s,
    // las mejoras de la Escarcha las compra el bot; Calentar / Enfriar y la Lupa también (el Termostato y la Lupa solos del juego usan
    // los umbrales del jugador, no los del bot); los lados solos, solo el bot principal (el de siempre fuego nunca pasa a hielo)
    auto: { ...s.auto, ...Object.fromEntries(AUTOS.map((k) => [k, true])), fundicion: false, escarcha_mejoras: false, termostato: false, lupa: false, bifurcaciones: bot === 'normal',
      colapso: false, orbitas: false, suelta: false, antiarena: false, // lo de la Capa 4 lo hace su bot, con las reglas de sim_capa4.py
      infinito: !c4 }, // con pasos de 0,05 s el automático en 'optimo' cobra en un bajón de un instante; con la Capa 4 lo hace la regla de abajo
    automat: { ...estadoInicial().automat, infinito: { modo: 'optimo', log10: 0, mult: Math.log10(CFG2.infinito_auto.multiplicar_x) } },
    relicario: { ...s.relicario, regla: { ...s.relicario.regla, equipar: true } },
  }
  const ev: Record<string, number> = {}, sentidas: number[] = [], vueltas: Vuelta[] = [], fts: Partida2['fuentes'] = []
  const usados: Record<string, Set<string>> = Object.fromEntries(BIFURCACIONES.map((k) => [k, new Set<string>()]))
  let t = c4?.t ?? 0
  const marca = (k: string, sentida = true, en = t) => { if (!(k in ev)) ev[k] = en; if (sentida) sentidas.push(en) }
  const calor = () => { if (s.fuego.tMax >= 3000) marca('3000 K', false); if (ignicion(s)) marca('Ignicion', false); return ignicion(s) && !c4 }
  // Temple: los umbrales que cruzó (ciclos y Cristal templado) y su ritmo de los últimos 20 min (ritmo_temple)
  let temple0 = s.fuego.temple, ciclos0 = s.fuego.ciclos, qm = 0
  const tTemple: [number, number][] = []
  const mirarTemple = () => {
    for (const u of UMBRALES_TEMPLE) if (temple0 < u && u <= s.fuego.temple) marca(`Temple ${u}`)
    if (s.fuego.ciclos !== ciclos0) {
      tTemple.push([t, s.fuego.temple])
      while (tTemple[0][0] < t - 1200) tTemple.shift()
    }
    temple0 = s.fuego.temple; ciclos0 = s.fuego.ciclos
  }
  const ritmoTemple = () => (tTemple.length < 2 ? 0 : (tTemple[tTemple.length - 1][1] - tTemple[0][1]) / Math.max(1, tTemple[tTemple.length - 1][0] - tTemple[0][0]))
  /** el modo del tick de sim_capa3.py: nunca_enfria y sin Escarcha eterna calientan; si no, enfría al pico objetivo y calienta debajo de bajo */
  const modo = (x: State): State => {
    if (bot === 'nunca_enfria' || !puedeEnfriar(x)) return cambiarModo(x, false)
    const teq = tEquilibrio(x), T = x.fuego.tAct
    return cambiarModo(x, x.fuego.enfriando ? T >= TT.bajo * teq : T >= picoObjetivo(x, qm) * teq - 1)
  }
  // El reparto del bot (reparto_bot / ajustar_reparto de sim_capa3.py) y la Lupa (poner_lupa)
  let wPila = MOT.reparto_bot.pila, sinEstratos = false, sinEscarcha = false, w: Record<string, number> = {}
  const repartoBot = (x: State) => {
    const r = SECTORES.map((k) => (k !== 'pila' && sectorAbierto(x, k) && !(k === 'estratos' && sinEstratos) && !(k === 'escarcha' && sinEscarcha) ? MOT.reparto_bot[k as keyof typeof MOT.reparto_bot] : 0))
    const tot = r.reduce((a, b) => a + b, 0)
    return ponerReparto(x, SECTORES.map((k, i) => (k === 'pila' ? wPila : tot ? ((1 - wPila) * r[i]) / tot : 0)))
  }
  const lupa = (x: State, primero: boolean): State => {
    if (primero) return ponerLupa(x, 'pila')
    const pasa: Record<string, boolean> = { pila: Math.max(w.colores ?? 0, w.cauce ?? 0) > OBJ, estratos: (w.presion ?? 0) > OBJ, escarcha: (w.escarcha ?? 0) > OBJ }
    const r = repartoActivo(x), con = SECTORES.filter((_, i) => r[i] > 0)
    const ok = con.filter((k) => !pasa[k]).length ? con.filter((k) => !pasa[k]) : con
    return ponerLupa(x, ok.reduce((a, b) => (r[SECTORES.indexOf(b)] > r[SECTORES.indexOf(a)] ? b : a)))
  }
  /** elegir_lados de sim_capa3.py: antes de fundir, el lado de cada bifurcación abierta comparando lo que da cada uno ahora */
  const lados = (x: State): string[] => {
    const B = PU.bifurcaciones
    const espera = (costo: number, tengo: number, ritmo: number) => (ritmo > -Infinity ? costo - Math.max(tengo, ritmo) : Infinity)
    const cv = Math.min(...MEJORAS_HORNO.map((k) => costoHornoLog10(k, x.fuego.horno[k], x)), ...PIEZAS.filter((p) => piezaAbierta(x, p)).map((p) => costoPieza(x, p).vidrioLog10))
    const ce = Math.min(costoRefrigeranteLog10(x.fuego.refrigerante), ...(x.escarcha.abierta ? MEJORAS_ESCARCHA.map((k) => costoMejoraEscarchaLog10(k, x.escarcha.mejoras[k], escarchaEterna(x))) : []))
    const valor: Record<Bifurcacion, [number, number]> = {
      compactacion: [(RF.compactacion.densidad_x - 1) * (x.fuego.tMax - 300) * TP.densidad_por_K, B.compactacion.densidad_por_logX * x.escarcha.logX],
      presion: [RF.presion.w_por_kK * milesK(x) * +((w.presion ?? 0) <= OBJ), B.presion.glaciar_x * x.fuego.fracEnf],
      eco: [RF.eco.res_x * x.fuego.brasasTotales ** RF.eco.res_exp, B.eco.fr_x * Math.max(0, lg(x.escarcha.total)) ** B.eco.fr_exp],
      cristalografia: [RF.cristalografia.vidrio_s_por_infinito, B.cristalografia.temple_por_infinito / Math.max(1e-9, ritmoTemple())],
      abismo: [espera(cv, x.fuego.vidrio.log10(), vidrioLog10(x)), espera(ce, lg(x.escarcha.esquirlas), lg(esquirlasPorSegundo(x)))],
    }
    const hielo: string[] = []
    for (const k of BIFURCACIONES) {
      if (!hieloAbierto(x, k) || bot === 'siempre_fuego') continue
      const [f, h] = valor[k], lado = h > f ? 'h' : 'f'
      if (lado === 'h') hielo.push(k)
      if (!tieneHito(x, 'bifurcaciones_auto')) usados[k].add(lado)
    }
    return hielo
  }
  let hielo: string[] = []
  const defCtot: Partial<Record<DefectoId, number>> = {} // Cristales totales con que ganó cada Defecto (carga 1) la vuelta anterior
  const reintentoT: Record<string, number> = {} // cargas 2–5 que fallaron: se reintentan con más Temperatura
  const basicos = (x: State) => disponibles(x).filter((id) => (id === 'caudal' || id.startsWith('color')) && !colorSinEfecto(x, Number(id.slice(5))))
  const muts = MUTACIONES.map((m): ItemId => `mut_${m}`)

  /** elegir_defecto: la carga 1 (se rehace en cada vuelta) con las reglas de la Capa 2; las cargas 2–5 solo en el tope, antes de
   * fundir, pocas por vuelta, la más baja primero. */
  const elegir = (x: State, listo: boolean, intentos: number): [DefectoId | null, number] => {
    const ctot = Math.max(0, x.cristalesTotales.log10())
    for (const d of DEFECTOS) if (!completo(x, d) && puedeEntrar(x, d) && !((x.defectos.reintento[d] ?? -Infinity) > ctot)) return [d, 1]
    if (!listo || intentos >= DF.bot_cargas_por_vuelta) return [null, 1]
    const ok = DEFECTOS.map((d, i) => ({ d, i, n: cargaHecha(x, d) + 1 }))
      .filter(({ d, n }) => completo(x, d) && n <= CARGAS && cargasAbiertas(x, d) && x.fuego.tMax >= (reintentoT[`${d}${n}`] ?? 0))
      .sort((a, b) => a.n - b.n || a.i - b.i)
    return ok.length ? [ok[0].d, ok[0].n] : [null, 1]
  }

  vuelta: while (t < tmax) {
    // ---- fundir (y, gratis al empezar la vuelta, los lados elegidos al final de la anterior)
    antesDeFundir?.(s, t)
    if (!c4 || puedeFundir(s)) { // la vuelta de la Capa 4 arranca antes de la primera Fundición
      s = conLogros(fundir(conLogros(s)))
      marca(`Fundicion ${s.fuego.fundiciones}`)
    }
    for (const [h, n] of Object.entries(HITOS)) if (n === s.fuego.fundiciones) marca(`hito ${h}`)
    for (const k of BIFURCACIONES) if (ladoHielo(s, k) !== hielo.includes(k)) s = cambiarLado(s, k)
    if (calor()) break
    // ---- vuelta nueva: hasta el primer Infinito, todo el calor a Pila (y la Lupa)
    s = ponerLupa(ponerReparto(s, [1, 0, 0, 0, 0]), 'pila')
    s = { ...s, defectos: { ...s.defectos, reintento: Object.fromEntries(Object.entries(defCtot).map(([d, c]) => [d, Math.min(c - CFG2.defectos.reintento_cristales_totales_log10, FU.requisito_log10)])) } }
    const t0 = t, nF = s.fuego.fundiciones
    let tv = 0, listoT: number | null = null, primero = true, intentos = 0, quiereFundir = false, proxima = t
    let ultima: State | null = null, ultimaDefecto = false, antes = s
    let hist: [number, number][] = [], optimo = [-Infinity, 0]
    for (;;) {
      // Recién comprimido, el paso real del juego (PASO, juego.svelte.ts): hay una Compresión por paso y con la Capa 4 se hacen 40 seguidas; de a
      // 0,5 s cada Fundición tardaba 30 s en vez de 3. La Capa 3 sola se calibró de a 0,5 s y queda igual.
      const dt = c4 && s.tiempoCorrida < 1 ? 0.05 : s.tiempoCorrida < 30 ? 0.5 : s.tiempoCorrida < 300 ? 1 : 2
      const inf0 = s.infinitos, def = s.defectos.actual as DefectoId | '', n = cargaActual(s)
      const humano = t >= proxima
      if (humano || tieneHito(s, 'termostato')) s = modo(s) // sin Termostato, cambia solo cuando mira
      if (!s.fuego.enfriando) qm += (calorPila(s) - qm) * Math.min(1, dt / 60)
      antes = s
      s = tick(s, dt)
      t += dt; tv += dt
      if (c4) s = c4.cada(s, t, dt)
      mirarTemple()
      let fin = s.infinitos !== inf0, abandono = false
      if (!fin) {
        if (humano) {
          proxima = t + revisa
          s = comprarTodo(s, basicos(s))
          s = comprarConMargen(s, ['cascada'], Infinity)
          s = comprarConMargen(s, muts, Infinity)
          if (puedeComprimir(s)) s = comprimir(s)
          if (puedeRomperEscarcha(s)) s = romperEscarcha(s)
        }
        // FIN_INF de sim_capa3.py (a mano o con Memoria nv4); sin Memoria, también el óptimo a mano
        if (!enDefecto(s) && enInfinito(s) && (humano || memoria(s) >= 4)) {
          const lc = cristalesAlInfinito(s).log10(), tope = fusionInfinito(s) ? Infinity : REQ
          const x10 = Math.max(0, s.cristalesTotales.log10()) + Math.log10(CFG2.infinito_auto.multiplicar_x)
          // Con la Capa 4: antes de la primera Fundición, apenas este Infinito alcanza para fundir y, si no, el óptimo de play_arena: Cristales/s 0,01 (log10)
          // por debajo del mejor y 5 s después. En el simulador ese óptimo llega a los 24 s; en el juego la Energía sigue subiendo y no llega
          const r = lc - Math.log10(s.tiempoInfinito), pasado = c4 && ((!nF && lc >= REQ) || (r < optimo[0] - 0.01 && s.tiempoInfinito - optimo[1] > 5))
          if (r > optimo[0]) optimo = [r, s.tiempoInfinito]
          if (!infinitoRoto(s) || pasado || (nF && (lc >= tope || (s.tiempoInfinito >= C2.bot_infinito_s && lc >= x10))) || (!c4 && memoria(s) < 4 && enElOptimo(s))) {
            antes = s
            s = infinito(s)
            fin = true
            mirarTemple() // Cristal templado
          }
        }
        if (!fin && enDefecto(s)) { // abandona como en la Capa 2, con los minutos de la Capa 3
          const e = s.maxEnergia.log10()
          hist.push([t, e])
          while (hist.length > 1 && hist[1][0] <= t - DF.abandono_ventana_min * 60) hist.shift()
          if (s.tiempoInfinito >= DF.abandono_revisar_min * 60) {
            const ritmo = (e - hist[0][1]) / Math.max(1e-9, (t - hist[0][0]) / 60)
            const falta = metaLog10(def as DefectoId, n) - e
            if (ritmo <= 0 || falta / ritmo > DF.abandono_meta_max_min || s.tiempoInfinito >= DF.abandono_min * 60) {
              if (n > 1) reintentoT[`${def}${n}`] = s.fuego.tMax * DF.reintento_T_x
              s = abandonarDefecto(s)
              fin = abandono = true
            }
          }
        }
      }
      if (!fin) continue
      // ---- entre dos corridas (lo que sigue a play_arena en _simular)
      hist = []; optimo = [-Infinity, 0]
      if (def && !abandono && n > 1) {
        marca(`carga ${n} ${def}`); marca(`carga ${n}`, false)
        if (s.fuego.cargas.every((c) => c === CARGAS)) marca('cargas 5 completas', false)
      } else if (def && !abandono) defCtot[def] = Math.max(0, antes.cristalesTotales.log10())
      if (!abandono && n <= 1 && (!ultima || !def || ultimaDefecto)) { ultima = antes; ultimaDefecto = !!def } // para el desglose: mejor una corrida sin Defecto
      if (s.relicario.pendiente) s = elegirSola(s)
      if (!fusionAutomatica(s)) s = equiparMejores(fusionarTodo(s))
      s = conLogros(tienda(s, t, []))
      const m0 = Object.values(s.escarcha.mejoras).reduce((a, b) => a + b, 0)
      s = esquirlas(s, t, [], (w.escarcha ?? 0) > OBJ) // sin Fulgor si la escarcha ya pesa de más
      if (tieneFuego(s, 'frio') && Object.values(s.escarcha.mejoras).reduce((a, b) => a + b, 0) > m0) sentidas.push(t) // eternas: se sienten
      if (primero) { s = lupa(repartoBot(s), false); primero = false }
      // comprar: nodos de fuego (con el nodo en nv4), Horno y Óptica con Vidrio (lo más barato primero; el Espejo con una parte de
      // las Brasas), Geoda con las Brasas que sobran y Refrigerante con hasta la mitad de las Esquirlas
      for (let k = siguienteFuego(s); k && precioFuego(k, s) <= s.fuego.brasas && nivelRed(s, k) >= 4; k = siguienteFuego(s)) {
        s = conLogros(comprarFuego(s, k))
        marca(`fuego ${k}`)
      }
      for (;;) {
        const ops: { c: number; nombre: string; hacer: (x: State) => State }[] = MEJORAS_HORNO.map((k) => ({ c: costoHornoLog10(k, s.fuego.horno[k], s), nombre: `Horno ${k}`, hacer: (x: State) => mejorarHorno(x, k) }))
        for (const p of PIEZAS) {
          if (!piezaAbierta(s, p)) continue
          const c = costoPieza(s, p)
          if (c.brasas <= PU.optica.espejo.brasas_max_frac * s.fuego.brasas && (c.esquirlasLog10 === null || c.esquirlasLog10 <= lg(s.escarcha.esquirlas)))
            ops.push({ c: c.vidrioLog10, nombre: `optica ${p}`, hacer: (x: State) => comprarPieza(x, p) })
        }
        if (!tieneFuego(s, 'estratos') || !ops.length) break
        const o = ops.reduce((a, b) => (b.c < a.c ? b : a))
        if (o.c > s.fuego.vidrio.log10()) break
        const x = o.hacer(s)
        if (x === s) break
        s = x
        marca(o.nombre)
      }
      if (nivelOptica(s, 'espejo') && tieneFuego(s, 'compactacion')) s = apuntarEspejo(s, 'compactacion') // el bot copia Densidad ígnea
      const sig = siguienteFuego(s), guarda = sig ? precioFuego(sig, s) : 0
      while (s.escarcha.abierta && s.fuego.brasas - costoEsquirla(s, 'geoda') >= guarda) {
        s = comprarEsquirla(s, 'geoda')
        marca(`Esquirlas geoda nv${s.fuego.compras.geoda}`)
      }
      while (bot !== 'nunca_enfria' && puedeEnfriar(s) && costoRefrigeranteLog10(s.fuego.refrigerante) <= lg(s.escarcha.esquirlas) - Math.log10(2)) {
        s = comprarRefrigerante(s)
        marca(`Refrigerante nv${s.fuego.refrigerante}`)
      }
      if (c4) { const r = c4.entre(s, t, ultima); s = r.s; t = r.t; if (r.fin) break vuelta }
      if (calor()) { vueltas.push({ nF, t0, dur: t - t0 }); break vuelta }
      // ---- ¿fundir? en el tope, sin nodo de fuego pagable esperando su nv4; antes, las cargas que toquen
      const elegirSiguiente = () => {
        const [d, c] = elegir(s, quiereFundir, intentos)
        if (d) { intentos += c > 1 ? 1 : 0; s = entrarDefecto(s, d) }
      }
      if (!puedeFundir(s)) { elegirSiguiente(); continue }
      if (!nF) { vueltas.push({ nF, t0, dur: t - t0 }); continue vuelta } // la primera Fundición de la Capa 4, apenas se puede
      listoT ??= tv
      if (pendiente(s) && tv - listoT < FU.espera_fuego_max_min * 60) { elegirSiguiente(); continue }
      if (fusionInfinito(s) && brasasAlFundir(s) < FU.bot_multiplicar_x * s.fuego.brasasTotales && tv - listoT < FU.bot_espera_fusion_min * 60) { elegirSiguiente(); continue }
      quiereFundir = true
      if (elegir(s, true, intentos)[1] > 1) { elegirSiguiente(); continue }
      break
    }
    vueltas.push({ nF, t0, dur: t - t0 })
    // desglose al fundir: la Arena de la última corrida (sin la regla del Defecto), con la Red, los Estratos y la Escarcha de ahora
    const u = ultima ?? s
    const m: State = { ...s, ...Object.fromEntries(ARENA.map((k) => [k, u[k]])), defectos: { ...s.defectos, actual: '' } }
    w = pesos(fuentes(m))
    fts.push({ t, nF, w })
    const col = Math.max(w.colores ?? 0, w.cauce ?? 0)
    const ov = Math.max(...Object.entries(w).filter(([k]) => k !== 'colores' && k !== 'cauce').map(([, v]) => v))
    if (col > OBJ) wPila *= Math.min(0.85, OBJ / col)
    else if (ov > OBJ) wPila = Math.min(1, wPila / 0.85 + 0.05)
    sinEstratos = (w.presion ?? 0) > OBJ - PU.bot_margen_fuente
    sinEscarcha = (w.escarcha ?? 0) > OBJ - PU.bot_margen_fuente
    hielo = lados(s)
  }
  return { eventos: ev, sentidas, vueltas, fuentes: fts, s, t, usados }
}

/** chequear de sim_capa3.py: los hitos de pulido/ritmo.md (con "vueltas de 3–5 min"), la peor fuente desde la 2.ª vuelta y el hueco máximo. */
export function chequear(p: Partida2) {
  const ev = { ...p.eventos }
  const vs = 'Ignicion' in ev ? p.vueltas.slice(0, -1) : p.vueltas
  let i = vs.length
  while (i > 5 && vs[i - 1].dur <= 300) i--
  if (i < vs.length) ev['vuelta <= 5 min'] = vs[i].t0
  const filas = PU.objetivos.map(([nombre, a, b, clave]) => {
    const t = ev[clave]
    return { nombre, a, b, t, ok: t !== undefined && (a - C2.tolerancia_h) * H - 1 <= t && t <= (b + C2.tolerancia_h) * H + 1 }
  })
  let peor = { w: 0, k: '', nF: 0 }, peorSin2 = { w: 0, k: '', nF: 0 }
  for (const f of p.fuentes.slice(1)) for (const [k, w] of Object.entries(f.w)) {
    if (w > peor.w) peor = { w, k, nF: f.nF }
    if (f.nF !== 2 && w > peorSin2.w) peorSin2 = { w, k, nF: f.nF } // la 2.ª vuelta, excepción aceptada (pulido/ritmo.md)
  }
  const ts = [...p.sentidas].sort((a, b) => a - b)
  const hueco = ts.slice(1).reduce((m, x, j) => (x - ts[j] > m.d ? { d: x - ts[j], desde: ts[j] } : m), { d: 0, desde: 0 })
  return { filas, peor, peorSin2, hueco }
}

export const hm = (t: number) => { const m = Math.round(t / 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}` }

