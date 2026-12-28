// Lo mínimo de WebGL2 para las escenas de la Capa 4: programa, triángulo de pantalla, bucle a 30 cuadros y liberar al salir.
import type { Attachment } from 'svelte/attachments'

export const PANTALLA = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }`

/** Ruido de valor y utilidades de color, comunes a todos los shaders de la capa. Los colores se calculan en luz lineal. */
export const COMUN = `#version 300 es
precision highp float;
float hash(vec2 p) { vec3 q = fract(p.xyx * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ruido(vec2 x) {
  vec2 i = floor(x), f = fract(x);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 x) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * ruido(x); x = mat2(1.6, 1.2, -1.2, 1.6) * x + 7.3; a *= 0.5; } return s; }
vec3 hombro(vec3 x) { float m = max(max(x.r, x.g), x.b); return m > 0.75 ? mix(x * (0.75 + 0.25 * (1.0 - exp(-(m - 0.75) / 0.25))) / m, vec3(1), 0.55 * (1.0 - exp(-max(0.0, m - 1.0) * 0.9))) : x; }
vec3 srgb(vec3 c) { return mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-6)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
// Luz lineal a pantalla, con un grano de menos de un nivel: sin esto los halos hacen escalones en una pantalla 4K.
vec3 salida(vec3 c) { return max(vec3(0), srgb(hombro(c)) + (hash(gl_FragCoord.xy) - 0.5) / 255.0); }
`

/** Compila sin preguntar cómo salió: el navegador lo hace aparte, sin frenar la página. Preguntar (programa) sí espera. */
function compilar(gl: WebGL2RenderingContext, vert: string, frag: string) {
  const prog = gl.createProgram()
  const shaders = ([[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]] as const).map(([tipo, src]) => {
    const sh = gl.createShader(tipo)!
    gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh)
    return sh
  })
  gl.linkProgram(prog)
  return { prog, shaders }
}
/** Deja compilados de antes los shaders de una escena que viene (la primera vez en cada equipo tardan 1 o 2 s): después salen del caché. */
export function calentar(pares: [string, string][]) {
  const gl = document.createElement('canvas').getContext('webgl2'), listo = gl?.getExtension('KHR_parallel_shader_compile')
  if (!gl || !listo) return () => {}
  const progs = pares.map(([v, f]) => compilar(gl, v, f).prog)
  // Al caché entra recién cuando se pregunta por el resultado: se pregunta con todo terminado, que ya no espera.
  const reloj = setInterval(() => {
    if (!progs.every((p) => gl.getProgramParameter(p, listo.COMPLETION_STATUS_KHR))) return
    clearInterval(reloj)
    for (const p of progs) { gl.getProgramParameter(p, gl.LINK_STATUS); gl.useProgram(p); gl.drawArrays(gl.TRIANGLES, 0, 3) }
  }, 100)
  return () => { clearInterval(reloj); gl.getExtension('WEBGL_lose_context')?.loseContext() }
}

export type Uniformes = Record<string, WebGLUniformLocation>
export function programa(gl: WebGL2RenderingContext, vert: string, frag: string) {
  const { prog, shaders } = compilar(gl, vert, frag)
  for (const sh of shaders) if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(sh) ?? 'shader')
  const u: Uniformes = {}
  for (let i = 0, n = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS) ?? 0; i < n; i++) {
    const nombre = gl.getActiveUniform(prog, i)!.name
    u[nombre.replace('[0]', '')] = gl.getUniformLocation(prog, nombre)!
  }
  return { prog, u }
}

/** `t` en segundos; con "Reducir movimiento" queda fijo en un momento lindo. */
export type Pintar = (w: number, h: number, dpr: number, t: number) => void
/** Con una pantalla opaca encima (Logros, Ajustes…; Pila.svelte pone la clase) no se ve nada de lo de abajo. */
const tapado = () => document.documentElement.classList.contains('tapado')
const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Una escena viva sobre un canvas, a los píxeles reales de la pantalla (4K incluido). A lo sumo 30 cuadros por segundo, nada si la
 * pestaña está oculta o hay un panel encima, y el contexto se suelta al salir. Con `quieta` (Reducir movimiento), un cuadro fijo: se mira 4 veces por segundo y se rehace solo si
 * cambió el tamaño o `clave` (sin `clave`, siempre). Lo que `pintar` lee puede cambiar cuando quiera: se lee en cada cuadro. `paso`: los ms entre cuadros.
 * `dprMax`: tope de píxeles reales por píxel CSS, para lo que es blando.
 */
export const escena = (armar: (gl: WebGL2RenderingContext) => Pintar, quieta = reducido, clave?: () => string, paso = 31, dprMax = Infinity): Attachment<HTMLCanvasElement> => (el) => {
  const gl = el.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false })
  if (!gl) { console.warn('WebGL2 no disponible: la escena de la Capa 4 no se dibuja'); return }
  let pintar = armar(gl), id = 0, reloj = 0, antes = -1e9, hecho = ''
  // Quieta o tapada, con un temporizador: pedir cuadros que no se dibujan gasta batería igual.
  const pedir = () => { if (quieta() || tapado()) reloj = window.setTimeout(() => (id = requestAnimationFrame(cuadro)), 240); else id = requestAnimationFrame(cuadro) }
  const cuadro = (ms: number) => {
    pedir()
    if (tapado() || (!quieta() && ms - antes < paso) || gl.isContextLost()) return
    antes = ms
    const dpr = Math.min(dprMax, devicePixelRatio), w = Math.round(el.clientWidth * dpr), h = Math.round(el.clientHeight * dpr)
    if (!w || !h) return
    const ahora = quieta() && clave ? `${clave()} ${w} ${h}` : ''
    if (ahora && ahora === hecho) return
    hecho = ahora
    if (el.width !== w || el.height !== h) { el.width = w; el.height = h }
    gl.viewport(0, 0, w, h)
    pintar(w, h, dpr, quieta() ? 12 : ms / 1000)
  }
  const perdido = (e: Event) => e.preventDefault(), vuelto = () => { pintar = armar(gl); hecho = '' }
  el.addEventListener('webglcontextlost', perdido)
  el.addEventListener('webglcontextrestored', vuelto)
  id = requestAnimationFrame(cuadro)
  return () => {
    cancelAnimationFrame(id); clearTimeout(reloj)
    el.removeEventListener('webglcontextlost', perdido)
    el.removeEventListener('webglcontextrestored', vuelto)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}
