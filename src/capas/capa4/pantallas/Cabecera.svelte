<script lang="ts">
  // La cabecera de las pantallas de la Capa 4: la Temperatura del Núcleo en grande, dos datos y las pestañas de los sistemas.
  import type { Snippet } from 'svelte'
  import { compresionNucleo, hayPozo, hayVacio, planetas, puedeColapsar, puedeComprarElemento, tNucleo } from '../../../core'
  import { txt } from '../../../strings'
  import { juego } from '../../../ui/juego.svelte'

  const { datos, children }: { datos: [string, string][]; children?: Snippet } = $props()
  const v = txt.vacio, kelvin = txt.fuego.kelvin
  const s = $derived(juego.ver)
  const T = $derived(tNucleo(s))
  const actual = $derived(s.fuego.tAct * compresionNucleo(s))
  // Un ícono por sistema, dibujado con lo que mide (viewBox -8 -8 16 16, solo trazo), como los de ui/iconos.ts.
  const SISTEMAS = [
    ['colapso', 'M-7.5-4C-3.5-3.5-3.5 6 0 6S3.5-3.5 7.5-4M0 2.5m-2.6-2.5a2.6 2.6 0 1 0 5.2 0 2.6 2.6 0 1 0-5.2 0'],
    ['elementos', 'M-7-7h3.5V7H-7ZM3.5-7H7V7H3.5ZM-3.5 0h7M-3.5 7h7M0 0V7M-7-3.5h3.5M-7 0h3.5M-7 3.5H7M3.5-3.5H7M3.5 0H7'],
    ['planetas', 'M0 0m-1.6 0a1.6 1.6 0 1 0 3.2 0 1.6 1.6 0 1 0-3.2 0M0 0m-7 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M0 0m-4.3 0a4.3 4.3 0 1 0 8.6 0 4.3 4.3 0 1 0-8.6 0'],
    ['vacio', 'M0 0m-6 0a6 6 0 1 0 12 0 6 6 0 1 0-12 0M0 0H6M0-8V-6M0 6V8M-8 0H-6M6 0H8'],
    ['espacio', 'M-5.5-5.4 5.5 5.4M5.5-5.4-5.5 5.4M-5.5-5.4a5.5 1.7 0 1 0 11 0 5.5 1.7 0 1 0-11 0M-5.5 5.4a5.5 1.7 0 1 0 11 0 5.5 1.7 0 1 0-11 0'], // el cono de luz
  ] as const
  const punto = $derived({ colapso: puedeColapsar(s), elementos: puedeComprarElemento(s) || !juego.vistos.c4_tabla, planetas: !juego.vistos.c4_planetas, vacio: !juego.vistos.c4_vacio, espacio: !juego.vistos.c4_pozo })
  const abierto = (id: string) => (id === 'planetas' ? planetas(s).length > 0 : id === 'espacio' ? hayPozo(s) : id !== 'vacio' || hayVacio(s))
</script>

<header>
  <dl>
    <div class="principal" style:--n={kelvin(T).length}><dt>{v.temperatura}</dt><dd>{kelvin(T)}{#if actual < T * 0.99}<small>{v.ahora(kelvin(actual))}</small>{/if}</dd></div>
    {#each datos as [dt, dd]}<div><dt>{dt}</dt><dd>{dd}</dd></div>{/each}
  </dl>
  <div class="fila">
  {#if s.estrella.elementos}
    <nav class="pestanas-hielo" aria-label={v.sistemas}>
      {#each SISTEMAS.filter(([id]) => abierto(id)) as [id, d] (id)}
        <button aria-current={juego.sistema === id ? 'page' : undefined} onclick={() => (juego.sistema = id)}>
          <svg viewBox="-8 -8 16 16" aria-hidden="true"><path {d} /></svg><span class="nombre">{v.pantallas[id]}</span>{#if punto[id] && juego.sistema !== id}<i></i>{/if}
        </button>
      {/each}
    </nav>
  {/if}
  {@render children?.()}
  </div>
</header>

<style>
  header { position: absolute; left: 7rem; right: 2rem; top: 2rem; z-index: 1; pointer-events: none; transition: opacity 0.9s; }
  header button { pointer-events: auto; }
  dl { margin: 0; display: flex; align-items: end; gap: 0.5rem 3rem; }
  dt { font-size: 0.875rem; color: var(--c4-media); }
  dd { margin: 0.125rem 0 0; font-size: 1.5rem; font-weight: 600; line-height: 1; letter-spacing: -0.02em; white-space: nowrap; }
  small { margin-left: 0.6rem; font-size: 1rem; font-weight: 500; letter-spacing: 0; color: var(--c4-media); }
  .principal dd { font-size: clamp(2.5rem, 4vw, 3.75rem); letter-spacing: -0.03em; color: var(--c4-estrella); }
  .fila { display: flex; align-items: center; gap: 2rem; margin-top: 0.75rem; min-height: 2.75rem; }
  .pestanas-hielo button { color: var(--c4-media); }
  .pestanas-hielo button[aria-current] { color: #fff; }
  .pestanas-hielo i { width: 0.4rem; height: 0.4rem; rotate: 45deg; background: var(--c4-estrella); }
  header :global(p) { margin: 0; max-width: 44rem; font-size: 0.9375rem; color: var(--c4-media); }
  @media (orientation: portrait) and (max-width: 1100px) {
    header { left: 1rem; right: 1rem; top: 3.5rem; }
    dl { gap: 0 1rem; }
    dt { white-space: nowrap; font-size: 0.8125rem; }
    dd { font-size: 1.125rem; }
    small { display: block; margin: 0.2rem 0 0; font-size: 0.8125rem; }
    .principal dd { font-size: min(2.125rem, calc(22.5rem / var(--n))); } /* con más cifras, más chico: las tres columnas entran */
    .fila { display: grid; gap: 0.5rem; margin-top: 0.375rem; min-height: 0; }
    .pestanas-hielo button { flex: 1 1 auto; } /* cada pestaña según su nombre: así entran las cinco */
    header :global(p) { font-size: 0.875rem; }
  }
</style>
