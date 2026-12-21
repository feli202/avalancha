<script lang="ts">
  // Maqueta 2: la tabla periódica (docs/capa4/tabla_periodica.md). Los huecos de la tabla real son la composición: en el de arriba
  // va la placa del elemento elegido; en el de abajo, el Núcleo. En vertical la tabla se acuesta (grupos en filas) y cierra igual.
  import { lienzo } from './lienzo'
  import { css, type RGB } from '../render/color'
  import { papel } from '../render/tokens'
  import { dibujarEspectro, LINEAS, VISIBLE, xDeOnda } from '../render/espectro'
  import { bayer, dibujarEstrella, pilaDe } from '../render/estrella'

  const { T }: { T: number } = $props()
  const NOMBRES = 'Hidrógeno Helio Litio Berilio Boro Carbono Nitrógeno Oxígeno Flúor Neón Sodio Magnesio Aluminio Silicio Fósforo Azufre Cloro Argón Potasio Calcio Escandio Titanio Vanadio Cromo Manganeso Hierro'.split(' ')
  const TENES = 10 // hasta el Neón; el Sodio se está fusionando
  // Ensayo a la llama: el color que se ve en el laboratorio. Berilio y Magnesio no tiñen la llama.
  const LLAMA: Record<string, RGB> = { Li: [226, 38, 54], Na: [255, 176, 0], K: [190, 146, 214], Ca: [232, 84, 34] }
  const grupo = (z: number) => (z === 1 ? 1 : z === 2 ? 18 : z <= 4 ? z - 2 : z <= 10 ? z + 8 : z <= 12 ? z - 10 : z <= 18 ? z : z - 18)
  const periodo = (z: number) => (z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : 4)
  const ELEMENTOS = Object.keys(LINEAS).map((s, i) => ({ s, z: i + 1, nombre: NOMBRES[i], g: grupo(i + 1), p: periodo(i + 1) }))
  let sel = $state(11)
  const e = $derived(ELEMENTOS[sel - 1])
  const tiene = $derived(sel <= TENES + 1)
  const foto = pilaDe(2000)

  /** Llama de mechero en granos, del color del ensayo. */
  function llama(ctx: CanvasRenderingContext2D, w: number, h: number, dpr: number, c: RGB) {
    const u = 3 * dpr, nx = Math.floor(w / u), ny = Math.floor(h / u)
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      const v = 1 - (y + 0.5) / ny, ancho = 0.46 * Math.sin(Math.PI * v ** 0.62) ** 0.8 * (1 - 0.25 * v)
      const d = Math.abs((x + 0.5) / nx - 0.5 - 0.05 * Math.sin(v * 7)) / Math.max(0.02, ancho)
      const luz = d < 1 ? (1 - d * d) ** 0.5 * (v < 0.3 && d < 0.5 ? 0.25 : 1) : 0
      if (luz * 1.25 <= bayer(x, y)) continue
      ctx.fillStyle = css(c, luz > 0.8 ? 1 : 0.62)
      ctx.fillRect(x * u, y * u, u, u)
    }
  }
  const fuertes = $derived(LINEAS[e.s].filter((l) => l[1] >= 0.3).sort((a, b) => b[1] - a[1]).reduce<number[]>((r, [nm]) => (r.every((o) => Math.abs(o - nm) > 45) ? [...r, nm] : r), []).slice(0, 5))
</script>

<section>
  {#each ELEMENTOS as el (el.z)}
    {@const hay = el.z <= TENES}
    <button class="el" class:hay class:ya={el.z === TENES + 1} aria-pressed={sel === el.z} style="--g:{el.g};--p:{el.p}" aria-label={el.nombre} onclick={() => (sel = el.z)}>
      <span class="z">{el.z}</span><span class="s" style:color={hay && LLAMA[el.s] ? css(LLAMA[el.s]) : undefined}>{el.s}</span><span class="n">{el.nombre}</span>
      <canvas {@attach lienzo((ctx, w, h, dpr) => dibujarEspectro(ctx, LINEAS[el.s], w, h, dpr, el.z > TENES + 1 ? (papel(T).map((v) => v * 0.42) as RGB) : undefined))}></canvas>
    </button>
  {/each}

  <article class="placa">
    <h1><span class="s">{e.s}</span> {e.nombre}</h1>
    <div class="tira">
      <canvas {@attach lienzo((ctx, w, h, dpr) => dibujarEspectro(ctx, LINEAS[e.s], w, h, dpr, tiene ? undefined : (papel(T).map((v) => v * 0.55) as RGB)))}></canvas>
      <div class="escala">
        {#each { length: 41 } as _, i}{@const nm = VISIBLE[0] + i * 10}<i class:diez={nm % 50 === 0} style:left="{xDeOnda(nm, 100)}%">{#if nm % 100 === 0}<span>{nm}{nm === 700 ? ' nm' : ''}</span>{/if}</i>{/each}
      </div>
      {#each fuertes as nm}<span class="onda" style:left="{Math.min(94, Math.max(6, xDeOnda(nm, 100)))}%">{nm.toFixed(1).replace('.', ',')}</span>{/each}
    </div>
    <div class="ficha">
      {#if LLAMA[e.s] && tiene}<canvas class="llama" {@attach lienzo((ctx, w, h, dpr) => llama(ctx, w, h, dpr, LLAMA[e.s]))}></canvas>{/if}
      <div>
        {#if e.s === 'Na'}
          <p class="da">Abre el Vacío</p>
          <p>El naranja de los faroles viejos de la calle es esta línea doble.</p>
        {:else}<p>(La lámina solo trae la ficha del Sodio.)</p>{/if}
      </div>
      <button>Comprar<br /><b>90</b> masas solares</button>
    </div>
  </article>

  <aside class="nucleo">
    <canvas {@attach lienzo((ctx, w, h, dpr) => dibujarEstrella(ctx, foto, T, w / 2, h / 2, Math.min(3 * dpr, Math.floor(Math.min(w, h) / (2.5 * foto.radio))), 1.2))}></canvas>
    <div>
      <p class="da">Ne → Na</p>
      <p>El Núcleo fusiona a {Math.round(T).toLocaleString('es-AR')} K</p>
      <div class="cuenta" style:--v={0.62}></div>
      <p>620 de 1.000</p>
    </div>
  </aside>
</section>

<style>
  section { position: absolute; inset: 24px; display: grid; grid-template: repeat(4, minmax(0, 1fr)) / repeat(18, minmax(0, 1fr)); }
  p, h1 { margin: 0; }
  .el { position: relative; grid-column: var(--g); grid-row: var(--p); display: grid; grid-template: auto auto auto minmax(0, 1fr) / minmax(0, 1fr); justify-items: start; padding: 6px 6px 8px; margin: 0 -1px -1px 0; border: 1px solid var(--c4-fina); color: var(--c4-media); text-align: left; }
  .el .z { font-size: 13px; line-height: 1; }
  .el .s { font-size: 28px; line-height: 1.1; }
  .el .n { font-size: 13px; line-height: 1.2; letter-spacing: -0.03em; }
  .el canvas { width: 100%; height: 100%; min-height: 0; margin-top: 8px; }
  .el.hay { color: var(--c4-tinta); border-color: var(--c4-linea); z-index: 1; }
  .el[aria-pressed='true'] { outline: 1px solid var(--c4-estrella); outline-offset: 0; z-index: 2; color: var(--c4-estrella); }
  .placa { grid-column: 3 / 13; grid-row: 1 / 4; padding: 0 36px 28px; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; gap: 14px; min-height: 0; }
  h1 { font-size: 34px; font-weight: 400; line-height: 1; }
  h1 .s { color: var(--c4-estrella); font-size: 64px; margin-right: 8px; }
  .tira { position: relative; min-height: 0; margin: 22px 0 34px; }
  .tira canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .escala { position: absolute; left: 0; right: 0; top: 100%; height: 14px; border-top: 1px solid var(--c4-linea); }
  .escala i { position: absolute; top: 0; height: 5px; border-left: 1px solid var(--c4-linea); font-style: normal; }
  .escala .diez { height: 10px; }
  .escala span { position: absolute; top: 11px; left: 0; transform: translateX(-50%); white-space: nowrap; font-size: 13px; color: var(--c4-media); }
  .onda { position: absolute; bottom: calc(100% + 4px); transform: translateX(-50%); font-size: 15px; }
  .ficha { display: grid; grid-template-columns: auto 1fr auto; gap: 20px; align-items: center; color: var(--c4-media); }
  .llama { width: 48px; height: 84px; }
  .da { font-size: 24px; color: var(--c4-tinta); }
  .ficha button { border: 1px solid var(--c4-linea); padding: 10px 22px; color: var(--c4-media); }
  .ficha b { font-size: 22px; font-weight: 400; color: var(--c4-tinta); }
  .nucleo { grid-column: 9 / 19; grid-row: 4; display: grid; grid-template: minmax(0, 1fr) / 200px 1fr; align-items: center; gap: 12px; padding-left: 28px; color: var(--c4-media); min-height: 0; }
  .nucleo canvas { width: 100%; height: 100%; min-height: 0; }
  .cuenta { height: 9px; margin: 12px 0 6px; max-width: 420px; border: 1px solid var(--c4-linea); background: linear-gradient(var(--c4-estrella) 0 0) 0 / calc(var(--v) * 100%) 100% no-repeat; }
  @media (orientation: portrait) {
    section { inset: 10px 10px 8px; grid-template: repeat(18, minmax(0, 1fr)) / repeat(4, minmax(0, 1fr)); }
    .el { grid-column: var(--p); grid-row: var(--g); grid-template: 1fr / 14px 24px 1fr; align-items: center; padding: 0 5px 0 4px; }
    .el .n { display: none; }
    .el .z { font-size: 11px; align-self: start; padding-top: 4px; }
    .el .s { font-size: 20px; }
    .el canvas { margin: 0; height: 26px; }
    .placa { grid-column: 1 / 4; grid-row: 3 / 13; padding: 14px 14px 14px 2px; gap: 6px; }
    h1 { font-size: 24px; }
    h1 .s { font-size: 44px; }
    .ficha { grid-template-columns: auto 1fr; gap: 12px; }
    .ficha button { grid-column: 1 / 3; padding: 8px; }
    .nucleo { grid-column: 4; grid-row: 9 / 19; grid-template: auto 1fr / 1fr; align-items: start; padding: 0 0 0 8px; gap: 8px; }
    .nucleo canvas { height: 92px; }
    .da { font-size: 18px; }
  }
</style>
