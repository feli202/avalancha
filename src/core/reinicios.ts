// Los reinicios del juego, definidos por datos: qué hace cada prestigio con cada campo del estado.
// Una capa nueva agrega SU reinicio acá (y las claves de su estado a los de abajo): no hay otra lista de "qué se conserva".
//   compresion: reinicia solo `reinicia`; todo lo demás se conserva.
//   infinito:   (y entrar o salir de un Defecto) vuelve todo al estado inicial menos `conserva`.
//   fundicion:  igual, con otra lista.
//   entrada:    entrar a la Capa 4: todo lo de las Capas 1–3 de cero, también lo permanente de Fuego.
//   colapso:    lo mismo, pero con la estrella y la Automatización elegida.
// Lo permanente (se conserva en todos) sale de `permanentes()`. Lo que cada reinicio tiene de condicional (Sedimentación,
// Memoria eterna, Escarcha eterna, nodos con fuego…) lo aplica su función con el resultado de `reiniciar`.
import { estadoInicial, type State } from './state'

type Clave = keyof State
export type Prestigio = 'compresion' | 'infinito' | 'fundicion' | 'entrada' | 'colapso'

export const REINICIOS: Record<Prestigio, { reinicia: readonly Clave[] } | { conserva: readonly Clave[] }> = {
  compresion: { reinicia: ['energia', 'granos', 'caudal', 'colores', 'cascada', 'tiempoCorrida'] },
  infinito: {
    conserva: ['auto', 'automat', 'logros', 'tiempoTotal', 'granosTotales', 'mejorCorrida', 'compresionesSinAmbar', // estadísticas y Automatización
      'red', 'estratos', 'relicario', 'cristales', 'cristalesTotales', 'infinitos', 'defectos', 'escarcha', // Capa 2 (Cristalización)
      'fuego', 'estrella'], // Capa 3 (Fuego) y Capa 4
  },
  fundicion: {
    // Reinicia la Red, el Relicario (fundir le deja su regla), los Defectos y los Cristales; `escarcha` solo con Escarcha eterna (lo aplica fundir).
    conserva: ['auto', 'automat', 'logros', 'tiempoTotal', 'granosTotales', 'mejorCorrida', 'compresionesSinAmbar', 'fuego', 'estrella'],
  },
  // Los logros (con sus recompensas) y las estadísticas; los aspectos van en los ajustes, fuera del estado.
  entrada: { conserva: ['logros', 'tiempoTotal', 'granosTotales', 'mejorCorrida', 'compresionesSinAmbar'] },
  colapso: { conserva: ['auto', 'automat', 'logros', 'tiempoTotal', 'granosTotales', 'mejorCorrida', 'compresionesSinAmbar', 'estrella'] },
}

/** Las claves del estado que `tipo` conserva tal cual. */
export const conservadas = (tipo: Prestigio): Clave[] => {
  const r = REINICIOS[tipo], todas = Object.keys(estadoInicial()) as Clave[]
  return 'conserva' in r ? [...r.conserva] : todas.filter((k) => !r.reinicia.includes(k))
}
/** Lo que ningún reinicio toca. */
export const permanentes = (): Clave[] => (Object.keys(REINICIOS) as Prestigio[]).map(conservadas).reduce((a, b) => a.filter((k) => b.includes(k)))

/** El estado después de `tipo`: lo conservado sale de `s`, lo demás del estado inicial (con `granos` en 0: `granos_iniciales` es solo de la primera corrida). */
export function reiniciar(tipo: Prestigio, s: State): State {
  const base: State = { ...estadoInicial(), granos: 0 }
  for (const k of conservadas(tipo)) (base as any)[k] = s[k]
  return base
}
