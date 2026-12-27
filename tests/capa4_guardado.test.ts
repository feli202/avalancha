// Capa 4: ninguna partida beta, de la etapa que sea ni editada a mano, puede dejar la estrella rota. Se saca o se arruina cada campo, de a uno,
// de una partida con todo abierto: o se rechaza entera (el juego ofrece la copia anterior), o carga, juega y no da un solo NaN.
import { describe, expect, it } from 'vitest'
import { CFG4, NODOS_FUEGO, RECOMPENSAS, canal, colapsar, entrarVacio, estadoInicial, puedeColapsar, salirVacio, tick, tNucleo, type State } from '../src/core'
import { deserializar, serializar } from '../src/guardado/guardado'

const i0 = estadoInicial(), e = i0.estrella
const lleno: State = { ...i0, infinitos: 9, logros: Object.keys(RECOMPENSAS), red: Object.fromEntries(Object.keys(i0.red).map((k) => [k, 4])), fuego: { ...i0.fuego, nodos: [...NODOS_FUEGO], fundiciones: 9, brasas: 1e6, brasasTotales: 1e7, tAct: 9e3, tMax: 1e4 },
  estrella: { ...e, encendida: true, colapsos: 12, masa: 1e6, masaTotal: 5e6, elementos: 25, tRecord: 5e6, tVuelta: 1e6, tAntes: 9e5, neb: 20, estelar: Object.keys(CFG4.estelar.nodos), brasasAntes: 1e9,
    espacio: { ...e.espacio, guardado: 300, reloj: 40 }, criticalidad: { ...e.criticalidad, n: 40, vuelta: 9, anterior: 5 }, antiarena: { antigranos: 20, centro: 0, rebobinada: false, implosiones: 2 }, vacio: { ...e.vacio, cifras: 5, rad: 1e3, radTotal: 1e5, record: 25, halo: 60 } } }
const texto = (s: State) => serializar({ estado: s, guardadoEn: 1, vistos: {}, record: 0, logros: Object.fromEntries(s.logros.map((k) => [k, true])) })
/** Todos los caminos de un objeto, también los intermedios. */
const caminos = (o: any, p: string[] = []): string[][] => Object.keys(o).flatMap((k) => [[...p, k], ...(o[k] && typeof o[k] === 'object' && !Array.isArray(o[k]) ? caminos(o[k], [...p, k]) : [])])
/** Rutas con un número que no es finito, o con algo que falta. */
const rotos = (o: any, p = ''): string[] => Object.entries(o).flatMap(([k, v]: [string, any]) =>
  v === undefined || (typeof v === 'number' && !Number.isFinite(v)) ? [`${p}${k}=${v}`] : v && typeof v === 'object' && !('mantissa' in v) ? rotos(v, `${p}${k}.`) : [])
function jugar(s: State) {
  for (const dt of [1, 60]) s = tick(s, dt)
  s = salirVacio(tick(entrarVacio(s), 30))
  s = { ...s, estrella: { ...s.estrella, tVuelta: 1e12 } }
  if (puedeColapsar(s)) s = colapsar(s)
  return tick(s, 1)
}

// Lo que cada etapa de la beta le sumó a la estrella (state.ts en el commit de cada una; nunca se renombró nada).
const ETAPAS: [string, string[]][] = [
  ['Colapso (014e4db)', ['encendida', 'colapsos', 'masa', 'masaTotal']],
  ['Núcleo (d2f0362)', ['elementos', 'fusion', 'tRecord']],
  ['Nebulosa y tipos (f3504f8)', ['tVuelta', 'neb', 'nebulosa', 'telescopio', 'estelar', 'tipo', 'tipoProximo', 'brasasAntes']],
  ['Planetas (4059721)', ['orbitas.*.xp', 'orbitas.*.radio', 'hereda', 'cometa', 'gemelo']],
  ['Vacío (d3bd3df)', ['adentro', 'reloj', 'total', 'gastado', 'niveles', 'rad', 'radTotal', 'record', 'cifras', 'mejoras'].map((k) => `vacio.${k}`)],
  ['Espacio-tiempo (e544f01)', ['vacio.pico', 'espacio.reloj', 'espacio.guardado', ...['pozo_dura', 'pozo_recarga', 'pozo_fuerza', 'luz', 'tiempo', 'suelta'].map((k) => `espacio.niveles.${k}`)]],
  ['Criticalidad y Antiarena (35f6d93)', [...['criticalidad', 'papel', 'rebobinar', 'antiarena'].map((k) => `espacio.niveles.${k}`), ...['falta', 'n', 'papel', 'vuelta', 'visita'].map((k) => `criticalidad.${k}`), 'antiarena.antigranos', 'antiarena.centro', 'antiarena.rebobinada']],
  ['Materia oscura y Expansión (026a931)', [...['oscura', 'seguimiento', 'hubble'].map((k) => `espacio.niveles.${k}`), 'oscura', 'expansion']],
]
describe('una partida beta guardada en cada etapa', () => {
  const niveles = Object.fromEntries(Object.keys(e.espacio.niveles).map((k) => [k, 1])) as typeof e.espacio.niveles
  const orbitas = Object.fromEntries(Object.entries(e.orbitas).map(([k, o], i) => [k, { ...o, xp: 100 + i }])) as typeof e.orbitas
  const rica: State = { ...lleno, estrella: { ...lleno.estrella, orbitas, espacio: { ...lleno.estrella.espacio, niveles }, expansion: 900 } }
  const base = JSON.parse(texto(rica)), nueva = base.estado.estrella
  const lee = (o: any, c: string[]) => c.reduce((x, k) => x?.[k], o)
  it.each(ETAPAS.map(([nombre], i) => [nombre, ETAPAS.slice(0, i + 1).flatMap(([, c]) => c)] as const))('%s: carga con todo lo ganado y juega', (_, claves) => {
    const tiene = (c: string[]) => claves.some((k) => { const p = k.split('.'); return p.every((x, i) => i >= c.length || x === '*' || x === c[i]) })
    const hojas = caminos(nueva).filter((c) => { const v = lee(nueva, c); return v === null || typeof v !== 'object' || Array.isArray(v) })
    const suyas = hojas.filter(tiene), estrella: any = {}
    for (const c of suyas) { let o = estrella; for (const k of c.slice(0, -1)) o = o[k] ??= {}; o[c[c.length - 1]] = lee(nueva, c) }
    const s = deserializar(JSON.stringify({ ...base, estado: { ...base.estado, estrella } })).estado
    expect(suyas.length).toBeGreaterThan(3)
    for (const c of suyas) expect([c.join('.'), lee(s.estrella, c)]).toEqual([c.join('.'), lee(nueva, c)])
    expect([...rotos(s.estrella), ...rotos(jugar(s).estrella)]).toEqual([])
    expect(deserializar(texto(s)).estado.estrella).toEqual(s.estrella) // cargarla dos veces da lo mismo
  })
})

describe('una partida con la estrella incompleta o editada', () => {
  const base = JSON.parse(texto(lleno)), todos = caminos(base.estado.estrella)
  it.each([['sin el campo', undefined], ['null', null], ['texto', 'x'], ['negativo', -5], ['enorme', 500], ['objeto', {}], ['lista', []]] as const)('%s: carga, juega y no queda nada roto', (_, malo) => {
    const mal: string[] = []
    for (const c of todos) {
      const d = structuredClone(base), ult = c[c.length - 1], padre = c.slice(0, -1).reduce((o, k) => o[k], d.estado.estrella)
      if (malo === undefined) delete padre[ult]
      else padre[ult] = malo
      try {
        const s = deserializar(JSON.stringify(d))
        if (!s) { mal.push(`${c.join('.')}: no carga`); continue }
        const r = [...rotos(s.estado.estrella), ...rotos(jugar(s.estado).estrella)]
        if (r.length) mal.push(`${c.join('.')}: ${r.slice(0, 3).join(', ')}`)
        for (const k of ['T', 'fus', 'masa', 'vid', 'prod'] as const) if (!Number.isFinite(canal(s.estado, k))) mal.push(`${c.join('.')}: canal ${k}`)
        if (!Number.isFinite(tNucleo(s.estado))) mal.push(`${c.join('.')}: tNucleo`)
      } catch (x) { if ((x as Error).message !== 'guardado inválido') mal.push(`${c.join('.')}: ${(x as Error).message.slice(0, 80)}`) }
    }
    expect(mal).toEqual([])
  })
  it('un contador de gigantes o de nubes absurdo no cuelga el juego', () => {
    const d = structuredClone(base)
    d.estado.estrella.criticalidad.n = d.estado.estrella.oscura.n = 1e300
    expect(tick(deserializar(JSON.stringify(d)).estado, 60).estrella.criticalidad.n).toBeLessThan(1e10)
  })
})
