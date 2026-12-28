<script lang="ts" module>
  import type { State } from '../core'
  import { CAPAS, capasVisibles } from './logros'
  import { txt } from '../strings'

  export interface PestanaCapa { id: string; bloqueada?: boolean }
  /** Una pestaña por capa; las no alcanzadas, bloqueadas. La de fuego solo en la beta. */
  export const pestanasDeCapas = (s: State, beta: boolean): PestanaCapa[] =>
    capasVisibles(beta, s).map((c) => ({ id: c.id, bloqueada: !c.abierta(s) }))
  /** La recordada, si se puede abrir; si no, la primera. */
  export const pestanaVisible = (ps: PestanaCapa[], recordada: string) =>
    ps.some((p) => p.id === recordada && !p.bloqueada) ? recordada : ps[0].id
  /** "Cristalización, 12 h 5 min de juego": hasta dónde llegó una partida (inicio, Ajustes). */
  export const descPartida = (s: State) => txt.opciones.enCapa(txt.logros.capas[[...CAPAS].reverse().find((c) => c.abierta(s))!.id], txt.duracion(s.tiempoTotal))
</script>

<script lang="ts">
  // La fila de pestañas por capa, con los íconos de la barra lateral: la usan Logros y Aspectos.
  import IconoCapa from './IconoCapa.svelte'

  let { pestanas, activa, elegir }: { pestanas: PestanaCapa[]; activa: string; elegir: (id: string) => void } = $props()

  // Flechas entre pestañas (patrón de ARIA), salteando las bloqueadas.
  function flechas(e: KeyboardEvent) {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const libres = pestanas.filter((p) => !p.bloqueada).map((p) => p.id)
    const id = libres[(libres.indexOf(activa) + d + libres.length) % libres.length]
    elegir(id)
    ;(e.currentTarget as HTMLElement).querySelector<HTMLElement>(`[data-capa="${id}"]`)?.focus()
  }
</script>

<div class="capas-tabs" role="tablist" aria-label={txt.logros.porCapa} tabindex="-1" onkeydown={flechas}>
  {#each pestanas as p (p.id)}
    <button
      role="tab" data-capa={p.id} class={p.id} aria-selected={activa === p.id} aria-disabled={!!p.bloqueada}
      tabindex={activa === p.id ? 0 : -1} title={p.bloqueada ? txt.logros.bloqueada[p.id] : undefined}
      onclick={() => !p.bloqueada && elegir(p.id)}
    >
      <IconoCapa id={p.id} />
      <span>{txt.logros.capas[p.id]}</span>
      {#if p.bloqueada}<span class="sr">{txt.logros.bloqueada[p.id]}</span>{/if}
    </button>
  {/each}
</div>

<style>
  .capas-tabs { display: flex; gap: 0.25rem; }
  button {
    --c: var(--acento, var(--ambar));
    display: grid; justify-items: center; align-content: center; gap: 0.2rem; flex: 0 1 7rem; min-width: 0; min-height: 3.5rem; padding: 0.25rem 0.125rem;
    border: 0; border-bottom: 2px solid transparent; background: none; color: var(--apagado); font: inherit; font-size: 0.75rem; font-weight: 600;
    cursor: var(--mano, pointer); transition: color 0.15s;
  }
  .cristalizacion { --c: var(--hielo); }
  .fuego { --c: var(--br-7, #ff8a3d); }
  .secretos { --c: var(--tinta); }
  .vacio { --c: var(--ce-10, #fff1e6); } /* la luz de una estrella de 5.778 K */
  button:focus-visible { outline-offset: -2px; } /* adentro: la fila recorta lo que sobresale */
  button:hover { color: var(--tenue); }
  button[aria-selected='true'] { color: var(--c); border-bottom-color: var(--c); }
  button :global(svg) { opacity: 0.6; }
  button[aria-selected='true'] :global(svg) { opacity: 1; }
  /* No alcanzada: solo la silueta. */
  button[aria-disabled='true'] { cursor: not-allowed; opacity: 0.55; }
  button[aria-disabled='true'] :global(svg) { opacity: 1; filter: brightness(0) invert(0.28); }
  span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sr { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }
  button { position: relative; }
  @media (max-width: 767px) {
    button { flex: 1 1 auto; font-size: 0.6875rem; } /* con las cinco, el lugar se reparte según el nombre */
  }
</style>
