// Capa 4: la Criticalidad y la Antiarena (docs/capa4/endgame.md). Los números contra el simulador están en capa4_sim.test.ts.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import {
  CFG4, antiarenaSola, autoActivo, autoDisponible, avanzarEspacio, avanzarGigantes, brasasAlFundir, brasasMemoria, brasasRebobinar, cambiarPapel, canal, colapsar, energiaVisita, entrarVacio, espera, estadoInicial, estadoPozo,
  faltaGigante, fundir, implosionar, masaAlColapsar, masaGigantes, mejorarEspacio, papelLleno, pozoActivo, puedeColapsar, puedeEspacio, puedeImplosionar, puedeRebobinar, radianesAlSalir, radianesGigantes, rebobinar, ritmoGigantes, salirVacio,
  soltarTiempo, tReq, tamano, tick, type State,
} from '../src/core'
import { deserializar, serializar } from '../src/guardado/guardado'

const i0 = estadoInicial(), K = CFG4.criticalidad, A = CFG4.antiarena, P = CFG4.pozo
type Estrella = State['estrella']
type Cambios = { [k in 'espacio' | 'criticalidad' | 'antiarena' | 'vacio']?: Partial<Omit<Estrella[k], 'niveles'>> } & { niveles?: Partial<Estrella['espacio']['niveles']> }
const con = (s: State, { niveles, ...x }: Cambios): State => {
  const e = { ...s.estrella } as any
  for (const k in x) e[k] = { ...e[k], ...x[k as keyof typeof x] }
  return { ...s, estrella: { ...e, espacio: { ...e.espacio, niveles: { ...e.espacio.niveles, ...niveles } } } }
}
const partida = (elementos = 21, x: Cambios = {}): State => con({
  ...i0, energia: new Decimal(1e6), maxEnergia: new Decimal(1e6), caudal: 40, granos: 5000, infinitos: 3, cristales: new Decimal(1e5), cristalesTotales: new Decimal(1e6),
  fuego: { ...i0.fuego, fundiciones: 2, brasas: 50, brasasTotales: 100, tAct: 900, tMax: 900 },
  estrella: { ...i0.estrella, encendida: true, colapsos: 5, masa: 100, masaTotal: 900, elementos, neb: 3, cometa: 1e3, brasasAntes: 1e12 },
}, x)
const cri = (s: State) => s.estrella.criticalidad, ant = (s: State) => s.estrella.antiarena, esp = (s: State) => s.estrella.espacio
/** Hasta que caigan `n` más. */
const caen = (s: State, n: number) => { for (const hasta = cri(s).n + n; cri(s).n < hasta;) s = avanzarGigantes(s, faltaGigante(s) + 1e-6); return s }
const listo = (s: State): State => ({ ...s, estrella: { ...s.estrella, tVuelta: tReq(s.estrella.colapsos + 1) * 1.01 } })
const ida = (s: State) => deserializar(serializar({ estado: s, guardadoEn: 1, vistos: {}, record: 0, logros: {} }))!.estado

describe('la Criticalidad', () => {
  it('la abre el Potasio: antes no cae ninguna ni se mejora', () => {
    const s = partida(18)
    expect([avanzarGigantes(s, 1e6) === s, puedeEspacio({ ...s, estrella: { ...s.estrella, masa: 1e30 } }, 'criticalidad')]).toEqual([true, false])
    expect(cri(caen(partida(19), 1)).n).toBe(1)
  })
  it('es una ley de potencia: caen una cada `cada_s` en promedio y cada ×10 de tamaño es `exp` órdenes más rara', () => {
    const N = 20000, x = Array.from({ length: N }, (_, n) => tamano(n)), W = Array.from({ length: N }, (_, n) => espera(n))
    expect(W.reduce((a, b) => a + b) / N).toBeCloseTo(1, 2)
    expect([Math.min(...x) >= 1, Math.max(...x) <= K.max, Math.min(...W) > 0]).toEqual([true, true, true])
    for (const corte of [1.5, 3, 6]) // P(tamaño ≥ corte), la de Pareto acotada
      expect(x.filter((v) => v >= corte).length / N).toBeCloseTo((corte ** -K.exp - K.max ** -K.exp) / (1 - K.max ** -K.exp), 2)
  })
  it('da lo mismo de un paso largo que de muchos cortos', () => {
    const s = partida(21, { niveles: { papel: 1, criticalidad: 4 } })
    let corto = s
    for (let i = 0; i < 20000; i++) corto = avanzarGigantes(corto, 0.5)
    const largo = avanzarGigantes(s, 10000)
    expect([cri(corto).n, ant(corto).antigranos]).toEqual([cri(largo).n, ant(largo).antigranos])
    expect([cri(corto).falta, cri(corto).vuelta]).toEqual([expect.closeTo(cri(largo).falta, 6), expect.closeTo(cri(largo).vuelta, 6)])
    expect(cri(largo).n).toBeGreaterThan(40)
  })
  it('la mejora las hace más seguidas', () => {
    const s = { ...partida(19), estrella: { ...partida(19).estrella, masa: 1e9 } }
    expect(ritmoGigantes(mejorarEspacio(s, 'criticalidad'))).toBeCloseTo(2 * ritmoGigantes(s), 12)
  })
  it('afuera suman Masa solar a esta vuelta, y el Colapso la cobra y empieza de cero', () => {
    const s = listo(partida(19)), g = caen(s, 2)
    expect(cri(g).vuelta).toBeCloseTo(tamano(0) + tamano(1), 9)
    expect(masaAlColapsar(g) / masaAlColapsar(s)).toBeCloseTo(masaGigantes(g), 1)
    expect(canal(g, 'masa') - canal(s, 'masa')).toBeCloseTo(Math.log10(masaGigantes(g)), 9)
    const c = colapsar(g)
    expect(c).not.toBe(g)
    expect(cri(c)).toEqual({ ...cri(g), papel: 0, vuelta: 0, anterior: cri(g).vuelta })
  })
  it('adentro del Vacío cuentan el doble para los Radianes de la visita, solo sobre el récord, y no tocan la Masa solar', () => {
    const s = entrarVacio(partida(19, { criticalidad: { vuelta: 3 } })), v = (x: State, total: number) => con(x, { vacio: { total } })
    const g = caen(s, 2)
    expect([cri(g).vuelta, canal(g, 'masa') === canal(s, 'masa')]).toEqual([3, true])
    expect(radianesGigantes(g) - 1).toBeCloseTo(2 * K.masa * cri(g).visita, 12)
    expect(radianesAlSalir(v(g, 20)) / radianesAlSalir(v(s, 20))).toBeCloseTo(radianesGigantes(g), 9)
    expect(radianesAlSalir(con(v(g, 20), { vacio: { record: 20 } }))).toBe(0)
    const f = salirVacio(v(g, 20))
    expect([cri(f).visita, cri(f).vuelta, cri(f).papel]).toEqual([0, 3, 0])
    expect(radianesAlSalir(v(entrarVacio(f), 20))).toBe(0)
  })
})

describe('el papel del Sismógrafo', () => {
  it('se llena: las que siguen caen sin dar nada hasta cambiarlo', () => {
    const lleno = caen(partida(21), K.papel), pasa = caen(lleno, 5)
    expect([papelLleno(lleno), cri(pasa).n, cri(pasa).vuelta, ant(pasa).antigranos]).toEqual([true, K.papel + 5, cri(lleno).vuelta, K.papel * A.gigante])
    const nuevo = caen(cambiarPapel(pasa), 1)
    expect([cri(nuevo).papel, ant(nuevo).antigranos]).toEqual([1, (K.papel + 1) * A.gigante])
  })
  it('entrar y salir del Vacío, y el Colapso, ponen papel nuevo', () => {
    const lleno = listo(caen(partida(21), K.papel))
    expect([cri(entrarVacio(lleno)).papel, cri(colapsar(lleno)).papel]).toEqual([0, 0])
  })
  it('automático con el rollo continuo (Cromo), que se puede apagar', () => {
    const s = partida(24, { niveles: { papel: 1 } }), apagado = { ...s, auto: { ...s.auto, papel: false } }
    expect([autoDisponible(partida(24), 'papel'), autoActivo(s, 'papel')]).toEqual([false, true])
    expect(cri(caen(s, 9)).vuelta).toBeGreaterThan(cri(caen(apagado, 9)).vuelta)
    expect(ant(caen(s, 9)).antigranos).toBe(9 * A.gigante)
    const rico = (z: number) => { const t = partida(z); return { ...t, estrella: { ...t.estrella, masa: 1e30 } } }
    expect([puedeEspacio(rico(23), 'papel'), puedeEspacio(rico(24), 'papel')]).toEqual([false, true])
  })
})

describe('las implosiones', () => {
  const s = partida(21, { antiarena: { antigranos: 50 }, espacio: { reloj: P.dura_s + 20 }, criticalidad: { falta: 3 } })
  it('las abre el Escandio, cuestan antigranos y no se repiten con el centro vacío', () => {
    expect([puedeImplosionar(partida(20, { antiarena: { antigranos: 50 } })), puedeImplosionar(partida(21, { antiarena: { antigranos: A.implosion - 1 } }))]).toEqual([false, false])
    const i = implosionar(s)
    expect([ant(i).antigranos, ant(i).centro, puedeImplosionar(i), implosionar(i) === i]).toEqual([50 - A.implosion + A.devuelve, A.centro_s, false, true])
    expect(puedeImplosionar(avanzarGigantes(i, A.centro_s))).toBe(true)
  })
  it('traen la próxima gigante; si ya venía antes, no la atrasan', () => {
    expect(faltaGigante(implosionar(s))).toBeCloseTo(A.llega_s, 9)
    expect(cri(avanzarGigantes(implosionar(s), A.llega_s + 0.01)).n).toBe(1)
    const ya = con(s, { criticalidad: { falta: 1e-4 } })
    expect(cri(implosionar(ya)).falta).toBe(1e-4)
  })
  it('ninguna cadena se paga sola: con la gigante que trae, cada implosión deja menos antigranos', () => {
    expect(A.implosion - A.devuelve).toBeGreaterThan(A.gigante)
    let t = s, veces = 0
    while (puedeImplosionar(t)) { const antes = ant(t).antigranos; t = con(caen(implosionar(t), 1), { antiarena: { centro: 0 } }); veces++; expect(ant(t).antigranos).toBeLessThan(antes) }
    expect(veces).toBeLessThan(50 / (A.implosion - A.devuelve - A.gigante))
  })
  describe('no rompen el Pozo', () => {
    it('empieza un pulso entero, y el ciclo sigue siendo el de siempre', () => {
      const i = implosionar(s)
      expect([pozoActivo(s), pozoActivo(i), estadoPozo(i).falta]).toEqual([false, true, P.dura_s])
      let t = i
      for (const dt of [1, P.dura_s, P.recarga_s, 12345.6]) { t = avanzarEspacio(t, dt); const { dura, recarga } = estadoPozo(t); expect(esp(t).reloj).toBeGreaterThanOrEqual(0); expect(esp(t).reloj).toBeLessThan(dura + recarga) }
    })
    it('sin nada que dar, el Pozo tampoco: una implosión no cambia su duración, su fuerza ni sus mejoras', () => {
      const i = implosionar(s), { activo: _, falta: __, ...antes } = estadoPozo(s), { activo: ___, falta: ____, ...despues } = estadoPozo(i)
      expect(despues).toEqual(antes)
      expect(esp(i).niveles).toEqual(esp(s).niveles)
    })
    it('siempre activo sigue siempre activo', () => {
      const m = con(s, { niveles: { pozo_dura: CFG4.mejoras.pozo_dura.max, pozo_recarga: CFG4.mejoras.pozo_recarga.max } })
      let t = implosionar(m)
      for (let i = 0; i < 50; i++) { expect(pozoActivo(t)).toBe(true); t = avanzarEspacio(t, 97) }
    })
    it('con el centro vacío no se guarda tiempo, ni un segundo de más: implosionar no es una fábrica de tiempo', () => {
      const i = implosionar(s), g = esp(s).guardado
      expect(esp(avanzarEspacio(i, P.dura_s)).guardado).toBe(g)
      // Un paso que cruza el final del centro vacío da lo mismo que dos.
      const m = con(i, { niveles: { pozo_dura: 5, pozo_recarga: 5 }, antiarena: { centro: 40 } })
      expect(esp(avanzarEspacio(m, 100)).guardado - g).toBeCloseTo(60 * CFG4.tiempo.por_s, 9)
      const partes = tick(tick(m, 30), 70)
      expect(esp(partes).guardado).toBeCloseTo(esp(tick(m, 100)).guardado, 9)
    })
  })
  describe('no rompen el Vacío', () => {
    const d = con(entrarVacio(s), { vacio: { total: 12 } })
    it('afuera queda congelado: ni el pulso del Pozo ni el tiempo guardado se mueven', () => {
      const i = implosionar(d)
      expect(esp(i)).toEqual(esp(d))
      expect(esp(tick(i, 100))).toEqual(esp(d))
      expect([tick(i, 100).energia.eq(d.energia), tick(i, 100).estrella.fusion === d.estrella.fusion]).toEqual([true, true])
    })
    it('no miden π ni dan Energía: la visita es la misma, menos los Radianes de la gigante que traen', () => {
      const i = implosionar(d)
      expect(i.estrella.vacio).toEqual(d.estrella.vacio)
      expect(energiaVisita(tick(i, 1))).toBe(energiaVisita(tick(d, 1)))
      expect(salirVacio(tick(i, 10)).estrella.vacio.cifras).toBe(salirVacio(tick(d, 10)).estrella.vacio.cifras)
    })
    it('entrar y salir a implosionar sin superar el récord no da un solo Radián', () => {
      let t = con(s, { antiarena: { antigranos: 1e4 }, vacio: { record: 500, rad: 7, radTotal: 7 } })
      for (let i = 0; i < 30; i++) t = salirVacio(tick(tick(implosionar(entrarVacio(t)), 30), 31))
      expect([t.estrella.vacio.rad, t.estrella.vacio.radTotal, t.estrella.vacio.record]).toEqual([7, 7, 500])
      expect(ant(t).antigranos).toBeLessThan(1e4)
    })
    it('la suelta del tiempo sigue siendo de un decimal como mucho', () => {
      const lleno = implosionar(con(d, { espacio: { guardado: 1e6 } }))
      expect(soltarTiempo(lleno).estrella.vacio.pico).toBe(CFG4.vacio.ordenes_por_cifra)
    })
  })
})

describe('Rebobinar', () => {
  const s = partida(21, { antiarena: { antigranos: 20 } }), recien = { ...s, fuego: { ...s.fuego, fundiciones: 0 } }
  it('antes de la primera Fundición, las suma ella; después, llegan en el acto: lo mismo', () => {
    const b = brasasRebobinar(s), r = rebobinar(s)
    expect(b).toBe(Math.floor(10 ** (A.eco * 12)))
    expect([r.fuego.brasas - s.fuego.brasas, r.fuego.brasasTotales - s.fuego.brasasTotales]).toEqual([b, b])
    const q = rebobinar(recien)
    expect([q.fuego.brasas, brasasMemoria(recien), brasasMemoria(q), brasasAlFundir(q) - brasasAlFundir(recien)]).toEqual([recien.fuego.brasas, 0, b, b])
  })
  it('una vez por vuelta, con antigranos y con una vuelta anterior', () => {
    const r = rebobinar(s)
    expect([ant(r).antigranos, puedeRebobinar(r), rebobinar(r) === r]).toEqual([20 - A.rebobinar, false, true])
    expect(puedeRebobinar({ ...s, estrella: { ...s.estrella, brasasAntes: 0 } })).toBe(false)
    expect(puedeRebobinar(con(s, { antiarena: { antigranos: A.rebobinar - 1 } }))).toBe(false)
    expect(puedeRebobinar(entrarVacio(s))).toBe(false)
    const c = colapsar(listo({ ...r, fuego: { ...r.fuego, brasasTotales: 1e15 } }))
    expect([ant(c).rebobinada, ant(c).antigranos, puedeRebobinar(c), c.estrella.brasasAntes]).toEqual([false, 20 - A.rebobinar, true, 1e15])
  })
  it('las Fundiciones que siguen no la repiten', () => {
    const f = fundir({ ...rebobinar(s), infinitos: 1, cristalesTotales: new Decimal('1e400'), cristales: new Decimal('1e400') })
    expect(ant(f).rebobinada).toBe(true)
    expect(puedeRebobinar(f)).toBe(false)
  })
})

describe('la Antiarena automática (Manganeso)', () => {
  it('es una mejora con interruptor', () => {
    expect([autoDisponible(partida(25), 'antiarena'), autoActivo(partida(25, { niveles: { antiarena: 1 } }), 'antiarena')]).toEqual([false, true])
    const s = partida(25, { antiarena: { antigranos: 99 } })
    expect(antiarenaSola(s)).toBe(s)
  })
  it('rebobina primero y solo implosiona con lo que sobra para la próxima', () => {
    const en = (antigranos: number, rebobinada = false) => ant(antiarenaSola(partida(25, { niveles: { antiarena: 1 }, antiarena: { antigranos, rebobinada } })))
    expect(en(A.rebobinar - 1)).toMatchObject({ rebobinada: false, centro: 0 })
    expect(en(A.implosion)).toMatchObject({ antigranos: A.implosion - A.rebobinar, rebobinada: true, centro: 0 })
    expect(en(A.implosion + A.rebobinar - 1, true).centro).toBe(0)
    expect(en(A.implosion + A.rebobinar, true)).toMatchObject({ antigranos: A.rebobinar + A.devuelve, centro: A.centro_s })
  })
  it('adentro del Vacío no hace nada: esas las decidís vos', () => {
    expect(ant(tick(entrarVacio(partida(25, { niveles: { antiarena: 1 }, antiarena: { antigranos: 99 } })), 5)).antigranos).toBe(99)
  })
})

describe('el guardado', () => {
  it('va y vuelve; adentro del Vacío, cobra las gigantes de la visita al salir', () => {
    const s = caen(partida(21, { antiarena: { centro: 12, rebobinada: true } }), 2)
    expect(ida(s).estrella).toEqual({ ...s.estrella, tRecord: expect.any(Number), tAntes: expect.any(Number) })
    const d = con(caen(entrarVacio(s), 1), { vacio: { total: 20 } })
    expect(ida(d).estrella.vacio.rad).toBeCloseTo(radianesAlSalir(d), 9)
    expect(cri(ida(d))).toMatchObject({ papel: 0, visita: 0, vuelta: cri(s).vuelta })
  })
  it('una partida beta de antes de este bloque arranca con todo en cero', () => {
    const d = JSON.parse(serializar({ estado: partida(21), guardadoEn: 1, vistos: {}, record: 0, logros: {} }))
    delete d.estado.estrella.criticalidad; delete d.estado.estrella.antiarena; delete d.estado.auto.papel; delete d.estado.auto.antiarena
    for (const k of ['criticalidad', 'papel', 'rebobinar', 'antiarena']) delete d.estado.estrella.espacio.niveles[k]
    const s = deserializar(JSON.stringify(d))!.estado
    expect([cri(s), ant(s), esp(s).niveles, s.auto.papel, s.auto.antiarena]).toEqual([i0.estrella.criticalidad, i0.estrella.antiarena, i0.estrella.espacio.niveles, true, true])
  })
  it('uno editado queda en valores posibles', () => {
    const d = JSON.parse(serializar({ estado: partida(21), guardadoEn: 1, vistos: {}, record: 0, logros: {} }))
    d.estado.estrella.criticalidad = { falta: 1e9, n: 3.7, papel: 99, vuelta: -1, visita: 5 }
    d.estado.estrella.antiarena = { antigranos: -4, centro: 1e9, rebobinada: true }
    d.estado.estrella.espacio.niveles = { ...esp(i0).niveles, criticalidad: 999, papel: 7 }
    const s = deserializar(JSON.stringify(d))!.estado
    expect([cri(s), ant(s)]).toEqual([{ falta: espera(3), n: 3, papel: K.papel + CFG4.recompensas.zonaSismica.papel, vuelta: 0, visita: 5, anterior: 0 }, { antigranos: 0, centro: A.centro_s, rebobinada: true, implosiones: 0 }])
    expect([esp(s).niveles.criticalidad, esp(s).niveles.papel]).toEqual([CFG4.mejoras.criticalidad.max, 1])
  })
  it('sin entrar a la Capa 4 no corre nada', () => {
    expect(tick(i0, 1).estrella).toBe(i0.estrella)
    expect(puedeColapsar(i0)).toBe(false)
  })
})
