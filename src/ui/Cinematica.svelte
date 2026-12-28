<script lang="ts">
  // Lo común a todas las cinemáticas (cada pantalla dibuja la suya): su sonido y, si ya se vio, el botón de saltarla (también Escape).
  import { untrack } from 'svelte'
  import { txt } from '../strings'
  import { CORTA_MS, juego, saltarCinematica } from './juego.svelte'
  import * as sonido from './sonido'

  /** Segundos de crescendo y de silencio: el acorde cae justo cuando en pantalla pasa lo grande. La Supernova tiene su sonido propio. */
  const TIEMPOS: Record<string, [number, number]> = {
    infinito: [1.8, 0.6], fin: [2.4, 0.8], fundicion: [3, 0.4], ignicion: [4.6, 0.9], vacio: [3.6, 0.6], colapso: [1.6, 0.2],
  }
  $effect(() => {
    const t = TIEMPOS[juego.cinematica]
    // untrack: mover un volumen en el medio no la hace sonar de nuevo.
    if (t) untrack(() => (juego.cineMs === CORTA_MS ? sonido.infinito(0.4, 0.05) : sonido.infinito(...t)))
  })
  const saltar = () => saltarCinematica() && sonido.callar()
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && !e.repeat && saltar()} />

{#if juego.cinematica && juego.cineSaltable && juego.cineMs !== CORTA_MS}
  <button onclick={saltar} aria-keyshortcuts="Escape">{txt.saltarCinematica}</button>
{/if}

<style>
  /* Encima de todo (la Supernova va en 65), abajo al centro; en el celular a la derecha, arriba de la barra de capas (los avisos de logro van del otro lado). */
  button {
    position: fixed; left: 50%; translate: -50%; bottom: calc(var(--nav, 0px) + 1rem); z-index: 70; min-width: 2.75rem; min-height: 2.75rem; padding: 0 0.75rem;
    border: 0; background: none; color: var(--tinta); font: inherit; font-size: 0.9375rem; text-shadow: 0 0 0.4rem #000, 0 0 0.15rem #000; cursor: var(--mano, pointer);
    opacity: 0.75; animation: entrar 0.4s 0.3s ease-out backwards;
  }
  @media (orientation: portrait) and (max-width: 1100px) { button { left: auto; right: 1.25rem; translate: none; } }
  button:is(:hover, :focus-visible) { opacity: 1; }
  @keyframes entrar { from { opacity: 0; } }
</style>
