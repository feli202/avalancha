// Capa 4: el Vacío (docs/capa4/vacio_pi.md, "Que no se pueda romper"). Los números contra el simulador están en capa4_sim.test.ts.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG4, MEJORAS_ADENTRO, MEJORAS_VACIO, PI_TEXTO, autoDisponible, cifrasAlSalir, comprarAdentro, costoAdentroLog10, enVacio, energiaProxima, entrarVacio, estadoInicial, estimacionPi, fuentesCanal,
  fueraDeLinea, geometria, hayVacio, mejorarVacio, precisionPi, produccion, puedeAdentro, punado, radianesAlSalir, saldoVacio, salirVacio, tNucleo, tick, type State,
} from '../src/core'
import { GEOMETRIAS } from '../src/capas/capa1/render/grillas'
import { deserializar, serializar } from '../src/guardado/guardado'
import { es } from '../src/strings/es'
import { en } from '../src/strings/en'

const i0 = estadoInicial()
type Vacio = State['estrella']['vacio']
/** Una vuelta que produce de verdad, con el Sodio (o más). */
const partida = (vacio: Partial<Vacio> = {}, elementos = 11): State => ({
  ...i0, energia: new Decimal(1e6), maxEnergia: new Decimal(1e6), caudal: 40, granos: 5000, infinitos: 3, cristales: new Decimal(1e5), cristalesTotales: new Decimal(1e6),
  fuego: { ...i0.fuego, fundiciones: 2, brasas: 50, brasasTotales: 100, tAct: 900, tMax: 900 },
  estrella: { ...i0.estrella, encendida: true, colapsos: 5, masa: 100, masaTotal: 900, elementos, neb: 3, vacio: { ...i0.estrella.vacio, ...vacio } },
})
const vac = (s: State) => s.estrella.vacio
const con = (s: State, v: Partial<Vacio>): State => ({ ...s, estrella: { ...s.estrella, vacio: { ...vac(s), ...v } } })
/** Una visita entera de `seg` segundos, comprando adentro lo más barato apenas alcanza, y al salir las mejoras con Radianes. */
function visita(s: State, seg: number, gastaRadianes = true): State {
  s = entrarVacio(s)
  for (let t = 0; t < seg; t += 5) {
    s = tick(s, 5)
    for (let k; (k = MEJORAS_ADENTRO.find((m) => puedeAdentro(s, m))); ) s = comprarAdentro(s, k)
  }
  s = salirVacio(s)
  if (gastaRadianes) for (let k; (k = MEJORAS_VACIO.find((m) => mejorarVacio(s, m) !== s)); ) s = mejorarVacio(s, k)
  return s
}
const ida = (s: State) => deserializar(serializar({ estado: s, guardadoEn: 1, vistos: {}, record: 0, logros: {} }))!.estado
const VACIA = vac(i0)

describe('entrar y salir', () => {
  it('lo abre el Sodio; entrar arranca una visita de cero y salir vuelve', () => {
    const antes = partida({}, 10)
    expect([hayVacio(antes), entrarVacio(antes) === antes]).toEqual([false, true])
    const s = entrarVacio(partida({ rad: 7, radTotal: 9, record: 12, cifras: 1 }))
    expect(vac(s)).toEqual({ ...VACIA, adentro: true, rad: 7, radTotal: 9, record: 12, cifras: 1 })
    expect(entrarVacio(s)).toBe(s)
    expect(vac(salirVacio(s))).toEqual({ ...VACIA, rad: 7, radTotal: 9, record: 12, cifras: 1 })
    expect(salirVacio(antes)).toBe(antes)
  })
  it('da lo mismo el tiempo en pasos chicos que en uno', () => {
    let a = entrarVacio(partida())
    const b = tick(a, 300)
    for (let i = 0; i < 6000; i++) a = tick(a, 0.05)
    expect(vac(a).total).toBeCloseTo(vac(b).total, 6)
  })
  it('el Argón compra solo adentro, y nada más que adentro', () => {
    const s = partida({}, 18), on = { ...s, auto: { ...s.auto, vacio: true } }
    expect([autoDisponible(partida(), 'vacio'), autoDisponible(s, 'vacio')]).toEqual([false, true])
    expect(vac(tick(entrarVacio(on), 600)).niveles.granos).toBeGreaterThan(0)
    expect(vac(tick(entrarVacio({ ...on, auto: { ...on.auto, vacio: false } }), 600)).niveles).toEqual(VACIA.niveles)
    expect(vac(tick(on, 1))).toEqual(vac(on))
  })
})

describe('reglas: que no se pueda romper', () => {
  it('Radianes solo por récord: la diferencia entre lo que vale el récord nuevo y lo ya cobrado', () => {
    const vale = (e: number) => CFG4.vacio.rad_M * 10 ** (e / CFG4.vacio.rad_ordenes)
    const sale = (s: State, total: number) => salirVacio(con(entrarVacio(s), { total }))
    let s = sale(partida(), 10)
    expect(vac(s).radTotal).toBeCloseTo(vale(10), 9)
    for (const total of [3, 10, 9.99]) { expect(radianesAlSalir(con(entrarVacio(s), { total }))).toBe(0); s = sale(s, total) }
    expect([vac(s).radTotal, vac(s).record]).toEqual([vac(sale(partida(), 10)).radTotal, 10])
    s = sale(s, 14) // en dos veces cobra lo mismo que de una
    expect(vac(s).radTotal).toBeCloseTo(vac(sale(partida(), 14)).radTotal, 9)
  })
  it('gastar adentro no baja la energía que cuenta para el récord', () => {
    let s = tick(entrarVacio(partida()), 60)
    const total = vac(s).total, k = MEJORAS_ADENTRO.find((m) => puedeAdentro(s, m))!
    s = comprarAdentro(s, k)
    expect(vac(s).total).toBe(total)
    expect(saldoVacio(vac(s))).toBeLessThan(total)
    expect(10 ** saldoVacio(vac(s))).toBeCloseTo(10 ** total - 10 ** costoAdentroLog10(k, 0), 6)
  })
  it('lo comprado adentro se pierde al salir, y afuera no se puede comprar', () => {
    let s = tick(entrarVacio(partida()), 600)
    for (let k; (k = MEJORAS_ADENTRO.find((m) => puedeAdentro(s, m))); ) s = comprarAdentro(s, k)
    expect(Object.values(vac(s).niveles).some((n) => n > 0)).toBe(true)
    const f = salirVacio(s)
    expect([vac(f).niveles, vac(f).total, vac(f).reloj, vac(f).gastado]).toEqual([VACIA.niveles, 0, 0, 0])
    expect(vac(entrarVacio(f)).niveles).toEqual(VACIA.niveles)
    const rica = con(f, { total: 50 })
    for (const k of MEJORAS_ADENTRO) expect(comprarAdentro(rica, k)).toBe(rica)
  })
  it('las mejoras con Radianes son de afuera: adentro no se compran', () => {
    const s = partida({ rad: 1e6, radTotal: 1e6 }), d = entrarVacio(s)
    for (const k of MEJORAS_VACIO) { expect(mejorarVacio(d, k)).toBe(d); expect(vac(mejorarVacio(s, k)).mejoras[k]).toBe(1) }
    expect(vac(mejorarVacio(s, 'fuerza')).radTotal).toBe(1e6) // el bonus de afuera cuenta los ganados, no los que quedan
  })
  it('la vuelta de afuera queda congelada entera: ni produce, ni cuenta tiempo, ni enfría, ni crece la Nebulosa, ni acepta Puñados', () => {
    const s = partida(), d = entrarVacio(s)
    let t = tick(d, 3600)
    for (let i = 0; i < 20; i++) t = tick(punado(t), 0.05)
    expect({ ...t, estrella: { ...t.estrella, vacio: null } }).toEqual({ ...s, estrella: { ...s.estrella, vacio: null } })
    expect(vac(t).total).toBeGreaterThan(0)
    const f = tick(s, 10) // la misma partida afuera sí se mueve
    expect([f.energia.gt(s.energia), f.tiempoTotal > s.tiempoTotal, f.estrella.neb > s.estrella.neb, punado(s) !== s]).toEqual([true, true, true, true])
    expect(vac(f)).toEqual(vac(s))
  })
  it('sin progreso offline adentro: irse es salir, y la ausencia corre afuera', () => {
    const d = tick(entrarVacio(partida()), 120), gana = radianesAlSalir(d)
    const a = fueraDeLinea(d, 8 * 3600).s
    expect(enVacio(a)).toBe(false)
    expect([vac(a).radTotal, vac(a).record, vac(a).niveles]).toEqual([gana, vac(d).total, VACIA.niveles])
    expect(vac(a)).toEqual(vac(fueraDeLinea(d, 60).s)) // ocho horas o un minuto dan lo mismo
    expect(a.energia.eq(fueraDeLinea(salirVacio(d), 8 * 3600).s.energia)).toBe(true)
  })
  it('guardar adentro y volver a cargar también es salir, y no paga dos veces', () => {
    const d = tick(entrarVacio(partida()), 120), v = vac(ida(d))
    expect(v).toEqual(vac(salirVacio(d)))
    expect(vac(ida(ida(d)))).toEqual(v)
  })
  it('un decimal por visita, por más energía que juntes', () => {
    const s = con(entrarVacio(partida()), { total: 500 })
    expect([cifrasAlSalir(s), vac(salirVacio(s)).cifras]).toEqual([1, 1])
    expect(estimacionPi(s).bien).toBe(1)
  })
})

describe('bots tramposos', () => {
  const HORA = 3600
  const juega = (seg: number, total = 3 * HORA, x: Partial<Vacio> = {}) => { let s = partida(x); for (let t = 0; t < total; t += seg) s = visita(s, seg); return vac(s) }
  it('entrar y salir en bucle sin mejorar da 0', () => {
    let s = visita(partida(), 30, false)
    const { radTotal, cifras } = vac(s)
    for (let i = 0; i < 1000; i++) s = visita(s, 30, false)
    expect(vac(s).radTotal).toBe(radTotal)
    expect(vac(s).cifras).toBeLessThanOrEqual(cifras + 1)
  })
  it('con el mismo tiempo adentro, el bucle de 30 s no le gana al que hace visitas largas', () => {
    const bucle = juega(30), normal = juega(600)
    expect(bucle.radTotal).toBeLessThan(normal.radTotal)
    expect(bucle.cifras).toBeLessThanOrEqual(normal.cifras)
  })
  it('el que solo junta tiempo, con el juego cerrado adentro, saca lo mismo que el que cerró enseguida', () => {
    const d = tick(entrarVacio(partida()), 30)
    const dias = Array.from({ length: 7 }).reduce<State>((s) => fueraDeLinea(entrarVacio(s), 24 * HORA).s, d)
    expect(vac(dias).radTotal).toBe(vac(salirVacio(d)).radTotal)
  })
  it('editar el guardado no deja números imposibles', () => {
    const d = JSON.parse(serializar({ estado: partida(), guardadoEn: 1, vistos: {}, record: 0, logros: {} }))
    d.estado.estrella.vacio = { adentro: false, reloj: -5, total: -4, gastado: -1, niveles: { granos: -3, seguido: 1.5, lugar: 0 }, rad: 1e9, radTotal: 10, record: -2, cifras: 2.7, mejoras: { fuerza: -1, redondeo: 2.5 } }
    const v = vac(deserializar(JSON.stringify(d))!.estado)
    expect([v.adentro, v.reloj, v.total, v.gastado, v.rad, v.radTotal, v.record, v.cifras, v.mejoras]).toEqual([false, 0, 0, 0, 10, 10, 0, 2, { fuerza: 0, redondeo: 2 }])
  })
  it('una partida beta de antes del Vacío carga con el Vacío en cero', () => {
    const d = JSON.parse(serializar({ estado: partida(), guardadoEn: 1, vistos: {}, record: 0, logros: {} }))
    delete d.estado.estrella.vacio
    expect(vac(deserializar(JSON.stringify(d))!.estado)).toEqual(VACIA)
  })
})

describe('π y lo que da afuera', () => {
  it('la estimación: los decimales medidos son los de π y el que sigue está mal hasta alcanzarlo', () => {
    let s = entrarVacio(partida({ cifras: 3, mejoras: { fuerza: 0, redondeo: 4 } })), antes = 0
    for (let total = 0; total < 60; total += 0.05) {
      s = con(s, { total })
      const { texto, bien } = estimacionPi(s)
      expect(texto.slice(0, bien + 2)).toBe(PI_TEXTO.slice(0, bien + 2))
      expect(texto[bien + 2]).not.toBe(PI_TEXTO[bien + 2])
      expect([bien >= antes, bien <= 4]).toEqual([true, true]); antes = bien
    }
    expect(antes).toBe(4)
  })
  it('la energía que se muestra para el próximo decimal es justo la que hace falta', () => {
    for (const cifras of [0, 1, 4, 6]) {
      const s = entrarVacio(partida({ cifras, mejoras: { fuerza: 0, redondeo: 1 } })), e = energiaProxima(s)
      expect([cifrasAlSalir(con(s, { total: e - 1e-6 })), cifrasAlSalir(con(s, { total: e + 1e-6 }))]).toEqual([cifras, cifras + 1])
      expect(precisionPi(con(s, { total: e }))).toBeCloseTo(cifras + 1, 9)
    }
  })
  it('las cinco geometrías, en orden, multiplican el Núcleo y la fusión; no la Energía de la Arena', () => {
    const G = CFG4.geometrias, de = (cifras: number) => partida({ cifras })
    expect(GEOMETRIAS.length).toBe(G.multiplicador.length)
    expect([es, en].map((t) => t.vacio.pi.geometrias.length)).toEqual([5, 5])
    for (let i = 0; i < 5; i++) {
      expect(geometria(de(i))).toBe(i)
      expect(tNucleo(de(i)) / tNucleo(de(0))).toBeCloseTo(G.multiplicador[i] ** G.canales.T, 9)
      expect(10 ** fuentesCanal(de(i), 'fus').geometria).toBeCloseTo(G.multiplicador[i] ** G.canales.fus, 9)
      expect(produccion(de(i)).eq(produccion(de(0)))).toBe(true)
    }
    expect(geometria(de(9))).toBe(4)
    expect(tNucleo(de(6)) / tNucleo(de(4))).toBeCloseTo(G.digito_extra_x ** (2 * G.canales.T), 9)
  })
})
