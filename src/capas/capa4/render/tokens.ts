// Tokens de la Capa 4 (docs/capa4/arte.md). Dos tintas: la estrella y el papel. El papel se tiñe apenas con la luz de la
// estrella (LUZ): si tomara todo su color, la pantalla entera quedaría azul y la estrella dejaría de ser lo único que brilla.
import '@fontsource/lekton/latin-400.css'
import '@fontsource/lekton/latin-700.css'
import { css, cuerpoNegro, type RGB } from './color'

/** Lo que refleja el papel de un atlas viejo en cada canal. */
const PAPEL: RGB = [0.96, 0.93, 0.86]

export const FUENTE = "'Lekton', ui-monospace, monospace"
const LUZ = 0.22
export const papel = (T: number): RGB => cuerpoNegro(T).map((v, i) => (255 * (1 - LUZ) + v * LUZ) * PAPEL[i]) as RGB

/** Variables CSS para el contenedor de la capa: `style={tokens(T)}`. */
export function tokens(T: number): string {
  const p = papel(T)
  return Object.entries({
    '--c4-negro': '#000',
    '--c4-estrella': css(cuerpoNegro(T)), // solo la estrella y lo que ella ilumina de lleno: rayos y cifra principal
    '--c4-tinta': css(p, 0.92), // texto
    '--c4-media': css(p, 0.68), // texto secundario: 4,5:1 o más sobre negro
    '--c4-linea': css(p, 0.38), // ejes, marcos, botones
    '--c4-fina': css(p, 0.17), // retícula
    '--c4-fuente': FUENTE,
  }).map(([k, v]) => `${k}:${v}`).join(';')
}
