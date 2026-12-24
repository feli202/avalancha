// Capa 4: el espacio-tiempo (docs/capa4/espacio_tiempo.md): el Pozo, la Velocidad de la luz y el tiempo guardado. Los números contra el
// simulador están en capa4_sim.test.ts.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG4, MEJORAS_ESPACIO, autoDisponible, avanzarEspacio, cifrasAlSalir, colapsar, convieneSoltar, costoEspacio, energiaVisita, entrarVacio, estadoInicial, estadoPozo, fueraDeLinea, mejorarEspacio, picoDe,
  pozoActivo, pozoSiempre, precisionPi, puedeEspacio, puedeSoltar, pulsoPozo, radianesAlSalir, saldoVacio, salirVacio, segundosActivos, soltarTiempo, tNucleo, techoTiempo, tick, velocidadFusion, type MejoraEspacio, type State,
} from '../src/core'
import { deserializar, serializar } from '../src/guardado/guardado'

const i0 = estadoInicial(), P = CFG4.pozo, UN_DECIMAL = CFG4.vacio.ordenes_por_cifra
type Espacio = State['estrella']['espacio']
type Vacio = State['estrella']['vacio']
const maximo = Object.fromEntries(MEJORAS_ESPACIO.map((k) => [k, CFG4.mejoras[k].max])) as Espacio['niveles']
const partida = (elementos = 18, espacio: Partial<Omit<Espacio, 'niveles'>> & { niveles?: Partial<Espacio['niveles']> } = {}, vacio: Partial<Vacio> = {}): State => ({
  ...i0, energia: new Decimal(1e6), maxEnergia: new Decimal(1e6), caudal: 40, granos: 5000, infinitos: 3, cristales: new Decimal(1e5), cristalesTotales: new Decimal(1e6),
  fuego: { ...i0.fuego, fundiciones: 2, brasas: 50, brasasTotales: 100, tAct: 900, tMax: 900 },
  estrella: { ...i0.estrella, encendida: true, colapsos: 5, masa: 100, masaTotal: 900, elementos, neb: 3, cometa: 1e3, vacio: { ...i0.estrella.vacio, ...vacio },
    espacio: { ...i0.estrella.espacio, ...espacio, niveles: { ...i0.estrella.espacio.niveles, ...espacio.niveles } } },
})
const esp = (s: State) => s.estrella.espacio
const vac = (s: State) => s.estrella.vacio
const con = (s: State, v: Partial<Vacio>): State => ({ ...s, estrella: { ...s.estrella, vacio: { ...vac(s), ...v } } })
const ida = (s: State) => deserializar(serializar({ estado: s, guardadoEn: 1, vistos: {}, record: 0, logros: {} }))!.estado

describe('el Pozo gravitatorio', () => {
  it('lo abre el Flúor: antes no late, no da nada y no se mejora', () => {
    const antes = partida(8)
    expect([pozoActivo(antes), avanzarEspacio(antes, 100) === antes, puedeEspacio(antes, 'pozo_dura')]).toEqual([false, true, false])
    expect(pozoActivo(partida(9))).toBe(true)
  })
  it('late: activo lo que dura, apagado lo que recarga, y mientras está activo calienta y apura la fusión', () => {
    const en = (reloj: number) => partida(9, { reloj })
    expect([0, P.dura_s - 0.01, P.dura_s, P.dura_s + P.recarga_s - 0.01].map((t) => pozoActivo(en(t)))).toEqual([true, true, false, false])
    expect([estadoPozo(en(4)).falta, estadoPozo(en(P.dura_s)).falta]).toEqual([P.dura_s - 4, P.recarga_s])
    expect(tNucleo(en(0)) / tNucleo(en(P.dura_s))).toBeCloseTo(10 ** P.canales.T, 9)
    expect(velocidadFusion(en(0))).toBeGreaterThan(velocidadFusion(en(P.dura_s)))
  })
  it('mejorarlo siempre lo tiene activo más tiempo, y con todo al máximo no se apaga nunca', () => {
    let s = partida(9), antes = P.dura_s / (P.dura_s + P.recarga_s)
    s = { ...s, estrella: { ...s.estrella, masa: 1e12 } }
    for (let i = 0; !pozoSiempre(s); i++) {
      s = mejorarEspacio(s, i % 2 ? 'pozo_recarga' : 'pozo_dura')
      const { dura, recarga } = pulsoPozo(s), parte = dura / (dura + recarga)
      expect(parte).toBeGreaterThan(antes); antes = parte
    }
    expect(antes).toBe(1)
    const m = partida(26, { niveles: maximo })
    expect(pozoSiempre(m)).toBe(true)
    for (let t = 0, x = m; t < 2000; t += 7) { expect(pozoActivo(x)).toBe(true); x = avanzarEspacio(x, 7) }
  })
  it('activo siempre, la duración y la recarga ya no se venden; la fuerza sí', () => {
    let s = partida(9, { niveles: { pozo_dura: 5, pozo_recarga: 4 } })
    s = { ...s, estrella: { ...s.estrella, masa: 1e12 } }
    expect([puedeEspacio(s, 'pozo_recarga'), mejorarEspacio(s, 'pozo_recarga') === s, puedeEspacio(s, 'pozo_fuerza')]).toEqual([false, true, true])
  })
  it('las mejoras se pagan con Masa solar, hasta su máximo, y no bajan la ganada', () => {
    for (const k of MEJORAS_ESPACIO) {
      const base = partida(26), pobre = { ...base, estrella: { ...base.estrella, masa: costoEspacio(k, 0) - 1 } }, justo = { ...base, estrella: { ...base.estrella, masa: costoEspacio(k, 0) } }
      expect(mejorarEspacio(pobre, k)).toBe(pobre)
      const n = mejorarEspacio(justo, k)
      expect([esp(n).niveles[k], n.estrella.masa, n.estrella.masaTotal]).toEqual([1, 0, base.estrella.masaTotal])
      const lleno = partida(26, { niveles: { [k]: CFG4.mejoras[k].max } as Partial<Record<MejoraEspacio, number>> }), rico = { ...lleno, estrella: { ...lleno.estrella, masa: 1e30 } }
      expect(mejorarEspacio(rico, k)).toBe(rico)
    }
  })
  it('ningún Colapso lo reinicia', () => {
    const s = partida(18, { reloj: 77, guardado: 55, niveles: { pozo_dura: 2 } }), c = colapsar({ ...s, fuego: { ...s.fuego, tAct: 1e9, tMax: 1e9 } })
    expect(c.estrella.colapsos).toBe(s.estrella.colapsos + 1)
    expect(esp(c)).toEqual(esp(s))
  })
})

describe('el tiempo guardado', () => {
  it('se junta solo en los pulsos y solo con el Cloro', () => {
    expect(esp(avanzarEspacio(partida(17), 5)).guardado).toBeCloseTo(5 * CFG4.tiempo.por_s, 9)
    expect(esp(avanzarEspacio(partida(17, { reloj: P.dura_s }), 100)).guardado).toBe(0)
    expect(esp(avanzarEspacio(partida(16), 5)).guardado).toBe(0)
  })
  it('da lo mismo en pasos chicos que en uno, también en una ausencia larga', () => {
    for (const niveles of [{}, { pozo_dura: 3, pozo_recarga: 2, tiempo: 5 }, { pozo_dura: 5, pozo_recarga: 5, tiempo: 5 }]) {
      let a = partida(18, { reloj: 3, niveles })
      const b = avanzarEspacio(a, 2000)
      expect(segundosActivos(a, 2000)).toBeGreaterThan(0)
      for (let i = 0; i < 40000; i++) a = avanzarEspacio(a, 0.05)
      expect(esp(a).guardado).toBeCloseTo(esp(b).guardado, 4)
      expect(estadoPozo(a).falta).toBeCloseTo(estadoPozo(b).falta, 4)
    }
    const f = fueraDeLinea(partida(18), 3600) // la ausencia rinde menos (CFG1.fuera_de_linea): late lo que se simuló
    expect(esp(f.s).guardado).toBeCloseTo(segundosActivos(partida(18), f.segundos), 3)
  })
  it('no pasa del techo, que sube con su mejora', () => {
    for (let tiempo = 0; tiempo <= maximo.tiempo; tiempo++) {
      const s = avanzarEspacio(partida(18, { niveles: { ...maximo, tiempo } }), 1e7)
      expect(esp(s).guardado).toBe(CFG4.tiempo.techo_s * (1 + tiempo))
    }
  })
  it('adentro del Vacío el Pozo queda en pausa: no se junta tiempo', () => {
    const d = entrarVacio(partida(18, { guardado: 10 }))
    expect(esp(tick(d, 3600))).toEqual(esp(d))
  })
  it('afuera no se puede soltar; adentro, una vez por visita', () => {
    const s = partida(18, { guardado: 300 })
    expect(soltarTiempo(s)).toBe(s)
    const d = soltarTiempo(entrarVacio(s))
    expect([esp(d).guardado, vac(d).pico]).toEqual([0, picoDe(300)])
    expect([puedeSoltar(d), soltarTiempo(d) === d, puedeSoltar(tick(d, 600))]).toEqual([false, true, false])
    expect(vac(salirVacio(d)).pico).toBe(0)
  })
})

describe('soltar el tiempo: que no se pueda romper', () => {
  it('nunca da más de un decimal de π de golpe, con cualquier techo y cualquier cantidad guardada', () => {
    for (let tiempo = 0; tiempo <= maximo.tiempo; tiempo++) for (const parte of [0.01, 0.5, 1]) for (const cifras of [0, 2, 4, 7]) for (const total of [0, 3, 9.99, 40, 300]) {
      const base = partida(26, { niveles: { ...maximo, tiempo } }, { cifras }), d = con(entrarVacio({ ...base, estrella: { ...base.estrella, espacio: { ...esp(base), guardado: techoTiempo(base) * parte } } }), { total })
      const f = soltarTiempo(d), sube = precisionPi(f) - precisionPi(d)
      expect(sube).toBeGreaterThan(0)
      expect(sube).toBeLessThanOrEqual(1 + 1e-9)
      expect([cifrasAlSalir(f) - cifrasAlSalir(d) <= 1, cifrasAlSalir(f) <= cifras + 1]).toEqual([true, true])
    }
    expect(picoDe(1e12)).toBe(UN_DECIMAL) // ni con un guardado imposible
  })
  it('más tiempo guardado, un pico más grande', () => {
    for (let t = 0; t < CFG4.tiempo.s_por_cifra; t += 100) expect(picoDe(t + 100)).toBeGreaterThan(picoDe(t))
  })
  it('los Radianes siguen pagando solo récords, también con el pico', () => {
    const suelta = (s: State, total: number) => soltarTiempo(con(entrarVacio(s), { total }))
    const s = partida(18, { guardado: 600 }, { record: 20, radTotal: 5, rad: 5 }), pico = picoDe(600)
    expect(radianesAlSalir(suelta(s, 20 - pico - 0.01))).toBe(0) // con el pico, justo abajo del récord
    expect(vac(salirVacio(suelta(s, 5)))).toMatchObject({ rad: 5, radTotal: 5, record: 20 })
    const f = salirVacio(suelta(s, 20))
    expect(vac(f).record).toBeCloseTo(20 + pico, 9)
    expect(vac(f).radTotal - 5).toBeCloseTo(CFG4.vacio.rad_M * CFG4.vacio.azufre_rad_x * (10 ** ((20 + pico) / CFG4.vacio.rad_ordenes) - 10 ** (20 / CFG4.vacio.rad_ordenes)), 6)
    // Lo ya cobrado con pico no se cobra otra vez: la misma visita, con el tiempo juntado de nuevo, da 0.
    expect(radianesAlSalir(suelta({ ...f, estrella: { ...f.estrella, espacio: { ...esp(f), guardado: 600 } } }, 20))).toBe(0)
  })
  it('el pico no compra mejoras de adentro, y da lo mismo soltar al entrar que al salir', () => {
    const d = con(entrarVacio(partida(18, { guardado: 600 })), { total: 2 }), f = soltarTiempo(d)
    expect(saldoVacio(vac(f))).toBe(saldoVacio(vac(d)))
    const corre = (s: State) => tick({ ...s, auto: { ...s.auto, suelta: false } }, 300)
    expect(vac(salirVacio(corre(soltarTiempo(d))))).toEqual(vac(salirVacio(soltarTiempo(corre(d)))))
  })
  it('tramposo: entrar, soltar y salir en bucle no paga más que los récords que hace', () => {
    let s = partida(18, { niveles: maximo })
    for (let i = 0; i < 300; i++) s = salirVacio(soltarTiempo(entrarVacio(avanzarEspacio(s, 60))))
    const { radTotal } = vac(s)
    for (let i = 0; i < 300; i++) s = salirVacio(soltarTiempo(entrarVacio(avanzarEspacio(s, 60))))
    expect(vac(s).radTotal).toBe(radTotal)
  })
})

describe('la suelta automática', () => {
  const auto = (total: number, guardado: number, vacio: Partial<Vacio> = {}, suelta = 1) => con(entrarVacio(partida(18, { guardado, niveles: { suelta } }, vacio)), { total })
  it('necesita el Argón y su mejora, y se puede apagar', () => {
    expect([autoDisponible(partida(18), 'suelta'), autoDisponible(partida(18, { niveles: { suelta: 1 } }), 'suelta')]).toEqual([false, true])
    expect(puedeEspacio({ ...partida(17), estrella: { ...partida(17).estrella, masa: 1e30 } }, 'suelta')).toBe(false)
    const s = auto(5, 600)
    expect(vac(tick(s, 1)).pico).toBeGreaterThan(0)
    expect(vac(tick({ ...s, auto: { ...s.auto, suelta: false } }, 1)).pico).toBe(0)
    expect(vac(tick(auto(5, 600, {}, 0), 1)).pico).toBe(0)
  })
  it('suelta justo cuando el pico completa el decimal que la pila sola no mide', () => {
    const v = { cifras: 1, record: 999 }, falta = (x: number) => (2 - precisionPi(auto(0, 300, v))) * UN_DECIMAL - picoDe(300) + x
    expect([convieneSoltar(auto(falta(-0.01), 300, v)), convieneSoltar(auto(falta(0.01), 300, v))]).toEqual([false, true])
    expect(convieneSoltar(auto(falta(picoDe(300) + 0.01), 300, v))).toBe(false) // el decimal ya está: se guarda para el próximo
  })
  it('con el techo lleno, suelta apenas supera tu mejor visita; con menos, espera', () => {
    const techo = CFG4.tiempo.techo_s, v = { cifras: 4, record: 20 }
    expect(convieneSoltar(auto(20 - picoDe(techo) + 0.01, techo, v))).toBe(true)
    expect(convieneSoltar(auto(20 - picoDe(techo) - 0.01, techo, v))).toBe(false)
    expect(convieneSoltar(auto(20, techo - 1, v))).toBe(false)
  })
})

describe('guardado', () => {
  it('va y vuelve entero; guardar adentro es salir y no pierde el tiempo sin soltar', () => {
    const s = partida(18, { reloj: 123.5, guardado: 321.5, niveles: { pozo_dura: 2, luz: 3, suelta: 1 } })
    expect([esp(ida(s)), vac(ida(s))]).toEqual([esp(s), vac(s)])
    expect(esp(ida(entrarVacio(s))).guardado).toBe(321.5)
    const d = soltarTiempo(con(entrarVacio(s), { total: 9 }))
    expect(vac(ida(d))).toEqual(vac(salirVacio(d)))
    expect(vac(ida(d)).record).toBeCloseTo(energiaVisita(d), 9)
  })
  it('una partida beta de antes del espacio-tiempo carga con todo en cero y el interruptor listo', () => {
    const d = JSON.parse(serializar({ estado: partida(18), guardadoEn: 1, vistos: {}, record: 0, logros: {} }))
    delete d.estado.estrella.espacio; delete d.estado.estrella.vacio.pico; delete d.estado.auto.suelta
    const s = deserializar(JSON.stringify(d))!.estado
    expect([esp(s), vac(s).pico, s.auto.suelta]).toEqual([i0.estrella.espacio, 0, true])
  })
  it('editarlo no deja números imposibles', () => {
    const d = JSON.parse(serializar({ estado: partida(18), guardadoEn: 1, vistos: {}, record: 0, logros: {} }))
    d.estado.estrella.espacio = { reloj: -4, guardado: 1e9, niveles: { pozo_dura: 99, pozo_recarga: -1, pozo_fuerza: 2.7, luz: 1e9, tiempo: 1, suelta: 5 } }
    d.estado.estrella.vacio = { ...d.estado.estrella.vacio, adentro: true, total: 5, pico: 1e6 }
    const s = deserializar(JSON.stringify(d))!.estado
    expect(esp(s)).toEqual({ reloj: 0, guardado: CFG4.tiempo.techo_s * 2, niveles: { ...i0.estrella.espacio.niveles, pozo_dura: maximo.pozo_dura, pozo_recarga: 0, pozo_fuerza: 2, luz: maximo.luz, tiempo: 1, suelta: 1 } })
    expect(vac(s).record).toBeLessThanOrEqual(5 + UN_DECIMAL + 1e-9)
  })
})
