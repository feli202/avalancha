// Mide la ley de potencia de la pila real, la del juego (src/capas/capa1/render): cuantas avalanchas de un grano llegan a cada tamano.
//   node balance/avalanchas_capa4.mjs [avalanchas] [radio]     (por defecto 8000 y 80: unos 24 s)
// Por geometria: la pila llena, y despues un grano a la vez al centro. P(S >= s) ~ s^-b; b se ajusta entre 10 derrumbes y un decimo de la mas
// grande (mas arriba manda el tamano de la pila, no la ley). De ahi sale criticalidad.exp de config_capa4.json.
import { GEOMETRIAS, PilaGeo } from '../src/capas/capa1/render/grillas.ts'
const N = +process.argv[2] || 8000, R = +process.argv[3] || 80
for (const g of GEOMETRIAS) {
  const p = new PilaGeo(g, R), s = []
  while (p.perdidos < R * R) { p.soltar(200); p.estabilizar() }
  for (let i = 0; i < N; i++) { p.soltar(1); const d = p.estabilizar(); if (d) s.push(d) }
  s.sort((a, b) => a - b)
  const max = s.at(-1), P = (x) => s.filter((d) => d >= x).length / N, xs = [], ys = []
  for (let l = 1; l <= Math.log10(max) - 1; l += 0.125) { xs.push(l); ys.push(Math.log10(P(10 ** l))) }
  const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length
  const b = -xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0) / xs.reduce((a, x) => a + (x - mx) ** 2, 0)
  console.log(`${g.padEnd(10)} b ${b.toFixed(3)}  mediana ${s[s.length >> 1]}  maxima ${max}  ` + [0, 1, 2, 3, 4, 4.5, 5].map((l) => `P(>=1e${l}) ${P(10 ** l).toFixed(4)}`).join('  '))
}
