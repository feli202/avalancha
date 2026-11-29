// La barra de Compresión no muestra tiempo estimado: solo meta y progreso.
import { render } from 'svelte/server'
import { describe, expect, it, vi } from 'vitest'

// sonido.ts escucha eventos al importarse; el render es del servidor, sin DOM.
vi.stubGlobal('addEventListener', () => {})
vi.stubGlobal('document', { addEventListener: () => {} })
vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: () => {} }))
vi.stubGlobal('sessionStorage', { getItem: () => null, removeItem: () => {} })
vi.stubGlobal('location', { hash: '', search: '', href: 'http://localhost/', hostname: 'localhost' })
vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => {} })
const { default: App } = await import('../src/ui/App.svelte')
const { juego } = await import('../src/ui/juego.svelte')

describe('pantalla de la Arena', () => {
  it('la barra de Compresión muestra meta y progreso, sin timer', () => {
    juego.vistos = { tienda: true, compresion: true }
    const { body } = render(App)
    const meta = body.match(/<span class="meta num[^"]*">([\s\S]*?)<\/span>/)?.[1]
    const texto = meta?.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
    expect(texto).toMatch(/^Compresión 1 · .+ · 0 %$/)
    expect(body).not.toMatch(/≈ \d|calculando…|¡ya casi!/)
  })
})
