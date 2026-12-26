// Capa 4: mismo estado => misma Masa solar, misma Gravedad y misma producción que balance/sim_capa4.py (balance/ref_capa4.py escribe la referencia).
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  densidad, elegirRegente, avanzarOscura, espacioNuevo, estira, materiaOscura,
  avanzarGigantes, espera, implosionar, puedeImplosionar, rebobinar, tamano,
  costoEspacio, estadoPozo, picoDe, pulsoPozo, soltarTiempo, techoTiempo, type MejoraEspacio,
  MEJORAS_ADENTRO, MEJORAS_VACIO, comprarAdentro, costoAdentroLog10, costoVacio, entrarVacio, fuerzaVacio, mejorarVacio, precisionPi, salirVacio, type MejoraAdentro,
  PLANETAS, acomodarOrbitas, cometaCerca, nivelPlaneta, nivelReliquia, periodoOrbita, planetas, resonancias, velocidadPlaneta,
  brasasMemoria, costoNebulosaLog10, polvo, ritmoNebulosa, velocidadFusion, type CompraNebulosa, type TipoEstrella,
  CANALES, CFG4, fuentesCanal, DEFECTOS, ELEMENTOS, LISTA_HITOS, RECOMPENSAS, ablandar, avanzarNucleo, brasasAlFundir, canal, canalCon, colapsar, comprarElemento, costoElemento, cristalesAlInfinito, crecerEstratos, ecoTempleX, estadoInicial, hornoEncendido, masaColapso, partesV, produccion, puedeColapsar, redConFuego, tEquilibrio,
  tick, tieneHito, tMinima, tNucleo, tReq, vidrioLog10, type State,
} from '../src/core'
import { nuevosLogros } from '../src/ui/logros'
import REF from './fixtures/capa4_sim.json'

const base = estadoInicial()
/** Con el Pozo recargándose: la referencia lo mide aparte, activo y apagado. */
const i0: State = { ...base, estrella: { ...base.estrella, espacio: { ...base.estrella.espacio, reloj: CFG4.pozo.dura_s } } }
/** Iguales salvo redondeos (el simulador usa 0,30103 y 0,4771 por log10 de 2 y 3). */
const cerca = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b), `${a} vs ${b}`).toBeLessThanOrEqual(tol * Math.max(1, Math.abs(b)))

type Caso = (typeof REF.estados)[number]
/** El estado del juego que describe un caso de ref_capa4.py. */
function estado(c: Caso): State {
  const s: State = {
    ...i0, logros: Object.keys(RECOMPENSAS).filter((k) => k !== 'sinAmbar' && !(k in CFG4.logros)), // los que conserva el simulador; los de la Capa 4, aparte
    energia: Decimal.pow10(c.E), maxEnergia: Decimal.pow10(c.E), granos: 10 ** c.G, caudal: c.caudal, colores: c.colores, cascada: c.cascada, compresiones: c.compresiones, infinitos: 1,
    mutaciones: { caudal: c.mut[0], colores: c.mut[1], expansion: c.mut[2], cascada: c.mut[3] },
    red: redConFuego({ ...i0.red, ...(c.red as Record<string, number>) }, c.fuegos), // un nodo de fuego está en nv4
    cristales: Decimal.pow10(c.Ctot), cristalesTotales: Decimal.pow10(c.Ctot),
    estratos: { ...i0.estratos, abiertos: c.sk ? 8 : 0, s: i0.estratos.s.map(() => c.sk) },
    estrella: { ...i0.estrella, encendida: true, masa: c.masa, masaTotal: c.masa },
    fuego: { ...i0.fuego, brasasTotales: c.Btot, fundiciones: c.nF, nodos: c.fuegos, temple: c.temple, vuelta: c.vuelta, cargas: i0.fuego.cargas.map(() => 1), repartos: i0.fuego.repartos.map(() => [1, 0, 0, 0, 0]) },
  }
  const T = c.nF ? tEquilibrio(s) : s.fuego.tAct // antes de la primera Fundición no hay calor
  return { ...s, fuego: { ...s.fuego, tAct: T, tMax: T } }
}

describe('contra sim_capa4.py', () => {
  it('Temperatura que pide cada Colapso', () => { for (const c of REF.requisito) cerca(tReq(c.n), c.T) })
  it('Masa solar de cada Colapso, según cuánto se pasa', () => { for (const c of REF.masa) cerca(masaColapso(c.n, c.T), c.masa) })
  it('Gravedad de cada canal, con y sin tope', () => { for (const c of REF.gravedad) for (const k of CANALES) cerca(canalCon(c.masa, k), c[k]) })
  it('el tope blando de cada fuente de la Arena', () => { for (const c of REF.blando) cerca(ablandar(c.x), c.y) })
  it.each(REF.estados.map((c) => [c.nombre, c] as const))('%s: mismo estado, mismos números', (_, c) => {
    const s = estado(c)
    cerca(s.fuego.tMax, c.T)
    const p = partesV(s)
    for (const k of Object.keys(p) as (keyof typeof p)[]) cerca(ablandar(p[k]), c.partes[k], 1e-4)
    cerca(produccion(s).log10(), c.produccion, 1e-4)
    if (c.cristales !== null) cerca(cristalesAlInfinito(s).log10(), c.cristales, 1e-6)
    cerca(brasasAlFundir(s), c.brasas)
    if (c.vidrio === null) expect(hornoEncendido(s)).toBe(false)
    else cerca(vidrioLog10(s), c.vidrio)
    cerca(tNucleo(s), c.Tn)
    for (const { n, masa } of c.colapso) {
      const t = { ...s, estrella: { ...s.estrella, colapsos: n - 1 } }
      expect(puedeColapsar(t)).toBe(masa > 0)
      expect(colapsar(t).estrella).toEqual(masa ? { ...s.estrella, colapsos: n, masa: c.masa + masa, masaTotal: c.masa + masa, brasasAntes: c.Btot, tAntes: tNucleo(t) } : t.estrella)
    }
  })
  it('el Núcleo: mismo paso de fusión, con la mínima, la velocidad y el costo de cada elemento', () => {
    for (const c of REF.nucleo) {
      const estrella = { ...i0.estrella, encendida: true, elementos: c.de, fusion: c.fusion, tRecord: c.tRecord, masa: c.masa, cometa: 1e3 } // con el Cometa lejos
      const T = c.T / 10 ** canal({ ...i0, estrella }, 'T') // c.T es la del Núcleo, y desde el Fósforo la luz ya la sube
      const s: State = { ...i0, fuego: { ...i0.fuego, tAct: T, tMax: T, pico: T }, estrella }
      const t = comprarElemento(avanzarNucleo(s, c.dt)).estrella // el simulador compra solo; en el juego, el jugador
      expect([c, t.elementos, t.masa]).toEqual([c, c.z, c.masaDespues])
      cerca(t.fusion, c.fusion < 1 ? Math.min(1, c.fusionDespues) : c.fusionDespues)
    }
  })
  it('lo que da cada elemento en las Capas 1–3', () => {
    expect(ELEMENTOS).toEqual(REF.elementos.map((c) => c.s))
    let s: State = { ...i0, infinitos: 1, estrella: { ...i0.estrella, encendida: true, masa: 1e9, masaTotal: 0 } }
    for (const c of REF.elementos) {
      s = c.z === 1 ? avanzarNucleo(s, 1) : comprarElemento({ ...s, estrella: { ...s.estrella, fusion: 1 } })
      const da = (t: State) => ({ z: t.estrella.elementos, s: c.s, red: t.red, fuego: [...t.fuego.nodos].sort(), defectos: [...t.defectos.completos].sort(), hitos: LISTA_HITOS.filter((h) => tieneHito(t, h)).sort(), temple_x: ecoTempleX(t), estratos: crecerEstratos(t, 0, 0).abiertos })
      expect(da(s)).toEqual(c) // al fabricarlo…
      expect(da(colapsar({ ...s, fuego: { ...s.fuego, tMax: 1e9 } }))).toEqual(c) // …y al empezar la vuelta siguiente
    }
    expect(DEFECTOS.length).toBe(8)
  })
  it('Nebulosa, Telescopio y niveles estelares: mismos canales, mismo Polvo, mismos costos', () => {
    for (const c of REF.estelares) {
      const estrella: State['estrella'] = { ...i0.estrella, encendida: true, masaTotal: c.masa, elementos: 14, neb: c.neb, nebulosa: c.nebm, telescopio: c.tel, estelar: c.estelar, tipo: c.tipo as TipoEstrella, brasasAntes: c.eco }
      const s = { ...i0, estrella }
      for (const k of ['prod', 'T', 'fus', 'calor', 'masa'] as const) cerca(canal(s, k), c.canales[k])
      cerca(polvo(s), c.polvo); cerca(ritmoNebulosa(s), c.crece); cerca(brasasMemoria(s), c.memoria)
      cerca(velocidadFusion({ ...s, fuego: { ...s.fuego, tAct: 1e9 } }), CFG4.nucleo.T_x_max * 10 ** c.canales.fus)
    }
    for (const c of REF.costosNebulosa) cerca(costoNebulosaLog10(c.k as CompraNebulosa, c.nivel), c.costo)
  })
  it('los planetas: período, resonancias, velocidad, nivel y lo que empujan, con y sin Cometa', () => {
    const porPlaneta = <T>(f: (i: number) => T) => Object.fromEntries(PLANETAS.map((p, i) => [p, f(i)])) as Record<(typeof PLANETAS)[number], T>
    for (const c of REF.planetas) {
      const estrella: State['estrella'] = { ...i0.estrella, encendida: true, masa: 10, masaTotal: 1e5, elementos: c.z, neb: c.neb, nebulosa: c.nebm, telescopio: c.tel, cometa: 1e3,
        orbitas: porPlaneta((i) => ({ xp: (c.horas[i] ?? 0) * 3600, radio: c.radios[i] ?? 4, quieta: 0 })), hereda: porPlaneta((i) => c.hereda[i] ?? 0) }
      const s = { ...i0, estrella }
      expect(planetas(s).length).toBe(c.cada.length)
      planetas(s).forEach((p, i) => {
        const q = c.cada[i]
        cerca(periodoOrbita(estrella.orbitas[p].radio), q.periodo); cerca(velocidadPlaneta(s, p), q.vel)
        expect([resonancias(s).filter((r) => r.includes(p)).length, nivelPlaneta(s, p), nivelReliquia(s, p)]).toEqual([q.resonancias, q.nivel, q.nivelReliquia])
      })
      cerca(polvo(s), c.polvo)
      const pasa = { ...s, estrella: { ...estrella, cometa: 0 } }
      for (const k of ['prod', 'bras', 'T', 'fus', 'calor', 'masa'] as const) { cerca(canal(s, k), c.canales[k]); if (c.z >= 20) cerca(canal(pasa, k), c.conCometa[k]) }
      expect([cometaCerca(pasa), cometaCerca(s)]).toEqual([c.z >= 20, false])
      // El Argón arma la misma cadena que el bot; una que el jugador ya encadenó entera la deja como está.
      const a = acomodarOrbitas(s).estrella, encadenada = c.cada.length > 1 && resonancias(s).length >= c.cada.length - 1
      expect([a.masa, planetas(s).map((p) => a.orbitas[p].radio)]).toEqual(encadenada ? [10, c.radios] : [c.masa, c.acomodada])
    }
  })
  it('el Vacío: misma energía de la visita, mismos Radianes, decimales, mejoras y bonus de afuera', () => {
    for (const c of REF.costosVacio) cerca(costoAdentroLog10(c.k as MejoraAdentro, c.nivel), c.log10)
    for (const c of REF.vacio) {
      const estrella: State['estrella'] = { ...i0.estrella, encendida: true, masaTotal: 5e4, elementos: c.z, estelar: c.estelar, cometa: 1e3, espacio: { ...i0.estrella.espacio, guardado: c.guardado, niveles: { ...i0.estrella.espacio.niveles, criticalidad: c.criticalidad, papel: 1 } }, antiarena: { ...i0.estrella.antiarena, antigranos: c.implota ? CFG4.antiarena.implosion : 0 }, vacio: { ...i0.estrella.vacio, cifras: c.cifras, mejoras: c.mejoras, radTotal: c.radTotal, record: c.record } }
      let s = entrarVacio({ ...i0, estrella })
      cerca(fuerzaVacio(s), c.fuerza)
      if (c.implota) s = implosionar(s)
      for (let t = 0; t < c.tau; t += 5) { // como el bot: de a 5 s, y compra lo más barato apenas alcanza
        s = tick(s, 5)
        for (;;) {
          const n = s.estrella.vacio.niveles, k = MEJORAS_ADENTRO.filter((m) => n[m] < CFG4.vacio.adentro.max).sort((a, b) => costoAdentroLog10(a, n[a]) - costoAdentroLog10(b, n[b]))[0]
          const b = k ? comprarAdentro(s, k) : s
          if (b === s) break
          s = b
        }
      }
      cerca(s.estrella.vacio.total, c.energia); cerca(precisionPi(s), c.precision)
      cerca(s.estrella.criticalidad.visita, c.despues.gigantes); expect(s.estrella.antiarena.antigranos).toBe(c.despues.antigranos)
      s = salirVacio(soltarTiempo(s)) // el bot suelta al salir; sin el Cloro no hay nada que soltar
      for (;;) {
        const n = s.estrella.vacio.mejoras, k = [...MEJORAS_VACIO].sort((a, b) => costoVacio(a, n[a]) - costoVacio(b, n[b]))[0], b = mejorarVacio(s, k)
        if (b === s) break
        s = b
      }
      const v = s.estrella.vacio, d = c.despues
      cerca(v.rad, d.rad, 1e-6); cerca(v.radTotal, d.radTotal); cerca(v.record, d.record)
      expect([v.cifras, v.mejoras]).toEqual([d.cifras, d.mejoras])
      for (const k of ['prod', 'T', 'fus'] as const) cerca(canal(s, k), c.canales[k])
    }
  })
  it('el espacio-tiempo: mismo pulso, mismo techo, mismo pico y lo mismo en cada canal', () => {
    for (const c of REF.costosEspacio) { cerca(costoEspacio(c.k as MejoraEspacio, c.nivel), c.costo); expect(CFG4.mejoras[c.k as MejoraEspacio].max).toBe(c.max) }
    for (const c of REF.suelta) cerca(picoDe(c.s), c.pico)
    for (const c of REF.espacio) {
      const en = (reloj: number): State => ({ ...i0, estrella: { ...i0.estrella, encendida: true, masaTotal: 1e5, elementos: c.z, cometa: 1e3, espacio: { reloj, guardado: 0, niveles: { ...i0.estrella.espacio.niveles, ...c.niveles } } } })
      const p = pulsoPozo(en(0))
      cerca(p.dura, c.dura); cerca(p.recarga, c.recarga); cerca(techoTiempo(en(0)), c.techo)
      for (const [t, activo] of c.activo as [number, boolean][]) {
        const s = en(t)
        expect([t, estadoPozo(s).activo]).toEqual([t, activo])
        for (const k of ['prod', 'T', 'fus'] as const) cerca(canal(s, k), (activo ? c.prendido : c.apagado)[k])
      }
    }
  })
  it('la Criticalidad: caen las mismas gigantes, del mismo tamaño, y la implosión trae la que sigue', () => {
    for (const c of REF.gigantes) { cerca(espera(c.n), c.espera); cerca(tamano(c.n), c.tamano) }
    for (const c of REF.criticalidad) {
      let s: State = { ...i0, estrella: { ...i0.estrella, encendida: true, masaTotal: 1e5, elementos: c.z, cometa: 1e3, espacio: { ...i0.estrella.espacio, reloj: 100, niveles: { ...i0.estrella.espacio.niveles, criticalidad: c.nivel, papel: 1 } } } }
      for (const p of c.pasos) {
        s = avanzarGigantes(s, p.dt)
        expect(puedeImplosionar(s)).toBe(p.implosiono)
        s = implosionar(s)
        const { criticalidad: k, antiarena: a } = s.estrella
        expect([k.n, a.antigranos]).toEqual([p.n, p.antigranos])
        cerca(k.falta, p.falta, 1e-6); cerca(k.vuelta, p.vuelta); cerca(a.centro, p.centro); cerca(canal(s, 'masa'), p.masa)
      }
    }
  })
  it('los niveles estelares que dependen de cómo va la vuelta: mismos canales, misma Nebulosa y misma velocidad de los planetas', () => {
    for (const c of REF.vivos) {
      const s: State = { ...i0, compresiones: c.compresiones, fuego: { ...i0.fuego, nodos: ['frio'], enfriando: c.enfria }, estrella: { ...i0.estrella, encendida: true, masaTotal: 1e5, elementos: c.z, cometa: 1e3, neb: 30,
        estelar: Object.keys(CFG4.estelar.nodos).filter((k) => k !== 'mutacion_plus'), tVuelta: c.tVuelta, tAntes: c.tAntes,
        orbitas: Object.fromEntries(PLANETAS.map((p, i) => [p, { xp: (c.horas[i] ?? 0) * 3600, radio: 2 ** ((2 * i) / 3), quieta: c.quieta }])) as State['estrella']['orbitas'], vacio: { ...i0.estrella.vacio, cifras: c.cifras, halo: c.halo },
        criticalidad: { ...i0.estrella.criticalidad, vuelta: c.gigantes, visita: c.gigantes, anterior: c.antes }, antiarena: { ...i0.estrella.antiarena, implosiones: c.implosiones }, espacio: { ...i0.estrella.espacio, niveles: { ...i0.estrella.espacio.niveles, criticalidad: c.criticalidad } } } }
      const regente = planetas(s).reduce((a, b) => (nivelPlaneta(s, b) > nivelPlaneta(s, a) ? b : a)), t = elegirRegente(s, regente) // el simulador elige el de más nivel
      cerca(densidad(t), c.D); cerca(ritmoNebulosa(t), c.crece)
      for (const k of ['T', 'fus', 'masa', 'vid'] as const) cerca(canal(t, k), c.canales[k])
      planetas(t).forEach((p, i) => cerca(velocidadPlaneta(t, p), c.vel[i]))
    }
  })
  it('Rebobinar: las mismas Brasas, solas y con Memoria cósmica', () => {
    for (const c of REF.rebobinar) {
      const s: State = { ...i0, estrella: { ...i0.estrella, encendida: true, elementos: 21, estelar: c.estelar, brasasAntes: c.brasasAntes, antiarena: { ...i0.estrella.antiarena, antigranos: c.antigranos }, espacio: { ...i0.estrella.espacio, niveles: { ...i0.estrella.espacio.niveles, rebobinar: c.nivel } } } }
      const r = rebobinar(s)
      expect([r !== s, r.estrella.antiarena.antigranos]).toEqual([c.si, c.quedan])
      cerca(brasasMemoria(r), c.brasas)
    }
  })
  it('la Materia oscura: mismas nubes, misma cantidad y lo mismo sobre el Pozo y las resonancias', () => {
    for (const c of REF.oscura) {
      let s: State = { ...i0, estrella: { ...i0.estrella, encendida: true, masaTotal: 1e5, elementos: c.z, cometa: 1e3, orbitas: { cauce: { xp: 20 * 3600, radio: 1, quieta: 0 }, cascada: { xp: 14 * 3600, radio: 2 ** (2 / 3), quieta: 0 }, mutaciones: { xp: 6 * 3600, radio: 2 ** (4 / 3), quieta: 0 } },
        espacio: { reloj: 0, guardado: 0, niveles: { ...i0.estrella.espacio.niveles, oscura: c.detectores, seguimiento: c.seguimiento } } } }
      for (const p of c.pasos) {
        s = avanzarOscura({ ...s, estrella: { ...s.estrella, oscura: { ...s.estrella.oscura, mira: p.mira } } }, p.dt)
        expect(s.estrella.oscura.n).toBe(p.n)
        cerca(s.estrella.oscura.queda, p.queda); cerca(s.estrella.oscura.junta, p.junta); cerca(materiaOscura(s), p.materia); cerca(velocidadPlaneta(s, 'cauce'), p.vel)
        for (const k of ['prod', 'T', 'fus'] as const) cerca(canal(s, k), p.prendido[k])
      }
    }
  })
  it('la Expansión: rinde lo mismo, agranda lo mismo y pesa lo mismo en el Polvo y en el Vacío', () => {
    for (const c of REF.expansion) {
      const s: State = { ...i0, estrella: { ...i0.estrella, encendida: true, masaTotal: 1e5, elementos: c.z, cometa: 1e3, neb: 30, expansion: c.segundos, orbitas: { cauce: { xp: 20 * 3600, radio: 1, quieta: 0 }, cascada: { xp: 14 * 3600, radio: 2, quieta: 0 }, mutaciones: { xp: 6 * 3600, radio: 5, quieta: 0 } },
        vacio: { ...i0.estrella.vacio, cifras: c.cifras }, espacio: { ...i0.estrella.espacio, reloj: 100, niveles: { ...i0.estrella.espacio.niveles, hubble: c.hubble } } } }
      cerca(espacioNuevo(s), c.nuevo); cerca(estira(s), c.estira); cerca(polvo(s), c.polvo); cerca(fuerzaVacio(s), c.fuerza)
      for (const k of ['prod', 'T', 'fus'] as const) cerca(canal(s, k), c.canales[k])
    }
  })
  it('los logros: se cumplen los mismos y suman lo mismo a cada canal', () => {
    for (const c of REF.logros) {
      const e = i0.estrella, radios = (c.radios as number[]).concat([4, 4, 4]), nodos = Object.keys(CFG4.estelar.nodos).slice(0, c.estelar)
      const s: State = { ...i0, estrella: { ...e, encendida: true, colapsos: c.colapsos, elementos: c.z, estelar: nodos, expansion: c.expansion, vacio: { ...e.vacio, cifras: c.cifras }, oscura: { ...e.oscura, n: c.nubes },
        criticalidad: { ...e.criticalidad, n: c.gigantes }, orbitas: { cauce: { xp: 0, radio: radios[0], quieta: 0 }, cascada: { xp: 0, radio: radios[1], quieta: 0 }, mutaciones: { xp: 0, radio: radios[2], quieta: 0 } } } }
      const tiene = nuevosLogros(s, 0, {}, true).filter((k) => k in CFG4.logros)
      expect(tiene.sort()).toEqual(c.tiene)
      for (const k of ['prod', 'cris', 'bras', 'T', 'calor', 'vid', 'fus', 'masa'] as const) cerca(fuentesCanal({ ...s, logros: tiene }, k).logros, (c.canales as Record<string, number>)[k] ?? 0)
    }
  })
  it('el config tiene los 26, con su mínima, sus minutos y su costo', () => {
    for (const k of ['T_min', 'min', 'costo'] as const) expect(CFG4.nucleo[k].length).toBe(ELEMENTOS.length)
    expect([1, 2, 3].map(costoElemento)).toEqual([0, 0, CFG4.nucleo.costo[2]])
    for (let z = 2; z <= 26; z++) expect(tMinima(z)).toBeGreaterThanOrEqual(tMinima(z - 1))
  })
  it('sin entrar a la Capa 4, la Gravedad no da nada', () => { for (const k of CANALES) expect(canal(i0, k)).toBe(0) })
})
