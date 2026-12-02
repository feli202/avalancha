<script lang="ts">
  // Limpieza de la Capa 2 (pulido/limpieza.md): de dónde viene lo que usa esta pantalla y a dónde va lo que da. Un caño con la
  // pantalla en el medio: a la izquierda lo que entra, a la derecha lo que sale; cada boca es una placa chica (brasa si es del
  // fuego, hielo si es del frío) con su número de ahora, y tocarla lleva a esa pantalla. En el celular, solo ícono y número.
  import { txt } from '../strings'
  import { conexiones, type Destino, type Enlace } from './conexiones'
  import { ICONOS, LLAMA } from './iconos'
  import { juego } from './juego.svelte'

  let { pantalla }: { pantalla: string } = $props()
  const c = txt.fuego.conexiones
  const lados = $derived(conexiones(juego.s, pantalla, juego.horno))
  // En el celular la fila puede no entrar: arranca con la pantalla actual al medio (se ve un poco de cada lado).
  let fila = $state<HTMLElement>()
  $effect(() => {
    void [pantalla, juego.horno, fila] // solo al cambiar de pantalla, no en cada cuadro (el jugador puede correrla)
    requestAnimationFrame(() => {
      const a = fila?.querySelector<HTMLElement>('.aqui')
      if (fila && a && fila.scrollWidth > fila.clientWidth) fila.scrollLeft = a.offsetLeft - (fila.clientWidth - a.offsetWidth) / 2
    })
  })
  const lugar = (d: Destino) => c.lugares[d.horno ? 'horno' : (d.pantalla ?? d.capa)]
  function ir(d: Destino) {
    juego.horno = !!d.horno
    if (d.pantalla) juego.pantalla = d.pantalla
    juego.capa = d.capa
  }
</script>

{#snippet icono(k: string)}
  {#if k === 'llama'}<svg viewBox="-6 -7 12 14" aria-hidden="true"><path d={LLAMA} /></svg>
  {:else}<svg viewBox="-8 -8 16 16" aria-hidden="true"><path d={ICONOS[k]} /></svg>{/if}
{/snippet}
{#snippet boca(e: Enlace, lado: string)}
  <button class="boca" class:frio={e.frio} class:solo={!e.valor} title={c.que[e.id]} aria-label="{lado}: {c.nombres[e.id]}{e.valor ? ` ${e.valor}` : ''}. {c.ir(lugar(e.ir))}" onclick={() => ir(e.ir)}>
    {@render icono(e.icono)}<span class="nombre">{c.nombres[e.id]}</span>{#if e.valor}<b class="num">{e.valor}</b>{/if}
  </button>
{/snippet}

{#if lados.entra.length || lados.sale.length}
  <div class="conexiones" role="group" aria-label={c.titulo} bind:this={fila}>
    <span class="rotulo">{c.entra}</span>
    {#each lados.entra as e (e.id)}{@render boca(e, c.entra)}{/each}
    <span class="aqui" aria-hidden="true">{@render icono(pantalla === 'estratos' && juego.horno ? 'llama' : pantalla)}</span>
    {#each lados.sale as e (e.id)}{@render boca(e, c.sale)}{/each}
    <span class="rotulo">{c.sale}</span>
  </div>
{/if}

<style>
  /* Un solo caño de hierro corre detrás de toda la fila (de izquierda a derecha: lo que viene, la pantalla, lo que va) y las bocas
     se apoyan encima. La veta de calor corre en el sentido del flujo. */
  .conexiones {
    position: relative; isolation: isolate; justify-self: center; display: flex; align-items: center; gap: 0.85rem; max-width: 100%;
    padding-inline: 0.25rem; font-size: 0.75rem;
  }
  .conexiones::before {
    content: ''; position: absolute; z-index: -1; left: 4.5rem; right: 3.5rem; top: 50%; height: 4px; translate: 0 -50%; border-radius: 2px;
    background: linear-gradient(90deg, transparent, rgb(255 150 80 / 0.8) 47%, rgb(255 220 170 / 0.95) 50%, rgb(255 150 80 / 0.8) 53%, transparent) 0 0 / 22rem 100% repeat-x,
      linear-gradient(#3a2419, #22150f);
    box-shadow: 0 0 0 1px rgb(0 0 0 / 0.55), 0 1px 0 1px rgb(255 140 70 / 0.12), 0 0 8px rgb(255 110 40 / 0.15);
    animation: correr 5s linear infinite;
  }
  @keyframes correr { from { background-position: 0 0, 0 0; } to { background-position: 22rem 0, 0 0; } }
  .rotulo { color: var(--apagado); font-size: 0.6875rem; letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap; }
  /* La pantalla donde estás: un remache de metal al rojo con su ícono. */
  .aqui {
    display: grid; place-items: center; flex: none; width: 2rem; aspect-ratio: 1; margin-inline: 0.15rem;
    clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
    background: radial-gradient(circle at 50% 35%, #ffd9a8, #e8702e 45%, #5a2210 82%);
  }
  .aqui svg { width: 56%; fill: none; stroke: #2a0d04; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
  .aqui svg:has(path[d^='M0-6C']) { fill: #2a0d04; stroke: none; }
  .boca {
    display: flex; align-items: center; gap: 0.4rem; flex: none; min-height: 1.85rem; padding: 0.2rem 0.65rem 0.2rem 0.5rem;
    border: 0; font: inherit; color: #ffd2b0; cursor: var(--mano, pointer); white-space: nowrap;
    clip-path: polygon(0.45rem 0, 100% 0, 100% calc(100% - 0.45rem), calc(100% - 0.45rem) 100%, 0 100%, 0 0.45rem);
    background: var(--tex-brasa-fria), linear-gradient(180deg, #2e1d16, #1a110d);
    box-shadow: inset 0 0 0 1px rgb(255 130 60 / 0.5), inset 0 1px 0 rgb(255 200 150 / 0.28);
    transition: filter 0.2s;
  }
  .boca.frio {
    color: var(--escarcha); background: var(--tex-escarcha), linear-gradient(180deg, var(--hielo-placa), var(--hielo-placa-2));
    box-shadow: inset 0 0 0 1px rgb(159 227 245 / 0.42), inset 0 1px 0 rgb(220 245 255 / 0.32);
  }
  .boca:hover, .boca:focus-visible { filter: brightness(1.3); }
  .boca svg { width: 0.95rem; flex: none; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
  .boca svg:has(path[d^='M0-6C']) { fill: currentColor; stroke: none; }
  .nombre { color: color-mix(in srgb, currentColor 70%, transparent); }
  .num { font-weight: 700; }

  /* Reducir movimiento / destellos: la veta queda quieta. */
  :global(.quieto) .conexiones::before, :global(.calma) .conexiones::before { animation: none; }

  @media (max-width: 1100px) {
    .rotulo { display: none; }
    .conexiones::before { left: 1rem; right: 1rem; }
  }
  @media (max-width: 760px) {
    /* Si no entra, la fila se corre de costado sola (nunca ensancha la pantalla). */
    .conexiones { justify-self: stretch; justify-content: safe center; min-width: 0; overflow-x: auto; scrollbar-width: none; gap: 0.4rem; padding-block: 0.1rem; font-size: 0.6875rem; }
    .conexiones::-webkit-scrollbar { display: none; }
    .conexiones { mask-image: linear-gradient(90deg, transparent, #000 0.9rem, #000 calc(100% - 0.9rem), transparent); }
    .conexiones::before { left: 0; right: 0; }
    .boca:not(.solo) .nombre { display: none; } /* sin número, el nombre se queda: un ícono solo no dice nada */
    .boca { min-height: 1.85rem; padding-inline: 0.4rem 0.5rem; gap: 0.25rem; }
    .aqui { width: 1.6rem; }
  }
</style>
