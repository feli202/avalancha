// La estrella: la pila de arena abeliana de verdad (la de la Capa 1), encendida como un cuerpo negro. Es la única cosa de la capa
// que emite luz. Cada altura es una temperatura distinta (el surco, más frío y rojo; la filigrana, más caliente y azul).
import { UBICAR, U_GEO } from '../../capa1/render/geometriaGl'
import { duena, type Geometria } from '../../capa1/render/grillas'
import { LADO, Pila } from '../../capa1/render/pila'
import { FOTOS, abrirFoto } from '../../../render/fotos'
import { cuerpoNegro, type RGB } from './color'
import { COMUN, PANTALLA, programa } from './gl'

const C = LADO >> 1
/** `celdas`: color (0 a 3) + 1, 0 = afuera; LADO × LADO. `area`: cuántas. `vivas`: cambian seguido y entran todas en el cuadrado de ese medio lado. */
export interface Foto { celdas: Uint8Array; radio: number; area: number; geo: Geometria; vivas?: number }

/** La pila estable de n granos, calculada: para pilas chicas (la del Vacío). */
export function pilaDe(n: number): Foto {
  const p = new Pila()
  for (let q = n; q > 0; q -= 252) { p.soltar(Math.min(q, 252)); p.estabilizar() }
  let r2 = 0, area = 0
  p.h.forEach((v, i) => { if (v) { area++; r2 = Math.max(r2, ((i % LADO) - C) ** 2 + (Math.floor(i / LADO) - C) ** 2) } })
  const radio = Math.sqrt(r2)
  return { celdas: p.h.map((v, i) => (v || Math.hypot((i % LADO) - C, Math.floor(i / LADO) - C) < radio * 0.9 ? v + 1 : 0)), radio, area, geo: 'cruz' }
}

/** Una pila grande ya resuelta (render/fotos.ts): la que da al menos `min` píxeles por celda en una estrella de R píxeles. */
export async function pilaPara(R: number, geo: Geometria = 'cruz', min = 1.1): Promise<Foto> {
  const f = await abrirFoto(geo, Math.max(1, FOTOS[geo].radio.filter((r) => R / r >= min).length - 1))
  let area = 0
  const celdas = f.niveles.map((v, i) => (f.dentro[i] ? (area++, v + 1) : 0))
  return { celdas, radio: f.radio, area, geo }
}

/** Cuánto de la Temperatura tiene cada altura (0 a 3 granos), y cuánto brilla. */
const CALOR = [0.5, 1.45, 0.72, 1]
const BRILLO = [0.012, 2.4, 0.1, 0.6]
const lineal = (c: RGB) => c.map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
/** Saturación por altura: donde brilla menos la luz no se quema y el tono de su temperatura se ve entero (acá, exagerado). */
const TONO = [2.4, 1, 2.1, 1.7]
/** Color por altura, en luz lineal, a T × k. */
const tintas = (T: number, k: number) => new Float32Array(CALOR.flatMap((c, h) => lineal(cuerpoNegro(T * c * k)).map((v) => v ** TONO[h] * BRILLO[h])))
export const luz = (T: number) => new Float32Array(lineal(cuerpoNegro(T)))
/** Segundos entre dos ondas que salen del centro; la misma onda sigue por el pozo (pozo.ts). */
export const ONDA_S = 9
/** WCAG 2.3.1, nunca más de 3 destellos por segundo (scripts/medir-destellos-capa4.mjs): en una pila viva cada celda va hacia su altura nueva con esta
 *  constante de tiempo, como en la Arena (pilaVisual.ts, FUNDIDO_CELDA_CALMA_S). Va siempre, también sin "Reducir destellos". */
const FUNDIDO_S = 0.25
/** Acerca `va` a `meta` según los segundos que pasaron; en el lugar. Devuelve si todavía le falta (menos de medio nivel de 255 es llegar). */
export function fundir(va: Float32Array, meta: Uint8Array, seg: number) {
  const k = 1 - Math.exp(-seg / FUNDIDO_S)
  let falta = false
  for (let i = 0; i < va.length; i++) {
    const d = meta[i] - va[i]
    if (Math.abs(d) < 0.5) va[i] = meta[i]
    else { va[i] += d * k; falta = true }
  }
  return falta
}

const FRAG = COMUN + UBICAR + `
uniform sampler2D u_pila;   // RGBA8: a qué altura pertenece la celda (0, 1, 2 y 3 granos). Sus mipmaps son el resplandor
uniform vec2 u_centro;      // px, hacia arriba
uniform float u_alcance, u_R, u_celdas, u_dpr, u_t, u_corona, u_esfera;
uniform vec3 u_tinta[4], u_limbo[4], u_luz;
out vec4 color;
const float L = ${LADO}.0;

vec4 en(vec2 q, float lod) { return textureLod(u_pila, q / L, lod); }
// Celdas de borde neto a cualquier tamaño: el filtro lineal solo actúa en el último píxel del borde.
vec4 celda(vec2 q, float fw, ivec2 c, vec2 g) {
  vec2 i = floor(q - 0.5) + 0.5, f = q - i;
  f = clamp((f - 0.5) / max(fw, 1e-4) + 0.5, 0.0, 1.0);
  // Las otras geometrías: la celda entera mientras es más grande que un píxel, y si no, el promedio de la grilla.
  if (u_geo != 0) return mix(en(vec2(c) + 0.5, 0.0), en(g, max(0.0, log2(fw))), smoothstep(0.6, 1.0, fw));
  return en(i + f, max(0.0, log2(fw)));
}
vec3 emite(vec4 w, float mu) {
  vec3 c = vec3(0);
  for (int i = 0; i < 4; i++) c += w[i] * mix(u_limbo[i], u_tinta[i], mu);
  return c;
}
float alto(vec4 w) { return dot(w, vec4(0, 1, 2, 3)); }

void main() {
  vec2 p = (gl_FragCoord.xy - u_centro) / u_R;
  float d = length(p);
  if (d > 1.02 && u_corona <= 0.0 || d > u_alcance) { color = vec4(0); return; }
  vec2 dir = p / max(d, 1e-4);
  // La cáscara de una esfera: las celdas del centro se agrandan y las del borde se juntan.
  float s = d < 1.0 ? mix(d, asin(d) / 1.5708, 0.55 * u_esfera) : d;
  vec2 q = dir * s * (u_celdas + 0.5) + L * 0.5;
  float fw = max((u_celdas + 0.5) / u_R * (d < 1.0 ? mix(1.0, 0.6366 / sqrt(max(1.0 - d * d, 0.02)), 0.55 * u_esfera) : 1.0), 1e-3);
  float mu = sqrt(max(0.0, 1.0 - d * d));
  float onda = u_t / ${ONDA_S}.0; onda = fract(onda) * ${ONDA_S}.0 * 0.9; // radio del frente, en radios de la estrella

  vec3 c = vec3(0);
  float a = 0.0;
  if (d < 1.06) {
    Lugar l = lugarDe(q);
    vec2 g = enGrilla(q);
    vec4 w = celda(q, fw, l.c, g);
    a = min(1.0, w.r + w.g + w.b + w.a);
    // Convección: el calor sube y baja despacio en manchas grandes, y una onda que nace en el centro reaviva la filigrana.
    float conv = mix(1.0, 0.25 + 1.75 * pow(fbm(q * 4.2 / u_celdas + vec2(u_t * 0.035, -u_t * 0.05)) * 1.15, 1.4), mix(0.35, 1.0, u_esfera));
    float frente = exp(-pow((d - onda) * 9.0, 2.0)) * smoothstep(0.0, 0.3, onda);
    vec3 em = emite(w, mu) * (conv + w.g * 0.5 * frente + 0.35 * frente);
    // Relieve: cada grano es un domo iluminado desde el centro de la estrella; los escalones entre alturas hacen filo.
    float grande = smoothstep(2.5, 7.0, 1.0 / (fw * max(1.0, u_dpr * 0.7)));
    vec2 f = l.f;
    float hx = 0.0, hy = 0.0;
    if (u_geo == 0 || grande > 0.0) { // en las otras, buscar las vecinas cuesta: solo con celdas que se ven
      hx = alto(en(vec2(vecina(l, 1, 0)) + 0.5, 0.0)) - alto(en(vec2(vecina(l, -1, 0)) + 0.5, 0.0));
      hy = alto(en(vec2(vecina(l, 0, 1)) + 0.5, 0.0)) - alto(en(vec2(vecina(l, 0, -1)) + 0.5, 0.0));
    }
    vec2 pend = l.m * (vec2(hx, hy) * 0.16 + f * 0.9 * grande);
    float cara = dot(normalize(vec3(-pend, 1.0)), normalize(vec3(-dir * min(d * 1.4, 1.0) * 0.8, 1.0)));
    vec2 borde = smoothstep(0.5, 0.5 - 1.3 * fw * u_dpr, abs(f));
    em *= mix(1.0, pow(max(cara, 0.0), 2.5) * 1.1, 0.75) * mix(1.0, 0.45 + 0.55 * borde.x * borde.y, grande) * (0.93 + 0.14 * hash(gl_FragCoord.xy + 3.0));
    // Oscurecimiento de limbo (Eddington) y el resplandor de las celdas vecinas.
    float limbo = mix(1.0, 0.4 + 0.8 * mu, u_esfera);
    vec3 halo = (0.1 * emite(en(g, 1.5), mu) + 0.1 * emite(en(g, 3.0), mu) + 0.1 * emite(en(g, 5.0), mu)) * conv;
    halo += u_luz * 0.28 * u_esfera * pow(mu, 5.0); // el centro, sobreexpuesto
    c = (em * mix(0.95, 2.9, u_esfera) + halo) * limbo * a;
  }
  if (u_corona > 0.0 && d > 0.9) {
    float x = max(d - 1.0, 0.0), t = u_t * 0.02;
    // Cromosfera: espículas finas pegadas al borde. Corona: plumas que siguen la simetría de ocho puntas de la pila.
    float esp = ruido(dir * 46.0 + vec2(t * 9.0, x * 30.0)) * ruido(dir * 19.0 - t * 5.0);
    float pluma = fbm(dir * 3.2 + vec2(t, -t)) * 0.7 + 0.5 * pow(ruido(dir * 11.0 + vec2(x * 0.7 - t * 3.0)), 2.0);
    float fina = 0.75 + 0.5 * ruido(dir * 70.0 + vec2(x * 1.5 - t * 4.0, 0.0));
    float ocho = 0.8 + 0.2 * cos(8.0 * atan(p.y, p.x));
    float k = 0.22 * exp(-x * 34.0) + 0.6 * esp * exp(-x * 19.0)
            + pluma * fina * ocho * (0.24 * exp(-x * 5.0) + 0.05 * exp(-x * 1.6)) + 0.02 * exp(-x * 1.1);
    k *= 1.0 + 0.6 * exp(-pow((d - onda) * 5.0, 2.0));
    c += u_luz * k * u_corona * (1.0 - a) * smoothstep(u_alcance, 1.0 + (u_alcance - 1.0) * 0.35, d);
  }
  color = vec4(salida(c), a);
}`

export interface Pose {
  foto?: Foto; T: number
  /** Centro y radio en píxeles CSS del canvas. */
  x: number; y: number; R: number
  /** 0 = sin luz afuera (el Vacío). */
  corona: number
  /** Hasta dónde llega la corona, en radios (para que muera antes del borde de una caja chica). */
  alcance?: number
  /** 1 = bola, con limbo; 0 = la pila plana, vista desde arriba. */
  esfera: number
}

/** Un cuadro suelto de la estrella con su corona, de `lado` px (para el resumen); null sin WebGL. */
export async function fotoEstrella(T: number, geo: Geometria, lado: number) {
  const lona = new OffscreenCanvas(lado, lado), gl = lona.getContext('webgl2', { premultipliedAlpha: true, antialias: false }), R = lado * 0.27
  if (!gl) return null
  crearEstrella(gl)({ foto: await pilaPara(R, geo), T, x: lado / 2, y: lado / 2, R, corona: 1, alcance: 1.85, esfera: 1 }, lado, lado, 1, 0)
  const copia = new OffscreenCanvas(lado, lado)
  copia.getContext('2d')!.drawImage(lona, 0, 0)
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  return copia
}

export const SHADERS_ESTRELLA: [string, string] = [PANTALLA, FRAG]
/** Las celdas a medio lado `m` del centro, en `px` (RGBA): 255 en el canal de su altura. */
function capas(f: Foto, m: number, px: Uint8Array<ArrayBuffer>) {
  for (let y = -m, o = 0; y <= m; y++) for (let x = -m, i = (C + y) * LADO + C - m; x <= m; x++, i++, o += 4) {
    const v = f.celdas[f.geo === 'radial' ? duena(i) : i]
    if (v) px[o + v - 1] = 255
  }
  return px
}
export function crearEstrella(gl: WebGL2RenderingContext) {
  const { prog, u } = programa(gl, ...SHADERS_ESTRELLA)
  const tex = gl.createTexture()
  let foto: Foto | undefined, T = 0, antes = 0, va: Float32Array | null = null, fundiendo = false, meta = new Uint8Array(0)
  return (e: Pose, _w: number, h: number, dpr: number, t: number) => {
    if (!e.foto) return
    gl.useProgram(prog)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    const nueva = foto !== e.foto, seg = t - antes
    antes = t
    if (nueva) {
      // Una pila viva sube solo su cuadrado; las demás, la grilla entera (la primera vez, siempre).
      const sola = foto?.vivas === e.foto.vivas && e.foto.vivas, m = sola || C, lado = 2 * m + 1, px = new Uint8Array(lado * lado * 4)
      if (!sola) va = null
      else va ??= Float32Array.from(capas(foto!, m, px.slice())) // la primera del cuadrado se funde desde lo que se ve: la foto anterior
      foto = e.foto
      meta = capas(foto, m, px)
      if (!sola) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, LADO, LADO, 0, gl.RGBA, gl.UNSIGNED_BYTE, meta)
      gl.uniform1i(u.u_geo, U_GEO[foto.geo])
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
    }
    if (va && (nueva || fundiendo)) {
      // Con el reloj quieto (Reducir movimiento y ahorro) entra de golpe: a 4 cuadros por segundo no puede pasar de 2 destellos.
      const m = e.foto.vivas!, lado = 2 * m + 1
      fundiendo = fundir(va, meta, seg > 0 ? seg : Infinity)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, C - m, C - m, lado, lado, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(va))
      gl.generateMipmap(gl.TEXTURE_2D)
    } else if (nueva) gl.generateMipmap(gl.TEXTURE_2D)
    if (T !== e.T) {
      T = e.T
      gl.uniform3fv(u.u_tinta, tintas(T, 1)); gl.uniform3fv(u.u_limbo, tintas(T, 0.8)); gl.uniform3fv(u.u_luz, luz(T))
    }
    gl.uniform2f(u.u_centro, e.x * dpr, h - e.y * dpr)
    gl.uniform1f(u.u_R, e.R * dpr); gl.uniform1f(u.u_celdas, e.foto.radio); gl.uniform1f(u.u_dpr, dpr); gl.uniform1f(u.u_t, t)
    const alcance = e.alcance ?? 4.2
    gl.uniform1f(u.u_alcance, alcance); gl.uniform1f(u.u_corona, e.corona); gl.uniform1f(u.u_esfera, e.esfera);
    // Solo el recuadro al que llega la luz.
    const r = e.R * dpr * (e.corona ? alcance : 1.05)
    gl.enable(gl.SCISSOR_TEST); gl.enable(gl.BLEND); gl.disable(gl.DEPTH_TEST)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.scissor(Math.floor(e.x * dpr - r), Math.floor(h - e.y * dpr - r), Math.ceil(2 * r), Math.ceil(2 * r))
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    gl.disable(gl.SCISSOR_TEST)
  }
}
