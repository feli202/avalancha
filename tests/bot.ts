// Las compras de la Capa 2 del bot de balance (do_shop de sim_capa2.py), compartidas por los tests de balance de las Capas 1 y 2.
import {
  CFG1, CFG2, RECOMPENSAS, MEJORAS_ESCARCHA, NODOS, abrirEstrato, comprarRed, costoAbrirLog10, costoMejoraEscarchaLog10, costoMejoraLog10, costoPulidoLog10,
  costoRedLog10, equipadas, escarchaEterna, mejorarEscarcha, mejorarEstrato, puedeAbrir, puedeComprarRed, puedeMejorar, puedeMejorarEscarcha, puedePulir, pulir,
  type MejoraEstrato, type State,
} from '../src/core'
import { nuevosLogros } from '../src/ui/logros'

/** Los logros de la Capa 1 y de la 2 con que arrancan los bots de las siguientes, como los simuladores: todos menos Sin Ámbar (es a propósito). */
export const LOGROS_ARENA = Object.keys(CFG1.recompensas).filter((k) => k !== 'sinAmbar')
/** Los logros que se cumplen ahora entran al estado, como en el juego (revisarLogros). `record`: la avalancha más grande de la pila. */
export function conLogros(s: State, record = 0): State {
  const nuevos = nuevosLogros(s, record, Object.fromEntries(s.logros.map((k) => [k, true])), true).filter((k) => k in RECOMPENSAS && k !== 'sinAmbar')
  return nuevos.length ? { ...s, logros: [...s.logros, ...nuevos] } : s
}

/** do_shop de sim_capa2.py: lo más barato primero (en log10 de Cristales), con la prioridad del bot para algunos nodos. */
export function tienda(s: State, t: number, compras: number[]): State {
  const pr = CFG2.red.prioridad_bot
  for (;;) {
    s = conLogros(s) // cada nodo puede cumplir uno, que abarata los que siguen
    const op: { c: number; hacer: (s: State) => State }[] = []
    for (const id of Object.keys(NODOS))
      if (puedeComprarRed(s, id)) op.push({ c: costoRedLog10(id, s.red[id], s) - (pr[id] ?? 0), hacer: (x) => comprarRed(x, id) })
    if (puedeAbrir(s)) op.push({ c: costoAbrirLog10(s), hacer: abrirEstrato })
    for (let k = 0; k < s.estratos.abiertos; k++)
      for (const q of ['perm', 'pres'] as MejoraEstrato[])
        if (puedeMejorar(s, q, k)) op.push({ c: costoMejoraLog10(q, k, s.estratos[q][k], s), hacer: (x) => mejorarEstrato(x, q, k) })
    if (!op.length) return s
    s = op.reduce((a, b) => (b.c < a.c ? b : a)).hacer(s)
    compras.push(t)
  }
}

/** La segunda mitad de do_shop: con Esquirlas, lo más barato primero entre las mejoras de la Escarcha y pulir una pieza engarzada.
 * `sinFulgor`: el bot de la Capa 3 no sube Fulgor si la escarcha ya pesa de más (esq_items de sim_capa3.py). */
export function esquirlas(s: State, t: number, compras: number[], sinFulgor = false): State {
  for (;;) {
    const op: { c: number; hacer: (s: State) => State }[] = []
    for (const k of MEJORAS_ESCARCHA) // con la Escarcha eterna, el precio con su paso (como el simulador)
      if (puedeMejorarEscarcha(s, k) && !(sinFulgor && k === 'brillo')) op.push({ c: costoMejoraEscarchaLog10(k, s.escarcha.mejoras[k], escarchaEterna(s)), hacer: (x) => mejorarEscarcha(x, k) })
    // Capa 3 (limpieza.md): sin Pulido de reliquias desde la primera Fundición, como sim_capa3.py
    for (const p of s.fuego.fundiciones ? [] : equipadas(s)) if (puedePulir(s, p.id)) op.push({ c: costoPulidoLog10(s, p.nivel), hacer: (x) => pulir(x, p.id) })
    if (!op.length) return s
    s = op.reduce((a, b) => (b.c < a.c ? b : a)).hacer(s)
    compras.push(t)
  }
}
