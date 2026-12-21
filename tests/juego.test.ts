// El bucle del juego (src/ui/juego.svelte.ts), sin DOM.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CFG1, INFINITO, estadoInicial, infinito } from '../src/core'
// formato lee los ajustes, que tocan el DOM al cargar.
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica' }, avisoActivo: () => true }))
const { avisoAutomatico, guardarYa, guiaEnSuLugar, juego, partidaActual, reemplazarPartida, revelar, tomarCandado, yaVisto } = await import('../src/ui/juego.svelte')

afterEach(() => vi.useRealTimers())

describe('guardado del bucle', () => {
  it('B1: dos guardados sin cuadro en el medio llevan la misma fecha (la del estado, no la de ahora)', () => {
    vi.useFakeTimers()
    const a = partidaActual().guardadoEn
    vi.setSystemTime(Date.now() + 10 * 60_000) // pestaña oculta 10 min: no hubo cuadros
    expect(partidaActual().guardadoEn).toBe(a)
  })
})

describe('dos pestañas (I1)', () => {
  it('si otra pestaña tiene el candado, esta no guarda', async () => {
    vi.stubGlobal('navigator', { locks: { request: async (_n: string, _o: unknown, f: (l: null) => unknown) => f(null) } })
    tomarCandado()
    await Promise.resolve()
    expect(juego.otraPestana).toBe(true)
    expect(guardarYa()).toBe(false)
    juego.otraPestana = false
    vi.unstubAllGlobals()
  })
})

describe('guardado que falla (I3)', () => {
  it('dos fallos seguidos prenden el aviso; uno bueno lo apaga', () => {
    const m = new Map<string, string>()
    let lleno = true
    vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, t: string) => { if (lleno) throw new Error('lleno'); m.set(k, t) } })
    expect(guardarYa()).toBe(false)
    expect(juego.sinGuardar).toBe(false)
    expect(guardarYa()).toBe(false)
    expect(juego.sinGuardar).toBe(true)
    lleno = false
    expect(guardarYa()).toBe(true)
    expect(juego.sinGuardar).toBe(false)
    vi.unstubAllGlobals()
  })

  it('importar o borrar sin poder escribir no recarga', () => {
    const reload = vi.fn()
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => { throw new Error('lleno') } })
    vi.stubGlobal('location', { reload })
    expect(reemplazarPartida(partidaActual())).toBe(false)
    expect(reload).not.toHaveBeenCalled()
    expect(guardarYa()).toBe(false) // y el guardado normal sigue intentando (no quedó "reemplazando")
    vi.unstubAllGlobals()
  })
})

describe('guías: una sola vez en la vida de la partida (CORRECCIONES 4)', () => {
  const en = (compresiones: number) => ({ ...estadoInicial(), compresiones })
  const A = CFG1.autocompradores

  it('la guía de los autocompradores sale con el primero y no vuelve con los siguientes ni después de un Infinito', () => {
    juego.vistos = { guias: true }
    juego.guias = []
    revelar(en(A.caudal))
    expect(juego.guias).toContain('auto_caudal')
    expect(juego.vistos.auto).toBe(true)
    juego.guias = []
    revelar(en(A.violeta)) // más autocompradores: su frase sí, la guía no
    expect(juego.vistos.auto_violeta).toBe(true)
    expect(juego.guias.some((k) => k !== 'cascada' && k !== 'mutaciones' && k !== 'auto_compresion_auto')).toBe(false)
    // Infinito: la corrida arranca de cero y todo se vuelve a desbloquear. Nada de lo visto se vuelve a mostrar.
    const vistos = (juego.vistos = yaVisto(en(CFG1.compresion.umbrales_log10.length), juego.vistos))
    juego.guias = []
    const nueva = infinito({ ...en(CFG1.compresion.umbrales_log10.length), energia: INFINITO })
    for (let c = nueva.compresiones; c <= CFG1.compresion.umbrales_log10.length; c++) revelar({ ...nueva, compresiones: c })
    expect(juego.guias).toEqual([])
    expect(juego.vistos).toEqual(vistos)
  })

  it('migración: un guardado de antes da por vistas las guías de lo que el jugador ya tiene, sin mostrarlas', () => {
    juego.guias = []
    const conMemoria = { ...estadoInicial(), red: { ...estadoInicial().red, memoria: 1 } }
    const v = yaVisto(conMemoria, { tienda: true })
    expect(Object.keys(A).every((k) => v[`auto_${k}`])).toBe(true)
    expect([v.auto, v.guias, v.tienda]).toEqual([true, true, true])
    expect(v.cascada).toBeUndefined() // lo que todavía no tiene se le va a mostrar cuando llegue
    expect(yaVisto(estadoInicial(), { auto_caudal: true }).auto).toBe(true) // ya había visto un autocomprador
    expect(yaVisto(estadoInicial(), {}).auto).toBeUndefined()
    expect(juego.guias).toEqual([])
  })

  it('bloque 12: cada guía de la Capa 2 sale la primera vez que se mira su pantalla, y nunca más', () => {
    const s = { ...estadoInicial(), infinitos: 1, compresiones: CFG1.compresion.umbrales_log10.length, red: { estratos: 1 } }
    juego.vistos = yaVisto(s, { guias: true }) // las de la Arena ya vistas
    juego.guias = []
    juego.capa = 'cristalizacion'
    revelar(s)
    expect(juego.guias).toEqual([]) // la presentación todavía no se tocó
    juego.vistos = { ...juego.vistos, cristales: true }
    const vistas: string[] = []
    for (const p of ['relicario', 'red', 'estratos', 'defectos', 'escarcha']) {
      juego.pantalla = p
      revelar(s)
      vistas.push(...juego.guias)
      juego.guias = []
    }
    juego.capa = 'automatizacion'
    revelar(s)
    vistas.push(...juego.guias)
    expect(vistas).toEqual(['c1_cristales', 'c1_relicario', 'c1_red', 'c1_estratos', 'c1_automat'])
    // Otra vuelta por todas las pantallas, y un Infinito: ninguna vuelve. Defectos y Escarcha siguen cerradas.
    juego.guias = []
    const nueva = infinito({ ...s, energia: INFINITO })
    for (const capa of ['cristalizacion', 'automatizacion'] as const) for (const p of ['relicario', 'red', 'estratos']) {
      juego.capa = capa; juego.pantalla = p
      revelar(nueva)
    }
    expect(juego.guias).toEqual([])
    expect([juego.vistos.c1_defectos, juego.vistos.c1_escarcha]).toEqual([undefined, undefined])
    // Si quedó en cola, la guía de una pantalla espera a que esa pantalla esté al frente.
    juego.capa = 'cristalizacion'; juego.pantalla = 'relicario'
    expect([guiaEnSuLugar('c1_estratos'), guiaEnSuLugar('c1_relicario'), guiaEnSuLugar('c1_cristales'), guiaEnSuLugar('tienda')]).toEqual([false, true, true, false])
    juego.capa = 'arena'
  })

  it('C14: con la Escarcha abierta, Escarcha, anillo 3, Pulido y Defectos II salen una vez, cada una en su pantalla', () => {
    const e = estadoInicial()
    const s = { ...e, infinitos: 1, red: { ...e.red, defectos: 1 }, escarcha: { ...e.escarcha, abierta: true } }
    juego.capa = 'cristalizacion'; juego.pantalla = ''
    juego.vistos = yaVisto(s, { guias: true, cristales: true, c1_relicario: true, c1_red: true, c1_estratos: true })
    juego.guias = []
    const vistas: string[] = []
    for (let vuelta = 0; vuelta < 2; vuelta++) for (const p of ['escarcha', 'red', 'relicario', 'defectos']) {
      juego.pantalla = p
      revelar(s)
      vistas.push(...juego.guias.filter((k) => guiaEnSuLugar(k)))
      juego.guias = []
    }
    expect(vistas).toEqual(['c1_escarcha', 'c1_anillo3', 'c1_pulido', 'c1_defectos2'])
    juego.capa = 'arena'
  })
})

describe('aviso del Infinito automático (auditoría 1.1)', () => {
  it('el primero sale; los de los 30 s siguientes se juntan en uno con la suma y la cantidad', () => {
    const en = (t: number, inf: number, cr: number) => ({ ...estadoInicial(), tiempoTotal: t, infinitos: inf, cristalesTotales: estadoInicial().cristalesTotales.add(cr) })
    juego.aviso = null as typeof juego.aviso
    avisoAutomatico(en(0, 1, 0), en(1000, 2, 5))
    expect(juego.aviso?.texto).toBe('+5 Cristales')
    const primero = juego.aviso
    avisoAutomatico(en(1000, 2, 5), en(1010, 3, 12))
    avisoAutomatico(en(1010, 3, 12), en(1020, 4, 20))
    expect(juego.aviso).toBe(primero) // dentro de los 30 s, nada
    avisoAutomatico(en(1020, 4, 20), en(1030, 5, 30))
    expect(juego.aviso?.texto).toBe('+25 Cristales en 3 Infinitos')
  })
})

describe('elección de reliquia (SPEC_CAPA1 §5)', () => {
  it('el pop-up sale con una reliquia esperando (salvo la del primer Infinito) y frena las teclas de la Arena', async () => {
    const { hayEleccion, hayCartel } = await import('../src/ui/juego.svelte')
    const s = estadoInicial()
    juego.titulo = false
    juego.s = { ...s, relicario: { ...s.relicario, pendiente: 1 } }
    expect(hayEleccion()).toBe(false) // el primero se elige en el Relicario, con su guía
    juego.s = { ...s, relicario: { ...s.relicario, pendiente: 4 } }
    expect(hayEleccion()).toBe(true)
    expect(hayCartel()).toBe(true)
    juego.cinematica = 'infinito'
    expect(hayEleccion()).toBe(false)
    juego.cinematica = ''
    juego.s = s
  })
})
