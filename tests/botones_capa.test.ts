// Botones y paneles por capa (hielo.css): lo de todo el juego con el estilo de la Arena (`gema base`, `placa base`), la Capa 2
// de hielo y la Capa 3 de fuego (`gema fuego`, `placa fuego`).
import { describe, expect, it } from 'vitest'
// @ts-expect-error: módulo de Node sin tipos (el proyecto no instala @types/node); el ?raw de un .css llega vacío en vitest
import { readFileSync } from 'node:fs'

const FUENTES = import.meta.glob(['../src/ui/*.svelte', '../src/capas/*/pantallas/*.svelte'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>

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
// Pantallas enteras de la Capa 3, y las acciones de la Capa 3 que viven en pantallas de la Capa 2 (se pagan con brasas).
const ARCHIVOS_CAPA3 = ['Fundicion.svelte', 'Motor.svelte', 'Beta.svelte']
// Avisos y paneles de todo el juego (no son de ninguna capa).
const ARCHIVOS_BASE = ['AvisoVersion.svelte', 'Instalar.svelte', 'PaseItch.svelte', 'PopComunidad.svelte', 'TraerPartida.svelte', 'Titulo.svelte']
const ACCION_CAPA3 = /\b(encender|mejorarHorno|puedeComprarEsquirla|puedeComprarFuego|fundir|comprarPieza|apuntarEspejo)\b/

const CSS: string = readFileSync('src/ui/hielo.css', 'utf8')
const gemas = Object.entries(FUENTES).flatMap(([ruta, src]) => {
  const archivo = ruta.split('/').pop()!
  return botones(src).filter((b) => clases(b).includes('gema')).map((b) => ({ archivo, b, base: ARCHIVOS_BASE.includes(archivo), capa3: ARCHIVOS_CAPA3.includes(archivo) || ACCION_CAPA3.test(b) }))
})

describe('botones por capa', () => {
  it('encuentra las gemas de las dos capas', () => {
    expect(gemas.filter((g) => g.capa3).length).toBeGreaterThanOrEqual(8)
    expect(gemas.filter((g) => !g.capa3).length).toBeGreaterThanOrEqual(20)
  })

  it('los de la Capa 3 son de fuego', () => {
    for (const g of gemas.filter((g) => g.capa3)) expect(clases(g.b), `${g.archivo}: ${g.b}`).toContain('fuego')
  })

  it('los de la Capa 2 son de hielo', () => {
    for (const g of gemas.filter((g) => !g.capa3 && !g.base)) expect(clases(g.b), `${g.archivo}: ${g.b}`).not.toContain('fuego')
  })

  it('los de todo el juego son de la Arena', () => {
    expect(gemas.filter((g) => g.base).length).toBeGreaterThanOrEqual(5)
    for (const g of gemas.filter((g) => g.base)) expect(clases(g.b), `${g.archivo}: ${g.b}`).toContain('base')
  })

  it('cada panel (placa) es del material de su capa', () => {
    for (const [ruta, src] of Object.entries(FUENTES)) {
      const archivo = ruta.split('/').pop()!
      const material = ARCHIVOS_BASE.includes(archivo) ? 'base' : ARCHIVOS_CAPA3.includes(archivo) ? 'fuego' : null
      if (!material) continue
      for (const [, c] of src.matchAll(/\bclass="((?:[^"]*\s)?placa(?:\s[^"]*)?)"/g)) expect(c.split(/\s+/), `${archivo}: ${c}`).toContain(material)
    }
  })

  it('ninguna gema se tiñe a mano de naranja: para eso está la variante', () => {
    for (const g of gemas) expect(g.b, g.archivo).not.toMatch(/--c="#ff8a3d"/)
  })

  it('Reducir destellos apaga el brillo animado y las chispas', () => {
    expect(CSS).toMatch(/\.gema\.fuego::after\s*\{[^}]*animation: respira/)
    expect(CSS).toMatch(/:root\.calma \.gema::after[^{]*\{[^}]*animation: none/)
  })
})
