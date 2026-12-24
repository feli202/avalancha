// Registro de capas. Agregar una capa = una carpeta `src/capas/capaN/` + su entrada acá (receta: docs/NUEVA_CAPA.md).
// `estado`: las claves de `State` que son de la capa (las compartidas van en NUCLEO). Un test exige que cada clave tenga dueño.
import type { State } from '../core/state'
import type { Prestigio } from '../core/reinicios'

type Clave = keyof State
export interface Capa {
  id: 1 | 2 | 3 | 4
  nombre: string
  /** El prestigio que cierra esta capa (reinicia todo lo de abajo): ver core/reinicios.ts. */
  prestigio: Prestigio
  estado: readonly Clave[]
  /** Constantes de balance, docs y simulador (rutas desde la raíz). */
  config: string
  docs: string
  sim: string
}

export const NUCLEO: readonly Clave[] = ['auto', 'automat', 'logros', 'tiempoTotal', 'granosTotales', 'mejorCorrida', 'compresionesSinAmbar', 'relojAuto']

export const CAPAS: readonly Capa[] = [
  { id: 1, nombre: 'Arena', prestigio: 'compresion', config: 'balance/config_capa1.json', docs: 'docs/capa1', sim: 'balance/sim_capa1.py',
    estado: ['energia', 'granos', 'caudal', 'colores', 'cascada', 'tiempoCorrida', 'compresiones', 'mutaciones', 'maxEnergia', 'coloresDesbloqueados', 'enfriamientoPunado'] },
  { id: 2, nombre: 'Cristalización', prestigio: 'infinito', config: 'balance/config_capa2.json', docs: 'docs/capa2', sim: 'balance/sim_capa2.py',
    estado: ['infinitos', 'cristales', 'cristalesTotales', 'red', 'relicario', 'estratos', 'defectos', 'escarcha', 'tiempoInfinito'] },
  { id: 3, nombre: 'Fuego', prestigio: 'fundicion', config: 'balance/config_capa3.json', docs: 'docs/capa3', sim: 'balance/sim_capa3.py',
    estado: ['fuego'] },
  { id: 4, nombre: 'Vacío', prestigio: 'colapso', config: 'balance/config_capa4.json', docs: 'docs/capa4', sim: 'balance/sim_capa4.py',
    estado: ['estrella'] },
]
