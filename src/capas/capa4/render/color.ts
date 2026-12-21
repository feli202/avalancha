// Colores físicos de la Capa 4 (docs/capa4/arte.md): cuerpo negro y longitud de onda, en sRGB. Puro, sin DOM.
export type RGB = [number, number, number]

/** Punto de Draper: por debajo, un cuerpo caliente todavía no emite luz visible. */
export const DRAPER = 798

const campana = (x: number, m: number, izq: number, der: number) => Math.exp(-0.5 * ((x - m) * (x < m ? izq : der)) ** 2)
/** Observador CIE 1931 de 2°, ajuste de Wyman, Sloan y Shirley (JCGT 2013). */
const cie = (nm: number): RGB => [
  1.056 * campana(nm, 599.8, 0.0264, 0.0323) + 0.362 * campana(nm, 442, 0.0624, 0.0374) - 0.065 * campana(nm, 501.1, 0.049, 0.0382),
  0.821 * campana(nm, 568.8, 0.0213, 0.0247) + 0.286 * campana(nm, 530.9, 0.0613, 0.0322),
  1.217 * campana(nm, 437, 0.0845, 0.0278) + 0.681 * campana(nm, 459, 0.0385, 0.0725),
]

/** XYZ → sRGB con el canal más alto en 255 (importa el color, no el brillo). Lo que la pantalla no puede mostrar se recorta. */
function aRgb([X, Y, Z]: RGB): RGB {
  const lin = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z].map((v) => Math.max(0, v))
  const max = Math.max(...lin)
  return lin.map((v) => { const c = v / max; return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)) }) as RGB
}

const C2 = 1.438777e7 // hc/k en nm·K
/** Ley de Planck integrada contra el ojo (380–780 nm), relativa a 560 nm. */
function xyzCuerpoNegro(T: number): RGB {
  const s: RGB = [0, 0, 0]
  for (let nm = 380; nm <= 780; nm += 5) {
    const b = (560 / nm) ** 5 * (Math.expm1(C2 / (560 * T)) / Math.expm1(C2 / (nm * T)))
    cie(nm).forEach((v, i) => (s[i] += v * b))
  }
  return s
}
/** Cromaticidad CIE (x, y) de un cuerpo negro: la usa el test contra las tablas. */
export const cromaticidad = (T: number): [number, number] => { const [X, Y, Z] = xyzCuerpoNegro(T); return [X / (X + Y + Z), Y / (X + Y + Z)] }
/** El color de un cuerpo negro a T kelvin. Debajo de Draper, el de Draper (apagarlo es asunto del brillo). */
export const cuerpoNegro = (T: number): RGB => aRgb(xyzCuerpoNegro(Math.max(DRAPER, T)))

/**
 * El color de una línea de emisión de `nm`. Fuera de 420–650 nm el tono ya no cambia para el ojo (y ahí el ajuste de arriba
 * se desvía: daba naranja a 700). En las puntas de lo visible se apaga, como para el ojo (nunca del todo: tiene que verse). */
export function colorDeOnda(nm: number): RGB {
  const luz = Math.min(1, 0.35 + 0.65 * Math.max(0, Math.min((nm - 380) / 45, (780 - nm) / 90)))
  return aRgb(cie(Math.min(650, Math.max(420, nm)))).map((v) => Math.round(v * luz)) as RGB
}

/** Color a brillo k (0 a 1) y opacidad a, para CSS y canvas. */
export const css = ([r, g, b]: RGB, k = 1, a = 1) => `rgb(${Math.round(r * k)} ${Math.round(g * k)} ${Math.round(b * k)} / ${a})`
