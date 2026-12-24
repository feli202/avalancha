<script lang="ts">
  // Capa 3, fase 3: la Fundición. Pública: en la pantalla de la Capa 3, y la primera vez pregunta con la tabla de qué pasa.
  // Beta (`arena`): una fila más de la columna de la Arena, debajo del Infinito; bloqueada con su requisito hasta 1e308 Cristales,
  // siempre pide confirmación, y la primera Fundición de la partida muestra el resumen de la Capa 2 (juego.resumenFundicion).
  import { brasasAlFundir, puedeFundir } from '../../../core'
  import { txt } from '../../../strings'
  import { ajustes, quieto } from '../../../ui/ajustes.svelte'
  import { entregar } from '../../../ui/foto.svelte'
  import { formato } from '../../../ui/formato'
  import { caminoCapa3, fundirYa, juego } from '../../../ui/juego.svelte'

  let { arena = false }: { arena?: boolean } = $props()
  const f = txt.fuego
  const s = $derived(juego.ver)
  const puede = $derived(puedeFundir(s))
  const primera = $derived(s.fuego.fundiciones === 0 && !s.estrella.encendida)
  let preguntar = $state(false)
  const fundir = () => (!arena && !primera ? fundirYa() : (preguntar = true))
  const confirmar = () => { preguntar = false; fundirYa() }
  const enfocar = (el: HTMLElement) => el.focus()
  // Al body: la placa de la pantalla tiene clip-path, que recorta también a los hijos fijos (como Beta.svelte); la Arena queda inert.
  const alCuerpo = (el: HTMLElement) => { document.body.append(el); return { destroy: () => el.remove() } }

  const resumen = $derived(juego.resumenFundicion)
  const url = $derived(resumen?.imagen ? URL.createObjectURL(resumen.imagen) : '')
  $effect(() => { const u = url; return () => u && URL.revokeObjectURL(u) })
  const cerrarResumen = () => (juego.resumenFundicion = null)
  const descargar = () => resumen?.imagen && entregar(new File([resumen.imagen], txt.resumen.archivo, { type: 'image/png' }))
</script>

<svelte:window onkeydown={(e) => { if (e.key !== 'Escape') return; preguntar = false; if (resumen) cerrarResumen() }} />

{#if arena}
  <button class="fundir" data-guia="c3_fundicion" class:lista={puede} class:quieto={quieto()} class:calma={ajustes.calma} style:--p={caminoCapa3(s)}
    disabled={!puede || !!juego.cinematica} onclick={fundir}>
    <span class="nombre">
      <svg viewBox="-12 -12 24 24" aria-hidden="true">
        <path d="M-8.5 3.5-6.5-4-1-8.5 5.5-6.5 9-0.5 7 6.5 0.5 9.5-6 8Z" class="carbon" />
        <path d="M-4.5-3.5-0.5-0.5 4-2.5M-0.5-0.5-1 4.5 3.5 6.5M-1 4.5-5.5 3.5" class="vetas" />
      </svg>
      {f.fundir}
    </span>
    <span class="meta num">
      {#if puede}<b>{f.daria(formato(brasasAlFundir(s)))}</b>{#if !primera}{' · '}{f.hechas(s.fuego.fundiciones)}{/if}
      {:else}{f.requisitoCorto}{' · '}<b>{txt.progreso(caminoCapa3(s))}</b>{/if}
    </span>
  </button>
{:else}
  <div class="fundicion">
    <p>{f.que}</p>
    <button class="gema fuego" disabled={!puede || !!juego.cinematica} onclick={fundir}>
      {f.fundir}<span class="num">{f.daria(formato(brasasAlFundir(s)))}</span>
    </button>
    <p class="chico num">{puede ? f.hechas(s.fuego.fundiciones) : f.requisito}</p>
  </div>
{/if}

{#if preguntar}
  <div class="fondo" use:alCuerpo role="presentation" onclick={(e) => e.target === e.currentTarget && (preguntar = false)}>
    <div class="placa fuego tarjeta" role="dialog" aria-modal="true" aria-labelledby="fundir-titulo">
      <h2 id="fundir-titulo">{primera ? f.confirmaTitulo : f.confirmaOtra}</h2>
      {#if primera}<dl>{#each f.tabla as [rot, que]}<div><dt>{rot}</dt><dd>{que}</dd></div>{/each}</dl>
      {:else}<p class="num">{f.confirmaDa(formato(brasasAlFundir(s)))}</p>{/if}
      <div class="acciones">
        <button class="gema fuego" use:enfocar onclick={confirmar}>{f.confirmar}</button>
        <button class="secundario" onclick={() => (preguntar = false)}>{f.cancelar}</button>
      </div>
    </div>
  </div>
{/if}

{#if arena && resumen}
  <!-- Beta: el resumen de la Capa 2, solo después de la primera Fundición de la partida. -->
  <div class="fondo" use:alCuerpo role="presentation" onclick={(e) => e.target === e.currentTarget && cerrarResumen()}>
    <div class="placa fuego tarjeta resumen-pop" role="dialog" aria-modal="true" aria-labelledby="resumen-titulo">
      <h2 id="resumen-titulo">{txt.resumen.subtitulo}</h2>
      <div class="resumen">
        {#if url}<img src={url} alt={txt.resumen.alt} />{/if}
        <dl class="num">{#each resumen.filas as [rot, val]}<div><dt>{rot}</dt><dd>{val}</dd></div>{/each}</dl>
      </div>
      <div class="acciones">
        <button class="gema fuego" disabled={!url} onclick={descargar}>{txt.resumen.descargar}</button>
        <button class="secundario" use:enfocar onclick={cerrarResumen}>{txt.cristal.seguir}</button>
      </div>
    </div>
  </div>
{/if}

<style>
  .fundicion { display: grid; gap: 0.5rem; justify-items: center; }
  p { margin: 0; color: var(--tenue); font-size: 0.9375rem; text-wrap: balance; }
  .chico { font-size: 0.8125rem; }
  .fundicion .gema { display: inline-flex; gap: 0.6rem; align-items: baseline; min-height: 2.75rem; padding: 0 1.25rem; font-weight: 600; }
  .fundicion .gema span { font-weight: 400; font-size: 0.875rem; opacity: 0.85; }

  /* Beta, en la Arena: la misma fila sin caja que Comprimir e Infinito, pero de brasa. La raya de arriba es una veta de lava
     que se llena con log10(Cristales totales) / 308 (como el carámbano); lista, el carbón del ícono se enciende y el nombre late. */
  .fundir {
    position: relative; display: grid; gap: 0.125rem; width: 100%; margin-top: 1rem; padding: 0.75rem 0;
    border: 0; background: none; color: var(--tinta); font: inherit; text-align: left; cursor: pointer;
  }
  .fundir::before, .fundir::after { content: ''; position: absolute; top: 0; left: 0; height: 1px; pointer-events: none; }
  .fundir::before { right: 0; background: color-mix(in srgb, var(--br-7, #ff8a3d) 18%, transparent); }
  .fundir::after { width: calc(var(--p) * 100%); background: linear-gradient(90deg, color-mix(in srgb, var(--br-6, #ff5a1f) 50%, transparent), var(--br-8, #ffb067)); box-shadow: 0 0 6px color-mix(in srgb, var(--br-6, #ff6a2a) 70%, transparent); transition: width 0.6s ease-out; }
  .fundir:disabled { cursor: default; }
  .fundir .nombre { display: flex; align-items: center; gap: 0.45rem; font-size: 1.25rem; font-weight: 600; color: var(--apagado); transition: color 0.6s; }
  .fundir svg { width: 1.125rem; height: 1.125rem; flex: none; overflow: visible; }
  .carbon { fill: #1a1214; stroke: var(--ce-2, #4a2a1e); stroke-width: 1; stroke-linejoin: round; transition: fill 0.6s; }
  .vetas { fill: none; stroke: var(--br-7, #ff7a2e); stroke-width: 1.2; stroke-linecap: round; stroke-linejoin: round; opacity: 0.35; }
  .fundir .meta { font-size: 0.875rem; color: var(--tenue); }
  .fundir .meta b { font-weight: 600; color: var(--tinta); }
  .fundir.lista .nombre { color: var(--br-7, #ff8a3d); text-shadow: 0 0 0.75rem color-mix(in srgb, var(--br-6, #ff6a2a) 55%, transparent), 0 0 0.25rem var(--fondo); animation: latido 2.4s ease-in-out infinite; }
  .fundir.lista .carbon { fill: var(--br-7, #ff7a2e); stroke: var(--ce-1, #2a110a); filter: drop-shadow(0 0 4px color-mix(in srgb, var(--br-6, #ff6a2a) 80%, transparent)); }
  .fundir.lista .vetas { stroke: var(--ce-1, #3a1408); opacity: 0.75; }
  .fundir.lista .meta b { color: var(--br-8, #ffb27a); }
  .fundir.lista:is(:hover, :focus-visible) .nombre { color: var(--br-8, #ffb067); }
  /* Reducir destellos y Reducir movimiento: el brillo queda fijo, nada late. */
  .fundir.lista:is(.calma, .quieto) .nombre { animation: none; }
  @keyframes latido { 50% { opacity: 0.7; } }
  /* Celular: va al pie de la hoja de la tienda, también con la hoja baja (App.svelte le deja 3,5rem): más compacta. */
  @media (orientation: portrait) and (max-width: 1100px) {
    .fundir { flex: none; margin-top: 0; padding: 0.45rem 0 0.35rem; }
    .fundir .nombre { font-size: 1rem; }
    .fundir .meta { font-size: 0.75rem; }
  }

  .fondo { position: fixed; inset: 0; z-index: 8; display: grid; place-items: center; padding: 1rem; background: rgb(3 5 10 / 0.72); animation: entrar 0.25s ease-out; }
  .tarjeta {
    --f: 1.25rem; --luz: radial-gradient(90% 60% at 50% 115%, color-mix(in srgb, var(--br-6, #ff6e28) 16%, transparent), transparent 70%);
    display: grid; gap: 0.9rem; width: min(100%, 28rem); max-height: 100%; overflow-y: auto; padding: 1.5rem; color: var(--tinta); text-align: left;
  }
  h2 { margin: 0; font-size: 1.375rem; font-weight: 600; }
  dl { display: grid; gap: 0.6rem; margin: 0; }
  dt { font-weight: 600; color: var(--br-8, #ffb27a); }
  dd { margin: 0.1rem 0 0; color: var(--tenue); font-size: 0.9375rem; }
  .acciones { display: flex; gap: 0.75rem; flex-wrap: wrap; }
  .acciones .gema { min-height: 2.75rem; padding: 0 1.25rem; font-weight: 600; }
  .secundario { min-height: 2.75rem; padding: 0 1rem; border: 1px solid var(--borde); background: none; color: var(--tenue); font: inherit; cursor: var(--mano, pointer); }
  /* El resumen de la Capa 2 (el mismo de la pantalla pública de la Capa 3): la foto a la izquierda, las filas a la derecha. */
  .resumen-pop { width: min(100%, 30rem); }
  .resumen { display: flex; gap: 1rem; align-items: center; }
  .resumen img { width: min(9rem, 30vw); aspect-ratio: 1080 / 1350; object-fit: cover; flex: none; border: 1px solid var(--borde); }
  .resumen dl { gap: 0.25rem; flex: 1; }
  .resumen dl div { display: flex; justify-content: space-between; gap: 0.75rem; }
  .resumen dt { font-weight: 400; color: var(--tenue); }
  .resumen dt, .resumen dd { margin: 0; font-size: 0.875rem; line-height: 1.3; }
  .resumen dd { color: var(--tinta); font-weight: 600; text-align: right; }
  /* Celular: la foto arriba y las filas a todo el ancho (al lado, rótulos y valores se partían en dos renglones). */
  @media (max-width: 32rem) {
    .resumen { flex-direction: column; align-items: stretch; }
    .resumen img { align-self: center; width: min(8.5rem, 34vw, 18vh); }
  }
  @keyframes entrar { from { opacity: 0; } }
</style>
