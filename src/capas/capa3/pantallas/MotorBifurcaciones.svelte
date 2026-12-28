<script lang="ts">
  // Pulido fase 7: la sección Bifurcaciones del Motor (pulido/motor.md, bifurcaciones.md). Las 5, con el lado elegido (llama o
  // cristal) y cambio rápido: un toque cambia de lado (gratis al empezar la vuelta, después con Brasas, el precio arriba).
  import { BIFURCACIONES, autoActivo, cambiarLado, costoCambio, hieloAbierto, ladoHielo, puedeCambiarLado, tieneFuego, umbralHielo } from '../../../core'
  import { txt } from '../../../strings'
  import { CRISTAL, LLAMA } from '../../../ui/iconos'
  import { juego } from '../../../ui/juego.svelte'

  const b = txt.fuego.bif, f = txt.fuego
  const s = $derived(juego.ver)
  const costo = $derived(costoCambio(s))
  const solas = $derived(autoActivo(s, 'bifurcaciones'))
  function lado(id: string, hielo: boolean) {
    if (!solas && hielo !== ladoHielo(juego.s, id)) juego.s = cambiarLado(juego.s, id)
  }
</script>

<section class="bif" aria-labelledby="mot-bif">
  <h2 id="mot-bif" class="placa-hierro">{b.titulo}</h2>
  <p class="nota num">{solas ? b.solas : costo ? b.cuesta(f.precio(costo)) : b.gratisAhora}</p>
  <ul>
    {#each BIFURCACIONES as id (id)}
      {@const con = tieneFuego(s, id)}
      {@const h = ladoHielo(s, id)}
      {@const abre = hieloAbierto(s, id)}
      <li class:sin={!con}>
        <span class="nombre" class:helado={h}>{con ? (h ? b.nombres[id] : f.nombres[id]) : f.nombres[id]}</span>
        <span class="par" role="radiogroup" aria-label={f.nombres[id]}>
          <button role="radio" class="llama" aria-checked={con && !h} aria-disabled={!con || solas} aria-label={b.llama(f.nombres[id])} title={f.nombres[id]}
            onclick={() => lado(id, false)}><svg viewBox="-6 -7 12 14" aria-hidden="true"><path d={LLAMA} /></svg></button>
          <button role="radio" class="cristal" aria-checked={h} aria-disabled={!abre || solas || (!h && !puedeCambiarLado(s, id))}
            aria-label="{b.cristal(b.nombres[id])}{abre ? '' : `. ${b.abre(umbralHielo(id))}`}" title={abre ? b.nombres[id] : b.abre(umbralHielo(id))}
            onclick={() => lado(id, true)}><svg viewBox="-6 -7 12 14" aria-hidden="true"><path d={CRISTAL} /></svg></button>
        </span>
        {#if con && !abre}<small class="num">{umbralHielo(id)}</small>{/if}
      </li>
    {/each}
  </ul>
</section>

<style>
  .bif { display: grid; gap: 0.45rem; align-content: start; }
  .nota { margin: 0; font-size: 0.75rem; line-height: 1.35; color: var(--ce-5, #8f7d71); }
  ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.15rem; }
  li { display: grid; grid-template-columns: minmax(0, 1fr) auto 1.75rem; align-items: center; gap: 0.5rem; min-height: 2.25rem; font-size: 0.875rem; color: var(--ce-9, #e9d6c8); }
  li.sin { opacity: 0.45; }
  .nombre { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--br-8, #ffb27a); }
  .nombre.helado { color: var(--fr-9, #9fe3f5); }
  small { font-size: 0.6875rem; color: var(--ce-5, #8f7d71); text-align: right; }
  .par { display: inline-flex; border-radius: 4px; box-shadow: inset 0 0 0 1px var(--ce-3, #4a3a30); }
  .par button { display: grid; place-items: center; width: 2.25rem; height: 2.25rem; padding: 0; border: 0; background: none; cursor: pointer; }
  .par button[aria-disabled='true'] { cursor: default; }
  .par svg { width: 0.85rem; height: 1rem; overflow: visible; }
  .llama path { fill: none; stroke: color-mix(in srgb, var(--br-7, #ff965a) 60%, transparent); stroke-width: 0.9; stroke-linejoin: round; }
  .llama[aria-checked='true'] { background: color-mix(in srgb, var(--br-7, #ff7832) 14%, transparent); }
  .llama[aria-checked='true'] path { fill: var(--br-7, #ff8a3d); stroke: var(--ce-9, #ffe0a8); }
  .cristal path { fill: none; stroke: color-mix(in srgb, var(--fr-9, #9fe3f5) 60%, transparent); stroke-width: 0.9; stroke-linejoin: round; }
  .cristal[aria-checked='true'] { background: color-mix(in srgb, var(--fr-8, #78d2f5) 14%, transparent); }
  .cristal[aria-checked='true'] path { fill: var(--fr-9, #9fe3f5); stroke: var(--fr-10, #e8fbff); }
  .cristal[aria-disabled='true']:not([aria-checked='true']) path { stroke: color-mix(in srgb, var(--fr-9, #9fe3f5) 25%, transparent); stroke-dasharray: 1.5 1.5; }
  .par button:focus-visible { outline: 2px solid var(--ce-9, #ffd9b0); outline-offset: -2px; }
  @media (orientation: portrait) and (max-width: 1100px) { .par button { width: 2.75rem; height: 2.75rem; } }
</style>
