// Cada logro da lo suyo (config_capaN.json → recompensas): el mismo estado con y sin ese logro. Y el "Da: …", el guardado y los reinicios.
import Decimal from 'break_infinity.js'
import { describe, expect, it, vi } from 'vitest'
import {
  CFG1, CFG2, CFG3, CFG4, INFINITO, canal, eficienciaFuera, masaAlColapsar, papelTope, NODOS_FUEGO, RECOMPENSAS, anillo, autoDisponible, bono, brasasAlFundir, calorPila, cascadaC, caudal, comprimir,
  costo, costoAbrirLog10, costoHornoLog10, costoMejoraLog10, costoRedLog10, cristalesAlInfinito, densidad, energiaPorGrano, esquirlasAlRomper, estadoInicial, flujoEstratos,
  fuegoRelX, fundir, infinito, logrosConPremio, maxMutacion, multAnillos, nivelesRefrigerante, precioFuego, produccion, punado, ritmoAuto, tEquilibrio, tick, topeHoras,
  umbralDe, vidrioLog10, type State,
} from '../src/core'
import { deserializar, serializar } from '../src/guardado/guardado'
import { en } from '../src/strings/en'
import { es } from '../src/strings/es'
import { CAPAS, SECRETOS, SECRETOS_C3 } from '../src/ui/logros'

vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica' } }))
const { daLogro } = await import('../src/ui/recompensas')

const i0 = estadoInicial()
/** Una partida con todo abierto: donde se nota cualquier recompensa. */
const base: State = {
  ...i0, granos: 1e6, caudal: 10, colores: [30, 20, 10, 5], coloresDesbloqueados: 4, cascada: 5, compresiones: 12, infinitos: 3, energia: new Decimal(1e50), tiempoInfinito: 60,
  cristalesTotales: INFINITO, red: { ...i0.red, estratos: 1 },
  estratos: { ...i0.estratos, abiertos: 8, s: Array.from({ length: 8 }, (_, k) => 400 + (7 - k) * 2) },
  escarcha: { ...i0.escarcha, abierta: true, logX: 60 },
  fuego: { ...i0.fuego, fundiciones: 30, nodos: ['estratos'], brasasTotales: 5000, vuelta: 60, tAct: 1000, tMax: 1000 },
}
const conEstrella: State = { ...base, estrella: { ...i0.estrella, encendida: true } }
const x = (f: (s: State) => number) => (v: number, c: State, s: State) => expect(f(c) / f(s)).toBeCloseTo(v, 6)
const xd = (f: (s: State) => Decimal) => (v: number, c: State, s: State) => expect(f(c).div(f(s)).div(v).toNumber()).toBeCloseTo(1, 6)
const mas = (f: (s: State) => number) => (v: number, c: State, s: State) => expect(f(c) - f(s)).toBeCloseTo(v, 6)
const menos = (f: (s: State) => number) => (v: number, c: State, s: State) => expect(f(c)).toBeCloseTo(Math.max(0, f(s) - v), 6)

/** Cómo se mide cada efecto: (valor, con el logro, sin el logro). */
const MIDE: Record<string, (v: number, c: State, s: State) => void> = {
  produccion_x: (v, c, s) => { xd(produccion)(v, c, s); xd(energiaPorGrano)(v, c, s) },
  caudal_x: x(caudal),
  punado_granos: mas((s) => punado(s).granos - s.granos),
  granos_arranque: (v, c, s) => { const t = (y: State) => tick({ ...comprimir({ ...y, compresiones: 0, energia: new Decimal(1e50) }) }, 0.05).granos; expect(t(c) - t(s)).toBeCloseTo(v, 6); expect(tick(c, 0.05).granos).toBe(tick(s, 0.05).granos) },
  anillos: (v, c, s) => expect(multAnillos(c).div(multAnillos(s)).toNumber()).toBeCloseTo(CFG1.anillos.mult_por_anillo ** v, 6),
  anillo_mult: mas((s) => multAnillos({ ...s, granos: CFG1.anillos.granos_primer_anillo }).toNumber()),
  cascada_c: (v, c, s) => { mas(cascadaC)(v, c, s); expect(cascadaC({ ...c, cascada: 0 })).toBe(0) },
  densidad: mas(densidad),
  mutacion_max: mas(maxMutacion),
  auto_caudal: (v, c, s) => expect([v - 1, v].flatMap((n) => [c, s].map((t) => autoDisponible({ ...t, infinitos: 0, compresiones: n, red: i0.red, fuego: i0.fuego }, 'caudal')))).toEqual([false, false, true, false]),
  ritmo_auto_x: x(ritmoAuto),
  punado_mantener: (v, c, s) => expect([bono(c, 'punado_mantener'), bono(s, 'punado_mantener')]).toEqual([v, 0]), // el gesto, en Pila.svelte
  fuera_horas: mas(topeHoras),
  cristales_x: xd((s) => cristalesAlInfinito({ ...s, energia: Decimal.pow10(5000), red: { ...s.red, ruptura: 4 }, fuego: { ...s.fuego, nodos: ['ruptura'] }, cristalesTotales: new Decimal(1e10) })),
  flujo_x: x(flujoEstratos),
  esquirlas_x: (v, c, s) => expect(Math.abs(esquirlasAlRomper(c) - v * esquirlasAlRomper(s))).toBeLessThanOrEqual(v), // se redondea para abajo
  brasas: mas(brasasAlFundir),
  brasas_x: (v, c, s) => expect(Math.abs(brasasAlFundir(c) - v * brasasAlFundir(s))).toBeLessThanOrEqual(v),
  vidrio_x: x((s) => 10 ** (vidrioLog10(s) - 5)),
  calor_x: x(calorPila),
  reliquias_x: x(fuegoRelX),
  refrigerante: mas(nivelesRefrigerante),
  v_max: (v, c, s) => {
    const V = (t: State, n: string[]) => brasasAlFundir({ ...t, cristalesTotales: Decimal.pow10(5000), fuego: { ...t.fuego, nodos: n, vuelta: 1 } })
    expect(V(c, ['ruptura']) / V(s, ['ruptura'])).toBeCloseTo((CFG3.pulido.brasas.V_max + v) / CFG3.pulido.brasas.V_max, 2)
    expect(V(c, [])).toBe(V(s, [])) // sin Fusión del Infinito no hay premio por vuelta rápida
  },
  teq_K: mas(tEquilibrio),
  cristales_arranque: mas((s) => fundir(s).cristales.log10()),
  // Capa 4: los canales, con la estrella encendida
  'canal.masa': (v, c, s) => { const m = (t: State) => masaAlColapsar({ ...t, estrella: { ...t.estrella, tVuelta: 1e9 } }); expect(m(c) / m(s)).toBeCloseTo(10 ** v, 3) },
  'canal.bras': (v, c, s) => expect(Math.abs(brasasAlFundir(c) - 10 ** v * brasasAlFundir(s))).toBeLessThanOrEqual(10 ** v),
  'canal.vid': mas(vidrioLog10),
  'canal.cris': (v, c, s) => { mas((t) => canal(t, 'cris'))(v, c, s); const lc = (t: State) => cristalesAlInfinito({ ...t, energia: Decimal.pow10(5000), red: { ...t.red, ruptura: 4 }, cristalesTotales: new Decimal(1e10), fuego: { ...t.fuego, nodos: ['ruptura'] } }); expect(lc(c).gt(lc(s))).toBe(true) },
  fuera_x: x(eficienciaFuera),
  papel: mas(papelTope),
  auto_nebulosa: (_, c, s) => expect([c, s].map((t) => autoDisponible(t, 'nebulosa'))).toEqual([true, false]),
  auto_elementos: (_, c, s) => expect([c, s].map((t) => autoDisponible(t, 'elementos'))).toEqual([true, false]),
}
const COLOR = /^div\.color(\d)$/
function mide(e: string, v: number, c: State, s: State) {
  const [tipo, que, id, nv] = e.split('.')
  if (tipo === 'entre') return expect(precioFuego(que, c)).toBe(Math.ceil(CFG3.red_fuego[que].precio / v))
  if (tipo !== 'div') return MIDE[e](v, c, s)
  if (que === 'red') return [0, 1, 2, 3].forEach((n) => menos((t) => costoRedLog10(id, n, t))(!nv || +nv === n + 1 ? v : 0, c, s))
  if (que.startsWith('anillo')) return Object.keys(i0.red).filter((k) => anillo(k) === +que.at(-1)!).forEach((k) => menos((t) => costoRedLog10(k, 1, t))(v, c, s))
  if (que === 'umbrales') return CFG1.compresion.umbrales_log10.forEach((_, n) => menos((t) => umbralDe(t, n))(n + 1 >= CFG1.umbrales_desde ? v : 0, c, s))
  if (que === 'mutaciones') return menos((t) => costo(t, 'mut_caudal').log10())(v, c, s)
  if (que === 'abrir') return menos((t) => costoAbrirLog10({ ...t, estratos: { ...t.estratos, abiertos: 3 } }))(v, c, s)
  if (que === 'estratos') return (['perm', 'pres'] as const).forEach((q) => menos((t) => costoMejoraLog10(q, 2, 5, t))(v, c, s))
  if (que === 'horno') return menos((t) => costoHornoLog10('tiro', 3, t))(v, c, s)
  menos((t) => costo(t, COLOR.test(e) ? (que as 'color0') : (que as 'caudal')).log10())(v, c, s)
}

describe('cada logro de las Capas 1 a 4 da algo', () => {
  const todos = CAPAS.flatMap((c) => c.logros)
  it('todos los logros, y solo ellos, tienen recompensa', () => expect(Object.keys(RECOMPENSAS).sort()).toEqual([...todos].sort()))
  for (const [k, r] of Object.entries(RECOMPENSAS))
    it(k, () => { for (const [e, v] of Object.entries(r)) { const s = k in CFG4.logros ? conEstrella : base; mide(e, v, { ...s, logros: [k] }, { ...s, logros: [] }) } })
  it('los secretos no dan nada que cambie el ritmo', () => { for (const k of [...SECRETOS, ...SECRETOS_C3]) expect([RECOMPENSAS[k], daLogro(k)]).toEqual([undefined, undefined]) })
  it('se juntan: los multiplicadores se multiplican y lo demás se suma', () => {
    const s = { logros: ['granos', 'mandala', 'densidad', 'densidadAlta'] }
    expect(bono(s, 'produccion_x')).toBeCloseTo(CFG1.recompensas.granos.produccion_x * CFG1.recompensas.mandala.produccion_x)
    expect(bono(s, 'densidad')).toBeCloseTo(CFG1.recompensas.densidad.densidad + CFG1.recompensas.densidadAlta.densidad)
    expect([bono({ logros: [] }, 'cristales_x'), bono({ logros: [] }, 'densidad')]).toEqual([1, 0])
  })
  it('un precio nunca baja de 1', () => {
    expect(costoRedLog10('memoria', 0, { ...base, logros: ['fatiga'] })).toBe(0)
    for (const id of NODOS_FUEGO) expect(precioFuego(id, { ...base, logros: todos })).toBeGreaterThanOrEqual(1)
  })
})

describe('"Da: …"', () => {
  it('cada logro lo dice, con su tipo y su número, en los dos idiomas', () => {
    for (const [k, r] of Object.entries(RECOMPENSAS)) {
      const [tipo, texto] = daLogro(k)!
      expect(es.logros.recompensa[tipo], k).toBeDefined()
      expect(texto, k).not.toMatch(/undefined|NaN|%/)
      expect(`${es.logros.recompensa[tipo]} ${texto}`, k).not.toMatch(/llave/i)
      for (const e of Object.keys(r)) if (!/^(div|entre)\./.test(e)) expect([es, en].every((t) => e in t.logros.efectos), e).toBe(true)
      expect(new Set(Object.values(r)).size, `${k}: abarata todo por lo mismo`).toBe(1)
    }
    expect(daLogro('colores')).toEqual(['divisor', 'Violeta ÷100'])
    expect(daLogro('transicion')).toEqual(['multiplicador', 'Masa solar de cada Colapso ×10'])
    expect(daLogro('derrumbe')).toEqual(['bono', 'Puñado de 10 granos'])
  })
})

describe('se conservan y llegan a las partidas de antes', () => {
  it('Compresión, Infinito y Fundición no los tocan', () => {
    const s = { ...base, logros: ['granos'], energia: INFINITO }
    for (const t of [comprimir({ ...s, compresiones: 2 }), infinito(s), fundir(s)]) { expect(t).not.toBe(s); expect(t.logros).toEqual(['granos']) }
  })
  it('un guardado sin `logros` en el estado recibe lo que ya había ganado; lo comprado no cambia', () => {
    const d = JSON.parse(serializar({ estado: base, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: { granos: true, mutaciones: true, chispa: true, konami: true, otra: true } as Record<string, boolean> }))
    delete d.estado.logros
    d.estado.mutaciones = { ...d.estado.mutaciones, caudal: 6 }
    const e = deserializar(JSON.stringify(d)).estado
    expect(e.logros).toEqual(['granos', 'mutaciones', 'chispa']) // los secretos y lo que no existe no dan nada
    expect(e.mutaciones.caudal).toBe(6) // el nivel de más del logro entra en el tope
    expect([e.caudal, e.colores, e.estratos.abiertos, e.fuego.nodos]).toEqual([base.caudal, base.colores, 8, base.fuego.nodos])
  })
  it('logrosConPremio: solo los conseguidos', () => expect(logrosConPremio({ granos: true, avalancha: false })).toEqual(['granos']))
  it('sin números de más: cada config trae solo efectos conocidos', () => {
    for (const r of [CFG1, CFG2, CFG3, CFG4].flatMap((c) => Object.values(c.recompensas))) for (const e of Object.keys(r)) expect(/^(div|entre)\./.test(e) || e in MIDE, e).toBe(true)
  })
})
