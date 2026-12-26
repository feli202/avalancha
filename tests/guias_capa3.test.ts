// Guías de la Capa 3: una tarjeta por mecánica nueva, la primera vez que estás en su lugar, una sola vez en la vida de la
// partida, de a una y con su página en la Ayuda. Las partidas que ya pasaron esos puntos las ven al entrar a cada lugar.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { INFINITO, NODOS_FUEGO, estadoInicial, type State } from '../src/core'
import { en } from '../src/strings/en'
import { es } from '../src/strings/es'
import { MECANICAS } from '../src/ui/ayudaCapas'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica', calma: false }, avisoActivo: () => true, quieto: () => false, uiMs: () => 100 }))
const { GUIAS_C3, guiaEnSuLugar, juego, revelar, verAyuda, vista, yaVisto } = await import('../src/ui/juego.svelte')

const FUENTES = import.meta.glob(['../src/ui/*.svelte', '../src/capas/*/pantallas/*.svelte'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const i0 = estadoInicial()
/** Una partida avanzada de la Capa 3: todo el fuego encendido. */
const avanzada: State = { ...i0, infinitos: 9, escarcha: { ...i0.escarcha, abierta: true }, fuego: { ...i0.fuego, fundiciones: 40, nodos: [...NODOS_FUEGO], brasasTotales: 1e6 } }
const ir = (capa: typeof juego.capa, pantalla = 'red') => { juego.capa = capa; juego.pantalla = pantalla; juego.horno = false }

beforeEach(() => { juego.vistos = { guias: true, cristales: true }; juego.guias = []; juego.cinematica = '' })

describe('guías de la Capa 3', () => {
  it('cada una tiene su tarjeta en los dos idiomas, su página en la Ayuda y algo que señalar', () => {
    const todo = Object.values(FUENTES).join('\n')
    for (const [k, g] of Object.entries(GUIAS_C3)) {
      expect(es.guia.indicador[k], k).toBeTruthy()
      expect(en.guia.indicador[k], k).toBeTruthy()
      expect(MECANICAS.some((m) => m.id === g.ayuda), `${k} → ${g.ayuda}`).toBe(true)
      expect(todo, k).toMatch(new RegExp(`data-guia=[{"][^>]*\\b${k}\\b`))
    }
  })

  it('Capa 4: cada página de la Ayuda tiene su guía la primera vez', () => {
    const conGuia = new Set(Object.values(GUIAS_C3).map((g) => g.ayuda))
    expect(MECANICAS.filter((m) => m.capa === 'vacio' && !conGuia.has(m.id)).map((m) => m.id)).toEqual([])
  })

  it('una partida que ya las pasó: no se dan por vistas al cargar y salen al entrar a cada lugar, todas en cola', () => {
    ir('arena')
    expect(Object.keys(yaVisto(avanzada, {})).some((k) => k.startsWith('c3_'))).toBe(false)
    ir('motor')
    revelar(avanzada)
    const motor = ['c3_motor', 'c3_reparto', 'c3_temple', 'c3_flujo', 'c3_hitos', 'c3_bif', 'c3_camino']
    expect(juego.guias).toEqual(motor) // ninguna se pierde aunque salgan siete juntas
    expect(motor.some((k) => juego.vistos[k])).toBe(false) // se anotan recién al cerrarse
    revelar(avanzada)
    expect(juego.guias).toEqual(motor) // no se repiten en la cola
  })

  it('de a una, en su lugar; al cerrarla queda vista para siempre', () => {
    ir('motor')
    revelar(avanzada)
    expect(juego.guias.find(guiaEnSuLugar)).toBe('c3_motor')
    ir('arena')
    expect(juego.guias.find(guiaEnSuLugar)).toBeUndefined() // la del Motor espera al Motor
    ir('motor')
    vista('c3_motor')
    expect(juego.vistos.c3_motor).toBe(true)
    expect(juego.guias.find(guiaEnSuLugar)).toBe('c3_reparto')
    revelar(avanzada)
    expect(juego.guias).not.toContain('c3_motor')
  })

  it('tocar la tarjeta abre su página de la Ayuda', () => {
    ir('motor')
    revelar(avanzada)
    verAyuda('c3_hitos')
    expect(juego.panel).toBe('ayuda')
    expect(juego.ayudaEn).toBe('hitos')
    expect(juego.vistos.c3_hitos).toBe(true)
    juego.panel = null
    juego.ayudaEn = null
  })

  it('cada una aparece con su mecánica: recién fundido no hay Horno, Óptica ni bifurcaciones', () => {
    const fundida = { ...i0, infinitos: 1, fuego: { ...i0.fuego, fundiciones: 1 } }
    ir('motor')
    revelar(fundida)
    expect(juego.guias).toEqual(['c3_motor', 'c3_reparto', 'c3_flujo', 'c3_hitos', 'c3_camino'])
    ir('cristalizacion', 'estratos')
    revelar(fundida)
    expect(juego.guias.some((k) => k === 'c3_horno' || k === 'c3_optica')).toBe(false)
  })

  it('la de Fundir sale en la Arena al llegar a 1e308 Cristales, también sin haber fundido', () => {
    ir('arena')
    revelar(i0)
    expect(juego.guias).not.toContain('c3_fundicion')
    revelar({ ...i0, infinitos: 3, cristalesTotales: INFINITO })
    expect(juego.guias).toContain('c3_fundicion')
  })
})
