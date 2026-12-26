// La Ayuda por capas (ComoFunciona.svelte): una entrada por mecánica, con su desbloqueo. Los textos están en
// strings (txt.ayuda.m) y los números salen de config y del núcleo (`valores`): nada de balance escrito acá.
import {
  AUTOS_BETA, TIPOS_ESTRELLA, fuentesCanal, masaAlColapsar, masaLog10, proximoColapso, tReq, tieneEstelar, CFG1, CFG2, CFG3, CFG4, CARGAS, ELEMENTOS, estira, corrimiento, espacioNuevo, geometria, ecoRebobinar, hayAntiarena, hayCriticalidad, hayExpansion, hayOscura, masaGigantes, ritmoGigantes, canalEspacio, fuerzaPozo, hayLuz, hayPozo, hayTiempo, hayVacio, pozoSiempre, pulsoPozo, techoTiempo, proximoElemento, tMinima, tNucleoActual, tNucleoRecord, COMPRAS_ESQUIRLAS, HITOS, DEFECTOS, DEFECTOS_11, ESTRATOS, MEJORAS_HORNO, MUTACIONES, NIVEL_MAX_RED,
  NODOS, NODOS_FUEGO, POR_MEMORIA, SECTORES, TIPOS, baseAnillo, hayEstratos, hitoColor, hitoCristales, ignicion,
  bono, infinitoRoto, metaLog10, precioFuego, puedeFundir, topeHoras, eficienciaFuera, papelTope, umbralDe, tieneFuego, BIFURCACIONES, LISTA_HITOS, proximoHito, hayEstelar, hayNebulosa, hayCometa, hayResonancias, planetas, polvo, resonancias, resonanciaX, type State,
} from '../core'
import { FAMILIAS } from '../capas/capa4/tabla'
import { txt } from '../strings'
import { capasVisibles, type CapaId } from './logros'

export type CapaAyuda = CapaId
type Vistos = Record<string, boolean>
export interface Mecanica {
  id: string
  capa: CapaAyuda
  abierta: (s: State, v: Vistos) => boolean
  /** Lo del juego que explica (claves de tienda, autocompradores, pantallas, nodos de fuego…): el test exige que no falte nada. */
  cubre: string[]
  /** Color del punto en el índice (por defecto, el de la capa). */
  color?: string
}

const fuego = (id: string) => `fuego:${id}`
/** La Capa 2 queda abierta para siempre después de verla o de fundir (la Fundición reinicia la Red). */
const c1 = (s: State, v: Vistos, k: string, ya: boolean) => ya || !!v[k] || s.fuego.fundiciones > 0
const algunAuto = (v: Vistos) => !!v.auto || Object.keys(v).some((k) => k.startsWith('auto_'))

export const MECANICAS: Mecanica[] = [
  // ---- Capa 1 · Arena ----
  { id: 'pila', capa: 'pila', abierta: () => true, cubre: ['pila', 'punado', 'derrumbes'], color: 'var(--ambar)' },
  { id: 'caudal', capa: 'pila', abierta: (_, v) => !!v.tienda, cubre: ['caudal'], color: 'var(--tinta)' },
  { id: 'colores', capa: 'pila', abierta: (_, v) => !!v.color0, cubre: CFG1.colores.map((_, i) => `color${i}`), color: '#ffb547' },
  { id: 'anillos', capa: 'pila', abierta: (_, v) => !!v.anillos, cubre: ['anillos'], color: '#e8e9f3' },
  { id: 'compresion', capa: 'pila', abierta: (_, v) => !!v.compresion, cubre: ['compresion', 'densidad'], color: 'var(--tinta)' },
  { id: 'cascada', capa: 'pila', abierta: (_, v) => !!v.cascada, cubre: ['cascada'], color: '#3cc8e8' },
  { id: 'mutaciones', capa: 'pila', abierta: (_, v) => !!v.mutaciones, cubre: MUTACIONES.map((m) => `mut_${m}`), color: '#ff7ad9' },
  { id: 'auto', capa: 'pila', abierta: (_, v) => algunAuto(v), cubre: Object.keys(CFG1.autocompradores).map((k) => `auto:${k}`), color: 'var(--tenue)' },
  { id: 'infinito', capa: 'pila', abierta: (s, v) => !!v.compresion || s.infinitos > 0, cubre: ['infinito'], color: 'var(--tinta)' },
  { id: 'offline', capa: 'pila', abierta: () => true, cubre: ['fuera_de_linea'], color: 'var(--tenue)' },

  // ---- Capa 2 · Cristalización ----
  { id: 'cristales', capa: 'cristalizacion', abierta: () => true, cubre: ['cristales'] },
  { id: 'red', capa: 'cristalizacion', abierta: () => true, cubre: ['pantalla:red'] },
  { id: 'relicario', capa: 'cristalizacion', abierta: () => true, cubre: ['pantalla:relicario'] },
  { id: 'automat', capa: 'cristalizacion', abierta: () => true,
    cubre: ['automatizacion', 'memoria', ...Object.keys(POR_MEMORIA).map((k) => `auto:${k}`)] },
  { id: 'estratos', capa: 'cristalizacion', abierta: (s, v) => c1(s, v, 'c2_estratos', hayEstratos(s) || s.estratos.abiertos > 0),
    cubre: ['pantalla:estratos'] },
  { id: 'romper', capa: 'cristalizacion', abierta: (s, v) => c1(s, v, 'c2_romper', infinitoRoto(s)), cubre: ['romper'] },
  { id: 'defectos', capa: 'cristalizacion', abierta: (s, v) => c1(s, v, 'c2_defectos', (s.red.defectos ?? 0) >= 1),
    cubre: ['pantalla:defectos'] },
  { id: 'escarcha', capa: 'cristalizacion', abierta: (s, v) => c1(s, v, 'c2_escarcha', s.escarcha.abierta),
    cubre: ['pantalla:escarcha', 'auto:escarcha'] },
  { id: 'pulido', capa: 'cristalizacion', abierta: (s, v) => c1(s, v, 'c2_pulido', s.escarcha.abierta), cubre: ['pulido'] },

  // ---- Capa 3 · Fuego (beta) ----
  { id: 'fundicion', capa: 'fuego', abierta: () => true, cubre: ['fundicion', ...AUTOS_BETA.filter((k) => k !== 'termostato').map((k) => `auto:${k}`)] },
  { id: 'temperatura', capa: 'fuego', abierta: () => true, cubre: ['temperatura'] },
  { id: 'temple', capa: 'fuego', abierta: (s) => tieneFuego(s, 'frio'), cubre: ['temple', 'refrigerante', 'auto:termostato'] },
  { id: 'motor', capa: 'fuego', abierta: (s) => s.fuego.fundiciones > 0, cubre: SECTORES.map((k) => `sector:${k}`) },
  { id: 'flujo', capa: 'fuego', abierta: (s) => s.fuego.fundiciones > 0, cubre: ['flujo', 'frenos'] },
  { id: 'hitos', capa: 'fuego', abierta: (s) => s.fuego.fundiciones > 0, cubre: ['hitos'] },
  { id: 'red_fuego', capa: 'fuego', abierta: (s) => s.fuego.fundiciones > 0,
    cubre: ['eco', 'compactacion', 'inercia', 'presion', 'capilaridad', 'compactacion2'].map(fuego) },
  { id: 'bifurcaciones', capa: 'fuego', abierta: (s) => BIFURCACIONES.some((id) => tieneFuego(s, id)), cubre: ['bifurcaciones'] },
  { id: 'esquirlas_fuego', capa: 'fuego', abierta: (s) => s.fuego.fundiciones > 0, cubre: COMPRAS_ESQUIRLAS.map((k) => `esq:${k}`) },
  { id: 'horno', capa: 'fuego', abierta: (s) => tieneFuego(s, 'estratos'),
    cubre: [...['estratos', 'cristalografia', 'sedimento2', 'eco2', 'abismo'].map(fuego), ...MEJORAS_HORNO.map((k) => `horno:${k}`)] },
  { id: 'optica', capa: 'fuego', abierta: (s) => tieneFuego(s, 'estratos'), cubre: ['optica'] },
  { id: 'lecho', capa: 'fuego', abierta: (s) => tieneFuego(s, 'sedimentacion'), cubre: [fuego('sedimentacion')] },
  { id: 'desborde', capa: 'fuego', abierta: (s) => tieneFuego(s, 'cascada_plus') || tieneFuego(s, 'mutacion_plus'),
    cubre: [fuego('cascada_plus'), fuego('mutacion_plus')] },
  { id: 'escarcha_eterna', capa: 'fuego', abierta: (s) => tieneFuego(s, 'frio'),
    cubre: [fuego('frio'), fuego('germen'), fuego('deshielo'), 'auto:escarcha_mejoras'] },
  { id: 'relicario_fuego', capa: 'fuego', abierta: (s) => tieneFuego(s, 'engarces'), cubre: [fuego('engarces'), fuego('engarces2')] },
  { id: 'cargas', capa: 'fuego', abierta: (s) => tieneFuego(s, 'defectos') || tieneFuego(s, 'defectos2'),
    cubre: [fuego('defectos'), fuego('defectos2'), fuego('cristalografia2')] },
  { id: 'fusion', capa: 'fuego', abierta: (s) => tieneFuego(s, 'ruptura'), cubre: [fuego('ruptura'), fuego('ruptura2')] },
  { id: 'fundicion_auto', capa: 'fuego', abierta: (s) => tieneFuego(s, 'memoria'), cubre: [fuego('memoria'), 'auto:fundicion'] },
  { id: 'cristales_s', capa: 'fuego', abierta: (s, v) => !!v.cristales_s || hitoCristales(s), cubre: ['cristales_s'] },
  { id: 'ignicion', capa: 'fuego', abierta: (s, v) => !!v.capa4 || ignicion(s), cubre: ['ignicion'] },

  // ---- Capa 4 · Vacío (beta) ----
  { id: 'colapso', capa: 'vacio', abierta: (s) => s.estrella.encendida, cubre: ['colapso', 'auto:colapso'] },
  { id: 'gravedad', capa: 'vacio', abierta: (s) => s.estrella.colapsos > 0, cubre: ['gravedad'] },
  { id: 'nucleo', capa: 'vacio', abierta: (s) => s.estrella.elementos > 0, cubre: ['nucleo'] },
  { id: 'tabla', capa: 'vacio', abierta: (s) => s.estrella.elementos > 0, cubre: ['elementos', 'auto:elementos'] },
  { id: 'familias', capa: 'vacio', abierta: (s) => s.estrella.elementos > 0, cubre: ['familias'] },
  { id: 'pieles', capa: 'vacio', abierta: () => true, cubre: ['pieles'] },
  { id: 'constelacion', capa: 'vacio', abierta: hayEstelar, cubre: ['estelar'] },
  { id: 'evolucion', capa: 'vacio', abierta: (s) => tieneEstelar(s, 'mutacion_plus'), cubre: ['evolucion'] },
  { id: 'nebulosa', capa: 'vacio', abierta: hayNebulosa, cubre: ['nebulosa', 'telescopio', 'auto:nebulosa'] },
  { id: 'planetas', capa: 'vacio', abierta: (s) => planetas(s).length > 0, cubre: ['planetas', 'auto:orbitas'] },
  { id: 'vacio', capa: 'vacio', abierta: hayVacio, cubre: ['vacio', 'auto:vacio'] },
  { id: 'pi', capa: 'vacio', abierta: hayVacio, cubre: ['pi', 'radianes'] },
  { id: 'geometrias', capa: 'vacio', abierta: hayVacio, cubre: ['geometrias'] },
  { id: 'pozo', capa: 'vacio', abierta: hayPozo, cubre: ['pozo'] },
  { id: 'luz', capa: 'vacio', abierta: hayLuz, cubre: ['luz'] },
  { id: 'tiempo', capa: 'vacio', abierta: hayTiempo, cubre: ['tiempo', 'auto:suelta'] },
  { id: 'criticalidad', capa: 'vacio', abierta: hayCriticalidad, cubre: ['criticalidad', 'auto:papel'] },
  { id: 'antiarena', capa: 'vacio', abierta: hayAntiarena, cubre: ['antiarena', 'auto:antiarena'] },
  { id: 'oscura', capa: 'vacio', abierta: hayOscura, cubre: ['oscura', 'auto:seguimiento'] },
  { id: 'expansion', capa: 'vacio', abierta: hayExpansion, cubre: ['expansion'] },
  { id: 'resonancias', capa: 'vacio', abierta: hayResonancias, cubre: ['resonancias'] },
  { id: 'cometa', capa: 'vacio', abierta: hayCometa, cubre: ['cometa'] },
]

/** Las pestañas: solo las capas alcanzadas; la de fuego, en la beta, desde que se puede fundir. */
export const capasAyuda = (s: State, beta: boolean): CapaAyuda[] => [
  ...capasVisibles(beta, s)
    .filter((c) => c.abierta(s) || (c.id === 'fuego' && puedeFundir(s)))
    .map((c) => c.id),
]

const d = (x: number, dec = 4) => x.toLocaleString(txt.locale, { maximumFractionDigits: dec })
const e = (log10: number) => `1e${Math.floor(log10 + 1e-9)}`
const nombreNodo = (id: string) => txt.cristal.red.nodos[id][0].replace(/­/g, '')
const lista = (xs: string[]) => xs.join(' · ')

/** Los números de los textos, ya escritos: todos de config o del núcleo. */
export function valores(s: State): Record<string, string> {
  const C = CFG1, R1 = CFG2, F = CFG3, M = C.mutaciones, U = C.compresion.umbrales_log10
  const precios = NODOS_FUEGO.map((id) => precioFuego(id, s))
  const metas = DEFECTOS.map((id) => metaLog10(id))
  const autos = Object.values(C.autocompradores)
  const sig = proximoElemento(s), P = CFG4.planetas, K4 = CFG4.colapso, G4 = CFG4.gravedad, E4 = txt.vacio.constelacion
  const brasasCarga = F.defectos.brasas_por_carga.slice(2)
  return {
    // Capa 1
    k: d(C.K_derrumbes_por_grano), punado: d(C.punado.granos + bono(s, 'punado_granos')), punadoS: d(C.punado.max_por_segundo),
    tienda: d(C.revelado.tienda), caudalX: d(C.caudal.mult_por_nivel), caudalBase: d(C.caudal.granos_base),
    ambarE: d(C.revelado.ambar), hitoCada: d(C.hito_colores.cada), hitoX: d(hitoColor(s)),
    colores: lista(C.colores.slice(0, Math.max(1, s.coloresDesbloqueados)).map((c, i) => `${txt.colores[i]} ×${d(c.mult_por_nivel)}`)),
    anilloG: d(C.anillos.granos_primer_anillo), anilloX: d(baseAnillo(s)),
    compE: e(C.revelado.compresion_log10), densComp: d(C.compresion.densidad_por_nivel), metas: d(U.length),
    meta0: e(umbralDe(s, 0)), metaN: e(umbralDe(s, U.length - 1)),
    cascComp: d(C.cascada.compresiones_para_desbloquear), cascC: d(C.cascada.c_por_nivel), cascMax: d(C.cascada.nivel_max),
    cascEG: d(C.cascada.exp_G), cascEP: d(C.cascada.exp_penal),
    mutComp: d(M.compresiones_para_desbloquear), mutE: e(M.energia_para_desbloquear_log10), mutMax: d(M.nivel_max),
    mutNombres: lista(MUTACIONES.map((m) => txt.mutaciones[m])), mutCaudal: d(M.caudal.por_nivel), mutColores: d(M.colores.por_nivel),
    mutExp: d(M.expansion.por_nivel), mutCasc: d(M.cascada.por_nivel),
    autoPrimero: d(Math.min(...autos)), autoComp: d(C.autocompradores.compresion_auto), autoS: d(C.automatizacion.intervalo_s),
    inf: e(C.infinito_log10),
    offH: d(topeHoras(s)), offX: d(eficienciaFuera(s)), offMin: d(topeHoras(s) * 60 * eficienciaFuera(s)),
    // Capa 2
    crisPrimero: d(R1.cristales.primer_infinito), crisBase: d(R1.cristales.base_log10), tope: e(C.infinito_log10),
    nodosRed: d(Object.keys(NODOS).length), nvRed: d(NIVEL_MAX_RED), pasoRed: d(10 ** Math.min(...R1.red.paso_nivel_log10)),
    tipos: lista(TIPOS.map((t) => txt.cristal.relicario.tipos[t][0])), color0: txt.colores[0], casilleros: d(R1.relicario.casilleros),
    cauce: d(R1.relicario.cauce_colores_pct_por_nivel), cascRel: d(R1.relicario.cascada_c_por_nivel), mutRel: d(R1.relicario.mutaciones_efecto_por_nivel),
    nodoMemoria: nombreNodo('memoria'), memCasc: d(POR_MEMORIA.cascada), memMut: d(POR_MEMORIA.mutaciones), memInf: d(POR_MEMORIA.infinito),
    infX: d(R1.infinito_auto.multiplicar_x),
    estratosN: d(ESTRATOS), nodoEstratos: nombreNodo('estratos'), sumaGamma: d(R1.estratos.permeabilidad.suma_gamma), sumaW: d(R1.estratos.presion.suma_w),
    nodoRuptura: nombreNodo('ruptura'), Q: d(R1.cristales.Q_ordenes_por_x10), blando: e(R1.cristales.blando_desde_log10), blandoX: d(R1.cristales.blando_factor),
    nodoDefectos: nombreNodo('defectos'), defectosN: d(DEFECTOS.length), defMin: e(Math.min(...metas)), defMax: e(Math.max(...metas)),
    escMeta: e(R1.estratos.meta_1_1_estrato8_log10), defectos11: d(DEFECTOS_11.length),
    P0: d(R1.escarcha.punto_ruptura), xP: d(R1.escarcha.mejoras.umbral.x_P), div: d(R1.escarcha.esquirlas_por_ruptura_div),
    xCrec: d(R1.escarcha.mejoras.crecimiento.x), xBrillo: d(R1.escarcha.mejoras.brillo.x_m),
    pulC0: d(R1.escarcha.pulido.c0), pulPaso: d(R1.escarcha.pulido.paso),
    // Capa 3
    autosBeta: lista(AUTOS_BETA.map((k) => txt.automat.nombres[k])), autosBetaF: d(HITOS.red_auto),
    fundReq: e(F.fundicion.requisito_log10), brD: d(F.fundicion.brasas_desde_log10), brQ: d(F.fundicion.brasas_exp), mb: d(F.fundicion.M_B),
    t0: d(F.temperatura.inicial), porBrasa: d(F.temperatura.por_brasa), expBrasas: d(F.temperatura.exp_brasas), densK: d(F.temperatura.densidad_por_K),
    calorPila: d(F.pulido.calor.k), prodExp: d(F.pulido.temperatura.prod_exp), hornoKK: d(F.pulido.horno.vidrio_por_kK),
    primeraMin: d(F.pulido.brasas.primera_min), vMax: d(F.pulido.brasas.V_max + bono(s, 'v_max')),
    nodoFrio: txt.fuego.nombres.frio, alto: d(F.pulido.temperatura.alto), bajo: d(F.pulido.temperatura.bajo), termostatoF: d(HITOS.termostato),
    templeM: d(F.pulido.temple.M), templeExp: d(F.pulido.temple.exp), enfK: d(F.pulido.temperatura.enfriar_k), refSuma: d(F.pulido.refrigerante.suma),
    tiroCalor: d(F.pulido.tiro.calor), escEnf: d(F.pulido.temperatura.escarcha_enfriar_x), reliq: d(F.pulido.temple.reliquias), umbrales: lista(F.pulido.temple.umbrales.map(d)),
    repartos: d(F.motor.repartos_iniciales.length),
    efMotor: lista(SECTORES.map((k) => `${txt.fuego.motor.sectores[k]} ${d(F.motor.efecto[k])}`)),
    nodosFuego: d(NODOS_FUEGO.length), precioMin: d(Math.min(...precios)), precioMax: d(Math.max(...precios)),
    refNombre: txt.cristal.escarcha.refrigerante, geoNombre: txt.cristal.escarcha.fuego.geoda[0],
    geoX: d(F.esquirlas_fuego.geoda.x), geoCx: d(F.esquirlas_fuego.geoda.costo_x),
    hornoNombre: txt.fuego.nombres.estratos.replace(/^(El|The) /, (_, a: string) => `${a.toLowerCase()} `), hornoMejoras: lista(MEJORAS_HORNO.map((k) => txt.fuego.horno.nombres[k])),
    v0: d(F.horno.v0), expS8: d(F.horno.exp_s8), hornoTx: d(F.horno.mejoras.temperatura.x), calorK: d(F.horno.mejoras.calor_latente.K),
    lechoNombre: txt.fuego.nombres.sedimentacion, nLecho: d(U.length), lechoUx: d(F.liberaciones.lecho_umbral_x), lechoD: d(F.liberaciones.lecho_densidad),
    desbNombre: txt.fuego.nombres.cascada_plus, metaNombre: txt.fuego.nombres.mutacion_plus,
    rinde: d(F.liberaciones.rinde), pasoExtra: d(F.liberaciones.paso_extra),
    friaNombre: txt.fuego.nombres.frio, escM: d(F.escarcha_eterna.M), escD: d(F.escarcha_eterna.esq_d), escE: d(F.escarcha_eterna.esq_exp),
    escPaso: d(F.escarcha_eterna.paso_x),
    escMejoras: lista(['crecimiento', 'brillo', 'umbral'].map((k) => txt.cristal.escarcha.eterna.mejoras[k][0])),
    relNombre: txt.fuego.nombres.engarces, relX: d(F.red_fuego.engarces.reliquias_x), cadaS: d(F.red_fuego.engarces.cada_s), casillerosFuego: d(R1.relicario.casilleros * F.red_fuego.engarces.casilleros_x),
    tiposN: d(TIPOS.length),
    fallas: txt.fuego.nombres.defectos, fallas2: txt.fuego.nombres.defectos2, cargas: d(CARGAS),
    recCarga: d((F.defectos.recompensa_exp_carga5 - 1) / (CARGAS - 1)), brasasCargas: lista(brasasCarga.map((b) => d(b))),
    mbCarga: d(F.defectos.MB_x_por_carga),
    fusionNombre: txt.fuego.nombres.ruptura, fusion2Nombre: txt.fuego.nombres.ruptura2,
    topeL: d(Math.floor(C.infinito_log10)), softExp: d(F.fundicion.cristales_soft_exp), fusionX: d(F.red_fuego.ruptura2.brasas_exp_x),
    memEterna: txt.fuego.nombres.memoria, autoX: d(F.red_fuego.memoria.autocompradores_x),
    cpsT: d(F.cristales_por_segundo.temperatura), cpsX: d(F.cristales_por_segundo.x),
    golpe: d(F.pulido.calor.golpe_s), frenosMax: d(F.pulido.frenos.max),
    hitosN: lista(LISTA_HITOS.map((k) => d(HITOS[k]))), hitoFalta: d(Math.max(0, (HITOS[proximoHito(s)!] ?? s.fuego.fundiciones) - s.fuego.fundiciones)),
    bifNodos: lista(BIFURCACIONES.map(nombreNodo)), bifUmbrales: lista(F.pulido.temple.umbrales.map(d)),
    cambioS: d(F.pulido.bifurcaciones.cambio_gratis_s), cambioFrac: d(F.pulido.bifurcaciones.cambio_brasas_frac), densHel: d(F.pulido.bifurcaciones.compactacion.densidad_por_logX),
    lupaT: d(F.pulido.temple.umbrales[0]), lupaX: d(F.pulido.optica.lupa.x), lupaOtros: d(1 - F.pulido.optica.lupa.otros), prismaX: d(F.pulido.optica.prisma.x),
    espejoBase: d(F.pulido.optica.espejo.base), espejoPaso: d(F.pulido.optica.espejo.fuerza_paso), lenteQ: d(F.pulido.optica.lente.q),
    ign: d(F.temperatura.ignicion), falta: d(Math.max(0, Math.ceil(F.temperatura.ignicion - s.fuego.tMax))),
    // Capa 4
    colPide: d(tReq(proximoColapso(s)), 0), colT1: d(K4.T1), colX: d(K4.x), colTope: d(K4.n_tope), colXTope: d(K4.x_tras_tope), colM: d(K4.M), colExp: d(K4.masa_exp), colTExp: d(K4.masa_T_exp), colDa: d(masaAlColapsar(s)),
    gravL: d(masaLog10(s.estrella.masaTotal), 2), gravTope: d(G4.prod[2]), gravProd: d(1 + G4.prod[0]), gravProdL: d(G4.prod[1]), gravCris: d(1 + G4.cris[0]), gravCrisL: d(G4.cris[1]),
    gravBras: d(G4.bras[0]), gravBrasL: d(G4.bras[1]), gravT: d(G4.T[1]), gravVid: d(G4.vid[1]),
    evoTipos: lista(TIPOS_ESTRELLA.map((t) => `${E4.tipos[t][0]}: ${E4.tipos[t][1](d(10 ** Object.values(CFG4.estelar.nodos.mutacion_plus.tipos![t])[0], 2))}`)), evoAhora: E4.tipos[s.estrella.tipo][0],
    nebBrillo: d(CFG4.nebulosa.mejoras.brillo.canales.T), nebT: d(10 ** fuentesCanal(s, 'T').nebulosa, 2), nivelK: d(P.nivel_k), nivelExp: d(P.nivel_exp), nivelRel: d(P.nivel_reliquia), expT0: d(CFG4.expansion.t0_s),
    fusExp: d(CFG4.nucleo.T_exp), fusMax: d(CFG4.nucleo.T_x_max), nucT: d(Math.floor(tNucleoActual(s)), 0), nucRec: d(Math.floor(tNucleoRecord(s)), 0),
    nucSig: sig ? `${txt.vacio.tabla.elementos[ELEMENTOS[sig - 1]][0]}: ${d(tMinima(sig))} K` : txt.vacio.tabla.completa,
    elementosN: d(ELEMENTOS.length), elementosHay: d(s.estrella.elementos), elementoPrimero: d(CFG4.nucleo.costo.find((c) => c > 0)!), familiasN: d(FAMILIAS.length),
    estelarT: d(10 ** CFG4.estelar.por_nodo), estelarHay: d(s.estrella.estelar.length), nodosN: d(Object.keys(NODOS).length),
    polvoHay: d(polvo(s), 2), nebEnfriar: d(1 + CFG4.nebulosa.enfriar_x),
    radioMin: d(P.radio_min), radioMax: d(P.radio_max), orbitaCosto: d(P.costo_orbita), resHay: d(resonancias(s).length),
    resT: d(10 ** (P.resonancia_canales.T * resonanciaX(s)), 2), resFus: d(10 ** (P.resonancia_canales.fus * resonanciaX(s)), 2),
    cometaCada: d(P.cometa.cada_min), cometaDura: d(P.cometa.dura_min), cometaBras: d(10 ** P.cometa.canales.bras, 2), cometaFus: d(10 ** P.cometa.canales.fus, 2),
    vacioExp: d(CFG4.vacio.exponente), vacioMax: d(CFG4.vacio.adentro.max), vacioCifra: d(CFG4.vacio.ordenes_por_cifra), cifrasHay: d(s.estrella.vacio.cifras),
    radHay: d(s.estrella.vacio.radTotal, 0), radT: d(CFG4.vacio.afuera.T), radFus: d(CFG4.vacio.afuera.fus), geoNombre2: txt.vacio.pi.geometrias[geometria(s)],
    geoLista: lista(txt.vacio.pi.geometrias.map((g, i) => `${g} ×${d(CFG4.geometrias.multiplicador[i])}`)), geoExtra: d(CFG4.geometrias.digito_extra_x),
    pozoCiclo: pozoSiempre(s) ? txt.vacio.espacio.siempre : txt.vacio.espacio.ciclo(txt.reloj(pulsoPozo(s).dura), txt.reloj(pulsoPozo(s).dura + pulsoPozo(s).recarga)),
    pozoT: d(10 ** (CFG4.pozo.canales.T * fuerzaPozo(s)), 2), pozoFus: d(10 ** (CFG4.pozo.canales.fus * fuerzaPozo(s)), 2),
    luzT: d(10 ** canalEspacio(s, 'T').luz, 2), luzPaso: d(10 ** CFG4.luz.canales.T, 2),
    tiempoHay: txt.reloj(s.estrella.espacio.guardado), tiempoTecho: txt.reloj(techoTiempo(s)), tiempoCifra: txt.reloj(CFG4.tiempo.s_por_cifra),
    gigDesde: d(CFG4.criticalidad.desde), gigCada: txt.reloj(1 / ritmoGigantes(s)), gigMasa: d(masaGigantes(s), 2), gigLey: d(10 ** -CFG4.criticalidad.exp, 1), gigPapel: d(papelTope(s)), gigAviso: d(CFG4.criticalidad.aviso_s),
    antiHay: d(s.estrella.antiarena.antigranos), antiDeja: d(CFG4.antiarena.gigante), antiImplosion: d(CFG4.antiarena.implosion), antiVuelve: d(CFG4.antiarena.devuelve), antiCentro: d(CFG4.antiarena.centro_s), antiRebobinar: d(CFG4.antiarena.rebobinar), antiEco: d(ecoRebobinar(s)),
    oscNube: d(CFG4.oscura.nube_min), expZ: d(corrimiento(s), 2), expRinde: d(1 / (1 + corrimiento(s)), 2), expGrilla: d(estira(s), 2), expT: d(10 ** (CFG4.expansion.canales.T * espacioNuevo(s)), 2), expRadial: d(CFG4.expansion.radial_x),
  }
}

export interface Entrada {
  id: string
  abierta: boolean
  titulo: string
  req: string
  que: string
  como: string
  numeros: string[]
  consejo: string
}

/** Una entrada lista para mostrar. Bloqueada: "???" y su requisito, nada más (sin spoilers). */
export function entrada(m: Mecanica, s: State, v: Vistos, n = valores(s)): Entrada {
  const t = txt.ayuda.m[m.id]
  const req = t.req(n)
  if (!m.abierta(s, v) && (m.capa === 'vacio' || !s.estrella.encendida)) // en la Capa 4, lo de las de abajo ya se conoce
    return { id: m.id, abierta: false, titulo: txt.secreto, req, que: '', como: '', numeros: [], consejo: '' }
  return { id: m.id, abierta: true, titulo: t.titulo, req, que: t.que(n), como: t.como(n), numeros: t.numeros(n), consejo: t.consejo(n) }
}
