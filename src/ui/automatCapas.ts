// Automatización por capa (Automatizacion.svelte): en qué pestaña y grupo va cada automático y cuáles se ven.
// Las pestañas son las de Logros (PestanasCapa); la de fuego solo en la beta. Los interruptores siguen en `s.auto`.
import { AUTOS_BETA, COMPRAS_AUTO, autoDisponible, escarchaEterna, tiposReliquia, type State } from '../core'
import type { CapaId } from './logros'

export interface GrupoAuto { id: string; autos: string[] }
/** Cada pestaña en dos columnas de grupos (en el celular, una debajo de la otra). `regla`: la regla de reliquias del Infinito. */
export const GRUPOS_AUTO: Record<CapaId, GrupoAuto[][]> = {
  pila: [[{ id: 'arena', autos: COMPRAS_AUTO }], [{ id: 'compresion', autos: ['compresion_auto'] }]],
  cristalizacion: [[{ id: 'cristalizacion', autos: ['infinito'] }, { id: 'escarcha', autos: ['escarcha', 'escarcha_mejoras'] }], [{ id: 'reliquias', autos: ['regla'] }]],
  fuego: [[{ id: 'fundicion', autos: ['fundicion'] }, { id: 'red', autos: ['red'] }], [{ id: 'estratos', autos: ['estratos_perm', 'estratos_pres'] }, { id: 'temple', autos: ['termostato', 'bifurcaciones'] }, { id: 'optica', autos: ['lupa'] }]],
  vacio: [[{ id: 'colapso', autos: ['colapso', 'elementos', 'nebulosa', 'orbitas'] }], [{ id: 'vacio', autos: ['vacio', 'suelta', 'papel', 'antiarena', 'seguimiento'] }]],
}

/** Lo tiene (los de la beta, solo con la marca). */
export const tieneAuto = (s: State, beta: boolean, k: string) => autoDisponible(s, k) && (beta || !AUTOS_BETA.includes(k))

/** Los que se desbloquean en orden: de estos se ve, en cada pestaña, el primero que falta como silueta. */
const EN_ORDEN = [...COMPRAS_AUTO, 'compresion_auto', 'infinito']

/** Los grupos de una pestaña con lo que se ve: lo que tiene, la siguiente silueta y los que se ven antes de tenerlos. */
export function gruposVisibles(s: State, beta: boolean, capa: CapaId): GrupoAuto[][] {
  const tiene = (k: string) => tieneAuto(s, beta, k)
  const columnas = GRUPOS_AUTO[capa]
  const sig = columnas.flat().flatMap((g) => g.autos).find((k) => EN_ORDEN.includes(k) && !tiene(k))
  // Romper la Escarcha: desde que se abre; con la Escarcha eterna (beta), Deshielo automático en su lugar.
  // Colapso automático (Capa 4): solo cuando lo tenga (el Cromo); las órbitas y el Vacío, con el Argón. La regla de reliquias, mientras quede algún tipo que no sea planeta. Fundición automática: desde la primera Fundición. Red y Estratos: siempre en la beta, cerrados hasta su hito de Fundición.
  const ve = (k: string) => k === 'regla' ? tiene('infinito') && tiposReliquia(s).length > 0
    : k === 'escarcha' ? tiene(k) || (s.escarcha.abierta && !escarchaEterna(s))
    : k === 'escarcha_mejoras' ? tiene(k) || escarchaEterna(s)
    : k === 'fundicion' ? tiene(k) || s.fuego.fundiciones > 0
    : AUTOS_BETA.includes(k) ? beta
    : tiene(k) || k === sig
  return columnas.map((col) => col.map((g) => ({ ...g, autos: g.autos.filter(ve) })).filter((g) => g.autos.length))
}
