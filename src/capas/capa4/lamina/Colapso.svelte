<script lang="ts">
  // Maqueta 1: el Colapso con la Gravedad (docs/capa4/colapso.md). Números de ejemplo, coherentes con las fórmulas del diseño:
  // T_req(n) = 5778·1,4^(n−1); Masa = M·(T/T_req)³; Gravedad ^(1 + 0,05·log10(1 + Masa)).
  import { lienzo } from './lienzo'
  import { css, cuerpoNegro } from '../render/color'
  import { papel } from '../render/tokens'
  import { dibujarEstrella, pilaDe } from '../render/estrella'

  const { T }: { T: number } = $props()
  const M_MS = 10
  const tReq = (n: number) => 5778 * 1.4 ** (n - 1)
  const nDe = (t: number) => 1 + Math.log(t / 5778) / Math.log(1.4)
  const N = $derived(Math.max(1, Math.floor(nDe(T) + 1e-6))) // el Colapso que esta vuelta ya puede hacer
  const gana = $derived(Math.max(0, Math.floor(M_MS * (T / tReq(N)) ** 3 + 1e-6)))
  // El primero, sin masa todavía; después, una partida con 212 masas solares.
  const EJ = $derived(N === 1 ? { masa: 0, da: ['^1,05', '×1,5', '×1,2', '×1,2', '×1,1'], D: 1.15 } : { masa: 212, da: ['^1,116', '×48', '×3,2', '×2,1', '×1,4'], D: 1.9 })
  const k = (t: number) => Math.round(t).toLocaleString('es-AR')

  let W = $state(0), H = $state(0), A = $state(0)
  const vertical = $derived(W < 700)
  // El pozo: potencial de una masa blanda, z = −D/√(1 + (ρ/a)²), en radios de la estrella. La cámara mira desde INC sobre la tela.
  const D = $derived(EJ.D), a = 1.25, INC = (31 * Math.PI) / 180
  const px = $derived(vertical ? 2 : 3) // lado de cada grano, en px de pantalla
  const foto = $derived(pilaDe(vertical ? 6500 : 12000))
  const R = $derived(foto.radio * px)
  const cx = $derived(Math.round(W * 0.5)), cy = $derived(Math.round(H * (vertical ? 0.6 : 0.56)))
  const z = (r: number) => -D / Math.sqrt(1 + (r / a) ** 2)
  /** Altura en pantalla del centro de la curva de radio r. La estrella apoya en el fondo. */
  const yDe = (r: number) => cy - (z(r) + D - 0.55) * Math.cos(INC) * R
  const punto = (r: number, g: number) => [cx + r * R * Math.cos(g), yDe(r) + r * R * Math.sin(g) * Math.sin(INC)] as const

  // Curvas de nivel del pozo, a igual diferencia de potencial: donde se juntan, la tela cae a pique.
  const CURVAS = $derived(Array.from({ length: 30 }, (_, i) => { const v = D * (0.93 - i * 0.0292); return a * Math.sqrt((D / v) ** 2 - 1) }))
  const g = (x: number) => (x * Math.PI) / 180
  const RAYOS = $derived([
    { que: 'Arena', da: EJ.da[0], g: g(270), hasta: vertical ? 3.5 : 2.9, ancla: 'middle' },
    { que: 'Cristales', da: EJ.da[1], g: g(vertical ? 214 : 207), hasta: vertical ? 2.75 : 3.7, ancla: 'end' },
    { que: 'Brasas', da: EJ.da[2], g: g(vertical ? 326 : 333), hasta: vertical ? 2.75 : 3.7, ancla: 'start' },
    { que: 'Vidrio', da: EJ.da[3], g: g(vertical ? 142 : 164), hasta: vertical ? 2.6 : 3.7, ancla: 'end' },
    { que: 'Temperatura', da: EJ.da[4], g: g(vertical ? 38 : 16), hasta: vertical ? 2.6 : 3.7, ancla: 'start' },
  ])
  /** Donde el rayo asoma detrás del disco. */
  const sale = (gr: number) => { let r = 1.05; while (Math.hypot(punto(r, gr)[0] - cx, punto(r, gr)[1] - cy) < R * 1.06) r += 0.02; return r }
  const camino = (gr: number, r0: number, r1: number) => 'M' + Array.from({ length: 40 }, (_, i) => punto(r0 + ((r1 - r0) * i) / 39, gr).map((v) => v.toFixed(1)).join(' ')).join('L')

  // La regla de abajo: arriba cuenta Colapsos, abajo kelvin. 1,4 por paso, así que en escala logarítmica los Colapsos caen parejos.
  const M = $derived(vertical ? 18 : 40)
  const xn = (n: number) => M + ((n - 0.6) / 29.8) * (A - 2 * M)
</script>

<section>
  <div class="escena" bind:clientWidth={W} bind:clientHeight={H}>
    {#if W}
      <svg width={W} height={H} aria-hidden="true">
        {#each CURVAS as r}<ellipse {cx} cy={yDe(r)} rx={r * R} ry={r * R * Math.sin(INC)} fill="none" stroke={css(papel(T), Math.min(0.8, 0.1 + 1.5 / (0.8 + r) ** 1.7))} />{/each}
      </svg>
      <canvas {@attach lienzo((ctx, _w, _h, dpr) => dibujarEstrella(ctx, foto, T, cx * dpr, cy * dpr, px * dpr, 1.45))}></canvas>
      <svg width={W} height={H}>
        {#each vertical ? [5, 9] : [4, 6, 8] as r}{@const [x, y] = punto(r, Math.PI / 2)}
          <path d="M{x - 5} {y}h10" stroke="var(--c4-tinta)" /><text class="marca" x={x + 10} y={y + 4}>{r}{r < 6 && (vertical || r === 4) ? ' radios' : ''}</text>
        {/each}
        {#each RAYOS as r}
          {@const [x, y] = punto(r.hasta, r.g)}
          {@const lado = r.ancla === 'middle' ? 0 : r.ancla === 'end' ? -10 : 10}
          <path d={camino(r.g, sale(r.g), r.hasta)} fill="none" stroke="var(--c4-estrella)" stroke-width="1.5" />
          <g text-anchor={vertical ? (r.ancla === 'middle' ? 'middle' : r.ancla === 'end' ? 'start' : 'end') : r.ancla} transform="translate({vertical && lado ? (lado < 0 ? 16 : W - 16) : x + lado} {!lado ? y - 26 : vertical ? (r.g < 3 ? y + 42 : y - 28) : y + 4})">
            <text class="da">{r.da}</text><text class="que" y="18">{r.que}</text>
          </g>
        {/each}
      </svg>
    {/if}
    <header>
      <h1>Gravedad</h1>
      <p>{EJ.masa} masas solares.<span><br />Potencia las tres capas de abajo.</span></p>
    </header>
  </div>

  <footer bind:clientWidth={A}>
    {#if A}
      <svg class="regla" width={A} height="112" aria-label="Temperatura de la vuelta contra lo que pide cada Colapso">
        {#each { length: 30 } as _, i}
          {@const n = i + 1}
          <line x1={xn(n)} x2={xn(n)} y1={n % 5 && n !== N ? 44 : 38} y2="50" stroke="var(--c4-linea)" />
          {#if n % 5 === 0 || n === 1}<text class="marca" x={xn(n)} y="33" text-anchor="middle">{n}</text>{/if}
          <rect x={xn(n)} y="50" width={xn(n + 1) - xn(n) - (n < 30 ? 1 : 0)} height="9" fill={css(cuerpoNegro(tReq(n)), n + 1 <= nDe(T) ? 1 : 0.16)} />
        {/each}
        <rect x={xn(Math.floor(nDe(T)))} y="50" width={Math.max(0, xn(nDe(T)) - xn(Math.floor(nDe(T))))} height="9" fill="var(--c4-estrella)" />
        {#each [4, 5, 6, 7, 8] as d}{@const x = xn(nDe(10 ** d))}
          <line x1={x} x2={x} y1="59" y2="68" stroke="var(--c4-linea)" /><text class="marca" x={x} y="82" text-anchor="middle">10<tspan dy="-5" font-size="10">{d}</tspan><tspan dy="5">{d === 8 ? ' K' : ''}</tspan></text>
        {/each}
        <path d="M{xn(nDe(T))} 50l-5-9h10Z" fill="var(--c4-estrella)" />
        <text class="aca" x={xn(nDe(T))} y="18" text-anchor={vertical && nDe(T) > 4 && nDe(T) < 26 ? 'middle' : nDe(T) > 26 ? 'end' : 'start'}>{k(T)} K</text>
        <path d="M{xn(N)} 60v36" stroke="var(--c4-tinta)" /><text class="pide" x={xn(N) + 7} y="100">el Colapso {N} pide {k(tReq(N))} K</text>
      </svg>
    {/if}
    <div class="accion">
      <p><b>+{gana}</b> masas solares</p>
      <button>Colapsar</button>
    </div>
  </footer>
</section>

<style>
  section { position: absolute; inset: 0; display: grid; grid-template-rows: 1fr auto; }
  .escena { position: relative; min-height: 0; overflow: hidden; border-bottom: 1px solid var(--c4-linea); }
  .escena svg, canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  text { fill: var(--c4-media); font-size: 15px; paint-order: stroke; stroke: #000; stroke-width: 7px; stroke-linejoin: round; }
  .da { fill: var(--c4-estrella); font-size: 30px; }
  .que { fill: var(--c4-tinta); }
  header { position: absolute; left: 0; top: 0; padding: 22px 26px 18px 28px; background: #000; border: solid var(--c4-linea); border-width: 0 1px 1px 0; }
  h1 { margin: 0; font-size: 34px; font-weight: 400; line-height: 1; }
  header p { margin: 8px 0 0; color: var(--c4-media); }
  footer { position: relative; }
  .regla { display: block; }
  .marca { font-size: 13px; }
  .regla text { stroke: none; }
  .aca { fill: var(--c4-estrella); font-size: 18px; }
  .pide { fill: var(--c4-tinta); }
  .accion { display: flex; align-items: baseline; justify-content: flex-end; gap: 24px; padding: 0 40px 16px; margin-top: -18px; }
  .accion p { margin: 0; }
  .accion b { font-size: 30px; font-weight: 400; color: var(--c4-estrella); }
  .accion button { min-width: 220px; height: 48px; border: 1px solid var(--c4-estrella); color: var(--c4-estrella); font-size: 20px; }
  @media (orientation: portrait) {
    header { padding: 14px 16px 12px; }
    header span { display: none; }
    h1 { font-size: 28px; }
    .da { font-size: 24px; }
    .accion { display: grid; justify-content: stretch; gap: 10px; padding: 0 16px 14px; margin: 0; }
  }
</style>
