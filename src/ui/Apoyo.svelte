<script lang="ts">
  // Las donaciones: quién hace el juego, para qué es la plata y las cuatro metas, cada una con una pila más alta que la anterior.
  import { APOYAR } from '../comunidad'
  import { txt } from '../strings'
  import { METAS, apoyo } from './donaciones.svelte'

  const t = txt.apoyo
  const cerrar = () => (apoyo.abierta = false)
  const enfocar = (el: HTMLElement) => el.focus()
  /** Los granos de una pila de n pisos, centrada, en una grilla de 7×4. */
  const pila = (n: number) => Array.from({ length: n }, (_, f) => Array.from({ length: 2 * f + 1 }, (_, i) => [3 - f + i, 4 - n + f])).flat()
</script>

{#if apoyo.abierta}
  <div class="fondo" role="presentation" onclick={(e) => e.target === e.currentTarget && cerrar()}>
    <div class="tarjeta placa base" role="dialog" aria-modal="true" aria-labelledby="apoyo-titulo" tabindex="-1" use:enfocar
      onkeydown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); cerrar() } }}>
      <h2 id="apoyo-titulo">{t.titulo}</h2>
      <p>{t.texto}</p>
      <ol>
        {#each METAS as m, i (m.usd)}
          <li style:--c={m.color}>
            <svg viewBox="0 0 28 16" aria-hidden="true">{#each pila(i + 1) as [x, y]}<rect x={x * 4 + 0.25} y={y * 4 + 0.25} width="3.5" height="3.5" />{/each}</svg>
            <div><b>{t.metas[i][0]}</b><span>{t.metas[i][1]}</span></div>
            <strong class="num">{t.monto(m.usd)}</strong>
          </li>
        {/each}
      </ol>
      <a class="donar" href={APOYAR} target="_blank" rel="noopener" onclick={cerrar}>{t.donar}</a>
      <p class="chico">{t.nota}</p>
      <button class="secundario" onclick={cerrar}>{t.seguir}</button>
    </div>
  </div>
{/if}

<style>
  .fondo { position: fixed; inset: 0; z-index: 45; display: grid; place-items: center; padding: 1rem; background: rgb(4 6 13 / 0.7); animation: fundido 0.4s ease-out; }
  .tarjeta {
    box-sizing: border-box; width: min(29rem, 100%); max-height: calc(100dvh - 2rem); overflow-y: auto; padding: 1.5rem 1.5rem 0.8rem;
    display: grid; justify-items: center; gap: 0.85rem; text-align: center; color: var(--tinta); outline: none;
  }
  h2 { margin: 0; font-size: 1.4rem; font-weight: 600; letter-spacing: -0.02em; text-wrap: balance; }
  p { margin: 0; font-size: 0.9rem; line-height: 1.45; color: var(--tenue); text-wrap: pretty; }
  .chico { font-size: 0.8125rem; }
  ol { list-style: none; margin: 0; padding: 0; width: 100%; }
  li {
    display: grid; grid-template-columns: 2.75rem 1fr auto; align-items: center; gap: 0.75rem; padding: 0.6rem 0.7rem; text-align: left;
    border-left: 2px solid var(--c); background: linear-gradient(90deg, color-mix(in srgb, var(--c) 12%, transparent), transparent 70%);
  }
  li + li { margin-top: 0.4rem; }
  li svg { width: 100%; fill: var(--c); filter: drop-shadow(0 0 0.35rem color-mix(in srgb, var(--c) 55%, transparent)); }
  li b { display: block; font-size: 1rem; font-weight: 600; }
  li span { font-size: 0.8125rem; line-height: 1.3; color: var(--tenue); }
  li strong { font-size: 1.15rem; font-weight: 600; color: var(--c); }
  .donar {
    min-height: 2.9rem; padding: 0 2.2rem; display: inline-flex; align-items: center; background: var(--ambar); color: #14100a; font-weight: 700; text-decoration: none;
    clip-path: polygon(0.7rem 0, calc(100% - 0.7rem) 0, 100% 50%, calc(100% - 0.7rem) 100%, 0.7rem 100%, 0 50%); cursor: var(--mano, pointer);
  }
  .donar:hover, .donar:focus-visible { filter: brightness(1.12); }
  .secundario { min-height: 2.75rem; padding: 0 1rem; border: 0; background: none; color: var(--tenue); font: inherit; font-size: 0.9rem; cursor: var(--mano, pointer); }
  .secundario:hover { color: var(--tinta); }
  @keyframes fundido { from { opacity: 0; } }
  :global(.reducir-movimiento) .fondo { animation: none; }
  @media (max-height: 700px) {
    .fondo { padding: 0.5rem; }
    .tarjeta { max-height: calc(100dvh - 1rem); gap: 0.45rem; padding: 0.8rem 1rem 0.2rem; }
    p { font-size: 0.8125rem; line-height: 1.35; }
    li { padding-block: 0.3rem; }
    li + li { margin-top: 0.3rem; }
  }
</style>
