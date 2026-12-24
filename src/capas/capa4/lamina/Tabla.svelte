<script lang="ts">
  // Maqueta 2: la tabla periódica (docs/capa4/tabla_periodica.md). Los huecos de la tabla real son la composición: en el de arriba
  // va la placa del elemento elegido; en el de abajo, el Núcleo. En vertical la tabla se acuesta (grupos en filas) y cierra igual.
  import { lienzo } from '../render/lienzo'
  import { css, cuerpoNegro, type RGB } from '../render/color'
  import { papel } from '../render/tokens'
  import { dibujarEspectro, LINEAS, VISIBLE, xDeOnda } from '../render/espectro'
  import { crearEstrella, pilaPara, type Foto } from '../render/estrella'
  import { escena } from '../render/gl'
  import { crearLlama } from '../render/llama'

  const { T }: { T: number } = $props()
  const NOMBRES = 'Hidrógeno Helio Litio Berilio Boro Carbono Nitrógeno Oxígeno Flúor Neón Sodio Magnesio Aluminio Silicio Fósforo Azufre Cloro Argón Potasio Calcio Escandio Titanio Vanadio Cromo Manganeso Hierro'.split(' ')
  const TENES = 10 // hasta el Neón; el Sodio se está fusionando
  // Ensayo a la llama: el color que se ve en el laboratorio. Berilio y Magnesio no tiñen la llama.
  const LLAMA: Record<string, RGB> = { Li: [232, 36, 58], Na: [255, 176, 0], K: [190, 146, 214], Ca: [240, 92, 38] }
  const grupo = (z: number) => (z === 1 ? 1 : z === 2 ? 18 : z <= 4 ? z - 2 : z <= 10 ? z + 8 : z <= 12 ? z - 10 : z <= 18 ? z : z - 18)
  const periodo = (z: number) => (z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : 4)
  const ELEMENTOS = Object.keys(LINEAS).map((s, i) => ({ s, z: i + 1, nombre: NOMBRES[i], g: grupo(i + 1), p: periodo(i + 1) }))
  let sel = $state(11)
  const e = $derived(ELEMENTOS[sel - 1])
  const tiene = $derived(sel <= TENES + 1)
  const gris = (k: number) => papel(T).map((v) => v * k) as RGB
  const fuertes = $derived(LINEAS[e.s].filter((l) => l[1] >= 0.3).sort((a, b) => b[1] - a[1]).reduce<number[]>((r, [nm]) => (r.every((o) => Math.abs(o - nm) > 45) ? [...r, nm] : r), []).slice(0, 5))

  const llama = escena((gl) => crearLlama(gl, () => LLAMA[e.s] ?? [120, 150, 255]))
  let nw = $state(0), nh = $state(0), foto = $state.raw<Foto>()
  const R = $derived(Math.min(nw, nh) * 0.33)
  $effect(() => { if (R) pilaPara(R * devicePixelRatio).then((f) => (foto = f)) })
  const nucleo = escena((gl) => {
    const estrella = crearEstrella(gl)
    return (w, h, dpr, t) => {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      estrella({ foto, T, x: nw / 2, y: nh / 2, R, corona: 0.8, alcance: 1.48, esfera: 1 }, w, h, dpr, t)
    }
  })
</script>

<section>
  {#each ELEMENTOS as el (el.z)}
    {@const hay = el.z <= TENES}
    <button class="el placa vacio" class:hay class:ya={el.z === TENES + 1} aria-pressed={sel === el.z} style="--g:{el.g};--p:{el.p};{hay && LLAMA[el.s] ? `--luz-de:${css(LLAMA[el.s])}` : ''}" aria-label={el.nombre} onclick={() => (sel = el.z)}>
      <span class="z esc">{el.z}</span><span class="s">{el.s}</span><span class="n">{el.nombre}</span>
      <canvas {@attach lienzo((ctx, w, h, dpr) => dibujarEspectro(ctx, LINEAS[el.s], w, h, dpr, el.z > TENES + 1 ? gris(0.34) : undefined))}></canvas>
    </button>
  {/each}

  <article class="ficha placa vacio" style={tiene && LLAMA[e.s] ? `--luz-de:${css(LLAMA[e.s])}` : ''}>
    <div class="cab">
      <span class="s">{e.s}</span>
      <h1>{e.nombre}</h1>
      <div class="datos">
        {#if e.s === 'Na'}<p class="da">Abre el Vacío</p><p>El naranja de los faroles viejos de la calle es esta línea doble.</p>
        {:else}<p>(La lámina solo trae la ficha del Sodio.)</p>{/if}
      </div>
      <canvas class="llama" class:hay={tiene && LLAMA[e.s]} {@attach llama}></canvas>
    </div>
    <div class="tira">
      <canvas {@attach lienzo((ctx, w, h, dpr) => dibujarEspectro(ctx, LINEAS[e.s], w, h, dpr, tiene ? undefined : gris(0.5)))}></canvas>
      {#each fuertes as nm}<span class="onda esc" style:left="{Math.min(94, Math.max(6, xDeOnda(nm, 100)))}%">{nm.toFixed(1).replace('.', ',')}</span>{/each}
      <div class="escala">
        {#each { length: 41 } as _, i}{@const nm = VISIBLE[0] + i * 10}<i class:diez={nm % 50 === 0} style:left="{xDeOnda(nm, 100)}%">{#if nm % 100 === 0}<span class="esc">{nm}{nm === 700 ? ' nm' : ''}</span>{/if}</i>{/each}
      </div>
    </div>
    <button class="gema vacio" style:--luz-de={css(cuerpoNegro(T))}><span>Comprar</span> <b>90</b> <small>masas solares</small></button>
  </article>

  <aside>
    <div class="sol" bind:clientWidth={nw} bind:clientHeight={nh}><canvas {@attach nucleo}></canvas></div>
    <div class="fusion">
      <p class="da">Neón → Sodio</p>
      <p class="barra">{#each { length: 40 } as _, i}<i class:si={i < 25}></i>{/each}</p>
      <p><b>620</b> de 1.000 · El Núcleo fusiona</p>
    </div>
  </aside>
</section>

<style>
  section { position: absolute; inset: 11.4rem 2rem 1.5rem 7rem; display: grid; gap: 0.25rem; grid-template: repeat(4, minmax(0, 1fr)) / repeat(18, minmax(0, 1fr)); }
  p, h1 { margin: 0; }
  .el { --f: 0.45rem; grid-column: var(--g); grid-row: var(--p); display: grid; grid-template: auto auto auto minmax(0, 1fr) / minmax(0, 1fr); justify-items: start; padding: 0.5rem 0.35rem 0.45rem 0.45rem; border: 0; color: var(--c4-tinta); font: inherit; text-align: left; cursor: pointer; transition: filter 0.2s; }
  .el .z { justify-self: end; font-size: 0.8125rem; line-height: 1; color: var(--c4-media); }
  .el .s { margin-top: -0.55rem; font-size: 1.625rem; font-weight: 600; line-height: 1.05; letter-spacing: -0.02em; }
  .el .n { font-size: 0.65rem; line-height: 1.25; letter-spacing: -0.04em; color: var(--c4-media); }
  .el canvas { width: 100%; height: 100%; min-height: 0; margin-top: 0.35rem; }
  .el:hover { filter: brightness(1.25); }
  .el:not(.hay, .ya) { --luz-de: rgb(120 126 138); color: var(--c4-media); }
  .el:not(.hay, .ya) .s { font-weight: 500; }
  .el[aria-pressed='true'] { background: var(--c4-estrella); --luz: linear-gradient(0deg, color-mix(in srgb, var(--c4-estrella) 22%, transparent), transparent 70%); }

  .ficha { --f: 1.1rem; grid-column: 3 / 13; grid-row: 1 / 4; margin: 0 0.75rem 0.5rem; padding: 1rem 1.5rem 1.1rem 1.75rem; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; min-height: 0; }
  .cab { display: grid; grid-template-columns: auto minmax(0, 1fr) 6rem; column-gap: 1.25rem; align-items: center; }
  .cab .s { grid-row: 1 / 3; font-size: 5.25rem; font-weight: 600; line-height: 1; letter-spacing: -0.05em; color: var(--luz-de); }
  h1 { align-self: end; font-size: 1.75rem; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; }
  .datos { align-self: start; color: var(--c4-media); font-size: 0.9375rem; }
  .da { font-size: 1.0625rem; font-weight: 600; color: var(--c4-tinta); }
  .llama { grid-column: 3; grid-row: 1 / 3; width: 6rem; height: 7.75rem; visibility: hidden; margin: -0.5rem 0; }
  .llama.hay { visibility: visible; }
  .tira { position: relative; min-height: 0; margin: 1.7rem 0 2.6rem; }
  .tira canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .escala { position: absolute; left: 0; right: 0; top: calc(100% + 3px); height: 14px; border-top: 1px solid var(--c4-linea); }
  .escala i { position: absolute; top: 0; height: 5px; border-left: 1px solid var(--c4-linea); font-style: normal; }
  .escala .diez { height: 9px; }
  .escala span { position: absolute; top: 11px; left: 0; transform: translateX(-50%); white-space: nowrap; font-size: 0.8125rem; color: var(--c4-media); }
  .onda { position: absolute; bottom: calc(100% + 4px); transform: translateX(-50%); font-size: 0.9375rem; }
  .gema { justify-self: end; min-width: 16rem; }
  .gema span { font-weight: 600; font-size: 1.0625rem; }
  .gema b { margin-left: 0.5rem; font-weight: 600; font-size: 1.25rem; color: var(--c4-estrella); }
  .gema small { font-size: 0.8125rem; color: var(--c4-media); }

  aside { grid-column: 9 / 19; grid-row: 4; display: grid; grid-template: minmax(0, 1fr) / 12rem 1fr; align-items: center; gap: 1rem; color: var(--c4-media); min-height: 0; }
  .sol { position: relative; height: 100%; }
  .sol canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .fusion .da { font-size: 1.375rem; }
  .fusion b { color: var(--c4-tinta); font-weight: 600; }
  .barra { display: flex; gap: 2px; max-width: 26rem; margin: 0.5rem 0; }
  .barra i { flex: 1; height: 0.55rem; background: var(--c4-fina); transform: skewX(-20deg); }
  .barra .si { background: var(--c4-estrella); }
  @media (orientation: portrait) {
    section { inset: 11.1rem 0.75rem calc(var(--nav) + 0.5rem); gap: 2px; grid-template: repeat(18, minmax(0, 1fr)) / repeat(4, minmax(0, 1fr)); }
    .el { --f: 0.3rem; grid-column: var(--p); grid-row: var(--g); grid-template: 1fr / 1.65rem 1fr; align-items: center; column-gap: 0.25rem; padding: 0 0.35rem 0 0.4rem; }
    .el :is(.n, .z) { display: none; }
    .el .s { margin: 0; font-size: 1.125rem; }
    .el canvas { margin: 0; height: 60%; }
    .ficha { --f: 0.7rem; grid-column: 1 / 4; grid-row: 3 / 13; margin: 0.25rem 0.35rem 0.25rem 0; padding: 0.6rem 0.8rem; }
    .cab { grid-template-columns: auto minmax(0, 1fr) 3.5rem; column-gap: 0.6rem; }
    .cab .s { font-size: 2.875rem; grid-row: 1; }
    h1 { font-size: 1.25rem; align-self: center; }
    .datos { grid-column: 1 / 4; margin-top: 0.3rem; font-size: 0.8125rem; line-height: 1.25; }
    .llama { width: 3.5rem; height: 4.5rem; grid-row: 1; margin: -0.4rem 0 -0.6rem; }
    .tira { margin: 1.5rem 0 2.1rem; }
    .gema small { display: block; }
    .gema { justify-self: stretch; min-width: 0; padding-block: 0.65rem; }
    aside { grid-column: 4; grid-row: 9 / 19; grid-template: auto 1fr / 1fr; align-items: start; gap: 0.25rem; font-size: 0.8125rem; }
    .sol { height: 6.5rem; }
    .fusion .da { font-size: 0.9375rem; }
    .barra { gap: 1px; } .barra i:nth-child(2n) { display: none; }
  }
</style>
