<script lang="ts">
  import { untrack } from 'svelte'
  // SPEC_CAPA1 §7.4 y correcciones, bloque 11: la pantalla de los Estratos. El embudo en 2D (render/estratosLienzo.ts, con su
  // física en un worker que solo vive mientras esta pantalla está abierta) y al costado la ficha del estrato elegido.
  import Decimal from 'break_infinity.js'
  import {
    CFG2, CFG3, ESTRATOS, autoDisponible, MEJORAS_HORNO, abrirEstrato, costoAbrir, costoHorno, costoMejora, cristalesDe, densidad, hayEstratos,
    hornoEncendido, lleno, mejorarEstrato, mejorarHorno, presion, presionEstrato, puedeAbrir, puedeMejorar, puedeMejorarHorno, templadoX, tieneFuego, tiroX,
    vidrioPorSegundo, type MejoraEstrato, type MejoraHorno, PIEZAS, autoActivo, comprarPieza, opticaCargas, costoPieza, fuerzaEspejo, nivelOptica, piezaAbierta,
    prismaX, puedeComprarPieza, type PiezaOptica,
  } from '../../../core'
  import { EstratosLienzo } from '../render/estratosLienzo'
  import { paletaArena, tintasCielo } from '../../../ui/cielo.svelte'
  import { txt } from '../../../strings'
  import { quieto } from '../../../ui/ajustes.svelte'
  import { ayuda, type Tip } from '../../../ui/ayudas.svelte'
  import { velocidadEstrato } from '../../../ui/desglose'
  import { formato, formatoMult } from '../../../ui/formato'
  import { geoPila, juego, nombreAuto } from '../../../ui/juego.svelte'
  import { mantener } from '../../../ui/mantener'
  import * as sonido from '../../../ui/sonido'
  import PiezaOpticaDibujo from '../../capa3/pantallas/PiezaOptica.svelte'

  const E = CFG2.estratos
  const t = txt.cristal.estratos
  const h = txt.fuego.horno
  /** Los autocompradores de la ficha (los mismos interruptores que Automatización). */
  const AUTOS_ESTRATOS = ['estratos_perm', 'estratos_pres']
  const HM = CFG3.horno.mejoras
  /** Capa 3: el estrato 9 (el Horno) se elige como uno más, debajo del 8. */
  const FONDO = ESTRATOS
  const conHorno = $derived(tieneFuego(juego.s, 'estratos'))
  /** Lo que da cada mejora del Horno en el nivel L (para "×a → ×b"). */
  const conNivel = (k: MejoraHorno, L: number) => ({ ...juego.s, fuego: { ...juego.s.fuego, horno: { ...juego.s.fuego.horno, [k]: L } } })
  // Tiro: lo que acelera Calentar (el Temple); Recocido (ex Templado): las reliquias, ya con el Temple.
  const valorHorno = (k: MejoraHorno, L: number) =>
    k === 'temperatura' ? HM.temperatura.x ** L : k === 'tiro' ? tiroX(conNivel(k, L)) : k === 'crisol' ? CFG3.fundicion.M_B + HM.crisol.suma * L
      : k === 'calor_latente' ? HM.calor_latente.K * L : templadoX(conNivel(k, L))
  const efectoHorno = (k: MejoraHorno, L: number) => {
    const f = k === 'calor_latente' ? formato : formatoMult // los K, enteros
    return h.efectos[k](f(valorHorno(k, L)), f(valorHorno(k, L + 1)))
  }
  // Pulido fase 6: la Óptica, debajo de las mejoras del Horno. Lo que da cada pieza en el nivel L (para "×a → ×b").
  const o = txt.fuego.optica
  const OP = CFG3.pulido.optica
  const conPieza = (p: PiezaOptica, L: number) => ({ ...juego.s, fuego: { ...juego.s.fuego, optica: { ...juego.s.fuego.optica, [p]: L - opticaCargas(juego.s, p) } } }) // L: el nivel que rinde (con las cargas 4)
  const valorPieza = (p: PiezaOptica, L: number) =>
    p === 'lupa' ? 1 + OP.lupa.x * Math.sqrt(L) : p === 'prisma' ? prismaX(conPieza(p, L)) : p === 'espejo' ? fuerzaEspejo(conPieza(p, L)) : 1 - OP.lente.q ** L
  const efectoPieza = (p: PiezaOptica, L: number) => o.efectos[p](formatoMult(valorPieza(p, L)), formatoMult(valorPieza(p, L + 1)), formatoMult(1 - OP.lupa.otros))
  function costoTexto(p: PiezaOptica) {
    const c = costoPieza(s, p)
    return [formato(Decimal.pow10(c.vidrioLog10), true), c.brasas ? o.brasas(formato(c.brasas)) : '', c.esquirlasLog10 !== null ? o.esquirlas(formato(10 ** c.esquirlasLog10, true)) : '']
      .filter(Boolean).join(' · ')
  }
  const abrePieza = (p: PiezaOptica) =>
    p === 'lupa' ? o.abre.lupa(formato(CFG3.pulido.temple.umbrales[0])) : o.abre[p]?.(txt.fuego.nombres[p === 'espejo' ? 'ruptura' : 'frio']) ?? ''
  function estadoPieza(p: PiezaOptica) {
    if (!nivelOptica(s, p)) return ''
    const sector = txt.fuego.motor.sectores[s.fuego.lupa]
    if (p === 'lupa') return autoActivo(s, 'lupa') ? o.lupaSola(sector) : o.lupaEn(sector)
    if (p === 'espejo') return s.fuego.espejo ? o.espejoEn(txt.fuego.nombres[s.fuego.espejo]) : o.espejoSuelto
    return ''
  }
  const s = $derived(juego.s)
  const alternarAuto = (k: string) => (juego.s = { ...juego.s, auto: { ...juego.s.auto, [k]: !juego.s.auto[k] } })
  const cuesta = (c: Decimal) => txt.cristal.red.costo(formato(c, true))
  const SUMA: Record<MejoraEstrato, number> = { perm: E.permeabilidad.suma_gamma, pres: E.presion.suma_w }
  function hacer(n: typeof juego.s) {
    if (n === juego.s) return
    juego.s = n
    sonido.compra('other')
  }
  /** Para comprar manteniendo apretado: false si no compró (sin Cristales), así se corta. */
  const mejorar = (que: MejoraEstrato) => () => {
    const n = mejorarEstrato(juego.s, que, foco)
    if (n === juego.s) return false
    hacer(n)
    return true
  }
  /** El estrato no puede pasar al de arriba menos la separación: está al tope. */
  const frenado = (k: number) => k > 0 && lleno(s, k) // con la separación de Capilaridad
  const gamma = (k: number) => velocidadEstrato(s, k).gamma
  const porMinuto = (g: number) => formatoMult(10 ** (g * 60))
  // Bloque 7: lo que vale la Presión, ya elevada a la Densidad (así actúa en cada derrumbe).
  const d = $derived(formatoMult(densidad(s)))
  const vale = (p: number) => formato(Decimal.pow10(p * densidad(s)))
  const factores = (k: number) => velocidadEstrato(s, k).factores.filter((f) => Math.abs(f.x - 1) > 1e-9)
  const tipAporte = (k: number): Tip => ({
    titulo: t.aporte, que: t.aporteQue, hielo: true,
    desglose: t.aporteCuenta(formatoMult(presionEstrato(juego.s, k)), formatoMult(densidad(juego.s)), formato(Decimal.pow10(presionEstrato(juego.s, k) * densidad(juego.s)))),
  })
  const tipVelocidad = (): Tip => ({
    titulo: t.velocidad, que: t.velocidadQue, hielo: true, ahora: t.ritmo(porMinuto(gamma(foco))),
    desglose: factores(foco).map((f) => `${txt.factor[f.id]} ×${formatoMult(f.x)}`).join(' · ') || undefined,
  })

  let canvas = $state<HTMLCanvasElement>()
  let lienzo = $state.raw<EstratosLienzo>()
  let foco = $state(untrack(() => (juego.horno && conHorno ? FONDO : 0))) // al entrar desde una conexión al Horno
  $effect(() => { juego.horno = foco === FONDO })
  const abierto = $derived(foco < s.estratos.abiertos)
  const colores = $derived(paletaArena())
  const geo = $derived(geoPila())

  $effect(() => {
    if (!canvas) return
    const l = new EstratosLienzo(canvas, colores, geo)
    l.alFoco = (k) => (foco = k)
    if (import.meta.env.DEV) Object.assign(window, { estratosLienzo: l }) // para medir desde la consola
    lienzo = l
    return () => {
      l.destruir()
      if (import.meta.env.DEV) Object.assign(window, { estratosLienzo: undefined })
      lienzo = undefined
    }
  })
  $effect(() => lienzo?.paleta(colores))
  $effect(() => lienzo?.tapar(juego.panel !== null))
  $effect(() => lienzo?.vestir(...tintasCielo()))
  $effect(() => {
    const n = s.estratos.abiertos, ocho = Array.from({ length: ESTRATOS }, (_, k) => k)
    // Lo lleno que se ve cada bandeja: crece con los granos (s_k en log10) y está llena al tope. Es visual, no balance.
    const objetivo = ocho.map((k) => (k >= n ? 0 : frenado(k) ? 1 : Math.min(0.9, s.estratos.s[k] / (s.estratos.s[k] + 6))))
    lienzo?.poner({
      abiertos: n, objetivo, foco, quieta: quieto(), sePuedeAbrir: puedeAbrir(s),
      // el chorro de la pila: más grueso con más velocidad, con tope
      chorro: n ? Math.min(5, 0.6 + Math.log2(1 + gamma(0) / E.gamma_log10_por_s) * 0.8) : 0,
      tope: ocho.map(frenado),
      numeros: ocho.map((k) => String(k + 1)),
      derecha: ocho.map((k) => (k < n ? `×${vale(presionEstrato(s, k))}` : t.roca(k + 1, formato(cristalesDe(E.abrir_log10[k]), true)))),
      horno: hornoEncendido(s), hornoTexto: conHorno ? h.ritmo(formatoMult(vidrioPorSegundo(s))) : '',
    })
  })

  const ultimo = $derived(conHorno ? FONDO : ESTRATOS - 1)
  function ir(k: number) { foco = Math.max(0, Math.min(ultimo, k)) }
  function tecla(e: KeyboardEvent) {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    ir(foco + d)
  }
  const efecto = (que: MejoraEstrato, n: number) =>
    (que === 'perm' ? t.permEfecto : t.presEfecto)(formatoMult(1 + SUMA[que] * n), formatoMult(1 + SUMA[que] * (n + 1)))
</script>

<section class="estratos" aria-label={txt.cristal.pantallas.estratos}>
  {#if !hayEstratos(s)}
    <p>{t.cerrado}</p>
  {:else}
    <p class="total num">{t.total(formatoMult(presion(s)), d, vale(presion(s)))}</p>
    <div class="vista">
      <div class="escena">
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <canvas bind:this={canvas} tabindex="0" aria-label={t.escena} onkeydown={tecla}></canvas>
      </div>
      <aside class="ficha placa grietas" data-guia="c3_horno" aria-live={foco === FONDO ? 'off' : 'polite'}><!-- el Vidrio sube en cada cuadro: no se anuncia -->
        <header>
          <button class="gema paso" aria-label={t.arriba} title={t.arriba} disabled={foco === 0} onclick={() => ir(foco - 1)}>↑</button>
          {#key foco}<h2 class:brasa={foco === FONDO}>{foco === FONDO ? h.titulo : t.estrato(foco + 1)}</h2>{/key}
          <button class="gema paso" aria-label={t.abajo} title={t.abajo} disabled={foco >= ultimo} onclick={() => ir(foco + 1)}>↓</button>
        </header>
        {#if foco === FONDO && conHorno}
          <dl class="num">
            <div><dt>{h.vidrio}</dt><dd class="brasa">{formato(s.fuego.vidrio)}</dd></div>
            <div><dt>{h.porSegundo}</dt>
              {#if hornoEncendido(s)}<dd>{formatoMult(vidrioPorSegundo(s))}</dd>{:else}<small>{h.apagado}</small>{/if}</div>
          </dl>
          <ul class="horno">
            {#each MEJORAS_HORNO as k (k)}
              {@const L = s.fuego.horno[k]}
              <li><button class="compra gema fuego hm" aria-disabled={!puedeMejorarHorno(s, k)} onclick={() => hacer(mejorarHorno(juego.s, k))}
                aria-label={h.mejorar(h.nombres[k], formato(costoHorno(s, k), true))}>
                <b>{h.nombres[k]}<span class="nv">{t.nv(L)}</span></b><span class="costo num">{formato(costoHorno(s, k), true)}</span>
                <small class="num">{efectoHorno(k, L)}</small>
              </button></li>
            {/each}
            <li class="optica" data-guia="c3_optica"><h3>{o.titulo}</h3><small>{o.que}</small></li>
            {#each PIEZAS as p (p)}
              {@const L = nivelOptica(s, p)}
              {@const abierta = piezaAbierta(s, p)}
              <li class="pieza-optica" class:cerrada={!abierta}>
                {#if abierta}
                  <button class="compra gema fuego hm op" aria-disabled={!puedeComprarPieza(s, p)} onclick={() => hacer(comprarPieza(juego.s, p))}
                    aria-label={o.mejorar(o.nombres[p], costoTexto(p))}>
                    <PiezaOpticaDibujo {p} />
                    <b>{o.nombres[p]}<span class="nv">{t.nv(L)}</span></b><span class="costo num">{costoTexto(p)}</span>
                    <small class="num">{efectoPieza(p, L)}</small>
                    {#if estadoPieza(p)}<small class="donde">{estadoPieza(p)}</small>{/if}
                  </button>
                {:else}
                  <div class="hm op"><PiezaOpticaDibujo {p} apagada /><b>{o.nombres[p]}</b><small>{abrePieza(p)}</small></div>
                {/if}
              </li>
            {/each}
          </ul>
        {:else if abierto}
          <dl class="num">
            <div>
              <dt>{t.granos}</dt>
              <dd>{formato(Decimal.pow10(s.estratos.s[foco]))}</dd>
              <small class:tope={frenado(foco)}>{frenado(foco) ? t.tope : t.ritmo(porMinuto(gamma(foco)))}</small>
            </div>
            <div use:ayuda={() => tipAporte(foco)}>
              <dt>{t.aporte}</dt><dd class="hielo">×{vale(presionEstrato(s, foco))}</dd>
              <small>+{formatoMult(presionEstrato(s, foco))}</small>
            </div>
          </dl>
          <!-- siempre presente y con alto reservado: la ficha no cambia de tamaño cuando cambian los factores -->
          <div class="desglose num" use:ayuda={tipVelocidad}>
            <span>{t.velocidad}</span>
            <ul>{#each factores(foco) as f}<li>{txt.factor[f.id]} <b>×{formatoMult(f.x)}</b></li>{/each}</ul>
          </div>
          <!-- Las dos mejoras no se ven iguales: Permeabilidad es una gema de hielo con gotas; Presión, una placa de prensa. -->
          <button class="mejora gema perm" aria-disabled={!puedeMejorar(s, 'perm', foco)} use:mantener={mejorar('perm')}>
            <svg class="ic" viewBox="-12 -12 24 24" aria-hidden="true">
              <path d="M-4-10c-2.6 3.6-4 5.8-4 7.6a4 4 0 0 0 8 0c0-1.8-1.4-4-4-7.6Z" class="g1"/>
              <path d="M5-3c-1.8 2.5-2.8 4-2.8 5.3a2.8 2.8 0 0 0 5.6 0C7.8 1 6.8-.5 5-3Z" class="g2"/>
              <path d="M-3 5.5c-1.2 1.6-1.8 2.6-1.8 3.4a1.8 1.8 0 0 0 3.6 0c0-.8-.6-1.8-1.8-3.4Z" class="g3"/>
              <path d="M-5.6-3.4a2 2 0 0 0 1 1.9" class="brillo"/>
            </svg>
            <span class="txt"><b>{t.perm}<span class="nv">{t.nv(s.estratos.perm[foco])}</span></b>
              <small class="num">{efecto('perm', s.estratos.perm[foco])}</small><small class="num">{t.permQue(formatoMult(SUMA.perm))}</small></span>
            <span class="costo num">{formato(costoMejora(s, 'perm', foco), true)}</span>
          </button>
          <button class="mejora prensa" aria-disabled={!puedeMejorar(s, 'pres', foco)} use:mantener={mejorar('pres')}>
            <svg class="ic" viewBox="-12 -12 24 24" aria-hidden="true">
              <path d="M-9-10H9M0-10v6M-3-8h6"/><rect x="-7" y="-4" width="14" height="3" class="placa-ic"/>
              <path d="M-9 2h18M-9 5.5h18M-9 9h18" class="capas-ic"/><path d="M-10-10v20M10-10v20" class="columnas"/>
            </svg>
            <span class="txt"><b>{t.pres}<span class="nv">{t.nv(s.estratos.pres[foco])}</span></b>
              <small class="num">{efecto('pres', s.estratos.pres[foco])}</small><small class="num">{t.presQue(formatoMult(SUMA.pres))}</small></span>
            <span class="costo num">{formato(costoMejora(s, 'pres', foco), true)}</span>
          </button>
          {#if autoDisponible(s, AUTOS_ESTRATOS[0])}
            <!-- Capa 3 (beta): acceso a los autocompradores de la Automatización (el mismo interruptor) -->
            <div class="autos">
              {#each AUTOS_ESTRATOS as k, i (k)}
                <button class="auto" style:--c={i ? 'var(--acento, var(--ambar))' : 'var(--hielo)'} role="switch" aria-checked={s.auto[k]} aria-label={txt.autoDe(nombreAuto(k))}
                  onclick={() => alternarAuto(k)}>{i ? t.pres : t.perm} · {s.auto[k] ? txt.auto : txt.manual}</button>
              {/each}
            </div>
          {/if}
        {:else if foco === s.estratos.abiertos}
          <button class="compra gema abrir" aria-disabled={!puedeAbrir(s)} onclick={() => hacer(abrirEstrato(juego.s))}>
            <span><b>{t.abrir}</b></span><small class="num">{cuesta(costoAbrir(s))}</small>
          </button>
        {:else}
          <p>{t.sinAbrir} · {cuesta(cristalesDe(E.abrir_log10[foco]))}</p>
        {/if}
      </aside>
    </div>
    <p class="que">{foco === FONDO ? h.que : t.que}</p>
  {/if}
</section>

<style>
  .estratos { display: grid; grid-template-rows: auto minmax(0, 1fr) auto; height: 100%; min-height: 0; justify-items: center; gap: 0.75rem; padding: 1.25rem 0 0; animation: entrar 0.3s ease-out; }
  @keyframes entrar { from { opacity: 0; } }
  p { max-width: 38rem; margin: 0; color: var(--tenue); text-align: center; text-wrap: balance; }
  .total { color: var(--hielo); font-size: 1.25rem; font-weight: 600; }
  .vista { display: grid; grid-template-columns: minmax(0, 1fr) 22rem; gap: 2rem; width: min(100%, 72rem); min-height: 0; }
  .escena { position: relative; min-height: 0; overflow: hidden; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: var(--mano, pointer); outline-offset: -2px; }
  small { display: block; color: var(--apagado); font-size: 0.8125rem; }

  /* Tamaño fijo: lo de adentro cambia con cada Infinito (factores, renglones, cifras) y el panel no tiene que latir. */
  .ficha { --f: 1rem; display: grid; align-content: start; gap: 0.75rem; align-self: center; height: min(27rem, 100%); overflow: hidden; padding: 0.75rem 1.1rem 1.15rem; }
  dd, small { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .costo { white-space: nowrap; } /* el costo entero siempre; si falta lugar se corta el nombre */
  .mejora small { min-height: 1lh; }
  /* se compra manteniendo apretado: sin selección de texto ni menú del celu, sin zoom por doble toque */
  .mejora { touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
  .mejora small + small { white-space: normal; min-height: 2lh; } /* la fórmula: hasta dos renglones, siempre reservados */
  header {
    display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--fr-9, #9fe3f5) 30%, transparent), transparent) bottom / 100% 1px no-repeat;
  }
  /* El nombre y número del estrato elegido, con el color de su marco en la escena; al cambiar, aparece con un fundido corto. */
  h2 { margin: 0; font-size: 1.5rem; font-weight: 500; color: var(--hielo); text-shadow: 0 0 14px color-mix(in srgb, var(--fr-9, #9fe3f5) 45%, transparent); animation: entrar 0.26s ease-out; }
  :global(.reducir-movimiento) h2 { animation: none; }
  .paso { --b: 0.55rem; width: 2.75rem; height: 2.75rem; padding: 0; font-size: 1.25rem; }
  dl { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 0; }
  dt { font-size: 0.8125rem; color: var(--tenue); }
  dd { margin: 0.125rem 0 0; font-size: 1.5rem; font-weight: 600; letter-spacing: -0.02em; }
  dd.hielo { color: var(--hielo); }
  small.tope { color: var(--violeta); }
  .desglose { font-size: 0.75rem; color: var(--tenue); }
  /* dos renglones de factores, siempre reservados (si hay más, están todos en el tooltip) */
  .desglose ul { height: calc(2 * 1.45rem + 0.3rem); overflow: hidden; }
  .desglose ul { display: flex; flex-wrap: wrap; gap: 0.3rem; margin: 0.3rem 0 0; padding: 0; list-style: none; }
  .desglose li { height: 1.45rem; padding: 0.2rem 0.45rem; white-space: nowrap; background: color-mix(in srgb, var(--fr-9, #9fe3f5) 6%, transparent); clip-path: polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%); }
  .desglose b { font-weight: 600; color: var(--escarcha); }

  /* ícono | nombre y nivel | costo; debajo, el efecto y la fórmula a todo el ancho del texto */
  .mejora { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; column-gap: 0.7rem; width: 100%; font: inherit; font-size: 0.9375rem; text-align: left; }
  .mejora .txt { display: contents; }
  .mejora .ic { grid-row: 1 / span 3; }
  .mejora .txt > b { grid-column: 2; grid-row: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .mejora .nv { margin-left: 0.3rem; }
  .mejora .costo { grid-column: 3; grid-row: 1; }
  .mejora small { grid-column: 2 / span 2; }
  .mejora .txt b { font-weight: 600; }
  .mejora .nv { font-size: 0.8125rem; font-weight: 400; color: var(--tenue); }
  .mejora small { font-size: 0.75rem; }
  .ic { width: 1.9rem; height: 1.9rem; overflow: visible; fill: none; stroke-linejoin: round; stroke-linecap: round; }
  .costo { font-weight: 600; }
  .mejora[aria-disabled='true'] .costo { color: var(--apagado); }
  .mejora[aria-disabled='true'] .ic { opacity: 0.55; }

  /* Permeabilidad: gema de hielo (hielo.css) con gotas. */
  .perm { --c: var(--hielo); --b: 1rem; padding: 0.55rem 1.5rem; }
  .perm .ic { stroke: var(--hielo); stroke-width: 1.2; }
  .perm .g1 { fill: color-mix(in srgb, var(--fr-9, #9fe3f5) 22%, transparent); } .perm .g2 { fill: color-mix(in srgb, var(--fr-9, #9fe3f5) 14%, transparent); } .perm .g3 { fill: color-mix(in srgb, var(--fr-9, #9fe3f5) 10%, transparent); }
  .perm .brillo { stroke: var(--escarcha); opacity: 0.8; }
  .perm .costo { color: var(--hielo); }

  /* Presión: placa de prensa de metal, pesada, con remaches y borde de abajo grueso. */
  .prensa {
    position: relative; padding: 0.7rem 1rem 0.9rem; border: 0; color: var(--tinta); cursor: var(--mano, pointer);
    clip-path: polygon(0 7px, 7px 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 0 100%);
    background:
      radial-gradient(circle at 9px 13px, var(--ce-8, #d8b98a) 0 1.6px, var(--ce-3, #4a3a28) 2.2px, transparent 2.8px),
      radial-gradient(circle at calc(100% - 9px) 13px, var(--ce-8, #d8b98a) 0 1.6px, var(--ce-3, #4a3a28) 2.2px, transparent 2.8px),
      repeating-linear-gradient(90deg, rgb(255 255 255 / 0.018) 0 2px, transparent 2px 5px),
      linear-gradient(180deg, var(--ce-2, #33281c), var(--ce-1, #1b1610) 55%, #110d0a);
    box-shadow: inset 0 3px 0 color-mix(in srgb, var(--br-8, #ffb547) 55%, transparent), inset 0 4px 10px -4px color-mix(in srgb, var(--br-8, #ffb547) 35%, transparent), inset 0 -6px 0 #070504, inset 0 0 0 1px color-mix(in srgb, var(--br-8, #ffb547) 14%, transparent);
    transition: box-shadow 0.4s;
  }
  :global(:root.cielo) .prensa { background: linear-gradient(180deg, rgb(255 255 255 / 0.05), transparent 55%), #08090c; box-shadow: inset 0 1px 0 var(--c4-linea), inset 0 0 0 1px var(--c4-fina); }
  .prensa .ic { stroke: var(--acento, var(--ambar)); stroke-width: 1.3; }
  .prensa .placa-ic { fill: color-mix(in srgb, var(--br-8, #ffb547) 35%, transparent); }
  .prensa .capas-ic { stroke: var(--br-7, #c99a5b); opacity: 0.8; }
  .prensa .columnas { opacity: 0.5; }
  .prensa .costo { color: var(--acento, var(--ambar)); }
  .prensa:not([aria-disabled='true']):is(:hover, :focus-visible) { box-shadow: inset 0 3px 0 color-mix(in srgb, var(--br-8, #ffb547) 85%, transparent), inset 0 4px 14px -4px color-mix(in srgb, var(--br-8, #ffb547) 50%, transparent), inset 0 -6px 0 #070504, inset 0 0 0 1px color-mix(in srgb, var(--br-8, #ffb547) 22%, transparent); }
  .prensa:not([aria-disabled='true']):active { translate: 0 2px; }
  .prensa[aria-disabled='true'] { cursor: var(--flecha, default); filter: saturate(0.4) brightness(0.8); }

  /* Interruptores de los autocompradores de los estratos (como el "auto" de la tienda). */
  .autos { display: flex; justify-content: space-between; gap: 0.5rem; }
  .auto { min-height: 2rem; padding: 0 0.25rem; border: 0; background: none; color: var(--apagado); font: inherit; font-size: 0.75rem; cursor: pointer; }
  .auto::before { content: ''; display: inline-block; width: 0.375rem; height: 0.375rem; margin-right: 0.375rem; border: 1px solid currentColor; border-radius: 50%; vertical-align: 0.0625rem; }
  .auto[aria-checked='true'] { color: var(--c); }
  .auto[aria-checked='true']::before { background: currentColor; }
  .ficha:has(.autos) .mejora small + small { display: none; } /* lugar para los interruptores; la fórmula está en "Cómo funciona" */

  .compra { --b: 1.1rem; display: grid; gap: 0.15rem; min-height: 2.75rem; padding-block: 0.7rem; font-size: 0.9375rem; }
  .compra .num:last-child { color: var(--hielo); }
  .compra[aria-disabled='true'] .num:last-child { color: var(--apagado); }
  .abrir { min-height: 3.5rem; font-size: 1.0625rem; }
  .ficha p { text-align: left; }

  /* Capa 3: la ficha del Horno, en brasa. Las 5 mejoras en una lista que scrollea sola si no entra. */
  h2.brasa, dd.brasa { color: var(--br-8, #ffb070); }
  h2.brasa { text-shadow: 0 0 14px color-mix(in srgb, var(--br-7, #ff8c32) 50%, transparent); }
  ul.horno { display: grid; gap: 0.4rem; margin: 0; padding: 0; list-style: none; min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
  .hm { --b: 0.9rem; display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 0.6rem; width: 100%; min-height: 2.75rem; padding-block: 0.4rem; font: inherit; font-size: 0.875rem; text-align: left; }
  .hm b { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .hm .nv { margin-left: 0.3rem; font-size: 0.75rem; font-weight: 400; color: var(--tenue); }
  .hm .costo { color: var(--br-8, #ffb070); }
  .hm[aria-disabled='true'] .costo { color: var(--apagado); }
  .hm small { grid-column: 1 / span 2; font-size: 0.75rem; }
  /* La Óptica: el título como una veta de vidrio y cada pieza con su dibujo a la izquierda. */
  .optica { display: grid; gap: 0.1rem; margin-top: 0.35rem; padding-top: 0.5rem; border-top: 1px solid color-mix(in srgb, var(--ce-9, #ffd59a) 25%, transparent); }
  .optica h3 { margin: 0; font-size: 0.9375rem; font-weight: 600; color: var(--ce-9, #ffd59a); text-shadow: 0 0 10px color-mix(in srgb, var(--br-8, #ffc46b) 45%, transparent); }
  .optica small { font-size: 0.75rem; color: var(--tenue); }
  .op { grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; }
  .op :global(.pieza) { grid-row: 1 / span 3; }
  .op small { grid-column: 2 / span 2; }
  .op .costo { color: var(--ce-9, #ffd59a); }
  .op .donde { color: var(--ce-9, #ffd59a); }
  .cerrada .op { display: grid; column-gap: 0.6rem; min-height: 2.75rem; padding: 0.4rem 0.9rem; border: 1px dashed color-mix(in srgb, var(--ce-9, #ffd59a) 18%, transparent); border-radius: 0.5rem; font-size: 0.875rem; color: var(--apagado); }

  /* Ventanas bajas: la ficha se aprieta. */
  @media (max-height: 800px) and (min-width: 761px) {
    .estratos { gap: 0.5rem; padding-top: 0.75rem; }
    .total { font-size: 1.0625rem; }
    .ficha { gap: 0.55rem; height: min(26.5rem, 100%); }
    .que { display: none; } /* está en "Cómo funciona" */
    dd { font-size: 1.25rem; }
  }
  /* Móvil y ventanas angostas: la escena arriba y la ficha del estrato debajo. */
  @media (max-width: 760px) {
    .estratos { gap: 0.4rem; padding-top: 0.6rem; }
    .total { font-size: 0.875rem; }
    /* La ficha toma lo que necesita hasta 14,5 rem; en celulares bajos se achica y scrollea sola (la escena no baja de 6 rem). */
    .vista { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(6rem, 1fr) minmax(0, auto); gap: 0.4rem; }
    .ficha { height: auto; max-height: 15.5rem; min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 0.4rem 0.8rem 0.75rem; gap: 0.4rem; }
    .ficha h2 { font-size: 1.125rem; }
    .paso { height: 2.75rem; margin-block: -0.25rem; }
    dl { gap: 0.5rem; }
    dd { font-size: 1.125rem; }
    .desglose { display: none; } /* en el celular, el desglose queda en "Cómo funciona" */
    .mejora small + small { display: none; }
    .perm { padding: 0.4rem 1.1rem; }
    .mejora { column-gap: 0.5rem; }
    .ic { width: 1.5rem; height: 1.5rem; }
    .prensa { padding: 0.5rem 0.9rem 0.7rem; }
    .auto { min-height: 2.75rem; }
    .que { display: none; }
  }
  /* Celulares bajos: la Presión total se ve en la Arena y en "Cómo funciona"; acá el lugar es para la escena. */
  @media (max-width: 760px) and (max-height: 720px) { .total { display: none; } .estratos { grid-template-rows: minmax(0, 1fr); } }
  /* v1.0: en celulares bajos (360×640) la ficha se achica y scrollea adentro: el embudo se lleva el lugar. */
  @media (max-width: 760px) and (max-height: 720px) { .vista { grid-template-rows: minmax(12rem, 1fr) minmax(0, auto); } .ficha { max-height: 10.5rem; } }
</style>
