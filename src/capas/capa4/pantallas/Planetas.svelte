<script lang="ts">
  // Capa 4 (beta): el sistema de planetas (docs/capa4/planetas.md y arte.md), una lámina vista desde el norte. Las órbitas van a escala y los
  // planetas giran con su período de verdad (Kepler). La vista previa punteada muestra dónde quedaría la órbita y con quién entra en
  // resonancia; la marca de cada resonancia está donde esos dos planetas se alinean siempre.
  import '../../../ui/hielo.css'
  import '../render/vacio.css'
  import {
    CFG4, autoActivo, autoDisponible, cometaCerca, compresionNucleo, conRadio, efectoTipo, duraCometa, elegirGemelo, elegirRegente, estableX, estira, faltaCometa, faltaNivel, fuentesCanal, hayCometa, hayNebulosa, hayResonancias, moverOrbita, nivelPlaneta, nivelReliquia,
    periodoOrbita, planetas, polvo, puedeMoverOrbita, razonResonante, resonancias, tNucleo, tieneEstelar, type Planeta, type State,
  } from '../../../core'
  import { txt } from '../../../strings'
  import { quieto } from '../../../ui/ajustes.svelte'
  import { ayuda, ayudaNumero } from '../../../ui/ayudas.svelte'
  import { formatoMult } from '../../../ui/formato'
  import IconoTipo from '../../../ui/IconoTipo.svelte'
  import { geoPila, juego } from '../../../ui/juego.svelte'
  import * as sonido from '../../../ui/sonido'
  import { crearEstrella, pilaPara, type Foto } from '../render/estrella'
  import { escena } from '../render/gl'
  import { tokens } from '../render/tokens'
  import Cabecera, { ALTO_BAJO, esBajo } from './Cabecera.svelte'

  const v = txt.vacio, t = v.planetas, R = CFG4.planetas, tipos = txt.cristal.relicario.tipos
  const n2 = (x: number) => x.toLocaleString(txt.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const entero = (x: number) => Math.floor(x).toLocaleString(txt.locale)
  const s = $derived(juego.s)
  const T = $derived(tNucleo(s))
  const ps = $derived(planetas(s))
  const nombre = (p: Planeta | 'cometa') => (p === 'cometa' ? t.cometa : tipos[p][0])

  // ---------- elegir y probar una órbita ----------
  let sel = $state<Planeta | 'cometa'>(planetas(juego.s).at(-1) ?? 'cauce')
  let previa = $state<number | null>(null)
  const elegir = (p: Planeta | 'cometa') => { if (p !== sel) { sel = p; previa = null } }
  const solas = $derived(autoActivo(s, 'orbitas'))
  const radio = $derived(sel === 'cometa' ? 0 : solas || previa === null ? s.estrella.orbitas[sel].radio : previa)
  /** Las órbitas se agrandan con la Expansión: se dibujan donde están ahora y se eligen por el radio con el que empezaron, el que fija su año. */
  const crece = $derived(estira(s))
  /** El sistema como quedaría con la órbita que se está probando. */
  const sp = $derived(sel === 'cometa' ? s : conRadio(s, sel, radio))
  const cambia = $derived(sel !== 'cometa' && radio !== s.estrella.orbitas[sel].radio)
  const probar = (r: number) => { if (!solas) previa = Math.min(R.radio_max, Math.max(R.radio_min, Math.round(r * 100) / 100)) }
  const clave = (r: [Planeta, Planeta, number]) => r.join()
  const formadas = $derived(new Set(resonancias(s).map(clave)))
  const marcas = $derived(resonancias(sp))
  const rotulo = (x: number) => (x === 2 ? '2:1' : '3:2')
  function mover() {
    if (sel === 'cometa') return
    const n = moverOrbita(juego.s, sel, radio)
    if (n === juego.s) return
    const nueva = resonancias(n).some((r) => !formadas.has(clave(r)))
    juego.s = n
    previa = null
    if (nueva) sonido.hito('color')
    else sonido.compra('other')
  }
  /** Lo que los planetas y sus resonancias multiplican en un canal. */
  const empuje = (e: State, c: 'T' | 'fus') => { const f = fuentesCanal(e, c); return 10 ** (f.planetas + f.resonancias) }
  const LOG = Math.log(4)
  /** Dónde cae una razón de períodos en su regla, que va de 1 a 4. */
  const enRegla = (x: number) => (100 * Math.min(LOG, Math.log(x))) / LOG
  const razon = (e: State, a: Planeta, b: Planeta) => { const [x, y] = [a, b].map((p) => periodoOrbita(e.estrella.orbitas[p].radio)); return Math.max(x, y) / Math.min(x, y) }

  // ---------- la lámina ----------
  let W = $state(0), H = $state(0), alto = $state(0), panel = $state<HTMLElement>()
  const vertical = $derived(W < H && W <= 1100)
  const bajo = $derived(esBajo(W, H))
  const conAhora = $derived(s.fuego.tAct * compresionNucleo(s) < tNucleo(s) * 0.99) // la cabecera suma un renglón
  const zona = $derived.by(() => { // el rectángulo libre entre la cabecera, la barra y el panel
    void alto
    const x0 = vertical ? (bajo ? 162 : 118) : 232, x1 = vertical ? W - 28 : (panel?.offsetLeft ?? W) - 16, y0 = bajo ? ALTO_BAJO + 2 : vertical ? (conAhora ? 194 : 178) : 184, y1 = (vertical ? (panel?.offsetTop ?? H) - 6 : H - 24) - 18
    return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, R: Math.max(40, Math.min(x1 - x0, y1 - y0) / 2) }
  })
  /** Hasta dónde se ve, en UA: la órbita más lejana, con aire; mirando el Cometa, todo su paso cercano. */
  const hasta = $derived(1.1 * Math.max(sel === 'cometa' ? 6 : 1.6, crece * radio, ...ps.map((p) => crece * s.estrella.orbitas[p].radio)))
  let alcance = $state(0), arrastra = $state(false)
  const ppu = $derived(zona.R / (alcance || hasta))
  const Rs = $derived(Math.min(vertical ? 20 : 30, 0.55 * ppu))
  /** Un año de la lámina en segundos: el que hace que el Cometa, a su distancia, tarde lo que tarda. */
  const A = 8, E = 0.9, OMEGA = 2.5, CADA = R.cometa.cada_min * 60, ANIO = CADA / periodoOrbita(A)
  let ang = $state.raw<Record<Planeta, number>>({ cauce: 0.6, cascada: 2.3, mutaciones: 3.9 })
  const punto = (r: number, a: number) => [zona.x + r * ppu * Math.cos(a), zona.y - r * ppu * Math.sin(a)] as const
  const grados = (a: number) => (-a * 180) / Math.PI
  /** Donde los dos se alinean con la estrella: con una razón justa es siempre el mismo lugar. */
  function alineacion(a: Planeta, b: Planeta) {
    const [i, j] = s.estrella.orbitas[a].radio <= s.estrella.orbitas[b].radio ? [a, b] : [b, a], w = (p: Planeta) => 1 / periodoOrbita(sp.estrella.orbitas[p].radio)
    const vuelta = 2 * Math.PI, d = (((ang[j] - ang[i]) % vuelta) + vuelta) % vuelta
    return { l: ang[i] + (w(i) * d) / (w(i) - w(j)), ri: crece * sp.estrella.orbitas[i].radio, rj: crece * sp.estrella.orbitas[j].radio }
  }
  /** El Cometa: la ecuación de Kepler con su reloj. El paso cercano está centrado en el perihelio. */
  const cometa = $derived.by(() => {
    const M = (2 * Math.PI * (s.estrella.cometa - duraCometa(s) / 2)) / CADA
    let e = M > Math.PI ? 2 * Math.PI - 0.5 : M
    for (let i = 0; i < 30; i++) e -= (e - E * Math.sin(e) - M) / (1 - E * Math.cos(e))
    const x = A * (Math.cos(e) - E), y = A * Math.sqrt(1 - E * E) * Math.sin(e)
    return { r: Math.hypot(x, y), a: OMEGA + Math.atan2(y, x) }
  })
  const cerca = $derived(cometaCerca(s))

  let foto = $state.raw<Foto>()
  $effect(() => { if (Rs) pilaPara(Math.round(Rs) * devicePixelRatio, geoPila()).then((f) => (foto = f)) })
  let antes = 0
  const pintar = escena((gl) => {
    const estrella = crearEstrella(gl)
    return (w, h, dpr, seg) => {
      const dt = Math.min(0.1, Math.max(0, seg - antes))
      antes = seg
      if (!arrastra) alcance = quieto() || !alcance || Math.abs(alcance - hasta) < 0.002 ? hasta : alcance + (hasta - alcance) * Math.min(1, dt * 7)
      if (dt) ang = Object.fromEntries(Object.entries(ang).map(([p, a]) => [p, (a + (2 * Math.PI * dt) / (ANIO * periodoOrbita(s.estrella.orbitas[p as Planeta].radio))) % (2 * Math.PI)])) as typeof ang
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      estrella({ foto, T, x: zona.x, y: zona.y, R: Rs, corona: 0.8, alcance: 3, esfera: 1 }, w, h, dpr, seg)
    }
  }, quieto)

  /** Los rótulos, en una columna a la izquierda: la órbita más lejana arriba, cada uno con su línea hasta la órbita. No se pisan nunca. */
  const rotulos = $derived([...ps].sort((a, b) => s.estrella.orbitas[b].radio - s.estrella.orbitas[a].radio).map((p, i, { length: n }) => {
    const d = i - (n - 1) / 2, [x, y] = punto(crece * s.estrella.orbitas[p].radio, Math.PI - (n > 1 ? -d : 0.4) * 0.75)
    return { p, x, y, ty: zona.y + (n > 1 ? d : -0.5) * (vertical ? Math.min(50, (2 * zona.R) / n) : 84) }
  }))
  const ultima = $derived(Math.floor(alcance || hasta) - 1) // la marca que lleva la unidad: siempre se escribe
  const colX = $derived(vertical ? 16 : 112)
  const tam = (p: Planeta) => 5 + Math.min(6, Math.sqrt(nivelPlaneta(s, p)) * 0.7) // crece con su nivel

  // Arrastrar una órbita la prueba en otro radio; tocarla la elige.
  let desde = 0
  const radioDe = (ev: PointerEvent) => Math.hypot(ev.clientX - zona.x, ev.clientY - zona.y) / ppu / crece
  function bajar(ev: PointerEvent) {
    const r = radioDe(ev), suyo = (p: Planeta) => (p === sel ? radio : s.estrella.orbitas[p].radio)
    const p = [...ps].sort((a, b) => Math.abs(suyo(a) - r) - Math.abs(suyo(b) - r) || +(b === sel) - +(a === sel))[0]
    if (!p || Math.abs(suyo(p) - r) * ppu > 24) return
    elegir(p)
    desde = r
    ;(ev.currentTarget as Element).setPointerCapture(ev.pointerId)
  }
  function arrastrar(ev: PointerEvent) {
    if (!desde || solas) return
    const r = radioDe(ev)
    if (!arrastra && Math.abs(r - desde) * ppu < 5) return
    arrastra = true
    probar(r)
  }
  const soltar = () => { desde = 0; arrastra = false }
</script>

{#snippet antesDespues(a: string, b: string)}{a}{#if cambia && a !== b}<span class="va"> → <b>{b}</b></span>{/if}{/snippet}

<main class="capa4" style={tokens(T)} aria-label={v.pantallas.planetas} bind:clientWidth={W} bind:clientHeight={H}>
  <canvas {@attach pintar}></canvas>
  {#if W}
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions: arrastrar es un atajo; todo se hace también con el deslizador y las pestañas del panel -->
    <svg class="lamina" class:arrastra role="img" aria-label={t.escena} onpointerdown={bajar} onpointermove={arrastrar} onpointerup={soltar} onpointercancel={soltar}>
      <defs><linearGradient id="cola"><stop offset="0" stop-color="var(--c4-estrella)" stop-opacity="0.75" /><stop offset="1" stop-color="var(--c4-estrella)" stop-opacity="0" /></linearGradient></defs>
      {#if hayCometa(s)}
        {@const [cx, cy] = punto(A * E, OMEGA + Math.PI)}
        <ellipse class="orbita cometa" class:elegida={sel === 'cometa'} {cx} {cy} rx={A * ppu} ry={A * Math.sqrt(1 - E * E) * ppu} transform="rotate({grados(OMEGA)} {cx} {cy})" />
      {/if}
      {#each ps as p (p)}
        <circle class="orbita" class:elegida={sel === p} class:resuena={resonancias(s).some((r) => r.includes(p))} cx={zona.x} cy={zona.y} r={crece * s.estrella.orbitas[p].radio * ppu} />
      {/each}
      {#if cambia}<circle class="previa" cx={zona.x} cy={zona.y} r={crece * radio * ppu} />{/if}
      <g class="regla">
        <line x1={zona.x + Rs} y1={zona.y} x2={zona.x + zona.R} y2={zona.y} />
        {#each { length: ultima + 1 } as _, i}
          {@const x = zona.x + (i + 1) * ppu}
          <line x1={x} x2={x} y1={zona.y - 4} y2={zona.y + 4} />
          {#if zona.R > 60 && (i === ultima || ((ppu > 24 || i % 2) && (ultima - i) * ppu > 28))}<text class="esc" {x} y={zona.y + 18} text-anchor="middle">{i + 1}{i === ultima ? ` ${t.ua}` : ''}</text>{/if}
        {/each}
      </g>
      {#each rotulos as { p, x, y, ty } (p)}
        <g class="guia" class:elegida={sel === p}><line x1={colX + (bajo ? 146 : 88)} y1={ty} x2={x} y2={y} /><circle cx={x} cy={y} r="2.5" /></g>
      {/each}
      {#each ps as p (p)}
        {@const o = s.estrella.orbitas[p]}{@const [x, y] = punto(crece * o.radio, ang[p])}{@const q = tam(p)}
        <g class="cuerpo" transform="translate({x} {y}) rotate({grados(ang[p])})">
          {#if sel === p}<circle class="aro" r={q + 5} />{/if}
          <circle class="noche" r={q} /><path class="dia" d="M0 {-q}A{q} {q} 0 0 0 0 {q}Z" />
        </g>
        {#if s.estrella.gemelo === p && tieneEstelar(s, 'engarces')}
          <!-- El quinto planeta: un troyano, 60° adelante en la misma órbita, donde una órbita compartida es estable. -->
          {@const [gx, gy] = punto(crece * o.radio, ang[p] + Math.PI / 3)}
          <g class="cuerpo" transform="translate({gx} {gy}) rotate({grados(ang[p] + Math.PI / 3)})"><circle class="noche" r={q * 0.75} /><path class="dia" d="M0 {-q * 0.75}A{q * 0.75} {q * 0.75} 0 0 0 0 {q * 0.75}Z" /></g>
        {/if}
      {/each}
      {#if hayCometa(s)}
        {@const [x, y] = punto(cometa.r, cometa.a)}{@const cola = Math.min(130, 150 / cometa.r)}
        <g class="cuerpo" transform="translate({x} {y}) rotate({grados(cometa.a)})"><path d="M0-1.5L{cola}-5V5L0 1.5Z" fill="url(#cola)" /><circle class="nucleo" r="3" /></g>
      {/if}
      <!-- El rótulo va afuera de su órbita; con el sistema chico, afuera de todas: si no, lo tapan los cuerpos. -->
      {#each marcas as r (clave(r))}
        {@const m = alineacion(r[0], r[1])}{@const [x1, y1] = punto(m.ri, m.l)}{@const [x2, y2] = punto(m.rj, m.l)}{@const [tx, ty] = [[Math.cos(m.l), x2 - zona.x], [-Math.sin(m.l), y2 - zona.y]].map(([u, v]) => (zona.R < 100 ? u * (zona.R / 1.1 + 24) : v + 20 * u))}
        <g class="resonancia" class:probando={!formadas.has(clave(r))}>
          <line {x1} {y1} {x2} {y2} pathLength="1" />
          <text class="esc" x={zona.x + tx} y={zona.y + ty} text-anchor="middle" dominant-baseline="central">{rotulo(r[2])}</text>
        </g>
      {/each}
      {#if !vertical || zona.R > 80}<text class="nota" x={colX} y={vertical ? (panel?.offsetTop ?? H) - 10 : H - 24}>{t.nota(entero(Math.round(ANIO)))}</text>{/if}
    </svg>
    {#each rotulos as { p, ty } (p)}
      <button class="rotulo-orbita" class:elegida={sel === p} style:left="{colX}px" style:top="{ty}px" onclick={() => elegir(p)}><b>{nombre(p)}</b><span class="esc">{t.anios(n2(periodoOrbita(s.estrella.orbitas[p].radio)))}</span></button>
    {/each}
  {/if}

  <Cabecera datos={[[v.masa, entero(s.estrella.masa), 'masa'], ...(hayNebulosa(s) ? [[v.nebulosa.polvo, n2(polvo(s)), 'polvo'] as [string, string, 'polvo']] : [])]} />

  <section class="placa vacio panel" bind:this={panel} bind:clientHeight={alto} aria-label={t.panel}>
    <div class="cuales" role="group" aria-label={t.panel} data-guia="c4_planetas">
      {#each ps as p (p)}
        <button aria-pressed={sel === p} onclick={() => elegir(p)}><span class="sello"><IconoTipo tipo={p} /></span><b>{nombre(p)}</b><small>{t.nivel(nivelPlaneta(s, p))}</small></button>
      {/each}
      {#if hayCometa(s)}
        <button aria-pressed={sel === 'cometa'} data-guia="c4_cometa" onclick={() => elegir('cometa')}>
          <span class="sello"><svg viewBox="-13.5 -13.5 27 27" aria-hidden="true"><ellipse rx="12" ry="5" transform="rotate(-35)" /><circle cx="-7" cy="7" r="2.6" /><path d="M-9.5 9.5l-3 3" /></svg></span>
          <b>{t.cometa}</b><small class:cerca>{cerca ? t.cerca : txt.duracion(faltaCometa(s))}</small>
        </button>
      {/if}
    </div>

    {#if sel === 'cometa'}
      <div class="datos">
        <p class="da">{cerca ? t.cometaCerca(txt.duracion(faltaCometa(s))) : t.cometaLejos(txt.duracion(faltaCometa(s)))}</p>
        <p>{t.cometaQue(R.cometa.cada_min, duraCometa(s) / 60)}</p>
      </div>
      <dl>
        <div><dt>{t.cometaBrasas}</dt><dd class:luz={cerca}>{txt.mult(formatoMult(10 ** R.cometa.canales.bras))}</dd></div>
        <div><dt>{t.fusiona}</dt><dd class:luz={cerca}>{txt.mult(formatoMult(10 ** R.cometa.canales.fus))}</dd></div>
      </dl>
      {#if !cerca}<p>{t.cometaConsejo}</p>{/if}
    {:else}
      {@const p = sel}
      <div class="datos">
        <p class="da">{tipos[p][1](efectoTipo(s, p))}</p>
        <p>{t.proximo} {@render antesDespues(txt.duracion(faltaNivel(s, p)), txt.duracion(faltaNivel(sp, p)))}{#if tieneEstelar(s, 'inercia')}{' · '}{t.estable} {@render antesDespues(txt.mult(formatoMult(estableX(s, p))), txt.mult(formatoMult(estableX(sp, p))))}{/if}</p>
        {#if s.estrella.hereda[p] > Math.floor(nivelPlaneta(s, p) * R.nivel_reliquia)}<p class="hereda">{t.hereda(nivelReliquia(s, p))}</p>{/if}
      </div>

      <div class="orbitas">
        <p class="cifras"><label for="radio">{t.radio}</label> <b>{n2(radio)}</b> {t.ua}<span class="periodo">{t.periodo}</span><b class="luz" use:ayuda={() => ayudaNumero(juego.s, 'periodo')}>{t.anios(n2(periodoOrbita(radio)))}</b></p>
        {#if crece > 1.005}<p class="crecio">{t.crecio(n2(crece * radio))}</p>{/if}
        {#if !solas}<div class="control">
          <button aria-label={t.acercar} title={t.acercar} disabled={radio <= R.radio_min} onclick={() => probar(radio - 0.01)}><svg viewBox="-8 -8 16 16" aria-hidden="true"><path d="M-5 0H5" /></svg></button>
          <input id="radio" type="range" min={R.radio_min} max={R.radio_max} step="0.01" value={radio} aria-valuetext="{n2(radio)} {t.ua}, {t.anios(n2(periodoOrbita(radio)))}" oninput={(ev) => probar(ev.currentTarget.valueAsNumber)} />
          <button aria-label={t.alejar} title={t.alejar} disabled={radio >= R.radio_max} onclick={() => probar(radio + 0.01)}><svg viewBox="-8 -8 16 16" aria-hidden="true"><path d="M-5 0H5M0-5V5" /></svg></button>
        </div>{/if}
      </div>

      {#if hayResonancias(s)}
        <!-- El instrumento del rompecabezas: el período de este planeta contra el de cada uno de los otros, con las dos resonancias marcadas. -->
        <div class="razones" data-guia="c4_resonancias">
          <p class="titulo">{t.razones}<span class="esc" style:left="{enRegla(1.5)}%">3:2</span><span class="esc" style:left="{enRegla(2)}%">2:1</span></p>
          {#each ps.filter((q) => q !== p) as q (q)}
            {@const x = razon(sp, p, q)}{@const si = razonResonante(x, 1)}
            <div class="razon" class:si>
              <span>{nombre(q)}</span>
              <span class="eje">{#each [1.5, 2] as r}<i class="banda" class:si={si === r} style:left="{enRegla(r * (1 - R.tolerancia))}%" style:right="{100 - enRegla(r * (1 + R.tolerancia))}%"></i>{/each}<i class="aguja" style:left="{enRegla(x)}%"></i></span>
              <b class="esc">{si ? rotulo(si) : n2(x)}</b>
            </div>
          {/each}
        </div>
      {/if}

      <dl>
        <div><dt>{t.calienta}</dt><dd>{@render antesDespues(txt.mult(formatoMult(empuje(s, 'T'))), txt.mult(formatoMult(empuje(sp, 'T'))))}</dd></div>
        <div><dt>{t.fusiona}</dt><dd>{@render antesDespues(txt.mult(formatoMult(empuje(s, 'fus'))), txt.mult(formatoMult(empuje(sp, 'fus'))))}</dd></div>
      </dl>

      {#if tieneEstelar(s, 'engarces') || tieneEstelar(s, 'engarces2')}<div class="papeles">
      {#if tieneEstelar(s, 'engarces')}
        <button class="opcion" title={t.gemeloQue(nombre(p))} data-guia="c4_gemelo" aria-pressed={s.estrella.gemelo === p} onclick={() => (juego.s = elegirGemelo(juego.s, p))}><i></i>{t.gemelo}</button>
      {/if}
      {#if tieneEstelar(s, 'engarces2')}
        <button class="opcion" title={t.regenteQue(nombre(p))} data-guia="c4_regente" aria-pressed={s.estrella.regente === p} onclick={() => (juego.s = elegirRegente(juego.s, p))}><i></i>{t.regente}</button>
      {/if}
      </div>{/if}
      {#if autoDisponible(s, 'orbitas')}
        <label class="opcion"><input type="checkbox" checked={s.auto.orbitas} onchange={(ev) => { previa = null; juego.s = { ...juego.s, auto: { ...juego.s.auto, orbitas: ev.currentTarget.checked } } }} />{t.solas}</label>
      {/if}
      {#if solas}<p>{t.solasNota}</p>
      {:else}
        <button class="gema vacio" aria-disabled={!puedeMoverOrbita(s, p, radio)} onclick={mover}><span>{t.mover}</span> <small>{s.estrella.masa < R.costo_orbita ? t.falta(R.costo_orbita) : cambia ? t.cuesta(R.costo_orbita) : t.primeroProba}</small></button>
      {/if}
    {/if}
  </section>
</main>

<style>
  main { position: fixed; inset: 0; z-index: 4; overflow: hidden; background: var(--c4-fondo), #000; color: var(--c4-tinta); font-size: 1rem; line-height: 1.3; font-variant-numeric: tabular-nums; animation: entrar 0.3s ease-out; }
  main :global(:focus-visible) { outline: 2px solid var(--c4-estrella); outline-offset: 2px; }
  @keyframes entrar { from { opacity: 0; } }
  p, dl, dd { margin: 0; }
  button, label { cursor: var(--mano, pointer); }
  canvas, .lamina { position: absolute; inset: 0; width: 100%; height: 100%; }
  canvas { pointer-events: none; }
  .lamina { touch-action: none; user-select: none; }
  .lamina.arrastra { cursor: grabbing; }

  .orbita { fill: none; stroke: var(--c4-linea); transition: stroke 0.3s; }
  .orbita.cometa { stroke: var(--c4-fina); }
  .orbita.elegida { stroke: var(--c4-tinta); }
  .orbita.resuena { stroke: var(--c4-estrella); }
  .previa { fill: none; stroke: var(--c4-estrella); stroke-dasharray: 5 5; }
  .regla line { stroke: var(--c4-linea); }
  .regla text { fill: var(--c4-media); font-size: 13px; paint-order: stroke; stroke: #000; stroke-width: 3px; }
  .resonancia line { stroke: var(--c4-estrella); stroke-width: 1.5; stroke-dasharray: 1; animation: formar 0.7s ease-out; }
  .resonancia text { fill: var(--c4-estrella); font-size: 17px; font-weight: 700; paint-order: stroke; stroke: #000; stroke-width: 4px; animation: entrar 0.7s ease-out; }
  .resonancia.probando line { stroke-dasharray: 0.06; animation: none; }
  @keyframes formar { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
  .cuerpo { pointer-events: none; }
  .noche { fill: #090b0f; stroke: var(--c4-linea); }
  .dia { fill: var(--c4-tinta); }
  .aro { fill: none; stroke: var(--c4-estrella); }
  .nucleo { fill: var(--c4-estrella); }
  .nota { fill: var(--c4-media); font-size: 13px; pointer-events: none; }

  .guia line { stroke: var(--c4-linea); }
  .guia circle { fill: var(--c4-media); }
  .guia.elegida line { stroke: var(--c4-tinta); }
  .guia.elegida circle { fill: var(--c4-tinta); }
  .rotulo-orbita { position: absolute; translate: 0 -50%; display: grid; justify-items: start; gap: 0.1rem; min-width: 5rem; min-height: 2.75rem; align-content: center; padding: 0; border: 0; background: none; color: var(--c4-tinta); font: inherit; font-size: 0.875rem; line-height: 1.15; white-space: nowrap; }
  .rotulo-orbita b { font-weight: 600; }
  .rotulo-orbita .esc { font-size: 0.9375rem; color: var(--c4-media); }
  .rotulo-orbita.elegida b { color: var(--c4-estrella); }

  .panel { --f: 1.1rem; position: absolute; right: 2rem; top: 7rem; width: 23.5rem; box-sizing: border-box; display: grid; gap: 1rem; padding: 1rem 1.35rem 1.35rem; font-size: 0.9375rem; color: var(--c4-media); }
  .cuales { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 0.25rem; margin-inline: -0.6rem; border-bottom: 1px solid var(--c4-fina); }
  .cuales button { position: relative; display: grid; justify-items: center; gap: 0.1rem; padding: 0.35rem 0 0.6rem; border: 0; background: none; color: var(--c4-media); font: inherit; font-size: 0.875rem; }
  .cuales b { font-weight: 600; }
  .cuales small { font-size: 0.8125rem; }
  .cuales button[aria-pressed='true'] { color: var(--c4-tinta); }
  .cuales button[aria-pressed='true']::after { content: ''; position: absolute; inset: auto 0.5rem -1px; height: 2px; background: var(--c4-estrella); }
  .sello { width: 1.9rem; height: 1.9rem; }
  .sello svg { display: block; width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.5; }
  .sello svg circle { fill: currentColor; stroke: none; }
  .cerca, .luz { color: var(--c4-estrella); }

  .datos { display: grid; gap: 0.2rem; }
  .da { text-wrap: balance; font-size: 1.0625rem; font-weight: 600; color: var(--c4-tinta); }
  .va { margin-left: 0.3em; }
  .va b { font-weight: 600; color: var(--c4-estrella); }
  .cifras { display: flex; align-items: baseline; gap: 0.35rem; }
  .cifras b { font-size: 1.25rem; font-weight: 600; color: var(--c4-tinta); }
  .cifras .luz { color: var(--c4-estrella); }
  .periodo { margin-left: auto; }
  .control { display: grid; grid-template-columns: auto 1fr auto; align-items: center; margin-inline: -0.75rem; }
  .control button { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; padding: 0; border: 0; background: none; color: var(--c4-tinta); }
  .control button:disabled { color: var(--c4-linea); cursor: default; }
  .control svg { width: 1rem; height: 1rem; fill: none; stroke: currentColor; stroke-width: 1.4; }

  .razones { --n: 5.75rem; --x: 2.75rem; display: grid; gap: 0.35rem; }
  .titulo { position: relative; height: 1.25rem; margin: 0 calc(var(--x) + 0.75rem) 0 calc(var(--n) + 0.75rem); white-space: nowrap; }
  .titulo { text-indent: calc(-1 * var(--n) - 0.75rem); }
  .titulo span { position: absolute; top: 0; text-indent: 0; transform: translateX(-50%); font-size: 0.9375rem; color: var(--c4-tinta); }
  .razon { display: grid; grid-template-columns: var(--n) 1fr var(--x); align-items: center; gap: 0.75rem; min-height: 1.5rem; }
  .razon b { text-align: right; font-weight: 400; font-size: 1rem; color: var(--c4-tinta); }
  .razon.si { color: var(--c4-tinta); }
  .razon.si b { font-weight: 700; color: var(--c4-estrella); }
  .eje { position: relative; height: 1.1rem; background: linear-gradient(var(--c4-linea), var(--c4-linea)) center / 100% 1px no-repeat; }
  .banda { position: absolute; inset-block: 0; background: var(--c4-linea); }
  .banda.si { background: var(--c4-estrella); }
  .aguja { position: absolute; top: 50%; width: 0.55rem; height: 0.55rem; translate: -50% -50%; rotate: 45deg; background: #000; border: 1.5px solid var(--c4-tinta); box-sizing: border-box; }

  dl { display: grid; gap: 0.2rem; }
  dl div { display: flex; justify-content: space-between; gap: 1rem; }
  dd { font-weight: 600; color: var(--c4-tinta); }
  dd.luz { color: var(--c4-estrella); }
  .papeles { display: flex; flex-wrap: wrap; column-gap: 1.25rem; }
  .opcion { display: flex; align-items: center; gap: 0.6rem; min-height: 1.75rem; padding: 0; border: 0; background: none; color: var(--c4-tinta); font: inherit; text-align: left; }
  .opcion i { width: 0.65rem; height: 0.65rem; margin: 0.2rem; rotate: 45deg; border: 1.5px solid var(--c4-estrella); box-sizing: border-box; }
  .opcion[aria-pressed='true'] i { background: var(--c4-estrella); }
  .gema span { font-weight: 600; font-size: 1.0625rem; }
  .gema small { margin-left: 0.5rem; font-size: 0.8125rem; color: var(--c4-media); }

  @media (orientation: portrait) and (max-width: 1100px) {
    .panel { --f: 0.8rem; left: 0.5rem; right: 0.5rem; top: auto; bottom: calc(var(--nav) + 0.5rem); width: auto; gap: 0.5rem; padding: 0.5rem 1rem 0.75rem; font-size: 0.875rem; }
    .cuales button { grid-template-columns: auto auto; justify-content: center; column-gap: 0.35rem; padding: 0.25rem 0 0.4rem; }
    .cuales b { align-self: end; } .cuales small { grid-column: 2; justify-self: start; }
    .cuales .sello { grid-row: 1 / 3; width: 1.5rem; height: 1.5rem; align-self: center; }
    .cuales:has(button:nth-child(4)) button { grid-template-columns: auto; justify-items: center; }
    .cuales:has(button:nth-child(4)) .sello { display: none; }
    .cuales:has(button:nth-child(4)) small { grid-column: 1; justify-self: center; }
    .da { font-size: 0.9375rem; }
    .control { margin-block: -0.35rem; }
    .panel:has(.papeles) :is(.crecio, .hereda) { display: none; } /* con todo abierto, el dibujo necesita el renglón */
    .gema { padding-block: 0.6rem; }
  }
  /* Vertical y bajo (360×640, o un celular con la barra del navegador): */
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    .panel { gap: 0.3rem; padding-block: 0.35rem 0.6rem; }
    .cuales button { padding-bottom: 0.25rem; }
    .cuales button, .cifras, .datos { line-height: 1.2; }
    .hereda, .crecio { display: none; }
    .datos { gap: 0.1rem; }
    .cifras b { font-size: 1.125rem; }
    .control { margin-block: -0.6rem; }
    .razones { gap: 0; }
    dl { gap: 0; }
    .gema { padding-block: 0.4rem; }
    .opcion { gap: 0.3rem; font-size: 0.8125rem; }
    .rotulo-orbita { display: flex; align-items: baseline; gap: 0.4rem; min-height: 1.5rem; }
    .rotulo-orbita, .rotulo-orbita .esc { font-size: 0.8125rem; }
    .papeles:not(:has(button + button)) + .opcion { justify-self: end; margin-top: -2.15rem; } /* en el mismo renglón que el quinto planeta */
  }
</style>
