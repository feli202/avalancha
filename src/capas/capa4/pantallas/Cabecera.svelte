<script module lang="ts">
  import { autoActivo, hayAntiarena, hayCriticalidad, hayExpansion, hayOscura, hayPozo, hayVacio, papelLleno, planetas, puedeColapsar, puedeComprarElemento, puedeImplosionar, puedeRebobinar, type State } from '../../../core'

  export type Sistema = 'colapso' | 'elementos' | 'planetas' | 'vacio' | 'espacio' | 'criticalidad' | 'antiarena' | 'oscura' | 'expansion'
  /** Vertical y con poco alto (360×640, o un celular con la barra del navegador). El mismo corte que en el CSS de cada pantalla. */
  export const esBajo = (w: number, h: number) => w < h && w <= 1100 && h <= 720
  /** Dónde termina la cabecera ahí, en píxeles. */
  export const ALTO_BAJO = 134
  /** Los sistemas que tienen algo nuevo o esperándote: el punto de su pestaña y el de la capa. */
  export const conPunto = (s: State, vistos: Record<string, boolean>): Sistema[] => ([
    ['colapso', puedeColapsar(s)], ['elementos', puedeComprarElemento(s) || (s.estrella.elementos > 0 && !vistos.c4_tabla)], ['planetas', planetas(s).length > 0 && !vistos.c4_planetas],
    ['espacio', hayPozo(s) && !vistos.c4_pozo], ['criticalidad', hayCriticalidad(s) && (!vistos.c4_sismo || (papelLleno(s) && !autoActivo(s, 'papel')))],
    ['antiarena', hayAntiarena(s) && (!vistos.c4_antiarena || (!autoActivo(s, 'antiarena') && (puedeImplosionar(s) || puedeRebobinar(s))))], ['vacio', hayVacio(s) && !vistos.c4_vacio],
    ['oscura', hayOscura(s) && (!vistos.c4_oscura || (!s.estrella.oscura.leida && !autoActivo(s, 'seguimiento')))], ['expansion', hayExpansion(s) && !vistos.c4_expansion],
  ] as [Sistema, boolean][]).filter(([, si]) => si).map(([id]) => id)
  // Un ícono por sistema, dibujado con lo que mide (viewBox -8 -8 16 16, solo trazo), como los de ui/iconos.ts.
  export const SISTEMAS = [
    ['colapso', 'M-7.5-4C-3.5-3.5-3.5 6 0 6S3.5-3.5 7.5-4M0 2.5m-2.6-2.5a2.6 2.6 0 1 0 5.2 0 2.6 2.6 0 1 0-5.2 0'],
    ['elementos', 'M-7-7h3.5V7H-7ZM3.5-7H7V7H3.5ZM-3.5 0h7M-3.5 7h7M0 0V7M-7-3.5h3.5M-7 0h3.5M-7 3.5H7M3.5-3.5H7M3.5 0H7'],
    ['planetas', 'M0 0m-1.6 0a1.6 1.6 0 1 0 3.2 0 1.6 1.6 0 1 0-3.2 0M0 0m-7 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M0 0m-4.3 0a4.3 4.3 0 1 0 8.6 0 4.3 4.3 0 1 0-8.6 0'],
    ['vacio', 'M0 0m-6 0a6 6 0 1 0 12 0 6 6 0 1 0-12 0M0 0H6M0-8V-6M0 6V8M-8 0H-6M6 0H8'],
    ['espacio', 'M-5.5-5.4 5.5 5.4M5.5-5.4-5.5 5.4M-5.5-5.4a5.5 1.7 0 1 0 11 0 5.5 1.7 0 1 0-11 0M-5.5 5.4a5.5 1.7 0 1 0 11 0 5.5 1.7 0 1 0-11 0'], // el cono de luz
    ['criticalidad', 'M-8 2H-5L-3.5-1-2 4.5 0.5-7 3 5.5 4.5 0.5 5.5 2H8'], // la aguja
    ['antiarena', 'M0 0m-7 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M0-5V-1.5M-1.6-3 0-1.5 1.6-3M0 5V1.5M-1.6 3 0 1.5 1.6 3M-5 0H-1.5M-3-1.6-1.5 0-3 1.6M5 0H1.5M3-1.6 1.5 0 3 1.6'], // todo cae al centro
    ['oscura', 'M-7-7.5V7H7.5M-5-3C-3-6.5-1.5-1.5 0.5-1.5S4-4 7.5-4M-5-1.5-4.4-0.7M-2.8 1.2-2 1.9M-0.2 3 0.8 3.4M3 4.1 4.1 4.3M6.3 4.7 7.4 4.8'], // la curva de rotación, y la de Kepler punteada
    ['expansion', 'M0 0m-2.6 0a2.6 2.6 0 1 0 5.2 0 2.6 2.6 0 1 0-5.2 0M0-4.4V-7.8M-1.6-6.2 0-7.8 1.6-6.2M0 4.4V7.8M-1.6 6.2 0 7.8 1.6 6.2M-4.4 0H-7.8M-6.2-1.6-7.8 0-6.2 1.6M4.4 0H7.8M6.2-1.6 7.8 0 6.2 1.6'], // todo se aleja
  ] as const
</script>

<script lang="ts">
  // La cabecera de las pantallas de la Capa 4: la Temperatura del Núcleo en grande, dos datos y las pestañas de los sistemas.
  import type { Snippet } from 'svelte'
  import { compresionNucleo, tNucleo } from '../../../core'
  import { txt } from '../../../strings'
  import { ayuda, ayudaNumero, type Numero } from '../../../ui/ayudas.svelte'
  import { juego } from '../../../ui/juego.svelte'

  const { datos, children }: { datos: [rotulo: string, valor: string, ayuda?: Numero][]; children?: Snippet } = $props()
  const v = txt.vacio, kelvin = txt.fuego.kelvin
  const s = $derived(juego.ver)
  const T = $derived(tNucleo(s))
  const actual = $derived(s.fuego.tAct * compresionNucleo(s))
  const punto = $derived(conPunto(s, juego.vistos))
  const ABRE: Partial<Record<Sistema, (s: State) => boolean>> = { planetas: (s) => planetas(s).length > 0, vacio: hayVacio, espacio: hayPozo, criticalidad: hayCriticalidad, antiarena: hayAntiarena, oscura: hayOscura, expansion: hayExpansion }
  const pestanas = $derived(SISTEMAS.filter(([id]) => ABRE[id]?.(s) ?? true))
</script>

<header>
  <dl>
    <div class="principal" use:ayuda={() => ayudaNumero(juego.s, 'nucleo')} style:--n={kelvin(T).length}><dt>{v.temperatura}</dt><dd>{kelvin(T)}{#if actual < T * 0.99}<small>{v.ahora(kelvin(actual))}</small>{/if}</dd></div>
    {#each datos as [dt, dd, k]}{#if k}<div use:ayuda={() => ayudaNumero(juego.s, k)}><dt>{dt}</dt><dd>{dd}</dd></div>{:else}<div><dt>{dt}</dt><dd>{dd}</dd></div>{/if}{/each}
  </dl>
  <div class="fila">
  {#if s.estrella.elementos}
    <nav class="pestanas-hielo" class:muchas={pestanas.length > 5} class:todas={pestanas.length > 7} aria-label={v.sistemas}>
      {#each pestanas as [id, d] (id)}
        <button aria-current={juego.sistema === id ? 'page' : undefined} aria-label={v.pantallas[id]} title={v.pantallas[id]} onclick={() => (juego.sistema = id)}>
          <svg viewBox="-8 -8 16 16" aria-hidden="true"><path {d} /></svg><span class="nombre">{v.pantallas[id]}</span>{#if punto.includes(id) && juego.sistema !== id}<i></i>{/if}
        </button>
      {/each}
    </nav>
  {/if}
  {@render children?.()}
  </div>
</header>

<style>
  header { position: absolute; left: 7rem; right: 2rem; top: 2rem; z-index: 1; pointer-events: none; transition: opacity 0.9s; }
  header button, dl > div { pointer-events: auto; }
  dl { margin: 0; display: flex; align-items: end; gap: 0.5rem 3rem; }
  dt { font-size: 0.875rem; color: var(--c4-media); }
  dd { margin: 0.125rem 0 0; font-size: 1.5rem; font-weight: 600; line-height: 1; letter-spacing: -0.02em; white-space: nowrap; }
  small { margin-left: 0.6rem; font-size: 1rem; font-weight: 500; letter-spacing: 0; color: var(--c4-media); }
  .principal dd { font-size: clamp(2.5rem, 4vw, 3.75rem); letter-spacing: -0.03em; color: var(--c4-estrella); }
  .fila { display: flex; align-items: center; gap: 2rem; margin-top: 0.75rem; min-height: 2.75rem; }
  .pestanas-hielo button { color: var(--c4-media); }
  .pestanas-hielo button[aria-current] { color: #fff; }
  /* Con las siete: más juntas y, si el panel de la derecha las taparía, solo la que mirás dice su nombre. */
  .muchas { column-gap: 1.15rem; }
  @media (max-width: 1359px) { .muchas button:not([aria-current]) .nombre { display: none; } }
  /* Con ocho o nueve: el nombre chico debajo de su ícono, así se leen todas. */
  @media (min-width: 1100px) and (orientation: landscape) {
    .todas { column-gap: 1rem; }
    .todas button { flex-direction: column; justify-content: center; gap: 0.2rem; padding-bottom: 0.3rem; font-size: 0.75rem; }
    .todas button .nombre { display: inline !important; }
    .todas i { position: absolute; top: 0; left: calc(50% + 0.7rem); }
  }
  .pestanas-hielo i { width: 0.4rem; height: 0.4rem; rotate: 45deg; background: var(--c4-estrella); }
  header :global(p) { margin: 0; max-width: 44rem; font-size: 0.9375rem; color: var(--c4-media); }
  @media (orientation: portrait) and (max-width: 1100px) {
    header { left: 1rem; right: 1rem; top: 3.5rem; }
    dl { gap: 0 1rem; }
    dt { white-space: nowrap; font-size: 0.8125rem; }
    dd { font-size: 1.125rem; }
    small { display: block; margin: 0.2rem 0 0; font-size: 0.8125rem; }
    .principal dd { font-size: min(2.125rem, calc(22.5rem / var(--n))); } /* con más cifras, más chico: las tres columnas entran */
    .fila { display: grid; gap: 0.5rem; margin-top: 0.375rem; min-height: 0; }
    .pestanas-hielo button { flex: 1 1 auto; } /* cada pestaña según su nombre: así entran las cinco */
    .muchas { column-gap: 0; }
    header :global(p) { font-size: 0.875rem; }
  }
  /* Vertical y bajo (360×640, o un celular con la barra del navegador): */
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    /* la cifra va al lado de los íconos y los otros datos, en un renglón: la cabecera termina en ALTO_BAJO */
    header { top: 0.75rem; }
    dl { flex-wrap: wrap; }
    dl div { display: flex; align-items: baseline; gap: 0.4rem; }
    dd { margin: 0; font-size: 1rem; }
    .principal { flex: 0 0 100%; display: block; min-height: 2.75rem; }
    .principal dt { position: absolute; clip-path: inset(50%); }
    .principal dd { font-size: min(1.75rem, calc(15.5rem / var(--n))); }
    small { margin-top: 0.1rem; font-size: min(0.8125rem, calc(9.9rem / var(--n))); }
  }
</style>
