<script lang="ts">
  // Pantalla de título (siempre al cargar): el nombre sobre la pila del juego, quieta y lejos (Pila.svelte).
  // Mientras está, la economía no corre y el fuera de línea espera (juego.svelte.ts). Al entrar, la cámara se acerca.
  import { onMount } from 'svelte'
  import { fade } from 'svelte/transition'
  import { txt } from '../strings'
  import { ajustes, quieto } from './ajustes.svelte'
  import { sinRastreo } from './estadisticasAnonimas'
  import { juego } from './juego.svelte'
  import { descPartida } from './PestanasCapa.svelte'

  // Una sola vez (también para los que ya jugaban): elegir las estadísticas antes de entrar. Con Do Not Track no se pregunta.
  const elegir = !ajustes.estadisticasElegidas && !sinRastreo()
  function entrar() {
    ajustes.estadisticasElegidas = true
    juego.titulo = false
  }

  let boton: HTMLButtonElement
  onMount(() => boton.focus())
</script>

<div class="titulo" class:quieto={quieto()} out:fade={{ duration: 700 }}>
  <div class="centro">
    <img src="{import.meta.env.BASE_URL}logo.svg" alt="" width="64" height="64" />
    <h1>{txt.titulo}</h1>
    <button bind:this={boton} onclick={entrar}>{juego.hayPartida ? txt.continuar : txt.jugar}</button>
    {#if juego.hayPartida}<p class="partida num">{descPartida(juego.s)}</p>{/if}
    {#if elegir}
      <div class="stats" role="group" aria-label={txt.elegirStats.titulo}>
        <label><input type="checkbox" bind:checked={ajustes.estadisticas} /> {txt.opciones.estadisticas}</label>
        <p>{txt.elegirStats.texto} <a href="{import.meta.env.BASE_URL}privacidad.html" target="_blank" rel="noopener">{txt.opciones.privacidad}</a></p>
      </div>
    {/if}
  </div>
</div>

<style>
  /* Viñeteado: el nombre se lee sobre la pila, que se intuye detrás. */
  .titulo { position: fixed; inset: 0; z-index: 10;
    background: radial-gradient(ellipse at center, rgb(7 8 15 / 0.55) 0, rgb(7 8 15 / 0.35) 45%, rgb(7 8 15 / 0.9) 100%); }
  .centro { display: grid; place-content: center; justify-items: center; height: 100%; padding: 1rem; }
  img { width: clamp(3rem, 9vw, 4.5rem); height: auto; margin-bottom: 1.25rem; animation: llegar 1.2s ease-out both; }
  h1 {
    margin: 0 0 2.5rem; font-size: clamp(3rem, 13vw, 7.5rem); font-weight: 600; line-height: 0.95; letter-spacing: -0.05em;
    text-shadow: 0 0 2.5rem color-mix(in srgb, var(--br-8, #ffb547) 25%, transparent), 0 0 1rem var(--fondo); animation: llegar 1.2s 0.15s ease-out both;
  }
  /* Botón: texto con una línea de 1 px, como el resto de la interfaz; con el foco, la misma línea en ámbar. */
  button {
    min-width: 12rem; min-height: 3.25rem; padding: 0 2rem; border: 1px solid var(--apagado); background: rgb(7 8 15 / 0.5);
    color: var(--tinta); font: inherit; font-size: 1.25rem; font-weight: 600; letter-spacing: 0.02em; cursor: var(--mano, pointer);
    transition: border-color 0.2s, background 0.2s; animation: llegar 1.2s 0.4s ease-out both;
  }
  button:hover { border-color: var(--tinta); background: rgb(232 233 243 / 0.08); }
  button:focus-visible { outline: none; border-color: var(--ambar); }
  button:active { background: rgb(232 233 243 / 0.14); }
  .partida { margin: 1rem 0 0; font-size: 0.9375rem; color: var(--tenue); animation: llegar 1.2s 0.5s ease-out both; }
  /* Las estadísticas anónimas: a la vista antes de entrar, pero sin taparle el lugar al juego. */
  .stats { width: min(26rem, 100%); margin-top: 1.75rem; display: grid; justify-items: center; gap: 0.25rem; text-align: center; animation: llegar 1.2s 0.6s ease-out both; }
  /* Al pie de la pantalla: el nombre y el botón quedan siempre en el centro. En las muy bajas (itch.io), debajo del botón. */
  @media (min-height: 560px) { .stats { position: absolute; left: 0; right: 0; bottom: 1.5rem; margin: 0 auto; padding: 0 1rem; box-sizing: content-box; max-width: calc(100% - 2rem); } }
  .stats p { margin: 0; font-size: 0.8125rem; line-height: 1.45; color: var(--tenue); text-wrap: pretty; }
  .stats a { color: inherit; }
  .stats label { display: flex; align-items: center; gap: 0.6rem; min-height: 2.75rem; font-size: 0.9375rem; cursor: var(--mano, pointer); }
  .stats input { width: 1.2rem; height: 1.2rem; accent-color: var(--ambar); }
  @keyframes llegar { from { opacity: 0; transform: translateY(0.5rem); } }
  .quieto img, .quieto h1, .quieto button, .quieto .partida, .quieto .stats { animation-name: aparecer; }
  /* Apaisada y chica (itch.io, 640×360): entra todo. */
  @media (max-height: 480px) { img { margin-bottom: 0.5rem; } h1 { margin-bottom: 1rem; font-size: 3.5rem; } .stats { margin-top: 0.5rem; } }
  @keyframes aparecer { from { opacity: 0; } }
</style>
