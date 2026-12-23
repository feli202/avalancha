// Única puerta de entrada a las constantes de la Capa 3: nadie más importa config_capa3.json.
// Se tipa lo que el código ya usa; cada fase agrega lo suyo.
import crudo from '../../../balance/config_capa3.json'

export interface Config3 {
  /** Lo que da cada logro (core/recompensas.ts). */
  recompensas: Record<string, Record<string, number>>
  fundicion: { requisito_log10: number; brasas_desde_log10: number; M_B: number; brasas_exp: number; cristales_soft_exp: number; bot_multiplicar_x: number }
  temperatura: { inicial: number; ignicion: number; por_brasa: number; exp_brasas: number; densidad_por_K: number; vieja: { por_brasa: number; exp_brasas: number; esquirla: { costo0: number; costo_x: number; x: number } } }
  motor: { efecto: Record<'pila' | 'red' | 'estratos' | 'escarcha' | 'relicario' | 'estratos_vidrio', number>; repartos_iniciales: number[][] }
  horno: {
    v0: number; exp_s8: number
    mejoras: Record<'temperatura' | 'tiro' | 'crisol' | 'calor_latente' | 'templado', { c0: number; paso: number; cub: number }> & {
      temperatura: { x: number }; tiro: { suma: number }; crisol: { suma: number }; calor_latente: { K: number }; templado: { suma: number }
    }
  }
  escalado: { estratos_llenos_s8: number; estratos_por_fundicion: number; softcap_fundiciones: number }
  /** Geoda: el nivel L cuesta round(costo0 × costo_x^L) Brasas; cada nivel multiplica ×x (Esquirla de fuego salió: limpieza.md). */
  esquirlas_fuego: Record<'geoda', { costo0: number; costo_x: number; x: number }>
  /** Hito de Temperatura: desde T ≥ temperatura los Cristales crecen x × (los del último Infinito) por segundo. */
  cristales_por_segundo: { temperatura: number; x: number }
  /** El nivel de fuego de cada nodo de la Red (las claves son las de NODOS). */
  red_fuego: Record<string, { precio: number }> & {
    memoria: { autocompradores_x: number }
    eco: { res_x: number; res_exp: number }
    cristalografia: { vidrio_s_por_infinito: number }
    compactacion: { densidad_x: number }
    inercia: { impulso_por_raiz_h: number }
    presion: { w_por_kK: number }
    germen: { g_por_kK: number }
    engarces: { precio: number; casilleros_x: number; reliquias_x: number; cada_s: number }
    engarces2: { espacios: number; niveles: number }
    cristalografia2: { MB_por_carga: number }
    capilaridad: { flujo_por_kK: number }
    sedimento2: { exp_s8_x: number }
    compactacion2: { K_por_compresion: number }
    eco2: { vidrio_log_por_eco: number }
    abismo: { lleno_x: number }
    ruptura2: { brasas_exp_x: number }
  }
  defectos: { k: Record<string, number>; recompensa_exp_carga5: number; brasas_por_carga: number[]; MB_x_por_carga: number }
  escarcha_eterna: { M: number; esq_d: number; esq_exp: number; softcap_exp: number; paso_x: number }
  /** Umbral de cada logro de fuego, en el orden de la pantalla. */
  logros: { normales: Record<string, number | null>; secretos: Record<string, number | null>; fenix_fundiciones: number }
  liberaciones: { rinde: number; paso_extra: number; lecho_densidad: number; lecho_umbral_x: number }
  /** Pulido (docs/capa3/pulido/): se tipa lo que el juego ya usa. Hitos de Fundición: Fundiciones que pide cada uno. */
  pulido: {
    hitos: Record<import('./hitos').Hito, number>; hitos_cristales_log10: number
    /** Calor de la pila y las dos temperaturas (pulido/calor_temple.md 1–2) y Brasas con Temple y vuelta rápida (pulido/brasas.md). */
    calor: { k: number; golpe_s: number }; horno: { vidrio_por_kK: number }
    /** El Temple (pulido/calor_temple.md 3): ciclo = pasar alto × T_eq y bajar de bajo × T_eq; Enfriar baja hacia 300 K a enfriar_k/s
     * (× Refrigerante); enfriando, la Escarcha eterna crece × (1 + escarcha_enfriar_x × kK). Termostato: sus umbrales y límites. */
    temperatura: { prod_exp: number; alto: number; bajo: number; enfriar_k: number; escarcha_enfriar_x: number; frac_enf_s: number
      termostato: { alto: number; bajo: number; alto_max: number; bajo_min: number } }
    /** Temple += M × (salto / 1000)^exp; umbrales de la Lupa y de los lados de hielo; Recocido y reliquias × log10(1 + Temple). */
    temple: { exp: number; M: number; umbrales: number[]; recocido: number; reliquias: number }
    /** Refrigerante: nivel L cuesta 10^(c0 + paso × L) Esquirlas; Enfriar × (1 + suma × niveles). Tiro: Calentar × (1 + calor × nivel). */
    refrigerante: { c0: number; paso: number; suma: number }; tiro: { calor: number; flujo_por_kK: number }
    /** Nodos fusionados (pulido/bifurcaciones.md): Corriente térmica (Capilaridad), Colada (Sedimento II), Eco del temple (Eco II). */
    nodos: { deshielo: { refrigerante_gratis: number }; capilaridad: { flujo_por_logQ: number }; sedimento2: { vidrio_log_por_eco: number }; eco2: { temple_eco: number } }
    /** El lado de hielo de las 5 bifurcaciones (pulido/bifurcaciones.md) y lo que cuesta cambiar de lado a mitad de vuelta. */
    bifurcaciones: { compactacion: { densidad_por_logX: number }; presion: { glaciar_x: number }; eco: { fr_x: number; fr_exp: number }
      cristalografia: { temple_por_infinito: number }; abismo: { lleno_x: number }; cambio_gratis_s: number; cambio_brasas_frac: number }
    brasas: { primera_min: number; V_max: number; V_max_sin_fusion: number }
    /** Qué te frena (Motor): reglas en orden de prioridad, como mucho `max` avisos a la vez (motorPagina.ts). */
    frenos: { max: number; reglas: { id: string; x?: number; alto?: number; bajo?: number }[] }
    /** La Óptica (pulido/optica.md): costo en Vidrio de cada pieza (c0 + paso L + cub L³/6, log10) y su efecto. */
    optica: { lupa: { c0: number; paso: number; cub: number; x: number; otros: number }; prisma: { c0: number; paso: number; cub: number; x: number }
      espejo: { c0: number; paso: number; cub: number; brasas0: number; brasas_x: number; base: number; fuerza_paso: number }
      lente: { c0: number; paso: number; cub: number; esq0: number; esq_paso: number; q: number } }
    /** Defectos con giro (pulido/defectos_giro.md): k_x de las metas 4 y 5, regla de calor de la carga 5, pieza de Óptica que
     * mejora cada carga 4 y mejora del ciclo de cada carga 5 (claves de cada una: temple_x, teq_K, refrig, calor_x). */
    defectos: { k_x: Record<string, Record<string, number>>; calor5: Record<string, string>
      optica4: Record<string, string>; ciclo5: Record<string, Partial<Record<'temple_x' | 'teq_K' | 'refrig' | 'calor_x', number>>> }
  }
}

export const CFG3: Config3 = crudo
