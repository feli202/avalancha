<script lang="ts">
  // Un número grande de la cabecera: si salta, se cuenta hasta el nuevo valor. Con Reducir movimiento o ahorro, directo.
  import type Decimal from 'break_infinity.js'
  import { untrack } from 'svelte'
  import { quieto } from './ajustes.svelte'
  import { formato } from './formato'
  import { CONTAR_MS, entre, esSalto } from './suave'

  const { x }: { x: Decimal } = $props()
  const CUADRO_MS = 1000 / 60 - 1 // nunca más de 60 por segundo
  let ver = $state.raw(untrack(() => x))
  let meta = untrack(() => x), desde = meta, t0 = 0, antes = 0, raf = 0
  function paso(ahora: number) {
    const t = (ahora - t0) / CONTAR_MS
    raf = t < 1 ? requestAnimationFrame(paso) : 0
    if (raf && ahora - antes < CUADRO_MS) return
    antes = ahora
    ver = entre(desde, meta, t)
  }
  $effect(() => {
    const salta = !quieto() && esSalto(meta, x)
    meta = x
    untrack(() => {
      if (salta) { desde = ver; t0 = performance.now(); raf ||= requestAnimationFrame(paso) }
      else if (!raf) ver = x
    })
  })
  $effect(() => () => cancelAnimationFrame(raf))
</script>

{formato(ver)}
