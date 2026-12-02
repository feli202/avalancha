// Guardado (SPEC 8): la partida como JSON con versión. Puro: el almacenamiento entra como Almacen.
import Decimal from 'break_infinity.js'
import { CARGAS, cargas1, CFG, DEFECTOS, campoInvalido, ESTRATOS, MODOS, MUTACIONES, NIVEL_MAX_RED, NODOS_FUEGO, redConFuego, TIPOS, espacios, estadoInicial, infinito, maxCascada, maxMutacion, migrarRelicario, acomodar, ordenarDeFuego, ordenarResumen, devolverPulido, relicarioFuego, toparCristales, MEJORAS_HORNO, COMPRAS_ESQUIRLAS, tVieja, brasasEsquirlaFuego, limitarTermostato, CFG2, PIEZAS, SECTORES, ESPEJABLES, esBifurcacion, type Pieza, type State } from '../core'
import type { Almacen } from './almacen'
import { limpiarHistorial, type Historial } from './historial'
import type { Contadores } from '../ui/secretos'
import { leerAviso, type AvisoComunidad } from '../ui/avisoComunidad'


// 3 es el "v2" de SPEC_CAPA1 §13 (el 2 ya lo usó el hito 5b de la Capa 0).
export const VERSION = 3
const T0 = CFG2.temperatura.inicial
export const CLAVE = 'avalancha.guardado'
/** Copia del último guardado que no se pudo leer. Nunca se borra sola: uno distinto mueve el anterior a RESPALDO.<fecha>. */
export const RESPALDO = 'avalancha.respaldo'
/** Ajustes del jugador: aparte de la partida, así "Borrar partida" no los toca. */
export const AJUSTES = 'avalancha.ajustes'

export interface Partida {
  estado: State
  /** Reloj real (ms) del guardado: de acá sale el tiempo fuera de línea. */
  guardadoEn: number
  /** SPEC 5: lo que ya apareció. */
  vistos: Record<string, boolean>
  /** Avalancha récord de la pila visual. */
  record: number
  /** SPEC 7: logros conseguidos (los de la corrida, como Anillo 10, no se pueden recalcular después). */
  logros: Record<string, boolean>
  /** Para Estadísticas (historial.ts). Opcional: los guardados de antes no lo tienen. */
  historial?: Historial
  /** Zoom de la pila en px CSS por celda (0 o nada: encuadre automático). Cosmético. */
  zoom?: number
  /** Segundos con el zoom al máximo en la Compresión actual (logro secreto Microscopio). */
  zoomMaxS?: number
  /** Contadores de los logros secretos (secretos.ts): fotos sacadas y horas del reloj jugadas. Opcional: los de antes no lo tienen. */
  secretos?: Contadores
  /** Solo al leer: la partida pasaba el tope de Cristales y se acaba de llevar a él (Capa 2, migración); lo que se devolvió. */
  tope?: string[]
  /** Capa 2, fase 1B: la marca de beta, con el código con que se entró. Sin ella el juego es el público (`esBeta`). */
  beta?: MarcaBeta
  /** El pop-up de comunidad: juego activo y cuándo salió (avisoComunidad.ts). Opcional: los de antes no lo tienen. */
  comunidad?: AvisoComunidad
}

export interface MarcaBeta { codigo: string; desde: number }
/** 8 caracteres sin los que se confunden (0 O 1 I L): el mismo alfabeto que `scripts/codigos_beta.py`. */
export const CODIGO_BETA = /^[2-9A-HJKMNP-Z]{8}$/
/** La única pregunta de todo el código de la Capa 2: ¿esta partida (o `juego`) está en la beta? */
export const esBeta = (p: { beta?: MarcaBeta }) => !!p.beta
/** 2.1: la marca que reciben solas las partidas que fundieron con la Capa 2 pública (2.0). No está entre los códigos de la puerta. */
export const CODIGO_AUTO = 'BRASAS22'
/** El aviso "La Capa 2 vuelve a beta": solo a las marcadas solas, una vez (`vistos.vueltaBeta`). */
export const avisarVueltaBeta = (p: Pick<Partida, 'beta' | 'vistos'>) => p.beta?.codigo === CODIGO_AUTO && !p.vistos.vueltaBeta
const leerMarca = (x: any): MarcaBeta | undefined =>
  typeof x?.codigo === 'string' && CODIGO_BETA.test(x.codigo) && typeof x.desde === 'number' && Number.isFinite(x.desde) ? { codigo: x.codigo, desde: x.desde } : undefined

// Decimal como [mantisa, exponente]: dos doubles, que JSON guarda sin perder un dígito.
const dec = (d: Decimal) => [d.mantissa, d.exponent]
const plano = (p: Partida) => ({
  version: VERSION,
  ...p,
  estado: { ...p.estado, energia: dec(p.estado.energia), maxEnergia: dec(p.estado.maxEnergia),
    cristales: dec(p.estado.cristales), cristalesTotales: dec(p.estado.cristalesTotales), fuego: { ...p.estado.fuego, vidrio: dec(p.estado.fuego.vidrio) } },
})
type Plano = ReturnType<typeof plano>

export const serializar = (p: Partida) => JSON.stringify(plano(p))

/** Lleva un guardado viejo a la versión actual, de a una versión por vez. */
function migrar(d: any): any {
  if (d?.version === 1 && typeof d.estado === 'object' && d.estado) {
    // 2: estadísticas y logros (hito 5b). Los granos de corridas pasadas no se sabían: arranca con los de esta.
    d.estado = { granosTotales: d.estado.granos, mejorCorrida: 0, compresionesSinAmbar: 0, ...d.estado }
    d.logros = {}
    d.version = 2
  }
  // Guardados del desarrollo del hito 5b (código a medio recargar): versión 2 sin logros.
  if (d?.version === 2 && typeof d === 'object' && d.logros === undefined) d.logros = {}
  // 3: Capa 1. Los campos nuevos los pone completar(); el Infinito de la Capa 0 se cobra en deserializar.
  if (d?.version === 2) d.version = 3
  // galaxy.click: la build de de0ebe8 (publicada y sacada el 2026-11-29) tenía Segundo embudo y Resonancia; quedaban en el estado.
  if (d?.estado && typeof d.estado === 'object') { delete d.estado.embudo; delete d.estado.resonancia }
  return d
}

/** x tiene todos los campos de modelo, con los mismos tipos (números finitos). */
function mismaForma(modelo: unknown, x: unknown): boolean {
  if (typeof modelo === 'number') return typeof x === 'number' && Number.isFinite(x)
  if (typeof modelo !== 'object' || modelo === null) return typeof x === typeof modelo
  if (typeof x !== 'object' || x === null || Array.isArray(x) !== Array.isArray(modelo)) return false
  return Object.keys(modelo).every((k) => mismaForma((modelo as any)[k], (x as any)[k]))
}
const MODELO = plano({ estado: estadoInicial(), guardadoEn: 0, vistos: {}, record: 0, logros: {} })
// El orden de la regla del Relicario lo arregla leerRelicario: que un largo distinto (un tipo nuevo) no invalide la partida.
MODELO.estado.relicario.regla.orden = []

/** Completa con el modelo los campos que faltan (un campo nuevo sin migración, un color o autocomprador nuevo). */
function completar(modelo: any, x: any): any {
  if (typeof modelo !== 'object' || modelo === null || Array.isArray(modelo)) return x === undefined ? modelo : x
  if (x === undefined) return modelo // un objeto nuevo entero (la Red de la Capa 1)
  if (typeof x !== 'object' || x === null || Array.isArray(x)) return x
  const r = { ...x }
  for (const k of Object.keys(modelo)) r[k] = completar(modelo[k], x[k])
  return r
}

/** Tira un error si el texto no es un guardado válido. Lo que falta se completa; un tipo equivocado se rechaza. */
export function deserializar(texto: string): Partida {
  const crudo = JSON.parse(texto)
  const deCapa0 = crudo?.version < 3
  let d: Plano = migrar(crudo)
  // Sin estado o sin fecha no es una partida: no se inventa una entera.
  if (d?.version !== VERSION || typeof d.estado !== 'object' || d.estado === null || typeof d.guardadoEn !== 'number') throw new Error('guardado inválido')
  d = completar(MODELO, d)
  // Un arreglo que se acortó (un color que falta al final): se completa con los del modelo.
  const c = d.estado.colores
  if (Array.isArray(c) && c.length < MODELO.estado.colores.length) d.estado.colores = [...c, ...MODELO.estado.colores.slice(c.length)]
  if (!mismaForma(MODELO, d)) throw new Error('guardado inválido')
  const e = d.estado
  const deDec = ([m, x]: number[]) => { const v = Decimal.fromMantissaExponent_noNormalize(m, x); return v.lt(0) ? new Decimal(0) : v }
  // M5: rangos posibles (un guardado editado a mano o importado no deja estados imposibles).
  const ent = (x: number, max = Infinity) => Math.min(max, Math.max(0, Math.floor(x)))
  const pos = (x: number) => Math.max(0, x)
  // Capa 2: el fuego solo existe en la beta (una partida pública con fuego, editada a mano, juega sin él). Las de la fase 1B
  // no lo tienen: completar() les pone el del modelo, en cero. Se guardan nodos de fuego que la versión todavía no hace.
  // 2.1: la Capa 2 vuelve a la beta; una partida que ya fundió en la 2.0 (pública) queda marcada sola y no pierde nada.
  const f = e.fuego
  const beta = leerMarca((d as any).beta) ?? (ent(f.fundiciones) > 0 ? { codigo: CODIGO_AUTO, desde: d.guardadoEn } : undefined)
  const fuego: State['fuego'] = beta ? { brasas: ent(f.brasas), brasasTotales: ent(f.brasasTotales), fundiciones: ent(f.fundiciones), nodos: [...new Set(f.nodos.filter((id) => NODOS_FUEGO.includes(id)))],
        repartos: MODELO.estado.fuego.repartos.map((m: number[], k: number) => m.map((x, i) => Math.min(1, pos(f.repartos[k]?.[i] ?? x)))), reparto: ent(f.reparto, MODELO.estado.fuego.repartos.length - 1), // fase 3: completar() los pone
        vidrio: deDec(f.vidrio), horno: Object.fromEntries(MEJORAS_HORNO.map((k) => [k, ent(f.horno[k])])) as State['fuego']['horno'], vuelta: pos(f.vuelta), // fases 4–5: completar() los pone en 0
        cargas: DEFECTOS.map((_, i) => ent(f.cargas[i] ?? 0, CARGAS)), // fase 8
        compras: Object.fromEntries(COMPRAS_ESQUIRLAS.map((k) => [k, ent(f.compras[k])])) as State['fuego']['compras'], compresiones: ent(f.compresiones), ultimoInfinitoLog10: pos(f.ultimoInfinitoLog10), // fase 9 y el hito de Cristales/s: completar() los pone en 0
        anterior: pos(f.anterior), compro: f.compro, soloEscarcha: f.soloEscarcha, hechos: [...new Set(f.hechos.filter((k) => typeof k === 'string'))], // logros de fuego
        tAct: Math.max(T0, f.tAct), tMax: Math.max(T0, f.tAct, f.tMax), temple: pos(f.temple), // pulido: completar() pone 300 K y Temple 0
        // el Temple (fase 5): completar() pone Calentar, pico y valle en 300 K, sin ciclos ni Refrigerante. Enfriar pide la Escarcha eterna.
        enfriando: f.enfriando && f.nodos.includes('frio'), pico: Math.max(T0, f.pico), valle: Math.max(T0, f.valle), // el próximo tick los acomoda
        alto: f.alto, ciclos: ent(f.ciclos), refrigerante: ent(f.refrigerante),
        // la Óptica (pulido fase 6): completar() pone los niveles en 0, la Lupa en Pila y el Espejo sin nodo
        optica: Object.fromEntries(PIEZAS.map((k) => [k, ent(f.optica[k])])) as State['fuego']['optica'],
        lupa: (SECTORES as readonly string[]).includes(f.lupa) ? f.lupa : 'pila', espejo: ESPEJABLES.includes(f.espejo) && f.nodos.includes(f.espejo) ? f.espejo : '',
        // las bifurcaciones (pulido fase 7): completar() pone todo del lado de fuego. Capilaridad, Sedimento II y Eco II de fuego
        // siguen comprados con su efecto nuevo (Corriente térmica, Colada, Eco del temple): ninguna Brasa se pierde ni se devuelve.
        hielo: [...new Set(f.hielo.filter((id) => esBifurcacion(id) && f.nodos.includes(id)))], fracEnf: Math.min(1, pos(f.fracEnf)) }
    : estadoInicial().fuego
  // Pulido (calor_temple.md): la Temperatura de antes pasa a ser la máxima (nadie pierde nada); la actual arranca en 300 K.
  // Limpieza: la Esquirla de fuego salió; sus niveles cuentan para esa Temperatura vieja y sus Brasas se devuelven.
  const esqFuego = ent(crudo.estado?.fuego?.compras?.esquirla_fuego ?? 0)
  if (beta && crudo.estado?.fuego?.tMax === undefined) fuego.tMax = Math.max(fuego.tMax, tVieja({ ...estadoInicial(), fuego }, esqFuego))
  if (beta) fuego.brasas += brasasEsquirlaFuego(esqFuego)
  // Capa 2: una partida que pasó el tope de Cristales vuelve a él, con las compras que no entran devueltas (core/tope.ts).
  // Con el fuego ya leído: Fusión del Infinito levanta el tope.
  const leida: State = {
    ...estadoInicial(), fuego, cristales: deDec(e.cristales), cristalesTotales: deDec(e.cristalesTotales),
    red: Object.fromEntries(Object.keys(MODELO.estado.red).map((k) => [k, ent(e.red[k], NIVEL_MAX_RED)])),
    estratos: { abiertos: ent(e.estratos.abiertos, ESTRATOS), s: e.estratos.s.map(pos), perm: e.estratos.perm.map((n) => ent(n)), pres: e.estratos.pres.map((n) => ent(n)) },
  }
  const { estado: topada, devueltas } = toparCristales(leida)
  const red = redConFuego(topada.red, fuego.nodos) // después del tope: subir a nv4 no devuelve Cristales
  const conRed = { ...estadoInicial(), red, fuego } // los topes de Cascada y Mutaciones dependen de la Red; los Engarces, también del Engaste de lava
  const infinitos = ent(e.infinitos)
  const relicario = leerRelicario(e.relicario, infinitos, espacios(conRed))
  // Un guardado de antes del Relicario (C1–C2) con Infinitos hechos: le queda una reliquia para elegir.
  if (crudo.estado.relicario === undefined && !deCapa0) relicario.pendiente = infinitos
  const estado: State = {
      ...e, energia: deDec(e.energia), maxEnergia: deDec(e.maxEnergia),
      cristales: topada.cristales, cristalesTotales: topada.cristalesTotales,
      granos: pos(e.granos), granosTotales: pos(e.granosTotales), caudal: ent(e.caudal), colores: e.colores.map((n) => ent(n)),
      red, estratos: topada.estratos,
      escarcha: { ...e.escarcha, logX: pos(e.escarcha.logX), esquirlas: pos(e.escarcha.esquirlas), reloj: pos(e.escarcha.reloj), // con la Escarcha eterna crecen con decimales: no se truncan al cargar
        total: Math.max(pos(e.escarcha.esquirlas), pos(e.escarcha.total)), pulido: ent(e.escarcha.pulido), // Eco frío: de antes, al menos las que tiene
        mejoras: { crecimiento: ent(e.escarcha.mejoras.crecimiento), brillo: ent(e.escarcha.mejoras.brillo), umbral: ent((e.escarcha.mejoras as { aguante?: number }).aguante ?? e.escarcha.mejoras.umbral) } }, // 'aguante' (hasta la 1.0.0) es el Umbral
      relicario, automat: leerAutomat(e.automat), defectos: leerDefectos(e.defectos), cascada: ent(e.cascada, fuego.nodos.includes('cascada_plus') ? Infinity : maxCascada(conRed)), compresiones: ent(e.compresiones, fuego.nodos.includes('sedimentacion') ? Infinity : CFG.compresion.umbrales_log10.length), fuego, // Lecho infinito
      mutaciones: Object.fromEntries(MUTACIONES.map((m) => [m, ent(e.mutaciones[m], fuego.nodos.includes('mutacion_plus') ? Infinity : maxMutacion(conRed))])) as State['mutaciones'],
      coloresDesbloqueados: ent(e.coloresDesbloqueados, CFG.colores.length), infinitos,
      tiempoTotal: pos(e.tiempoTotal), tiempoCorrida: pos(e.tiempoCorrida), tiempoInfinito: pos(e.tiempoInfinito),
  }
  return {
    // SPEC_CAPA1 §13: quien ya tenía el Infinito de la Capa 0 arranca la Capa 1 con ese Infinito cobrado (1 Cristal).
    // Capa 2, fase 7: con el Relicario de fuego, el Relicario queda ordenado (migración de la regla y lo engarzado, sin perder poder).
    // Fallas: las partidas que ya la tenían reciben la carga 1 de los Defectos al cargar (cargas1).
    // Limpieza (beta): el Pulido de reliquias se va y devuelve sus Esquirlas (las gastadas desde que se cuentan).
    estado: cargas1(deCapa0 && estado.infinitos > 0 ? infinito({ ...estado, infinitos: 0 }) : !beta ? acomodar(estado) : relicarioFuego(estado) ? ordenarDeFuego(devolverPulido(estado)) : ordenarResumen(devolverPulido(estado))),
    guardadoEn: d.guardadoEn,
    vistos: d.vistos,
    record: d.record,
    logros: d.logros,
    zoom: positivo((d as any).zoom),
    zoomMaxS: positivo((d as any).zoomMaxS),
    secretos: contadores((d as any).secretos),
    ...((d as any).comunidad !== undefined && { comunidad: leerAviso((d as any).comunidad) }), // los de antes no lo tienen: el juego arranca en cero
    ...(topada !== leida && { tope: devueltas }),
    ...(beta && { beta }),
    // Partidas de antes del historial: no viene, y el juego arranca uno con el comienzo estimado por el tiempo de juego.
    ...((d as any).historial !== undefined && { historial: limpiarHistorial((d as any).historial, d.guardadoEn - e.tiempoTotal * 1000) }),
  }
}

/** Bloque 10: la configuración de los autocompradores, con modos que existen e intervalos y esperas posibles. */
/** Solo Defectos que existen, sin repetir; uno en curso que ya estaba completo no cuenta. */
function leerDefectos(x: State['defectos']): State['defectos'] {
  const ok = (id: unknown): id is string => (DEFECTOS as readonly unknown[]).includes(id)
  const completos = [...new Set(x.completos.filter(ok))]
  const reintento = Object.fromEntries(Object.entries(x.reintento).filter(([k, v]) => ok(k) && typeof v === 'number' && Number.isFinite(v)))
  return { completos, actual: ok(x.actual) && !completos.includes(x.actual) ? x.actual : '', reintento }
}

function leerAutomat(x: State['automat']): State['automat'] {
  const base = estadoInicial().automat
  const min = CFG.automatizacion.intervalo_s
  const pos = (n: number) => Math.max(0, n)
  const de = <T,>(v: T, ok: readonly T[], d: T) => (ok.includes(v) ? v : d)
  return {
    intervalo: Object.fromEntries(Object.keys(base.intervalo).map((k) => [k, Math.max(min, Math.floor(x.intervalo[k]))])),
    cantidad: Object.fromEntries(Object.keys(base.cantidad).map((k) => [k, de(x.cantidad[k], [0, 1, 10], 0)])) as State['automat']['cantidad'],
    compresion: { modo: de(x.compresion.modo, ['umbral', 'esperar'], 'umbral'), segundos: pos(x.compresion.segundos) },
    // v1.0: 'optimo' ya no está en la interfaz; el que lo tenía pasa a "Apenas llegás" (con ×10 en la 1.1 casi no habría Infinitos).
    infinito: { modo: de(x.infinito.modo, ['llegar', 'multiplicar', 'cristales'], 'llegar'), log10: pos(x.infinito.log10), mult: pos(x.infinito.mult) },
    fundicion: { modo: de(x.fundicion.modo, ['llegar', 'multiplicar'], 'llegar'), x: Math.max(1, x.fundicion.x) }, // fase 9: completar() la pone
    termostato: limitarTermostato(x.termostato.alto, x.termostato.bajo), // pulido fase 5: completar() pone los de config
    segundos: Math.floor(pos(x.segundos)),
    espera: pos(x.espera),
  }
}

const FOTO = /^[A-Za-z0-9+/]{342}==$/ // 256 bytes en base64
/** Relicario (bloque 8): piezas válidas y sin ids repetidos; engarzadas sin repetir, que existan, hasta los Engarces de la Red.
 * Un Relicario de antes (cantidad por tipo y tipos engarzados) se pasa a piezas sin perder poder (migrarRelicario). */
function leerRelicario(r: any, infinitos: number, espacios: number): State['relicario'] {
  const ent = (x: unknown, max = Infinity) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(max, Math.max(0, Math.floor(x))) : 0)
  // Una foto casi toda en cero es una pila recién reiniciada (bug de la primera versión): mejor la pila genérica.
  const vacia = (x: string) => [...atob(x)].filter((c) => c === ' ').length > 200
  const foto = (x: unknown) => (typeof x === 'string' && FOTO.test(x) && !vacia(x) ? x : '')
  const viejo = typeof r.reliquias === 'object' && r.reliquias !== null && !(Array.isArray(r.piezas) && r.piezas.length)
  const crudas = viejo
    ? migrarRelicario(Object.fromEntries(TIPOS.map((t) => [t, ent(r.reliquias[t])])), Array.isArray(r.equipadas) ? r.equipadas.filter((t: unknown) => typeof t === 'string') : [])
    : { piezas: Array.isArray(r.piezas) ? r.piezas : [], equipadas: Array.isArray(r.equipadas) ? r.equipadas : [] }
  const ids = new Set<number>()
  const leer = (lista: unknown) => {
    const out: Pieza[] = []
    for (const p of (Array.isArray(lista) ? lista : []) as any[]) {
      if (typeof p !== 'object' || p === null || !TIPOS.includes(p.tipo) || !Number.isInteger(p.id) || p.id < 1 || ids.has(p.id)) continue
      ids.add(p.id)
      out.push({ id: p.id, tipo: p.tipo, nivel: ent(p.nivel, 60), foto: foto(p.foto), inf: ent(p.inf, infinitos) })
    }
    return out
  }
  const piezas = leer(crudas.piezas)
  const equipadas = [...new Set(crudas.equipadas as unknown[])].filter((id): id is number => ids.has(id as number)).slice(0, espacios)
  const espera = leer(r.espera) // las que llegaron con el inventario lleno
  const g = typeof r.regla === 'object' && r.regla !== null ? r.regla : {}
  const orden = Array.isArray(g.orden) ? [...new Set(g.orden.filter((t: unknown) => TIPOS.includes(t as string)) as string[])] : []
  const base = estadoInicial().relicario.regla
  return {
    piezas, equipadas,
    pendiente: ent(r.pendiente, infinitos), faltan: r.pendiente ? Math.max(1, ent(r.faltan, 2)) : 0, espera, foto: foto(r.foto), ultimo: TIPOS.includes(r.ultimo) ? r.ultimo : '',
    regla: {
      modo: MODOS.includes(g.modo) ? g.modo : base.modo,
      orden: [...orden, ...TIPOS.filter((t) => !orden.includes(t))],
      fusionar: typeof g.fusionar === 'boolean' ? g.fusionar : base.fusionar,
      equipar: typeof g.equipar === 'boolean' ? g.equipar : base.equipar,
    },
  }
}

/** Contadores de secretos válidos (enteros, horas en 24 bits), o nada. */
function contadores(x: any): Contadores | undefined {
  if (typeof x !== 'object' || x === null) return undefined
  const ent = (v: unknown, max: number) => (Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max ? (v as number) : 0)
  const ab = typeof x.abandonos === 'object' && x.abandonos !== null ? x.abandonos : {}
  const abandonos = Object.fromEntries(Object.entries(ab).map(([k, v]) => [k, ent(v, Number.MAX_SAFE_INTEGER)]).filter(([, v]) => v))
  return { capturas: ent(x.capturas, Number.MAX_SAFE_INTEGER), brasa: ent(x.brasa, Number.MAX_SAFE_INTEGER), horas: ent(x.horas, 2 ** 24 - 1), abandonos }
}

/** Opcionales (guardados de antes, o editados a mano): un número finito mayor que 0, o nada. */
const positivo = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) && x > 0 ? x : undefined)

// Exportar / importar (SPEC 8): el mismo JSON en base64, para copiar y pegar. Por bytes UTF-8: btoa solo acepta latin-1.
export function exportar(p: Partida) {
  const bytes = new TextEncoder().encode(serializar(p))
  let bin = ''
  // En trozos (M7): fromCharCode(...todos) pasa el máximo de argumentos del motor con un guardado grande.
  for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode(...bytes.subarray(i, i + 8192))
  return btoa(bin)
}

/** Tira un error si el texto no es un guardado exportado válido. */
export function importar(texto: string): Partida {
  const bin = atob(texto.replace(/\s/g, ''))
  return deserializar(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))))
}

/** v1.0, bloque 2: los últimos 3 guardados válidos, el más nuevo primero (Ajustes → Partida → Respaldos). */
export const COPIAS = ['avalancha.copia.0', 'avalancha.copia.1', 'avalancha.copia.2']
/** Un respaldo nuevo como mucho cada minuto: con el guardado cada 10 s, tres seguidos serían casi la misma partida. */
export const COPIA_CADA_MS = 60_000

/** Valida antes de escribir: si la partida tiene un NaN/Infinity o no se puede volver a leer, tira error y no pisa la buena.
 * Después rota los respaldos. */
export function guardar(a: Almacen, p: Partida) {
  const malo = campoInvalido(p.estado)
  if (malo) throw new Error(`guardado inválido: ${malo} no es finito`)
  const texto = serializar(p)
  deserializar(texto) // tira si no se puede leer de vuelta
  a.escribir(CLAVE, texto)
  try {
    let fecha = -Infinity // sin respaldo o con uno dañado: rota
    try { fecha = JSON.parse(a.leer(COPIAS[0]) ?? 'null')?.guardadoEn ?? -Infinity } catch { /* dañado */ }
    if (p.guardadoEn - fecha < COPIA_CADA_MS) return
    for (let i = COPIAS.length - 1; i > 0; i--) { const t = a.leer(COPIAS[i - 1]); if (t !== null) a.escribir(COPIAS[i], t) }
    a.escribir(COPIAS[0], texto)
  } catch (e) { console.warn(e) } // sin lugar para los respaldos: el guardado principal ya está
}

/** Capa 2: la partida tal como estaba antes de llevarla al tope de Cristales. No rota ni se pisa: es la única copia de lo que
 * pasaba de 1e308 (para cuando el fuego de Ruptura levante el tope). Sale al final de los respaldos. */
export const COPIA_TOPE = 'avalancha.copia.antesDelTope'

/** Capa 2, fase 1B: la partida beta que se dejó al volver a la de antes de la beta (`guardado/beta.ts`). */
export const COPIA_BETA = 'avalancha.copia.beta'

/** Los respaldos que se pueden leer, el más nuevo primero (con su clave, para recuperarlo); al final, el de antes del tope. */
export function leerCopias(a: Almacen): { clave: string; partida: Partida }[] {
  return [...COPIAS, COPIA_BETA, COPIA_TOPE].flatMap((clave) => {
    try { const t = a.leer(clave); return t === null ? [] : [{ clave, partida: deserializar(t) }] } catch { return [] }
  })
}

/** null: no hay guardado. 'corrupto': no se pudo leer; el texto queda copiado en RESPALDO y el guardado, sin tocar.
 * `ahora` (ms) nombra la copia del respaldo anterior si había otro distinto. */
export function cargar(a: Almacen, ahora: number): Partida | null | 'corrupto' {
  const texto = a.leer(CLAVE)
  if (texto === null) return null
  let p: Partida
  try {
    p = deserializar(texto)
  } catch {
    try {
      const viejo = a.leer(RESPALDO)
      if (viejo !== null && viejo !== texto) a.escribir(`${RESPALDO}.${ahora}`, viejo)
      a.escribir(RESPALDO, texto)
    } catch { /* sin lugar: el original sigue en CLAVE hasta que se empiece de nuevo */ }
    return 'corrupto'
  }
  // Recién llevada al tope: el original va a su respaldo (una vez; si no hay lugar, se juega igual con la partida topada).
  if (p.tope) try { if (a.leer(COPIA_TOPE) === null) a.escribir(COPIA_TOPE, texto) } catch (e) { console.warn(e) }
  return p
}
