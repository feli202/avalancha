<script lang="ts">
  // SPEC_CAPA1 §6 y bloque 9 (boceto escarcha-v3) de CORRECCIONES_CAPA2: la Red plana, en SVG. Cada nodo es una mini pila
  // de arena teñida con el color de su nivel; los completos se unen a sus vecinos con escarcha. La red llena su caja
  // (el viewBox se ajusta a los nodos) y la ficha del elegido va al costado (debajo en el celular).
  import {
    ABRE_RED, ANILLO3, NIVEL_MAX_RED, NODOS, abierto, anillo, comprarRed, compraGrande, costoRed, escarchaAbierta, nivelRed, puedeComprarRed, requisitoRed, vecinos,
    CFG1, CFG3, precioFuego, puedeComprarFuego, tieneFuego, apuntarEspejo, fuerzaFuego, puedeApuntar,
    autoActivo, cambiarLado, costoCambio, esBifurcacion, hieloAbierto, ladoHielo, puedeCambiarLado, umbralHielo,
    CFG4, TIPOS_ESTRELLA, canal, comprarEstelar, costoEstelar, elegirTipo, estelarAhora, hayEstelar, puedeComprarEstelar, tieneEstelar,
  } from '../../../core'
  import { enCielo, nombrePiel, tPiel } from '../../../ui/cielo.svelte'
  import { CONSTELACION, ESTRELLA } from '../../../ui/constelacion'
  import { EMBLEMA, cara, rama, semilla } from '../render/redCaras'
  import { txt } from '../../../strings'
  import { ajustes, quieto } from '../../../ui/ajustes.svelte'
  import { formato, formatoMult } from '../../../ui/formato'
  import { apretarNodo, mantener } from '../../../ui/mantener'
  import { comprarFuegoYa, juego } from '../../../ui/juego.svelte'
  import { CRISTAL, LLAMA } from '../../../ui/iconos'
  import { elegido as elegido_ } from '../../../ui/logros'
  import { REDES } from '../../../render/paletas'
  import * as sonido from '../../../ui/sonido'
  import PiezaOptica from '../../capa3/pantallas/PiezaOptica.svelte'

  const COLORES = ['--ambar', '--coral', '--jade', '--violeta']
  const ids = Object.keys(NODOS)
  const r = txt.cristal.red
  const s = $derived(juego.s)
  // Capa 4: la misma Red, con cada nodo en el lugar de una estrella real y líneas finas en vez de escarcha.
  const cielo = $derived(enCielo())
  const kc = txt.vacio.constelacion
  const nombres = (id: string) => r.nodos[id] ?? [id, id, () => '']
  const nombre = (id: string, corto: boolean) => nombres(id)[corto ? 1 : 0].replaceAll('­', '')
  // Los valores de cada efecto en el nivel n (todos los arreglos del nodo en config, salvo la posición).
  const valores = (id: string, n: number) =>
    Object.fromEntries(Object.entries(NODOS[id]).flatMap(([c, v]) => (c !== 'pos' && Array.isArray(v) ? [[c, v[n - 1]]] : [])))
  const efecto = (id: string, n: number) => nombres(id)[2](valores(id, n), n)
  const bajoHielo = (id: string) => ANILLO3.has(id) && !escarchaAbierta(juego.s)

  let elegido = $state('memoria')
  let hover = $state<string | null>(null)
  // Tocar un cuadro de nivel muestra qué da ese nivel; vale solo para el nodo en que se tocó (cambiar de nodo lo olvida).
  let ver = $state<{ id: string; n: number } | null>(null)
  const verN = $derived(ver?.id === elegido ? ver.n : 0)
  const n = $derived(nivelRed(s, elegido))
  // Sorpresa: lo que da un nodo se ve recién cuando se abre. Los del hielo, además, no dicen ni su nombre.
  const oculto = (id: string) => bajoHielo(id) || (!abierto(s, id) && nivelRed(s, id) === 0)
  const titulo = (id: string) => (bajoHielo(id) ? r.bajoHielo : nombre(id, false))
  const conEstelar = $derived(cielo && hayEstelar(s))
  const estelar = $derived(tieneEstelar(s, elegido))
  /** El sexto cuadro: al tocarlo o, con el fuego prendido, solo (como la llama con el nodo completo). */
  const verEstelar = $derived(conEstelar && !oculto(elegido) && (verN === 6 || (!verN && tieneFuego(s, elegido))))
  function encenderEstelar() {
    const nuevo = comprarEstelar(juego.s, elegido)
    if (nuevo === juego.s) return
    juego.s = nuevo
    sonido.hito('ring')
    pulso(elegido)
  }
  const x10 = (l: number) => formatoMult(10 ** l)
  const NS = CFG4.estelar.nodos
  /** Los números que lleva el texto de cada nivel estelar; los que no están acá, su `x` tal cual. */
  const nn = (x: number) => x.toLocaleString(txt.locale)
  const ARG_ESTELAR: Record<string, string[]> = {
    estratos: [x10(NS.estratos.x!)], cascada_plus: [x10(NS.cascada_plus.x!)], eco: [x10(NS.eco.x!)], presion: [x10(NS.presion.x!), x10(NS.presion.fus!)], cristalografia: [nn(10 ** NS.cristalografia.x!)],
    inercia: [nn(1 + NS.inercia.x!), nn(NS.inercia.llega_s! / 60)], frio: [nn(1 + CFG4.nebulosa.enfriar_x), nn(1 + CFG4.nebulosa.enfriar_x + NS.frio.x!)], sedimento2: [nn(NS.sedimento2.x! / 60)], compactacion2: [nn(NS.compactacion2.x!), nn(NS.compactacion2.max!)],
    deshielo: [nn(CFG4.planetas.cometa.dura_min * NS.deshielo.x!)], abismo: [nn(NS.abismo.x!), nn(NS.abismo.max_s! / 60)], defectos2: [nn(NS.defectos2.x!), nn(CFG4.criticalidad.rad_x)],
  }
  const argEstelar = (id: string) => ARG_ESTELAR[id] ?? [nn(NS[id].x ?? 0)]
  // Capa 3 (beta): el quinto cuadro, la llama. Su ficha sale al tocarla o, con el nodo completo, sola.
  const f = txt.fuego
  const RF = CFG3.red_fuego, PN = CFG3.pulido.nodos, PB = CFG3.pulido.bifurcaciones
  // Pulido fase 7: el lado de hielo de las 5 bifurcaciones (el cuadradito de la llama se parte en llama / cristal).
  const b = txt.fuego.bif
  const ARG_HIELO: Record<string, number> = {
    compactacion: PB.compactacion.densidad_por_logX, presion: PB.presion.glaciar_x, eco: PB.eco.fr_x, cristalografia: PB.cristalografia.temple_por_infinito, abismo: PB.abismo.lleno_x,
  }
  // El número que muestra el efecto de cada nivel de fuego ("Con fuego: …"); los que no llevan número reciben 0.
  const ARG_FUEGO: Record<string, number> = {
    memoria: RF.memoria.autocompradores_x, sedimentacion: CFG1.compresion.umbrales_log10.length, cristalografia: RF.cristalografia.vidrio_s_por_infinito,
    compactacion: RF.compactacion.densidad_x, presion: RF.presion.w_por_kK, germen: RF.germen.g_por_kK, engarces: RF.engarces.reliquias_x,
    capilaridad: PN.capilaridad.flujo_por_logQ, sedimento2: PN.sedimento2.vidrio_log_por_eco, compactacion2: RF.compactacion2.K_por_compresion,
    eco2: PN.eco2.temple_eco, deshielo: PN.deshielo.refrigerante_gratis, abismo: RF.abismo.lleno_x, ruptura2: RF.ruptura2.brasas_exp_x, cristalografia2: RF.cristalografia2.MB_por_carga,
  }
  const bifurca = $derived(esBifurcacion(elegido) && tieneFuego(s, elegido))
  const enHielo = $derived(ladoHielo(s, elegido))
  const ladosSolos = $derived(autoActivo(s, 'bifurcaciones'))
  /** Tocar un lado: si es gratis, cambia; si cuesta Brasas (o no se puede), abre la ficha, donde está el botón con el precio. */
  function lado(hielo: boolean) {
    if (hielo !== enHielo && !ladosSolos && costoCambio(s) === 0 && puedeCambiarLado(s, elegido)) juego.s = cambiarLado(juego.s, elegido)
    else ver = { id: elegido, n: 5 }
  }
  const verFuego = $derived(!oculto(elegido) && (verN === 5 || (!verN && n >= NIVEL_MAX_RED && !verEstelar)))
  // Fase 4: los nodos con fuego cambian por completo (lava que late, nombre nuevo, conexiones de brasa), en cualquier nivel.
  const enLlamas = $derived(new Set(s.fuego.nodos))
  const conFuegoYa = $derived(enLlamas.has(elegido))
  function encender() {
    if (!puedeComprarFuego(juego.s, elegido)) return
    comprarFuegoYa(elegido)
    sonido.hito('ring')
  }
  const estado = $derived(
    n >= NIVEL_MAX_RED ? r.completo : bajoHielo(elegido) ? r.hielo : !requisitoRed(s, elegido) ? r.requiere : !abierto(s, elegido) ? r.cerrado : null,
  )

  // Los colores de la interfaz (respetan daltonismo), para pintar las caras.
  let hex = $state(['#ffb547', '#ff6b6b', '#2dd4a7', '#9b7bff'])
  $effect(() => {
    void ajustes.daltonismo; void tPiel()
    // Al cuadro siguiente: App cambia la clase `daltonismo` en su propio efecto.
    const f = requestAnimationFrame(() => {
      const css = getComputedStyle(document.documentElement)
      hex = COLORES.map((k, i) => css.getPropertyValue(k).trim() || hex[i])
    })
    return () => cancelAnimationFrame(f)
  })

  // Celular o ventana angosta: nombres cortos, letra y cuadros más grandes en unidades del dibujo, rombo más apretado.
  let ancho = $state(800)
  const compacto = $derived(ancho < 560)
  const M = $derived(compacto
    ? cielo ? { dx: 112, dy: 112, letra: 20, cerrada: 17, cuadro: 10, paso: 13, nom: 21, fila: 33, medio: 38 } : { dx: 92, dy: 124, letra: 21, cerrada: 18, cuadro: 12, paso: 16, nom: 25, fila: 43, medio: 38 }
    : cielo ? { dx: 124, dy: 124, letra: 13.5, cerrada: 12, cuadro: 7, paso: 9.5, nom: 17, fila: 27, medio: 54 } : { dx: 134, dy: 116, letra: 13, cerrada: 11.5, cuadro: 8, paso: 11, nom: 19, fila: 33, medio: 54 })

  type Modo = 'hielo' | 'escarcha' | 'vacio' | 'cristal'
  type Vista = { id: string; x: number; y: number; r: number; modo: Modo; n: number }
  const vistas = $derived(ids.map((id): Vista => {
    const k = nivelRed(s, id), [px, py] = NODOS[id].pos
    const modo: Modo = bajoHielo(id) ? 'hielo' : k > 0 ? 'cristal' : abierto(s, id) ? 'vacio' : 'escarcha'
    if (cielo) { const e = CONSTELACION[id]; return { id, x: e.x * M.dx, y: e.y * M.dy, r: e.r * (compacto ? 1.5 : 1), modo, n: k } }
    return { id, x: px * M.dx, y: -py * M.dy, r: modo === 'hielo' ? 26 : anillo(id) <= 1 ? 38 : 32, modo, n: k }
  }))
  const por = $derived(new Map(vistas.map((v) => [v.id, v])))
  const radio = $derived(Math.max(...ids.map(anillo)))

  // Más allá de los nodos: una trama de puntos que se apaga con la distancia (dos anillos más), para que se lea que la
  // Red sigue. Es solo dibujo: los nodos reales salen de config.
  const trama = $derived.by(() => {
    const out: { x: number; y: number; o: number }[] = []
    if (cielo) return out // las estrellas que se ven son las que se juegan: nada de relleno
    for (let x = -radio - 2; x <= radio + 2; x++) for (let y = -radio - 2; y <= radio + 2; y++) {
      const a = Math.abs(x) + Math.abs(y)
      if (a > radio && a <= radio + 2) out.push({ x: x * M.dx, y: -y * M.dy, o: a === radio + 1 ? 0.22 : 0.1 })
    }
    return out
  })

  // El encuadre: los nodos que ya no están bajo el hielo (sin los del hielo, que achicarían la red).
  const caja = $derived.by(() => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
    for (const v of vistas) {
      if (v.modo === 'hielo') continue
      const w = Math.max(v.r + 4, M.medio)
      x0 = Math.min(x0, v.x - w); x1 = Math.max(x1, v.x + w)
      y0 = Math.min(y0, v.y - v.r - 20); y1 = Math.max(y1, v.y + v.r + M.fila + 18)
    }
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }
  })

  // Zoom y paneo, solo dentro de la Red (como el de la pila: barra, rueda, pellizco; doble clic en la barra = encuadre).
  // z = 1 es el encuadre; el mínimo deja ver la trama entera y el máximo, un nodo de cerca.
  const Z_MAX = 3
  const zMin = $derived(Math.min(1, caja.w / ((2 * radio + 3) * M.dx), caja.h / ((2 * radio + 3) * M.dy)))
  let z = $state(1)
  let centro = $state<[number, number] | null>(null) // null = el centro del encuadre
  const vb = $derived.by(() => {
    const w = caja.w / z, h = caja.h / z
    const [cx, cy] = centro ?? [caja.x + caja.w / 2, caja.y + caja.h / 2]
    return `${cx - w / 2} ${cy - h / 2} ${w} ${h}`
  })
  const zoomT = $derived(Math.log(z / zMin) / Math.log(Z_MAX / zMin))
  const lim = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))

  let svg = $state<SVGSVGElement>()
  /** Punto de pantalla → unidades del dibujo. */
  function aDibujo(px: number, py: number) {
    const p = svg!.createSVGPoint()
    p.x = px; p.y = py
    const q = p.matrixTransform(svg!.getScreenCTM()!.inverse())
    return [q.x, q.y] as [number, number]
  }
  /** Lleva el zoom a `nz` dejando quieto el punto `p` del dibujo (el del puntero). */
  function zoomA(nz: number, p?: [number, number]) {
    nz = lim(nz, zMin, Z_MAX)
    const [cx, cy] = centro ?? [caja.x + caja.w / 2, caja.y + caja.h / 2]
    const [px, py] = p ?? [cx, cy], f = z / nz
    z = nz
    mover(px + (cx - px) * f, py + (cy - py) * f)
  }
  /** Pone el centro sin dejar que la Red se vaya de la vista. */
  function mover(cx: number, cy: number) {
    const rx = (radio + 1) * M.dx, ry = (radio + 1) * M.dy
    centro = [lim(cx, -rx, rx), lim(cy, -ry, ry)]
  }
  function encuadre() { z = 1; centro = null }

  function rueda(e: WheelEvent) {
    e.preventDefault()
    zoomA(z * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), aDibujo(e.clientX, e.clientY))
  }

  // Arrastre (un dedo o el mouse) y pellizco (dos dedos). Un toque sin moverse sigue eligiendo el nodo.
  const dedos = new Map<number, [number, number]>()
  let arrastro = $state(false)
  let pellizco = 0
  function bajar(e: PointerEvent) {
    dedos.set(e.pointerId, [e.clientX, e.clientY])
    if (dedos.size === 1) arrastro = false
    if (dedos.size === 2) pellizco = distancia()
  }
  const distancia = () => { const [a, b] = [...dedos.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) }
  function mover1(e: PointerEvent) {
    const antes = dedos.get(e.pointerId)
    if (!antes) return
    const ahora: [number, number] = [e.clientX, e.clientY]
    if (dedos.size === 2) {
      dedos.set(e.pointerId, ahora)
      const d = distancia(), [a, b] = [...dedos.values()]
      if (pellizco) zoomA(z * (d / pellizco), aDibujo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2))
      pellizco = d
      arrastro = true
      return
    }
    if (!arrastro && Math.hypot(ahora[0] - antes[0], ahora[1] - antes[1]) < 5) return
    if (!arrastro) try { svg!.setPointerCapture(e.pointerId) } catch { /* puntero ya suelto */ } // recién al moverse: un toque quieto tiene que llegar al nodo
    arrastro = true
    const [x0, y0] = aDibujo(...antes), [x1, y1] = aDibujo(...ahora)
    const [cx, cy] = centro ?? [caja.x + caja.w / 2, caja.y + caja.h / 2]
    mover(cx - (x1 - x0), cy - (y1 - y0))
    dedos.set(e.pointerId, ahora)
  }
  function subir(e: PointerEvent) {
    dedos.delete(e.pointerId)
    pellizco = 0
  }
  // Después de arrastrar, el clic que sigue no elige nada.
  function clicCaptura(e: MouseEvent) {
    if (arrastro) { e.stopPropagation(); arrastro = false }
  }

  // Escarcha: de cada nodo que ya abre (ABRE_RED) a sus vecinos (una sola vez entre dos que abren).
  const ramas = $derived.by(() => {
    const out: [string, number][] = []
    if (cielo) return out
    for (const a of vistas) if (a.n >= ABRE_RED) for (const id of vecinos(a.id)) {
      const b = por.get(id)!
      if (b.n >= ABRE_RED && anillo(b.id) < anillo(a.id)) continue
      if (enLlamas.has(a.id) || enLlamas.has(b.id)) continue
      const L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L
      rama(a.x + ux * (a.r + 3), a.y + uy * (a.r + 3), b.x - ux * (b.r + 3), b.y - uy * (b.r + 3), semilla(a.id + b.id), 1.1, 1, out)
    }
    return out
  })

  // C11: al abrirse la Escarcha, el hielo grueso del anillo 3 se derrite (una sola vez en la partida, la primera vez que se
  // mira la Red con la Escarcha abierta; se anota en `vistos`, que va al guardado). Con Reducir destellos solo se anota.
  let derrite = $state(false)
  $effect(() => {
    if (!escarchaAbierta(s) || juego.vistos.red_anillo3) return
    juego.vistos = { ...juego.vistos, red_anillo3: true }
    if (quieto() || cielo) return
    derrite = true
    sonido.hito('ring')
    setTimeout(() => (derrite = false), 3800)
  })
  const orden3 = [...ANILLO3]

  const colorDe = (v: Vista) => (v.modo === 'cristal' ? hex[v.n - 1] : null)
  /** Las líneas de la constelación: de borde a borde de cada punto, firmes si uno de los dos ya abre al otro. */
  const lineas = $derived.by(() => {
    const out: { d: string; viva: boolean; fuego: boolean }[] = []
    if (cielo) for (const a of vistas) for (const id of vecinos(a.id)) {
      const b = por.get(id)!
      if (id < a.id) continue
      const L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, g = 7
      out.push({ d: `M${a.x + ux * (a.r + g)} ${a.y + uy * (a.r + g)}L${b.x - ux * (b.r + g)} ${b.y - uy * (b.r + g)}`, viva: a.n >= ABRE_RED && b.n >= ABRE_RED, fuego: enLlamas.has(a.id) && enLlamas.has(b.id) })
    }
    return out
  })
  const brasas = $derived.by(() => {
    const out: [string, number][] = []
    if (cielo) return out
    for (const a of vistas) if (enLlamas.has(a.id) && a.modo !== 'hielo') for (const id of vecinos(a.id)) {
      const b = por.get(id)!
      if (b.modo === 'hielo' || (enLlamas.has(b.id) && b.id < a.id)) continue
      const L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L
      rama(a.x + ux * (a.r + 4), a.y + uy * (a.r + 4), b.x - ux * (b.r + 4), b.y - uy * (b.r + 4), semilla(a.id + b.id), 1.6, 0, out)
    }
    return out
  })
  const LAVA = '#ff7a2e' // el tinte de la pila de un nodo con fuego

  // El derrumbe al llegar al nivel que abre a los vecinos: un fragmento de cristal sale hacia cada uno.
  let derrumbe = $state<{ id: string; k: number } | null>(null)
  let k = 0

  /** Compra un nivel del nodo (botón de la ficha, doble toque o mantener sobre el nodo). Devuelve si mantener apretado
   *  puede seguir: no en el nivel máximo, sin Cristales ni después de una compra que cambia mucho la partida. */
  function comprar(id = elegido): boolean {
    elegido = id
    const antes = juego.s
    const nuevo = comprarRed(antes, id)
    if (nuevo === antes) return false
    sonido.compra('other')
    if (nivelRed(nuevo, id) === ABRE_RED && !quieto()) {
      const esta = { id, k: ++k }
      derrumbe = esta
      setTimeout(() => { if (derrumbe === esta) derrumbe = null }, 1400)
    }
    if (nivelRed(nuevo, id) >= NIVEL_MAX_RED) {
      sonido.derrumbe(3000)
      sonido.hito('ring')
    }
    juego.s = nuevo
    ver = null // la ficha vuelve a "Ahora · Siguiente" con el nivel nuevo
    pulso(id)
    return !compraGrande(antes, nuevo, id)
  }

  // Cada compra: un aro del color del nivel que se abre desde el nodo. El brillo del nodo, a lo sumo 3 veces por segundo
  // (WCAG 2.3.1); con Reducir destellos, sin brillo y el aro también a lo sumo 3 por segundo.
  const PULSO_MS = 340
  let ultimoPulso = -Infinity
  function pulso(id: string) {
    const g = svg?.querySelector(`[data-nodo="${id}"]`), ahora = performance.now(), libre = ahora - ultimoPulso >= PULSO_MS
    if (!g || (quieto() && !libre)) return
    g.querySelector('.pulso')?.animate(
      [{ opacity: quieto() ? 0.55 : 1, transform: 'scale(0.9)', strokeWidth: '4px' }, { opacity: 0, transform: 'scale(1.45)', strokeWidth: '1px' }],
      { duration: 420, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' })
    if (!libre) return
    ultimoPulso = ahora
    if (!quieto()) g.animate([{ filter: 'brightness(1.55)' }, { filter: 'brightness(1)' }], { duration: 260, easing: 'ease-out' })
  }

  function tecla(e: KeyboardEvent, id: string) {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    elegido = id
  }
</script>

<section class="red" class:con-estelar={verEstelar} class:aspecto-lava={elegido_('red', REDES, ajustes.red, juego.logros) === 'lava' && !cielo} class:cielo aria-label={nombrePiel('red', txt.cristal.pantallas.red)}>
  <div class="vista">
    <div class="escena" bind:clientWidth={ancho}>
      <svg bind:this={svg} viewBox={vb} preserveAspectRatio="xMidYMid meet" role="group" aria-label={cielo ? kc.escena : r.escena} class:movida={arrastro}
        onwheel={rueda} onpointerdown={bajar} onpointermove={mover1} onpointerup={subir} onpointercancel={subir} onclickcapture={clicCaptura}>
        <defs>
          <filter id="red-halo" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" /></filter>
          <filter id="red-halo-cara" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
          <clipPath id="red-c38"><circle r="38" /></clipPath>
          <clipPath id="red-c32"><circle r="32" /></clipPath>
          <radialGradient id="red-lava" cx="0.45" cy="0.55" r="0.6">
            <stop offset="0" stop-color="var(--ce-9, #ffe7a8)" /><stop offset="0.35" stop-color="var(--br-7, #ff9a3d)" /><stop offset="0.72" stop-color="var(--br-5, #e2461a)" /><stop offset="1" stop-color="var(--ce-1, #4a0e05)" />
          </radialGradient>
        </defs>
        {#each trama as p}<circle class="punto" cx={p.x} cy={p.y} r="4" opacity={p.o} />{/each}
        {#each lineas as l}<path class="linea" class:viva={l.viva} class:prendida={l.fuego} d={l.d} />{/each}
        <!-- Caminos bajo el hielo: de cada nodo del hielo a sus vecinos ya a la vista. -->
        <g class="camino">
          {#each cielo ? [] : vistas as a (a.id)}{#if a.modo === 'hielo'}{#each vecinos(a.id) as id}{@const b = por.get(id)!}{#if b.modo !== 'hielo'}
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
          {/if}{/each}{/if}{/each}
        </g>
        <g class="halo" filter="url(#red-halo)">{#each ramas as [d, w]}{#if w >= 1}<path {d} />{/if}{/each}</g>
        <g class="ramas">{#each ramas as [d, w]}<path {d} stroke-width={w} opacity={w >= 1 ? 0.9 : 0.55} />{/each}</g>
        {#if brasas.length}
          <g class="brasas-red">
            <g class="halo-brasa" filter="url(#red-halo)">{#each brasas as [d]}<path {d} />{/each}</g>
            {#each brasas as [d, w]}<path class="veta" {d} stroke-width={w} />{/each}
          </g>
        {/if}

        {#each vistas as v (v.id)}
          <g
              class="nodo {v.modo}" class:elegido={v.id === elegido} class:visto={v.id === hover}
              class:cae={derrumbe?.id === v.id} transform="translate({v.x} {v.y})" data-guia={v.id === orden3[0] ? 'c2_anillo3' : undefined}
              role="button" tabindex="0" aria-pressed={v.id === elegido} aria-label="{titulo(v.id)}, {r.nivel(v.n)}" data-nodo={v.id}
              onclick={() => (elegido = v.id)} use:apretarNodo={() => comprar(v.id)} onkeydown={(e) => tecla(e, v.id)}
              onpointerenter={() => (hover = v.id)} onpointerleave={() => (hover = null)}
            >
              <circle class="toque" r={v.r + 12} />
              {#if cielo}
                {#if v.id === 'memoria'}<circle class="toque" r={v.r + 12} data-guia="c4_piel" />{:else if v.id === 'mutacion_plus'}<circle class="toque" r={v.r + 12} data-guia="c4_evolucion" />{/if}
                <!-- El punto, del tamaño de su magnitud. Cerrado, un aro; abierto, un aro claro; con niveles, lleno; con fuego, la luz de la estrella. -->
                {#if v.id === elegido}<path class="mira" d="M0 {-v.r - 15}v7M0 {v.r + 15}v-7M{-v.r - 15} 0h7M{v.r + 15} 0h-7" />{/if}
                {#if tieneEstelar(s, v.id)}<circle class="anillo-estelar" r={v.r + 4} />{/if}
                <circle class="astro" class:lleno={v.n > 0} class:fuego={enLlamas.has(v.id)} r={v.r} />
                {#if v.modo !== 'hielo'}
                  <text class={v.modo === 'escarcha' ? 'cerrado' : 'nom'} y={v.r + M.nom} font-size={v.modo === 'escarcha' ? M.cerrada : M.letra}>{nombre(v.id, compacto)}</text>
                  {#if v.modo !== 'escarcha' || enLlamas.has(v.id)}
                    <g transform="translate(0 {v.r + M.fila})">
                      {#each COLORES as c, i}<rect x={(i - 2 - (conEstelar ? 1 : 0.5)) * M.paso + (M.paso - M.cuadro) / 2} y={-M.cuadro / 2} width={M.cuadro} height={M.cuadro} fill={i < v.n ? `var(${c})` : 'var(--c4-fina)'} />{/each}
                      <path class="marca" class:si={enLlamas.has(v.id)} d={LLAMA} transform="translate({(conEstelar ? 1.5 : 2) * M.paso} 0) scale({M.cuadro / 11})" />
                      {#if conEstelar}<path class="marca" class:si={tieneEstelar(s, v.id)} d={ESTRELLA} transform="translate({2.6 * M.paso} 0) scale({M.cuadro / 10})" />{/if}
                    </g>
                  {/if}
                {/if}
              {:else if v.modo === 'hielo'}
                <!-- Lo que viene: un nodo que todavía está bajo el hielo, sin nombre. -->
                <circle class="bloque" r={v.r} />
                <path class="emblema tenue" d={EMBLEMA[v.id]} transform="scale({v.r / 22})" stroke-width={(1.3 * 22) / v.r} />
                {#if v.id === elegido}<circle class="sel" r={v.r + 7} />{/if}
              {:else if enLlamas.has(v.id)}
                <!-- Nodo con fuego: la pila se llena de lava que late despacio; nombre nuevo y aro de brasa. -->
                {#if v.id === elegido}<circle class="sel fuego" r={v.r + 9} />{/if}
                <circle r={v.r + 3} fill="var(--br-6, #ff5a1f)" opacity="0.4" filter="url(#red-halo-cara)" />
                <g clip-path="url(#red-c{v.r})">
                  <image href={cara(v.id, LAVA)} x={-v.r} y={-v.r} width={2 * v.r} height={2 * v.r} />
                  <circle class="lava" r={v.r} fill="url(#red-lava)" />
                </g>
                <circle class="aro-lava" r={v.r + 2.5} />
                <circle r={v.r * 0.5} fill="var(--ce-1, #1c0703)" opacity="0.78" />
                <circle class="aro-lava" r={v.r * 0.5} opacity="0.7" stroke-width="0.8" />
                {#if EMBLEMA[v.id]}
                  <path class="emblema brasa" d={EMBLEMA[v.id]} transform="scale({v.r / 30})" stroke-width={(1.4 * 30) / v.r} />
                {/if}
                <text class="nom fuego" class:helado={ladoHielo(s, v.id)} y={v.r + M.nom} font-size={M.letra}>{ladoHielo(s, v.id) ? b.nombres[v.id] : compacto ? f.cortos[v.id] : f.nombres[v.id]}</text>
                <g transform="translate(0 {v.r + M.fila})">
                  {#each COLORES as c, i}
                    <rect x={-2.5 * M.paso + (M.paso - M.cuadro) / 2 + i * M.paso} y={-M.cuadro / 2} width={M.cuadro} height={M.cuadro}
                      fill={i < v.n ? `var(${c})` : 'rgb(255 170 120 / 0.16)'} />
                  {/each}
                  <path class="llamita" d={LLAMA} transform="translate({1.5 * M.paso} 0) scale({M.cuadro / 10})" />
                </g>
              {:else if v.modo === 'escarcha'}
                <!-- Arena que todavía no cristalizó: la misma pila, gris y muy apagada, con el emblema tenue. -->
                <image href={cara(v.id, null)} x={-v.r * 0.7} y={-v.r * 0.7} width={v.r * 1.4} height={v.r * 1.4} opacity="0.28" />
                <circle class="aro" r={v.r * 0.7 + 3} opacity="0.12" stroke-width="0.75" />
                <path class="emblema tenue" d={EMBLEMA[v.id]} transform="scale({v.r / 30})" stroke-width={(1.3 * 30) / v.r} />
                <text class="cerrado" y={v.r * 0.7 + 3 + M.cerrada + 2} font-size={M.cerrada}>{nombre(v.id, compacto)}</text>
              {:else}
                {#if v.id === elegido}<circle class="sel" r={v.r + 9} />{/if}
                {#if v.n >= NIVEL_MAX_RED}<circle r={v.r + 2} fill={hex[3]} opacity="0.35" filter="url(#red-halo-cara)" />{/if}
                <g clip-path="url(#red-c{v.r})">
                  <image href={cara(v.id, colorDe(v))} x={-v.r} y={-v.r} width={2 * v.r} height={2 * v.r} opacity={v.modo === 'vacio' ? 0.55 : 1} />
                </g>
                <!-- Aro de 1 px, como el borde de la pila de la Arena. -->
                <circle class="aro borde" r={v.r + 2.5} opacity={v.n >= NIVEL_MAX_RED ? 0.85 : 0.35} />
                <circle r={v.r * 0.5} fill="var(--noche)" opacity="0.72" />
                <circle class="aro" r={v.r * 0.5} opacity="0.55" stroke-width="0.8" />
                {#if EMBLEMA[v.id]}
                  <path class="emblema" d={EMBLEMA[v.id]} transform="scale({v.r / 30})" stroke-width={(1.4 * 30) / v.r} />
                {/if}
                <text class="nom" y={v.r + M.nom} font-size={M.letra}>{nombre(v.id, compacto)}</text>
                <g transform="translate(0 {v.r + M.fila})">
                  {#each COLORES as c, i}
                    <rect x={-2 * M.paso + (M.paso - M.cuadro) / 2 + i * M.paso} y={-M.cuadro / 2} width={M.cuadro} height={M.cuadro}
                      fill={i < v.n ? `var(${c})` : 'rgb(159 227 245 / 0.14)'} />
                  {/each}
                </g>
              {/if}
              <circle class="pulso" r={v.r + 6} stroke={hex[Math.max(0, v.n - 1)]} />
              {#if derrite && ANILLO3.has(v.id)}
                <!-- El bloque de hielo grueso: se agrieta, gotea y se derrite (uno detrás de otro alrededor del rombo). -->
                <g class="derrite" style:--d="{orden3.indexOf(v.id) * 110}ms">
                  <circle class="grueso" r={v.r + 8} />
                  <path class="grieta" d="M{-v.r * 0.6} {-v.r * 0.2}L{-v.r * 0.1} {v.r * 0.1}L{v.r * 0.2} {-v.r * 0.4}M{-v.r * 0.1} {v.r * 0.1}L{v.r * 0.05} {v.r * 0.6}" />
                  {#each [-0.45, 0.1, 0.5] as dx, j}
                    <rect class="gota" x={dx * v.r - 1.5} y={v.r * 0.6} width="3" height="5" style:--g="{j * 160}ms" />
                  {/each}
                </g>
              {/if}
            </g>
        {/each}

        {#if derrumbe}
          {@const a = por.get(derrumbe.id)!}
          {#key derrumbe.k}
            {#each vecinos(derrumbe.id) as id, i (id)}
              {@const b = por.get(id)!}
              {#each [0, 1, 2] as j}
                <rect class="fragmento" x={a.x - 4} y={a.y - 4} width="8" height="8" fill={hex[3]}
                  style:--dx="{b.x - a.x + (j - 1) * 6}px" style:--dy="{b.y - a.y + (j - 1) * 6}px" style:animation-delay="{i * 60 + j * 90}ms" />
              {/each}
            {/each}
          {/key}
        {/if}
      </svg>
      <input
        class="zoom" type="range" min="0" max="1" step="0.01" value={zoomT} aria-label={r.zoom} title={r.zoomPista}
        oninput={(e) => zoomA(zMin * (Z_MAX / zMin) ** +e.currentTarget.value)} ondblclick={encuadre}
      />
    </div>

    <aside class="ficha placa grietas" aria-live="polite">
      <header>
        {#if cielo}
          <svg class="cara" viewBox="-40 -40 80 80" aria-hidden="true">
            <path class="mira" d="M0-38v13M0 38v-13M-38 0h13M38 0h-13" />
            {#if estelar}<circle class="anillo-estelar" r={CONSTELACION[elegido].r * 1.7 + 6} />{/if}
            <circle class="astro" class:lleno={n > 0} class:fuego={conFuegoYa} r={CONSTELACION[elegido].r * 1.7} />
          </svg>
        {:else}
        <svg class="cara" viewBox="-40 -40 80 80" aria-hidden="true">
          <g clip-path="url(#red-c38)">
            <image href={cara(elegido, conFuegoYa ? LAVA : n > 0 ? hex[n - 1] : null)} x="-38" y="-38" width="76" height="76" opacity={n > 0 || conFuegoYa ? 1 : 0.55} />
            {#if conFuegoYa}<circle class="lava" r="38" fill="url(#red-lava)" />{/if}
          </g>
          <circle class="aro" r="40" opacity="0.35" />
          <circle r="19" fill="var(--noche)" opacity="0.72" />
          <circle class="aro" r="19" opacity="0.55" />
          <path class="emblema" class:tenue={oculto(elegido)} d={EMBLEMA[elegido]} transform="scale(1.25)" stroke-width="1.1" />
        </svg>
        {/if}
        <div>
          <h2 class:fuego={conFuegoYa && !enHielo} class:helado={conFuegoYa && enHielo}>{enHielo ? b.nombres[elegido] : conFuegoYa ? f.nombres[elegido] : titulo(elegido)}</h2>
          {#if cielo && !bajoHielo(elegido)}{@const e = CONSTELACION[elegido]}<p class="real">{e.nombre[ajustes.idioma] ? `${e.nombre[ajustes.idioma]} · ` : ''}<span class="bayer">{e.bayer}</span> <span class="esc">· {kc.magnitud(e.v.toLocaleString(txt.locale, { minimumFractionDigits: 2 }))}</span></p>{/if}
          <p class="nv num">
            <span class="cuadros" data-guia="c3_brasas">{#each COLORES as c, i}<button style:--c="var({c})" class:lleno={i < n} aria-pressed={verN === i + 1} disabled={oculto(elegido)}
              aria-label={r.verNivel(i + 1, txt.colores[i])} title={r.verNivel(i + 1, txt.colores[i])}
              onclick={() => (ver = verN === i + 1 ? null : { id: elegido, n: i + 1 })}><i></i></button>{/each}{#if bifurca}<span class="bif" role="group" aria-label={b.titulo}
              ><button class="llama" class:lleno={!enHielo} aria-pressed={!enHielo} aria-label={b.llama(f.nombres[elegido])} title={b.llama(f.nombres[elegido])} onclick={() => lado(false)}
                ><svg viewBox="-6 -7 12 14" aria-hidden="true"><path d={LLAMA} /></svg></button
              ><button class="cristal" class:lleno={enHielo} aria-pressed={enHielo} aria-disabled={!hieloAbierto(s, elegido)}
                aria-label="{b.cristal(b.nombres[elegido])}{hieloAbierto(s, elegido) ? '' : `. ${b.abre(umbralHielo(elegido))}`}" title={b.cristal(b.nombres[elegido])} onclick={() => lado(true)}
                ><svg viewBox="-6 -7 12 14" aria-hidden="true"><path d={CRISTAL} /></svg></button></span
            >{:else}<button class="llama" class:lleno={tieneFuego(s, elegido)}
              aria-pressed={verN === 5} disabled={oculto(elegido)} aria-label={f.llama} title={f.llama} onclick={() => (ver = verN === 5 ? null : { id: elegido, n: 5 })}><svg viewBox="-6 -7 12 14" aria-hidden="true"><path d={LLAMA} /></svg></button>{/if}{#if conEstelar}<button class="estelar" data-guia="c4_estelar" class:lleno={estelar} aria-pressed={verN === 6} disabled={oculto(elegido)}
              aria-label={kc.ver} title={kc.ver} onclick={() => (ver = verN === 6 ? null : { id: elegido, n: 6 })}><svg viewBox="-7 -7 14 14" aria-hidden="true"><path d={ESTRELLA} /></svg></button>{/if}</span>
            {r.nv(n, txt.colores[n - 1])}
          </p>
        </div>
      </header>
      {#if verN && verN <= NIVEL_MAX_RED}<p class="sig">{r.enNivel(verN, txt.colores[verN - 1])}</p><p class="hace">{efecto(elegido, verN)}</p>
      {:else}
        {#if oculto(elegido)}<p class="sig">{r.sorpresa}</p>
        {:else}
          {#key n}
            <p class="hace" class:fresco={n > 0}>{#if n > 0}<b>{r.ahoraRotulo}</b> {efecto(elegido, n)}{:else}<b>{r.nivel1}</b> {efecto(elegido, 1)}{/if}</p>
            {#if n > 0 && n < NIVEL_MAX_RED}<p class="sig"><b>{r.siguienteRotulo}</b> {efecto(elegido, n + 1)}</p>{/if}
          {/key}
        {/if}
      {/if}
      {#if cielo && !verN && n > 0 && !verEstelar}<p class="estado num">{kc.gravedad(formatoMult(1 + canal(s, 'prod')))}</p>{/if}
      {#if estado && !(cielo && n >= NIVEL_MAX_RED)}<p class="estado">{estado}</p>{/if}
      {#if verEstelar}
        {@const nv = kc.niveles[elegido]}
        <p class="hace"><b>{kc.rotulo}</b> {nv[0]}. {nv[1](...argEstelar(elegido))}</p>
          <p class="sig num">{kc.suma(x10(CFG4.estelar.por_nodo))}</p>
          {#if estelar}
            {#if elegido === 'mutacion_plus'}
              <div class="tipos" role="radiogroup" aria-label={kc.tipo}>
                {#each TIPOS_ESTRELLA as t}
                  {@const [empuje, x] = Object.entries(NS.mutacion_plus.tipos![t])[0]}
                  <button role="radio" aria-checked={s.estrella.tipoProximo === t} data-empuje={empuje} onclick={() => (juego.s = elegirTipo(juego.s, t))}>
                    <b>{kc.tipos[t][0]}</b> <small class="num">{kc.tipos[t][1](x10(x))}</small>
                    <i>{s.estrella.tipo === t ? kc.ahoraEs : s.estrella.tipoProximo === t ? kc.proximoEs : ''}</i>
                  </button>
                {/each}
              </div>
            {:else}{@const ahora = estelarAhora(s, elegido)}<p class="estado num">{ahora === undefined ? kc.encendido : kc.ahora(formatoMult(ahora))}</p>{/if}
          {:else}
            {#if !tieneFuego(s, elegido)}<p class="estado apagado">{kc.pideFuego}</p>{/if}
            <button class="compra gema" aria-disabled={!puedeComprarEstelar(s, elegido)} onclick={encenderEstelar}>
              <span>{kc.comprar}</span><span class="num costo">{kc.costo(formato(costoEstelar(elegido)))}</span>
            </button>
          {/if}
      {/if}
      {#if verFuego}
        <p class="hace fuego" class:apagado={enHielo}><b>{f.conFuego}</b> {f.nombres[elegido]}: {f.efectos[elegido]?.(ARG_FUEGO[elegido] ?? 0, elegido === 'engarces' ? RF.engarces.cada_s : undefined) ?? f.descripciones[elegido]}</p>
        {#if esBifurcacion(elegido)}
          <p class="hace helado" class:apagado={!enHielo}><b>{b.conHielo}</b> {b.nombres[elegido]}: {b.efectos[elegido](ARG_HIELO[elegido])}</p>
          {#if bifurca && !hieloAbierto(s, elegido)}<p class="estado helado">{b.abre(umbralHielo(elegido))}</p>
          {:else if bifurca && ladosSolos}<p class="estado helado">{b.solas}</p>
          {:else if bifurca}
            <button class="compra gema" class:fuego={enHielo} class:helado={!enHielo} aria-disabled={!puedeCambiarLado(s, elegido)} onclick={() => (juego.s = cambiarLado(juego.s, elegido))}>
              <span>{b.pasar(!enHielo)}</span><span class="num costo">{costoCambio(s) ? f.precio(costoCambio(s)) : b.gratis}</span>
            </button>
            {#if costoCambio(s)}<p class="estado">{b.gratisAhora}</p>{/if}
          {/if}
        {/if}
        {#if tieneFuego(s, elegido)}<p class="estado fuego">{f.encendido}</p>
          <!-- Pulido fase 6: el Espejo (Óptica) copia el fuego de este nodo -->
          {#if s.fuego.espejo === elegido}<p class="espejo"><PiezaOptica p="espejo" />{f.optica.apuntado(formatoMult(fuerzaFuego(s, elegido)))}</p>
          {:else if puedeApuntar(s, elegido)}<button class="compra gema fuego espejo" onclick={() => (juego.s = apuntarEspejo(juego.s, elegido))}><PiezaOptica p="espejo" /><span>{f.optica.apuntar}</span></button>{/if}
        {:else}
          {#if n < NIVEL_MAX_RED}<p class="estado fuego">{f.pideNv4}</p>{/if}
          <button class="compra gema fuego" aria-disabled={!puedeComprarFuego(s, elegido)} onclick={encender}
            aria-label="{f.encender} {f.nombres[elegido]}. {f.precio(precioFuego(elegido, s))}">
            <span>{f.encender}</span><span class="num costo">{f.precio(precioFuego(elegido, s))}</span>
          </button>
        {/if}
      {/if}
      {#if n < NIVEL_MAX_RED && !oculto(elegido)}
        <button class="compra gema" style:--c="var({COLORES[n]})" aria-disabled={!puedeComprarRed(s, elegido)} use:mantener={() => comprar()}
          aria-label="{r.comprar(n + 1)}. {r.costo(formato(costoRed(elegido, n, s), true))}">
          <span>{r.comprar(n + 1)}</span><span class="num costo">{formato(costoRed(elegido, n, s), true)}</span>
        </button>
      {/if}
      <p class="que">{r.que}</p>
    </aside>
  </div>
</section>

<style>
  /* Pantalla fija: la red toma lo que queda; la ficha al costado (abajo en el celular). */
  .red { display: grid; height: 100%; min-height: 0; justify-items: center; padding: 0.5rem 0; animation: entrar 0.3s ease-out; }
  @keyframes entrar { from { opacity: 0; } }
  .vista { display: grid; grid-template-columns: minmax(0, 1fr) 20rem; gap: 2rem; width: min(100%, 76rem); min-height: 0; }
  .escena { position: relative; min-height: 0; min-width: 0; }
  /* El zoom queda adentro de esta caja; los bordes se desvanecen: la Red sigue más allá. */
  .escena > svg {
    position: absolute; inset: 0; width: 100%; height: 100%; font-family: inherit; touch-action: none; cursor: grab;
    user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; /* mantener el dedo sobre un nodo compra: sin menú ni selección */
    --borde-fundido: 1.5rem;
    mask-image: linear-gradient(to right, transparent, #000 var(--borde-fundido), #000 calc(100% - var(--borde-fundido)), transparent),
      linear-gradient(to bottom, transparent, #000 var(--borde-fundido), #000 calc(100% - var(--borde-fundido)), transparent);
    mask-composite: intersect;
  }
  .escena > svg.movida { cursor: grabbing; }
  /* La barra de zoom, como la de la pila: abajo a la derecha, tenue hasta que se usa. */
  .zoom {
    position: absolute; right: 0; bottom: 0; z-index: 1; width: 7rem; height: 2.75rem; margin: 0;
    accent-color: var(--tinta); cursor: var(--mano, pointer); opacity: 0.45; transition: opacity 0.15s;
  }
  .zoom:hover, .zoom:focus-visible { opacity: 1; }
  .camino line { stroke: var(--hielo); stroke-width: 1; stroke-dasharray: 2 6; opacity: 0.22; }
  .bloque { fill: color-mix(in srgb, var(--fr-9, #9fe3f5) 5%, transparent); stroke: var(--hielo); stroke-width: 1; stroke-dasharray: 3 4; opacity: 0.45; }
  .emblema.tenue { stroke: var(--hielo); opacity: 0.4; }
  .nodo.hielo.visto .bloque, .nodo.hielo.elegido .bloque { opacity: 0.9; }
  .nodo.visto .emblema.tenue, .nodo.elegido .emblema.tenue { opacity: 0.7; }

  .halo path { stroke: var(--hielo); stroke-width: 3; fill: none; opacity: 0.45; stroke-linecap: round; }
  .ramas path { stroke: var(--escarcha); fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .punto { fill: var(--hielo); }

  .nodo { cursor: var(--mano, pointer); outline: none; }
  .nodo image { image-rendering: pixelated; }
  .toque { fill: transparent; }
  .pulso { fill: none; opacity: 0; pointer-events: none; transform-box: fill-box; transform-origin: center; vector-effect: non-scaling-stroke; }
  .aro { fill: none; stroke: var(--escarcha); stroke-width: 1; transition: opacity 0.15s; }
  .nodo.visto .borde, .nodo:focus-visible .borde { opacity: 1; }
  .nodo:focus-visible .toque { stroke: var(--hielo); stroke-width: 1.5; stroke-dasharray: 3 3; }
  .sel { fill: none; stroke: var(--hielo); stroke-width: 1; stroke-dasharray: 1 4; stroke-linecap: round; }
  .emblema { fill: none; stroke: #fff; stroke-linecap: round; stroke-linejoin: round; }
  text { text-anchor: middle; }
  .nom { fill: var(--escarcha); font-weight: 600; paint-order: stroke; stroke: var(--noche); stroke-width: 3px; stroke-opacity: 0.6; }
  .cerrado { fill: var(--apagado); }
  .nodo.visto .nom, .nodo.visto .cerrado { fill: #fff; }
  .nodo.elegido .nom { fill: var(--hielo); }

  /* Capa 4, la Constelación: puntos llenos sin resplandor y líneas de 1 px. Lo único con color es lo que tiene la luz de la estrella. */
  .linea { fill: none; stroke: var(--c4-fina); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .linea.viva { stroke: var(--c4-linea); }
  .linea.prendida { stroke: color-mix(in srgb, var(--c4-estrella) 55%, transparent); }
  .astro { fill: var(--c4-fondo-liso, #000); stroke: var(--c4-linea); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .nodo.vacio .astro { stroke: var(--c4-tinta); }
  .astro.lleno { fill: var(--c4-tinta); stroke: none; }
  .astro.fuego { fill: var(--c4-estrella); stroke: none; }
  .anillo-estelar { fill: none; stroke: var(--c4-estrella); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .mira { fill: none; stroke: var(--c4-media); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .marca { fill: none; stroke: var(--c4-linea); stroke-width: 0.9; }
  .marca.si { fill: var(--c4-estrella); stroke: none; }
  .cielo .nom { fill: var(--c4-tinta); stroke: #000; }
  .cielo .nodo.elegido .nom { fill: var(--c4-estrella); }
  .cielo .cerrado { fill: var(--c4-media); }
  .real { margin-top: 0.15rem; color: var(--c4-media); font-size: 0.8125rem; }
  .bayer { font-style: italic; }
  .estado.apagado { color: var(--tenue); }
  .cuadros .estelar svg { width: 0.85rem; height: 0.85rem; overflow: visible; }
  .cuadros .estelar path { fill: none; stroke: var(--c4-media); stroke-width: 0.9; stroke-linejoin: round; }
  .cuadros .estelar.lleno path { fill: var(--c4-estrella); stroke: none; }
  .cuadros .estelar[aria-pressed='true'] path { stroke: var(--c4-tinta); }
  .con-estelar .que { display: none; }
  @media (max-width: 760px) { .con-estelar .ficha > .hace:has(+ .hace) { display: none; } } /* en el celular no entran los dos: el del nodo sale tocando su cuadro */
  .tipos { display: grid; border-top: 1px solid var(--c4-fina); }
  .tipos button { display: grid; grid-template-columns: 1fr auto; min-height: 2.75rem; align-content: center; padding: 0.3rem 0.1rem; border: 0; border-bottom: 1px solid var(--c4-fina); background: none; color: var(--c4-media); font: inherit; text-align: left; cursor: var(--mano, pointer); }
  .tipos b { font-weight: 600; font-size: 0.875rem; }
  .tipos small { grid-column: 1; font-size: 0.8125rem; }
  .tipos i { grid-area: 1 / 2 / span 2; align-self: center; font-style: normal; font-size: 0.8125rem; }
  .tipos [aria-checked='true'] :is(b, i) { color: var(--c4-estrella); }
  .tipos button:focus-visible { outline: 2px solid var(--c4-estrella); outline-offset: -2px; }

  /* C11, deshielo del anillo 3: el bloque grueso se agrieta, gotea y se va; el nodo de abajo aparece. */
  .derrite { pointer-events: none; animation: derretir 2.2s ease-in var(--d) both; transform-box: fill-box; transform-origin: center; }
  .grueso { fill: color-mix(in srgb, var(--fr-9, #9fe3f5) 40%, transparent); stroke: var(--hielo); stroke-width: 2; }
  .grieta { fill: none; stroke: #fff; stroke-width: 1.2; stroke-linecap: round; opacity: 0; animation: grieta 0.5s ease-out calc(var(--d) + 0.3s) forwards; }
  .gota { fill: var(--hielo); animation: gotea 1.1s ease-in calc(var(--d) + 0.7s + var(--g)) both; }
  @keyframes derretir { 0%, 35% { opacity: 1; scale: 1; } 100% { opacity: 0; scale: 1 0.6; translate: 0 10px; } }
  @keyframes grieta { to { opacity: 0.9; } }
  @keyframes gotea { 0% { opacity: 0; translate: 0 0; } 20% { opacity: 1; } 100% { opacity: 0; translate: 0 34px; } }

  /* El derrumbe: el nodo late y los fragmentos vuelan a los vecinos. */
  .nodo.cae { animation: latido 0.6s ease-out; }
  @keyframes latido { 40% { filter: brightness(1.8); } }
  .fragmento { animation: vuela 0.9s cubic-bezier(0.3, 0, 0.6, 1) backwards; opacity: 0; }
  @keyframes vuela { 0% { translate: 0 0; opacity: 1; rotate: 0deg; } 85% { opacity: 1; } 100% { translate: var(--dx) var(--dy); opacity: 0; } }

  .ficha { --f: 1rem; display: grid; align-content: center; gap: 0.85rem; align-self: center; padding: 1.15rem 1.25rem 1.3rem; }
  .ficha header { display: flex; align-items: center; gap: 0.9rem; }
  .cara { width: 3.75rem; height: 3.75rem; flex: none; overflow: visible; }
  .cara image { image-rendering: pixelated; }
  h2 { margin: 0; font-size: 1.125rem; font-weight: 600; line-height: 1.2; hyphens: manual; }
  p { margin: 0; }
  .nv { display: flex; align-items: center; gap: 0.5rem; margin-top: 0.3rem; color: var(--tenue); font-size: 0.8125rem; }
  .cuadros { display: inline-flex; }
  /* Cada cuadro es un botón con área de toque más grande que el cuadro dibujado. */
  .cuadros button { display: grid; place-items: center; width: 1.5rem; height: 1.5rem; /* 24 px: objetivo táctil mínimo (WCAG 2.5.8); el cuadro visible sigue de 8 px */ margin: -0.5rem 0; padding: 0; border: 0; background: none; cursor: var(--mano, pointer); }
  .cuadros button:disabled { cursor: var(--flecha, default); }
  .cuadros i { width: 0.5rem; height: 0.5rem; background: color-mix(in srgb, var(--fr-9, #9fe3f5) 14%, transparent); transition: transform 0.15s; }
  .cuadros .lleno i { background: var(--c); }
  .cuadros button[aria-pressed='true'] i { outline: 1px solid var(--c); outline-offset: 2px; background: color-mix(in srgb, var(--c) 55%, transparent); }
  .cuadros .lleno[aria-pressed='true'] i { background: var(--c); }
  .cuadros button:not(:disabled):hover i { transform: scale(1.3); }
  .cuadros button:focus-visible { outline: 2px solid var(--hielo); outline-offset: -2px; }
  /* Capa 3: el quinto cuadro, una llama después de Violeta: apagada es un contorno de brasa; encendida, llena y con brillo. */
  .cuadros .llama svg { width: 0.7rem; height: 0.8rem; margin-left: 0.2rem; overflow: visible; transition: transform 0.15s; }
  .cuadros .llama path { fill: color-mix(in srgb, var(--br-7, #ff8a3d) 12%, transparent); stroke: color-mix(in srgb, var(--br-7, #ff965a) 70%, transparent); stroke-width: 0.9; stroke-linejoin: round; }
  .cuadros .llama[aria-pressed='true'] path { fill: color-mix(in srgb, var(--br-7, #ff8a3d) 45%, transparent); stroke: var(--br-8, #ffb27a); }
  .cuadros .llama.lleno path { fill: var(--br-7, #ff8a3d); stroke: var(--ce-9, #ffe0a8); }
  .cuadros .llama.lleno svg { filter: drop-shadow(0 0 3px color-mix(in srgb, var(--br-6, #ff6e28) 80%, transparent)); }
  .cuadros .llama:not(:disabled):hover svg { transform: scale(1.25); }
  h2.fuego { color: var(--br-8, #ffb27a); }
  /* Pulido fase 7: el quinto cuadro partido en llama / cristal (bifurcaciones). El lado elegido, lleno; el otro, contorno. */
  .cuadros .bif { display: inline-flex; margin-left: 0.15rem; }
  .cuadros .bif button { width: 1.5rem; }
  .cuadros .bif .llama svg { margin-left: 0; }
  .cuadros .bif .llama:not(.lleno) path { fill: none; }
  .cuadros .cristal svg { width: 0.7rem; height: 0.8rem; overflow: visible; transition: transform 0.15s; }
  .cuadros .cristal path { fill: none; stroke: color-mix(in srgb, var(--fr-9, #9fe3f5) 70%, transparent); stroke-width: 0.9; stroke-linejoin: round; }
  .cuadros .cristal.lleno path { fill: var(--fr-9, #9fe3f5); stroke: var(--fr-10, #e8fbff); }
  .cuadros .cristal.lleno svg { filter: drop-shadow(0 0 3px color-mix(in srgb, var(--fr-8, #78d2f5) 80%, transparent)); }
  .cuadros .cristal[aria-disabled='true'] path { stroke: color-mix(in srgb, var(--fr-9, #9fe3f5) 30%, transparent); stroke-dasharray: 1.5 1.5; }
  .cuadros .cristal:not([aria-disabled='true']):hover svg { transform: scale(1.25); }
  h2.helado, .helado b, .estado.helado { color: var(--fr-9, #9fe3f5); }
  .nom.fuego.helado, .nodo.elegido .nom.fuego.helado { fill: var(--fr-9, #9fe3f5); }
  .hace.apagado { opacity: 0.5; }
  /* El Espejo (Óptica): vidrio ámbar al lado del texto. */
  .espejo { display: flex; align-items: center; gap: 0.5rem; color: var(--ce-9, #ffd59a); }
  p.espejo { margin: 0; font-size: 0.8125rem; }
  button.espejo :global(.pieza) { width: 1.4rem; height: 1.4rem; }
  /* La Red de fuego. La lava late despacio y a saltos (steps): un repintado cada ~0,3 s, no 60 por segundo. */
  .lava { opacity: 0.72; mix-blend-mode: hard-light; animation: late 5s steps(14) infinite alternate; } /* < 3 cambios por segundo */
  @keyframes late { from { opacity: 0.55; } to { opacity: 0.9; } }
  .aro-lava { fill: none; stroke: var(--br-8, #ffb27a); stroke-width: 1; opacity: 0.9; }
  .emblema.brasa { stroke: var(--ce-9, #ffe9c4); }
  .nom.fuego { fill: var(--br-8, #ffb27a); }
  .nodo.elegido .nom.fuego { fill: var(--ce-9, #ffd2a8); }
  .sel.fuego { stroke: var(--br-8, #ffb27a); }
  .llamita { fill: var(--br-7, #ff8a3d); stroke: var(--ce-9, #ffe0a8); stroke-width: 1; }
  .halo-brasa path { stroke: var(--br-6, #ff5a1f); stroke-width: 4; fill: none; opacity: 0.55; stroke-linecap: round; }
  .veta { stroke: var(--br-8, #ffb067); fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .brasas-red { animation: late 6s steps(16) infinite alternate; }
  :global(.quieto) :is(.lava, .brasas-red) { animation: none; }
  .fuego b, .estado.fuego { color: var(--br-8, #ffb27a); }
  .hace { font-size: 0.9375rem; color: var(--escarcha); }
  .sig { font-size: 0.8125rem; color: var(--tenue); }
  .estado { color: var(--hielo); font-size: 0.8125rem; }
  .compra { --b: 1.1rem; display: grid; grid-template-columns: 1fr auto; gap: 1rem; align-items: center; min-height: 3rem; padding: 0.6rem 1.4rem; font-size: 0.9375rem; font-weight: 600; text-align: left; }
  .costo { color: var(--c); }
  .compra[aria-disabled='true'] .costo { color: var(--apagado); }
  .que { padding-top: 0.75rem; border-top: 1px solid var(--borde); color: var(--tenue); font-size: 0.8125rem; line-height: 1.45; }

  /* Ventanas medianas: la ficha más angosta. */
  @media (max-width: 1100px) { .vista { grid-template-columns: minmax(0, 1fr) 17rem; gap: 1.25rem; } }

  /* Celular y ventanas angostas: la red arriba, la ficha debajo y compacta. */
  @media (max-width: 760px) {
    .red { padding: 0.25rem 0 0; }
    .vista { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(12rem, 1fr) auto; gap: 0.5rem; }
    .ficha { align-self: end; gap: 0.5rem; padding: 0.7rem 0.9rem 0.85rem; }
    .ficha header { gap: 0.7rem; }
    .cara { width: 2.75rem; height: 2.75rem; }
    h2 { font-size: 1rem; }
    .nv { margin-top: 0.15rem; font-size: 0.75rem; }
    .hace { font-size: 0.875rem; line-height: 1.35; }
    .sig { font-size: 0.75rem; line-height: 1.35; }
    .compra { min-height: 2.75rem; padding: 0.45rem 1.2rem; font-size: 0.875rem; }
    .que { display: none; } /* en el celular no entra: está en "Cómo funciona" */
    /* Con el dedo: cuadros de 44 px (el visible sigue de 8 px); los márgenes negativos no agrandan la ficha. */
    .cuadros button { width: 2.75rem; height: 2.75rem; margin: -1rem -0.3rem; }
  }
  .hace b, .sig b { font-weight: 600; color: var(--escarcha); }
  .fresco { animation: fresco 0.6s ease-out; }
  @keyframes fresco { from { color: var(--escarcha); text-shadow: 0 0 0.6rem var(--hielo); } }
  /* Celulares bajos: el siguiente nivel se ve al comprar; la red no puede quedar diminuta. */
  @media (max-width: 760px) and (max-height: 740px) {
    .sig { display: none; }
    /* Con fuego o con hielo la ficha tampoco entra: queda lo que da el lado nuevo (lo del nodo sale tocando su cuadro) y, si aun así no alcanza, scrollea su caja con el botón a la vista. */
    .ficha:has(> .hace:is(.fuego, .helado)) > .hace:not(.fuego, .helado) { display: none; }
    .vista { grid-template-rows: minmax(9rem, 1fr) fit-content(62%); }
    .ficha { min-height: 0; max-height: 100%; align-content: start; overflow-y: auto; scrollbar-width: none; }
    .ficha > .compra { position: sticky; bottom: 0; }
    /* Con el nivel estelar la ficha crece (efecto y Encender): cede la red, se va la estrella, y el texto va más junto. */
    .con-estelar .vista { grid-template-rows: minmax(8.5rem, 1fr) auto; gap: 0.25rem; }
    .con-estelar .ficha { gap: 0.3rem; padding-block: 0.5rem 0.6rem; }
    .con-estelar .cara, .con-estelar .real { display: none; }
    .con-estelar .hace { font-size: 0.8125rem; line-height: 1.3; }
    .con-estelar .nv { white-space: nowrap; }
  }

  /* Aspecto «Red de lava» (logro Red ardiente): ramas, caminos y aros de brasa, en cualquier capa. */
  .aspecto-lava { --hielo: var(--br-7, #ff8a3d); --escarcha: var(--ce-9, #ffd3a8); }
  .aspecto-lava .halo path { stroke: var(--br-6, #ff5a1f); opacity: 0.7; }
  .aspecto-lava .ramas path { stroke: var(--br-8, #ffb067); }
  .aspecto-lava .nodo image { filter: sepia(1) saturate(4) hue-rotate(-25deg); }
</style>
