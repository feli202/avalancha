<script lang="ts">
  // Pulido de la Capa 3: la escalera de los hitos de Fundición (docs/capa3/pulido/hitos_autocompradores.md), una sección del
  // Motor. Un riel de brasa de abajo hacia arriba: los ganados encendidos, el próximo destacado con su barra, los demás en piedra.
  // Los que el juego todavía no hace dicen "próximamente". La lista scrollea en su caja (la pantalla no).
  import { HITOS, HITOS_HECHOS, LISTA_HITOS, proximoHito, tieneHito } from '../../../core'
  import { txt } from '../../../strings'
  import { juego } from '../../../ui/juego.svelte'

  const h = txt.fuego.hitos
  const s = $derived(juego.ver)
  const f = $derived(s.fuego.fundiciones)
  const prox = $derived(proximoHito(s))
  // La barra del próximo: de la Fundición del hito anterior a la suya.
  const desde = $derived(prox ? (LISTA_HITOS.filter((k) => HITOS[k] < HITOS[prox]).map((k) => HITOS[k]).at(-1) ?? 0) : 0)
  const p = $derived(prox ? Math.min(1, (f - desde) / (HITOS[prox] - desde)) : 1)
  const ganados = $derived(LISTA_HITOS.filter((k) => tieneHito(s, k)).length)
  /** Cuánto se enciende el tramo del riel que baja del peldaño i: lo que se avanzó hacia el siguiente. */
  const tramo = (i: number) => { const k = LISTA_HITOS[i + 1]; return !k ? 0 : tieneHito(s, k) ? 1 : k === prox ? p : 0 }
  // Al abrir, el próximo a la vista (moviendo solo la lista: scrollIntoView podía mover también la pantalla fija).
  let lista = $state<HTMLOListElement>()
  $effect(() => {
    const el = lista?.querySelector<HTMLElement>('.es')
    if (lista && el) lista.scrollTop = el.offsetTop - (lista.clientHeight - el.offsetHeight) / 2
  })
</script>

<section class="hitos" aria-labelledby="mot-hitos">
  <header>
    <h2 id="mot-hitos">{h.titulo}</h2>
    <span class="num cuenta">{ganados} / {LISTA_HITOS.length}</span>
  </header>
  <div class="barra" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p * 100)}
    aria-label={prox ? h.progreso(String(f), String(HITOS[prox])) : h.todos}>
    <i style:--p={p}></i>
    <span class="num">{prox ? h.progreso(String(f), String(HITOS[prox])) : h.todos}</span>
  </div>
  <ol bind:this={lista}>
    {#each LISTA_HITOS as k, i (k)}
      {@const si = tieneHito(s, k)}
      {@const es = k === prox}
      <li class:si class:es class:luego={!HITOS_HECHOS.includes(k)} aria-current={es ? 'step' : undefined} style:--p={tramo(i)}>
        <span class="peldano num">{HITOS[k]}</span>
        <span class="que">
          {h.nombres[k]}
          {#if es}<b class="marca">{h.proximo}</b>{/if}
          {#if !HITOS_HECHOS.includes(k)}<small>{h.proximamente}</small>{/if}
        </span>
      </li>
    {/each}
  </ol>
</section>

<style>
  .hitos { display: grid; grid-template-rows: auto auto minmax(0, 1fr); gap: 0.6rem; min-height: 0; }
  header { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
  h2 { margin: 0; font-size: 1.0625rem; font-weight: 600; }
  .cuenta { font-size: 0.8125rem; color: var(--ceniza); }
  /* La barra al próximo hito: la misma veta del termómetro. */
  .barra { display: grid; gap: 0.3rem; }
  .barra i { position: relative; display: block; height: 3px; background: rgb(255 255 255 / 0.08); }
  .barra i::after {
    content: ''; position: absolute; inset: 0 auto 0 0; width: calc(var(--p) * 100%); min-width: 3px;
    background: linear-gradient(to right, var(--br-2, #6e1206), var(--br-6, #ff5a1f) 60%, var(--br-9, #ffd08a)); box-shadow: 0 0 6px var(--br-6, #ff5a1f); transition: width 0.6s ease-out;
  }
  .barra span { font-size: 0.75rem; color: var(--ceniza); }

  /* La escalera: un riel vertical a la izquierda; cada peldaño, una piedra con su número de Fundiciones. */
  ol { position: relative; display: grid; align-content: start; margin: 0; padding: 0 0.25rem 0 0; list-style: none; min-height: 0; overflow-y: auto; }
  li { position: relative; display: grid; grid-template-columns: 2.75rem minmax(0, 1fr); align-items: center; gap: 0.75rem; padding: 0.4rem 0; }
  /* El tramo del riel que baja de cada peldaño al siguiente: encendido hasta donde se llegó. */
  li::before, li::after { content: ''; position: absolute; left: calc(1.375rem - 1px); top: calc(50% + 0.9rem); width: 2px; height: calc(100% - 1.8rem); }
  li::before { background: color-mix(in srgb, var(--ce-9, #ffdcbe) 10%, transparent); }
  li::after { height: calc((100% - 1.8rem) * var(--p)); background: linear-gradient(var(--br-8, #ffb067), var(--br-6, #ff5a1f)); box-shadow: 0 0 4px var(--br-6, #ff5a1f); transition: height 0.6s ease-out; }
  li:last-child::before, li:last-child::after { display: none; }
  .peldano {
    display: grid; place-items: center; width: 2.75rem; height: 1.8rem; font-size: 0.8125rem; font-weight: 600;
    color: var(--ce-4, #6f625a); background: #120e0c; border: 1px solid var(--ce-2, #3b302a); clip-path: polygon(10% 0, 90% 0, 100% 50%, 90% 100%, 10% 100%, 0 50%);
  }
  .que { font-size: 0.875rem; line-height: 1.35; color: var(--ce-5, #8c7d73); }
  .que small { display: block; font-size: 0.75rem; color: var(--ce-4, #6f625a); }
  /* Ganado: la piedra encendida. */
  .si .peldano { color: var(--ce-1, #2a110a); background: linear-gradient(var(--br-9, #ffd08a), var(--br-7, #ff7a2e)); border-color: var(--br-7, #ff9a55); }
  .si .que { color: var(--ce-9, #f3e6dc); }
  /* El próximo: un poco de calor detrás y la marca. */
  .es { background: linear-gradient(to right, color-mix(in srgb, var(--br-7, #ff7828) 10%, transparent), transparent 85%); }
  .es .peldano { color: var(--br-8, #ffb27a); border-color: color-mix(in srgb, var(--br-7, #ff8a3d) 70%, transparent); }
  .es .que { color: var(--ce-9, #ffd9b0); }
  .marca { display: inline-block; margin-left: 0.4rem; padding: 0 0.35rem; font-size: 0.6875rem; font-weight: 600; color: var(--ce-1, #2a110a); background: var(--br-7, #ff8a3d); vertical-align: 0.1em; }

  /* 1366×768 y más bajo: los peldaños más juntos, para que la escalera entre sin scroll. */
  @media (orientation: landscape) and (max-height: 800px) { li { padding-block: 0.2rem; } .que { line-height: 1.25; } }
  @media (orientation: portrait) and (max-width: 1100px) {
    .hitos { gap: 0.35rem; }
    h2 { font-size: 0.9375rem; }
    li { padding: 0.2rem 0; gap: 0.6rem; grid-template-columns: 2.4rem minmax(0, 1fr); }
    li::before, li::after { left: calc(1.2rem - 1px); top: calc(50% + 0.75rem); height: calc(100% - 1.5rem); }
    li::after { height: calc((100% - 1.5rem) * var(--p)); }
    .peldano { width: 2.4rem; height: 1.5rem; font-size: 0.75rem; }
    .que { font-size: 0.8125rem; line-height: 1.25; }
  }
  @media (prefers-reduced-motion: reduce) { .barra i::after, li::after { transition: none; } }
</style>
