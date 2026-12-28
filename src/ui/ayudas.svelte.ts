// Ayuda integrada: el tooltip global (use:ayuda) y lo que dice cada mejora y número. Los textos, en src/strings.
import {
  CFG1, aplicar, anillos, brasasAlFundir, canal, caudal, compresionNucleo, cristalesAlInfinito, densidad, escarchaEterna, esquirlasPorSegundo, limite,
  masaAlColapsar, multAnillos, mutEf, nivel, produccion, puedeFundir, tEquilibrio, umbralLog10, valor, vidrioPorSegundo,
  type ItemId, type MutId, type State,
} from '../core'
import Decimal from 'break_infinity.js'
import { txt } from '../strings'
import { valorMejora, type Valor } from './desglose'
import { formato, formatoMult } from './formato'

/** `desglose`: la cuenta del número (bloque 7); `hielo`: tooltip de la Capa 2. */
export interface Tip { titulo: string; que: string; ahora?: string; prox?: string; desglose?: string; hielo?: boolean }

/** El tooltip visible (lo dibuja Ayuda.svelte). `fn` se relee cada cuadro: "ahora" sigue al juego. */
export const tip = $state<{ actual: { fn: () => Tip; el: HTMLElement } | null }>({ actual: null })

const ESPERA_MOUSE = 350 // ms antes de mostrarlo al pasar el mouse
const ESPERA_TOQUE = 450 // ms de mantener presionado
const TOLERANCIA = 10 // px que se puede mover el dedo sin cancelar

/** Acción: tooltip al pasar el mouse, al mantener presionado (táctil) o con foco de teclado. */
export function ayuda(el: HTMLElement, fn: () => Tip) {
  let f = fn, t = 0, largo = false, x0 = 0, y0 = 0
  const mostrar = () => {
    tip.actual = { fn: () => f(), el }
    el.setAttribute('aria-describedby', 'ayuda-tip')
  }
  const ocultar = () => {
    clearTimeout(t)
    if (tip.actual?.el === el) tip.actual = null
    el.removeAttribute('aria-describedby')
  }
  const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') t = window.setTimeout(mostrar, ESPERA_MOUSE) }
  const leave = (e: PointerEvent) => { if (e.pointerType === 'mouse') ocultar() }
  const down = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return ocultar()
    largo = false; x0 = e.clientX; y0 = e.clientY
    t = window.setTimeout(() => { largo = true; mostrar() }, ESPERA_TOQUE)
  }
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' && Math.hypot(e.clientX - x0, e.clientY - y0) > TOLERANCIA) clearTimeout(t)
  }
  const up = (e: PointerEvent) => { if (e.pointerType !== 'mouse') clearTimeout(t) }
  // Soltar después de mantener presionado no es un clic: no compra.
  const click = (e: MouseEvent) => { if (largo) { largo = false; e.preventDefault(); e.stopPropagation() } }
  const menu = (e: Event) => e.preventDefault()
  const focus = () => el.matches(':focus-visible') && mostrar()
  const ev: [string, EventListener, boolean?][] = [
    ['pointerenter', enter as EventListener], ['pointerleave', leave as EventListener], ['pointerdown', down as EventListener],
    ['pointermove', move as EventListener], ['pointerup', up as EventListener], ['pointercancel', up as EventListener],
    ['click', click as EventListener, true], ['contextmenu', menu], ['focus', focus], ['blur', ocultar],
  ]
  for (const [n, h, c] of ev) el.addEventListener(n, h, c)
  return {
    update: (g: () => Tip) => void (f = g),
    destroy: () => { ocultar(); for (const [n, h, c] of ev) el.removeEventListener(n, h, c) },
  }
}

// ---------- la tienda ----------
const mutDe = (id: ItemId) => (id.startsWith('mut_') ? (id.slice(4) as MutId) : null)
export const colorDe = (id: ItemId) => (id.startsWith('color') ? Number(id.slice(5)) : -1)

export const maximo = limite // Infinity con Desborde / Metamorfosis

export function nombre(id: ItemId) {
  const m = mutDe(id)
  return m ? txt.mutaciones[m] : id === 'cascada' ? txt.cascada : colorDe(id) >= 0 ? txt.colores[colorDe(id)] : txt.caudal
}

/** Bloque 7: el valor final, con reliquias, Red y Densidad (desglose.ts). Caudal en granos/s; el resto, ×Energía/s. */
export function efecto(s: State, id: ItemId) {
  const m = mutDe(id)
  const n = m ? mutEf(s, m) : nivel(s, id) // pasado el máximo, con el softcap de Metamorfosis
  if (m === 'expansion') return txt.efectoMutacion[m](formatoMult(CFG1.anillos.mult_por_anillo + CFG1.mutaciones[m].por_nivel * n))
  if (m === 'cascada') return txt.efectoMutacion[m](formatoMult(CFG1.mutaciones[m].por_nivel * n))
  const v = formatoMult(Decimal.pow10(valorMejora(s, id)!.log))
  if (m) return txt.efectoMutacion[m](v)
  if (id === 'cascada') return txt.mult(v)
  if (colorDe(id) >= 0) return `${txt.mult(v)} · ${txt.alturaColor[colorDe(id)]}`
  return txt.efectoCaudal(formato(caudal(s)))
}

/** "8 base × 3 Red × 1,2 Reliquia = 28,8": los factores que no hacen nada (×1) no se nombran. */
export function cuenta(v: Valor | null, unidad = (d: Decimal) => txt.mult(formatoMult(d))): string | undefined {
  const fs = v?.partes.filter((p) => Math.abs(p.log) > 1e-9)
  if (!v || !fs || fs.length < 2) return undefined // con un solo factor la cuenta es el mismo número
  const nombre = (p: (typeof fs)[number]) => (p.id === 'densidad' ? `(${txt.factor.densidad} ^${n2(p.n!)})` : txt.factor[p.id])
  return `${fs.map((p) => `${formatoMult(Decimal.pow10(p.log))} ${nombre(p)}`).join(' × ')} = ${unidad(Decimal.pow10(v.log))}`
}

/** Cuánto multiplica a la Energía/s pasar de `s` a `t` (null si ahora no hay producción para comparar). */
const cambio = (s: State, t: State) => {
  const p = produccion(s)
  return p.gt(0) ? formatoMult(produccion(t).div(p)) : null
}

export function ayudaItem(s: State, id: ItemId): Tip {
  const g = txt.guia
  const t = aplicar(s, id)
  return {
    titulo: `${nombre(id)} · ${txt.nivel(nivel(s, id))}`,
    que: g.que[id],
    ahora: g.ahora(efecto(s, id)),
    prox: nivel(s, id) >= maximo(s, id) ? txt.nivelMaximo : g.proximo(efecto(t, id), cambio(s, t)),
    desglose: cuenta(valorMejora(s, id), id === 'caudal' ? (d) => txt.efectoCaudal(formato(d)) : undefined),
  }
}

// ---------- números de la pantalla ----------
const n2 = (x: number) => formatoMult(x)

export const ayudaEnergia = (): Tip => ({ titulo: txt.energia, que: txt.guia.que.energia })

/** Capa 4: la cuenta entera, elevada a la Gravedad. */
export const conGrav = (s: State, cuenta: string, c: 'prod' | 'cris' = 'prod') => (s.estrella.encendida ? `(${cuenta})^${n2(1 + canal(s, c))}` : cuenta)

// I10: la Densidad no se nombra antes de la primera Compresión.
export const ayudaProduccion = (s: State): Tip => ({
  titulo: txt.guia.produccion,
  que: s.compresiones > 0 ? txt.guia.que.produccion : txt.guia.que.produccionSinDensidad,
  ahora: conGrav(s, `${formato(caudal(s))} × (${n2(CFG1.K_derrumbes_por_grano)} × ${formato(s.granos)}) × ${formatoMult(valor(s))}${s.compresiones > 0 ? `^${n2(densidad(s))}` : ''}`),
})

export function ayudaDensidad(s: State): Tip {
  const prox = umbralLog10(s) < Infinity
  return {
    titulo: txt.densidad,
    que: txt.guia.que.densidad,
    ahora: txt.guia.ahora(`^${n2(densidad(s))}`),
    prox: prox ? txt.guia.conCompresion(n2(densidad({ ...s, compresiones: s.compresiones + 1 }))) : undefined,
  }
}

export function ayudaAnillos(s: State): Tip {
  const a = anillos(s.granos)
  const paso = CFG1.anillos.mult_por_anillo + CFG1.mutaciones.expansion.por_nivel * mutEf(s, 'expansion')
  return {
    titulo: txt.anillos(a),
    que: txt.guia.que.anillos,
    ahora: txt.guia.ahora(txt.mult(formatoMult(multAnillos(s)))),
    prox: txt.guia.proximoAnillo(formato(CFG1.anillos.granos_primer_anillo * 2 ** a), n2(paso)),
  }
}

export function ayudaComprimir(s: State): Tip {
  const prox = umbralLog10(s) < Infinity
  return {
    titulo: txt.comprimir,
    que: txt.guia.que.comprimir,
    ahora: txt.guia.ahora(`${txt.densidad} ^${n2(densidad(s))}`),
    prox: prox ? txt.guia.conCompresion(n2(densidad({ ...s, compresiones: s.compresiones + 1 }))) : undefined,
  }
}

export const ayudaSimple = (titulo: string, que: string, ahora?: string): Tip => ({ titulo, que, ahora })

/** Lo que se agrega al texto de `guia.numero`: el número de ahora, con la cuenta del núcleo. */
const AHORA: Partial<Record<keyof typeof txt.guia.numero, (s: State) => string | false>> = {
  cristales: (s) => txt.fuego.conexiones.cristalesInf(formato(cristalesAlInfinito(s))),
  esquirlas: (s) => escarchaEterna(s) && txt.cristal.escarcha.eterna.porSegundo(formato(esquirlasPorSegundo(s))),
  brasas: (s) => puedeFundir(s) && txt.fuego.conexiones.brasasFund(formato(brasasAlFundir(s))),
  temperatura: (s) => txt.fuego.temple.eq(txt.fuego.kelvin(tEquilibrio(s))),
  vidrio: (s) => txt.fuego.horno.ritmo(formato(vidrioPorSegundo(s))),
  temple: (s) => txt.fuego.pagina.temple.brasas(formatoMult(Math.sqrt(1 + s.fuego.temple))),
  nucleo: (s) => `${txt.fuego.kelvin(s.fuego.tAct)} ${txt.mult(formatoMult(compresionNucleo(s)))}`,
  masa: (s) => `+${formato(masaAlColapsar(s))} ${txt.vacio.masas}`,
}

export type Numero = keyof typeof txt.guia.numero

/** El tooltip de un número que no es una mejora: qué es, de dónde sale y, si hay, cuánto entra ahora. */
export function ayudaNumero(s: State, k: Numero): Tip {
  const [titulo, que] = txt.guia.numero[k]
  return { titulo, que, ahora: AHORA[k]?.(s) || undefined }
}
