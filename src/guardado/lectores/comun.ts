// Lo que comparten los lectores de cada capa: rangos posibles (un guardado editado a mano o importado no deja estados imposibles).
import Decimal from 'break_infinity.js'

export const ent = (x: number, max = Infinity) => Math.min(max, Math.max(0, Math.floor(x)))
export const pos = (x: number) => Math.max(0, x)
export const deDec = ([m, x]: number[]) => { const v = Decimal.fromMantissaExponent_noNormalize(m, x); return v.lt(0) ? new Decimal(0) : v }
