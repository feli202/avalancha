<script lang="ts">
  // La estrella de la Capa 4 adentro de una pantalla de las capas de abajo: la misma escena que el Colapso y la tabla (estrella.ts).
  import { crearEstrella, pilaPara, type Foto } from '../capas/capa4/render/estrella'
  import { escena } from '../capas/capa4/render/gl'
  import { quieto } from './ajustes.svelte'
  import { tPiel } from './cielo.svelte'
  import { geoPila } from './juego.svelte'

  /** `r`: radio en partes del lado; `alcance`: hasta dónde llega la corona, en radios. */
  let { r, alcance = 1.45 }: { r: number; alcance?: number } = $props()
  let lado = $state(0), foto = $state.raw<Foto>()
  // La pila se elige por el tamaño del lugar, no por el radio, que respira con la Temperatura.
  $effect(() => { if (lado) pilaPara(lado * 0.2 * devicePixelRatio, geoPila()).then((f) => (foto = f)) })
  const pintar = escena((gl) => {
    const estrella = crearEstrella(gl)
    return (w, h, dpr, seg) => {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      estrella({ foto, T: tPiel(), x: lado / 2, y: lado / 2, R: lado * r, corona: 0.8, alcance, esfera: 1 }, w, h, dpr, seg)
    }
  }, quieto, () => `${foto?.radio} ${tPiel()} ${r}`)
</script>

<canvas bind:clientWidth={lado} {@attach pintar} aria-hidden="true"></canvas>

<style>
  canvas { display: block; width: 100%; height: 100%; pointer-events: none; }
</style>
