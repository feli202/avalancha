// Dónde se ve cada celda según la geometría de la pila, en GLSL: lo mismo que donde() y celdaEn() de grillas.ts. Lo usan el Lienzo y la
// estrella de la Capa 4. En todo, q son celdas de pantalla con la pila centrada en LADO / 2.
import { LADO } from './pila'
import type { Geometria } from './grillas'

/** u_geo: 0 = cuadrada (Cruz, Espiral y Diagonal se ven igual: cambia a quién le tiran), 1 = hexagonal, 2 = radial. */
export const U_GEO: Record<Geometria, number> = { cruz: 0, espiral: 0, diagonal: 0, hexagonal: 1, radial: 2 }

export const UBICAR = `
uniform int u_geo;
const int GC = ${LADO >> 1};
const float GM = ${LADO / 2};
const float ALTO_HEX = 0.8660254;
// Radial: el anillo r tiene enAnillo(r) celdas y se guarda en el marco cuadrado a distancia r, estirado a sus 8r lugares.
int enAnillo(int r) { return r == 0 ? 1 : int(6.283185307 * float(r) + 0.5); }
float giro(int r) { return float(r & 1) * 0.5; }
ivec2 lugar(int r, int s) {
  return GC + (s < r ? ivec2(r, s) : s < 3 * r ? ivec2(2 * r - s, r) : s < 5 * r ? ivec2(-r, 4 * r - s) : s < 7 * r ? ivec2(s - 6 * r, -r) : ivec2(r, s - 8 * r));
}
ivec2 celdaRadial(int r, int i) { int n = enAnillo(r); return r == 0 ? ivec2(GC) : lugar(r, (i * 8 * r + n - 1) / n); }
float vuelta(vec2 d) { float t = atan(d.y, d.x) / 6.283185307; return t < 0.0 ? t + 1.0 : t; }

// La celda c que se ve en un punto, la posición f adentro (−0,5 a 0,5, en los ejes de la celda) y esos ejes en pantalla (m).
// e: en la hexagonal, el lado más cercano (los ejes apuntan ahí); en la radial, su anillo y su número.
struct Lugar { ivec2 c; vec2 f; mat2 m; ivec2 e; };
Lugar lugarDe(vec2 q) {
  if (u_geo == 0) return Lugar(ivec2(floor(q)), fract(q) - 0.5, mat2(1.0), ivec2(1, 0));
  vec2 d = q - GM;
  if (u_geo == 1) {
    float b = d.y / ALTO_HEX, a = d.x - 0.5 * b;
    vec3 k = vec3(a, b, -a - b), r = floor(k + 0.5), e = abs(r - k);
    if (e.x > e.y && e.x > e.z) r.x = -r.y - r.z; else if (e.y > e.z) r.y = -r.x - r.z;
    vec2 f = d - vec2(r.x + 0.5 * r.y, r.y * ALTO_HEX), u = vec2(1.0, 0.0);
    ivec2 lado = ivec2(1, 0);
    if (abs(dot(f, vec2(0.5, ALTO_HEX))) > abs(dot(f, u))) { u = vec2(0.5, ALTO_HEX); lado = ivec2(0, 1); }
    if (abs(dot(f, vec2(-0.5, ALTO_HEX))) > abs(dot(f, u))) { u = vec2(-0.5, ALTO_HEX); lado = ivec2(-1, 1); }
    mat2 m = mat2(u, vec2(-u.y, u.x));
    return Lugar(GC + ivec2(r.xy), f * m, m, lado);
  }
  float l = length(d);
  int r = int(l + 0.5), n = enAnillo(r);
  float x = vuelta(d) * float(n) - giro(r);
  int i = int(floor(x));
  vec2 u = l > 0.0 ? d / l : vec2(1.0, 0.0);
  return Lugar(celdaRadial(r, (i + n) % n), r == 0 ? d : vec2(l - float(r), x - float(i) - 0.5), r == 0 ? mat2(1.0) : mat2(u, vec2(-u.y, u.x)), ivec2(r, (i + n) % n));
}
// La vecina en los ejes de la celda (x: derecha, o hacia afuera; y: arriba, o la que sigue en el anillo). La hexagonal mira de a un lado: en y, ella misma.
ivec2 vecina(Lugar l, int x, int y) {
  if (u_geo == 0) return l.c + ivec2(x, y);
  if (u_geo == 1) return l.c + x * l.e;
  int n = enAnillo(l.e.x), r = abs(l.e.x + x), m = enAnillo(r);
  if (x == 0) return celdaRadial(r, (l.e.y + y + n) % n);
  return celdaRadial(r, clamp(int((float(l.e.y) + 0.5 + giro(l.e.x)) * float(m) / float(n) - giro(r)), 0, m - 1));
}
// Dónde cae q en la grilla guardada, sin redondear: para leer los mipmaps (el resplandor).
vec2 enGrilla(vec2 q) {
  if (u_geo == 0) return q;
  vec2 d = q - GM;
  if (u_geo == 1) return vec2(d.x - 0.5 * d.y / ALTO_HEX, d.y / ALTO_HEX) + GM;
  float s = vuelta(d) * 8.0;
  return GM + length(d) * (s < 1.0 ? vec2(1.0, s) : s < 3.0 ? vec2(2.0 - s, 1.0) : s < 5.0 ? vec2(-1.0, 4.0 - s) : s < 7.0 ? vec2(s - 6.0, -1.0) : vec2(1.0, s - 8.0));
}
// Al revés: dónde se ve la celda guardada en c. En la radial, c pasa a ser el primero de los lugares de su celda.
vec2 seVe(inout ivec2 c) {
  if (u_geo == 0) return vec2(c);
  ivec2 d = c - GC;
  if (u_geo == 1) return vec2(float(d.x) + 0.5 * float(d.y), float(d.y) * ALTO_HEX) + float(GC);
  int r = max(abs(d.x), abs(d.y));
  if (r == 0) return vec2(c);
  int n = enAnillo(r), s = d.x == r && d.y >= 0 ? d.y : d.y == r ? 2 * r - d.x : d.x == -r ? 4 * r - d.y : d.y == -r ? 6 * r + d.x : 8 * r + d.y;
  int i = s * n / (8 * r);
  float a = 6.283185307 * (float(i) + 0.5 + giro(r)) / float(n);
  c = celdaRadial(r, i);
  return float(GC) + float(r) * vec2(cos(a), sin(a));
}
`
