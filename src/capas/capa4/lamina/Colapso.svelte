<script lang="ts">
  // Maqueta 1: el Colapso con la Gravedad (docs/capa4/colapso.md). Números de ejemplo, coherentes con las fórmulas del diseño:
  // T_req(n) = 5778·1,4^(n−1); Masa = M·(T/T_req)³; Gravedad ^(1 + 0,05·log10(1 + Masa)).
  import IconoCapa from '../../../ui/IconoCapa.svelte'
  import { ICONOS } from '../../../ui/iconos'
  import { css, cuerpoNegro } from '../render/color'
  import { crearEstrella, pilaPara, type Foto } from '../render/estrella'
  import { escena } from '../render/gl'
  import { crearPozo, enPantalla, type Vista } from '../render/pozo'
  import { papel } from '../render/tokens'

  const { T }: { T: number } = $props()
  const M_MS = 10
  const tReq = (n: number) => 5778 * 1.4 ** (n - 1)
  const nDe = (t: number) => 1 + Math.log(t / 5778) / Math.log(1.4)
  const N = $derived(Math.max(1, Math.floor(nDe(T) + 1e-6))) // el Colapso que esta vuelta ya puede hacer
  const gana = $derived(T < tReq(N) - 0.5 ? 0 : Math.floor(M_MS * (T / tReq(N)) ** 3 + 1e-6))
  // El primero, sin masa todavía; después, una partida con 212 masas solares.
  const EJ = $derived(N === 1 ? { da: ['^1,05', '×1,5', '×1,2', '×1,2', '×1,1'], D: 1.5 } : { da: ['^1,116', '×48', '×3,2', '×2,1', '×1,4'], D: 2.6 })
  const k = (t: number) => Math.round(t).toLocaleString('es-AR')

  let W = $state(0), H = $state(0), A = $state(0)
  const vertical = $derived(W < 700)
  const R = $derived(vertical ? Math.min(W * 0.245, H * 0.13) : Math.min(H * 0.185, W * 0.13))
  const vista = $derived<Vista>({ x: vertical ? W / 2 : (W + 80) / 2, y: H * (vertical ? 0.475 : 0.6), R, D: EJ.D, A: 1.3, alto: vertical ? 0.66 : 0.56, dist: 20 })
  const g = (x: number) => (x * Math.PI) / 180
  /** Hasta dónde llega un rayo: lo más lejos que se pueda sin que el rótulo se salga de la escena ni pise la cabecera. */
  const largo = (gr: number) => {
    const m = vertical ? 68 : 170, techo = (vertical ? H * 0.29 : 222) + (gr === g(270) ? 24 : 0)
    let r = 1.6
    for (; r < 6; r += 0.05) { const [x, y] = enPantalla(vista, r, gr); if (x < m + (vertical ? 0 : 90) || x > W - m || y < techo) break }
    return r
  }
  const RAYOS = $derived([
    { que: 'Arena', icono: 'pila', g: g(270) },
    { que: 'Cristales', icono: 'cristalizacion', g: g(vertical ? 213 : 212) },
    { que: 'Brasas', icono: 'brasa', g: g(vertical ? 327 : 328) },
    { que: 'Vidrio', icono: 'estratos', g: g(vertical ? 146 : 171) },
    { que: 'Temperatura', icono: 'temple', g: g(vertical ? 34 : 9) },
  ].map((r, i) => { const hasta = largo(r.g); return { ...r, hasta, da: EJ.da[i], p: enPantalla(vista, hasta, r.g) } }))

  let foto = $state.raw<Foto>()
  $effect(() => { if (R) pilaPara(R * devicePixelRatio).then((f) => (foto = f)) })
  const pintar = escena((gl) => {
    const pozo = crearPozo(gl), estrella = crearEstrella(gl)
    return (w, h, dpr, t) => {
      pozo(vista, T, papel(T), RAYOS, w, h, dpr, t)
      estrella({ foto, T, x: vista.x, y: vista.y, R, corona: 1, esfera: 1 }, w, h, dpr, t)
    }
  })
  /** Marcas de distancia sobre la tela, hacia el que mira. */
  const MARCAS = $derived([2, 3, 4].map((r) => ({ r, p: enPantalla(vista, r, Math.PI / 2) })).filter(({ p }) => p[1] > vista.y + R + 14 && p[1] < H - (vertical ? 268 : 140)))

  // La regla de abajo: arriba cuenta Colapsos, abajo kelvin. 1,4 por paso, así que en escala logarítmica los Colapsos caen parejos.
  const M = 6
  const xn = (n: number) => M + ((n - 0.6) / 30.4) * (A - 2 * M)
</script>

<section bind:clientWidth={W} bind:clientHeight={H}>
  <canvas {@attach pintar}></canvas>
  {#each MARCAS as { r, p }}<span class="marca esc" style:left="{p[0]}px" style:top="{p[1]}px">{r} radios</span>{/each}
  {#each RAYOS as r}
    <button class="rayo" class:arriba={r.que === 'Arena'} class:der={r.p[0] > vista.x + 9} class:abajo={vertical && r.g < Math.PI} style:left="{r.p[0]}px" style:top="{r.p[1]}px">
      <b>{r.da}</b>
      <span>{#if ICONOS[r.icono] && r.icono !== 'pila'}<svg viewBox="-8 -8 16 16" aria-hidden="true"><path d={ICONOS[r.icono]} /></svg>{:else}<IconoCapa id={r.icono} />{/if}{r.que}</span>
    </button>
  {/each}

  <footer>
    <div class="regla" bind:clientWidth={A}>
      {#if A}
        <svg width={A} height="84" aria-label="Temperatura de la vuelta contra lo que pide cada Colapso">
          {#each { length: 30 } as _, i}
            {@const n = i + 1}
            {@const hecho = n + 1 <= nDe(T)}
            {@const x = xn(n)}{@const a = xn(n + 1) - x - 2}
            <path d="M{x} 40l3-5h{a - 3}v7l-3 5h{3 - a}Z" fill={css(cuerpoNegro(tReq(n)), hecho ? 1 : 0.17)} />
            {#if n === N && !hecho}<path d="M{x} 40l3-5h{Math.max(0, a * (nDe(T) % 1) - 3)}v7l-3 5h{Math.min(0, 3 - a * (nDe(T) % 1))}Z" fill="var(--c4-estrella)" />{/if}
            {#if n % 5 === 0 || n === 1}<text class="esc" {x} y="26">{n}</text>{/if}
          {/each}
          {#each [4, 5, 6, 7, 8] as d}{@const x = xn(nDe(10 ** d))}
            <line x1={x} x2={x} y1="51" y2="57" stroke="var(--c4-linea)" /><text class="esc" {x} y="70" text-anchor="middle">10<tspan dy="-5" font-size="10">{d}</tspan><tspan dy="5">{d === 8 ? ' K' : ''}</tspan></text>
          {/each}
          <path class="aca" d="M{xn(Math.max(0.6, nDe(T)))} 33l-5-8h10Z" />
        </svg>
      {/if}
      <p>Colapso <b>{N}</b> · pide {k(tReq(N))} K</p>
    </div>
    <button class="gema vacio" aria-disabled={T < tReq(N) - 0.5}><span>Colapsar</span><b>+{gana}</b><small>masas solares</small></button>
  </footer>
</section>

<style>
  section { position: absolute; inset: 0; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .marca { position: absolute; translate: 0.5rem -50%; font-size: 0.8125rem; color: var(--c4-media); }
  .marca::before { content: ''; position: absolute; right: calc(100% + 0.25rem); top: 50%; width: 0.5rem; height: 1px; background: var(--c4-linea); }
  .rayo { position: absolute; translate: calc(-100% - 0.75rem) -50%; display: grid; justify-items: end; gap: 0.1rem; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
  .rayo.der { translate: 0.75rem -50%; justify-items: start; }
  .rayo.arriba { translate: -50% calc(-100% - 0.7rem); justify-items: center; }
  .rayo::before { content: ''; position: absolute; left: calc(100% + 0.75rem); top: 50%; width: 7px; height: 7px; translate: -50% -50%; rotate: 45deg; background: #000; border: 1.5px solid var(--c4-estrella); }
  .rayo.der::before { left: -0.75rem; }
  .rayo.arriba::before { left: 50%; top: calc(100% + 0.7rem); }
  .rayo b { font-size: 1.875rem; font-weight: 600; line-height: 1; letter-spacing: -0.03em; color: var(--c4-estrella); }
  .rayo span { display: flex; align-items: center; gap: 0.4rem; color: var(--c4-tinta); }
  .rayo span :global(svg) { width: 1.05rem; height: 1.05rem; fill: none; stroke: #ff9d5c; stroke-width: 1.3; stroke-linejoin: round; }
  .rayo span :global(svg[viewBox^='-12'] > *) { stroke-width: 0; }

  /* La escena se apaga detrás de la cabecera y de la regla. */
  section::after { content: ''; position: absolute; inset: 0; z-index: 0; pointer-events: none; background: linear-gradient(#000 8.5rem, transparent 15rem), linear-gradient(0deg, #000 6rem, transparent 12rem); opacity: 0.9; }
  .marca, .rayo, footer { z-index: 1; }
  footer { position: absolute; left: 7rem; right: 2rem; bottom: 1.5rem; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 2.5rem; }
  .regla svg { display: block; overflow: visible; }
  .regla text { fill: var(--c4-media); font-size: 13px; }
  .regla p { margin: 0; color: var(--c4-media); font-size: 0.9375rem; }
  .regla b { color: var(--c4-tinta); font-weight: 600; }
  .aca { fill: #fff; }
  .gema { display: grid; grid-template-columns: auto auto; align-items: baseline; justify-content: center; column-gap: 0.75rem; min-width: 17rem; padding-block: 0.95rem; }
  .gema span { font-size: 1.375rem; font-weight: 600; }
  .gema b { font-size: 1.375rem; font-weight: 600; color: var(--c4-estrella); }
  .gema small { grid-column: 1 / 3; font-size: 0.8125rem; color: var(--c4-media); }
  @media (orientation: portrait) {
    section::after { background: linear-gradient(#000 11.5rem, transparent 16rem), linear-gradient(0deg, #000 14rem, transparent 19rem); }
    .rayo b { font-size: 1.5rem; }
    .rayo { translate: -50% calc(-100% - 0.6rem); justify-items: center; font-size: 0.875rem; }
    .rayo.der { translate: -50% calc(-100% - 0.6rem); justify-items: center; }
    .rayo::before, .rayo.der::before { left: 50%; top: calc(100% + 0.6rem); }
    .rayo.abajo { translate: -50% 0.6rem; }
    .rayo.abajo::before { top: -0.6rem; }
    footer { left: 1rem; right: 1rem; bottom: calc(var(--nav) + 0.75rem); grid-template-columns: 1fr; gap: 0.6rem; }
  }
</style>
