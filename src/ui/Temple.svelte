<script lang="ts">
  // Pulido de la Capa 2, fase 5 (docs/capa2/pulido/calor_temple.md 3): Calentar / Enfriar. Grande (en el Motor): los dos
  // modos y el medidor del ciclo con el pico y el valle. Chico (al lado de la pila, en la Arena): un botón que cambia de modo.
  // Solo en partidas beta con Fundiciones (lo decide quien lo usa).
  import {
    CFG2, autoActivo, cambiarModo, enfriando, proximoUmbralTemple, puedeEnfriar, tEquilibrio, templeCiclo, UMBRALES_TEMPLE,
  } from '../core'
  import { txt } from '../strings'
  import { formatoMult } from './formato'
  import { ICONOS } from './iconos'
  import { juego } from './juego.svelte'

  let { chico = false }: { chico?: boolean } = $props()

  const tt = txt.fuego.temple
  const T0 = CFG2.temperatura.inicial
  const PT = CFG2.pulido.temperatura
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
  const proximo = $derived(proximoUmbralTemple(s))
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
      <p class="num"><b>{tt.temple} {n2(f.temple)}</b> · {tt.ciclos(f.ciclos)} · <span class="eq">{tt.eq(k(teq))}</span></p>
      <p class="num nota">
        {#if !puede}{tt.sinEscarcha(txt.fuego.nombres.frio)}
        {:else if f.alto}{tt.cierra(n2(PT.bajo), n2(templeCiclo(f.pico, PT.bajo * teq)))}
        {:else}{tt.abre(n2(PT.alto))}{/if}
        {#if termo}{' '}{tt.termostato(n2(s.automat.termostato.alto), n2(s.automat.termostato.bajo))}
        {:else if proximo !== undefined && puede}<span class="prox">{' '}{tt.proximo(proximo.toLocaleString(txt.locale), tt.umbrales[UMBRALES_TEMPLE.indexOf(proximo)])}</span>{/if}
      </p>
    </div>
  </section>
{/if}

<style>
  /* Fuego y hielo: la brasa del Motor para Calentar, el hielo de la Cristalización para Enfriar. */
  .temple, .chico { --brasa: #ff8a3d; --frio: #a8e4ff; }
  svg { width: 1.1rem; height: 1.1rem; flex: none; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

  .temple { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 0.4rem 1.25rem; min-width: 0; }
  .modos { display: flex; border: 1px solid rgb(255 220 190 / 0.18); }
  .modos button {
    display: inline-flex; align-items: center; gap: 0.45rem; min-height: 2.75rem; padding: 0 1rem; border: 0;
    background: rgb(0 0 0 / 0.35); color: #b9a597; font: inherit; font-size: 1rem; font-weight: 600; cursor: pointer;
    transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
  }
  .modos button + button { border-left: 1px solid rgb(255 220 190 / 0.18); }
  .modos .cal[aria-checked='true'] { color: #fff3e6; background: linear-gradient(#a8380f, #5c1a07); box-shadow: inset 0 0 0 1px var(--brasa), 0 0 14px rgb(255 106 42 / 0.35); }
  .modos .enf[aria-checked='true'] { color: #062033; background: linear-gradient(#d8f4ff, #7cc8ec); box-shadow: inset 0 0 0 1px #e8f9ff, 0 0 14px rgb(140 210 255 / 0.4); }
  .modos button:disabled { opacity: 0.45; cursor: not-allowed; }
  .modos button:focus-visible { outline: 2px solid #ffd9b0; outline-offset: -3px; }

  .ciclo { display: grid; gap: 0.3rem; min-width: 0; }
  p { margin: 0; font-size: 0.8125rem; color: #b9a597; line-height: 1.35; }
  p b { color: #ffd9b0; font-weight: 600; }
  .frio p b { color: var(--frio); }
  .nota { color: #8f7d71; }
  /* El medidor del ciclo: de 300 K a la de equilibrio; marcas del 30 % y del 70 %, el pico (▲ arriba) y el valle (▼ abajo). */
  .barra { position: relative; height: 0.5rem; margin: 0.45rem 0; background: rgb(255 255 255 / 0.07); }
  .lleno {
    position: absolute; inset: 0 auto 0 0; width: calc(var(--p) * 100%); min-width: 2px;
    background: linear-gradient(to right, #6e1206, #ff5a1f 60%, #ffd08a); box-shadow: 0 0 6px #ff5a1f; transition: width 0.3s linear;
  }
  .frio .lleno { background: linear-gradient(to right, #1e5a7a, #7cc8ec 60%, #e8f9ff); box-shadow: 0 0 6px #7cc8ec; }
  .marca, .umbral { position: absolute; top: -0.2rem; bottom: -0.2rem; left: calc(var(--p) * 100%); width: 1px; background: rgb(255 240 225 / 0.55); }
  .umbral { background: none; border-left: 1px dashed var(--frio); }
  .pico, .valle { position: absolute; left: calc(var(--p) * 100%); width: 0; height: 0; border: 0.3rem solid transparent; translate: -50% 0; transition: left 0.3s linear; }
  .pico { bottom: 100%; border-top-color: #ffd08a; border-bottom: 0; }
  .valle { top: 100%; border-bottom-color: var(--frio); border-top: 0; }

  .chico {
    display: inline-flex; align-items: center; gap: 0.35rem; min-height: 2.25rem; padding: 0 0.7rem; border: 1px solid rgb(255 138 61 / 0.55);
    background: rgb(40 14 6 / 0.6); color: #ffd9b0; font: inherit; font-size: 0.8125rem; font-weight: 600; cursor: pointer;
  }
  .chico.frio { border-color: rgb(168 228 255 / 0.6); background: rgb(8 30 46 / 0.6); color: var(--frio); }
  .chico:disabled { opacity: 0.45; cursor: not-allowed; }
  .chico:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

  @media (prefers-reduced-motion: reduce) { .lleno, .pico, .valle, .modos button { transition: none; } }
  @media (orientation: portrait) and (max-width: 1100px) {
    .temple { grid-template-columns: minmax(0, 1fr); gap: 0.15rem; }
    .modos button { flex: 1; justify-content: center; min-height: 2.5rem; }
    .barra { margin: 0.4rem 0 0.35rem; }
    p { font-size: 0.75rem; }
    .prox { display: none; } /* en el celular el círculo necesita el lugar; el próximo umbral sigue en la Ayuda */
  }
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) { .nota { display: none; } }
</style>
