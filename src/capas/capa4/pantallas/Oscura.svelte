<script lang="ts">
  // Capa 4 (beta): la Materia oscura (docs/capa4/endgame.md y arte.md). No se ve ni se cuenta: se deduce. El gráfico es una curva de rotación, a
  // qué velocidad gira cada cosa según su distancia. Con la estrella sola, la velocidad cae (Kepler); donde las mediciones saltan hay masa que no
  // se ve, y ahí se apunta el Telescopio.
  import { untrack } from 'svelte'
  import '../../../ui/hielo.css'
  import '../render/vacio.css'
  import { CFG4, MEJORAS_OSCURA, apuntar, autoActivo, materiaOscura, mediciones, nivelEspacio, planetas, tNucleo, velocidadKepler, velocidadReal } from '../../../core'
  import { txt } from '../../../strings'
  import { juego } from '../../../ui/juego.svelte'
  import { tokens } from '../render/tokens'
  import Cabecera, { ALTO_BAJO, esBajo } from './Cabecera.svelte'
  import MejorasMasa from './MejorasMasa.svelte'

  const v = txt.vacio, t = v.oscura, O = CFG4.oscura, { radio_min: R0, radio_max: R1 } = CFG4.planetas, tipos = txt.cristal.relicario.tipos
  const n1 = (x: number) => x.toLocaleString(txt.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const n2 = (x: number) => x.toLocaleString(txt.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const s = $derived(juego.s)
  const T = $derived(tNucleo(s))
  const o = $derived(s.estrella.oscura)
  const solo = $derived(autoActivo(s, 'seguimiento'))
  const mirar = (r: number) => { if (!solo) juego.s = apuntar(juego.s, Math.round(r * 100) / 100) }

  // ---------- el gráfico ----------
  let W = $state(0), H = $state(0), alto = $state(0), panel = $state<HTMLElement>()
  const vertical = $derived(W < H && W <= 1100)
  const caja = $derived.by(() => { // el rectángulo libre entre la cabecera, la barra y el panel
    void alto
    const y0 = esBajo(W, H) ? ALTO_BAJO : 196
    return vertical ? { x: 16, y: y0, w: W - 32, h: (panel?.offsetTop ?? H) - y0 - 12 } : { x: 112, y: 192, w: (panel?.offsetLeft ?? W) - 112 - 48, h: H - 192 - 32 }
  })
  const IZQ = 34, PIE = 44, AIRE = 0.35 // UA de aire a cada lado
  const cambia = $derived([o.n, Math.round(o.queda * 100), Math.round(materiaOscura(s) * 20), nivelEspacio(s, 'oscura')].join()) // no se redibuja en cada tick
  const puntos = $derived.by(() => { void cambia; return untrack(() => mediciones(juego.s)) })
  const cuerpos = $derived([...planetas(s)].sort((a, b) => s.estrella.orbitas[a].radio - s.estrella.orbitas[b].radio).map((p) => ({ p, r: s.estrella.orbitas[p].radio, v: velocidadReal(s, s.estrella.orbitas[p].radio) })))
  const tope = $derived(10 * Math.ceil(Math.max(...puntos.map((p) => p.v + p.error), ...cuerpos.map((c) => c.v), velocidadKepler(R0)) / 10))
  const X = (r: number) => IZQ + ((r - R0 + AIRE) / (R1 - R0 + 2 * AIRE)) * (caja.w - IZQ)
  const Y = (k: number) => caja.h - PIE - (k / tope) * (caja.h - PIE - 22)
  const kepler = $derived(Array.from({ length: 61 }, (_, i) => { const r = R0 - AIRE + ((R1 - R0 + 2 * AIRE) * i) / 60; return `${X(r).toFixed(1)} ${Y(Math.min(tope, velocidadKepler(r))).toFixed(1)}` }).join('L'))
  const deX = (ev: PointerEvent) => R0 - AIRE + ((ev.clientX - caja.x - IZQ) / (caja.w - IZQ)) * (R1 - R0 + 2 * AIRE)
  let arrastra = false
  function bajar(ev: PointerEvent) { if (solo) return; arrastra = true; (ev.currentTarget as Element).setPointerCapture(ev.pointerId); mirar(deX(ev)) }
</script>

<main class="capa4" style={tokens(T)} aria-label={v.pantallas.oscura} bind:clientWidth={W} bind:clientHeight={H}>
  {#if W && caja.h > 0}
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions: tocar el gráfico es un atajo; lo mismo se hace con el deslizador del panel -->
    <svg class="curva" class:solo role="img" aria-label={t.escena} style="left:{caja.x}px;top:{caja.y}px" width={caja.w} height={caja.h}
      onpointerdown={bajar} onpointermove={(ev) => arrastra && mirar(deX(ev))} onpointerup={() => (arrastra = false)} onpointercancel={() => (arrastra = false)}>
      <rect width={caja.w} height={caja.h} fill="transparent" />
      <!-- Lo que ve el Telescopio: el ancho es el de verdad. -->
      <rect class="ve" x={Math.max(IZQ, X(o.mira - O.ancho))} y={Y(tope)} width={Math.min(caja.w, X(o.mira + O.ancho)) - Math.max(IZQ, X(o.mira - O.ancho))} height={Y(0) - Y(tope)} />
      <line class="mira" x1={X(o.mira)} x2={X(o.mira)} y1={Y(tope)} y2={Y(0)} />
      {#each { length: tope / 10 + 1 } as _, i}
        <line class={i ? 'fina' : 'eje'} x1={IZQ} x2={caja.w} y1={Y(i * 10)} y2={Y(i * 10)} /><text class="esc" x={IZQ - 8} y={Y(i * 10) + 4} text-anchor="end">{i * 10}</text>
      {/each}
      {#each { length: R1 - R0 + 1 } as _, i}<line class="eje" x1={X(R0 + i)} x2={X(R0 + i)} y1={Y(0)} y2={Y(0) + 5} /><text class="esc" x={X(R0 + i)} y={Y(0) + 19} text-anchor="middle">{R0 + i}</text>{/each}
      <text class="esc" x="0" y="13">{t.kms}</text><text class="esc" x={caja.w} y={caja.h - 5} text-anchor="end">{t.ejeR}</text>
      <path class="kepler" d="M{kepler}" />
      <text class="esc" x={IZQ} y={caja.h - 5}><tspan class="muestra">– –</tspan> {t.sola}</text>
      {#each puntos as p, i (i)}
        <g class="medida"><line x1={X(p.r)} x2={X(p.r)} y1={Y(p.v - p.error)} y2={Y(p.v + p.error)} /><circle cx={X(p.r)} cy={Y(p.v)} r="3" /></g>
      {/each}
      {#each cuerpos as { p, r, v: k }, i (p)}
        <path class="planeta" d="M{X(r)} {Y(k) - 7}l7 7l-7 7l-7 -7Z" /><text class="nombre" x={X(r)} y={Y(k) + [-13, 23, -29, 39][i]} text-anchor="middle">{tipos[p][0]}</text>
      {/each}
      <path class="punta" d="M{X(o.mira) - 7} {Y(tope) - 9}h14l-7 9Z" />
    </svg>
  {/if}

  <Cabecera datos={[[v.masa, Math.floor(s.estrella.masa).toLocaleString(txt.locale), 'masa'], [t.apuntado, t.ua(n2(o.mira))]]} />

  <section class="placa vacio panel" bind:this={panel} bind:clientHeight={alto} aria-label={v.pantallas.oscura}>
    <p class="que">{t.que}</p>
    <dl data-guia="c4_oscura">
      {#each cuerpos as { p, r, v: k } (p)}<div><dt>{tipos[p][0]}</dt><dd><b>{t.vel(n1(k))}</b> {t.deKepler(n1(velocidadKepler(r)))}</dd></div>{/each}
    </dl>
    <div class="apunta" data-guia="c4_apuntar">
      <p class="cifras"><label for="mira">{t.telescopio}</label><b class="luz">{t.ua(n2(o.mira))}</b></p>
      {#if solo}<p>{t.solo}</p>
      {:else}
        <input id="mira" type="range" min={R0} max={R1} step="0.05" value={o.mira} aria-valuetext={t.ua(n2(o.mira))} oninput={(ev) => mirar(ev.currentTarget.valueAsNumber)} />
        <p class:luz={!o.leida}>{o.leida ? t.juntando : t.nueva}</p>
      {/if}
    </div>
    <p class="da">{t.da}</p>
    <MejorasMasa claves={MEJORAS_OSCURA} />
  </section>
</main>

<style>
  main { position: fixed; inset: 0; z-index: 4; overflow: hidden; background: var(--c4-fondo), #000; color: var(--c4-tinta); font-size: 1rem; line-height: 1.3; font-variant-numeric: tabular-nums; animation: entrar 0.3s ease-out; }
  main :global(:focus-visible) { outline: 2px solid var(--c4-estrella); outline-offset: 2px; }
  @keyframes entrar { from { opacity: 0; } }
  .curva { position: absolute; touch-action: none; user-select: none; cursor: crosshair; }
  .curva.solo { cursor: default; }
  .curva text { fill: var(--c4-media); font-size: 13px; }
  .curva .nombre { fill: var(--c4-tinta); font-size: 14px; paint-order: stroke; stroke: #000; stroke-width: 4px; }
  .fina { stroke: var(--c4-fina); }
  .eje { stroke: var(--c4-linea); }
  .kepler { fill: none; stroke: var(--c4-media); stroke-dasharray: 5 5; }
  .medida line { stroke: var(--c4-media); }
  .medida circle { fill: var(--c4-tinta); }
  .planeta { fill: #000; stroke: var(--c4-tinta); stroke-width: 1.5; }
  .ve { fill: var(--c4-estrella); opacity: 0.12; }
  .mira { stroke: var(--c4-estrella); }
  .punta { fill: var(--c4-estrella); }
  p, dl, dd { margin: 0; }
  .panel { --f: 1.1rem; position: absolute; right: 2rem; top: 7rem; width: 23.5rem; box-sizing: border-box; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.85rem; padding: 1.1rem 1.35rem 1.35rem; font-size: 0.9375rem; color: var(--c4-media); }
  dl { display: grid; gap: 0.2rem; padding-block: 0.6rem; border-block: 1px solid var(--c4-fina); }
  dl div { display: flex; justify-content: space-between; gap: 1rem; }
  dt, dd b { color: var(--c4-tinta); }
  dd b { font-weight: 600; }
  .cifras { display: flex; align-items: baseline; justify-content: space-between; color: var(--c4-tinta); }
  .cifras b { font-size: 1.25rem; font-weight: 600; }
  .luz { color: var(--c4-estrella); }
  input[type='range'] { height: 2.25rem; }
  @media (orientation: portrait) and (max-width: 1100px) {
    .panel { --f: 0.8rem; left: 0.5rem; right: 0.5rem; top: auto; bottom: calc(var(--nav) + 0.5rem); width: auto; gap: 0.45rem; padding: 0.6rem 1rem 0.75rem; font-size: 0.875rem; }
    dl { padding-block: 0.35rem; gap: 0.1rem; }
  }
  /* Vertical y bajo (360×640, o un celular con la barra del navegador): */
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    .que, .da { display: none; } /* lo dice la guía */
    dl { padding-top: 0; border-top: 0; }
  }
</style>
