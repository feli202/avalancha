<script lang="ts">
  // La tarjeta de comunidad: a la hora y a las dos horas de juego activo (pestaña visible, fuera del título), y a las tres
  // la de las donaciones; una vez cada una y nunca más (avisoComunidad.ts, en el guardado). No tapa el juego ni toma el foco: el juego y las teclas siguen.
  // Nunca encima de un pop-up de reliquias, de una cinemática o de otro cartel: espera a que se cierren.
  import { onDestroy } from 'svelte'
  import { instalar } from '../instalar.svelte'
  import { txt } from '../strings'
  import { VECES, contar, esApoyo, mostrado, toca } from './avisoComunidad'
  import { apoyo } from './donaciones.svelte'
  import Comunidad from './Comunidad.svelte'
  import { hayCartel, juego } from './juego.svelte'

  let abierta = $state(false)
  const reloj = setInterval(() => {
    if (document.hidden || juego.titulo || juego.comunidad.vistas.length >= VECES) return
    juego.comunidad = contar(juego.comunidad)
    if (toca(juego.comunidad) && !abierta && !hayCartel() && !juego.cinematica && !instalar.abierta && !apoyo.abierta && juego.calculo === null) {
      juego.comunidad = mostrado(juego.comunidad) // cuenta al salir: recargar con la tarjeta abierta no la repite
      abierta = true
    }
  }, 1000)
  onDestroy(() => clearInterval(reloj))
  const pide = $derived(esApoyo(juego.comunidad))
  const cerrar = () => (abierta = false)
</script>

{#if abierta && !juego.titulo}
  <aside class="tarjeta placa base" aria-labelledby="comunidad-titulo">
    <button class="cerrar" onclick={cerrar} aria-label={txt.comunidad.cerrar}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
    </button>
    <div class="cabeza">
      <img class="pila" src="{import.meta.env.BASE_URL}iconos/icono-192.png" alt="" width="48" height="48" />
      <div>
        <h2 id="comunidad-titulo">{pide ? txt.apoyo.aviso : txt.comunidad.titulo}</h2>
        <p>{pide ? txt.apoyo.avisoTexto : txt.comunidad.texto}</p>
      </div>
    </div>
    {#if pide}<button class="gema base" onclick={() => { cerrar(); apoyo.abierta = true }}>{txt.apoyo.ver}</button>{:else}<Comunidad onclick={cerrar} />{/if}
  </aside>
{/if}

<style>
  /* Abajo al centro, debajo de la pila: lejos de la tienda, de Comprimir y del aviso de logros (abajo a la derecha). En el celular,
     más chica y arriba de la hoja, como la nota de reliquias. Sin fondo que tape: lo de alrededor se sigue tocando. */
  .tarjeta {
    position: fixed; left: 50%; bottom: 1.5rem; translate: -50% 0; z-index: 4; box-sizing: border-box; width: min(22rem, calc(100% - 2rem));
    padding: 0.95rem 1rem 1rem; display: grid; gap: 0.8rem; color: var(--tinta);
    animation: llegar 0.5s cubic-bezier(0.2, 0.8, 0.3, 1);
  }
  .cabeza { display: grid; grid-template-columns: auto 1fr; gap: 0.8rem; align-items: center; padding-right: 2rem; }
  .pila { width: 3rem; height: 3rem; border-radius: 0.7rem; box-shadow: 0 0 1.2rem color-mix(in srgb, var(--ambar) 22%, transparent); }
  h2 { margin: 0 0 0.2rem; font-size: 1.05rem; font-weight: 600; letter-spacing: -0.01em; color: var(--tinta); }
  p { margin: 0; font-size: 0.875rem; line-height: 1.4; color: var(--tenue); text-wrap: pretty; }
  .tarjeta :global(.comunidad) { flex-wrap: nowrap; gap: 0.5rem; }
  .tarjeta :global(.comunidad .link) { flex: 1; justify-content: center; }
  .gema { min-height: 2.75rem; font: inherit; font-weight: 600; cursor: var(--mano, pointer); }
  .cerrar {
    position: absolute; top: 0.25rem; right: 0.25rem; width: 2.75rem; height: 2.75rem; display: grid; place-items: center;
    border: 0; background: none; color: var(--tenue); cursor: var(--mano, pointer);
  }
  .cerrar:hover, .cerrar:focus-visible { color: var(--tinta); }
  .cerrar svg { width: 1rem; height: 1rem; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; }
  @keyframes llegar { from { opacity: 0; transform: translateY(1rem); } }
  :global(.reducir-movimiento) .tarjeta { animation: none; }
  @media (orientation: portrait) and (max-width: 1100px) {
    .tarjeta { bottom: calc(45dvh + 0.5rem); padding: 0.7rem 0.8rem 0.8rem; gap: 0.6rem; }
    .cabeza { gap: 0.65rem; }
    .pila { width: 2.5rem; height: 2.5rem; border-radius: 0.55rem; }
    h2 { font-size: 0.975rem; margin: 0 0 0.1rem; }
    p { font-size: 0.8125rem; line-height: 1.35; }
    .tarjeta :global(.comunidad .link) { min-height: 2.75rem; padding: 0 0.6rem; }
  }
</style>
