// Tokens de la Capa 4 (docs/capa4/arte.md). Dos tintas: la estrella y el papel. El papel se tiñe apenas con la luz de la
// estrella (LUZ): si tomara todo su color, la pantalla entera quedaría azul y la estrella dejaría de ser lo único que brilla.
import '@fontsource/lekton/latin-400.css'
import '@fontsource/lekton/latin-700.css'
import { css, cuerpoNegro, type RGB } from './color'

/** Lo que refleja un papel apenas cálido en cada canal. */
const PAPEL: RGB = [0.97, 0.95, 0.91]
const LUZ = 0.22
export const papel = (T: number): RGB => cuerpoNegro(T).map((v, i) => (255 * (1 - LUZ) + v * LUZ) * PAPEL[i]) as RGB

/** Variables CSS para el contenedor de la capa: `style={tokens(T)}`. */
export function tokens(T: number): string {
  const p = papel(T), e = cuerpoNegro(T)
  return Object.entries({
    '--c4-estrella': css(e), // la estrella y lo que ella ilumina de lleno: rayos, cifra principal, cantos, lo activo
    '--c4-fondo': `radial-gradient(75% 70% at 54% 56%, ${css(e, 0.075)}, ${css(e, 0.032)} 55%, ${css(e, 0.014)})`, // el negro tiene aire: la luz que se dispersa
    '--c4-tinta': css(p, 0.95), // texto
    '--c4-media': css(p, 0.66), // texto secundario: 4,5:1 o más sobre el fondo
    '--c4-linea': css(p, 0.38), // ejes y marcos
    '--c4-fina': css(p, 0.17), // retícula
    '--c4-escala': "'Lekton', ui-monospace, monospace",
  }).map(([k, v]) => `${k}:${v}`).join(';')
}
