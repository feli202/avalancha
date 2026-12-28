// Pulido final, frente 7: ningún camino puede dejar al jugador sin una copia buena de su partida.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ELEMENTOS, INFINITO, NODOS_FUEGO, campoInvalido, colapsar, entrarCapa4, estadoInicial, tick, type State } from '../src/core'
import type { Almacen } from '../src/guardado/almacen'
import { entrarBeta, leerAntesDeBeta, volverDeBeta } from '../src/guardado/beta'
import {
  CLAVE, COPIAS, COPIA_ANTES_BETA, COPIA_CAPA4, COPIA_DIA, DIA_MS, RESPALDO, VERSION, cargar, copiarAntesDeCapa4, deserializar, esBeta, exportar, guardar, importar, leerCopias, serializar, type Partida,
} from '../src/guardado/guardado'
import { RESPALDO_PASE, codificarPase, leerCodigo, leerRespaldoPase, reemplazarConRespaldo, restaurarRespaldo } from '../src/guardado/pase'
import VIEJAS from './fixtures/guardados_viejos.json'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica' }, avisoActivo: () => true, quieto: () => true, uiMs: () => 100 }))

const T = 1.7e12
/** `t`: segundos de juego, para reconocer cada partida. */
const partida = (t: number, extra: Partial<Partida> = {}): Partida => ({ estado: { ...estadoInicial(), tiempoTotal: t }, guardadoEn: T, vistos: {}, record: 0, logros: {}, ...extra })
/** Un almacén en memoria con `lugar` caracteres en total, como localStorage. */
const memoria = (inicial: Record<string, string> = {}, lugar = Infinity) => {
  const m = new Map(Object.entries(inicial))
  const a: Almacen = { leer: (k) => m.get(k) ?? null, escribir: (k, t) => {
    if ([...m].reduce((n, [c, v]) => n + (c === k ? 0 : v.length), 0) + t.length > lugar) throw new Error('lleno')
    m.set(k, t)
  } }
  return { a, m }
}
const tiempo = (p: unknown) => (p as Partida).estado.tiempoTotal
const hayCon = (m: Map<string, string>, t: number) => [...m.values()].some((x) => { try { return tiempo(deserializar(x)) === t } catch { return false } })

describe('partidas reales guardadas por el código de cada etapa', () => {
  // Generadas corriendo el juego de cada commit (docs/general/guardado.md).
  it.each(VIEJAS as [string, string, string][])('%s, %s: carga, juega 10 min sin NaN y exporta e importa igual', async (_, __, texto) => {
    const crudo = JSON.parse(texto), p = deserializar(texto), e = p.estado
    expect(campoInvalido(e)).toBe('')
    if (crudo.version >= 3) {
      expect(e.cristalesTotales.log10()).toBeCloseTo(Math.min(crudo.estado.fuego?.nodos.includes('ruptura') ? Infinity : INFINITO.log10(), Math.log10(crudo.estado.cristalesTotales[0]) + crudo.estado.cristalesTotales[1]), 3)
      expect(e.infinitos).toBe(crudo.estado.infinitos)
    }
    if (crudo.estado.fuego) expect([e.fuego.brasasTotales, e.fuego.fundiciones]).toEqual([crudo.estado.fuego.brasasTotales, crudo.estado.fuego.fundiciones])
    if (crudo.estado.estrella) expect([e.estrella.colapsos, e.estrella.masaTotal, e.estrella.elementos]).toEqual([crudo.estado.estrella.colapsos, crudo.estado.estrella.masaTotal, crudo.estado.estrella.elementos ?? 0])
    const igual = serializar(p)
    expect(serializar(importar(exportar(p)))).toBe(igual)
    expect(serializar(await leerCodigo(await codificarPase(p)))).toBe(igual)
    let s = e
    for (let i = 0; i < 600; i++) s = tick(s, 1)
    expect(campoInvalido(s)).toBe('')
    expect(s.tiempoTotal).toBeGreaterThan(e.tiempoTotal)
    // entra a la beta y vuelve sin perder nada
    const { a } = memoria()
    entrarBeta(a, p, 'ABCD2345', T)
    guardar(a, { ...p, estado: s, beta: { codigo: 'ABCD2345', desde: T } })
    volverDeBeta(a, T)
    expect(serializar({ ...(cargar(a, T) as Partida), beta: undefined, guardadoEn: p.guardadoEn })).toBe(serializar({ ...p, beta: undefined }))
  }, 60_000)
})

describe('la escritura falla en cualquier paso', () => {
  const VIEJA = 1000, NUEVA = 5
  const pasos: [string, (a: Almacen) => void][] = [
    ['guardar', (a) => guardar(a, partida(VIEJA, { guardadoEn: T + 9e5 }))],
    ['importar o recuperar', (a) => reemplazarConRespaldo(a, partida(NUEVA))],
    ['volver a la partida anterior', restaurarRespaldo],
    ['entrar a la beta', (a) => entrarBeta(a, partida(VIEJA), 'ABCD2345', T)],
    ['volver de la beta', (a) => volverDeBeta(a, T)],
    ['entrar a la Capa 4', (a) => copiarAntesDeCapa4(a, partida(VIEJA))],
    ['cargar', (a) => void cargar(a, T)],
  ]
  it.each(pasos)('%s: la partida y la anterior siguen en algún lado', (_, hacer) => {
    for (let n = 1; n <= 9; n++) {
      const { a, m } = memoria({ [CLAVE]: serializar(partida(VIEJA)), [RESPALDO_PASE]: serializar(partida(77)), [COPIA_ANTES_BETA]: serializar(partida(88)) })
      let k = 0
      const falla: Almacen = { leer: a.leer, escribir: (c, t) => { if (++k === n) throw new Error('lleno'); a.escribir(c, t) } }
      let tiro = false
      try { hacer(falla) } catch { tiro = true }
      expect(hayCon(m, VIEJA)).toBe(true)
      expect(cargar(a, T)).not.toBe('corrupto')
      if (tiro) expect([n, tiempo(leerRespaldoPase(a))]).toEqual([n, 77]) // no se hizo: "Partida anterior" es la de antes
    }
  })
  it('una partida que creció y no entra saca los respaldos más viejos, no deja de guardar', () => {
    const chica = serializar(partida(1)), grande = partida(2, { vistos: Object.fromEntries(Array.from({ length: 50 }, (_, i) => [`v${i}`, true])) })
    const { a, m } = memoria({ [CLAVE]: chica, ...Object.fromEntries(COPIAS.map((k) => [k, chica])) }, chica.length * 4 + 10)
    guardar(a, grande)
    expect(tiempo(cargar(a, T))).toBe(2)
    expect(m.get(COPIAS[0])).toBe(chica)
  })
})

describe('guardado dañado', () => {
  const bueno = serializar(partida(300))
  it.each([['vacío', ''], ['cortado', bueno.slice(0, 200)], ['con otro tipo', bueno.replace('"granos":0', '"granos":"x"')]])('%s: sigue desde el último respaldo bueno y el dañado queda copiado', (_, roto) => {
    const { a, m } = memoria({ [CLAVE]: roto, [COPIAS[0]]: 'roto también', [COPIAS[1]]: bueno })
    expect(cargar(a, T)).toMatchObject({ recuperada: true, estado: { tiempoTotal: 300 } })
    expect(m.get(RESPALDO)).toBe(roto)
    expect(m.get(CLAVE)).toBe(roto)
  })
  it('de una versión más nueva: no se cambia por un respaldo viejo, y al actualizar el juego se puede recuperar', () => {
    const nueva = bueno.replace(`"version":${VERSION}`, `"version":${VERSION + 1}`)
    const { a, m } = memoria({ [CLAVE]: nueva, [COPIAS[0]]: bueno })
    expect(cargar(a, T)).toBe('corrupto')
    for (let i = 0; i < 5; i++) guardar(a, partida(i, { guardadoEn: T + i * 1e6 })) // empezó de nuevo
    expect(m.get(RESPALDO)).toBe(nueva)
    m.set(RESPALDO, bueno) // lo que el juego nuevo sí lee
    expect(leerCopias(a).find((c) => c.clave === RESPALDO)?.partida.estado.tiempoTotal).toBe(300)
  })
  it('un nivel de compra absurdo no cuelga el juego', () => {
    const d = JSON.parse(bueno)
    d.estado.caudal = 1e300; d.estado.colores[0] = 1e300; d.estado.energia = [1, 1e300]; d.estado.compresiones = 17
    expect(campoInvalido(deserializar(JSON.stringify(d)).estado)).toBe('')
    tick(deserializar(JSON.stringify(d)).estado, 1)
  })
  it('"Partida anterior" dañada no pisa la buena', () => {
    const { a, m } = memoria({ [CLAVE]: bueno, [RESPALDO_PASE]: 'roto' })
    expect(() => restaurarRespaldo(a)).toThrow()
    expect(m.get(CLAVE)).toBe(bueno)
  })
})

describe('respaldos', () => {
  it('el del día guarda la partida con que se abrió y los guardados siguientes no lo pisan', () => {
    const { a } = memoria()
    guardar(a, partida(1000)); cargar(a, T)
    for (let i = 1; i < 9; i++) guardar(a, partida(i, { guardadoEn: T + i * 60_000 })) // la borró y juega otra
    expect(leerCopias(a).filter((c) => c.partida.estado.tiempoTotal === 1000).map((c) => c.clave)).toEqual([COPIA_DIA])
    cargar(a, T); expect(tiempo(deserializar(a.leer(COPIA_DIA)!))).toBe(1000)
    guardar(a, partida(50, { guardadoEn: T + DIA_MS })); cargar(a, T)
    expect(tiempo(deserializar(a.leer(COPIA_DIA)!))).toBe(50)
  })
  it('al migrar de versión queda el original, tal cual', () => {
    const v3 = serializar(partida(9)).replace(`"version":${VERSION}`, '"version":3')
    const { a, m } = memoria({ [CLAVE]: v3, [COPIA_DIA]: serializar(partida(8)) })
    cargar(a, T)
    expect(m.get(COPIA_DIA)).toBe(v3)
  })
  it('con el reloj adelantado y después corregido, vuelven a rotar', () => {
    const { a } = memoria()
    guardar(a, partida(1, { guardadoEn: T + 1e11 }))
    guardar(a, partida(2)); guardar(a, partida(3, { guardadoEn: T + 60_000 }))
    expect(leerCopias(a).map((c) => c.partida.estado.tiempoTotal)).toEqual([3, 2, 1])
  })
  it('con el almacenamiento bloqueado, leerlos no tira (Ajustes abre igual)', () => {
    const a: Almacen = { leer: () => { throw new Error('bloqueado') }, escribir: () => { throw new Error('bloqueado') } }
    expect([leerRespaldoPase(a), leerAntesDeBeta(a), leerCopias(a)]).toEqual([null, null, []])
  })
})

describe('importar texto del celular', () => {
  const p = partida(42), ex = exportar(p)
  it.each([['comillas curvas', `“${ex}”`], ['comillas y espacios', ` "${ex}" \n`], ['espacios invisibles', `\u200b${ex.slice(0, 80)}\u00a0\r\n${ex.slice(80)}\u200b`], ['el JSON tal cual', ` ${serializar(p)}\n`]])('%s', async (_, texto) => {
    expect(serializar(importar(texto))).toBe(serializar(p))
    expect(serializar(await leerCodigo(texto))).toBe(serializar(p))
  })
  it('la dirección entera del pase, entre comillas', async () => {
    expect(serializar(await leerCodigo(`"https://feli202.github.io/avalancha/#import=${await codificarPase(p)}"`))).toBe(serializar(p))
  })
})

describe('la Capa 4 para todos', () => {
  const lista: State = { ...estadoInicial(), tiempoTotal: 500, fuego: { ...estadoInicial().fuego, nodos: [...NODOS_FUEGO], fundiciones: 9, brasasTotales: 1e6, tAct: 1e4, tMax: 1e4 } }
  const jugada = () => { let s = tick(entrarCapa4(lista), 60); s = colapsar({ ...s, fuego: { ...s.fuego, tAct: 1e9, tMax: 1e9 }, estrella: { ...s.estrella, tVuelta: 1e9 } }); return { ...s, estrella: { ...s.estrella, elementos: ELEMENTOS.length } } }
  it('sin marca de beta: entra, queda "Antes de la Capa 4" y lo ganado se carga igual', () => {
    const { a } = memoria()
    copiarAntesDeCapa4(a, partida(0, { estado: lista }))
    const s = jugada()
    expect([s.estrella.encendida, s.estrella.colapsos]).toEqual([true, 1])
    guardar(a, partida(0, { estado: s }))
    const p = cargar(a, T) as Partida
    expect(esBeta(p)).toBe(false)
    expect(p.estado.estrella).toEqual(deserializar(serializar(partida(0, { estado: s, beta: { codigo: 'ABCD2345', desde: T } }))).estado.estrella) // la marca no cambia nada
    expect(p.estado.estrella).toMatchObject({ encendida: true, colapsos: 1, masaTotal: s.estrella.masaTotal, elementos: ELEMENTOS.length })
    const antes = leerCopias(a).find((c) => c.clave === COPIA_CAPA4)!.partida
    expect([antes.estado.estrella.encendida, antes.estado.fuego.fundiciones]).toEqual([false, 9])
  })
  it('una de la beta con estrella pasa a la versión pública: la conserva y puede volver a las dos de antes', () => {
    const { a } = memoria()
    entrarBeta(a, partida(70), 'ABCD2345', T)
    const marca = (cargar(a, T) as Partida).beta
    copiarAntesDeCapa4(a, partida(0, { estado: lista, beta: marca }))
    const s = jugada()
    guardar(a, partida(0, { estado: s, beta: marca }))
    for (const beta of [marca, undefined]) { // con la marca, o si la versión pública la saca
      const p = { ...(cargar(a, T) as Partida), beta }
      guardar(a, p)
      expect((cargar(a, T) as Partida).estado.estrella).toEqual(deserializar(serializar(p)).estado.estrella)
      expect(tiempo(leerCopias(a).find((c) => c.clave === COPIA_ANTES_BETA)!.partida)).toBe(70)
      expect(leerCopias(a).find((c) => c.clave === COPIA_CAPA4)!.partida.estado.fuego.fundiciones).toBe(9)
    }
    reemplazarConRespaldo(a, leerCopias(a).find((c) => c.clave === COPIA_CAPA4)!.partida)
    expect((cargar(a, T) as Partida).estado.estrella.encendida).toBe(false)
    expect(leerRespaldoPase(a)!.estado.estrella.colapsos).toBe(1) // y volver a la estrella
  })
})

describe('el juego y el disco', () => {
  let m: Map<string, string>, ui: typeof import('../src/ui/juego.svelte')
  const abrir = async (leer?: () => string) => {
    vi.resetModules()
    vi.useFakeTimers()
    vi.stubGlobal('localStorage', { getItem: leer ?? ((k: string) => m.get(k) ?? null), setItem: (k: string, t: string) => void m.set(k, t) })
    vi.stubGlobal('addEventListener', () => {})
    vi.stubGlobal('document', { hidden: false, addEventListener: () => {} })
    vi.stubGlobal('location', { reload: vi.fn() })
    vi.stubGlobal('navigator', {}) // sin Web Locks
    ui = await import('../src/ui/juego.svelte')
    ui.arrancar()
  }
  beforeEach(() => { m = new Map([[CLAVE, serializar(partida(300))]]) })
  afterEach(() => { vi.clearAllTimers(); vi.useRealTimers(); vi.unstubAllGlobals() })

  it('otra pestaña guardó después (sin Web Locks, o esta estaba congelada): no la pisa y avisa', async () => {
    await abrir()
    expect(ui.guardarYa()).toBe(true)
    const otra = serializar(partida(900))
    m.set(CLAVE, otra)
    expect(ui.guardarYa()).toBe(false)
    expect([m.get(CLAVE), ui.juego.otraPestana]).toEqual([otra, true])
    ui.tomarCandado(true) // "Jugar en esta pestaña": la otra ve el cambio y se queda quieta
    expect(tiempo(deserializar(m.get(CLAVE)!))).toBe(900)
    expect(m.get(CLAVE)).not.toBe(otra)
    expect(location.reload).toHaveBeenCalled()
  })
  it('si al abrir no se pudo leer, no guarda una partida vacía encima', async () => {
    const antes = m.get(CLAVE)
    await abrir(() => { throw new Error('error de lectura') })
    expect(ui.guardarYa()).toBe(false)
    vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, t: string) => void m.set(k, t) })
    expect(ui.guardarYa()).toBe(false)
    expect(m.get(CLAVE)).toBe(antes)
  })
  it('con el almacenamiento bloqueado la pantalla se arma (sessionStorage tira al nombrarla)', async () => {
    const { recienTraida, yaOfrecida } = await import('../src/instalar.svelte')
    vi.stubGlobal('window', globalThis)
    const antes = ['localStorage', 'sessionStorage'].map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)] as const)
    for (const [k] of antes) Object.defineProperty(globalThis, k, { configurable: true, get() { throw new Error('bloqueado') } })
    try { expect([recienTraida(), yaOfrecida()]).toEqual([false, false]) } finally {
      for (const [k, d] of antes) if (d) Object.defineProperty(globalThis, k, d); else delete (globalThis as any)[k]
    }
  })
  it('con los candados bloqueados por el navegador se juega igual; robado, queda quieta', async () => {
    const rechazo = (name: string) => ({ locks: { request: () => Promise.reject(Object.assign(new Error(), { name })) } })
    await abrir()
    vi.stubGlobal('navigator', rechazo('SecurityError'))
    ui.tomarCandado()
    await Promise.resolve(); await Promise.resolve()
    expect(ui.juego.otraPestana).toBe(false)
    vi.stubGlobal('navigator', rechazo('AbortError'))
    ui.tomarCandado()
    await Promise.resolve(); await Promise.resolve()
    expect(ui.juego.otraPestana).toBe(true)
  })
  it('dañada, sin respaldos y sin lugar para copiarla: empezar de nuevo no la pisa', async () => {
    m.set(CLAVE, 'rota')
    await abrir()
    expect(ui.juego.guardadoRoto).toBe(true)
    m.delete(RESPALDO)
    vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, t: string) => { if (k === RESPALDO) throw new Error('lleno'); m.set(k, t) } })
    ui.juego.guardadoRoto = false // "Empezar de nuevo"
    expect(ui.guardarYa()).toBe(false)
    expect(m.get(CLAVE)).toBe('rota')
    vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, t: string) => void m.set(k, t) })
    expect(ui.guardarYa()).toBe(true)
    expect(m.get(RESPALDO)).toBe('rota')
  })
})
