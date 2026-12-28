<script lang="ts">
  // Interfaz principal (SPEC 6.4). Cada parte aparece recién cuando juego.vistos lo dice (SPEC 5).
  import { CFG1, cargaActual, anillos, autoDisponible, congelada, cristalesAlInfinito, densidad, enElOptimo, enInfinito, infinitoRoto, metaLog10, multAnillos, produccion, puedeComprimir, puedeFundir, seVeFundir, puedeEnfriar, lechoInfinito, type DefectoId } from '../core'
  import { cambios, nombre as nombreDef } from './defectos'
  import { txt } from '../strings'
  import { ajustes, quieto } from './ajustes.svelte'
  import Ayuda from './Ayuda.svelte'
  import { ayuda, ayudaAnillos, ayudaComprimir, ayudaDensidad, ayudaEnergia, ayudaProduccion, ayudaSimple } from './ayudas.svelte'
  import Capas from './Capas.svelte'
  import ComoFunciona from './ComoFunciona.svelte'
  import Debug from './Debug.svelte'
  import { esBeta } from '../guardado/guardado'
  import Opciones from './Opciones.svelte'
  import Estadisticas from './Estadisticas.svelte'
  import Logros from './Logros.svelte'
  import Supernova from '../capas/capa4/pantallas/Supernova.svelte'
  import Paneles from './Paneles.svelte'
  import Pila from '../capas/capa1/pantallas/Pila.svelte'
  import Temple from '../capas/capa3/pantallas/Temple.svelte'
  import Sismografo from './Sismografo.svelte'
  import Tienda from '../capas/capa1/pantallas/Tienda.svelte'
  import Titulo from './Titulo.svelte'
  import { formato, formatoMult, hablado } from './formato'
  import { calorArena } from './conexiones'
  import { fade } from 'svelte/transition'
  import AvisoVersion from './AvisoVersion.svelte'
  import Instalar from './Instalar.svelte'
  import PopComunidad from './PopComunidad.svelte'
  import PaseItch from './PaseItch.svelte'
  import TraerPartida from './TraerPartida.svelte'
  import Palabra from './Palabra.svelte'
  import Cinematica from './Cinematica.svelte'
  import Numero from './Numero.svelte'
  import Fundicion from '../capas/capa3/pantallas/Fundicion.svelte'
  import { abandonarDefectoYa, caminoCapa3, caminoInfinito, comprimirYa, hayCartel, hayPanel, infinitoYa, invitaTocar, juego, ponerZoomT, progresoCompresion, zoomT } from './juego.svelte'
  import { PX_MAX } from '../capas/capa1/render/pilaVisual'
  import { crearRefresco } from './limite'
  import { foto, guardarImagen } from './foto.svelte'
  import { CURSORES, conIgnicion, elegido } from './logros'
  import './cursor.css'

  const v = $derived(juego.vistos)
  // CORRECCIONES 1: los números se refrescan a 10 Hz como mucho (con "Reducir destellos"); la economía sigue en juego.s.
  const VER_MS = 100
  const refrescar = crearRefresco<typeof juego.s>(VER_MS, (e) => (juego.ver = e))
  $effect(() => refrescar(juego.s, ajustes.calma))
  // Cursor de la capa elegido (cursor.css); 'sistema' saca el atributo.
  $effect(() => {
    const c = elegido('cursor', CURSORES, ajustes.cursor, conIgnicion(juego.logros, juego.vistos))
    if (c === 'sistema') delete document.documentElement.dataset.cursor
    else document.documentElement.dataset.cursor = c
  })
  const s = $derived(juego.ver)

  // Compresión: el anillo alrededor de la pila (Pila.svelte) muestra el progreso; acá, el botón con meta y porcentaje.
  const comp = $derived(progresoCompresion(s))
  // SPEC_CAPA1 §4: con la Energía en 1e308 el botón pasa a Infinito. El primero llega solo, con su cinemática (juego.svelte.ts).
  const alInf = $derived(enInfinito(s))
  // §8: dentro de un Defecto no hay Infinito: termina en la meta o abandonando.
  const def = $derived(s.defectos.actual as DefectoId | '')
  const infinitoListo = $derived(alInf && s.infinitos > 0 && !def)
  // Con el Infinito roto la Compresión queda siempre a la vista, en su propio panel arriba del de Infinito: cuántas hay y
  // cuánto falta para la siguiente. Antes de romperlo, el mismo botón pasa de Compresión a Infinito (como siempre).
  const separada = $derived(infinitoRoto(s) && (comp.final || alInf))
  const lista = $derived(separada ? infinitoListo : puedeComprimir(s) || infinitoListo)
  const accion = () => (infinitoListo ? infinitoYa() : comprimirYa())
  const metaInf = $derived(def ? metaLog10(def, cargaActual(s)) : CFG1.infinito_log10)
  const fin = $derived(juego.cinematica)
  // La entrada a la Capa 4 pone los Infinitos y las Fundiciones en 0, pero las capas ya se conocen.
  const conCapas = $derived(s.infinitos > 0 || s.fuego.fundiciones > 0 || s.estrella.encendida)
  const conFundir = $derived(seVeFundir(s))
  const alternarAutoComp = () =>
    (juego.s = { ...juego.s, auto: { ...juego.s.auto, compresion_auto: !juego.s.auto.compresion_auto } })

  // C comprime, P guarda la imagen (Espacio y M viven en Pila y Tienda).
  function tecla(e: KeyboardEvent) {
    // Los paneles se abren desde cualquier capa (los íconos están en todas): basta con que no haya otro encima.
    const libre = !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !hayCartel() &&
      !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
    // SPEC 5: Ajustes desde el inicio (sonido, accesibilidad); el resto aparece con la tienda.
    const conTienda = libre && juego.vistos.tienda
    if (conTienda && e.code === 'KeyL') juego.panel = 'logros'
    if (conTienda && e.code === 'KeyE') juego.panel = 'estadisticas'
    if (libre && e.code === 'KeyA') juego.panel = 'ajustes'
    if (conTienda && e.code === 'KeyP') guardarImagen()
    if (conTienda && e.code === 'KeyH') juego.panel = 'ayuda'
    if (e.code !== 'KeyC' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || hayPanel()) return
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
    if (juego.vistos.compresion && (lista || puedeComprimir(juego.s))) accion()
  }

  // Al dejar el título, la clase .entrando escalona la aparición; después se saca (lo que aparezca más tarde usa .aparece).
  const ENTRADA_MS = 3000
  let entrando = $state(false)
  let enTitulo = juego.titulo
  $effect.pre(() => { // .pre: la clase llega en el mismo cuadro en que se va .en-titulo
    if (!enTitulo || juego.titulo) return
    enTitulo = false
    entrando = true
    setTimeout(() => (entrando = false), ENTRADA_MS)
  })

  let izqAlto = $state(0) // el camino al Infinito arranca debajo del bloque de números (celular)
  // Móvil: la tienda es una hoja inferior; se arrastra o se toca la manija.
  let alta = $state(false)
  let arrastre = $state<number | null>(null)
  let y0 = 0
  function bajar(e: PointerEvent) {
    y0 = e.clientY
    arrastre = 0
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const mover = (e: PointerEvent) => arrastre !== null && (arrastre = e.clientY - y0)
  function soltar() {
    if (arrastre === null) return
    if (Math.abs(arrastre) < 6) alta = !alta // un toque
    else if (arrastre < -40) alta = true
    else if (arrastre > 40) alta = false
    arrastre = null
  }
</script>

<svelte:window onkeydown={tecla} />

<!-- .lista: se puede comprimir; el botón y el anillo de la pila laten juntos (arrancan en el mismo cuadro). -->
<!-- inert con un panel encima: el foco y los clics quedan en el panel. -->
<div class="juego" style:--izq-alto="{izqAlto}px" class:con-capas={conCapas} class:en-titulo={juego.titulo} class:entrando class:quieto={quieto()} class:lista class:fin class:alejado={juego.panel !== null} class:tapada={juego.capa !== 'arena'} inert={hayPanel()}>
  <Pila />
  {#if v.compresion && !infinitoRoto(s)}
    <!-- Camino al Infinito: log10(Energía) / log10(Infinito), con una marca en cada umbral de Compresión. Se va al romperlo. -->
    {@const c = caminoInfinito(s)}
    <div class="camino aparece" role="meter" aria-valuemin={0} aria-valuemax={1} aria-valuenow={c.p} aria-label={txt.caminoInfinito(`${formato(s.energia)} / 1e308`)} style:--p={c.p}>
      {#each c.marcas as m}<i class:pasada={c.p >= m} style:--m={m}></i>{/each}
      <span aria-hidden="true">∞</span>
    </div>
  {:else if v.compresion}
    <!-- Hacia la Capa 3: en el lugar del camino, un carámbano que crece hacia abajo con log10(Cristales totales) / 308.
         En el último décimo la punta toma un resplandor de brasa (lo que hay debajo del hielo). -->
    {@const p = caminoCapa3(s)}
    {@const valor = txt.carambano.valor(formato(s.cristalesTotales))}
    <div class="carambano aparece tocable" role="meter" aria-valuemin={0} aria-valuemax={1} aria-valuenow={p} aria-label={valor}
      use:ayuda={() => ayudaSimple(txt.carambano.nombre, valor)} style:--p={p} style:--brasa={Math.max(0, (p - 0.9) / 0.1)}>
      <i></i>
    </div>
  {/if}

  <header class="izq" bind:clientHeight={izqAlto}>
    <span class="etiqueta">{txt.energia}</span>
    {#if congelada(s)}<span class="energia infinito">{txt.infinito}</span>{:else}{#key juego.primera}<span use:ayuda={ayudaEnergia} class="energia num" class:salta={juego.primera} aria-hidden="true"><Numero x={s.energia} /></span>{/key}<span class="sr">{hablado(formato(s.energia))}</span>{/if}
    {#if v.tienda}<span class="linea num aparece" use:ayuda={() => ayudaProduccion(juego.s)}><b class="ambar" aria-hidden="true">+{formato(produccion(s))}</b><span class="sr">{hablado(formato(produccion(s)))}</span> {txt.energiaPorSegundo}</span>{/if}
    {#if s.compresiones > 0 || s.fuego.brasasTotales > 0}
      <span class="linea num aparece" use:ayuda={() => ayudaDensidad(juego.s)}>{txt.densidad} <b>^{formatoMult(densidad(s))}</b></span>
    {/if}
    {#if s.infinitos > 0}<span class="linea num aparece">{txt.cristal.cristales} <b class="hielo"><Numero x={s.cristales} /></b></span>{/if}
    {#if (s.fuego.fundiciones > 0 || puedeFundir(s))}
      <!-- Capa 3 (beta): las Brasas y la Temperatura actual (con la máxima solo si es más alta). -->
      <span class="linea num aparece">{txt.fuego.brasas} <b class="brasa">{formato(s.fuego.brasas)}</b> · <b class="brasa">{s.fuego.tMax - s.fuego.tAct < 1 ? txt.fuego.kelvin(s.fuego.tAct) : txt.fuego.actualMax(txt.fuego.kelvin(s.fuego.tAct), txt.fuego.kelvin(s.fuego.tMax))}</b></span>
      <!-- Pulido fase 5: Calentar / Enfriar sin ir al Motor (con la Escarcha eterna). -->
      <!-- Limpieza: el calor que suben las avalanchas de esta pila, que mueve el Motor (lleva ahí). -->
      {#if s.fuego.fundiciones > 0}<button class="linea calor num aparece" data-guia="c3_calor_pila" title={txt.fuego.conexiones.que.calorPila} onclick={() => (juego.capa = 'motor')}>{calorArena(s)} <span aria-hidden="true">→</span></button>{/if}
      {#if puedeEnfriar(s)}<span class="modo aparece"><Temple chico /></span>{/if}
    {/if}
    {#if def}
      <!-- §8: el Defecto en curso, su meta, lo que cambia y abandonar. -->
      <div class="defecto aparece">
        <span class="linea"><b>{txt.cristal.defectos.enArena(nombreDef(def))}</b> <span class="num">{txt.cristal.defectos.meta(metaLog10(def, cargaActual(s)))}</span></span>
        <ul class="num">{#each cambios(s) as c}<li>{txt.cristal.defectos.mult[c.id]} <b>{c.dentro}</b></li>{/each}</ul>
        <button class="abandonar" onclick={abandonarDefectoYa}>{txt.cristal.defectos.abandonar}</button>
      </div>
    {/if}
  </header>


  {#if juego.aviso}
    {#key juego.aviso.id}<p class="aviso" role="status">{juego.aviso.texto}</p>{/key}
  {/if}

  {#if juego.notaReliquia}
    <!-- SPEC_CAPA1 §5: la primera reliquia que elige el Infinito automático, con la regla por defecto. -->
    {@const rr = txt.cristal.relicario}
    <div class="nota-reliquia placa" role="status">
      <p>{rr.notaAuto(rr.tipos[juego.notaReliquia.tipo][0], rr.regla.modos[s.relicario.regla.modo])}</p>
      <div class="botones">
        <button class="gema" onclick={() => { juego.notaReliquia = null; juego.irReliquia = true; juego.capa = 'automatizacion' }}>{rr.configurar}</button>
        <button class="cerrar-nota" onclick={() => (juego.notaReliquia = null)}>{rr.entendido}</button>
      </div>
    </div>
  {/if}

  {#if juego.sinGuardar}<p class="sin-guardar" role="alert">{txt.sinGuardar}</p>{/if}

  {#if invitaTocar()}<p class="pista" out:fade={{ duration: 300 }}>{txt.pista}</p>{/if}

  {#if v.derrumbes}
    <footer class="sismo aparece">
      <div class="tocable" use:ayuda={() => ayudaSimple(txt.sismografo, txt.guia.que.sismografo)}><Sismografo /></div>
      <p class="chico num">
        {#if v.anillos}<span class="aparece tocable" data-guia="anillos" use:ayuda={() => ayudaAnillos(juego.s)}>{txt.anillos(anillos(s.granos))} <b>{txt.mult(formatoMult(multAnillos(s)))}</b></span>{/if}
        {#if juego.anilloNuevo}{#key juego.anilloNuevo.id}<b class="anillo-nuevo" role="status" onanimationend={() => (juego.anilloNuevo = null)}>{juego.anilloNuevo.texto}</b>{/key}{/if}
        {#if juego.escalaK > 0}{#key juego.escalaK}<span class="aparece tocable" use:ayuda={() => ayudaSimple(txt.escala(juego.escalaK), txt.guia.que.escala)}>{txt.escala(juego.escalaK)}</span>{/key}{/if}
      </p>
    </footer>
  {/if}

  <!-- Con la hoja de la tienda subida (celular) el zoom se va: quedaba encima de la hoja y se tocaba sin querer. -->
  {#if v.tienda && !fin && !alta}
    <!-- Zoom de la pila: de la pila entera (izquierda, encuadre automático) al tamaño del primer grano. -->
    <input
      class="zoom aparece" type="range" min="0" max="1" step="0.01" value={zoomT()} disabled={juego.zoomMin >= PX_MAX}
      aria-label={txt.zoom.nombre} title={txt.zoom.pista}
      oninput={(e) => ponerZoomT(+e.currentTarget.value)} ondblclick={() => (juego.zoom = 0)}
    />
  {/if}

  {#if v.tienda}
    <section
      class="der aparece"
      class:alta
      class:con-fundir={conFundir}
      class:arrastrando={arrastre !== null}
      style:--arrastre="{arrastre ?? 0}px"
      aria-label={txt.tienda}
    >
      <button
        class="manija"
        aria-label={alta ? txt.cerrarTienda : txt.abrirTienda}
        aria-expanded={alta}
        onpointerdown={bajar}
        onpointermove={mover}
        onpointerup={soltar}
        onpointercancel={soltar}
      ></button>
      <div class="contenido">
        <Tienda />
        {#if v.compresion}
          <!-- La casilla va junto a la meta que usa: la del umbral de Compresión (separada, debajo de su panel; si no, del botón grande),
               nunca debajo de la meta del Defecto, que no comprime. -->
          {#snippet casillaAuto()}
            {#if autoDisponible(s, 'compresion_auto') && !comp.final}
              <label class="autocomp aparece" data-guia="auto_compresion_auto" use:ayuda={() => ayudaSimple(txt.compresionAuto, txt.guia.que.auto)}>
                <input type="checkbox" checked={s.auto.compresion_auto} onchange={alternarAutoComp} /> {txt.compresionAuto}
              </label>
            {/if}
          {/snippet}
          {#if separada}
            <button class="comprimir aparte aparece" class:encendida={puedeComprimir(s)} disabled={!puedeComprimir(s)} onclick={comprimirYa} aria-keyshortcuts="C">
              <span class="nombre">{txt.comprimir}</span>
              <span class="meta num">
                {txt.compresionesHechas(s.compresiones, lechoInfinito(s) ? 0 : CFG1.compresion.umbrales_log10.length)}
                {#if !comp.final}{' · '}{txt.compresion(s.compresiones + 1)} · {txt.meta(comp.meta)} · <b>{txt.progreso(comp.p)}</b>{:else}{' · '}{txt.compresionesTodas}{/if}
              </span>
            </button>
            {@render casillaAuto()}
          {/if}
          <!-- Después de la última Compresión la meta es el Infinito: el primero llega solo; los siguientes, con este botón. -->
          <button class="comprimir aparece" data-guia="compresion" use:ayuda={() => ayudaComprimir(juego.s)} disabled={!lista} onclick={accion} aria-keyshortcuts="C">
            <span class="nombre">{comp.final || alInf || separada ? (def ? nombreDef(def) : txt.haciaInfinito) : txt.comprimir}</span>
            <span class="meta num">
              {#if separada}{txt.meta(metaInf)} · <b>{txt.progreso(Math.min(1, Math.max(0, juego.s.energia.log10()) / metaInf))}</b>
              {:else}{#if !comp.final}{txt.compresion(s.compresiones + 1)}{' · '}{/if}{txt.meta(comp.meta)} · <b>{txt.progreso(comp.p)}</b>{/if}
              {#if s.infinitos > 0 && alInf && infinitoRoto(s) && !def}
                <!-- C6 (§4): con el Infinito roto, cuánto daría y a qué ritmo; brilla cuando el ritmo deja de subir. -->
                {@const c = cristalesAlInfinito(s)}
                <b class="hielo cristales-inf" class:optimo={enElOptimo(s)} data-guia="c2_romper">{txt.cristal.alInfinito(formato(c), formatoMult(c.mul(60 / Math.max(1, s.tiempoInfinito))))}</b>
              {:else if s.infinitos > 0 && (comp.final || alInf)} · <b class="hielo">{txt.cristal.ganados(formato(cristalesAlInfinito(s)))}</b>{/if}
            </span>
          </button>
          {#if !separada}{@render casillaAuto()}{/if}
        {/if}
      </div>
      <!-- Beta: Fundir, debajo del Infinito y fuera de lo que scrollea (sin pantalla propia); bloqueado con su requisito hasta poder usarse. -->
      {#if conFundir}<Fundicion arena />{/if}
    </section>
  {/if}
</div>

<Capas />
<Palabra />
<Cinematica />
{#if juego.cinematica === 'supernova'}<Supernova cine />{/if}

<!-- Capa 3, fase 10: el corte a negro de la Ignición, después del plasma (Pila.svelte); IGNICION_MS lleva a la pantalla del resumen. -->
{#if juego.cinematica === 'ignicion'}
  <div class="negro" class:quieto={quieto()} role="status"><p>{txt.capas.capa4}</p>{#if !esBeta(juego)}<p class="chico">{txt.capas.proximamente}</p>{/if}</div>
{/if}
<AvisoVersion />
<Instalar />
<PopComunidad />
<PaseItch />
<TraerPartida />

<!-- Los íconos (foto, logros, estadísticas, ajustes, ayuda) están en todas las capas: fuera de .juego, que queda inert fuera de la
     Arena. Llevan .juego por las variables de margen y las mismas entradas y salidas. -->
<div class="juego iconos" class:en-titulo={juego.titulo} class:entrando class:fin class:alejado={juego.panel !== null} inert={hayCartel()}>
  <div class="ajustes">
    {#if v.tienda}
    <button class="icono" aria-label={txt.menu.guardarImagen} title={txt.menu.guardarImagen} aria-keyshortcuts="P" onclick={guardarImagen}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M1.5 6a1.5 1.5 0 0 1 1.5-1.5h2.2L6.7 2.5h4.6l1.5 2H15A1.5 1.5 0 0 1 16.5 6v8a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 14z" /><circle cx="9" cy="9.75" r="3" />
      </svg>
    </button>
    <button class="icono" aria-label={txt.menu.logros} aria-haspopup="dialog" aria-keyshortcuts="L" onclick={() => (juego.panel = 'logros')}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M5 2.5h8v4a4 4 0 0 1-8 0zM9 10.5v3M6 15.5h6M5 4H2.5a2.5 2.5 0 0 0 2.6 3M13 4h2.5a2.5 2.5 0 0 1-2.6 3" />
      </svg>
    </button>
    <button class="icono" aria-label={txt.menu.estadisticas} aria-haspopup="dialog" aria-keyshortcuts="E" onclick={() => (juego.panel = 'estadisticas')}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 15.5V9M7 15.5V3M11 15.5V7M15 15.5v-4M1.5 15.5h15" /></svg>
    </button>
    {/if}
    <button class="icono" aria-label={txt.menu.abrir} aria-haspopup="dialog" aria-keyshortcuts="A" onclick={() => (juego.panel = 'ajustes')}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M2 5h8M14 5h2M2 13h2M8 13h8" /><circle cx="12" cy="5" r="2" /><circle cx="6" cy="13" r="2" />
      </svg>
    </button>
    {#if v.tienda}
    <button class="icono" aria-label={txt.menu.ayuda} aria-haspopup="dialog" aria-keyshortcuts="H" onclick={() => (juego.panel = 'ayuda')}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="7.5" /><path d="M6.9 6.9a2.2 2.2 0 1 1 3 2.05c-.55.22-.9.7-.9 1.3v.5" /><circle class="lleno" cx="9" cy="13" r="0.4" />
      </svg>
    </button>
    {/if}
  </div>
</div>

<!-- La foto: un destello suave al tocar y el aviso al terminar. -->
{#key foto.destello}{#if foto.destello}<div class="destello" class:quieto={quieto()} aria-hidden="true"></div>{/if}{/key}
{#key foto.guardada}{#if foto.guardada}<p class="guardada" role="status">{txt.foto.guardada}</p>{/if}{/key}

{#if juego.titulo}<Titulo />{/if}

<Paneles />
<Logros />
<Estadisticas />
<Opciones />
<ComoFunciona />
<Ayuda />

{#if import.meta.env.DEV}<Debug />{/if}

<style>
  /* Escritorio: el canvas ocupa la ventana y la pila queda en el centro exacto. La interfaz flota encima, sin cajas,
     en dos columnas del mismo ancho (simetría alrededor de la pila). */
  .juego { --col: clamp(16rem, 21vw, 21rem); --margen: 2rem; }
  /* Ventanas poco anchas (4:3, 16:10, 16:9): la pila no se corre, se achica para no quedar debajo de las columnas. */
  .juego { --pila-radio-max: max(4rem, calc(50vw - var(--col) - 2 * var(--margen))); } /* con 0 la pila no tendría límite */
  /* Apaisada y chica (reproductor de itch.io, 640×360): columnas y márgenes más chicos para que la pila entre en el medio. */
  @media (orientation: landscape) and (max-width: 900px) { .juego { --col: 12.5rem; --margen: 1rem; font-size: 0.875rem; } }

  /* I5: en el título solo está la pila; al entrar, la interfaz aparece en orden mientras la cámara se acerca (Pila.svelte). */
  .en-titulo :is(.izq, .ajustes, .sismo, .der, .pista, .aviso, .zoom, .camino, .carambano) { visibility: hidden; }
  .entrando .izq { animation: aparecer 0.8s 0.9s ease-out backwards; }
  .entrando .sismo { animation: aparecer 0.8s 1.3s ease-out backwards; }
  .entrando .pista { animation: aparecer 0.8s 1.5s ease-out backwards, latir 2.4s 2.3s ease-in-out infinite; }
  .entrando .der { animation: fundido 0.8s 1.7s ease-out backwards; }
  .entrando :is(.ajustes, .zoom) { animation: fundido 0.8s 2.1s ease-out backwards; }

  .izq, .sismo, .der, .aviso, .pista, .sin-guardar { text-shadow: 0 0 0.75rem var(--fondo), 0 0 0.25rem var(--fondo); }
  b { font-weight: 600; color: var(--tinta); }
  .ambar { color: var(--acento, var(--ambar)); }
  /* La primera avalancha: el número salta y se enciende. */
  .salta { transform-origin: left center; animation: salta 0.7s cubic-bezier(0.3, 1.6, 0.5, 1); }
  .quieto .salta { animation-name: encender; }
  @keyframes salta { 30% { transform: scale(1.3); color: var(--acento, var(--ambar)); text-shadow: 0 0 1.5rem var(--acento, var(--ambar)); } }
  @keyframes encender { 30% { color: var(--acento, var(--ambar)); } }

  /* Con la barra de capas (Capas.svelte) la columna izquierda le deja lugar; la pila no se mueve. */
  .juego.con-capas { --barra: 5.25rem; }
  .izq {
    position: fixed; top: var(--margen); left: calc(var(--margen) + var(--barra, 0px)); width: var(--col);
    display: grid; justify-items: start; pointer-events: none;
  }
  .etiqueta { font-size: 0.875rem; color: var(--tenue); }
  /* Camino al Infinito: una línea de 2 px en el margen izquierdo, como el anillo de Compresión (blanco tenue); se llena de
     abajo hacia arriba y las marcas de los umbrales ya pasados se encienden. */
  .camino {
    position: fixed; left: calc(var(--barra, 0px) + 0.75rem); top: max(22vh, calc(var(--margen) + var(--izq-alto) + 2.5rem)); bottom: 22vh; width: 2px; pointer-events: none;
    background: linear-gradient(to top, rgb(232 233 243 / 0.6) calc(var(--p) * 100%), rgb(232 233 243 / 0.08) 0);
    transition: background 0.3s linear;
  }
  .camino::after { /* la punta: un grano que brilla donde va la Energía */
    content: ''; position: absolute; left: 50%; bottom: calc(var(--p) * 100%); width: 5px; height: 5px; translate: -50% 50%;
    border-radius: 50%; background: var(--tinta); box-shadow: 0 0 6px rgb(232 233 243 / 0.8);
  }
  .camino i { position: absolute; left: -3px; bottom: calc(var(--m) * 100%); width: 8px; height: 1px; background: rgb(232 233 243 / 0.2); }
  .camino i.pasada { background: rgb(232 233 243 / 0.65); }
  .camino span { position: absolute; left: 50%; top: -1.4rem; translate: -50%; font-size: 0.8125rem; line-height: 1; color: var(--apagado); }
  /* El carámbano: hielo translúcido de la Capa 2 con brillo frío en el borde; la caja es más ancha que el hielo para tocarlo. */
  .carambano {
    position: fixed; left: calc(var(--barra, 0px) + 0.75rem - 11px); width: 24px; outline-offset: 2px;
    top: max(22vh, calc(var(--margen) + var(--izq-alto) + 1rem)); bottom: 22vh;
    background: linear-gradient(color-mix(in srgb, var(--fr-9, #bfe9f7) 7%, transparent), color-mix(in srgb, var(--fr-9, #bfe9f7) 7%, transparent)) center / 1px 100% no-repeat; /* la vía, apenas */
    filter: drop-shadow(0 0 2px color-mix(in srgb, var(--fr-9, #bfe9f7) 55%, transparent));
  }
  .carambano i {
    position: absolute; left: 50%; top: 0; width: 9px; height: max(6px, calc(var(--p) * 100%)); translate: -50%;
    clip-path: polygon(0 0, 100% 0, 78% 22%, 64% 58%, 50% 100%, 38% 62%, 20% 26%);
    background: linear-gradient(90deg, color-mix(in srgb, var(--fr-10, #eaf6ff) 75%, transparent), color-mix(in srgb, var(--fr-9, #9fe3f5) 28%, transparent) 45%, color-mix(in srgb, var(--fr-8, #7fcfe8) 18%, transparent) 60%, color-mix(in srgb, var(--fr-10, #eaf6ff) 60%, transparent));
    transition: height 0.6s ease-out;
  }
  .carambano::after { /* la brasa en la punta: solo en el último décimo, muy suave */
    content: ''; position: absolute; left: 50%; top: max(6px, calc(var(--p) * 100%)); width: 14px; height: 14px; translate: -50% -60%; border-radius: 50%;
    background: radial-gradient(circle, color-mix(in srgb, var(--br-8, #ffc27a) 90%, transparent), color-mix(in srgb, var(--br-6, #ff5a1f) 35%, transparent) 45%, transparent 70%);
    opacity: calc(var(--brasa) * 0.8); animation: brasa 3.2s ease-in-out infinite alternate; pointer-events: none;
  }
  .quieto .carambano::after { animation: none; }
  @keyframes brasa { to { opacity: calc(var(--brasa) * 0.45); } }
  .fin .carambano { animation: irse 0.8s 1.2s ease-in forwards; }
  .fin .camino { animation: irse 0.8s 1.2s ease-in forwards; }
  .energia { font-size: clamp(2.5rem, 4vw, 3.75rem); font-weight: 600; line-height: 1; letter-spacing: -0.03em; margin: 0.125rem 0 0.5rem; }
  .linea { font-size: 1rem; color: var(--tenue); line-height: 1.6; }
  .modo { margin-top: 0.2rem; pointer-events: auto; }
  .calor { align-self: start; padding: 0; border: 0; background: none; font: inherit; color: var(--br-8, #ffb38a); text-align: left; cursor: var(--mano, pointer); pointer-events: auto; }
  .calor:hover, .calor:focus-visible { color: var(--ce-9, #ffd2b0); }
  .calor span { opacity: 0.6; }
  /* En el celular la columna de arriba ya va encima de la pila: el calor se ve en el Motor (a un toque, en la barra). */
  @media (max-width: 760px) { .calor { display: none; } }
  /* §8: el Defecto en curso, con la sobriedad de la Arena: texto coral, multiplicadores en línea y abandonar como enlace. */
  .defecto { display: grid; justify-items: start; gap: 0.15rem; margin-top: 0.4rem; padding-left: 0.6rem; border-left: 1px solid var(--coral); pointer-events: auto; }
  .defecto .linea b { color: var(--coral); font-weight: 600; }
  .defecto ul { display: flex; flex-wrap: wrap; gap: 0 0.8rem; margin: 0; padding: 0; list-style: none; font-size: 0.8125rem; color: var(--tenue); }
  .defecto ul b { color: var(--tinta); font-weight: 600; }
  .abandonar { min-height: 2.75rem; padding: 0; border: 0; background: none; color: var(--apagado); font: inherit; font-size: 0.875rem; text-decoration: underline; text-underline-offset: 0.2em; cursor: var(--mano, pointer); }
  .abandonar:hover, .abandonar:focus-visible { color: var(--coral); }

  .aviso {
    position: fixed; top: var(--margen); left: 50%; translate: -50% 0; width: max-content;
    max-width: min(28rem, calc(100% - 2 * var(--col) - 4 * var(--margen)));
    margin: 0; font-size: 0.9375rem; text-align: center; text-wrap: balance; pointer-events: none; animation: aviso 6s ease-out forwards;
  }
  .nota-reliquia {
    position: fixed; left: 50%; bottom: var(--margen); translate: -50% 0; z-index: 3; box-sizing: border-box;
    width: min(26rem, calc(100% - 2 * var(--col) - 4 * var(--margen))); padding: 0.9rem 1.1rem; animation: fundido 0.5s ease-out;
  }
  .nota-reliquia p { margin: 0 0 0.6rem; font-size: 0.9375rem; line-height: 1.4; text-wrap: pretty; }
  .nota-reliquia .botones { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1rem; }
  .nota-reliquia .gema { min-height: 2.75rem; padding: 0 1.5rem; font: inherit; font-weight: 600; }
  .cerrar-nota { min-height: 2.75rem; padding: 0 0.5rem; border: 0; background: none; color: var(--tenue); font: inherit; cursor: var(--mano, pointer); }
  .cerrar-nota:hover, .cerrar-nota:focus-visible { color: var(--tinta); }
  .sin-guardar {
    position: fixed; left: 50%; bottom: var(--margen); translate: -50% 0; z-index: 3; width: max-content;
    max-width: min(28rem, calc(100% - 2 * var(--col) - 4 * var(--margen))); margin: 0; font-size: 0.9375rem; color: var(--coral); text-align: center;
  }
  .pista {
    position: fixed; left: 0; right: 0; top: calc(50% + 4.5rem); margin: 0; text-align: center;
    font-size: 1.1rem; color: var(--tenue); pointer-events: none; animation: latir 2.4s ease-in-out infinite;
  }

  .sismo { position: fixed; left: calc(var(--margen) + var(--barra, 0px)); bottom: var(--margen); width: var(--col); pointer-events: none; }
  /* Abajo a la derecha de la pila, pegada a la columna de la tienda. */
  .zoom {
    position: fixed; right: calc(var(--col) + 2 * var(--margen)); bottom: calc(var(--margen) - 0.875rem); z-index: 2;
    width: 7rem; height: 2.75rem; margin: 0; accent-color: var(--tinta); cursor: var(--mano, pointer); opacity: 0.45; transition: opacity 0.15s;
  }
  .zoom:hover, .zoom:focus-visible { opacity: 1; }
  .zoom:disabled { opacity: 0.2; cursor: var(--flecha, default); }
  /* El anillo recién ganado, junto al contador: aparece, se queda un momento y se va (1,6 s). */
  .anillo-nuevo { color: var(--tinta); white-space: nowrap; animation: anilloNuevo 1.6s ease-out forwards; }
  @keyframes anilloNuevo { 0% { opacity: 0; } 12%, 70% { opacity: 1; } 100% { opacity: 0; } }
  .chico { display: flex; flex-wrap: wrap; gap: 0 1rem; margin: 0.5rem 0 0; font-size: 0.8125rem; color: var(--tenue); }

  /* La tienda arranca debajo de la fila de íconos (.ajustes): con cuatro no entran al lado de los modos. */
  .der {
    position: fixed; top: calc(var(--margen) + 2.75rem); right: var(--margen); bottom: var(--margen); width: var(--col);
    display: flex; flex-direction: column;
  }
  .contenido { overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none; }
  .manija { display: none; }

  .comprimir {
    display: grid; gap: 0.125rem; width: 100%; margin-top: 1.5rem; padding: 0.75rem 0; border: 0; border-top: 1px solid var(--borde);
    background: none; color: var(--tinta); font: inherit; text-align: left; cursor: var(--mano, pointer);
  }
  .comprimir .nombre { font-size: 1.25rem; font-weight: 600; }
  .comprimir .meta { font-size: 0.875rem; color: var(--tenue); }
  .comprimir:disabled { cursor: var(--flecha, default); }
  .comprimir.aparte { margin-top: 1rem; padding: 0.5rem 0; }
  .comprimir.aparte .nombre { font-size: 1rem; }
  .comprimir.aparte + .comprimir, .comprimir.aparte + .autocomp + .comprimir { margin-top: 0; }
  .comprimir.aparte.encendida .nombre { color: var(--tinta); }
  .comprimir .nombre { color: var(--apagado); transition: color 0.6s; }
  /* Se puede comprimir: el texto se enciende y late, a la vez que el anillo (Pila.svelte). */
  .lista .comprimir .nombre { color: var(--tinta); animation: latido 2.4s ease-in-out infinite; }
  .quieto .comprimir .nombre { animation: none; text-shadow: 0 0 0.75rem rgb(232 233 243 / 0.6); }
  /* Solo opacidad (se compone sin repintar): el brillo queda fijo y el texto late. */
  .lista .comprimir .nombre { text-shadow: 0 0 0.75rem rgb(232 233 243 / 0.6), 0 0 0.25rem var(--fondo); }
  @keyframes latido { 50% { opacity: 0.7; } }

  .autocomp { display: flex; align-items: center; gap: 0.5rem; min-height: 2.75rem; font-size: 0.8125rem; color: var(--tenue); cursor: var(--mano, pointer); }
  .autocomp input { width: 1.25rem; height: 1.25rem; margin: 0; accent-color: var(--tinta); }

  /* SPEC_CAPA1 §11, cinemática del primer Infinito (Pila.svelte): el número ya es ∞ y el resto de la Arena se apaga. */
  .infinito { animation: fundido 1.2s ease-out; text-shadow: 0 0 1.5rem rgb(255 255 255 / 0.7); }
  .juego.fin .der, .fin .sismo, .fin .aviso, .fin .ajustes { pointer-events: none; animation: irse 0.8s 1.2s ease-in forwards; }
  .fin .izq { animation: irse 0.8s 2.2s ease-in forwards; }
  @keyframes irse { to { opacity: 0; visibility: hidden; } }
  .hielo { color: var(--hielo); }
  .brasa { color: var(--br-7, #ff8a3d); }
  @media (orientation: portrait) and (max-width: 1100px) { :global(:root.cielo) .izq .brasa { color: var(--texto, #fff); } } /* el renglón pasa sobre la pila, que ya es de ese color */
  /* C6: el indicador de Cristales con el Infinito roto; en el óptimo (§4) brilla. */
  .cristales-inf { display: block; transition: text-shadow 0.4s; }
  .cristales-inf.optimo { animation: brillo-optimo 1.6s ease-in-out infinite; }
  .quieto .cristales-inf.optimo { animation: none; text-shadow: 0 0 0.6rem var(--hielo); }
  .cristales-inf.optimo { text-shadow: 0 0 0.6rem var(--hielo); }
  @keyframes brillo-optimo { 50% { opacity: 0.7; } }

  .destello { position: fixed; inset: 0; z-index: 20; background: #fff; pointer-events: none; opacity: 0; animation: destello 0.6s ease-out; }
  .destello.quieto { animation-duration: 0.9s; animation-name: destelloSuave; }
  @keyframes destello { 8% { opacity: 0.45; } }
  @keyframes destelloSuave { 30% { opacity: 0.12; } }
  .guardada {
    position: fixed; left: 50%; bottom: 2rem; translate: -50% 0; z-index: 20; margin: 0;
    text-shadow: 0 0 0.75rem var(--fondo), 0 0 0.25rem var(--fondo); font-size: 0.9375rem; pointer-events: none;
    animation: aviso 2.8s ease-out forwards;
  }

  /* Logros: la pila se aleja y se apaga mientras entra la pantalla (Logros.svelte). */
  .juego { transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s, filter 0.6s; }
  .juego.alejado { transform: scale(0.82); opacity: 0; filter: blur(6px); }
  /* Tapada por Cristalización o Automatización (opacas): los bucles de la Arena se pausan, no se ven. */
  .juego.tapada, .juego.tapada :global(*), .juego.tapada :global(*::before), .juego.tapada :global(*::after) { animation-play-state: paused !important; }
  .juego.quieto.alejado { transform: none; filter: none; }
  /* z-index 6: por encima de Cristalización y Automatización (4) y de la barra de capas (5): los íconos están en toda capa. */
  .ajustes { position: fixed; top: var(--margen); right: calc(var(--margen) - 0.8125rem); z-index: 6; display: flex; } /* el trazo del ícono, al ras de la lista */
  .icono {
    display: grid; place-items: center; width: 2.75rem; height: 2.75rem; padding: 0; border: 0; background: none;
    color: var(--apagado); cursor: var(--mano, pointer); transition: color 0.15s;
  }
  .icono:hover { color: var(--tinta); }
  .icono svg { fill: var(--fondo); stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; }
  .icono .lleno { fill: currentColor; }
  /* Lo que tiene tooltip dentro de las zonas que dejan pasar los clics a la pila. */
  .izq .num, .tocable { pointer-events: auto; }

  .aparece { animation: aparecer 0.6s ease-out; }
  .der.aparece { animation-name: fundido; } /* sin transform: en móvil la hoja usa el suyo */
  @keyframes fundido { from { opacity: 0; } }
  :global(.quieto) .pista { animation: none; }
  @keyframes aparecer { from { opacity: 0; transform: translateY(4px); } }
  @keyframes aviso { 0% { opacity: 0; } 8%, 80% { opacity: 1; } 100% { opacity: 0; } }
  @keyframes latir { 50% { opacity: 0.45; } }

  /* Solo en vertical: una ventana apaisada y chica (el reproductor de itch.io, 640×360, o un celular acostado) usa el diseño de escritorio. */
  /* Móvil (vertical): pila arriba centrada, Energía arriba, tienda como hoja inferior deslizable. */
  /* También tablet en vertical: con las columnas a los costados la pila quedaría debajo de la tienda. */
  @media (orientation: portrait) and (max-width: 1100px) {
    .juego.juego { --barra: 0px; }
    .juego { --margen: 1rem; --col: auto; --pila-radio-max: 100vw; --pila-arriba: 7rem; --pila-abajo: calc(45dvh + 3.5rem); --fondo-abajo: 45dvh; --hoja: 88dvh; }
    .izq { right: var(--margen); }
    /* Debajo del bloque de números (Energía, por segundo, Densidad, Cristales, Defecto), con lugar para el ∞ y margen. */
    .camino { top: max(calc(var(--pila-arriba) + 1.5rem), calc(var(--margen) + var(--izq-alto) + 2.5rem)); bottom: calc(var(--pila-abajo) + 1.5rem); }
    .carambano { top: max(calc(var(--pila-arriba) + 1.5rem), calc(var(--margen) + var(--izq-alto) + 1rem)); bottom: calc(var(--pila-abajo) + 1.5rem); }
    .energia { font-size: 2.25rem; margin-bottom: 0.25rem; }
    .linea { font-size: 0.875rem; line-height: 1.4; }
    .aviso { top: auto; bottom: calc(45dvh + 4rem); max-width: calc(100% - 2rem); font-size: 0.8125rem; }
    .pista { top: calc(50% - 2rem); }
    .nota-reliquia { width: calc(100% - 2rem); bottom: calc(45dvh + 0.5rem); }
    .sin-guardar { bottom: auto; top: calc(var(--margen) + 5.5rem); max-width: calc(100% - 2rem); font-size: 0.8125rem; }
    .sismo {
      right: var(--margen); bottom: calc(45dvh + 0.5rem);
      display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 1rem;
    }
    /* Arriba a la derecha, debajo de los íconos y antes de la región de la pila: lejos de la manija de la hoja y del marco. */
    .zoom { top: calc(var(--margen) + 2.5rem); bottom: auto; right: var(--margen); width: 6.5rem; z-index: 3; }
    .sismo :global(canvas) { height: 2rem; }
    .chico { flex-direction: column; align-items: end; margin: 0; font-size: 0.75rem; }
    .der {
      top: auto; left: 0; right: 0; bottom: 0; width: auto; height: var(--hoja); padding: 0 1rem 1rem;
      border-top: 1px solid var(--borde); background: rgb(7 8 15 / 0.94); text-shadow: none;
      transform: translateY(calc(var(--hoja) - 45dvh + var(--arrastre)));
      transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    /* Con la barra de capas abajo, la hoja se apoya sobre ella: el borde de arriba queda donde estaba (la pila no se mueve). */
    .con-capas .der { bottom: var(--nav); height: calc(var(--hoja) - var(--nav)); }
    .con-capas .der:not(.alta) .contenido { max-height: calc(45dvh - 3.75rem - var(--nav)); }
    .der.alta { transform: translateY(max(0px, var(--arrastre))); }
    .der.arrastrando { transition: none; }
    .manija { display: block; flex: none; width: 100%; height: 2.75rem; border: 0; background: none; cursor: grab; touch-action: none; }
    .manija::before { content: ''; display: block; width: 2.5rem; height: 3px; margin: 0 auto; border-radius: 2px; background: var(--apagado); }
    .contenido { flex: 1; }
    .der:not(.alta) .contenido { flex: none; max-height: calc(45dvh - 3.75rem); }
    /* Beta: Fundir va debajo de lo que scrollea; con la hoja baja también se ve, así que la lista le deja su lugar. */
    .der.con-fundir:not(.alta) .contenido { max-height: calc(45dvh - 3.75rem - 3.5rem); }
    .con-capas .der.con-fundir:not(.alta) .contenido { max-height: calc(45dvh - 3.75rem - 3.5rem - var(--nav)); }
  }
  @media (prefers-reduced-motion: reduce) { .der { transition: none; } }
  /* El corte es seco (6,6 s); con Reducir destellos, un fundido de 1 s. Las letras aparecen después, sobre el negro. */
  .negro { position: fixed; inset: 0; z-index: 65; display: grid; place-content: center; gap: 0.75rem; text-align: center; background: #000; opacity: 0; pointer-events: none; animation: cortar 0.01s 6.6s forwards; }
  .negro p { margin: 0; font-size: clamp(2.5rem, 7vw, 4.5rem); font-weight: 300; letter-spacing: -0.02em; color: #f4f1ff; opacity: 0; animation: cortar 1.2s 7.3s ease-out forwards; }
  .negro .chico { font-size: 1.125rem; letter-spacing: 0.08em; color: var(--tenue); animation-delay: 7.9s; }
  .negro.quieto { animation: cortar 1s 6s ease-in forwards; }
  @keyframes cortar { to { opacity: 1; } }
</style>
