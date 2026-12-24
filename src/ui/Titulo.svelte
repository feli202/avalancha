<script lang="ts">
  // Pantalla de título (siempre al cargar): el nombre sobre la pila del juego, quieta y lejos (Pila.svelte).
  // Mientras está, la economía no corre y el fuera de línea espera (juego.svelte.ts). Al entrar, la cámara se acerca.
  import { onMount } from 'svelte'
  import { fade } from 'svelte/transition'
  import { txt } from '../strings'
  import { ajustes, quieto } from './ajustes.svelte'
  import { sinRastreo } from './estadisticasAnonimas'
  import { juego } from './juego.svelte'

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
    {#if elegir}
      <div class="stats placa base" role="group" aria-labelledby="stats-t">
        <h2 id="stats-t">{txt.elegirStats.titulo}</h2>
        <p>{txt.elegirStats.texto} <a href="{import.meta.env.BASE_URL}privacidad.html" target="_blank" rel="noopener">{txt.opciones.privacidad}</a></p>
        <label><input type="checkbox" bind:checked={ajustes.estadisticas} /> {txt.opciones.estadisticas}</label>
      </div>
    {/if}
    <button bind:this={boton} onclick={entrar}>{elegir ? txt.continuar : juego.hayPartida ? txt.continuar : txt.jugar}</button>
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
  /* Botón: texto con una línea de 1 px, como el resto de la interfaz. */
  button {
    min-width: 10rem; min-height: 3rem; padding: 0 2rem; border: 0; border-bottom: 1px solid var(--apagado); background: none;
    color: var(--tinta); font: inherit; font-size: 1.25rem; font-weight: 600; letter-spacing: 0.02em; cursor: var(--mano, pointer);
    transition: border-color 0.2s; animation: llegar 1.2s 0.4s ease-out both;
  }
  button:hover, button:focus-visible { border-color: var(--tinta); }
  /* La tarjeta de estadísticas: corta, en una caja de la Arena (es de todo el juego), entre el nombre y el botón. */
  .stats { box-sizing: border-box; width: min(26rem, 100%); margin: -1rem 0 1.5rem; padding: 1.1rem 1.2rem; display: grid; gap: 0.7rem;
    text-align: left; color: var(--tinta); animation: llegar 1.2s 0.3s ease-out both; }
  .stats h2 { margin: 0; font-size: 1.1rem; font-weight: 600; }
  .stats p { margin: 0; font-size: 0.88rem; line-height: 1.45; color: var(--tenue); text-wrap: pretty; }
  .stats a { color: inherit; }
  .stats label { display: flex; align-items: center; gap: 0.6rem; min-height: 2.75rem; font-weight: 600; cursor: var(--mano, pointer); }
  .stats input { width: 1.2rem; height: 1.2rem; accent-color: var(--ambar); }
  @keyframes llegar { from { opacity: 0; transform: translateY(0.5rem); } }
  .quieto img, .quieto h1, .quieto button, .quieto .stats { animation-name: aparecer; }
  @keyframes aparecer { from { opacity: 0; } }
</style>
