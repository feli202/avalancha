<script lang="ts">
  // Pulido de la Capa 3, fase 6: el dibujo de cada pieza de la Óptica, en vidrio como las gotas del Horno (ámbar claro con un
  // brillo; la Lente de hielo, celeste y escarchada). SVG quieto: no repinta. Decorativo (el nombre va al lado).
  import type { PiezaOptica } from '../../../core'

  let { p, apagada = false }: { p: PiezaOptica; apagada?: boolean } = $props()
  const id = $derived(`opt-${p}`)
</script>

<svg class="pieza" class:apagada viewBox="-12 -12 24 24" aria-hidden="true">
  <defs>
    <radialGradient id="{id}-v" cx="0.38" cy="0.35" r="0.75">
      <stop offset="0" style:stop-color={p === 'lente' ? '#f4fdff' : 'var(--ce-10, #fffbe8)'} stop-opacity="0.95" />
      <stop offset="0.45" style:stop-color={p === 'lente' ? 'var(--fr-8, #a8e4ff)' : 'var(--br-8, #ffc46b)'} stop-opacity="0.7" />
      <stop offset="1" style:stop-color={p === 'lente' ? 'var(--fr-6, #4fa8d8)' : 'var(--br-6, #ff9a3c)'} stop-opacity="0.35" />
    </radialGradient>
  </defs>
  {#if p === 'lupa'}
    <!-- Lupa: lente redonda con aro de latón y mango de hierro. -->
    <path class="mango" d="M3.2 3.2L9.4 9.4" />
    <circle cx="-2" cy="-2" r="7" fill="url(#{id}-v)" class="aro" />
    <path class="brillo" d="M-6.2 -3.4A4.6 4.6 0 0 1 -3.4 -6.2" />
  {:else if p === 'prisma'}
    <!-- Prisma: entra luz blanca y sale abierta en los 4 colores de la pila. -->
    <path class="rayo" d="M-11.5 1.5L-4 0.4" stroke="var(--ce-10, #fff6e4)" />
    {#each ['var(--ambar, #ffb547)', 'var(--coral, #ff7a6b)', 'var(--jade, #4fd1a5)', 'var(--violeta, #b48cff)'] as c, k}
      <path class="rayo" d="M3.6 0.8L11.5 {-3.5 + k * 2.6}" stroke={c} />
    {/each}
    <path d="M0 -8.5L7.6 6.5H-7.6Z" fill="url(#{id}-v)" class="aro" />
    <path class="brillo" d="M-1.2 -4.6L-4.4 3.6" />
  {:else if p === 'espejo'}
    <!-- Espejo: óvalo plateado con marco de latón y dos reflejos. -->
    <ellipse rx="6.6" ry="9.4" class="marco" />
    <ellipse rx="5.2" ry="8" fill="url(#{id}-v)" />
    <path class="brillo" d="M-3 -2.5L1.5 -6.6M-2.6 2L3.4 -3.6" />
  {:else}
    <!-- Lente de hielo: biconvexa, celeste, con un cristal de escarcha. -->
    <path d="M0 -10.5Q8.4 0 0 10.5Q-8.4 0 0 -10.5Z" fill="url(#{id}-v)" class="aro hielo" />
    <path class="escarcha" d="M0 -3.4V3.4M-2.9 -1.7L2.9 1.7M-2.9 1.7L2.9 -1.7" />
    <path class="brillo" d="M-2.2 -6.4Q-3.6 -3 -3 0" />
  {/if}
</svg>

<style>
  .pieza { width: 1.75rem; height: 1.75rem; flex: none; overflow: visible; }
  .aro { stroke: var(--br-7, #c79a5c); stroke-width: 1.1; }
  .aro.hielo { stroke: var(--fr-8, #8fd3ff); }
  .marco { fill: var(--ce-3, #4a382a); stroke: var(--br-7, #c79a5c); stroke-width: 1.1; }
  .mango { stroke: var(--ce-5, #8a6a4a); stroke-width: 3; stroke-linecap: round; }
  .brillo { fill: none; stroke: var(--ce-10, #fffdf4); stroke-width: 1; stroke-linecap: round; opacity: 0.85; }
  .rayo { fill: none; stroke-width: 1.2; stroke-linecap: round; opacity: 0.9; }
  .escarcha { fill: none; stroke: #f4fdff; stroke-width: 0.8; stroke-linecap: round; opacity: 0.9; }
  .apagada { filter: grayscale(1) brightness(0.6); opacity: 0.6; }
</style>
