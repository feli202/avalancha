// El bot de balance/sim_capa4.py jugando la Capa 4 entera con el núcleo real, desde la entrada hasta la Supernova: cada vuelta rehace las Capas 1–3
// con el bot de la Capa 3 (bot3.ts) y suma lo de la Capa 4 con las mismas reglas del simulador (comprar4, acomodar, bot_anti, bot_vacio, vuelta).
// Lo usa balance_capa4.test.ts, un worker por bot. En un Colapso el juego compra niveles estelares solo de nodos con su fuego prendido.
import CFG from '../balance/config_capa4.json'
import {
  CFG4, ELEMENTOS, MEJORAS_ADENTRO, MEJORAS_NEBULOSA, MEJORAS_VACIO, PIEZAS_TELESCOPIO, PLANETAS, RECOMPENSAS, acomodarOrbitas, apuntar, cambiarPapel, cifrasAlSalir,
  colapsar, comprarAdentro, comprarElemento, comprarEstelar, comprarNebulosa, costoAdentroLog10, costoElemento, costoEspacio, costoEstelar, costoNebulosaLog10, costoVacio,
  energiaVisita, entrarCapa4, entrarVacio, estadoInicial, elegirRegente, fuentesCanal, hayEstelar, hayMejoraEspacio, hayNebulosa, hayTelescopio, hayVacio,
  implosionar, masaAlColapsar, mejorarEspacio, mejorarVacio, lugarOscuro, nivelEspacio, nivelNebulosa, papelLleno, proximoColapso, proximoElemento, puedeAdentro, puedeComprarNebulosa,
  puedeImplosionar, puedeMejorarVacio, puedeSoltar, rebobinar, resonancias, salirVacio, soltarTiempo, supernova, techoTiempo, tick, tieneElemento, tieneEstelar, tieneFuego, topeEspacio,
  type MejoraEspacio, type State,
} from '../src/core'
import { conLogros } from './bot'
import { fuentes, jugar2, pesos } from './bot3'

export type Bot4 = 'normal' | 'sin_vacio' | 'sin_orbitas' | 'bucle' | 'acumula' | 'implota'
export const B = CFG.bot
export interface Partida4 {
  bot: Bot4; eventos: [t: number, nombre: string, nuevo: boolean][]; vueltas: { n: number; t0: number; dur: number; T: number; masa: number; fund: number; z: number }[]
  pesos: { t: number; T: Record<string, number>; fus: Record<string, number>; arena: Record<string, number> }[]; t: number; enVacio: number; s: { colapsos: number; masa: number; cifras: number; rad: number; gigantes: number; nubes: number; logros: string[] }
}

const NODOS_E = Object.keys(CFG4.estelar.nodos), MEJORAS = Object.keys(CFG4.mejoras).filter((k) => k[0] !== '_') as MejoraEspacio[]
const menor = <T extends { c: number; k: string }>(xs: T[]) => xs.reduce((a, b) => (b.c < a.c || (b.c === a.c && b.k < a.k) ? b : a))
const radianesDe = (e: number) => (e > 0 ? CFG4.vacio.rad_M * 10 ** (e / CFG4.vacio.rad_ordenes) : 0)

export function jugar4(bot: Bot4, tmax: number, vivo?: (linea: string) => void): Partida4 {
  const i0 = estadoInicial()
  let s = entrarCapa4({ ...i0, logros: Object.keys(RECOMPENSAS).filter((k) => k !== 'sinAmbar' && !(k in CFG4.logros)), fuego: { ...i0.fuego, tAct: 6000, tMax: 6000 } })
  const eventos: Partida4['eventos'] = [], vueltas: Partida4['vueltas'] = [], ps: Partida4['pesos'] = []
  let t = 0, tVacio = -Infinity, enVacioT = 0, ve = 0, nube = 0
  const ev = (nombre: string, nuevo = true, en = t) => { eventos.push([en, nombre, nuevo]); if (nuevo) vivo?.(`${bot} ${(en / 3600).toFixed(2)} h ${nombre}`) }
  /** Anota lo que cambió entre dos estados: elementos, cifras y logros. */
  const anotar = (a: State, b: State, en: number) => {
    for (let z = a.estrella.elementos; z < b.estrella.elementos; z++) ev(`elemento ${ELEMENTOS[z]}`, true, en)
    if (b.estrella.vacio.cifras > a.estrella.vacio.cifras) ev(`cifra ${b.estrella.vacio.cifras}`, true, en)
    for (const k of b.logros) if (k in CFG4.logros && !a.logros.includes(k)) ev(`logro ${k}`, true, en)
    return b
  }
  const acomodar = (x: State) => {
    if (bot === 'sin_orbitas') return regente(x)
    const y = acomodarOrbitas(x)
    for (const p of PLANETAS) if (y.estrella.orbitas[p].radio !== x.estrella.orbitas[p].radio) ev(`orbita ${p}`)
    if (resonancias(y).length > resonancias(x).length) ev('resonancia')
    return regente(y)
  }
  /** Planeta regente: el de más nivel, como el simulador. */
  const regente = (x: State) => { const p = PLANETAS.reduce((a, b) => (x.estrella.orbitas[b].xp > x.estrella.orbitas[a].xp ? b : a)); return p === x.estrella.regente ? x : elegirRegente(x, p) }
  /** comprar4: mejoras y niveles estelares con Masa solar, sin comerse el próximo elemento; la Nebulosa, con Vidrio. */
  const comprar4 = (x: State) => {
    x = acomodar(x)
    const z = x.estrella.elementos, prox = z >= 2 && z < ELEMENTOS.length ? costoElemento(z + 1) : 0
    for (;;) {
      const ops = [
        ...MEJORAS.filter((k) => hayMejoraEspacio(x, k) && !topeEspacio(x, k)).map((k) => ({ c: costoEspacio(k, nivelEspacio(x, k)), k: `m${k}`, hacer: () => mejorarEspacio(x, k) })),
        ...(hayEstelar(x) ? NODOS_E.filter((k) => !tieneEstelar(x, k) && tieneFuego(x, k) && !(k === 'defectos' && !x.estrella.vacio.cifras)).map((k) => ({ c: costoEstelar(k), k: `e${k}`, hacer: () => comprarEstelar(x, k) })) : []),
      ]
      if (!ops.length) break
      const o = menor(ops), m = x.estrella.masa
      if (o.c > m || (o.c > B.mejora_frac * prox && m - o.c < prox)) break
      const y = o.hacer()
      if (y === x) break
      x = y
      const k = o.k.slice(1)
      if (o.k[0] === 'e') ev(`estelar ${k}`)
      else { const n = nivelEspacio(x, k as MejoraEspacio); ev(`${k} nv${n}`, n === 1 || n === CFG4.mejoras[k as MejoraEspacio].max) }
    }
    while (hayNebulosa(x)) {
      const o = menor([...MEJORAS_NEBULOSA, ...(hayTelescopio(x) ? PIEZAS_TELESCOPIO : [])].map((k) => ({ c: costoNebulosaLog10(k, nivelNebulosa(x, k)), k })))
      if (!puedeComprarNebulosa(x, o.k)) break
      x = comprarNebulosa(x, o.k)
    }
    return conLogros(x)
  }
  /** Una visita a medias: sigue `dt` s de a `paso`, comprando lo de adentro apenas alcanza. */
  const adentro = (x: State, dt: number, paso = 5) => {
    for (let i = 0; i < dt; i += paso) {
      x = tick(x, Math.min(paso, dt - i))
      for (;;) {
        const o = MEJORAS_ADENTRO.filter((k) => puedeAdentro(x, k)).map((k) => ({ c: costoAdentroLog10(k, x.estrella.vacio.niveles[k]), k }))
        if (!o.length) break
        x = comprarAdentro(x, menor(o).k)
      }
    }
    return x
  }
  const soltar = (x: State) => (puedeSoltar(x) ? soltarTiempo(x) : x)
  /** entrar_vacio: `x` ya hizo los `tau` s adentro. */
  const salir = (x: State, tau: number) => {
    t += tau; enVacioT += tau; tVacio = t
    let y = anotar(x, salirVacio(soltar(x)), t)
    for (;;) {
      const o = menor(MEJORAS_VACIO.map((k) => ({ c: costoVacio(k, y.estrella.vacio.mejoras[k]), k })))
      if (!puedeMejorarVacio(y, o.k)) return conLogros(y)
      y = mejorarVacio(y, o.k)
      ev(`vacio ${o.k} nv${y.estrella.vacio.mejoras[o.k]}`, y.estrella.vacio.mejoras[o.k] === 1)
    }
  }
  const botVacio = (x: State) => {
    if (!hayVacio(x) || bot === 'sin_vacio') return x
    if (bot === 'bucle' || (bot === 'acumula' && tieneElemento(x, 'Cl') && x.estrella.espacio.guardado >= techoTiempo(x) - 1)) return salir(adentro(entrarVacio(x), 30), 30)
    if (bot === 'acumula' || t - tVacio < B.vacio_cada_min * 60) return x
    let y = entrarVacio(x), antes = 0, a300 = y
    for (const tau of [120, 300, 600, 900]) { // lo más corto que alcance para una cifra nueva
      y = adentro(y, tau - antes); antes = tau
      if (tau === 300) a300 = y
      if (cifrasAlSalir(soltar(y)) > x.estrella.vacio.cifras) return salir(y, tau)
    }
    return radianesDe(energiaVisita(soltar(a300))) > (1 + B.vacio_gana) * radianesDe(x.estrella.vacio.record) ? salir(a300, 300) : x
  }
  const botAnti = (x: State) => {
    if (bot === 'implota') return puedeImplosionar(x) ? salir(adentro(implosionar(entrarVacio(x)), 30), 30) : x
    return x.estrella.antiarena.antigranos >= CFG4.antiarena.implosion + CFG4.antiarena.rebobinar ? implosionar(x) : x
  }

  while (t < tmax && !supernova(s)) {
    const n = proximoColapso(s), t0 = t
    let tv = 0, mejor = [0, 0], proxima = t
    if (bot !== 'implota') s = rebobinar(s)
    const p = jugar2(15, tmax, undefined, 'normal', {
      inicio: conLogros(s), t,
      cada: (x, ahora, dt) => {
        t = ahora; tv += dt
        if (x.estrella.elementos !== s.estrella.elementos) anotar(s, x, t) // el Hidrógeno y el Helio llegan solos
        const y = comprarElemento(x)
        if (y !== x) x = acomodar(anotar(x, y, t))
        // La Materia oscura: el bot lee la curva al rato de aparecer cada nube y apunta con un poco de error
        const o = x.estrella.oscura
        if (o.n !== nube) { nube = o.n; ve = 0 }
        if (tieneElemento(x, 'V')) { ve += dt; if (ve >= B.oscura_demora_s && !nivelEspacio(x, 'seguimiento') && ve - dt < B.oscura_demora_s) x = apuntar(x, lugarOscuro(o.n) + B.oscura_error) }
        if (t >= proxima) { proxima = t + 15; if (papelLleno(x)) x = cambiarPapel(x) }
        return (s = x)
      },
      entre: (x, ahora, ultima) => {
        t = ahora
        x = botVacio(botAnti(comprar4(x)))
        const e = x.estrella
        if (supernova(x)) return { s: (s = x), t, fin: true }
        const m = masaAlColapsar(x), ritmo = m / (tv + B.colapso_extra_s)
        if (m > 0 && ritmo > mejor[0]) mejor = [ritmo, t]
        if (!(m > 0 && (e.masa + m >= costoElemento(Math.max(3, proximoElemento(x))) || ritmo < mejor[0] * 0.98 || t - mejor[1] > B.colapso_espera_s || tieneElemento(x, 'Cr')))) return { s: (s = x), t, fin: t >= tmax }
        // el desglose, con el Pozo activo y el Cometa lejos, como el simulador
        const d: State = { ...x, estrella: { ...e, cometa: CFG4.planetas.cometa.dura_min * 60 + 1, espacio: { ...e.espacio, reloj: 0 } } }
        const u = ultima && { ...x, energia: ultima.energia, granos: ultima.granos, caudal: ultima.caudal, colores: ultima.colores, cascada: ultima.cascada, compresiones: ultima.compresiones, mutaciones: ultima.mutaciones, coloresDesbloqueados: ultima.coloresDesbloqueados, defectos: { ...x.defectos, actual: '' as const } }
        ps.push({ t, T: pesos(fuentesCanal(d, 'T')), fus: pesos(fuentesCanal(d, 'fus')), arena: u ? pesos(fuentes(u)) : {} })
        vueltas.push({ n, t0, dur: tv, T: e.tVuelta, masa: m, fund: x.fuego.fundiciones, z: e.elementos })
        ev(`Colapso ${n}`, n === 1)
        const y = comprar4(conLogros(colapsar(x)))
        vivo?.(`${bot} C${n} ${(t / 3600).toFixed(2)} h, ${(tv / 60).toFixed(1)} min, ${x.fuego.fundiciones} Fund., +${m}, ${ELEMENTOS[e.elementos - 1] ?? '-'}, ${e.vacio.cifras} cifras`)
        return { s: (s = y), t, fin: true }
      },
    })
    // en la primera vuelta todo cuenta como nuevo (chequear): las Fundiciones, los fuegos, los Defectos
    vivo?.(`#${n} ` + JSON.stringify(Object.entries(p.eventos).map(([k, en]) => [k, +((en - t0) / 60).toFixed(1)])))
    if (n === 1) for (const [k, en] of Object.entries(p.eventos)) ev(`fuego ${k}`, false, en)
    if (p.t >= tmax) break
  }
  if (supernova(s)) ev('Supernova')
  const e = s.estrella
  return { bot, eventos, vueltas, pesos: ps, t, enVacio: enVacioT, s: { colapsos: e.colapsos, masa: e.masaTotal, cifras: e.vacio.cifras, rad: e.vacio.radTotal, gigantes: e.criticalidad.n, nubes: e.oscura.n, logros: s.logros.filter((k) => k in CFG4.logros) } }
}
