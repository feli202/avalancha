// Mide las 5 geometrias de la Capa 4 con la pila real: granos al centro, la pila crece sin tocar el borde.
//   node geometrias_capa4.mjs [granos] [ventana]     (por defecto 20000 y 2000: 3 s)
// Por geometria: derrumbes por grano, granos movidos por derrumbe, avalancha maxima de los ultimos `ventana` granos y
// area / radio^2 de la mancha (en un circulo, pi). Ley detras: con pasos de largo e, cada derrumbe suma |e|^2 al momento de
// inercia, asi que mas vecinas = menos derrumbes por grano, siempre. Por eso el bono de cada geometria no puede ser ese.
const G = +process.argv[2] || 20000, V = +process.argv[3] || 2000;
const L = 2 * Math.ceil(Math.sqrt(G / 2) * 0.62) + 41, M = L >> 1; // holgado: la cruz ocupa area ~ G / 2,1
const RECTOS = [[1, 0], [-1, 0], [0, 1], [0, -1]], DIAG = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
const xy = (pos) => { const n = L * L; return { n, c: M * L + M, vec: (c) => { const x = c % L, y = (c - x) / L; return x < 2 || y < 2 || x > L - 3 || y > L - 3 ? null : pos.map(([a, b]) => c + a + b * L); }, r2: (c) => { const x = c % L - M, y = (c - c % L) / L - M; return x * x + y * y; }, area: 1 }; };
const hex = () => { const g = xy([...RECTOS, [1, -1], [-1, 1]]); g.r2 = (c) => { const x = c % L - M, y = (c - c % L) / L - M; return x * x + y * y + x * y; }; g.area = Math.sqrt(3) / 2; return g; };
// Radial: anillos de round(2 pi r) celdas de area ~1; vecinas = las dos del anillo y las que se tocan en angulo adentro y afuera
function radial() {
  const ini = [0], cant = [1]; for (let r = 1; r <= M; r++) { ini.push(ini[r - 1] + cant[r - 1]); cant.push(Math.round(2 * Math.PI * r)); }
  const n = ini[M] + cant[M], ady = Array.from({ length: n }, () => []), anillo = new Int32Array(n);
  for (let r = 1; r <= M; r++) for (let i = 0; i < cant[r]; i++) {
    const c = ini[r] + i; anillo[c] = r; ady[c].push(ini[r] + (i + 1) % cant[r]); ady[ini[r] + (i + 1) % cant[r]].push(c);
    const m = cant[r - 1], g = (r & 1) / 2, G = 0.5 - g, a = (i + g) * m / cant[r] - G, b = (i + 1 + g) * m / cant[r] - G; // anillos intercalados como ladrillos: sin eso quedaba una muesca en el angulo 0
    for (let j = Math.floor(a + 1e-9); j < Math.ceil(b - 1e-9); j++) { const d = ini[r - 1] + (j + m) % m; if (!ady[c].includes(d)) { ady[c].push(d); ady[d].push(c); } }
  }
  return { n, c: 0, vec: (c) => anillo[c] > M - 2 ? null : ady[c], r2: (c) => anillo[c] ** 2, area: 1 };
}
const GEO = { cruz: xy(RECTOS), espiral: { ...xy(RECTOS), rota: true }, hexagonal: hex(), diagonal: xy([...RECTOS, ...DIAG]), radial: radial() };
function correr(g) {
  const h = new Float64Array(g.n), vis = new Uint8Array(g.n), rot = g.rota ? new Uint8Array(g.n) : null, vec = Array.from({ length: g.n }, (_, c) => g.vec(c));
  let tot = 0, mov = 0;
  function echar(k) {
    h[g.c] += k; let pila = [g.c], antes = tot;
    while (pila.length) {
      const c = pila.pop(), v = vec[c]; if (!v) throw new Error('la pila toca el borde');
      const th = v.length + (rot ? 1 : 0), q = Math.floor(h[c] / th); if (!q) continue;
      h[c] -= q * th; tot += q; mov += q * th; vis[c] = 1;
      for (const d of v) { h[d] += q; if (vec[d] ? h[d] >= vec[d].length + (rot ? 1 : 0) : 1) pila.push(d); }
      if (rot) for (let i = 0; i < 4; i++) { const m = Math.floor((q + ((rot[c] - i + 3) & 3)) / 4) - Math.floor(((rot[c] - i + 3) & 3) / 4); if (m) { const d = c + DIAG[i][0] + DIAG[i][1] * L; h[d] += m; if (h[d] >= th) pila.push(d); } }
      if (rot) rot[c] = (rot[c] + q) & 3;
    }
    return tot - antes;
  }
  echar(G - V); let max = 0, suma = 0, t0 = tot; for (let i = 0; i < V; i++) max = Math.max(max, echar(1)); suma = tot - t0;
  let area = 0, r2 = 0; for (let c = 0; c < g.n; c++) if (vis[c]) { area += g.area; r2 = Math.max(r2, g.r2(c)); }
  const total = h.reduce((a, b) => a + b, 0); if (total !== G) throw new Error(`no conserva granos: ${total} de ${G}`);
  return { derrumbes_por_grano: suma / V, granos_por_derrumbe: mov / tot, avalancha_max: max, pi: area / (Math.sqrt(r2) + 0.5) ** 2 };
}
for (const [k, g] of Object.entries(GEO)) { const r = correr(g); console.log(`${k.padEnd(10)} derrumbes/grano ${r.derrumbes_por_grano.toFixed(1).padStart(7)}  granos/derrumbe ${r.granos_por_derrumbe.toFixed(2)}  avalancha max ${String(r.avalancha_max).padStart(6)}  area/radio^2 ${r.pi.toFixed(4)}`); }
