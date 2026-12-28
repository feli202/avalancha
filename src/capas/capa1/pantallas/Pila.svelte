<script lang="ts">
  // La pila ocupa toda la ventana, detrás de la interfaz. Clic, toque o barra espaciadora = Puñado.
  import { onMount } from 'svelte'
  import { Tween } from 'svelte/motion'
  import { CFG1, CFG3, CFG4, estira, hayExpansion, rojoPorArea, anillos, bono, fatigaLog10, pareja, reglaCalor, canalEspacio, caudal, densidad, enfriando, escarchaActiva, estadoPozo, hayLuz, hayPozo, pozoActivo, golpeCalor, tEquilibrio, puntoRuptura, multAnillos, multColor, punado, type DefectoId } from '../../../core'
  import { ALTURA_DE_COLOR, COLOR_CSS, PilaVisual, RITMO_MAX, brillo } from '../render/pilaVisual'
import { SKIN_DEFECTO } from '../render/lienzo'
  import { txt } from '../../../strings'
  import { formato, formatoMult } from '../../../ui/formato'
  import { ajustes, fpsTope, quieto } from '../../../ui/ajustes.svelte'
  import { enCielo, paletaArena } from '../../../ui/cielo.svelte'
  import { EFECTOS, FONDOS, MARCOS, css } from '../../../render/paletas'
  import { marco } from '../render/marcos'
  import { contarAvalancha, muestraAvalancha } from '../../../guardado/historial'
  import { camara, enZoomMaximo, geoPila, hayPanel, historial, invitaTocar, juego, ponerZoom, progresoCompresion, sismo, vigia, zoomActual } from '../../../ui/juego.svelte'
  import { elegido } from '../../../ui/logros'
  import * as sonido from '../../../ui/sonido'
  import { grabacion } from '../../../ui/grabacion'
  import { GRIETAS } from '../../../ui/grietas'
  import { Rafaga } from '../../../ui/rafaga'

  const ANILLO_SEP = 8 // px CSS entre la pila y el anillo de Compresión
  const LEJOS = 0.5 // cámara de la pantalla de título
  const ACERCAR_MS = 1400 // al entrar, la cámara se acerca; el primer grano del Caudal cae a 1 s
  const CAIDA_MS = 450 // lo que tarda en caer un grano a la vista (animación caida del CSS)
  const LLUVIA_MS = 125 // uno cada tanto: 8 por segundo derrumban el centro 2 veces por segundo (menos de 3 destellos)
  const EN_TITULO = 20 // granos que caen con el título puesto; el resto, a la vista, apenas se va
  const SUMAR_MS = 200 // los derrumbes del primer toque llegan en varias tandas del worker: se muestran juntos
  const IMPLOSION_MS = 900 // lo que dura la animación implotar del CSS
  const QUIETA_MS = 60_000 // modo ahorro: sin toques por este lapso, la pila deja de animarse (se sigue ganando igual)
  const FPS_TAPADA = 4 // con Cristalización o Automatización encima: solo se siguen los cambios (compresiones, anillos)

  const MARCO_LADO = 1.6 // en radios: el marco más grande (Polaroid) llega a 1,54
  const MARCO_MIN = 12 // px CSS: con la pila recién vacía el marco no se achica a un punto

  let canvas: HTMLCanvasElement
  let lienzoMarco: HTMLCanvasElement
  let cajaAncho = $state(0), cajaAlto = $state(0)
  const paleta = $derived(paletaArena())
  const fondoId = $derived(elegido('fondo', FONDOS, ajustes.fondo, juego.logros))
  const marcoId = $derived(elegido('marco', MARCOS, ajustes.marco, juego.logros))
  /** El marco es parte de la pila: va pegado a su borde (PilaVisual.bordeCss); con zoom se abre con él sin agrandarse. Se redibuja en el
   *  canvas del tamaño de la región (no del marco: con zoom máximo sería enorme) solo cuando cambia algo. */
  let marcoDibujado = -1
  let foco = $state(0) // radio del círculo nítido (PilaVisual.focoCss): afuera el marco se apaga como la pila desenfocada
  let radioMarco = $state(0)
  $effect(() => { void [marcoId, paleta, cajaAncho, cajaAlto]; marcoDibujado = -1 })
  function dibujarMarco(r: number) {
    const dpr = devicePixelRatio, w = cajaAncho, h = cajaAlto, L = r * MARCO_LADO
    if (!lienzoMarco || !w || !h) return
    if (lienzoMarco.width !== Math.round(w * dpr) || lienzoMarco.height !== Math.round(h * dpr)) {
      lienzoMarco.width = Math.round(w * dpr)
      lienzoMarco.height = Math.round(h * dpr)
    }
    const g = lienzoMarco.getContext('2d')!
    g.setTransform(1, 0, 0, 1, 0, 0)
    g.clearRect(0, 0, lienzoMarco.width, lienzoMarco.height)
    g.setTransform(dpr, 0, 0, dpr, dpr * (w / 2 - L), dpr * (h / 2 - L)) // marco() centra en (L, L)
    // El marco sigue el borde (r) pero no se agranda con el zoom: los adornos quedan del tamaño de la pila encuadrada.
    marco(g, marcoId, L, r, css(paleta[1]), Math.min(r, foco || r))
    marcoDibujado = r
  }
  /** Logro secreto Arena: granos de un solo color de la paleta en uso, elegido al azar en cada lluvia. */
  const ESQUIRLAS = 18 // cristales de la cinemática del Infinito
  const VAPOR = 9 // nubes de vapor de la Fundición
  const GRANOS_RAYO = 4 // granos por dirección en la Ignición (4 en cruz, 4 en diagonal)
  const GRANOS_LLUVIA = 80
  const colorLluvia = $derived.by(() => {
    if (!juego.lluvia) return ''
    return css(paleta[Math.floor(Math.random() * paleta.length)])
  })
  /** Radio máximo de la pila en px CSS: el ancho de .tope (App.svelte fija --pila-radio-max). */
  let radioMax = $state(0)
  let sinWebGL = $state(false)
  const comp = $derived(progresoCompresion(juego.s))
  const ra = $derived(juego.radioPila + ANILLO_SEP)
  /** El aro del Pozo gravitatorio (Capa 4), por afuera del de Compresión: se vacía con el pulso y se llena con la recarga. */
  const pulso = $derived.by(() => {
    if (!hayPozo(juego.s)) return null
    const { activo, falta, dura, recarga } = estadoPozo(juego.s)
    return { activo, p: !recarga ? 1 : activo ? falta / dura : 1 - falta / recarga }
  })
  // Textos flotantes y anillos (SPEC 6.2). Animaciones de CSS (transform y opacidad): no pasan por el hilo principal.
  type Efecto = {
    id: number; texto?: string; anillo?: { r: number; color: string }; ola?: { r: number; color: string; oscura?: boolean }
    /** SPEC 6.5: la pila implota con una estela de los cuatro colores, destello blanco y la Densidad nueva. */
    compresion?: { r: number; densidad: string; ligera?: boolean; primera?: boolean }
    /** La primera avalancha después del primer toque: un destello que sale de la pila. */
    chispa?: { r: number }
    /** Los derrumbes del primer toque, arriba de la pila. */
    primer?: { r: number; texto: string }
  }
  /** Durante la implosión la pila de pantalla se queda con los granos de antes de comprimir; al terminar, se vacía. */
  let implotando = $state(false)
  // Con un reloj y no con animationend: la estela puede no animar (Reducir destellos) o salir de `efectos` antes de terminar.
  let implotaHasta = 0
  // Compresiones seguidas (Lecho infinito, entrada a un Defecto): compresiones seguidas no reinician la animación; se cuentan (×N).
  const rafaga = new Rafaga()
  let seguidas = $state(0)
  // En las ligeras la pila de pantalla no se vacía: sigue con lo que tenía más lo de la corrida nueva (la completa sí la vacía).
  let granosExtra = 0
  const ESTELA = `conic-gradient(${[...COLOR_CSS, COLOR_CSS[0]].join(', ')})`
  const ESTELA_CIELO = 'conic-gradient(var(--c4-estrella), var(--c4-tinta), transparent 60%, var(--c4-estrella))'
  let efectos = $state<Efecto[]>([])
  let siguiente = 0
  const efecto = (e: Omit<Efecto, 'id'>) => (efectos = [...efectos.slice(-3), { ...e, id: siguiente++ }])
  const quitar = (id: number) => (efectos = efectos.filter((e) => e.id !== id))

  /** El arranque de una partida nueva: la pila no aparece hecha. Los granos caen a la vista de a uno, desde el título, y se van
   * derrumbando. Con los granos iniciales queda al borde de una avalancha y espera ahí: la dispara el primer toque (o el primer
   * Caudal, o el primer anillo). Solo se ve: la economía tiene los suyos. */
  let cayendo = $state.raw<{ t: number; px: number }[]>([]) // los que están en el aire: ms en que tocan la pila y lado en px CSS
  let llegada = !juego.hayPartida && juego.titulo && !quieto() ? { puestos: 0, proximo: 0 } : null
  function puestos(ahora: number, granos: number, camara: number) {
    if (!llegada) return granos
    if (juego.vistos.punado || quieto() || juego.s.caudal > 0 || anillos(granos) > 0) {
      llegada = null // de golpe: el primer toque es una avalancha con todo lo que faltaba caer
      cayendo = []
      return granos
    }
    const enAire = cayendo.filter((g) => g.t > ahora)
    if (enAire.length < cayendo.length) { llegada.puestos += cayendo.length - enAire.length; cayendo = enAire }
    if (ahora >= llegada.proximo && llegada.puestos + cayendo.length < (juego.titulo ? EN_TITULO : CFG1.granos_iniciales)) {
      llegada.proximo = ahora + LLUVIA_MS
      cayendo = [...cayendo, { t: ahora + CAIDA_MS, px: zoomActual() * camara }]
    }
    return llegada.puestos
  }

  /** Lo que dio cada Puñado, junto al dedo: "por segundo" cuenta solo el Caudal, y al principio tocar rinde más. */
  let toques = $state.raw<{ id: number; x: number; y: number; texto: string }[]>([])
  let toqueId = 0
  function soltar(e?: PointerEvent) {
    const antes = juego.s.energia
    vigia.clic(Date.now()) // Esto no es un clicker: cuentan todos, también los que el tope del Puñado no deja pasar
    juego.s = punado(juego.s)
    const gano = juego.s.energia.sub(antes)
    if (e && juego.vistos.punado && gano.gte(1)) toques = [...toques.slice(-4), { id: ++toqueId, x: e.clientX, y: e.clientY, texto: `+${formato(gano)}` }]
    if (!juego.vistos.punado) juego.vistos = { ...juego.vistos, punado: true }
  }

  // Zoom: rueda (y el pellizco del trackpad, que llega como rueda con Ctrl) y pellizco con dos dedos.
  function rueda(e: WheelEvent) {
    e.preventDefault() // con Ctrl, el navegador haría zoom de la página
    ponerZoom(zoomActual() * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002)))
  }
  const dedos = new Map<number, PointerEvent>()
  let pellizco = { d: 0, z: 0 }
  const distancia = () => {
    const [a, b] = [...dedos.values()]
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
  }
  function bajar(e: PointerEvent) {
    dedos.set(e.pointerId, e)
    canvas.setPointerCapture(e.pointerId)
    if (dedos.size === 2) pellizco = { d: distancia(), z: zoomActual() }
    else if (dedos.size === 1) { soltar(e); mantener() } // el segundo dedo de un pellizco no es un Puñado
  }
  /** Logro Alud: con la pila apretada caen Puñados seguidos, al ritmo máximo. No cuentan como clics (galleta). */
  let repetir: ReturnType<typeof setInterval> | undefined
  function mantener() {
    clearInterval(repetir)
    if (!bono(juego.s, 'punado_mantener')) return
    repetir = setInterval(() => {
      if (dedos.size !== 1 || hayPanel()) clearInterval(repetir)
      else juego.s = punado(juego.s)
    }, 1000 / CFG1.punado.max_por_segundo)
  }
  function mover(e: PointerEvent) {
    if (!dedos.has(e.pointerId)) return
    dedos.set(e.pointerId, e)
    if (dedos.size === 2 && pellizco.d > 0) ponerZoom((pellizco.z * distancia()) / pellizco.d)
  }
  const levantar = (e: PointerEvent) => dedos.delete(e.pointerId)

  function tecla(e: KeyboardEvent) {
    // En un botón o un campo, la barra hace lo suyo.
    if (e.code !== 'Space' || hayPanel() || e.target instanceof HTMLButtonElement || e.target instanceof HTMLInputElement) return
    e.preventDefault()
    soltar()
  }

  const LUZ = 80 // celdas por segundo que recorre una avalancha con la Velocidad de la luz sin mejorar; sube lo mismo que lo que calienta (solo se ve)
  const frio = new Tween(0) // Enfriar: la pila escarchada (0..1)
  onMount(() => {
    const pila = new PilaVisual(canvas)
    sinWebGL = pila.sinWebGL
    // Los granos iniciales derrumban al montar, antes del primer toque: esos no cuentan.
    let primera = invitaTocar()
    let delToque = 0 // derrumbes del primer toque; -1 cuando ya se mostraron
    if (!primera) delToque = -1
    pila.alMedir = (m) => (juego.medidas = m)
    // Durante la cinemática del Infinito: nada de textos, sonidos ni récords nuevos.
    const fin = () => juego.cinematica
    pila.alAvalancha = (n) => {
      if (fin() || delToque >= 0) return // la del primer toque tiene su propio número
      efecto({ texto: txt.avalancha(n) })
      sonido.avalancha(n)
      juego.s = golpeCalor(juego.s) // Capa 3: una avalancha gigante da un golpe de calor (sin Fundiciones no hace nada)
    }
    // I9: el récord (y sus logros) es la avalancha de un grano solo; las tandas suman muchas y no cuentan.
    pila.alMuestra = (n) => {
      if (fin() || llegada) return
      muestraAvalancha(historial, n)
      vigia.avalancha(n)
      if (n > juego.record) juego.record = n
    }
    pila.alTamano = (n) => {
      if (fin()) return
      if (llegada) return // todavía nadie tocó: ni suena ni se anota
      if (primera && juego.vistos.punado && n > 0) {
        primera = false
        juego.primera = true
        sonido.hito('milestone')
        efecto({ chispa: { r: Math.max(pila.radioCss, 48) } })
        setTimeout(() => {
          efecto({ primer: { r: pila.bordeCss, texto: txt.primerToque(formato(delToque)) } })
          delToque = -1
        }, SUMAR_MS)
      }
      if (!primera && delToque >= 0) delToque += n
      sismo.push(n)
      sonido.derrumbe(n)
      contarAvalancha(historial, n)
      if (sismo.length > 1000) sismo.shift() // nadie lo vacía hasta que aparece el sismógrafo
    }
    $effect(() => void (pila.destellos = ajustes.reducirDestellos))
    $effect(() => void (pila.calma = ajustes.calma))
    $effect(() => void document.documentElement.classList.toggle('tapado', juego.panel !== null)) // las escenas de capa4/render/gl.ts la miran
    $effect(() => void (pila.ahorro = ajustes.bateria))
    $effect(() => void (pila.resolucion = ajustes.bateria ? 0.5 : 1))
    let tocadoEn = performance.now()
    const tocar = () => (tocadoEn = performance.now())
    for (const ev of ['pointerdown', 'keydown', 'wheel'] as const) addEventListener(ev, tocar, { capture: true, passive: true })
    $effect(() => void (pila.paleta = paleta))
    $effect(() => void (pila.efecto = EFECTOS.indexOf(elegido('efecto', EFECTOS, ajustes.efecto, juego.logros))))
    $effect(() => void (pila.fondo = enCielo() && fondoId === 'noche' ? 'vacio' : fondoId))
    $effect(() => void (pila.cielo = enCielo()))
    $effect(() => void (pila.geometria = geoPila()))
    $effect(() => void (pila.defecto = SKIN_DEFECTO[juego.s.defectos.actual as DefectoId] ?? 0))
    // Cargas con giro (pulido/defectos_giro.md): la 4 suma la skin de la pareja; la 5, la pila fundida.
    $effect(() => void (pila.defecto2 = SKIN_DEFECTO[pareja(juego.s) as DefectoId] ?? 0))
    $effect(() => void (pila.fundida = reglaCalor(juego.s) ? 1 : 0))
    // Fatiga: las grietas llegan más lejos con cada ÷10 perdido (0 → 1, se cierran con la Compresión).
    $effect(() => { pila.desgaste = fatigaLog10(juego.s) > 0 ? Math.round(200 * (1 - Math.exp(-0.6 * fatigaLog10(juego.s)))) / 200 : 0 })
    // SPEC_CAPA1 §9: la escarcha del borde crece con la barra al Punto de ruptura (logX / P).
    // Capa 3: la pila incandescente según la Temperatura actual (de 300 K a la Ignición), en centésimos para no redibujar en cada tick.
    const TP = CFG3.temperatura
    $effect(() => { const f = juego.s.fuego; pila.calor = f.fundiciones > 0 && !enCielo() ? Math.round(100 * Math.min(1, Math.max(0, (f.tAct - TP.inicial) / (TP.ignicion - TP.inicial)))) / 100 : 0 })
    $effect(() => { pila.escarcha = escarchaActiva(juego.s) && !enCielo() ? Math.round((1000 * juego.s.escarcha.logX) / puntoRuptura(juego.s)) / 1000 : 0 })
    // Capa 3, Enfriar (el Temple): la pila se escarcha a medida que baja la Temperatura, de la de equilibrio hacia 300 K; al
    // calentar se deshiela en ~1,5 s (de golpe con Reducir movimiento o ahorro). En centésimos, para no redibujar en cada cuadro.
    $effect(() => {
      const teq = tEquilibrio(juego.s), hondo = Math.min(1, Math.max(0, (teq - juego.s.fuego.tAct) / Math.max(1, teq - TP.inicial)))
      frio.set(enfriando(juego.s) ? 0.35 + 0.65 * hondo : 0, { duration: quieto() ? 0 : 1500 })
    })
    $effect(() => void (pila.frio = Math.round(100 * frio.current) / 100))
    $effect(() => void (pila.pozo = pozoActivo(juego.s) ? 1 : 0))
    // La Expansión: la grilla arranca en una parte de su máximo y crece hasta él, así nunca pesa más que la de siempre.
    const MAXIMO = CFG4.expansion.radio_max
    $effect(() => void (pila.grilla = hayExpansion(juego.s) ? estira(juego.s) / MAXIMO : 0))
    $effect(() => void (pila.rojo = hayExpansion(juego.s) ? [1 / MAXIMO, rojoPorArea(juego.s)] : [0, 0]))
    $effect(() => void (pila.luz = hayLuz(juego.s) ? LUZ * 10 ** canalEspacio(juego.s, 'T').luz : 0))
    $effect(() => void (pila.radioMax = radioMax || Infinity))
    $effect(() => void (pila.acercar = juego.zoom))
    canvas.addEventListener('wheel', rueda, { passive: false })
    let cuadroAntes = 0
    let compZoom = juego.s.compresiones
    camara.foto = () => pila.foto()
    let entro = juego.titulo ? -1 : 0 // ms en que se tocó Jugar (0: no hubo título)
    let anillosAntes = anillos(juego.s.granos)
    const coloresVistos = () => CFG1.colores.filter((_, i) => juego.vistos[`color${i}`]).length
    let coloresAntes = coloresVistos()
    sonido.fondo(coloresAntes)
    const brillos = [0, 0, 0, 0]
    let compAntes = juego.s.compresiones
    let infAntes = juego.s.infinitos
    let gigantesAntes = juego.s.estrella.criticalidad.n, centroAntes = juego.s.estrella.antiarena.centro
    let cristalesAntes = juego.s.cristales
    let granosAntes = juego.s.granos
    let saltosAntes = juego.saltos
    let manoAntes = juego.aMano
    grabacion.pila = pila
    const TAPAR_MS = 1500 // más que la animación más larga de entrada de Capas.svelte (1,1 s)
    let tapadaDesde = 0
    let marcoAntes = 0
    let proximo = 0 // ms del próximo cuadro con la tasa de refresco de Ajustes
    // Tapada, con un temporizador lento en vez de pedir cuadros: el navegador no produce cuadros para nada.
    let espera: ReturnType<typeof setTimeout> | undefined
    const otra = () => (pila.tapada ? (espera = setTimeout(() => cuadro(performance.now()), 1000 / FPS_TAPADA)) : (raf = requestAnimationFrame(cuadro)))
    let raf = requestAnimationFrame(cuadro)
    function cuadro(ahora: number) {
      // Modo grabación (debug): el guion maneja la pila; acá no pasa nada más.
      if (grabacion.cuadro) return void ((raf = requestAnimationFrame(cuadro)), grabacion.cuadro(ahora))
      // Tasa de refresco (Ajustes, nunca más de 60; 20 con ahorro): solo visual; la economía corre en su propio reloj (juego.svelte.ts).
      {
        const paso = 1000 / (pila.tapada ? FPS_TAPADA : fpsTope())
        if (ahora < proximo - 1) return void otra()
        proximo = Math.max(proximo + paso, ahora - paso)
      }
      pila.quieta = ajustes.bateria && ahora - tocadoEn > QUIETA_MS
      const s = juego.s
      // Microscopio: tiempo real con el zoom al máximo en esta Compresión (sin contar el título ni la pestaña oculta).
      if (s.compresiones !== compZoom) (compZoom = s.compresiones), (juego.zoomMaxS = 0)
      if (enZoomMaximo() && !juego.titulo) juego.zoomMaxS += Math.min(0.1, (ahora - cuadroAntes) / 1000)
      cuadroAntes = ahora
      // Título: la pila quieta y lejos. Al entrar, la cámara se acerca.
      if (!juego.titulo && entro < 0) entro = ahora
      const t = entro < 0 ? 0 : quieto() || !entro ? 1 : Math.min(1, (ahora - entro) / ACERCAR_MS)
      pila.zoom = LEJOS + (1 - LEJOS) * (1 - (1 - t) ** 3)
      // Vuelta de una ausencia: lo que pasó afuera (compresiones, anillos, colores) no se anima; la pila salta a su foto.
      if (juego.saltos !== saltosAntes) {
        saltosAntes = juego.saltos
        compAntes = s.compresiones
        rafaga.olvidar()
        granosExtra = 0
        infAntes = s.infinitos
        anillosAntes = anillos(s.granos)
        coloresAntes = coloresVistos()
      }
      // CORRECCIONES 2: lo automático (Compresión, Infinito) se ve pero no suena.
      const aMano = juego.aMano !== manoAntes
      manoAntes = juego.aMano
      // Comprimir (a mano o la automática): implosión. La pila de pantalla se congela con lo que tenía.
      if (s.compresiones > compAntes) {
        const vista = rafaga.comprimir(s.compresiones - compAntes, ahora)
        seguidas = rafaga.n
        granosExtra = vista === 'completa' || implotando ? 0 : granosAntes
        if (vista === 'completa') {
          implotando = true
          implotaHasta = ahora + IMPLOSION_MS
        }
        if (vista && aMano) sonido.compresion(IMPLOSION_MS)
        // Ligera: sin implotar ni congelar la pila; la estela y la Densidad pasan por encima de la pila que sigue.
        if (vista) efecto({ compresion: { r: Math.max(pila.radioCss, 48), densidad: formatoMult(densidad(s)), ligera: vista === 'ligera', primera: s.compresiones === 1 && s.infinitos === 0 } })
      }
      // Un Infinito solo en medio de la ráfaga: la pila tampoco se vacía. Si no, la cámara se acercaba a la vacía con la grande todavía dibujada.
      if (s.infinitos > infAntes && seguidas && !implotando) granosExtra = granosAntes
      compAntes = s.compresiones
      if (rafaga.vencer(ahora)) seguidas = 0
      if (juego.enRafaga !== seguidas > 1) juego.enRafaga = seguidas > 1
      // SPEC_CAPA1 §11: el primer Infinito es la cinemática (CSS de abajo); los siguientes, los Cristales sobre la pila.
      // Solo el Infinito a mano: el automático llega cada pocos segundos y su aviso va juntado (avisoAutomatico).
      if (s.infinitos > infAntes && infAntes > 0 && aMano && ajustes.aviso_infinito) {
        sonido.hito('milestone')
        efecto({ ola: { r: Math.max(pila.radioCss, 48), color: 'var(--hielo)' } })
        efecto({ texto: txt.cristal.ganados(formato(s.cristales.sub(cristalesAntes))) })
      }
      cristalesAntes = s.cristales
      infAntes = s.infinitos
      // Las otras capas y los paneles (Logros, Ajustes…) son opacos: pasada su entrada (TAPAR_MS), la pila deja de dibujarse hasta volver a la Arena.
      if (juego.capa === 'arena' && !juego.panel) tapadaDesde = 0
      else tapadaDesde ||= ahora
      pila.tapada = tapadaDesde > 0 && ahora - tapadaDesde > TAPAR_MS
      if (implotando && ahora >= implotaHasta) implotando = false
      if (implotando) pila.cuadro(ahora, granosAntes, 0, brillos)
      else {
        // juego.nivelColores: nivel simulado desde el panel de debug (0 = el real)
        s.colores.forEach((nivel, i) => (brillos[ALTURA_DE_COLOR[i]] = brillo(multColor(i, juego.nivelColores || nivel).log10())))
        pila.cuadro(ahora, granosExtra + puestos(ahora, s.granos, pila.zoom), juego.titulo || juego.cinematica ? 0 : caudal(s), brillos)
        granosAntes = granosExtra + s.granos
      }
      juego.escalaK = pila.escalaK
      const zm = Math.round(pila.pxAuto * 100) / 100
      if (zm !== juego.zoomMin) juego.zoomMin = zm
      const r = Math.round(pila.radioCss)
      if (r !== juego.radioPila) juego.radioPila = r
      // El marco sigue al borde de la pila, suave (al crecer el radio salta de a una celda).
      if (!pila.tapada && marcoId !== 'ninguno') {
        const objetivo = Math.max(pila.bordeCss, MARCO_MIN)
        const k = radioMarco ? 1 - Math.exp(-Math.min(0.1, (ahora - marcoAntes) / 1000) * 10) : 1
        radioMarco = Math.abs(objetivo - radioMarco) < 0.3 ? objetivo : radioMarco + (objetivo - radioMarco) * k
        foco = Math.round(pila.focoCss)
        if (Math.abs(radioMarco - marcoDibujado) > 0.25) dibujarMarco(radioMarco)
      }
      marcoAntes = ahora
      // SPEC 5: el color nuevo recorre la pila, del centro al borde.
      const c = coloresVistos()
      if (c > coloresAntes) sonido.hito('color')
      if (c !== coloresAntes) sonido.fondo(c)
      if (c > coloresAntes) efecto({ ola: { r: Math.max(pila.radioCss, 48), color: COLOR_CSS[ALTURA_DE_COLOR[c - 1]] } })
      coloresAntes = c
      // Capa 4: una avalancha gigante cruza la pila entera; una implosión la cierra sobre el centro.
      const { criticalidad: gig, antiarena: anti } = s.estrella
      const enArena = juego.capa === 'arena'
      if (enArena && gig.n > gigantesAntes) { pila.echar(RITMO_MAX); efecto({ texto: txt.vacio.criticalidad.cayo }); sonido.avalancha(100) }
      if (enArena && anti.centro > centroAntes) { efecto({ ola: { r: Math.max(pila.radioCss, 48), color: 'var(--c4-estrella)', oscura: true } }); sonido.hito('color') }
      gigantesAntes = gig.n; centroAntes = anti.centro
      // Si se ganan varios en un cuadro (saltos de debug) se muestra uno solo, el último.
      const n = anillos(s.granos)
      if (n > anillosAntes) {
        sonido.hito('ring')
        const mult = multAnillos(s).pow(1 / n).toNumber()
        juego.anilloNuevo = { id: n, texto: txt.anillo(n, mult) } // el texto va junto al contador de abajo: sobre el mandala no se lee
        efecto({ anillo: { r: pila.radioCss, color: pila.colorDominante() } })
      }
      anillosAntes = n
      otra()
    }
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(espera)
      clearInterval(repetir)
      for (const ev of ['pointerdown', 'keydown', 'wheel'] as const) removeEventListener(ev, tocar, { capture: true })
      pila.destruir()
    }
  })
</script>

<svelte:window onkeydown={tecla} />

<div class="pila" style:--rp="{juego.radioPila}px" class:arriba={juego.titulo && !juego.hayPartida && !quieto()} class:implota={implotando} class:cristaliza={juego.cinematica === 'infinito'} class:funde={juego.cinematica === 'fundicion'} class:plasma={juego.cinematica === 'ignicion'} class:quieto={quieto()}>
  <canvas bind:this={canvas} onpointerdown={bajar} onpointermove={mover} onpointerup={levantar} onpointercancel={levantar} aria-label={txt.pila}></canvas>
  <div class="tope" bind:clientWidth={radioMax}></div>
  {#if sinWebGL}<p class="sin-webgl" role="alert">{txt.sinWebGL}</p>{/if}
  {#if juego.lluvia && !quieto()}
    {#key juego.lluvia.id}
      <div class="lluvia" style:--c={colorLluvia} aria-hidden="true">
        {#each { length: GRANOS_LLUVIA } as _, i}<i style:left="{(i * 37.3) % 100}%" style:--d="{(i * 0.173) % 1.7}s" style:--v="{1.1 + ((i * 0.29) % 0.9)}s"></i>{/each}
      </div>
    {/key}
  {/if}
  <!-- El marco, recortado a la región de la pila (en el celular no tapa la Energía ni el sismógrafo) y debajo del anillo de
       Compresión: un marco con relleno (Galleta, Polaroid) no lo tapa. -->
  <!-- Con zoom el borde pasa el círculo nítido: afuera el marco se apaga como la pila desenfocada (lienzo.ts, u_foco).
       La rampa empieza recién cuando el marco ya se salió del foco, así encuadrado no se apaga nada. -->
  <div class="caja-marco" class:oculto={juego.titulo || juego.cinematica === 'fin' || juego.cinematica === 'fundicion' || juego.cinematica === 'ignicion' || marcoId === 'ninguno'} aria-hidden="true" bind:clientWidth={cajaAncho} bind:clientHeight={cajaAlto}
    style:--foco="{foco * (1 + Math.max(0, 2.6 - (1.6 * radioMarco) / (foco || 1)))}px">
    <!-- Gira despacio alrededor de la pila con una animación CSS de `rotate` (aparte del `transform` de la implosión). -->
    <canvas class="marco" class:gira={!quieto() && juego.capa === 'arena' && marcoId !== 'ninguno' && marcoId !== 'alas' && !juego.titulo} style:--vuelta="{CFG1.marco.segundos_por_vuelta}s" bind:this={lienzoMarco}></canvas>
  </div>
  <div class="efectos" class:quieto={quieto()} aria-hidden="true">
    {#if juego.vistos.compresion && comp.meta !== undefined}
      <!-- Compresión: el anillo se cierra con el progreso (escala logarítmica); al 100 % brilla. -->
      <svg class="compresion aparece" width={2 * ra + 8} height={2 * ra + 8} viewBox="{-ra - 4} {-ra - 4} {2 * ra + 8} {2 * ra + 8}">
        <circle class="via" r={ra} />
        <circle class="arco" r={ra} pathLength="1" stroke-dashoffset={1 - comp.p} />
      </svg>
    {/if}
    {#if pulso}
      {@const rp = ra + 7}
      <svg class="pulso" class:activo={pulso.activo} width={2 * rp + 8} height={2 * rp + 8} viewBox="{-rp - 4} {-rp - 4} {2 * rp + 8} {2 * rp + 8}">
        <circle class="via" r={rp} />
        <circle class="arco" r={rp} pathLength="1" stroke-dashoffset={1 - pulso.p} />
      </svg>
    {/if}
    {#if juego.cinematica === 'fin'}
      <!-- C13, fin de la Capa 2: el hielo cubre la pila entera y se queda; se agrieta desde el centro y por las grietas
           sale un resplandor de brasas, como si hubiera calor debajo. Sin texto. -->
      <div class="cine final" style:--r="{Math.max(juego.radioPila, 48) + ANILLO_SEP}px">
        <div class="helada"></div>
        <svg viewBox="-100 -100 200 200">
          <defs><filter id="brasa" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" /></filter></defs>
          <g class="calor" filter="url(#brasa)">{#each GRIETAS as d, i}<path {d} pathLength="1" style:--i={i} />{/each}</g>
          <g class="grieta">{#each GRIETAS as d, i}<path {d} pathLength="1" style:--i={i} />{/each}</g>
          <g class="ascua">{#each GRIETAS as d, i}<path {d} pathLength="1" style:--i={i} />{/each}</g>
        </svg>
      </div>
    {:else if juego.cinematica === 'fundicion'}
      <!-- Capa 3, la Fundición (FUNDICION_MS): el hielo de la Capa 2 cubre la pila; la pila se derrite del centro hacia afuera
           (un frente de lava que se abre), el hielo se evapora hacia arriba y queda una brasa latiendo en el medio. -->
      <div class="cine fundir" style:--r="{Math.max(juego.radioPila, 48) + ANILLO_SEP}px">
        <div class="helada"></div>
        <div class="lava"></div>
        {#each { length: VAPOR } as _, i}<i style:--x="{((i * 37) % 80) - 40}%" style:--d="{1.3 + ((i * 0.23) % 1.1)}s"></i>{/each}
        <b class="brasa"></b>
      </div>
    {:else if juego.cinematica === 'ignicion'}
      <!-- Capa 3, la Ignición (IGNICION_MS; el corte a negro va en App.svelte): el Horno se pone blanco abajo, la pila se ilumina desde
           adentro, los granos se derrumban en cruz y por un instante también en diagonal, el borde (un rombo) se curva en círculo y
           aparece π, apenas un segundo. -->
      <!-- Sin transform en el contenedor: si no, el Horno (fixed) quedaría dentro de él y la luz no se sumaría a la pila (screen). -->
      <!-- La Ignición llega casi siempre al fundir, con la pila vacía: el plasma toma al menos un quinto de la pantalla. -->
      <div class="ign" style:--r="max({juego.radioPila + ANILLO_SEP}px, 20vmin)">
        <div class="horno"><i></i></div>
        <div class="luz"></div>
        {#each { length: 8 } as _, a}{#each { length: GRANOS_RAYO } as _, k}<i class="grano" class:diag={a % 2 === 1} style:--a="{a * 45}deg" style:--k={k}></i>{/each}{/each}
        <div class="borde"></div>
        <b class="pi">π</b>
      </div>
    {:else if juego.cinematica === 'infinito'}
      <!-- SPEC_CAPA1 §11: el hielo sube desde abajo sobre la pila (que no se mueve), se rompe en cristales y sigue Cristalización. -->
      <div class="cine" style:--r="{Math.max(juego.radioPila, 48) + ANILLO_SEP}px">
        <div class="helada"></div>
        {#each { length: ESQUIRLAS } as _, i}
          <i style:--a="{(i * 360) / ESQUIRLAS + ((i * 47) % 23)}deg" style:--l={0.35 + ((i * 0.37) % 0.6)} style:--t="{0.9 + ((i * 0.61) % 1.1)}rem"></i>
        {/each}
      </div>
    {/if}
    {#each toques as q (q.id)}<p class="dio num" aria-hidden="true" style:left="{q.x}px" style:top="{q.y}px" onanimationend={() => (toques = toques.filter((o) => o !== q))}>{q.texto}</p>{/each}
    {#if invitaTocar() && !juego.titulo}
      <!-- La pista: dos ondas que salen del centro y el texto pegado al borde de la pila, hasta el primer toque. -->
      <div class="toque"></div><div class="toque segunda"></div>
      <p class="invita" style:--g="{juego.zoomMin}px">{txt.pista}</p>
    {/if}
    {#each cayendo as g (g.t)}<i class="grano-cae" style:--g="{g.px}px"></i>{/each}
    {#if seguidas > 1}
      <!-- Compresiones seguidas: cuántas lleva la ráfaga. Cambia el número, nada se reinicia. -->
      <p class="seguidas">{txt.compresionesSeguidas(formato(seguidas))}</p>
    {/if}
    {#each efectos as e (e.id)}
      {#if e.compresion}
        <div class="estela" class:ligera={e.compresion.ligera} style:--r="{e.compresion.r}px" style:background={enCielo() ? ESTELA_CIELO : ESTELA}></div>
        <div class="destello" class:ligera={e.compresion.ligera} style:--r="{e.compresion.r}px"></div>
        <p class="flota densidad" class:ligera={e.compresion.ligera} class:vieja={efectos.some((x) => x.compresion && x.id > e.id)} class:primera={e.compresion.primera} onanimationend={() => quitar(e.id)}>
          {txt.densidadNueva(e.compresion.densidad)}{#if e.compresion.primera}<small>{txt.densidadQue(e.compresion.densidad)}</small>{/if}
        </p>
      {:else if e.chispa}
        <div class="chispa" style:--r="{e.chispa.r}px" onanimationend={() => quitar(e.id)}></div>
      {:else if e.primer}
        <p class="flota primer" style:--r="{e.primer.r}px" onanimationend={() => quitar(e.id)}>{e.primer.texto}</p>
      {:else if e.ola}
        <div class="ola" class:oscura={e.ola.oscura} style:--r="{e.ola.r}px" style:--c={e.ola.color} onanimationend={() => quitar(e.id)}></div>
      {:else}
        {#if e.anillo}<div class="anillo" style:--r="{e.anillo.r}px" style:--c={e.anillo.color} onanimationend={() => quitar(e.id)}></div>
        {:else}<p class="flota" class:vieja={efectos.some((x) => x.texto && x.id > e.id)} onanimationend={() => quitar(e.id)}>{e.texto}</p>{/if}
      {/if}
    {/each}
  </div>
</div>

<style>
  /* La región de la pila la fija App.svelte con --pila-arriba y --pila-abajo (móvil); la pila se centra sola en ella.
     En escritorio es la ventana entera: la pila en el centro exacto, achicada (--pila-radio-max) si las columnas la tapan. */
  .pila { position: fixed; inset: var(--pila-arriba, 0) 0 var(--pila-abajo, 0) 0; transition: top 0.6s ease, bottom 0.6s ease; }
  .sin-webgl { position: absolute; left: 50%; top: 50%; translate: -50% -50%; max-width: 20rem; white-space: normal; text-align: center; color: var(--tenue); }
  .tope { position: absolute; width: var(--pila-radio-max, 100vw); height: 0; pointer-events: none; }
  /* En el celular el canvas pasa la región de la pila hasta arriba de todo y hasta la tienda (--fondo-abajo, App.svelte): el fondo
     sigue debajo de la Energía y del sismógrafo y se difumina en el borde (lienzo.ts); la pila queda centrada en su región. */
  .pila { --ext-a: var(--pila-arriba, 0px); --ext-b: calc(var(--pila-abajo, 0px) - var(--fondo-abajo, var(--pila-abajo, 0px))); --cy: calc(50% + (var(--ext-a) - var(--ext-b)) / 2); }
  .pila > canvas { position: absolute; top: calc(-1 * var(--ext-a)); left: 0; width: 100%; height: calc(100% + var(--ext-a) + var(--ext-b)); /* un canvas no se estira con top y bottom */ transform-origin: 50% var(--cy); touch-action: none; image-rendering: pixelated; } /* none: el pellizco es el zoom de la pila, no el de la página */
  /* Escritorio, título de una partida nueva: la pila se arma arriba del nombre, no detrás, y al entrar baja al centro con la cámara
     (ACERCAR_MS). El canvas se estira lo que sube, así el fondo nunca muestra su borde. */
  @media (orientation: landscape), (min-width: 1101px) {
    .pila > canvas { transition: translate 1.4s cubic-bezier(0.33, 1, 0.68, 1), height 0s 1.4s; }
    .efectos { transition: translate 1.4s cubic-bezier(0.33, 1, 0.68, 1); }
    .arriba > canvas, .arriba > .efectos { translate: 0 -30vh; transition: none; }
    .arriba > canvas { height: calc(100% + 30vh); }
  }
  p { margin: 0; font-variant-numeric: tabular-nums; pointer-events: none; white-space: nowrap; }
  .caja-marco { position: absolute; inset: 0; overflow: hidden; pointer-events: none; transition: opacity 0.6s; }
  .caja-marco.oculto { opacity: 0; }
  .marco {
    position: absolute; inset: 0; width: 100%; height: 100%;
    mask: radial-gradient(circle, #000 var(--foco), rgb(0 0 0 / 0.3) calc(var(--foco) * 1.3));
  }
  /* El marco es parte de la pila: implota con ella. */
  .marco.gira { animation: girar var(--vuelta) linear infinite; }
  @keyframes girar { to { rotate: 360deg; } }
  .implota .marco { animation: implotar 0.9s cubic-bezier(0.6, 0, 0.9, 0.4) forwards; }
  .implota .marco.gira { animation: implotar 0.9s cubic-bezier(0.6, 0, 0.9, 0.4) forwards, girar var(--vuelta) linear infinite; }
  .implota.quieto .marco { animation: apagar 0.9s ease-in forwards; }
  .efectos { position: absolute; left: 50%; top: 50%; width: 0; height: 0; pointer-events: none; }
  .compresion { position: absolute; translate: -50% -50%; overflow: visible; transition: width 0.6s, height 0.6s; }
  .pulso { position: absolute; translate: -50% -50%; overflow: visible; }
  circle { fill: none; stroke-width: 1.5; }
  .via { stroke: rgb(232 233 243 / 0.06); }
  .arco {
    stroke: rgb(232 233 243 / 0.7); stroke-dasharray: 1; rotate: -90deg; stroke-linecap: round;
    transition: stroke-dashoffset 0.3s linear, stroke 0.6s;
  }
  .efectos .pulso .arco { stroke: var(--c4-linea, rgb(232 233 243 / 0.38)); filter: none; transition: stroke 0.9s; }
  .efectos .pulso.activo .arco { stroke: var(--c4-estrella, #fff1e6); stroke-width: 3; }
  /* Se puede comprimir (.lista en App.svelte): brilla y late a la vez que el botón. */
  /* Late el svg entero (opacidad de un elemento: se compone sola); latiendo el circle, con su drop-shadow, se repintaba. */
  :global(.lista) .arco { stroke: var(--tinta); filter: drop-shadow(0 0 5px rgb(232 233 243 / 0.8)); }
  :global(.lista) .compresion { animation: brillar 2.4s ease-in-out infinite; }
  :global(.lista) .quieto .compresion { animation: none; }
  /* Con un panel encima (opaco), los bucles de lo que queda abajo se pausan: no se ven. */
  :global(:root.tapado :is(.juego, .capa2)), :global(:root.tapado :is(.juego, .capa2) *), :global(:root.tapado :is(.juego, .capa2) *::before), :global(:root.tapado :is(.juego, .capa2) *::after) { animation-play-state: paused !important; }
  .aparece { animation: desvanecer 0.8s ease-out reverse; }
  @keyframes brillar { 50% { opacity: 0.55; } }
  .dio { position: fixed; z-index: 1; margin: 0; translate: -50% -180%; font-size: 1rem; font-weight: 600; text-shadow: 0 0 0.4rem #07080f, 0 0 0.2rem #07080f; color: var(--ambar); pointer-events: none; animation: dio 0.9s ease-out forwards; }
  @keyframes dio { 60% { opacity: 1; } to { transform: translateY(-2.5rem); opacity: 0; } }
  .flota {
    position: absolute; translate: -50% -50%; font-size: 1.5rem; font-weight: 600; text-shadow: 0 0 0.6rem #07080f;
    animation: subir 1.6s ease-out forwards; will-change: transform, opacity;
  }
  /* El primer toque: el número salta más grande que cualquier otro y se queda un momento. */
  .flota.primer { top: calc(-1 * var(--r) - 2rem); font-size: 2.25rem; color: var(--ambar); animation: primer 1.8s ease-out forwards; }
  @keyframes primer { 0% { transform: scale(0.5); opacity: 0; } 12% { transform: scale(1.15); opacity: 1; } 22%, 60% { transform: none; opacity: 1; } 100% { transform: translateY(-2rem); opacity: 0; } }
  .anillo {
    position: absolute; width: calc(2 * var(--r)); height: calc(2 * var(--r)); translate: -50% -50%;
    border: 1.5px solid var(--c); border-radius: 50%; box-shadow: 0 0 0.5rem var(--c);
    animation: expandir 1.6s ease-out forwards; will-change: transform, opacity;
  }
  :global(:root.cielo) .anillo { --c: var(--c4-estrella) !important; box-shadow: none; }
  /* Una banda del color nuevo que sale del centro hasta el borde de la pila. */
  .ola {
    position: absolute; width: calc(2 * var(--r)); height: calc(2 * var(--r)); translate: -50% -50%; border-radius: 50%;
    background: radial-gradient(circle, transparent 52%, var(--c) 64%, transparent 71%);
    mix-blend-mode: screen; animation: ola 1.4s cubic-bezier(0.2, 0.6, 0.3, 1) forwards; will-change: transform, opacity;
  }
  /* Una implosión (Capa 4): la onda es oscura, con el canto de la luz de la estrella, y se cierra sobre el centro. */
  .ola.oscura { background: radial-gradient(closest-side, transparent 58%, rgb(0 0 0 / 0.95) 70%, #000 90%, var(--c) 97%, transparent); mix-blend-mode: normal; animation: cerrar 1.1s cubic-bezier(0.5, 0, 0.8, 0.5) forwards; }
  @keyframes cerrar { from { transform: scale(1.3); opacity: 0; } 25% { opacity: 1; } to { transform: scale(0.04); opacity: 1; } }
  .quieto .ola { background: var(--c); animation-name: tenir; }
  .toque {
    position: absolute; width: 6rem; height: 6rem; translate: -50% -50%; border-radius: 50%; opacity: 0;
    border: 1.5px solid rgb(232 233 243 / 0.55); animation: toque 2.4s ease-out infinite;
  }
  .toque.segunda { animation-delay: 1.2s; }
  .invita {
    position: absolute; left: 0; top: calc(var(--rp) + 1.5 * var(--g) + 1rem); translate: -50% 0; font-size: 1.375rem; font-weight: 600; color: var(--tinta);
    text-shadow: 0 0 0.6rem #07080f; animation: desvanecer 0.8s 1.2s ease-out reverse backwards;
  }
  .grano-cae {
    position: absolute; width: var(--g); height: var(--g); translate: -50% -50%; background: var(--ambar);
    animation: caida 0.45s cubic-bezier(0.5, 0, 0.9, 0.6) both;
  }
  @keyframes caida { from { transform: translateY(-42vh); opacity: 0; } 25% { opacity: 1; } to { transform: none; opacity: 1; } }
  .chispa {
    position: absolute; width: calc(6 * var(--r)); height: calc(6 * var(--r)); translate: -50% -50%; border-radius: 50%;
    background: radial-gradient(circle, color-mix(in srgb, var(--ce-10, #fff0d2) 95%, transparent) 0, color-mix(in srgb, var(--br-8, #ffb547) 45%, transparent) 18%, transparent 55%);
    mix-blend-mode: screen; animation: chispa 0.8s ease-out forwards; will-change: transform, opacity;
  }
  .quieto .toque { animation-name: latir; }
  .quieto .chispa { animation-name: tenir; }
  @keyframes toque { from { transform: scale(0.35); opacity: 0; } 25% { opacity: 1; } to { transform: scale(1.6); opacity: 0; } }
  @keyframes latir { 50% { opacity: 0.6; } }
  @keyframes chispa { from { transform: scale(0.25); opacity: 1; } to { transform: scale(1); opacity: 0; } }
  /* Reducir destellos: nada se mueve ni crece, solo aparece y se desvanece. */
  .quieto .flota, .quieto .dio, .quieto .anillo { animation-name: desvanecer; }
  @keyframes subir { from { transform: none; opacity: 1; } to { transform: translateY(-4rem); opacity: 0; } }
  @keyframes expandir { from { transform: scale(1); opacity: 0.9; } to { transform: scale(1.5); opacity: 0; } }
  @keyframes desvanecer { from { opacity: 1; } to { opacity: 0; } }
  @keyframes ola { from { transform: scale(0.05); opacity: 0.9; } 70% { opacity: 0.7; } to { transform: scale(1.08); opacity: 0; } }
  @keyframes tenir { from { opacity: 0.25; } to { opacity: 0; } }

  /* Logro secreto Arena: granos de un color que caen sobre toda la pila (10 s, juego.svelte.ts). */
  .lluvia { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  .lluvia i {
    position: absolute; top: -8px; width: 3px; height: 3px; background: var(--c); box-shadow: 0 0 6px var(--c);
    animation: caer var(--v) var(--d) linear infinite backwards;
  }
  @keyframes caer { from { transform: translateY(0); } to { transform: translateY(calc(100vh + 16px)); } }


  /* SPEC 6.5, Compresión (1,5 s): la pila implota hacia el centro (0,9 s) dentro de un remolino de los cuatro colores,
     destello blanco que tapa el vaciado, y la Densidad nueva sube. */
  /* Solo el disco de la pila gira y se achica: sin la máscara se vería el rectángulo del canvas con su fondo. */
  .implota > canvas { mask: radial-gradient(circle calc(var(--rp) + 16px) at 50% var(--cy), #000 80%, transparent); }
  .implota > canvas { animation: implotar 0.9s cubic-bezier(0.6, 0, 0.9, 0.4) forwards; }
  .estela {
    position: absolute; width: calc(2.4 * var(--r)); height: calc(2.4 * var(--r)); translate: -50% -50%; border-radius: 50%;
    mask: radial-gradient(circle, transparent 30%, #000 55%, transparent 71%); filter: blur(6px); mix-blend-mode: screen;
    animation: remolino 0.9s cubic-bezier(0.6, 0, 0.9, 0.4) forwards;
  }
  .destello {
    position: fixed; width: 300vmax; height: 300vmax; translate: -50% -50%; opacity: 0;
    background: radial-gradient(circle, #fff 0, rgb(255 255 255 / 0.9) 4%, rgb(255 255 255 / 0.25) 18%, transparent 45%);
    animation: destellar 0.7s 0.82s ease-out forwards;
  }
  .flota.densidad {
    font-size: 2.25rem; letter-spacing: -0.02em; opacity: 0; text-shadow: 0 0 1.25rem rgb(255 255 255 / 0.8), 0 0 0.25rem #07080f;
    animation: densidad 2.6s 0.85s ease-out forwards;
  }
  /* Con otra Compresión encima se lee solo la última; la primera de la partida explica qué es y dura para leerla. */
  .flota.vieja { visibility: hidden; }
  .flota.densidad.primera { width: max-content; max-width: 92vw; text-align: center; animation-duration: 5s; }
  .densidad small { display: block; margin-top: 0.4rem; font-size: 1rem; font-weight: 500; letter-spacing: 0; }
  @keyframes implotar {
    to { transform: scale(0.02) rotate(120deg); filter: brightness(3) saturate(1.6); opacity: 0.6; }
  }
  @keyframes remolino {
    from { transform: scale(1) rotate(0); opacity: 0; }
    20% { opacity: 1; }
    to { transform: scale(0.03) rotate(540deg); opacity: 1; }
  }
  @keyframes destellar { 0% { opacity: 0; transform: scale(0.2); } 20% { opacity: 1; } 100% { opacity: 0; transform: scale(1); } }
  @keyframes densidad {
    0% { opacity: 0; transform: scale(0.6); }
    15% { opacity: 1; transform: scale(1.08); }
    25%, 70% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: translateY(-2rem); }
  }
  /* Compresión ligera (seguidas): la pila no implota; la estela gira encima, un brillo chico en vez del destello que
     tapa la pantalla y la Densidad más corta, para que entre una cada CICLO_MS (rafaga.ts). */
  .estela.ligera { opacity: 0.6; }
  .destello.ligera {
    position: absolute; width: calc(3 * var(--r)); height: calc(3 * var(--r));
    background: radial-gradient(circle, rgb(255 255 255 / 0.45) 0, rgb(255 255 255 / 0.12) 22%, transparent 60%);
    animation: destellar 0.55s 0.8s ease-out forwards;
  }
  .flota.densidad.ligera { font-size: 1.75rem; animation: densidad 1.3s 0.75s ease-out forwards; }
  /* El contador ×N debajo del centro: blanco con halo oscuro (se lee sobre cualquier pila) y el × en ámbar. */
  .seguidas {
    position: absolute; translate: -50% 1.9rem; font-size: 1.625rem; font-weight: 700; letter-spacing: 0.02em; color: #fff;
    text-shadow: 0 0 0.2rem #07080f, 0 0 0.6rem #07080f, 0 0 1.4rem rgb(7 8 15 / 0.8);
    animation: desvanecer 0.3s reverse;
  }
  .seguidas::first-letter { font-size: 0.75em; color: var(--br-8, #ffb347); }
  /* Reducir destellos: sin giro ni zoom; la pila se apaga, un destello suave y la Densidad aparece y se va. */
  .implota.quieto > canvas { animation: apagar 0.9s ease-in forwards; }
  .quieto .estela { display: none; }
  .quieto .destello { animation-name: destellarSuave; }
  .quieto .flota.densidad, .quieto .flota.densidad.ligera { animation-name: densidadQuieta; }
  .quieto .destello.ligera { display: none; }
  @keyframes apagar { to { opacity: 0; } }
  @keyframes destellarSuave { 20% { opacity: 0.35; } 100% { opacity: 0; } }
  @keyframes densidadQuieta { 15%, 70% { opacity: 1; } 100% { opacity: 0; } }

  /* SPEC_CAPA1 §11, primer Infinito (3,2 s: CINEMATICA_MS en juego.svelte.ts). La pila no se mueve: el hielo la cubre
     de abajo hacia arriba (0–1,8 s); después se apaga y los cristales salen del centro (1,8–2,9 s). */
  .cine { position: absolute; width: calc(2 * var(--r)); height: calc(2 * var(--r)); translate: -50% -50%; }
  /* Seis facetas de 60°, con un brillo fino en cada arista. */
  .helada {
    position: absolute; inset: 0; clip-path: circle(50%); mask: linear-gradient(#000, #000) bottom / 100% 100% no-repeat; backdrop-filter: saturate(0.2) brightness(1.3); /* la pila se ve debajo, sin color: helada */
    background:
      repeating-conic-gradient(from 30deg, color-mix(in srgb, var(--fr-10, #eaf6ff) 90%, transparent) 0 0.6deg, transparent 0.6deg 60deg),
      conic-gradient(from 30deg, color-mix(in srgb, var(--fr-9, #cfeefb) 50%, transparent), color-mix(in srgb, var(--fr-8, #7fcfe8) 30%, transparent) 60deg, color-mix(in srgb, var(--fr-10, #eaf6ff) 55%, transparent) 60deg, color-mix(in srgb, var(--fr-9, #9fe3f5) 30%, transparent) 120deg, color-mix(in srgb, var(--fr-9, #bfe9f7) 50%, transparent) 120deg, color-mix(in srgb, var(--fr-7, #6dbfdc) 30%, transparent) 180deg,
        color-mix(in srgb, var(--fr-10, #eaf6ff) 55%, transparent) 180deg, color-mix(in srgb, var(--fr-8, #8fd6ec) 30%, transparent) 240deg, color-mix(in srgb, var(--fr-9, #d8f2fc) 50%, transparent) 240deg, color-mix(in srgb, var(--fr-8, #7fcfe8) 30%, transparent) 300deg, color-mix(in srgb, var(--fr-9, #c4ecf9) 50%, transparent) 300deg, color-mix(in srgb, var(--fr-9, #9fe3f5) 30%, transparent));
    animation: helar 1.8s cubic-bezier(0.3, 0, 0.5, 1) both, quebrar 0.35s 1.8s ease-in forwards;
  }
  .cristaliza .compresion { animation: apagar 0.6s forwards; }
  .cristaliza > canvas { animation: quebrar 0.35s 1.8s ease-in forwards; }
  .cine i {
    position: absolute; left: 50%; top: 50%; width: var(--t); height: calc(var(--t) * 1.732); margin: calc(var(--t) * -0.866) 0 0 calc(var(--t) * -0.5);
    clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); /* rombo de 60° */
    background: linear-gradient(120deg, var(--escarcha), var(--hielo) 55%, var(--fr-7, #5bb4d6)); opacity: 0;
    animation: esquirla 1.1s 1.8s cubic-bezier(0.25, 0.6, 0.45, 1) forwards; will-change: transform, opacity;
  }
  @keyframes helar { from { mask-size: 100% 0; } }
  @keyframes quebrar { 40% { filter: brightness(1.8); } to { opacity: 0; } }
  @keyframes esquirla {
    from { transform: rotate(var(--a)) translateY(0) scale(0.4); opacity: 1; }
    70% { opacity: 1; }
    to { transform: rotate(var(--a)) translateY(calc(var(--l) * -75vmin)) rotate(200deg) scale(1.5); opacity: 0; }
  }
  /* Reducir destellos: el hielo aparece y se va, sin subir ni esquirlas. */
  .quieto .helada { animation: aparecerHielo 1.8s both, apagar 0.35s 1.8s forwards; }
  .quieto .cine i { display: none; }
  .cristaliza.quieto > canvas { animation: apagar 0.35s 1.8s forwards; }
  @keyframes aparecerHielo { from { opacity: 0; } }

  /* Capa 3, la Fundición (6 s: FUNDICION_MS). 0–0,8 s el hielo cubre la pila; 0,8–3,4 s un frente de lava se abre del centro
     hacia afuera y se lleva la pila; 1,2–3,6 s el hielo se evapora (sube, se desenfoca y se va); desde 3,4 s, la brasa. */
  .fundir .helada { animation: aparecerHielo 0.8s both, evaporar 2.4s 1.2s ease-in forwards; }
  .funde > canvas { animation: apagar 1.6s 1.8s ease-in forwards; }
  .funde .compresion { animation: apagar 0.6s forwards; }
  .fundir .lava {
    position: absolute; inset: -30%; border-radius: 50%; scale: 0; opacity: 0;
    background: radial-gradient(circle, #0b0608 0 38%, var(--ce-1, #3a1208) 46%, var(--br-6, #ff5a1f) 54%, var(--br-8, #ffc27a) 57%, color-mix(in srgb, var(--br-6, #ff5a1f) 35%, transparent) 61%, transparent 68%);
    animation: derretir 2.6s 0.8s cubic-bezier(0.35, 0, 0.6, 1) forwards;
  }
  .fundir i {
    position: absolute; left: calc(50% + var(--x)); top: 45%; width: 18%; height: auto; margin: 0; aspect-ratio: 1; border-radius: 50%; opacity: 0; clip-path: none;
    background: radial-gradient(circle, color-mix(in srgb, var(--fr-10, #eaf6ff) 50%, transparent), transparent 70%); filter: blur(4px);
    animation: vapor 2s var(--d) ease-out forwards;
  }
  .fundir .brasa {
    position: absolute; left: 50%; top: 50%; width: 14%; aspect-ratio: 1; translate: -50% -50%; border-radius: 50%; opacity: 0;
    background: radial-gradient(circle, var(--ce-10, #fff1d6), var(--br-8, #ffb347) 35%, var(--br-6, #ff5a1f) 60%, color-mix(in srgb, var(--br-6, #ff5a1f) 0%, transparent) 72%);
    box-shadow: 0 0 2rem 0.5rem color-mix(in srgb, var(--br-6, #ff5a1f) 45%, transparent);
    animation: aparecerBrasa 1.2s 3.4s ease-out forwards, latirBrasa 1.6s 4.6s ease-in-out infinite alternate;
  }
  @keyframes evaporar { to { opacity: 0; translate: 0 -12%; filter: blur(6px); } }
  @keyframes derretir { 0% { scale: 0; opacity: 1; } 85% { opacity: 1; } 100% { scale: 1.6; opacity: 0; } }
  @keyframes vapor { 0% { opacity: 0; translate: 0 0; } 25% { opacity: 1; } 100% { opacity: 0; translate: 0 -160%; scale: 1.8; } }
  @keyframes aparecerBrasa { from { opacity: 0; scale: 0.3; } to { opacity: 1; scale: 1; } }
  @keyframes latirBrasa { to { opacity: 0.7; scale: 0.92; } }
  /* Reducir destellos: nada se mueve; el hielo, la lava y la brasa solo aparecen y se apagan. */
  .quieto .fundir .helada { animation: aparecerHielo 0.8s both, apagar 1s 2s forwards; }
  .quieto .fundir .lava { scale: 1; animation: aparecer 1.2s 0.8s both, apagar 1s 2.8s forwards; }
  .quieto .fundir i { display: none; }
  .quieto .fundir .brasa { animation: aparecer 1.2s 3.4s both; }
  @keyframes aparecer { from { opacity: 0; } to { opacity: 1; } }

  /* Capa 3, la Ignición (10 s: IGNICION_MS; 6,6 s acá y el corte a negro en App.svelte). 0–1,6 s el Horno (abajo) pasa de
     naranja a blanco; 1–3 s la pila se ilumina desde adentro; 2,4–4,8 s los granos salen en cruz, y entre 3,4 y 4,3 s también en
     diagonal; 4,4–5,6 s el borde, un rombo, se curva hasta ser un círculo; 5,5–6,6 s π, apenas un segundo. */
  .ign { position: absolute; left: 0; top: 0; }
  .plasma .compresion { animation: apagar 0.6s forwards; }
  .ign .horno { position: fixed; left: 0; right: 0; bottom: 0; height: 50vh; opacity: 0;
    background: radial-gradient(60% 90% at 50% 100%, color-mix(in srgb, var(--br-6, #ff6e28) 55%, transparent), transparent 70%); animation: aparecer 0.8s both; }
  .ign .horno i { position: absolute; inset: 0; opacity: 0;
    background: radial-gradient(55% 85% at 50% 100%, rgb(255 255 255 / 0.85), color-mix(in srgb, var(--ce-9, #ffecc8) 35%, transparent) 40%, transparent 70%); animation: aparecer 0.9s 0.7s both; }
  .ign .luz {
    position: absolute; width: calc(2.4 * var(--r)); aspect-ratio: 1; translate: -50% -50%; border-radius: 50%; opacity: 0; mix-blend-mode: screen;
    background: radial-gradient(circle, #fff 0, color-mix(in srgb, var(--ce-10, #fff6de) 80%, transparent) 12%, color-mix(in srgb, var(--br-8, #ffc478) 35%, transparent) 32%, rgb(170 140 255 / 0.12) 48%, transparent 62%);
    animation: iluminar 2s 1s ease-out forwards; will-change: transform, opacity;
  }
  .ign .grano {
    position: absolute; width: 7px; height: 7px; margin: -3.5px; background: var(--br-8, #ffc56b); box-shadow: 0 0 8px 1px var(--br-7, #ff8a3d); opacity: 0;
    animation: derrumbe 0.8s calc(2.4s + var(--k) * 0.2s) linear 3; will-change: transform, opacity;
  }
  .ign .grano.diag { background: #cbb8ff; box-shadow: 0 0 8px 1px #8a5cff; animation: derrumbe 0.8s calc(3.4s + var(--k) * 0.2s) linear 1; }
  .ign .borde {
    position: absolute; width: calc(var(--r) * 1.414); aspect-ratio: 1; translate: -50% -50%; opacity: 0;
    border: 2px solid color-mix(in srgb, var(--ce-10, #fffaf0) 90%, transparent); box-shadow: 0 0 1rem color-mix(in srgb, var(--ce-9, #ffe6be) 70%, transparent), inset 0 0 1rem color-mix(in srgb, var(--ce-9, #ffe6be) 50%, transparent);
    rotate: 45deg; animation: curvar 1.2s 4.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  }
  .ign .pi {
    position: absolute; translate: -50% -55%; opacity: 0; font-size: calc(var(--r) * 0.7); font-weight: 300; line-height: 1;
    color: #fff; text-shadow: 0 0 0.25em var(--br-9, #ffd38a), 0 0 0.6em #b9a4ff; animation: pi 1.1s 5.5s ease-in-out forwards;
  }
  @keyframes iluminar { from { opacity: 0; scale: 0.2; } to { opacity: 1; scale: 1; } }
  @keyframes derrumbe {
    from { transform: rotate(var(--a)) translateY(0); opacity: 1; }
    to { transform: rotate(var(--a)) translateY(calc(var(--r) * -1.8)); opacity: 0; }
  }
  @keyframes curvar { 0% { opacity: 0; border-radius: 0; scale: 1; } 20% { opacity: 1; border-radius: 0; scale: 1; } 100% { opacity: 1; border-radius: 50%; scale: 1.414; } }
  @keyframes pi { 0% { opacity: 0; } 20%, 80% { opacity: 1; } 100% { opacity: 0; } }
  /* Reducir destellos: nada sale disparado ni se enciende de golpe; el Horno y la luz suben despacio y más tenues, los granos no
     salen, el borde aparece ya redondo y π aparece y se va. */
  .quieto .ign .horno { animation: aparecer 2s both; }
  .quieto .ign .horno i { animation: aparecerTenue 2s 1s both; }
  .quieto .ign .luz { scale: 1; animation: aparecerTenue 2.5s 1s ease-in-out forwards; }
  .quieto .ign .grano { display: none; }
  .quieto .ign .borde { border-radius: 50%; scale: 1.414; animation: aparecer 1.2s 4.4s both; }
  @keyframes aparecerTenue { from { opacity: 0; } to { opacity: 0.55; } }

  /* C13, fin de la Capa 2 (6,4 s: FIN_CAPA_MS). 0–2,2 s el hielo sube y se queda; 2,4–3,6 s las grietas se abren desde el
     centro; desde 3,2 s el calor se enciende en ellas y queda latiendo lento. La pila no se mueve ni se rompe. */
  .final .helada { animation: helar 2.2s cubic-bezier(0.3, 0, 0.5, 1) both; }
  .final svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; clip-path: circle(50%); }
  .final path { fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; }
  .final .grieta path { stroke: #f4fbff; stroke-width: 0.9; animation: abrir 1.2s calc(2.4s + var(--i) * 0.04s) ease-out forwards; }
  .final .ascua path { stroke: var(--br-8, #ffc27a); stroke-width: 0.6; opacity: 0; animation: abrir 1.2s calc(2.4s + var(--i) * 0.04s) ease-out forwards, encender 1.4s 3.2s ease-in forwards; }
  .final .calor path { stroke: var(--br-6, #ff5a1f); stroke-width: 5; opacity: 0; animation: abrir 1.2s calc(2.4s + var(--i) * 0.04s) ease-out forwards, encender 1.6s 3.2s ease-in forwards, latir 3s 4.8s ease-in-out infinite alternate; }
  @keyframes abrir { to { stroke-dashoffset: 0; } }
  @keyframes encender { to { opacity: 0.85; } }
  @keyframes latir { from { opacity: 0.85; } to { opacity: 0.55; } }
  /* Reducir movimiento: el hielo y las grietas aparecen sin abrirse ni latir; el calor se enciende una vez. */
  .quieto .final .helada { animation: aparecerHielo 1.8s both; }
  .quieto .final path { stroke-dashoffset: 0; animation: aparecerHielo 0.8s 2.4s both; }
  .quieto .final :is(.calor, .ascua) path { opacity: 0.75; animation: aparecerHielo 1.2s 3.2s both; }
</style>
