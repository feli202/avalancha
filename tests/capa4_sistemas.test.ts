// Capa 4: nivel estelar, Nebulosa y Telescopio dentro de la partida. Los números contra el simulador están en capa4_sim.test.ts.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  avanzarPlanetas, comprimir, entrarVacio, estableX, moverOrbita, salirVacio, CFG4, MEJORAS_NEBULOSA, NODOS, NODOS_FUEGO, canal, colapsar, comprarEstelar, comprarNebulosa, costoEstelar, costoNebulosaLog10, elegirTipo, estadoInicial,
  fuentesCanal, fundir, horizonteX, infinito, polvo, puedeComprarEstelar, puedeComprarNebulosa, tNucleoRecord, tReq, tick, type State,
} from '../src/core'
import { es } from '../src/strings/es'
import { en } from '../src/strings/en'
import { CONSTELACION } from '../src/ui/constelacion'
import { LINEA_DE_COLOR, aClaridad, arenaDeLuz, pasoT, piel } from '../src/capas/capa4/render/piel'
import { deserializar, serializar } from '../src/guardado/guardado'

const i0 = estadoInicial()
const con = (e: Partial<State['estrella']>, x: Partial<State> = {}): State => ({ ...i0, ...x, estrella: { ...i0.estrella, encendida: true, ...e } })
const fuego = (x: Partial<State['fuego']>) => ({ ...i0.fuego, ...x })
const TODOS = fuego({ nodos: [...NODOS_FUEGO] })
const vuelta = (s: State) => deserializar(serializar({ estado: s, guardadoEn: 1, vistos: {}, record: 0, logros: {} }))!.estado

describe('nivel estelar (Carbono)', () => {
  const rico = con({ elementos: 6, masa: 1e9, masaTotal: 1e9 }, { fuego: TODOS })
  it('pide el Carbono, el fuego del nodo y la Masa solar, y se compra una vez', () => {
    expect(puedeComprarEstelar(rico, 'ruptura')).toBe(true)
    expect(puedeComprarEstelar(con({ elementos: 5, masa: 1e9 }, { fuego: TODOS }), 'ruptura')).toBe(false)
    expect(puedeComprarEstelar(con({ elementos: 6, masa: 1e9 }), 'ruptura')).toBe(false)
    expect(puedeComprarEstelar(con({ elementos: 6, masa: 0.5 }, { fuego: TODOS }), 'ruptura')).toBe(false)
    const s = comprarEstelar(rico, 'ruptura')
    expect([s.estrella.masa, s.estrella.estelar, comprarEstelar(s, 'ruptura') === s]).toEqual([1e9 - costoEstelar('ruptura'), ['ruptura'], true])
  })
  it('se venden los 25, y cada uno tiene su efecto y su texto en los dos idiomas', () => {
    const todos = Object.keys(NODOS).reduce(comprarEstelar, rico)
    expect([...todos.estrella.estelar].sort()).toEqual(Object.keys(NODOS).sort())
    for (const id of Object.keys(NODOS)) {
      const q = CFG4.estelar.nodos[id]
      expect([id, !!(q.x || q.tipos || q.sistema), !!es.vacio.constelacion.niveles[id], !!en.vacio.constelacion.niveles[id]]).toEqual([id, true, true, true])
    }
  })
  it('Disco de acreción: cada Compresión hace crecer la Nebulosa', () => {
    const s = con({ elementos: 6, estelar: ['sedimentacion'] }, { energia: new Decimal('1e9'), maxEnergia: new Decimal('1e9') })
    expect(comprimir(s).estrella.neb).toBeCloseTo(CFG4.estelar.nodos.sedimentacion.x! / 3600, 12)
    expect(comprimir({ ...s, estrella: { ...s.estrella, estelar: [] } }).estrella.neb).toBe(0)
  })
  it('Órbita estable: mover el planeta la vuelve a ×1, y quieto llega al tope', () => {
    const tope = 1 + CFG4.estelar.nodos.inercia.x!, s = avanzarPlanetas(con({ elementos: 6, masa: 9, estelar: ['inercia'] }), 7200), m = moverOrbita(s, 'cauce', 2)
    expect([estableX(s, 'cauce'), estableX(m, 'cauce'), estableX(m, 'cascada')]).toEqual([tope, 1, tope])
  })
  it('Radiación de Hawking: dura lo que duró la visita, con tope, y corre solo afuera', () => {
    const { x, max_s } = CFG4.estelar.nodos.abismo, visita = (seg: number) => salirVacio(tick(entrarVacio(con({ elementos: 11, estelar: ['abismo'] })), seg))
    expect([visita(40).estrella.vacio.halo, visita(5000).estrella.vacio.halo]).toEqual([40, max_s])
    const s = visita(40)
    expect(fuentesCanal(s, 'T').estelar - fuentesCanal(tick(s, 41), 'T').estelar).toBeCloseTo(Math.log10(x!), 9)
    expect(tick(entrarVacio(s), 20).estrella.vacio.halo).toBe(40)
  })
  it('adentro del Vacío no se puede colapsar: la vuelta está en pausa', () => {
    const s = con({ elementos: 21, tVuelta: 1e9 }), d = entrarVacio(s)
    expect([colapsar(d) === d, colapsar(salirVacio(d)).estrella.colapsos]).toEqual([true, 1])
  })
  it('Eco de luz, Réplicas y Rebote: el Colapso guarda la vuelta anterior y cuenta de nuevo', () => {
    const c = colapsar(con({ elementos: 21, tVuelta: 1e9, criticalidad: { ...i0.estrella.criticalidad, vuelta: 6 }, antiarena: { ...i0.estrella.antiarena, implosiones: 3 } })).estrella
    expect([c.tAntes, c.criticalidad.anterior, c.criticalidad.vuelta, c.antiarena.implosiones]).toEqual([1e9, 6, 0, 0])
  })
  it('una partida beta de antes carga con lo que falta: Eco de luz ya sabe lo que pidió su último Colapso', () => {
    const p = JSON.parse(serializar({ estado: con({ elementos: 21, colapsos: 5, masaTotal: 500, tVuelta: 10 }), guardadoEn: 1, vistos: {}, record: 0, logros: {} })), e = p.estado.estrella
    delete e.tAntes; delete e.regente; delete e.criticalidad.anterior; delete e.antiarena.implosiones; delete e.vacio.halo; delete e.vacio.segundos
    for (const k in e.orbitas) delete e.orbitas[k].quieta
    const s = deserializar(JSON.stringify(p))!.estado.estrella
    expect([s.tAntes, s.regente, s.criticalidad.anterior, s.antiarena.implosiones, s.vacio.halo, s.orbitas.cauce.quieta]).toEqual([tReq(5), 'cauce', 0, 0, 0, 0])
  })
  it('cada uno calienta el Núcleo y algunos empujan lo suyo; quedan después de colapsar', () => {
    const s = con({ estelar: ['estratos', 'cascada_plus'] })
    expect(fuentesCanal(s, 'T').estelar).toBeCloseTo(2 * CFG4.estelar.por_nodo)
    expect([canal(s, 'fus'), canal(s, 'calor')]).toEqual([CFG4.estelar.nodos.estratos.x, CFG4.estelar.nodos.cascada_plus.x])
  })
  it('Horizonte de sucesos: los Cristales entran por segundo, sin hacer Infinito', () => {
    const base = infinito(con({}, { energia: new Decimal('1.8e308'), maxEnergia: new Decimal('1.8e308') }))
    const s = { ...base, estrella: { ...base.estrella, estelar: ['ruptura'] } }
    expect(horizonteX(s)).toBe(CFG4.estelar.nodos.ruptura.x)
    expect(tick(base, 10).cristales.eq(base.cristales)).toBe(true)
    expect(tick(s, 10).cristales.gt(s.cristales)).toBe(true)
  })
  it('Evolución estelar: el tipo elegido vale desde el próximo Colapso', () => {
    expect(elegirTipo(con({}), 'enana').estrella.tipoProximo).toBe('supergigante') // sin el nodo, no
    const caliente = con({ estelar: ['mutacion_plus'], tVuelta: 1e9 }, { fuego: fuego({ tAct: 1e9, tMax: 1e9 }) })
    const s = elegirTipo(caliente, 'enana')
    expect([s.estrella.tipo, s.estrella.tipoProximo]).toEqual(['supergigante', 'enana'])
    const c = colapsar(s)
    expect([c.estrella.colapsos, c.estrella.tipo, c.estrella.estelar]).toEqual([1, 'enana', ['mutacion_plus']])
    expect(canal(c, 'fus')).toBe(CFG4.estelar.nodos.mutacion_plus.tipos!.enana.fus)
  })
  it('Memoria cósmica: la primera Fundición de la vuelta suma Brasas de la anterior', () => {
    const lista = { ...i0, cristales: new Decimal('1e320'), cristalesTotales: new Decimal('1e320'), infinitos: 5 }
    const da = (estelar: string[]) => fundir(con({ estelar, brasasAntes: 1e40 }, lista)).fuego.brasasTotales
    expect(da(['memoria']) - da([])).toBeCloseTo(Math.floor(10 ** (40 * CFG4.estelar.nodos.memoria.x!)))
  })
})

describe('Nebulosa (Boro) y Telescopio (Silicio)', () => {
  const V = Decimal.pow10(200)
  it('crece sola desde el Boro y no se pierde al colapsar', () => {
    expect(tick(con({ elementos: 4 }), 3600, false).estrella.neb).toBe(0)
    const s = tick(con({ elementos: 5, tVuelta: tReq(1) }, { fuego: fuego({ tAct: 1e9, tMax: 1e9 }) }), 3600, false)
    expect(s.estrella.neb).toBeCloseTo(1)
    expect(polvo(s)).toBeGreaterThan(0)
    expect(colapsar(s).estrella.neb).toBeCloseTo(1)
  })
  it('las mejoras se pagan con Vidrio; el Telescopio espera al Silicio', () => {
    const s = con({ elementos: 5, neb: 4 }, { fuego: fuego({ vidrio: V }) })
    expect(MEJORAS_NEBULOSA.filter((k) => puedeComprarNebulosa(s, k))).toEqual(['condensacion', 'brillo', 'acrecion'])
    expect(puedeComprarNebulosa(s, 'espejo')).toBe(false)
    expect(puedeComprarNebulosa(con({ elementos: 14 }, { fuego: fuego({ vidrio: V }) }), 'espejo')).toBe(true)
    const justo = Decimal.pow10(costoNebulosaLog10('brillo', 0)), c = comprarNebulosa({ ...s, fuego: fuego({ vidrio: justo }) }, 'brillo')
    expect([c.estrella.nebulosa.brillo, c.fuego.vidrio.toNumber(), comprarNebulosa(c, 'brillo') === c]).toEqual([1, 0, true])
    expect(fuentesCanal(c, 'T').nebulosa).toBeGreaterThan(fuentesCanal(s, 'T').nebulosa)
  })
})

describe('guardado', () => {
  it('va y vuelve entero', () => {
    const e = { neb: 7.5, nebulosa: { condensacion: 3, brillo: 2, acrecion: 0 }, telescopio: { espejo: 1, placa: 4 }, estelar: ['ruptura', 'memoria'], tipo: 'gigante' as const, tipoProximo: 'enana' as const, brasasAntes: 5e9, tVuelta: 9000 }
    expect(vuelta(con({ elementos: 14, ...e })).estrella).toMatchObject(e)
  })
  it('una partida beta del prompt anterior, sin estos campos, arranca en cero', () => {
    const s = con({ elementos: 8, masa: 20, masaTotal: 90, colapsos: 3, tRecord: 9000 }), t = JSON.parse(serializar({ estado: s, guardadoEn: 1, vistos: {}, record: 0, logros: {} }))
    const quitar = (o: any): void => { if (o && typeof o === 'object') for (const k of Object.keys(o)) if (['neb', 'nebulosa', 'telescopio', 'estelar', 'tipo', 'tipoProximo', 'brasasAntes', 'tVuelta'].includes(k)) delete o[k]; else quitar(o[k]) }
    quitar(t)
    const r = deserializar(JSON.stringify(t))!.estado
    expect(r.estrella).toMatchObject({ elementos: 8, masa: 20, neb: 0, estelar: [], tipo: 'supergigante', tipoProximo: 'supergigante', brasasAntes: 0, nebulosa: { condensacion: 0, brillo: 0, acrecion: 0 }, telescopio: { espejo: 0, placa: 0 } })
    expect(tNucleoRecord(r)).toBeGreaterThanOrEqual(9000)
  })
  it('un guardado editado no deja nodos inventados ni niveles imposibles', () => {
    const r = vuelta(con({ estelar: ['ruptura', 'ruptura', 'nada'], tipo: 'agujero' as never, neb: -5, nebulosa: { condensacion: -3, brillo: 1.5, acrecion: 0 } }))
    expect([r.estrella.estelar, r.estrella.tipo, r.estrella.neb]).toEqual([['ruptura'], 'supergigante', 0])
    for (const x of Object.values(r.estrella.nebulosa)) expect(Number.isInteger(x) && x >= 0).toBe(true)
  })
})

describe('la piel', () => {
  it('una estrella real por nodo, cada una en su lugar y sin encimarse', () => {
    expect(Object.keys(CONSTELACION).sort()).toEqual(Object.keys(NODOS).sort())
    const l = Object.values(CONSTELACION)
    for (const a of l) for (const b of l) if (a !== b) expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(0.35)
    // Como en el cielo mirando al sur: Rigel abajo a la derecha de Betelgeuse; Capella, bien arriba.
    const { memoria: betelgeuse, estratos: rigel, eco2: capella } = CONSTELACION
    expect(rigel.x > betelgeuse.x && rigel.y > betelgeuse.y && capella.y < betelgeuse.y - 2).toBe(true)
  })
  it('los colores siguen a la temperatura; daltonismo conserva los suyos', () => {
    expect(piel(3000, false)['--hielo']).not.toBe(piel(15000, false)['--hielo'])
    expect(LINEA_DE_COLOR.length).toBe(4)
    expect(piel(5000, true)['--ambar']).toBeUndefined()
    expect(arenaDeLuz(5000).every((c) => c > 0 && c <= 0xffffff)).toBe(true)
    expect(aClaridad([200, 120, 60], 0)).toEqual([0, 0, 0])
  })
  it('cambia en pasos de un 6 %, no en cada tick', () => {
    const pasos = new Set(Array.from({ length: 1000 }, (_, i) => pasoT(5000 + i * 0.3)))
    expect(pasos.size).toBeLessThanOrEqual(3)
  })
})
