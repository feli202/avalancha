<script lang="ts">
  // Pulido de la Capa 3: Camino a la Ignición (docs/capa3/pulido/motor.md). Un tubo de termómetro de 300 K a 5.778 K: lo
  // lleno es la Temperatura máxima (permanente), la raya clara es la actual, la punteada es la de equilibrio (hasta dónde
  // llegás hoy) y las marcas grabadas son los hitos de la capa (logros de Temperatura, Cristales/s e Ignición).
  import { CFG3, tEquilibrio } from '../../../core'
  import { txt } from '../../../strings'
  import { juego } from '../../../ui/juego.svelte'

  const c = txt.fuego.pagina.camino, k = txt.fuego.kelvin
  const T0 = CFG3.temperatura.inicial, IGN = CFG3.temperatura.ignicion
  const MARCAS = [
    ['rojoVivo', CFG3.logros.normales.rojoVivo!], ['cristales', CFG3.cristales_por_segundo.temperatura], ['rojoBlanco', CFG3.logros.normales.rojoBlanco!], ['ignicion', IGN],
  ] as const
  const pos = (t: number) => Math.min(1, Math.max(0, (t - T0) / (IGN - T0)))
  const s = $derived(juego.ver)
  const max = $derived(s.fuego.tMax)
  const teq = $derived(tEquilibrio(s))
</script>

<section class="camino" aria-labelledby="mot-camino">
  <header>
    <h2 id="mot-camino" class="placa-hierro">{txt.fuego.pagina.secciones.camino}</h2>
    <span class="num falta">{max >= IGN ? c.llegaste : c.falta(k(IGN - max))}</span>
  </header>
  <div class="tubo" role="meter" aria-valuemin={T0} aria-valuemax={IGN} aria-valuenow={Math.floor(Math.min(IGN, max))} aria-label={c.barra(k(max), k(IGN))}
    style:--max={pos(max)} style:--act={pos(s.fuego.tAct)} style:--eq={pos(teq)}>
    <i class="lleno"></i><i class="act"></i><i class="eq"></i>
    {#each MARCAS as [id, t] (id)}
      <span class="marca" class:paso={max >= t} class:fin={id === 'ignicion'} style:--p={pos(t)}><b></b><small>{c.marcas[id]}<br /><span class="num">{k(t)}</span></small></span>
    {/each}
  </div>
  <p class="num eqtxt">{c.tope(k(teq))}</p>
</section>

<style>
  .camino { display: grid; gap: 0.35rem; min-width: 0; }
  header { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
  .falta { font-size: 0.75rem; color: var(--ce-7, #b9a597); }
  /* El tubo: vidrio oscuro con el mercurio de brasa adentro. */
  .tubo { position: relative; height: 0.55rem; margin: 0.15rem 0 2.1rem; border-radius: 0.3rem; background: #120d0b; box-shadow: inset 0 0 0 1px var(--ce-2, #3a2e27), inset 0 1px 2px rgb(0 0 0 / 0.8); }
  .tubo i { position: absolute; }
  .lleno { inset: 0 auto 0 0; width: calc(var(--max) * 100%); min-width: 0.3rem; border-radius: 0.3rem; background: linear-gradient(90deg, var(--br-2, #6e1206), var(--br-6, #ff5a1f) 55%, var(--br-9, #ffd08a)); box-shadow: 0 0 8px color-mix(in srgb, var(--br-6, #ff5a1f) 55%, transparent); }
  .act { left: calc(var(--act) * 100%); width: 2px; margin-left: -1px; top: -0.2rem; bottom: -0.2rem; background: var(--ce-10, #fff3e0); }
  .eq { left: calc(var(--eq) * 100%); width: 0; top: -0.35rem; bottom: -0.35rem; border-left: 1px dashed var(--br-8, #ffb27a); }
  /* Las marcas grabadas debajo del tubo; las ya pasadas, en brasa. */
  .marca { position: absolute; top: 100%; left: calc(var(--p) * 100%); translate: -50% 0; display: grid; justify-items: center; }
  .marca.fin { translate: -100% 0; justify-items: end; }
  .marca b { width: 1px; height: 0.35rem; background: var(--ce-3, #5a4a40); }
  .marca small { margin-top: 0.1rem; font-size: 0.6875rem; line-height: 1.15; text-align: center; color: var(--ce-5, #7d6a5e); white-space: nowrap; }
  .marca.fin small { text-align: right; }
  .marca.paso b { background: var(--br-8, #ffb27a); }
  .marca.paso small { color: var(--br-8, #ffb27a); }
  p { margin: 0; font-size: 0.75rem; color: var(--ce-5, #8f7d71); }
  /* Celular: las marcas no entran en una fila; una sí y una no bajan un renglón. */
  @media (orientation: portrait) and (max-width: 1100px) {
    .tubo { margin-bottom: 3.6rem; }
    .marca:nth-of-type(even) b { height: 1.85rem; }
  }
</style>
