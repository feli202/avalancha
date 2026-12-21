// El estrato elegido (render/seleccion.ts y Embudo.rociar): el salto y la lluvia se disparan una vez por selección.
import { expect, test } from 'vitest'
import { Embudo, banda } from '../src/capas/capa2/render/embudo'
import { SALTO_MS, Seleccion } from '../src/capas/capa2/render/seleccion'

test('el salto se dispara una vez por selección, y no al entrar a la pantalla', () => {
  const s = new Seleccion()
  expect(s.elegir(0, 0)).toBe(false) // el foco inicial
  expect(s.saltando(10)).toBe(false)
  let disparos = 0
  // poner() llega muchas veces por segundo con el mismo foco: solo cuenta el cambio
  for (let t = 100; t < 2000; t += 50) if (s.elegir(t < 1000 ? 3 : 5, t)) disparos++
  expect(disparos).toBe(2)
  expect(s.elegir(5, 3000)).toBe(false) // volver a tocar el mismo
  expect(s.elegir(3, 4000)).toBe(true)
})

test('el salto mueve los granos un rato corto y después quedan quietos', () => {
  const s = new Seleccion()
  s.elegir(0, 0); s.elegir(2, 1000)
  const { a, b } = banda(2)
  const subidas = (t: number) => Array.from({ length: b - a + 1 }, (_, i) => s.salto(a + i, a, b, t))
  const max = Math.max(...Array.from({ length: 20 }, (_, n) => Math.max(...subidas(1000 + (n * SALTO_MS) / 20))))
  expect(max).toBeGreaterThanOrEqual(2) // notorio
  expect(max).toBeLessThanOrEqual(3) // la bandeja tiene 6 filas
  expect(subidas(1000 + SALTO_MS).every((v) => v === 0)).toBe(true)
  expect(s.saltando(1000 + SALTO_MS)).toBe(false)
})

test('la lluvia cae sobre la bandeja elegida', () => {
  const e = new Embudo(() => 0.37)
  e.abrir(4)
  e.objetivo = [1, 1, 1, 1, 0, 0, 0, 0]
  for (let n = 0; n < 6; n++) { e.rociar(2, 5, () => 1); e.paso() }
  for (let p = 0; p < 40; p++) e.paso()
  expect(e.cuentas[2]).toBeGreaterThan(0)
  expect(e.cuentas[0] + e.cuentas[1] + e.cuentas[3]).toBe(0)
})
