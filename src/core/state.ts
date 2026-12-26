import Decimal from 'break_infinity.js'
import { CFG1, type MutId } from '../capas/capa1/config'
import { CFG2 } from '../capas/capa2/config'
import { CFG3 } from '../capas/capa3/config'
import { CFG4, type MejoraAdentro, type MejoraEspacio, type MejoraNebulosa, type MejoraVacio, type PiezaTelescopio, type Planeta, type TipoEstrella } from '../capas/capa4/config'
import { DEFECTOS } from '../capas/capa2/defectos'
import { espera } from './criticalidad'
import { NODOS } from '../capas/capa2/red'
import type { PiezaOptica } from '../capas/capa3/optica'

/** Una reliquia del inventario. `foto`: la pila del Infinito en que nació (32×32 celdas, 2 bits, base64; '' = sin foto,
 * las de antes del bloque 8). `inf`: el número de ese Infinito (al fusionar queda la más vieja). */
export interface Pieza { id: number; tipo: string; nivel: number; foto: string; inf: number }
/** La regla de elección automática (bloque 8; se configura en el panel de Automatización). `orden`: Tipo fijo usa el primero;
 * Prioridad, la lista entera. `fusionar`: fusionar solas con Engarces II. `equipar`: engarzar siempre las mejores. */
/** Bloque 10: cuánto compra un autocomprador cada vez (0 = el máximo). */
export type Cantidad = 1 | 10 | 0
/** Bloque 10, el panel de Automatización. `intervalo` y `cantidad`, por autocomprador de compras (COMPRAS_AUTO).
 * `compresion`: comprimir al llegar al umbral o esperar `segundos` más. `infinito`: apenas llega o, con Romper el Infinito, en el óptimo (§4) o
 * al llegar a 10^`log10` Cristales. `segundos`: segundos de autocompradores contados en la corrida (los intervalos son múltiplos);
 * `espera`: segundos que lleva la Compresión lista. */
export interface Automat {
  intervalo: Record<string, number>
  cantidad: Record<string, Cantidad>
  compresion: { modo: 'umbral' | 'esperar'; segundos: number }
  /** v1.0: 'multiplicar' = cuando daría 10^mult veces los Cristales actuales; 'optimo' ya no está en la interfaz (lo usa el
   * bot del test de balance, como sim_capa2.py). log10 y mult van en log10. */
  infinito: { modo: 'llegar' | 'multiplicar' | 'cristales' | 'optimo'; log10: number; mult: number }
  /** Capa 3 (beta, fase 9): la Fundición automática, apenas llega o, con Fusión del Infinito, cuando las Brasas totales
   * quedarían ×`x` (un factor, no log10: las Brasas son chicas). */
  fundicion: { modo: 'llegar' | 'multiplicar'; x: number }
  /** Colapso automático (Capa 4, Cromo): apenas llega o cuando la Masa solar total quedaría ×x. */
  colapso: { modo: 'llegar' | 'multiplicar'; x: number }
  /** Pulido (calor_temple.md 3), Termostato: enfría al llegar a `alto` × T_eq y calienta debajo de `bajo` × T_eq. */
  termostato: { alto: number; bajo: number }
  segundos: number
  espera: number
}
export interface Regla { modo: 'fijo' | 'rotar' | 'completar' | 'subir' | 'prioridad'; orden: string[]; fusionar: boolean; equipar: boolean }

export interface State {
  // --- se reinicia con la Compresión ---
  energia: Decimal
  /** G: granos en la pila en esta corrida. */
  granos: number
  caudal: number
  /** Nivel de cada color, en el orden de CFG1.colores. */
  colores: number[]
  cascada: number
  tiempoCorrida: number
  // --- permanente en la Capa 1 ---
  compresiones: number
  mutaciones: Record<MutId, number>
  maxEnergia: Decimal
  coloresDesbloqueados: number
  /** Interruptores de los autocompradores: las claves de CFG1.autocompradores más cascada, mutaciones e infinito (AUTOS). */
  auto: Record<string, boolean>
  /** Bloque 10: cómo compra cada autocomprador (se conserva siempre, como los interruptores). */
  automat: Automat
  /** Infinitos hechos (SPEC_CAPA1 §3). */
  infinitos: number
  // --- Capa 2: se conserva en un Infinito ---
  cristales: Decimal
  /** Nunca bajan. */
  cristalesTotales: Decimal
  /** Nivel (0..4) de cada nodo de la Red, con las claves de NODOS. */
  red: Record<string, number>
  /** SPEC_CAPA1 §5 y bloque 8: el inventario. `equipadas`: el id de la pieza de cada Engarce, en orden. `pendiente`: número del
   * Infinito cuya reliquia espera que se elija el tipo (0 = ninguna); `faltan`, cuántas de ese Infinito quedan por elegir
   * (2 con Engarces nv4); `foto`, su pila. `ultimo`: el último tipo elegido (Rotar). `espera`: las que llegaron con el
   * inventario lleno; entran solas apenas haya lugar. */
  relicario: { piezas: Pieza[]; equipadas: number[]; pendiente: number; faltan: number; foto: string; ultimo: string; regla: Regla; espera: Pieza[] }
  /** SPEC_CAPA1 §7. `s`: log10 de granos de cada estrato; `perm` y `pres`: niveles de Permeabilidad y Presión. */
  estratos: { abiertos: number; s: number[]; perm: number[]; pres: number[] }
  /** SPEC_CAPA1 §8. `actual`: el Defecto en curso ('' = ninguno). `reintento`: log10 de los Cristales totales con que conviene
   * volver a uno que se abandonó (~×30). */
  defectos: { completos: string[]; actual: string; reintento: Record<string, number> }
  /** SPEC_CAPA1 §9. `abierta`: llegó al hito de la 1.1 (queda para siempre). `logX`: el espesor (log10). `esquirlas`: enteras
   * y chicas (unas decenas por ruptura), así que van como número. `total`: las que dio la Escarcha eterna (Eco frío). `reloj`: segundos desde la última ruptura. */
  escarcha: { abierta: boolean; logX: number; esquirlas: number; total: number; mejoras: Record<MejoraEscarcha, number>; reloj: number; pulido: number }
  /** Capa 3 (beta, core/fuego.ts): lo permanente, que la Fundición no reinicia. Brasas enteras y chicas (~1e5 en la Ignición),
   * así que van como número. `nodos`: los que tienen su nivel de fuego. La Temperatura sale de `brasasTotales`.
   * `repartos`: los 3 repartos del calor guardados (partes por sector, en el orden de SECTORES); `reparto`: el que se usa.
   * `vidrio`: el del Horno (fase 5); `horno`: nivel de cada mejora del Horno. `vuelta`: segundos de juego desde la última
   * Fundición (Inercia eterna, fase 6). `cargas`: la carga más alta hecha de cada Defecto, en el orden de DEFECTOS (0–5; 1 = la carga 1 para siempre, con Fallas;
   * fase 8, defectos_cargas.md). `compras`: niveles de Geoda (se paga con Brasas; Esquirla de fuego salió, limpieza.md).
   * `compresiones`: las hechas con Compresión térmica (cada una suma K a la Temperatura, fase 9).
   * Para los logros de fuego: `anterior`, segundos de la vuelta anterior (0: no hubo); `compro`, si en esta vuelta se compró un
   * nivel de fuego; `soloEscarcha`, si desde que empezó todo el calor estuvo en la Escarcha; `hechos`, los logros que ganó una
   * Fundición. Un guardado sin ellos arranca sin nada ganado (compro: true, soloEscarcha: false).
   * Pulido (calor_temple.md): `tAct`, Temperatura actual en K (sube con el calor de la pila hacia la de equilibrio); `tMax`, el pico
   * de la actual, permanente (Densidad, hito de 3.000 K, Ignición); `temple`, el Temple (multiplica las Brasas).
   * El Temple (calor_temple.md 3): `enfriando`, el modo (Enfriar / Calentar); `pico` y `valle`, lo más alto del ciclo en curso y lo
   * más bajo desde que cerró el anterior; `alto`, si el ciclo ya pasó el 70 % de la de equilibrio; `ciclos`, los cerrados;
   * `refrigerante`, los niveles comprados con Esquirlas. La Óptica (pulido fase 6, core/optica.ts): `optica`, nivel de cada pieza;
   * `lupa`, el sector del Motor sobre el que está la Lupa; `espejo`, el nodo de fuego que copia el Espejo ('' ninguno).
   * Bifurcaciones (pulido fase 7, core/bifurcaciones.ts): `hielo`, los nodos del lado de hielo; `fracEnf`, fracción del tiempo
   * enfriando en los últimos ~5 min (Glaciar). */
  fuego: { brasas: number; brasasTotales: number; fundiciones: number; nodos: string[]; repartos: number[][]; reparto: number; vidrio: Decimal; horno: Record<MejoraHorno, number>; vuelta: number; cargas: number[]; compras: Record<CompraEsquirla, number>; compresiones: number; ultimoInfinitoLog10: number; anterior: number; compro: boolean; soloEscarcha: boolean; hechos: string[]; tAct: number; tMax: number; temple: number; enfriando: boolean; pico: number; valle: number; alto: boolean; ciclos: number; refrigerante: number; optica: Record<PiezaOptica, number>; lupa: string; espejo: string; hielo: string[]; fracEnf: number }
  /** Capa 4 (beta, capas/capa4/colapso.ts). `encendida`: entró a la Capa 4 (la Gravedad y el tope blando de la Arena corren solo así).
   * `colapsos`: los hechos. `masa`: la Masa solar para gastar; `masaTotal`: la ganada en toda la partida (la que cuenta para la Gravedad).
   * El Núcleo (capas/capa4/nucleo.ts): `elementos`, cuántos hay en la tabla (de H en adelante); `fusion`, 0 a 1, lo que va del siguiente;
   * `tRecord`, la Temperatura del Núcleo más alta de la partida; `tVuelta`, la más alta desde el último Colapso, y `tAntes`, la de la vuelta anterior.
   * La Nebulosa (nebulosa.ts): `neb`, las horas que creció; `nebulosa` y `telescopio`, niveles. La Constelación (estelar.ts): `estelar`, los
   * nodos con nivel estelar; `tipo` y `tipoProximo`, el tipo de estrella de esta vuelta y el de la que viene; `brasasAntes`, las Brasas
   * totales de la vuelta anterior (Memoria cósmica).
   * Los planetas (core/planetas.ts), estén o no: `orbitas`, los segundos de nivel que juntó cada uno, su radio en UA y los segundos que lleva `quieta`; `hereda`, la mejor
   * reliquia engarzada de cada tipo en esta vuelta (el planeta nunca vale menos); `cometa`, los segundos desde su último paso; `gemelo`, el
   * planeta que repite el quinto (Sistema planetario); `regente`, el que alimenta más a la estrella (Planeta regente). */
  estrella: { encendida: boolean; colapsos: number; masa: number; masaTotal: number; elementos: number; fusion: number; tRecord: number; tVuelta: number; tAntes: number
    neb: number; nebulosa: Record<MejoraNebulosa, number>; telescopio: Record<PiezaTelescopio, number>
    estelar: string[]; tipo: TipoEstrella; tipoProximo: TipoEstrella; brasasAntes: number
    orbitas: Record<Planeta, { xp: number; radio: number; quieta: number }>; hereda: Record<Planeta, number>; cometa: number; gemelo: Planeta; regente: Planeta
    /** El espacio-tiempo (core/espacio.ts): `reloj`, los segundos del ciclo del Pozo; `guardado`, los segundos juntados; `niveles`, sus mejoras. */
    espacio: { reloj: number; guardado: number; niveles: Record<MejoraEspacio, number> }
    /** Las avalanchas gigantes (core/criticalidad.ts): `falta`, en esperas promedio; `n`, cuántas cayeron; `papel`, las anotadas en el Sismógrafo desde
     * que se cambió; `vuelta` y `visita`, lo que suman los tamaños de las que contaron en esta vuelta y en esta visita al Vacío; `anterior`, las de la vuelta anterior. */
    criticalidad: { falta: number; n: number; papel: number; vuelta: number; visita: number; anterior: number }
    /** La Antiarena (capas/capa4/antiarena.ts): `centro`, los segundos que le quedan vacío; `rebobinada`, si ya se rebobinó en esta vuelta, e `implosiones`, las de esta vuelta. */
    antiarena: { antigranos: number; centro: number; rebobinada: boolean; implosiones: number }
    /** La Materia oscura (capas/capa4/oscura.ts): `junta`, la del halo; `n`, qué nube toca y `queda`, la parte que le falta; `mira`, a qué radio (UA)
     * apunta el Telescopio; `leida`, si lo moviste desde que apareció esta nube. Nada de esto se muestra como número, salvo `mira`. */
    oscura: { junta: number; n: number; queda: number; mira: number; leida: boolean }
    /** Los segundos que lleva la Expansión en esta vuelta (core/universo.ts). */
    expansion: number
    /** El Vacío (capas/capa4/vacio.ts). De la visita en curso, y en cero afuera: `adentro`, `reloj` (s), `total` (log10 de toda la energía juntada),
     * `pico` (log10 de lo que multiplicó el tiempo soltado: cuenta para la medida, no se gasta), `gastado` y `niveles` de las tres mejoras. Para siempre: `rad` y `radTotal`, los Radianes para gastar y los ganados; `record`, el mejor
     * `total` ya cobrado; `segundos`, los reales de la visita, y `halo`, los que le quedan a la Radiación de Hawking, que corre afuera; `cifras`, los decimales de π logrados (de ahí sale la geometría de la pila); `mejoras`, lo comprado con Radianes. */
    vacio: { adentro: boolean; segundos: number; halo: number; reloj: number; total: number; pico: number; gastado: number; niveles: Record<MejoraAdentro, number>; rad: number; radTotal: number; record: number; cifras: number; mejoras: Record<MejoraVacio, number> } }
  /** Logros conseguidos que dan algo (recompensas.ts). Ningún reinicio los toca; al cargar salen de `Partida.logros`. */
  logros: string[]
  tiempoTotal: number
  /** Segundos de Arena desde el último Infinito (no se reinicia con la Compresión): el Impulso de Inercia. */
  tiempoInfinito: number
  // --- estadísticas (SPEC 7: logros que pasan dentro del tick, también fuera de línea) ---
  /** Granos soltados en toda la partida (Caudal y Puñados). */
  granosTotales: number
  /** La corrida más corta que terminó en Compresión, en s (0 = ninguna todavía). */
  mejorCorrida: number
  /** Compresiones hechas con Ámbar en nivel 0. */
  compresionesSinAmbar: number
  // --- relojes internos ---
  relojAuto: number
  enfriamientoPunado: number
}

/** Autocompradores que compran ítems de la tienda (tienen intervalo y cantidad). */
export const COMPRAS_AUTO = ['caudal', ...CFG1.colores.map((c) => c.id), 'cascada', 'mutaciones']
/** Autocompradores de la Capa 3 (hitos de Fundición): la Red hasta nv4, Permeabilidad y Presión de los estratos. Solo en partidas
 * beta (la interfaz no los muestra sin la marca); solo un interruptor, sin intervalo ni cantidad. */
export const AUTOS_BETA = ['red', 'estratos_perm', 'estratos_pres', 'termostato', 'bifurcaciones', 'lupa']
/** Todos los interruptores, en el orden del panel. `escarcha`: romperla (Deshielo); `escarcha_mejoras`: Deshielo automático (fuego);
 * `fundicion`: la Fundición automática (Memoria eterna); `colapso`: el Colapso automático (Capa 4: lo da el Cromo);
 * `orbitas` y `vacio`: los planetas se acomodan solos y el Vacío compra solo sus mejoras de adentro (Capa 4: los da el Argón).
 * `suelta`, `papel` y `antiarena`: soltar el tiempo, cambiar el papel del Sismógrafo y rebobinar e implosionar solos; `seguimiento`: el
 * Telescopio apunta solo a la Materia oscura (Capa 4: sus mejoras). `nebulosa` y `elementos`: comprar solos la Nebulosa y los elementos (logros). */
export const AUTOS = [...COMPRAS_AUTO, 'compresion_auto', 'infinito', 'escarcha', 'escarcha_mejoras', 'fundicion', 'colapso', 'orbitas', 'vacio', 'suelta', 'papel', 'antiarena', 'seguimiento', 'nebulosa', 'elementos', ...AUTOS_BETA]
export type MejoraEscarcha = 'crecimiento' | 'brillo' | 'umbral'
export type MejoraHorno = keyof typeof CFG3.horno.mejoras
export type CompraEsquirla = 'geoda'

const porPlaneta = <T>(x: T): Record<Planeta, T> => ({ cauce: x, cascada: x, mutaciones: x })
const ceros = () => Array<number>(CFG2.estratos.cantidad).fill(0)

export const estadoInicial =(): State => ({
  energia: new Decimal(0),
  granos: CFG1.granos_iniciales,
  caudal: 0,
  colores: CFG1.colores.map(() => 0),
  cascada: 0,
  tiempoCorrida: 0,
  compresiones: 0,
  mutaciones: { caudal: 0, colores: 0, expansion: 0, cascada: 0 },
  maxEnergia: new Decimal(0),
  coloresDesbloqueados: CFG1.colores.filter((c) => c.desbloqueo_log10 <= 0).length,
  // fundir y colapsar reinician capas enteras: solo si el jugador las prende; los de los estratos son de la beta: arrancan apagados y sin la marca nadie los prende
  auto: Object.fromEntries(AUTOS.map((k) => [k, k !== 'fundicion' && k !== 'colapso' && !AUTOS_BETA.includes(k)])),
  automat: {
    intervalo: Object.fromEntries(COMPRAS_AUTO.map((k) => [k, CFG1.automatizacion.intervalo_s])),
    cantidad: Object.fromEntries(COMPRAS_AUTO.map((k): [string, Cantidad] => [k, 0])),
    compresion: { modo: 'umbral', segundos: 0 },
    infinito: { modo: 'llegar', log10: 0, mult: Math.log10(CFG2.infinito_auto.multiplicar_x) },
    fundicion: { modo: 'llegar', x: 1 + CFG3.fundicion.bot_multiplicar_x },
    colapso: { modo: 'llegar', x: CFG4.colapso.auto_x },
    termostato: { alto: CFG3.pulido.temperatura.termostato.alto, bajo: CFG3.pulido.temperatura.termostato.bajo },
    segundos: 0,
    espera: 0,
  },
  infinitos: 0,
  cristales: new Decimal(0),
  cristalesTotales: new Decimal(0),
  red: Object.fromEntries(Object.keys(NODOS).map((k) => [k, 0])),
  relicario: { piezas: [], equipadas: [], pendiente: 0, faltan: 0, espera: [], foto: '', ultimo: '', regla: { modo: 'completar', orden: [...CFG2.relicario.tipos], fusionar: true, equipar: false } },
  estratos: { abiertos: 0, s: ceros(), perm: ceros(), pres: ceros() },
  defectos: { completos: [], actual: '', reintento: {} },
  escarcha: { abierta: false, logX: 0, esquirlas: 0, total: 0, mejoras: { crecimiento: 0, brillo: 0, umbral: 0 }, reloj: 0, pulido: 0 },
  fuego: { brasas: 0, brasasTotales: 0, fundiciones: 0, nodos: [], repartos: CFG3.motor.repartos_iniciales.map((r) => [...r]), reparto: 0,
    vidrio: new Decimal(0), horno: { temperatura: 0, tiro: 0, crisol: 0, calor_latente: 0, templado: 0 }, vuelta: 0, cargas: DEFECTOS.map(() => 0),
    compras: { geoda: 0 }, compresiones: 0, ultimoInfinitoLog10: 0, anterior: 0, compro: true, soloEscarcha: false, hechos: [],
    tAct: CFG3.temperatura.inicial, tMax: CFG3.temperatura.inicial, temple: 0,
    enfriando: false, pico: CFG3.temperatura.inicial, valle: CFG3.temperatura.inicial, alto: false, ciclos: 0, refrigerante: 0,
    optica: { lupa: 0, prisma: 0, espejo: 0, lente: 0 }, lupa: 'pila', espejo: '', hielo: [], fracEnf: 0 },
  estrella: { encendida: false, colapsos: 0, masa: 0, masaTotal: 0, elementos: 0, fusion: 0, tRecord: 0, tVuelta: 0, tAntes: 0,
    neb: 0, nebulosa: { condensacion: 0, brillo: 0, acrecion: 0 }, telescopio: { espejo: 0, placa: 0 }, estelar: [], tipo: 'supergigante', tipoProximo: 'supergigante', brasasAntes: 0,
    orbitas: porPlaneta({ xp: 0, radio: CFG4.planetas.radio_inicial, quieta: 0 }), hereda: porPlaneta(0), cometa: 0, gemelo: 'cauce', regente: 'cauce',
    espacio: { reloj: 0, guardado: 0, niveles: { pozo_dura: 0, pozo_recarga: 0, pozo_fuerza: 0, luz: 0, tiempo: 0, suelta: 0, criticalidad: 0, papel: 0, rebobinar: 0, antiarena: 0, oscura: 0, seguimiento: 0, hubble: 0 } },
    criticalidad: { falta: espera(0), n: 0, papel: 0, vuelta: 0, visita: 0, anterior: 0 }, antiarena: { antigranos: 0, centro: 0, rebobinada: false, implosiones: 0 },
    oscura: { junta: 0, n: 0, queda: 1, mira: CFG4.oscura.mira, leida: false }, expansion: 0,
    vacio: { adentro: false, segundos: 0, halo: 0, reloj: 0, total: 0, pico: 0, gastado: 0, niveles: { granos: 0, seguido: 0, lugar: 0 }, rad: 0, radTotal: 0, record: 0, cifras: 0, mejoras: { fuerza: 0, redondeo: 0 } } },
  logros: [],
  tiempoTotal: 0,
  tiempoInfinito: 0,
  granosTotales: 0,
  mejorCorrida: 0,
  compresionesSinAmbar: 0,
  relojAuto: 0,
  enfriamientoPunado: 0,
})
