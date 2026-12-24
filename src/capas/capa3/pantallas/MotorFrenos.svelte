<script lang="ts">
  // Pulido de la Capa 3: Qué te frena (docs/capa3/pulido/motor.md). Testigos de tablero de horno: una lámpara encendida por
  // aviso (como mucho 2, reglas en config_capa3.json → pulido.frenos). La luz es fija: nunca parpadea.
  import { frenos } from '../../../core'
  import { txt } from '../../../strings'
  import { formatoMult } from '../../../ui/formato'
  import { juego } from '../../../ui/juego.svelte'

  const p = txt.fuego.pagina
  const lista = $derived(frenos(juego.ver))
</script>

<section class="frenos" aria-labelledby="mot-frenos">
  <h2 id="mot-frenos" class="placa-hierro">{p.secciones.frenos}</h2>
  <ul aria-live="polite">
    {#each lista as f (f.id)}
      <li class="encendido"><i aria-hidden="true"></i>{p.frenos[f.id]?.(f.x !== undefined ? formatoMult(f.x) : '')}</li>
    {:else}
      <li><i aria-hidden="true"></i>{p.sinFrenos}</li>
    {/each}
  </ul>
</section>

<style>
  .frenos { display: grid; gap: 0.4rem; }
  ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.35rem; }
  li { display: grid; grid-template-columns: 0.75rem minmax(0, 1fr); gap: 0.55rem; align-items: start; font-size: 0.8125rem; line-height: 1.35; color: var(--ce-5, #8f7d71); text-wrap: pretty; }
  /* La lámpara: vidrio esmerilado en un aro de hierro; apagada, gris; encendida, ámbar con su halo. */
  i { margin-top: 0.2rem; width: 0.7rem; height: 0.7rem; border-radius: 50%; background: radial-gradient(circle at 35% 35%, var(--ce-3, #4a3e36), #1d1714); box-shadow: 0 0 0 2px var(--ce-1, #2b221d); }
  .encendido { color: var(--ce-9, #f3e6dc); }
  .encendido i { background: radial-gradient(circle at 35% 35%, var(--ce-10, #fff4d6), var(--br-8, #ffb347) 45%, var(--br-5, #c2410c)); box-shadow: 0 0 0 2px var(--ce-2, #3a2a1e), 0 0 10px 2px color-mix(in srgb, var(--br-7, #ff9632) 45%, transparent); }
</style>
