<script lang="ts">
  // Pulido de la Capa 3: el Flujo del Motor (docs/capa3/pulido/motor.md). El mapa de las monedas como cañerías: cada moneda
  // es un tramo de caño con lo que entra arriba y lo que sale abajo, con los números por segundo de `flujo` (los mismos del
  // tick; tests/motor_pagina.test.ts). Un caño con algo corriendo está encendido; sin Reducir destellos ni ahorro, además,
  // un brillo baja por él despacio (solo transform: no repinta). La lista scrollea en su caja.
  import Decimal from 'break_infinity.js'
  import { flujo, tEquilibrio, type Moneda, type Via } from '../../../core'
  import { txt } from '../../../strings'
  import { ajustes, quieto } from '../../../ui/ajustes.svelte'
  import { ayuda, ayudaNumero } from '../../../ui/ayudas.svelte'
  import { formato, formatoMult } from '../../../ui/formato'
  import { juego } from '../../../ui/juego.svelte'

  const t = txt.fuego.pagina.flujo
  const s = $derived(juego.ver)
  const monedas = $derived(flujo(s))
  const mueve = $derived(!quieto() && !ajustes.calma)

  const vivo = (x: number | Decimal | undefined) => (x instanceof Decimal ? x.gt(0) : (x ?? 0) > 0)
  const corre = (m: Moneda) => m.fuentes.concat(m.gastos).some((v) => vivo(v.porSegundo))
  function cuanto(m: Moneda): string {
    const f = s.fuego
    if (m.id === 'calor') return txt.fuego.kelvin(f.tAct)
    if (m.id === 'temple') return formatoMult(f.temple)
    return formato({ vidrio: f.vidrio, esquirlas: s.escarcha.esquirlas, brasas: f.brasas, cristales: s.cristales }[m.id])
  }
  function ritmo(m: Moneda, v: Via): string {
    if (v.porSegundo !== undefined) {
      // La pila acerca la Temperatura al equilibrio a un ritmo ∝ (T_eq − T): pegada a él, "0,00 K/s" parecía un corte.
      if (v.id === 'pila' && !s.fuego.enfriando && s.fuego.tAct >= 0.99 * tEquilibrio(s)) return t.equilibrio(txt.fuego.kelvin(tEquilibrio(s)))
      if (!vivo(v.porSegundo)) return t.quieto
      const x = m.id === 'calor' ? formatoMult(v.porSegundo) : formato(v.porSegundo)
      return m.id === 'calor' ? t.kps(x) : t.ps(x)
    }
    if (v.vez === undefined) return v.id === 'cristalografia' ? t.vez.vidrio('') : '' // Cristal fundido: segundos de Vidrio por Infinito
    return t.vez[m.id]?.(m.id === 'temple' ? formatoMult(v.vez) : formato(v.vez)) ?? ''
  }
</script>

<section class="flujo" class:mueve aria-labelledby="mot-flujo">
  <h2 id="mot-flujo" class="placa-hierro">{txt.fuego.pagina.secciones.flujo}</h2>
  <ul>
    {#each monedas as m (m.id)}
      <li class="moneda {m.id}" class:corre={corre(m)}>
        <span class="cano" aria-hidden="true"><i></i></span>
        <span class="nombre">{t.monedas[m.id]}</span>
        <span class="cuanto num" use:ayuda={() => ayudaNumero(juego.s, m.id === 'calor' ? 'temperatura' : m.id)}>{cuanto(m)}</span>
        <ul class="vias" aria-label={t.monedas[m.id]}>
          {#each m.fuentes as v (v.id)}
            <li class="entra" class:vivo={vivo(v.porSegundo) || v.vez !== undefined}><span class="sr">{t.entra}: </span>{t.vias[`${m.id}.${v.id}`]}<span class="num">{ritmo(m, v)}</span></li>
          {/each}
          {#each m.gastos as v (v.id)}
            <li class="sale" class:vivo={vivo(v.porSegundo)}><span class="sr">{t.sale}: </span>{t.vias[`${m.id}.${v.id}`]}<span class="num">{ritmo(m, v)}</span></li>
          {/each}
        </ul>
      </li>
    {/each}
  </ul>
</section>

<style>
  .flujo { display: grid; grid-template-rows: auto minmax(0, 1fr); gap: 0.5rem; min-height: 0; }
  .flujo > ul { margin: 0; padding: 0 0.25rem 0 0; list-style: none; overflow-y: auto; min-height: 0; scrollbar-width: thin; scrollbar-color: var(--ce-3, #4a3a30) transparent; }
  /* Cada moneda: un tramo de caño a la izquierda (gris si está quieto, brasa si corre) y su manómetro: nombre y cuánto hay. */
  .moneda { --c: var(--br-7, #ff8a3d); position: relative; display: grid; grid-template-columns: 0.9rem minmax(0, 1fr) auto; grid-template-areas: 'c n v' 'c l l'; column-gap: 0.55rem; padding: 0.35rem 0 0.45rem; }
  .moneda.vidrio { --c: var(--ce-9, #ffd59a); }
  .moneda.esquirlas, .moneda.temple { --c: var(--fr-9, #a8e4ff); }
  .moneda.cristales { --c: var(--fr-8, #8fd3ff); }
  .moneda + .moneda { border-top: 1px solid color-mix(in srgb, var(--ce-9, #ffdcbe) 7%, transparent); }
  .cano { grid-area: c; position: relative; justify-self: center; width: 4px; margin: 0.4rem 0 0.1rem; overflow: hidden; border-radius: 2px;
    background: var(--ce-1, #241c18); box-shadow: inset 0 0 0 1px var(--ce-2, #3a2e27); }
  .corre .cano { background: color-mix(in srgb, var(--c) 35%, var(--ce-1, #241c18)); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 55%, var(--ce-2, #3a2e27)); }
  .cano i { position: absolute; inset: -40% 0 auto; height: 40%; background: linear-gradient(transparent, color-mix(in srgb, var(--c) 80%, #fff), transparent); opacity: 0; }
  .mueve .corre .cano i { opacity: 0.8; animation: baja 3.2s linear infinite; will-change: transform; }
  @keyframes baja { to { transform: translateY(350%); } }
  .nombre { grid-area: n; font-weight: 600; font-size: 0.875rem; color: var(--ce-9, #f3e6dc); }
  .cuanto { grid-area: v; font-size: 0.875rem; font-weight: 600; color: var(--c); }
  .vias { grid-area: l; margin: 0.15rem 0 0; padding: 0; list-style: none; display: grid; gap: 0.1rem; }
  .vias li { display: flex; justify-content: space-between; gap: 0.75rem; font-size: 0.75rem; line-height: 1.35; color: var(--ce-5, #8f7d71); }
  .vias li::before { content: ''; flex: none; align-self: center; width: 0.45rem; height: 1px; margin-right: -0.4rem; background: currentColor; opacity: 0.6; }
  .vias .entra { color: var(--ce-7, #b9a597); }
  .vias .entra.vivo { color: var(--ce-9, #e9d6c8); }
  .vias .entra.vivo .num { color: var(--c); }
  .vias .sale.vivo .num { color: var(--fr-9, #a8e4ff); }
  .vias .num { margin-left: auto; white-space: nowrap; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  @media (prefers-reduced-motion: reduce) { .mueve .corre .cano i { animation: none; opacity: 0; } }
</style>
