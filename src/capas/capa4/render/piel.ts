// La piel de la Capa 4 para las pantallas de las Capas 1 a 3 (docs/capa4/arte.md): las mismas pantallas y mecánicas, con las dos
// tintas del atlas. Los colores de esas pantallas son variables con nombre de familia y claridad (`--br-7`: brasa, 70 de L*);
// sin esta piel cada una vale su color de siempre, que está escrito al lado como respaldo.
import { colorDeOnda, css, cuerpoNegro, type RGB } from './color'
import { papel, tokens } from './tokens'

const lineal = (v: number) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
const srgb = (v: number) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
const luminancia = (c: number[]) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]

/** El mismo tono con claridad L* (0 a 100): más oscuro baja la luz; más claro, se va al blanco. */
export function aClaridad(c: RGB, L: number): RGB {
  const y = L > 8 ? ((L + 16) / 116) ** 3 : L / 903.3, l = c.map(lineal), yc = luminancia(l)
  return (y <= yc ? l.map((v) => (v * y) / yc) : l.map((v) => v + ((1 - v) * (y - yc)) / (1 - yc))).map((v) => Math.round(srgb(v))) as RGB
}

/**
 * Los cuatro colores de la Arena son un dato (qué se compra, qué reliquia es), así que siguen siendo cuatro. Acá cada uno es
 * una línea de emisión real, en nm: la del Sodio, la del Hidrógeno, la del Magnesio y la del Calcio.
 */
export const LINEA_DE_COLOR = [589, 656, 518, 423]
const VELO = 0.42 // cuánto papel llevan encima: una línea pura en una superficie grande es neón
const deLinea = (nm: number, p: RGB, k: number) => aClaridad(colorDeOnda(nm).map((v, i) => v * (1 - VELO) + p[i] * VELO) as RGB, k)

/** La temperatura en pasos de un 6 %: la piel cambia de a poco y no recalcula estilos en cada tick. */
export const pasoT = (T: number) => 10 ** (Math.round(Math.log10(Math.max(1, T)) * 40) / 40)

/** Variables para la raíz. Con `daltonismo` los cuatro colores quedan los del ajuste. */
export function piel(T: number, daltonismo: boolean): Record<string, string> {
  const e = cuerpoNegro(T), p = papel(T), v: Record<string, string> = {}
  for (const t of tokens(T).split(';')) { const i = t.indexOf(':'); v[t.slice(0, i)] = t.slice(i + 1) }
  for (let n = 1; n <= 10; n++) {
    v[`--br-${n}`] = css(aClaridad(e, Math.min(97, n * 10))) // la brasa: ahora la luz de la estrella
    v[`--ce-${n}`] = v[`--fr-${n}`] = css(aClaridad(p, Math.min(96, n * 10))) // la ceniza y el hielo: papel
  }
  Object.assign(v, {
    '--fondo': css(e, 0.018), '--noche': css(e, 0.014), '--hielo-hondo': css(e, 0.014), '--hielo-placa': css(e, 0.05), '--hielo-placa-2': css(e, 0.03),
    '--tinta': css(p, 0.95), '--tenue': css(p, 0.76), '--apagado': css(p, 0.58), '--borde': css(p, 0.2), '--vidrio': css(e, 0.05),
    '--hielo': css(aClaridad(e, Math.max(66, 116 * Math.cbrt(luminancia(e.map(lineal))) - 16))), '--escarcha': css(p), '--hielo-linea': css(p, 0.17),
  })
  v['--c4-placa-lisa'] = '#08090c'
  v['--c4-fondo-liso'] = '#050608'
  v['--acento'] = v['--hielo'] // lo que antes era ámbar sin ser el color Ámbar: la Energía, la capa activa, los avisos
  if (!daltonismo) ['--ambar', '--coral', '--jade', '--violeta'].forEach((k, i) => (v[k] = css(deLinea(LINEA_DE_COLOR[i], p, [74, 64, 78, 62][i]))))
  return v
}

/** La arena hecha de luz, por altura (0 a 3 granos): los mismos tonos que la estrella del Colapso, que es esta misma pila. */
export const arenaDeLuz = (T: number): number[] =>
  [[0.5, 24], [1.45, 95], [0.72, 46], [1, 74]].map(([k, L]) => aClaridad(cuerpoNegro(T * k), L).reduce((a, x) => a * 256 + x, 0))
