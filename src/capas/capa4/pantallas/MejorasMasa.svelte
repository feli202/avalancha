<script lang="ts">
  // Las mejoras que se pagan con Masa solar (Espacio-tiempo, Criticalidad, Antiarena, Materia oscura y Expansión). Las que automatizan, compradas, pasan a ser su interruptor.
  import {
    autoDisponible, canalEspacio, costoEspacio, ecoRebobinar, fuerzaPozo, hayMejoraEspacio, hubble, mediciones, mejorarEspacio, pozoSiempre, puedeEspacio, pulsoPozo, ritmoGigantes, techoTiempo, topeEspacio, type MejoraEspacio, type State,
  } from '../../../core'
  import { txt } from '../../../strings'
  import { formato, formatoMult } from '../../../ui/formato'
  import { juego } from '../../../ui/juego.svelte'
  import * as sonido from '../../../ui/sonido'

  const { claves }: { claves: MejoraEspacio[] } = $props()
  const v = txt.vacio, t = v.espacio
  const s = $derived(juego.s)
  const e = $derived(s.estrella.espacio)

  const efecto: Partial<Record<MejoraEspacio, (s: State) => string>> = {
    pozo_dura: (s) => (pozoSiempre(s) ? t.siempre : txt.reloj(pulsoPozo(s).dura)), pozo_recarga: (s) => (pozoSiempre(s) ? t.siempre : txt.reloj(pulsoPozo(s).recarga)),
    pozo_fuerza: (s) => txt.mult(formatoMult(fuerzaPozo(s))), luz: (s) => txt.mult(formatoMult(10 ** canalEspacio(s, 'T').luz)), tiempo: (s) => txt.reloj(techoTiempo(s)),
    criticalidad: (s) => txt.reloj(1 / ritmoGigantes(s)), rebobinar: (s) => `^${formatoMult(ecoRebobinar(s))}`,
    oscura: (s) => t.mide(mediciones(s).length), hubble: (s) => `H ${txt.mult(formatoMult(hubble(s)))}`,
  }
  /** Lo que da ahora y lo que daría con un nivel más. */
  function cambio(k: MejoraEspacio) {
    const f = efecto[k]
    if (topeEspacio(s, k)) return f ? (f(s) === t.siempre ? t.siempre : `${f(s)} · ${t.hecho}`) : t.hecho
    if (!f) return ''
    const mas = { ...s, estrella: { ...s.estrella, espacio: { ...e, niveles: { ...e.niveles, [k]: e.niveles[k] + 1 } } } }
    return v.nebulosa.efecto(f(s), f(mas))
  }
  function comprar(k: MejoraEspacio) {
    const n = mejorarEspacio(juego.s, k)
    if (n === juego.s) return
    const cierra = !pozoSiempre(juego.s) && pozoSiempre(n)
    juego.s = n
    if (cierra) sonido.hito('color')
    else sonido.compra('other')
  }
</script>

<ul>
  {#each claves.filter((k) => hayMejoraEspacio(s, k)) as k (k)}
    {#if k in t.solas && autoDisponible(s, k)}
      <li class="sola"><label><input type="checkbox" checked={s.auto[k]} onchange={(ev) => (juego.s = { ...juego.s, auto: { ...juego.s.auto, [k]: ev.currentTarget.checked } })} />{t.solas[k]}</label></li>
    {:else}
      <li><button class="gema vacio" aria-disabled={!puedeEspacio(s, k)} title={t.mejoras[k][1]} onclick={() => comprar(k)}>
        <span class="nombre">{t.mejoras[k][0]}</span>{#if !topeEspacio(s, k)}<b>{t.masa(formato(costoEspacio(k, e.niveles[k]), true))}</b>{/if}{#if cambio(k)}<small>{cambio(k)}</small>{/if}
      </button></li>
    {/if}
  {/each}
</ul>

<style>
  ul { display: grid; gap: 0.45rem; margin: 0; padding: 0; list-style: none; }
  .gema { width: 100%; box-sizing: border-box; display: grid; grid-template-columns: 1fr auto; gap: 0.1rem 1rem; padding-block: 0.5rem; text-align: left; align-items: baseline; }
  .nombre { font-weight: 600; white-space: nowrap; }
  b { font-weight: 600; }
  small { grid-column: 1 / -1; font-size: 0.875rem; color: var(--c4-media); }
  .gema:not([aria-disabled='true']) b { color: var(--c4-estrella); }
  .sola label { display: flex; align-items: center; gap: 0.6rem; min-height: 2rem; color: var(--c4-tinta); cursor: var(--mano, pointer); }
  @media (orientation: portrait) and (max-width: 1100px) {
    ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.4rem; }
    .gema { --b: 0.5rem; padding: 0.45rem 0.8rem; grid-template-columns: 1fr; gap: 0; }
    b { font-size: 0.875rem; font-weight: 400; white-space: nowrap; letter-spacing: -0.01em; }
    small { font-size: 0.8125rem; white-space: nowrap; }
    .sola, li:only-child { grid-column: 1 / -1; }
  }
  @media (max-width: 380px) {
    .gema { padding-inline: 0.6rem 0.4rem; }
    b { font-size: 0.8125rem; letter-spacing: -0.02em; }
  }
</style>
