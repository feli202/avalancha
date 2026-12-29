<script lang="ts">
  // Pantalla de Ajustes (Pantalla.svelte): Juego (por secciones), Aspecto (paletas, efectos y marcos con su vista previa), Partida y Créditos.
  import { flushSync } from 'svelte'
  import { COPIA_ANTES_BETA, esBeta, exportar, importar, leerCopias, type Partida } from '../guardado/guardado'
  import { leerAntesDeBeta } from '../guardado/beta'
  import { marco } from '../capas/capa1/render/marcos'
  import { ALTO, ANCHO, RADIO_ENTERA, imagen, miniPila } from '../render/miniPilas'
  import { COLORES_DALTONISMO, EFECTOS, FONDOS, MARCOS, PALETAS, REDES, css } from '../render/paletas'
  import { txt } from '../strings'
  import { AVISOS, ajustes, avisoActivo, quieto } from './ajustes.svelte'
  import { borrarPartida, guardarYa, juego, volverDeLaBeta, partidaActual, reemplazarPartida, tocarLogo } from './juego.svelte'
  import { CURSORES, SECRETOS, capaDe, conIgnicion, desbloqueados, elegido, logroDe, nombreLogro, type Cosmetico } from './logros'
  import PestanasCapa, { descPartida, pestanaVisible, pestanasDeCapas } from './PestanasCapa.svelte'
  import Pantalla from './Pantalla.svelte'
  import { VERSION } from '../version.svelte'
  import { guardarImagen } from './foto.svelte'
  import { almacenLocal } from '../guardado/almacen'
  import { leerRespaldoPase, reemplazarConRespaldo, restaurarRespaldo } from '../guardado/pase'
  import { enApp, esMovil, instalar } from '../instalar.svelte'
  import { errores } from './errores'
  import { DISCORD } from '../comunidad'
  import Comunidad from './Comunidad.svelte'
  import { sinRastreo } from './estadisticasAnonimas'
  import { NOTACIONES, formato } from './formato'
  import Decimal from 'break_infinity.js'
  const EJEMPLO = new Decimal('1.23e308')

  const PESTANAS = ['juego', 'aspecto', 'partida', 'creditos'] as const
  const S = txt.opciones.secciones
  let activa = $state(0)
  /** Recarga para que todo (también lo armado al cargar) salga en el idioma nuevo; la partida se guarda en el pagehide. */
  function cambiarIdioma(i: string) {
    if (i === ajustes.idioma) return
    ajustes.idioma = i
    flushSync() // que el efecto de ajustes.svelte.ts guarde el idioma antes de recargar
    location.reload()
  }
  const enfocar = (el: HTMLElement) => el.focus()

  // ---------- Aspecto ----------
  const TODOS: Record<Cosmetico, string[]> = { paleta: Object.keys(PALETAS), efecto: EFECTOS, marco: MARCOS, fondo: FONDOS, cursor: CURSORES, red: REDES }
  const TIPOS = Object.keys(TODOS) as Cosmetico[]
  /** Dibujos de los cursores para su tarjeta (normal y sobre algo clickeable). */
  const DIBUJOS = import.meta.glob<string>('../assets/cursor/*@2x.png', { eager: true, import: 'default' })
  const dibujo = (n: string) => DIBUJOS[`../assets/cursor/${n}@2x.png`]
  const tiene = $derived(conIgnicion(juego.logros, juego.vistos))
  const libres = $derived(Object.fromEntries(TIPOS.map((t) => [t, desbloqueados(t, TODOS[t], tiene)])) as Record<Cosmetico, string[]>)
  const actual = $derived(Object.fromEntries(TIPOS.map((t) => [t, elegido(t, TODOS[t], ajustes[t], tiene)])) as Record<Cosmetico, string>)
  /** El logro que da un cosmético, como se lee en la tarjeta bloqueada: un secreto sin conseguir no dice su nombre. */
  const nombreBloqueo = (k: string) => (SECRETOS.includes(k) && !juego.logros[k] ? txt.logros.secretoOculto : nombreLogro(k))
  const elegir = (tipo: Cosmetico, id: string) => libres[tipo].includes(id) && (ajustes[tipo] = id)
  // Una pestaña por capa: cada aspecto, en la de donde se consigue (capaDe). La de fuego, solo en la beta.
  const capas = $derived(pestanasDeCapas(juego.s, true).filter((c) => c.id !== 'vacio')) // sus logros no dan aspectos
  const capa = $derived(pestanaVisible(capas, ajustes.pestanaAspecto))
  const enCapa = $derived(Object.fromEntries(TIPOS.map((t) => [t, TODOS[t].filter((id) => capaDe(t, id) === capa)])) as Record<Cosmetico, string[]>)
  const coloresActuales = $derived(ajustes.daltonismo ? COLORES_DALTONISMO : PALETAS[actual.paleta])

  /** Vista previa de un marco: la pila llena con la paleta en uso y el marco alrededor. */
  function vistaMarco(canvas: HTMLCanvasElement, p: { id: string; paleta: string; colores: number[] }) {
    const L = 360
    canvas.width = canvas.height = L
    const g = canvas.getContext('2d')!
    const pintar = () => imagen(`paleta:${p.paleta}`).then((b) => {
      const r = L * 0.34, s = r / RADIO_ENTERA
      g.fillStyle = '#07080f'
      g.fillRect(0, 0, L, L)
      g.drawImage(b, L / 2 - (ANCHO / 2) * s, L / 2 - (ALTO / 2) * s, ANCHO * s, ALTO * s)
      marco(g, p.id, L / 2, r, css(p.colores[1]))
    }).catch(() => {}) // sin las fotos (sin red): sin vista previa
    pintar()
    return { update(n: typeof p) { p = n; pintar() } }
  }

  // ---------- Partida: guardar, exportar, importar y borrar, cada uno con su mensaje o su paso de confirmación ----------
  let guardadoOk = $state(false)
  let exportado = $state<{ texto: string; copiado: boolean } | null>(null)
  let importando = $state(false)
  let pegado = $state('')
  let importarMal = $state(false)
  let aImportar = $state.raw<Partida | null>(null)
  let borrar = $state(0) // 0, 1 o 2: doble confirmación
  let noSeEscribio = $state(false)
  /** I10: teclas de cosas que todavía no aparecieron (SPEC 5). */
  const TECLA_VISTO: Record<string, string> = { M: 'tienda', C: 'compresion', L: 'logros', E: 'estadisticas', P: 'foto', H: 'ayuda' }
  // M6: la importada arranca ahora (si no, un texto de ayer simularía 24 h fuera de línea, una y otra vez).
  // La que había queda en el respaldo (se vuelve desde acá mismo).
  const reemplazar = (p: Partida) => (noSeEscribio = !reemplazarPartida((a) => reemplazarConRespaldo(a, p)))
  const respaldo = leerRespaldoPase(almacenLocal)
  // Los respaldos automáticos; se leen al abrir Ajustes (después de un guardado nuevo).
  const copias = (guardarYa(), leerCopias(almacenLocal)).filter((c) => !esBeta(juego) || c.clave !== COPIA_ANTES_BETA) // en la beta tiene su propio botón, abajo
  let recuperar = $state.raw<Partida | null>(null)
  let volver = $state(false)
  // Capa 3, fase 1B: la partida de antes de entrar a la beta (solo mientras se está en la beta).
  const antesBeta = esBeta(juego) ? leerAntesDeBeta(almacenLocal) : null
  let volverBeta = $state(false)
  function volverAlRespaldo() {
    guardarYa() // que la copia de la actual sea de ahora
    noSeEscribio = !reemplazarPartida(restaurarRespaldo)
  }

  let reloj: ReturnType<typeof setTimeout>
  function guardarAhora() {
    guardadoOk = guardarYa()
    clearTimeout(reloj)
    reloj = setTimeout(() => (guardadoOk = false), 2500)
  }
  async function alExportar() {
    const texto = exportar(partidaActual())
    exportado = { texto, copiado: false }
    try {
      await navigator.clipboard.writeText(texto)
      exportado = { texto, copiado: true }
    } catch { /* sin permiso de portapapeles: queda el texto para copiar a mano */ }
  }
  // v1.0: "Reportar un problema": partida, versión y últimos errores, para pegar en el Discord.
  let reporte = $state<{ texto: string; copiado: boolean } | null>(null)
  async function alReportar() {
    const texto = [txt.opciones.reporteEncabezado(VERSION), navigator.userAgent, txt.opciones.reporteErrores + '\n' + (errores.join('\n') || '—'),
      txt.opciones.reportePartida + '\n' + exportar(partidaActual())].join('\n\n')
    reporte = { texto, copiado: false }
    try {
      await navigator.clipboard.writeText(texto)
      reporte = { texto, copiado: true }
    } catch { /* sin permiso: queda el texto */ }
  }
  function alImportar() {
    try {
      aImportar = importar(pegado)
      importarMal = false
    } catch {
      importarMal = true
    }
  }
</script>

{#snippet cosmeticos(tipo: Cosmetico, titulo: string, desc: string)}
  {#if enCapa[tipo].length}
  <section class="grupo" class:cursores={tipo === 'cursor'}>
    <header class="cabeza-grupo">
      <h3>{titulo}</h3>
      <span class="num cuenta">{txt.opciones.cuantos(enCapa[tipo].filter((id) => libres[tipo].includes(id)).length, enCapa[tipo].length)}</span>
    </header>
    <p class="desc">{desc}</p>
    <div class="tarjetas" role="radiogroup" aria-label={titulo}>
      {#each enCapa[tipo] as id, i (id)}
        {@const libre = libres[tipo].includes(id)}
        {@const logro = logroDe(tipo, id)}
        <button
          class="tarjeta" class:libre data-tarjeta role="radio" aria-checked={actual[tipo] === id} aria-disabled={!libre}
          style:--i={i} onclick={() => elegir(tipo, id)}
        >
          {#if tipo === 'cursor'}
            <span class="vista cursor" aria-hidden="true">
              {#if id === 'sistema'}<svg viewBox="-1 -1 14 21"><path d="M0 0v17l4.4-4 3.2 7.2 2.8-1.2-3.1-6.6h5.9Z" /></svg>
              {:else}<img src={dibujo(id)} alt="" /><img src={dibujo(`${id}-mano`)} alt="" />{/if}
            </span>
          {:else if tipo === 'red'}
            <svg class="vista red-muestra {id}" viewBox="-60 -40 120 80" aria-hidden="true">
              <path d="M-40 0 0-26 40 0 0 26ZM-40 0H40M0-26V26" />
              {#each [[-40, 0], [0, -26], [40, 0], [0, 26], [0, 0]] as [x, y]}<circle cx={x} cy={y} r="7" />{/each}
            </svg>
          {:else if tipo === 'marco'}
            <canvas class="vista cuadrada" use:vistaMarco={{ id, paleta: actual.paleta, colores: coloresActuales }} aria-hidden="true"></canvas>
          {:else}
            <canvas class="vista" use:miniPila={{ clave: `${tipo}:${id}`, quieta: quieto() || tipo === 'paleta' || tipo === 'fondo' }} aria-hidden="true"></canvas>
          {/if}
          <span class="pie">
            <span class="nombre">
              {#if tipo === 'paleta'}<span class="muestras" aria-hidden="true">{#each PALETAS[id] as c}<i style:background={css(c)}></i>{/each}</span>{/if}
              {txt.cosmeticos[tipo][id]}
            </span>
            {#if actual[tipo] === id}<span class="en-uso">{txt.opciones.enUso}</span>
            {:else if !libre && (logro || tipo === 'cursor')}
              <span class="bloqueo">
                <svg width="10" height="12" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6" width="9" height="7" rx="1" /><path d="M3.5 6V4a2.5 2.5 0 0 1 5 0v2" /></svg>
                {tipo === 'cursor' ? txt.opciones.cursorPide[id] : txt.opciones.bloqueadoPor(nombreBloqueo(logro!))}
              </span>
            {/if}
          </span>
        </button>
      {/each}
    </div>
  </section>
  {/if}
{/snippet}

{#if juego.panel === 'ajustes'}
  <Pantalla titulo={txt.menu.abrir} bind:activa pestanas={PESTANAS.map((id) => ({ id, texto: txt.opciones.pestanas[id] }))}>
    <div class="contenido">
      {#if PESTANAS[activa] === 'aspecto'}
        <div class="capas-aspecto"><PestanasCapa pestanas={capas} activa={capa} elegir={(id) => (ajustes.pestanaAspecto = id)} /></div>
        {#if ajustes.daltonismo}<p class="aviso">{txt.opciones.daltonismoManda}</p>{/if}
        {@render cosmeticos('paleta', txt.opciones.paleta, txt.opciones.paletaDesc)}
        {@render cosmeticos('efecto', txt.opciones.efecto, txt.opciones.efectoDesc)}
        {@render cosmeticos('marco', txt.opciones.marco, txt.opciones.marcoDesc)}
        {@render cosmeticos('fondo', txt.opciones.fondo, txt.opciones.fondoDesc)}
        {@render cosmeticos('cursor', txt.opciones.cursor, txt.opciones.cursorDesc)}
        {@render cosmeticos('red', txt.opciones.red, txt.opciones.redDesc)}
        <div class="foto">
          <button class="accion" onclick={guardarImagen}>{txt.opciones.foto}</button>
          <p class="desc">{txt.opciones.fotoDesc}</p>
        </div>

      {:else if PESTANAS[activa] === 'juego'}
        <section class="seccion">
          <h3>{S.general}</h3>
          <div>
            <div class="fila">
              <span class="texto"><span id="idioma-t">{txt.opciones.idioma}</span><small>{txt.opciones.idiomaDesc}</small></span>
              <div class="segmentos" role="radiogroup" aria-labelledby="idioma-t">
                {#each Object.entries(txt.opciones.idiomas) as [i, nombre]}
                  <button role="radio" lang={i} aria-checked={ajustes.idioma === i} onclick={() => cambiarIdioma(i)}>{nombre}</button>
                {/each}
              </div>
            </div>
            <div class="fila">
              <span class="texto"><span id="notacion-t">{txt.opciones.notacion}</span><small>{txt.opciones.notacionDesc}</small></span>
              <!-- v1.0: doce notaciones; con su ejemplo (1,23e308) al lado del nombre. -->
              <select class="notacion" aria-labelledby="notacion-t" bind:value={ajustes.notacion}>
                {#each NOTACIONES as n}<option value={n}>{txt.formato.nombres[n]} · {formato(EJEMPLO, false, n)}</option>{/each}
              </select>
            </div>
            <details class="avisos">
              <summary class="fila">
                <span class="texto">{txt.opciones.avisos}<small>{txt.opciones.avisosDesc}</small></span>
                <span class="num cuenta">{AVISOS.filter(avisoActivo).length}/{AVISOS.length}</span>
              </summary>
              {#each AVISOS as k (k)}
                <label class="fila sub">
                  <span class="texto">{txt.opciones.tiposAviso[k][0]}<small>{txt.opciones.tiposAviso[k][1]}</small></span>
                  <input type="checkbox" bind:checked={ajustes[`aviso_${k}`]} />
                </label>
              {/each}
            </details>
          </div>
        </section>
        <section class="seccion">
          <h3>{S.sonido}</h3>
          <div>
            <label class="fila">
              <span class="texto">{txt.opciones.volumen}<small>{txt.opciones.volumenDesc}</small></span>
              <input type="range" min="0" max="1" step="0.05" bind:value={ajustes.volumen} />
            </label>
            {#each Object.entries(txt.opciones.volumenes) as [k, [nombre, desc]]}
              <label class="fila sub">
                <span class="texto">{nombre}<small>{desc}</small></span>
                <input type="range" min="0" max="1" step="0.05" bind:value={ajustes[k as keyof typeof txt.opciones.volumenes]} />
              </label>
            {/each}
          </div>
        </section>
        <section class="seccion">
          <h3>{S.comodidad}</h3>
          <div>
            <label class="fila">
              <span class="texto">{txt.reducirDestellos}<small>{txt.opciones.calmaDesc}</small></span>
              <input type="checkbox" bind:checked={ajustes.calma} />
            </label>
            <label class="fila">
              <span class="texto">{txt.opciones.movimiento}<small>{txt.opciones.reducirDesc}</small></span>
              <input type="checkbox" bind:checked={ajustes.reducirDestellos} />
            </label>
            <label class="fila">
              <span class="texto">{txt.opciones.daltonismo}<small>{txt.opciones.daltonismoDesc}</small></span>
              <input type="checkbox" bind:checked={ajustes.daltonismo} />
            </label>
          </div>
        </section>
        <section class="seccion">
          <h3>{S.rendimiento}</h3>
          <div>
            <div class="fila">
              <span class="texto"><span id="fps-t">{txt.opciones.fps}</span><small>{txt.opciones.fpsDesc}</small></span>
              <div class="segmentos" role="radiogroup" aria-labelledby="fps-t">
                {#each [15, 30, 60] as f}
                  <button role="radio" aria-checked={(ajustes.fps || 60) === f} onclick={() => (ajustes.fps = f)}>{f}</button>
                {/each}
              </div>
            </div>
            <label class="fila">
              <span class="texto">{txt.opciones.ahorro}<small>{txt.opciones.ahorroDesc}</small></span>
              <input type="checkbox" bind:checked={ajustes.bateria} />
            </label>
          </div>
        </section>
        <section class="seccion con-teclado">
          <h3>{S.teclado}</h3>
          <div>
            <dl class="teclas">
              {#each txt.opciones.teclas.filter(([k]) => !TECLA_VISTO[k] || juego.vistos[TECLA_VISTO[k]]) as [k, que]}<div><dt><kbd>{k}</kbd></dt><dd>{que}</dd></div>{/each}
            </dl>
          </div>
        </section>
        <section class="seccion">
          <h3>{S.privacidad}</h3>
          <div>
            <label class="fila">
              <span class="texto">{txt.opciones.estadisticas}<small>{sinRastreo() ? txt.opciones.estadisticasDnt : txt.opciones.estadisticasDesc} <a href="{import.meta.env.BASE_URL}privacidad.html" target="_blank" rel="noopener">{txt.opciones.privacidad}</a></small></span>
              <input type="checkbox" bind:checked={ajustes.estadisticas} disabled={sinRastreo()} />
            </label>
          </div>
        </section>

      {:else if PESTANAS[activa] === 'partida'}
        <section class="seccion">
          <h3>{S.partida}</h3>
          <div>
            <div class="resumen">
              <p class="rotulo">{txt.opciones.tuPartida}</p>
              <p class="grande num">{descPartida(juego.s)}</p>
            </div>
            <div class="fila">
              <span class="texto">{txt.opciones.guardarAhora}<small>{guardadoOk ? txt.opciones.guardado : txt.opciones.guardadoAuto}</small></span>
              <button class="accion chica" onclick={guardarAhora}>{txt.opciones.guardarAhora}</button>
            </div>
            <div class="bloque">
              <div class="fila sin-borde">
                <span class="texto">{txt.opciones.exportar}<small>{txt.opciones.exportarDesc}</small></span>
                <button class="accion chica" onclick={alExportar}>{txt.opciones.exportar}</button>
              </div>
              {#if exportado}
                <p class="nota" role="status">{exportado.copiado ? txt.opciones.exportado : txt.opciones.exportadoSinCopiar}</p>
                <textarea class="codigo" readonly rows="3" aria-label={txt.opciones.exportar} onfocus={(e) => e.currentTarget.select()}
                  >{exportado.texto}</textarea>
              {/if}
            </div>
            <div class="bloque">
              <div class="fila sin-borde">
                <span class="texto">{txt.opciones.importar}<small>{txt.opciones.importarDesc}</small></span>
                <button class="accion chica" aria-expanded={importando} onclick={() => ((importando = !importando), (aImportar = null))}>
                  {txt.opciones.importar}
                </button>
              </div>
              {#if importando}
                {#if aImportar}
                  <p class="aviso-fuerte" role="alert">
                    {txt.opciones.importarConfirma(descPartida(aImportar.estado))}
                  </p>
                  <div class="acciones">
                    <button class="accion chica peligro" use:enfocar onclick={() => aImportar && reemplazar({ ...aImportar, guardadoEn: Date.now() })}>
                      {txt.opciones.reemplazar}
                    </button>
                    <button class="secundario" onclick={() => (aImportar = null)}>{txt.opciones.cancelar}</button>
                  </div>
                {:else}
                  <textarea class="codigo" rows="3" aria-label={txt.opciones.pegar} placeholder={txt.opciones.pegar} use:enfocar
                    bind:value={pegado} oninput={() => (importarMal = false)}></textarea>
                  {#if importarMal}<p class="nota mal" role="alert">{txt.opciones.importarMal}</p>{/if}
                  <div class="acciones">
                    <button class="accion chica" disabled={!pegado.trim()} onclick={alImportar}>{txt.opciones.importar}</button>
                  </div>
                {/if}
              {/if}
            </div>
          </div>
        </section>
        {#if copias.length || antesBeta || respaldo}
          <section class="seccion">
            <h3>{S.respaldos}</h3>
            <div>
              {#if copias.length}
                <div class="bloque">
                  <div class="fila sin-borde"><span class="texto">{txt.opciones.copias}<small>{txt.opciones.copiasDesc}</small></span></div>
                  {#each copias as c (c.clave)}
                    <div class="fila sin-borde">
                      <span class="texto"><small>{#if txt.opciones.copiaClave[c.clave]}<b>{txt.opciones.copiaClave[c.clave]}</b> · {/if}{txt.opciones.copiaDe(new Date(c.partida.guardadoEn).toLocaleString(txt.locale), descPartida(c.partida.estado))}</small></span>
                      <button class="accion chica" onclick={() => (recuperar = c.partida)}>{txt.opciones.recuperar}</button>
                    </div>
                  {/each}
                  {#if recuperar}
                    <p class="aviso-fuerte" role="alert">{txt.opciones.recuperarConfirma}</p>
                    <div class="acciones">
                      <button class="accion chica peligro" use:enfocar onclick={() => recuperar && reemplazar({ ...recuperar, guardadoEn: Date.now() })}>{txt.opciones.recuperar}</button>
                      <button class="secundario" onclick={() => (recuperar = null)}>{txt.opciones.cancelar}</button>
                    </div>
                  {/if}
                </div>
              {/if}
              {#if antesBeta}
                <div class="bloque">
                  <div class="fila sin-borde">
                    <span class="texto">{txt.beta.volverTitulo}<small>{txt.beta.volverDesc(descPartida(antesBeta.estado))}</small></span>
                    {#if !volverBeta}<button class="accion chica" onclick={() => (volverBeta = true)}>{txt.beta.volver}</button>{/if}
                  </div>
                  {#if volverBeta}
                    <p class="aviso-fuerte" role="alert">{txt.beta.volverConfirma}</p>
                    <div class="acciones">
                      <button class="accion chica peligro" use:enfocar onclick={() => (noSeEscribio = !volverDeLaBeta())}>{txt.beta.volver}</button>
                      <button class="secundario" onclick={() => (volverBeta = false)}>{txt.opciones.cancelar}</button>
                    </div>
                  {/if}
                </div>
              {/if}
              {#if respaldo}
                <div class="bloque">
                  <div class="fila sin-borde">
                    <span class="texto">{txt.pase.respaldoTitulo}<small>{txt.pase.respaldoDesc(descPartida(respaldo.estado))}</small></span>
                    {#if !volver}<button class="accion chica" onclick={() => (volver = true)}>{txt.pase.volver}</button>{/if}
                  </div>
                  {#if volver}
                    <p class="aviso-fuerte" role="alert">{txt.pase.volverConfirma}</p>
                    <div class="acciones">
                      <button class="accion chica peligro" use:enfocar onclick={volverAlRespaldo}>{txt.pase.volver}</button>
                      <button class="secundario" onclick={() => (volver = false)}>{txt.opciones.cancelar}</button>
                    </div>
                  {/if}
                </div>
              {/if}
            </div>
          </section>
        {/if}
        <section class="seccion">
          <h3>{S.ayuda}</h3>
          <div>
            {#if esMovil() && !enApp()}
              <div class="fila">
                <span class="texto">{txt.instalar.ajustes}<small>{txt.instalar.ajustesDesc}</small></span>
                <button class="accion chica" onclick={() => (instalar.abierta = true)}>{txt.instalar.ajustes}</button>
              </div>
            {/if}
            <div class="bloque">
              <div class="fila sin-borde">
                <span class="texto">{txt.opciones.reportar}<small>{txt.opciones.reportarDesc}</small></span>
                <button class="accion chica" onclick={alReportar} aria-label={txt.opciones.reportar}>{txt.opciones.reportarBoton}</button>
              </div>
              {#if reporte}
                <p class="nota" role="status">{reporte.copiado ? txt.opciones.reportado : txt.opciones.reportadoSinCopiar} <a href={DISCORD} target="_blank" rel="noopener">Discord</a></p>
                <textarea class="codigo" readonly rows="3" aria-label={txt.opciones.reportar} onfocus={(e) => e.currentTarget.select()}
                  >{reporte.texto}</textarea>
              {/if}
            </div>
          </div>
        </section>
        <section class="seccion">
          <h3>{S.peligro}</h3>
          <div>
            <div class="bloque peligro-zona">
              <div class="fila sin-borde">
                <span class="texto">{txt.opciones.zonaPeligro}<small>{txt.opciones.borrarDesc}</small></span>
                {#if borrar === 0}<button class="accion chica peligro" onclick={() => (borrar = 1)}>{txt.opciones.borrar}</button>{/if}
              </div>
              {#if borrar > 0}
                <p class="aviso-fuerte" role="alert">{borrar === 1 ? txt.opciones.borrarConfirma : txt.opciones.borrarConfirma2}</p>
                <div class="acciones">
                  {#key borrar}
                    <button class="accion chica peligro" use:enfocar onclick={() => (borrar === 1 ? (borrar = 2) : (noSeEscribio = !borrarPartida()))}>
                      {borrar === 1 ? txt.opciones.borrarSi : txt.opciones.borrarDefinitivo}
                    </button>
                  {/key}
                  <button class="secundario" onclick={() => (borrar = 0)}>{txt.opciones.cancelar}</button>
                </div>
              {/if}
            </div>
          </div>
        </section>
        {#if noSeEscribio}<p class="nota mal" role="alert">{txt.opciones.noSeEscribio}</p>{/if}

      {:else}
        <div class="comunidad-creditos"><Comunidad apoyar /></div>
        <dl class="creditos">
          {#each txt.opciones.creditos as [rotulo, texto]}<div><dt>{rotulo}</dt><dd>{texto}</dd></div>{/each}
          <div><dt>{txt.opciones.privacidad}</dt><dd><a href="{import.meta.env.BASE_URL}privacidad.html" target="_blank" rel="noopener">{txt.opciones.privacidadLink}</a></dd></div>
          <!-- La versión corta; la completa (fecha y commit), al pasar el mouse y en el reporte de problemas. -->
          <div><dt>{txt.version.rotulo}</dt><dd class="num" title={VERSION}>{VERSION.split(' · ')[0]}</dd></div>
          <div>
            <dt>{txt.opciones.estudio}</dt>
            <!-- shortcut: marca de texto en lugar del logo del estudio; cambiarla cuando haya archivo. Logro secreto «e». -->
            <dd><button class="logo-estudio" onclick={tocarLogo}><span aria-hidden="true">e<sup>x</sup></span>{txt.opciones.logoEstudio}</button></dd>
          </div>
        </dl>
      {/if}
    </div>
  </Pantalla>
{/if}

<style>
  .contenido { width: 100%; max-width: 72rem; margin: 0 auto; padding: 0.5rem 2rem 3rem; }
  .desc { margin: 0 0 1rem; font-size: 0.875rem; color: var(--tenue); text-wrap: pretty; }
  .aviso { margin: 0 0 1.5rem; font-size: 0.9375rem; color: var(--ambar); }
  .rotulo { margin: 0 0 0.25rem; font-size: 0.875rem; color: var(--tenue); }
  .comunidad-creditos :global(.comunidad) { justify-content: flex-start; margin-bottom: 1.5rem; }
  .creditos { max-width: 48rem; margin: 0; }
  .creditos div { display: grid; grid-template-columns: 11rem minmax(0, 1fr); align-items: center; gap: 0 2rem; min-height: 3.5rem; padding: 0.5rem 0; border-top: 1px solid var(--borde); }
  .creditos dt { font-size: 0.875rem; color: var(--tenue); }
  .creditos dd { margin: 0; font-size: 1.0625rem; font-weight: 600; text-wrap: pretty; }
  .contenido a { color: inherit; text-underline-offset: 0.2em; text-decoration-color: var(--apagado); }
  .contenido a:hover { text-decoration-color: currentColor; }
  .logo-estudio {
    display: inline-flex; align-items: baseline; gap: 0.5rem; min-height: 44px; padding: 0; border: 0; background: none;
    color: var(--tinta); font: inherit; font-size: 1.25rem; font-weight: 600; letter-spacing: -0.01em; cursor: var(--mano, pointer);
  }
  .logo-estudio span { font-size: 1.5rem; color: var(--ambar); font-style: italic; }


  /* Aspecto: una grilla de tarjetas por tipo, con la vista previa hecha con el motor de la pila. */
  .grupo { margin-bottom: 2.5rem; }
  .capas-aspecto { margin-bottom: 1.5rem; }
  .red-muestra { fill: var(--fr-2, #0f3a4d); stroke: var(--hielo); stroke-width: 1.5; }
  .red-muestra.lava { fill: var(--br-5, #e2461a); stroke: var(--br-8, #ffb067); filter: drop-shadow(0 0 0.35rem color-mix(in srgb, var(--br-6, #ff5a1f) 60%, transparent)); }
  .cabeza-grupo { display: flex; align-items: baseline; gap: 0.75rem; }
  h3 { margin: 0 0 0.25rem; font-size: 1.25rem; font-weight: 600; letter-spacing: -0.01em; }
  .cuenta { font-size: 0.875rem; color: var(--apagado); white-space: nowrap; }
  /* Sin tarjetas: la vista previa sola, el nombre y el estado debajo; el elegido, por el color y el peso del texto. */
  .tarjetas { display: grid; grid-template-columns: repeat(auto-fill, minmax(10.5rem, 1fr)); gap: 1.5rem 1.25rem; }
  .tarjeta {
    display: flex; flex-direction: column; padding: 0; border: 0; background: none; color: var(--tinta); font: inherit;
    text-align: left; cursor: not-allowed; animation: subir 0.45s calc(var(--i) * 0.03s) ease-out backwards;
  }
  .tarjeta.libre { cursor: var(--mano, pointer); }
  .tarjeta .nombre { color: var(--tenue); font-weight: 500; transition: color 0.15s; }
  .tarjeta.libre:hover .nombre { color: var(--tinta); }
  .tarjeta[aria-checked='true'] .nombre { color: var(--ambar); font-weight: 600; }
  .tarjeta:not(.libre) .vista { filter: grayscale(1) brightness(0.45); }
  .vista { display: block; width: 100%; aspect-ratio: 3 / 2; height: auto; mask: radial-gradient(closest-side, #000 75%, transparent); } /* sin recuadro */
  .vista.cuadrada { aspect-ratio: 1; }
  /* Cursores: el normal y el de sobre algo clickeable, a 2x (dibujos de 64 px a 48), nítidos. */
  .vista.cursor { display: flex; align-items: center; justify-content: center; gap: 0.75rem; mask: none; }
  .vista.cursor img { width: 3rem; height: 3rem; }
  .vista.cursor svg { width: 1.5rem; fill: var(--fondo); stroke: var(--tinta); stroke-width: 1.2; stroke-linejoin: round; }
  /* En touch no hay cursor: el grupo no se muestra. */
  @media (hover: none), (pointer: coarse) { .cursores { display: none; } }
  .pie { display: grid; gap: 0.25rem; padding: 0.5rem 0 0; }
  .nombre { display: flex; align-items: center; gap: 0.5rem; font-size: 0.9375rem; font-weight: 600; }
  .tarjeta:not(.libre) .nombre { color: var(--apagado); }
  .muestras { display: flex; flex: none; }
  .muestras i { width: 0.625rem; height: 0.625rem; border-radius: 50%; margin-right: -0.1875rem; box-shadow: 0 0 0 1.5px rgb(14 16 30); }
  .en-uso { font-size: 0.75rem; color: var(--ambar); }
  .bloqueo { display: flex; align-items: center; gap: 0.375rem; font-size: 0.75rem; color: var(--apagado); }
  .bloqueo svg { flex: none; fill: none; stroke: currentColor; stroke-width: 1.4; }
  .foto { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1.25rem; margin-top: -1rem; }
  .foto .desc { margin: 0; }

  /* Juego y Partida: filas con el nombre, una línea de explicación y el control a la derecha. */
  /* Cada sección: su nombre a la izquierda (arriba en el celular) y las filas a la derecha. */
  .seccion { display: grid; grid-template-columns: 13rem minmax(0, 1fr); gap: 0 2rem; padding-bottom: 2.5rem; }
  .seccion h3 { padding: 0.875rem 0; border-top: 1px solid var(--borde); }
  .fila {
    display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; min-height: 4.5rem; padding: 0.75rem 0;
    border-top: 1px solid var(--borde); font-size: 1.0625rem; cursor: var(--mano, pointer);
  }
  .fila.sin-borde { border-top: 0; }
  .texto { display: grid; gap: 0.25rem; min-width: 0; }
  .texto small { font-size: 0.8125rem; color: var(--tenue); }
  /* El mismo riel con su punto que en Automatización. */
  .fila input[type='checkbox'] {
    appearance: none; flex: none; width: 2.5rem; height: 1.375rem; margin: 0; border: 1px solid currentColor; border-radius: 1rem; color: var(--apagado); cursor: var(--mano, pointer);
    background: radial-gradient(circle at 0.625rem 50%, currentColor 0.375rem, transparent 0.4rem) no-repeat; transition: background-position 0.2s, color 0.15s;
  }
  .fila input[type='checkbox']:checked { color: var(--ambar); background-position: 1.125rem 0; }
  .fila input[type='checkbox']:disabled { opacity: 0.5; cursor: var(--flecha, default); }
  label.fila:hover input[type='checkbox']:not(:checked, :disabled) { color: var(--tenue); }
  .fila input[type='range'] { flex: none; width: 12rem; height: 2.75rem; margin: 0; accent-color: var(--ambar); cursor: var(--mano, pointer); }
  .fila.sub { padding-left: 1.25rem; }
  .avisos summary { list-style: none; }
  .avisos summary::-webkit-details-marker { display: none; }
  .avisos summary .cuenta::after { content: ' ▾'; color: var(--tenue); }
  .avisos[open] summary .cuenta::after { content: ' ▴'; }
  /* Opciones como los modos de la tienda: texto; la elegida, con una línea de 1 px debajo. */
  .segmentos { display: flex; gap: 1.25rem; flex: none; }
  .notacion { flex: none; max-width: 15rem; min-height: 2.75rem; padding: 0 0.75rem; border: 1px solid var(--borde); border-radius: 0; background: var(--vidrio); color: var(--tinta); font: inherit; font-size: 0.9375rem; }
  .notacion option { background: #0e101e; }
  .segmentos button {
    display: grid; align-content: end; min-height: 2.75rem; padding: 0.375rem 0; border: 0; border-bottom: 1px solid transparent;
    background: none; color: var(--apagado); font: inherit; font-size: 0.9375rem; cursor: var(--mano, pointer); transition: color 0.15s;
  }
  .segmentos button:hover { color: var(--tenue); }
  .segmentos button[aria-checked='true'] { color: var(--tinta); font-weight: 600; border-bottom-color: var(--tinta); }
  .resumen { padding: 1rem 0 1.25rem; border-top: 1px solid var(--borde); }
  .grande { margin: 0; font-size: 1.25rem; font-weight: 600; letter-spacing: -0.01em; }
  .bloque { border-top: 1px solid var(--borde); padding-bottom: 0.5rem; }
  .peligro-zona .texto { color: var(--coral); }

  .accion {
    flex: none; min-height: 2.75rem; padding: 0 1.25rem; border: 1px solid var(--borde); background: none; white-space: nowrap;
    color: var(--tinta); font: inherit; font-size: 0.9375rem; font-weight: 600; cursor: var(--mano, pointer); transition: border-color 0.15s, background 0.15s;
  }
  .accion:focus-visible { outline: 1px solid var(--ambar); outline-offset: 0; border-color: var(--ambar); background: rgb(232 233 243 / 0.04); }
  .accion:hover { border-color: var(--tinta); background: rgb(232 233 243 / 0.04); }
  .accion:disabled { color: var(--apagado); border-color: var(--borde); background: none; cursor: var(--flecha, default); }
  .accion.peligro { color: var(--coral); }
  .accion.peligro:hover { border-color: var(--coral); }
  .secundario { min-height: 2.75rem; padding: 0; border: 0; background: none; color: var(--tenue); font: inherit; font-size: 0.9375rem; cursor: var(--mano, pointer); }
  .secundario:hover { color: var(--tinta); }
  .acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.25rem; margin: 0.5rem 0; }
  .nota { margin: 0.25rem 0; font-size: 0.875rem; color: var(--tenue); }
  .nota.mal { color: var(--coral); }
  .aviso-fuerte { margin: 0.5rem 0 0.25rem; font-size: 0.9375rem; text-wrap: pretty; }
  .codigo {
    width: 100%; margin: 0.25rem 0; padding: 0.5rem 0; border: 0; border-bottom: 1px solid var(--borde); background: none;
    color: var(--tenue); font: 0.75rem/1.4 ui-monospace, monospace; word-break: break-all; resize: vertical;
  }
  .codigo:focus { border-color: var(--tenue); outline: none; }

  .teclas { display: grid; grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); gap: 0 2rem; margin: 0; padding: 0.75rem 0; border-top: 1px solid var(--borde); }
  .teclas div { display: grid; grid-template-columns: 4.5rem 1fr; align-items: center; min-height: 2.5rem; }
  .teclas dd { margin: 0; color: var(--tenue); }
  /* Sin teclado ni mouse (celular), las teclas no van. */
  @media (hover: none), (pointer: coarse) { .con-teclado { display: none; } }
  kbd { font: inherit; font-weight: 600; } /* la tecla es texto, no el dibujo de una tecla */

  @keyframes subir { from { opacity: 0; transform: translateY(6px); } }
  :global(.quieto) .tarjeta { animation: none; }

  @media (max-width: 767px) {
    .contenido { padding: 0.25rem 1rem 2rem; }
    .tarjetas { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.625rem; }
    .seccion { grid-template-columns: minmax(0, 1fr); padding-bottom: 1.5rem; }
    .seccion h3 { padding: 0.75rem 0 0.625rem; border-top: 0; }
    .fila { gap: 1rem; min-height: 4rem; }
    .fila:has(> select) { flex-wrap: wrap; gap: 0.5rem; }
    .fila input[type='range'] { width: 40%; }
    .accion.chica { padding: 0 1rem; }
    .creditos div { grid-template-columns: minmax(0, 1fr); align-content: center; }
  }
</style>
