// Línea de base del refactor (refactor/baseline/partidas.json): las partidas reales cargan con el MISMO estado y la MISMA
// producción, y avanzan igual 10 min. Regenerar solo a propósito: `$env:LINEA_BASE="1"; npx vitest run tests/linea_base.test.ts`.
import { describe, expect, it } from 'vitest'
import { deserializar, importar, serializar } from '../src/guardado/guardado'
import Decimal from 'break_infinity.js'
import { produccion, caudal, valor, tick, comprimir, infinito, fundir, entrarDefecto, INFINITO, NODOS_FUEGO, DEFECTOS } from '../src/core'
import REAL from '../docs/capa3/partidas/mi_partida_fin_capa2.txt?raw'
import TRABADA from './fixtures/partida_trabada.txt?raw'
import MITAD from './fixtures/mitad_capa2.json?raw'
import CAPA1 from './fixtures/guardado_capa1_infinito.json?raw'

const nodo: any = globalThis as any
const { readFileSync, writeFileSync } = await import('node:fs' as string)
const ARCHIVO = 'refactor/baseline/partidas.json'
const ordenar = (x: any): any => Array.isArray(x) ? x.map(ordenar) : x && typeof x === 'object'
  ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, ordenar(x[k])])) : x
function fnv(t: string) { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193); return (h >>> 0).toString(16).padStart(8, '0') }
// lo nuevo de la Capa 4, apagado, no entra en la huella: así se ve que lo demás quedó igual que antes de ella
const sinCapa4 = ({ estrella, auto: { colapso, orbitas: _, vacio: __, suelta: ___, papel: _p, antiarena: _a, seguimiento: _s, nebulosa: _n, elementos: _e, ...auto }, automat: { colapso: modo, ...automat }, ...e }: any) => { expect([estrella.encendida, estrella.elementos ?? 0, colapso, modo.modo]).toEqual([false, 0, false, 'llegar']); return { ...e, auto, automat } }
// solo el estado: la versión y las marcas de `vistos` cambian con las migraciones, a propósito
const huella = (p: ReturnType<typeof deserializar>) => fnv(JSON.stringify(ordenar(sinCapa4(JSON.parse(serializar({ ...p, guardadoEn: 0 })).estado))))

// Los reinicios (Compresión, Infinito, Fundición, Defecto) sobre la partida llevada al borde de cada uno, con y sin todo el fuego.
function prestigios(p: ReturnType<typeof deserializar>) {
  const out: Record<string, string> = {}
  for (const [nom, fuego] of [['sinFuego', p.estado.fuego], ['conFuego', { ...p.estado.fuego, nodos: [...NODOS_FUEGO], brasas: 50, brasasTotales: 500 }]] as [string, typeof p.estado.fuego][]) {
    const e: typeof p.estado = { ...p.estado, energia: INFINITO.mul(10), maxEnergia: INFINITO.mul(10), cristalesTotales: new Decimal('1e309'), cristales: new Decimal('1e300'), infinitos: Math.max(1, p.estado.infinitos), compresiones: 3, fuego }
    const q = (s: typeof p.estado) => huella({ ...p, estado: s })
    out[nom + '.comprimir'] = q(comprimir(e)); out[nom + '.infinito'] = q(infinito(e)); out[nom + '.fundir'] = q(fundir(e))
    out[nom + '.defecto'] = q(entrarDefecto(e, DEFECTOS[0]))
  }
  return out
}
function resumen(p: ReturnType<typeof deserializar>) {
  const e = p.estado
  let s = e
  for (let i = 0; i < 600; i++) s = tick(s, 1)
  return {
    estado: huella(p),
    produccionLog10: produccion(e).log10(), caudal: caudal(e), valor: valor(e).toString(),
    prestigios: prestigios(p),
    despues10min: huella({ ...p, estado: s }), produccion10minLog10: produccion(s).log10(),
  }
}
const PARTIDAS: Record<string, () => ReturnType<typeof deserializar>> = {
  mi_partida_fin_capa2: () => importar(REAL), partida_trabada: () => importar(TRABADA),
  mitad_capa2: () => deserializar(MITAD), guardado_capa1_infinito: () => deserializar(CAPA1),
}

describe('línea de base de partidas', () => {
  const ahora = Object.fromEntries(Object.entries(PARTIDAS).map(([k, f]) => [k, resumen(f())]))
  if (nodo.process.env.LINEA_BASE) { writeFileSync(ARCHIVO, JSON.stringify(ahora, null, 1)); it('escribe la línea de base', () => {}) }
  else for (const k of Object.keys(PARTIDAS)) it(`${k}: mismo estado y producción`, () => expect(JSON.parse(JSON.stringify(ahora[k]))).toEqual(JSON.parse(readFileSync(ARCHIVO, 'utf8'))[k]))
})
