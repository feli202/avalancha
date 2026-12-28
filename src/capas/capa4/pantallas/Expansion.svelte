<script lang="ts">
  // Capa 4 (beta): la Expansión (docs/capa4/endgame.md y arte.md). La pila sobre una regla que mide lo que rinde cada celda: las que ya estaban,
  // entero; las que aparecen, cada vez más lejos, más rojas y más apagadas, como en la Arena (render/lienzo.ts, u_rojo).
  import { untrack } from 'svelte'
  import '../../../ui/hielo.css'
  import '../render/vacio.css'
  import { CFG4, MEJORAS_EXPANSION, corrimiento, corrimientoEn, espacioNuevo, estira, fuentesCanal, hubble, radialX, tNucleo } from '../../../core'
  import { txt } from '../../../strings'
  import { quieto } from '../../../ui/ajustes.svelte'
  import { radioTope } from '../../capa1/render/grillas'
  import { FOTOS } from '../../../render/fotos'
  import { formatoMult } from '../../../ui/formato'
  import { geoPila, juego } from '../../../ui/juego.svelte'
  import { crearEstrella } from '../render/estrella'
  import { escena } from '../render/gl'
  import { PilaViva } from '../render/pilaViva'
  import { tokens } from '../render/tokens'
  import Cabecera, { ALTO_BAJO, esBajo } from './Cabecera.svelte'
  import MejorasMasa from './MejorasMasa.svelte'

  const v = txt.vacio, t = v.expansion, X = CFG4.expansion
  const s = $derived(juego.s)
  const T = $derived(tNucleo(s))
  const z = $derived(corrimiento(s))
  const crece = $derived(estira(s))
  const rinde = (x: number) => txt.mult(formatoMult(1 / (1 + x)))

  // ---------- la escena ----------
  let W = $state(0), H = $state(0), alto = $state(0), panel = $state<HTMLElement>()
  const vertical = $derived(W < H && W <= 1100)
  const zona = $derived.by(() => { // el rectángulo libre entre la cabecera, la barra y el panel. R: el radio de la grilla en su máximo
    void alto
    const x0 = vertical ? 0 : 112, x1 = vertical ? W : (panel?.offsetLeft ?? W), y0 = esBajo(W, H) ? ALTO_BAJO + 4 : vertical ? 190 : 184, y1 = (vertical ? (panel?.offsetTop ?? H) : H) - 34
    return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, R: Math.max(24, Math.min(x1 - x0 - 32, y1 - y0) / 2) }
  })
  const R0 = $derived(zona.R / X.radio_max), R = $derived(R0 * crece)
  /** Hasta dónde llegaba la grilla cuando las celdas nuevas aparecían con este corrimiento. */
  const radioDe = (x: number) => R0 * Math.sqrt(1 + X.area * hubble(s) * radialX(s) * Math.log10(1 + x))
  const marcas = $derived([1, 4, 19, 99].map((x) => ({ x, r: radioDe(x) })).filter((m, i, a) => m.r <= R + 0.5 && m.r - (i ? a[i - 1].r : R0) > 34))
  /** De ese borde al de ahora, cuánto de su luz perdió cada celda: es lo que se enrojece y se apaga. */
  const pierde = $derived(crece < 1.001 ? null : Array.from({ length: 9 }, (_, i) => { const r = 1 + ((crece - 1) * i) / 8; return [1 - 1 / (1 + corrimientoEn(s, r)), (100 * r) / X.radio_max] }))
  const capa = (color: string, k: number) => `radial-gradient(closest-side, ${pierde!.map(([x, r]) => `rgb(${color} / ${(k * x).toFixed(3)}) ${r.toFixed(2)}%`).join(', ')}, transparent 0)`
  const CELDAS = 36, llena = (R: number) => Math.round((R / radioTope(geoPila())) ** 2 * FOTOS[geoPila()].granos.at(-1)!) // granos de la pila llena
  const pintar = escena((gl) => {
    const estrella = crearEstrella(gl), pila = new PilaViva(geoPila(), Math.round((CELDAS * untrack(() => crece)) / X.radio_max))
    let foto = pila.echar(1), falta = untrack(() => llena(pila.R)) // se llena de a poco: de golpe traba un celular
    return (w, h, dpr, seg) => {
      const quiere = Math.round((CELDAS * crece) / X.radio_max)
      if (quiere > pila.R) { falta += llena(quiere) - llena(pila.R); pila.agrandar(quiere); foto = pila.echar(1) }
      if (falta > 0) { const n = quieto() ? falta : Math.min(falta, 90); foto = pila.echar(n); falta -= n }
      estrella({ foto, T, x: zona.x, y: zona.y, R: (zona.R * pila.R) / CELDAS, corona: 0, esfera: 0 }, w, h, dpr, seg)
    }
  }, quieto)
</script>

<main class="capa4" style={tokens(T)} aria-label={v.pantallas.expansion} bind:clientWidth={W} bind:clientHeight={H}>
  <div class="escena">
    {#key geoPila()}<canvas {@attach pintar}></canvas>{/key}
    {#if W && pierde}
      {#each [['rojo', '255 70 35', 1], ['tenue', '0 0 0', 0.45]] as const as [c, color, k] (c)}<div class={c} style="left:{zona.x}px;top:{zona.y}px;width:{2 * zona.R}px;height:{2 * zona.R}px;background:{capa(color, k)}"></div>{/each}
    {/if}
  </div>
  {#if W}
    <svg class="lamina" role="img" aria-label={t.escena}><g transform="translate({zona.x} {zona.y})">
      <circle class="maximo" r={zona.R} /><circle class="antes" r={R0} />
      <line x1="0" x2={zona.R} y1="0" y2="0" />
      <text class="esc" x={R0} y="-10" text-anchor="middle">{rinde(0)}</text><line x1={R0} x2={R0} y1="-5" y2="5" />
      {#each marcas as { x, r } (x)}<text class="esc" x={r} y="-10" text-anchor="middle">{rinde(x)}</text><line x1={r} x2={r} y1="-5" y2="5" />{/each}
      <text class="esc" y={zona.R + 20} text-anchor="middle">{t.regla}</text>
    </g></svg>
  {/if}

  <Cabecera datos={[[v.masa, Math.floor(s.estrella.masa).toLocaleString(txt.locale), 'masa'], [t.grilla, txt.mult(formatoMult(crece))]]} />

  <section class="placa vacio panel" bind:this={panel} bind:clientHeight={alto} aria-label={v.pantallas.expansion}>
    <p class="que">{t.que}</p>
    <dl data-guia="c4_expansion">
      <div><dt>{t.corrimiento}</dt><dd>{t.z(formatoMult(z))}</dd></div>
      <div><dt>{t.borde}</dt><dd>{rinde(z)}</dd></div>
      <div><dt>{t.nucleo}</dt><dd class="luz">{txt.mult(formatoMult(10 ** fuentesCanal(s, 'T').expansion))}</dd></div>
      <div><dt>{t.radial}</dt><dd>{radialX(s) > 1 ? txt.mult(formatoMult(radialX(s))) : t.sinRadial(txt.mult(formatoMult(X.radial_x)))}</dd></div>
    </dl>
    <p class="que">{t.orbitas}</p>
    <MejorasMasa claves={MEJORAS_EXPANSION} />
    <p>{espacioNuevo(s) && crece >= X.radio_max ? t.tope : t.colapso}</p>
  </section>
</main>

<style>
  main { position: fixed; inset: 0; z-index: 4; overflow: hidden; background: var(--c4-fondo), #000; color: var(--c4-tinta); font-size: 1rem; line-height: 1.3; font-variant-numeric: tabular-nums; animation: entrar 0.3s ease-out; }
  main :global(:focus-visible) { outline: 2px solid var(--c4-estrella); outline-offset: 2px; }
  @keyframes entrar { from { opacity: 0; } }
  .escena, canvas, .lamina { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .escena { isolation: isolate; background: var(--c4-fondo), #000; } /* con fondo propio: el rojo tiñe lo que hay debajo */
  .rojo, .tenue { position: absolute; translate: -50% -50%; }
  .rojo { mix-blend-mode: color; }
  .lamina circle { fill: none; }
  .maximo { stroke: var(--c4-fina); }
  .antes { stroke: var(--c4-tinta); stroke-dasharray: 5 5; }
  .lamina line { stroke: var(--c4-tinta); }
  .lamina text { fill: var(--c4-tinta); font-size: 14px; paint-order: stroke; stroke: #000; stroke-width: 4px; }
  p, dl, dd { margin: 0; }
  .panel { --f: 1.1rem; position: absolute; right: 2rem; top: 7rem; width: 23.5rem; box-sizing: border-box; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.85rem; padding: 1.1rem 1.35rem 1.35rem; font-size: 0.9375rem; color: var(--c4-media); }
  dl { display: grid; gap: 0.35rem; padding-block: 0.6rem; border-block: 1px solid var(--c4-fina); }
  dl div { display: flex; justify-content: space-between; gap: 1rem; }
  dt { color: var(--c4-tinta); }
  dd { font-weight: 600; color: var(--c4-tinta); }
  .luz { color: var(--c4-estrella); }
  @media (orientation: portrait) and (max-width: 1100px) {
    .panel { --f: 0.8rem; left: 0.5rem; right: 0.5rem; top: auto; bottom: calc(var(--nav) + 0.5rem); width: auto; gap: 0.45rem; padding: 0.6rem 1rem 0.75rem; font-size: 0.875rem; }
    dl { padding-block: 0.35rem; gap: 0.15rem; }
  }
  /* Vertical y bajo (360×640, o un celular con la barra del navegador): */
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    .que { display: none; } /* lo dice la guía */
    dl { padding-top: 0; border-top: 0; }
  }
</style>
