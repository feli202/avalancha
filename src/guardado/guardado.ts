// Guardado (SPEC 8): la partida como JSON con versión. Puro: el almacenamiento entra como Almacen.
import Decimal from 'break_infinity.js'
import { cargas1, CFG1, campoInvalido, ESTRATOS, MUTACIONES, NIVEL_MAX_RED, redConFuego, espacios, estadoInicial, infinito, logrosConPremio, maxCascada, maxMutacion, ordenarDeFuego, ordenarResumen, devolverPulido, reemplazarReliquias, relicarioFuego, toparCristales, type State } from '../core'
import type { Almacen } from './almacen'
import { leerFuego } from './lectores/fuego'
import { leerAutomat } from './lectores/nucleo'
import { leerDefectos, leerRelicario } from './lectores/cristalizacion'
import { leerEstrella } from './lectores/vacio'
import { migrar } from './migraciones'
import { deDec, ent, pos } from './lectores/comun'
import { limpiarHistorial, type Historial } from './historial'
import type { Contadores } from '../ui/secretos'
import { leerAviso, type AvisoComunidad } from '../ui/avisoComunidad'


// 4: numeración unificada de capas (migraciones.ts). 3 es el "v2" de SPEC_CAPA1 §13 (el 2 ya lo usó el hito 5b de la Capa 1).
export const VERSION = 4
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
  /** Solo al leer: la partida pasaba el tope de Cristales y se acaba de llevar a él (Capa 3, migración); lo que se devolvió. */
  tope?: string[]
  /** Solo al leer: el guardado estaba dañado y esta es la última copia buena (el dañado queda en RESPALDO). */
  recuperada?: true
  /** Capa 3, fase 1B: la marca de beta, con el código con que se entró. Sin ella el juego es el público (`esBeta`). */
  beta?: MarcaBeta
  /** El pop-up de comunidad: juego activo y cuándo salió (avisoComunidad.ts). Opcional: los de antes no lo tienen. */
  comunidad?: AvisoComunidad
}

export interface MarcaBeta { codigo: string; desde: number }
/** 8 caracteres sin los que se confunden (0 O 1 I L): el mismo alfabeto que `scripts/codigos_beta.py`. */
export const CODIGO_BETA = /^[2-9A-HJKMNP-Z]{8}$/
/** ¿Esta partida (o `juego`) está en una beta? Desde la 2.0 la Capa 3 no la mira: queda para la beta de la Capa 4. */
export const esBeta = (p: { beta?: MarcaBeta }) => !!p.beta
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
export type Plano = ReturnType<typeof plano>

export const serializar = (p: Partida) => JSON.stringify(plano(p))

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
  if (x === undefined) return modelo // un objeto nuevo entero (la Red de la Capa 2)
  if (typeof x !== 'object' || x === null || Array.isArray(x)) return x
  const r = { ...x }
  for (const k of Object.keys(modelo)) r[k] = completar(modelo[k], x[k])
  return r
}

/** Tira un error si el texto no es un guardado válido. Lo que falta se completa; un tipo equivocado se rechaza. */
export function deserializar(texto: string): Partida {
  const crudo = JSON.parse(texto)
  const deCapa1 = crudo?.version < 3
  let d: Plano = migrar(crudo)
  // Sin estado o sin fecha no es una partida: no se inventa una entera.
  if (d?.version !== VERSION || typeof d.estado !== 'object' || d.estado === null || typeof d.guardadoEn !== 'number') throw new Error('guardado inválido')
  d = completar(MODELO, d)
  // Un arreglo que se acortó (un color que falta al final): se completa con los del modelo.
  const c = d.estado.colores
  if (Array.isArray(c) && c.length < MODELO.estado.colores.length) d.estado.colores = [...c, ...MODELO.estado.colores.slice(c.length)]
  if (!mismaForma(MODELO, d)) throw new Error('guardado inválido')
  const e = d.estado
  // M5: rangos posibles (un guardado editado a mano o importado no deja estados imposibles).
  // Capa 3 (pública desde la 2.0): el fuego se lee en toda partida. Las de antes no lo tienen: completar() les pone el del modelo, en cero. Se guardan nodos de fuego que la versión todavía no hace.
  const beta = leerMarca((d as any).beta)
  const fuego = leerFuego(crudo, e)
  // Capa 3: una partida que pasó el tope de Cristales vuelve a él, con las compras que no entran devueltas (core/tope.ts).
  // Con el fuego ya leído: Fusión del Infinito levanta el tope.
  const logros = logrosConPremio(d.logros) // las partidas de antes reciben lo que dan los que ya tenían
  const leida: State = {
    ...estadoInicial(), logros, fuego, cristales: deDec(e.cristales), cristalesTotales: deDec(e.cristalesTotales),
    red: Object.fromEntries(Object.keys(MODELO.estado.red).map((k) => [k, ent(e.red[k], NIVEL_MAX_RED)])),
    estratos: { abiertos: ent(e.estratos.abiertos, ESTRATOS), s: e.estratos.s.map(pos), perm: e.estratos.perm.map((n) => ent(n)), pres: e.estratos.pres.map((n) => ent(n)) },
  }
  const { estado: topada, devueltas } = toparCristales(leida)
  const red = redConFuego(topada.red, fuego.nodos) // después del tope: subir a nv4 no devuelve Cristales
  const conRed = { ...estadoInicial(), red, fuego, logros } // los topes de Cascada y Mutaciones dependen de la Red (y de un logro); los Engarces, también del Engaste de lava
  const infinitos = ent(e.infinitos)
  // Un guardado de antes del Relicario (C1–C2) con Infinitos hechos: le queda una reliquia para elegir.
  const relicario = leerRelicario(crudo.estado.relicario === undefined && !deCapa1 ? { ...e.relicario, pendiente: infinitos } : e.relicario, infinitos, espacios(conRed))
  const estado: State = {
      ...e, energia: deDec(e.energia), maxEnergia: deDec(e.maxEnergia),
      cristales: topada.cristales, cristalesTotales: topada.cristalesTotales, logros, estrella: leerEstrella(e.estrella, crudo.estado.estrella, fuego.tMax),
      granos: pos(e.granos), granosTotales: pos(e.granosTotales), caudal: ent(e.caudal, Number.MAX_SAFE_INTEGER), colores: e.colores.map((n) => ent(n, Number.MAX_SAFE_INTEGER)), // más allá, n + 1 = n: comprar no termina nunca
      red, estratos: topada.estratos,
      escarcha: { ...e.escarcha, logX: pos(e.escarcha.logX), esquirlas: pos(e.escarcha.esquirlas), reloj: pos(e.escarcha.reloj), // con la Escarcha eterna crecen con decimales: no se truncan al cargar
        total: Math.max(pos(e.escarcha.esquirlas), pos(e.escarcha.total)), pulido: ent(e.escarcha.pulido), // Eco frío: de antes, al menos las que tiene
        mejoras: { crecimiento: ent(e.escarcha.mejoras.crecimiento), brillo: ent(e.escarcha.mejoras.brillo), umbral: ent((e.escarcha.mejoras as { aguante?: number }).aguante ?? e.escarcha.mejoras.umbral) } }, // 'aguante' (hasta la 1.0.0) es el Umbral
      relicario, automat: leerAutomat(e.automat), defectos: leerDefectos(e.defectos), cascada: ent(e.cascada, fuego.nodos.includes('cascada_plus') ? Infinity : maxCascada(conRed)), compresiones: ent(e.compresiones, fuego.nodos.includes('sedimentacion') ? Infinity : CFG1.compresion.umbrales_log10.length), fuego, // Lecho infinito
      mutaciones: Object.fromEntries(MUTACIONES.map((m) => [m, ent(e.mutaciones[m], fuego.nodos.includes('mutacion_plus') ? Infinity : maxMutacion(conRed))])) as State['mutaciones'],
      coloresDesbloqueados: ent(e.coloresDesbloqueados, CFG1.colores.length), infinitos,
      tiempoTotal: pos(e.tiempoTotal), tiempoCorrida: pos(e.tiempoCorrida), tiempoInfinito: pos(e.tiempoInfinito),
  }
  return {
    // SPEC_CAPA1 §13: quien ya tenía el Infinito de la Capa 1 arranca la Capa 2 con ese Infinito cobrado (1 Cristal).
    // Capa 3, fase 7: con el Relicario de fuego, el Relicario queda ordenado (migración de la regla y lo engarzado, sin perder poder).
    // Fallas: las partidas que ya la tenían reciben la carga 1 de los Defectos al cargar (cargas1).
    // Limpieza: el Pulido de reliquias se va (desde la primera Fundición) y devuelve sus Esquirlas (las gastadas desde que se cuentan).
    estado: cargas1(deCapa1 && estado.infinitos > 0 ? infinito({ ...estado, infinitos: 0 }) : reemplazarReliquias(relicarioFuego(estado) ? ordenarDeFuego(devolverPulido(estado)) : ordenarResumen(devolverPulido(estado)))), // Capa 4: las reliquias de las partidas beta que ya tenían planetas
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
  if (/^\s*\{/.test(texto)) return deserializar(texto) // el JSON tal cual: lo que da "Copiar la partida dañada"
  const bin = atob(texto.replace(/[^A-Za-z0-9+/=]/g, '')) // comillas, espacios raros y saltos que suman el chat o el celular
  return deserializar(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))))
}

/** v1.0, bloque 2: los últimos 3 guardados válidos, el más nuevo primero (Ajustes → Partida → Respaldos). */
export const COPIAS = ['avalancha.copia.0', 'avalancha.copia.1', 'avalancha.copia.2']
/** Un respaldo nuevo como mucho cada minuto: con el guardado cada 10 s, tres seguidos serían casi la misma partida. */
export const COPIA_CADA_MS = 60_000
/** El guardado con que se abrió el juego, uno por día (y siempre el de antes de migrar): los otros tres se pisan en 3 minutos. */
export const COPIA_DIA = 'avalancha.copia.dia'
export const DIA_MS = 86_400_000
/** ¿Pasaron `ms` desde el respaldo? También si no hay, si está dañado o si su fecha es del futuro (el reloj se corrigió). */
function vencida(a: Almacen, clave: string, ahora: number, ms: number) {
  try { return !(Math.abs(ahora - JSON.parse(a.leer(clave)!).guardadoEn) < ms) } catch { return true }
}

/** Valida antes de escribir: si la partida tiene un NaN/Infinity o no se puede volver a leer, tira error y no pisa la buena.
 * Después rota los respaldos. */
export function guardar(a: Almacen, p: Partida) {
  const malo = campoInvalido(p.estado)
  if (malo) throw new Error(`guardado inválido: ${malo} no es finito`)
  const texto = serializar(p)
  deserializar(texto) // tira si no se puede leer de vuelta
  try { a.escribir(CLAVE, texto) } catch { // sin lugar: los dos respaldos más viejos ceden el suyo (en itch.io el espacio se comparte con otros juegos)
    for (const k of COPIAS.slice(1)) if (a.leer(k)) a.escribir(k, '')
    a.escribir(CLAVE, texto)
  }
  try {
    if (!vencida(a, COPIAS[0], p.guardadoEn, COPIA_CADA_MS)) return
    for (let i = COPIAS.length - 1; i > 0; i--) { const t = a.leer(COPIAS[i - 1]); if (t !== null) a.escribir(COPIAS[i], t) }
    a.escribir(COPIAS[0], texto)
  } catch (e) { console.warn(e) } // sin lugar para los respaldos: el guardado principal ya está
}

/** Capa 3: la partida tal como estaba antes de llevarla al tope de Cristales. No rota ni se pisa: es la única copia de lo que
 * pasaba de 1e308 (para cuando el fuego de Ruptura levante el tope). Sale al final de los respaldos. */
export const COPIA_TOPE = 'avalancha.copia.antesDelTope'

/** Capa 3, fase 1B: la partida beta que se dejó al volver a la de antes de la beta (`guardado/beta.ts`). */
export const COPIA_BETA = 'avalancha.copia.beta'
/** La partida tal como estaba al entrar a la beta ("Antes de la beta"). Se escribe al entrar; no rota. */
export const COPIA_ANTES_BETA = 'avalancha.copia.antesDeLaBeta'

/** La partida justo antes de entrar a la Capa 4 (el reinicio más grande del juego). No rota: sale con los respaldos. */
export const COPIA_CAPA4 = 'avalancha.copia.antesDeLaCapa4'
/** Guarda la partida y deja esa copia. Si no se puede escribir, tira: sin copia no se entra. */
export function copiarAntesDeCapa4(a: Almacen, p: Partida) {
  guardar(a, p)
  a.escribir(COPIA_CAPA4, a.leer(CLAVE)!)
}

/** Los respaldos que se pueden leer, el más nuevo primero (con su clave, para recuperarlo); después, los que no rotan. RESPALDO sale
 * si ahora se puede leer: era de una versión más nueva que el juego de ese momento. */
export function leerCopias(a: Almacen, claves = [...COPIAS, COPIA_DIA, COPIA_BETA, COPIA_ANTES_BETA, COPIA_CAPA4, COPIA_TOPE, RESPALDO]): { clave: string; partida: Partida }[] {
  return claves.flatMap((clave) => {
    try { const t = a.leer(clave); return t === null ? [] : [{ clave, partida: deserializar(t) }] } catch { return [] }
  })
}

/** Copia a RESPALDO el guardado que no se pudo leer. Tira si no hay lugar: sin esa copia no se lo puede pisar. */
export function respaldarDanado(a: Almacen, ahora: number) {
  const texto = a.leer(CLAVE), viejo = a.leer(RESPALDO)
  if (texto === null || texto === viejo) return
  if (viejo !== null) a.escribir(`${RESPALDO}.${ahora}`, viejo)
  a.escribir(RESPALDO, texto)
}
const deVersionNueva = (texto: string) => { try { return JSON.parse(texto)?.version > VERSION } catch { return false } }

/** null: no hay guardado. Dañado: la última copia buena, con `recuperada`. 'corrupto': no hay ninguna, o el guardado es de una versión
 * más nueva (sus copias viejas no lo reemplazan); el texto queda copiado en RESPALDO y el guardado, sin tocar.
 * `ahora` (ms) nombra la copia del respaldo anterior si había otro distinto. */
export function cargar(a: Almacen, ahora: number): Partida | null | 'corrupto' {
  const texto = a.leer(CLAVE)
  if (texto === null) return null
  let p: Partida
  try {
    p = deserializar(texto)
  } catch {
    try { respaldarDanado(a, ahora) } catch { /* sin lugar: el original sigue en CLAVE */ }
    const copia = deVersionNueva(texto) ? undefined : leerCopias(a, [...COPIAS, COPIA_DIA])[0]
    return copia ? { ...copia.partida, recuperada: true } : 'corrupto'
  }
  try { if (JSON.parse(texto).version !== VERSION || vencida(a, COPIA_DIA, p.guardadoEn, DIA_MS)) a.escribir(COPIA_DIA, texto) } catch (e) { console.warn(e) }
  // Recién llevada al tope: el original va a su respaldo (una vez; si no hay lugar, se juega igual con la partida topada).
  if (p.tope) try { if (a.leer(COPIA_TOPE) === null) a.escribir(COPIA_TOPE, texto) } catch (e) { console.warn(e) }
  return p
}
