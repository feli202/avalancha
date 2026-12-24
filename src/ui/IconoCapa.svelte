<script lang="ts">
  // El ícono de cada capa, el mismo dibujo de la barra lateral (Capas.svelte), quieto. `brasa`: la del Motor.
  // shortcut: los trazos están copiados de Capas.svelte (allá se animan); si cambia un ícono, cambiarlo en los dos.
  let { id }: { id: string } = $props()
  const GRANOS = [[-1.3, -2.8, 1], [1.7, -2.8, 0.7], [-2.8, 0.2, 0.9], [0.2, 0.2, 1], [3.2, 0.2, 0.75], [-5.8, 3.2, 0.7], [-2.8, 3.2, 0.85], [0.2, 3.2, 0.65], [3.2, 3.2, 0.9], [6.2, 3.2, 0.6], [-8.8, 6.2, 0.55], [-5.8, 6.2, 0.75], [-2.8, 6.2, 0.6], [0.2, 6.2, 0.8], [3.2, 6.2, 0.55], [6.2, 6.2, 0.7], [9.2, 6.2, 0.5]]
</script>

<svg viewBox="-12 -12 24 24" width="28" height="28" aria-hidden="true">
  {#if id === 'pila'}
    {#each GRANOS as [x, y, o]}<rect {x} {y} width="2.6" height="2.6" fill="var(--acento, var(--ambar))" opacity={o} />{/each}
  {:else if id === 'cristalizacion'}
    <path d="M0-11 5.5-6V6L0 11-5.5 6V-6Z" fill="var(--fr-2, #0f3a4d)" />
    <path d="M0-11-5.5-6V6L0 11Z" fill="var(--hielo)" opacity="0.35" />
    <path d="M0-11 5.5-6V6L0 11Z" fill="var(--hielo)" opacity="0.7" />
    <path d="M0-11 5.5-6 0-3.5-5.5-6Z" fill="var(--escarcha)" opacity="0.85" />
    <path d="M0-3.5V11M0-11-5.5-6V6L0 11 5.5 6V-6Z" fill="none" stroke="var(--escarcha)" stroke-width="0.6" stroke-linejoin="round" opacity="0.8" />
  {:else if id === 'fuego'}
    <path d="M-2-11 5-9.5 10-3 9.5 5 3 10.5-5 10-10 4-9.5-4.5Z" fill="#141016" stroke="#2a2329" stroke-width="0.8" stroke-linejoin="round" />
    <path d="M-1.5-3.5 1 0-2 3.5M1 0 5.5 1.5M-2 3.5 0.5 8M-1.5-3.5-5.5-5" fill="none" stroke="var(--br-7, #ff7a2e)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
  {:else if id === 'brasa'}
    <path d="M-8.5 3.5-6.5-4-1-8.5 5.5-6.5 9-0.5 7 6.5 0.5 9.5-6 8Z" fill="var(--br-7, #ff7a2e)" stroke="var(--ce-1, #2a110a)" stroke-width="0.9" stroke-linejoin="round" />
    <path d="M-4.5-3.5-0.5-0.5 4-2.5M-0.5-0.5-1 4.5 3.5 6.5M-1 4.5-5.5 3.5" fill="none" stroke="var(--ce-1, #3a1408)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.75" />
  {:else if id === 'vacio'}
    <ellipse rx="11" ry="4.4" cy="-5.5" fill="none" stroke="var(--ce-10, #fff1e6)" stroke-width="0.9" opacity="0.35" /><ellipse rx="8.2" ry="3.2" cy="-3.4" fill="none" stroke="var(--ce-10, #fff1e6)" stroke-width="0.9" opacity="0.6" />
    <circle cy="3.4" r="5" fill="var(--ce-10, #fff1e6)" />
  {:else}
    <!-- Secretos: no es una capa; un signo de pregunta. -->
    <path d="M-4-4.5a4 4 0 1 1 5.5 3.7C0 0 0 1 0 3M0 7.5v.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
  {/if}
</svg>
