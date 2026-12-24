<script lang="ts">
  // La marca de una familia de la tabla periódica.
  import { MARCAS, type Familia } from '../tabla'
  const { de }: { de: Familia } = $props()
</script>

<svg viewBox="-5 -5 10 10" aria-hidden="true">{#if MARCAS[de].lleno}<path d={MARCAS[de].lleno} fill="currentColor" stroke="none" />{/if}<path d={MARCAS[de].d} /></svg>

<style>
  svg { flex: none; width: 0.625rem; height: 0.625rem; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: round; }
</style>
