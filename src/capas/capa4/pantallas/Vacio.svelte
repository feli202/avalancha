<script lang="ts">
  // Capa 4 (beta): el Vacío y la medición de π (docs/capa4/vacio_pi.md y arte.md). Una sola escena con dos caras. Afuera: la geometría de tu
  // arena, los decimales logrados, los Radianes y la puerta. Adentro: negro, la pila diminuta creciendo, π y la salida; nada más.
  import '../../../ui/hielo.css'
  import '../render/vacio.css'
  import {
    autoActivo, cambiarPapel, faltaGigante, hayAntiarena, hayCriticalidad, implosionar, papelLleno, puedeImplosionar, radianesGigantes, tieneElemento,
    CFG4, MEJORAS_ADENTRO, MEJORAS_VACIO, PI_TEXTO, cifrasAlSalir, comprarAdentro, costoAdentroLog10, costoVacio, enVacio, energiaProxima, energiaVisita, estimacionPi, fuentesCanal, geometria, mejorarVacio,
    expansionVacio, hayTiempo, picoDe, puedeAdentro, puedeMejorarVacio, puedeSoltar, radianesAlSalir, soltarTiempo, saldoVacio, tNucleo, type MejoraAdentro, type MejoraVacio,
  } from '../../../core'
  import Decimal from 'break_infinity.js'
  import { txt } from '../../../strings'
  import { quieto } from '../../../ui/ajustes.svelte'
  import { formato, formatoMult } from '../../../ui/formato'
  import { entrarVacioYa, geoPila, juego, salirVacioYa } from '../../../ui/juego.svelte'
  import * as sonido from '../../../ui/sonido'
  import { crearEstrella, pilaPara, type Foto } from '../render/estrella'
  import { escena } from '../render/gl'
  import { PilaViva } from '../render/pilaViva'
  import { tokens } from '../render/tokens'
  import Cabecera, { esBajo } from './Cabecera.svelte'

  const v = txt.vacio, t = v.pi, V = CFG4.vacio, G = CFG4.geometrias
  const s = $derived(juego.s)
  const va = $derived(s.estrella.vacio)
  const dentro = $derived(enVacio(s))
  const T = $derived(tNucleo(s))
  const geo = $derived(geometria(s))
  /** De log10 a texto. */
  const e10 = (x: number) => formato(x < 15 ? 10 ** x : Decimal.pow(10, x))
  /** Un número del config, sin ceros de más. */
  const n2 = (x: number) => x.toLocaleString(txt.locale, { maximumFractionDigits: 2 })
  const conDecimal = (x: string) => x.replace('.', txt.decimal)

  // ---------- π ----------
  const mide = $derived(dentro ? estimacionPi(s) : { texto: va.cifras ? PI_TEXTO.slice(0, va.cifras + 2) : '3', bien: va.cifras })
  const medida = $derived(conDecimal(mide.texto)), PI = conDecimal(PI_TEXTO)
  const nuevo = $derived(cifrasAlSalir(s) > va.cifras)
  const gana = $derived(radianesAlSalir(s))

  // ---------- compras ----------
  const D = V.adentro
  const efectoAdentro: Record<MejoraAdentro, (n: number) => string> = {
    granos: (n) => txt.mult(n2(D.granos.x ** n)), seguido: (n) => txt.mult(n2(1 + D.seguido.suma * n)), lugar: (n) => `^${n2(1 + D.lugar.suma * n)}`,
  }
  const efectoVacio: Record<MejoraVacio, (n: number) => string> = {
    fuerza: (n) => `^${n2(1 + V.mejoras.fuerza.suma * n)}`, redondeo: (n) => `+${n2(V.mejoras.redondeo.suma * n)}`,
  }
  function comprar(k: MejoraAdentro | MejoraVacio) {
    const n = dentro ? comprarAdentro(juego.s, k as MejoraAdentro) : mejorarVacio(juego.s, k as MejoraVacio)
    if (n === juego.s) return
    juego.s = n
    sonido.compra('other')
  }
  function soltar() {
    if (!puedeSoltar(juego.s)) return
    juego.s = soltarTiempo(juego.s)
    sonido.hito('color')
  }
  /** Antiarena: acá adentro la implosión trae una gigante que cuenta doble. */
  function implosion() {
    if (!puedeImplosionar(juego.s)) return
    juego.s = implosionar(juego.s)
    sonido.hito('color')
  }
  const viene = $derived(tieneElemento(s, 'Cr') && faltaGigante(s) <= CFG4.criticalidad.aviso_s)
  const papelFin = $derived(papelLleno(s) && !autoActivo(s, 'papel'))
  function cruzar() {
    if (dentro) { if (nuevo) sonido.hito('color'); salirVacioYa() } else entrarVacioYa()
  }

  // ---------- la escena ----------
  let W = $state(0), H = $state(0), altoPi = $state(0), altoPanel = $state(0), panel = $state<HTMLElement>()
  const vertical = $derived(W < H && W <= 1100)
  const bajo = $derived(esBajo(W, H))
  let lista = $state<HTMLElement>(), altoLista = $state(0) // los botones de adentro
  const piY = $derived.by(() => { void altoPanel; void altoLista; return dentro && bajo ? (lista?.offsetTop ?? H) - altoPi - 12 : dentro ? H * (vertical ? 0.47 : 0.55) : vertical ? (panel?.offsetTop ?? H) - altoPi - 10 : H - altoPi - 28 })
  const zona = $derived.by(() => { // el rectángulo libre arriba de π
    if (bajo && !dentro) return { x: W - 66, y: piY + altoPi - 44, R: 36 } // no queda: al lado de las geometrías
    const x0 = dentro ? 0 : vertical ? 0 : 112, x1 = dentro || vertical ? W : W - 440, y0 = dentro ? (vertical ? 184 : 24) : vertical ? 184 : 176 // en vertical, con el renglón "ahora … K" de la cabecera
    return { x: (x0 + x1) / 2, y: (y0 + piY) / 2, R: Math.max(24, Math.min((piY - y0) / 2 - (vertical ? (dentro ? 38 : 22) : dentro ? 38 : 44), (x1 - x0) * 0.32)) }
  })
  let quieta = $state.raw<Foto>()
  $effect(() => { if (zona.R && !dentro) pilaPara(zona.R * devicePixelRatio, geoPila()).then((f) => (quieta = f)) })
  const lugar = $derived(Math.min(64, Math.round((16 + 2 * va.niveles.lugar) * expansionVacio(s)))), lluvia = $derived(8 * (1 + va.niveles.granos) * (1 + va.niveles.seguido / 2))
  let largo = $state(1) // hasta dónde llegó la arena, en radios del transportador
  const pintar = escena((gl) => {
    const estrella = crearEstrella(gl)
    let viva: PilaViva | null = null, foto: Foto | undefined, granos = 0, vista = 0, antes = 0, echado = 0, chorro = 0, pico = Infinity // leer `va` acá rearmaría la escena en cada tick
    return (w, h, dpr, seg) => {
      const dt = Math.min(0.25, Math.max(0, seg - antes))
      antes = seg
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      if (!dentro) { viva = null; largo = 1 }
      else {
        // Al entrar arranca vacía; si se volvió a armar la pantalla con la visita empezada, con lo que ya había caído (o llena).
        if (!viva) { viva = new PilaViva(geoPila(), lugar); vista = lugar; foto = viva.echar(1 + Math.min(4 * lugar * lugar, Math.floor(lluvia * va.reloj))); granos = 0 }
        if (viva.R !== lugar) viva.agrandar(lugar)
        if (va.pico > pico) chorro = 1.5 // el tiempo soltado cae de golpe, en segundos
        pico = va.pico
        chorro = Math.max(0, chorro - dt)
        granos += lluvia * (chorro ? 12 : 1) * (dt || 0.25) // quieta (Reducir movimiento), el reloj de la escena no corre
        if (granos >= 1 && performance.now() - echado > 60) { echado = performance.now(); foto = viva.echar(Math.floor(granos)); granos %= 1 }
        vista += (lugar - vista) * Math.min(1, dt ? dt * 4 : 1)
        foto!.radio = vista
        largo = Math.min(1, (viva.radio + 0.5) / vista)
      }
      estrella({ foto: dentro ? foto : quieta, T, x: zona.x, y: zona.y, R: zona.R, corona: 0, esfera: 0 }, w, h, dpr, seg) // sin corona: acá la luz no llega a ningún lado
    }
  }, quieto)
  const rad = (i: number, r: number) => [Math.cos(i) * r, -Math.sin(i) * r]
</script>

{#snippet mejora(k: MejoraAdentro | MejoraVacio, nombre: string, que: string, nivel: string, costo: string, si: boolean, hecha = false)}
  <li><button class="gema vacio" aria-disabled={!si} title={que} onclick={() => comprar(k)}>
    <span class="nombre">{nombre}</span>{#if !hecha}<b>{costo}</b>{/if}<small>{nivel}{hecha ? ` · ${t.tope}` : ''}</small>
  </button></li>
{/snippet}

<main class="capa4" class:dentro style={tokens(T)} aria-label={v.pantallas.vacio} bind:clientWidth={W} bind:clientHeight={H}>
  <canvas {@attach pintar}></canvas>
  {#if W}
    {@const r = zona.R * 1.09}{@const grande = zona.R > 64}
    <svg class="lamina" aria-hidden="true"><g transform="translate({zona.x} {zona.y})">
      <!-- El transportador está en radianes: la vuelta entera son 2π. -->
      <circle {r} fill="none" stroke="var(--c4-linea)" />
      {#each { length: 63 } as _, i}{@const [a, b] = rad(i / 10, r + 4)}{@const [c, d] = rad(i / 10, r + (i % 10 ? 8 : 13))}
        {#if grande || i % 5 === 0}<line x1={a} y1={b} x2={c} y2={d} stroke={i % 10 ? 'var(--c4-linea)' : 'var(--c4-media)'} />{/if}
        {#if grande && i % 10 === 0}{@const [e, f] = rad(i / 10, r + 24)}<text class="esc" x={e} y={f + 4} text-anchor="middle">{i / 10}</text>{/if}
      {/each}
      <path d="M0 0H{zona.R * largo}" stroke="#000" stroke-width="4" /><path d="M0 0H{zona.R * largo}M0-4v8M{zona.R * largo}-4v8" stroke="#fff" stroke-width="1.25" />
    </g></svg>
  {/if}

  <!-- Lo medido, alineado con π: los decimales que coinciden, encendidos, y cada geometría colgando del que la abre. -->
  <div class="pi" style:top="{piY}px" bind:clientHeight={altoPi} data-guia={dentro ? 'c4_pi' : 'c4_geometrias'}>
    <p class="que">{t.mide(dentro ? cifrasAlSalir(s) : va.cifras)}</p>
    <p class="cifra medida" aria-label={medida}>{#each medida as c, i}<span class:bien={i < mide.bien + 2} class:coma={i === 1}>{c}</span>{/each}</p>
    <p class="cifra real" aria-label="π">{#each PI as c, i}<span class:bien={i < mide.bien + 2} class:coma={i === 1}>{c}</span>{/each}</p>
    <div class="geos">
      {#each t.geometrias.slice(1) as n, j (n)}<span class="geo" class:lograda={geo > j} style="--j:{j}">{n} <b>{txt.mult(n2(G.multiplicador[j + 1]))}</b></span>{/each}
    </div>
  </div>

  {#if dentro}
    <dl class="energia">
      <div class="principal"><dt>{t.energia}</dt><dd>{e10(saldoVacio(va))}</dd></div>
      <div><dt>{t.visita}</dt><dd>{e10(energiaVisita(s))}</dd></div>
      {#if hayCriticalidad(s)}
        <div><dt>{viene ? txt.vacio.criticalidad.gigante(txt.reloj(faltaGigante(s))) : t.gigantes}</dt><dd>{txt.mult(formatoMult(radianesGigantes(s)))}</dd></div>
        {#if papelFin}<button class="gema vacio papel" onclick={() => (juego.s = cambiarPapel(juego.s))}>{txt.vacio.criticalidad.nuevo}</button>{/if}
      {/if}
    </dl>
    <div class="salida">
      <button class="gema vacio" onclick={cruzar}>{t.salir}</button>
      <p class:luz={gana > 0}>{gana > 0 ? t.ganas(formatoMult(gana)) : t.sinRecord(e10(va.record))}</p>
      <p class:luz={nuevo}>{nuevo ? t.ya : t.proximo(e10(energiaProxima(s)))}</p>
    </div>
    <ul bind:this={lista} bind:clientHeight={altoLista}>
      {#each MEJORAS_ADENTRO as k (k)}{@const n = va.niveles[k]}
        {@render mejora(k, t.adentro[k][0], t.adentro[k][1], n < D.max ? txt.vacio.nebulosa.efecto(efectoAdentro[k](n), efectoAdentro[k](n + 1)) : efectoAdentro[k](n), e10(costoAdentroLog10(k, n)), puedeAdentro(s, k), n >= D.max)}
      {/each}
      {#if hayTiempo(s)}{@const g = s.estrella.espacio.guardado}
        <li data-guia="c4_suelta"><button class="gema vacio" aria-disabled={!puedeSoltar(s)} title={t.soltarQue} onclick={soltar}>
          <span class="nombre">{va.pico ? t.soltado : t.soltar(txt.reloj(g))}</span><small>{t.pico(formatoMult(10 ** (va.pico || picoDe(g))))}</small>
        </button></li>
      {/if}
      {#if hayAntiarena(s)}{@const an = s.estrella.antiarena}{@const ta = txt.vacio.antiarena}
        <li><button class="gema vacio" aria-disabled={!puedeImplosionar(s)} title={ta.adentroQue} onclick={implosion}>
          <span class="nombre">{ta.implosionar}</span><b>{an.centro ? txt.reloj(an.centro) : `${an.antigranos}/${CFG4.antiarena.implosion}`}</b><small>{ta.adentro}</small>
        </button></li>
      {/if}
    </ul>
    {#key s.estrella.antiarena.centro > 0}{#if s.estrella.antiarena.centro > CFG4.antiarena.centro_s - 1}<div class="onda" style="left:{zona.x}px;top:{zona.y}px;--r:{zona.R}px"></div>{/if}{/key}
  {:else}
    <Cabecera datos={[[t.radianes, formato(va.rad), 'radianes'], [t.decimales, String(va.cifras), 'decimales']]} />
    <section class="placa vacio panel" bind:this={panel} bind:clientHeight={altoPanel} aria-label={t.panel}>
      <table>
        <thead><tr><th class="tu">{t.tuya} <b>{t.geometrias[geo]}</b></th><th>{t.nucleo}</th><th>{t.fusion}</th></tr></thead>
        <tbody>
          {#each [['geometria', t.porGeometria], ['radianes', t.porRadianes]] as const as [k, n] (k)}
            <tr><th scope="row">{n}</th>{#each ['T', 'fus'] as const as c}<td>{txt.mult(formatoMult(10 ** fuentesCanal(s, c)[k]))}</td>{/each}</tr>
          {/each}
        </tbody>
      </table>
      <ul>
        {#each MEJORAS_VACIO as k (k)}{@const n = va.mejoras[k]}
          {@render mejora(k, t.mejoras[k][0], t.mejoras[k][1], txt.vacio.nebulosa.efecto(efectoVacio[k](n), efectoVacio[k](n + 1)), t.radianesN(formato(costoVacio(k, n), true)), puedeMejorarVacio(s, k))}
        {/each}
      </ul>
      <div class="puerta">
        <p class="explica">{t.que}</p>
        <button class="gema vacio" data-guia="c4_vacio" onclick={cruzar}><span class="nombre">{t.entrar}</span></button>
        {#if va.halo > 0}<p class="luz">{t.halo(formatoMult(CFG4.estelar.nodos.abismo.x!), txt.reloj(va.halo))}</p>{/if}
        {#if viene}<p class="luz">{txt.vacio.criticalidad.gigante(txt.reloj(faltaGigante(s)))}</p>{/if}
        <p>{t.proximo(e10(energiaProxima(s)))}{#if va.record > 0}{' '}{t.record(e10(va.record))}{/if}</p>
      </div>
    </section>
  {/if}
</main>

<style>
  main { position: fixed; inset: 0; z-index: 4; overflow: hidden; background: var(--c4-fondo), #000; color: var(--c4-tinta); font-size: 1rem; line-height: 1.3; font-variant-numeric: tabular-nums; animation: entrar 0.3s ease-out; }
  main.dentro { background: #000; }
  main :global(:focus-visible) { outline: 2px solid var(--c4-estrella); outline-offset: 2px; }
  @keyframes entrar { from { opacity: 0; } }
  canvas, .lamina { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  p, dl, dd, ul { margin: 0; padding: 0; }
  ul { list-style: none; }
  text { fill: var(--c4-media); font-size: 13px; }

  .pi { position: absolute; left: 7rem; right: 27rem; overflow: hidden; pointer-events: none; --a: 3rem; }
  .dentro .pi { left: 2rem; right: 0; --a: 3.35rem; }
  .que { font-size: 0.9375rem; color: var(--c4-media); }
  .cifra { white-space: nowrap; font-size: calc(var(--a) * 1.62); font-weight: 600; line-height: 1; }
  .cifra span { display: inline-block; width: var(--a); text-align: center; }
  .cifra .coma { width: calc(var(--a) * 0.5); }
  .medida { color: var(--c4-media); min-height: 1em; }
  .real { margin-top: -0.1em; color: rgb(255 255 255 / 0.13); }
  .cifra .bien { color: var(--c4-estrella); }
  .geos { position: relative; height: 6.2rem; margin-top: 0.15rem; }
  .geo { position: absolute; left: calc(var(--a) * (var(--j) + 2)); top: 0; height: calc(1.1rem + (3 - var(--j)) * 1.45rem); padding-left: 0.5rem; border-left: 1px solid var(--c4-linea); color: var(--c4-media); display: flex; gap: 0.4rem; align-items: flex-end; line-height: 1; white-space: nowrap; }
  .geo b { font-weight: 600; }
  .geo.lograda { border-color: var(--c4-estrella); color: var(--c4-tinta); }
  .geo.lograda b { color: var(--c4-estrella); }

  li .gema { width: 100%; box-sizing: border-box; display: grid; grid-template-columns: 1fr auto; gap: 0.1rem 1rem; text-align: left; align-items: baseline; }
  .nombre { font-weight: 600; white-space: nowrap; }
  li b { font-weight: 600; font-size: 1.0625rem; }
  li small { grid-column: 1 / -1; font-size: 0.875rem; color: var(--c4-media); }
  li .gema:not([aria-disabled='true']) b, .luz { color: var(--c4-estrella); }

  /* ---- adentro ---- */
  .energia { position: absolute; left: 2rem; top: 2rem; display: grid; gap: 0.75rem; }
  dt { font-size: 0.875rem; color: var(--c4-media); }
  dd { font-size: 1.5rem; font-weight: 600; line-height: 1; letter-spacing: -0.02em; }
  .energia .principal dd { font-size: clamp(2.5rem, 4vw, 3.75rem); letter-spacing: -0.03em; color: var(--c4-estrella); }
  .salida { position: absolute; right: 2rem; top: 6rem; display: grid; justify-items: end; gap: 0.35rem; max-width: 22rem; text-align: right; font-size: 0.9375rem; color: var(--c4-media); }
  .salida .gema { margin-bottom: 0.35rem; }
  .salida .luz { color: var(--c4-estrella); }
  .dentro ul { position: absolute; right: 2rem; bottom: 1.5rem; display: flex; gap: 0.75rem; }
  .dentro li { width: 14.5rem; }
  .dentro:has(li:nth-child(5)) .pi { translate: 0 -1.6rem; } /* con cinco botones, la fila llega hasta debajo de π */
  .papel { justify-self: start; padding-block: 0.4rem; font-size: 0.9375rem; }
  .onda {
    position: absolute; width: calc(3.6 * var(--r)); height: calc(3.6 * var(--r)); translate: -50% -50%; border-radius: 50%; pointer-events: none; opacity: 0;
    background: radial-gradient(closest-side, transparent 58%, rgb(0 0 0 / 0.95) 70%, #000 90%, var(--c4-estrella) 97%, transparent); animation: cerrar 1s cubic-bezier(0.5, 0, 0.8, 0.5);
  }
  @keyframes cerrar { from { transform: scale(1.1); opacity: 0; } 25% { opacity: 1; } to { transform: scale(0.04); opacity: 1; } }

  /* ---- afuera ---- */
  .panel { --f: 1.1rem; position: absolute; right: 2rem; top: 7rem; width: 23.5rem; box-sizing: border-box; display: grid; gap: 1rem; padding: 1.1rem 1.35rem 1.35rem; font-size: 0.9375rem; color: var(--c4-media); }
  thead .tu { font-size: 1.0625rem; } .tu b { font-weight: 600; color: var(--c4-tinta); }
  table { width: 100%; border-collapse: collapse; }
  th { font-weight: 400; text-align: left; padding: 0.15rem 0; }
  thead th { font-size: 0.875rem; } th:not(:first-child), td { padding-left: 1rem; text-align: right; }
  td { font-weight: 600; color: var(--c4-tinta); }
  .panel ul { display: grid; gap: 0.5rem; }
  .puerta { display: grid; gap: 0.6rem; padding-top: 1rem; border-top: 1px solid var(--c4-fina); }
  .puerta .gema { font-size: 1.0625rem; }

  @media (orientation: portrait) and (max-width: 1100px) {
    .pi { left: 1rem; right: 0; --a: 1.7rem; }
    .dentro .pi { left: 1rem; --a: 2.05rem; }
    .que { font-size: 0.875rem; }
    .geos { height: 5.6rem; }
    .geo { height: calc(1.1rem + (3 - var(--j)) * 1.35rem); font-size: 0.875rem; }
    .energia { left: 1rem; top: 0.9rem; gap: 0.35rem; }
    .energia .principal dd { font-size: 2rem; }
    dd { font-size: 1.125rem; }
    .salida { right: 1rem; top: 3.75rem; max-width: 13rem; font-size: 0.8125rem; }
    .dentro:has(li:nth-child(5)) .pi { translate: none; }
    .dentro ul { left: 1rem; right: 1rem; bottom: 1rem; display: grid; gap: 0.4rem; }
    .dentro li { width: auto; }
    .dentro ul:has(li:nth-child(4)) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .dentro ul:has(li:nth-child(4)) .gema { --b: 0.5rem; padding: 0.5rem 0.7rem; gap: 0.1rem 0.4rem; font-size: 0.9375rem; }
    .panel { --f: 0.8rem; left: 0.5rem; right: 0.5rem; top: auto; bottom: calc(var(--nav) + 0.5rem); width: auto; gap: 0.5rem; padding: 0.6rem 1rem 0.75rem; font-size: 0.875rem; }
    thead .tu { font-size: 0.9375rem; }
    .explica { display: none; } /* lo dice la guía */
    .panel ul { grid-template-columns: 1fr 1fr; }
    .panel li .gema { --b: 0.45rem; padding: 0.5rem 0.6rem; gap: 0.1rem 0.25rem; }
    .panel li b { font-size: 0.875rem; white-space: nowrap; letter-spacing: -0.02em; }
    .puerta { gap: 0.4rem; padding-top: 0.5rem; }
    .puerta .gema { padding-block: 0.55rem; }
  }
  /* Vertical y bajo (360×640, o un celular con la barra del navegador): */
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    .pi { --a: 1.5rem; }
    .dentro .pi { --a: 1.85rem; }
    .dentro .geos { display: none; } /* se ven afuera: adentro el lugar es de la pila */
    .geos { height: 4.8rem; }
    .geo { height: calc(1rem + (3 - var(--j)) * 1.2rem); }
    .dentro ul { bottom: 0.75rem; }
    .dentro ul:has(li:nth-child(4)) .gema { padding: 0.35rem 0.55rem; font-size: 0.875rem; }
    .dentro li b { font-size: 0.9375rem; }
    .dentro li small { font-size: 0.8125rem; }
    .panel { padding-block: 0.5rem 0.6rem; }
    .tu { white-space: nowrap; }
    thead .tu { font-size: 0.875rem; }
    th:not(:first-child), td { padding-left: 0.5rem; }
    .panel li .gema { padding-inline: 0.55rem; column-gap: 0.25rem; font-size: 0.8125rem; }
    .panel li b { font-size: 0.8125rem; letter-spacing: -0.02em; }
  }
</style>
