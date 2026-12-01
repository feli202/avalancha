// Botones por capa (hielo.css): la gema de hielo para la Capa 1 y lo neutro, la de fuego (`gema fuego`) para la Capa 2.
import { describe, expect, it } from 'vitest'
// @ts-expect-error: módulo de Node sin tipos (el proyecto no instala @types/node); el ?raw de un .css llega vacío en vitest
import { readFileSync } from 'node:fs'

const FUENTES = import.meta.glob('../src/ui/*.svelte', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

/** Cada `<button …>` con su texto de apertura completo (los `>` de `() =>` adentro de llaves no cierran la etiqueta). */
function botones(src: string): string[] {
  const out: string[] = []
  for (let i = src.indexOf('<button'); i >= 0; i = src.indexOf('<button', i + 1)) {
    let llaves = 0, j = i
    for (; j < src.length; j++) {
      const c = src[j]
      if (c === '{') llaves++
      else if (c === '}') llaves--
      else if (c === '>' && llaves === 0) break
    }
    out.push(src.slice(i, j + 1))
  }
  return out
}

const clases = (tag: string) => (/\bclass="([^"]*)"/.exec(tag)?.[1] ?? '').split(/\s+/)
// Pantallas enteras de la Capa 2, y las acciones de la Capa 2 que viven en pantallas de la Capa 1 (se pagan con brasas).
const ARCHIVOS_CAPA2 = ['Fundicion.svelte', 'Motor.svelte']
const ACCION_CAPA2 = /\b(encender|mejorarHorno|puedeComprarEsquirla|puedeComprarFuego|fundir|comprarPieza|apuntarEspejo)\b/

const CSS: string = readFileSync('src/ui/hielo.css', 'utf8')
const gemas = Object.entries(FUENTES).flatMap(([ruta, src]) => {
  const archivo = ruta.split('/').pop()!
  return botones(src).filter((b) => clases(b).includes('gema')).map((b) => ({ archivo, b, capa2: ARCHIVOS_CAPA2.includes(archivo) || ACCION_CAPA2.test(b) }))
})

describe('botones por capa', () => {
  it('encuentra las gemas de las dos capas', () => {
    expect(gemas.filter((g) => g.capa2).length).toBeGreaterThanOrEqual(8)
    expect(gemas.filter((g) => !g.capa2).length).toBeGreaterThanOrEqual(20)
  })

  it('los de la Capa 2 son de fuego', () => {
    for (const g of gemas.filter((g) => g.capa2)) expect(clases(g.b), `${g.archivo}: ${g.b}`).toContain('fuego')
  })

  it('los de la Capa 1 (y lo neutro) son de hielo', () => {
    for (const g of gemas.filter((g) => !g.capa2)) expect(clases(g.b), `${g.archivo}: ${g.b}`).not.toContain('fuego')
  })

  it('ninguna gema se tiñe a mano de naranja: para eso está la variante', () => {
    for (const g of gemas) expect(g.b, g.archivo).not.toMatch(/--c="#ff8a3d"/)
  })

  it('Reducir destellos apaga el brillo animado y las chispas', () => {
    expect(CSS).toMatch(/\.gema\.fuego::after\s*\{[^}]*animation: respira/)
    expect(CSS).toMatch(/:root\.calma \.gema::after[^{]*\{[^}]*animation: none/)
  })
})
