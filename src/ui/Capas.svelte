<script lang="ts">
  // SPEC_CAPA1 §11: la barra lateral de capas (Arena / Cristalización) y la pantalla de Cristalización con su segunda barra.
  // Aparecen con el primer Infinito. Las pantallas de cada sistema llegan con su hito (C2–C10): por ahora, solo el nombre.
  import { untrack } from 'svelte'
  import { txt } from '../strings'
  import { ajustes, quieto } from './ajustes.svelte'
  import { ayuda, ayudaEnergia, ayudaNumero } from './ayudas.svelte'
  import { formato } from './formato'
  import { hayCartel, juego } from './juego.svelte'
  import { enCielo, nombrePiel } from './cielo.svelte'
  import Nevada from './Nevada.svelte'
  import Escarcha from '../capas/capa2/pantallas/Escarcha.svelte'
  import Defectos from '../capas/capa2/pantallas/Defectos.svelte'
  import Estratos from '../capas/capa2/pantallas/Estratos.svelte'
  import './hielo.css'
  import Red from '../capas/capa2/pantallas/Red.svelte'
  import Relicario from '../capas/capa2/pantallas/Relicario.svelte'
  import Automatizacion from './Automatizacion.svelte'
  import { GRIETAS } from './grietas'
  import { filasResumen, imagenResumen } from './resumen'
  import { entregar } from './foto.svelte'
  import Comunidad from './Comunidad.svelte'
  import Beta from './Beta.svelte'
  import Fundicion from '../capas/capa3/pantallas/Fundicion.svelte'
  import { ICONOS } from './iconos'
  import Motor from '../capas/capa3/pantallas/Motor.svelte'
  import Conexiones from './Conexiones.svelte'
  import RelicarioResumen from '../capas/capa2/pantallas/RelicarioResumen.svelte'
  import Colapso from '../capas/capa4/pantallas/Colapso.svelte'
  import Elementos from '../capas/capa4/pantallas/Elementos.svelte'
  import Planetas from '../capas/capa4/pantallas/Planetas.svelte'
  import Espacio from '../capas/capa4/pantallas/Espacio.svelte'
  import Criticalidad from '../capas/capa4/pantallas/Criticalidad.svelte'
  import Antiarena from '../capas/capa4/pantallas/Antiarena.svelte'
  import Oscura from '../capas/capa4/pantallas/Oscura.svelte'
  import Expansion from '../capas/capa4/pantallas/Expansion.svelte'
  import { conPunto } from '../capas/capa4/pantallas/Cabecera.svelte'
  import Entrada from '../capas/capa4/pantallas/Entrada.svelte'
  import Vacio from '../capas/capa4/pantallas/Vacio.svelte'
  import Supernova from '../capas/capa4/pantallas/Supernova.svelte'
  import { css, cuerpoNegro } from '../capas/capa4/render/color'
  import { CFG3, cristalesPorSegundo, enVacio, etapaMotor, hayAntiarena, hayCriticalidad, hayExpansion, hayOscura, hayPozo, hayVacio, hitoCristales, horizonteX, ignicion, planetas, relicarioResumen, tNucleo, tiposReliquia } from '../core'

  const s = $derived(juego.s)
  // Capa 4: con los tres tipos hechos planetas ya no hay reliquias.
  const PANTALLAS = $derived([...(tiposReliquia(s).length ? ['relicario'] : []), 'red', 'estratos', 'defectos', 'escarcha'])
  $effect(() => { if (!PANTALLAS.includes(juego.pantalla)) juego.pantalla = 'red' })
  // Capa 3 (beta): el Motor de Brasas, desde la primera Fundición. Con él, la barra queda aunque la vuelta no tenga Infinitos.
  const motor = $derived(etapaMotor(s) > 0)
  $effect(() => { if (juego.capa === 'motor' && !motor) juego.capa = 'arena' }) // un Colapso automático mirando el Motor
  /** La estrella se está encogiendo: la pantalla del Colapso anima y la barra no se toca. */
  const cineCapa4 = $derived(juego.cinematica === 'vacio' || juego.cinematica === 'colapso')
  // La presentación de tres líneas, hasta que se toca Seguir (queda en el guardado).
  const visto = () => {
    juego.vistos = { ...juego.vistos, cristales: true }
    if (hayOferta) juego.pantalla = 'relicario' // la primera oferta, al llegar
  }
  const hayOferta = $derived(s.relicario.pendiente > 0)
  // v1.0, bloque 6: la imagen del resumen, armada al entrar a la pantalla de la Capa 3 (fin de la Capa 2) o a la de la Capa 4
  // (fin de la Capa 3, fase 10), y a la de la Capa 5 (fin de la Capa 4).
  let resumenes = $state<Record<string, { blob: Blob; url: string }>>({})
  const capaFin = $derived(juego.capa === 'capa5' ? 3 : juego.capa === 'capa4' ? 2 : 1)
  const textos = $derived([txt.resumen, txt.resumen.capa3, txt.resumen.capa4][capaFin - 1])
  const encendida = $derived(s.estrella.encendida) // en la Capa 4 ya no hay placa
  $effect(() => {
    const c = juego.capa
    if (!(c === 'capa5' || (!encendida && (c === 'capa3' || c === 'capa4'))) || resumenes[c]) return
    // Sin seguir lo que lee (la partida entera): si no, arranca otra imagen de 2048 px con cada tick hasta que termina la primera.
    untrack(() => imagenResumen(capaFin)).then((b) => b && (resumenes = { ...resumenes, [c]: { blob: b, url: URL.createObjectURL(b) } })).catch((e) => console.warn(e))
  })
  const resumen = $derived(resumenes[juego.capa] ?? null)
  const descargar = () => resumen && entregar(new File([resumen.blob], textos.archivo, { type: 'image/png' }))
</script>

<!-- v1.0, bloque 6: el resumen de la partida, descargable como imagen para compartir; abajo, Discord e itch.io. -->
{#snippet cierre()}
  <div class="resumen">
    {#if resumen}<img src={resumen.url} alt={textos.alt} />{/if}
    <dl class="num">{#each filasResumen(s, juego.record, capaFin) as [rot, val]}<div><dt>{rot}</dt><dd>{val}</dd></div>{/each}</dl>
  </div>
  <button class="gema" disabled={!resumen} onclick={descargar}>{txt.resumen.descargar}</button>
  <Comunidad />
{/snippet}

<!-- Un cristal de hielo: prisma hexagonal con caras de distinta luz y un destello frío. -->
{#snippet cristal(clase: string)}
  <svg class="gema-icono {clase}" viewBox="-12 -12 24 24" aria-hidden="true">
    <path d="M0-11 5.5-6V6L0 11-5.5 6V-6Z" fill="var(--fr-2, #0f3a4d)" />
    <path d="M0-11-5.5-6V6L0 11Z" fill="var(--hielo)" opacity="0.35" />
    <path d="M0-11 5.5-6V6L0 11Z" fill="var(--hielo)" opacity="0.7" />
    <path d="M0-11 5.5-6 0-3.5-5.5-6Z" fill="var(--escarcha)" opacity="0.85" />
    <path d="M0-3.5V11M0-11-5.5-6V6L0 11 5.5 6V-6Z" fill="none" stroke="var(--escarcha)" stroke-width="0.6" stroke-linejoin="round" opacity="0.8" />
    <path class="destello" d="M7.5-9.5v4M5.5-7.5h4" stroke="#fff" stroke-width="0.8" stroke-linecap="round" />
  </svg>
{/snippet}

{#if (s.infinitos > 0 || motor || s.estrella.encendida) && !juego.titulo}
  <div class="capa2" class:quieto={quieto()} class:calma={ajustes.calma} inert={hayCartel() || cineCapa4}>
    {#if juego.capa === 'cristalizacion'}
      <main class="cristalizacion" class:llega={!juego.vistos.cristales} class:fija={juego.vistos.cristales}>
        {#if !enCielo()}<Nevada />{/if}
        <dl class="contadores num">
          <div class="principal" data-guia="c2_cristales">{@render cristal('emblema')}<div><dt>{txt.cristal.cristales}</dt><dd class="cristales" use:ayuda={() => ayudaNumero(juego.s, 'cristales')}>{formato(s.cristales)}</dd>{#if hitoCristales(s) || horizonteX(s) > 0}<small class="porSeg" title={txt.cristal.porSegundoQue}>{txt.cristal.porSegundo(formato(cristalesPorSegundo(s)))}</small>{/if}</div></div>
          <div use:ayuda={() => ayudaNumero(juego.s, 'cristales_totales')}><dt>{txt.cristal.totales}</dt><dd>{formato(s.cristalesTotales)}</dd></div>
          <div use:ayuda={ayudaEnergia}><dt>{txt.energia} · {txt.capas.arena}</dt><dd>{formato(s.energia)}</dd></div>
          {#if s.escarcha.abierta}<div class="esquirlas" use:ayuda={() => ayudaNumero(juego.s, 'esquirlas')}><dt>{txt.cristal.esquirlas}</dt><dd>{formato(s.escarcha.esquirlas)}</dd></div>{/if}
        </dl>
        {#if juego.vistos.cristales}
          <div class="barra" class:con-tira={motor}>
          <nav class="sistemas pestanas-hielo" aria-label={txt.cristal.sistemas}>
            {#each PANTALLAS as p}
              <button data-guia="c2_{p}" aria-current={juego.pantalla === p ? 'page' : undefined} onclick={() => (juego.pantalla = p)}><svg viewBox="-8 -8 16 16" aria-hidden="true"><path d={ICONOS[p]} /></svg><span class="nombre">{nombrePiel(p, txt.cristal.pantallas[p])}</span>{#if p === 'relicario' && hayOferta}<i class="punto" title={txt.cristal.relicario.hay}></i>{/if}</button>
            {/each}
          </nav>
          <!-- Limpieza de la Capa 3: de dónde viene y a dónde va lo de cada pantalla (beta, con fuego). -->
          {#if motor}<Conexiones pantalla={juego.pantalla} />{/if}
          </div>
          {#key juego.pantalla}
            {#if juego.pantalla === 'red'}<Red />{:else if juego.pantalla === 'relicario'}{#if relicarioResumen(s)}<RelicarioResumen />{:else}<Relicario />{/if}{:else if juego.pantalla === 'estratos'}<Estratos />{:else if juego.pantalla === 'defectos'}<Defectos />{:else if juego.pantalla === 'escarcha'}<Escarcha />{:else}
            <section class="pantalla" aria-labelledby="c1-titulo">
              <svg viewBox="-100 -100 200 200" aria-hidden="true"><path d="M0-90 78-45V45L0 90-78 45V-45ZM0-90V90M-78-45 78 45M-78 45 78-45" /></svg>
              <h1 id="c1-titulo">{txt.cristal.pantallas[juego.pantalla]}</h1>
              <p>{txt.cristal.vacia}</p>
            </section>
            {/if}
          {/key}
        {:else}
          <section class="pantalla intro">
            {#each txt.cristal.intro as linea, i}<p style:--i={i}>{linea}</p>{/each}
            <button class="gema" style:--i={txt.cristal.intro.length} onclick={visto}>{txt.cristal.seguir}</button>
          </section>
        {/if}
      </main>
    {:else if juego.capa === 'capa3'}
      <!-- C13: la Capa 3 todavía no existe. Solo se sabe que es de fuego: calor que sube por las grietas del hielo. -->
      <main class="proxima">
        <svg class="grietas" viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {#each GRIETAS as d}<path {d} />{/each}
        </svg>
        <div class="chispas" aria-hidden="true">
          {#each { length: 16 } as _, i}<i style:left="{8 + ((i * 53) % 84)}%" style:--d="{-((i * 1.37) % 11)}s" style:--v="{9 + ((i * 0.83) % 5)}s" style:--x="{((i * 29) % 40) - 20}px"></i>{/each}
        </div>
        <!-- C14: el cierre de la Capa 2 en una placa de su mismo hielo, con la brasa asomando desde abajo. -->
        <div class="placa cierre">
          <h1>{txt.capas.capa3}</h1>
          <p class="lema">{txt.capas.finCapa2}</p>
          <Fundicion />
          {@render cierre()}
        </div>
      </main>
    {:else if juego.capa === 'capa4' && s.estrella.encendida}
      {#if (juego.sistema === 'vacio' || enVacio(s)) && hayVacio(s)}<Vacio />{:else if juego.sistema === 'elementos' && s.estrella.elementos}<Elementos />{:else if juego.sistema === 'planetas' && planetas(s).length}<Planetas />{:else if juego.sistema === 'espacio' && hayPozo(s)}<Espacio />{:else if juego.sistema === 'criticalidad' && hayCriticalidad(s)}<Criticalidad />{:else if juego.sistema === 'antiarena' && hayAntiarena(s)}<Antiarena />{:else if juego.sistema === 'oscura' && hayOscura(s)}<Oscura />{:else if juego.sistema === 'expansion' && hayExpansion(s)}<Expansion />{:else}<Colapso />{/if}
    {:else if juego.capa === 'capa4'}
      <!-- Capa 3, fase 10: después de la Ignición, un círculo de plasma detrás de la placa. Y la entrada a la Capa 4. -->
      <main class="proxima plasma">
        <div class="circulo" aria-hidden="true"></div>
        <div class="placa cierre">
          <h1>{txt.capas.capa4}</h1>
          <p class="lema">{txt.capas.finCapa3(txt.fuego.kelvin(CFG3.temperatura.ignicion))}</p>
          {#if ignicion(s)}<Entrada />{/if}
          {@render cierre()}
        </div>
      </main>
    {:else if juego.capa === 'capa5'}
      <!-- Capa 4: después de la Supernova, el agujero negro y el resumen. -->
      <main class="proxima agujero">
        <Supernova />
        <div class="cierre">
          <h1>{txt.capas.capa5}</h1>
          <p class="lema">{txt.capas.finCapa4}</p>
          <p>{txt.capas.proximamente}</p>
          <Beta />
          {@render cierre()}
        </div>
      </main>
    {:else if juego.capa === 'motor' && motor}
      <Motor />
    {:else if juego.capa === 'automatizacion'}
      <main class="automat">
        <Automatizacion />
      </main>
    {/if}

    <nav class="capas" class:escondida={juego.cinematica === 'vacio' || enVacio(s)} aria-label={txt.capas.barra}>
      <button class="arena" aria-current={juego.capa === 'arena' ? 'page' : undefined} onclick={() => (juego.capa = 'arena')}>
        <span class="icono"><svg viewBox="-12 -12 24 24" aria-hidden="true">
          <!-- Una mini pila de arena en píxeles, como el logo: más clara arriba, dos granos cayendo. -->
          {#each [[-1.3, -2.8, 1], [1.7, -2.8, 0.7], [-2.8, 0.2, 0.9], [0.2, 0.2, 1], [3.2, 0.2, 0.75], [-5.8, 3.2, 0.7], [-2.8, 3.2, 0.85], [0.2, 3.2, 0.65], [3.2, 3.2, 0.9], [6.2, 3.2, 0.6], [-8.8, 6.2, 0.55], [-5.8, 6.2, 0.75], [-2.8, 6.2, 0.6], [0.2, 6.2, 0.8], [3.2, 6.2, 0.55], [6.2, 6.2, 0.7], [9.2, 6.2, 0.5]] as [x, y, o]}
            <rect {x} {y} width="2.6" height="2.6" fill="var(--acento, var(--ambar))" opacity={o} />
          {/each}
        </svg><!-- Los dos granos que caen, afuera del SVG (que tiene filter): animados con transform y opacidad se componen solos;
          adentro, cada cuadro repintaba y refiltraba el ícono. Posición y tamaño en unidades del viewBox (--u). -->
          <span class="granos" aria-hidden="true"><i class="grano" style:--x="11.9" style:--y="3.4" style:--l="1.8"></i><i class="grano tenue" style:--x="12.9" style:--y="0.4" style:--l="1.4"></i></span></span>
        <span>{txt.capas.arena}</span>
      </button>
      <button class="cristal" aria-current={juego.capa === 'cristalizacion' ? 'page' : undefined} onclick={() => (juego.capa = 'cristalizacion')}>
        {@render cristal('')}
        <span>{txt.capas.cristalizacion}</span>
        {#if hayOferta}<i class="punto" title={txt.cristal.relicario.hay}></i>{/if}
      </button>
      {#if motor}
        <!-- Capa 3, fase 4: el Motor de Brasas. Una brasa: carbón con el núcleo encendido y vetas oscuras. -->
        <button class="motor" aria-current={juego.capa === 'motor' ? 'page' : undefined} onclick={() => (juego.capa = 'motor')}>
          <svg viewBox="-12 -12 24 24" aria-hidden="true">
            <defs><radialGradient id="capa-brasa" cx="0.45" cy="0.6" r="0.6"><stop offset="0" stop-color="var(--ce-9, #ffe2a0)" /><stop offset="0.45" stop-color="var(--br-7, #ff7a2e)" /><stop offset="1" stop-color="var(--br-3, #7a1c08)" /></radialGradient></defs>
            <path d="M-8.5 3.5-6.5-4-1-8.5 5.5-6.5 9-0.5 7 6.5 0.5 9.5-6 8Z" fill="url(#capa-brasa)" stroke="var(--ce-1, #2a110a)" stroke-width="0.9" stroke-linejoin="round" />
            <path d="M-4.5-3.5-0.5-0.5 4-2.5M-0.5-0.5-1 4.5 3.5 6.5M-1 4.5-5.5 3.5" fill="none" stroke="var(--ce-1, #3a1408)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.75" />
          </svg>
          <span>{nombrePiel('motor', txt.capas.motor)}</span>
        </button>
      {/if}
      {#if s.estrella.encendida}
        <!-- Capa 4: el pozo con la estrella adentro, del color de su temperatura. -->
        <button class="capa4" style:--c={css(cuerpoNegro(tNucleo(s)))} aria-current={juego.capa === 'capa4' ? 'page' : undefined} onclick={() => (juego.capa = 'capa4')}>
          <svg viewBox="-12 -12 24 24" aria-hidden="true">
            {#each [[11, 4.4, -5.5, 0.35], [8.2, 3.2, -3.4, 0.55], [5.8, 2.2, -0.6, 0.8]] as [rx, ry, cy, o]}<ellipse {rx} {ry} {cy} fill="none" stroke="var(--c)" stroke-width="0.9" opacity={o} />{/each}
            <circle cy="3.4" r="5" fill="var(--c)" /><path d="M-1.6 0.4h3.2v1.4h1.4v3.2h-1.4v1.4h-3.2v-1.4h-1.4v-3.2h1.4Z" fill="#fff" opacity="0.85" />
          </svg>
          <span>{txt.capas.capa4}</span>
          {#each conPunto(s, juego.vistos).slice(0, 1) as id (id)}<i class="punto" title={id === 'colapso' ? txt.vacio.colapsar : txt.vacio.pantallas[id]}></i>{/each}
        </button>
      {:else if juego.vistos.capa4}
        <!-- Capa 3, fase 10: la Capa 4 como silueta, un círculo oscuro con el borde apenas encendido de plasma. -->
        <button class="capa4" aria-current={juego.capa === 'capa4' ? 'page' : undefined} onclick={() => (juego.capa = 'capa4')}>
          <svg viewBox="-12 -12 24 24" aria-hidden="true">
            <circle r="9.5" fill="#0d0c14" stroke="#26232f" stroke-width="0.8" />
            <circle class="plasma-borde" r="9.5" fill="none" stroke="#e8e0ff" stroke-width="0.9" />
          </svg>
          <span>{txt.capas.capa4}</span>
        </button>
      {/if}
      {#if juego.vistos.capa5}
        <!-- La Capa 5 como silueta: la sombra del agujero negro con su anillo de luz. -->
        <button class="capa5" aria-current={juego.capa === 'capa5' ? 'page' : undefined} onclick={() => (juego.capa = 'capa5')}>
          <svg viewBox="-12 -12 24 24" aria-hidden="true">
            <ellipse rx="11" ry="2.6" fill="none" stroke="var(--c)" stroke-width="1.1" opacity="0.6" />
            <circle r="6.4" fill="#000" stroke="var(--c)" stroke-width="1.1" />
            <path d="M-11 0A11 2.6 0 0 0 11 0" fill="none" stroke="var(--c)" stroke-width="1.6" />
          </svg>
          <span>{txt.capas.capa5}</span>
        </button>
      {/if}
      <!-- Bloque 10: no es una capa sino de todas; va abajo, separada por una línea. Ícono: dos engranajes de cristal. -->
      <button class="auto" data-guia="c2_automat" aria-current={juego.capa === 'automatizacion' ? 'page' : undefined} onclick={() => (juego.capa = 'automatizacion')}>
        <svg viewBox="-12 -12 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round">
          <path d="M-3.5-10.5h3l.6 2.4 2 1.2 2.4-.7 1.5 2.6-1.8 1.7v2.3l1.8 1.7-1.5 2.6-2.4-.7-2 1.2-.6 2.4h-3l-.6-2.4-2-1.2-2.4.7-1.5-2.6 1.8-1.7v-2.3l-1.8-1.7 1.5-2.6 2.4.7 2-1.2Z" />
          <circle cx="-2" cy="-3" r="2.6" />
          <path d="M6 4.5l1.6 1.6 2.2-.2.3 2.2 1.6 1.6-1.6 1.6-.3 2.2-2.2-.2L6 15l-1.6-1.6-2.2.2-.3-2.2-1.6-1.6 1.6-1.6.3-2.2 2.2.2Z" transform="scale(.75) translate(4 -2)" />
        </svg>
        <span>{txt.capas.automatizacion}</span>
      </button>
    </nav>
  </div>
{/if}

<style>
  /* Estética helada (SPEC_CAPA1 §11): azul noche casi negro, blancos fríos, cian tenue; facetas de 60° con aristas finas.
     El hielo es textura (líneas de grieta), no desenfoque. */
  /* Barra de capas: es de todo el juego (va a tener todas las capas), así que es neutra y no es una caja: queda sobre el
     mismo fondo de la pantalla, con apenas una sombra que sale del borde y se desvanece arriba, abajo y a la derecha.
     La personalidad está en cada ícono: el de cada capa con su estética y su color; la activa se enciende con ese color,
     un resplandor y una marca corta a la izquierda. */
  .capas {
    position: fixed; left: 0; top: 50%; translate: 0 -50%; z-index: 5; display: grid; gap: 0.25rem; padding: 1.5rem 0;
    background: linear-gradient(to right, rgb(4 5 10 / 0.6), transparent);
    mask: linear-gradient(transparent, #000 1.5rem, #000 calc(100% - 1.5rem), transparent);
  }
  .capas button {
    --c: var(--acento, var(--ambar));
    position: relative; display: grid; justify-items: center; align-content: center; gap: 0.3rem; width: 5.25rem; min-height: 4.5rem; padding: 0.5rem 0; letter-spacing: -0.015em; /* «Automatización» en un renglón */
    border: 0; background: none; color: var(--apagado); font: inherit; font-size: 0.6875rem; line-height: 1.1; text-align: center; cursor: var(--mano, pointer);
    transition: color 0.3s;
  }
  .capas .cristal { --c: var(--hielo); }
  .capas .auto { --c: var(--tinta); }
  .capas .motor { --c: var(--br-7, #ff8a3d); }
  .capas .capa4 { --c: #d8ccff; }
  .capas .capa5 { --c: #ffc48a; }
  .capas { transition: opacity 1s; }
  .capas.escondida { opacity: 0; visibility: hidden; }
  .capas .brasa { filter: drop-shadow(0 0 1.5px var(--br-6, #ff5a1f)); animation: brasa 4.5s ease-in-out infinite alternate; }
  @keyframes brasa { from { opacity: 0.35; } to { opacity: 0.95; } }
  .quieto .capas .brasa { animation: none; opacity: 0.7; }
  .capas .capa4 svg { filter: none; opacity: 1; }
  .capas .plasma-borde { filter: drop-shadow(0 0 1.5px #b9a4ff); animation: brasa 5.5s ease-in-out infinite alternate; }
  .quieto .capas .plasma-borde { animation: none; opacity: 0.7; }
  .capas .auto { margin-top: 0.5rem; }
  .capas .auto::before { content: ''; position: absolute; top: -0.375rem; left: 50%; width: 1.5rem; height: 1px; translate: -50%; background: var(--borde); }
  /* Automatización: de todo el juego, neutra como esta barra (fondo de la página, líneas de 1 px); sin escarcha. */
  .automat { position: fixed; inset: 0; z-index: 4; display: grid; padding: 2rem 2rem 2rem 7rem; overflow: hidden; color: var(--tinta); background: var(--fondo); animation: entrar 0.3s ease-out; }
  .capas svg { width: 2.25rem; height: 2.25rem; overflow: visible; filter: saturate(0.55) brightness(0.8); opacity: 0.75; transition: filter 0.3s, opacity 0.3s, scale 0.3s; }
  .capas button:hover svg, .capas button:focus-visible svg { filter: saturate(0.7); opacity: 1; }
  .capas button:hover, .capas button:focus-visible { color: var(--tenue); }
  .capas [aria-current] {
    color: var(--c); font-weight: 600;
    background: radial-gradient(60% 55% at 50% 38%, color-mix(in srgb, var(--c) 18%, transparent), transparent 75%);
  }
  .capas [aria-current]::after {
    content: ''; position: absolute; left: 0; top: 50%; width: 2px; height: 1.75rem; translate: 0 -50%; border-radius: 0 2px 2px 0;
    background: var(--c); box-shadow: 0 0 0.5rem var(--c);
  }
  .capas [aria-current] svg { filter: drop-shadow(0 0 0.45rem color-mix(in srgb, var(--c) 70%, transparent)); opacity: 1; scale: 1.08; }
  /* 1em = una unidad del viewBox del ícono (24 por lado): los fotogramas quedan sin var() y se componen solos. */
  .capas .icono { position: relative; display: block; width: 2.25rem; height: 2.25rem; font-size: calc(2.25rem / 24); }
  .capas .granos { position: absolute; inset: 0; opacity: 0.6; transition: opacity 0.3s; }
  .capas [aria-current] .granos, .capas button:hover .granos { opacity: 1; }
  .capas .grano {
    position: absolute; left: calc(var(--x) * 1em); top: calc(var(--y) * 1em); width: calc(var(--l) * 1em); height: calc(var(--l) * 1em);
    background: var(--acento, var(--ambar)); animation: grano 3.2s ease-in infinite;
  }
  .capas .grano.tenue { background: color-mix(in srgb, var(--acento, var(--ambar)) 60%, transparent); }
  .capas .grano + .grano { animation-delay: 1.4s; }
  .capas .destello { opacity: 0; }
  .capas [aria-current] .destello { animation: destello 5s ease-in-out infinite; }
  @keyframes grano { from { transform: translateY(-2em); opacity: 0; } 30% { opacity: 1; } 80%, to { transform: translateY(6em); opacity: 0; } }
  @keyframes destello { 0%, 70%, 100% { opacity: 0; } 82% { opacity: 0.9; } }
  /* Reducir movimiento: nada se mueve. Reducir destellos: el destello del cristal queda fijo (no titila). */
  .quieto .capas .grano { animation: none; }
  :is(.quieto, .calma) .capas [aria-current] .destello { animation: none; opacity: 0.6; }
  /* C13, Capa 3 próximamente: el azul helado de Cristalización con un resplandor tenue de brasas desde abajo, grietas
     apenas encendidas y chispas que suben despacio (solo transform y opacidad). */
  .proxima {
    position: fixed; inset: 0; z-index: 4; display: grid; place-content: center; justify-items: center; gap: 0.75rem;
    padding: 2rem 2rem 2rem 7rem; overflow: hidden; color: var(--escarcha); text-align: center; animation: entrar 1.2s ease-out;
    background:
      radial-gradient(70% 45% at 50% 105%, color-mix(in srgb, var(--br-6, #ff6020) 22%, transparent), transparent 70%),
      radial-gradient(40% 30% at 30% 100%, color-mix(in srgb, var(--br-6, #ff3c1e) 12%, transparent), transparent 70%),
      radial-gradient(45% 35% at 72% 100%, color-mix(in srgb, var(--br-7, #ff963c) 10%, transparent), transparent 70%),
      var(--tex-escarcha),
      radial-gradient(120% 80% at 50% 0%, var(--fr-1, #0f1d33), var(--noche) 70%);
  }
  .cierre {
    --f: 1.25rem; --grieta: var(--tex-grietas); --luz: radial-gradient(90% 60% at 50% 115%, color-mix(in srgb, var(--br-6, #ff6e28) 20%, transparent), transparent 70%);
    display: grid; justify-items: center; gap: 0.5rem; width: min(100%, 30rem); padding: 2.25rem 2rem 2rem;
  }
  .proxima h1 { margin: 0; font-size: clamp(2.5rem, 7vw, 4.5rem); line-height: 1; color: var(--escarcha); text-shadow: 0 0.2em 1.2em color-mix(in srgb, var(--br-6, #ff6e28) 25%, transparent); }
  .proxima p { margin: 0; font-size: 1.125rem; color: var(--ce-8, #e8b48f); }
  .proxima .lema { font-size: 1rem; color: var(--tenue); text-wrap: balance; }
  .cierre { max-height: 100%; overflow-y: auto; }
  .resumen { display: flex; gap: 1rem; align-items: center; width: 100%; margin-top: 0.5rem; text-align: left; }
  .resumen img { width: min(9rem, 28vw); aspect-ratio: 1080 / 1350; object-fit: cover; flex: none; border: 1px solid var(--borde); }
  .resumen dl { display: grid; gap: 0.25rem; margin: 0; flex: 1; font-size: 0.875rem; }
  .resumen dl div { display: flex; justify-content: space-between; gap: 0.75rem; }
  .resumen dt { color: var(--tenue); }
  .resumen dt, .resumen dd { font-size: 0.875rem; line-height: 1.3; }
  .resumen dd { margin: 0; color: var(--escarcha); font-weight: 600; text-align: right; }
  /* Capa 4 próximamente: casi negro, con un círculo de plasma (blanco caliente que pasa a violeta) detrás de la placa. */
  .plasma { background: radial-gradient(70% 55% at 50% 45%, rgb(120 90 220 / 0.16), transparent 70%), radial-gradient(120% 80% at 50% 0%, #120f1f, #05040a 70%); }
  .plasma h1 { color: #f4f1ff; text-shadow: 0 0.2em 1.2em rgb(185 164 255 / 0.35); }
  .plasma p { color: #d8ccff; }
  .plasma .resumen dd { color: #f4f1ff; white-space: nowrap; }
  .plasma .cierre { --luz: radial-gradient(90% 60% at 50% 115%, rgb(185 164 255 / 0.18), transparent 70%); }
  /* Capa 5 próximamente: el agujero negro a la izquierda (en vertical, arriba) y el resumen al lado, sin placa. */
  .agujero { background: #000; justify-content: end; padding-right: clamp(2rem, 7vw, 8rem); }
  .agujero .cierre { position: relative; padding: 0; }
  .agujero h1 { color: #f4f4f1; text-shadow: none; }
  .agujero p, .agujero .resumen dd { color: #f4f4f1; }
  .agujero .resumen dd { white-space: nowrap; }
  .agujero .lema, .agujero .resumen dt { color: #a9a9a4; }
  .circulo {
    position: absolute; left: 50%; top: 50%; width: min(80vmin, 44rem); aspect-ratio: 1; translate: -50% -50%; border-radius: 50%; pointer-events: none;
    background: radial-gradient(circle, transparent 66%, color-mix(in srgb, var(--ce-10, #fff6de) 22%, transparent) 69%, rgb(185 164 255 / 0.28) 70.5%, rgb(90 44 160 / 0.12) 73%, transparent 76%);
  }
  .grietas { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; stroke: var(--br-7, #ff7a2e); stroke-width: 0.25; opacity: 0.12; filter: drop-shadow(0 0 2px var(--br-6, #ff5a1f)); }
  .chispas { position: absolute; inset: 0; pointer-events: none; }
  .chispas i {
    position: absolute; bottom: -1rem; width: 3px; height: 3px; border-radius: 50%; background: var(--br-8, #ffb067); box-shadow: 0 0 4px var(--br-6, #ff6a2a);
    opacity: 0; animation: chispa var(--v) var(--d) linear infinite; will-change: transform, opacity;
  }
  @keyframes chispa {
    0% { transform: translate(0, 0); opacity: 0; }
    15% { opacity: 0.7; }
    70% { opacity: 0.35; }
    100% { transform: translate(var(--x), -70vh); opacity: 0; }
  }
  /* Reducir destellos: menos chispas y más lentas (el brillo cambia en segundos, no en fracciones). Reducir movimiento: ninguna. */
  .calma .chispas i:nth-child(2n) { display: none; }
  .calma .chispas i { animation-duration: calc(var(--v) * 1.5); }
  .quieto .chispas { display: none; }
  .quieto .proxima { animation: none; }

  .pantalla svg { fill: none; stroke: currentColor; stroke-width: 1.25; stroke-linejoin: round; }
  /* Hay una reliquia para elegir. */
  .punto { display: inline-block; width: 0.4rem; height: 0.4rem; margin-left: 0.35rem; vertical-align: super; background: var(--acento, var(--ambar)); rotate: 45deg; }
  .capas .punto { position: absolute; right: 0.9rem; top: 0.55rem; margin: 0; }

  .cristalizacion {
    position: fixed; inset: 0; z-index: 4; display: grid; grid-template-rows: auto auto 1fr; overflow-y: auto;
    padding: 2rem 2rem 2rem 7rem; color: var(--escarcha);
    background:
      linear-gradient(60deg, transparent calc(50% - 0.5px), color-mix(in srgb, var(--fr-9, #9fe3f5) 5%, transparent) 50%, transparent calc(50% + 0.5px)) 0 0 / 34rem 58.9rem,
      linear-gradient(-60deg, transparent calc(50% - 0.5px), color-mix(in srgb, var(--fr-9, #9fe3f5) 3.5%, transparent) 50%, transparent calc(50% + 0.5px)) 9rem 0 / 46rem 79.7rem,
      radial-gradient(120% 80% at 50% 0%, var(--fr-1, #0a1322), var(--noche) 70%);
    animation: entrar 0.3s ease-out;
  }
  /* Pantalla fija (CLAUDE.md): ninguna pantalla de sistema scrollea; cada una se acomoda al alto que queda. */
  :global(:root.cielo) .cristalizacion { background: var(--c4-fondo); }
  .cristalizacion.fija { overflow: hidden; grid-template-rows: auto auto minmax(0, 1fr); grid-template-columns: minmax(0, 1fr); }
  /* Primera vez: la cámara cae desde la Arena. */
  .cristalizacion.llega { animation: caer 1.1s cubic-bezier(0.2, 0.8, 0.2, 1); }
  @keyframes entrar { from { opacity: 0; } }
  @keyframes caer { from { opacity: 0; transform: translateY(35vh); } }
  .quieto .cristalizacion.llega { animation: entrar 0.6s ease-out; }

  .cristalizacion > :global(:not(.escarcha)) { position: relative; }
  .contadores { display: flex; flex-wrap: wrap; align-items: end; gap: 0.5rem 3rem; margin: 0; }
  .principal { display: flex; align-items: center; gap: 0.75rem; }
  .porSeg { display: block; font-size: 0.8125rem; color: var(--tenue); }
  .emblema { width: 3.25rem; height: 3.25rem; flex: none; overflow: visible; filter: drop-shadow(0 0 0.3rem color-mix(in srgb, var(--fr-9, #9fe3f5) 30%, transparent)); }
  .emblema .destello { animation: destello 6s ease-in-out infinite; }
  :is(.quieto, .calma) .emblema .destello { animation: none; opacity: 0.6; }
  dt { font-size: 0.875rem; color: var(--tenue); }
  dd { margin: 0.125rem 0 0; font-size: 1.5rem; font-weight: 600; line-height: 1; letter-spacing: -0.02em; }
  .cristales { font-size: clamp(2.5rem, 4vw, 3.75rem); letter-spacing: -0.03em; color: var(--hielo); }

  .sistemas { margin-top: 1.75rem; }
  .barra { display: grid; gap: 0.4rem; min-width: 0; }
  /* Con la tira de conexiones (Capa 3), las pestañas suben un poco: la pantalla no pierde alto. */
  @media (min-width: 761px) { .con-tira .sistemas { margin-top: 1rem; } }

  .pantalla { position: relative; display: grid; place-content: center; justify-items: center; gap: 0.5rem; min-height: 16rem; text-align: center; animation: entrar 0.3s ease-out; }
  .pantalla svg { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: min(24rem, 70vmin); color: color-mix(in srgb, var(--fr-9, #9fe3f5) 10%, transparent); stroke-width: 0.5; }
  h1 { margin: 0; font-size: clamp(2rem, 5vw, 3.25rem); font-weight: 300; letter-spacing: -0.02em; }
  p { margin: 0; color: var(--tenue); }
  .intro { grid-row: 2 / -1; gap: 0.75rem; }
  .intro p { font-size: 1.125rem; color: var(--escarcha); text-wrap: balance; }
  .intro p, .intro button { animation: entrar 0.8s calc(0.9s + var(--i) * 0.7s) ease-out backwards; }
  .quieto .intro :is(p, button) { animation-delay: 0s; }
  .intro button { margin-top: 1.25rem; min-width: 10rem; min-height: 2.75rem; font-size: 1.0625rem; font-weight: 600; }

  /* Vertical (móvil, tablet): la barra de capas va a la esquina de arriba de la región de la pila, que la pila redonda deja libre. */
  /* Vertical (celular, tablet): la barra de capas pasa abajo, de lado a lado, como la navegación de un juego de celular.
     --nav (index.html) es su alto: la hoja de la tienda y las pantallas de la Capa 2 terminan arriba de ella. */
  @media (orientation: portrait) and (max-width: 1100px) {
    .capas {
      top: auto; bottom: 0; left: 0; right: 0; translate: none; display: flex; gap: 0; padding: 0 0.5rem env(safe-area-inset-bottom);
      height: var(--nav); box-sizing: border-box; border-top: 1px solid var(--borde); mask: none;
      background: linear-gradient(rgb(6 8 16 / 0.97), rgb(3 4 9 / 0.99));
    }
    .capas button { flex: 1; width: auto; min-height: 0; gap: 0.2rem; padding: 0.4rem 0.25rem; font-size: 0.6875rem; }
    .capas svg { width: 1.625rem; height: 1.625rem; }
    .capas .icono { width: 1.625rem; height: 1.625rem; font-size: calc(1.625rem / 24); }
    /* La activa: la marca pasa al borde de arriba. */
    .capas [aria-current]::after { left: 50%; top: -1px; width: 1.75rem; height: 2px; translate: -50% 0; border-radius: 0 0 2px 2px; }
    .capas [aria-current] { background: radial-gradient(55% 70% at 50% 0%, color-mix(in srgb, var(--c) 16%, transparent), transparent 80%); }
    .capas .auto { margin: 0; }
    .capas .auto::before { top: 50%; left: 0; width: 1px; height: 1.5rem; translate: 0 -50%; }
    .capas .punto { right: calc(50% - 1.4rem); top: 0.45rem; }
    /* Los contadores en dos columnas: los Cristales grandes a la izquierda, el resto en renglones chicos a la derecha. */
    .contadores { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 0 1rem; }
    .contadores > div:not(.principal) { grid-column: 2; display: flex; justify-content: end; align-items: baseline; gap: 0.4rem; white-space: nowrap; }
    .principal { grid-row: 1 / span 3; gap: 0.5rem; }
    .contadores > div:not(.principal) dt { font-size: 0.75rem; }
    .contadores > div:not(.principal) dd { font-size: 0.9375rem; }
    .emblema { width: 2.25rem; height: 2.25rem; }
    .cristales { font-size: 2.125rem; }
    .sistemas { margin-top: 0.75rem; }
    /* Arriba, la fila de íconos de App.svelte; abajo, la barra. */
    .cristalizacion, .automat, .proxima { padding: 3.5rem 1rem calc(var(--nav) + 0.75rem); }
    .agujero { place-content: end center; }
  }
  /* Celulares bajos (360×640): la cabecera más chica, para que cada pantalla tenga lugar. */
  @media (orientation: portrait) and (max-width: 1100px) and (max-height: 720px) {
    .cristalizacion, .automat, .proxima { padding-top: 3.1rem; }
    .cristales { font-size: 1.625rem; }
    .emblema { width: 1.75rem; height: 1.75rem; }
    .contadores > div:not(.principal) dt { font-size: 0.6875rem; }
    .contadores > div:not(.principal) dd { font-size: 0.8125rem; }
    .contadores dt { font-size: 0.75rem; }
    .sistemas { margin-top: 0.4rem; }
    /* La placa de la Capa 3 (con la Fundición en la beta) entera, sin cortar los botones: sin la miniatura ni el lema.
       La de la Capa 4 es más corta y entra con los dos. */
    .proxima:not(.plasma) .cierre { gap: 0.4rem; padding: 1.25rem 1rem; }
    .proxima:not(.plasma) h1 { font-size: 2.25rem; }
    .proxima:not(.plasma) :is(.lema, .resumen img) { display: none; }
    .proxima:not(.plasma) .resumen { margin-top: 0; }
  }
</style>
