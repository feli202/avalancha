<script lang="ts">
  // Capa 4 (beta): la Antiarena (docs/capa4/endgame.md y arte.md). Tu pila, y alrededor los antigranos que tenés: un anillo completo es una
  // implosión. Al implosionar, una onda oscura se cierra sobre la estrella y el derrumbe corre al revés: el centro queda vacío y se vuelve a llenar.
  import { untrack } from 'svelte'
  import '../../../ui/hielo.css'
  import '../render/vacio.css'
  import { CFG4, MEJORAS_ANTIARENA, brasasRebobinar, ecoRebobinar, implosionar, puedeImplosionar, puedeRebobinar, rebobinar, tNucleo } from '../../../core'
  import { txt } from '../../../strings'
  import { quieto } from '../../../ui/ajustes.svelte'
  import { formato, formatoMult } from '../../../ui/formato'
  import { geoPila, juego } from '../../../ui/juego.svelte'
  import * as sonido from '../../../ui/sonido'
  import { crearEstrella } from '../render/estrella'
  import { escena } from '../render/gl'
  import { PilaViva } from '../render/pilaViva'
  import { tokens } from '../render/tokens'
  import Cabecera, { ALTO_BAJO, esBajo } from './Cabecera.svelte'
  import MejorasMasa from './MejorasMasa.svelte'

  const v = txt.vacio, t = v.antiarena, A = CFG4.antiarena
  const s = $derived(juego.s)
  const T = $derived(tNucleo(s))
  const a = $derived(s.estrella.antiarena)
  function hacer(f: typeof implosionar) {
    const n = f(juego.s)
    if (n === juego.s) return
    juego.s = n
    sonido.hito('color')
  }

  // ---------- la escena ----------
  let W = $state(0), H = $state(0), alto = $state(0), panel = $state<HTMLElement>()
  const vertical = $derived(W < H && W <= 1100)
  const zona = $derived.by(() => { // el rectángulo libre entre la cabecera, la barra y el panel
    void alto
    const x0 = vertical ? 0 : 112, x1 = vertical ? W : (panel?.offsetLeft ?? W), y0 = esBajo(W, H) ? ALTO_BAJO : vertical ? 180 : 176, y1 = vertical ? (panel?.offsetTop ?? H) : H
    return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, R: Math.max(24, Math.min(x1 - x0, y1 - y0) / 2 / 1.75) }
  })
  const ANILLOS = 3 // los que se dibujan; de ahí en más, el número
  const lugares = Array.from({ length: ANILLOS * A.implosion }, (_, i) => {
    const r = 1.22 + 0.17 * Math.floor(i / A.implosion), g = ((i % A.implosion) / A.implosion - 0.25) * 2 * Math.PI
    return [r * Math.cos(g), r * Math.sin(g)]
  })
  const visibles = $derived(Math.min(a.antigranos, lugares.length))
  /** Los que se gastan caen al centro. */
  const caer = (_: Element, [x, y]: number[]) => ({ duration: quieto() ? 0 : 900, css: (_t: number, u: number) => `translate: ${-x * u * zona.R}px ${-y * u * zona.R}px; opacity: ${1 - u ** 4}` })

  const CELDAS = 28, SACA = Math.round(Math.PI * (0.62 * CELDAS) ** 2 * 1.2) // antigranos (de los de pantalla) que vacían el centro
  let ondas = $state(0)
  const pintar = escena((gl) => {
    const estrella = crearEstrella(gl), pila = new PilaViva(geoPila(), CELDAS)
    let foto = pila.echar(Math.round(CELDAS * CELDAS * 9)), centro = untrack(() => a.centro), falta = 0, sacados = 0, antes = 0 // sin untrack, cada cambio de la partida rehace la escena
    if (centro) foto = pila.sacar((sacados = Math.round((SACA * centro) / A.centro_s)))
    return (w, h, dpr, seg) => {
      const dt = Math.min(0.1, Math.max(0, seg - antes))
      antes = seg
      if (a.centro > centro) { falta = SACA; ondas++ }
      centro = a.centro
      if (falta) { // el derrumbe al revés, cuando la onda ya llega
        const n = Math.min(falta, quieto() ? SACA : A.centro_s - centro < 0.7 ? 0 : Math.ceil(SACA * dt))
        if (n) { foto = pila.sacar(n); falta -= n; sacados += n }
      } else { // y se vuelve a llenar en lo que dura el centro vacío
        const n = sacados - Math.round((SACA * centro) / A.centro_s)
        if (n > 0) { foto = pila.echar(n); sacados -= n }
      }
      estrella({ foto, T, x: zona.x, y: zona.y, R: zona.R, corona: 0, esfera: 0 }, w, h, dpr, seg)
    }
  }, quieto)
</script>

<main class="capa4" style={tokens(T)} aria-label={v.pantallas.antiarena} bind:clientWidth={W} bind:clientHeight={H}>
  <canvas {@attach pintar}></canvas>
  {#if W}
    {#key ondas}{#if ondas}<div class="onda" style="left:{zona.x}px;top:{zona.y}px;--r:{zona.R}px"></div>{/if}{/key}
    <svg class="lamina" role="img" aria-label={t.escena(a.antigranos)}><g transform="translate({zona.x} {zona.y})">
      {#each lugares.slice(0, A.implosion * Math.min(ANILLOS, Math.floor(a.antigranos / A.implosion) + 1)) as [x, y], i (i)}
        <circle class="lugar" cx={x * zona.R} cy={y * zona.R} r="1.5" />
      {/each}
      {#each lugares.slice(0, visibles) as l, i (i)}<g out:caer={l}><circle class="antigrano" cx={l[0] * zona.R} cy={l[1] * zona.R} r={Math.max(4, zona.R * 0.045)} /></g>{/each}
    </g></svg>
  {/if}

  <Cabecera datos={[[v.masa, Math.floor(s.estrella.masa).toLocaleString(txt.locale), 'masa'], [t.antigranos, String(a.antigranos), 'antigranos']]} />

  <section class="placa vacio panel" bind:this={panel} bind:clientHeight={alto} aria-label={v.pantallas.antiarena}>
    <p class="que">{t.que}</p>
    <p data-guia="c4_antiarena">{t.deja(A.gigante)}</p>
    <div class="actos">
      <button class="gema vacio" data-guia="c4_implosion" aria-disabled={!puedeImplosionar(s)} onclick={() => hacer(implosionar)}>
        <span class="nombre">{t.implosionar}</span><b>{a.centro ? t.vacio(txt.reloj(a.centro)) : t.cuesta(A.implosion)}</b><small>{t.implosionarQue(A.devuelve)}</small>
      </button>
      <button class="gema vacio" data-guia="c4_rebobinar" aria-disabled={!puedeRebobinar(s)} onclick={() => hacer(rebobinar)}>
        <span class="nombre">{t.rebobinar}</span><b>{a.rebobinada ? t.yaRebobino : t.cuesta(A.rebobinar)}</b>
        <small>{s.estrella.brasasAntes < 1 ? t.sinAntes : t.rebobinarQue(formato(brasasRebobinar(s)), formatoMult(ecoRebobinar(s)))}</small>
      </button>
    </div>
    <MejorasMasa claves={MEJORAS_ANTIARENA} />
  </section>
</main>

<style>
  main { position: fixed; inset: 0; z-index: 4; overflow: hidden; background: var(--c4-fondo), #000; color: var(--c4-tinta); font-size: 1rem; line-height: 1.3; font-variant-numeric: tabular-nums; animation: entrar 0.3s ease-out; }
  main :global(:focus-visible) { outline: 2px solid var(--c4-estrella); outline-offset: 2px; }
  @keyframes entrar { from { opacity: 0; } }
  canvas, .lamina { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  p { margin: 0; }
  .lugar { fill: var(--c4-linea); }
  .antigrano { fill: #000; stroke: var(--c4-estrella); stroke-width: 1.5; }
  .onda {
    position: absolute; width: calc(3.6 * var(--r)); height: calc(3.6 * var(--r)); translate: -50% -50%; border-radius: 50%; pointer-events: none; opacity: 0;
    background: radial-gradient(closest-side, transparent 58%, rgb(0 0 0 / 0.95) 70%, #000 90%, var(--c4-estrella) 97%, transparent); animation: cerrar 1s cubic-bezier(0.5, 0, 0.8, 0.5);
  }
  @keyframes cerrar { from { transform: scale(1.1); opacity: 0; } 25% { opacity: 1; } to { transform: scale(0.04); opacity: 1; } }
  .panel { --f: 1.1rem; position: absolute; right: 2rem; top: 7rem; width: 23.5rem; box-sizing: border-box; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.75rem; padding: 1.1rem 1.35rem 1.35rem; font-size: 0.9375rem; color: var(--c4-media); }
  .actos { display: grid; gap: 0.45rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--c4-fina); }
  .gema { width: 100%; box-sizing: border-box; display: grid; grid-template-columns: 1fr auto; gap: 0.1rem 1rem; padding-block: 0.5rem; text-align: left; align-items: baseline; }
  .nombre { font-weight: 600; white-space: nowrap; }
  b { font-weight: 600; }
  small { grid-column: 1 / -1; font-size: 0.875rem; color: var(--c4-media); }
  .gema:not([aria-disabled='true']) b { color: var(--c4-estrella); }
  @media (orientation: portrait) and (max-width: 1100px) {
    .panel { --f: 0.8rem; left: 0.5rem; right: 0.5rem; top: auto; bottom: calc(var(--nav) + 0.5rem); width: auto; gap: 0.5rem; padding: 0.6rem 1rem 0.75rem; font-size: 0.875rem; }
    .actos { padding-bottom: 0.5rem; }
    .gema { --b: 0.5rem; padding: 0.45rem 0.8rem; }
    small { font-size: 0.8125rem; }
  }
  /* Vertical y bajo (360×640, o un celular con la barra del navegador): */
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    .que { display: none; } /* lo dice la guía */
  }
</style>
