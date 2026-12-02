// Pulido de la Capa 2, limpieza (docs/capa2/pulido/limpieza.md): se van el Pulido de reliquias y la Esquirla de fuego, con lo
// gastado devuelto, y desde la primera Fundición el Relicario es un resumen (fusionar y engarzar las mejores, solos).
import { describe, expect, it, vi } from 'vitest'
import { brasasEsquirlaFuego, elegir, equiparMejores, estadoInicial, fusionarSolas, pulir, relicarioResumen, type Pieza, type State } from '../src/core'
import { deserializar, serializar, type Partida } from '../src/guardado/guardado'

vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica' } })) // las conexiones formatean números (sin el audio de los ajustes)

const i0 = estadoInicial()
const MARCA = { codigo: 'ABCDEFGH', desde: 1 }
const partida = (estado: State, beta = true): Partida => ({ estado, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, ...(beta && { beta: MARCA }) })
const pz = (id: number, tipo: string, nivel: number): Pieza => ({ id, tipo, nivel, foto: '', inf: id })
const conPiezas = (s: State, piezas: Pieza[], equipadas: number[] = []): State => ({ ...s, relicario: { ...s.relicario, piezas, equipadas } })

describe('Esquirla de fuego sale', () => {
  it('las Brasas gastadas (nivel i costaba 2^i) se devuelven al cargar, una sola vez', () => {
    expect([0, 1, 2, 4].map(brasasEsquirlaFuego)).toEqual([0, 1, 3, 15])
    const s = { ...i0, fuego: { ...i0.fuego, fundiciones: 2, brasas: 10, brasasTotales: 40 } }
    const d = JSON.parse(serializar(partida(s)))
    d.estado.fuego.compras = { esquirla_fuego: 4, geoda: 1 }
    const q = deserializar(JSON.stringify(d)).estado
    expect(q.fuego.brasas).toBe(25)
    expect(q.fuego.compras).toEqual({ geoda: 1 })
    expect(deserializar(serializar(partida(q))).estado.fuego.brasas).toBe(25)
  })
})

describe('el Pulido de reliquias se va (beta)', () => {
  const s0 = conPiezas({ ...i0, infinitos: 5, escarcha: { ...i0.escarcha, abierta: true, esquirlas: 1e9 } }, [pz(1, 'cauce', 0)])
  const fundida = (s: State): State => ({ ...s, fuego: { ...s.fuego, fundiciones: 1 } })
  it('lo gastado se cuenta y vuelve al cargar en la beta ya fundida; la partida pública lo conserva', () => {
    const p = pulir(s0, 1)
    const gasto = s0.escarcha.esquirlas - p.escarcha.esquirlas
    expect(gasto).toBeGreaterThan(0)
    expect(p.escarcha.pulido).toBe(gasto)
    const b = deserializar(serializar(partida(fundida(p)))).estado
    expect([b.escarcha.esquirlas, b.escarcha.pulido]).toEqual([s0.escarcha.esquirlas, 0])
    expect(b.relicario.piezas[0].nivel).toBe(1) // la pieza pulida se queda como está
    const pub = deserializar(serializar(partida(p, false))).estado
    expect([pub.escarcha.esquirlas, pub.escarcha.pulido]).toEqual([p.escarcha.esquirlas, gasto])
  })
  it('en la beta sin Fundiciones el Pulido sigue: recargar no lo devuelve (si no, pulir sería gratis)', () => {
    const p = pulir(s0, 1)
    const b = deserializar(serializar(partida(p))).estado
    expect([b.escarcha.esquirlas, b.escarcha.pulido]).toEqual([p.escarcha.esquirlas, p.escarcha.pulido])
    expect(pulir(fundida(s0), 1)).toEqual(fundida(s0)) // desde la primera Fundición ya no se puede pulir
  })
  it('una partida de antes de contarlo arranca en 0', () => {
    const d = JSON.parse(serializar(partida(s0)))
    delete d.estado.escarcha.pulido
    expect(deserializar(JSON.stringify(d)).estado.escarcha.pulido).toBe(0)
  })
})

describe('Relicario resumen', () => {
  const fund = (s: State): State => ({ ...s, fuego: { ...s.fuego, fundiciones: 1 } })
  const base = { ...i0, infinitos: 9, relicario: { ...i0.relicario, regla: { ...i0.relicario.regla, fusionar: false, equipar: false } } }
  it('solo desde la primera Fundición', () => {
    expect(relicarioResumen(base)).toBe(false)
    expect(relicarioResumen(fund(base))).toBe(true)
  })
  it('con los interruptores apagados igual fusiona y engarza las mejores', () => {
    const s = fund(conPiezas(base, [pz(1, 'cauce', 0), pz(2, 'cauce', 0), pz(3, 'cauce', 0), pz(4, 'cascada', 2)], [4]))
    const f = fusionarSolas(s)
    expect(f.relicario.piezas.map((p) => p.nivel).sort()).toEqual([1, 2])
    expect(f.relicario.equipadas).toEqual(equiparMejores(f).relicario.equipadas) // las mejores (con la Red en 0, un espacio)
    expect(f.relicario.piezas.find((p) => p.id === f.relicario.equipadas[0])!.nivel).toBe(2)
    expect(fusionarSolas(s.fuego.fundiciones ? { ...s, fuego: { ...s.fuego, fundiciones: 0 } } : s).relicario.piezas.length).toBe(4) // en la Capa 1, como siempre
  })
  it('elegir el tipo sigue siendo del jugador y la nueva se engarza si es mejor', () => {
    const s = fund({ ...base, relicario: { ...base.relicario, pendiente: 9, faltan: 1, foto: '' } })
    const e = elegir(s, 'mutaciones')
    expect(e.relicario.piezas.map((p) => p.tipo)).toEqual(['mutaciones'])
    expect(e.relicario.equipadas).toEqual([e.relicario.piezas[0].id])
  })
  it('al cargar en la beta lo suelto se fusiona (nada se pierde) y cargar dos veces da lo mismo', () => {
    const s = fund(conPiezas(base, [pz(1, 'cauce', 0), pz(2, 'cauce', 0), pz(3, 'cauce', 0), pz(4, 'cascada', 3)], [4]))
    const t = serializar(deserializar(serializar(partida(s))))
    const q = deserializar(t).estado
    expect(q.relicario.piezas.map((p) => p.nivel).sort()).toEqual([1, 3])
    expect(q.relicario.equipadas).toEqual([4])
    expect(serializar(deserializar(t))).toBe(t)
  })
})

describe('conexiones de cada pantalla (interfaz)', async () => {
  const { conexiones } = await import('../src/ui/conexiones')
  const { txt } = await import('../src/strings')
  const { NODOS_FUEGO } = await import('../src/core')
  const s: State = { ...i0, escarcha: { ...i0.escarcha, abierta: true }, fuego: { ...i0.fuego, fundiciones: 50, nodos: [...NODOS_FUEGO], temple: 20, cargas: [5, 4, 1, 1, 1, 1, 1, 1], optica: { lupa: 1, prisma: 0, espejo: 1, lente: 1 } } }
  it('cada pantalla dice de dónde viene y a dónde va, y cada boca tiene nombre y explicación', () => {
    for (const [p, horno] of [['relicario', false], ['red', false], ['estratos', false], ['estratos', true], ['defectos', false], ['escarcha', false]] as const) {
      const { entra, sale } = conexiones(s, p, horno)
      expect(entra.length, p).toBeGreaterThan(0)
      expect(sale.length, p).toBeGreaterThan(0)
      for (const e of [...entra, ...sale]) {
        expect(txt.fuego.conexiones.nombres[e.id], e.id).toBeTruthy()
        expect(txt.fuego.conexiones.que[e.id], e.id).toBeTruthy()
        expect(e.valor ?? '', e.id).not.toMatch(/NaN|Infinity|undefined/)
      }
    }
    expect(conexiones(s, 'estratos', true).entra.map((e) => e.id)).toContain('calor') // el Horno muestra de dónde viene el calor
  })
  it('ningún número a la vista sin unidad: los conteos sueltos van al tooltip con su frase', () => {
    for (const [p, horno] of [['relicario', false], ['red', false], ['estratos', false], ['estratos', true], ['defectos', false], ['escarcha', false]] as const) {
      const { entra, sale } = conexiones(s, p, horno)
      for (const e of [...entra, ...sale]) if (e.valor) expect(e.valor, `${p} ${e.id}`).toMatch(/[×+]|K|\/s|[a-zA-Z]/)
    }
    const red = conexiones(s, 'red').entra
    expect(red.find((e) => e.id === 'cristales')?.detalle).toMatch(/Cristales/)
    expect(red.find((e) => e.id === 'fundicion')?.detalle).toMatch(/Brasa/)
  })
})
