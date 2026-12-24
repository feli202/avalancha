import type { Sector } from '../core'

// Color de cada sector del Motor, en un solo lugar: ícono del anillo, tramo del arco, ícono y texto del reparto.
// Familia del fuego, ordenada por luminosidad para que se distinga también con deuteranopía (ΔE ≥ 21 simulado).
// Un sector nuevo no compila sin su color (Record<Sector, …>), y el test pide que sea distinto de los demás.
export const COLOR_SECTOR: Record<Sector, string> = {
  pila: '#ffc23d', // ámbar
  red: '#f25a0f', // naranja intenso
  estratos: '#ea3644', // carmesí brasa
  escarcha: '#fff3e0', // blanco caliente
  relicario: '#dcc68a', // oro pálido
}
// Sin la marca de beta: los de antes (Red y Estratos casi iguales).
export const COLOR_SECTOR_PUBLICO: Record<Sector, string> = { pila: '#ffb547', red: '#ff6a3d', estratos: '#d9572b', escarcha: '#ffe1b0', relicario: '#ff9e8a' }

/** En la Capa 4 (render/piel.ts): escalones de la misma luz; los distinguen el brillo, el ícono y el nombre. */
const COLOR_SECTOR_CIELO: Record<Sector, string> = { pila: 'var(--br-9)', red: 'var(--br-7)', estratos: 'var(--br-6)', escarcha: 'var(--ce-10)', relicario: 'var(--ce-8)' }

export const coloresSector = (beta: boolean, cielo = false) => (cielo ? COLOR_SECTOR_CIELO : beta ? COLOR_SECTOR : COLOR_SECTOR_PUBLICO)
