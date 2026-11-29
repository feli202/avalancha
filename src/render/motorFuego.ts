// Capa 2 (beta): el corazón del Motor en WebGL2 y en pixel art (un píxel del lienzo = ~3 px de pantalla): el fuego, las
// placas de metal que se cierran sobre él y las chispas que saltan al cerrarse. Un solo shader de pantalla completa, sin
// texturas ni búferes: por cuadro cambian seis uniformes. El ritmo, el tope de cuadros y la vibración los decide Motor.svelte.
// Es solo dibujo: el azar del shader no toca la economía.

/** Lo que cambia en cada cuadro. */
export interface Cuadro {
  /** Reloj del fuego en segundos (escalonado: el pixel art se anima a pocos cuadros). */
  fuego: number
  /** Apertura de las placas, fracción del radio interior (0 cerradas, 1 abiertas del todo). */
  apertura: number
  /** Temperatura, de 0 (300 K) a 1 (Ignición). */
  t: number
  /** Segundos desde el último golpe de las placas; negativo, sin chispas. */
  chispa: number
  /** Número de golpe: cambia el dibujo de las chispas de una vez a otra. */
  semilla: number
  /** 0–1: el destello del golpe en el filo de las placas. */
  golpe: number
}

// Ciclo de las placas, en segundos: se cierran de golpe, quedan un instante, se abren despacio y quedan abiertas el resto.
export const CIERRA = 0.32, CERRADA = 0.45, ABRE = 1.3, AMIN = 0.05, VIDA_CHISPAS = 1.3
/** Duración de una vuelta del ciclo: más rápido cuanto más caliente (7,5 s a 300 K, 4,5 s en la Ignición). */
export const periodo = (t: number) => 7.5 - 3 * t

/** En qué punto del ciclo están las placas, `c` segundos después de empezar a cerrarse. Puro, para el test. */
export function ciclo(c: number) {
  const tau = c - CIERRA // desde el golpe
  let cierre = 1
  if (c < CIERRA) cierre = (c / CIERRA) ** 3 // acelera hasta el golpe
  else if (tau >= CERRADA) cierre = tau >= CERRADA + ABRE ? 0 : 0.5 + 0.5 * Math.cos((Math.PI * (tau - CERRADA)) / ABRE)
  return { cierre, desdeGolpe: c < CIERRA ? -1 : tau }
}

/** Vibración en px de pantalla: un zumbido suave siempre, más fuerte al cerrarse y un sacudón al golpe (no con calma). */
export function vibracion(cierre: number, desdeGolpe: number, calma: boolean) {
  const golpe = desdeGolpe < 0 ? 0 : Math.exp(-desdeGolpe * 7)
  return 0.45 + (calma ? 0 : 1.1 * (desdeGolpe < 0 ? cierre : 0) + 3 * golpe)
}

const VERT = `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.); }`

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uFuego, uA, uT, uChispa, uSemilla, uGolpe;
out vec4 color;

const float RI = 52.;  // radio interior de la piedra en unidades del viewBox del Motor (−104…104)
const float PI = 3.14159265;

float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * ruido(p); p = p * 2.03 + vec2(1.7, 9.2); a *= .5; } return s; }
const float BAYER[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.);
float bayer(vec2 px) { ivec2 q = ivec2(mod(px, 4.)); return (BAYER[q.y * 4 + q.x] + .5) / 16.; }

// Mismas paradas que el fuego de Motor.svelte: rojo oscuro, naranja, amarillo, casi blanco.
vec3 rgbT(float x) {
  x = clamp(x, 0., 1.);
  vec3 c0 = vec3(110, 18, 6), c1 = vec3(230, 64, 18), c2 = vec3(255, 132, 40), c3 = vec3(255, 196, 106), c4 = vec3(255, 242, 214);
  vec3 c = x < .18 ? mix(c0, c1, x / .18) : x < .42 ? mix(c1, c2, (x - .18) / .24) : x < .7 ? mix(c2, c3, (x - .42) / .28) : mix(c3, c4, (x - .7) / .3);
  return c / 255.;
}
// Acero tibio en 6 tonos (el pixel art no mezcla: se elige un tono, con tramado en el borde entre dos).
vec3 acero(float s, vec2 px) {
  float n = clamp(floor(s * 5. + bayer(px)), 0., 5.);
  return n < 1. ? vec3(.043, .039, .047) : n < 2. ? vec3(.094, .09, .106) : n < 3. ? vec3(.165, .157, .176)
       : n < 4. ? vec3(.25, .235, .25) : n < 5. ? vec3(.37, .34, .325) : vec3(.56, .51, .47);
}

// El fuego: lenguas que suben y se cortan, en 5 bandas de color con tramado. q en −1…1 (y hacia arriba).
vec3 fuego(vec2 q, vec2 px) {
  float y = q.y * .5 + .5, alto = .42 + .62 * uT, f = uFuego;
  float ondas = fbm(vec2(q.x * 1.6, q.y * 1.2 - f * 1.4));
  float x = q.x + (ondas - .5) * .5;                                   // las lenguas se tuercen
  float lenguas = fbm(vec2(x * 5.2, q.y * 1.3 - f * 3.1));             // estiradas para arriba: puntas, no nubes
  float n = fbm(vec2(q.x * 2.4, q.y * 2. - f * 2.2));
  float calor = (1. - y / alto) * 1.3 + (lenguas - .5) * 1.25 + (n - .5) * .6 - abs(q.x) * .3 + (1. - length(q)) * .25;
  calor *= .93 + .07 * sin(f * 23. + q.x * 3.) + .25 * uGolpe;          // parpadeo; el golpe aviva el fuego
  float b = floor(clamp(calor, 0., 1.2) * 5. + .2 + bayer(px) * .6);
  // Brasas sueltas: pocos píxeles naranjas que suben justo por encima de las llamas.
  float chis = step(.995, h21(floor(vec2(px.x, px.y - f * 16.)))) * step(y, alto + .3) * step(calor, .25);
  if (chis > .5) return rgbT(.55 + .3 * uT);
  if (b < 1.) return vec3(.075, .016, .01);
  return rgbT(min(b, 5.) / 5. * (.62 + .38 * uT) + .08 * uT);
}

float segmento(vec2 p, vec2 a, vec2 b) { vec2 ab = b - a; float h = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0., 1.); return length(p - a - ab * h); }

void main() {
  vec2 px = gl_FragCoord.xy;
  float u = 208. / uRes.x;                       // unidades del viewBox por píxel del lienzo
  vec2 p = (px / uRes * 2. - 1.) * 104.;         // y hacia arriba
  float r = length(p);
  vec4 sal = vec4(0);

  if (r < RI) {
    // Las 8 placas del diafragma: el agujero es un octógono de lados apenas curvos y las uniones entre placas son espirales
    // que van del agujero al aro (se tuercen más cuanto más cerrado). Cada placa monta sobre la siguiente: filo claro donde
    // empieza, sombra donde se mete debajo de la otra.
    const float SEG = 2. * PI / 8.;
    float a = uA * RI, rot = uA * 1.4, th = atan(p.y, p.x) - rot;
    float loc = mod(th, SEG) - SEG * .5;
    float aEff = a * pow(cos(SEG * .5) / cos(loc), .55);
    vec3 c;
    if (r < aEff) c = fuego(p / RI, px);
    else {
      float giro = 1.5 + 1.3 * (1. - uA), w = max(RI - aEff, 1.), dpsi = giro / w;
      float phi = (th - giro * (r - aEff) / w) / SEG, k = floor(phi), fr = phi - k;
      float perp = SEG * r / u / sqrt(1. + r * r * dpsi * dpsi);         // ancho de una placa en píxeles, de costado
      float delante = fr * perp, detras = (1. - fr) * perp, borde = (r - aEff) / u;
      float luz = (.3 + .7 * uT) * smoothstep(a + 26., a, r) + .5 * uGolpe * smoothstep(a + 20., a, r);
      vec3 fil = rgbT(.45 + .5 * uT + .2 * uGolpe);
      float cara = .08 * cos((k + .5) * SEG + rot - .9);                  // cada placa mira para otro lado: tonos alternados
      float rayado = (h21(vec2(floor(r / u / 2.), mod(k, 8.))) - .5) * .07; // acero cepillado, en arcos
      float sh = .5 + cara + rayado + .14 * (1. - fr) - .12 * (r - aEff) / w;
      if (detras < 2.5) sh -= .3;
      if (delante < 1.) c = mix(vec3(.62, .57, .52), fil, .35 + .5 * luz);
      else {
        if (delante < 2.) sh += .22;
        c = acero(sh, px) + fil * luz * .18;
      }
      if (borde < 1.2) c = mix(fil, vec3(1., .95, .85), .3 * uGolpe);     // el filo del agujero, encendido por el fuego
      else if (borde < 2.2) c = acero(.05, px) + fil * .15;
    }
    // El aro que sostiene las placas, con 8 remaches en los ejes (solo sobre las placas: abiertas, se esconden en el aro).
    if (r > RI - 2.6 * u) c = acero(r > RI - 1.4 * u ? .15 : .62, px);
    else if (r > aEff + 2.5 * u) for (int k = 0; k < 8; k++) {
      float g = float(k) / 8. * 2. * PI + .2;
      vec2 d = (p - (RI - 6. * u) * vec2(cos(g), sin(g))) / u;
      float l = length(d);
      if (l < 2.3) c = l > 1.5 ? acero(0., px) : acero(d.x - d.y < 0. ? 1. : .45, px);
    }
    sal = vec4(c, 1);
  }

  // Chispas que salen del centro al cerrarse: puntos con estela de 1 píxel, amarillas, naranjas y rojas al morir.
  if (uChispa >= 0. && uChispa < ${VIDA_CHISPAS.toFixed(2)}) {
    for (int i = 0; i < 28; i++) {
      float fi = float(i) + uSemilla * 31.;
      float h1 = h21(vec2(fi, 1.3)), h2 = h21(vec2(fi, 7.1)), h3 = h21(vec2(fi, 3.7));
      float vida = .45 + .75 * h3, tau = uChispa - h2 * .08;
      if (tau < 0. || tau > vida) continue;
      float ang = h1 * 2. * PI;
      vec2 dir = normalize(vec2(cos(ang), sin(ang) * .8 + .35));
      float vel = 70. + 120. * h2;
      vec2 pos = dir * vel * tau - vec2(0., 75. * tau * tau);
      vec2 v = dir * vel - vec2(0., 150. * tau);
      if (segmento(p, pos - v * .028, pos) / u < .72) {
        float e = tau / vida;
        sal = vec4(e < .3 ? vec3(1., .96, .78) : e < .65 ? vec3(1., .66, .25) : vec3(.8, .27, .1), 1.);
      }
    }
  }
  color = vec4(sal.rgb * sal.a, sal.a);
}`

/** Crea la escena sobre el lienzo; null si no hay WebGL2 (Motor.svelte vuelve al fuego de canvas 2D). */
export function crearFuegoGL(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' })
  if (!gl) return null
  let uni: Record<string, WebGLUniformLocation | null> = {}
  const armar = () => {
    const prog = gl.createProgram()
    for (const [tipo, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const sh = gl.createShader(tipo)!
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? 'shader del Motor')
      gl.attachShader(prog, sh)
    }
    gl.linkProgram(prog)
    gl.useProgram(prog)
    uni = Object.fromEntries(['uRes', 'uFuego', 'uA', 'uT', 'uChispa', 'uSemilla', 'uGolpe'].map((n) => [n, gl.getUniformLocation(prog, n)]))
    gl.bindVertexArray(gl.createVertexArray())
  }
  armar()
  // Sin preventDefault el contexto perdido no vuelve nunca (celular que vuelve de segundo plano, cambio de GPU).
  canvas.addEventListener('webglcontextlost', (e) => e.preventDefault())
  canvas.addEventListener('webglcontextrestored', armar)
  return {
    dibujar(c: Cuadro) {
      if (gl.isContextLost()) return
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uni.uRes, canvas.width, canvas.height)
      gl.uniform1f(uni.uFuego, c.fuego)
      gl.uniform1f(uni.uA, c.apertura)
      gl.uniform1f(uni.uT, c.t)
      gl.uniform1f(uni.uChispa, c.chispa)
      gl.uniform1f(uni.uSemilla, c.semilla)
      gl.uniform1f(uni.uGolpe, c.golpe)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    /** Libera la GPU al salir de la pantalla. */
    destruir() { gl.getExtension('WEBGL_lose_context')?.loseContext() },
  }
}
