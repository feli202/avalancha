<script lang="ts">
  // Capa 3 (pulido/limpieza.md): desde la primera Fundición el Relicario es un resumen; el inventario se ve (sin tocar: ahí se fusionan). Las
  // engarzadas son cristales de hielo puestos en una banda de hierro al rojo (el fuego las multiplica); abajo, la cuenta de qué
  // las multiplica (Recocido del Horno, Temple y el sector del Motor, cada fila lleva a su pantalla) y lo que llega a la Arena.
  // Fusionar y engarzar las mejores son automáticos (núcleo, relicarioResumen); el tipo de la reliquia nueva se sigue eligiendo.
  import {
    CFG3, tiposReliquia, casilleros, efectoNivel, efectoTipo, elegir, equipadas, escalon, espacios, extraSector, fuegoRelX, relicarioFuego, sectorAbierto, templadoX, tieneFuego,
  } from '../../../core'
  import { caraReliquia } from '../../../render/miniPilas'
  import { txt } from '../../../strings'
  import IconoTipo from '../../../ui/IconoTipo.svelte'
  import { formatoMult } from '../../../ui/formato'
  import { juego } from '../../../ui/juego.svelte'
  import * as sonido from '../../../ui/sonido'

  const COLORES = ['var(--ambar)', 'var(--coral)', 'var(--jade)', 'var(--violeta)']
  const r = txt.cristal.relicario, rr = r.resumen
  const s = $derived(juego.s)
  const rel = $derived(s.relicario)
  const nombre = (t: string) => r.tipos[t]?.[0] ?? t
  const grado = (nivel: number) => r.grado(txt.colores[escalon(nivel).color], escalon(nivel).vuelta)
  const color = (nivel: number) => COLORES[escalon(nivel).color]
  const lava = $derived(tieneFuego(s, 'engarces2'))
  const huecos = $derived(Array.from({ length: espacios(s) }, (_, i) => equipadas(s)[i] ?? null))
  const totales = $derived(tiposReliquia(s).map((t) => [t, efectoTipo(s, t)] as const).filter(([, x]) => x > 0))
  // La cuenta: Recocido (sin el Temple) y Temple por separado, como templadoX los suma.
  const temple = $derived(templadoX({ ...s, fuego: { ...s.fuego, horno: { ...s.fuego.horno, templado: 0 } } }) - 1)
  const recocido = $derived(templadoX(s) - 1 - temple)
  const filas = $derived([
    ...(tieneFuego(s, 'estratos') ? [{ k: 'recocido', txt: rr.recocido(s.fuego.horno.templado), v: `+${formatoMult(recocido)}`, ir: () => { juego.horno = true; juego.pantalla = 'estratos' } }] : []),
    ...(temple > 0 ? [{ k: 'temple', txt: rr.temple(formatoMult(s.fuego.temple)), v: `+${formatoMult(temple)}`, ir: () => (juego.capa = 'motor') }] : []),
    ...(sectorAbierto(s, 'relicario') ? [{ k: 'sector', txt: rr.sector, v: `×${formatoMult(extraSector(s, 'relicario'))}`, ir: () => (juego.capa = 'motor') }] : []),
    ...(relicarioFuego(s) ? [{ k: 'fuego', txt: rr.fuegoX, v: `×${formatoMult(fuegoRelX(s))}`, ir: () => (juego.pantalla = 'red') }] : []),
  ])
  // El inventario por tipo, del nivel más alto al más bajo; la engarzada, marcada.
  const puestas = $derived(new Set(rel.equipadas.slice(0, espacios(s))))
  const inventario = $derived(tiposReliquia(s).map((t) => [t, rel.piezas.filter((p) => p.tipo === t).sort((a, b) => b.nivel - a.nivel)] as const))
  const guardadas = $derived(rel.piezas.length + rel.espera.length)
  function tomar(t: string) {
    juego.s = elegir(juego.s, t)
    sonido.compra('other')
  }
</script>

{#snippet cara(p: { foto: string; nivel: number })}
  <canvas class="cara" use:caraReliquia={{ foto: p.foto, nivel: p.nivel }} aria-hidden="true"></canvas>
{/snippet}

<section class="resumen" aria-label={txt.cristal.pantallas.relicario}>
  <div class="banda" data-guia="c3_relicario" role="list" aria-label={rr.titulo}>
    {#each huecos as p, i (p?.id ?? `v${i}`)}
      <figure class="engarce" class:vacio={!p} style:--c={p ? color(p.nivel + (lava ? CFG3.red_fuego.engarces2.niveles : 0)) : undefined} role="listitem"
        aria-label={p ? r.pieza(nombre(p.tipo), grado(p.nivel)) : r.vacio}>
        <span class="gema-rel">{#if p}{@render cara(p)}<span class="emblema"><IconoTipo tipo={p.tipo} halo={color(p.nivel)} /></span>{/if}</span>
        {#if p}
          <figcaption>
            <b>{nombre(p.tipo)}</b>
            <span class="grado" style:color={color(p.nivel)}>{grado(p.nivel)}</span>
            <small>{r.tipos[p.tipo][1](efectoNivel(p.tipo, p.nivel + (lava ? CFG3.red_fuego.engarces2.niveles : 0)))}</small>
          </figcaption>
        {/if}
      </figure>
    {/each}
  </div>

  <div class="cuenta">
    <div class="multiplica">
      <h2>{rr.multiplica}</h2>
      <ul>
        {#each filas as f (f.k)}
          <li><button onclick={f.ir}><span>{f.txt}</span><b class="num">{f.v}</b></button></li>
        {/each}
        {#if lava}<li class="sin"><span>{rr.lava}</span></li>{/if}
        <li class="total"><span>{rr.enTotal}</span><b class="num">×{formatoMult(templadoX(s) * extraSector(s, 'relicario') * fuegoRelX(s))}</b></li>
      </ul>
    </div>
    <div class="llega">
      <h2>{rr.total}</h2>
      {#if totales.length}
        <ul>{#each totales as [t, x] (t)}<li><span class="sello"><IconoTipo tipo={t} /></span>{r.tipos[t][1](x)}</li>{/each}</ul>
      {:else}<small>{r.nada}</small>{/if}
    </div>
  </div>

  <div class="inventario">
    <h2>{rr.inventario} <small>{rr.inventarioQue(rel.piezas.length, casilleros(s))}</small></h2>
    <ul>
      {#each inventario as [t, ps] (t)}
        <li>
          <span class="sello"><IconoTipo tipo={t} /></span><b>{nombre(t)}</b>
          <span class="piezas">
            {#each ps as p (p.id)}<i class:puesta={puestas.has(p.id)} style:--c={color(p.nivel)} title={r.pieza(nombre(t), grado(p.nivel))}>{escalon(p.nivel).vuelta ? `+${escalon(p.nivel).vuelta}` : ''}</i>{/each}
          </span>
        </li>
      {/each}
    </ul>
  </div>

  {#if rel.pendiente && !relicarioFuego(s)}
    <div class="eleccion" role="group" aria-label={r.elegir}>
      <h2>{r.elegir}</h2>
      <div class="tipos">
        {#each tiposReliquia(s) as t (t)}
          <button class="gema" style:--c={color(0)} onclick={() => tomar(t)}>
            <span class="sello"><IconoTipo tipo={t} /></span><b>{nombre(t)}</b><span>{r.tipos[t][1](efectoNivel(t, 0))}</span>
          </button>
        {/each}
      </div>
    </div>
  {/if}

  <small class="pie">{relicarioFuego(s) ? r.fuego : rr.solas(guardadas)}{#if rel.espera.length}{' '}{rr.esperan(rel.espera.length)}{/if}</small>
</section>

<style>
  .resumen {
    display: grid; align-content: safe center; justify-items: center; gap: 1.1rem; width: min(100%, 52rem); height: 100%; min-height: 0;
    margin-inline: auto; padding-block: 0.5rem; overflow-y: auto; scrollbar-width: thin; animation: entrar 0.3s ease-out;
  }
  @keyframes entrar { from { opacity: 0; } }
  h2 { margin: 0 0 0.5rem; font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--apagado); }
  small { color: var(--apagado); font-size: 0.8125rem; text-align: center; text-wrap: balance; }
  ul { margin: 0; padding: 0; list-style: none; }

  /* La banda: hierro forjado al rojo con las reliquias engastadas (el hielo de la Capa 2 puesto en el fuego de la Capa 3). */
  .banda {
    position: relative; display: flex; justify-content: center; gap: clamp(1rem, 4vw, 3rem); padding: 1.1rem clamp(1.5rem, 5vw, 3.5rem) 0.8rem;
    background:
      var(--tex-brasa-fria),
      radial-gradient(60% 120% at 50% 0%, color-mix(in srgb, var(--br-6, #ff6e28) 22%, transparent), transparent 70%),
      linear-gradient(180deg, var(--ce-1, #2b1a13), #140c09 60%, var(--ce-1, #1d120d));
    clip-path: polygon(1.2rem 0, calc(100% - 1.2rem) 0, 100% 50%, calc(100% - 1.2rem) 100%, 1.2rem 100%, 0 50%);
    box-shadow: inset 0 1px 0 color-mix(in srgb, var(--br-8, #ffbe82) 35%, transparent), inset 0 -2px 0 rgb(0 0 0 / 0.6);
  }
  /* Capa 4: la banda es una barra de vidrio negro; cada reliquia, un cristal engarzado sin metal caliente. */
  :global(:root.cielo) .banda { background: linear-gradient(180deg, rgb(255 255 255 / 0.05), rgb(255 255 255 / 0.01) 45%), #07080a; box-shadow: inset 0 0 0 1px var(--c4-fina); }
  /* El filo de la banda, al rojo. */
  .banda::before {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--br-7, #ff7832) 55%, transparent), color-mix(in srgb, var(--br-8, #ffc88c) 70%, transparent), color-mix(in srgb, var(--br-7, #ff7832) 55%, transparent), transparent) top / 100% 1px no-repeat,
      linear-gradient(90deg, transparent, color-mix(in srgb, var(--br-6, #ff5a1e) 35%, transparent), transparent) bottom / 100% 1px no-repeat;
  }
  .engarce { display: grid; justify-items: center; align-content: start; gap: 0.55rem; flex: 0 1 8.5rem; min-width: 0; margin: 0; text-align: center; }
  .gema-rel {
    position: relative; display: block; width: 5.5rem; aspect-ratio: 1; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
    background: var(--hielo-hondo);
    /* El engaste: un aro de metal caliente alrededor del cristal. */
    box-shadow: 0 0 0 0.3rem var(--ce-2, #5a2a14);
    filter: drop-shadow(0 0 0.6rem color-mix(in srgb, var(--c, transparent) 45%, transparent));
  }
  .gema-rel::after {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(155deg, rgb(255 255 255 / 0.28), transparent 32%), linear-gradient(transparent 65%, color-mix(in srgb, var(--c, #000) 30%, transparent)),
      radial-gradient(closest-side, transparent 86%, color-mix(in srgb, var(--br-7, #ff8c3c) 55%, transparent) 93%, color-mix(in srgb, var(--ce-2, #5a1e0a) 90%, transparent));
  }
  .vacio .gema-rel { background: repeating-linear-gradient(135deg, var(--ce-1, #1b110d) 0 6px, var(--ce-1, #22160f) 6px 12px); filter: none; }
  .cara { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; }
  .emblema { position: absolute; inset: 0; display: grid; place-items: center; }
  .emblema :global(svg) { width: 42%; }
  figcaption { display: grid; gap: 0.1rem; }
  figcaption b { font-size: 0.9375rem; }
  .grado { font-size: 0.8125rem; font-weight: 600; }
  figcaption small { font-size: 0.75rem; color: var(--tenue); }

  /* La cuenta: dos columnas, qué multiplica y qué llega. Cada fila de la izquierda lleva a su pantalla. */
  .cuenta { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; width: 100%; max-width: 44rem; }
  .multiplica li, .multiplica li > button { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; width: 100%; }
  .multiplica li { border-bottom: 1px solid color-mix(in srgb, var(--br-7, #ff8c46) 14%, transparent); }
  .multiplica button {
    min-height: 2rem; padding: 0.3rem 0; border: 0; background: none; font: inherit; font-size: 0.875rem; color: var(--tenue); text-align: left; cursor: var(--mano, pointer);
  }
  .multiplica button:hover, .multiplica button:focus-visible { color: var(--ce-9, #ffd2b0); }
  .multiplica button span::after { content: ' →'; opacity: 0.5; }
  .multiplica b { color: var(--br-8, #ffb38a); }
  .multiplica .sin { min-height: 2rem; align-items: center; font-size: 0.875rem; color: var(--tenue); }
  .multiplica .total { border: 0; padding-top: 0.5rem; font-weight: 600; font-size: 0.9375rem; }
  .multiplica .total b { color: var(--ce-9, #ffd8a8); font-size: 1.0625rem; }
  .llega li { display: flex; align-items: center; gap: 0.55rem; min-height: 2rem; font-size: 0.875rem; color: var(--escarcha); border-bottom: 1px solid var(--hielo-linea); }
  .sello { display: block; width: 1.1rem; height: 1.1rem; flex: none; }

  /* El inventario: una fila por tipo, cada pieza un cuadrado de su color (la engarzada, con marco). Solo se mira. */
  .inventario { width: 100%; max-width: 44rem; }
  .inventario h2 small { margin-left: 0.4rem; font-size: 0.75rem; font-weight: 400; letter-spacing: 0; text-transform: none; }
  .inventario li { display: grid; grid-template-columns: 1.1rem 6.5rem 1fr; align-items: center; gap: 0.55rem; min-height: 1.9rem; font-size: 0.875rem; border-bottom: 1px solid var(--hielo-linea); }
  .piezas { display: flex; flex-wrap: wrap; gap: 0.25rem; }
  .piezas i {
    display: grid; place-items: center; min-width: 0.95rem; height: 0.95rem; padding-inline: 0.1rem; font-size: 0.5625rem; font-style: normal; font-weight: 700;
    color: var(--fr-1, #10161c); background: var(--c);
  }
  .piezas i.puesta { outline: 2px solid var(--ce-9, #ffd8a8); outline-offset: 1px; }
  .eleccion { display: grid; justify-items: center; width: 100%; max-width: 44rem; }
  .tipos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.6rem; width: 100%; }
  .tipos button { display: grid; justify-items: center; gap: 0.15rem; padding: 0.6rem 1rem; }
  .tipos .sello { width: 1.5rem; height: 1.5rem; color: var(--c); }
  .tipos span:last-child { color: var(--tenue); font-size: 0.75rem; }
  .pie { max-width: 36rem; }

  @media (max-width: 760px) {
    .resumen { align-content: start; gap: 1rem; padding-block: 0.6rem; width: 100%; scrollbar-gutter: stable; }
    .banda { gap: 0.6rem; padding: 0.9rem 1.2rem 0.6rem; }
    .banda { width: 100%; box-sizing: border-box; }
    .engarce { gap: 0.35rem; }
    .gema-rel { width: min(4.4rem, 100%); box-shadow: 0 0 0 0.2rem var(--ce-2, #5a2a14); }
    figcaption b { font-size: 0.8125rem; }
    figcaption small { display: none; } /* el efecto de cada una está abajo, en lo que llega */
    .cuenta { grid-template-columns: 1fr; gap: 0.9rem; }
    h2 { margin-bottom: 0.2rem; }
    .resumen { padding-inline: 0.15rem 0.6rem; }
    /* Qué las multiplica, en placas de dos por fila (entra entera sin scroll); el total, abajo a lo ancho. */
    .multiplica ul { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; }
    .multiplica li { border: 0; }
    .multiplica li > button, .multiplica .sin { min-height: 2.75rem; padding: 0.25rem 0.6rem; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--br-7, #ff8c46) 25%, transparent); background: color-mix(in srgb, var(--ce-1, #28140c) 50%, transparent); font-size: 0.75rem; }
    .multiplica button span::after { content: none; }
    .multiplica .total { grid-column: 1 / -1; padding: 0.2rem 0.1rem 0; }
    .llega li { min-height: 2rem; font-size: 0.8125rem; }
    .inventario li { grid-template-columns: 1.1rem 5.5rem 1fr; min-height: 1.7rem; font-size: 0.8125rem; }
    .inventario h2 small { display: block; margin: 0.1rem 0 0; }
    .pie { display: none; }
    .tipos { grid-template-columns: 1fr; gap: 0.35rem; }
    .tipos button { grid-template-columns: 1.25rem auto 1fr; justify-items: start; align-items: center; gap: 0 0.6rem; padding: 0.45rem 1rem; }
    .tipos .sello { width: 1.25rem; height: 1.25rem; }
  }
  @media (max-width: 380px) { figcaption b { font-size: 0.75rem; letter-spacing: -0.03em; } .banda { gap: 0.4rem; padding-inline: 0.8rem; } } /* cuatro engarces: "Mutaciones" se tocaba con la de al lado */
  /* Celulares bajos: las reliquias más chicas y sin el efecto por pieza (está abajo, en lo que llega). */
  @media (max-width: 760px) and (max-height: 720px) {
    .gema-rel { width: min(3.4rem, 100%); }
    figcaption small { display: none; }
  }
</style>
