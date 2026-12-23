// Los 24 logros de la Capa 1: cada uno con textos, mini pila y una recompensa cosmética; 8 de cada tipo, sin repetir.
import { describe, expect, it } from 'vitest'
import { estadoInicial } from '../src/core'
import { EFECTOS, MARCOS, PALETAS } from '../src/render/paletas'
import { ESCENAS } from '../src/render/miniPilas'
import { en } from '../src/strings/en'
import { es } from '../src/strings/es'
import { CAPAS, CURSORES, LOGROS, LOGROS_C2, RECOMPENSA, conIgnicion, desbloqueados, elegido, nuevosLogros } from '../src/ui/logros'
import { ANILLO3, INFINITO, NIVEL_MAX_RED } from '../src/core'
import { FONDOS } from '../src/render/paletas'

const claves = Object.keys(LOGROS)
/** Los de Cristalización sin aspecto. */
const NUEVOS = ['romperInfinito', 'diezInfinitos', 'vacancia', 'dislocacion', 'macla', 'impureza']

describe('logros', () => {
  it('son 23 (Infinito veloz pasó a secreto), con textos, escena y recompensa', () => {
    expect(claves).toHaveLength(23)
    for (const k of claves) {
      expect(es.logros.lista[k], k).toBeDefined()
      expect(ESCENAS[k], k).toBeDefined()
      expect(RECOMPENSA[k], k).toBeDefined()
    }
    expect(Object.keys(RECOMPENSA).sort()).toEqual([...claves, ...Object.keys(LOGROS_C2).filter((k) => !NUEVOS.includes(k))].sort())
  })

  it('las recompensas son 7 paletas (la octava, la de Infinito veloz, ahora es de un secreto), 8 efectos y 8 marcos, todas distintas y existentes', () => {
    const todos = { paleta: Object.keys(PALETAS), efecto: EFECTOS, marco: MARCOS }
    for (const tipo of ['paleta', 'efecto', 'marco'] as const) {
      const ids = claves.map((k) => RECOMPENSA[k]).filter(([t]) => t === tipo).map(([, id]) => id)
      const n = tipo === 'paleta' ? 7 : 8
      expect(ids, tipo).toHaveLength(n)
      expect(new Set(ids).size, tipo).toBe(n)
      for (const id of ids) {
        expect(todos[tipo].slice(1), `${tipo} ${id}`).toContain(id) // el primero es el de siempre, no se gana
        expect(es.cosmeticos[tipo][id], `${tipo} ${id}`).toBeDefined()
      }
    }
  })

  it('Capa 2: Primer Cristal, los seis del comienzo y los 8 de la 1.2, con textos, escena y recompensa nueva que existe', () => {
    const c1 = Object.keys(LOGROS_C2)
    expect(c1).toHaveLength(15)
    expect(CAPAS[1].logros).toEqual(c1)
    const todos: Record<string, string[]> = { paleta: Object.keys(PALETAS), efecto: EFECTOS, marco: MARCOS, fondo: FONDOS }
    const usados = new Set(claves.map((k) => RECOMPENSA[k].join(':')))
    for (const k of c1) {
      expect([es.logros.lista[k], en.logros.lista[k], ESCENAS[k]], k).not.toContain(undefined)
      if (NUEVOS.includes(k)) continue // dan solo un efecto en el juego (tests/recompensas.test.ts)
      const [tipo, id] = RECOMPENSA[k]
      expect(todos[tipo], `${k}: ${tipo}:${id}`).toContain(id)
      expect(usados.has(`${tipo}:${id}`), `${tipo}:${id} repetido`).toBe(false)
      usados.add(`${tipo}:${id}`)
    }
  })

  it('Capa 2: cada condición', () => {
    const s = estadoInicial()
    const ganados = (x: typeof s) => nuevosLogros(x, 0, {}).filter((k) => k in LOGROS_C2)
    expect(ganados(s)).toEqual([])
    expect(CAPAS[1].abierta(s)).toBe(false)
    expect(ganados({ ...s, infinitos: 1 })).toContain('cristal')
    expect(CAPAS[1].abierta({ ...s, infinitos: 1 })).toBe(true)
    const esc = { ...s.escarcha, abierta: true }
    expect(ganados({ ...s, escarcha: esc })).toEqual(['escarcha'])
    expect(ganados({ ...s, escarcha: { ...esc, esquirlas: 1 } })).toContain('romper')
    expect(ganados({ ...s, escarcha: { ...esc, mejoras: { ...esc.mejoras, brillo: 1 } } })).toContain('romper')
    const red = Object.fromEntries([...ANILLO3].map((id) => [id, NIVEL_MAX_RED]))
    expect(ganados({ ...s, red: { ...s.red, ...red } })).toContain('anillo3')
    expect(ganados({ ...s, red: { ...s.red, ...red, [[...ANILLO3][0]]: NIVEL_MAX_RED - 1 } })).not.toContain('anillo3')
    for (const d of ['vacancia', 'dislocacion', 'macla', 'impureza', 'fatiga', 'frontera', 'inclusion', 'vidrio'])
      expect(ganados({ ...s, defectos: { ...s.defectos, completos: [d] } })).toEqual([d])
    expect(ganados({ ...s, red: { ...s.red, ruptura: 1 } })).toEqual(['romperInfinito'])
    expect(ganados({ ...s, infinitos: 9 })).not.toContain('diezInfinitos')
    expect(ganados({ ...s, infinitos: 10 })).toContain('diezInfinitos')
    // Quien ya fundió (la Fundición reinicia la Capa 2) recibe los nuevos igual.
    expect(ganados({ ...s, fuego: { ...s.fuego, fundiciones: 1 } })).toEqual(NUEVOS)
    expect(ganados({ ...s, cristalesTotales: INFINITO.div(10) })).not.toContain('finCapa')
    expect(ganados({ ...s, cristalesTotales: INFINITO })).toContain('finCapa')
  })

  it('una partida nueva no tiene logros y solo los cosméticos de siempre', () => {
    expect(nuevosLogros(estadoInicial(), 0, {})).toEqual([])
    expect(desbloqueados('paleta', Object.keys(PALETAS), {})).toEqual(['arena'])
    expect(desbloqueados('paleta', Object.keys(PALETAS), { granos: true })).toEqual(['arena', 'brasa'])
    expect(elegido('paleta', Object.keys(PALETAS), 'brasa', {})).toBe('arena') // elegida pero no ganada
  })

  it('el cursor de cada capa llega con todos sus logros; el de la Capa 3, con la Ignición', () => {
    const todos = (ks: string[]) => Object.fromEntries(ks.map((k) => [k, true]))
    const capa1 = todos(Object.keys(LOGROS)), capa2 = todos(Object.keys(LOGROS_C2))
    expect(desbloqueados('cursor', CURSORES, { ...capa1, derrumbe: false })).toEqual(['sistema'])
    expect(desbloqueados('cursor', CURSORES, capa1)).toEqual(['sistema', 'arena'])
    expect(desbloqueados('cursor', CURSORES, capa2)).toEqual(['sistema', 'cristal'])
    expect(desbloqueados('cursor', CURSORES, conIgnicion({}, { capa4: true }))).toEqual(['sistema', 'brasa'])
    expect(elegido('cursor', CURSORES, 'cristal', capa1)).toBe('sistema')
  })
})

// shortcut: solo compara claves, no que el texto esté bien traducido.
describe('en.ts', () => {
  const claves = (o: unknown, p = ''): string[] =>
    o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => [p + k, ...claves(v, `${p}${k}.`)]) : []
  it('tiene las mismas claves que es.ts', () => expect(claves(en).sort()).toEqual(claves(es).sort()))
})

describe('logros secretos (I10)', async () => {
  const { SISTEMA, secreto } = await import('../src/ui/logros')
  it('todo SISTEMA apunta a logros que existen', () => for_(Object.keys(SISTEMA)))
  const for_ = (ks: string[]) => ks.forEach((k) => expect(LOGROS[k] ?? LOGROS_C2[k], k).toBeDefined())
  it('Infinito veloz (se perdía para siempre) es secreto con pista y mismo id: se gana igual y quien lo tenía lo conserva', async () => {
    const { SECRETOS, premioSecreto } = await import('../src/ui/logros')
    expect(SECRETOS).toContain('infinitoRapido')
    expect(LOGROS.infinitoRapido).toBeUndefined()
    expect(premioSecreto('infinitoRapido')).toEqual(['paleta', 'oroViejo'])
    expect(es.logros.secretosLista.infinitoRapido).toHaveLength(3)
    expect(en.logros.secretosLista.infinitoRapido).toHaveLength(3)
    const s = estadoInicial()
    expect(nuevosLogros({ ...s, infinitos: 1, tiempoTotal: 3600 }, 0, {})).toContain('infinitoRapido')
    expect(nuevosLogros({ ...s, infinitos: 1, tiempoTotal: 3 * 3600 }, 0, {})).not.toContain('infinitoRapido')
    expect(nuevosLogros({ ...s, infinitos: 1, tiempoTotal: 3600 }, 0, { infinitoRapido: true })).not.toContain('infinitoRapido')
    expect(desbloqueados('paleta', Object.keys(PALETAS), { infinitoRapido: true })).toContain('oroViejo')
  })

  it('sin el sistema visto y sin conseguir: secreto; conseguido o visto: no', () => {
    expect(secreto('cascada', {}, {})).toBe(true)
    expect(secreto('cascada', {}, { cascada: true })).toBe(false)
    expect(secreto('cascada', { cascada: true }, {})).toBe(false)
    expect(secreto('derrumbe', {}, {})).toBe(false)
  })
})
