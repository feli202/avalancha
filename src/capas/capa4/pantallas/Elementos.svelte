<script lang="ts">
  // Capa 4 (beta): la tabla periódica (docs/capa4/tabla_periodica.md y arte.md). Los huecos de la tabla real son la composición: arriba, la
  // ficha del elemento elegido y las familias; abajo, el Núcleo. En vertical la tabla se acuesta (grupos en filas) y entra igual.
  // Arrastrar la gira; con la rueda o un pellizco se acerca, y de cerca arrastrar la mueve.
  import '../../../ui/hielo.css'
  import '../render/vacio.css'
  import {
    ELEMENTOS, costoElemento, efectoElemento, elementoListo, faltaFusion, fusionando, proximamente, proximoElemento, puedeComprarElemento, tMinima, tNucleo, tNucleoRecord, velocidadFusion,
  } from '../../../core'
  import { txt } from '../../../strings'
  import { quieto } from '../../../ui/ajustes.svelte'
  import { ayuda, ayudaNumero } from '../../../ui/ayudas.svelte'
  import { formatoMult } from '../../../ui/formato'
  import { comprarElementoYa, geoPila, juego } from '../../../ui/juego.svelte'
  import * as sonido from '../../../ui/sonido'
  import { css, cuerpoNegro, type RGB } from '../render/color'
  import { LINEAS, VISIBLE, dibujarEspectro, xDeOnda } from '../render/espectro'
  import { crearEstrella, pilaPara, type Foto } from '../render/estrella'
  import { escena } from '../render/gl'
  import { lienzo } from '../render/lienzo'
  import { crearLlama } from '../render/llama'
  import { papel, tokens } from '../render/tokens'
  import { FAMILIAS, LLAMA, familia, grupo, periodo, type Familia } from '../tabla'
  import Cabecera from './Cabecera.svelte'
  import Marca from './Marca.svelte'

  const v = txt.vacio, t = v.tabla
  const kelvin = (k: number) => txt.fuego.kelvin(k).replace(' ', '\u00a0') // el número y su unidad, en el mismo renglón
  const entero = (x: number) => Math.floor(x).toLocaleString(txt.locale)
  const s = $derived(juego.ver)
  const T = $derived(tNucleo(s))
  const hay = $derived(s.estrella.elementos)
  const sig = $derived(proximoElemento(s))
  const listo = $derived(elementoListo(s))

  const TODOS = ELEMENTOS.map((sim, i) => ({ sim, z: i + 1, nombre: t.elementos[sim][0], fam: familia(i + 1), g: grupo(i + 1), p: periodo(i + 1) }))
  let sel = $state(proximoElemento(juego.s) || ELEMENTOS.length)
  const e = $derived(TODOS[sel - 1])
  const tiene = $derived(sel <= hay)
  /** Los números que van en el texto de lo que da, del config. */
  const da = $derived.by(() => {
    const f = efectoElemento(sel), n = f.red_todos ?? f.fuego?.length ?? Object.values(f.red ?? {})[0] ?? 0
    return t.elementos[e.sim][1].replace('{x}', txt.mult(formatoMult(f.temple_x ?? 1))).replace('{n}', String(n))
  })
  /** Las líneas que llevan su número: las más fuertes, sin pisarse. */
  let anchoTira = $state(600)
  const fuertes = $derived(LINEAS[e.sim].filter((l) => l[1] >= 0.3).sort((a, b) => b[1] - a[1]).reduce<number[]>((r, [nm]) => (r.every((o) => Math.abs(o - nm) > (48 / anchoTira) * (VISIBLE[1] - VISIBLE[0])) ? [...r, nm] : r), []).slice(0, 5))
  // La placa sin revelar toma la luz de la estrella, en escalones: si siguiera cada cuadro, las 27 se redibujarían todo el tiempo.
  const paso = $derived(Math.round(Math.log(T) * 6))
  const gris = $derived.by(() => { const p = papel(Math.exp(paso / 6)); return (k: number) => p.map((x) => x * k) as RGB })

  let fam = $state<Familia | null>(null)
  const elegirFamilia = (f: Familia) => (fam = fam === f ? null : f)
  const elegir = (z: number) => { sel = z; if (fam && familia(z) !== fam) fam = null }
  /** Recién comprado: su espectro se revela de violeta a rojo. */
  let revelado = $state(0)
  function comprar() {
    if (!puedeComprarElemento(juego.s)) return
    comprarElementoYa()
    sonido.hito('color')
    sel = revelado = juego.s.estrella.elementos
  }

  const llama = escena((gl) => crearLlama(gl, () => LLAMA[e.sim] ?? [0, 0, 0]), quieto)
  let nw = $state(0), nh = $state(0), foto = $state.raw<Foto>()
  const R = $derived(Math.min(nw, nh) * 0.33)
  $effect(() => { if (R) pilaPara(R * devicePixelRatio, geoPila()).then((f) => (foto = f)) })
  const nucleo = escena((gl) => {
    const estrella = crearEstrella(gl)
    return (w, h, dpr, seg) => {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      estrella({ foto, T, x: nw / 2, y: nh / 2, R, corona: 0.8, alcance: 1.48, esfera: 1 }, w, h, dpr, seg)
    }
  }, quieto)

  // ---------- girar y acercar ----------
  const Z_MAX = 4, GIRO = { y: 50, x: 35 }
  const lim = (x: number, m: number) => Math.min(m, Math.max(-m, x))
  let mesa = $state<HTMLElement>()
  let z = $state(1), px = $state(0), py = $state(0), gx = $state(0), gy = $state(0)
  const movida = $derived(z !== 1 || gx !== 0 || gy !== 0)
  const girada = $derived(gx !== 0 || gy !== 0)
  /** De cerca los espectros se redibujan con más píxeles: no se agranda la imagen. */
  const nitidez = $derived(Math.ceil(z))
  function mover(x: number, y: number) {
    const m = mesa!.getBoundingClientRect()
    px = lim(x, (m.width * (z - 1)) / 2); py = lim(y, (m.height * (z - 1)) / 2)
  }
  /** Lleva el zoom a `nz` dejando quieto el punto de la pantalla (cx, cy). */
  function acercar(nz: number, cx?: number, cy?: number) {
    nz = Math.min(Z_MAX, Math.max(1, nz))
    const m = mesa!.getBoundingClientRect(), k = nz / z
    const x = (cx ?? m.x + m.width / 2) - m.x - m.width / 2, y = (cy ?? m.y + m.height / 2) - m.y - m.height / 2
    z = nz
    mover(x - (x - px) * k, y - (y - py) * k)
  }
  const derecho = () => { z = 1; px = py = gx = gy = 0 }
  const girar = (dx: number, dy: number) => { gy = lim(gy + dx, GIRO.y); gx = lim(gx - dy, GIRO.x) }
  function rueda(ev: WheelEvent) { ev.preventDefault(); acercar(z * Math.exp(-ev.deltaY * (ev.ctrlKey ? 0.01 : 0.0015)), ev.clientX, ev.clientY) }

  // Un dedo o el mouse: gira (o mueve, de cerca). Dos dedos: pellizco. Un toque sin moverse sigue eligiendo el elemento.
  const dedos = new Map<number, [number, number]>()
  let arrastro = $state(false)
  const medio = () => { const [a, b] = [...dedos.values()]; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: Math.hypot(a[0] - b[0], a[1] - b[1]) } }
  function bajar(ev: PointerEvent) { if (!dedos.size) arrastro = false; dedos.set(ev.pointerId, [ev.clientX, ev.clientY]) }
  function arrastrar(ev: PointerEvent) {
    const a = dedos.get(ev.pointerId)
    if (!a) return
    if (dedos.size === 2) {
      const m0 = medio()
      dedos.set(ev.pointerId, [ev.clientX, ev.clientY])
      const m1 = medio()
      arrastro = true
      if (m0.d) acercar(z * (m1.d / m0.d), m1.x, m1.y)
      return mover(px + m1.x - m0.x, py + m1.y - m0.y)
    }
    const dx = ev.clientX - a[0], dy = ev.clientY - a[1]
    if (!arrastro && Math.hypot(dx, dy) < 5) return
    if (!arrastro) try { mesa!.setPointerCapture(ev.pointerId) } catch { /* puntero ya suelto */ }
    arrastro = true
    dedos.set(ev.pointerId, [ev.clientX, ev.clientY])
    if (z > 1) mover(px + dx, py + dy)
    else girar(dx * 0.2, dy * 0.2)
  }
  function soltar(ev: PointerEvent) {
    dedos.delete(ev.pointerId)
    if (!dedos.size && Math.abs(gx) < 3 && Math.abs(gy) < 3) gx = gy = 0 // casi derecha: derecha, y vuelve a los píxeles justos
  }
  function clicCaptura(ev: MouseEvent) { if (arrastro) { ev.stopPropagation(); arrastro = false } }
  function tecla(ev: KeyboardEvent) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return
    const g = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[ev.key]
    if (g) girar(g[0], g[1])
    else if (ev.key === '+') acercar(z * 1.4)
    else if (ev.key === '-') acercar(z / 1.4)
    else if (ev.key === '0') derecho()
    else return
    ev.preventDefault()
  }
</script>

{#snippet marcaFamilia(f: Familia)}<Marca de={f} /><span>{t.familia[f][0]}</span>{/snippet}

<main class="capa4" style={tokens(T)} style:--c="var(--c4-estrella)" aria-label={v.pantallas.elementos}>
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions, a11y_click_events_have_key_events: los elementos son botones; acá solo se arrastra, y las teclas van en los controles -->
  <div class="mesa" class:arrastrando={arrastro} role="group" aria-label={t.vista} bind:this={mesa} onwheel={rueda} onpointerdown={bajar} onpointermove={arrastrar} onpointerup={soltar} onpointercancel={soltar}
    onclickcapture={clicCaptura}>
    <section class="tabla" class:girada class:quieta={quieto()} style:transform={movida ? `translate(${px}px, ${py}px) scale(${z}) perspective(2600px) rotateX(${gx}deg) rotateY(${gy}deg)` : undefined}>
      {#each TODOS as el (el.z)}
        {@const ya = el.z <= hay}
        <button class="el placa vacio" class:hay={ya} class:sigue={el.z === sig} class:otra={fam && fam !== el.fam} aria-pressed={sel === el.z} data-guia={el.z === 1 ? 'c4_tabla' : undefined} style="--g:{el.g};--p:{el.p};{ya && LLAMA[el.sim] ? `--luz-de:${css(LLAMA[el.sim]!)}` : ''}"
          aria-label="{el.nombre} · {t.familia[el.fam][0]}{ya ? ` · ${t.enTabla}` : ''}" onclick={() => elegir(el.z)}>
          <span class="z esc">{el.z}<Marca de={el.fam} /></span><span class="s">{el.sim}</span><span class="n">{el.nombre}</span>
          <canvas class:revela={revelado === el.z} {@attach lienzo((ctx, w, h, dpr) => dibujarEspectro(ctx, LINEAS[el.sim], w, h, dpr, ya ? undefined : gris(el.z === sig ? 0.6 : 0.34)), () => nitidez)}></canvas>
        </button>
      {/each}

      <article class="ficha placa vacio" style={tiene && LLAMA[e.sim] ? `--luz-de:${css(LLAMA[e.sim]!)}` : ''}>
        <div class="cab" class:apagado={!tiene}>
          <span class="s">{e.sim}</span>
          <div class="datos">
            <h1>{e.nombre}</h1>
            <button class="familia" data-guia="c4_familias" aria-pressed={fam === e.fam} onclick={() => elegirFamilia(e.fam)}>{@render marcaFamilia(e.fam)}</button>
            <p class="da">{da} {#if proximamente(sel)}<em>{t.proximamente}</em>{/if}</p>
            <p>{t.elementos[e.sim][2]}</p>
          </div>
          {#if tiene && LLAMA[e.sim]}<canvas class="llama" {@attach llama}></canvas>{/if}
        </div>
        <div class="tira" bind:clientWidth={anchoTira}>
          <canvas class:revela={revelado === sel && tiene} {@attach lienzo((ctx, w, h, dpr) => dibujarEspectro(ctx, LINEAS[e.sim], w, h, dpr, tiene ? undefined : gris(0.5)), () => nitidez)}></canvas>
          {#each fuertes as nm}<span class="onda esc" style:left="{Math.min(94, Math.max(6, xDeOnda(nm, 100)))}%">{nm.toLocaleString(txt.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</span>{/each}
          <div class="escala" aria-hidden="true">
            {#each { length: 41 } as _, i}{@const nm = VISIBLE[0] + i * 10}<i class:diez={nm % 50 === 0} style:left="{xDeOnda(nm, 100)}%">{#if nm % 100 === 0}<span class="esc">{nm}{nm === 700 ? ` ${t.nm}` : ''}</span>{/if}</i>{/each}
          </div>
        </div>
        <div class="pie">
          {#if tiene}<p>{t.enTabla}</p>
          {:else if sel === sig && listo}
            {@const puede = puedeComprarElemento(s)}
            <button class="gema vacio" style:--luz-de={css(cuerpoNegro(T))} aria-disabled={!puede} onclick={comprar}>
              <span>{t.comprar}</span> <b>{entero(costoElemento(sel))}</b> <small>{puede ? v.masas : t.faltan(entero(Math.ceil(costoElemento(sel) - s.estrella.masa)))}</small>
            </button>
          {:else}
            <p>{sel === sig && fusionando(s) ? t.enElNucleo : t.pide(kelvin(tMinima(sel)))}</p>
            <p class="costo">{costoElemento(sel) ? t.cuesta(entero(costoElemento(sel))) : t.gratis}</p>
          {/if}
        </div>
      </article>

      <div class="familias" role="group" aria-label={t.familias} data-guia="c4_familias">
        {#each FAMILIAS as f}<button aria-pressed={fam === f} class:suya={e.fam === f} onclick={() => elegirFamilia(f)}>{@render marcaFamilia(f)}</button>{/each}
        {#if t.familia[fam ?? e.fam][1]}<p>{t.familia[fam ?? e.fam][1]}</p>{/if}
      </div>

      <aside data-guia="c4_nucleo">
        <div class="sol" bind:clientWidth={nw} bind:clientHeight={nh}><canvas {@attach nucleo}></canvas></div>
        <div class="fusion">
          {#if sig}
            <p class="da">{hay ? t.paso(TODOS[hay - 1].nombre, TODOS[sig - 1].nombre) : TODOS[0].nombre}</p>
            <p class="barra" role="progressbar" aria-label={t.progreso} aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.floor(s.estrella.fusion * 100)}>{#each { length: 40 } as _, i}<i class:si={i < Math.floor(s.estrella.fusion * 40)}></i>{/each}</p>
            <p use:ayuda={() => ayudaNumero(juego.s, 'fusion')}>{listo ? t.listo : fusionando(s) ? t.falta(txt.duracion(faltaFusion(s)), txt.mult(formatoMult(velocidadFusion(s)))) : t.calor(kelvin(tMinima(sig)), kelvin(tNucleoRecord(s)))}</p>
          {:else}<p class="da">{t.completa}</p>{/if}
        </div>
      </aside>
    </section>
  </div>
  <div class="sombra" class:movida></div>

  <Cabecera datos={[[v.masa, entero(s.estrella.masa), 'masa'], [v.pantallas.elementos, t.cuantos(hay, ELEMENTOS.length)]]} />

  <!-- svelte-ignore a11y_interactive_supports_focus -->
  <div class="vista" class:movida role="toolbar" aria-label={t.vista} onkeydown={tecla}>
    <span>{t.ayudaVista}</span>
    <button aria-label={t.alejar} title={t.alejar} disabled={z <= 1} onclick={() => acercar(z / 1.5)}><svg viewBox="-8 -8 16 16" aria-hidden="true"><path d="M-5 0H5" /></svg></button>
    <button aria-label={t.acercar} title={t.acercar} disabled={z >= Z_MAX} onclick={() => acercar(z * 1.5)}><svg viewBox="-8 -8 16 16" aria-hidden="true"><path d="M-5 0H5M0-5V5" /></svg></button>
    <button aria-label={t.derecho} title={t.derecho} disabled={!movida} onclick={derecho}><svg viewBox="-8 -8 16 16" aria-hidden="true"><path d="M-6-2V-5H-3M3-5H6V-2M6 2V5H3M-3 5H-6V2" /></svg></button>
  </div>
</main>

<style>
  main { position: fixed; inset: 0; z-index: 4; overflow: hidden; background: var(--c4-fondo), #000; color: var(--c4-tinta); font-size: 1rem; line-height: 1.3; font-variant-numeric: tabular-nums; animation: entrar 0.3s ease-out; }
  main :global(:focus-visible) { outline: 2px solid var(--c4-estrella); outline-offset: 2px; }
  @keyframes entrar { from { opacity: 0; } }
  p, h1 { margin: 0; }
  button { cursor: var(--mano, pointer); }
  .mesa { position: absolute; inset: 0; touch-action: none; user-select: none; }
  .mesa.arrastrando { cursor: grabbing; }
  .sombra { position: absolute; inset: 0 0 auto; height: 11.4rem; pointer-events: none; background: linear-gradient(#000 92%, transparent); opacity: 0.94; }
  /* girada o de cerca, la tabla pasa por debajo de la barra de capas */
  .sombra.movida::after { content: ''; position: absolute; left: 0; top: 100%; width: 7rem; height: 100vh; background: linear-gradient(90deg, #000 65%, transparent); }
  .tabla { position: absolute; inset: 11.4rem 2rem 1.5rem 7rem; display: grid; gap: 0.25rem; grid-template: repeat(4, minmax(0, 1fr)) / repeat(18, minmax(0, 1fr)); }

  .el { --f: 0.45rem; grid-column: var(--g); grid-row: var(--p); display: grid; grid-template: auto auto auto minmax(0, 1fr) / minmax(0, 1fr); justify-items: start; padding: 0.5rem 0.35rem 0.45rem 0.45rem; border: 0; color: var(--c4-tinta); font: inherit; text-align: left; transition: filter 0.2s, opacity 0.2s; }
  .el .z { justify-self: end; display: grid; justify-items: end; gap: 0.3rem; font-size: 0.8125rem; line-height: 1; color: var(--c4-media); }
  .el .s { margin-top: -1.2rem; font-size: 1.5rem; font-weight: 600; line-height: 1.05; letter-spacing: -0.02em; }
  .el .n { font-size: 0.65rem; line-height: 1.25; letter-spacing: -0.04em; color: var(--c4-media); }
  .el canvas { width: 100%; height: 100%; min-height: 0; margin-top: 0.35rem; }
  .el:hover { filter: brightness(1.25); }
  .el:not(.hay, .sigue) { --luz-de: rgb(120 126 138); color: var(--c4-media); }
  .el:not(.hay, .sigue) .s { font-weight: 500; }
  .el.otra { opacity: 0.28; }
  .el[aria-pressed='true'] { background: var(--c4-estrella); --luz: linear-gradient(0deg, color-mix(in srgb, var(--c4-estrella) 22%, transparent), transparent 70%); }

  /* Al girarla, la tabla tiene cuerpo: lo que ya se fabricó sobresale y la ficha flota adelante. Derecha, todo plano y a los píxeles justos. */
  .girada { transform-style: preserve-3d; }
  .girada .hay { transform: translateZ(8px); }
  .girada .el[aria-pressed='true'] { transform: translateZ(14px); }
  .girada .ficha { transform: translateZ(24px); }
  .girada aside { transform: translateZ(16px); }

  .ficha { --f: 1.1rem; grid-column: 3 / 13; grid-row: 1 / 4; margin: 0 0.75rem 0.5rem; padding: 1rem 1.5rem 1.1rem 1.75rem; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; min-height: 0; }
  .cab { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; column-gap: 1.25rem; align-items: start; min-height: 8.25rem; }
  .cab .s { min-width: 6.5rem; font-size: 5.25rem; font-weight: 600; line-height: 1; letter-spacing: -0.05em; color: var(--luz-de); }
  .cab.apagado .s { color: var(--c4-media); font-weight: 500; }
  h1 { font-size: 1.75rem; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; }
  .datos { display: grid; justify-items: start; gap: 0.2rem; color: var(--c4-media); font-size: 0.9375rem; }
  .familia, .familias button { display: flex; align-items: center; gap: 0.4rem; padding: 0; border: 0; background: none; color: var(--c4-media); font: inherit; font-size: 0.8125rem; text-align: left; }
  .familia { min-height: 1.5rem; }
  .familia:hover, .familias button:hover, .suya { color: var(--c4-tinta) !important; }
  .familia[aria-pressed='true'], .familias [aria-pressed='true'] { color: var(--c4-estrella) !important; font-weight: 600; }
  .da { font-size: 1.0625rem; font-weight: 600; color: var(--c4-tinta); }
  .da em { display: inline-block; margin-left: 0.2rem; padding: 0 0.45rem; border: 1px solid var(--c4-linea); color: var(--c4-media); font-size: 0.8125rem; font-weight: 500; font-style: normal; line-height: 1.35rem; }
  .llama { width: 6rem; height: 7.75rem; margin: -0.25rem 0 -0.5rem; }
  .tira { position: relative; min-height: 0; margin: 1.7rem 0 2.2rem; }
  .tira canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .revela { animation: revela 1.4s cubic-bezier(0.3, 0, 0.4, 1); }
  @keyframes revela { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
  .quieta .revela { animation: none; }
  .escala { position: absolute; left: 0; right: 0; top: calc(100% + 3px); height: 14px; border-top: 1px solid var(--c4-linea); }
  .escala i { position: absolute; top: 0; height: 5px; border-left: 1px solid var(--c4-linea); font-style: normal; }
  .escala .diez { height: 9px; }
  .escala span { position: absolute; top: 11px; left: 0; transform: translateX(-50%); white-space: nowrap; font-size: 0.8125rem; color: var(--c4-media); }
  .onda { position: absolute; bottom: calc(100% + 4px); transform: translateX(-50%); font-size: 0.9375rem; }
  .pie { display: grid; justify-items: end; align-content: end; min-height: 2.75rem; font-size: 0.9375rem; color: var(--c4-media); }
  .pie .costo { color: var(--c4-tinta); }
  .gema { min-width: 16rem; }
  .gema span { font-weight: 600; font-size: 1.0625rem; }
  .gema b { margin-left: 0.5rem; font-weight: 600; font-size: 1.25rem; color: var(--c4-estrella); }
  .gema[aria-disabled='true'] b { color: inherit; }
  .gema small { font-size: 0.8125rem; color: var(--c4-media); }

  .familias { grid-column: 13 / 18; grid-row: 1; align-self: start; display: grid; grid-template-columns: 1fr 1fr; gap: 0 0.75rem; padding: 0 0.75rem 0 0.25rem; }
  .familias button { min-height: 1.5rem; white-space: nowrap; }
  @media (max-height: 740px) { .familias button { min-height: 1.3rem; } } /* la nota de dos renglones quedaba debajo del Boro */
  .familias p { grid-column: 1 / -1; margin-top: 0.15rem; font-size: 0.8125rem; line-height: 1.2; color: var(--c4-media); }

  aside { grid-column: 9 / 19; grid-row: 4; display: grid; grid-template: minmax(0, 1fr) / 12rem 1fr; align-items: center; gap: 1rem; color: var(--c4-media); min-height: 0; }
  .sol { position: relative; height: 100%; }
  .sol canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .fusion .da { font-size: 1.375rem; }
  .barra { display: flex; gap: 2px; max-width: 26rem; margin: 0.5rem 0; }
  .barra i { flex: 1; height: 0.55rem; background: var(--c4-fina); transform: skewX(-20deg); }
  .barra .si { background: var(--c4-estrella); }

  .vista { position: absolute; right: 2rem; top: 8.1rem; z-index: 2; display: flex; align-items: center; gap: 0.25rem; }
  .vista span { margin-right: 0.5rem; font-size: 0.8125rem; color: var(--c4-media); }
  .vista button { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; padding: 0; border: 0; background: none; color: var(--c4-tinta); }
  .vista button:disabled { color: var(--c4-linea); cursor: default; }
  .vista svg { width: 1rem; height: 1rem; fill: none; stroke: currentColor; stroke-width: 1.4; }

  @media (orientation: portrait) and (max-width: 1100px) {
    .sombra { height: 11.9rem; }
    .sombra.movida::after { content: none; }
    .tabla { inset: 11.9rem 0.75rem calc(var(--nav) + 0.5rem); gap: 2px; grid-template: repeat(18, minmax(0, 1fr)) / repeat(4, minmax(0, 1fr)); }
    .el { --f: 0.3rem; grid-column: var(--p); grid-row: var(--g); grid-template: 1fr / 1.65rem 1fr auto; align-items: center; column-gap: 0.25rem; padding: 0 0.35rem 0 0.4rem; font-size: 0; }
    .el .n { display: none; }
    .el .z { grid-column: 3; grid-row: 1; font-size: 0; gap: 0; }
    .el .s { margin: 0; font-size: 1.125rem; }
    .el canvas { grid-column: 2; grid-row: 1; margin: 0; height: 60%; }
    .ficha { --f: 0.7rem; grid-column: 1 / 4; grid-row: 3 / 13; margin: 0.25rem 0.35rem 0.25rem 0; padding: 0.6rem 0.8rem; }
    .cab { grid-template-columns: auto minmax(0, 1fr); column-gap: 0.6rem; min-height: 0; }
    .cab .s { min-width: 0; font-size: 2.5rem; }
    .datos { font-size: 0.8125rem; line-height: 1.25; }
    .da { font-size: 0.875rem; }
    .da em { margin-left: 0; line-height: 1.15rem; }
    h1 { font-size: 1.25rem; }
    .llama { position: absolute; right: 0.7rem; top: 0.3rem; width: 2.25rem; height: 3rem; margin: 0; }
    .tira { margin: 1.4rem 0 1.9rem; }
    .onda { font-size: 0.8125rem; }
    .pie { justify-items: stretch; min-height: 0; font-size: 0.8125rem; }
    .gema { min-width: 0; padding-block: 0.65rem; }
    .familias { display: none; } /* la familia se elige en la ficha */
    aside { grid-column: 4; grid-row: 9 / 19; grid-template: auto 1fr / 1fr; align-items: start; gap: 0.25rem; padding-left: 0.4rem; font-size: 0.8125rem; }
    .sol { height: 6.5rem; }
    .fusion .da { font-size: 0.9375rem; }
    .barra { gap: 1px; } .barra i:nth-child(2n) { display: none; }
    /* en el hueco de la columna 1, entre la ficha y el Helio */
    .vista { right: auto; left: 0.75rem; top: auto; bottom: calc(var(--nav) + 2.75rem); display: grid; gap: 0; }
    .vista.movida { background: rgb(0 0 0 / 0.8); }
    .vista span { display: none; }
  }
  /* Vertical y bajo (360×640, o un celular con la barra del navegador): */
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    .sombra { height: 8.75rem; }
    .tabla { top: 8.75rem; }
    .el .s { font-size: 1rem; }
    .ficha { padding-block: 0.45rem; }
    .datos p:last-child { display: none; } /* la curiosidad: el lugar es del espectro */
    .cab .s { font-size: 2.25rem; }
    .llama { width: 1.75rem; height: 2.3rem; }
    .tira { margin: 1.35rem 0 1.75rem; }
    .gema { padding-block: 0.45rem; }
    .gema small { white-space: nowrap; }
    aside { line-height: 1.2; }
    .sol { height: 4.75rem; }
    .vista { bottom: calc(var(--nav) + 2.1rem); }
    .vista button { height: 2.25rem; }
  }
</style>
