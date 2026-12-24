<script lang="ts">
  // La pestaña de fuego de Logros: cada logro es una brasa sobre una pared de piedra oscura; apagada, ceniza; conseguida,
  // encendida, y con cada una la pared entera brilla un poco más. Todo quieto (nada se repinta si no cambia); con Reducir
  // destellos o ahorro, el resplandor es más bajo.
  import { txt } from '../../../strings'
  import { quieto } from '../../../ui/ajustes.svelte'
  import IconoCapa from '../../../ui/IconoCapa.svelte'
  import { juego } from '../../../ui/juego.svelte'
  import { RECOMPENSA_C3, descLogro, nombreLogro } from '../../../ui/logros'
  import { daLogro } from '../../../ui/recompensas'

  /** `ver`: los que pasan el filtro; el brillo de la pared sale de todos (`lista`). */
  let { lista, ver }: { lista: string[]; ver: string[] } = $props()
  const brillo = $derived(lista.filter((k) => juego.logros[k]).length / lista.length)
</script>

<div class="pared" class:quieto={quieto()} style:--brillo={brillo}>
  <ol>
    {#each ver as k (k)}
      {@const si = !!juego.logros[k]}
      <li class:si>
        <span class="brasa" aria-hidden="true"><IconoCapa id="brasa" /></span>
        <h3>{nombreLogro(k)}</h3>
        <p>{descLogro(k)}</p>
        <span class="premio da">{txt.logros.da} <span class="tipo">{txt.logros.recompensa[daLogro(k)![0]]}</span> {daLogro(k)![1]}</span>
        {#if RECOMPENSA_C3[k]}
          {@const [tipo, id] = RECOMPENSA_C3[k]}
          <span class="premio"><span class="tipo">{txt.logros.recompensa[tipo]}</span> {txt.cosmeticos[tipo][id]}</span>
        {/if}
        <span class="sr">{si ? txt.logros.conseguido : txt.logros.pendiente}</span>
      </li>
    {/each}
  </ol>
</div>

<style>
  /* Piedra: hiladas y juntas apenas marcadas; encima, el resplandor que crece con --brillo. */
  .pared {
    --luz: 0.5;
    min-height: 100%; box-sizing: border-box; padding: 0.5rem 2rem 2rem;
    background:
      radial-gradient(90% 75% at 50% 100%, color-mix(in srgb, var(--br-6, #ff6020) calc((var(--brillo) * var(--luz)) * 100%), transparent), transparent 75%),
      radial-gradient(60% 50% at 50% 40%, color-mix(in srgb, var(--br-7, #ff963c) calc((var(--brillo) * var(--luz) * 0.4) * 100%), transparent), transparent 80%),
      repeating-linear-gradient(transparent 0 3.9rem, rgb(0 0 0 / 0.55) 3.9rem 4rem),
      repeating-linear-gradient(90deg, rgb(255 255 255 / 0.018) 0 5.3rem, rgb(0 0 0 / 0.35) 5.3rem 5.4rem, rgb(255 255 255 / 0.006) 5.4rem 9.1rem, rgb(0 0 0 / 0.35) 9.1rem 9.2rem),
      var(--c4-fondo-liso, #100d0c);
  }
  .pared.quieto { --luz: 0.28; }
  ol { list-style: none; margin: 0 auto; padding: 0; max-width: 72rem; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0.75rem 1rem; }
  li { position: relative; display: flex; flex-direction: column; align-items: center; gap: 0.2rem; text-align: center; text-shadow: 0 0 0.5rem #000, 0 0 0.2rem #000; }
  .brasa { display: grid; place-items: center; }
  .brasa :global(svg) { width: 3.25rem; height: 3.25rem; overflow: visible; filter: grayscale(1) brightness(0.38); }
  li.si .brasa :global(svg) { filter: drop-shadow(0 0 0.35rem var(--br-7, #ff7a2e)) drop-shadow(0 0 0.9rem color-mix(in srgb, var(--br-6, #ff5a1f) 55%, transparent)) brightness(1.15); }
  .quieto li.si .brasa :global(svg) { filter: drop-shadow(0 0 0.2rem color-mix(in srgb, var(--br-7, #ff7a2e) 60%, transparent)); }
  h3 { margin: 0; font-size: 0.9375rem; font-weight: 600; line-height: 1.2; color: var(--ce-6, #a2948c); }
  li.si h3 { color: var(--br-8, #ffb067); }
  p { margin: 0; font-size: 0.8125rem; line-height: 1.35; color: var(--ce-6, #8f8580); text-wrap: balance; }
  li.si p { color: var(--ce-9, #e6d6cc); }
  .premio { font-size: 0.75rem; line-height: 1.3; text-wrap: balance; color: var(--tenue); }
  .tipo { color: var(--br-7, #ff8a3d); }
  li:not(.si) .premio:not(.da) { filter: grayscale(1) brightness(0.65); }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  @media (max-width: 1023px) { ol { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  @media (max-width: 767px) {
    .pared { padding: 0.75rem 0.5rem 2rem; }
    ol { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.875rem 0.5rem; }
    .brasa :global(svg) { width: 2.5rem; height: 2.5rem; }
    h3 { font-size: 0.8125rem; }
    p { font-size: 0.6875rem; }
  }
</style>
