// La Ayuda por capas: cada mecánica del juego tiene su entrada, lo no descubierto sale como "???" con su requisito y
// los textos no nombran lo que ya no existe.
import { describe, expect, it } from 'vitest'
import {
  AUTOS_BETA, CFG1, CFG4, COMPRAS_ESQUIRLAS, MEJORAS_HORNO, MUTACIONES, NODOS_FUEGO, POR_MEMORIA, SECTORES, estadoInicial, type State,
} from '../src/core'
import { en } from '../src/strings/en'
import { es } from '../src/strings/es'
import { MECANICAS, capasAyuda, entrada, valores } from '../src/ui/ayudaCapas'

/** Todo lo que el juego tiene, sacado del código: claves de la tienda, autocompradores, pantallas, sectores, nodos de fuego… */
const DEL_JUEGO = [
  'pila', 'caudal', 'anillos', 'compresion', 'infinito', 'fuera_de_linea',
  ...CFG1.colores.map((_, i) => `color${i}`), ...MUTACIONES.map((m) => `mut_${m}`),
  ...[...Object.keys(CFG1.autocompradores), ...Object.keys(POR_MEMORIA), ...AUTOS_BETA, 'escarcha', 'escarcha_mejoras', 'fundicion', 'colapso', 'orbitas', 'vacio', 'suelta', 'papel', 'antiarena', 'seguimiento', 'nebulosa', 'elementos'].map((k) => `auto:${k}`),
  'cristales', 'automatizacion', 'memoria', 'romper', 'pulido', ...Object.keys(es.cristal.pantallas).map((k) => `pantalla:${k}`),
  'fundicion', 'temperatura', 'temple', 'refrigerante', 'cristales_s', 'ignicion',
  ...NODOS_FUEGO.map((k) => `fuego:${k}`), ...SECTORES.map((k) => `sector:${k}`),
  'colapso', 'gravedad', 'evolucion', 'planetas', 'resonancias', 'cometa', 'vacio', 'pi', 'geometrias', 'pozo', 'luz', 'tiempo', 'criticalidad', 'antiarena', 'oscura', 'expansion',
  ...MEJORAS_HORNO.map((k) => `horno:${k}`), ...COMPRAS_ESQUIRLAS.map((k) => `esq:${k}`),
]

/** Una partida con todo: fuego en los 25 nodos, Escarcha abierta, Defectos, Estratos, Ruptura. */
function todo(): State {
  const s = estadoInicial()
  return {
    ...s, infinitos: 5, coloresDesbloqueados: CFG1.colores.length,
    red: { ...s.red, estratos: 1, ruptura: 1, defectos: 1, memoria: 4 },
    escarcha: { ...s.escarcha, abierta: true },
    fuego: { ...s.fuego, fundiciones: 3, nodos: [...NODOS_FUEGO], brasasTotales: 1e9 },
    estrella: { ...s.estrella, encendida: true, elementos: 26, colapsos: 3, estelar: Object.keys(CFG4.estelar.nodos) },
  }
}
const vistosTodos = Object.fromEntries(['tienda', 'color0', 'anillos', 'compresion', 'cascada', 'mutaciones', 'auto', 'capa4', 'cristales_s'].map((k) => [k, true]))

describe('Ayuda por capas', () => {
  it('cada mecánica del juego tiene su entrada', () => {
    const cubierto = new Set(MECANICAS.flatMap((m) => m.cubre))
    expect(DEL_JUEGO.filter((k) => !cubierto.has(k))).toEqual([])
  })

  it('ids únicos y las tres capas tienen entradas', () => {
    expect(new Set(MECANICAS.map((m) => m.id)).size).toBe(MECANICAS.length)
    for (const c of ['pila', 'cristalizacion', 'fuego']) expect(MECANICAS.some((m) => m.capa === c)).toBe(true)
  })

  it('cada entrada tiene sus textos en los dos idiomas, sin huecos', () => {
    const n = valores(todo())
    for (const t of [es, en]) for (const m of MECANICAS) {
      const x = t.ayuda.m[m.id]
      expect(x, m.id).toBeDefined()
      const textos = [x.titulo, x.req(n), x.que(n), x.como(n), x.consejo(n), ...x.numeros(n)]
      for (const s of textos) expect(s, `${m.id}: ${s}`).not.toMatch(/undefined|NaN/)
      for (const s of [x.titulo, x.que(n), x.como(n), x.consejo(n)]) expect(s.length, m.id).toBeGreaterThan(0)
      expect(x.numeros(n).length, m.id).toBeGreaterThan(0)
    }
  })

  it('lo bloqueado sale como "???" con su requisito, sin nada más', () => {
    const s = estadoInicial()
    const bloqueadas = MECANICAS.filter((m) => m.capa === 'pila' && !m.abierta(s, {}))
    expect(bloqueadas.map((m) => m.id)).toEqual(['caudal', 'colores', 'anillos', 'compresion', 'cascada', 'mutaciones', 'auto', 'infinito'])
    for (const m of MECANICAS.filter((m) => !m.abierta(s, {}))) {
      const e = entrada(m, s, {})
      expect(e.titulo, m.id).toBe('???')
      expect(e.req.length, m.id).toBeGreaterThan(0)
      expect([e.que, e.como, e.consejo, ...e.numeros].join(''), m.id).toBe('')
    }
    // Recién fundido, sin nodos de fuego: lo de los nodos sigue escondido.
    const f = { ...s, fuego: { ...s.fuego, fundiciones: 1 } }
    for (const id of ['horno', 'lecho', 'desborde', 'escarcha_eterna', 'relicario_fuego', 'cargas', 'fusion', 'fundicion_auto', 'cristales_s', 'ignicion'])
      expect(entrada(MECANICAS.find((m) => m.id === id)!, f, {}).titulo, id).toBe('???')
  })

  it('con todo descubierto, nada sale como "???"', () => {
    const s = todo()
    for (const m of MECANICAS) expect(entrada(m, s, vistosTodos).abierta, m.id).toBe(true)
  })

  it('pestañas: solo las capas alcanzadas; la de fuego, solo en la beta', () => {
    const s = estadoInicial()
    expect(capasAyuda(s, false)).toEqual(['pila'])
    const c1 = { ...s, infinitos: 1 }
    expect(capasAyuda(c1, true)).toEqual(['pila', 'cristalizacion'])
    const f = { ...s, fuego: { ...s.fuego, fundiciones: 1 } }
    expect(capasAyuda(f, false)).toEqual(['pila', 'cristalizacion'])
    expect(capasAyuda(f, true)).toEqual(['pila', 'cristalizacion', 'fuego'])
  })

  it('no nombra lo que ya no existe', () => {
    const n = valores(todo())
    const todos = [es, en].flatMap((t) => Object.values(t.ayuda.m).flatMap((x) => [x.titulo, x.req(n), x.que(n), x.como(n), x.consejo(n), ...x.numeros(n)])).join('\n')
    // La Resonancia vieja era una mejora de la Arena; la de los planetas (Capa 4) es otra cosa.
    const abajo = [es, en].flatMap((t) => MECANICAS.filter((m) => m.capa !== 'vacio').flatMap(({ id }) => { const x = t.ayuda.m[id]; return [x.titulo, x.que(n), x.como(n), x.consejo(n)] })).join('\n')
    expect(abajo).not.toMatch(/resonancia|resonance/i)
    expect(todos).not.toMatch(/segundo embudo|second funnel|pila doble|pilas dobles|double pile|próxima compresión|next compression/i)
  })
})
