<script lang="ts">
  // Capa 3, fase 4 (beta): el Motor de Brasas (docs/capa3/temperatura_motor.md). Un círculo de piedra que se abre por etapas
  // como un iris; adentro, el fuego sube con la Temperatura; alrededor, el canal del reparto del calor y las Brasas en órbita.
  // Render a demanda: la piedra y el iris son un SVG quieto que cambia solo con el estado; lo que se mueve (llamas, halo,
  // órbita) son capas HTML animadas con transform y opacidad, que se componen sin repintar. Se crea al entrar a la pantalla
  // y se destruye al salir (Capas.svelte).
  import { untrack } from 'svelte'
  import { Tween } from 'svelte/motion'
  import { cubicOut } from 'svelte/easing'
  import {
    CFG3, SECTORES, abiertos, calor, densidadFuego, desenrollar, elegirReparto, etapaMotor, fraccionAngulo, moverBorde, partes, ponerBorde, ponerParte,
    ponerReparto, posBorde, puedeEnfriar, frenos, type Sector, autoActivo, nivelOptica, ponerLupa, BIFURCACIONES, tieneFuego,
  } from '../../../core'
  import { txt } from '../../../strings'
  import { ajustes, fpsTope, quieto } from '../../../ui/ajustes.svelte'
  import { ayuda, ayudaNumero } from '../../../ui/ayudas.svelte'
  import { AMIN, VIDA_CHISPAS, ciclo, crearFuegoGL, periodo, vibracion } from '../render/motorFuego'
  import { formato, formatoMult } from '../../../ui/formato'
  import { ubicar } from '../../../ui/Ayuda.svelte'
  import { ICONOS } from '../../../ui/iconos'
  import { juego, tocarBrasa } from '../../../ui/juego.svelte'
  import { fichaSector } from '../../../ui/motorRequisito'
  import { enCielo, nombrePiel } from '../../../ui/cielo.svelte'
  import EstrellaPiel from '../../../ui/EstrellaPiel.svelte'
  import { coloresSector } from '../../../ui/sectores'
  import HitosFundicion from './HitosFundicion.svelte'
  import MotorCamino from './MotorCamino.svelte'
  import MotorFlujo from './MotorFlujo.svelte'
  import MotorFrenos from './MotorFrenos.svelte'
  import MotorTemple from './MotorTemple.svelte'
  import MotorBifurcaciones from './MotorBifurcaciones.svelte'
  import Temple from './Temple.svelte'

  const m = txt.fuego.motor
  const TP = CFG3.temperatura
  // Qué fuego abre cada sector que no viene con la primera Fundición (para "el iris se abre más con…").
  const ABRE: Partial<Record<Sector, string>> = { estratos: 'estratos', escarcha: 'frio', relicario: 'engarces' }

  const s = $derived(juego.ver)
  let vista = $state<'reparto' | 'hitos' | 'bif'>('reparto')
  // Pulido fase 7: la sección Bifurcaciones, desde que alguno de los 5 nodos tiene fuego (beta).
  const hayBif = $derived(BIFURCACIONES.some((id) => tieneFuego(s, id)))
  // Celular: las secciones son tarjetas en fila (.rail) que se deslizan de costado; los puntos dicen en cuál estás.
  const pg = txt.fuego.pagina
  const tarjetas = $derived(['frenos', 'reparto', 'hitos', ...(hayBif ? ['bif'] : []), ...(puedeEnfriar(s) ? ['temple'] : []), 'flujo', 'camino'])
  const avisos = $derived(frenos(s).length)
  let rail = $state<HTMLDivElement>()
  let enRail = $state(0)
  const leerRail = () => { if (rail?.clientWidth) enRail = Math.round(rail.scrollLeft / rail.clientWidth) }
  const irA = (n: number) => rail?.scrollTo({ left: n * rail.clientWidth, behavior: quieto() ? 'auto' : 'smooth' })
  // Temperatura actual (sube con las avalanchas) y máxima (permanente: Densidad e Ignición); el termómetro muestra las dos.
  const T = $derived(s.fuego.tAct)
  const Tmax = $derived(s.fuego.tMax)
  const haciaIgnicion = (k: number) => Math.min(1, (k - TP.inicial) / (TP.ignicion - TP.inicial))
  const t = $derived(haciaIgnicion(T))
  const etapa = $derived(etapaMotor(s))
  const ab = $derived(abiertos(s))
  // Beta: el reparto se lee del estado real y no de `ver` (10 Hz), para que la manija siga al puntero sin retraso. Es el
  // mismo arreglo mientras no cambia, así que no redibuja en cada tick.
  const elegido = $derived(juego.s.fuego.repartos[juego.s.fuego.reparto])
  const rep = $derived(partes(elegido, ab))
  // Orden de los sectores abiertos alrededor del canal, desde arriba en el sentido del reloj.
  const orden = $derived(SECTORES.map((_, i) => i).filter((i) => ab[i]))
  const cum = $derived(orden.reduce<number[]>((a, i) => [...a, (a.at(-1) ?? 0) + rep[i]], []))
  const proximo = $derived(SECTORES.find((k, i) => !ab[i] && ABRE[k]))

  // --- geometría (viewBox −104…104) ---
  const RO = 76, RI = 52, RC = 87 // piedra afuera, piedra adentro (el iris), canal del reparto
  const APERTURA = [0.12, 0.44, 0.62, 0.8, 0.97] // fracción de RI por etapa (0 = cerrado)
  const iris = new Tween(APERTURA[0], { duration: 1600, easing: cubicOut })
  $effect(() => { iris.set(APERTURA[etapa] ?? 1, { duration: quieto() ? 0 : 1600 }) })
  const a = $derived(iris.current * RI)

  const pol = (r: number, g: number) => [r * Math.cos(g), r * Math.sin(g)]
  const p = (x: number[]) => `${x[0].toFixed(2)} ${x[1].toFixed(2)}`
  // Hojas del iris: cada una cubre lo que queda más allá de una curva que nace tangente al círculo de apertura (recortadas
  // al círculo RI). El filo curvo es el de un diafragma de cámara; giran un poco al abrirse.
  const HOJAS = 9
  const hojas = $derived(Array.from({ length: HOJAS }, (_, k) => {
    const g = (k / HOJAS) * 2 * Math.PI - Math.PI / 2 + iris.current * 1.4
    const u = [Math.cos(g), Math.sin(g)], v = [-Math.sin(g), Math.cos(g)], L = 2.4 * RI
    const q = (s1: number, s2: number) => p([a * u[0] + s1 * v[0] + s2 * u[0], a * u[1] + s1 * v[1] + s2 * u[1]])
    const filo = `M${q(-0.4 * a, 0)}Q${q(0.45 * L, 0.2 * RI)} ${q(L, 0.55 * RI)}`
    return { d: `${filo}L${q(L, L)}L${q(-0.4 * a, L)}Z`, filo }
  }))

  // La piedra: dovelas de anchos distintos, con un poco de variación de color (fija: la misma piedra cada vez).
  const azar = (k: number) => ((k * 7919 + 13) % 97) / 97
  const anchos = Array.from({ length: 15 }, (_, k) => 0.7 + 0.6 * azar(k + 3))
  const total = anchos.reduce((x, y) => x + y, 0)
  const dovelas = anchos.map((w, k) => {
    const f0 = anchos.slice(0, k).reduce((x, y) => x + y, 0) / total, f1 = f0 + w / total
    const g0 = f0 * 2 * Math.PI + 0.01 - 1.3, g1 = f1 * 2 * Math.PI - 0.01 - 1.3, r0 = RI + 0.8, r1 = RO - 0.8
    const d = `M${p(pol(r0, g0))}L${p(pol(r1, g0))}A${r1} ${r1} 0 0 1 ${p(pol(r1, g1))}L${p(pol(r0, g1))}A${r0} ${r0} 0 0 0 ${p(pol(r0, g0))}Z`
    const r = azar(k)
    return { d, c: `hsl(${16 + r * 12} ${8 + r * 7}% ${12 + r * 6}%)` }
  })
  // Cinceladas: rayas cortas en la piedra.
  const marcas = Array.from({ length: 46 }, (_, k) => {
    const g = k * 2.399, r = RI + 3 + ((k * 37) % 20)
    return `M${p(pol(r, g))}L${p(pol(r + 1.2 + (k % 3), g + 0.025))}`
  }).join('')

  // Un enchufe por sector en la piedra: encendido con el color del sector si está abierto, tallado y oscuro si no.
  const RE = (RI + RO) / 2
  const enchufes = SECTORES.map((k, i) => {
    const g = (i / SECTORES.length) * 2 * Math.PI - Math.PI / 2
    return { k, i, x: RE * Math.cos(g), y: RE * Math.sin(g) }
  })

  // El canal: un arco por sector abierto, del largo de su parte.
  const ang = (f: number) => f * 2 * Math.PI - Math.PI / 2
  const arco = (f0: number, f1: number, r: number) => {
    if (f1 - f0 >= 0.9999) return `M${p(pol(r, ang(0)))}A${r} ${r} 0 1 1 ${p(pol(r, ang(0.5)))}A${r} ${r} 0 1 1 ${p(pol(r, ang(1)))}`
    return `M${p(pol(r, ang(f0)))}A${r} ${r} 0 ${f1 - f0 > 0.5 ? 1 : 0} 1 ${p(pol(r, ang(f1)))}`
  }
  const arcos = $derived(orden.map((i, n) => ({ i, d: arco(n ? cum[n - 1] : 0, cum[n], RC), vacio: rep[i] < 0.002 })))
  const bordes = $derived(orden.slice(0, -1).map((i, n) => ({ n, i, j: orden[n + 1], f: cum[n], xy: pol(RC, ang(cum[n])) })))

  // Colores del fuego según la Temperatura: rojo oscuro a 300 K, naranja, amarillo y casi blanco en la Ignición.
  const PARADAS: [number, number[]][] = [[0, [110, 18, 6]], [0.18, [230, 64, 18]], [0.42, [255, 132, 40]], [0.7, [255, 196, 106]], [1, [255, 242, 214]]]
  function rgbT(x: number) {
    x = Math.min(1, Math.max(0, x))
    const k = PARADAS.findIndex(([q]) => q >= x)
    if (k <= 0) return PARADAS[0][1]
    const [q0, c0] = PARADAS[k - 1], [q1, c1] = PARADAS[k], f = (x - q0) / (q1 - q0)
    return c0.map((c, j) => Math.round(c + (c1[j] - c) * f))
  }
  const colorT = (x: number) => `rgb(${rgbT(x).join(' ')})`
  const fuego = $derived(enCielo() ? { borde: 'var(--br-6)', medio: 'var(--br-8)', nucleo: 'var(--br-9)' } : { borde: colorT(0.04 + t * 0.4), medio: colorT(0.2 + t * 0.65), nucleo: colorT(0.5 + t * 0.5) })

  // El fuego, en píxeles como la arena (~3 px de pantalla cada uno): calor que sube desde el fondo y se enfría al azar.
  // La fuente calienta según la Temperatura: a 300 K, llamas cortas y rojas; en la Ignición llenan el círculo, casi blancas.
  // Va a ~10 cuadros por segundo (6 con Reducir destellos) y solo mientras esta pantalla existe; con Reducir movimiento o el
  // modo ahorro queda un cuadro quieto. Es solo dibujo: el azar no toca la economía.
  let lienzo = $state<HTMLCanvasElement>()
  let fuente = 0
  $effect(() => { fuente = 0.42 + 0.58 * t })
  const PALETA = Array.from({ length: 64 }, (_, k) => [...rgbT(k / 63), k < 6 ? 0 : Math.min(255, (k - 6) * 40)])
  $effect(() => {
    const c = lienzo
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    const fijo = quieto(), cada = ajustes.calma ? 1000 / 6 : 100
    let n = 0, calorPx = new Float32Array(0), img = ctx.createImageData(1, 1)
    const medir = () => {
      const k = Math.max(16, Math.min(112, Math.round(c.clientWidth / 3)))
      if (k === n) return
      n = k; c.width = c.height = k; calorPx = new Float32Array(k * k); img = ctx.createImageData(k, k)
      for (let i = 0; i < 3 * k; i++) paso()
      pintar()
    }
    let fase = 0
    function paso() {
      // Se enfría a saltos (no de a poco): así salen lenguas y no una franja pareja. Las bases calientes van y vienen.
      const salto = 3 / n, p = 0.3
      fase += 0.07
      for (let x = 0; x < n; x++) {
        const base = 0.78 + 0.22 * Math.sin(x * 0.45 + fase) * Math.sin(x * 0.17 - fase * 0.6)
        calorPx[(n - 1) * n + x] = fuente * Math.min(1, base + 0.12 * Math.random())
      }
      for (let y = 0; y < n - 1; y++) for (let x = 0; x < n; x++) {
        const de = calorPx[(y + 1) * n + x]
        const a = Math.min(n - 1, Math.max(0, x + ((Math.random() * 3) | 0) - 1))
        calorPx[y * n + a] = Math.max(0, de - (Math.random() < p ? salto * Math.random() * 2 : 0))
      }
    }
    function pintar() {
      const d = img.data
      for (let i = 0; i < n * n; i++) {
        const q = PALETA[Math.min(63, (calorPx[i] * 63) | 0)]
        d[4 * i] = q[0]; d[4 * i + 1] = q[1]; d[4 * i + 2] = q[2]; d[4 * i + 3] = q[3]
      }
      ctx!.putImageData(img, 0, 0)
    }
    const ro = new ResizeObserver(medir)
    ro.observe(c)
    medir()
    if (fijo || juego.panel) return () => ro.disconnect() // con un panel encima no se ve
    // Un temporizador a ~10 Hz y no requestAnimationFrame: no despierta 60 veces por segundo para dibujar 10.
    const id = setInterval(() => { if (!document.hidden) { paso(); pintar() } }, cada)
    return () => { clearInterval(id); ro.disconnect() }
  })

  // Beta: el fuego, las placas de metal y las chispas en WebGL2 (render/motorFuego.ts), encima de la piedra; el círculo entero
  // vibra. Las placas se cierran de golpe cada pocos segundos (más seguido cuanto más caliente) y se abren hasta la apertura
  // de la etapa. Hasta 30 cuadros por segundo con requestAnimationFrame (que se frena solo con la pestaña oculta); el fuego
  // cambia a 12 por segundo, como el pixel art. Reducir destellos: sin chispas ni sacudón. Reducir movimiento o ahorro: un
  // cuadro quieto con las placas abiertas. Sin WebGL2, el fuego de canvas 2D de arriba.
  let sinGL = $state(false)
  const usarGL = $derived(!sinGL)
  let lienzoGL = $state<HTMLCanvasElement>()
  let circulo = $state<HTMLDivElement>()
  let escenaGL = $state.raw<ReturnType<typeof crearFuegoGL>>(null)
  $effect(() => {
    const c = lienzoGL
    if (!c) return
    let e: ReturnType<typeof crearFuegoGL> = null
    try { e = crearFuegoGL(c) } catch (err) { console.error(err) }
    if (!e) { sinGL = true; return }
    escenaGL = e
    return () => { escenaGL = null; e.destruir() }
  })
  let redibujar = () => {}
  $effect(() => {
    const e = escenaGL, c = lienzoGL, caja = circulo
    if (!e || !c || !caja) return
    const fijo = quieto(), calma = ajustes.calma, cada = 1000 / Math.min(30, fpsTope())
    let id = 0, antes = 0, enCiclo = untrack(() => periodo(t) * 0.7), golpes = 0
    const cuadro = (ahora: number) => {
      const dt = Math.min(0.1, (ahora - antes) / 1000)
      antes = ahora
      enCiclo += dt
      if (enCiclo >= periodo(t)) { enCiclo -= periodo(t); golpes++ }
      const { cierre, desdeGolpe } = ciclo(enCiclo)
      const seg = ahora / 1000, amp = vibracion(cierre, desdeGolpe, calma)
      caja.style.transform = `translate(${(amp * (0.7 * Math.sin(seg * 71) + 0.3 * Math.sin(seg * 112 + 1))).toFixed(2)}px, ${(amp * (0.6 * Math.sin(seg * 82 + 2) + 0.4 * Math.sin(seg * 48))).toFixed(2)}px)`
      e.dibujar({
        fuego: Math.floor(seg * 12) / 12, apertura: iris.current - (iris.current - AMIN) * cierre, t,
        chispa: calma || desdeGolpe > VIDA_CHISPAS ? -1 : desdeGolpe, semilla: golpes % 64, golpe: desdeGolpe < 0 ? 0 : Math.exp(-desdeGolpe * 6),
      })
    }
    const medir = () => {
      const k = Math.max(64, Math.min(240, Math.round(c.clientWidth / 3)))
      if (k !== c.width) { c.width = c.height = k }
      redibujar()
    }
    redibujar = () => fijo && e.dibujar({ fuego: 0, apertura: iris.current, t, chispa: -1, semilla: 0, golpe: 0 })
    const ro = new ResizeObserver(medir)
    ro.observe(c)
    untrack(medir)
    if (!fijo && !juego.panel) {
      const bucle = (ahora: number) => {
        id = requestAnimationFrame(bucle)
        if (ahora - antes >= cada - 2) cuadro(ahora)
      }
      id = requestAnimationFrame((ahora) => { antes = ahora; bucle(ahora) })
    }
    return () => { cancelAnimationFrame(id); ro.disconnect(); caja.style.transform = ''; redibujar = () => {} }
  })
  // Quieto: el cuadro se rehace cuando sube la Temperatura o se abre el iris.
  $effect(() => { void t; void iris.current; redibujar() })

  // --- interacción ---
  function guardar(r: number[]) { juego.s = ponerReparto(juego.s, r) }
  const actual = () => partes(juego.s.fuego.repartos[juego.s.fuego.reparto], abiertos(juego.s))
  const ponerPct = (i: number, pct: number) => Number.isFinite(pct) && guardar(ponerParte(actual(), i, pct / 100, abiertos(juego.s)))
  const pasoPct = (i: number, d: number) => ponerPct(i, Math.round(actual()[i] * 100 / 5) * 5 + d)

  let svg = $state<SVGSVGElement>()
  let chispeo = $state(0)
  const tocar = () => { tocarBrasa(); if (juego.logros.lenaAlFuego) chispeo++ }
  let arrastrando = $state<number | null>(null)
  function fraccion(e: PointerEvent) {
    const q = svg!.createSVGPoint()
    q.x = e.clientX; q.y = e.clientY
    const { x, y } = q.matrixTransform(svg!.getScreenCTM()!.inverse())
    return fraccionAngulo(x, y) // el centro del motor es el 0 0 del viewBox
  }
  let antes = 0 // beta: dónde va el puntero, desenrollado (puede salir de 0–1 si da la vuelta; los topes lo frenan)
  function agarrar(e: PointerEvent, n: number) {
    arrastrando = n
    antes = posBorde(actual(), bordes[n].i, abiertos(juego.s))
    try { (e.currentTarget as Element).setPointerCapture(e.pointerId) } catch { /* puntero ya suelto */ }
  }
  function arrastrar(e: PointerEvent) {
    if (arrastrando === null) return
    const b = bordes[arrastrando]
    // Posición absoluta sobre el estado real: `bordes` sale de `ver` (10 Hz) y sumarle deltas lo hacía pasarse de largo.
    antes = desenrollar(fraccion(e), antes)
    guardar(ponerBorde(actual(), b.i, b.j, antes, abiertos(juego.s)))
  }
  function teclaBorde(e: KeyboardEvent, n: number) {
    const d = { ArrowRight: 0.01, ArrowUp: 0.01, ArrowLeft: -0.01, ArrowDown: -0.01, PageUp: 0.1, PageDown: -0.1 }[e.key]
    if (d === undefined) return
    e.preventDefault()
    const b = bordes[n]
    guardar(moverBorde(actual(), b.i, b.j, d, abiertos(juego.s)))
  }

  // Beta: la ficha de un sector cerrado, con lo que falta para abrirlo. Al pasar el mouse por su ícono, al tocarlo (otro toque
  // afuera, Escape o girar la pantalla la cierran) o con el foco del teclado.
  const beta = true // la Capa 3 y la 4 son públicas; queda para la próxima
  const sector = (k: Sector) => nombrePiel(k, m.sectores[k])
  const COLOR = $derived(coloresSector(beta, enCielo()))
  let ficha = $state<{ k: Sector; el: Element } | null>(null)
  const datos = $derived(ficha ? fichaSector(s, ficha.k) : null)
  let caja = $state<HTMLElement>()
  $effect(() => { if (caja && ficha) ubicar(caja, ficha.el.getBoundingClientRect()) })
  $effect(() => {
    if (!ficha) return
    const el = ficha.el, cerrar = () => (ficha = null)
    const fuera = (e: PointerEvent) => !el.contains(e.target as Node) && cerrar()
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrar()
    addEventListener('pointerdown', fuera, true); addEventListener('keydown', tecla); addEventListener('resize', cerrar)
    return () => { removeEventListener('pointerdown', fuera, true); removeEventListener('keydown', tecla); removeEventListener('resize', cerrar) }
  })
  const verFicha = (k: Sector, el: Element) => (ficha = { k, el })
  const alternarFicha = (k: Sector, el: Element) => (ficha = ficha?.k === k ? null : { k, el })
  const soltarFicha = (k: Sector) => { if (ficha?.k === k) ficha = null }

  // Pulido fase 6: la Lupa (Óptica) sobre el enchufe de su sector; se arrastra a otro (o con las flechas). Con su hito y el
  // interruptor se mueve sola y no se agarra. Se mueve con transform (sin repintar la piedra).
  const o = txt.fuego.optica
  const conLupa = $derived(beta && nivelOptica(s, 'lupa') > 0)
  const lupaQuieta = $derived(autoActivo(s, 'lupa'))
  const lupaI = $derived(Math.max(0, SECTORES.indexOf(s.fuego.lupa as Sector)))
  let lupaXY = $state<number[] | null>(null) // mientras se arrastra, sigue al puntero
  function punto(e: PointerEvent) {
    const q = svg!.createSVGPoint()
    q.x = e.clientX; q.y = e.clientY
    const { x, y } = q.matrixTransform(svg!.getScreenCTM()!.inverse())
    return [x, y]
  }
  /** El sector abierto cuyo enchufe queda más cerca (en ángulo) del punto. */
  const masCerca = (x: number, y: number) => {
    const f = fraccionAngulo(x, y), dist = (i: number) => Math.abs((((f - i / SECTORES.length) % 1) + 1.5) % 1 - 0.5)
    return orden.reduce((a, i) => (dist(i) < dist(a) ? i : a), orden[0])
  }
  const lupaA = (i: number) => (juego.s = ponerLupa(juego.s, SECTORES[i]))
  function agarrarLupa(e: PointerEvent) {
    if (lupaQuieta) return
    lupaXY = punto(e)
    try { (e.currentTarget as Element).setPointerCapture(e.pointerId) } catch { /* puntero ya suelto */ }
  }
  const moverLupa = (e: PointerEvent) => { if (lupaXY) lupaXY = punto(e) }
  function soltarLupa() {
    if (!lupaXY) return
    lupaA(masCerca(lupaXY[0], lupaXY[1]))
    lupaXY = null
  }
  function teclaLupa(e: KeyboardEvent) {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (d === undefined || lupaQuieta) return
    e.preventDefault()
    const n = orden.indexOf(lupaI)
    lupaA(orden[(n + d + orden.length) % orden.length])
  }
  const lupaEn = $derived(lupaXY ?? [enchufes[lupaI].x, enchufes[lupaI].y])

  // Lo que da cada sector ahora (en notación matemática, nunca porcentajes).
  function efecto(k: Sector) {
    const h = calor(s, k), e = CFG3.motor.efecto[k]
    if (k === 'pila') return m.efecto.pila(formatoMult(1 + e * h))
    if (k === 'red') return m.efecto.red(`×${formatoMult(10 ** (e * h))}`)
    return m.efecto[k](`×${formatoMult(1 + e * h)}`)
  }
  const pct = (x: number) => Math.round(x * 100)
  // Mini anillo de cada reparto guardado (los tres se cambian con un toque).
  const conico = (r: number[]) => {
    const q = partes(r, ab)
    let acc = 0
    return `conic-gradient(${SECTORES.map((k, i) => { const a0 = acc; acc += q[i]; return `${COLOR[k]} ${a0 * 360}deg ${acc * 360}deg` }).join(', ')})`
  }
  const brasasOrbita = $derived(Math.min(18, Math.max(3, Math.round(Math.sqrt(s.fuego.brasas) * 3))))
  // Etapa 2: gotas de vidrio en la órbita, más con más Vidrio (por órdenes de magnitud).
  const vidrioOrbita = $derived(etapa < 2 ? 0 : Math.min(12, 2 + Math.floor(Math.max(0, s.fuego.vidrio.log10()) / 2)))
</script>

<main class="motor" class:beta class:quieto={quieto()} class:calma={ajustes.calma} style:--t={t}>
  <!-- Pulido (pulido/motor.md): la página de la capa. En la PC, el iris en el centro y las secciones alrededor (grid-template-areas);
       en el celular, el iris arriba y las secciones como tarjetas que se deslizan de costado (.rail), sin scroll de página. -->
  <div class="temp" data-guia="c3_motor" use:ayuda={() => ayudaNumero(juego.s, 'temperatura')}>
    <span class="rot">{m.temperatura}</span>
    <span class="k num">{txt.fuego.kelvin(T)}</span>
    <span class="max num">{m.maxima(txt.fuego.kelvin(Tmax))} · {m.densidad(formatoMult(densidadFuego(s)))}</span>
  </div>
  <div class="monedas">
    {#if etapa >= 2}<div class="brasas vidrio" use:ayuda={() => ayudaNumero(juego.s, 'vidrio')}><span class="rot">{m.vidrio}</span><span class="num">{formato(s.fuego.vidrio)}</span></div>{/if}
    <div class="brasas" use:ayuda={() => ayudaNumero(juego.s, 'brasas')}><span class="rot">{txt.fuego.brasas}</span><span class="num">{formato(s.fuego.brasas)}</span></div>
  </div>

  <div class="escena">
    <div class="circulo" class:gl={usarGL} bind:this={circulo} style:--a={a / 104} style:--borde={fuego.borde} style:--medio={fuego.medio} style:--nucleo={fuego.nucleo}>
      <div class="halo" aria-hidden="true"></div>
      {#if !usarGL && !enCielo()}<div class="fuego" aria-hidden="true"><canvas bind:this={lienzo}></canvas></div>{/if}
      <svg bind:this={svg} viewBox="-104 -104 208 208" role="group" aria-label={m.escena} onpointermove={arrastrar}
        onpointerup={() => (arrastrando = null)} onpointercancel={() => (arrastrando = null)}>
        <defs>
          <radialGradient id="mot-luz" r="0.5">
            <stop offset={RI / RO - 0.01} stop-color={fuego.medio} stop-opacity="0" />
            <stop offset={RI / RO} stop-color={fuego.medio} stop-opacity={0.22 + 0.3 * t} />
            <stop offset={Math.min(0.99, (RI + 10) / RO)} stop-color={fuego.borde} stop-opacity="0.05" />
            <stop offset="1" stop-color="#000" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="mot-hoja" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="var(--ce-2, #2e2622)" /><stop offset="0.5" stop-color="#211b18" /><stop offset="1" stop-color="#171210" />
          </linearGradient>
          <radialGradient id="mot-luz-iris" r="0.5">
            <stop offset={a / RI - 0.01} stop-color={fuego.medio} stop-opacity="0" />
            <stop offset={a / RI} stop-color={fuego.medio} stop-opacity="0.3" />
            <stop offset={Math.min(0.99, a / RI + 0.22)} stop-color={fuego.borde} stop-opacity="0.06" />
            <stop offset="1" stop-color="#000" stop-opacity="0" />
          </radialGradient>
          <clipPath id="mot-dentro"><circle r={RI} /></clipPath>
          <filter id="mot-brillo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6" /></filter>
          <radialGradient id="mot-lupa" cx="0.38" cy="0.35" r="0.7">
            <stop offset="0" stop-color="var(--ce-10, #fffbe8)" stop-opacity="0.4" /><stop offset="0.55" stop-color="var(--br-8, #ffc46b)" stop-opacity="0.18" />
            <stop offset="1" stop-color="var(--br-7, #ff9a3c)" stop-opacity="0.32" />
          </radialGradient>
        </defs>

        <!-- El canal del reparto: surco de piedra y un arco de brasa por sector. -->
        <circle class="surco" r={RC} />
        <g class="arcos">
          {#each arcos as c (c.i)}
            <path class="brillo" d={c.d} stroke={COLOR[SECTORES[c.i]]} filter="url(#mot-brillo)" opacity={c.vacio ? 0 : 0.25 + 0.3 * t} />
            <path d={c.d} stroke={COLOR[SECTORES[c.i]]} opacity={c.vacio ? 0 : 1} />
          {/each}
        </g>
        {#if enCielo()}<circle class="regla" r={RC - 5.2} pathLength="100" /><circle class="regla diez" r={RC - 5.8} pathLength="100" />{/if}
        <path class="origen" d="M0 {-RC - 6}V{-RC + 6}" />

        <!-- La piedra. -->
        <path class="piedra-borde" fill-rule="evenodd" d="M{RO + 1.5} 0A{RO + 1.5} {RO + 1.5} 0 1 1 {-RO - 1.5} 0A{RO + 1.5} {RO + 1.5} 0 1 1 {RO + 1.5} 0ZM{RI} 0A{RI} {RI} 0 1 0 {-RI} 0A{RI} {RI} 0 1 0 {RI} 0Z" />
        {#each dovelas as d}<path d={d.d} fill={d.c} class="dovela" />{/each}
        <path class="cincel" d={marcas} />
        <circle r={RO} fill="url(#mot-luz)" class="luz" />
        <circle r={RO - 0.8} class="arista" />
        {#each enchufes as e (e.k)}
          {@const cerrado = beta && !ab[e.i]}
          <!-- svelte-ignore a11y_no_static_element_interactions, a11y_no_noninteractive_tabindex (es role="button" con tabindex solo si está cerrado) -->
          <g class="enchufe" class:abierto={ab[e.i]} class:cerrado class:mirado={ficha?.k === e.k} transform="translate({e.x} {e.y})" style:--c={COLOR[e.k]}
            role={cerrado ? 'button' : undefined} tabindex={cerrado ? 0 : undefined} aria-label={cerrado ? m.verRequisito(m.sectores[e.k]) : undefined}
            aria-expanded={cerrado ? ficha?.k === e.k : undefined} aria-describedby={ficha?.k === e.k ? 'mot-ficha' : undefined}
            onpointerenter={(v) => cerrado && v.pointerType === 'mouse' && verFicha(e.k, v.currentTarget)}
            onpointerleave={(v) => v.pointerType === 'mouse' && soltarFicha(e.k)}
            onpointerdown={(v) => cerrado && v.pointerType !== 'mouse' && alternarFicha(e.k, v.currentTarget)}
            onkeydown={(v) => cerrado && (v.key === 'Enter' || v.key === ' ') && (v.preventDefault(), alternarFicha(e.k, v.currentTarget))}
            onfocus={(v) => cerrado && v.currentTarget.matches(':focus-visible') && verFicha(e.k, v.currentTarget)}
            onblur={() => soltarFicha(e.k)}>
            {#if cerrado}<circle class="toque" r="11" />{/if}
            <circle r="6.5" />
            <path d={ICONOS[e.k]} transform="scale(0.5)" />
          </g>
        {/each}

        <!-- El iris: las hojas de piedra, abiertas según la etapa. -->
        {#if !usarGL && !enCielo()}
          <g clip-path="url(#mot-dentro)">
            {#each hojas as h}<path class="hoja" d={h.d} /><path class="filo" d={h.filo} pathLength="1" />{/each}
            <circle r={RI} fill="url(#mot-luz-iris)" class="luz" />
            <circle r={a * 1.06} class="resplandor" stroke={fuego.nucleo} filter="url(#mot-brillo)" />
          </g>
        {/if}
        <circle r={RI} class="aro-iris" />
        <!-- Logro secreto «Leña al fuego»: la brasa del centro se puede tocar. -->
        <circle class="tocar-brasa" r={RI * 0.5} role="button" tabindex="0" aria-label={m.brasa} onclick={tocar}
          onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tocar())} />
        <!-- Lo que da ese secreto: la brasa chispea. -->
        {#key chispeo}
          {#if chispeo && !quieto()}
            {#each { length: 9 } as _, i}<circle class="chispa" r={RI * 0.045} style:--a="{i * 40 + chispeo * 17}deg" style:--l="{RI * (0.55 + 0.12 * (i % 4))}px" />{/each}
          {/if}
        {/key}

        <!-- Manijas: los bordes entre sectores, para arrastrar (o con las flechas). -->
        {#each bordes as b (b.n)}
          {@const na = sector(SECTORES[b.i])}
          {@const nb = sector(SECTORES[b.j])}
          <g class="manija" class:activa={arrastrando === b.n} transform="translate({p(b.xy)})" role="slider" tabindex="0"
            aria-label={m.borde(na, nb)} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct(rep[b.i])} aria-valuetext="{na} {pct(rep[b.i])} %, {nb} {pct(rep[b.j])} %"
            onpointerdown={(e) => agarrar(e, b.n)} onkeydown={(e) => teclaBorde(e, b.n)}>
            <circle class="toque" r="14" />
            <circle class="perilla" r="4.6" />
            <circle class="punto" r="1.4" />
          </g>
        {/each}

        <!-- La Lupa: vidrio ámbar con aro de latón sobre el enchufe de su sector, con el ícono aumentado adentro. -->
        {#if conLupa}
          {@const k = lupaXY ? SECTORES[masCerca(lupaEn[0], lupaEn[1])] : SECTORES[lupaI]}
          <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_static_element_interactions (role="button" salvo cuando se mueve sola) -->
          <g class="lupa" class:llevando={!!lupaXY} class:quieta={lupaQuieta} style:transform="translate({lupaEn[0]}px, {lupaEn[1]}px)" style:--c={COLOR[k]}
            role={lupaQuieta ? 'img' : 'button'} tabindex={lupaQuieta ? undefined : 0}
            aria-label={lupaQuieta ? o.lupaQuieta(sector(SECTORES[lupaI])) : o.lupa(sector(SECTORES[lupaI]))}
            onpointerdown={agarrarLupa} onpointermove={moverLupa} onpointerup={soltarLupa} onpointercancel={() => (lupaXY = null)} onkeydown={teclaLupa}>
            <g transform="rotate({(Math.atan2(lupaEn[1], lupaEn[0]) * 180) / Math.PI})"><path class="mango" d="M10.5 0H17" /></g>
            <circle class="toque" r="17" /><!-- ~40 px de dedo en el celular -->
            <circle class="fondo" r="9.5" />
            <path class="aumento" d={ICONOS[k]} transform="scale(0.78)" />
            <circle class="vidrio" r="9.5" fill="url(#mot-lupa)" />
            <path class="brillo" d="M-6.6 -2.2A7 7 0 0 1 -2.2 -6.6" />
          </g>
        {/if}
      </svg>
      {#if enCielo()}<!-- Capa 4: el Motor es el núcleo de la estrella. Crece con el calor. --><div class="estrella"><EstrellaPiel r={(RI / 208) * (0.5 + 0.24 * t)} alcance={1.33} /></div>
      {:else if usarGL}<canvas class="gl" bind:this={lienzoGL} aria-hidden="true"></canvas>{/if}
      <div class="orbita" aria-hidden="true">
        {#each { length: brasasOrbita } as _, k}<i style:--g="{(k / brasasOrbita) * 360 + ((k * 47) % 13)}deg" style:--r={0.9 + ((k * 31) % 7) / 100} style:--z={0.6 + ((k * 13) % 5) / 10}></i>{/each}
        {#each { length: vidrioOrbita } as _, k}<i class="gota" style:--g="{(k / vidrioOrbita) * 360 + 11 + ((k * 29) % 17)}deg" style:--r={0.86 + ((k * 23) % 5) / 100} style:--z={0.5 + ((k * 7) % 4) / 10}></i>{/each}
      </div>
    </div>
  </div>

  {#if s.fuego.fundiciones > 0}
    <!-- El Corazón: Calentar / Enfriar y el medidor del ciclo del Temple, debajo del círculo. -->
    <div class="corazon" data-guia="c3_temple"><Temple /></div>
  {/if}

  <!-- Celular: los puntos de las tarjetas (deslizar de costado o tocar uno). -->
  <div class="puntos" role="tablist" aria-label={pg.tarjetas}>
    {#each tarjetas as k, n (k)}
      <button role="tab" aria-selected={n === enRail} aria-label={pg.secciones[k]} title={pg.secciones[k]} onclick={() => irA(n)}
        class:aviso={k === 'frenos' && avisos > 0}><i></i></button>
    {/each}
  </div>
  <div class="rail" bind:this={rail} onscroll={leerRail}>
  <div class="tarjeta t-frenos"><MotorFrenos /></div>
  <div class="columna">
    <!-- PC: la columna de la derecha muestra el Reparto o la escalera de los hitos de Fundición. -->
    <div class="vistas" role="tablist" aria-label={m.titulo}>
      <button role="tab" aria-selected={vista === 'reparto'} onclick={() => (vista = 'reparto')}>{m.reparto}</button>
      <button role="tab" data-guia="c3_hitos" aria-selected={vista === 'hitos'} onclick={() => (vista = 'hitos')}>{txt.fuego.hitos.vista}</button>
      {#if hayBif}<button role="tab" data-guia="c3_bif" aria-selected={vista === 'bif'} onclick={() => (vista = 'bif')}>{txt.fuego.bif.titulo}</button>{/if}
    </div>
  <div class="tarjeta t-reparto" class:otra={vista !== 'reparto'}>
  <section class="reparto" data-guia="c3_reparto" aria-labelledby="mot-reparto">
    <header>
      <h2 id="mot-reparto" class="placa-hierro">{m.reparto}</h2>
      <div class="guardados" role="radiogroup" aria-label={m.reparto}>
        {#each s.fuego.repartos as r, k}
          <button role="radio" aria-checked={s.fuego.reparto === k} aria-label={m.guardado(k)} title={m.guardado(k)} onclick={() => (juego.s = elegirReparto(juego.s, k))}>
            <i style:background={conico(r)}></i><span>{['I', 'II', 'III'][k]}</span>
          </button>
        {/each}
      </div>
    </header>
    <ul>
      {#each SECTORES as k, i}{#if ab[i]}
        <li style:--c={COLOR[k]}>
          <svg viewBox="-8 -8 16 16" aria-hidden="true"><path d={ICONOS[k]} /></svg>
          <span class="nombre">{sector(k)}{#if conLupa && s.fuego.lupa === k}<span class="con-lupa" title={o.nombres.lupa}><svg viewBox="-8 -8 16 16" aria-hidden="true"><path d={ICONOS.lupa} /></svg></span>{/if}</span>
          <span class="ctl">
            <button class="gema fuego paso" aria-label={m.menos(sector(k))} disabled={rep[i] <= 0} onclick={() => pasoPct(i, -5)}>−</button>
            <label><input class="num" type="number" min="0" max="100" step="1" value={pct(rep[i])} aria-label={m.parte(sector(k))}
              onchange={(e) => ponerPct(i, +e.currentTarget.value)} /><span>%</span></label>
            <button class="gema fuego paso" aria-label={m.mas(sector(k))} disabled={rep[i] >= 1} onclick={() => pasoPct(i, 5)}>+</button>
          </span>
          <span class="efecto num">{efecto(k)}</span>
        </li>
      {/if}{/each}
    </ul>
    <p class="iris">{proximo ? m.abreCon(txt.fuego.nombres[ABRE[proximo]!]) : m.abierto}</p>
    <p class="que">{m.que(txt.fuego.kelvin(TP.inicial))}</p>
  </section>
  </div>
  <div class="tarjeta t-hitos" data-guia="c3_hitos" class:otra={vista !== 'hitos'}><HitosFundicion /></div>
  {#if hayBif}<div class="tarjeta t-bif" data-guia="c3_bif" class:otra={vista !== 'bif'}><MotorBifurcaciones /></div>{/if}
  </div>
  {#if puedeEnfriar(s)}<div class="tarjeta t-temple"><MotorTemple /></div>{/if}
  <div class="tarjeta t-flujo" data-guia="c3_flujo"><MotorFlujo /></div>
  <div class="tarjeta t-camino" data-guia="c3_camino"><MotorCamino /></div>
  </div>

  {#if ficha && datos}
    <div class="ficha placa fuego grietas" id="mot-ficha" role="tooltip" bind:this={caja} style:--c={COLOR[ficha.k]}>
      <header>
        <svg class="cara" viewBox="-13 -13 26 26" aria-hidden="true"><circle r="12" /><path d={ICONOS[ficha.k]} /></svg>
        <div><h3>{datos.titulo}</h3><p class="estado">{m.cerrado}</p></div>
      </header>
      <p class="hace">{datos.que}</p>
      <div class="filas">
        {#each datos.filas as f}<div class="fila" class:listo={f.p >= 1}><span class="num">{f.texto}</span><i style:--p={f.p}></i></div>{/each}
      </div>
    </div>
  {/if}
</main>

<style>
  .chispa { fill: var(--br-8, #ffc46b); pointer-events: none; opacity: 0; animation: chispear 0.6s ease-out; }
  @keyframes chispear {
    from { opacity: 1; transform: rotate(var(--a)) translateX(0); }
    to { opacity: 0; transform: rotate(var(--a)) translateX(var(--l)); }
  }
  .tocar-brasa { fill: transparent; cursor: pointer; outline: none; }
  .tocar-brasa:focus-visible { stroke: var(--brasa); stroke-width: 1; stroke-dasharray: 3 3; }
  /* Basalto y brasa: casi negro con un calor rojizo que sube desde el centro. Nada de hielo ni de tarjetas: piedra tallada,
     líneas de 1 px y el fuego como única fuente de luz. */
  .motor {
    --brasa: var(--br-7, #ff8a3d); --piedra: var(--ce-1, #2b2420); --ceniza: var(--ce-7, #b9a597); --hierro: var(--ce-2, #3a2e27);
    position: fixed; inset: 0; z-index: 4; overflow: hidden; color: var(--ce-9, #f3e6dc);
    /* La sala de máquinas: el iris en el centro; a la izquierda los testigos, los caños y el Temple; a la derecha el Reparto. */
    display: grid; gap: 0.6rem 2.25rem;
    grid-template-columns: 17rem minmax(0, 1fr) 20rem;
    grid-template-rows: auto auto minmax(0, 1fr) auto auto;
    grid-template-areas: 'tmp cam mon' 'fre esc der' 'flu esc der' 'tem esc der' 'tem cor der';
    padding: 1.75rem 2.5rem 1.5rem 7rem;
    background:
      radial-gradient(40% 55% at 50% 52%, color-mix(in srgb, var(--br-3, #78240a) calc((0.18 + var(--t) * 0.25) * 100%), transparent), transparent 70%),
      radial-gradient(120% 90% at 50% 120%, var(--ce-1, #1a0c07), transparent 60%),
      radial-gradient(130% 100% at 40% 0%, #120c0b, #050405 70%);
    animation: entrar 0.4s ease-out;
  }
  @keyframes entrar { from { opacity: 0; } }

  .temp { grid-area: tmp; display: grid; align-content: end; }
  .rot { font-size: 0.8125rem; color: var(--ceniza); letter-spacing: 0.02em; }
  .k {
    font-size: clamp(2.25rem, 4vw, 3.25rem); font-weight: 600; line-height: 1; letter-spacing: -0.03em; color: var(--br-8, #ffb067);
  }
  .max { margin-top: 0.3rem; font-size: 0.8125rem; color: var(--br-8, #ffb27a); }
  .monedas { grid-area: mon; display: flex; gap: 1.5rem; justify-content: end; align-items: end; padding-top: 1.5rem; }
  .brasas { display: grid; justify-items: end; }
  .vidrio .num { color: var(--ce-9, #ffd59a); }
  .brasas .num { font-size: 1.5rem; font-weight: 600; color: var(--brasa); line-height: 1; }

  /* En la PC las tarjetas no son tarjetas: la fila (.rail) se disuelve y cada sección va a su lugar alrededor del iris. */
  .rail, .columna { display: contents; }
  .puntos { display: none; }
  .tarjeta { min-width: 0; min-height: 0; }
  .t-frenos { grid-area: fre; }
  .t-flujo { grid-area: flu; display: grid; }
  .t-temple { grid-area: tem; align-self: end; }
  .t-camino { grid-area: cam; align-self: end; }
  .t-reparto, .t-hitos, .t-bif { grid-area: der; display: grid; padding-top: 3.25rem; } /* debajo de las pestañas */
  .otra { display: none; }
  .corazon { grid-area: cor; min-width: 0; }
  /* El título de cada sección: una chapa de hierro remachada a una viga que corre hacia la derecha. */
  .motor :global(.placa-hierro) {
    display: flex; flex: 1; align-items: center; gap: 0.5rem; margin: 0; font-size: 0.9375rem; font-weight: 600; color: var(--ce-9, #ffd9b0);
  }
  .motor :global(.placa-hierro)::before {
    content: ''; flex: none; width: 0.4rem; height: 0.4rem; border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, var(--ce-5, #8a7466), var(--ce-1, #2b221d) 70%); box-shadow: 0 0 0 1px #120d0b;
  }
  .motor :global(.placa-hierro)::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, var(--hierro), transparent); }

  .escena { grid-area: esc; position: relative; display: grid; place-items: center; min-height: 0; min-width: 0; container-type: size; }
  .circulo { position: relative; width: min(100cqw, 100cqh); aspect-ratio: 1; }
  .circulo > * { position: absolute; inset: 0; }
  svg { width: 100%; height: 100%; overflow: visible; touch-action: none; }

  /* Fuego: capas HTML debajo de la piedra, recortadas al círculo de apertura. Solo transform y opacidad se animan. */
  .fuego {
    --d: calc(var(--a) * 100%);
    inset: auto; left: calc(50% - var(--d) / 2 - 1%); top: calc(50% - var(--d) / 2 - 1%); width: calc(var(--d) + 2%); aspect-ratio: 1;
    border-radius: 50%; overflow: hidden; background: radial-gradient(circle at 50% 75%, var(--ce-1, #3a0a04), var(--ce-1, #120302) 70%);
  }
  /* Beta: la escena WebGL2 encima de la piedra (las chispas salen sobre ella); el círculo entero vibra con transform. */
  .circulo.gl { will-change: transform; }
  canvas.gl { width: 100%; height: 100%; image-rendering: pixelated; pointer-events: none; }
  .fuego canvas { display: block; width: 100%; height: 100%; image-rendering: pixelated; }
  /* El calor que se escapa de la piedra: un halo que respira despacio (cambia en segundos, nunca titila). */
  .halo {
    pointer-events: none; /* se asoma sobre Calentar / Enfriar */
    inset: -12%; border-radius: 50%;
    background: radial-gradient(circle, color-mix(in srgb, var(--medio) 45%, transparent) calc(var(--a) * 40%), transparent 62%);
    opacity: calc(0.35 + var(--t) * 0.5); animation: respira 7s ease-in-out infinite alternate; will-change: opacity;
  }
  @keyframes respira { to { opacity: calc(0.55 + var(--t) * 0.45); } }

  /* Reducir destellos: el halo quieto (el fuego va más lento). Reducir movimiento o ahorro: nada se mueve. */
  .calma .halo { animation: none; }
  .quieto :is(.halo, .orbita) { animation: none; }

  /* El canal: un surco tallado con brasas en trozos (como granos), no una barra lisa. */
  .surco { fill: none; stroke: #0a0706; stroke-width: 6.5; }
  .arcos path { fill: none; stroke-width: 3.4; stroke-linecap: butt; stroke-dasharray: 2.6 0.9; transition: opacity 0.3s; }
  .arcos .brillo { stroke-width: 5; stroke-dasharray: none; }
  .origen { stroke: var(--ceniza); stroke-width: 0.8; opacity: 0.6; }
  .piedra-borde { fill: #0b0807; }
  .dovela { stroke: color-mix(in srgb, var(--ce-8, #ffc8a0) 7%, transparent); stroke-width: 0.5; }
  .cincel { stroke: #000; stroke-width: 0.5; opacity: 0.35; }
  .luz { mix-blend-mode: screen; pointer-events: none; }
  .arista { fill: none; stroke: color-mix(in srgb, var(--ce-9, #ffd2aa) 12%, transparent); stroke-width: 0.6; }
  .enchufe circle { fill: #120e0c; stroke: var(--ce-2, #3b302a); stroke-width: 0.8; }
  .enchufe path { fill: none; stroke: var(--ce-3, #4a3e36); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .enchufe.abierto circle { stroke: var(--c); stroke-opacity: 0.6; }
  .enchufe.abierto path { stroke: var(--c); }
  /* Beta: el ícono cerrado se puede mirar; al mirarlo, la talla toma un poco del color de su sector (sin destellos). */
  .enchufe.cerrado { cursor: help; outline: none; }
  .enchufe .toque { fill: transparent; stroke: none; }
  .enchufe.cerrado:hover circle:not(.toque), .enchufe.mirado circle:not(.toque) { stroke: var(--c); stroke-opacity: 0.45; }
  .enchufe.cerrado:hover path, .enchufe.mirado path { stroke: color-mix(in srgb, var(--c) 45%, var(--ce-3, #4a3e36)); }
  .enchufe.cerrado:focus-visible .toque { stroke: var(--ce-9, #ffd9b0); stroke-width: 0.8; stroke-dasharray: 2 2; }

  /* La ficha del sector cerrado: la misma placa que la ficha de un nodo en la Red, con la brasa asomando desde abajo. */
  .ficha {
    position: fixed; left: 0; top: 0; z-index: 30; pointer-events: none;
    background: var(--fuego-arista), #120806; /* opaca: flota sobre el anillo y el reparto, que no se vean a través */
    --f: 0.9rem; --luz: radial-gradient(90% 70% at 50% 120%, color-mix(in srgb, var(--br-6, #ff6e28) 20%, transparent), transparent 70%);
    display: grid; gap: 0.7rem; width: min(18rem, calc(100vw - 1.5rem)); padding: 0.95rem 1.1rem 1.05rem;
    animation: entrar 0.15s ease-out;
  }
  .calma .ficha, .quieto .ficha { animation: none; }
  .ficha header { display: flex; align-items: center; gap: 0.75rem; }
  .cara { width: 2.6rem; height: 2.6rem; flex: none; }
  .cara circle { fill: #120e0c; stroke: var(--c); stroke-opacity: 0.35; stroke-width: 0.8; }
  .cara path { fill: none; stroke: color-mix(in srgb, var(--c) 55%, var(--ce-3, #4a3e36)); stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
  .ficha h3 { margin: 0; font-size: 1.125rem; font-weight: 600; line-height: 1.2; color: var(--br-8, #ffb27a); }
  .ficha p { margin: 0; }
  .ficha .estado { margin-top: 0.2rem; font-size: 0.8125rem; color: var(--tenue); }
  .ficha .hace { font-size: 0.875rem; line-height: 1.4; color: var(--tinta); text-wrap: pretty; }
  .filas { display: grid; gap: 0.55rem; }
  .fila { display: grid; gap: 0.3rem; font-size: 0.875rem; color: var(--tinta); }
  .fila i { height: 2px; background: linear-gradient(to right, var(--c) calc(var(--p) * 100%), rgb(255 255 255 / 0.1) 0); }
  .fila.listo { color: var(--c); }
  .hoja { fill: url(#mot-hoja); stroke: #0b0807; stroke-width: 1.2; }
  /* El filo de cada hoja recibe la luz del fuego: una línea nítida, la espiral del diafragma. */
  .filo { fill: none; stroke: var(--br-7, #ff9d5c); stroke-width: 0.7; stroke-opacity: calc(0.45 + var(--t) * 0.4); stroke-dasharray: 0.32 1; } /* solo cerca del fuego */
  .resplandor { fill: none; stroke-width: 2.4; opacity: 0.75; pointer-events: none; }
  .aro-iris { fill: none; stroke: #0b0807; stroke-width: 1.6; }

  /* Capa 4: vidrio negro y una regla de 100 marcas, una por cada parte del calor. La luz es solo la de la estrella. */
  .estrella { pointer-events: none; }
  .regla { fill: none; stroke: var(--c4-linea); stroke-width: 1.6; stroke-dasharray: 0.12 0.88; stroke-dashoffset: 0.06; rotate: -90deg; }
  .regla.diez { stroke: var(--c4-media); stroke-width: 2.8; stroke-dasharray: 0.16 9.84; stroke-dashoffset: 0.08; }
  :global(:root.cielo) {
    & .motor { background: radial-gradient(38% 52% at 50% 52%, color-mix(in srgb, var(--br-5) 13%, transparent), transparent 72%), var(--fondo); }
    & .motor .k { color: var(--c4-estrella); }
    & .motor .placa-hierro::before { width: 0.75rem; height: 1px; border-radius: 0; background: var(--c4-linea); box-shadow: none; }
    & .motor .halo { display: none; }
    & .motor .surco { stroke: rgb(0 0 0 / 0.6); stroke-width: 5; }
    & .motor .arcos path { stroke-width: 2; stroke-dasharray: none; }
    & .motor .arcos .brillo { display: none; }
    & .motor .piedra-borde { fill: #050608; }
    & .motor .dovela { fill: #0b0d12; stroke: var(--c4-fina); }
    & .motor .cincel { display: none; }
    & .motor .aro-iris { stroke: var(--c4-linea); stroke-width: 0.6; }
    & .motor .ficha { background: var(--fuego-arista), #08090c; }
    & .motor :is(.enchufe circle:not(.toque), .cara circle, .lupa .fondo, .perilla) { fill: #0a0b0f; }
    & .motor .orbita i::after { width: calc(var(--z) * 0.9%); background: var(--br-8); }
  }

  .manija { cursor: grab; outline: none; }
  /* La Lupa (Óptica): se desliza al sector nuevo; mientras se arrastra, sigue al dedo sin demora. */
  .lupa { cursor: grab; outline: none; transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1); }
  .lupa.llevando { cursor: grabbing; transition: none; }
  .lupa.quieta { cursor: default; }
  .quieto .lupa { transition: none; }
  .lupa .mango { stroke: var(--ce-5, #8a6a4a); stroke-width: 3.2; stroke-linecap: round; filter: drop-shadow(0 0 1px #000); }
  .lupa .fondo { fill: #120e0c; }
  .lupa .aumento { fill: none; stroke: var(--c); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
  .lupa .vidrio { stroke: var(--br-7, #c79a5c); stroke-width: 1.3; }
  .lupa .brillo { fill: none; stroke: var(--ce-10, #fffdf4); stroke-width: 1; stroke-linecap: round; opacity: 0.8; }
  .lupa:hover .vidrio, .lupa:focus-visible .vidrio, .lupa.llevando .vidrio { stroke: var(--ce-9, #ffd59a); }
  .lupa:focus-visible .toque { stroke: var(--ce-9, #ffd9b0); stroke-width: 0.8; stroke-dasharray: 2 2; }
  .con-lupa { display: inline-flex; vertical-align: -0.3rem; margin-left: 0.3rem; }
  .con-lupa svg { width: 1rem; height: 1rem; fill: none; stroke: currentColor; stroke-width: 1.3; }
  .manija.activa { cursor: grabbing; }
  .toque { fill: transparent; }
  .perilla { fill: #1a1411; stroke: var(--ce-9, #ffd9b0); stroke-width: 1.1; }
  .punto { fill: var(--ce-9, #ffd9b0); }
  .manija:hover .perilla, .manija:focus-visible .perilla, .manija.activa .perilla { stroke: #fff; fill: var(--ce-2, #3a2a20); }
  .manija:focus-visible .toque { stroke: var(--ce-9, #ffd9b0); stroke-width: 0.8; stroke-dasharray: 2 2; }

  /* Las Brasas giran alrededor del canal, lentísimo: una sola capa que rota. */
  .orbita { pointer-events: none; animation: gira 140s linear infinite; will-change: transform; }
  .orbita i { position: absolute; inset: calc(3.8% + (var(--r) - 0.93) * 30%); transform: rotate(var(--g)); } /* radio ~96 de 104 */
  .orbita i::after {
    content: ''; position: absolute; left: 50%; top: 0; width: calc(var(--z) * 1.9%); aspect-ratio: 1; translate: -50% -50%; border-radius: 50%;
    background: radial-gradient(circle, var(--ce-10, #fff0c8), var(--br-7, #ff7a2e) 42%, transparent 70%);
  }
  .orbita i.gota::after { border-radius: 50% 50% 50% 0; rotate: -45deg; background: radial-gradient(circle at 40% 40%, var(--ce-10, #fffbe8), var(--br-8, #ffc46b) 45%, color-mix(in srgb, var(--br-7, #ffa03c) 30%, transparent) 70%, transparent 72%); }
  .orbita { inset: 0; }
  @keyframes gira { to { transform: rotate(360deg); } }

  .vistas { grid-area: der; align-self: start; position: relative; z-index: 1; /* encima de la tarjeta, que comparte el área y la tapaba */ display: flex; border-bottom: 1px solid color-mix(in srgb, var(--ce-9, #ffdcbe) 12%, transparent); }
  .vistas button {
    flex: 1 1 auto; min-height: 2.75rem; padding: 0 0.25rem; border: 0; white-space: nowrap; border-bottom: 2px solid transparent; margin-bottom: -1px;
    background: none; color: var(--ceniza); font: inherit; font-size: 0.875rem; cursor: var(--mano, pointer);
  }
  .vistas [aria-selected='true'] { color: var(--ce-9, #ffd9b0); border-bottom-color: var(--brasa); }
  .vistas button:focus-visible { outline: 2px solid var(--ce-9, #ffd9b0); outline-offset: -2px; }

  /* El reparto: sin tarjeta. Una columna de piedra a la derecha, filas separadas por una línea fina. */
  .reparto { display: grid; align-content: start; gap: 0.75rem; min-height: 0; overflow-y: auto; }
  .reparto p { margin: 0; }
  .reparto header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
  /* PC: la pestaña ya lo nombra; el título queda para los lectores de pantalla (en el celular se ve, no hay pestañas). */
  .reparto header h2 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .reparto header { justify-content: end; }
  h2 { margin: 0; font-size: 1.0625rem; font-weight: 600; }
  .guardados { display: flex; gap: 0.25rem; }
  .guardados button {
    display: grid; justify-items: center; gap: 0.2rem; min-width: 2.75rem; min-height: 2.75rem; padding: 0.3rem; border: 1px solid transparent;
    background: none; color: var(--ceniza); font: inherit; font-size: 0.6875rem; cursor: var(--mano, pointer);
  }
  .guardados i { display: block; width: 1.25rem; height: 1.25rem; border-radius: 50%; -webkit-mask: radial-gradient(circle, transparent 42%, #000 45%); mask: radial-gradient(circle, transparent 42%, #000 45%); opacity: 0.55; }
  .guardados [aria-checked='true'] { border-color: color-mix(in srgb, var(--br-7, #ff8a3d) 45%, transparent); color: var(--ce-9, #ffd9b0); background: color-mix(in srgb, var(--br-7, #ff7828) 7%, transparent); }
  .guardados [aria-checked='true'] i { opacity: 1; }
  .guardados button:focus-visible { outline: 2px solid var(--ce-9, #ffd9b0); outline-offset: 1px; }
  ul { display: grid; margin: 0; padding: 0; list-style: none; }
  li {
    display: grid; grid-template-columns: 1.25rem minmax(0, 1fr) auto; grid-template-areas: 'i n c' 'i e e'; align-items: center; gap: 0.15rem 0.75rem;
    padding: 0.65rem 0; border-top: 1px solid color-mix(in srgb, var(--ce-9, #ffdcbe) 9%, transparent);
  }
  li:last-child { border-bottom: 1px solid color-mix(in srgb, var(--ce-9, #ffdcbe) 9%, transparent); }
  li svg { grid-area: i; width: 1.25rem; height: 1.25rem; fill: none; stroke: var(--c); stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
  .nombre { grid-area: n; font-weight: 600; }
  .beta .nombre { color: var(--c); }
  .efecto { grid-area: e; font-size: 0.8125rem; color: var(--c); }
  .ctl { grid-area: c; display: flex; align-items: center; }
  .paso { --b: 0.55rem; width: 2.5rem; height: 2.5rem; margin-inline: 0.15rem; padding: 0; font-size: 1.25rem; }
  label { display: flex; align-items: baseline; gap: 0.1rem; border-bottom: 1px solid color-mix(in srgb, var(--ce-9, #ffdcbe) 25%, transparent); }
  label span { color: var(--ceniza); font-size: 0.8125rem; }
  input {
    width: 2.6rem; padding: 0.2rem 0; border: 0; background: none; color: #fff; font: inherit; font-size: 1.0625rem; font-weight: 600; text-align: right;
    -moz-appearance: textfield; appearance: textfield;
  }
  input::-webkit-inner-spin-button, input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
  input:focus-visible { outline: none; }
  label:focus-within { border-color: var(--c); }
  .iris { font-size: 0.8125rem; color: var(--br-8, #ffb27a); }
  .que { font-size: 0.8125rem; line-height: 1.45; color: var(--ceniza); }

  /* PC angosta (1024–1280): columnas más finas. */
  @media (max-width: 1280px) { .motor { grid-template-columns: 15rem minmax(0, 1fr) 18rem; gap: 0.6rem 1.5rem; } }
  @media (orientation: landscape) and (max-height: 800px) { li { padding-block: 0.5rem; } }
  /* 1280×720 y más bajo: filas más juntas, para que la explicación de abajo entre entera. */
  @media (orientation: landscape) and (max-height: 740px) { li { padding-block: 0.3rem; } .reparto { gap: 0.5rem; } }

  /* Vertical (celular): la temperatura arriba, el iris, Calentar / Enfriar, y abajo las secciones como tarjetas de hierro que se
     deslizan de costado (scroll-snap). La pantalla no scrollea: cada tarjeta, si no entra, scrollea adentro. */
  @media (orientation: portrait) and (max-width: 1100px) {
    .motor {
      grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto minmax(0, 1fr) auto auto clamp(10.5rem, 28svh, 15rem);
      grid-template-areas: 'tmp mon' 'esc esc' 'cor cor' 'pun pun' 'rail rail';
      gap: 0.3rem 1rem; padding: 3.5rem 1rem calc(var(--nav) + 0.5rem);
    }
    .k { font-size: 2rem; }
    .max { margin-top: 0.15rem; }
    .monedas { padding-top: 0; gap: 0.9rem; }
    .brasas .num { font-size: 1.25rem; }
    .puntos { grid-area: pun; position: relative; z-index: 1; display: flex; justify-content: center; margin-block: -0.45rem; }
    .puntos button { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; padding: 0; border: 0; background: none; cursor: pointer; }
    .puntos i { width: 0.45rem; height: 0.45rem; border-radius: 50%; background: var(--ce-2, #3a2e27); box-shadow: 0 0 0 1px var(--ce-3, #5a4a40); transition: background-color 0.2s; }
    .puntos [aria-selected='true'] i { background: var(--brasa); box-shadow: 0 0 0 1px var(--ce-9, #ffd9b0); }
    .puntos .aviso i { background: var(--br-5, #c2410c); }
    .puntos button:focus-visible { outline: 2px solid var(--ce-9, #ffd9b0); outline-offset: -2px; }
    .rail {
      grid-area: rail; display: flex; gap: 0.75rem; min-height: 0; overflow-x: auto; overflow-y: hidden;
      scroll-snap-type: x mandatory; overscroll-behavior-x: contain; scrollbar-width: none;
    }
    .rail::-webkit-scrollbar { display: none; }
    .columna { display: contents; }
    .vistas { display: none; }
    .otra { display: grid; }
    /* La tarjeta: una chapa de hierro con un remache en cada esquina. */
    .tarjeta {
      flex: 0 0 100%; align-self: stretch; scroll-snap-align: start; scroll-snap-stop: always; display: grid; align-content: start; overflow-y: auto;
      padding: 0.7rem 0.9rem 0.8rem; border: 1px solid var(--hierro);
      background:
        radial-gradient(circle at 0.45rem 0.45rem, var(--ce-3, #5a4a40) 1.5px, transparent 2.5px), radial-gradient(circle at calc(100% - 0.45rem) 0.45rem, var(--ce-3, #5a4a40) 1.5px, transparent 2.5px),
        radial-gradient(circle at 0.45rem calc(100% - 0.45rem), var(--ce-3, #5a4a40) 1.5px, transparent 2.5px), radial-gradient(circle at calc(100% - 0.45rem) calc(100% - 0.45rem), var(--ce-3, #5a4a40) 1.5px, transparent 2.5px),
        linear-gradient(var(--c4-placa-lisa, #17110e), var(--c4-placa-lisa, #0f0b09));
    }
    .t-reparto, .t-hitos, .t-bif { padding-top: 0.7rem; }
    .t-flujo, .t-hitos { grid-template-rows: minmax(0, 1fr); overflow: hidden; } /* su lista scrollea adentro */
    .t-hitos { display: grid; }
    .reparto { gap: 0.25rem; align-content: start; overflow: visible; }
    .reparto header { justify-content: space-between; }
    .reparto header h2 { position: static; width: auto; height: auto; overflow: visible; clip-path: none; }
    h2 { font-size: 0.9375rem; }
    li { padding: 0.15rem 0; gap: 0 0.6rem; grid-template-columns: 1.1rem minmax(0, 1fr) auto; }
    .efecto { font-size: 0.75rem; margin-top: -0.4rem; padding-bottom: 0.25rem; }
    .paso { width: 2.75rem; height: 2.75rem; }
    input { padding-block: 0.6rem; margin-block: -0.6rem; }
    .que { display: none; }
    .iris { font-size: 0.75rem; }
  }
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    .motor { padding-top: 3.1rem; gap: 0.2rem 1rem; }
    .k { font-size: 1.625rem; }
    .rot { font-size: 0.6875rem; }
    .guardados button { padding: 0.15rem 0.3rem; }
    .iris { display: none; }
  }
  @media (prefers-reduced-motion: reduce) { .puntos i { transition: none; } }
</style>
