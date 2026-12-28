// Bucle del juego: lo único que conoce el tiempo real. La economía vive en src/core.
import { CFG1, CFG3, ELEMENTOS, enVacio, entrarVacio, geometria, hayLuz, hayPozo, hayTiempo, hayVacio, puedeSoltar, supernova, autoActivo, hayAntiarena, hayCriticalidad, hayExpansion, hayOscura, papelLleno, puedeImplosionar, puedeRebobinar, salirVacio, comprarElemento, elementoListo, proximoElemento, DEFECTOS, cargaActual, colapsar, entrarCapa4, puedeColapsar, abandonarDefecto, anillos, enDefecto, entrarDefecto, metaLog10, type DefectoId, autoDisponible, comprimir, conFoto, cristalesAlInfinito, campoInvalido, enInfinito, estadoInicial, logrosConPremio, infinitoRoto, fueraDeLineaPasos, finCapa2, hayEstratos, infinito, mutacionesDisponibles, hitoCristales, reliquiasPorInfinito, unaDeCada, tick, topeCristales, ultimaCompresion, umbralDe, umbralLog10, fundir, encenderFuego, relicarioFuego, inventarioLleno, tiposReliquia, cometaCerca, hayCometa, hayResonancias, planetas, puedeFundir, ignicion, tieneFuego, BIFURCACIONES, hayEstelar, hayNebulosa, hayTelescopio, tieneEstelar, type Ausencia, type State } from '../core'
import { almacenLocal as disco, type Almacen } from '../guardado/almacen'
import { CLAVE, cargar, copiarAntesDeCapa4, guardar, respaldarDanado, type MarcaBeta, type Partida } from '../guardado/guardado'
import { entrarBeta, volverDeBeta } from '../guardado/beta'
import { historialVacio, registrar } from '../guardado/historial'
import { instantanea } from '../render/instantanea'
import type { Toma } from '../capas/capa1/render/marcos'
import { GEOMETRIAS } from '../capas/capa1/render/grillas'
import { PX_MAX, type Medidas } from '../capas/capa1/render/pilaVisual'
import { txt } from '../strings'
import { ajustes, avisoActivo, quieto, uiMs, type Aviso } from './ajustes.svelte'
import { formato } from './formato'
import { mirar as mirarStats } from './estadisticasAnonimas'
import { nuevosLogros, primerDerrumbe } from './logros'
import { Vigia, contadoresVacios, transicion, volviste } from './secretos'
import { avisoVacio, type AvisoComunidad } from './avisoComunidad'
import { filasResumen, imagenResumen } from './resumen'

const PASO = 0.05 // s: paso fijo de la economía (SPEC 8)
const MAX_PASOS = 200 // por cuadro; con más tiempo acumulado (pestaña oculta, carga) va la simulación fuera de línea
const GUARDAR_CADA = 10_000 // ms (SPEC 8; v1.0 pide como mínimo cada 30 s)
let ultimoMalo = '' // para no llenar la consola con el mismo error en cada cuadro
const AVISAR_DESDE = 60 // s de ausencia para mostrar "Mientras no estabas"
/** s sin que corra el bucle (la app en segundo plano o la máquina suspendida): eso es una ausencia, con sus reglas (offline.ts).
 * Con la pestaña oculta el bucle sigue una vez por segundo (Chrome lo espacia hasta una vez por minuto): eso no es ausencia. */
const SIN_BUCLE_S = 120

class Juego {
  s = $state.raw(estadoInicial())
  /** CORRECCIONES 1: el estado que muestran los números (tienda y contadores): `s` a 10 Hz como mucho (App.svelte). */
  ver = $state.raw(estadoInicial())
  /** Hay Compresiones seguidas corriendo (lo escribe Pila.svelte): los números muestran su pico (pico.svelte.ts). */
  enRafaga = $state(false)
  velocidad = $state(1)
  /** Debug: nivel simulado de todos los colores para ver el brillo de la pila (0 = el real). */
  nivelColores = $state(0)
  /** Rendimiento de la pila visual, una vez por segundo (panel de debug). */
  medidas = $state.raw<Medidas | null>(null)
  /** Etiqueta de escala de la pila (la escribe Pila.svelte). */
  escalaK = $state(0)
  /** SPEC 5: partes de la interfaz que ya aparecieron. Nunca se esconden. */
  vistos = $state.raw<Record<string, boolean>>({})
  /** Radio de la pila en px CSS (lo escribe Pila.svelte; el anillo de Compresión lo rodea). */
  radioPila = $state(0)
  /** La frase de la última aparición. */
  aviso = $state.raw<{ id: number; texto: string } | null>(null)
  /** La avalancha más grande de la pila visual, en derrumbes. */
  record = $state(0)
  /** Capa 3, fase 6: el nodo de fuego recién encendido cuya palabra se muestra (Palabra.svelte; '' = ninguna). */
  palabra = $state('')
  /** Capa 3, fase 1B: la marca de beta de la partida (preguntar con `esBeta(juego)`). */
  beta = $state.raw<MarcaBeta | undefined>(undefined)
  /** El pop-up de comunidad (avisoComunidad.ts, PopComunidad.svelte). Va al guardado. */
  comunidad = $state.raw<AvisoComunidad>(avisoVacio())
  /** C8: fracción hecha del cálculo de la ausencia (null = no hay cálculo en curso). */
  calculo = $state<number | null>(null)
  /** "Mientras no estabas": lo que pasó en la última ausencia, hasta que se cierra. */
  ausencia = $state.raw<Ausencia | null>(null)
  /** El guardado no se pudo leer: no se guarda nada hasta que el jugador acepta empezar de nuevo. */
  guardadoRoto = $state(false)
  /** I1: el juego está abierto en otra pestaña (tiene el candado): esta no simula ni guarda. */
  otraPestana = $state(false)
  /** I3: los últimos guardados fallaron (almacenamiento lleno, bloqueado o privado). */
  sinGuardar = $state(false)
  /** SPEC 7: logros conseguidos. */
  logros = $state.raw<Record<string, boolean>>({})
  /** El último aviso de logro (notificación discreta). */
  logro = $state.raw<{ id: number; claves: string[] } | null>(null)
  /** Sube una vez por segundo: Estadísticas relee `historial` (que se muta sin $state, cambia con cada avalancha). */
  verHistorial = $state(0)
  /** Panel abierto sobre la pila: Estadísticas, Logros o Ajustes. */
  panel = $state<'estadisticas' | 'logros' | 'ajustes' | 'ayuda' | null>(null)
  /** Sistemas recién aparecidos que esperan su indicador (Guia.svelte), en orden. Claves de `vistos`. */
  guias = $state.raw<string[]>([])
  /** La entrada de la Ayuda que se abre al tocar una guía de la Capa 3 (ComoFunciona.svelte la consume). */
  ayudaEn = $state<string | null>(null)
  /** Pantalla de título (siempre al cargar): la economía espera y el fuera de línea se calcula recién al entrar. */
  titulo = $state(false)
  /** Hay partida para seguir (el título dice "Continuar"). */
  hayPartida = $state(false)
  /** La primera avalancha después del primer toque ya pasó (Pila.svelte; el contador de Energía salta). */
  primera = $state(false)
  /** Zoom de la pila en px CSS por celda; 0 = encuadre automático. Se guarda con la partida. */
  zoom = $state(0)
  /** px CSS por celda del encuadre automático, el zoom mínimo (lo escribe Pila.svelte). */
  zoomMin = $state(PX_MAX)
  /** Segundos reales con el zoom al máximo en la Compresión actual (logro Microscopio). Sin $state: sube cada cuadro. */
  zoomMaxS = 0
  /** Sube con cada Compresión o Infinito hechos a mano: solo esos suenan (Pila.svelte). Sin $state. */
  aMano = 0
  /** Sube con cada salto fuera de línea: Pila.svelte no anima lo que pasó en la ausencia. */
  saltos = 0
  /** Logro secreto Arena: la lluvia de granos que se ve ahora (Pila.svelte), o null. */
  lluvia = $state.raw<{ id: number } | null>(null)
  /** El último anillo ganado: su aviso va junto al contador de anillos (App.svelte), no sobre la pila. */
  anilloNuevo = $state.raw<{ id: number; texto: string } | null>(null)
  /** SPEC_CAPA1 §11: la capa que se ve. Cristalización aparece con el primer Infinito (Capas.svelte). */
  capa = $state<'arena' | 'cristalizacion' | 'automatizacion' | 'capa3' | 'motor' | 'capa4' | 'capa5'>('arena')
  /** La pantalla de Cristalización que se ve (Capas.svelte; la flecha "↓ Estratos" de la Arena la cambia). */
  pantalla = $state('red')
  /** El sistema de la Capa 4 que se ve (las pestañas de capas/capa4/pantallas/Cabecera.svelte). */
  sistema = $state<'colapso' | 'elementos' | 'planetas' | 'vacio' | 'espacio' | 'criticalidad' | 'antiarena' | 'oscura' | 'expansion'>('colapso')
  /** La cinemática que corre (Pila.svelte la dibuja): la del primer Infinito, la del fin de la Capa 2, la Fundición o la Ignición (Capa 3). */
  cinematica = $state<'' | 'infinito' | 'fin' | 'fundicion' | 'ignicion' | 'vacio' | 'colapso' | 'supernova'>('')
  /** Lo que dura la que corre (en las de la Capa 4, CORTA_MS sin movimiento). */
  cineMs = 0
  /** La que corre ya se vio entera o empezada: se puede saltear (Cinematica.svelte). */
  cineSaltable = $state(false)
  /** El Infinito automático eligió una reliquia por primera vez con la regla por defecto: la nota con "Configurar" (App.svelte). */
  notaReliquia = $state.raw<{ tipo: string } | null>(null)
  /** "Configurar" de esa nota: Automatización abre en la regla de las reliquias. */
  irReliquia = $state(false)
  /** Capa 3: Estratos mira el Horno (el estrato 9). Las conexiones de otras pantallas lo prenden para llevar directo ahí. */
  horno = $state(false)
  /** Beta: el resumen de la Capa 2 (filas e imagen con la pila de antes de derretirse), en pop-up tras la primera Fundición. */
  resumenFundicion = $state.raw<{ filas: [string, string][]; imagen: Blob | null } | null>(null)
}
export const juego = new Juego()
/** La geometría de la pila (Capa 4): la misma en todas las pantallas donde se ve. */
const geoActual = $derived(GEOMETRIAS[geometria(juego.s)]) // derivado: juego.s cambia en cada tick, y quien lo lee rehace su pila entera
export const geoPila = () => geoActual
if (import.meta.env.DEV) Object.assign(globalThis, { juego }) // para probar desde la consola

/** Historial para Estadísticas (corridas, avalanchas, Energía en el tiempo). Se muta en el lugar: ver juego.verHistorial. */
export let historial = historialVacio(Date.now())

/** Sismógrafo: derrumbes de cada avalancha de la pila visual que todavía no se dibujó. Sin $state: lo vacía un canvas. */
export const sismo: number[] = []

/** La pila del juego para la foto del mandala (la pone Pila.svelte). */
export const camara: { foto: (() => Toma) | null } = { foto: null }

/** El zoom que se ve, en px CSS por celda. */
export const zoomActual = () => Math.min(Math.max(juego.zoom, juego.zoomMin), PX_MAX)
/** Pegado al mínimo vuelve al encuadre automático (que sigue a la pila cuando crece). */
export const ponerZoom = (z: number) => (juego.zoom = z <= juego.zoomMin * 1.02 ? 0 : Math.min(z, PX_MAX))
/** La barra: 0 = la pila entera, 1 = zoom máximo, en escala logarítmica. */
export const zoomT = () => (juego.zoomMin < PX_MAX ? Math.log(zoomActual() / juego.zoomMin) / Math.log(PX_MAX / juego.zoomMin) : 0)
export const ponerZoomT = (t: number) => ponerZoom(juego.zoomMin * (PX_MAX / juego.zoomMin) ** t)
/** Zoom al máximo elegido por el jugador (con 5 granos el encuadre ya está ahí: eso no cuenta). */
export const enZoomMaximo = () => juego.zoom >= PX_MAX

const log10E = (s: State) => (s.energia.gt(1) ? s.energia.log10() : 0)

/**
 * Compresión: la meta y el progreso hacia ella en escala logarítmica, del umbral anterior (0 para la primera).
 * Después de la última Compresión la meta es el Infinito (`final`).
 */
export function progresoCompresion(s: State) {
  const final = ultimaCompresion(s) // con Lecho infinito (Capa 3) hay más de 17
  // En un Defecto la meta final es la del Defecto (§8), no el Infinito.
  const meta = final ? (enDefecto(s) ? metaLog10(s.defectos.actual as DefectoId, cargaActual(s)) : CFG1.infinito_log10) : umbralLog10(s)
  const desde = s.compresiones > 0 ? umbralLog10({ ...s, compresiones: s.compresiones - 1 }) : 0
  // Llegó al Infinito (la misma condición que el botón): 100 %, sin depender del redondeo del log10.
  const llego = final && !enDefecto(s) && enInfinito(s)
  return { meta, final, p: llego ? 1 : Math.min(1, Math.max(0, (log10E(s) - desde) / (meta - desde))) }
}

/** La barra fina de la izquierda (escala log10): cuánto falta para el Infinito y dónde caen los umbrales de Compresión. */
/** Con el Infinito roto: log10(Cristales totales) sobre el fin de la Capa 2 (1e308, finCapa2). */
export const caminoCapa3 = (s: State) => Math.min(1, Math.max(0, s.cristalesTotales.log10()) / CFG1.infinito_log10)

export function caminoInfinito(s: State) {
  return { p: enInfinito(s) ? 1 : Math.min(1, log10E(s) / CFG1.infinito_log10), marcas: CFG1.compresion.umbrales_log10.map((_, i) => umbralDe(s, i) / CFG1.infinito_log10) }
}

/** Capas 3 y 4: la guía de cada mecánica nueva (tarjeta + su página de la Ayuda), en el orden en que salen. Aparece la primera vez
 * que estás en su lugar con la mecánica abierta, también en partidas que ya la habían pasado (nunca se dan por vistas al
 * cargar): `cuando` es la mecánica, `donde` el lugar y `ayuda` la entrada de ayudaCapas.ts que abre la tarjeta. */
const motor = () => juego.capa === 'motor'
const arena = () => juego.capa === 'arena'
const en = (p: string) => () => juego.capa === 'cristalizacion' && juego.pantalla === p
const fundio = (s: State) => s.fuego.fundiciones > 0
const enTabla = () => juego.capa === 'capa4' && juego.sistema === 'elementos'
const enPlanetas = () => juego.capa === 'capa4' && juego.sistema === 'planetas'
const enPi = () => juego.capa === 'capa4' && juego.sistema === 'vacio'
const enEspacio = () => juego.capa === 'capa4' && juego.sistema === 'espacio'
const enSismo = () => juego.capa === 'capa4' && juego.sistema === 'criticalidad'
const enAnti = () => juego.capa === 'capa4' && juego.sistema === 'antiarena'
const enOscura = () => juego.capa === 'capa4' && juego.sistema === 'oscura'
const enExpansion = () => juego.capa === 'capa4' && juego.sistema === 'expansion'
const enColapso = () => juego.capa === 'capa4' && juego.sistema === 'colapso'
const conHidrogeno = (s: State) => s.estrella.elementos > 0
export const GUIAS_C3: Record<string, { cuando: (s: State) => boolean; donde: () => boolean; ayuda: string }> = {
  c3_fundicion: { cuando: (s) => puedeFundir(s) || fundio(s), donde: arena, ayuda: 'fundicion' },
  c3_calor_pila: { cuando: fundio, donde: arena, ayuda: 'temperatura' },
  c3_liberaciones: { cuando: (s) => ['sedimentacion', 'cascada_plus', 'mutacion_plus'].some((id) => tieneFuego(s, id)), donde: arena, ayuda: 'desborde' },
  c3_motor: { cuando: fundio, donde: motor, ayuda: 'temperatura' },
  c3_reparto: { cuando: fundio, donde: motor, ayuda: 'motor' },
  c3_temple: { cuando: (s) => tieneFuego(s, 'frio'), donde: motor, ayuda: 'temple' },
  c3_flujo: { cuando: fundio, donde: motor, ayuda: 'flujo' },
  c3_hitos: { cuando: fundio, donde: motor, ayuda: 'hitos' },
  c3_bif: { cuando: (s) => BIFURCACIONES.some((id) => tieneFuego(s, id)), donde: motor, ayuda: 'bifurcaciones' },
  c3_camino: { cuando: fundio, donde: motor, ayuda: 'ignicion' },
  c3_brasas: { cuando: fundio, donde: en('red'), ayuda: 'red_fuego' },
  c3_conexiones: { cuando: fundio, donde: en('red'), ayuda: 'flujo' },
  c3_relicario: { cuando: fundio, donde: en('relicario'), ayuda: 'relicario_fuego' },
  c3_horno: { cuando: (s) => tieneFuego(s, 'estratos'), donde: en('estratos'), ayuda: 'horno' },
  c3_optica: { cuando: (s) => tieneFuego(s, 'estratos'), donde: () => en('estratos')() && juego.horno, ayuda: 'optica' },
  c3_escarcha: { cuando: (s) => tieneFuego(s, 'frio'), donde: en('escarcha'), ayuda: 'escarcha_eterna' },
  c3_giro: { cuando: (s) => tieneFuego(s, 'defectos') || tieneFuego(s, 'defectos2'), donde: en('defectos'), ayuda: 'cargas' },
  c4_colapso: { cuando: (s) => s.estrella.encendida, donde: enColapso, ayuda: 'colapso' },
  c4_gravedad: { cuando: (s) => s.estrella.colapsos > 0, donde: enColapso, ayuda: 'gravedad' },
  c4_tabla: { cuando: conHidrogeno, donde: enTabla, ayuda: 'tabla' },
  c4_nucleo: { cuando: conHidrogeno, donde: enTabla, ayuda: 'nucleo' },
  c4_familias: { cuando: conHidrogeno, donde: enTabla, ayuda: 'familias' },
  c4_piel: { cuando: (s) => s.estrella.encendida, donde: en('red'), ayuda: 'pieles' },
  c4_estelar: { cuando: hayEstelar, donde: en('red'), ayuda: 'constelacion' },
  c4_evolucion: { cuando: (s) => tieneEstelar(s, 'mutacion_plus'), donde: en('red'), ayuda: 'evolucion' },
  c4_nebulosa: { cuando: hayNebulosa, donde: en('escarcha'), ayuda: 'nebulosa' },
  c4_telescopio: { cuando: hayTelescopio, donde: en('escarcha'), ayuda: 'nebulosa' },
  c4_planetas: { cuando: (s) => planetas(s).length > 0, donde: enPlanetas, ayuda: 'planetas' },
  c4_resonancias: { cuando: hayResonancias, donde: enPlanetas, ayuda: 'resonancias' },
  c4_gemelo: { cuando: (s) => tieneEstelar(s, 'engarces'), donde: enPlanetas, ayuda: 'planetas' },
  c4_regente: { cuando: (s) => tieneEstelar(s, 'engarces2'), donde: enPlanetas, ayuda: 'planetas' },
  c4_cometa: { cuando: hayCometa, donde: enPlanetas, ayuda: 'cometa' },
  c4_vacio: { cuando: hayVacio, donde: enPi, ayuda: 'vacio' },
  c4_pi: { cuando: enVacio, donde: enPi, ayuda: 'pi' },
  c4_geometrias: { cuando: (s) => s.estrella.vacio.cifras > 0 && !enVacio(s), donde: enPi, ayuda: 'geometrias' },
  c4_pozo: { cuando: hayPozo, donde: enEspacio, ayuda: 'pozo' },
  c4_luz: { cuando: hayLuz, donde: enEspacio, ayuda: 'luz' },
  c4_tiempo: { cuando: hayTiempo, donde: enEspacio, ayuda: 'tiempo' },
  c4_suelta: { cuando: puedeSoltar, donde: enPi, ayuda: 'tiempo' },
  c4_sismo: { cuando: hayCriticalidad, donde: enSismo, ayuda: 'criticalidad' },
  c4_papel: { cuando: (s) => papelLleno(s) && !autoActivo(s, 'papel'), donde: enSismo, ayuda: 'criticalidad' },
  c4_antiarena: { cuando: hayAntiarena, donde: enAnti, ayuda: 'antiarena' },
  c4_implosion: { cuando: puedeImplosionar, donde: enAnti, ayuda: 'antiarena' },
  c4_rebobinar: { cuando: puedeRebobinar, donde: enAnti, ayuda: 'antiarena' },
  c4_oscura: { cuando: hayOscura, donde: enOscura, ayuda: 'oscura' },
  c4_apuntar: { cuando: (s) => hayOscura(s) && !autoActivo(s, 'seguimiento'), donde: enOscura, ayuda: 'oscura' },
  c4_colapso_solo: { cuando: (s) => autoDisponible(s, 'colapso'), donde: enColapso, ayuda: 'colapso' },
  c4_expansion: { cuando: hayExpansion, donde: enExpansion, ayuda: 'expansion' },
}
export const esGuiaCapa3 = (k: string) => k in GUIAS_C3

/** Guías de la Capa 2 que no se llaman como su pantalla. */
const PANTALLA_GUIA: Record<string, string> = { c2_anillo3: 'red', c2_pulido: 'relicario', c2_defectos2: 'defectos' }

/** Las herramientas que aparecen por minuto de juego en el arranque (`revelado.minutos`). */
const POR_MINUTO = Object.keys(CFG1.revelado.minutos)
/** Lo del arranque: aparece de a una cosa cada `uno_cada_s`. */
const DE_A_UNA = ['derrumbes', 'tienda', 'logros', 'color0', 'anillos', ...POR_MINUTO]
/** Lo que ya vio quien llegó a un Infinito. */
const ARENA = ['derrumbes', 'tienda', 'anillos', 'compresion', 'cascada', 'mutaciones', ...CFG1.colores.map((_, i) => `color${i}`)]
let ultimoPaso = -Infinity // s de juego en que apareció la última

/** SPEC 5: cuándo aparece cada parte. */
function condiciones(s: State): Record<string, boolean> {
  const e = s.maxEnergia, R = CFG1.revelado
  // Hasta el primer toque solo está la pila; el que mira sin tocar no se queda afuera.
  const toco = !!juego.vistos.punado || s.tiempoTotal >= R.primer_toque_s || s.compresiones > 0
  const c: Record<string, boolean> = {
    derrumbes: toco && primerDerrumbe(s),
    tienda: toco && e.gte(R.tienda),
    logros: toco && e.gte(R.tienda),
    color0: toco && e.gte(R.ambar) && (s.caudal > 0 || e.gte(R.ambar_solo)),
    anillos: anillos(s.granos) > 0 || s.compresiones > 0,
    compresion: e.log10() >= R.compresion_log10,
    cascada: s.compresiones >= CFG1.cascada.compresiones_para_desbloquear,
    mutaciones: mutacionesDisponibles(s),
    cristales_s: hitoCristales(s), // Capa 3: hito de Temperatura
  }
  for (const k of POR_MINUTO) c[k] = s.tiempoTotal >= R.minutos[k] * 60
  c.camino &&= !!juego.vistos.compresion
  c.cascada_cerrada &&= !!juego.vistos.compresion && !juego.vistos.cascada && !c.cascada
  for (let i = 1; i < CFG1.colores.length; i++) c[`color${i}`] = s.coloresDesbloqueados > i
  for (const k of Object.keys(CFG1.autocompradores)) c[`auto_${k}`] = autoDisponible(s, k)
  // Correcciones, bloque 12: las guías de la Capa 2 salen la primera vez que se mira cada pantalla (así llegan de a una).
  // Defectos y Escarcha salen cuando están abiertas.
  const cris = s.infinitos > 0 && juego.capa === 'cristalizacion' && !!juego.vistos.cristales
  c.c2_cristales = cris
  for (const p of ['relicario', 'red']) c[`c2_${p}`] = cris && juego.pantalla === p
  c.c2_estratos = cris && juego.pantalla === 'estratos' && hayEstratos(s)
  c.c2_automat = s.infinitos > 0 && juego.capa === 'automatizacion'
  // C6: la presentación de Romper el Infinito sale en la Arena, la primera vez que la Energía pasa de 1e308.
  c.c2_romper = infinitoRoto(s) && enInfinito(s) && s.infinitos > 0
  // C7: la de Defectos, una sola vez al desbloquearlos (Defectos nv1); espera en cola a que se mire su pantalla.
  c.c2_defectos = s.infinitos > 0 && (s.red.defectos ?? 0) >= 1
  c.c2_escarcha = cris && juego.pantalla === 'escarcha' && s.escarcha.abierta
  // C14: lo que la 1.2 suma a pantallas que ya conocías, la primera vez que las mirás con la Escarcha abierta.
  for (const [k, p] of Object.entries(PANTALLA_GUIA)) c[k] = cris && juego.pantalla === p && s.escarcha.abierta
  for (const [k, g] of Object.entries(GUIAS_C3)) c[k] = g.donde() && g.cuando(s)
  return c
}

/** Las guías de la Capa 2 se muestran fuera de la Arena; las demás, en la Arena. */
export const esGuiaCapa2 = (k: string) => k.startsWith('c2_')
/** La guía se puede mostrar ahora: la de cada pantalla, solo con esa pantalla al frente (si quedó en cola, espera). */
export function guiaEnSuLugar(k: string): boolean {
  if (esGuiaCapa3(k)) return GUIAS_C3[k].donde()
  if (!esGuiaCapa2(k)) return juego.capa === 'arena'
  if (k === 'c2_automat') return juego.capa === 'automatizacion'
  if (k === 'c2_romper') return juego.capa === 'arena'
  return juego.capa === 'cristalizacion' && (k === 'c2_cristales' || juego.pantalla === (PANTALLA_GUIA[k] ?? k.slice(3)))
}

/** Nombre de lo que compra cada autocomprador (claves de AUTOS). */
export const nombreAuto = (k: string) => txt.automat.nombres[k] ?? txt.colores[CFG1.colores.findIndex((c) => c.id === k)]

const esAuto = (k: string) => k.startsWith('auto_') && !(k in txt.guia.indicador)

/** CORRECCIONES 4, migración: da por vistas (sin mostrarlas) las guías de todo lo que el jugador ya tiene. Los guardados de
 * antes no anotaban la guía de los autocompradores (`vistos.auto`); `vistos.guias` marca que esto ya se hizo. */
export function yaVisto(s: State, vistos: Record<string, boolean>): Record<string, boolean> {
  const c = condiciones(s)
  const r = { ...vistos, ...Object.fromEntries(Object.keys(c).filter((k) => c[k] && !esGuiaCapa3(k)).map((k) => [k, true])), guias: true }
  return Object.keys(r).some(esAuto) ? { ...r, auto: true } : r
}

/** Los `vistos` de una partida al cargarla. Las de antes del arranque escalonado (sin `vistos.arranque`) ya tenían todas las
 * herramientas a la vista desde la tienda: se dan por vistas, sin guías ni la pista del primer toque. Con un Infinito, la Arena entera. */
export function vistosAlCargar(s: State, vistos: Record<string, boolean>): Record<string, boolean> {
  const v = vistos.guias ? vistos : yaVisto(s, vistos)
  if (v.arranque) return v
  const ya = [...(v.tienda || s.infinitos > 0 ? ['punado', 'logros', ...POR_MINUTO] : []), ...(s.infinitos > 0 ? ARENA : [])]
  return { ...v, arranque: true, ...Object.fromEntries(ya.map((k) => [k, true])) }
}

let avisos = 0
const AVISOS_JUNTOS = 2
/** Un aviso de abajo, si el jugador no apagó ese tipo en Ajustes. */
const avisar = (k: Aviso, texto: string) => { if (avisoActivo(k)) juego.aviso = { id: avisos++, texto } }

// Auditoría 1.1: el Infinito automático llega cada pocos segundos; sus Cristales (y sus reliquias) van juntos en un aviso
// cada 30 s de juego. Cristales y reliquias se apagan por separado en Ajustes.
const AVISO_AUTO_S = 30
const auto = { n: 0, base: estadoInicial().cristalesTotales, desde: -Infinity, reliquias: {} as Record<string, number>, lleno: '' }
export function avisoAutomatico(antes: State, s: State) {
  if (!auto.n) auto.base = antes.cristalesTotales
  auto.n += s.infinitos - antes.infinitos
  if (s.tiempoTotal - auto.desde < AVISO_AUTO_S) return
  const x = formato(s.cristalesTotales.sub(auto.base))
  const r = txt.cristal.relicario
  const partes = [
    // En el tope de Cristales el Infinito no da ninguno: sin "+0 Cristales".
    avisoActivo('auto') && s.cristalesTotales.gt(auto.base) ? (auto.n > 1 ? txt.cristal.ganadosVarios(x, auto.n) : txt.cristal.ganados(x)) : '',
    avisoActivo('reliquia') && Object.keys(auto.reliquias).length
      ? r.ganadas(Object.entries(auto.reliquias).map(([t, n]) => (n > 1 ? `${r.tipos[t][0]} ×${n}` : r.tipos[t][0])).join(', ')) : '',
    auto.lleno && r.llenoAuto(r.tipos[auto.lleno][0]),
  ].filter(Boolean)
  if (partes.length) juego.aviso = { id: avisos++, texto: partes.join(' · ') }
  auto.n = 0
  auto.reliquias = {}
  auto.lleno = ''
  auto.desde = s.tiempoTotal
}
/** La regla de reliquias tal como viene (state.ts): mientras siga así, la primera elección automática se explica. */
const reglaPorDefecto = (s: State) => JSON.stringify(s.relicario.regla) === JSON.stringify(estadoInicial().relicario.regla)
/** El Infinito automático eligió la reliquia con la regla de Automatización (sin pop-up). La primera vez, con la regla por
 * defecto, una nota que lo explica y lleva al panel; después va en el aviso juntado de avisoAutomatico. */
function reliquiaAutomatica(s: State, lleno: boolean) {
  // shortcut: toma el tipo de `ultimo`; con Engarces nv3 cuenta las dos como de ese tipo aunque la regla haya elegido dos distintos.
  // Relicario de fuego o Engarces nv4: una de cada tipo, sin regla ni nota; solo el aviso juntado (opcional en Ajustes).
  if (relicarioFuego(s) || unaDeCada(s)) { for (const k of tiposReliquia(s)) auto.reliquias[k] = (auto.reliquias[k] ?? 0) + 1; return }
  const t = s.relicario.ultimo
  if (!t) return
  if (lleno) auto.lleno = t // tipoAutomatico priorizó el que fusiona: va en el aviso juntado
  if (!juego.vistos.reliquia_auto && reglaPorDefecto(s)) {
    juego.vistos = { ...juego.vistos, reliquia_auto: true }
    juego.notaReliquia = { tipo: t }
    return
  }
  auto.reliquias[t] = (auto.reliquias[t] ?? 0) + reliquiasPorInfinito(s)
}
/** El pop-up de la reliquia (Paneles.svelte): un Infinito a mano dejó una esperando su tipo. La primera, la del primer
 * Infinito, se elige en el Relicario con su guía. */
export const hayEleccion = (): boolean => juego.s.relicario.pendiente > 1 && !juego.cinematica && !juego.titulo
/** Lo que aparece por primera vez: se anota en `juego.vistos` (va al guardado) y se muestra su frase y su guía.
 * CORRECCIONES 4: una sola vez en la vida de la partida, aunque la corrida se reinicie. Exportada para el test. */
export function revelar(s: State) {
  const c = condiciones(s)
  const todos = Object.keys(c).filter((k) => c[k] && !juego.vistos[k])
  // Capa 3: en cola, de a una, y se anotan al cerrarse (vista()): si salen varias juntas no se pierde ninguna.
  const c2 = todos.filter((k) => esGuiaCapa3(k) && !juego.guias.includes(k))
  if (c2.length) juego.guias = [...juego.guias, ...c2]
  const paso = s.tiempoTotal - ultimoPaso >= CFG1.revelado.uno_cada_s || s.tiempoTotal < ultimoPaso ? todos.find((k) => DE_A_UNA.includes(k)) : undefined
  if (paso) ultimoPaso = s.tiempoTotal
  const nuevos = todos.filter((k) => !esGuiaCapa3(k) && (k === paso || !DE_A_UNA.includes(k)))
  if (!nuevos.length) return
  // La guía de los autocompradores es una sola para todos (`vistos.auto`): con el primero que llega, y nunca más.
  const primerAuto = juego.vistos.auto ? undefined : nuevos.find(esAuto)
  juego.vistos = { ...juego.vistos, ...Object.fromEntries(nuevos.map((k) => [k, true])), ...(primerAuto && { auto: true }) }
  // Una idea, una vez: lo que tiene guía no lleva además su frase. Los autocompradores que llegan juntos van en una sola frase; si
  // aparecen muchas cosas juntas (saltos de debug), las últimas dos.
  const autos = primerAuto ? [] : nuevos.filter(esAuto).map((k) => nombreAuto(k.slice(5)))
  const frases = nuevos.filter((k) => k in txt.revelado).map((k) => txt.revelado[k])
  if (autos.length) frases.push(txt.autocompradores(autos))
  const guias = nuevos.filter((k) => k in txt.guia.indicador || k === primerAuto)
  if (guias.length) juego.guias = [...[...juego.guias.filter((k) => !esGuiaCapa3(k)), ...guias].slice(-AVISOS_JUNTOS), ...juego.guias.filter(esGuiaCapa3)]
  if (frases.length) avisar('revelado', frases.slice(-AVISOS_JUNTOS).join(' '))
}

/** La guía `k` se cerró: sale de la cola y, si es de la Capa 3, recién ahora queda vista para siempre. */
export function vista(k: string) {
  juego.guias = juego.guias.filter((x) => x !== k)
  if (esGuiaCapa3(k)) juego.vistos = { ...juego.vistos, [k]: true }
}
/** La tarjeta de una guía de la Capa 3 lleva a su página de la Ayuda (ComoFunciona.svelte la abre). */
export function verAyuda(k: string) {
  vista(k)
  juego.ayudaEn = GUIAS_C3[k]?.ayuda ?? null
  juego.panel = 'ayuda'
}

let logrosAvisados = 0
/** Un logro secreto cumplido: se anota y se avisa una sola vez. */
function ganarSecreto(k: string) {
  if (juego.logros[k]) return
  juego.logros = { ...juego.logros, [k]: true }
  juego.logro = { id: logrosAvisados++, claves: [k] }
}
/** Los logros secretos que dependen del tiempo, los clics y las teclas (secretos.ts). */
export const vigia = new Vigia(contadoresVacios(), ganarSecreto)
/** Logro secreto «e»: el logo del estudio en Créditos. */
export const tocarLogo = () => ganarSecreto('firma')
/** Logro secreto de la Capa 3 «Leña al fuego»: la brasa del Motor (solo en la beta). */
export const tocarBrasa = () => vigia.brasa()
let lluvias = 0
let finLluvia: ReturnType<typeof setTimeout>
function llover() {
  juego.lluvia = { id: lluvias++ }
  clearTimeout(finLluvia)
  finLluvia = setTimeout(() => (juego.lluvia = null), (CFG1.secretos.arena.lluvia_s as number) * 1000)
}
function revisarLogros(s: State) {
  if (!juego.vistos.logros) return // en el arranque esperan su turno
  const nuevos = nuevosLogros(s, juego.record, juego.logros, true)
  if (!nuevos.length) return
  juego.logros = { ...juego.logros, ...Object.fromEntries(nuevos.map((k) => [k, true])) }
  juego.s = { ...juego.s, logros: logrosConPremio(juego.logros) } // lo que dan vale desde ya
  juego.logro = { id: logrosAvisados++, claves: nuevos }
}

/** Bloque 8: la instantánea de la pila visual (la cara de la reliquia de cada Infinito); '' si la pila no está. */
const fotoPila = () => { const t = camara.foto?.(); return (t && instantanea(t.alturas, t.geometria)) || fotoActual }
// La última instantánea buena: si la pila de ahora es casi nada (recién reiniciada), queda la anterior.
let fotoActual = '', fotoEn = 0
/** Capa 3, fase 10: la última instantánea buena, para la foto del resumen (la Ignición llega al fundir, con la pila vacía). */
export const ultimaFoto = () => fotoActual

/** El último estado que vio el bucle (el historial compara contra este). */
let previo = juego.s

/** Comprimir a mano (botón, tecla C): se anota en el historial con la Energía exacta de ese momento. */
export function comprimirYa() {
  const antes = juego.s
  juego.s = comprimir(antes)
  juego.aMano++
  transicion(antes, juego.s, juego.zoomMaxS).forEach(ganarSecreto)
  registrar(historial, antes, juego.s)
  previo = juego.s
}

/** Infinito (botón, tecla C o el final de la cinemática): cobra los Cristales y reinicia la Arena. */
export function infinitoYa() {
  const antes = juego.s
  if (!enInfinito(antes) || enDefecto(antes)) return // en un Defecto solo se termina en la meta o abandonando
  const s = conFoto(infinito(antes), fotoPila())
  juego.s = s
  juego.aMano++
  registrar(historial, antes, s)
  previo = s
  if (antes.cristalesTotales.lt(topeCristales(antes))) avisar('infinito', txt.cristal.ganados(formato(cristalesAlInfinito(antes)))) // en el tope no da
  guardarYa()
}

/** SPEC_CAPA1 §8: entrar a un Defecto (sale de la corrida sin Cristales) y abandonarlo. Llevan a la Arena / se quedan. */
export function entrarDefectoYa(id: DefectoId) {
  const s = entrarDefecto(juego.s, id)
  if (s === juego.s) return
  previo = juego.s = s
  juego.capa = 'arena'
  avisar('defectos', txt.cristal.defectos.entrado(txt.cristal.defectos.nombres[id]))
  guardarYa()
}
export function abandonarDefectoYa() {
  const id = juego.s.defectos.actual
  const s = abandonarDefecto(juego.s)
  if (s === juego.s) return
  vigia.abandono(id)
  previo = juego.s = s
  avisar('defectos', txt.cristal.defectos.abandonado(txt.cristal.defectos.nombres[id]))
  guardarYa()
}

/** Las que se pueden volver a ver y las partidas de antes de `vistos.cine_*` ya vieron. */
const YA_VISTA: Partial<Record<typeof juego.cinematica, (s: State) => boolean>> = {
  infinito: () => !!juego.vistos.cristales,
  fundicion: (s) => s.fuego.fundiciones > 0 || s.estrella.encendida,
  colapso: (s) => s.estrella.colapsos > 0,
}
let terminar: (() => void) | null = null
/** Corre una cinemática: `cobrar` pasa una sola vez, a los `cobraEn` ms o al saltearla. Si se cierra la página antes de
 * cobrar, no pasó nada. La primera vez se ve entera. */
function rodar(c: typeof juego.cinematica, ms: number, cobrar: () => void, cobraEn = ms) {
  let cobrado = false
  const una = () => { if (!cobrado) { cobrado = true; cobrar() } }
  const fin = () => {
    clearTimeout(aCobrar); clearTimeout(aFin)
    terminar = null
    una()
    juego.cinematica = ''
  }
  juego.cineMs = ms
  juego.cineSaltable = !!juego.vistos[`cine_${c}`] || !!YA_VISTA[c]?.(juego.s)
  juego.vistos = { ...juego.vistos, [`cine_${c}`]: true }
  juego.aviso = null // el de antes ya se leyó; los que lleguen durante la cinemática salen al terminar (App.svelte)
  juego.cinematica = c
  terminar = fin
  const aCobrar = setTimeout(una, cobraEn), aFin = setTimeout(fin, ms)
}
/** Termina ya la cinemática que corre, como si se hubiera visto entera. Devuelve si había una que se pudiera saltear. */
export function saltarCinematica(): boolean {
  if (!terminar || !juego.cineSaltable) return false
  terminar()
  return true
}

/** SPEC_CAPA1 §11: el primer Infinito llega solo, con su cinemática; al terminar se cobra y se pasa a Cristalización.
 * Si se cierra la página antes, el estado sigue esperando el Infinito y la cinemática se repite al volver. */
export const CINEMATICA_MS = 3200
function primerInfinito() {
  rodar('infinito', CINEMATICA_MS, () => {
    infinitoYa()
    juego.capa = 'cristalizacion'
  })
}

/** SPEC_CAPA1 §1, C13: con 1e308 Cristales totales la pila se cristaliza entera y se agrieta (Pila.svelte); después, la
 * pantalla "Capa 3 próximamente". Se anota en `vistos.capa3` (guardado): una vez por partida; si se cierra antes, se repite. */
export const FIN_CAPA_MS = 6400
function finDeCapa() {
  juego.capa = 'arena'
  rodar('fin', FIN_CAPA_MS, () => {
    juego.vistos = { ...juego.vistos, capa3: true }
    juego.capa = 'arena' // no hay pantalla de la Fundición: el botón está en la Arena
    guardarYa()
  })
}

/** Capa 3 (beta): la pila se derrite (Pila.svelte) y al final se funde; si se cierra la página antes, no pasó nada. */
export const FUNDICION_MS = 6000
export function fundirYa() {
  if (!puedeFundir(juego.s) || juego.cinematica) return
  // Beta: la primera Fundición de la partida (nunca más) muestra el resumen de la Capa 2, tomado antes de que se reinicie.
  const primera = juego.s.fuego.fundiciones === 0 && !juego.s.estrella.encendida
  const filas = primera ? filasResumen(juego.s, juego.record) : []
  let imagen: Blob | null = null
  if (primera) imagenResumen(1, true).then((b) => {
    imagen = b
    if (juego.resumenFundicion) juego.resumenFundicion = { ...juego.resumenFundicion, imagen: b }
  }).catch((e) => console.warn(e))
  juego.capa = 'arena'
  rodar('fundicion', FUNDICION_MS, () => {
    previo = juego.s = fundir(juego.s)
    if (primera) juego.resumenFundicion = { filas, imagen }
    guardarYa()
  })
}

/** Capa 3 (beta), fase 10: a 5.778 K la pila se vuelve plasma (Pila.svelte), corte a negro con "Capa 4 próximamente" (App.svelte)
 * y la pantalla del resumen. Se anota en `vistos.capa4`: una vez por partida; si se cierra antes, se repite. */
export const IGNICION_MS = 10_000
function ignicionYa() {
  juego.capa = 'arena'
  rodar('ignicion', IGNICION_MS, () => {
    juego.vistos = { ...juego.vistos, capa4: true }
    juego.capa = 'capa4'
    guardarYa()
  })
}

/** Capa 4: la entrada y el Colapso. Las dibuja la pantalla del Colapso (capas/capa4/pantallas/Colapso.svelte). */
export const VACIO_MS = 7000
export const COLAPSO_MS = 3600
/** Con "Reducir movimiento": un fundido. */
export const CORTA_MS = 900
/** Deja la copia de la partida, reinicia las Capas 1–3 y enciende la estrella. false si no se pudo escribir la copia: no se entra. */
export function entrarCapa4Ya(): boolean {
  const s = !juego.cinematica ? entrarCapa4(juego.s) : juego.s
  if (s === juego.s) return true
  try { copiarAntesDeCapa4(almacenLocal, partidaActual()) } catch (e) { console.warn(e); return false }
  previo = juego.s = s
  juego.saltos++ // la pila de pantalla arranca de cero, sin los granos de la última Compresión
  juego.guias = []; juego.aviso = null // lo que quedaba por mostrar era de la partida de antes
  juego.sistema = 'colapso' // la pantalla que dibuja la cinemática
  rodar('vacio', ajustes.reducirDestellos ? CORTA_MS : VACIO_MS, () => {}) // ya se entró: no queda nada por cobrar
  guardarYa()
  return true
}
/** El Colapso se cobra a mitad de la animación, con la estrella ya encogida; si se cierra la página antes, no pasó nada. */
export function colapsarYa() {
  if (!puedeColapsar(juego.s) || juego.cinematica) return
  const ms = quieto() ? CORTA_MS : COLAPSO_MS
  rodar('colapso', ms, () => { previo = juego.s = colapsar(juego.s); juego.saltos++; guardarYa() }, ms / 2)
}

/** El Hierro: la Supernova (capas/capa4/pantallas/Supernova.svelte), en segundos: el Núcleo se apaga, la estrella cae, silencio, la
 * explosión y el corte a negro; `calma`: con "Reducir destellos". Se anota en `vistos.capa5`: una vez por partida; si se cierra antes, se repite. */
export const SUPERNOVA = { apaga: 3.4, cae: 4.5, estalla: 5.6, negro: 11, fin: 14, calmaNegro: 5, calmaFin: 8 }
function supernovaYa() {
  rodar('supernova', 1000 * (ajustes.reducirDestellos ? SUPERNOVA.calmaFin : SUPERNOVA.fin), () => {
    juego.vistos = { ...juego.vistos, capa5: true }
    juego.capa = 'capa5'
    guardarYa()
  })
}

/** Compra el elemento que el Núcleo terminó de fusionar. */
export function comprarElementoYa() {
  const s = comprarElemento(juego.s)
  if (s === juego.s) return
  previo = juego.s = s
  guardarYa()
}

/** El Vacío: entrar y salir. Se guarda en el momento; al volver, avisa si la pila cambió de geometría. */
export function entrarVacioYa() {
  previo = juego.s = entrarVacio(juego.s)
  guardarYa()
}
export function salirVacioYa() {
  const antes = geometria(juego.s), s = salirVacio(juego.s)
  if (s === juego.s) return
  previo = juego.s = s
  if (geometria(s) > antes) avisar('revelado', txt.vacio.pi.nueva(txt.vacio.pi.geometrias[geometria(s)]))
  guardarYa()
}

/** Capa 3 (beta): el nivel de fuego de un nodo, con Brasas. */
export function comprarFuegoYa(id: string) {
  const s = encenderFuego(juego.s, id)
  if (s === juego.s) return
  previo = juego.s = s
  guardarYa()
  juego.palabra = id // las liberaciones tienen su palabra (txt.fuego.palabras); el resto no muestra nada
  setTimeout(() => juego.palabra === id && (juego.palabra = ''), PALABRA_MS)
}
/** Lo que dura la palabra de una liberación (Palabra.svelte). */
export const PALABRA_MS = 2800

/** La pista "Tocá la pila": hasta el primer Puñado, aunque ya haya aparecido la tienda. */
export const invitaTocar = () => !juego.vistos.punado

/** Hay un cartel o panel encima de todo (también de la barra de capas). */
export const hayCartel = (): boolean => juego.titulo || juego.panel !== null || juego.ausencia !== null || juego.guardadoRoto || juego.otraPestana || hayEleccion() || !!juego.resumenFundicion
/** La Arena no está al frente: las teclas del juego (Espacio, M, C) no hacen nada. */
export const hayPanel = (): boolean => hayCartel() || juego.capa !== 'arena'

/** Reloj real (ms) hasta el que llegó la simulación. El guardado lleva esta fecha y no Date.now(): con la pestaña oculta
 * no hay cuadros, juego.s queda quieto y el guardado tiene que seguir diciendo de cuándo es (si no, se pierde la ausencia). */
let simuladoHasta = Date.now()

export const partidaActual = (): Partida =>
  ({ estado: juego.s, guardadoEn: simuladoHasta, vistos: juego.vistos, record: juego.record, logros: juego.logros, historial,
    zoom: juego.zoom, zoomMaxS: juego.zoomMaxS, secretos: vigia.c, beta: juego.beta, comunidad: juego.comunidad })

/** Lo último que esta pestaña leyó o escribió en CLAVE. Si en el disco hay otra cosa la puso otra pestaña, que va más adelante: no se
 * pisa (sin Web Locks, o una pestaña congelada que despierta después de que le sacaron el candado). */
let enDisco: string | null = null
const almacenLocal: Almacen = { leer: disco.leer, escribir: (k, t) => { disco.escribir(k, t); if (k === CLAVE) enDisco = t } }
/** El guardado no se pudo leer y el jugador empieza de nuevo: antes de pisarlo tiene que haber quedado copiado. */
let danado = false

let reemplazando = false
let fallos = 0
const FALLOS_PARA_AVISAR = 2
/** true si se guardó. */
export function guardarYa() {
  if (juego.guardadoRoto || juego.otraPestana || reemplazando) return false
  try {
    const hay = almacenLocal.leer(CLAVE)
    if (hay !== null && hay !== enDisco) { juego.otraPestana = true; return false }
    if (danado) { respaldarDanado(almacenLocal, Date.now()); danado = false }
    guardar(almacenLocal, partidaActual())
    fallos = 0
    juego.sinGuardar = false
    return true
  } catch (e) {
    console.warn(e) // sin lugar o sin permiso: el juego sigue, con el aviso fijo
    if (++fallos >= FALLOS_PARA_AVISAR) juego.sinGuardar = true
    return false
  }
}

/** Importar o borrar: escribe la partida y recarga, así entra por el mismo camino que una carga (fuera de línea, fotos de la pila).
 * false si no se pudo escribir: no recarga (volvería la partida vieja). */
export function reemplazarPartida(p: Partida | ((a: Almacen) => void)) {
  try { typeof p === 'function' ? p(almacenLocal) : guardar(almacenLocal, p) } catch (e) { console.warn(e); return false }
  reemplazando = true // que el pagehide no la pise con la de ahora
  location.reload()
  return true
}

/** Capa 3, fase 1B: con el código ya verificado y el aviso aceptado. Guarda "Antes de la beta", marca la partida y recarga. */
export const entrarALaBeta = (codigo: string) => reemplazarPartida((a) => entrarBeta(a, partidaActual(), codigo, Date.now()))
export const volverDeLaBeta = () => (guardarYa(), reemplazarPartida((a) => volverDeBeta(a, Date.now())))

export const borrarPartida = () =>
  reemplazarPartida({ estado: estadoInicial(), guardadoEn: Date.now(), vistos: {}, record: 0, logros: {}, historial: historialVacio(Date.now()) })

/** Toques, teclas y rueda en toda la página (Paciencia, Konami, Arena). */
function escucharSecretos() {
  const tocar = () => vigia.tocar(Date.now())
  for (const ev of ['pointerdown', 'wheel'] as const) addEventListener(ev, tocar, { capture: true, passive: true })
  const paneles: (typeof juego.panel)[] = [] // el panel antes de cada tecla
  // Antes que las teclas de App.svelte (se registra primero): la última tecla de un código no abre su panel (la A de Konami).
  addEventListener('keydown', (e) => {
    tocar()
    if (e.repeat || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
    paneles.push(juego.panel)
    if (paneles.length > 16) paneles.shift()
    const konami = juego.logros.konami
    const largo = vigia.tecla(e.code, e.key)
    if (largo) {
      llover()
      // La primera letra (la A de «arena») abrió Ajustes: se cierra, así se ve la lluvia.
      if (paneles[paneles.length - largo] === null) juego.panel = null
    }
    if (largo || (!konami && juego.logros.konami)) e.stopImmediatePropagation()
  })
}

const CANDADO = 'avalancha'

/** I1: una sola pestaña juega. `robar`: "Jugar acá" en la otra; la que lo pierde guarda una vez y queda quieta. */
export function tomarCandado(robar = false) {
  if (!navigator.locks) { // navegadores viejos: la otra pestaña se entera porque el guardado cambió (guardarYa)
    if (robar) { almacenLocal.escribir(CLAVE, `${almacenLocal.leer(CLAVE) ?? ''} `); location.reload() }
    return
  }
  navigator.locks
    .request(CANDADO, robar ? { steal: true } : { ifAvailable: true }, (l) => {
      if (!l) { juego.titulo = false; juego.otraPestana = true; return } // el título tapaba el aviso y su botón
      if (robar) location.reload() // carga lo último que guardó la otra
      return new Promise<void>(() => {}) // se tiene mientras viva la pestaña
    })
    .catch((e) => {
      if (e?.name !== 'AbortError') return // con el almacenamiento bloqueado tampoco hay candados: se juega sin guardar
      guardarYa(); juego.otraPestana = true // otra pestaña lo robó
    })
}

/** Carga la partida y arranca el bucle. Llamar antes de montar la interfaz: Pila.svelte lee el estado al montarse. */
export function arrancar() {
  // Date.now y no el reloj del cuadro: sigue corriendo con la máquina suspendida y es el que queda en el guardado.
  let antes = Date.now()
  let acum = 0
  let p: ReturnType<typeof cargar> = null
  let calculo: { pasos: Generator<number, Ausencia>; real: number; ausente: boolean } | null = null
  let vuelta = 0 // ms de la última vuelta del bucle: la interfaz se actualiza como mucho cada uiMs()
  // Con un temporizador y no requestAnimationFrame: entre vuelta y vuelta el navegador no tiene que producir cuadros. Con la
  // pestaña oculta el navegador lo espacia solo (una vez por segundo o más): la economía sigue, a bajo ritmo, sin dibujar nada.
  let reloj: ReturnType<typeof setTimeout> | undefined
  const seguir = (ms = uiMs()) => { clearTimeout(reloj); reloj = setTimeout(cuadro, Math.max(0, ms)) }
  let avisoCarga = '' // lo del tope de la Capa 3 o el respaldo recuperado: sale al dejar el título (en el título no se ve)
  let cerrado = false // SPEC_CAPA1 §12: el primer salto tras cargar es tiempo con el juego cerrado (no una pestaña oculta)
  try { enDisco = almacenLocal.leer(CLAVE); p = cargar(almacenLocal, Date.now()) } catch (e) { console.warn(e) } // sin almacenamiento: se juega sin guardar
  if (p === 'corrupto') juego.guardadoRoto = danado = true
  else if (p) {
    juego.s = p.estado
    avisoCarga = p.recuperada ? txt.guardadoRoto.recuperada(new Date(p.guardadoEn).toLocaleString(txt.locale)) : p.tope ? txt.cristal.topada : ''
    // CORRECCIONES 4: un guardado de antes da por vistas las guías de lo que ya tiene (una sola vez).
    juego.vistos = vistosAlCargar(p.estado, p.vistos)
    juego.record = p.record
    juego.logros = p.logros
    juego.zoom = p.zoom ?? 0
    juego.zoomMaxS = p.zoomMaxS ?? 0
    juego.beta = p.beta
    juego.comunidad = p.comunidad ?? avisoVacio()
    vigia.c = { ...contadoresVacios(), ...p.secretos }
    if (volviste(Date.now(), p.guardadoEn)) ganarSecreto('volviste')
    historial = p.historial ?? historialVacio(p.guardadoEn - p.estado.tiempoTotal * 1000)
    // Recién migrado de la Capa 1 (o se cerró antes de leer la presentación): entra por Cristalización.
    if (p.estado.infinitos > 0 && !p.vistos.cristales) juego.capa = 'cristalizacion'
    antes = p.guardadoEn // el primer cuadro simula lo que pasó desde el guardado
    cerrado = true
  }
  simuladoHasta = antes
  // Sin partida o sin tiempo jugado (recién borrada, o se recargó en el título): partida nueva, que arranca al entrar.
  const nueva = !p || p === 'corrupto' || p.estado.tiempoTotal === 0
  juego.hayPartida = !nueva
  if (!p || p === 'corrupto') juego.vistos = { guias: true, arranque: true } // partida nueva: nada que migrar
  if (p !== 'corrupto') juego.titulo = true
  previo = juego.ver = juego.s
  tomarCandado()
  escucharSecretos()
  setInterval(guardarYa, GUARDAR_CADA)
  addEventListener('pagehide', guardarYa)
  document.addEventListener('visibilitychange', () => document.hidden && guardarYa())

  const cuadro = () => {
    const ahora = Date.now()
    // En el título el reloj no avanza: lo de afuera se simula al entrar (una partida nueva arranca de ese momento).
    if (juego.titulo) {
      if (nueva) antes = simuladoHasta = ahora
      seguir()
      return
    }
    // (el aviso juntado del Infinito automático espera sus 30 s para no taparlo)
    if (avisoCarga) { auto.desde = juego.s.tiempoTotal; juego.aviso = { id: avisos++, texto: avisoCarga }; avisoCarga = '' }
    // La interfaz (todo lo que lee juego.s) se actualiza como mucho cada uiMs(): 10 veces por segundo, 4 con ahorro. La economía
    // avanza con pasos fijos, así que da lo mismo de a dos pasos que de a uno.
    if (!document.hidden && !calculo && ahora >= vuelta && ahora - vuelta < uiMs() - 4) return seguir(uiMs() - (ahora - vuelta))
    vuelta = ahora
    const real = Math.max(0, ahora - antes) / 1000
    acum += real * (juego.otraPestana ? 0 : juego.velocidad)
    antes = ahora
    let s = juego.s
    // Bloque 8: la pila de antes de estos pasos, por si en ellos llega un Infinito automático (una vez por segundo basta).
    if (ahora - fotoEn > 1000) (fotoActual = fotoPila()), (fotoEn = ahora)
    if (!calculo && acum > MAX_PASOS * PASO) {
      // Juego cerrado, app en segundo plano o máquina dormida: ausencia (tope, eficiencia, sin Infinitos). La pestaña abierta
      // que se atrasó no se castiga: corre todo con el tick normal.
      const ausente = cerrado || real > SIN_BUCLE_S
      calculo = { pasos: fueraDeLineaPasos(s, acum, ausente), real, ausente }
      acum = 0
    }
    if (calculo) {
      // C8: de a tramos de ~12 ms por cuadro, con la barra de Paneles.svelte; mientras tanto, nada más avanza ni se guarda nuevo.
      const hasta = performance.now() + 12
      let r = calculo.pasos.next()
      while (!r.done && performance.now() < hasta) r = calculo.pasos.next()
      if (!r.done) {
        juego.calculo = r.value
        seguir(0)
        return
      }
      const a = r.value
      // Contra el tiempo real (M11): a ×50 un tirón de 1,2 s no es una ausencia. En la Capa 1 no tapa la llegada al primer Infinito.
      if (calculo.ausente && calculo.real >= AVISAR_DESDE && (a.s !== s || a.defecto) && !(s.infinitos === 0 && enInfinito(a.s))) juego.ausencia = a
      juego.calculo = null
      calculo = null
      juego.saltos++
      if (enVacio(s) && !enVacio(a.s)) avisar('revelado', txt.vacio.pi.volviste)
      s = a.s
    } else {
      const a = s
      for (; acum >= PASO; acum -= PASO) s = tick(s, PASO)
      transicion(a, s, juego.zoomMaxS).forEach(ganarSecreto)
    }
    // v1.0: un NaN o Infinity en la economía se anota y el juego sigue desde el último estado válido (no se traba).
    const malo = campoInvalido(s)
    if (malo) {
      if (malo !== ultimoMalo) console.error(`Avalancha: ${malo} no es finito; sigo con el último estado válido`)
      ultimoMalo = malo
      s = previo
    }
    cerrado = false
    // Contra el último estado que vio el bucle, no juego.s: comprimir a mano (botón, tecla C) lo reemplaza entre cuadros.
    registrar(historial, previo, s)
    // SPEC_CAPA1 §5: el Infinito a mano deja la reliquia esperando su tipo (el pop-up de Paneles.svelte, sin tiempo límite).
    s = conFoto(s, fotoActual)
    // Defecto superado (§8): su aviso; si no, el Infinito automático (Memoria nv4) tiene el mismo aviso que el botón.
    const nuevoDef = s.defectos.completos.length > previo.defectos.completos.length ? s.defectos.completos.at(-1)! : ''
    if (nuevoDef) vigia.defectoGanado(nuevoDef)
    const k = s.fuego.cargas.findIndex((c, i) => c > 1 && c > previo.fuego.cargas[i]) // Capa 3: carga 2–5 superada (la 1 de Fallas no avisa)
    if (k >= 0) avisar('defectos', txt.cristal.defectos.cargaGanada(txt.cristal.defectos.nombres[DEFECTOS[k]], s.fuego.cargas[k], CFG3.defectos.brasas_por_carga[s.fuego.cargas[k]]))
    else if (nuevoDef) avisar('defectos', txt.cristal.defectos.ganado(txt.cristal.defectos.nombres[nuevoDef], txt.cristal.ganados(formato(s.cristalesTotales.sub(previo.cristalesTotales)))))
    else if (s.infinitos > previo.infinitos) avisoAutomatico(previo, s)
    if (s.infinitos > previo.infinitos && !s.relicario.pendiente) reliquiaAutomatica(s, inventarioLleno(previo))
    const fundio = s.fuego.fundiciones > previo.fuego.fundiciones // Capa 3: la Fundición automática (la de a mano pasa por fundirYa)
    if (fundio) avisar('auto', txt.fuego.fundidaSola(formato(s.fuego.brasasTotales - previo.fuego.brasasTotales)))
    // Capa 4: los elementos que se suman solos, el que espera que lo compren y el Colapso automático.
    const el = txt.vacio.tabla, nombre = (z: number) => el.elementos[ELEMENTOS[z - 1]][0]
    const colapso = s.estrella.colapsos > previo.estrella.colapsos, nuevo = s.estrella.elementos > previo.estrella.elementos
    if (nuevo) avisar('revelado', el.llegaste(nombre(s.estrella.elementos)))
    else if (elementoListo(s) && !elementoListo(previo)) avisar('revelado', el.fusionado(nombre(proximoElemento(s))))
    if (papelLleno(s) && !papelLleno(previo) && !autoActivo(s, 'papel')) avisar('revelado', txt.vacio.criticalidad.aviso)
    if (cometaCerca(s) && !cometaCerca(previo)) avisar('revelado', txt.vacio.planetas.cometaAviso)
    if (colapso) { avisar('auto', el.colapsoSolo((s.estrella.masaTotal - previo.estrella.masaTotal).toLocaleString(txt.locale))); juego.saltos++ }
    previo = s
    if (Math.floor(s.tiempoTotal) !== Math.floor(juego.s.tiempoTotal)) juego.verHistorial++
    juego.s = s
    simuladoHasta = ahora
    if (fundio || colapso || nuevo) guardarYa()
    revelar(s)
    revisarLogros(s)
    vigia.cuadro(ahora, s, !hayPanel(), new Date(ahora).getHours())
    mirarStats(juego.s)
    if (s.infinitos === 0 && enInfinito(s) && !juego.cinematica && !hayPanel()) primerInfinito()
    if (finCapa2(s) && !juego.vistos.capa3 && !juego.cinematica && !hayCartel()) finDeCapa()
    if (ignicion(s) && !juego.vistos.capa4 && !juego.cinematica && !hayCartel()) ignicionYa()
    if (supernova(s) && !juego.vistos.capa5 && !juego.cinematica && !hayCartel()) supernovaYa()
    seguir()
  }
  seguir()
}
