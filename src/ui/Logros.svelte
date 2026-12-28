<script lang="ts">
  // Pantalla de Logros (Pantalla.svelte): una pestaña por capa (PestanasCapa) y una grilla de tarjetas con la mini pila de
  // cada logro; en la de fuego, la pared de brasas (ParedBrasas). Y la notificación al conseguir uno.
  import { miniPila, paletaBase } from '../render/miniPilas'
  import { PALETAS, css } from '../render/paletas'
  import { txt } from '../strings'
  import { ajustes, quieto } from './ajustes.svelte'
  import { juego } from './juego.svelte'
  import { CAPAS, RECOMPENSA, RECOMPENSA_C3, SECRETOS, SECRETOS_C3, descLogro, nombreLogro, premioSecreto, secreto, type Cosmetico } from './logros'
  import { daLogro } from './recompensas'
  import IconoCapa from './IconoCapa.svelte'
  import Pantalla from './Pantalla.svelte'
  import ParedBrasas from '../capas/capa3/pantallas/ParedBrasas.svelte'
  import ParedEstrella from '../capas/capa4/pantallas/ParedEstrella.svelte'
  import PestanasCapa, { pestanaVisible, pestanasDeCapas } from './PestanasCapa.svelte'

  $effect.pre(() => paletaBase(ajustes.daltonismo))

  const nombre = nombreLogro
  const desc = descLogro

  const beta = true // la Capa 3 y la 4 son públicas; queda para la próxima
  /** Las capas y, al final, los logros secretos. */
  const pestanas = $derived([...pestanasDeCapas(juego.s, beta), { id: 'secretos' }])
  const activa = $derived(pestanaVisible(pestanas, ajustes.pestanaLogros))
  const enSecretos = $derived(activa === 'secretos')
  const secretos = $derived(beta ? [...SECRETOS, ...SECRETOS_C3] : SECRETOS)
  const lista = $derived(enSecretos ? secretos : CAPAS.find((c) => c.id === activa)!.logros)
  const hechos = $derived(lista.filter((k) => juego.logros[k]).length)
  let soloPendientes = $state(false)
  const ver = $derived(soloPendientes ? lista.filter((k) => !juego.logros[k]) : lista)
  /** El aspecto que da un logro, si da alguno. */
  const premio = (k: string): [Cosmetico | 'especial', string] | undefined =>
    SECRETOS.includes(k) ? premioSecreto(k) : (RECOMPENSA[k] ?? RECOMPENSA_C3[k])
  const deEstrella = (k: string) => CAPAS[3].logros.includes(k)
  const deFuego = (k: string) => CAPAS[2].logros.includes(k) || SECRETOS_C3.includes(k)

  // Notificación: las tarjetas en miniatura de lo último conseguido (hasta 3), se van solas.
  /** Las tarjetas de llegada a una capa: ahí los avisos esperan a que se salga. */
  const portada = $derived(juego.capa === 'capa5' || (!juego.s.estrella.encendida && (juego.capa === 'capa3' || juego.capa === 'capa4')))
  const avisar = $derived(ajustes.aviso_logros && juego.logro && juego.panel === null && !juego.ausencia && !juego.guardadoRoto && !juego.cinematica && !portada ? juego.logro : null)
  // Visto una vez (o mirando los logros), no vuelve a salir al cerrar otro panel.
  $effect(() => { if (juego.panel === 'logros') juego.logro = null })
</script>

{#snippet efecto(k: string)}
  {@const da = daLogro(k)}
  {#if da}<span class="premio da"><span>{txt.logros.da} <span class="tipo">{txt.logros.recompensa[da[0]]}</span> {da[1]}</span></span>{/if}
{/snippet}

{#snippet recompensa(k: string)}
  {#if premio(k)}
  {@const [tipo, id] = premio(k)!}
  <span class="premio">
    {#if tipo === 'paleta'}
      <span class="muestras" aria-hidden="true">{#each PALETAS[id] as c}<i style:background={css(c)}></i>{/each}</span>
    {:else}
      <svg class="icono-premio" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true">
        {#if tipo === 'efecto' || tipo === 'especial'}<path d="M7 1v3M7 10v3M1 7h3M10 7h3M2.8 2.8l2 2M9.2 9.2l2 2M2.8 11.2l2-2M9.2 4.8l2-2" />
        {:else if tipo === 'fondo'}<rect x="1.5" y="2.5" width="11" height="9" rx="1" />
        {:else}<circle cx="7" cy="7" r="5.5" /><circle cx="7" cy="7" r="3" />{/if}
      </svg>
    {/if}

    <span>{#if !daLogro(k)}{txt.logros.da}{' '}{/if}<span class="tipo">{txt.logros.recompensa[tipo]}</span> {txt.cosmeticos[tipo][id]}</span>
  </span>
  {/if}
{/snippet}

{#if juego.panel === 'logros'}
  <Pantalla titulo={txt.logros.titulo}>
    {#snippet cabecera()}<PestanasCapa {pestanas} {activa} elegir={(id) => (ajustes.pestanaLogros = id)} />{/snippet}
    {#snippet extra()}
      <button class="filtro" aria-pressed={soloPendientes} onclick={() => (soloPendientes = !soloPendientes)}>{txt.logros.soloPendientes}</button>
      <div class="cuenta">
        <span class="num"><b>{hechos}</b> / {lista.length}</span>
        <span class="barrita" aria-hidden="true"><i style:width="{(hechos / Math.max(lista.length, 1)) * 100}%"></i></span>
      </div>
    {/snippet}
    {#key activa}
    {#if !ver.length}
      <p class="nada">{txt.logros.sinPendientes}</p>
    {:else if activa === 'fuego'}
      <ParedBrasas {lista} {ver} />
    {:else if activa === 'vacio'}
      <ParedEstrella {ver} />
    {:else}
    <ol class="grilla">
      {#each ver as k, i (k)}
        {@const si = !!juego.logros[k]}
        {@const oculto = enSecretos ? !si : secreto(k, juego.logros, juego.vistos)}
        <li class="tarjeta" class:si class:oculto data-tarjeta style:--i={i}>
          <canvas class="imagen" use:miniPila={{ clave: k, quieta: quieto() || oculto }} aria-hidden="true"></canvas>
          <div class="texto">
            <h3>{oculto ? txt.secreto : nombre(k)}</h3>
            {#if !oculto}<p>{desc(k)}</p>
            {:else if enSecretos}<p class="pista">{txt.logros.secretosLista[k][2]}</p>{/if}
          </div>
          {@render efecto(k)}
          {#if !oculto}{@render recompensa(k)}
          {:else if enSecretos}<span class="premio da">{txt.logros.da} {txt.logros.daOculto}</span>{/if}
          <span class="sr">{si ? txt.logros.conseguido : txt.logros.pendiente}</span>
        </li>
      {/each}
    </ol>
    {/if}
    {/key}
  </Pantalla>
{/if}

{#if avisar}
  <div class="avisos" role="status">
    {#key avisar.id}
      {#each avisar.claves.slice(-3) as k, i (k)}
        <div class="aviso" style:--i={i} onanimationend={(e) => e.target === e.currentTarget && i === Math.min(avisar.claves.length, 3) - 1 && (juego.logro = null)}>
          {#if deFuego(k)}<span class="mini brasa" aria-hidden="true"><IconoCapa id="brasa" /></span>
          {:else if deEstrella(k)}<span class="mini brasa" aria-hidden="true"><IconoCapa id="vacio" /></span>
          {:else}<canvas class="mini" use:miniPila={{ clave: k, quieta: true }} aria-hidden="true"></canvas>{/if}
          <div>
            <p class="rotulo">{txt.logros.nuevo}</p>
            <p class="nombre">{nombre(k)}</p>
            {@render efecto(k)}
          </div>
        </div>
      {/each}
    {/key}
  </div>
{/if}

<style>
  .cuenta { display: grid; gap: 0.375rem; justify-items: end; flex: none; font-size: 0.9375rem; color: var(--tenue); }
  .cuenta b { font-size: 1.5rem; font-weight: 600; color: var(--tinta); letter-spacing: -0.02em; }
  .barrita { display: block; width: 9rem; height: 2px; background: var(--borde); }
  .barrita i { display: block; height: 100%; background: var(--ambar); box-shadow: 0 0 0.5rem var(--ambar); transition: width 0.6s ease-out; }

  .grilla {
    list-style: none; margin: 0 auto; padding: 0.5rem 2rem 3rem; width: 100%; max-width: 96rem;
    display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 2rem 1.5rem; /* sin tarjetas: separadas por espacio */
  }
  .tarjeta {
    position: relative; display: flex; flex-direction: column;
    animation: subir 0.5s calc(0.2s + var(--i) * 0.025s) ease-out backwards;
  }
  .imagen { display: block; width: 100%; aspect-ratio: 3 / 2; height: auto; mask: radial-gradient(closest-side, #000 75%, transparent); } /* sin recuadro: la pila suelta */
  .texto { flex: 1; padding: 0.5rem 0 0.25rem; }
  .tarjeta.si h3 { color: var(--ambar); }
  h3 { margin: 0 0 0.25rem; font-size: 0.9375rem; font-weight: 600; line-height: 1.25; }
  .texto p { margin: 0; font-size: 0.8125rem; line-height: 1.4; color: var(--tenue); text-wrap: pretty; }
  .premio { display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; line-height: 1.35; color: var(--tenue); }
  .premio.da { margin-bottom: 0.25rem; }
  .filtro {
    flex: 0 1 auto; min-height: 2.75rem; padding: 0 0.875rem; border: 1px solid var(--borde); background: none;
    font: inherit; font-size: 0.875rem; line-height: 1.15; color: var(--tenue); cursor: var(--mano, pointer); transition: border-color 0.15s, color 0.15s;
  }
  .filtro:hover { color: var(--tinta); border-color: var(--tenue); }
  .filtro[aria-pressed='true'] { border-color: var(--ambar); color: var(--ambar); }
  .nada { padding: 3rem 1rem; text-align: center; color: var(--tenue); }
  .tipo { color: var(--ambar); }
  .muestras { display: flex; flex: none; }
  .muestras i { width: 0.625rem; height: 0.625rem; border-radius: 50%; margin-right: -0.1875rem; box-shadow: 0 0 0 1.5px rgb(14 16 30); }
  .icono-premio { flex: none; color: var(--ambar); }

  /* Sin conseguir: escala de grises y oscurecida; la descripción se sigue leyendo. */
  .tarjeta:not(.si) .imagen, .tarjeta:not(.si) .premio:not(.da) { filter: grayscale(1) brightness(0.5); }
  .tarjeta:not(.si) h3 { color: var(--tenue); }
  .tarjeta:not(.si) .texto p { color: var(--apagado); }
  .tarjeta.oculto .imagen { opacity: 0.4; filter: grayscale(1) brightness(0.5) blur(6px); } /* silueta borrosa hasta conseguirlo */
  .texto p.pista { font-style: italic; color: var(--tenue); }

  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

  /* Notificación: la tarjeta en miniatura entra desde abajo, al centro (a los costados taparía la tienda), y se va sola. */
  .avisos { position: fixed; left: 50%; bottom: 1.5rem; translate: -50% 0; width: min(24rem, calc(100% - 2rem)); z-index: 7; display: grid; gap: 0.5rem; pointer-events: none; }
  /* Una línea de texto con la mini pila al lado, como los avisos. */
  .aviso {
    display: flex; align-items: center; gap: 0.75rem;
    padding: 0.4rem 0.9rem 0.4rem 0.6rem; border-left: 2px solid var(--ambar); background: var(--fondo);
    animation: notificar 5s calc(var(--i) * 0.15s) cubic-bezier(0.2, 0.8, 0.2, 1) both;
  }
  .mini { flex: none; width: 4.5rem; height: 3rem; }
  .mini.brasa { display: grid; place-items: center; }
  .aviso p { margin: 0; }
  .aviso .rotulo { font-size: 0.75rem; color: var(--ambar); }
  .aviso .nombre { font-size: 0.9375rem; font-weight: 600; }
  @keyframes notificar {
    0% { opacity: 0; transform: translateY(1rem); }
    8%, 85% { opacity: 1; transform: none; }
    100% { opacity: 0; transform: translateY(1rem); }
  }
  :global(.quieto) .aviso { animation-name: fundir-aviso; }
  @keyframes fundir-aviso { 0%, 100% { opacity: 0; } 8%, 85% { opacity: 1; } }
  @keyframes subir { from { opacity: 0; transform: translateY(8px); } }
  @keyframes fundido { from { opacity: 0; } }
  :global(.quieto) .tarjeta { animation-name: fundido; }

  @media (max-width: 1279px) { .grilla { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  @media (max-width: 899px) { .grilla { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 767px) {
    /* Arriba, el título y la cruz; debajo, las pestañas; después, la cuenta y el filtro en un renglón. */
    .filtro { order: 5; }
    .cuenta { order: 4; flex: 1 1 6rem; min-width: 0; display: flex; align-items: center; gap: 0.75rem; margin-top: 0.25rem; font-size: 0.8125rem; }
    .cuenta b { font-size: 1rem; }
    .barrita { flex: 1; }
    .grilla { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.625rem; padding: 0.25rem 1rem 2rem; }
    .premio { font-size: 0.6875rem; }
    .avisos { top: 9rem; bottom: auto; gap: 0.25rem; }
    /* Tres juntos no llegan a la tienda: lo que da cada uno se lee en Logros. */
    .aviso { padding-block: 0.2rem; }
    .aviso .premio { display: none; }
    .aviso:not(:last-child) { display: none; } /* de a uno: apilados tapaban la pila; todos quedan en Logros */
    .mini { width: 3rem; height: 2rem; }
  }
</style>
