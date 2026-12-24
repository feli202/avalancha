<script lang="ts">
  // Capa 4 (beta): el espacio-tiempo (docs/capa4/espacio_tiempo.md y arte.md). La pila en el fondo de la tela, que se hunde con cada pulso, y
  // alrededor el ciclo entero del Pozo como un reloj: el tramo encendido es lo que dura el pulso y crece con las mejoras hasta cerrarse.
  import '../../../ui/hielo.css'
  import '../render/vacio.css'
  import {
    CFG4, MEJORAS_ESPACIO, autoDisponible, canalEspacio, costoEspacio, estadoPozo, fuerzaPozo, hayLuz, hayMejoraEspacio, hayTiempo, mejorarEspacio, picoDe, pozoSiempre, puedeEspacio, pulsoPozo, tNucleo,
    techoTiempo, topeEspacio, type MejoraEspacio, type State,
  } from '../../../core'
  import { txt } from '../../../strings'
  import { quieto } from '../../../ui/ajustes.svelte'
  import { formato, formatoMult } from '../../../ui/formato'
  import { geoPila, juego } from '../../../ui/juego.svelte'
  import * as sonido from '../../../ui/sonido'
  import { crearEstrella, pilaPara, type Foto } from '../render/estrella'
  import { escena } from '../render/gl'
  import { crearPozo, enPantalla, type Vista } from '../render/pozo'
  import { papel, tokens } from '../render/tokens'
  import Cabecera from './Cabecera.svelte'

  const v = txt.vacio, t = v.espacio
  const s = $derived(juego.s)
  const T = $derived(tNucleo(s))
  const pozo = $derived(estadoPozo(s))
  const siempre = $derived(pozoSiempre(s))
  const e = $derived(s.estrella.espacio)
  const m = (x: number) => formatoMult(10 ** x)

  // ---------- compras ----------
  const efecto: Record<MejoraEspacio, (s: State) => string> = {
    pozo_dura: (s) => (pozoSiempre(s) ? t.siempre : txt.reloj(pulsoPozo(s).dura)), pozo_recarga: (s) => (pozoSiempre(s) ? t.siempre : txt.reloj(pulsoPozo(s).recarga)),
    pozo_fuerza: (s) => txt.mult(formatoMult(fuerzaPozo(s))), luz: (s) => txt.mult(m(canalEspacio(s, 'T').luz)), tiempo: (s) => txt.reloj(techoTiempo(s)), suelta: () => '',
  }
  /** Lo que da ahora y lo que daría con un nivel más. */
  function cambio(k: MejoraEspacio) {
    if (k === 'suelta' || topeEspacio(s, k)) return efecto[k](s)
    const mas = { ...s, estrella: { ...s.estrella, espacio: { ...e, niveles: { ...e.niveles, [k]: e.niveles[k] + 1 } } } }
    return v.nebulosa.efecto(efecto[k](s), efecto[k](mas))
  }
  function comprar(k: MejoraEspacio) {
    const n = mejorarEspacio(juego.s, k)
    if (n === juego.s) return
    const cierra = !siempre && pozoSiempre(n)
    juego.s = n
    if (cierra) sonido.hito('color')
    else sonido.compra('other')
  }

  // ---------- la escena ----------
  let W = $state(0), H = $state(0), alto = $state(0), panel = $state<HTMLElement>()
  const vertical = $derived(W < H && W <= 1100)
  const zona = $derived.by(() => { // el rectángulo libre entre la cabecera, la barra y el panel
    void alto
    const x0 = vertical ? 0 : 112, x1 = vertical ? W : (panel?.offsetLeft ?? W), y0 = vertical ? 170 : 176, y1 = vertical ? (panel?.offsetTop ?? H) : H
    return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, R: Math.max(24, Math.min((x1 - x0) / 5.4, (y1 - y0) / 4.4)) }
  })
  const RELOJ = 2 // radio del reloj del ciclo sobre la tela, en radios de la pila
  let D = $state(0.6) // la hondura de la tela en este cuadro
  const vista = $derived<Vista>({ x: zona.x, y: zona.y, R: zona.R, D, A: 1.15, alto: 0.78, dist: 20 })
  /** Un tramo del ciclo (0 a 1, desde el fondo de la tela y en el sentido del reloj), dibujado sobre la tela. */
  function tramo(a: number, b: number) {
    const n = Math.max(2, Math.ceil((b - a) * 90))
    return 'M' + Array.from({ length: n + 1 }, (_, i) => enPantalla(vista, RELOJ, (a + ((b - a) * i) / n - 0.25) * 2 * Math.PI).map((x) => x.toFixed(1)).join(' ')).join('L')
  }
  const ciclo = $derived(pozo.dura + pozo.recarga)
  const raya = $derived(ciclo > 120 ? 60 : 10) // segundos entre dos rayas del reloj
  const marca = (p: number, r0: number, r1: number) => { const g = (p - 0.25) * 2 * Math.PI, a = enPantalla(vista, r0, g), b = enPantalla(vista, r1, g); return { x1: a[0], y1: a[1], x2: b[0], y2: b[1] } }
  const aguja = $derived(enPantalla(vista, RELOJ, ((pozo.activo ? pozo.dura - pozo.falta : ciclo - pozo.falta) / ciclo - 0.25) * 2 * Math.PI))

  let foto = $state.raw<Foto>()
  $effect(() => { if (zona.R) pilaPara(Math.round(zona.R) * devicePixelRatio, geoPila()).then((f) => (foto = f)) })
  const pintar = escena((gl) => {
    const tela = crearPozo(gl), estrella = crearEstrella(gl)
    let antes = 0
    return (w, h, dpr, seg) => {
      const dt = Math.min(0.1, Math.max(0, seg - antes)), va = pozo.activo ? 2.3 : 0.6
      antes = seg
      D = quieto() || Math.abs(D - va) < 0.004 ? va : D + (va - D) * Math.min(1, dt * 2.2)
      tela(vista, T, papel(T), [], w, h, dpr, seg)
      estrella({ foto, T, x: vista.x, y: vista.y, R: vista.R, corona: 0.5, esfera: 1 }, w, h, dpr, seg)
    }
  }, quieto)
</script>

<main class="capa4" style={tokens(T)} aria-label={v.pantallas.espacio} bind:clientWidth={W} bind:clientHeight={H}>
  <canvas {@attach pintar}></canvas>
  {#if W}
    <svg class="lamina" role="img" aria-label={t.escena}>
      <path class="via" d={tramo(0, 1)} />
      {#if !siempre}
        {#each { length: Math.ceil(ciclo / raya) } as _, i}<line {...marca((i * raya) / ciclo, RELOJ + 0.08, RELOJ + (i ? 0.17 : 0.3))} />{/each}
      {/if}
      <path class="pulso" class:activo={pozo.activo} d={tramo(0, siempre ? 1 : pozo.dura / ciclo)} />
      {#if !siempre}<path class="aguja" d="M{aguja[0]} {aguja[1] - 7}l7 7-7 7-7-7Z" />{/if}
    </svg>
  {/if}

  <Cabecera datos={[[v.masa, Math.floor(s.estrella.masa).toLocaleString(txt.locale)], [pozo.activo ? t.activo : t.recarga, siempre ? '∞' : txt.reloj(pozo.falta)]]} />

  <section class="placa vacio panel" bind:this={panel} bind:clientHeight={alto} aria-label={v.pantallas.espacio}>
    <dl>
      <div data-guia="c4_pozo">
        <dt>{t.pozo} <b>{siempre ? t.siempre : t.ciclo(txt.reloj(pozo.dura), txt.reloj(ciclo))}</b></dt>
        <dd class:luz={pozo.activo}>{(siempre ? t.daSiempre : t.da)(m(CFG4.pozo.canales.T * fuerzaPozo(s)), m(CFG4.pozo.canales.fus * fuerzaPozo(s)))}</dd>
      </div>
      {#if hayLuz(s)}<div data-guia="c4_luz"><dt>{t.luz}</dt><dd class="luz">{t.daLuz(m(canalEspacio(s, 'T').luz))}</dd></div>{/if}
      {#if hayTiempo(s)}
        <div data-guia="c4_tiempo">
          <dt>{t.tiempo} <b>{t.guardado(txt.reloj(e.guardado), txt.reloj(techoTiempo(s)))}</b></dt>
          <dd>{e.guardado >= 1 ? t.vale(m(picoDe(e.guardado))) : t.junta}</dd>
          <i class="barra"><i style:width="{(100 * e.guardado) / techoTiempo(s)}%"></i></i>
        </div>
      {/if}
    </dl>
    <ul>
      {#each MEJORAS_ESPACIO.filter((k) => hayMejoraEspacio(s, k)) as k (k)}
        {@const tope = topeEspacio(s, k)}
        {#if k === 'suelta' && autoDisponible(s, 'suelta')}
          <li class="sola"><label><input type="checkbox" checked={s.auto.suelta} onchange={(ev) => (juego.s = { ...juego.s, auto: { ...juego.s.auto, suelta: ev.currentTarget.checked } })} />{t.sola}</label></li>
        {:else}
          <li><button class="gema vacio" aria-disabled={!puedeEspacio(s, k)} title={t.mejoras[k][1]} onclick={() => comprar(k)}>
            <span class="nombre">{t.mejoras[k][0]}</span><b>{tope ? t.hecho : t.masa(formato(costoEspacio(k, e.niveles[k]), true))}</b>{#if cambio(k)}<small>{cambio(k)}</small>{/if}
          </button></li>
        {/if}
      {/each}
    </ul>
  </section>
</main>

<style>
  main { position: fixed; inset: 0; z-index: 4; overflow: hidden; background: var(--c4-fondo), #000; color: var(--c4-tinta); font-size: 1rem; line-height: 1.3; font-variant-numeric: tabular-nums; animation: entrar 0.3s ease-out; }
  main :global(:focus-visible) { outline: 2px solid var(--c4-estrella); outline-offset: 2px; }
  @keyframes entrar { from { opacity: 0; } }
  canvas, .lamina { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  dl, dd, ul { margin: 0; padding: 0; }
  ul { list-style: none; }

  .via, .pulso { fill: none; stroke: var(--c4-linea); }
  .lamina line { stroke: var(--c4-media); }
  .pulso { stroke: var(--c4-media); stroke-width: 3; transition: stroke 0.9s, stroke-width 0.9s; }
  .pulso.activo { stroke: var(--c4-estrella); stroke-width: 5; }
  .aguja { fill: #000; stroke: var(--c4-tinta); stroke-width: 1.5; }

  .panel { --f: 1.1rem; position: absolute; right: 2rem; top: 7rem; width: 23.5rem; box-sizing: border-box; display: grid; gap: 1rem; padding: 1.1rem 1.35rem 1.35rem; font-size: 0.9375rem; color: var(--c4-media); }
  dl { display: grid; gap: 0.75rem; }
  dt { display: flex; justify-content: space-between; gap: 0.75rem; }
  dt b { white-space: nowrap; font-weight: 400; color: var(--c4-media); }
  dt { color: var(--c4-tinta); font-weight: 600; }
  dd { font-size: 0.9375rem; }
  .luz { color: var(--c4-estrella); }
  .barra { display: block; height: 3px; margin-top: 0.35rem; background: var(--c4-fina); }
  .barra i { display: block; height: 100%; background: var(--c4-estrella); }
  .panel ul { display: grid; gap: 0.45rem; }
  .gema { width: 100%; box-sizing: border-box; display: grid; grid-template-columns: 1fr auto; gap: 0.1rem 1rem; padding-block: 0.5rem; text-align: left; align-items: baseline; }
  .nombre { font-weight: 600; white-space: nowrap; }
  li b { font-weight: 600; }
  li small { grid-column: 1 / -1; font-size: 0.875rem; color: var(--c4-media); }
  .gema:not([aria-disabled='true']) b { color: var(--c4-estrella); }
  .sola label { display: flex; align-items: center; gap: 0.6rem; min-height: 2rem; color: var(--c4-tinta); cursor: var(--mano, pointer); }
  .sola input { width: 1.1rem; height: 1.1rem; margin: 0; accent-color: var(--c4-estrella); }

  @media (orientation: portrait) and (max-width: 1100px) {
    .panel { --f: 0.8rem; left: 0.5rem; right: 0.5rem; top: auto; bottom: calc(var(--nav) + 0.5rem); width: auto; gap: 0.5rem; padding: 0.6rem 1rem 0.75rem; font-size: 0.875rem; }
    dl { gap: 0.4rem; }
    dd { font-size: 0.875rem; }
    .panel ul { grid-template-columns: 1fr 1fr; gap: 0.4rem; }
    .gema { padding: 0.45rem 0.7rem; grid-template-columns: 1fr; gap: 0; }
    li b { font-size: 0.875rem; font-weight: 400; }
    li small { font-size: 0.8125rem; white-space: nowrap; }
    .sola { grid-column: 1 / -1; }
  }
</style>
