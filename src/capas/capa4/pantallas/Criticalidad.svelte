<script lang="ts">
  // Capa 4 (beta): la Criticalidad (docs/capa4/endgame.md y arte.md). Un solo instrumento con una sola escala, la del tamaño: a la izquierda, el
  // papel del Sismógrafo corriendo; a la derecha, cuántas van de cada tamaño. La ley de potencia sigue derecho hasta la zona de las gigantes.
  import { untrack } from 'svelte'
  import type { Attachment } from 'svelte/attachments'
  import '../../../ui/hielo.css'
  import '../render/vacio.css'
  import { CFG4, MEJORAS_CRITICALIDAD, autoActivo, cambiarPapel, faltaGigante, masaGigantes, papelLleno, papelTope, ritmoGigantes, tNucleo, tamano, tieneElemento } from '../../../core'
  import { POR_DECADA } from '../../../guardado/historial'
  import { txt } from '../../../strings'
  import { quieto } from '../../../ui/ajustes.svelte'
  import { formato, formatoMult } from '../../../ui/formato'
  import { geoPila, juego } from '../../../ui/juego.svelte'
  import * as sonido from '../../../ui/sonido'
  import { css, cuerpoNegro } from '../render/color'
  import { Sismo, ajuste } from '../render/sismo'
  import { papel, tokens } from '../render/tokens'
  import Cabecera, { ALTO_BAJO, esBajo } from './Cabecera.svelte'
  import MejorasMasa from './MejorasMasa.svelte'

  const v = txt.vacio, t = v.criticalidad, K = CFG4.criticalidad
  const s = $derived(juego.s)
  const T = $derived(tNucleo(s))
  const c = $derived(s.estrella.criticalidad)
  const solo = $derived(autoActivo(s, 'papel'))
  const lleno = $derived(papelLleno(s) && !solo)
  const falta = $derived(faltaGigante(s))
  const viene = $derived(tieneElemento(s, 'Cr') && falta <= K.aviso_s)
  function cambiar() {
    juego.s = cambiarPapel(juego.s)
    sonido.compra('other')
  }

  // ---------- el instrumento ----------
  let W = $state(0), H = $state(0), alto = $state(0), panel = $state<HTMLElement>()
  const vertical = $derived(W < H && W <= 1100)
  const caja = $derived.by(() => { // el rectángulo libre entre la cabecera, la barra y el panel
    void alto
    const y0 = esBajo(W, H) ? ALTO_BAJO + 6 : 200
    return vertical ? { x: 16, y: y0, w: W - 32, h: (panel?.offsetTop ?? H) - y0 - 12 } : { x: 112, y: 192, w: (panel?.offsetLeft ?? W) - 112 - 48, h: H - 192 - 40 }
  })
  const DECADAS = Math.log10(K.desde * K.max), GIGANTE = Math.log10(K.desde)
  const VENTANA = 20, POR_S = 8, DECAE = 0.12 // segundos de papel, granos por segundo y constante de caída de la aguja
  const PREVIAS = 4000 // avalanchas con las que arranca el conteo: en un segundo ya se lee la recta

  const instrumento: Attachment<HTMLCanvasElement> = (el) => {
    const ctx = el.getContext('2d')!, sismo = new Sismo(geoPila())
    const traza: [number, number][] = [], golpes: [number, number][] = []
    let id = 0, espera = 0, antes = performance.now(), reloj = 0, aguja = 0, debe = 0, junta = 0, n = untrack(() => c.n) // si no, cada cambio de la partida rehace el papel
    const paso = (dt: number) => {
      reloj += dt
      aguja *= Math.exp(-dt / DECAE)
      for (debe += dt * POR_S; debe >= 1; debe--) aguja = Math.max(aguja, Math.log10(1 + sismo.grano()))
      traza.push([reloj, aguja])
      while (traza[0][0] < reloj - VENTANA) traza.shift()
      while (golpes.length && golpes[0][0] < reloj - VENTANA) golpes.shift()
    }
    const cuadro = (ms: number) => {
      if (juego.panel) return void (espera = window.setTimeout(() => (id = requestAnimationFrame(cuadro)), 250)) // tapada: nada
      id = requestAnimationFrame(cuadro)
      if (ms - antes < (quieto() && sismo.total >= PREVIAS ? 240 : 31)) return // el conteo inicial, siempre rápido: a 4 cuadros por segundo tarda hasta 40 s
      const dt = Math.min(0.25, (ms - antes) / 1000)
      antes = ms
      const fin = performance.now() + 7
      while (sismo.total < PREVIAS && performance.now() < fin) sismo.grano()
      if (sismo.total >= PREVIAS) {
        if (!traza.length) while (reloj < VENTANA) paso(1 / 30) // el papel ya venía corriendo
        for (; n < c.n; n++) if (!lleno || c.papel) { golpes.push([reloj, GIGANTE + Math.log10(tamano(n))]); aguja = GIGANTE + Math.log10(tamano(n)) }
        if (!lleno) { // lleno, la aguja se queda quieta. Con Reducir movimiento el papel avanza de a 2 s
          junta += dt
          if (!quieto() || junta >= 2) { for (; junta > 1e-6; junta -= 1 / 30) paso(Math.min(junta, 1 / 30)) ; junta = 0 }
        }
      }
      dibujar()
    }
    function dibujar() {
      const dpr = devicePixelRatio, w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) { el.width = Math.round(w * dpr); el.height = Math.round(h * dpr) }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const p = papel(T), tinta = css(p, 0.95), media = css(p, 0.66), linea = css(p, 0.38), fina = css(p, 0.13), luz = css(cuerpoNegro(T))
      const pie = 26, eje = vertical ? 46 : 64, xm = Math.round((w - eje) * (vertical ? 0.6 : 0.66)), xh = xm + eje, base = h - pie, y = (d: number) => base - (d / DECADAS) * (base - 8)
      const raya = (x0: number, y0: number, x1: number, y1: number, color: string, g = 1) => { ctx.strokeStyle = color; ctx.lineWidth = g; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke() }
      ctx.font = "13px 'Lekton', ui-monospace, monospace"
      // La escala, una sola para los dos: cada raya es diez veces más derrumbes.
      for (let d = 0; d <= DECADAS; d++) {
        const Y = Math.round(y(d)) + 0.5
        raya(0, Y, xm, Y, d ? fina : linea); raya(xh, Y, w, Y, d ? fina : linea)
        ctx.fillStyle = media; ctx.textAlign = 'center'; ctx.fillText(formato(10 ** d), xm + eje / 2, Math.min(base, Math.max(13, Y + 4)))
      }
      ctx.setLineDash([5, 5]); raya(0, y(GIGANTE), xm, y(GIGANTE), luz); raya(xh, y(GIGANTE), w, y(GIGANTE), luz); ctx.setLineDash([])
      ctx.fillStyle = luz; ctx.textAlign = 'left'; ctx.fillText(t.zona, 0, Math.min(y(DECADAS) + 15, y(GIGANTE) - 5))
      // El papel: una marca por segundo, que corre con él.
      const X = (r: number) => xm - ((reloj - r) / VENTANA) * xm
      for (let r = Math.ceil(reloj - VENTANA); r <= reloj; r++) if (r >= 0) raya(X(r), base, X(r), base + (r % 5 ? 4 : 8), linea)
      ctx.fillStyle = media; ctx.fillText(t.ventana(VENTANA), 0, h - 5)
      ctx.lineJoin = 'round'; ctx.strokeStyle = tinta; ctx.lineWidth = 1.25; ctx.beginPath()
      traza.forEach(([r, a], i) => (i ? ctx.lineTo(X(r), y(a)) : ctx.moveTo(X(r), y(a))))
      ctx.stroke()
      ctx.fillStyle = tinta; ctx.beginPath(); ctx.moveTo(xm + 1, y(aguja)); ctx.lineTo(xm + 9, y(aguja) - 4); ctx.lineTo(xm + 9, y(aguja) + 4); ctx.fill()
      for (const [r, a] of golpes) {
        raya(X(r), base, X(r), y(a), luz, 2)
        ctx.fillStyle = luz; ctx.beginPath(); ctx.moveTo(X(r), y(a) - 5); ctx.lineTo(X(r) + 5, y(a)); ctx.lineTo(X(r), y(a) + 5); ctx.lineTo(X(r) - 5, y(a)); ctx.fill()
      }
      // Cuántas van de cada tamaño, también en log, y la ley: una recta que sigue hasta las gigantes.
      const { casillas } = sismo, tope = Math.log10(Math.max(10, ...Array.from(casillas, (k) => k || 0))) * 1.08, x = (l: number) => xh + (Math.max(0, l) / tope) * (w - xh)
      ctx.fillStyle = linea
      casillas.forEach((k, i) => { if (k) ctx.fillRect(xh, y((i + 1) / POR_DECADA) + 1, Math.max(2, x(Math.log10(k)) - xh), y(i / POR_DECADA) - y((i + 1) / POR_DECADA) - 2) })
      if (sismo.total >= PREVIAS / 4) { const a = ajuste(casillas, K.exp); raya(x(a), y(0), x(a - K.exp * DECADAS), y(DECADAS), luz, 1.5) }
      ctx.fillStyle = media; ctx.textAlign = 'right'; ctx.fillText(t.cuantas(sismo.total.toLocaleString(txt.locale)), w, h - 5)
    }
    id = requestAnimationFrame(cuadro)
    return () => { cancelAnimationFrame(id); clearTimeout(espera) }
  }
</script>

<main class="capa4" style={tokens(T)} aria-label={v.pantallas.criticalidad} bind:clientWidth={W} bind:clientHeight={H}>
  {#if W}<div class="instrumento" role="img" aria-label={t.escena} style="left:{caja.x}px;top:{caja.y}px;width:{caja.w}px;height:{caja.h}px"><canvas {@attach instrumento}></canvas></div>{/if}

  <Cabecera datos={[[v.masa, Math.floor(s.estrella.masa).toLocaleString(txt.locale), 'masa'], [t.vuelta, txt.mult(formatoMult(masaGigantes(s))), 'gigantes']]} />

  <section class="placa vacio panel" bind:this={panel} bind:clientHeight={alto} aria-label={v.pantallas.criticalidad}>
    <p class="que">{t.que(formato(K.desde))}</p>
    <dl>
      <div data-guia="c4_sismo"><dt>{t.gigantes} <b class:luz={viene}>{viene ? t.viene(txt.reloj(falta)) : t.cada(txt.reloj(1 / ritmoGigantes(s)))}</b></dt><dd>{t.ley(formatoMult(10 ** -K.exp))}</dd></div>
      <div data-guia="c4_papel">
        <dt>{t.papel} <b>{solo ? t.continuo : t.van(c.papel, papelTope(s))}</b></dt>
        {#if !solo}
          <dd class:luz={lleno}>{lleno ? t.lleno : t.papelQue}</dd>
          <button class="gema vacio" aria-disabled={!c.papel} onclick={cambiar}>{t.nuevo}</button>
        {/if}
      </div>
    </dl>
    <MejorasMasa claves={MEJORAS_CRITICALIDAD} />
  </section>
</main>

<style>
  main { position: fixed; inset: 0; z-index: 4; overflow: hidden; background: var(--c4-fondo), #000; color: var(--c4-tinta); font-size: 1rem; line-height: 1.3; font-variant-numeric: tabular-nums; animation: entrar 0.3s ease-out; }
  main :global(:focus-visible) { outline: 2px solid var(--c4-estrella); outline-offset: 2px; }
  @keyframes entrar { from { opacity: 0; } }
  .instrumento { position: absolute; pointer-events: none; }
  canvas { display: block; width: 100%; height: 100%; }
  p, dl, dd { margin: 0; }
  .panel { --f: 1.1rem; position: absolute; right: 2rem; top: 7rem; width: 23.5rem; box-sizing: border-box; display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; padding: 1.1rem 1.35rem 1.35rem; font-size: 0.9375rem; color: var(--c4-media); }
  dl { display: grid; gap: 0.9rem; }
  dt { display: flex; justify-content: space-between; gap: 0.75rem; color: var(--c4-tinta); font-weight: 600; }
  dt b { white-space: nowrap; font-weight: 400; color: var(--c4-media); }
  .luz, dt b.luz { color: var(--c4-estrella); }
  dl .gema { width: 100%; margin-top: 0.5rem; padding-block: 0.5rem; }
  @media (orientation: portrait) and (max-width: 1100px) {
    .panel { --f: 0.8rem; left: 0.5rem; right: 0.5rem; top: auto; bottom: calc(var(--nav) + 0.5rem); width: auto; gap: 0.5rem; padding: 0.6rem 1rem 0.75rem; font-size: 0.875rem; }
    dl { gap: 0.4rem; }
    dl .gema { margin-top: 0.3rem; }
  }
  /* Vertical y bajo (360×640, o un celular con la barra del navegador): */
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    .que { display: none; } /* lo dice la guía */
  }
</style>
