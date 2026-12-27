import { it } from 'vitest'
import { readFileSync } from 'node:fs'
import { deserializar, importar } from '../src/guardado/guardado'
import { fueraDeLinea } from '../src/capas/capa2/offline'
const plano = (o: any, p = '', r: any = {}) => { for (const [k, v] of Object.entries(o ?? {})) { if (v && typeof v === 'object' && !('mantissa' in (v as any))) plano(v, p + k + '.', r); else r[p + k] = v?.toString() } return r }
it('x', () => {
  for (const f of ['tests/fixtures/mitad_capa2.json', 'docs/capa3/partidas/mi_partida_fin_capa2.txt', 'tests/fixtures/partida_trabada.txt', ...(process.env.MAS ?? '').split(',').filter(Boolean)]) {
    const t = readFileSync(f, 'utf8'); const s = (t.trim().startsWith('{') ? deserializar(t) : importar(t)).estado
    const a = fueraDeLinea(s, 3 * 3600), x = plano(s), y = plano(a.s)
    console.log(f, a.energia.toString(), Object.keys(y).filter((k) => x[k] !== y[k]).map((k) => `${k}: ${x[k]} -> ${y[k]}`).slice(0, 60).join('\n'))
  }
})
