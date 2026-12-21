<script lang="ts">
  // Lámina de prueba de la Capa 4 (debug): tres maquetas quietas con datos de ejemplo. No lee ni toca la partida.
  // ?m=colapso|tabla|vacio elige la maqueta, ?t= la temperatura, ?limpia saca la barra de debug (capturas).
  // Textos de ejemplo acá y no en src/strings: esta página no es parte del juego.
  import { tokens } from '../render/tokens'
  import Colapso from './Colapso.svelte'
  import Tabla from './Tabla.svelte'
  import Vacio from './Vacio.svelte'

  const q = new URLSearchParams(location.search)
  const MAQUETAS = { colapso: 'Colapso', tabla: 'Tabla periódica', vacio: 'Vacío' }
  let m = $state(q.get('m') ?? 'colapso')
  let paso = $state(Math.log10(+(q.get('t') ?? 21300)))
  const T = $derived(10 ** paso)
</script>

<div class="capa4" style={tokens(T)}>
  {#if m !== 'vacio'}
    <nav aria-label="Capas">{#each ['Arena', 'Cristal', 'Fuego', 'Vacío'] as c, i}<button aria-current={i === 3 ? 'page' : undefined}><b>{i + 1}</b>{c}</button>{/each}</nav>
  {/if}
  <main>
    {#if m === 'tabla'}<Tabla {T} />{:else if m === 'vacio'}<Vacio {T} />{:else}<Colapso {T} />{/if}
  </main>
  {#if !q.has('limpia')}
    <form class="debug">
      {#each Object.entries(MAQUETAS) as [k, v]}<label><input type="radio" bind:group={m} value={k} />{v}</label>{/each}
      <label>T <input type="range" min="2.9" max="8" step="0.01" bind:value={paso} /> {Math.round(T).toLocaleString('es-AR')} K</label>
    </form>
  {/if}
</div>

<style>
  .capa4 { position: fixed; inset: 0; display: grid; grid-template: 1fr / auto 1fr; background: var(--c4-negro); color: var(--c4-tinta); font: 400 15px/1.35 var(--c4-fuente); font-variant-ligatures: none; }
  :global(:where(.capa4 button)) { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
  .capa4 :global(:focus-visible) { outline: 1px solid var(--c4-estrella); outline-offset: 3px; }
  main { position: relative; min-width: 0; min-height: 0; grid-column: 2; }
  nav { display: grid; align-content: center; gap: 4px; width: 76px; border-right: 1px solid var(--c4-fina); }
  nav button { display: grid; justify-items: center; height: 72px; align-content: center; color: var(--c4-media); font-size: 13px; }
  nav b { font-size: 22px; line-height: 1.1; font-weight: 400; }
  nav [aria-current] { color: var(--c4-estrella); box-shadow: inset -2px 0 var(--c4-estrella); }
  .debug { position: fixed; right: 0; bottom: 0; display: flex; flex-wrap: wrap; gap: 4px 14px; padding: 6px 10px; background: #000; border: 1px dashed var(--c4-linea); font-size: 13px; }
  @media (orientation: portrait) {
    .capa4 { grid-template: 1fr auto / 1fr; }
    main { grid-column: 1; grid-row: 1; }
    nav { grid-row: 2; grid-template-columns: repeat(4, 1fr); width: auto; gap: 0; border-right: 0; border-top: 1px solid var(--c4-fina); }
    nav button { height: 56px; }
    nav [aria-current] { box-shadow: inset 0 2px var(--c4-estrella); }
    .debug { bottom: 57px; }
  }
</style>
