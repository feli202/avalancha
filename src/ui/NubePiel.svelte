<script lang="ts">
  // La Escarcha dentro de la Capa 4: la Nebulosa (capas/capa4/render/nube.ts) con la estrella en el medio. A 12 cuadros por segundo y a
  // un píxel por píxel CSS: el polvo es blando y se mueve muy lento, más no se nota y en 4K sería caro.
  import { crearNube } from '../capas/capa4/render/nube'
  import { escena } from '../capas/capa4/render/gl'
  import { ajustes, quieto } from './ajustes.svelte'
  import { tPiel } from './cielo.svelte'
  import EstrellaPiel from './EstrellaPiel.svelte'

  /** `rota`: cuántas veces se rompió la Escarcha; al cambiar sale una onda. */
  let { alcance, densidad = 1, brillo = 1, rota = 0 }: { alcance: number; densidad?: number; brillo?: number; rota?: number } = $props()
  const ONDA_MS = 1600
  let desde = -Infinity, antes = 0
  $effect(() => { if (rota > antes && !quieto()) desde = performance.now(); antes = rota })
  const pintar = escena((gl) => {
    const nube = crearNube(gl)
    return (w, h, _dpr, t) => nube({ T: tPiel(), alcance, densidad, brillo, golpe: (ajustes.calma ? 0.4 : 1) * Math.max(0, 1 - (performance.now() - desde) / ONDA_MS) }, w, h, t)
  }, quieto, () => `${tPiel()} ${alcance.toFixed(3)} ${densidad.toFixed(2)} ${brillo.toFixed(2)}`, 82, 1)
</script>

<div class="nube">
  <canvas {@attach pintar} aria-hidden="true"></canvas>
  <div class="estrella"><EstrellaPiel r={0.3} alcance={1.6} /></div>
</div>

<style>
  .nube { container-type: size; position: relative; width: 100%; height: 100%; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .estrella { position: absolute; left: 50%; top: 50%; width: 15cqmin; aspect-ratio: 1; translate: -50% -50%; }
</style>
