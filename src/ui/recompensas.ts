// El "Da: …" de cada logro: los textos en txt.logros, los números de config_capaN.json (core/recompensas.ts).
import Decimal from 'break_infinity.js'
import { CFG1, CFG3, CFG4, RECOMPENSAS } from '../core'
import { txt } from '../strings'
import { formato } from './formato'

/** Cómo se llama lo que abarata un `div.*` o `entre.*`. */
function abarata(k: string): string {
  const [, que, id, nv] = k.split('.')
  if (k.startsWith('entre.')) return txt.fuego.nombres[que]
  if (que === 'red') return txt.cristal.red.nodos[id][0].replace(/\u00ad/g, '') + (nv ? ` ${txt.logros.nv(nv)}` : '')
  if (que.startsWith('color')) return txt.colores[+que.slice(5)]
  if (que === 'umbrales') return txt.logros.umbrales(CFG1.umbrales_desde, CFG1.compresion.umbrales_log10.length)
  return txt.logros.abarata[que]
}
/** El número que se muestra: el total para lo que se entiende mejor entero ("Puñado de 10 granos"), o lo que suma. */
const muestra: Record<string, (v: number) => Decimal | number> = {
  punado_granos: (v) => CFG1.punado.granos + v,
  fuera_horas: (v) => CFG1.fuera_de_linea.tope_horas + v,
  papel: (v) => CFG4.criticalidad.papel + v,
  cristales_arranque: (v) => Decimal.pow10(CFG3.pulido.hitos_cristales_log10 + v),
}
/** Los canales que son log10 de un multiplicador (config_capa4.json, `_recompensas`). */
const EN_LOG10 = ['canal.masa', 'canal.bras', 'canal.vid']
/** Lo que da un logro en el juego: [tipo, texto]; los secretos, nada (solo un aspecto). */
export function daLogro(k: string): [string, string] | undefined {
  const efectos = Object.entries(RECOMPENSAS[k] ?? {})
  if (!efectos.length) return
  const [e, v] = efectos[0]
  // Un logro que abarata varias cosas las abarata todas por lo mismo (lo fija tests/recompensas.test.ts).
  if (/^(div|entre)\./.test(e))
    return ['divisor', `${efectos.map(([x]) => abarata(x)).join(' · ')} ÷${formato(e.startsWith('div.') ? Decimal.pow10(v) : v)}`]
  const n = EN_LOG10.includes(e) ? +(10 ** v).toPrecision(3) : muestra[e]?.(v) ?? v
  const [tipo, texto] = txt.logros.efectos[e]
  return [tipo, texto(typeof n === 'number' ? n.toLocaleString(txt.locale, { maximumFractionDigits: 3 }) : formato(n))]
}
