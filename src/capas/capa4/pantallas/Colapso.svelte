<script lang="ts">
  // Capa 4 (beta): la pantalla del Colapso (docs/capa4/colapso.md y arte.md). La estrella hunde el espacio y desde el pozo sale una línea a
  // cada sistema que potencia la Gravedad; al tocarla, su desglose. Abajo, la Temperatura del Núcleo contra lo que pide cada Colapso.
  // También dibuja las dos cinemáticas de la capa: la entrada (el plasma se encoge hasta ser la estrella) y el Colapso.
  import Decimal from 'break_infinity.js'
  import '../../../ui/hielo.css'
  import '../render/vacio.css'
  import {
    CANALES, CFG3, CFG4, autoDisponible, canalCon, fuentesCanal, masaAlColapsar, masaColapso, masaLog10, proximoColapso, puedeColapsar, tNucleo, tReq, type Canal,
  } from '../../../core'
  import { txt } from '../../../strings'
  import { ajustes, quieto } from '../../../ui/ajustes.svelte'
  import { ayuda, ayudaNumero } from '../../../ui/ayudas.svelte'
  import { formato, formatoMult } from '../../../ui/formato'
  import IconoCapa from '../../../ui/IconoCapa.svelte'
  import { ICONOS } from '../../../ui/iconos'
  import { CORTA_MS, colapsarYa, geoPila, juego } from '../../../ui/juego.svelte'
  import { DRAPER, css, cuerpoNegro } from '../render/color'
  import { crearEstrella, pilaPara, type Foto } from '../render/estrella'
  import { escena } from '../render/gl'
  import { crearPozo, enPantalla, type Vista } from '../render/pozo'
  import { papel, tokens } from '../render/tokens'
  import Cabecera, { ALTO_BAJO, esBajo } from './Cabecera.svelte'
  import Pregunta from './Pregunta.svelte'

  const v = txt.vacio
  const entero = (x: number) => Math.floor(x).toLocaleString(txt.locale)
  const masas = (x: number) => (x < 1e9 ? entero(x) : formato(x)) // en el botón entra
  const kelvin = txt.fuego.kelvin

  const s = $derived(juego.ver)
  const T = $derived(tNucleo(s))
  const N = $derived(proximoColapso(s))
  const pide = $derived(tReq(N))
  const puede = $derived(puedeColapsar(s))
  const total = $derived(s.estrella.masaTotal)
  /** La Masa solar del próximo Colapso: la de ahora o, si no llega, la que da llegar justo. */
  const gana = $derived(puede ? masaAlColapsar(s) : Math.floor(masaColapso(N, pide)))

  // ---------- la escena ----------
  let W = $state(0), H = $state(0), A = $state(0)
  const vertical = $derived(W < H && W <= 1100) // el mismo corte que la barra de abajo
  const bajo = $derived(esBajo(W, H))
  let pie = $state<HTMLElement>(), altoPie = $state(0)
  const piso = $derived.by(() => { void altoPie; return pie?.offsetTop ?? H })
  const cabeza = $derived((bajo ? ALTO_BAJO : Math.max(197, H * 0.29 - 48)) + (s.estrella.elementos && !s.estrella.colapsos ? (bajo ? 50 : 40) : 0)) // en vertical, dónde termina la cabecera
  const R = $derived(bajo ? Math.min(W * 0.2, (piso - cabeza) * 0.18) : vertical ? Math.min(W * 0.22, H * 0.13, (H - 550) / 2) : Math.min(H * 0.185, W * 0.13))
  const vista = $derived<Vista>({
    x: vertical ? W / 2 : (W + 80) / 2, y: bajo ? (cabeza + piso) / 2 + 6 : vertical ? Math.max(H * 0.475, cabeza + 102 + R) : H * 0.6, R, // en un celular de 720–800 px la estrella baja: si no, el rótulo de la Arena toca las pestañas
    D: 1.5 + 0.45 * Math.min(4, masaLog10(total)), A: 1.3, alto: vertical ? 0.66 : 0.56, dist: 20, // más Masa solar, más hondo
  })
  const g = (x: number) => (x * Math.PI) / 180
  /** Hasta dónde llega un rayo: lo más lejos que se pueda sin que el rótulo se salga de la escena ni pise la cabecera. */
  const largo = (gr: number) => {
    const m = vertical ? 68 : 170, techo = (vertical ? cabeza + (bajo ? 58 : 48) : 222) + (gr === g(270) && !bajo ? 24 : 0), suelo = bajo ? piso - 58 : H
    let r = 1.6
    for (; r < 6; r += 0.05) { const [x, y] = enPantalla(vista, r, gr); if (x < m + (vertical ? 0 : 90) || x > W - m || y < techo || y > suelo) break }
    return r
  }
  const LUGAR: Record<Canal, { icono: string; g: [number, number] }> = { // ángulo en horizontal y en vertical
    prod: { icono: 'pila', g: [270, 270] }, cris: { icono: 'cristalizacion', g: [212, 213] }, bras: { icono: 'brasa', g: [328, 327] },
    T: { icono: 'temple', g: [9, 52] }, vid: { icono: 'estratos', g: [171, 128] },
  }
  const RAYOS = $derived(CANALES.map((c) => {
    const gr = g(LUGAR[c].g[+vertical]), hasta = largo(gr)
    return { c, g: gr, hasta, p: enPantalla(vista, hasta, gr) }
  }))
  /** Marcas de distancia sobre la tela, hacia el que mira. */
  const MARCAS = $derived([2, 3, 4].map((r) => ({ r, p: enPantalla(vista, r, Math.PI / 2) })).filter(({ p }) => p[1] > vista.y + R + 14 && !bajo && p[1] < (H - (vertical ? 268 : 140))))

  // ---------- las cinemáticas ----------
  const naciendo = juego.cinematica === 'vacio' // se abre con la entrada: la escena ya está, no aparece de a poco
  let desde = 0, animando = '' // cuenta desde el primer cuadro dibujado
  const suave = (p: number, a: number, b: number) => { const x = Math.min(1, Math.max(0, (p - a) / (b - a))); return x * x * (3 - 2 * x) }
  /** Un cuerpo frío casi no da luz: la escena arranca apagada y se enciende con el Núcleo. */
  let brillo = $state(1)
  /** Cómo están la estrella y el pozo en este cuadro. `luz`: cuánto se ve de las líneas. */
  function pose() {
    const q = { R, y: vista.y, D: vista.D, T, esfera: 1, corona: 0.3 + 0.7 * suave(T, CFG3.temperatura.inicial, CFG4.colapso.T1), luz: 1 }
    const c = juego.cinematica
    if (c !== animando) { animando = c; desde = performance.now() }
    if ((c !== 'vacio' && c !== 'colapso') || juego.cineMs === CORTA_MS) return q
    const p = Math.min(1, (performance.now() - desde) / juego.cineMs)
    if (c === 'vacio') { // el plasma cae hacia adentro, se vuelve bola, el espacio se hunde y, al rehacerse todo, la estrella se enfría
      const cae = suave(p, 0.12, 0.6), frio = suave(p, 0.6, 0.95), grande = 0.42 * Math.min(W, H)
      return {
        R: grande * (R / grande) ** cae, y: H / 2 + (vista.y - H / 2) * cae, D: 0.05 + (vista.D - 0.05) * suave(p, 0.5, 0.82),
        T: CFG4.colapso.T1 * (Math.max(DRAPER, T) / CFG4.colapso.T1) ** frio, esfera: suave(p, 0.3, 0.6), corona: 1 + (q.corona - 1) * frio, luz: suave(p, 0.8, 1),
      }
    }
    if (p < 0.5) { const k = suave(p, 0, 0.48); return { ...q, R: R * 0.03 ** (k * k), D: vista.D + 1.2 * k, T: T * 3 ** k, corona: 1, luz: 1 - k } }
    const k = suave(p, 0.54, 1)
    return { ...q, R: R * 0.03 ** (1 - k), luz: k } // vuelve a nacer de un grano
  }

  let foto = $state.raw<Foto>()
  $effect(() => { if (R) pilaPara(R * devicePixelRatio, geoPila()).then((f) => (foto = f)) })
  const pintar = escena((gl) => {
    const pozo = crearPozo(gl), estrella = crearEstrella(gl)
    return (w, h, dpr, t) => {
      const q = pose()
      brillo = 0.45 + 0.55 * suave(Math.log(q.T), Math.log(CFG3.temperatura.inicial), Math.log(2500))
      pozo({ ...vista, y: q.y, D: q.D }, q.T, papel(q.T), RAYOS.map((r) => ({ g: r.g, hasta: r.hasta * q.luz })), w, h, dpr, t, 0.7 + 0.2 * Math.min(4, masaLog10(total))) // más Gravedad, más brillan
      estrella({ foto, T: q.T, x: vista.x, y: q.y, R: q.R, corona: q.corona, esfera: q.esfera }, w, h, dpr, t)
    }
  }, () => (juego.cinematica ? juego.cineMs === CORTA_MS : quieto()))

  // ---------- lo que da cada línea ----------
  const exponente = (c: Canal) => c === 'prod' || c === 'cris'
  /** Lo que suman la Nebulosa, los niveles estelares y los planetas, que no dependen de la Masa solar. */
  const otras = (c: Canal) => { const { gravedad, ...f } = fuentesCanal(s, c); return Object.values(f).reduce((a, b) => a + b, 0) }
  /** Lo que da un canal con esa Masa solar total: ^ para la Arena y los Cristales, × para el resto. */
  const da = (c: Canal, masa: number) => { const l = canalCon(masa, c) + otras(c); return exponente(c) ? `^${formatoMult(1 + l)}` : txt.mult(formatoMult(Decimal.pow10(l))) }
  /** Una parte sola: los exponentes suman, los multiplicadores multiplican. */
  const parte = (c: Canal, x: number) => (exponente(c) ? `+${formatoMult(x)}` : txt.mult(formatoMult(Decimal.pow10(x))))
  const masaTope = (c: Canal) => 10 ** CFG4.gravedad[c][2] - 1
  const SIN_TOPE = 1e30 // el config escribe "sin tope" como 99 órdenes de magnitud
  let abierta = $state<Canal | null>(null)
  let alto = $state(0)
  const ANCHO = $derived(Math.min(336, W - 32))
  const ficha = $derived.by(() => {
    const r = RAYOS.find((x) => x.c === abierta)
    if (!r) return null
    // Al lado del rótulo, hacia adentro, sin tapar la estrella; en vertical no hay lado: debajo.
    const x = vertical ? (W - ANCHO) / 2 : r.c === 'prod' ? r.p[0] + 64 : r.p[0] < vista.x ? r.p[0] + 20 : r.p[0] - 20 - ANCHO
    const y = r.p[1] + (vertical ? (r.c === 'prod' ? 12 : 44) : r.c === 'prod' ? -64 : -24)
    return {
      x, y: bajo ? Math.max(56, Math.min(y, piso + 72 - alto)) : Math.max(24, Math.min(y, H - (vertical ? 200 : 170) - alto)),
      c: r.c, tope: masaTope(r.c),
    }
  })

  /** El rótulo de otra línea que quedaría a medias debajo de la ficha: se apaga mientras está abierta. */
  function tapado({ c, p: [x, y], g: gr }: (typeof RAYOS)[number]) {
    if (!ficha) return false
    const alLado = !vertical && c !== 'prod', abajo = vertical && gr < Math.PI
    const [x0, y0, y1] = alLado ? [x > vista.x ? x + 12 : x - 120, y - 24, y + 24] : [x - 54, abajo ? y + 8 : y - 56, abajo ? y + 56 : y - 8]
    return x0 + 108 > ficha.x && x0 < ficha.x + ANCHO && y1 > ficha.y && y0 < ficha.y + alto
  }

  // ---------- la regla: arriba cuenta Colapsos, abajo kelvin ----------
  const PASOS = 30, M = 6
  /** Dónde cae una temperatura, en Colapsos. Antes del primero, de los 300 K del arranque a lo que pide. */
  function colapsoDe(t: number) {
    const T0 = CFG3.temperatura.inicial, T1 = tReq(1)
    if (t <= T1) return Math.max(0, Math.log(t / T0) / Math.log(T1 / T0))
    let n = 1
    while (tReq(n + 1) <= t) n++
    return n + Math.log(t / tReq(n)) / Math.log(tReq(n + 1) / tReq(n))
  }
  const ini = $derived(Math.max(0, N - (PASOS - 6))) // la ventana corre con los Colapsos
  const xn = (n: number) => M + ((n - ini) / PASOS) * (A - 2 * M)
  const va = $derived(Math.min(ini + PASOS, Math.max(ini, colapsoDe(T))))
  const DECADAS = $derived.by(() => {
    const t1 = tReq(ini + PASOS), t0 = ini ? tReq(ini) : CFG3.temperatura.inicial * 2, r: { m: number; d: number; n: number }[] = []
    for (let d = Math.floor(Math.log10(t0)); d <= Math.log10(t1); d++) for (const m of t1 / t0 < 100 && !vertical ? [1, 2, 5] : [1]) {
      const t = m * 10 ** d
      if (t >= t0 && t <= t1) r.push({ m, d, n: colapsoDe(t) })
    }
    return r
  })

  // ---------- colapsar ----------
  let preguntar = $state(false)
  const colapso = () => { if (!puede) return; abierta = null; s.estrella.colapsos ? colapsarYa() : (preguntar = true) }
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (abierta = null)} />

<main class="capa4" class:aparece={!naciendo} class:cine={!!juego.cinematica} class:entrada={juego.cinematica === 'vacio'} style={tokens(T)} aria-label={v.pantalla} bind:clientWidth={W} bind:clientHeight={H}>
  <div class="escena" class:corta={!!juego.cinematica && juego.cineMs === CORTA_MS}>
    <canvas {@attach pintar} style:opacity={brillo} onclick={() => (abierta = null)}></canvas>
    <div class="sombra"></div>
  </div>
  {#each MARCAS as { r, p }}<span class="marca esc" style:left="{p[0]}px" style:top="{p[1]}px">{v.radios(r)}</span>{/each}
  {#each RAYOS as r (r.c)}
    <button class="rayo" class:arriba={r.c === 'prod'} class:der={r.p[0] > vista.x + 9} class:abajo={vertical && r.g < Math.PI} class:tapado={tapado(r)} style:left="{r.p[0]}px" style:top="{r.p[1]}px"
      data-guia={r.c === 'prod' ? 'c4_gravedad' : undefined} aria-expanded={abierta === r.c} onclick={() => (abierta = abierta === r.c ? null : r.c)}>
      <b>{da(r.c, total)}</b>
      <span>{#if ICONOS[LUGAR[r.c].icono] && r.c !== 'prod'}<svg viewBox="-8 -8 16 16" aria-hidden="true"><path d={ICONOS[LUGAR[r.c].icono]} /></svg>{:else}<IconoCapa id={LUGAR[r.c].icono} />{/if}{v.canales[r.c][0]}</span>
    </button>
  {/each}

  <Cabecera datos={[[v.masa, entero(s.estrella.masa), 'masa'], [v.colapsos, entero(s.estrella.colapsos)]]}>
    {#if !s.estrella.colapsos}<p>{v.primera(kelvin(tReq(1)))}</p>{/if}
  </Cabecera>

  {#if ficha}
    {@const c = ficha.c}{@const [a] = CFG4.gravedad[c]}
    <section class="placa vacio ficha" style:left="{ficha.x}px" style:top="{ficha.y}px" style:width="{ANCHO}px" bind:clientHeight={alto} aria-label={v.canales[c][0]}>
      <h2>{v.canales[c][0]} <b>{da(c, total)}</b></h2>
      <button class="cruz" aria-label={v.desglose.cerrar} onclick={() => (abierta = null)}><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" /></svg></button>
      <p>{v.canales[c][1]}</p>
      <dl>
        <div><dt>{v.desglose.entrar}</dt><dd>{exponente(c) ? `^${formatoMult(1 + a)}` : parte(c, a)}</dd></div>
        <div><dt>{v.desglose.masa(entero(total))}</dt><dd>{parte(c, canalCon(total, c) - a)}</dd></div>
        {#each ['nebulosa', 'estelar', 'planetas', 'resonancias', 'cometa', 'geometria', 'radianes', 'pozo', 'luz', 'expansion', 'logros'] as const as k (k)}{@const x = fuentesCanal(s, c)[k]}{#if x > 0}<div><dt>{v.desglose[k]}</dt><dd>{parte(c, x)}</dd></div>{/if}{/each}
        <div class="total"><dt>{v.desglose.total}</dt><dd>{da(c, total)}</dd></div>
        <div><dt>{v.desglose.proximo}</dt><dd>{da(c, total + gana)}</dd></div>
      </dl>
      <p class="tope">{ficha.tope > SIN_TOPE ? v.desglose.sinTope : total >= ficha.tope ? v.desglose.enTope(entero(Math.round(ficha.tope + 1))) : v.desglose.tope(entero(Math.round(ficha.tope + 1)))}</p>
    </section>
  {/if}

  <footer bind:this={pie} bind:clientHeight={altoPie}>
    <div class="regla" data-guia="c4_colapso" bind:clientWidth={A}>
      {#if A}
        <svg width={A} height="84" role="img" aria-label={v.regla}>
          {#each { length: PASOS } as _, i}
            {@const n = ini + i + 1}
            {@const x = xn(n - 1)}{@const a = xn(n) - x - 2}{@const hecho = Math.min(1, Math.max(0, va - (n - 1)))}
            <path d="M{x} 40l3-5h{a - 3}v7l-3 5h{3 - a}Z" fill={css(cuerpoNegro(tReq(n)), hecho === 1 ? 1 : 0.17)} />
            {#if hecho > 0 && hecho < 1 && a * hecho > 3}<path d="M{x} 40l3-5h{a * hecho - 3}v7l-3 5h{3 - a * hecho}Z" fill="var(--c4-estrella)" />{/if}
            {#if n % 5 === 0 || n === 1}<text class="esc" x={xn(n)} y="26" text-anchor="middle">{n}</text>{/if}
          {/each}
          {#each DECADAS as { m, d, n }}{@const x = xn(n)}
            <line x1={x} x2={x} y1="51" y2="57" stroke="var(--c4-linea)" /><text class="esc" {x} y="70" text-anchor="middle">{m > 1 ? `${m}·` : ''}10<tspan dy="-5" font-size="10">{d}</tspan></text>
          {/each}
          <!-- Lo que pide el próximo Colapso (la raya) y por dónde va el Núcleo (la punta). -->
          <line x1={xn(N)} x2={xn(N)} y1="31" y2="51" stroke="var(--c4-tinta)" stroke-width="1.5" />
          <path class="aca" d="M{xn(va)} 33l-5-8h10Z" />
        </svg>
      {/if}
      <p>{v.pide(entero(N), kelvin(pide))}</p>
    </div>
    <button class="gema vacio" use:ayuda={() => ayudaNumero(juego.s, 'colapsar')} aria-disabled={!puede} onclick={colapso}><span>{v.colapsar}</span><b>+{masas(gana)}</b><small>{puede ? v.masas : v.masasAl(kelvin(pide))}</small></button>
    {#if autoDisponible(s, 'colapso')}
      <label class="solo" data-guia="c4_colapso_solo"><input type="checkbox" checked={juego.s.auto.colapso} onchange={(ev) => (juego.s = { ...juego.s, auto: { ...juego.s.auto, colapso: ev.currentTarget.checked } })} />{s.automat.colapso.modo === 'llegar' ? v.solo : v.soloX(formatoMult(s.automat.colapso.x))}</label>
    {/if}
  </footer>
  {#if juego.cinematica === 'colapso' && juego.cineMs !== CORTA_MS}<div class="destello" class:calma={ajustes.calma} style:--ms="{juego.cineMs}ms"></div>{/if}
</main>

{#if preguntar}
  <Pregunta {T} titulo={v.colapsarTitulo} tabla={v.colapsarTabla(masas(gana))} si={v.colapsar} no={v.cancelar} cerrar={() => (preguntar = false)}
    aceptar={() => { preguntar = false; colapsarYa() }} />
{/if}

<style>
  main { position: fixed; inset: 0; z-index: 4; overflow: hidden; background: var(--c4-fondo), #000; color: var(--c4-tinta); font-size: 1rem; line-height: 1.3; font-variant-numeric: tabular-nums; }
  main.aparece { animation: entrar 0.3s ease-out; }
  main :global(:focus-visible) { outline: 2px solid var(--c4-estrella); outline-offset: 2px; }
  .escena, canvas, .sombra { position: absolute; inset: 0; }
  canvas { width: 100%; height: 100%; }
  .corta { animation: fundido 0.9s ease-in-out; }
  @keyframes fundido { 45%, 55% { opacity: 0; } }
  @keyframes entrar { from { opacity: 0; } }
  /* La escena se apaga detrás de la cabecera y de la regla. */
  .sombra { pointer-events: none; background: linear-gradient(#000 8.5rem, transparent 15rem), linear-gradient(0deg, #000 6rem, transparent 12rem); opacity: 0.9; }

  /* Durante las cinemáticas no hay nada que tocar; al entrar, tampoco cabecera. */
  .marca, .rayo, footer, .sombra { transition: opacity 0.9s; }
  .cine :is(.marca, .rayo, footer), main.entrada :is(:global(header), .sombra) { opacity: 0; transition-duration: 0.35s; }

  dl { margin: 0; }

  .marca { position: absolute; translate: 0.5rem -50%; font-size: 0.8125rem; color: var(--c4-media); }
  .marca::before { content: ''; position: absolute; right: calc(100% + 0.25rem); top: 50%; width: 0.5rem; height: 1px; background: var(--c4-linea); }
  .rayo { position: absolute; translate: calc(-100% - 0.75rem) -50%; display: grid; justify-items: end; gap: 0.1rem; min-height: 2.75rem; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: var(--mano, pointer); }
  .rayo.der { translate: 0.75rem -50%; justify-items: start; }
  .rayo.arriba { translate: -50% calc(-100% - 0.7rem); justify-items: center; }
  .rayo::before { content: ''; position: absolute; left: calc(100% + 0.75rem); top: 50%; width: 7px; height: 7px; translate: -50% -50%; rotate: 45deg; background: #000; border: 1.5px solid var(--c4-estrella); }
  .rayo.der::before { left: -0.75rem; }
  .rayo.arriba::before { left: 50%; top: calc(100% + 0.7rem); }
  .rayo.tapado { visibility: hidden; }
  .rayo:is(:hover, [aria-expanded='true'])::before { background: var(--c4-estrella); }
  .rayo b { font-size: 1.875rem; font-weight: 600; line-height: 1; letter-spacing: -0.03em; color: var(--c4-estrella); }
  .rayo span { display: flex; align-items: center; gap: 0.4rem; color: var(--c4-tinta); }
  .rayo span :global(svg) { width: 1.05rem; height: 1.05rem; fill: none; stroke: var(--c4-estrella); stroke-width: 1.3; stroke-linejoin: round; }
  .rayo span :global(svg[viewBox^='-12'] > *) { stroke-width: 0; }

  .ficha { background-color: #000 !important; } /* sin esto se lee lo de atrás; vacio.css pisa el fondo con más peso */
  .ficha { --f: 1rem; position: absolute; z-index: 1; display: grid; gap: 0.6rem; padding: 1rem 1.1rem; box-sizing: border-box; animation: entrar 0.18s ease-out; }
  .ficha h2 { margin: 0; padding-right: 2rem; font-size: 1.125rem; font-weight: 600; }
  .ficha h2 b { color: var(--c4-estrella); }
  .ficha p { margin: 0; font-size: 0.9375rem; color: var(--c4-media); }
  .ficha dl { display: grid; gap: 0.3rem; }
  .ficha dl div { display: flex; justify-content: space-between; gap: 1rem; }
  .ficha dt { color: var(--c4-media); }
  .ficha dd { margin: 0; font-weight: 600; }
  .ficha .total { padding-top: 0.3rem; border-top: 1px solid var(--c4-linea); }
  .ficha .total dt { color: var(--c4-tinta); }
  .ficha .total dd { color: var(--c4-estrella); }
  .ficha .tope { font-size: 0.8125rem; }
  .cruz { position: absolute; top: 0.25rem; right: 0.25rem; width: 2.75rem; height: 2.75rem; display: grid; place-items: center; border: 0; background: none; color: var(--c4-media); cursor: var(--mano, pointer); }
  .cruz svg { width: 0.9rem; height: 0.9rem; fill: none; stroke: currentColor; stroke-width: 1.5; }

  /* Un desglose largo tapaba la mitad de este renglón en el celular. */
  @media (orientation: portrait) and (max-width: 1100px) { main:has(.ficha dl div:nth-child(9)) footer p { visibility: hidden; } }
  footer { position: absolute; left: 7rem; right: 2rem; bottom: 1.5rem; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 2.5rem; }
  .regla svg { display: block; overflow: visible; }
  .regla text { fill: var(--c4-media); font-size: 13px; }
  .regla p { margin: 0; color: var(--c4-tinta); font-size: 0.9375rem; }
  .aca { fill: #fff; }
  .gema { display: grid; grid-template-columns: 1fr auto auto 1fr; align-items: baseline; column-gap: 0.75rem; min-width: 17rem; padding-block: 0.95rem; }
  .gema span { grid-column: 2; font-size: 1.375rem; font-weight: 600; }
  .gema b { font-size: 1.375rem; font-weight: 600; color: var(--c4-estrella); }
  .gema[aria-disabled='true'] b { color: inherit; }
  .gema small { grid-column: 1 / -1; font-size: 0.8125rem; color: var(--c4-media); }

  .solo { grid-column: 2; display: flex; align-items: center; gap: 0.6rem; margin-top: -1.75rem; font-size: 0.9375rem; cursor: var(--mano, pointer); }

  /* Un solo destello, cuando la estrella ya es un grano. Con "Reducir destellos", tenue. */
  .destello { --pico: 0.95; position: absolute; inset: 0; z-index: 2; pointer-events: none; background: #fff; opacity: 0; animation: destello var(--ms) linear; }
  .destello.calma { --pico: 0.35; }
  @keyframes destello { 44% { opacity: 0; } 50% { opacity: var(--pico); } 68% { opacity: 0; } }

  @media (orientation: portrait) and (max-width: 1100px) {
    .sombra { background: linear-gradient(#000 11.5rem, transparent 16rem), linear-gradient(0deg, #000 14rem, transparent 19rem); }
    .rayo b { font-size: 1.5rem; }
    .rayo, .rayo.der { translate: -50% calc(-100% - 0.6rem); justify-items: center; font-size: 0.875rem; }
    .rayo::before, .rayo.der::before { left: 50%; top: calc(100% + 0.6rem); }
    .rayo.abajo { translate: -50% 0.6rem; }
    .rayo.abajo::before { top: -0.6rem; }
    footer { left: 1rem; right: 1rem; bottom: calc(var(--nav) + 0.75rem); grid-template-columns: 1fr; gap: 0.6rem; }
    .solo { grid-column: 1; margin-top: 0; }
  }
  /* Vertical y bajo (360×640, o un celular con la barra del navegador): */
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    .sombra { background: linear-gradient(#000 8rem, transparent 11rem), linear-gradient(0deg, #000 11rem, transparent 15rem); }
    footer { gap: 0.4rem; bottom: calc(var(--nav) + 0.5rem); }
    .regla svg { margin-block: -0.75rem -0.7rem; }
    .gema { padding-block: 0.5rem; }
    .ficha { gap: 0.4rem; padding: 0.75rem 1rem; }
    .ficha dl { gap: 0.15rem; }
    .ficha:has(dl div:nth-child(9)) p:not(.tope) { display: none; } /* un desglose largo llegaba a tapar Colapsar */
  }
</style>
