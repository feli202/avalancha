<script lang="ts">
  // Pulido de la Capa 3, fase 5 (docs/capa3/pulido/calor_temple.md 3): Calentar / Enfriar. Grande (en el Motor): los dos
  // modos y el medidor del ciclo con el pico y el valle. Chico (al lado de la pila, en la Arena): un botón que cambia de modo.
  // Solo en partidas beta con Fundiciones (lo decide quien lo usa).
  import {
    CFG3, autoActivo, cambiarModo, ecoTempleX, enfriando, puedeEnfriar, tEquilibrio, templeCiclo,
  } from '../../../core'
  import { txt } from '../../../strings'
  import { formatoMult } from '../../../ui/formato'
  import { ICONOS } from '../../../ui/iconos'
  import { juego } from '../../../ui/juego.svelte'

  let { chico = false }: { chico?: boolean } = $props()

  const tt = txt.fuego.temple
  const T0 = CFG3.temperatura.inicial
  const PT = CFG3.pulido.temperatura
  // Una llama con el mismo trazo que los íconos de los sectores (viewBox −8…8).
  const LLAMA = 'M0 7C-4 7-5.5 4-4.5 1-3.8-1.2-2-2.4-1.5-6.5 1-4.5 4.5-2 4.5 1.5 4.5 4.8 2.6 7 0 7ZM0 7C-1.4 7-2.2 5.8-1.8 4.4-1.4 3.2-0.4 2.4 0 1 1.2 2.2 2 3.4 1.8 4.6 1.6 6.1 1 7 0 7Z'

  const s = $derived(juego.ver)
  const enf = $derived(enfriando(s))
  const puede = $derived(puedeEnfriar(s))
  const teq = $derived(tEquilibrio(s))
  const f = $derived(s.fuego)
  const termo = $derived(autoActivo(s, 'termostato'))
  /** Dónde cae una temperatura en el medidor: 300 K a la izquierda, la de equilibrio a la derecha. */
  const pos = (k: number) => Math.min(1, Math.max(0, (k - T0) / Math.max(1, teq - T0)))
  const n2 = (x: number) => formatoMult(x)
  const k = (x: number) => txt.fuego.kelvin(x)

  const modo = (enfriar: boolean) => (juego.s = cambiarModo(juego.s, enfriar))
</script>

{#if chico}
  <button class="chico" class:frio={enf} aria-pressed={enf} disabled={!puede && !enf}
    aria-label={tt.cambiarA(enf ? tt.calentar : tt.enfriar)} title={enf ? tt.enfriando : tt.calentando} onclick={() => modo(!enf)}>
    <svg viewBox="-8 -8 16 16" aria-hidden="true"><path d={enf ? ICONOS.escarcha : LLAMA} /></svg>
    <span>{enf ? tt.enfriar : tt.calentar}</span>
  </button>
{:else}
  <section class="temple" class:frio={enf} aria-label={tt.temple}>
    <div class="modos" role="radiogroup" aria-label={tt.modo}>
      <button role="radio" class="cal" aria-checked={!enf} onclick={() => modo(false)}>
        <svg viewBox="-8 -8 16 16" aria-hidden="true"><path d={LLAMA} /></svg>{tt.calentar}
      </button>
      <button role="radio" class="enf" aria-checked={enf} disabled={!puede} onclick={() => modo(true)}>
        <svg viewBox="-8 -8 16 16" aria-hidden="true"><path d={ICONOS.escarcha} /></svg>{tt.enfriar}
      </button>
    </div>
    <div class="ciclo">
      <div class="barra" role="meter" aria-label={tt.medidor} aria-valuemin={T0} aria-valuemax={Math.round(teq)} aria-valuenow={Math.round(f.tAct)}
        aria-valuetext="{k(f.tAct)}, {tt.pico} {k(f.pico)}, {tt.valle} {k(f.valle)}, {tt.eq(k(teq))}">
        <i class="lleno" style:--p={pos(f.tAct)}></i>
        <b class="marca" style:--p={pos(PT.bajo * teq)}></b>
        <b class="marca" style:--p={pos(PT.alto * teq)}></b>
        {#if termo}
          <b class="umbral" style:--p={pos(s.automat.termostato.bajo * teq)}></b>
          <b class="umbral" style:--p={pos(s.automat.termostato.alto * teq)}></b>
        {/if}
        <span class="pico" style:--p={pos(f.pico)} aria-hidden="true"></span>
        <span class="valle" style:--p={pos(f.valle)} aria-hidden="true"></span>
      </div>
      <!-- El Temple, los ciclos y el próximo umbral están en la sección Temple del Motor (MotorTemple.svelte). -->
      <p class="num"><span class="eq">{tt.eq(k(teq))}</span> · <span class="nota">
        {#if !puede}{tt.sinEscarcha(txt.fuego.nombres.frio)}
        {:else if f.alto}{tt.cierra(n2(PT.bajo), n2(templeCiclo(f.pico, PT.bajo * teq, ecoTempleX(s))))}
        {:else}{tt.abre(n2(PT.alto))}{/if}
        {#if termo}{' '}{tt.termostato(n2(s.automat.termostato.alto), n2(s.automat.termostato.bajo))}{/if}
      </span></p>
    </div>
  </section>
{/if}

<style>
  /* Fuego y hielo: la brasa del Motor para Calentar, el hielo de la Cristalización para Enfriar. */
  .temple, .chico { --brasa: var(--br-7, #ff8a3d); --frio: var(--fr-9, #a8e4ff); }
  svg { width: 1.1rem; height: 1.1rem; flex: none; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

  .temple { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 0.4rem 1.25rem; min-width: 0; }
  .modos { display: flex; border: 1px solid color-mix(in srgb, var(--ce-9, #ffdcbe) 18%, transparent); }
  .modos button {
    display: inline-flex; align-items: center; gap: 0.45rem; min-height: 2.75rem; padding: 0 1rem; border: 0;
    background: rgb(0 0 0 / 0.35); color: var(--ce-7, #b9a597); font: inherit; font-size: 1rem; font-weight: 600; cursor: pointer;
    transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
  }
  .modos button + button { border-left: 1px solid color-mix(in srgb, var(--ce-9, #ffdcbe) 18%, transparent); }
  .modos .cal[aria-checked='true'] { color: var(--ce-10, #fff3e6); background: linear-gradient(var(--br-4, #a8380f), var(--br-2, #5c1a07)); box-shadow: inset 0 0 0 1px var(--brasa), 0 0 14px color-mix(in srgb, var(--br-6, #ff6a2a) 35%, transparent); }
  .modos .enf[aria-checked='true'] { color: var(--fr-1, #062033); background: linear-gradient(var(--fr-9, #d8f4ff), var(--fr-8, #7cc8ec)); box-shadow: inset 0 0 0 1px var(--fr-10, #e8f9ff), 0 0 14px color-mix(in srgb, var(--fr-8, #8cd2ff) 40%, transparent); }
  .modos button:disabled { opacity: 0.45; cursor: not-allowed; }
  .modos button:focus-visible { outline: 2px solid var(--ce-9, #ffd9b0); outline-offset: -3px; }

  .ciclo { display: grid; gap: 0.3rem; min-width: 0; }
  p { margin: 0; font-size: 0.8125rem; color: var(--ce-7, #b9a597); line-height: 1.35; }
  .nota { color: var(--ce-5, #8f7d71); }
  /* El medidor del ciclo: de 300 K a la de equilibrio; marcas del 30 % y del 70 %, el pico (▲ arriba) y el valle (▼ abajo). */
  .barra { position: relative; height: 0.5rem; margin: 0.45rem 0; background: rgb(255 255 255 / 0.07); }
  .lleno {
    position: absolute; inset: 0 auto 0 0; width: calc(var(--p) * 100%); min-width: 2px;
    background: linear-gradient(to right, var(--br-2, #6e1206), var(--br-6, #ff5a1f) 60%, var(--br-9, #ffd08a)); box-shadow: 0 0 6px var(--br-6, #ff5a1f); transition: width 0.3s linear;
  }
  .frio .lleno { background: linear-gradient(to right, var(--fr-4, #1e5a7a), var(--fr-8, #7cc8ec) 60%, var(--fr-10, #e8f9ff)); box-shadow: 0 0 6px var(--fr-8, #7cc8ec); }
  .marca, .umbral { position: absolute; top: -0.2rem; bottom: -0.2rem; left: calc(var(--p) * 100%); width: 1px; background: color-mix(in srgb, var(--ce-10, #fff0e1) 55%, transparent); }
  .umbral { background: none; border-left: 1px dashed var(--frio); }
  .pico, .valle { position: absolute; left: calc(var(--p) * 100%); width: 0; height: 0; border: 0.3rem solid transparent; translate: -50% 0; transition: left 0.3s linear; }
  .pico { bottom: 100%; border-top-color: var(--br-9, #ffd08a); border-bottom: 0; }
  .valle { top: 100%; border-bottom-color: var(--frio); border-top: 0; }

  .chico {
    display: inline-flex; align-items: center; gap: 0.35rem; min-height: 2.25rem; padding: 0 0.7rem; border: 1px solid color-mix(in srgb, var(--br-7, #ff8a3d) 55%, transparent);
    background: color-mix(in srgb, var(--ce-1, #280e06) 60%, transparent); color: var(--ce-9, #ffd9b0); font: inherit; font-size: 0.8125rem; font-weight: 600; cursor: pointer;
  }
  .chico.frio { border-color: color-mix(in srgb, var(--fr-9, #a8e4ff) 60%, transparent); background: color-mix(in srgb, var(--fr-1, #081e2e) 60%, transparent); color: var(--frio); }
  .chico:disabled { opacity: 0.45; cursor: not-allowed; }
  .chico:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

  @media (prefers-reduced-motion: reduce) { .lleno, .pico, .valle, .modos button { transition: none; } }
  @media (orientation: portrait) and (max-width: 1100px) {
    .temple { grid-template-columns: minmax(0, 1fr); gap: 0.15rem; }
    .modos button { flex: 1; justify-content: center; }
    .chico { min-height: 2.75rem; }
    .barra { margin: 0.4rem 0 0.35rem; }
    p { font-size: 0.75rem; }
  }
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) { .nota { display: none; } }
</style>
