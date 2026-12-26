<script lang="ts">
  // Correcciones Capa 2, bloque 10: el panel de Automatización. Organizado como los autocompradores de Antimatter Dimensions
  // (una fila por autocomprador con su interruptor y sus ajustes; los reinicios aparte). Estética neutra, como la barra de
  // capas (es de todo el juego); cada fila lleva el detalle de lo que automatiza: los de la Arena su color y su ícono, el
  // Infinito y sus reliquias el hielo de la Cristalización.
  // Una pestaña por capa, las de Logros (PestanasCapa); en cada una, los grupos de automatCapas.ts en dos columnas.
  // Aparecen los que el jugador tiene, más el siguiente de la capa como silueta. Pantalla fija: solo scrollea cada lista.
  import { flip } from 'svelte/animate'
  import {
    AUTOS_BETA, CFG1, CFG3, COMPRAS_AUTO, limitarTermostato, HITOS, MODOS, brasasAlFundir, esquirlasAlRomper, cristalesAlInfinito, encenderTodo, esPlaneta, fusionAutomatica, fusionInfinito, infinitoRoto, relicarioFuego,
    type Automat, type Cantidad, type Hito, type Regla,
  } from '../core'
  import { txt } from '../strings'
  import IconoTipo from './IconoTipo.svelte'
  import { formato } from './formato'
  import { leerLog10 } from './numeroTexto'
  import Decimal from 'break_infinity.js'
  import { juego, nombreAuto } from './juego.svelte'
  import { ajustes, quieto } from './ajustes.svelte'
  import { gruposVisibles, tieneAuto } from './automatCapas'
  import type { CapaId } from './logros'
  import PestanasCapa, { pestanaVisible, pestanasDeCapas } from './PestanasCapa.svelte'

  const a = txt.automat
  const rr = txt.cristal.relicario
  const s = $derived(juego.s)
  const CANTIDADES: Cantidad[] = [1, 10, 0]
  const MAX_S = 3600 // tope de los campos de segundos: cosmético, la economía acepta cualquiera
  const COLOR: Record<string, string> = {
    caudal: 'var(--tinta)', ambar: 'var(--ambar)', coral: 'var(--coral)', jade: 'var(--jade)', violeta: 'var(--violeta)',
    cascada: 'var(--acento, var(--ambar))', mutaciones: 'var(--acento, var(--ambar))', compresion_auto: 'var(--tinta)', infinito: 'var(--hielo)', escarcha: 'var(--hielo)', escarcha_mejoras: 'var(--hielo)',
    fundicion: '#ff8a3d', // la brasa de la llama de la Red
    estratos_perm: 'var(--hielo)', estratos_pres: 'var(--acento, var(--ambar))', // la gema de hielo y la placa de prensa de la ficha
    termostato: 'var(--hielo)', // Enfriar
    lupa: '#ffd59a', // el vidrio
    colapso: '#fff1e6', orbitas: '#fff1e6', vacio: '#fff1e6', suelta: '#fff1e6', papel: '#fff1e6', antiarena: '#fff1e6', seguimiento: '#fff1e6', nebulosa: '#fff1e6', elementos: '#fff1e6', // la estrella
  }

  const beta = true // desde la 2.0 la Capa 3 es pública
  // "Configurar" de la nota de la primera reliquia automática: abre en la pestaña de la Cristalización.
  if (juego.irReliquia) ajustes.pestanaAutomat = 'cristalizacion'
  const pestanas = $derived(pestanasDeCapas(s, beta))
  const activa = $derived(pestanaVisible(pestanas, ajustes.pestanaAutomat) as CapaId)
  const columnas = $derived(gruposVisibles(s, beta, activa))
  const tiene = (k: string) => tieneAuto(s, beta, k)
  const POR_MEMORIA: Record<string, number> = { cascada: 2, mutaciones: 3, infinito: 4 }
  // Los de la Capa 3 se abren con su hito de Fundición (core/hitos.ts).
  const HITO_DE: Record<string, Hito> = { red: 'red_auto', estratos_perm: 'estratos_auto', estratos_pres: 'estratos_auto', escarcha_mejoras: 'escarcha_auto', fundicion: 'fundicion_auto', termostato: 'termostato', lupa: 'lupa_auto', bifurcaciones: 'bifurcaciones_auto' }
  const desbloqueo = (k: string) => (beta && k in HITO_DE ? a.fundiciones(HITOS[HITO_DE[k]]) : k === 'fundicion' ? a.memoriaEterna : k === 'escarcha' ? a.deshielo : k === 'escarcha_mejoras' ? a.deshieloFuego : k in POR_MEMORIA ? a.memoria(POR_MEMORIA[k]) : a.bloqueado(CFG1.autocompradores[k]))

  const alternar = (k: string) => (juego.s = { ...juego.s, auto: { ...juego.s.auto, [k]: !juego.s.auto[k] } })
  const automat = (cambio: Partial<Automat>) => (juego.s = { ...juego.s, automat: { ...juego.s.automat, ...cambio } })
  const regla = (cambio: Partial<Regla>) => (juego.s = { ...juego.s, relicario: { ...juego.s.relicario, regla: { ...juego.s.relicario.regla, ...cambio } } })
  // Capa 4: los tipos que ya son planetas no se ordenan (quedan al final).
  const orden = $derived(s.relicario.regla.orden.filter((t) => !esPlaneta(s, t)))
  const subir = (i: number) => { const o = [...orden]; [o[i - 1], o[i]] = [o[i], o[i - 1]]; regla({ orden: [...o, ...s.relicario.regla.orden.filter((t) => esPlaneta(s, t))] }) }
  /** Un número de un campo: entero entre min y MAX_S; vacío o inválido, el mínimo. */
  const num = (e: Event, min: number) => Math.min(MAX_S, Math.max(min, Math.floor(Number((e.currentTarget as HTMLInputElement).value)) || min))
  const nombreTipo = (t: string) => rr.tipos[t]?.[0] ?? t
  /** El ×N de la Fundición: con coma o punto; vacío, inválido o menos de 1, ×1. */
  const factor = (e: Event) => Math.max(1, Number((e.currentTarget as HTMLInputElement).value.replace(',', '.')) || 1)
  const verFactor = (x: number) => x.toLocaleString(txt.locale, { maximumFractionDigits: 3, useGrouping: false })
  /** Lo que se está escribiendo en los campos del Infinito (sin escribir: undefined, se muestra el valor guardado). */
  let textos = $state<Record<string, string | undefined>>({})
  // "Configurar" de la nota de la primera reliquia automática: abre en su regla.
  $effect(() => {
    if (!juego.irReliquia) return
    juego.irReliquia = false
    document.getElementById('regla-reliquia')?.scrollIntoView({ block: 'center' })
  })
</script>

{#snippet interruptor(k: string)}
  <button class="interruptor" role="switch" aria-checked={s.auto[k]} aria-label={a.interruptor(nombreAuto(k))} onclick={() => alternar(k)}>
    <span>{s.auto[k] ? txt.auto : txt.manual}</span>
  </button>
{/snippet}

{#snippet marca(k: string)}
  {#if k === 'cascada' || k === 'mutaciones'}<span class="ic"><IconoTipo tipo={k} /></span>
  {:else if k === 'escarcha'}<svg class="cristal" viewBox="-8 -8 16 16" aria-hidden="true"><path d="M0-7V7M-6-3.5 6 3.5M-6 3.5 6-3.5M0-7-1.5-5.5M0-7 1.5-5.5M0 7-1.5 5.5M0 7 1.5 5.5" /></svg>
  {:else if k === 'infinito'}<svg class="cristal" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-11 5.5-6V6L0 11-5.5 6V-6ZM0-3.5V11M0-11-5.5-6 0-3.5 5.5-6" /></svg>
  {:else}<i class="muestra" aria-hidden="true"></i>{/if}
{/snippet}

<section class="automat" aria-labelledby="automat-titulo">
  <header class="cabeza">
    <h1 id="automat-titulo">{a.titulo}</h1>
    <div class="todos">
      <button onclick={() => (juego.s = encenderTodo(juego.s, true, beta))}>{a.encender}</button>
      <button onclick={() => (juego.s = encenderTodo(juego.s, false, beta))}>{a.apagar}</button>
    </div>
  </header>

  <div class="pestanas"><PestanasCapa {pestanas} {activa} elegir={(id) => (ajustes.pestanaAutomat = id)} /></div>

  {#key activa}
  <div class="columnas" class:quieto={quieto()} role="tabpanel" aria-label={txt.logros.capas[activa]} data-capa={activa}>
    {#each columnas as col, ci (ci)}
      <div class="columna">
        {#each col as g (g.id)}
          <section class="grupo" aria-labelledby="grupo-{g.id}" data-grupo={g.id}>
            <h2 id="grupo-{g.id}">{a.grupos[g.id]}</h2>
            <ul>
              {#each g.autos as k (k)}
                {@const si = tiene(k)}
                {#if k === 'regla'}
                  <li class="reinicio hielo" id="regla-reliquia" data-auto="regla" style:--c="var(--hielo)">
                    <div class="arriba"><b>{@render marca('regla')}{a.reliquia}</b></div>
                    {#if relicarioFuego(s)}
                    <small class="nota">{a.reliquiaFuego}</small>
                    {:else}
                    <div class="modos" role="radiogroup" aria-label={rr.regla.titulo}>
                      {#each MODOS as m (m)}
                        <label><input type="radio" name="regla" checked={s.relicario.regla.modo === m} onchange={() => regla({ modo: m })} />{rr.regla.modos[m]}</label>
                      {/each}
                    </div>
                    {#if s.relicario.regla.modo === 'fijo' || s.relicario.regla.modo === 'prioridad'}
                      <ol class="orden" aria-label={rr.regla.orden}>
                        {#each orden as t, i (t)}
                          <li animate:flip={{ duration: 200 }}><span class="ic"><IconoTipo tipo={t} /></span>{nombreTipo(t)}{#if i}<button onclick={() => subir(i)} aria-label={rr.regla.subir(nombreTipo(t))}>↑</button>{/if}</li>
                        {/each}
                      </ol>
                    {/if}
                    <label><input type="checkbox" checked={s.relicario.regla.fusionar} disabled={!fusionAutomatica(s)} onchange={(e) => regla({ fusionar: e.currentTarget.checked })} />{rr.regla.fusionar}</label>
                    <label><input type="checkbox" checked={s.relicario.regla.equipar} onchange={(e) => regla({ equipar: e.currentTarget.checked })} />{rr.regla.equipar}</label>
                    <small class="nota">{rr.regla.nota}</small>
                    {/if}
                  </li>
                {:else if COMPRAS_AUTO.includes(k) || (AUTOS_BETA.includes(k) && k !== 'termostato')}
                  <li class="fila" data-auto={k} class:silueta={!si} class:apagado={si && !s.auto[k]} style:--c={COLOR[k]}>
                    <div class="nombre">
                      {@render marca(k)}
                      <div><b>{nombreAuto(k)}</b>{#if !si}<small>{desbloqueo(k)}</small>{:else if a.que[k]}<small>{a.que[k]}</small>{/if}</div>
                    </div>
                    {#if si && AUTOS_BETA.includes(k)}
                      {@render interruptor(k)}
                    {:else if si}
                      <label class="campo">{a.cada}
                        <input type="number" inputmode="numeric" min={CFG1.automatizacion.intervalo_s} max={MAX_S} value={s.automat.intervalo[k]}
                          onchange={(e) => automat({ intervalo: { ...juego.s.automat.intervalo, [k]: num(e, CFG1.automatizacion.intervalo_s) } })} />{a.seg}
                      </label>
                      <div class="cantidad" role="radiogroup" aria-label="{a.cantidad} · {nombreAuto(k)}">
                        {#each CANTIDADES as c (c)}
                          <button role="radio" aria-checked={s.automat.cantidad[k] === c} onclick={() => automat({ cantidad: { ...juego.s.automat.cantidad, [k]: c } })}>{a.cantidades[c]}</button>
                        {/each}
                      </div>
                      {@render interruptor(k)}
                    {/if}
                  </li>
                {:else}
                  <li class="reinicio" data-auto={k} class:hielo={k === 'infinito' || k === 'escarcha'} class:silueta={!si} class:apagado={si && !s.auto[k]} style:--c={COLOR[k]}>
                    <div class="arriba">
                      <b>{@render marca(k)}{nombreAuto(k)}</b>
                      {#if si}{@render interruptor(k)}{:else}<small>{desbloqueo(k)}</small>{/if}
                    </div>
                    {#if si && k === 'compresion_auto'}
                      <div class="modos" role="radiogroup" aria-label="{a.condicion} · {nombreAuto(k)}">
                        {#each Object.keys(a.compresion) as m (m)}
                          <label><input type="radio" name="comp" checked={s.automat.compresion.modo === m} onchange={() => automat({ compresion: { ...juego.s.automat.compresion, modo: m as Automat['compresion']['modo'] } })} />{a.compresion[m]}</label>
                        {/each}
                      </div>
                      {#if s.automat.compresion.modo === 'esperar'}
                        <label class="campo">{a.esperar}
                          <input type="number" inputmode="numeric" min="0" max={MAX_S} value={s.automat.compresion.segundos}
                            onchange={(e) => automat({ compresion: { ...juego.s.automat.compresion, segundos: num(e, 0) } })} />{a.seg}
                        </label>
                      {/if}
                    {:else if si && k === 'escarcha'}
                      <small class="nota">{a.escarchaNota(txt.cristal.cuantasEsquirlas(String(esquirlasAlRomper(s))))}</small>
                    {:else if si && k === 'termostato'}
                      {@const th = s.automat.termostato}
                      <!-- Pulido (calor_temple.md 3): los umbrales, en fracción de la Temperatura de equilibrio. -->
                      {#each [['alto', a.termostatoEnfria], ['bajo', a.termostatoCalienta]] as [q, rot] (q)}
                        <label class="campo">{rot}
                          <input type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done" value={verFactor(th[q as 'alto' | 'bajo'])}
                            onchange={(e) => { const v = Number(e.currentTarget.value.replace(',', '.')); const t = juego.s.automat.termostato
                              automat({ termostato: Number.isFinite(v) ? limitarTermostato(q === 'alto' ? v : t.alto, q === 'bajo' ? v : t.bajo) : t })
                              e.currentTarget.value = verFactor(juego.s.automat.termostato[q as 'alto' | 'bajo']) }} />{a.delEquilibrio}
                        </label>
                      {/each}
                      <small class="nota">{a.termostatoNota(verFactor(CFG3.pulido.temperatura.alto), verFactor(CFG3.pulido.temperatura.bajo))}</small>
                    {:else if si && k === 'escarcha_mejoras'}
                      <small class="nota">{a.escarchaMejorasNota}</small>
                    {:else if si && k === 'fundicion'}
                      {@const fu = s.automat.fundicion}
                      <!-- Como el Infinito: siempre apenas llega; Fusión del Infinito lo mejora (multiplicar las Brasas totales ×N). -->
                      {#if fusionInfinito(s)}
                        <div class="modos" role="radiogroup" aria-label="{a.condicion} · {nombreAuto(k)}">
                          {#each Object.keys(a.fundicion) as m (m)}
                            <label><input type="radio" name="fund" checked={fu.modo === m} onchange={() => automat({ fundicion: { ...juego.s.automat.fundicion, modo: m as Automat['fundicion']['modo'] } })} />{a.fundicion[m]}</label>
                          {/each}
                        </div>
                        {#if fu.modo === 'multiplicar'}
                          <label class="campo">{a.brasasX}
                            <input type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done" value={verFactor(fu.x)}
                              onchange={(e) => { automat({ fundicion: { ...juego.s.automat.fundicion, x: factor(e) } }); e.currentTarget.value = verFactor(juego.s.automat.fundicion.x) }} />
                          </label>
                        {/if}
                      {/if}
                      <small class="nota">{#if !fusionInfinito(s)}{a.fundicionApenas} {/if}{a.fundicionDaria(txt.fuego.precio(brasasAlFundir(s)))}.{#if !fusionInfinito(s)} {a.fundicionMejora}{:else if fu.modo === 'multiplicar'}{' '}{a.fundicionNota(verFactor(fu.x))}{/if}</small>
                    {:else if si && k === 'orbitas'}<small class="nota">{a.orbitasNota}</small>
                    {:else if si && k === 'vacio'}<small class="nota">{a.vacioNota}</small>
                    {:else if si && k === 'suelta'}<small class="nota">{a.sueltaNota}</small>
                    {:else if si && k === 'papel'}<small class="nota">{a.papelNota}</small>
                    {:else if si && k === 'antiarena'}<small class="nota">{a.antiarenaNota}</small>
                    {:else if si && k === 'seguimiento'}<small class="nota">{a.seguimientoNota}</small>
                    {:else if si && k === 'nebulosa'}<small class="nota">{a.nebulosaNota}</small>
                    {:else if si && k === 'elementos'}<small class="nota">{a.elementosNota}</small>
                    {:else if si && k === 'colapso'}
                      {@const co = s.automat.colapso}
                      <div class="modos" role="radiogroup" aria-label="{a.condicion} · {nombreAuto(k)}">
                        {#each Object.keys(a.colapso) as m (m)}
                          <label><input type="radio" name="colapso" checked={co.modo === m} onchange={() => automat({ colapso: { ...juego.s.automat.colapso, modo: m as Automat['colapso']['modo'] } })} />{a.colapso[m]}</label>
                        {/each}
                      </div>
                      {#if co.modo === 'multiplicar'}
                        <label class="campo">{a.masaX}
                          <input type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done" value={verFactor(co.x)}
                            onchange={(e) => { automat({ colapso: { ...juego.s.automat.colapso, x: factor(e) } }); e.currentTarget.value = verFactor(juego.s.automat.colapso.x) }} />
                        </label>
                        <small class="nota">{a.colapsoNota(verFactor(co.x))}</small>
                      {/if}
                    {:else if si && k === 'infinito'}
                      {@const inf = s.automat.infinito}
                      <!-- Siempre apenas llega; Romper el Infinito lo mejora: en el óptimo (C6) o al dar X Cristales. -->
                      {#if infinitoRoto(s)}
                      <div class="modos" role="radiogroup" aria-label="{a.condicion} · {nombreAuto(k)}">
                        {#each Object.keys(a.infinito) as m (m)}
                          <label><input type="radio" name="inf" checked={inf.modo === m} onchange={() => automat({ infinito: { ...juego.s.automat.infinito, modo: m as Automat['infinito']['modo'] } })} />{a.infinito[m]}</label>
                        {/each}
                      </div>
                      {/if}
                      {#if infinitoRoto(s) && (inf.modo === 'cristales' || inf.modo === 'multiplicar')}
                        {@const campo = inf.modo === 'cristales' ? 'log10' : 'mult'}
                        {@const escrito = textos[campo]}
                        {@const leido = escrito === undefined ? inf[campo] : leerLog10(escrito)}
                        <!-- v1.0: acepta 1e12, 1E12, 1,5e30 o 1000000; en el celular abre el teclado con letras (por la e). Va en log10. -->
                        <label class="campo">{inf.modo === 'cristales' ? a.cristales : a.veces}
                          <input type="text" inputmode="text" autocapitalize="off" autocomplete="off" spellcheck="false" enterkeyhint="done"
                            aria-invalid={leido === null} value={escrito ?? formato(Decimal.pow10(inf[campo]))}
                            oninput={(e) => (textos = { ...textos, [campo]: e.currentTarget.value })}
                            onchange={(e) => { const l = leerLog10(e.currentTarget.value); if (l !== null) { automat({ infinito: { ...juego.s.automat.infinito, [campo]: Math.max(0, l) } }); textos = { ...textos, [campo]: undefined } } }} />
                          <span class="leido num" class:mal={leido === null}>{leido === null ? a.numeroMal : a.entendido(formato(Decimal.pow10(leido), false, 'cientifica'))}</span>
                        </label>
                      {/if}
                      <small class="nota">{#if !infinitoRoto(s)}{a.apenas} {/if}{a.daria(txt.cristal.ganados(formato(cristalesAlInfinito(s))).replace('+', ''))}.{#if !infinitoRoto(s)} {a.mejora}{:else if inf.modo === 'multiplicar'}{' '}{a.multiplicarNota(formato(Decimal.pow10(inf.mult)))}{/if}</small>
                    {/if}
                  </li>
                {/if}
              {/each}
            </ul>
          </section>
        {/each}
      </div>
    {/each}
  </div>
  {/key}
</section>

<style>
  /* Neutra, como la barra de capas y la Arena: fondo de la página, líneas de 1 px, sin cajas con relieve.
     El color de cada fila (--c) es el de lo que automatiza: la raya de la izquierda, el interruptor y lo elegido. */
  .automat { display: grid; grid-template-rows: auto auto minmax(0, 1fr); gap: 1rem; min-height: 0; height: 100%; }
  /* padding-right: el lugar de la fila de íconos de App.svelte (está en todas las capas). */
  .cabeza { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem 1.5rem; padding-right: 13rem; }
  h1 { margin: 0; font-size: clamp(1.75rem, 3.5vw, 2.5rem); font-weight: 300; letter-spacing: -0.02em; }
  .todos { display: flex; gap: 0.6rem; }
  .todos button {
    min-height: 2.75rem; padding: 0 1.25rem; border: 1px solid var(--borde); background: none; color: var(--tenue);
    font: inherit; font-size: 0.875rem; cursor: var(--mano, pointer); transition: color 0.15s, border-color 0.15s;
  }
  .todos button:hover, .todos button:focus-visible { color: var(--tinta); border-color: var(--tenue); }

  /* Las pestañas de Logros, sobre una línea que separa la capa de sus automáticos. */
  .pestanas { border-bottom: 1px solid var(--borde); }
  /* Escritorio: dos columnas del mismo ancho con los grupos de la capa; cada una scrollea sola si no entra. */
  .columnas { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem; min-height: 0; animation: aparecer 0.25s ease-out; }
  .columnas.quieto { animation: none; } /* Reducir destellos y ahorro de batería */
  @keyframes aparecer { from { opacity: 0; } }
  .columna { display: grid; align-content: start; gap: 1.4rem; min-height: 0; padding-right: 0.4rem; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
  .grupo { display: grid; gap: 0.55rem; }
  /* El nombre del sistema con una línea que sigue hasta el borde: cada grupo se lee como un bloque. */
  h2 { display: flex; align-items: center; gap: 0.75rem; margin: 0; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--tenue); }
  h2::after { content: ''; flex: 1; height: 1px; background: var(--borde); }
  ul { display: grid; gap: 0.5rem; margin: 0; padding: 0; list-style: none; }

  .fila, .reinicio { border: 1px solid var(--borde); border-left: 2px solid var(--c); }
  .fila { display: grid; grid-template-columns: minmax(0, 1fr) auto auto auto; align-items: center; gap: 0.5rem 1rem; padding: 0.5rem 0.9rem; }
  /* El interruptor siempre en la última columna: alineado con el de las tarjetas aunque la fila no tenga ajustes. */
  .fila .interruptor { grid-column: -2; }
  .nombre { display: flex; align-items: center; gap: 0.7rem; min-width: 0; }
  .nombre b, .arriba b { display: flex; align-items: center; gap: 0.6rem; font-weight: 600; color: var(--tinta); }
  .nombre small, .arriba small { display: block; font-size: 0.75rem; color: var(--tenue); line-height: 1.25; }
  .muestra { width: 0.6rem; height: 0.6rem; flex: none; background: var(--c); rotate: 45deg; }
  .ic { display: inline-grid; width: 1.25rem; height: 1.25rem; flex: none; color: var(--c); }
  .silueta { opacity: 0.45; filter: saturate(0); border-left-color: var(--borde); }
  .silueta b { color: var(--tenue); }
  .apagado { border-left-color: var(--borde); }

  .campo { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; font-size: 0.8125rem; color: var(--tenue); white-space: nowrap; }
  .leido { color: var(--hielo); }
  .leido.mal { color: var(--coral); white-space: normal; }
  .campo input[aria-invalid='true'] { border-color: var(--coral); }
  input[type='number'], input[type='text'] {
    width: 4.25rem; min-height: 2rem; padding: 0 0.5rem; border: 1px solid var(--borde); background: var(--fondo);
    color: var(--tinta); font: inherit; font-size: 0.875rem; font-variant-numeric: tabular-nums;
  }
  input[type='text'] { width: 7rem; }
  input:focus-visible { outline: 1px solid var(--c); }
  input[type='radio'], input[type='checkbox'] { accent-color: var(--c); }

  .cantidad { display: flex; border: 1px solid var(--borde); }
  .cantidad button { min-width: 2.6rem; min-height: 2rem; padding: 0 0.5rem; border: 0; background: none; color: var(--tenue); font: inherit; font-size: 0.8125rem; cursor: var(--mano, pointer); }
  .cantidad button + button { border-left: 1px solid var(--borde); }
  .cantidad [aria-checked='true'] { background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--tinta); font-weight: 600; }

  /* El interruptor: un riel con su punto y "auto" / "manual"; encendido, del color de lo que automatiza. */
  .interruptor {
    display: flex; align-items: center; gap: 0.45rem; min-width: 5.5rem; min-height: 2.75rem; padding: 0 0.25rem; border: 0; background: none;
    color: var(--apagado); font: inherit; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.06em; cursor: var(--mano, pointer);
  }
  .interruptor::before {
    content: ''; width: 1.9rem; height: 1rem; flex: none; border: 1px solid currentColor; border-radius: 1rem;
    background: radial-gradient(circle at 0.5rem 50%, currentColor 0.3rem, transparent 0.32rem) no-repeat; transition: background-position 0.2s;
  }
  .interruptor[aria-checked='true'] { color: var(--c); }
  .interruptor[aria-checked='true']::before { background-position: 0.9rem 0; }

  .reinicio { display: grid; gap: 0.6rem; padding: 0.5rem 0.9rem 0.8rem; }
  .arriba { min-height: 2.75rem; }
  .arriba { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
  .modos { display: flex; flex-wrap: wrap; gap: 0.35rem 1.1rem; }
  .reinicio label { display: flex; align-items: center; gap: 0.45rem; font-size: 0.875rem; color: var(--tenue); }
  .nota { font-size: 0.75rem; color: var(--apagado); }
  .orden { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; margin: 0; padding-left: 1.2rem; font-size: 0.875rem; }
  .orden li { display: flex; gap: 0.35rem; align-items: center; }
  .orden button { min-width: 2rem; min-height: 2rem; padding: 0 0.4rem; background: none; border: 1px solid var(--borde); color: var(--tinta); cursor: var(--mano, pointer); }

  /* El Infinito y sus reliquias, el detalle de la Cristalización: cristal de hielo, una luz fría arriba y líneas frías. */
  .cristal { width: 1.15rem; height: 1.15rem; flex: none; fill: color-mix(in srgb, var(--fr-9, #9fe3f5) 18%, transparent); stroke: var(--hielo); stroke-width: 1.3; stroke-linejoin: round; }
  .hielo { background: linear-gradient(170deg, color-mix(in srgb, var(--fr-9, #9fe3f5) 7%, transparent), transparent 40%); }

  /* Celular: los grupos de la capa uno debajo del otro, en una sola caja que scrollea. Controles de 44 px. */
  @media (max-width: 760px) {
    .automat { gap: 0.5rem; }
    .cabeza { padding-right: 0; gap: 0.5rem; }
    h1 { font-size: 1.5rem; }
    .todos { gap: 0.4rem; }
    .todos button { padding: 0 0.7rem; font-size: 0.8125rem; white-space: nowrap; }
    .columnas { display: flex; flex-direction: column; gap: 1.4rem; padding-right: 0.25rem; overflow-y: auto; overscroll-behavior: contain; }
    .columna { flex: none; overflow: visible; padding-right: 0; }
    input[type='number'], input[type='text'], .cantidad button, .orden button { min-height: 2.75rem; }
    .cantidad button { min-width: 2.75rem; }
    .orden button { min-width: 2.75rem; }
    .reinicio label { min-height: 2.75rem; }
    .reinicio { padding: 0.35rem 0.7rem 0.7rem; }
    .fila { grid-template-columns: minmax(0, 1fr) auto; padding: 0.4rem 0.7rem; gap: 0.3rem 0.6rem; }
    .fila .interruptor { grid-column: 2; grid-row: 1; justify-self: end; }
    .fila .cantidad { justify-self: end; }
    .nombre small { display: none; }
  }
</style>
