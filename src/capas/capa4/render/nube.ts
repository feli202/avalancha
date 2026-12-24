// La Nebulosa: polvo alrededor de la estrella. El polvo no tiene luz: cada punto muestra la de la estrella que le llega, así que se
// apaga con la distancia y atrás de una zona densa queda sombra. La luz que atraviesa más polvo sale más roja (la extinción
// interestelar, medida: el azul se dispersa más que el rojo). Sin otra fuente ni otro color.
import { COMUN, PANTALLA, programa } from './gl'
import { luz } from './estrella'

const PASOS = 9
const FRAG = COMUN + `
uniform vec2 u_tam;
uniform float u_t, u_alcance, u_densidad, u_brillo, u_golpe;
uniform vec3 u_luz;
out vec4 color;
// Cuánto polvo hay en p (en medios lados desde la estrella): hilos finos sobre masas grandes, que giran más rápido cerca del centro.
float polvo(vec2 p) {
  float r = length(p), giro = u_t * 0.012 / (0.25 + r);
  p = mat2(cos(giro), sin(giro), -sin(giro), cos(giro)) * p;
  vec2 q = p * 2.6 + 3.0;
  vec2 w = vec2(fbm(q), fbm(q + 19.7)) - 0.47;
  float masa = fbm(q * 0.9 + w * 2.6), hilo = 1.0 - abs(2.0 * fbm(q * 2.3 + w * 4.0 + 7.0) - 0.94);
  float orilla = smoothstep(u_alcance, u_alcance * 0.35, r + (masa - 0.5) * 0.5);
  float hueco = smoothstep(0.1, 0.24, r); // la luz de la estrella limpia lo que tiene cerca
  float x = masa * 1.25 - 0.36 + 0.55 * pow(max(hilo, 0.0), 6.0);
  return 0.5 * (x + sqrt(x * x + 0.02)) * orilla * hueco; // cero suave: sin huecos de borde duro
}
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_tam) / (0.5 * min(u_tam.x, u_tam.y));
  float r = length(p);
  if (r > u_alcance * 1.3 + 0.1) { color = vec4(0); return; }
  float d = polvo(p), tau = 0.0;
  for (int i = 0; i < ${PASOS}; i++) tau += polvo(p * (float(i) + 0.5) / ${PASOS}.0);
  tau *= r / ${PASOS}.0 * u_densidad * 9.0;
  float onda = u_golpe > 0.0 ? exp(-pow((r - (1.0 - u_golpe) * 1.3) * 7.0, 2.0)) * u_golpe : 0.0;
  vec3 c = u_luz * exp(-tau * vec3(0.72, 1.0, 1.32)) * d * u_densidad * (u_brillo + 2.0 * onda) * 0.17 / (r * r + 0.05);
  // Borde del canvas: se apaga antes, no se corta.
  vec2 e = abs(gl_FragCoord.xy / u_tam * 2.0 - 1.0);
  color = vec4(salida(c * (1.0 - smoothstep(0.8, 1.0, max(e.x, e.y)))), 0.0);
}`

export interface Nube {
  T: number
  /** Hasta dónde llega, en medios lados (0 a 1), y cuánto polvo tiene (1 = normal). */
  alcance: number; densidad: number; brillo: number
  /** 1 → 0: la onda que sale al romperse la Escarcha. */
  golpe: number
}
export function crearNube(gl: WebGL2RenderingContext) {
  const { prog, u } = programa(gl, PANTALLA, FRAG)
  return (n: Nube, w: number, h: number, t: number) => {
    gl.useProgram(prog)
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(u.u_tam, w, h); gl.uniform1f(u.u_t, t); gl.uniform3fv(u.u_luz, luz(n.T))
    gl.uniform1f(u.u_alcance, n.alcance); gl.uniform1f(u.u_densidad, n.densidad); gl.uniform1f(u.u_brillo, n.brillo); gl.uniform1f(u.u_golpe, n.golpe)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
