// El arranque: hasta el primer toque solo está la pila; después, de a una cosa. Y las partidas de antes no ven nada de nuevo.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { CFG1, estadoInicial, punado, tick, type State } from '../src/core'
import { deserializar, importar } from '../src/guardado/guardado'
import { en } from '../src/strings/en'
import { es } from '../src/strings/es'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica' }, avisoActivo: () => true, uiMs: () => 100, quieto: () => false }))
import mitad from './fixtures/mitad_capa2.json?raw'
import infinito from './fixtures/guardado_capa1_infinito.json?raw'
import real from '../docs/capa3/partidas/mi_partida_fin_capa2.txt?raw'
const { invitaTocar, juego, revelar, vistosAlCargar } = await import('../src/ui/juego.svelte')

const R = CFG1.revelado
const HERRAMIENTAS = Object.keys(R.minutos)
beforeEach(() => { juego.vistos = { guias: true, arranque: true }; juego.guias = []; juego.capa = 'arena' })

/** Juega con `caudal` niveles y anota a qué segundo aparece cada cosa. */
function jugar(hasta: number, tocaEn = Infinity, compraEn = Infinity) {
  let s: State = estadoInicial()
  const cuando: [string, number][] = []
  while (s.tiempoTotal < hasta) {
    s = tick(s, 0.1)
    if (s.tiempoTotal >= tocaEn && invitaTocar()) { s = punado(s); juego.vistos = { ...juego.vistos, punado: true } }
    if (s.tiempoTotal >= compraEn) s = { ...s, caudal: 1 }
    const antes = juego.vistos
    revelar(s)
    for (const k in juego.vistos) if (!antes[k]) cuando.push([k, s.tiempoTotal])
  }
  return cuando
}

describe('arranque de una partida nueva', () => {
  it('sin tocar no aparece nada hasta primer_toque_s, y la invitación sigue aunque llegue la tienda', () => {
    const c = jugar(R.primer_toque_s + 10)
    expect(c[0][1]).toBeGreaterThanOrEqual(R.primer_toque_s)
    expect(juego.vistos.tienda).toBe(true)
    expect(invitaTocar()).toBe(true)
  })

  it('después del primer toque, de a una cosa, y Ámbar recién con el primer Caudal', () => {
    const c = jugar(40, 2, 15)
    expect(c.slice(0, 4).map(([k]) => k)).toEqual(['derrumbes', 'tienda', 'logros', 'color0'])
    expect(c[0][1]).toBeLessThan(2.2)
    expect(c[3][1]).toBeGreaterThanOrEqual(15)
    for (let i = 1; i < c.length; i++) expect(c[i][1] - c[i - 1][1], c[i][0]).toBeGreaterThanOrEqual(R.uno_cada_s - 0.01)
  })

  it('cada herramienta tiene su guía, corta, en los dos idiomas', () => {
    for (const t of [es, en]) for (const k of [...HERRAMIENTAS, 'tienda', 'color0', 'anillos', 'compresion'])
      expect((t.guia.indicador[k] ?? '').length, k).toSatisfy((n: number) => n > 0 && n <= 90)
  })
})

describe('partidas que ya existen', () => {
  it.each([['mitad de la Capa 2', mitad], ['Capa 1 en el Infinito', infinito], ['real, fin de la Capa 2', real]])('%s: ni guías ni revelados de la Arena', (_, t) => {
    const p = t.trim().startsWith('{') ? deserializar(t) : importar(t)
    juego.vistos = vistosAlCargar(p.estado, p.vistos)
    expect(invitaTocar()).toBe(false)
    const antes = juego.vistos
    for (let i = 0; i < 20; i++) revelar({ ...p.estado, tiempoTotal: p.estado.tiempoTotal + i * 5 })
    expect(juego.guias.filter((k) => !k.startsWith('c2_') && !k.startsWith('c3_') && !k.startsWith('c4_'))).toEqual([])
    for (const k of ['tienda', 'color0', 'logros', ...HERRAMIENTAS]) expect(antes[k], k).toBe(true)
  })

  it('una de antes con la tienda recién aparecida conserva todas las herramientas; una nueva a medio arranque sigue su orden', () => {
    const s = { ...estadoInicial(), tiempoTotal: 20 }
    expect(vistosAlCargar(s, { guias: true, tienda: true })).toMatchObject({ punado: true, logros: true, foto: true, cascada_cerrada: true })
    const nueva = { guias: true, arranque: true, tienda: true }
    expect(vistosAlCargar(s, nueva)).toBe(nueva)
  })
})
