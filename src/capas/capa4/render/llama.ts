// El ensayo a la llama: el mechero y el color con que la tiñe la sal de cada metal.
import type { RGB } from './color'
import { COMUN, PANTALLA, programa, type Pintar } from './gl'

const FRAG = COMUN + `
uniform vec2 u_tam;
uniform float u_t;
uniform vec3 u_tinte;
out vec4 color;
void main() {
  vec2 p = gl_FragCoord.xy / u_tam; // y: 0 en la boca del mechero
  float y = p.y * 1.04, x = (p.x - 0.5) * u_tam.x / u_tam.y * 2.6;
  float viento = (fbm(vec2(x * 1.4, y * 2.2 - u_t * 1.5)) - 0.47) * 0.75 * y * (0.35 + y);
  x += viento + 0.05 * sin(u_t * 1.3) * y * y;
  float ancho = 0.31 * pow(max(sin(3.1416 * pow(clamp(y * 0.96 + 0.035, 0.0, 1.0), 0.56)), 0.0), 0.72) * (1.0 - 0.28 * y);
  float d = abs(x) / max(ancho, 1e-3);
  float lenguas = 0.6 + 0.7 * fbm(vec2(x * 7.0, y * 3.4 - u_t * 2.1));
  float cuerpo = smoothstep(1.08, 0.35, d) * smoothstep(1.0, 0.55, y + 0.25 * (1.0 - lenguas));
  float manto = exp(-pow((d - 0.8) * 3.2, 2.0)) * smoothstep(1.0, 0.35, y);
  // El cono de adentro, azul: el gas que todavía no se quemó.
  float cono = abs(x) / max(0.105 * (1.0 - y / 0.36), 1e-3);
  float adentro = step(y, 0.36) * exp(-pow((cono - 0.92) * 3.0, 2.0));
  float hueco = step(y, 0.36) * smoothstep(1.0, 0.5, cono);
  vec3 tinte = u_tinte * u_tinte;
  vec3 c = tinte * (cuerpo * lenguas * 1.15 + manto * 0.65) * (1.0 - 0.75 * hueco) + vec3(0.12, 0.42, 1.0) * adentro * 0.9;
  c += tinte * 0.16 * exp(-max(d - 0.6, 0.0) * 1.8) * smoothstep(1.05, 0.3, y) * smoothstep(0.0, 0.12, p.y) * smoothstep(0.0, 0.2, p.x) * smoothstep(1.0, 0.8, p.x);
  color = vec4(salida(c * smoothstep(0.0, 0.03, p.y)), 0.0);
}`

export function crearLlama(gl: WebGL2RenderingContext, tinte: () => RGB): Pintar {
  const { prog, u } = programa(gl, PANTALLA, FRAG)
  return (w, h, _dpr, t) => {
    gl.useProgram(prog)
    gl.uniform2f(u.u_tam, w, h); gl.uniform1f(u.u_t, t); gl.uniform3f(u.u_tinte, ...(tinte().map((v) => v / 255) as RGB))
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
