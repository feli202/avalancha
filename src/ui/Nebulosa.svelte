<script lang="ts">
  // Capa 4 (beta): la ficha de la Nebulosa, adentro de la pantalla que era la Escarcha: Polvo, lo que calienta el Núcleo, las mejoras
  // de la Escarcha evolucionadas y el Telescopio. Todo se paga con Vidrio. Las reglas están en capas/capa4/nebulosa.ts.
  import {
    MEJORAS_NEBULOSA, PIEZAS_TELESCOPIO, comprarNebulosa, costoNebulosaLog10, fuentesCanal, hayTelescopio, nebulosaProximamente, nivelNebulosa, polvo,
    puedeComprarNebulosa, ritmoNebulosa, sistemaHecho, type CompraNebulosa, type State,
  } from '../core'
  import Decimal from 'break_infinity.js'
  import { txt } from '../strings'
  import { ayuda } from './ayudas.svelte'
  import { formato, formatoMult } from './formato'
  import { juego } from './juego.svelte'
  import * as sonido from './sonido'

  const t = txt.vacio.nebulosa
  const s = $derived(juego.s)
  const n2 = (x: number) => x.toLocaleString(txt.locale, { maximumFractionDigits: 2 })
  const calienta = (e: State) => 10 ** fuentesCanal(e, 'T').nebulosa
  /** Lo que mueve cada compra, en el nivel que tenga `e`. */
  const MIDE: Record<CompraNebulosa, (e: State) => number> = {
    condensacion: (e) => polvo(e) / polvo(con(e, 'condensacion', 0)), brillo: calienta, acrecion: () => 1,
    espejo: (e) => polvo(e) / polvo(con(e, 'espejo', 0)), placa: (e) => ritmoNebulosa(e) / ritmoNebulosa(con(e, 'placa', 0)),
  }
  function con(e: State, k: CompraNebulosa, n: number): State {
    const x = k in e.estrella.telescopio ? 'telescopio' : 'nebulosa'
    return { ...e, estrella: { ...e.estrella, [x]: { ...e.estrella[x], [k]: n } } }
  }
  function comprar(k: CompraNebulosa) {
    const n = comprarNebulosa(juego.s, k)
    if (n === juego.s) return
    juego.s = n
    sonido.compra('other')
  }
</script>

{#snippet compra(k: CompraNebulosa)}
  {@const n = nivelNebulosa(s, k)}
  {@const m = t.mejoras[k]}
  {#if nebulosaProximamente(k)}
    <p class="futura"><b>{m[0]}</b> <span>{m[2]('')}</span><small>{m[1]}</small></p>
  {:else}
    <button class="mejora gema" aria-disabled={!puedeComprarNebulosa(s, k)} onclick={() => comprar(k)}
      use:ayuda={() => ({ titulo: m[0], que: m[1] })}>
      <b>{m[0]}<span class="nv">{t.nv(n)}</span></b>
      <span class="costo num">{formato(Decimal.pow10(costoNebulosaLog10(k, n)), true)}</span>
      <small class="num">{t.efecto(m[2](formatoMult(MIDE[k](s))), m[2](formatoMult(MIDE[k](con(s, k, n + 1)))))}</small>
    </button>
  {/if}
{/snippet}

<dl class="num" data-guia="c4_nebulosa">
  <div use:ayuda={() => ({ titulo: t.polvo, que: t.polvoQue })}><dt>{t.polvo}</dt><dd>{n2(polvo(s))}</dd></div>
  <div use:ayuda={() => ({ titulo: t.calienta, que: t.calientaQue })}><dt>{t.calienta}</dt><dd class="luz">×{formatoMult(calienta(s))}</dd></div>
  <div use:ayuda={() => ({ titulo: t.edad, que: t.edadQue })}><dt>{t.edad}</dt><dd>{t.horas(n2(s.estrella.neb))}</dd><small>{t.ritmo(formatoMult(ritmoNebulosa(s)))}</small></div>
</dl>
<p class="nota num">{#if !sistemaHecho('planetas')}{t.planetas}{" "}{/if}<b>{t.vidrio(formato(s.fuego.vidrio))}</b></p>
{#each MEJORAS_NEBULOSA as k (k)}{@render compra(k)}{/each}
<h3>{t.telescopio}</h3>
{#if hayTelescopio(s)}{#each PIEZAS_TELESCOPIO as k (k)}{@render compra(k)}{/each}{:else}<p class="nota">{t.abreTelescopio}</p>{/if}

<style>
  dl { display: grid; grid-template-columns: repeat(3, auto); justify-content: space-between; gap: 0.6rem; margin: 0; }
  dt { color: var(--c4-media); font-size: 0.8125rem; }
  dd { margin: 0.125rem 0 0; font-size: 1.125rem; font-weight: 600; }
  .luz { color: var(--c4-estrella); }
  small { display: block; color: var(--c4-media); font-size: 0.8125rem; }
  p { margin: 0; text-align: left; font-size: 0.8125rem; }
  .nota { color: var(--c4-media); }
  .nota b { color: var(--c4-tinta); font-weight: 600; }
  h3 { margin: 0; padding-top: 0.5rem; border-top: 1px solid var(--c4-fina); font-size: 0.9375rem; font-weight: 600; }
  .mejora { --b: 1rem; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0.15rem 0.7rem; padding: 0.5rem 1.4rem; font-size: 0.9375rem; line-height: 1.25; text-align: left; }
  .mejora b { font-weight: 600; }
  .nv { margin-left: 0.4rem; color: var(--c4-media); font-size: 0.8125rem; font-weight: 400; }
  .costo { color: var(--c4-estrella); font-weight: 600; }
  [aria-disabled='true'] .costo { color: var(--c4-media); }
  .mejora small, .futura small { grid-column: 1 / span 2; }
  .futura { display: grid; grid-template-columns: 1fr auto; gap: 0.1rem 0.7rem; padding: 0.4rem 1.4rem; color: var(--c4-media); }
  .futura b { font-weight: 600; font-size: 0.9375rem; }
</style>
