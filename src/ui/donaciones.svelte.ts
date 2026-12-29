// Las donaciones: la ventana con las metas (Apoyo.svelte). Se abre desde el tercer aviso de comunidad, Créditos y El final.
export const apoyo = $state({ abierta: false })
/** Metas en dólares; el nombre y el texto de cada una, en txt.apoyo.metas. */
export const METAS = [
  { usd: 25, color: 'var(--ambar)' },
  { usd: 100, color: 'var(--hielo)' },
  { usd: 250, color: '#ff9a55' },
  { usd: 1000, color: '#8fb0ff' },
]
