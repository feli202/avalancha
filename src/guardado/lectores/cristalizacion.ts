// Lectores de la Capa 3 (Cristalización): Defectos y Relicario. Rangos posibles: un guardado editado a mano no deja estados imposibles.
import { DEFECTOS, MODOS, TIPOS, estadoInicial, migrarRelicario, type Pieza, type State } from '../../core'

/** Solo Defectos que existen, sin repetir; uno en curso que ya estaba completo no cuenta. */
export function leerDefectos(x: State['defectos']): State['defectos'] {
  const ok = (id: unknown): id is string => (DEFECTOS as readonly unknown[]).includes(id)
  const completos = [...new Set(x.completos.filter(ok))]
  const reintento = Object.fromEntries(Object.entries(x.reintento).filter(([k, v]) => ok(k) && typeof v === 'number' && Number.isFinite(v)))
  return { completos, actual: ok(x.actual) && !completos.includes(x.actual) ? x.actual : '', reintento }
}

const FOTO = /^[A-Za-z0-9+/]{342}==$/ // 256 bytes en base64
/** Relicario (bloque 8): piezas válidas y sin ids repetidos; engarzadas sin repetir, que existan, hasta los Engarces de la Red.
 * Un Relicario de antes (cantidad por tipo y tipos engarzados) se pasa a piezas sin perder poder (migrarRelicario). */
export function leerRelicario(r: any, infinitos: number, espacios: number): State['relicario'] {
  const ent = (x: unknown, max = Infinity) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(max, Math.max(0, Math.floor(x))) : 0)
  // Una foto casi toda en cero es una pila recién reiniciada (bug de la primera versión): mejor la pila genérica.
  const vacia = (x: string) => [...atob(x)].filter((c) => c === '\0').length > 200
  const foto = (x: unknown) => (typeof x === 'string' && FOTO.test(x) && !vacia(x) ? x : '')
  const viejo = typeof r.reliquias === 'object' && r.reliquias !== null && !(Array.isArray(r.piezas) && r.piezas.length)
  const crudas = viejo
    ? migrarRelicario(Object.fromEntries(TIPOS.map((t) => [t, ent(r.reliquias[t])])), Array.isArray(r.equipadas) ? r.equipadas.filter((t: unknown) => typeof t === 'string') : [])
    : { piezas: Array.isArray(r.piezas) ? r.piezas : [], equipadas: Array.isArray(r.equipadas) ? r.equipadas : [] }
  const ids = new Set<number>()
  const leer = (lista: unknown) => {
    const out: Pieza[] = []
    for (const p of (Array.isArray(lista) ? lista : []) as any[]) {
      if (typeof p !== 'object' || p === null || !TIPOS.includes(p.tipo) || !Number.isInteger(p.id) || p.id < 1 || ids.has(p.id)) continue
      ids.add(p.id)
      out.push({ id: p.id, tipo: p.tipo, nivel: ent(p.nivel, 60), foto: foto(p.foto), inf: ent(p.inf, infinitos) })
    }
    return out
  }
  const piezas = leer(crudas.piezas)
  const equipadas = [...new Set(crudas.equipadas as unknown[])].filter((id): id is number => ids.has(id as number)).slice(0, espacios)
  const espera = leer(r.espera) // las que llegaron con el inventario lleno
  const g = typeof r.regla === 'object' && r.regla !== null ? r.regla : {}
  const orden = Array.isArray(g.orden) ? [...new Set(g.orden.filter((t: unknown) => TIPOS.includes(t as string)) as string[])] : []
  const base = estadoInicial().relicario.regla
  return {
    piezas, equipadas,
    pendiente: ent(r.pendiente, infinitos), faltan: r.pendiente ? Math.max(1, ent(r.faltan, 2)) : 0, espera, foto: foto(r.foto), ultimo: TIPOS.includes(r.ultimo) ? r.ultimo : '',
    regla: {
      modo: MODOS.includes(g.modo) ? g.modo : base.modo,
      orden: [...orden, ...TIPOS.filter((t) => !orden.includes(t))],
      fusionar: typeof g.fusionar === 'boolean' ? g.fusionar : base.fusionar,
      equipar: typeof g.equipar === 'boolean' ? g.equipar : base.equipar,
    },
  }
}
