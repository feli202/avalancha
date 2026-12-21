<script lang="ts">
  // Maqueta 3: la entrada al Vacío (docs/capa4/vacio_pi.md). La medición es de verdad: área y radio de una pila en cruz de 1.000 granos.
  import { crearEstrella, pilaDe } from '../render/estrella'
  import { escena } from '../render/gl'

  const { T, salir }: { T: number; salir: () => void } = $props()
  const foto = pilaDe(1000)
  const medida = (foto.area / foto.radio ** 2).toFixed(4).replace('.', ',') + '…'
  const PI = '3,14159265358979323846264338327950'
  const bien = [...PI].findIndex((c, i) => c !== medida[i])
  const GEOMETRIAS = [['Espiral', 2], ['Hexagonal', 3], ['Diagonal', 4], ['Radial', 5]] as const

  let W = $state(0), H = $state(0)
  const vertical = $derived(W < 700)
  const x = $derived(W / 2), y = $derived(H * (vertical ? 0.28 : 0.305))
  const R = $derived(Math.min(H * 0.17, W * 0.28))
  const pintar = escena((gl) => {
    const estrella = crearEstrella(gl)
    return (w, h, dpr, t) => {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      estrella({ foto, T, x, y, R, corona: 0, esfera: 0 }, w, h, dpr, t) // sin corona: acá la luz no llega a ningún lado
    }
  })
  const rad = (i: number, r: number) => [Math.cos(i) * r, -Math.sin(i) * r]
</script>

<section bind:clientWidth={W} bind:clientHeight={H}>
  <canvas {@attach pintar}></canvas>
  {#if W}
    <svg width={W} height={H} aria-hidden="true"><g transform="translate({x} {y})">
      <!-- El transportador está en radianes: la vuelta entera son 2π. -->
      <circle r={R * 1.09} fill="none" stroke="var(--c4-linea)" />
      {#each { length: 63 } as _, i}{@const [a, b] = rad(i / 10, R * 1.09 + 4)}{@const [c, d] = rad(i / 10, R * 1.09 + (i % 10 ? 9 : 15))}
        <line x1={a} y1={b} x2={c} y2={d} stroke={i % 10 ? 'var(--c4-linea)' : 'var(--c4-media)'} />
        {#if i % 10 === 0}{@const [e, f] = rad(i / 10, R * 1.09 + 27)}<text class="esc" x={e} y={f + 4} text-anchor="middle">{i / 10}</text>{/if}
      {/each}
      <path d="M0 0H{R}" stroke="#000" stroke-width="4" /><path d="M0 0H{R}M0-4v8M{R}-4v8" stroke="#fff" stroke-width="1.25" />
    </g></svg>
  {/if}
  <button class="gema vacio salir" onclick={salir}>Salir del Vacío</button>
  <dl><dt>Energía</dt><dd>512</dd></dl>

  <div class="pi">
    <p class="que"><span class="esc">{foto.area}</span> celdas ÷ <span class="esc">{foto.radio.toFixed(2).replace('.', ',')}</span>²</p>
    <p class="cifra medida">{#each medida as c, i}<span class:bien={i < bien} class:coma={c === ','}>{c}</span>{/each}</p>
    <p class="cifra real" aria-label="Pi">{#each PI as c, i}<span class:bien={i < bien} class:coma={c === ','}>{c}</span>{/each}</p>
    {#each GEOMETRIAS as [n, i], j}<span class="geo" style="--i:{i};--j:{j}">{n}</span>{/each}
  </div>

  <ul>
    {#each [['Más granos', '340', 1], ['Más seguido', '1.200', 0], ['Más lugar', '5.000', 0]] as [n, c, si]}<li><button class="gema vacio" aria-disabled={!si}><span>{n}</span><b>{c}</b></button></li>{/each}
  </ul>
</section>

<style>
  section { position: absolute; inset: 0; overflow: hidden; background: #000; }
  canvas, svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  p, dl, dd { margin: 0; }
  text { fill: var(--c4-media); font-size: 13px; }
  .salir { position: absolute; right: 2rem; top: 2rem; }
  dl { position: absolute; left: 2rem; top: 2rem; }
  dt { font-size: 0.875rem; color: var(--c4-media); }
  dd { font-size: clamp(2.5rem, 4vw, 3.75rem); font-weight: 600; line-height: 1; letter-spacing: -0.03em; }
  .pi { position: absolute; left: 2rem; right: 0; top: 55%; --a: 3.35rem; }
  .que { font-size: 1rem; color: var(--c4-media); }
  .cifra { white-space: nowrap; font-size: calc(var(--a) * 1.62); font-weight: 600; line-height: 1; }
  .cifra span { display: inline-block; width: var(--a); text-align: center; }
  .cifra .coma { width: calc(var(--a) * 0.5); }
  .medida { color: var(--c4-media); }
  .real { margin-top: -0.1em; color: rgb(255 255 255 / 0.13); }
  .cifra .bien { color: var(--c4-estrella); }
  .geo { position: absolute; left: calc(var(--a) * var(--i)); top: calc(100% + 0.15rem); height: calc(1.1rem + (3 - var(--j)) * 1.35rem); padding-left: 0.5rem; border-left: 1px solid var(--c4-linea); color: var(--c4-media); display: flex; align-items: flex-end; line-height: 1; }
  ul { position: absolute; right: 2rem; bottom: 1.5rem; margin: 0; padding: 0; list-style: none; display: flex; gap: 0.75rem; }
  li .gema { display: flex; gap: 1rem; justify-content: space-between; align-items: baseline; min-width: 13rem; }
  li b { font-weight: 600; font-size: 1.125rem; }
  li .gema:not([aria-disabled='true']) b { color: var(--c4-estrella); }
  @media (orientation: portrait) {
    .salir { right: 1rem; top: 1rem; }
    dl { left: 1rem; top: 0.9rem; }
    dd { font-size: 2.125rem; }
    .pi { left: 1rem; top: 47%; --a: 2.05rem; }
    ul { left: 1rem; right: 1rem; bottom: 1rem; display: grid; gap: 0.4rem; }
    li .gema { width: 100%; }
  }
</style>
