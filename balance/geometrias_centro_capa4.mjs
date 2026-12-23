// Como geometrias_capa4.mjs, pero los granos caen siempre en el centro de una pila que crece desde vacio
// (la condicion que ve el jugador). Mide derrumbes por grano y avalancha maxima sobre la ventana final.
// Uso: node geometrias_centro_capa4.mjs <lado> <granos> <ventana_final> <semilla>
const [L, G, V] = [+process.argv[2] || 151, +process.argv[3] || 50000, +process.argv[4] || 20000];
const N = L * L, C = Math.floor(L / 2) * L + Math.floor(L / 2);
const GEO = [
  { nombre: 'cruz', th: 4, v: [[1,0],[-1,0],[0,1],[0,-1]], espiral: false },
  { nombre: 'espiral', th: 5, v: [[1,0],[-1,0],[0,1],[0,-1]], espiral: true },
  { nombre: 'hexagonal', th: 6, v: [[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]], espiral: false },
  { nombre: 'diagonal', th: 8, v: [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]], espiral: false },
];
const DIAG = [[1,1],[-1,1],[-1,-1],[1,-1]];
for (const g of GEO) {
  const h = new Int32Array(N), tp = new Float64Array(N), stk = new Int32Array(N * 16);
  let sp = 0, tot = 0, T1 = 0, max = 0;
  for (let t = 0; t < G; t++) {
    const before = tot;
    h[C]++; if (h[C] >= g.th) stk[sp++] = C;
    while (sp) {
      const c = stk[--sp];
      if (h[c] < g.th) continue;
      h[c] -= g.th; tp[c]++; tot++;
      const x = c % L, y = (c - x) / L;
      const vs = g.espiral ? [...g.v, DIAG[tp[c] % 4 | 0]] : g.v;
      for (const [dx, dy] of vs) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= L || ny >= L) continue;
        const n = ny * L + nx; h[n]++; if (h[n] >= g.th) stk[sp++] = n;
      }
    }
    if (t >= G - V) { const av = tot - before; if (av > max) max = av; T1 += av; }
  }
  console.log(`${g.nombre} lado ${L} granos ${G} ventana ${V}: derrumbes_por_grano ${(T1 / V).toFixed(3)} avalancha_maxima ${max}`);
}
