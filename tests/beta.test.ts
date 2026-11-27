// Capa 2, fase 1B: la marca de beta en el guardado, entrar y volver, y la verificación de códigos.
import { describe, expect, it } from 'vitest'
import { campoInvalido, estadoInicial, tick } from '../src/core'
import type { Almacen } from '../src/guardado/almacen'
import { COPIA_ANTES_BETA, codigoValido, entrarBeta, hashCodigo, leerAntesDeBeta, normalizarCodigo, volverDeBeta } from '../src/guardado/beta'
import { HASHES_BETA } from '../src/guardado/codigosBeta'
import { CLAVE, COPIA_BETA, cargar, deserializar, esBeta, guardar, leerCopias, serializar, type Partida } from '../src/guardado/guardado'
import MITAD_CAPA1 from './fixtures/mitad_capa1.json?raw'

const partida = (extra: Partial<Partida> = {}): Partida => ({ estado: tick(estadoInicial(), 30), guardadoEn: 1.7e12, vistos: { guias: true }, record: 5, logros: {}, ...extra })
const memoria = () => {
  const m = new Map<string, string>()
  const a: Almacen = { leer: (k) => m.get(k) ?? null, escribir: (k, t) => void m.set(k, t) }
  return { a, m }
}
const MARCA = { codigo: 'ABCD2345', desde: 1.71e12 }

describe('marca de beta en la partida', () => {
  it('sin la marca el guardado no cambia: ni el campo aparece, y una partida real de antes no es beta', () => {
    expect(serializar(partida())).not.toContain('beta')
    expect(esBeta(partida())).toBe(false)
    expect(esBeta(deserializar(MITAD_CAPA1))).toBe(false)
    expect(deserializar(MITAD_CAPA1).beta).toBeUndefined()
  })

  it('ida y vuelta con la marca', () => {
    const p = deserializar(serializar(partida({ beta: MARCA })))
    expect(p.beta).toEqual(MARCA)
    expect(esBeta(p)).toBe(true)
  })

  it('una marca rota (editada a mano) se descarta sin invalidar la partida', () => {
    for (const beta of [{ codigo: 'abcd2345', desde: 1 }, { codigo: 'ABCD0123', desde: 1 }, { codigo: 'ABCD2345' }, 'si', { codigo: 'ABCD2345', desde: 'ayer' }]) {
      const texto = serializar(partida()).replace(/}$/, `,"beta":${JSON.stringify(beta)}}`)
      expect(esBeta(deserializar(texto))).toBe(false)
    }
  })
})

describe('entrar y volver de la beta', () => {
  it('entrar: respaldo "Antes de la beta" sin marca y la partida marcada con el código', () => {
    const { a, m } = memoria()
    entrarBeta(a, partida(), 'ABCD2345', 1.8e12)
    const antes = leerAntesDeBeta(a)!
    expect(esBeta(antes)).toBe(false)
    expect(antes.estado.tiempoTotal).toBe(30)
    const ahora = cargar(a, 0) as Partida
    expect(ahora.beta).toEqual({ codigo: 'ABCD2345', desde: 1.8e12 })
    expect(m.has(COPIA_ANTES_BETA)).toBe(true)
  })

  it('un código que no tiene la forma no marca nada', () => {
    const { a, m } = memoria()
    expect(() => entrarBeta(a, partida(), 'abc', 1)).toThrow()
    expect(m.size).toBe(0)
  })

  it('si el respaldo no se puede escribir, la partida no queda marcada', () => {
    const { a, m } = memoria()
    const lleno: Almacen = { leer: a.leer, escribir: (k, t) => { if (k === COPIA_ANTES_BETA) throw new Error('sin lugar'); a.escribir(k, t) } }
    expect(() => entrarBeta(lleno, partida(), 'ABCD2345', 1)).toThrow()
    expect(esBeta(deserializar(m.get(CLAVE)!))).toBe(false)
  })

  it('volver: la de antes con la fecha de ahora, y la beta queda en los respaldos', () => {
    const { a } = memoria()
    entrarBeta(a, partida(), 'ABCD2345', 1.8e12)
    guardar(a, { ...partida({ beta: MARCA }), estado: tick(estadoInicial(), 99) }) // jugó en la beta
    volverDeBeta(a, 1.9e12)
    const p = cargar(a, 0) as Partida
    expect(esBeta(p)).toBe(false)
    expect(p.guardadoEn).toBe(1.9e12) // sin "ausencia" por el tiempo en la beta
    expect(p.estado.tiempoTotal).toBe(30)
    const beta = leerCopias(a).find((c) => c.clave === COPIA_BETA)!
    expect(esBeta(beta.partida)).toBe(true)
    expect(beta.partida.estado.tiempoTotal).toBe(99)
  })

  it('volver sin partida de antes: tira y no toca nada', () => {
    const { a, m } = memoria()
    guardar(a, partida({ beta: MARCA }))
    const antes = m.get(CLAVE)
    expect(() => volverDeBeta(a, 1)).toThrow()
    expect(m.get(CLAVE)).toBe(antes)
  })
})

describe('códigos de beta (sin servidor)', () => {
  it('un código vale si su hash está en la lista; escrito en minúsculas o con guion también', async () => {
    const lista = [await hashCodigo('ABCD2345')]
    expect(await codigoValido('ABCD2345', lista)).toBe(true)
    expect(await codigoValido(normalizarCodigo(' abcd-2345 '), lista)).toBe(true)
    expect(await codigoValido('ABCD2346', lista)).toBe(false)
    expect(await codigoValido('abcd2345', lista)).toBe(false) // sin normalizar no tiene la forma
  })

  it('la lista del juego trae hashes SHA-256 y ninguno es de un código obvio', async () => {
    expect(HASHES_BETA.length).toBeGreaterThan(0)
    for (const h of HASHES_BETA) expect(h).toMatch(/^[0-9a-f]{64}$/)
    expect(await codigoValido('AAAAAAAA')).toBe(false)
  })

  it('el hash es el mismo que el de scripts/codigos_beta.py (sha256 de "avalancha-beta:" + código)', async () => {
    expect(await hashCodigo('ABCD2345')).toBe('b31ffa27ba02c715219314c5155f21ea857e39d9149e24f3247de8c89466ce5e')
  })
})

// Fase 11 (auditoría): una partida beta guardada por cada fase, de la 1B a la 9, se carga con el código de hoy en un solo paso
// (cada test de fase prueba solo la anterior). Lo que no existía se completa en cero; lo que tenía se conserva.
describe('partidas beta viejas de cada fase', () => {
  // Lo que agregó cada fase al guardado (estado.fuego, interruptores y Automatización), de la más nueva a la más vieja.
  const NUEVO: [string, (d: any) => void][] = [
    ['9', (d) => { delete d.estado.fuego.compras; delete d.estado.fuego.compresiones; delete d.estado.auto.fundicion; delete d.estado.automat.fundicion }],
    ['8', (d) => { delete d.estado.fuego.cargas }],
    ['7', (d) => { delete d.estado.auto.escarcha_mejoras }],
    ['6', (d) => { delete d.estado.fuego.vuelta }],
    ['5', (d) => { delete d.estado.fuego.vidrio; delete d.estado.fuego.horno }],
    ['4', (d) => { delete d.estado.fuego.repartos; delete d.estado.fuego.reparto }],
    ['3', (d) => { delete d.estado.fuego }], // la 1B no tenía fuego
  ]
  const i0 = estadoInicial()
  const hoy = (): Partida => partida({ beta: MARCA, estado: { ...tick(estadoInicial(), 30),
    fuego: { ...i0.fuego, brasas: 4, brasasTotales: 9, fundiciones: 3, nodos: ['memoria', 'estratos'] } } })
  NUEVO.forEach((_, k) => {
    const de = k === NUEVO.length - 1 ? '1B' : NUEVO[k + 1][0]
    it(`fase ${de}`, () => {
      const d = JSON.parse(serializar(hoy()))
      for (const [, quitar] of NUEVO.slice(0, k + 1)) quitar(d)
      const p = deserializar(JSON.stringify(d))
      expect(p.beta).toEqual(MARCA)
      const f = p.estado.fuego
      if (de === '1B') expect(f).toEqual(i0.fuego)
      else expect(f).toMatchObject({ brasas: 4, brasasTotales: 9, fundiciones: 3, nodos: ['memoria', 'estratos'] })
      expect(f.repartos).toEqual(i0.fuego.repartos) // las que no los tenían reciben los de config
      expect(f.vidrio.eq(0) && f.vuelta === 0 && f.compresiones === 0).toBe(true)
      expect(f.cargas).toEqual(i0.fuego.cargas)
      expect(p.estado.auto.fundicion).toBe(false) // fundir reinicia dos capas: arranca apagada
      expect(p.estado.automat.fundicion).toEqual(i0.automat.fundicion)
      // se juega, se vuelve a guardar igual y no queda nada sin número
      const s = tick(p.estado, 1)
      expect(campoInvalido(s)).toBe('')
      const otra = serializar({ ...p, estado: s })
      expect(serializar(deserializar(otra))).toBe(otra)
    })
  })
})
