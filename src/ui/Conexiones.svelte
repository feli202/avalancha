<script lang="ts">
  // Limpieza de la Capa 3 (pulido/limpieza.md): de qué se alimenta esta pantalla y a qué le da potencia, en dos grupos con
  // palabras ("Se alimenta de: Cristales · calor del Motor (×1,00)" / "Potencia a: la Arena"). Cada chip dice su número con
  // unidad, tiene un tooltip de una frase (mouse o mantener presionado) y tocarlo lleva a esa pantalla. El detalle completo, en
  // el Flujo del Motor.
  import { txt } from '../strings'
  import { ayuda } from './ayudas.svelte'
  import { conexiones, type Destino, type Enlace } from './conexiones'
  import { ICONOS, LLAMA } from './iconos'
  import { enCielo, lugarPiel } from './cielo.svelte'
  import { juego } from './juego.svelte'

  let { pantalla }: { pantalla: string } = $props()
  const c = txt.fuego.conexiones
  const lados = $derived(conexiones(juego.s, pantalla, juego.horno))
  // Sin ningún número la barra no dice nada que no diga la pantalla (p. ej. la Escarcha sin fuego): no va.
  const dice = $derived([...lados.entra, ...lados.sale].some((e) => e.valor || e.detalle))
  const lugar = (d: Destino) => { const k = d.horno ? 'horno' : (d.pantalla ?? d.capa); return lugarPiel(k, c.lugares[k]) }
  function ir(d: Destino) {
    juego.horno = !!d.horno
    if (d.capa === 'capa4') juego.sistema = 'planetas'
    else if (d.pantalla) juego.pantalla = d.pantalla
    juego.capa = d.capa
  }
  /** Con la piel de la Capa 4, el calor es del Núcleo. */
  const chip = (e: Enlace) => (e.id === 'motor' && enCielo() ? txt.vacio.calorNucleo : c.nombres[e.id])
  const nombre = (e: Enlace) => `${chip(e)}${e.valor ? ` (${e.valor})` : ''}`
  const tip = (e: Enlace) => ({ titulo: nombre(e), que: c.que[e.id], ahora: e.detalle ?? (e.valor ? c.ahora(e.valor) : undefined), prox: c.ir(lugar(e.ir)), hielo: e.frio })
</script>

{#snippet icono(k: string)}
  {#if k === 'llama'}<svg viewBox="-6 -7 12 14" aria-hidden="true"><path d={LLAMA} /></svg>
  {:else}<svg viewBox="-8 -8 16 16" aria-hidden="true"><path d={ICONOS[k]} /></svg>{/if}
{/snippet}
{#snippet grupo(rotulo: string, es: Enlace[])}
  <div class="lado">
    <span class="rotulo">{rotulo}</span>
    {#each es as e, i (e.id)}
      {#if i}<span class="punto" aria-hidden="true">·</span>{/if}
      <button class="boca" class:frio={e.frio} aria-label="{rotulo} {nombre(e)}. {c.que[e.id]} {c.ir(lugar(e.ir))}" use:ayuda={() => tip(e)} onclick={() => ir(e.ir)}>
        {@render icono(e.icono)}<span class="nombre">{chip(e)}</span>{#if e.valor}<span class="num">({e.valor})</span>{/if}
      </button>
    {/each}
  </div>
{/snippet}

{#if dice}
  <div class="conexiones" data-guia="c3_conexiones" role="group" aria-label={c.titulo}>
    {#if lados.entra.length}{@render grupo(c.entra, lados.entra)}{/if}
    {#if lados.sale.length}{@render grupo(c.sale, lados.sale)}{/if}
  </div>
{/if}

<style>
  .conexiones { justify-self: center; display: flex; align-items: center; gap: 0.5rem 2rem; max-width: 100%; padding-inline: 0.25rem; font-size: 0.75rem; }
  .lado { display: flex; align-items: center; gap: 0.35rem; flex: none; }
  .rotulo { color: var(--apagado); font-size: 0.75rem; white-space: nowrap; margin-right: 0.15rem; }
  .punto { color: var(--apagado); }
  .boca {
    display: flex; align-items: center; gap: 0.35rem; flex: none; min-height: 1.75rem; padding: 0.15rem 0.6rem 0.15rem 0.45rem;
    border: 0; font: inherit; color: var(--ce-9, #ffd2b0); cursor: var(--mano, pointer); white-space: nowrap;
    clip-path: polygon(0.4rem 0, 100% 0, 100% calc(100% - 0.4rem), calc(100% - 0.4rem) 100%, 0 100%, 0 0.4rem);
    background: var(--tex-brasa-fria), linear-gradient(180deg, var(--ce-1, #2e1d16), var(--ce-1, #1a110d));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--br-7, #ff823c) 50%, transparent), inset 0 1px 0 color-mix(in srgb, var(--ce-8, #ffc896) 28%, transparent);
    transition: filter 0.2s;
  }
  .boca.frio {
    color: var(--escarcha); background: var(--tex-escarcha), linear-gradient(180deg, var(--hielo-placa), var(--hielo-placa-2));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--fr-9, #9fe3f5) 42%, transparent), inset 0 1px 0 color-mix(in srgb, var(--fr-10, #dcf5ff) 32%, transparent);
  }
  .boca:hover, .boca:focus-visible { filter: brightness(1.3); }
  .boca svg { width: 0.9rem; flex: none; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
  .boca svg:has(path[d^='M0-6C']) { fill: currentColor; stroke: none; }
  .num { color: color-mix(in srgb, currentColor 75%, transparent); }

  @media (max-width: 760px) {
    /* Un solo renglón: si no entra, se corre de costado dentro de su caja (nunca ensancha la pantalla ni le come alto a la Red). */
    .conexiones {
      justify-self: stretch; justify-content: safe center; min-width: 0; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none;
      gap: 0.75rem; padding-inline: 0.6rem; font-size: 0.6875rem;
      mask-image: linear-gradient(90deg, transparent, #000 0.6rem, #000 calc(100% - 0.6rem), transparent);
    }
    .conexiones::-webkit-scrollbar { display: none; }
    .lado { gap: 0.2rem; }
    .rotulo { font-size: 0.6875rem; margin-right: 0; }
    .boca svg { display: none; }
    /* 44 px para el dedo: una franja transparente arriba y abajo (--z); la placa se ve igual y no come alto. */
    .conexiones { position: relative; z-index: 1; margin-block: -0.575rem; }
    .boca {
      --z: 0.575rem; min-height: 2.75rem; padding-inline: 0.35rem; border: 0 solid transparent; border-block-width: var(--z); background-clip: padding-box;
      clip-path: polygon(0.4rem 0, 100% 0, 100% calc(100% - var(--z) - 0.4rem), calc(100% - 0.4rem) calc(100% - var(--z)), calc(100% - 0.4rem) 100%, 0 100%, 0 calc(var(--z) + 0.4rem), 0.4rem var(--z));
    }
  }
</style>
