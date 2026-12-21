<script lang="ts">
  // Lámina de prueba de la Capa 4 (debug): tres maquetas con datos de ejemplo. No lee ni toca la partida.
  // ?m=colapso|tabla|vacio elige la maqueta, ?t= la temperatura, ?limpia saca la barra de debug (capturas).
  // Textos de ejemplo acá y no en src/strings: esta página no es parte del juego.
  import IconoCapa from '../../../ui/IconoCapa.svelte'
  import { tokens } from '../render/tokens'
  import Colapso from './Colapso.svelte'
  import Tabla from './Tabla.svelte'
  import Vacio from './Vacio.svelte'

  const q = new URLSearchParams(location.search)
  let m = $state(q.get('m') ?? 'colapso')
  let paso = $state(Math.log10(+(q.get('t') ?? 21300)))
  const T = $derived(10 ** paso)
  const CAPAS = [['pila', 'Arena'], ['cristalizacion', 'Crista­lización'], ['brasa', 'Motor'], ['capa4', 'Capa 4']]
  // Un ícono por sistema, dibujado con lo que mide (viewBox -8 -8 16 16, solo trazo), como los de ui/iconos.ts.
  const PESTANAS = [
    ['colapso', 'Colapso', 'M-7.5-4C-3.5-3.5-3.5 6 0 6S3.5-3.5 7.5-4M0 2.5m-2.6-2.5a2.6 2.6 0 1 0 5.2 0 2.6 2.6 0 1 0-5.2 0'],
    ['tabla', 'Elementos', 'M-7-7h3.5V7H-7ZM3.5-7H7V7H3.5ZM-3.5 0h7M-3.5 7h7M0 0V7M-7-3.5h3.5M-7 0h3.5M-7 3.5H7M3.5-3.5H7M3.5 0H7'],
    ['', 'Constelación', 'M-6 5-3-2 3 1 6-6M-6 3.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2M-3-3.1a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2M3-.1a1.1 1.1 0 1 0 0 2.2A1.1 1.1 0 0 0 3-.1M6-7.1a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2'],
    ['', 'Planetas', 'M0-2.2A2.2 2.2 0 1 0 0 2.2 2.2 2.2 0 0 0 0-2.2M-7 0A7 3.2 0 1 0 7 0 7 3.2 0 0 0-7 0M5.2-3.4a1 1 0 1 0 .1 0'],
    ['vacio', 'Vacío', 'M0-7A7 7 0 1 0 0 7 7 7 0 0 0 0-7M0 0H7M0-1v2'],
  ]
  const HERRAMIENTAS = [
    'M1.5 6a1.5 1.5 0 0 1 1.5-1.5h2.2L6.7 2.5h4.6l1.5 2H15A1.5 1.5 0 0 1 16.5 6v8a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 14zM12 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    'M5 2.5h8v4a4 4 0 0 1-8 0zM9 10.5v3M6 15.5h6M5 4H2.5a2.5 2.5 0 0 0 2.6 3M13 4h2.5a2.5 2.5 0 0 1-2.6 3',
    'M3 15.5V9M7 15.5V3M11 15.5V7M15 15.5v-4M1.5 15.5h15',
    'M2 5h8M14 5h2M2 13h2M8 13h8M14 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M8 13a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
    'M16.5 9a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M6.9 6.9a2.2 2.2 0 1 1 3 2.05c-.55.22-.9.7-.9 1.3v.5M9 13v.2',
  ]
</script>

<div class="capa4 {m}" style={tokens(T)}>
  {#if m === 'vacio'}
    <Vacio {T} salir={() => (m = 'colapso')} />
  {:else}
    {#if m === 'colapso'}<Colapso {T} />{:else}<Tabla {T} />{/if}
    <header>
      <dl>
        <div class="principal"><dt>Temperatura</dt><dd>{Math.round(T).toLocaleString('es-AR')} K</dd></div>
        <div><dt>Masas solares</dt><dd>{m === 'colapso' && T < 6000 ? 0 : 212}</dd></div>
        <div><dt>Elementos</dt><dd>{m === 'colapso' && T < 6000 ? 1 : 10}<small>&nbsp;/ 26</small></dd></div>
      </dl>
      <nav class="pestanas-hielo" aria-label="Sistemas">
        {#each PESTANAS as [id, nombre, d]}<button aria-current={m === id ? 'page' : undefined} onclick={() => id && (m = id)}><svg viewBox="-8 -8 16 16" aria-hidden="true"><path {d} /></svg><span class="nombre">{nombre}</span></button>{/each}
      </nav>
    </header>
    <nav class="capas" aria-label="Capas">
      {#each CAPAS as [id, nombre]}
        <button class={id} aria-current={id === 'capa4' ? 'page' : undefined}>
          {#if id === 'capa4'}
            <!-- El pozo con la estrella adentro. -->
            <svg viewBox="-12 -12 24 24" aria-hidden="true">
              {#each [[11, 4.4, -5.5, 0.35], [8.2, 3.2, -3.4, 0.55], [5.8, 2.2, -0.6, 0.8]] as [rx, ry, cy, o]}<ellipse {rx} {ry} {cy} fill="none" stroke="var(--c4-estrella)" stroke-width="0.9" opacity={o} />{/each}
              <circle cy="3.4" r="5" fill="var(--c4-estrella)" /><path d="M-1.6 0.4h3.2v1.4h1.4v3.2h-1.4v1.4h-3.2v-1.4h-1.4v-3.2h1.4Z" fill="#fff" opacity="0.85" />
            </svg>
          {:else}<IconoCapa {id} />{/if}
          <span>{nombre}</span>
        </button>
      {/each}
    </nav>
    <div class="herramientas">{#each HERRAMIENTAS as d}<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path {d} /></svg>{/each}</div>
  {/if}
  {#if !q.has('limpia')}
    <form class="debug">
      {#each [['colapso', 'Colapso'], ['tabla', 'Tabla'], ['vacio', 'Vacío']] as [k, v]}<label><input type="radio" bind:group={m} value={k} />{v}</label>{/each}
      <label>T <input type="range" min="2.9" max="8" step="0.01" bind:value={paso} /> {Math.round(T).toLocaleString('es-AR')} K</label>
    </form>
  {/if}
</div>

<style>
  .capa4 { position: fixed; inset: 0; overflow: hidden; background: var(--c4-fondo), #000; color: var(--c4-tinta); font-size: 1rem; line-height: 1.3; font-variant-numeric: tabular-nums; }
  .capa4 :global(:focus-visible) { outline: 2px solid var(--c4-estrella); outline-offset: 2px; }
  header { position: absolute; left: 7rem; right: 2rem; top: 2rem; pointer-events: none; }
  header button { pointer-events: auto; }
  dl { display: flex; align-items: end; gap: 0.5rem 3rem; margin: 0; }
  dt { font-size: 0.875rem; color: var(--c4-media); }
  dd { margin: 0.125rem 0 0; font-size: 1.5rem; font-weight: 600; line-height: 1; letter-spacing: -0.02em; }
  dd small { font-size: 1rem; font-weight: 500; color: var(--c4-media); }
  .principal dd { font-size: clamp(2.5rem, 4vw, 3.75rem); letter-spacing: -0.03em; color: var(--c4-estrella); }
  .pestanas-hielo { margin-top: 1rem; }
  .herramientas { position: absolute; top: 2rem; right: 2rem; display: flex; gap: 1.6rem; padding: 0.8rem 0; color: var(--c4-media); }
  .herramientas svg { fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; }

  .capas { position: absolute; left: 0; top: 50%; translate: 0 -50%; display: grid; gap: 0.25rem; padding: 1.5rem 0; background: linear-gradient(to right, rgb(0 0 0 / 0.55), transparent); mask: linear-gradient(transparent, #000 1.5rem, #000 calc(100% - 1.5rem), transparent); }
  .capas button { --c: var(--ambar); position: relative; display: grid; justify-items: center; align-content: center; gap: 0.3rem; width: 5rem; min-height: 4.5rem; padding: 0.5rem 0.25rem; border: 0; background: none; color: var(--apagado); font: inherit; font-size: 0.6875rem; line-height: 1.1; text-align: center; cursor: pointer; }
  .capas .capa4 { --c: var(--c4-estrella); position: relative; inset: auto; overflow: visible; background: radial-gradient(60% 55% at 50% 38%, color-mix(in srgb, var(--c) 18%, transparent), transparent 75%); color: var(--c); font-size: 0.6875rem; font-weight: 600; }
  .capas :global(svg) { width: 2.25rem; height: 2.25rem; overflow: visible; }
  .capas button:not(.capa4) :global(svg) { filter: saturate(0.55) brightness(0.8); opacity: 0.75; }
  .capas .capa4 svg { filter: drop-shadow(0 0 0.45rem color-mix(in srgb, var(--c) 60%, transparent)); }
  .capas .capa4::after { content: ''; position: absolute; left: 0; top: 50%; width: 2px; height: 1.75rem; translate: 0 -50%; border-radius: 0 2px 2px 0; background: var(--c); box-shadow: 0 0 0.5rem var(--c); }

  .debug { position: absolute; right: 0; top: 0; z-index: 9; display: flex; flex-wrap: wrap; gap: 4px 14px; padding: 4px 10px; background: #000; border: 1px dashed var(--c4-linea); font-size: 13px; }
  @media (orientation: portrait) and (max-width: 1100px) {
    header { left: 1rem; right: 1rem; top: 3.5rem; }
    .herramientas { top: 0.35rem; right: 1rem; }
    dl { gap: 0 1.5rem; }
    .principal dd { font-size: 2.125rem; }
    dd { font-size: 1.125rem; }
    dt { font-size: 0.75rem; }
    dd small { font-size: 0.8125rem; }
    .pestanas-hielo { margin-top: 0.5rem; }
    .capas { top: auto; bottom: 0; right: 0; translate: none; display: flex; gap: 0; height: var(--nav); padding: 0 0.5rem env(safe-area-inset-bottom); border-top: 1px solid var(--borde); mask: none; background: linear-gradient(rgb(6 8 16 / 0.97), rgb(3 4 9 / 0.99)); }
    .capas button { flex: 1; min-height: 0; gap: 0.2rem; }
    .capas :global(svg) { width: 1.625rem; height: 1.625rem; }
    .capas .capa4::after { left: 50%; top: -1px; width: 1.75rem; height: 2px; translate: -50% 0; }
  }
</style>
