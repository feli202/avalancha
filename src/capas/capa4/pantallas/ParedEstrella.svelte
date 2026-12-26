<script lang="ts">
  // La pestaña del Vacío en Logros. Los de la tabla periódica llevan el espectro de la familia entera, todas sus líneas en una sola placa (en gris
  // hasta completarla); los demás, el ícono de su sistema. Todo quieto.
  import { CFG4, ELEMENTOS } from '../../../core'
  import { txt } from '../../../strings'
  import { juego } from '../../../ui/juego.svelte'
  import { descLogro, nombreLogro } from '../../../ui/logros'
  import { daLogro } from '../../../ui/recompensas'
  import { GRIS_LOGRO, LINEAS, dibujarEspectro } from '../render/espectro'
  import { lienzo } from '../render/lienzo'
  import { familia } from '../tabla'
  import { SISTEMAS } from './Cabecera.svelte'

  let { ver }: { ver: string[] } = $props()
  const ICONO: Record<string, string> = { colapsos: 'colapso', encendida: 'colapso', cifras: 'vacio', resonancias: 'planetas', estelar: 'elementos', gigantes: 'criticalidad', nubes: 'oscura', z: 'expansion' }
  const CIELO = 'M-6 5-3-1 1.5-3.5 6-6M-3-1 2 3.5 6.5 2M1.5-3.5 2 3.5M-6 5m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0M6-6m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0' // Constelación: no tiene pestaña propia
  const icono = (k: string) => { const [que] = Object.keys(CFG4.logros[k]); return que === 'estelar' ? CIELO : SISTEMAS.find(([id]) => id === ICONO[que])![1] }
  /** Los elementos de la familia que completa el logro. */
  const deFamilia = (k: string) => { const e = CFG4.logros[k].elemento; return e ? ELEMENTOS.filter((_, i) => familia(i + 1) === familia(ELEMENTOS.indexOf(e as string) + 1)) : [] }
</script>

<ol class="estrella">
  {#each ver as k (k)}
    {@const si = !!juego.logros[k]}
    {@const els = deFamilia(k)}
    <li class:si>
      <span class="marca" aria-hidden="true">
        {#if els.length}
          <b>{els.join(' ')}</b><canvas {@attach lienzo((c, w, h, dpr) => dibujarEspectro(c, els.flatMap((e) => LINEAS[e]), w, h, dpr, si ? undefined : GRIS_LOGRO))}></canvas>
        {:else}<svg viewBox="-8 -8 16 16"><path d={icono(k)} /></svg>{/if}
      </span>
      <h3>{nombreLogro(k)}</h3>
      <p>{descLogro(k)}</p>
      <span class="premio">{txt.logros.da} <span class="tipo">{txt.logros.recompensa[daLogro(k)![0]]}</span> {daLogro(k)![1]}</span>
      <span class="sr">{si ? txt.logros.conseguido : txt.logros.pendiente}</span>
    </li>
  {/each}
</ol>

<style>
  .estrella { list-style: none; margin: 0 auto; padding: 0.5rem 2rem 2rem; max-width: 84rem; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 1.5rem 1.25rem; }
  li { position: relative; display: flex; flex-direction: column; gap: 0.25rem; }
  .marca { display: grid; align-content: end; gap: 0.35rem; height: 3.75rem; margin-bottom: 0.25rem; color: #6f6f6b; }
  .marca b { font: 700 0.9375rem/1 var(--c4-escala, monospace); }
  .marca canvas { width: 100%; height: 1.75rem; }
  .marca svg { width: 2.75rem; height: 2.75rem; fill: none; stroke: currentColor; stroke-width: 0.7; stroke-linejoin: round; stroke-linecap: round; overflow: visible; }
  li.si .marca { color: #fff1e6; }
  h3 { margin: 0; font-size: 0.9375rem; font-weight: 600; line-height: 1.2; color: var(--tenue); }
  li.si h3 { color: #fff1e6; }
  p { margin: 0; font-size: 0.8125rem; line-height: 1.35; color: var(--tenue); text-wrap: pretty; }
  .premio { font-size: 0.8125rem; line-height: 1.35; color: var(--tenue); }
  li.si .premio { color: var(--tinta); }
  .tipo { color: #ffc48a; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  @media (max-width: 1023px) { .estrella { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 767px) { .estrella { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 0.5rem 1rem 2rem; gap: 1.25rem 1rem; } }
</style>
