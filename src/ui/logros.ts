// SPEC 7: los logros de la Capa 1 (23: Infinito veloz pasó a secreto), en el orden de la pantalla. Se miran en cada cuadro; una vez conseguido, queda en el guardado.
import { ANILLO3, CARGAS, CFG1, CFG2, CFG3, CFG4, INFINITO, corrimiento, resonancias, tieneElemento, type Pide, MUTACIONES, NIVEL_MAX_RED, anillos, autoActivo, completo, densidad, finCapa2, ignicion,
  infinitoRoto, nivelRed, tieneFuego, type State } from '../core'
import FOTOS from '../assets/pilas.json'
import { txt } from '../strings'

const L = CFG1.logros

/** Todos los granos caen al centro: el 4.º derrumba. Con granos_iniciales = 39 (≡ 3 mod 4), el primero que se suelta. */
export const primerDerrumbe = (s: State) => (s.granosTotales >= 1 && s.granos >= 4) || s.compresiones > 0

export const LOGROS: Record<string, (s: State, record: number) => boolean> = {
  derrumbe: (s) => primerDerrumbe(s),
  granos: (s) => s.granos >= L.granos_pila,
  avalancha: (_, r) => r >= L.avalancha,
  colores: (s) => s.colores.every((n) => n > 0),
  hito: (s) => s.colores.some((n) => n >= CFG1.hito_colores.cada),
  anillo: (s) => anillos(s.granos) >= L.anillo,
  llena: (s) => s.granos >= FOTOS.capacidad, // la pila de pantalla toca el borde circular
  alud: (_, r) => r >= L.alud,
  compresion: (s) => s.compresiones > 0,
  sinAmbar: (s) => s.compresionesSinAmbar > 0,
  anilloMedio: (s) => anillos(s.granos) >= L.anillo_medio,
  mandala: (s) => s.colores.every((n) => n >= CFG1.hito_colores.cada),
  cascada: (s) => s.cascada >= CFG1.cascada.nivel_max,
  diez: (s) => s.compresiones >= L.compresiones,
  relampago: (s) => s.mejorCorrida > 0 && s.mejorCorrida < L.corrida_rapida_min * 60,
  piloto: (s) => Object.keys(CFG1.autocompradores).every((k) => autoActivo(s, k)),
  mutacion: (s) => MUTACIONES.some((m) => s.mutaciones[m] > 0),
  densidad: (s) => densidad(s) >= L.densidad,
  anilloGrande: (s) => anillos(s.granos) >= L.anillo_grande,
  record: (_, r) => r >= L.avalancha_record,
  mutaciones: (s) => MUTACIONES.every((m) => s.mutaciones[m] >= CFG1.mutaciones.nivel_max),
  densidadAlta: (s) => densidad(s) >= L.densidad_alta,
  infinito: (s) => s.infinitos > 0,
}

/** 2026-11-28: logros que se pueden perder para siempre pasaron a secretos (con su pista); los mismos ids, así quien ya los
 * tenía los conserva. Se miran acá (dependen solo del estado); su lugar y premio, en CFG1.secretos. */
export const SECRETOS_ESTADO: Record<string, (s: State) => boolean> = {
  infinitoRapido: (s) => s.infinitos > 0 && s.tiempoTotal < L.infinito_rapido_horas * 3600,
}

/** Quien fundió ya pasó por toda la Capa 2 (la Fundición la reinicia). */
const yaFundio = (s: State) => s.fuego.fundiciones > 0
/** Capa 2 (C13): el Primer Cristal (ya nombrado por el fondo Hielo), los seis del comienzo y los 8 de la 1.2. */
export const LOGROS_C2: Record<string, (s: State) => boolean> = {
  cristal: (s) => s.infinitos > 0,
  romperInfinito: (s) => infinitoRoto(s) || yaFundio(s),
  diezInfinitos: (s) => s.infinitos >= CFG2.logros.infinitos || yaFundio(s),
  vacancia: (s) => completo(s, 'vacancia') || yaFundio(s),
  dislocacion: (s) => completo(s, 'dislocacion') || yaFundio(s),
  macla: (s) => completo(s, 'macla') || yaFundio(s),
  impureza: (s) => completo(s, 'impureza') || yaFundio(s),
  escarcha: (s) => s.escarcha.abierta,
  // Romper la Escarcha da Esquirlas; se gastan en mejoras (que quedan) o en el Pulido (pero el logro ya se miró antes).
  romper: (s) => s.escarcha.esquirlas > 0 || Object.values(s.escarcha.mejoras).some((n) => n > 0),
  anillo3: (s) => [...ANILLO3].every((id) => nivelRed(s, id) >= NIVEL_MAX_RED),
  fatiga: (s) => completo(s, 'fatiga'),
  frontera: (s) => completo(s, 'frontera'),
  inclusion: (s) => completo(s, 'inclusion'),
  vidrio: (s) => completo(s, 'vidrio'),
  finCapa: (s) => finCapa2(s),
}
const TODOS: Record<string, (s: State, record: number) => boolean> = { ...LOGROS, ...LOGROS_C2, ...SECRETOS_ESTADO }

// --- Capa 3 (docs/capa3/logros.md): solo en la beta ---
const L2 = CFG3.logros.normales as Record<string, number>
const LIBERACIONES = ['sedimentacion', 'cascada_plus', 'mutacion_plus', 'inercia']
const hecho = (k: string) => (s: State) => s.fuego.hechos.includes(k)
/** Las condiciones. lenaAlFuego no sale del estado (secretos.ts, Vigia.brasa). */
const FUEGO: Record<string, (s: State) => boolean> = {
  chispa: (s) => s.fuego.fundiciones >= L2.chispa,
  puntoFusion: (s) => s.fuego.fundiciones >= L2.puntoFusion,
  fragua: (s) => s.fuego.fundiciones >= L2.fragua,
  rojoVivo: (s) => s.fuego.tMax >= L2.rojoVivo,
  rojoBlanco: (s) => s.fuego.tMax >= L2.rojoBlanco,
  brasero: (s) => s.fuego.brasasTotales >= L2.brasero,
  primerVidrio: (s) => s.fuego.vidrio.gt(0),
  soplador: (s) => s.fuego.vidrio.gte(L2.soplador),
  lava: (s) => s.fuego.nodos.length >= L2.lava,
  redArdiente: (s) => s.fuego.nodos.length >= L2.redArdiente,
  sinLimites: (s) => LIBERACIONES.filter((id) => tieneFuego(s, id)).length >= L2.sinLimites,
  inviernoEterno: (s) => tieneFuego(s, 'frio'),
  manosLibres: (s) => tieneFuego(s, 'engarces'),
  aFondo: (s) => s.fuego.cargas.some((c) => c >= Math.min(L2.aFondo, CARGAS)),
  todoFalla: (s) => s.fuego.cargas.reduce((a, c) => a + c, 0) >= L2.todoFalla,
  // Estricto: sin Fusión del Infinito los Cristales quedan clavados en INFINITO.
  masAlla: (s) => s.cristalesTotales.gt(INFINITO),
  e1000: (s) => s.cristalesTotales.log10() >= L2.e1000,
  relampagoFuego: hecho('relampagoFuego'),
  ignicion: (s) => ignicion(s),
  aFuegoLento: hecho('aFuegoLento'),
  jugarConFuego: hecho('jugarConFuego'),
  fenix: hecho('fenix'),
  hieloYFuego: hecho('hieloYFuego'),
}
export const LOGROS_C3 = Object.keys(CFG3.logros.normales)
export const SECRETOS_C3 = Object.keys(CFG3.logros.secretos)

// --- Capa 4 (docs/capa4/logros.md): lo que pide cada uno está en config_capa4.json (`logros`), igual que `cumple` de balance/sim_capa4.py ---
const VAN: Record<Exclude<Pide, 'elemento'>, (s: State) => number> = {
  encendida: (s) => +s.estrella.encendida,
  colapsos: (s) => s.estrella.colapsos,
  cifras: (s) => s.estrella.vacio.cifras,
  resonancias: (s) => resonancias(s).length,
  estelar: (s) => s.estrella.estelar.length,
  gigantes: (s) => s.estrella.criticalidad.n,
  nubes: (s) => s.estrella.oscura.n,
  z: corrimiento,
}
export const LOGROS_C4 = Object.keys(CFG4.logros)
const cumple4 = (s: State, k: string) => {
  const [que, x] = Object.entries(CFG4.logros[k])[0]
  return que === 'elemento' ? tieneElemento(s, x as string) : VAN[que as keyof typeof VAN](s) >= +x
}

/** Los que se cumplen ahora y todavía no están en `tiene`. `beta` (esBeta): los de la Capa 3 solo se dan ahí. */
export const nuevosLogros = (s: State, record: number, tiene: Record<string, boolean>, beta = false) => [
  ...Object.keys(TODOS).filter((k) => !tiene[k] && TODOS[k](s, record)),
  ...(beta ? Object.keys(FUEGO).filter((k) => !tiene[k] && FUEGO[k](s)) : []),
  ...(beta && s.estrella.encendida ? LOGROS_C4.filter((k) => !tiene[k] && cumple4(s, k)) : []),
]

/** El número de cada logro que va en su nombre o descripción (los textos están en txt.logros). */
export const UMBRAL: Record<string, number> = {
  granos: L.granos_pila, avalancha: L.avalancha, hito: CFG1.hito_colores.cada, anillo: L.anillo, densidad: L.densidad,
  anilloGrande: L.anillo_grande, record: L.avalancha_record,
  alud: L.alud, anilloMedio: L.anillo_medio, mandala: CFG1.hito_colores.cada, diez: L.compresiones,
  relampago: L.corrida_rapida_min, densidadAlta: L.densidad_alta, diezInfinitos: CFG2.logros.infinitos,
  ...Object.fromEntries(Object.entries(CFG3.logros.normales).filter((e): e is [string, number] => e[1] !== null)),
  ...Object.fromEntries(LOGROS_C4.map((k) => [k, Object.values(CFG4.logros[k])[0]]).filter((e): e is [string, number] => typeof e[1] === 'number')),
}

const conNumero = (t: string | ((n: string) => string), k: string) =>
  typeof t === 'string' ? t : t(UMBRAL[k]?.toLocaleString(txt.locale) ?? '')
/** Nombre y descripción de un logro, con su número. */
export const nombreLogro = (k: string) => txt.logros.secretosLista[k]?.[0] ?? conNumero(txt.logros.lista[k][0], k)
export const descLogro = (k: string) => txt.logros.secretosLista[k]?.[1] ?? conNumero(txt.logros.lista[k][1], k)

/** I10: el sistema (clave de juego.vistos) que nombra cada logro; sin conseguir y sin ese sistema visto, se muestra como ???. */
export const SISTEMA: Record<string, string> = {
  colores: 'color3', hito: 'color0', mandala: 'color3', anillo: 'anillos', anilloMedio: 'anillos', anilloGrande: 'anillos',
  compresion: 'compresion', sinAmbar: 'compresion', diez: 'compresion', relampago: 'compresion', densidad: 'compresion',
  densidadAlta: 'compresion', infinito: 'compresion', piloto: 'auto_caudal', cascada: 'cascada',
  mutacion: 'mutaciones', mutaciones: 'mutaciones',
  romperInfinito: 'c2_red', vacancia: 'c2_defectos', dislocacion: 'c2_defectos', macla: 'c2_defectos', impureza: 'c2_defectos',
  // Los de la 1.2, con la Escarcha vista (llega junto con el anillo 3 y Defectos II).
  ...Object.fromEntries(['escarcha', 'romper', 'anillo3', 'fatiga', 'frontera', 'inclusion', 'vidrio', 'finCapa'].map((k) => [k, 'c2_escarcha'])),
}
export const secreto = (k: string, logros: Record<string, boolean>, vistos: Record<string, boolean>) =>
  !logros[k] && !!SISTEMA[k] && !vistos[SISTEMA[k]]

export type Cosmetico = 'paleta' | 'efecto' | 'marco' | 'fondo' | 'cursor' | 'red'
/** El aspecto que da cada logro (paletas.ts), además de su efecto en el juego (recompensas.ts, `daLogro`). */
export const RECOMPENSA: Record<string, [Cosmetico, string]> = {
  derrumbe: ['efecto', 'blanco'], granos: ['paleta', 'brasa'], avalancha: ['efecto', 'estela'], colores: ['paleta', 'aurora'],
  hito: ['marco', 'fino'], anillo: ['marco', 'anillos'], llena: ['paleta', 'glaciar'], alud: ['efecto', 'chispas'],
  compresion: ['marco', 'doble'], sinAmbar: ['paleta', 'ceniza'], anilloMedio: ['marco', 'orbitas'], mandala: ['paleta', 'musgo'],
  cascada: ['efecto', 'cascada'], diez: ['marco', 'muescas'], relampago: ['efecto', 'relampago'], piloto: ['paleta', 'tinta'],
  mutacion: ['efecto', 'mutante'], densidad: ['marco', 'denso'], anilloGrande: ['marco', 'rosa'], record: ['efecto', 'arcoiris'],
  mutaciones: ['paleta', 'negativo'], densidadAlta: ['efecto', 'oro'], infinito: ['marco', 'infinito'],
  // Capa 2
  cristal: ['fondo', 'hielo'], escarcha: ['paleta', 'escarcha'], romper: ['efecto', 'hexagonos'], anillo3: ['marco', 'anilloHelado'],
  fatiga: ['efecto', 'latido'], frontera: ['marco', 'bordesGrano'], inclusion: ['efecto', 'burbujas'], vidrio: ['paleta', 'vidrio'],
  finCapa: ['fondo', 'grietas'],
}

/** Los de fuego que dan un aspecto (los secretos, siempre). */
export const RECOMPENSA_C3: Record<string, [Cosmetico | 'especial', string]> = {
  rojoVivo: ['fondo', 'brasas'], redArdiente: ['red', 'lava'], ignicion: ['paleta', 'plasma'],
  aFuegoLento: ['fondo', 'rescoldo'], jugarConFuego: ['efecto', 'llamarada'], lenaAlFuego: ['especial', 'chispas'],
  fenix: ['marco', 'alas'], hieloYFuego: ['paleta', 'fuegoYHielo'],
}

/** Logros secretos, en el orden de la pantalla (las condiciones, en secretos.ts). */
export const SECRETOS = Object.keys(CFG1.secretos)
/** Recompensa de un logro secreto: [tipo, id]; 'especial' no se elige en Ajustes. */
export const premioSecreto = (k: string) => CFG1.secretos[k].recompensa as [Cosmetico | 'especial', string]

/** [logro, tipo, id]: lo que da cada logro, de los 24, de los secretos y de los fondos (CFG1.fondos). */
const PREMIOS: [string, string, string][] = [
  ...Object.entries({ ...RECOMPENSA, ...RECOMPENSA_C3 }).map(([k, [t, id]]): [string, string, string] => [k, t, id]),
  ...SECRETOS.map((k): [string, string, string] => [k, ...premioSecreto(k)]),
  ...Object.entries(CFG1.fondos).flatMap(([id, k]): [string, string, string][] => (k ? [[k, 'fondo', id]] : [])),
]

/** Cursores (cursor.css): el del sistema y el de cada capa, con todos sus logros. La Capa 3 no tiene logros: el suyo llega
 * con la Ignición (`ignicion` en `tiene`, de juego.vistos.capa4: ver `conIgnicion`). */
export const CURSORES = ['sistema', 'arena', 'cristal', 'brasa']
export const CURSOR_CAPA: Record<string, string[]> = { arena: Object.keys(LOGROS), cristal: Object.keys(LOGROS_C2), brasa: ['ignicion'] }
export const conIgnicion = (logros: Record<string, boolean>, vistos: Record<string, boolean>) => ({ ...logros, ignicion: !!vistos.capa4 })

/** Los cosméticos de un tipo que ya se pueden usar: el de siempre (el primero de la lista) y los de los logros conseguidos. */
export const desbloqueados = (tipo: Cosmetico, todos: string[], tiene: Record<string, boolean>) =>
  todos.filter((id, i) => i === 0 || PREMIOS.some(([k, t, r]) => t === tipo && r === id && tiene[k]) ||
    (tipo === 'cursor' && !!CURSOR_CAPA[id]?.every((k) => tiene[k])))

/** El logro que da un cosmético (undefined para el de siempre). */
export const logroDe = (tipo: Cosmetico, id: string) => PREMIOS.find(([, t, r]) => t === tipo && r === id)?.[0]


/** El cosmético elegido si está desbloqueado; si no, el de siempre. */
export const elegido = (tipo: Cosmetico, todos: string[], id: string, tiene: Record<string, boolean>) =>
  desbloqueados(tipo, todos, tiene).includes(id) ? id : todos[0]

/** Las pestañas por capa de Logros y Aspectos (PestanasCapa.svelte). La de fuego solo existe en la beta. */
export type CapaId = 'pila' | 'cristalizacion' | 'fuego' | 'vacio'
/** `oculta`: hasta abrirse no se ve ni la silueta (la Capa 4 todavía está en la beta). */
export const CAPAS: { id: CapaId; logros: string[]; abierta: (s: State) => boolean; beta?: boolean; oculta?: boolean }[] = [
  { id: 'pila', logros: Object.keys(LOGROS), abierta: () => true },
  // La Fundición pone los Infinitos en 0, y la entrada a la Capa 4 también las Fundiciones: quien llegó ahí ya pasó por estas.
  { id: 'cristalizacion', logros: Object.keys(LOGROS_C2), abierta: (s) => s.infinitos > 0 || s.fuego.fundiciones > 0 || s.estrella.encendida },
  { id: 'fuego', logros: LOGROS_C3, abierta: (s) => s.fuego.fundiciones > 0 || s.estrella.encendida, beta: true },
  { id: 'vacio', logros: LOGROS_C4, abierta: (s) => s.estrella.encendida, beta: true, oculta: true },
]
export const capasVisibles = (beta: boolean, s: State) => CAPAS.filter((c) => (beta || !c.beta) && (!c.oculta || c.abierta(s)))

/** Secretos que salen de la Capa 2 (los demás de CFG1.secretos son de la Arena). */
const SECRETOS_DE_C2 = ['tempano', 'terco']
/** La capa donde se consigue un cosmético: la de su logro (el de siempre, en la Arena; la Red entera, en la de fuego). */
export function capaDe(tipo: Cosmetico, id: string): CapaId {
  if (tipo === 'red') return 'fuego' // con el de Hielo al lado, para poder volver
  if (tipo === 'cursor') return ({ cristal: 'cristalizacion', brasa: 'fuego' } as Record<string, CapaId>)[id] ?? 'pila'
  const k = logroDe(tipo, id)
  if (!k) return 'pila'
  if (k in RECOMPENSA_C3) return 'fuego'
  return k in LOGROS_C2 || SECRETOS_DE_C2.includes(k) ? 'cristalizacion' : 'pila'
}
