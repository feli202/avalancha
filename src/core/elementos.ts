// Capa 4: lo que los elementos de la tabla periódica dan en las Capas 1–3 (docs/capa4/tabla_periodica.md), igual que Jugador.dar, Fuego.dar y
// Fuego.hito de balance/sim_capa4.py. Como gravedad.ts, vive en el núcleo: las capas de abajo preguntan acá sin importar la Capa 4.
// Qué da cada uno sale de config_capa4.json (`elementos`). Sin elementos, todo devuelve lo mismo que recibe.
import { CFG4, type Efecto } from '../capas/capa4/config'
import { DEFECTOS } from '../capas/capa2/defectos'
import type { State } from './state'

/** Los símbolos en orden, del Hidrógeno al Hierro: el número atómico es la posición + 1. */
export const ELEMENTOS = Object.keys(CFG4.elementos).filter((k) => k !== '_nota')
export const efectoElemento = (z: number): Efecto => CFG4.elementos[ELEMENTOS[z - 1]]
const alguno = (s: State, f: (e: Efecto) => boolean) => {
  for (let z = 1; z <= s.estrella.elementos; z++) if (f(efectoElemento(z))) return true
  return false
}

export const tieneElemento = (s: Pick<State, 'estrella'>, simbolo: string) => s.estrella.elementos > ELEMENTOS.indexOf(simbolo)
/** Lo propio (`x`) del nivel estelar de un nodo; `sin`, si no está. */
export const estelarX = (s: Pick<State, 'estrella'>, id: string, sin = 0) => (s.estrella.estelar.includes(id) ? CFG4.estelar.nodos[id].x! : sin)
/** Oxígeno (Termostato) y Neón (todos): el hito de Fundición vale desde el inicio. */
export const hitoElemento = (s: State, h: string) => alguno(s, (e) => e.hitos === 'todos' || !!e.hitos?.includes(h))
/** Cromo: el Colapso automático. */
export const autoElemento = (s: State, k: string) => alguno(s, (e) => !!e.auto?.includes(k))
/** Nitrógeno: los Estratos se abren juntos y llenos sin esperar a la primera Fundición. */
export const estratosLlenosYa = (s: State) => alguno(s, (e) => !!e.estratos_llenos)
/** Aluminio: lo de Fuego que el Colapso no reinicia. */
export const conservaElemento = (s: State, k: string) => alguno(s, (e) => !!e.conserva?.includes(k))
/** Oxígeno: el Temple por ciclo. */
export function templeElementos(s: State) {
  let x = 1
  for (let z = 1; z <= s.estrella.elementos; z++) x *= efectoElemento(z).temple_x ?? 1
  return x
}

/** Los niveles de la Red, los nodos de fuego y los Defectos que dan los elementos: al fabricarlos y al empezar cada vuelta. */
export function conElementos(s: State): State {
  const red = { ...s.red }, nodos = new Set(s.fuego.nodos)
  let completos = s.defectos.completos
  for (let z = 1; z <= s.estrella.elementos; z++) {
    const e = efectoElemento(z)
    for (const k in red) red[k] = Math.max(red[k], e.red_todos ?? 0, e.red?.[k] ?? 0)
    e.fuego?.forEach((k) => nodos.add(k))
    if (e.defectos_hechos) completos = [...DEFECTOS]
  }
  return s.estrella.elementos ? { ...s, red, fuego: { ...s.fuego, nodos: [...nodos] }, defectos: { ...s.defectos, completos } } : s
}
