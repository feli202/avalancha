// Lo que queda de la Supernova: los granos de los elementos despedidos, cada uno del color de una línea real de su espectro, y el agujero
// negro. El agujero no se dibuja: se ve por los granos que caen girando (cuerpo negro, más caliente cuanto más adentro) y por cómo su
// gravedad dobla la luz de los que pasan por detrás. Todo sale del tiempo desde la explosión: no hay nada que simular cuadro a cuadro.
import { ELEMENTOS } from '../../../core'
import { colorDeOnda, cuerpoNegro, type RGB } from './color'
import { LINEAS } from './espectro'
import { COMUN, programa } from './gl'

const DESPEDIDOS = 7000, DISCO = 9000
/** Radios del disco, en radios del agujero (la sombra que se ve). */
const ADENTRO = 1.35, AFUERA = 5.2

const VERT = `#version 300 es
layout(location = 0) in vec4 a_p;    // despedidos: velocidad y azar; disco: radio, fase, altura y azar
layout(location = 1) in vec4 a_c;    // color y clase (0 despedido, 1 disco)
uniform vec2 u_tam, u_centro;
uniform float u_R, u_lejos, u_s, u_dpr, u_inclina, u_disco;
out vec3 v_c;
void main() {
  vec3 p; float luz, lado;
  if (a_c.w < 0.5) {
    p = a_p.xyz * u_lejos * (1.0 - exp(-u_s * 0.55)) * (1.0 + 0.03 * u_s); // salen de golpe y la nube los frena
    luz = 1.9 * exp(-u_s * 0.42) * (0.55 + 0.45 * sin(u_s * (2.0 + 5.0 * a_p.w) + a_p.w * 40.0));
    lado = 1.2 + 3.0 * a_p.w * a_p.w;
  } else {
    float r = a_p.x, g = a_p.y + u_s * 2.6 * pow(r, -1.5); // Kepler: adentro giran más rápido
    vec3 q = vec3(r * cos(g), r * sin(g), a_p.z);
    p = vec3(q.x, q.y * cos(u_inclina) - q.z * sin(u_inclina), q.y * sin(u_inclina) + q.z * cos(u_inclina)) * u_R;
    float hacia = -cos(g) * sin(u_inclina) * 0.42 / sqrt(r / ${ADENTRO});   // el lado que viene hacia acá brilla más
    luz = u_disco * 0.5 * pow(1.0 + hacia, 3.0) * smoothstep(${AFUERA.toFixed(1)}, ${(AFUERA * 0.55).toFixed(2)}, r) * smoothstep(1.2, 1.7, r + 0.2);
    lado = 1.0 + 1.1 * a_p.w;
  }
  // Lente: la luz de lo que está detrás da la vuelta por el borde; lo que cae justo detrás se ve como un anillo.
  float b = length(p.xy), atras = max(0.0, -p.z);
  float e2 = 2.4 * u_R * atras / (1.0 + atras / (6.0 * u_R));
  float raiz = sqrt(b * b + 4.0 * e2), d = 0.5 * (b + raiz);
  if (a_c.w > 0.5 && a_p.w < 0.25 && p.z < 0.0) { d = 0.5 * (b - raiz); luz *= 0.6; } // la segunda imagen: la luz que dio la vuelta por el otro lado
  if (p.z < 0.0 && abs(d) < u_R || p.z >= 0.0 && dot(p, p) < u_R * u_R) luz = 0.0; // se lo tragó
  vec2 px = u_centro + (b > 0.001 ? p.xy / b : vec2(1, 0)) * d;
  v_c = a_c.rgb * luz;
  gl_Position = vec4(px / u_tam * 2.0 - 1.0, 0.0, luz > 0.002 ? 1.0 : 0.0);
  if (luz <= 0.002) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  gl_PointSize = max(1.0, lado * u_dpr);
}`
const FRAG = COMUN + `
in vec3 v_c;
out vec4 color;
void main() { color = vec4(srgb(v_c), 0.0); }`

/** Sin azar: una secuencia que reparte parejo entre 0 y 1. */
const u = (n: number, paso: number) => (0.5 + n * paso) % 1
const lineal = (c: RGB) => c.map((v) => (v / 255) ** 2.2)

function granos() {
  const n = DESPEDIDOS + DISCO, d = new Float32Array(n * 8)
  const lineas = ELEMENTOS.map((z) => {
    let suma = 0
    const ls = LINEAS[z].map(([nm, rel]) => ({ c: lineal(colorDeOnda(nm)), hasta: (suma += rel ** 0.35) }))
    return ls.map((l) => ({ ...l, hasta: l.hasta / suma }))
  })
  for (let i = 0; i < DESPEDIDOS; i++) {
    const z = i % ELEMENTOS.length, a = u(i, 0.7548776662), b = u(i, 0.5698402910), c = u(i, 0.8191725134), e = u(i, 0.6180339887)
    // Cada elemento sale en su dirección, como un filamento; el ancho lo da el azar de cada grano.
    const cz = 1 - (2 * z + 1) / ELEMENTOS.length, gz = z * 2.39996, k = Math.sqrt(1 - cz * cz)
    const v = 0.3 + 0.95 * Math.sqrt(a), an = 0.42 * (1.25 - 0.6 * a)
    d.set([v * k * Math.cos(gz) + an * (b - 0.5), v * k * Math.sin(gz) + an * (c - 0.5), v * cz + an * (e - 0.5), e,
      ...lineas[z].find((l) => l.hasta >= b)!.c, 0], i * 8)
  }
  for (let i = 0; i < DISCO; i++) {
    const r = ADENTRO + (AFUERA - ADENTRO) * u(i, 0.7548776662) ** 1.6
    d.set([r, 2 * Math.PI * u(i, 0.5698402910), 0.05 * r * (u(i, 0.8191725134) - 0.5), u(i, 0.6180339887), ...lineal(cuerpoNegro(9000 * (r / ADENTRO) ** -0.75)), 1], (DESPEDIDOS + i) * 8)
  }
  return d
}

export interface Restos {
  /** Centro y radio de la sombra del agujero, en píxeles CSS; `lejos`: hasta dónde llegan los despedidos. */
  x: number; y: number; R: number; lejos: number
  /** Segundos desde la explosión. */
  s: number
  /** Cuánto se ve ya el disco (0 a 1). */
  disco: number
}
export function crearRestos(gl: WebGL2RenderingContext) {
  const { prog, u: un } = programa(gl, VERT, FRAG), vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, granos(), gl.STATIC_DRAW)
  for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, 16 * i) }
  gl.bindVertexArray(null)
  return (q: Restos, w: number, h: number, dpr: number) => {
    gl.useProgram(prog); gl.bindVertexArray(vao)
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE)
    gl.uniform2f(un.u_tam, w, h); gl.uniform2f(un.u_centro, q.x * dpr, h - q.y * dpr)
    gl.uniform1f(un.u_R, q.R * dpr); gl.uniform1f(un.u_lejos, q.lejos * dpr); gl.uniform1f(un.u_s, q.s); gl.uniform1f(un.u_dpr, dpr)
    gl.uniform1f(un.u_inclina, -1.36); gl.uniform1f(un.u_disco, q.disco)
    gl.drawArrays(gl.POINTS, 0, DESPEDIDOS + DISCO)
    gl.bindVertexArray(null)
  }
}
