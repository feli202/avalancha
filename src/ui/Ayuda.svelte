<script lang="ts" module>
  const MARGEN = 12 // px entre el texto y lo que señala, y contra el borde de la ventana

  /** Ubica `nodo` al lado de `r`: a la izquierda si `r` está en la mitad derecha; en pantallas angostas, arriba o abajo.
   * También la usa la ficha de los sectores cerrados del Motor. */
  export function ubicar(nodo: HTMLElement, r: DOMRect) {
    const W = innerWidth, H = innerHeight, w = nodo.offsetWidth, h = nodo.offsetHeight
    let x: number, y: number
    if (W < 768) {
      x = r.left + r.width / 2 - w / 2
      y = r.top - h - MARGEN
      if (y < MARGEN) y = r.bottom + MARGEN
    } else {
      x = r.left + r.width / 2 > W / 2 ? r.left - w - MARGEN * 2 : r.right + MARGEN * 2
      y = r.top + r.height / 2 - h / 2
    }
    nodo.style.translate = `${Math.round(Math.min(Math.max(x, MARGEN), W - w - MARGEN))}px ${Math.round(Math.min(Math.max(y, MARGEN), H - h - MARGEN))}px`
  }

  const CONTROLES = 'button, a[href], input, select'
  /** Lo que se lee: taparlo pesa la mitad que tapar un control. */
  const TEXTOS = 'h1, h2, h3, p, dt, dd, header .energia, header .linea, .izq .num, .aviso'
  /** El cartel de lo nuevo: lo más cerca de `el` que se pueda sin tapar ni eso ni otros controles. Prueba los cuatro lados, cada vez más lejos. */
  function ubicarLibre(nodo: HTMLElement, el: Element, r: DOMRect) {
    const W = innerWidth, H = innerHeight, w = nodo.offsetWidth, h = nodo.offsetHeight
    const lim = (v: number, max: number) => Math.min(Math.max(v, MARGEN), max - MARGEN)
    const cajas = (sel: string) => [...document.querySelectorAll(sel)].filter((b) => !nodo.contains(b) && !b.contains(el) && b.checkVisibility()).map((b) => b.getBoundingClientRect())
    const tapa = [r, r, ...cajas(CONTROLES), ...cajas(CONTROLES + ', ' + TEXTOS)]
    const cx = lim(r.left + r.width / 2 - w / 2, W - w), cy = lim(r.top + r.height / 2 - h / 2, H - h)
    let mejor = [cx, cy], costo = Infinity
    for (let d = MARGEN; d < Math.max(W, H); d += 8) {
      for (const [x, y] of [[r.left - w - d, cy], [r.right + d, cy], [cx, r.top - h - d], [cx, r.bottom + d]]) {
        if (x < MARGEN || y < MARGEN || x + w > W - MARGEN || y + h > H - MARGEN) continue
        const area = tapa.reduce((a, b) => a + Math.max(0, Math.min(x + w, b.right) - Math.max(x, b.left)) * Math.max(0, Math.min(y + h, b.bottom) - Math.max(y, b.top)), 0)
        if (area + 8 * d < costo) { costo = area + 8 * d; mejor = [x, y] }
      }
    }
    nodo.style.translate = `${Math.round(mejor[0])}px ${Math.round(mejor[1])}px`
  }
</script>

<script lang="ts">
  // Ayuda integrada: el tooltip de use:ayuda y el indicador que señala cada sistema nuevo (juego.guias).
  // Mismo lenguaje que la interfaz: texto sobre velo oscuro, una raya del color del sistema, sin globos ni flechas.
  import { txt } from '../strings'
  import { quieto } from './ajustes.svelte'
  import { tip } from './ayudas.svelte'
  import { esGuiaCapa2, esGuiaCapa3, guiaEnSuLugar, hayCartel, juego, verAyuda, vista } from './juego.svelte'

  const DURA = 9000 // ms que dura el indicador si nadie lo toca
  const DURA_C3 = 14000 // las tarjetas de la Capa 3 dicen un poco más
  const BUSCAR = 60 // vueltas que espera a que aparezca lo que tiene que señalar
  const LEER_MS = 1500 // lo que se queda aunque toques otra cosa
  const SEGUIR_MS = 100 // sigue a lo que señala 10 veces por segundo, no en cada cuadro (cada lectura fuerza un layout)

  // ---------- tooltip ----------
  const a = $derived(tip.actual)
  const t = $derived(a?.fn())
  let caja = $state<HTMLElement>()
  $effect(() => {
    if (!a || !caja) return
    const n = caja
    let antes = -Infinity
    let raf = requestAnimationFrame(function seguir(t) {
      raf = requestAnimationFrame(seguir)
      if (t - antes < SEGUIR_MS) return
      antes = t
      if (!a.el.isConnected) return void (cancelAnimationFrame(raf), (tip.actual = null))
      ubicar(n, a.el.getBoundingClientRect())
    })
    // Táctil: se cierra con el próximo toque fuera de lo que lo abrió.
    const fuera = (e: PointerEvent) => !a.el.contains(e.target as Node) && (tip.actual = null)
    addEventListener('pointerdown', fuera, true)
    const alScroll = () => (tip.actual = null)
    addEventListener('scroll', alScroll, { capture: true, once: true })
    return () => { cancelAnimationFrame(raf); removeEventListener('pointerdown', fuera, true); removeEventListener('scroll', alScroll, true) }
  })

  // ---------- indicador de sistema nuevo ----------
  // Cada guía en su lugar: las de la Arena con la Arena al frente; las de la Capa 2 (bloque 12), con su pantalla. Durante la
  // cinemática del Infinito no hay nada que señalar.
  const clave = $derived(hayCartel() || juego.cinematica ? null : (juego.guias.find(guiaEnSuLugar) ?? null))
  let anillo = $state<{ x: number; y: number; w: number; h: number; c: string; suelto?: boolean } | null>(null)
  let rotulo = $state<HTMLElement>()
  let objetivo: Element | null = null
  let lugar = '' // dónde estaba lo señalado cuando se ubicó el cartel
  const poner = (el: Element) => {
    const r = el.getBoundingClientRect(), ahora = [r.x, r.y, r.width, r.height, innerWidth, innerHeight].map(Math.round).join()
    if (rotulo && ahora !== lugar) { lugar = ahora; ubicarLibre(rotulo, el, r) }
  }
  // Apenas existe, antes de que se pinte: si no, nacía arriba a la izquierda y saltaba a su lugar.
  $effect(() => { if (rotulo) { lugar = ''; if (objetivo) poner(objetivo); else rotulo.style.translate = `${Math.round((innerWidth - rotulo.offsetWidth) / 2)}px 72px` } })
  const cerrar = () => { anillo = null; if (clave) vista(clave) }
  // Capa 3: la tarjeta lleva a su página de la Ayuda.
  const tocar = () => { anillo = null; if (clave && esGuiaCapa3(clave)) verAyuda(clave); else cerrar() }

  $effect(() => {
    const k = clave
    if (!k) return
    let intentos = 0, antes = -Infinity
    let raf = requestAnimationFrame(function seguir(t) {
      raf = requestAnimationFrame(seguir)
      if (t - antes < SEGUIR_MS) return
      antes = t
      // data-guia puede llevar varias claves; vale el primero que se ve (en el Motor, la pestaña en la PC y la tarjeta en el celular).
      const el = [...document.querySelectorAll(`[data-guia~="${k}"]`)].find((e) => e.getBoundingClientRect().width > 0)
      const r = el?.getBoundingClientRect()
      if (!el || !r) {
        anillo = null
        if (++intentos <= BUSCAR) return
        // Capa 3: si no está lo que señala, la tarjeta sale igual arriba al medio (sin contorno); las demás no vuelven.
        if (!esGuiaCapa3(k)) return cerrar() // no está en pantalla (otra pestaña de la tienda)
        anillo = { x: innerWidth / 2, y: 72, w: 0, h: 0, c: '#ff8a3d', suelto: true }
        return
      }
      if (el !== objetivo) { objetivo = el; el.scrollIntoView({ block: 'nearest' }) }
      const c = getComputedStyle(el).getPropertyValue('--c').trim() || (esGuiaCapa3(k) ? '#ff8a3d' : esGuiaCapa2(k) ? 'var(--hielo)' : 'var(--tinta)')
      anillo = { x: r.left, y: r.top, w: r.width, h: r.height, c }
      poner(el)
    })
    const plazo = setTimeout(cerrar, esGuiaCapa3(k) ? DURA_C3 : DURA)
    // Un clic en el texto, en lo señalado o en cualquier otro control lo cierra; un clic en la pila (puñados) no.
    const desde = performance.now()
    const clic = (e: PointerEvent) => {
      const n = e.target as Element
      if (performance.now() - desde > LEER_MS && !rotulo?.contains(n) && n.closest(CONTROLES)) return cerrar()
      if (objetivo?.contains(n) || (rotulo?.contains(n) && !esGuiaCapa3(k))) cerrar() // la de la Capa 3 se toca para ir a la Ayuda
    }
    addEventListener('pointerdown', clic, true)
    return () => { cancelAnimationFrame(raf); clearTimeout(plazo); removeEventListener('pointerdown', clic, true); objetivo = null }
  })
  const texto = $derived(clave ? (txt.guia.indicador[clave] ?? txt.guia.auto) : '')
</script>

{#if anillo && clave}
  {#key clave}
    {#if !anillo.suelto}<div class="anillo" class:quieto={quieto()} aria-hidden="true" style:--c={anillo.c}
      style:translate="{anillo.x - 6}px {anillo.y - 4}px" style:width="{anillo.w + 12}px" style:height="{anillo.h + 8}px"></div>{/if}
    {#if esGuiaCapa3(clave)}
      <button class="rotulo c2" bind:this={rotulo} style:--c={anillo.c} aria-label="{texto} · {txt.guia.verAyuda}" onclick={tocar}>
        {texto}<span class="mas">{txt.guia.verAyuda} →</span>
      </button>
    {:else}
      <button class="rotulo" bind:this={rotulo} style:--c={anillo.c} aria-label="{texto} · {txt.guia.cerrar}" onclick={cerrar}>
        {texto}
      </button>
    {/if}
  {/key}
{/if}

{#if a && t}
  <div class="tip" class:hielo={t.hielo} id="ayuda-tip" role="tooltip" bind:this={caja}>
    <p class="titulo">{t.titulo}</p>
    <p>{t.que}</p>
    {#if t.ahora}<p class="ahora num">{t.ahora}</p>{/if}
    {#if t.prox}<p class="prox num">{t.prox}</p>{/if}
    {#if t.desglose}<p class="desglose num">{t.desglose}</p>{/if}
  </div>
{/if}

<style>
  .tip, .anillo, .rotulo { position: fixed; left: 0; top: 0; z-index: 30; }

  .tip {
    width: max-content; max-width: min(19rem, calc(100vw - 1.5rem)); padding: 0.625rem 0.875rem 0.625rem 0.75rem;
    border-left: 2px solid color-mix(in srgb, var(--acento, var(--ambar)) 70%, transparent);
    background: var(--fondo); pointer-events: none;
    font-size: 0.8125rem; line-height: 1.45; color: var(--tenue); animation: fundido 0.15s ease-out;
  }
  .tip p { margin: 0; text-wrap: pretty; }
  .tip .titulo { margin-bottom: 0.25rem; font-size: 0.9375rem; font-weight: 600; color: var(--tinta); }
  .tip .ahora { margin-top: 0.375rem; color: var(--tinta); }
  .tip .prox { color: var(--acento, var(--ambar)); }
  .tip .desglose { margin-top: 0.375rem; padding-top: 0.375rem; border-top: 1px solid rgb(255 255 255 / 0.08); color: var(--tinta); }
  /* Capa 2 (estilo de hielo de la sesión 3): raya fría en vez de ámbar. */
  .tip.hielo { border-left-color: var(--hielo); }
  .tip.hielo .prox { color: var(--hielo); }

  /* El indicador: un contorno fino que respira alrededor de lo nuevo, y una línea de texto al lado. */
  .anillo {
    border: 1px solid var(--c); border-radius: 4px; pointer-events: none;
    box-shadow: 0 0 0.75rem color-mix(in srgb, var(--c) 45%, transparent), inset 0 0 0.75rem color-mix(in srgb, var(--c) 15%, transparent);
    animation: respirar 1.8s ease-in-out infinite, fundido 0.4s ease-out;
  }
  .anillo.quieto { animation: fundido 0.4s ease-out; }
  .rotulo {
    max-width: min(17rem, calc(100vw - 1.5rem)); padding: 0.375rem 0.75rem; border: 0; border-left: 2px solid var(--c);
    background: rgb(7 8 15 / 0.96); color: var(--tinta); font: inherit; font-size: 0.875rem; line-height: 1.4;
    text-align: left; text-wrap: pretty; cursor: var(--mano, pointer); animation: fundido 0.4s ease-out;
  }
  /* Capa 3: una tarjeta de basalto con brasa; abajo, a dónde lleva. */
  .rotulo.c2 { display: grid; gap: 0.3rem; max-width: min(19rem, calc(100vw - 1.5rem)); padding: 0.55rem 0.8rem; background: linear-gradient(180deg, color-mix(in srgb, var(--ce-1, #26160f) 95%, transparent), rgb(18 11 8 / 0.95)); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--br-7, #ff823c) 35%, transparent); }
  .rotulo .mas { font-size: 0.75rem; color: var(--br-8, #ffb27a); }
  @keyframes respirar { 50% { opacity: 0.35; } }
  @keyframes fundido { from { opacity: 0; } }
</style>
