// La Ayuda dibujada (ComoFunciona.svelte): cada ficha de la Arena sale con su título y sus fórmulas con rótulos distintos.
// Con dos filas de igual rótulo Svelte cortaba el dibujo y Colores no abría (Reddit, 2026-12-30).
import { render } from 'svelte/server'
import { expect, it, vi } from 'vitest'
import { estadoInicial } from '../src/core'
import { txt } from '../src/strings'
vi.mock('../src/ui/ajustes.svelte', () => ({ ajustes: { notacion: 'cientifica' }, avisoActivo: () => true, uiMs: () => 100, quieto: () => false }))
const { juego } = await import('../src/ui/juego.svelte')
const { MECANICAS } = await import('../src/ui/ayudaCapas')
const ayuda = await import('../src/ui/ComoFunciona.svelte')
const ComoFunciona = ayuda.default
const { recuerdo } = ayuda as unknown as { recuerdo: { elegida: Record<string, string> } } // tsc no ve lo que exporta un .svelte

it.each(MECANICAS.filter((m) => m.capa === 'pila').map((m) => m.id))('la ficha %s se dibuja, sin rótulos repetidos', (id) => {
  juego.s = { ...estadoInicial(), granos: 1e4, compresiones: 6, coloresDesbloqueados: 4, colores: [9, 7, 5, 3], cascada: 2 }
  juego.vistos = Object.fromEntries(['tienda', 'color0', 'color1', 'color2', 'color3', 'anillos', 'compresion', 'cascada', 'mutaciones', 'auto', 'auto_caudal'].map((k) => [k, true]))
  juego.panel = 'ayuda'
  recuerdo.elegida.pila = id
  const { body } = render(ComoFunciona)
  const rotulos = [...body.matchAll(/<dt[^>]*>(.*?)<\/dt>/g)].map((m) => m[1])
  expect(body).toMatch(new RegExp(`id="ayuda-t".*?${txt.ayuda.m[id].titulo}`, 's'))
  expect(new Set(rotulos).size, rotulos.join(' | ')).toBe(rotulos.length)
  if (id === 'colores') for (const c of txt.colores) expect(rotulos.filter((r) => r.startsWith(c)).length, c).toBe(2)
})
