// El pozo de Gravedad: una tela de verdad (malla polar en 3D) que se hunde bajo la estrella y solo se ve por la luz que ella le da.
// Las curvas son equipotenciales: donde se juntan, la tela cae a pique. Por la tela corren los rayos que alimentan a cada sistema.
import { ONDA_S, luz } from './estrella'
import { COMUN, programa } from './gl'

const ANILLOS = 150, GAJOS = 360, LEJOS = 15
const MAX = 6 // rayos

export interface Rayo { g: number; hasta: number }
export interface Vista {
  /** Centro y radio de la estrella en píxeles CSS. */
  x: number; y: number; R: number
  /** Hondura y ancho del pozo, en radios de la estrella: z = −D/√(1 + (ρ/A)²). */
  D: number; A: number
  /** Cuánto mira de arriba la cámara (radianes sobre la tela) y a qué distancia está. */
  alto: number; dist: number
}
const APOYO = 0.6 // la estrella se hunde en el fondo del pozo: su centro queda a 0,6 radios de él
export const hondura = (v: Vista, r: number) => -v.D / Math.sqrt(1 + (r / v.A) ** 2)
/** De la tela (radio ρ, ángulo g; 90° = hacia el que mira) a píxeles CSS. Es la misma cuenta que hace el shader. */
export function enPantalla(v: Vista, r: number, g: number): [number, number] {
  const x = r * Math.cos(g), y = -r * Math.sin(g), z = hondura(v, r) + v.D - APOYO
  const k = (v.R * v.dist) / (v.dist + y * Math.cos(v.alto) - z * Math.sin(v.alto))
  return [v.x + x * k, v.y - (y * Math.sin(v.alto) + z * Math.cos(v.alto)) * k]
}

const VERT = `#version 300 es
layout(location = 0) in vec2 a_polar; // 0 a 1 en radio, 0 a 1 en ángulo
uniform vec2 u_tam, u_centro, u_pozo; // u_pozo: hondura, ancho
uniform float u_R, u_alto, u_dist;
out vec3 v_p;
void main() {
  float r = ${LEJOS}.0 * a_polar.x * a_polar.x, g = a_polar.y * 6.2831853;
  vec3 p = vec3(r * cos(g), r * sin(g), 0.0);
  p.z = -u_pozo.x / sqrt(1.0 + pow(r / u_pozo.y, 2.0)) + u_pozo.x - ${APOYO};
  v_p = p;
  float lejos = u_dist + p.y * cos(u_alto) - p.z * sin(u_alto);
  vec2 px = u_centro * lejos + vec2(p.x, p.y * sin(u_alto) + p.z * cos(u_alto)) * u_R * u_dist;
  gl_Position = vec4(px / u_tam * 2.0 - lejos, (lejos / (u_dist * 3.0) * 2.0 - 1.0) * lejos, lejos);
}`

const FRAG = COMUN + `
in vec3 v_p;
uniform vec2 u_pozo;
uniform float u_t, u_dpr, u_dist, u_alto, u_fuerza;
uniform vec3 u_luz, u_papel;
uniform vec2 u_rayo[${MAX}]; // ángulo y largo
uniform int u_rayos;
out vec4 color;
// Una línea de ancho fijo en píxeles, suavizada; se apaga sola donde habría más de una por par de píxeles.
float linea(float x, float fw, float ancho) {
  float d = abs(fract(x - 0.5) - 0.5) / fw;
  return (1.0 - smoothstep(ancho * 0.5 - 0.5, ancho * 0.5 + 0.7, d)) * clamp(0.28 / fw - 0.35, 0.0, 1.0);
}
void main() {
  float r = length(v_p.xy), ang = atan(v_p.y, v_p.x);
  float z0 = u_pozo.x - ${APOYO}, V = (z0 - v_p.z) / u_pozo.x; // potencial: 1 en el fondo, 0 lejos
  float px = max(length(vec2(dFdx(v_p.x), dFdx(v_p.y))), length(vec2(dFdy(v_p.x), dFdy(v_p.y)))); // celda de un píxel sobre la tela
  // La luz: sale de la estrella (en el origen) y cae con la distancia y con lo rasante que pega.
  float pend = u_pozo.x * r / (u_pozo.y * u_pozo.y) * pow(1.0 + pow(r / u_pozo.y, 2.0), -1.5);
  vec3 N = normalize(vec3(-pend * v_p.xy / max(r, 1e-3), 1.0));
  vec3 l = -v_p; float dl = length(l);
  float cae = 1.0 / (0.6 + dl * dl * 0.42);
  float pega = 0.22 + 0.78 * max(dot(N, l / dl), 0.0);
  float I = cae * pega;
  float onda = fract(u_t / ${ONDA_S}.0) * ${ONDA_S}.0 * 0.9 ;
  float frente = exp(-pow((r - onda - 0.2) * 1.7, 2.0)) * smoothstep(0.8, 1.6, onda) * smoothstep(8.1, 5.0, onda);

  // Curvas de nivel: cada cinco, una maestra, como en un mapa.
  float n = V * 34.0, fn = max(fwidth(n), 1e-5);
  float curvas = linea(n, fn, u_dpr) * 0.6 + linea(n / 5.0, fn / 5.0, 1.5 * u_dpr);
  float lejos = smoothstep(${LEJOS}.0, 6.0, r);
  vec3 tinta = mix(u_papel, u_luz, clamp(1.6 / (0.6 + r), 0.0, 1.0));
  vec3 c = tinta * curvas * (0.012 + 0.8 * I + 0.07 * frente) * lejos;
  // La tela: apenas se ve, con su grano, y solo donde la estrella la ilumina.
  float trama = 0.85 + 0.3 * ruido(v_p.xy * 26.0) ;
  c += u_luz * I * I * trama * 0.13 + u_luz * frente * 0.006 * trama;

  // Los rayos: un hilo finísimo por la tela y, sobre él, granos de luz que salen de la estrella y viajan hacia afuera.
  for (int i = 0; i < u_rayos; i++) {
    float da = mod(ang - u_rayo[i].x + 3.14159265, 6.2831853) - 3.14159265, fin = u_rayo[i].y;
    if (abs(da) > 0.6 || r > fin + 0.3) continue;
    float x = r * da, hay = smoothstep(fin + px, fin - px, r);
    float hilo = 1.0 - smoothstep(px * u_dpr * 0.35, px * u_dpr * 0.35 + px, abs(x));
    float g = 0.0;
    for (int k = 0; k < 3; k++) { // tres carriles, cada uno a su paso
      float u = r * 7.0 - u_t * (1.1 + 0.4 * float(k)) + float(i * 7 + k * 3), id = floor(u);
      float h = hash(vec2(id, float(i * 5 + k)));
      vec2 q = vec2((fract(u) - 0.5) / 7.0, x - (hash(vec2(id + 7.0, float(k))) - 0.5) * 0.1);
      float lado = max(0.0075 + 0.0085 * h, px * 0.6);
      vec2 e = 1.0 - smoothstep(vec2(lado - px * 0.5), vec2(lado + px * 0.5), abs(q));
      g += step(0.35, h) * (e.x * e.y * (0.5 + 0.9 * h) + 0.03 * exp(-dot(q, q) * 420.0));
    }
    c += u_luz * u_fuerza * hay * (hilo * 0.3 + g * 1.5 + 0.02 * exp(-x * x * 120.0)) * (0.55 + 0.45 / (0.4 + r * r * 0.12));
  }
  color = vec4(salida(c), 0.0); // sin opacidad: la luz se suma al fondo
}`

export const SHADERS_POZO: [string, string] = [VERT, FRAG]
export function crearPozo(gl: WebGL2RenderingContext) {
  const { prog, u } = programa(gl, ...SHADERS_POZO)
  const vao = gl.createVertexArray()
  const pts = new Float32Array((ANILLOS + 1) * (GAJOS + 1) * 2), idx = new Uint32Array(ANILLOS * GAJOS * 6)
  for (let i = 0, k = 0; i <= ANILLOS; i++) for (let j = 0; j <= GAJOS; j++) { pts[k++] = i / ANILLOS; pts[k++] = j / GAJOS }
  for (let i = 0, k = 0; i < ANILLOS; i++) for (let j = 0; j < GAJOS; j++) {
    const a = i * (GAJOS + 1) + j, b = a + GAJOS + 1
    for (const v of [a, b, a + 1, a + 1, b, b + 1]) idx[k++] = v
  }
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.bindVertexArray(null)
  /** Borra el cuadro y dibuja la tela; la estrella va después, encima. `fuerza`: cuánto brillan los rayos. */
  return (v: Vista, T: number, papel: number[], rayos: Rayo[], w: number, h: number, dpr: number, t: number, fuerza = 1) => {
    gl.useProgram(prog); gl.bindVertexArray(vao)
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST)
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniform2f(u.u_tam, w, h); gl.uniform2f(u.u_centro, v.x * dpr, h - v.y * dpr); gl.uniform2f(u.u_pozo, v.D, v.A)
    gl.uniform1f(u.u_R, v.R * dpr); gl.uniform1f(u.u_alto, v.alto); gl.uniform1f(u.u_dist, v.dist)
    gl.uniform1f(u.u_t, t); gl.uniform1f(u.u_fuerza, fuerza); gl.uniform1f(u.u_dpr, Math.max(1, dpr)); gl.uniform3fv(u.u_luz, luz(T))
    gl.uniform3f(u.u_papel, ...(papel.map((c) => (c / 255) ** 2.2) as [number, number, number]))
    gl.uniform2fv(u.u_rayo, rayos.flatMap((r) => [-r.g, r.hasta])); gl.uniform1i(u.u_rayos, rayos.length)
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0)
    gl.bindVertexArray(null)
  }
}
