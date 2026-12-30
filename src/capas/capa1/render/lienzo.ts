// El dibujo de la pila con WebGL2, sin worker ni economía: lo usan la pila del juego (pilaVisual.ts) y las mini pilas
// de los logros (miniPilas.ts). Dos pasadas: la grilla de 513×513 (color y luz por celda) y la pantalla.
import { LADO } from './pila'
import { UBICAR, U_GEO } from './geometriaGl'
import type { Geometria } from './grillas'
import { COLORES_PILA } from '../../../render/paletas'
import type { DefectoId } from '../../capa2/defectos'

const DESTELLO_S = 0.3
/** Capa 3 (pulido/calor_temple.md): una celda queda incandescente BRASA_S segundos después de derrumbarse; la estela de una
 * avalancha grande se apaga con constante ESTELA_S (a las 3 constantes, 5 %). */
export const BRASA_S = 1.5
export const ESTELA_S = 1.2
/** El número de cada fondo en el shader (fondoEn). Un fondo que no está acá se dibuja como Noche. */
const FONDO: Record<string, number> = { noche: 0, arenaSeca: 1, milimetrado: 2, desierto: 3, fractal: 4, hielo: 5, aurora: 6, vacio: 7, grietas: 8, tempano: 9, brasas: 10, rescoldo: 11 }

/** La skin de cada Defecto sobre la pila (u_defecto en marcaDefecto y deforma): 1 huecos que parpadean (Vacancia), 2 franja
 * corrida (Dislocación), 3 espejo con costura de luz (Macla), 4 granos de otro color (Impureza), 5 grietas que se extienden
 * (Fatiga), 6 zonas con patrones y bordes duros (Frontera), 7 burbujas que suben (Inclusión), 8 vidrio con reflejo (Vidrio). */
export const SKIN_DEFECTO: Record<DefectoId, number> = { vacancia: 1, dislocacion: 2, macla: 3, impureza: 4, fatiga: 5, frontera: 6, inclusion: 7, vidrio: 8 }

const NIVELES = Math.floor(Math.log2(LADO)) + 1 // mipmaps de la grilla (el bloom)

const VERT = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }`

const COMUN = `#version 300 es
precision highp float;
uniform float u_ahora;
uniform float u_destello; // 0 con "Reducir destellos"
float hash(vec2 p) { vec3 q = fract(p.xyx * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
`

// Pasada 1, a la resolución de la grilla (513×513). Colores lineales guardados como sqrt(c/4): entran en RGBA8 con margen hasta 4.
// o: color de la arena (lo que ilumina la luz) y en alfa la altura (0 = afuera, (h + 1) / 4 adentro).
// luz: lo que la celda emite (luz propia que crece con el nivel, la de 1 grano y los destellos). Se suma tal cual a la
// celda y sus mipmaps son el bloom; va aparte porque el promedio de los 4 colores vecinos es casi gris y lavaba la pila.
const FRAG_CELDAS = COMUN + UBICAR + `
layout(location = 0) out vec4 o;
layout(location = 1) out vec4 luz;
uniform sampler2D u_alturas;  // R8: granos de la celda
uniform sampler2D u_derrumbe; // R32F: segundo del último derrumbe (negativo = nunca)
uniform vec4 u_brillo;        // 0..1 por altura
uniform vec3 u_color[4];      // lineales
uniform int u_efecto;
uniform float u_fuerza;       // fuerza del destello de derrumbe (menos con "Reducir destellos")
uniform sampler2D u_prevC;    // lo de esta pasada en el dibujo anterior (color y luz): cada celda se funde hacia lo nuevo
uniform sampler2D u_prevL;
uniform float u_suave;        // 0..1: cuánto se acerca a lo nuevo en este dibujo (1 = de golpe)
uniform float u_calor;        // Capa 3: Temperatura actual, 0 (sin fuego o 300 K) → 1 (Ignición)
uniform vec2 u_estela;        // segundos entre los que se derrumbaron las celdas de la última avalancha grande (vacío: sin estela)
const vec4 PROPIA = vec4(0.3, 0.55, 0.05, 0.0); // luz propia base por altura: los raros brillan, el común no
void nueva(ivec2 c) {
  vec2 p = seVe(c); // dónde se ve: las ondas y los efectos van por la pantalla, no por la grilla guardada
  int h = min(int(texelFetch(u_alturas, c, 0).r * 255.0 + 0.5), 3);
  float t = texelFetch(u_derrumbe, c, 0).r;
  // Adentro de la pila = tiene granos o alguna vez se derrumbó. Afuera queda el fondo.
  if (h == 0 && t < 0.0) { o = luz = vec4(0.0); return; }
  float b = u_brillo[h];
  float r = hash(vec2(c));
  // Vida sin arena: respiración lenta desfasada por celda y una onda tenue que sale del centro.
  float vida = 1.0 + 0.05 * sin(u_ahora * (0.5 + 0.4 * r) + r * 6.283) + 0.04 * sin(u_ahora * 0.9 - length(p - ${LADO >> 1}.0) * 0.07);
  vec3 col = u_color[h];
  // Luz propia: crece con el nivel del color hasta que la arena parece iluminada desde adentro.
  vec3 em = u_color[h] * (0.4 * b * b + PROPIA[h]) * vida;
  // 1 grano, la celda más rara (~5 %): la más luminosa, con un brillo que late despacio.
  if (h == 1) em += u_color[1] * (0.12 + 0.3 * b) * (0.8 + 0.2 * sin(u_ahora * 1.3 + r * 6.283));
  // Destello de derrumbe (SPEC 6.2): aditivo, intenso y del color de la celda. u_efecto cambia su forma (paletas.ts, EFECTOS).
  // Estelas largas: Estela (2), Espejo (12) y Horizonte (13); Lupa (10), un poco más larga.
  float dur = ${DESTELLO_S} * (u_efecto == 2 || u_efecto == 12 || u_efecto == 13 ? 3.0 : u_efecto == 10 ? 2.0 : u_efecto == 5 ? 0.6 : 1.0);
  float f = clamp(1.0 - (u_ahora - t) / dur, 0.0, 1.0);
  vec3 fc = u_color[h] * 1.4 + 0.04;
  if (u_efecto == 1) fc = vec3(1.3);
  else if (u_efecto == 3) f *= 1.6 * step(0.65, hash(vec2(c) + floor(u_ahora * 24.0)));
  else if (u_efecto == 4) f = max(f, 0.8 * clamp(1.0 - abs(u_ahora - t - 0.3) / 0.12, 0.0, 1.0));
  else if (u_efecto == 5) fc = vec3(0.6, 1.0, 1.9);
  else if (u_efecto == 6) fc = u_color[(h + 1) & 3] * 1.7 + 0.04;
  else if (u_efecto == 7) fc = 1.4 * clamp(abs(fract(t * 0.7 + length(p - ${LADO >> 1}.0) * 0.012 + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
  else if (u_efecto == 8) fc = vec3(1.7, 1.15, 0.35);
  // Logros secretos. Rayo: azul eléctrico que parpadea en anillos; Lupa: la celda encendida con un brillo de vidrio;
  // Arcoíris vivo: el tono gira con el tiempo y el ángulo; Espejo: el color de la altura opuesta; Horizonte: atardecer de abajo arriba.
  else if (u_efecto == 9) { fc = vec3(0.7, 0.95, 2.2); f *= 1.3 * step(0.45, hash(vec2(floor(u_ahora * 30.0), floor(length(p - ${LADO >> 1}.0) * 0.25)))); }
  else if (u_efecto == 10) fc = u_color[h] * 2.2 + 0.25;
  else if (u_efecto == 11) fc = 1.4 * clamp(abs(fract(u_ahora * 0.25 + atan(p.y - ${LADO >> 1}.0, p.x - ${LADO >> 1}.0) / 6.2832 + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
  else if (u_efecto == 12) fc = u_color[3 - h] * 1.6 + 0.04;
  else if (u_efecto == 13) fc = mix(vec3(1.9, 0.75, 0.2), vec3(0.55, 0.3, 1.5), p.y / ${LADO}.0);
  // Capa 2. Hielo en pedazos: azul frío en esquirlas de 6 celdas de distinta luz; Latido: late a ~2,5 por segundo mientras
  // se apaga; Burbujas: solo el borde de burbujas de 8 celdas se enciende.
  else if (u_efecto == 14) { fc = vec3(0.75, 1.3, 1.9); f *= 0.3 + 0.9 * hash(floor(p / 6.0)); }
  else if (u_efecto == 15) f *= 0.55 + 0.45 * cos((u_ahora - t) * 16.0);
  else if (u_efecto == 16) { float b = length(fract(p / 8.0) - 0.5); fc = vec3(1.2, 1.5, 1.7); f *= 0.15 + 1.1 * smoothstep(0.3, 0.38, b) * (1.0 - smoothstep(0.42, 0.48, b)); }
  // Llamarada («Jugar con fuego»): entra casi blanca y se apaga por naranja hasta el rojo, en lenguas que suben.
  else if (u_efecto == 17) { fc = mix(vec3(1.5, 0.22, 0.03), vec3(1.9, 1.25, 0.5), f * f); f *= 0.55 + 0.45 * hash(vec2(floor(p.x / 3.0), floor(p.y / 7.0 - u_ahora * 6.0))); }
  // WCAG 2.3.1: el destello entra fundido (80 ms) y no de golpe.
  em += u_destello * u_fuerza * f * f * fc * smoothstep(0.0, 0.08, u_ahora - t);
  // Capa 3: las celdas que se derrumban seguido quedan incandescentes, del rojo al blanco según la Temperatura actual; las de
  // una avalancha grande dejan una estela de brasas que se apaga despacio. Se funden como todo (fundir), sin destellos.
  if (u_calor > 0.0 && t > 0.0 && t <= u_ahora) { // a la que está más lejos la onda todavía no le llegó (pilaVisual.ts, luz)
    vec3 brasa = mix(mix(vec3(1.1, 0.12, 0.02), vec3(1.8, 0.6, 0.08), smoothstep(0.0, 0.45, u_calor)), vec3(2.1, 1.8, 1.3), smoothstep(0.45, 1.0, u_calor));
    float a = u_ahora - t;
    em += brasa * (0.12 + 0.4 * u_calor) * clamp(1.0 - a / ${BRASA_S.toFixed(2)}, 0.0, 1.0);
    if (t >= u_estela.x && t <= u_estela.y) em += brasa * 0.6 * exp(-a / ${ESTELA_S.toFixed(2)});
  }
  o = vec4(sqrt(col * vida * 0.25), (float(h) + 1.0) * 0.25);
  luz = vec4(sqrt(em * 0.25), 1.0);
}
// WCAG 2.3.1 (nunca más de 3 destellos por segundo): el color y la luz de cada celda no cambian de golpe, se funden con
// lo del dibujo anterior (un filtro exponencial). Una celda que salta entre alturas en una avalancha queda en un tono
// intermedio en vez de parpadear. El alfa (la altura, para el relieve) va siempre al día. Paso mínimo de 1/255 para que
// RGBA8 no quede trabado cerca del valor final.
vec3 fundir(vec3 nuevo, vec3 viejo) {
  vec3 m = mix(viejo, nuevo, u_suave), r = nuevo - m;
  return m + sign(r) * min(abs(r), vec3(1.0 / 255.0));
}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  nueva(c);
  o.rgb = fundir(o.rgb, texelFetch(u_prevC, c, 0).rgb);
  luz.rgb = fundir(luz.rgb, texelFetch(u_prevL, c, 0).rgb);
}`

// Pasada 2, a pantalla: arena con relieve por celda (bordes nítidos), luz rasante, grano fino y bloom.
export const FRAG_PANTALLA = COMUN + UBICAR + `
out vec4 o;
uniform sampler2D u_celdas;
uniform sampler2D u_luz;
uniform vec2 u_tam;      // tamaño del canvas en px
uniform float u_centroY; // px (hacia arriba) del centro de la pila respecto del centro del canvas: en el celular el canvas pasa la región de la pila
uniform float u_escala;  // px por celda
uniform float u_dpr;
uniform vec4 u_brillo;
uniform int u_ss;        // muestras por eje y por píxel (supermuestreo al reducir)
uniform sampler2D u_viejo; // el cuadro de antes de saltar a una foto (sRGB)
uniform float u_fundido;   // 1 → 0 durante el fundido
uniform float u_foco;      // zoom: radio en px del círculo que se ve nítido; 0 = todo nítido
uniform int u_fondo;       // FONDO en lienzo.ts
uniform sampler2D u_fondoPila; // R8: la pila llena (altura + 1, 0 = afuera) para el fondo Fractal
uniform vec3 u_colorP[4];  // los colores de la arena (lineales), para el fondo Fractal
uniform int u_defecto;     // la skin del Defecto en curso (SKIN_DEFECTO); 0 ninguno
uniform int u_defecto2;    // carga 4 combinada: la skin de la pareja, encima; 0 ninguna
uniform float u_fundida;   // carga 5 fundida: 0 / 1, vetas de metal fundido y borde al rojo
uniform float u_escarcha;  // SPEC_CAPA1 §9: 0 sin Escarcha → 1 gruesa
uniform float u_cielo;     // Capa 4: 1 = granos de luz (cada celda alumbra; el relieve lo da el centro de la pila)
uniform vec2 u_rojo;       // Capa 4, la Expansión: radio en celdas donde empieza el corrimiento al rojo (0 = no hay) y cuánto crece con el área
uniform vec2 u_pozo;       // Capa 4, el Pozo gravitatorio: cuánto está hundido el centro (0 a 1) y el radio de la pila en celdas
uniform float u_frio;      // Capa 3, Enfriar (el Temple): 0 → 1, la pila se escarcha entera
uniform float u_desgaste;  // Fatiga: 0 al empezar la corrida → 1 (hasta dónde llegan las grietas)
const float L = ${LADO}.0;
const vec3 LUZ = vec3(-0.5, 0.55, 0.67); // arriba a la izquierda (sin normalizar)

vec3 dec(vec4 v) { return v.rgb * v.rgb * 4.0; }
vec4 celda(ivec2 c) { return all(greaterThanEqual(c, ivec2(0))) && all(lessThan(c, ivec2(${LADO}))) ? texelFetch(u_celdas, c, 0) : vec4(0.0); }
// Bloom: mips de la luz. Cerca: el resplandor de cada celda que brilla; lejos: un velo suave.
// La textura de luz mide justo la grilla (el cuadrado que circunscribe la pila llena), sin margen para el halo:
// cortarlo en el borde de la grilla dejaba rectas donde el círculo toca el cuadrado. Afuera se lee la fila del
// borde (CLAMP_TO_EDGE) y cada mip se apaga redondo, a 1,5 texeles suyos del círculo de la pila.
float redondo(vec2 q, float lod) { return 1.0 - smoothstep(0.0, 1.5 * exp2(lod), length(q - L * 0.5) - L * 0.5); }
vec3 halo(vec2 q) {
  if (redondo(q, 5.0) <= 0.0) return vec3(0.0);
  vec2 uv = enGrilla(q) / L;
  return 0.22 * (redondo(q, 1.0) * dec(textureLod(u_luz, uv, 1.0)) + redondo(q, 2.0) * dec(textureLod(u_luz, uv, 2.0)))
       + 0.07 * (redondo(q, 3.5) * dec(textureLod(u_luz, uv, 3.5)) + redondo(q, 5.0) * dec(textureLod(u_luz, uv, 5.0)));
}
// Zoom, fuera del foco: la pila desenfocada (un mip de las celdas, de unos 8 px CSS de grano) y su cobertura
// (el alfa de la luz es 1 adentro de la pila). Sin relieve: una luz pareja.
vec4 lejos(vec2 q) {
  vec2 uv = enGrilla(q) / L;
  float lod = clamp(log2(8.0 * u_dpr / u_escala), 1.0, 6.0);
  vec4 l = textureLod(u_luz, uv, lod);
  return vec4(dec(textureLod(u_celdas, uv, lod)) * 0.75 + 0.5 * dec(l), l.a) * redondo(q, lod); // la luz a la mitad: un destello no tapa la interfaz
}
// Comprime suave lo que pasa de 0,8 según el canal más alto, sin cambiar el tono: por canal, un ámbar brillante
// se iba a amarillo y un coral a rosa (lo "pastel").
vec3 hombro(vec3 x) {
  float m = max(max(x.r, x.g), x.b);
  return m > 0.8 ? x * (0.8 + 0.2 * (1.0 - exp(-(m - 0.8) / 0.2))) / m : x;
}

// La arena en el punto q (en celdas): color ya multiplicado por su cobertura, y la cobertura (0 = fondo).
vec4 arenaEn(vec2 q) {
  Lugar l = lugarDe(q);
  ivec2 c = l.c;
  vec2 f = l.f; // posición dentro de la celda
  vec4 v = celda(c);
  if (v.a <= 0.0) return vec4(0.0);
  float h = v.a * 4.0 - 1.0;
  float b = u_brillo[int(h + 0.5)];
  float forma = smoothstep(4.0, 14.0, u_escala / u_dpr); // celdas grandes (en px CSS): relieve dentro de la celda
  // Las cuatro vecinas, leídas una vez (relieve y contorno). Afuera de la pila la altura cuenta como la propia,
  // así el contorno no hace un barranco con su franja de luz.
  float al = celda(vecina(l, -1, 0)).a, ar = celda(vecina(l, 1, 0)).a, ad = celda(vecina(l, 0, -1)).a, au = celda(vecina(l, 0, 1)).a;
  float hl = al > 0.0 ? al * 4.0 - 1.0 : h, hr = ar > 0.0 ? ar * 4.0 - 1.0 : h;
  float hd = ad > 0.0 ? ad * 4.0 - 1.0 : h, hu = au > 0.0 ? au * 4.0 - 1.0 : h;
  // Celdas chicas: una pendiente por celda (nítida, sin mezclar vecinas).
  vec2 pend = -vec2(hr - hl, hu - hd) * 0.18;
  // Celdas grandes: bisel solo en los bordes que bajan hacia una vecina, más un domo leve: volumen con borde definido.
  vec2 borde = smoothstep(0.3, 0.5, abs(f));
  vec2 bisel = vec2(f.x > 0.0 ? h - hr : hl - h, f.y > 0.0 ? h - hu : hd - h) * borde * 0.55 + f * 0.35;
  vec3 N = normalize(vec3(l.m * mix(pend, bisel, forma), 1.0));
  float dif = max(dot(N, normalize(LUZ)), 0.0);
  if (u_cielo > 0.0) {
    // Sin sol ni mica: el grano es un domo que brilla en el medio, con el lado que mira al centro más claro y negro entre granos.
    vec2 dc = (L * 0.5 - q) / (L * 0.5);
    float cara = pow(max(dot(N, normalize(vec3(dc * 1.2, 1.0))), 0.0), 2.0);
    float domo = mix(1.0, 0.1 + 1.9 * exp(-dot(f, f) * 11.0), forma);
    float orilla = step(al, 0.0) + step(ar, 0.0) + step(ad, 0.0) + step(au, 0.0), k = 1.0 - 0.6 * min(orilla, 1.0);
    return vec4((dec(v) * cara * domo * 1.1 + 0.35 * dec(texelFetch(u_luz, c, 0)) * domo) * k, k);
  }
  // Grano fino de 1 px CSS, más marcado con celdas grandes para no ensuciar el dibujo con celdas de 1 px.
  float gr = hash(floor(gl_FragCoord.xy / max(1.0, floor(u_dpr))));
  vec3 alb = dec(v) * (1.0 + (gr - 0.5) * (0.06 + 0.16 * forma));
  // Con el brillo alto la luz de afuera pesa menos: manda la de adentro.
  vec3 arena = alb * mix(0.3 + 0.9 * dif, 0.8, 0.3 * b);
  float mica = u_destello * step(0.994, gr) * (0.5 + 0.5 * sin(u_ahora * 1.7 + hash(gl_FragCoord.yx) * 40.0)) * dif;
  // Lo que emite la celda, más fuerte en el centro del grano cuando las celdas son grandes.
  vec3 em = dec(texelFetch(u_luz, c, 0)) * mix(1.0, 0.35 + 1.1 * exp(-dot(f, f) * 6.0), forma);
  // Contorno limpio: la fila del borde (sobre los lados rectos de la pila es una barra de un solo color) se funde
  // a medias con el fondo.
  float afuera = step(al, 0.0) + step(ar, 0.0) + step(ad, 0.0) + step(au, 0.0);
  float w = 1.0 - 0.6 * min(afuera, 1.0);
  return vec4((arena + em + mica * (0.3 + 0.7 * alb)) * w, w);
}

// SPEC_CAPA1 §8: cada Defecto deforma la pila. q en celdas; d desde el centro.
float ruido(vec2 x) {
  vec2 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
// Bordes de Voronoi (celdas de 1 en q): 1 sobre la grieta, 0 lejos. ancho: medio ancho en unidades de q.
float grietaEn(vec2 q, float ancho) {
  vec2 i = floor(q), f = fract(q);
  float d1 = 8.0, d2 = 8.0;
  for (int y = -1; y <= 1; y++)
    for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(x, y), pt = o + vec2(hash(i + o), hash(i + o + 17.0)) - f;
      float d = dot(pt, pt);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
  return 1.0 - smoothstep(0.0, ancho, sqrt(d2) - sqrt(d1));
}

// Las skins se mueven con t = u_ahora × u_destello: con "Reducir destellos" quedan quietas (y con ahorro no se redibujan).
// Dislocación: el plano de deslizamiento (y su dirección); Macla: el plano de macla (inclinado: la pila ya es simétrica en los ejes).
float planoDesliz(vec2 d) { return d.y - 0.18 * d.x; }
const vec2 DESLIZ_T = vec2(0.9842, 0.1771);
const vec2 MACLA_N = vec2(0.9397, -0.342); // normal del plano de macla (70°)
float planoMacla(vec2 d) { return dot(d - vec2(L * 0.06, 0.0), MACLA_N); }
// Medio ancho de la franja corrida de la Dislocación, en celdas: al menos ~14 px CSS.
float franja() { return max(10.0, 14.0 * u_dpr / u_escala); }
// Frontera e Inclusión: distancias (F1, F2) a los puntos de una grilla de Voronoi de paso s celdas; id: la celda del más cercano.
vec2 voro(vec2 x, float s, out vec2 id) {
  vec2 i = floor(x / s), f = x / s - i, r = vec2(8.0);
  id = i;
  for (int y = -1; y <= 1; y++)
    for (int z = -1; z <= 1; z++) {
      vec2 o = vec2(z, y), pt = o + vec2(hash(i + o), hash(i + o + 31.0)) - f;
      float e = length(pt);
      if (e < r.x) { r = vec2(e, r.x); id = i + o; } else if (e < r.y) r.y = e;
    }
  return r * s;
}
// El Pozo: el centro se hunde, así que se ve más lejos (las celdas, más chicas y juntas) y le llega menos luz.
float hondo(vec2 d) { float s = 0.34 * u_pozo.y; return u_pozo.x * exp(-dot(d, d) / (2.0 * s * s)); }
vec2 hunde(vec2 q) { vec2 d = q - L * 0.5; return u_pozo.x > 0.0 ? L * 0.5 + d * (1.0 + 1.3 * hondo(d)) : q; }
vec2 deforma(vec2 q) {
  vec2 d = q - L * 0.5;
  float t = u_ahora * u_destello;
  if (u_defecto == 2) { // una franja de granos corrida a lo largo del plano, que se mece apenas
    float B = franja();
    if (abs(planoDesliz(d)) < B) return q - DESLIZ_T * (B * 1.3 + 1.5 * sin(t * 0.7));
  }
  if (u_defecto == 3) { float k = planoMacla(d); if (k > 0.0) return q - 2.0 * k * MACLA_N; } // espejo
  if (u_defecto == 8) // vidrio: los granos se ven refractados, con una onda lenta
    return q + (vec2(ruido(q * 0.045), ruido(q * 0.045 + 17.0)) - 0.5) * 5.0 + vec2(0.8 * sin(t * 0.6 + q.y * 0.05), 0.0);
  return q;
}
// Lo que se pinta encima de la arena (k: la skin, SKIN_DEFECTO). a: la arena del píxel.
vec3 marcaDefecto(int k, vec3 col, vec3 fondo, vec4 a, vec2 q) {
  vec2 d = q - L * 0.5;
  float t = u_ahora * u_destello;
  // Las marcas se leen con cualquier paleta y zoom: un núcleo oscuro con un borde claro (contraste en los dos sentidos), de
  // al menos ~2,5 px CSS y nunca más finas que media celda.
  float px = u_dpr / u_escala; // celdas por px CSS
  float w = max(0.5, 2.5 * px);
  vec3 luz = vec3(0.85, 0.95, 1.0);
  float lum = dot(col, vec3(0.3, 0.55, 0.15));
  if (k == 1) { // Vacancia: huecos sueltos entre los granos (de hasta ~12 px CSS) que se abren y cierran; el violeta asoma del fondo
    float g = max(4.0, 14.0 * px);
    vec2 id = floor(q / g);
    float h = hash(id + 3.7);
    if (h < 0.12) {
      vec2 c = (id + 0.5 + (vec2(hash(id + 11.0), hash(id + 23.0)) - 0.5) * 0.3) * g;
      float r = length(q - c) / g;
      float R = (0.25 + 0.2 * hash(id + 7.0)) * smoothstep(-0.4, 0.7, sin(t * (0.5 + 0.7 * hash(id + 5.0)) + h * 70.0));
      float wr = max(0.07, px / g);
      float hueco = (1.0 - smoothstep(R - wr, R, r)) * step(0.04, R);
      float borde = exp(-abs(r - R) / wr) * step(0.04, R) * (1.0 - hueco);
      col = mix(col, fondo * 0.1 + u_colorP[1] * 0.35 * (1.0 - r / max(R, 0.01)), hueco * a.a);
      col = mix(col, luz, 0.55 * borde * a.a);
    }
  } else if (k == 2) { // Dislocación: los filos de la franja corrida, claros con sombra afuera, y un brillo que la recorre
    float B = franja(), k = abs(planoDesliz(d)) - B;
    float linea = 1.0 - smoothstep(w * 0.35, w * 0.7, abs(k));
    float sombra = (1.0 - smoothstep(0.0, w * 2.0, k)) * step(0.0, k) * (1.0 - linea);
    float s = dot(d, DESLIZ_T), paso = mod(t * 25.0, L * 1.6) - L * 0.8;
    float dentro = step(k, 0.0) * a.a;
    col = mix(col, col * vec3(0.6, 0.75, 0.95), 0.6 * dentro);
    col = mix(col, fondo * 0.2, 0.8 * sombra * a.a);
    col = mix(col, vec3(0.75, 0.9, 1.0) * (0.4 + lum), 0.55 * linea * a.a);
    col += vec3(0.55, 0.85, 1.0) * 0.35 * exp(-pow((s - paso) / 30.0, 2.0)) * dentro;
  } else if (k == 3) { // Macla: la mitad espejada un poco más fría, una costura de luz que late y una chispa que la recorre
    float ks = planoMacla(d), k = abs(ks);
    if (ks > 0.0) col = mix(col, dot(col, vec3(0.3, 0.55, 0.15)) * vec3(0.75, 1.0, 1.35), 0.55 * a.a);
    float linea = 1.0 - smoothstep(w * 0.35, w * 0.7, k);
    float pulso = 0.7 + 0.3 * sin(t * 1.4);
    float s = dot(d, vec2(0.342, 0.9397)), chispa = exp(-pow((s - (fract(t * 0.07) * 2.0 - 1.0) * L * 0.6) / 14.0, 2.0)) * step(0.001, t);
    col = mix(col, luz, 0.3 * linea * a.a);
    col += vec3(0.6, 0.85, 1.0) * (0.3 * pulso + 0.8 * chispa) * exp(-k / (w * 12.0)) * a.a;
  } else if (k == 4) { // Impureza: granos sueltos de otro color (óxido, musgo, pizarra), más en grumos, que titilan apenas
    float g = max(2.0, 5.0 * px);
    vec2 id = floor(q / g);
    float p = 0.06 + 0.35 * smoothstep(0.6, 0.75, ruido(q * 0.04 + 3.0));
    float h = hash(id + 9.1);
    if (h < p) {
      float k = floor(hash(id + 2.3) * 3.0);
      vec3 c = k < 1.0 ? vec3(0.03, 0.08, 0.45) : k < 2.0 ? vec3(0.02, 0.02, 0.025) : vec3(0.02, 0.3, 0.26); // cobalto, carbón, turquesa
      float grano = 1.0 - smoothstep(0.36, 0.48, length(fract(q / g) - 0.5));
      float brillo = 1.0 + 0.25 * sin(t * (0.8 + hash(id + 4.0)) + h * 50.0);
      col = mix(col, c * (0.6 + 1.5 * lum) * brillo, grano * a.a);
    }
  } else if (k == 5) { // Fatiga: grietas finas que salen del centro y llegan más lejos con el desgaste; las puntas laten
    float r = length(d), ang = atan(d.y, d.x), n = 10.0, ext = 0.12 + 0.88 * u_desgaste;
    float wf = max(0.5, 1.8 * px), grieta = 0.0, punta = 0.0;
    float s0 = floor(ang / 6.2832 * n);
    for (int i = -1; i <= 1; i++) {
      float s = s0 + float(i);
      float th = (s + 0.5 + 0.5 * (hash(vec2(s, 1.0)) - 0.5)) * 6.2832 / n + 0.12 * sin(r * 0.04 + s) + 0.05 * sin(r * 0.13 + s * 2.0);
      float len = L * 0.5 * ext * (0.55 + 0.45 * hash(vec2(s, 2.0))) * (1.0 + 0.03 * sin(t * 0.5 + s));
      float dist = r * abs(sin(ang - th)) + step(cos(ang - th), 0.0) * 1e4;
      float ww = wf * (1.0 - 0.6 * min(r / len, 1.0));
      grieta = max(grieta, (1.0 - smoothstep(ww * 0.5, ww, dist)) * (1.0 - smoothstep(len * 0.85, len, r)));
      punta = max(punta, exp(-length(vec2(dist, r - len)) / 5.0) * (0.6 + 0.4 * sin(t * 2.0 + s)));
    }
    grieta = max(grieta, 0.6 * grietaEn(q / 22.0, max(0.04, px / 22.0)) * (1.0 - smoothstep(0.55, 0.7, r / (L * 0.5 * ext))));
    col = mix(col, fondo * 0.08, grieta * a.a);
    col += vec3(0.9, 0.35, 0.25) * (0.25 * grieta + 0.5 * punta) * a.a;
  } else if (k == 6) { // Frontera: zonas con su patrón (rayas, puntos, cuadrícula) que se corre lento, y bordes duros que brillan
    vec2 id;
    vec2 v = voro(q, 60.0, id);
    float k = floor(hash(id + 5.0) * 4.0), per = max(3.0, 6.0 * px), an = hash(id + 8.0) * 3.1416;
    vec2 dir = vec2(cos(an), sin(an)), qq = q + dir * t * 1.5;
    float s;
    if (k < 1.0) s = 0.5 + 0.5 * sin(dot(qq, dir) * 6.2832 / per);
    else if (k < 2.0) s = 1.0 - smoothstep(0.2, 0.3, length(fract(qq / per) - 0.5));
    else if (k < 3.0) { vec2 f = abs(fract(qq / per) - 0.5); s = step(0.35, max(f.x, f.y)); }
    else s = 0.5 + 0.5 * sin(dot(qq, vec2(-dir.y, dir.x)) * 6.2832 / (per * 2.0));
    col *= mix(vec3(1.0), (0.72 + 0.45 * s) * mix(vec3(1.1, 0.95, 0.85), vec3(0.9, 1.0, 1.12), hash(id + 1.0)), a.a);
    float e = v.y - v.x;
    col = mix(col, fondo * 0.2, (1.0 - smoothstep(w * 0.6, w * 1.4, e)) * a.a);
    col += luz * 0.35 * exp(-max(0.0, e - w * 1.4) / w) * step(w * 0.6, e) * (0.6 + 0.4 * sin(t * 1.1 + hash(id) * 6.3)) * a.a;
  } else if (k == 7) { // Inclusión: burbujas atrapadas que suben lento, con reflejo arriba y sombra abajo
    float s = 46.0;
    vec2 qq = q + 13.0 - vec2(0.0, t * 3.0), id;
    voro(qq, s, id);
    vec2 o = qq - (id + vec2(hash(id), hash(id + 31.0))) * s;
    float h = hash(id + 4.0), rb = s * (0.08 + 0.17 * h) * (1.0 + 0.05 * sin(t * 2.0 + h * 30.0));
    float b = length(o) - rb, dentro = 1.0 - smoothstep(-w, 0.0, b);
    float sombra = exp(-max(0.0, b) / (rb * 0.4)) * smoothstep(0.0, -0.6, o.y / rb) * (1.0 - dentro);
    col *= 1.0 - 0.35 * sombra * a.a;
    col = mix(col, fondo * 0.5 + col * 0.25, dentro * a.a);
    col += vec3(0.8, 0.95, 1.0) * 0.6 * exp(-dot(o / rb - vec2(-0.35, 0.4), o / rb - vec2(-0.35, 0.4)) * 18.0) * dentro * a.a;
    col += vec3(0.55, 0.85, 1.0) * 0.45 * exp(-abs(b) / w) * a.a;
  } else if (k == 8) { // Vidrio: sin color y medio transparente, borde frío y un reflejo que barre en diagonal
    col = mix(col, mix(lum * vec3(0.8, 0.95, 1.1), fondo * 1.5, 0.3), 0.9 * a.a);
    float f = textureLod(u_luz, enGrilla(q) / L, 2.0).a * redondo(q, 2.0);
    col += vec3(0.6, 0.8, 1.0) * 0.25 * smoothstep(0.0, 0.6, 1.0 - f) * a.a;
    float x = (d.x + d.y) / (L * 0.7071), c = u_destello > 0.0 ? mix(-1.6, 1.6, fract(t / 9.0)) : 0.35;
    col += vec3(0.7, 0.85, 1.0) * 0.35 * (exp(-pow((x - c) / 0.06, 2.0)) + 0.5 * exp(-pow((x - c - 0.12) / 0.025, 2.0))) * a.a;
  }
  return col;
}

// Carga 5 fundida (pulido/defectos_giro.md): vetas de metal fundido que laten sobre la arena y el borde al rojo.
vec3 fundidaEn(vec3 col, vec4 a, vec2 q) {
  float px = u_dpr / u_escala, t = u_ahora * u_destello;
  float v = grietaEn(q / 24.0, max(0.08, 2.5 * px / 24.0));
  float f = textureLod(u_luz, enGrilla(q) / L, 2.0).a * redondo(q, 2.0);
  float borde = smoothstep(0.0, 0.6, 1.0 - f);
  float late = 0.7 + 0.3 * sin(t * 1.6 + q.x * 0.02);
  float lum = dot(col, vec3(0.3, 0.55, 0.15));
  col = mix(col, lum * vec3(0.5, 0.14, 0.05), 0.65 * u_fundida * a.a); // la arena, una costra al rojo oscuro
  vec3 lava = mix(vec3(1.6, 0.35, 0.04), vec3(2.2, 1.4, 0.5), v);
  return col + lava * (0.9 * v * late + 0.45 * borde) * u_fundida * a.a;
}

// SPEC_CAPA1 §9: escarcha en el borde de la pila. La cobertura desenfocada (alfa de la luz, 1 adentro) baja cerca del
// borde: adentro, una franja fina que blanquea apenas la arena; afuera, un ribete de cristales. Más espesor, más ancho.
// Con Reducir destellos los cristales no titilan.
vec3 escarchaEn(vec3 col, vec4 a, vec2 q) {
  float lod = mix(1.0, 3.5, u_escarcha);
  float f = textureLod(u_luz, enGrilla(q) / L, lod).a * redondo(q, lod);
  float adentro = (1.0 - f) * a.a, afuera = f * (1.0 - a.a);
  float brillo = hash(floor(q * 0.5)) * (0.75 + 0.25 * sin(u_ahora * 1.3 * u_destello + hash(floor(q)) * 6.3));
  vec3 hielo = vec3(0.62, 0.85, 1.0);
  col = mix(col, hielo * 0.9, 0.45 * u_escarcha * smoothstep(0.0, 0.6, adentro));
  return col + hielo * 0.16 * u_escarcha * smoothstep(0.05, 0.5, afuera) * (0.5 + brillo);
}

// Capa 3, Enfriar (pulido/calor_temple.md 3): la arena se aclara hacia el hielo y le salen cristales sueltos que titilan
// (quietos con Reducir destellos). Las brasas de las celdas se apagan solas con la Temperatura (u_calor de la pasada de celdas).
vec3 frioEn(vec3 col, vec4 a, vec2 q) {
  vec3 hielo = mix(vec3(0.62, 0.85, 1.0), vec3(0.5), u_cielo);
  float lum = dot(col, vec3(0.3, 0.55, 0.15)), h = hash(floor(q * 0.7));
  float cristal = step(0.9, h) * (0.6 + 0.4 * sin(u_ahora * 1.7 * u_destello + h * 6.3));
  return mix(col, hielo * (0.4 + 0.75 * lum), 0.72 * u_frio * a.a) + hielo * 0.45 * u_frio * cristal * a.a;
}

// Los fondos (Ajustes > Aspecto): oscuros y quietos o casi, para no competir con la pila. p: px desde el centro.
vec3 fondoEn(vec2 p) {
  if (u_fondo == 7) return vec3(0.0); // Vacío
  float r = length((p / u_tam.y) * vec2(0.85, 1.0) - vec2(0.0, 0.04));
  float vin = 1.0 - 0.55 * smoothstep(0.6, 1.25, r);
  vec2 css = p / u_dpr;
  vec2 uv = gl_FragCoord.xy / u_tam.y; // y desde abajo, en altos de pantalla
  if (u_fondo == 1) { // Arena seca: marrón muy oscuro y granulado, granos de 3 px CSS con algunos más grandes y claros
    vec2 g3 = floor(css / 3.0), g7 = floor(css / 7.0 + 0.37);
    float n = 0.45 + 0.9 * hash(g3) + 0.35 * step(0.82, hash(g7 + 17.0)) * hash(g7);
    return vec3(0.0105, 0.0064, 0.0034) * n * vin;
  }
  if (u_fondo == 3) { // Desierto de noche: dos dunas en silueta y estrellas tenues
    vec3 c = mix(vec3(0.010, 0.010, 0.028), vec3(0.002, 0.002, 0.006), clamp(uv.y, 0.0, 1.0));
    c += 0.025 * step(0.9985, hash(floor(gl_FragCoord.xy / (2.0 * u_dpr))));
    float d1 = 0.24 + 0.05 * sin(uv.x * 3.1 + 1.0) + 0.02 * sin(uv.x * 7.3);
    float d2 = 0.15 + 0.04 * sin(uv.x * 4.7 + 3.0) + 0.015 * sin(uv.x * 11.0 + 0.5);
    float aa = 1.5 / u_tam.y;
    c = mix(c, vec3(0.0040, 0.0028, 0.0020), smoothstep(d1 + aa, d1 - aa, uv.y));
    return mix(c, vec3(0.0013, 0.0010, 0.0008), smoothstep(d2 + aa, d2 - aa, uv.y));
  }
  if (u_fondo == 5) // Hielo: azul helado con grietas finas (bordes de Voronoi de unos 90 px CSS)
    return (mix(vec3(0.010, 0.022, 0.045), vec3(0.002, 0.005, 0.012), smoothstep(0.0, 0.8, r)) + vec3(0.018, 0.035, 0.06) * grietaEn(css / 90.0, 0.015)) * vin;
  if (u_fondo == 8) { // Grietas (fin de la Capa 2): hielo oscuro con grietas grandes por las que sale un calor de brasas, más fuerte abajo
    float g = grietaEn(css / 160.0, 0.03), calor = 0.5 + 0.5 * smoothstep(0.9, 0.0, uv.y);
    return (mix(vec3(0.008, 0.016, 0.034), vec3(0.002, 0.004, 0.010), smoothstep(0.0, 0.8, r)) + vec3(0.07, 0.022, 0.004) * g * calor) * vin
      + vec3(0.02, 0.005, 0.0) * smoothstep(0.5, 0.0, uv.y);
  }
  if (u_fondo == 9) { // Témpano: azul hondo con capas de hielo horizontales, más claro arriba
    float capas = smoothstep(0.92, 1.0, fract(uv.y * 14.0 + 0.04 * sin(uv.x * 5.0 + floor(uv.y * 14.0))));
    return (mix(vec3(0.004, 0.010, 0.022), vec3(0.016, 0.034, 0.062), clamp(uv.y, 0.0, 1.0)) + vec3(0.01, 0.022, 0.036) * capas) * vin;
  }
  if (u_fondo == 11) { // Rescoldo («A fuego lento»): ceniza casi negra con carbones que apenas respiran (quietos con Reducir destellos)
    float g = grietaEn(css / 60.0, 0.05), t = u_ahora * u_destello;
    float vivo = smoothstep(0.55, 1.0, hash(floor(css / 180.0))) * (0.8 + 0.2 * sin(t * 0.5 + 6.283 * hash(floor(css / 180.0) + 5.0)));
    return (mix(vec3(0.011, 0.008, 0.008), vec3(0.003, 0.002, 0.002), smoothstep(0.0, 0.8, r)) + vec3(0.075, 0.014, 0.002) * g * (0.25 + vivo) * smoothstep(1.1, 0.1, uv.y)) * vin;
  }
  // Noche: azul noche (#07080F), un poco más claro e índigo en el centro, esquinas casi negras. Base de los demás.
  vec3 col = mix(vec3(0.0110, 0.0125, 0.0330), vec3(0.0021, 0.0024, 0.0048), smoothstep(0.0, 0.75, r)) * vin;
  if (u_fondo == 2) { // Papel milimetrado: líneas cada 8 px CSS, más marcadas cada 40
    vec2 g = abs(fract(css / 8.0 + 0.5) - 0.5) * 8.0, G = abs(fract(css / 40.0 + 0.5) - 0.5) * 40.0;
    float l = 0.45 * max(1.0 - min(g.x, g.y) * u_dpr, 0.0) + max(1.0 - min(G.x, G.y) * u_dpr, 0.0);
    col += vec3(0.005, 0.008, 0.018) * l * vin;
  } else if (u_fondo == 4) { // Fractal: la pila llena, muy tenue, cubriendo la pantalla
    vec2 q = p * L / length(u_tam) + L * 0.5;
    int h = int(texelFetch(u_fondoPila, clamp(lugarDe(q).c, ivec2(0), ivec2(${LADO - 1})), 0).r * 255.0 + 0.5);
    if (h > 0) col += u_colorP[min(h - 1, 3)] * 0.035 * vin;
  } else if (u_fondo == 6) { // Aurora: bandas verde y violeta que ondulan muy lento (quietas con Reducir destellos)
    float t = u_ahora * u_destello;
    float w = 0.08 * sin(uv.x * 2.3 + t * 0.07) + 0.03 * sin(uv.x * 5.1 - t * 0.05);
    float b1 = exp(-pow((uv.y - 0.74 - w) / 0.08, 2.0)), b2 = exp(-pow((uv.y - 0.6 + 0.7 * w) / 0.06, 2.0));
    col += (vec3(0.003, 0.026, 0.014) * b1 + vec3(0.018, 0.005, 0.032) * b2) * (0.8 + 0.2 * sin(uv.x * 9.0 + t * 0.1));
  } else if (u_fondo == 10) { // Brasas: calor desde abajo y partículas que suben despacio (quietas con Reducir destellos)
    col += vec3(0.022, 0.0045, 0.0008) * exp(-uv.y / 0.28);
    float t = u_ahora * u_destello;
    for (int i = 0; i < 2; i++) {
      float lado = i == 0 ? 22.0 : 37.0; // dos capas: celdas en px CSS y velocidad distintas
      vec2 q = vec2(css.x + 4.0 * sin(css.y * 0.03 + t * 0.4 + float(i) * 2.0), css.y - t * (i == 0 ? 6.0 : 11.0)) / lado;
      vec2 g = floor(q);
      float r = hash(g + float(i) * 31.0);
      if (r > 0.86) {
        vec2 d = (fract(q) - 0.5 - 0.5 * (vec2(hash(g + 3.0), hash(g + 7.0)) - 0.5)) * lado;
        col += vec3(0.42, 0.11, 0.012) * (r - 0.86) * 7.0 * smoothstep(1.7, 0.4, length(d)) * (1.0 - 0.6 * smoothstep(0.1, 0.95, uv.y));
      }
    }
  }
  return col;
}

void main() {
  vec2 p = gl_FragCoord.xy - 0.5 * u_tam - vec2(0.0, u_centroY);
  // El fondo (no la pila) se difumina hacia el de la página (#07080F) en los 3 rem de arriba y de abajo del canvas: en el
  // celular la región de la pila es una franja, y sin esto el fondo elegido se cortaba de golpe contra la Energía y la tienda.
  float bc = min(gl_FragCoord.y, u_tam.y - gl_FragCoord.y);
  vec3 col = mix(mix(vec3(0.0021, 0.0024, 0.0048), vec3(0.0013), u_cielo), fondoEn(p), smoothstep(0.0, 48.0 * u_dpr, bc));

  // Con la pila alejada (menos de ~2,5 px por celda) varias celdas caen en un píxel: se promedian u_ss × u_ss
  // muestras para que el centro no titile como ruido. Con celdas grandes, una sola: nítida.
  vec2 q = hunde(p / u_escala + L * 0.5);
  // Zoom: 0 dentro del foco, 1 afuera, con un borde suave.
  float m = u_foco > 0.0 ? smoothstep(u_foco, u_foco * 1.3, length(p)) : 0.0;
  vec3 fondo = col;
  // Rendimiento: fuera del círculo inscrito de la grilla no hay arena (borde circular, pila.ts) y no se muestrea.
  // En pantallas anchas las esquinas son más de la mitad de los píxeles. El margen cubre el corrimiento de las muestras.
  if (m < 1.0 && length(q - L * 0.5) < L * 0.5 + 2.0 + 1.0 / u_escala) {
    vec4 a = vec4(0.0);
    float n = float(u_ss);
    for (int i = 0; i < u_ss; i++)
      for (int j = 0; j < u_ss; j++)
        a += arenaEn(deforma(hunde((p + (vec2(i, j) + 0.5) / n - 0.5) / u_escala + L * 0.5)));
    a /= n * n;
    if (u_pozo.x > 0.0) a.rgb *= 1.0 - 0.55 * hondo(p / u_escala);
    if (u_rojo.x > 0.0) {
      vec2 lejosDe = (q - L * 0.5) / u_rojo.x;
      float rinde = pow(10.0, -max(0.0, dot(lejosDe, lejosDe) - 1.0) * u_rojo.y); // 1 / (1 + z)
      a.rgb = mix(a.rgb, dot(a.rgb, vec3(0.3, 0.6, 0.1)) * vec3(1.5, 0.28, 0.1), 1.0 - rinde) * mix(0.45, 1.0, rinde);
    }
    col = col * (1.0 - a.a) + a.rgb;
    if (u_defecto > 0) col = marcaDefecto(u_defecto, col, fondo, a, q);
    if (u_defecto2 > 0) col = marcaDefecto(u_defecto2, col, fondo, a, q);
    if (u_fundida > 0.0) col = fundidaEn(col, a, q);
    if (u_escarcha > 0.0) col = escarchaEn(col, a, q);
    if (u_frio > 0.0) col = frioEn(col, a, q);
  }
  // El halo y la pila desenfocada se apagan antes del borde del canvas (en móvil no llega al borde de la ventana).
  vec2 e = min(gl_FragCoord.xy, u_tam - gl_FragCoord.xy);
  float borde = smoothstep(0.0, 0.08 * min(u_tam.x, u_tam.y), min(e.x, e.y));
  vec3 h = halo(q) * borde;
  col += h;
  if (m > 0.0) {
    // Zoom, fuera del foco: desenfocada y más oscura.
    vec4 b = lejos(q);
    col = mix(col, fondo * (1.0 - b.a) + (b.rgb * borde + h) * 0.3, m);
  }
  col = hombro(col);
  // A sRGB, con un poco de ruido para que el degradado del fondo no haga escalones.
  col = mix(col * 12.92, 1.055 * pow(col, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, col));
  col += (hash(gl_FragCoord.xy + fract(u_ahora) * 97.0) - 0.5) / 255.0;
  if (u_fundido > 0.0) col = mix(col, texelFetch(u_viejo, ivec2(gl_FragCoord.xy), 0).rgb, u_fundido);
  o = vec4(col, 1.0);
}`

type Uniformes = Record<string, WebGLUniformLocation | null>

export class Lienzo {
  readonly gl: WebGL2RenderingContext | null
  private progCeldas: WebGLProgram | null = null
  private progPantalla: WebGLProgram | null = null
  private uniC: Uniformes = {}
  private uniP: Uniformes = {}
  private fbo: WebGLFramebuffer | null = null

  /** I7: el contexto volvió después de perderse; lo dibujado se sube de nuevo (PilaVisual). */
  alRestaurar?: () => void
  private valores = { geometria: 'cruz' as Geometria, colores: COLORES_PILA, destello: 1, fuerza: 1, efecto: 0, fondo: 'noche', fondoPila: null as Uint8Array | null, defecto: 0, defecto2: 0, fundida: 0, desgaste: 0, escarcha: 0, frio: 0, pozo: [0, 1] as [number, number], rojo: [0, 0] as [number, number], cielo: 0, calor: 0, estela: [1, 0] as [number, number] }

  constructor(readonly canvas: HTMLCanvasElement | OffscreenCanvas) {
    this.gl = canvas.getContext('webgl2', { alpha: false, antialias: false }) as WebGL2RenderingContext | null
    if (!this.gl) {
      console.error('WebGL2 no disponible: la pila no se dibuja')
      return
    }
    // Driver, cambio de GPU, celular que vuelve de segundo plano: sin preventDefault el contexto no vuelve nunca.
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault())
    canvas.addEventListener('webglcontextrestored', () => {
      this.armar()
      this.alRestaurar?.()
    })
    this.armar()
  }

  /** Programas, texturas y uniformes: al crear y al recuperar el contexto. */
  private armar() {
    const gl = this.gl!
    const programa = (frag: string, nombres: string[], uni: Uniformes) => {
      const prog = gl.createProgram()
      for (const [tipo, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]] as const) {
        const sh = gl.createShader(tipo)!
        gl.shaderSource(sh, src)
        gl.compileShader(sh)
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? 'shader')
        gl.attachShader(prog, sh)
      }
      gl.linkProgram(prog)
      for (const u of nombres) uni[u] = gl.getUniformLocation(prog, u)
      return prog
    }
    this.progCeldas = programa(FRAG_CELDAS, ['u_alturas', 'u_derrumbe', 'u_ahora', 'u_destello', 'u_brillo', 'u_color', 'u_efecto', 'u_fuerza', 'u_prevC', 'u_prevL', 'u_suave', 'u_calor', 'u_estela', 'u_geo'], this.uniC)
    this.progPantalla = programa(FRAG_PANTALLA, ['u_celdas', 'u_luz', 'u_tam', 'u_escala', 'u_ahora', 'u_destello', 'u_dpr', 'u_brillo', 'u_ss', 'u_viejo', 'u_fundido', 'u_foco', 'u_fondo', 'u_fondoPila', 'u_colorP', 'u_defecto', 'u_defecto2', 'u_fundida', 'u_desgaste', 'u_escarcha', 'u_frio', 'u_pozo', 'u_rojo', 'u_cielo', 'u_centroY', 'u_geo'], this.uniP)
    gl.bindVertexArray(gl.createVertexArray())
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1) // 513 no es múltiplo de 4
    const textura = (unidad: number, interno: number, niveles = 1) => {
      const t = gl.createTexture()
      gl.activeTexture(gl.TEXTURE0 + unidad)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texStorage2D(gl.TEXTURE_2D, niveles, interno, LADO, LADO)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, niveles > 1 ? gl.LINEAR_MIPMAP_LINEAR : gl.NEAREST)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, niveles > 1 ? gl.LINEAR : gl.NEAREST)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      return t
    }
    textura(0, gl.R8) // alturas: quedan atadas a su unidad
    textura(1, gl.R32F) // instante del último derrumbe
    const celdas = textura(2, gl.RGBA8, NIVELES) // con mipmaps: la pila desenfocada fuera del foco (zoom)
    const luz = textura(3, gl.RGBA8, NIVELES) // queda atada a la unidad 3 para generar sus mipmaps
    this.fbo = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, celdas, 0)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, luz, 0)
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1])
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.activeTexture(gl.TEXTURE4)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, null)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    textura(5, gl.R8) // la pila llena del fondo Fractal
    textura(6, gl.RGBA8) // color y luz de las celdas en el dibujo anterior (fundido de cada celda)
    textura(7, gl.RGBA8)

    gl.useProgram(this.progCeldas)
    gl.uniform1i(this.uniC.u_alturas, 0)
    gl.uniform1i(this.uniC.u_derrumbe, 1)
    gl.uniform1i(this.uniC.u_prevC, 6)
    gl.uniform1i(this.uniC.u_prevL, 7)
    gl.useProgram(this.progPantalla)
    gl.uniform1i(this.uniP.u_celdas, 2)
    gl.uniform1i(this.uniP.u_luz, 3)
    gl.uniform1i(this.uniP.u_viejo, 4)
    gl.uniform1i(this.uniP.u_fondoPila, 5)
    this.geometria = this.valores.geometria
    this.colores = this.valores.colores
    this.destello = this.valores.destello
    this.fuerza = this.valores.fuerza
    this.efecto = this.valores.efecto
    this.fondo = this.valores.fondo
    this.defecto = this.valores.defecto
    this.defecto2 = this.valores.defecto2
    this.fundida = this.valores.fundida
    this.escarcha = this.valores.escarcha
    this.frio = this.valores.frio
    this.pozo = this.valores.pozo
    this.rojo = this.valores.rojo
    this.cielo = this.valores.cielo
    this.desgaste = this.valores.desgaste
    this.calor = this.valores.calor
    this.estela = this.valores.estela
    if (this.valores.fondoPila) this.fondoPila(this.valores.fondoPila)
  }

  /** Dónde se ve cada celda (geometriaGl.ts). */
  set geometria(g: Geometria) {
    this.valores.geometria = g
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progCeldas)
    gl.uniform1i(this.uniC.u_geo, U_GEO[g])
    gl.useProgram(this.progPantalla)
    gl.uniform1i(this.uniP.u_geo, U_GEO[g])
  }

  /** Colores sRGB de cada altura; el shader trabaja en lineal y convierte al final. */
  set colores(p: number[]) {
    this.valores.colores = p
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progCeldas)
    const lineales = p.flatMap((c) => [c >> 16, (c >> 8) & 255, c & 255].map((v) => (v / 255) ** 2.2))
    gl.uniform3fv(this.uniC.u_color, lineales)
    gl.useProgram(this.progPantalla)
    gl.uniform3fv(this.uniP.u_colorP, lineales)
  }

  /** Id de FONDOS (paletas.ts). El Fractal necesita además fondoPila. */
  set fondo(id: string) {
    this.valores.fondo = id
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progPantalla)
    gl.uniform1i(this.uniP.u_fondo, FONDO[id] ?? 0)
  }

  /** La pila llena para el fondo Fractal: por celda, altura + 1 (0 = afuera). */
  fondoPila(celdas: Uint8Array) {
    this.valores.fondoPila = celdas
    const { gl } = this
    if (!gl) return
    gl.activeTexture(gl.TEXTURE5)
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, LADO, LADO, gl.RED, gl.UNSIGNED_BYTE, celdas)
  }

  /** 0 apaga destellos y mica ("Reducir destellos"). */
  set destello(v: number) {
    this.valores.destello = v
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progCeldas)
    gl.uniform1f(this.uniC.u_destello, v)
    gl.useProgram(this.progPantalla)
    gl.uniform1f(this.uniP.u_destello, v)
  }

  /** Fuerza del destello de derrumbe, 0..1 (menos con "Reducir destellos"). */
  set fuerza(v: number) {
    this.valores.fuerza = v
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progCeldas)
    gl.uniform1f(this.uniC.u_fuerza, v)
  }

  /** La skin del Defecto en curso (SKIN_DEFECTO; 0 ninguno). */
  set defecto(n: number) {
    this.valores.defecto = n
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progPantalla)
    gl.uniform1i(this.uniP.u_defecto, n)
  }

  /** Carga 4 combinada: la skin de la pareja, encima de la del Defecto (0 ninguna). */
  set defecto2(n: number) {
    this.valores.defecto2 = n
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progPantalla)
    gl.uniform1i(this.uniP.u_defecto2, n)
  }

  /** Carga 5 fundida: 0 / 1. */
  set fundida(x: number) {
    this.valores.fundida = x
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progPantalla)
    gl.uniform1f(this.uniP.u_fundida, x)
  }

  /** Fatiga: hasta dónde llegan las grietas, 0..1. */
  set desgaste(x: number) {
    this.valores.desgaste = x
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progPantalla)
    gl.uniform1f(this.uniP.u_desgaste, x)
  }

  /** SPEC_CAPA1 §9: espesor visual de la escarcha del borde, 0..1. */
  set escarcha(x: number) {
    this.valores.escarcha = x
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progPantalla)
    gl.uniform1f(this.uniP.u_escarcha, x)
  }

  /** Capa 3, Enfriar: cuánto se escarcha la pila, 0..1. */
  set frio(x: number) {
    this.valores.frio = x
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progPantalla)
    gl.uniform1f(this.uniP.u_frio, x)
  }

  /** Capa 4, el Pozo gravitatorio: [cuánto está hundido el centro, 0..1; radio de la pila en celdas]. */
  set pozo(p: [number, number]) {
    this.valores.pozo = p
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progPantalla)
    gl.uniform2f(this.uniP.u_pozo, p[0], Math.max(1, p[1]))
  }

  /** Capa 4, la Expansión: [radio en celdas donde empieza el rojo (0 = no hay), cuánto crece con el área]. */
  set rojo(r: [number, number]) {
    this.valores.rojo = r
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progPantalla)
    gl.uniform2f(this.uniP.u_rojo, r[0], r[1])
  }

  /** Capa 4: 1 = la arena es de granos de luz. */
  set cielo(x: number) {
    this.valores.cielo = x
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progPantalla)
    gl.uniform1f(this.uniP.u_cielo, x)
  }

  /** Capa 3: la Temperatura actual, 0..1 (0 sin fuego: la pila de siempre). */
  set calor(x: number) {
    this.valores.calor = x
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progCeldas)
    gl.uniform1f(this.uniC.u_calor, x)
  }

  /** Capa 3: [desde, hasta] en segundos de la pila, las celdas de la avalancha grande que dejan estela ([1, 0]: ninguna). */
  set estela(e: [number, number]) {
    this.valores.estela = e
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progCeldas)
    gl.uniform2f(this.uniC.u_estela, e[0], e[1])
  }

  /** Índice en EFECTOS (paletas.ts). */
  set efecto(n: number) {
    this.valores.efecto = n
    const { gl } = this
    if (!gl) return
    gl.useProgram(this.progCeldas)
    gl.uniform1i(this.uniC.u_efecto, n)
  }

  /** Sube los granos de cada celda (si cambiaron) y el segundo del último derrumbe (negativo = nunca, afuera si no tiene granos). */
  subir(alturas: Uint8Array | null, tDerrumbe: Float32Array) {
    const { gl } = this
    if (!gl) return
    if (alturas) {
      gl.activeTexture(gl.TEXTURE0)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, LADO, LADO, gl.RED, gl.UNSIGNED_BYTE, alturas)
    }
    gl.activeTexture(gl.TEXTURE1)
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, LADO, LADO, gl.RED, gl.FLOAT, tDerrumbe)
  }

  /** Lo que está en pantalla queda en u_viejo, para fundirlo con lo próximo. */
  guardarViejo() {
    const { gl, canvas } = this
    if (!gl) return
    gl.activeTexture(gl.TEXTURE4)
    gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGB, 0, 0, canvas.width, canvas.height, 0)
  }

  /** Centro de la pila respecto del centro del canvas, en px reales hacia arriba (PilaVisual: el canvas puede pasar la región de la pila). */
  centroY = 0

  /** px: px reales por celda; fundido: 1 → 0 sobre u_viejo; ahora: segundos (los de tDerrumbe); dpr: px reales por px CSS;
   * foco: radio en px reales del círculo nítido (zoom), 0 = todo nítido; suave: 0..1, cuánto se acerca cada celda a su
   * color nuevo (1 = de golpe). */
  pintar(px: number, brillos: number[], fundido: number, ahora: number, dpr: number, foco = 0, suave = 1) {
    const { gl, canvas, uniC, uniP } = this
    if (!gl || gl.isContextLost()) return
    // Pasada 1: color y luz de cada celda a la grilla, y los mipmaps de la luz para el bloom. Antes, lo del dibujo
    // anterior se copia aparte para fundir cada celda con lo nuevo.
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo)
    if (suave < 1) {
      for (const [k, unidad] of [[0, 6], [1, 7]]) {
        gl.readBuffer(gl.COLOR_ATTACHMENT0 + k)
        gl.activeTexture(gl.TEXTURE0 + unidad)
        gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, LADO, LADO)
      }
      gl.readBuffer(gl.COLOR_ATTACHMENT0)
    }
    gl.viewport(0, 0, LADO, LADO)
    gl.useProgram(this.progCeldas)
    gl.uniform1f(uniC.u_suave, suave)
    gl.uniform1f(uniC.u_ahora, ahora)
    gl.uniform4fv(uniC.u_brillo, brillos)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.activeTexture(gl.TEXTURE3)
    gl.generateMipmap(gl.TEXTURE_2D)
    if (foco) {
      gl.activeTexture(gl.TEXTURE2)
      gl.generateMipmap(gl.TEXTURE_2D)
    }

    // Pasada 2: a pantalla.
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.useProgram(this.progPantalla)
    gl.uniform2f(uniP.u_tam, canvas.width, canvas.height)
    gl.uniform1f(uniP.u_escala, px)
    gl.uniform1f(uniP.u_fundido, fundido)
    gl.uniform1f(uniP.u_foco, foco)
    gl.uniform1f(uniP.u_centroY, this.centroY)
    gl.uniform1i(uniP.u_ss, px < 1 ? 3 : px < 2.5 ? 2 : 1)
    gl.uniform1f(uniP.u_ahora, ahora)
    gl.uniform1f(uniP.u_dpr, dpr)
    gl.uniform4fv(uniP.u_brillo, brillos)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
