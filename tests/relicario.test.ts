// Bloque 8: el Relicario como inventario. Fusión, engarces, efectos, regla automática y migración del guardado viejo.
import Decimal from 'break_infinity.js'
import { describe, expect, it } from 'vitest'
import { relicarioResumen,
  CFG1, CFG2, INFINITO, TIPOS, cascadaC, cauceRel, caudal, conFoto, desequipar, efectoNivel, elegir, elegirSola, equipar,
  equiparMejores, escalon, espacios, estadoInicial, fusionables, fusionar, fusionarTodo, infinito, mutacionesRel, tick,
  tipoAutomatico, valor, disolver, costoPulido, fundir, NODOS, fusionSola, entrarDefecto, abandonarDefecto, enDefecto, type Pieza, type Regla, type State,
} from '../src/core'
import { deserializar, serializar } from '../src/guardado/guardado'
import { LADO } from '../src/capas/capa1/render/pila'
import { desdeFoto, instantanea } from '../src/render/instantanea'

const R = CFG2.relicario
const FOTO = (n: number) => btoa(String.fromCharCode(...new Uint8Array(256).fill(n + 1)))
let id = 0
const pz = (tipo: string, nivel = 0, inf = ++id, foto = ''): Pieza => ({ id: ++id, tipo, nivel, foto, inf })
const con = (rel: Partial<State['relicario']>, extra: Partial<State> = {}): State => {
  const s = estadoInicial()
  return { ...s, ...extra, relicario: { ...s.relicario, ...rel } }
}
const regla = (r: Partial<Regla>) => ({ ...estadoInicial().relicario.regla, ...r })
const lleno: Partial<State> = { energia: INFINITO, maxEnergia: INFINITO }

describe('Relicario: elegir el tipo', () => {
  it('cada Infinito deja una reliquia esperando su tipo; elegir agrega una Ámbar con la pila de ese Infinito', () => {
    let s = conFoto(infinito(con({}, lleno)), FOTO(7))
    expect(s.relicario).toMatchObject({ pendiente: 1, foto: FOTO(7) })
    expect(elegir(s, 'nada')).toBe(s)
    s = elegir(s, 'cascada')
    expect(s.relicario.piezas).toEqual([{ id: 1, tipo: 'cascada', nivel: 0, foto: FOTO(7), inf: 1 }])
    expect(s.relicario).toMatchObject({ pendiente: 0, foto: '', ultimo: 'cascada' })
    expect(elegir(s, 'cauce')).toBe(s) // ya no hay nada que elegir
    // Un Infinito con la anterior sin elegir: se elige sola (con su pila) y llega la nueva.
    const dos = infinito({ ...conFoto(infinito({ ...s, ...lleno }), FOTO(1)), ...lleno })
    expect(dos.relicario.piezas.map((p) => p.foto)).toEqual([FOTO(7), FOTO(1)])
    expect(dos.relicario.pendiente).toBe(3)
  })

  it('con el inventario lleno la reliquia espera aparte y entra al hacer lugar; la fusión automática le hace lugar', () => {
    const llenas = [pz('cauce'), pz('cauce'), ...Array.from({ length: R.casilleros - 2 }, (_, i) => pz(TIPOS[1], 1 + (i % 2) + 2 * Math.floor(i / 2)))]
    const s = con({ piezas: llenas, pendiente: 9, faltan: 1, regla: regla({ fusionar: true, equipar: false }) })
    const espera = elegir(s, 'mutaciones')
    expect(espera.relicario.piezas).toEqual(llenas)
    expect(espera.relicario.espera.map((p) => [p.tipo, p.inf])).toEqual([['mutaciones', 9]])
    expect(espera.relicario.pendiente).toBe(0)
    // Con una tercera Cauce Ámbar en el inventario, Fusionar todo hace lugar.
    const tres = { ...espera, relicario: { ...espera.relicario, piezas: [...llenas.slice(0, -1), pz('cauce')] } }
    const f = fusionarTodo(tres)
    expect(f.relicario.espera).toHaveLength(0) // tres Cauce Ámbar se fusionaron: la que esperaba entró
    expect(f.relicario.piezas.some((p) => p.inf === 9)).toBe(true)
    // Lleno y la nueva completa tres Cauce Ámbar: se fusionan aunque no haya fusión automática (si no, se trabaría).
    expect(elegir(s, 'cauce').relicario).toMatchObject({ espera: [] })
    expect(elegir(s, 'cauce').relicario.piezas.length).toBe(R.casilleros - 1)
    // La regla automática, con el inventario lleno, elige el tipo que fusiona (aunque diga otra cosa).
    const fija = { ...s, relicario: { ...s.relicario, regla: regla({ modo: 'fijo', orden: ['mutaciones', 'cascada', 'cauce'] }) } }
    expect(tipoAutomatico(fija)).toBe('cauce')
    expect(elegirSola(fija).relicario.espera).toHaveLength(0)
    expect(tipoAutomatico({ ...fija, relicario: { ...fija.relicario, piezas: llenas.slice(1) } })).toBe('mutaciones') // con lugar, la regla
  })

  it('el inventario base deja llegar a Jade+1 a los tres tipos sin taparse: dos de cada nivel hasta Jade+1', () => {
    expect(R.casilleros).toBeGreaterThanOrEqual(TIPOS.length * 2 * 7)
  })

  it('Disolver: saca la pieza (y su engarce), deja entrar a la que esperaba y da Esquirlas solo con la Escarcha abierta', () => {
    const llenas = Array.from({ length: R.casilleros }, (_, i) => pz(TIPOS[i % 3], 4))
    const s = con({ piezas: llenas, equipadas: [llenas[0].id], espera: [pz('cauce')] })
    const d = disolver(s, llenas[0].id)
    expect(d.relicario.piezas).toHaveLength(R.casilleros)
    expect(d.relicario.piezas.some((p) => p.id === llenas[0].id)).toBe(false)
    expect(d.relicario).toMatchObject({ espera: [], equipadas: [] })
    expect(d.escarcha.esquirlas).toBe(0)
    expect(disolver(s, 99999)).toBe(s)
    const abierta = { ...s, escarcha: { ...s.escarcha, abierta: true, esquirlas: 5 } }
    expect(disolver(abierta, llenas[0].id).escarcha.esquirlas).toBeCloseTo(5 + costoPulido(abierta, 4) / 10)
  })

  it('Engarces nv3: cada Infinito deja dos reliquias; se eligen de a una (o las dos del mismo tipo) y la regla elige las dos', () => {
    const s = conFoto(infinito(con({}, { ...lleno, infinitos: 1, red: { ...estadoInicial().red, engarces: 3 } })), FOTO(2))
    expect(s.relicario).toMatchObject({ pendiente: 2, faltan: 2 })
    const una = elegir(s, 'cauce')
    expect(una.relicario).toMatchObject({ pendiente: 2, faltan: 1, foto: FOTO(2) })
    const dos = elegir(una, 'cauce')
    expect(dos.relicario).toMatchObject({ pendiente: 0, faltan: 0 })
    expect(dos.relicario.piezas.map((p) => [p.tipo, p.inf, p.foto])).toEqual([['cauce', 2, FOTO(2)], ['cauce', 2, FOTO(2)]])
    expect(elegirSola(s).relicario.piezas).toHaveLength(2)
    expect(infinito(con({}, { ...lleno, infinitos: 1, red: { ...estadoInicial().red, engarces: 2 } })).relicario.faltan).toBe(1)
  })

  it('Engarces nv4: cada Infinito da una de cada tipo, sin elegir y con la foto', () => {
    const nv = (n: number) => con({}, { ...lleno, infinitos: 1, red: { ...estadoInicial().red, engarces: n } })
    const s = conFoto(infinito(nv(4)), FOTO(2))
    expect(s.relicario).toMatchObject({ pendiente: 0, faltan: 0 })
    expect(s.relicario.piezas.map((p) => [p.tipo, p.nivel, p.inf, p.foto])).toEqual(TIPOS.map((t) => [t, 0, 2, FOTO(2)]))
  })

  it('la foto llega también a la pieza que el Infinito automático eligió en el mismo tick', () => {
    const s = con({}, { ...lleno, infinitos: 1, red: { ...estadoInicial().red, memoria: 4 } })
    const t = tick(s, 0.05)
    expect(t.infinitos).toBe(2)
    expect(t.relicario.pendiente).toBe(0)
    expect(t.relicario.piezas).toHaveLength(1)
    const f = conFoto(t, FOTO(3))
    expect(f.relicario.piezas[0].foto).toBe(FOTO(3))
    expect(conFoto(f, FOTO(9))).toBe(f) // no pisa una foto puesta
  })
})

describe('Relicario: fusión', () => {
  it('3 del mismo tipo y nivel → 1 del nivel siguiente, con la pila de la más vieja; si no son iguales, nada', () => {
    const [a, b, c] = [pz('cauce', 0, 5, FOTO(5)), pz('cauce', 0, 2, FOTO(2)), pz('cauce', 0, 9, FOTO(9))]
    const s = con({ piezas: [a, b, c, pz('cascada')] })
    expect(fusionables(s)).toEqual([[b.id, a.id, c.id]])
    const f = fusionar(s, [a.id, b.id, c.id])
    const nueva = f.relicario.piezas.at(-1)!
    expect(nueva).toMatchObject({ tipo: 'cauce', nivel: 1, foto: FOTO(2), inf: 2 })
    expect(f.relicario.piezas).toHaveLength(2)
    expect(fusionar(s, [a.id, b.id, s.relicario.piezas[3].id])).toBe(s) // otro tipo
    expect(fusionar(s, [a.id, b.id])).toBe(s)
    const otro = con({ piezas: [a, b, pz('cauce', 1)] })
    expect(fusionar(otro, [a.id, b.id, id])).toBe(otro) // otro nivel
  })

  it('la fusionada queda en el engarce de la que estaba puesta', () => {
    const ps = [pz('mutaciones'), pz('mutaciones'), pz('mutaciones'), pz('cauce')]
    const s = con({ piezas: ps, equipadas: [ps[3].id, ps[1].id] }, { red: { ...estadoInicial().red, engarces: 1 } })
    const f = fusionar(s, ps.slice(0, 3).map((p) => p.id))
    expect(f.relicario.equipadas).toEqual([ps[3].id, f.relicario.piezas.at(-1)!.id])
  })

  it('fusionar todo sube en cadena: 9 Ámbar → 1 Jade; escalera Ámbar → Coral → Jade → Violeta → Ámbar +1', () => {
    const s = fusionarTodo(con({ piezas: Array.from({ length: 11 }, () => pz('cascada')) }))
    expect(s.relicario.piezas.map((p) => p.nivel).sort()).toEqual([0, 0, 2])
    expect([0, 1, 2, 3, 4, 5].map(escalon)).toEqual([
      { color: 0, vuelta: 0 }, { color: 1, vuelta: 0 }, { color: 2, vuelta: 0 }, { color: 3, vuelta: 0 }, { color: 0, vuelta: 1 }, { color: 1, vuelta: 1 },
    ])
  })

  it('fusión automática solo con Engarces II y la opción prendida', () => {
    const dos = [pz('cauce'), pz('cauce')]
    const base = con({ piezas: dos, pendiente: 1 }, { infinitos: 1 })
    expect(elegir(base, 'cauce').relicario.piezas).toHaveLength(3)
    const e2 = { ...base, red: { ...base.red, engarces2: 1 } }
    expect(elegir(e2, 'cauce').relicario.piezas.map((p) => p.nivel)).toEqual([1])
    const apagada = { ...e2, relicario: { ...e2.relicario, regla: regla({ fusionar: false }) } }
    expect(elegir(apagada, 'cauce').relicario.piezas).toHaveLength(3)
  })
})

describe('Relicario: engarces y efectos', () => {
  it('1 espacio, 2/2/3/3 con Engarces; se engarza por pieza, gratis; cambiar de lugar', () => {
    const [a, b] = [pz('cauce'), pz('cascada')]
    const s = con({ piezas: [a, b] })
    expect(espacios(s)).toBe(1)
    expect([1, 2, 3, 4].map((n) => espacios({ ...s, red: { ...s.red, engarces: n } }))).toEqual([2, 3, 3, 3])
    expect(equipar(s, 999, 0)).toBe(s)
    expect(equipar(s, a.id, 1)).toBe(s) // no hay segundo espacio
    let e = equipar(s, a.id, 0)
    expect(e.relicario.equipadas).toEqual([a.id])
    expect(e.cristales.toNumber()).toBe(0)
    e = equipar(e, b.id, 0) // un solo espacio: reemplaza
    expect(e.relicario.equipadas).toEqual([b.id])
    const dos = { ...equipar({ ...e, red: { ...e.red, engarces: 1 } }, a.id, 1) }
    expect(dos.relicario.equipadas).toEqual([b.id, a.id])
    expect(equipar(dos, a.id, 0).relicario.equipadas).toEqual([a.id, b.id])
    expect(desequipar(dos, b.id).relicario.equipadas).toEqual([a.id])
  })

  it('efectos de §5 por nivel (n+1), solo las engarzadas, y dos del mismo tipo se suman', () => {
    const arena: Partial<State> = { granos: 1e6, colores: [10, 5, 0, 0], cascada: 3, mutaciones: { caudal: 2, colores: 2, expansion: 0, cascada: 0 } }
    const jade = { cauce: pz('cauce', 2), cascada: pz('cascada', 2), mutaciones: pz('mutaciones', 2) } as Record<string, Pieza>
    const sin = con({ piezas: Object.values(jade) }, arena)
    const base = con({}, arena)
    expect(valor(sin).eq(valor(base))).toBe(true)
    expect(caudal(sin)).toBe(caudal(base))
    const eq = (t: string) => ({ ...sin, relicario: { ...sin.relicario, equipadas: [jade[t].id] } })
    const coloresLog = valor({ ...base, granos: 1, cascada: 0, mutaciones: { ...base.mutaciones, colores: 0 } }).log10()
    expect(valor(eq('cauce')).div(valor(base)).log10()).toBeCloseTo(coloresLog * R.cauce_colores_pct_por_nivel * 3)
    expect(cascadaC(eq('cascada')) - cascadaC(base)).toBeCloseTo(R.cascada_c_por_nivel * 3)
    expect(cascadaC({ ...eq('cascada'), cascada: 0 })).toBe(0)
    const m = 1 + R.mutaciones_efecto_por_nivel * 3
    expect(Math.log10(caudal(eq('mutaciones')) / caudal(base))).toBeCloseTo(2 * (m - 1) * Math.log10(CFG1.mutaciones.caudal.por_nivel))
    expect(valor(eq('mutaciones')).div(valor(base)).log10()).toBeCloseTo(2 * (m - 1) * Math.log10(CFG1.mutaciones.colores.por_nivel))
    // Dos del mismo tipo: Jade (3) + Ámbar (1) = 4 pasos; una tercera fuera de los espacios no cuenta.
    const [j, a, b] = [pz('mutaciones', 2), pz('mutaciones'), pz('mutaciones')]
    const dos = con({ piezas: [j, a, b], equipadas: [j.id, a.id, b.id] }, { red: { ...estadoInicial().red, engarces: 1 } })
    expect(mutacionesRel(dos)).toBeCloseTo(R.mutaciones_efecto_por_nivel * 4)
  })

  it('equipar las mejores: mayor nivel primero', () => {
    const ps = [pz('cauce'), pz('cascada', 3), pz('mutaciones', 1), pz('cauce', 1)]
    const s = equiparMejores(con({ piezas: ps }, { red: { ...estadoInicial().red, engarces: 1 } }))
    expect(s.relicario.equipadas).toEqual([ps[1].id, ps[3].id])
    // Con la opción, cada elección vuelve a engarzar las mejores.
    const e = elegir(con({ piezas: [], pendiente: 1, regla: regla({ equipar: true }) }, { infinitos: 1 }), 'cascada')
    expect(e.relicario.equipadas).toEqual([e.relicario.piezas[0].id])
  })
})

describe('Relicario: regla automática', () => {
  const r = (modo: Regla['modo'], rel: Partial<State['relicario']> = {}, orden = [...TIPOS]) =>
    tipoAutomatico(con({ pendiente: 1, ...rel, regla: regla({ modo, orden }) }))

  it('tipo fijo, rotar y prioridad', () => {
    expect(r('fijo', {}, ['mutaciones', 'cauce', 'cascada'])).toBe('mutaciones')
    expect(r('rotar', { ultimo: '' })).toBe(TIPOS[0])
    expect(r('rotar', { ultimo: TIPOS[0] })).toBe(TIPOS[1])
    expect(r('rotar', { ultimo: TIPOS[2] })).toBe(TIPOS[0])
    // Prioridad: el primero va un nivel arriba del segundo y dos arriba del tercero.
    const orden = ['cascada', 'cauce', 'mutaciones']
    expect(r('prioridad', {}, orden)).toBe('cascada')
    expect(r('prioridad', { piezas: [pz('cascada')] }, orden)).toBe('cascada') // 0+0 contra −1+1 y −1+2: empate, gana el primero
    expect(r('prioridad', { piezas: [pz('cascada', 1)] }, orden)).toBe('cauce')
    expect(r('prioridad', { piezas: [pz('cascada', 2), pz('cauce', 1)] }, orden)).toBe('mutaciones')
  })

  it('completar fusiones: al que le falte menos; en empate, el que tiene alguna engarzada', () => {
    const ps = [pz('cauce'), pz('cascada'), pz('cascada'), pz('mutaciones')]
    expect(r('completar', { piezas: ps })).toBe('cascada')
    const emp = [pz('cauce'), pz('mutaciones')]
    expect(r('completar', { piezas: emp, equipadas: [emp[1].id] })).toBe('mutaciones')
  })

  it('subir el más bajo: el tipo cuya mejor engarzada tiene menor nivel (sin ninguna engarzada, primero)', () => {
    const ps = [pz('cauce', 3), pz('cascada', 1), pz('mutaciones', 2)]
    const s = { piezas: ps, equipadas: ps.map((p) => p.id) }
    expect(tipoAutomatico({ ...con({ ...s, pendiente: 1, regla: regla({ modo: 'subir' }) }), red: { ...estadoInicial().red, engarces: 3 } })).toBe('cascada')
    expect(r('subir', { piezas: ps, equipadas: [ps[0].id] })).toBe('cascada') // cascada y mutaciones sin engarzar: −1, gana el orden
  })

  it('sin elegir a tiempo o con Infinito automático, elige la regla', () => {
    const s = con({ pendiente: 1, ultimo: 'cauce', regla: regla({ modo: 'rotar' }) }, { infinitos: 1 })
    expect(elegirSola(s).relicario.piezas[0].tipo).toBe(TIPOS[(TIPOS.indexOf('cauce') + 1) % 3])
    const auto = tick(con({ regla: regla({ modo: 'fijo', orden: ['mutaciones', 'cauce', 'cascada'] }) }, { ...lleno, infinitos: 1, red: { ...estadoInicial().red, memoria: 4 } }), 0.05)
    expect(auto.relicario.piezas[0].tipo).toBe('mutaciones')
  })
})

describe('Relicario: fusión automática en el bucle', () => {
  const ida = (e: unknown) => deserializar(JSON.stringify({ version: 3, estado: e, guardadoEn: 0, vistos: {}, record: 0, logros: {} })).estado
  const plano = (s: State) => JSON.parse(serializar({ estado: s, guardadoEn: 0, vistos: {}, record: 0, logros: {} })).estado
  // Tres Ámbar que ya estaban antes de comprar Engarces II o de prender el interruptor (sin elegir ninguna reliquia nueva).
  const tres = (fusionar: boolean, engarces2 = 1) => {
    const ps = [pz('cauce'), pz('cauce'), pz('cauce'), pz('cascada')]
    return con({ piezas: ps, equipadas: [ps[0].id], regla: regla({ fusionar }) }, { infinitos: 4, red: { ...estadoInicial().red, engarces2 } })
  }
  const niveles = (s: State) => s.relicario.piezas.map((p) => `${p.tipo}${p.nivel}`).sort()

  it('prendida: el tick fusiona lo que ya estaba, igual que "Fusionar" a mano, y la nueva queda en el engarce', () => {
    const s = tres(true)
    const n = tick(s, 0.05)
    expect(niveles(n)).toEqual(niveles(fusionarTodo(s)))
    expect(niveles(n)).toEqual(['cascada0', 'cauce1'])
    expect(n.relicario.equipadas).toEqual([n.relicario.piezas.find((p) => p.tipo === 'cauce')!.id])
  })

  it('apagada, o sin Engarces II: el tick no fusiona', () => {
    expect(niveles(tick(tres(false), 0.05))).toEqual(['cascada0', 'cauce0', 'cauce0', 'cauce0'])
    expect(niveles(tick(tres(true, 0), 0.05))).toEqual(['cascada0', 'cauce0', 'cauce0', 'cauce0'])
  })

  it('tras recargar la partida el interruptor sigue como estaba y la fusión sigue andando', () => {
    for (const f of [true, false]) {
      const r = ida(plano(tres(f)))
      expect(r.relicario.regla.fusionar).toBe(f)
      expect(niveles(tick(r, 0.05))).toEqual(f ? ['cascada0', 'cauce1'] : ['cascada0', 'cauce0', 'cauce0', 'cauce0'])
    }
  })

  it('sigue activa después de un Infinito (vuelta nueva) y de fundir con Engarces II comprado otra vez', () => {
    const inf = infinito({ ...tres(false), ...lleno })
    expect(inf.relicario.regla.fusionar).toBe(false)
    const s = infinito({ ...tres(true), ...lleno })
    expect(s.relicario.regla.fusionar).toBe(true)
    // Fundir (fin de vuelta) conserva el interruptor; con Engarces II comprado otra vez, el bucle fusiona.
    const tope: State = { ...tres(true), infinitos: 40, compresiones: CFG1.compresion.umbrales_log10.length, cristales: INFINITO, cristalesTotales: INFINITO,
      red: Object.fromEntries(Object.keys(NODOS).map((k) => [k, 4])) }
    const f = fundir(tope)
    expect(f).not.toBe(tope)
    expect(f.relicario.regla.fusionar).toBe(true)
    const t = tres(true)
    const vuelta = { ...f, red: { ...f.red, engarces2: 1 }, relicario: { ...f.relicario, piezas: t.relicario.piezas } }
    expect(niveles(tick(vuelta, 0.05))).toEqual(['cascada0', 'cauce1'])
  })

  // Regresión (2026-11-29): Fundir reinicia la Red y la fusión automática miraba el nivel de Engarces II de ese momento:
  // el interruptor seguía tildado (gris) y no fusionaba nada hasta volver a comprarlo.
  it('regresión: sigue fusionando en cada caso (prendida, recargada, tras fundir, en un desafío y al salir), nunca apagada', () => {
    const tope: State = { ...tres(true), infinitos: 40, compresiones: CFG1.compresion.umbrales_log10.length, cristales: INFINITO, cristalesTotales: INFINITO,
      red: Object.fromEntries(Object.keys(NODOS).map((k) => [k, 4])) }
    const piezas = tres(true).relicario.piezas
    const conTres = (x: State, fusionar = true): State => ({ ...x, relicario: { ...x.relicario, piezas, regla: regla({ fusionar }) } })
    const fundida = fundir(tope)
    expect(fundida.red.engarces2).toBe(0) // la Red vuelve a 0: no hace falta volver a comprar Engarces II
    const dentro = entrarDefecto({ ...tope, defectos: { ...tope.defectos, completos: [] } }, 'vacancia')
    expect(enDefecto(dentro)).toBe(true)
    const casos: Record<string, State> = {
      prendida: tres(true),
      recargada: ida(plano(tres(true))),
      'tras fundir': conTres(fundida),
      'tras fundir y recargar': ida(plano(conTres(fundida))),
      'en un desafío': conTres(dentro),
      'tras abandonar el desafío': conTres(abandonarDefecto(dentro)),
      'tras ganar el desafío': conTres(tick({ ...dentro, ...lleno, energia: new Decimal('1e400'), maxEnergia: new Decimal('1e400') }, 0.05)),
    }
    for (const [caso, s] of Object.entries(casos)) {
      expect(fusionSola(s), caso).toBe(true)
      expect(fusionables(tick(s, 0.05)), caso).toEqual([])
      // apagada no fusiona, y el interruptor de la pantalla (regla.fusionar) es lo único que lo decide; desde la primera
      // Fundición el Relicario es un resumen (limpieza.md) y fusiona siempre
      const off = { ...s, relicario: { ...s.relicario, regla: regla({ fusionar: false }) } }
      expect(fusionables(tick(off, 0.05)).length, caso).toBe(relicarioResumen(s) ? 0 : 1)
    }
    expect(casos['tras ganar el desafío'].defectos.completos).toContain('vacancia')
  })

  it('con el Relicario de fuego ("todo automático", sin interruptor a la vista) fusiona aunque la regla vieja esté apagada', () => {
    const s = { ...tres(false, 0), fuego: { ...estadoInicial().fuego, nodos: ['engarces'] } }
    expect(fusionables(tick(s, 0.05))).toEqual([])
  })
})

describe('Relicario: guardado y migración', () => {
  const ida = (e: unknown) => deserializar(JSON.stringify({ version: 3, estado: e, guardadoEn: 0, vistos: {}, record: 0, logros: {} })).estado
  const plano = (s: State) => JSON.parse(serializar({ estado: s, guardadoEn: 0, vistos: {}, record: 0, logros: {} })).estado

  it('conserva el inventario y limpia lo imposible', () => {
    const ps = [pz('cauce', 2, 1, FOTO(4)), pz('cascada', 0, 2)]
    const s = con({ piezas: ps, equipadas: [ps[0].id], pendiente: 2, faltan: 1, espera: [pz('cauce', 0, 3)], foto: FOTO(1), ultimo: 'cauce', regla: regla({ modo: 'prioridad', orden: ['mutaciones', 'cauce', 'cascada'] }) }, { infinitos: 6, cristales: new Decimal(3) })
    // Con lugar, la que esperaba entra al cargar (acomodar).
    expect(ida(plano(s)).relicario).toEqual({ ...s.relicario, piezas: [...ps, ...s.relicario.espera], espera: [] })
    const p = plano(s)
    const roto = { ...p, relicario: { ...p.relicario, pendiente: 40, foto: 'x', regla: { modo: 'otro', orden: ['cauce', 'nada'] },
      piezas: [...p.relicario.piezas, { id: ps[0].id, tipo: 'cauce', nivel: 1 }, { id: 99, tipo: 'nada', nivel: 0 }, { id: 50, tipo: 'cauce', nivel: 1.5, foto: 'y', inf: 70 }],
      equipadas: [ps[0].id, ps[0].id, 7, 50, ps[1].id] } }
    const r = ida(roto).relicario
    expect(r.piezas.map((x) => x.id)).toEqual([ps[0].id, ps[1].id, 50, s.relicario.espera[0].id])
    expect(r.piezas[2]).toEqual({ id: 50, tipo: 'cauce', nivel: 1, foto: '', inf: 6 })
    expect(r).toMatchObject({ equipadas: [ps[0].id], pendiente: 6, foto: '', regla: { modo: 'completar', orden: ['cauce', 'cascada', 'mutaciones'] } })
  })

  it('2026-11-28: una partida con el inventario viejo de 24 lleno y reliquias esperando las mete todas, sin perder ninguna', () => {
    const ps = Array.from({ length: 24 }, (_, i) => pz(TIPOS[i % 3], 1 + Math.floor(i / 6)))
    const espera = [pz('cauce'), pz('cascada'), pz('mutaciones')]
    const r = ida(plano(con({ piezas: ps, equipadas: [ps[0].id], espera }, { infinitos: 40 }))).relicario
    expect(r.espera).toEqual([])
    expect(r.piezas.map((p) => p.id).sort((a, b) => a - b)).toEqual([...ps, ...espera].map((p) => p.id).sort((a, b) => a - b))
    expect(r.equipadas).toEqual([ps[0].id])
  })

  it('un Relicario viejo (cantidad por tipo) pasa a piezas fusionadas sin perder poder', () => {
    const viejoRel = { semilla: 5, reliquias: { cauce: 14, cascada: 1, mutaciones: 81 }, equipadas: ['cauce', 'mutaciones'], pendiente: 2 }
    const base = plano(con({}, { infinitos: 6, red: { ...estadoInicial().red, engarces: 1 } }))
    const s = ida({ ...base, relicario: viejoRel })
    const niveles = (t: string) => s.relicario.piezas.filter((p) => p.tipo === t).map((p) => p.nivel).sort()
    // 14 = 112 en base 3: 2 Ámbar, 1 Coral, 1 Jade. 81 = una Ámbar +1. 1 = una Ámbar.
    expect(niveles('cauce')).toEqual([0, 0, 1, 2])
    expect(niveles('mutaciones')).toEqual([4])
    expect(niveles('cascada')).toEqual([0])
    expect(s.relicario.pendiente).toBe(2)
    // El efecto viejo: efectoNivel(t, floor(log3(n))) de cada tipo engarzado.
    expect(cauceRel(s)).toBeCloseTo(efectoNivel('cauce', 2))
    expect(mutacionesRel(s)).toBeCloseTo(efectoNivel('mutaciones', 4))
    expect(cascadaC({ ...s, cascada: 3 })).toBeCloseTo(cascadaC({ ...estadoInicial(), cascada: 3 }))
    // Y sobrevive a otra vuelta de guardado.
    expect(ida(plano(s)).relicario).toEqual(s.relicario)
  })

  it('un guardado de antes del Relicario, con Infinitos hechos, tiene una reliquia para elegir', () => {
    const { relicario: _, ...viejo } = plano(con({}, { infinitos: 6 }))
    expect(ida(viejo).relicario).toMatchObject({ pendiente: 6, piezas: [], equipadas: [] })
  })
})

describe('Relicario: instantánea de la pila', () => {
  it('32×32 celdas de 2 bits (256 bytes), el radio medido en las alturas; una pila casi vacía no da foto', () => {
    const C = LADO >> 1, h = new Uint8Array(LADO * LADO)
    h[C * LADO + C] = 1
    expect(instantanea(h)).toBe('') // recién reiniciada: el juego se queda con la última buena
    for (let d = -20; d <= 20; d++) h[C * LADO + C + d] = 3 // una raya de radio 20
    h[C * LADO + C] = 2
    const f = instantanea(h)
    expect(atob(f)).toHaveLength(256)
    const e = desdeFoto(f)
    expect(e.radio).toBe(16)
    expect(e.alturas[C * LADO + C]).toBe(2)
    expect(e.alturas[C * LADO + C + 14]).toBe(3) // la raya llega casi al borde del círculo
    expect(e.alturas[(C - 5) * LADO + C]).toBe(0)
    expect(e.dentro[(C - 16) * LADO + C - 16]).toBe(0) // la esquina queda afuera del círculo
  })
})
