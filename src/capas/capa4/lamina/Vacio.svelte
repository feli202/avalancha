<script lang="ts">
  // Maqueta 3: la entrada al Vacío (docs/capa4/vacio_pi.md). La medición es de verdad: área y radio de una pila en cruz de 1.000 granos.
  import { lienzo } from './lienzo'
  import { css, cuerpoNegro } from '../render/color'
  import { LADO } from '../../capa1/render/pila'
  import { pilaDe } from '../render/estrella'

  const { T }: { T: number } = $props()
  const foto = pilaDe(1000)
  const medida = (foto.area / foto.radio ** 2).toFixed(4).replace('.', ',') + '…'
  const PI = '3,14159265358979323846264338327950'
  const bien = [...PI].findIndex((c, i) => c !== medida[i])
  const GEOMETRIAS = [['Espiral', 2], ['Hexagonal', 3], ['Diagonal', 4], ['Radial', 5]] as const

  let W = $state(0)
  const vertical = $derived(W < 700)
  const u = $derived(vertical ? 4 : 5) // lado de cada grano
  const R = $derived(foto.radio * u)
  const S = $derived(vertical ? 190 : 250) // caja del dibujo
  /** Pila de cerca: un nivel de brillo por altura, sin corona. Adentro del Vacío la luz no llega a ningún lado. */
  const BRILLO = [0, 1, 0.74, 0.45]
  const pintar = (ctx: CanvasRenderingContext2D, w: number, h: number, dpr: number) => {
    const c = LADO >> 1, r = Math.ceil(foto.radio), l = u * dpr
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      const v = foto.h[(y + c) * LADO + x + c]
      if (v) { ctx.fillStyle = css(cuerpoNegro(T), BRILLO[v]); ctx.fillRect(Math.round(w / 2 + (x - 0.5) * l), Math.round(h / 2 + (y - 0.5) * l), l, l) }
    }
  }
</script>

<section bind:clientWidth={W}>
  <button class="salir">Salir del Vacío</button>
  <p class="afuera">Afuera, el tiempo está detenido.</p>

  <figure style="width:{S}px;height:{S}px">
    <canvas {@attach lienzo(pintar)}></canvas>
    <svg viewBox="{-S / 2} {-S / 2} {S} {S}" aria-hidden="true">
      <circle r={R} fill="none" stroke="var(--c4-linea)" />
      {#each { length: 63 } as _, i}{@const g = i / 10}{@const l = i % 10 ? 4 : 9}
        <line x1={Math.cos(g) * (R + 3)} y1={-Math.sin(g) * (R + 3)} x2={Math.cos(g) * (R + 3 + l)} y2={-Math.sin(g) * (R + 3 + l)} stroke="var(--c4-linea)" />
        {#if i % 10 === 0}<text x={Math.cos(g) * (R + 22)} y={-Math.sin(g) * (R + 22) + 4} text-anchor="middle">{i / 10}</text>{/if}
      {/each}
      <path d="M0 0H{R}" stroke="#000" stroke-width="3" /><path d="M0 0H{R}" stroke="var(--c4-tinta)" />
    </svg>
  </figure>

  <div class="pi">
    <p class="que">{foto.area} celdas ÷ {foto.radio.toFixed(2).replace('.', ',')}²</p>
    <p class="cifra medida">{#each medida as c, i}<span class:bien={i < bien}>{c}</span>{/each}</p>
    <p class="cifra real" aria-label="Pi">{#each PI as c, i}<span class:bien={i < bien}>{c}</span>{/each}</p>
    {#each GEOMETRIAS as [n, i], j}<span class="geo" style="--i:{i};--j:{j}">{n}</span>{/each}
  </div>

  <ul>
    {#each [['Más granos', '340'], ['Más seguido', '1.200'], ['Más lugar', '5.000']] as [n, c]}<li><button>{n}<b>{c}</b></button></li>{/each}
    <li class="energia"><b>512</b> de energía</li>
  </ul>
</section>

<style>
  section { position: absolute; inset: 0; overflow: hidden; background: #000; }
  p { margin: 0; }
  figure { position: absolute; margin: 0; left: 50%; top: 31%; transform: translate(-50%, -50%); }
  figure canvas, figure svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  text { fill: var(--c4-media); font-size: 12px; }
  .salir { position: absolute; right: 32px; top: 26px; padding: 8px 0; border-bottom: 1px solid var(--c4-linea); }
  .afuera { position: absolute; left: 32px; top: 34px; color: var(--c4-media); }
  .pi { position: absolute; left: 32px; right: 0; top: 56%; --a: 44px; }
  .que { color: var(--c4-media); }
  .cifra { white-space: nowrap; font-size: calc(var(--a) * 2); line-height: 1; color: var(--c4-linea); }
  .cifra span { display: inline-block; width: var(--a); text-align: center; }
  .medida { color: var(--c4-media); }
  .real { color: var(--c4-fina); margin-top: -6px; }
  .cifra .bien { color: var(--c4-estrella); }
  .geo { position: absolute; left: calc(var(--a) * (var(--i) + 0.5)); top: 100%; height: calc(18px + (3 - var(--j)) * 21px); padding-left: 7px; border-left: 1px solid var(--c4-linea); color: var(--c4-media); display: flex; align-items: flex-end; line-height: 1; }
  ul { position: absolute; right: 32px; bottom: 26px; margin: 0; padding: 0; list-style: none; display: flex; gap: 28px; align-items: baseline; color: var(--c4-media); }
  li b { font-weight: 400; font-size: 22px; margin-left: 8px; color: var(--c4-tinta); }
  li button { padding-bottom: 6px; border-bottom: 1px solid var(--c4-linea); }
  .energia { order: -1; }
  .energia b { margin: 0; color: var(--c4-estrella); }
  @media (orientation: portrait) {
    figure { top: 29%; }
    .salir { right: 16px; top: 12px; }
    .afuera { left: 16px; top: 20px; font-size: 14px; max-width: 14em; }
    .pi { left: 16px; top: 47%; --a: 27px; }
    ul { left: 16px; right: 16px; bottom: 20px; display: grid; gap: 0; }
    li { border-top: 1px solid var(--c4-fina); }
    li button { display: flex; justify-content: space-between; align-items: center; width: 100%; height: 46px; padding: 0; border: 0; }
    .energia { border: 0; padding-bottom: 8px; }
  }
</style>
