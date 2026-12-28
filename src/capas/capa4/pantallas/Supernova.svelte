<script lang="ts">
  // Capa 4 (beta): el Hierro (docs/capa4/supernova.md). Con `cine`, la cinemática: el Núcleo se apaga, la estrella se cae hacia adentro, un
  // segundo de nada, una sola explosión blanca, los 26 elementos despedidos con su espectro y el agujero negro; al final, corte a negro.
  // Con "Reducir destellos" es un fundido, sin blanco y con todo quieto. Sin `cine`, el agujero solo: el fondo de la pantalla del final.
  import { untrack } from 'svelte'
  import { CFG3, ELEMENTOS, tNucleo } from '../../../core'
  import { txt } from '../../../strings'
  import { ajustes, quieto } from '../../../ui/ajustes.svelte'
  import { SUPERNOVA, geoPila, juego } from '../../../ui/juego.svelte'
  import * as sonido from '../../../ui/sonido'
  import { LINEAS, dibujarEspectro } from '../render/espectro'
  import { crearEstrella, pilaPara, type Foto } from '../render/estrella'
  import { escena } from '../render/gl'
  import { lienzo } from '../render/lienzo'
  import { crearRestos } from '../render/supernova'

  const { cine = false }: { cine?: boolean } = $props()
  const calma = ajustes.reducirDestellos, T0 = tNucleo(juego.s), { apaga, cae, estalla, negro } = SUPERNOVA
  let W = $state(0), H = $state(0), foto = $state.raw<Foto>()
  const vertical = $derived(W < H && W <= 1100)
  const R = $derived(Math.min(W, H) * 0.24)
  $effect(() => { if (cine && R) pilaPara(R * devicePixelRatio, geoPila()).then((f) => (foto = f)) })

  const suave = (t: number, a: number, b: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x) }
  let desde = 0, corte = $state<HTMLElement>()
  const pintar = escena((gl) => {
    const estrella = crearEstrella(gl), restos = crearRestos(gl)
    return (w, h, dpr, seg) => {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      const lejos = 0.62 * Math.hypot(W, H)
      if (!cine) return restos({ x: vertical ? W / 2 : (W + 80) * 0.27, y: H * (vertical ? 0.2 : 0.5), R: vertical ? Math.min(W * 0.11, H * 0.06) : Math.min(W * 0.043, H * 0.09), lejos, s: 30 + seg, disco: 1 }, w, h, dpr)
      desde ||= Number(corte?.getAnimations()[0]?.startTime ?? 0) // el reloj de las animaciones de CSS: el blanco y los granos salen juntos
      if (!desde) return
      const t = (performance.now() - desde) / 1000
      if (calma) return t > 1.2 && restos({ x: W / 2, y: H / 2, R: R * 0.32, lejos, s: 2.6, disco: 1 }, w, h, dpr)
      if (t < cae) { // sin energía que lo sostenga, el Núcleo se enfría y la estrella cae de golpe
        const frio = suave(t, 0.3, apaga), k = Math.max(0, (t - apaga) / (cae - apaga))
        estrella({ foto, T: T0 * (CFG3.temperatura.inicial * 4 / T0) ** frio, x: W / 2, y: H / 2, R: R * (1 + 0.12 * frio) * 0.004 ** (k * k * k), corona: (1 - frio) * (1 - k), esfera: 1 }, w, h, dpr, seg)
      } else if (t > estalla) restos({ x: W / 2, y: H / 2, R: R * 0.32 * suave(t, estalla + 0.8, estalla + 3), lejos, s: t - estalla, disco: suave(t, estalla + 1.6, estalla + 4) }, w, h, dpr)
    }
  }, () => !cine && quieto())

  // Los elementos, en ángulo áureo: ninguno tapa a otro. Terminan cerca del borde; con todo quieto, repartidos en la pantalla.
  const PLACAS = ELEMENTOS.map((sim, i) => {
    const g = i * 2.39996, r = calma ? 0.42 + 0.5 * Math.sqrt(i / 25) : 0.55 + 0.75 * ((i * 0.7549) % 1)
    return { sim, x: Math.cos(g) * r, y: Math.sin(g) * r }
  })
  const placa = (sim: string) => lienzo((c, w, h, dpr) => dibujarEspectro(c, LINEAS[sim], w, h, dpr))
  $effect(() => { if (cine && !calma) untrack(() => sonido.supernova(cae, estalla - cae)) })
</script>

{#if cine}
  <div class="supernova" class:calma style:--estalla="{estalla}s" style:--negro="{calma ? SUPERNOVA.calmaNegro : negro}s" role="status" bind:clientWidth={W} bind:clientHeight={H}>
    <canvas {@attach pintar}></canvas>
    <div aria-hidden="true">
      {#if W}{#each PLACAS as e (e.sim)}<span class="placa-el" style:--x="{e.x * (W / 2 - 30)}px" style:--y="{e.y * (H / 2 - 24)}px"><b>{e.sim}</b><canvas {@attach placa(e.sim)}></canvas></span>{/each}{/if}
      {#if !calma}<div class="blanco"></div>{/if}
    </div>
    <div class="corte" bind:this={corte}><p>{txt.capas.capa5}</p><p class="chico">{txt.capas.proximamente}</p></div>
  </div>
{:else}
  <div class="fondo" aria-hidden="true" bind:clientWidth={W} bind:clientHeight={H}><canvas {@attach pintar}></canvas></div>
{/if}

<style>
  .supernova { position: fixed; inset: 0; z-index: 65; overflow: hidden; background: #000; animation: aparece 0.5s ease-out; }
  .fondo { position: absolute; inset: 0; pointer-events: none; }
  .supernova > canvas, .fondo canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  @keyframes aparece { from { opacity: 0; } }

  .placa-el {
    position: absolute; left: 50%; top: 50%; display: grid; justify-items: center; gap: 0.15rem; margin: -1.1rem 0 0 -1.75rem; width: 3.5rem; opacity: 0;
    animation: volar 5s calc(var(--estalla) + 0.25s) cubic-bezier(0.12, 0.62, 0.35, 1) backwards;
  }
  .placa-el b { font: 700 1.25rem/1 var(--c4-escala, monospace); color: #f4f4f1; }
  .placa-el canvas { width: 100%; height: 0.75rem; }
  @keyframes volar { 0% { translate: 0 0; scale: 0.2; opacity: 0; } 12%, 62% { opacity: 1; } 100% { translate: var(--x) var(--y); scale: 1; opacity: 0; } }
  .calma .placa-el { translate: var(--x) var(--y); opacity: 1; animation: aparece 1.4s 1.2s ease-out backwards; }

  /* Un solo destello: el frente crece desde el centro, tapa todo y se va despacio. */
  .blanco { position: absolute; inset: 0; background: #fff; opacity: 0; animation: estallar 2.6s var(--estalla) linear; }
  @keyframes estallar { 0% { opacity: 1; clip-path: circle(0 at 50% 50%); } 11% { opacity: 1; clip-path: circle(75% at 50% 50%); } 26% { opacity: 1; } 100% { opacity: 0; clip-path: circle(75% at 50% 50%); } }

  .corte { position: absolute; inset: 0; display: grid; place-content: center; gap: 0.75rem; text-align: center; background: #000; opacity: 0; animation: cortar 0.01s var(--negro) forwards; }
  .calma .corte { animation-duration: 1s; }
  .corte p { margin: 0; font-size: clamp(2.5rem, 7vw, 4.5rem); font-weight: 300; letter-spacing: -0.02em; color: #f4f4f1; opacity: 0; animation: cortar 1.2s calc(var(--negro) + 0.7s) ease-out forwards; }
  .corte .chico { font-size: 1.125rem; letter-spacing: 0.08em; color: #a9a9a4; animation-delay: calc(var(--negro) + 1.3s); }
  @keyframes cortar { to { opacity: 1; } }
</style>
