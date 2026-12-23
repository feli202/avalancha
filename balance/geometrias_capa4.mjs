// Bono de cada geometria (metrica: granos movidos por grano = derrumbes x granos por derrumbe) de la Capa 4 (docs/capa4/vacio_pi.md): pila estable en una grilla
// cuadrada de borde abierto. Los granos caen en celdas al azar; se mide el promedio de derrumbes
// (topplings) por grano en regimen estacionario (despues de un calentamiento).
// Cada geometria define vecinos y umbral (= cantidad de vecinos, asi la pila conserva granos):
//   cruz      : 4 ortogonales, umbral 4
//   espiral   : 4 ortogonales + 1 diagonal que rota (diagonal = derrumbes del sitio mod 4), umbral 5
//   hexagonal : 6 vecinos de red triangular, umbral 6
//   diagonal  : 8 vecinos, umbral 8
// radial no se mide aca (pide grilla en anillos).
// Uso: node geometrias_capa4.mjs <lado> <calentamiento> <medicion> <semilla>
const [L, W, M, SEED] = [+process.argv[2] || 51, +process.argv[3] || 200000, +process.argv[4] || 200000, +process.argv[5] || 1];
const N = L * L;
let s = (SEED * 2654435761 + 1) >>> 0;
const xr = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s; };
const GEO = [
  { nombre: 'cruz', th: 4, v: [[1,0],[-1,0],[0,1],[0,-1]], espiral: false },
  { nombre: 'espiral', th: 5, v: [[1,0],[-1,0],[0,1],[0,-1]], espiral: true },
  { nombre: 'hexagonal', th: 6, v: [[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]], espiral: false },
  { nombre: 'diagonal', th: 8, v: [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]], espiral: false },
];
const DIAG = [[1,1],[-1,1],[-1,-1],[1,-1]];
function medir(g) {
  const h = new Int32Array(N), tp = new Float64Array(N), stk = new Int32Array(N * 16);
  let sp = 0;
  const caer = (i) => {
    h[i]++;
    if (h[i] >= g.th) stk[sp++] = i;
    while (sp) {
      const c = stk[--sp];
      if (h[c] < g.th) continue;
      h[c] -= g.th; tp[c]++; tot++;
      const x = c % L, y = (c - x) / L;
      const vs = g.espiral ? [...g.v, DIAG[tp[c] % 4 | 0]] : g.v;
      for (const [dx, dy] of vs) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= L || ny >= L) continue; // borde abierto
        const n = ny * L + nx;
        h[n]++;
        if (h[n] >= g.th) stk[sp++] = n;
      }
    }
  };
  let tot = 0;
  for (let t = 0; t < W; t++) caer(xr() % N);
  let T1 = 0, max = 0;
  for (let t = 0; t < M; t++) {
    const before = tot;
    caer(xr() % N);
    const av = tot - before;
    if (av > max) max = av;
    T1 += av;
  }
  return { por_grano: T1 / M, maxima: max };
}
for (const g of GEO) {
  const t0 = Date.now();
  const r = medir(g); const d = r.por_grano;
  const movidos = d * (g.espiral ? 5 : g.v.length); // granos que sale cada derrumbe (uno a cada vecino)
  console.log(`${g.nombre} lado ${L} umbral ${g.th} derrumbes_por_grano ${d.toFixed(4)} granos_movidos_por_grano ${movidos.toFixed(4)} avalancha_maxima ${r.maxima} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
}
