<script lang="ts">
  // Pulido de la Capa 3: la sección Temple del Motor (docs/capa3/pulido/motor.md). Cuánto Temple hay, qué da (Brasas al fundir
  // y reliquias), el próximo umbral y el Termostato si ya está. La banda usa los colores de revenido del acero (paja, bronce,
  // violeta, azul): el color que toma el metal según cuánto se templó. Calentar / Enfriar y el medidor del ciclo están en el
  // Corazón (Temple.svelte), debajo del iris.
  import { UMBRALES_TEMPLE, autoDisponible, proximoUmbralTemple, templadoX } from '../../../core'
  import { txt } from '../../../strings'
  import { ayuda, ayudaNumero } from '../../../ui/ayudas.svelte'
  import { formatoMult } from '../../../ui/formato'
  import { juego } from '../../../ui/juego.svelte'

  const p = txt.fuego.pagina.temple, tt = txt.fuego.temple
  const s = $derived(juego.ver)
  const T = $derived(s.fuego.temple)
  const tope = UMBRALES_TEMPLE.at(-1)!
  /** Raíz: los umbrales 5, 40, 80, 150 y 250 quedan repartidos a lo largo de la banda. */
  const pos = (x: number) => Math.min(1, Math.sqrt(Math.max(0, x) / tope))
  /** El color de revenido en p, el mismo que marca la banda. Con un poco de blanco, para que el violeta y el azul se lean. */
  const TONOS = [[0, 'paja'], [0.45, 'bronce'], [0.75, 'violeta'], [1, 'azul']] as const
  const revenido = (p: number) => {
    const i = Math.max(1, TONOS.findIndex(([x]) => p <= x)), [a, de] = TONOS[i - 1], [b, hasta] = TONOS[i]
    return `color-mix(in srgb, color-mix(in srgb, var(--${hasta}) ${(100 * (p - a)) / (b - a)}%, var(--${de})) 80%, #fff)`
  }
  const prox = $derived(proximoUmbralTemple(s))
  const hayTermo = $derived(autoDisponible(s, 'termostato'))
  const termo = $derived(hayTermo && s.auto.termostato)
  const th = $derived(s.automat.termostato)
  const alternar = () => (juego.s = { ...juego.s, auto: { ...juego.s.auto, termostato: !juego.s.auto.termostato } })
</script>

<section class="temple" aria-labelledby="mot-temple">
  <h2 id="mot-temple" class="placa-hierro">{txt.fuego.pagina.secciones.temple}</h2>
  <div class="cifra" use:ayuda={() => ayudaNumero(juego.s, 'temple')}>
    <span class="num valor" style:color={revenido(pos(T))}>{formatoMult(T)}</span>
    <span class="num ciclos">{tt.ciclos(s.fuego.ciclos)}</span>
  </div>
  <div class="banda" role="meter" aria-label={tt.temple} aria-valuemin={0} aria-valuemax={tope} aria-valuenow={Math.min(tope, T)} style:--p={pos(T)}>
    {#each UMBRALES_TEMPLE as u (u)}<b class:paso={T >= u} style:--p={pos(u)} title={p.umbral(String(u))}></b>{/each}
  </div>
  <ul class="da">
    <li>{p.brasas(formatoMult(Math.sqrt(1 + T)))}</li>
    <li>{p.reliquias(formatoMult(templadoX(s)))}</li>
  </ul>
  <p class="prox">
    {#if prox !== undefined}{tt.proximo(prox.toLocaleString(txt.locale), tt.umbrales[UMBRALES_TEMPLE.indexOf(prox)])}{:else}{p.todos}{/if}
  </p>
  {#if hayTermo}
    <div class="termo">
      <!-- Los umbrales se eligen en Automatización → Fuego. -->
      <button class="interruptor" role="switch" aria-checked={termo} onclick={alternar}><i></i>{p.termostato}</button>
      <small class="num">{p.termoNota(formatoMult(th.alto), formatoMult(th.bajo))}</small>
    </div>
  {/if}
</section>

<style>
  :global(:root.cielo) .temple { --paja: var(--br-4); --bronce: var(--br-6); --violeta: var(--br-8); --azul: var(--br-10); }
  .temple { --paja: var(--br-8, #e8cf7a); --bronce: var(--br-6, #c08a3e); --violeta: #8a5aa8; --azul: var(--fr-5, #4f7fd0); display: grid; gap: 0.45rem; align-content: start; }
  .cifra { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
  /* El número toma el color del revenido al que llegó. */
  .valor { font-size: 1.75rem; font-weight: 600; line-height: 1; letter-spacing: -0.02em; }
  .ciclos { font-size: 0.8125rem; color: var(--ce-7, #b9a597); }
  .banda { position: relative; height: 0.4rem; margin: 0.2rem 0 0.3rem; background: linear-gradient(90deg, var(--paja), var(--bronce) 45%, var(--violeta) 75%, var(--azul)); opacity: 0.9; }
  /* Lo que falta templar queda en acero sin revenir: oscuro. */
  .banda::after { content: ''; position: absolute; inset: 0 0 0 calc(var(--p) * 100%); background: var(--ce-1, #1c1714); box-shadow: inset 0 0 0 1px var(--ce-2, #2e2520); }
  .banda b { position: absolute; z-index: 1; top: -0.25rem; bottom: -0.25rem; left: calc(var(--p) * 100%); width: 1px; background: var(--ce-3, #5a4a40); }
  .banda b.paso { background: var(--ce-10, #fff3e0); }
  .da { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.1rem; font-size: 0.8125rem; color: var(--ce-9, #e9d6c8); }
  p { margin: 0; font-size: 0.8125rem; line-height: 1.35; color: var(--ce-7, #b9a597); }
  .termo { display: grid; gap: 0.2rem; }
  .termo small { font-size: 0.75rem; color: var(--ce-7, #b9a597); }
  .interruptor { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 2.25rem; padding: 0; border: 0; background: none; color: var(--ce-9, #e9d6c8); font: inherit; font-size: 0.875rem; cursor: pointer; justify-self: start; }
  .interruptor i { position: relative; width: 2rem; height: 1rem; background: var(--ce-1, #241c18); box-shadow: inset 0 0 0 1px var(--ce-3, #4a3a30); }
  .interruptor i::after { content: ''; position: absolute; top: 0.15rem; left: 0.15rem; width: 0.7rem; height: 0.7rem; background: var(--ce-5, #7d6a5e); transition: translate 0.15s; }
  .interruptor[aria-checked='true'] i { background: var(--fr-2, #123247); box-shadow: inset 0 0 0 1px var(--fr-9, #a8e4ff); }
  .interruptor[aria-checked='true'] i::after { translate: 1rem 0; background: var(--fr-9, #a8e4ff); }
  .interruptor:focus-visible { outline: 2px solid var(--ce-9, #ffd9b0); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { .interruptor i::after { transition: none; } }
</style>
