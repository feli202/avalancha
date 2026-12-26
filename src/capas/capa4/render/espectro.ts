// El espectro de emisión de un elemento, como lo registra un espectroscopio: líneas en su longitud de onda real, con el ancho y el
// velo de una placa, y las estrías que deja el polvo en la rendija.
import datos from '../espectros.json'
import { colorDeOnda, type RGB } from './color'
import { COMUN, PANTALLA, programa } from './gl'

export type Linea = [nm: number, rel: number]
export const VISIBLE = [380, 780] as const
export const LINEAS = Object.fromEntries(datos.elementos.map((e) => [e.s, e.lineas as Linea[]]))
/** De longitud de onda a posición en un ancho w. */
export const xDeOnda = (nm: number, w: number) => ((nm - VISIBLE[0]) / (VISIBLE[1] - VISIBLE[0])) * w

const MAX = Math.max(...Object.values(LINEAS).map((l) => l.length))
const FRAG = COMUN + `
uniform vec2 u_tam;
uniform float u_dpr;
uniform vec2 u_linea[${MAX}]; // posición de 0 a 1, brillo
uniform int u_n;
uniform vec4 u_gris;          // placa sin revelar: su color, y en alfa 1
uniform sampler2D u_arco;     // el color de cada longitud de onda
out vec4 color;
void main() {
  vec2 p = gl_FragCoord.xy / u_tam;
  float dpr = u_dpr, k = 0.0, velo = 0.0;
  float grande = smoothstep(70.0, 260.0, u_tam.y / dpr); // la placa grande tiene aire para el velo; en una celda taparía el dibujo
  for (int i = 0; i < u_n; i++) {
    float x = abs(gl_FragCoord.x - u_linea[i].x * u_tam.x) / dpr, I = u_linea[i].y;
    float a = mix(0.42, 0.55, grande) + 0.75 * I * mix(0.25, 1.0, grande);
    k += I * exp(-pow(x / a, 2.0) * 0.8);
    velo += I * I * (mix(0.05, 0.13, grande) * exp(-x / 3.5) + grande * 0.035 * exp(-x / 22.0));
  }
  vec3 arco = mix(texture(u_arco, vec2(p.x, 0.5)).rgb, u_gris.rgb, u_gris.a);
  arco *= arco;
  float estria = 0.86 + 0.28 * ruido(vec2(3.0, gl_FragCoord.y / dpr * 0.7)) * ruido(vec2(9.0, gl_FragCoord.y / dpr * 0.13));
  float grano = 0.9 + 0.2 * hash(floor(gl_FragCoord.xy / max(1.0, floor(dpr))));
  float borde = smoothstep(0.0, 1.5 * dpr, gl_FragCoord.y) * smoothstep(0.0, 1.5 * dpr, u_tam.y - gl_FragCoord.y);
  float curva = 1.0 - 0.35 * grande * pow(abs(p.y - 0.5) * 2.0, 4.0);
  vec3 c = arco * (k * 1.25 * estria * curva + velo * grano);
  c += arco * 0.006 * grano * (1.0 - u_gris.a); // el fondo continuo, casi nada: ubica el ojo en el arco iris
  color = vec4(salida(c * borde), 1.0);
}`

/** Un solo contexto para las 27 placas: cada una se dibuja una vez y se copia a su canvas (los navegadores cortan en ~16 contextos). */
function crear() {
  const gl = new OffscreenCanvas(1, 1).getContext('webgl2')
  if (!gl) return
  const { prog, u } = programa(gl, PANTALLA, FRAG)
  const n = VISIBLE[1] - VISIBLE[0]
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, n, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(Array.from({ length: n }, (_, i) => [...colorDeOnda(VISIBLE[0] + i + 0.5), 255]).flat()))
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR)
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
  gl.useProgram(prog)
  return { gl, u }
}
let placa: ReturnType<typeof crear>

/**
 * Dibuja `lineas` en un canvas de w×h. `gris`: placa sin revelar (elemento que todavía no se tiene), en ese color y sin tono propio.
 * El brillo va comprimido (rel^0,35): entre la línea más fuerte y la más débil de NIST hay factores de mil.
 */
/** Las placas de un logro sin conseguir. */
export const GRIS_LOGRO: RGB = [90, 90, 88]
export function dibujarEspectro(ctx: CanvasRenderingContext2D, lineas: Linea[], w: number, h: number, dpr = 1, gris?: RGB) {
  if (!placa || placa.gl.isContextLost()) placa = crear()
  if (!placa) return
  const { gl, u } = placa, c = gl.canvas
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h }
  gl.viewport(0, 0, w, h)
  gl.uniform2f(u.u_tam, w, h); gl.uniform1f(u.u_dpr, dpr); gl.uniform1i(u.u_n, lineas.length)
  gl.uniform2fv(u.u_linea, lineas.flatMap(([nm, rel]) => [xDeOnda(nm, 1), rel ** 0.35]))
  gl.uniform4f(u.u_gris, ...((gris ?? [0, 0, 0]).map((v) => v / 255) as RGB), gris ? 1 : 0)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  ctx.clearRect(0, 0, w, h)
  ctx.drawImage(c, 0, 0)
}
