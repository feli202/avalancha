<script lang="ts">
  // La tarjeta que pregunta antes de un reinicio de la Capa 4 (la entrada y el primer Colapso): qué se reinicia, qué queda, qué se gana.
  import '../../../ui/hielo.css'
  import '../render/vacio.css'
  import { tokens } from '../render/tokens'

  let { T, titulo, tabla, si, no, aceptar, cerrar, error = '' }:
    { T: number; titulo: string; tabla: [string, string][]; si: string; no: string; aceptar: () => void; cerrar: () => void; error?: string } = $props()
  const enfocar = (el: HTMLElement) => el.focus()
  // Al body: la placa de la pantalla tiene clip-path, que recorta también a los hijos fijos (como Beta.svelte).
  const alCuerpo = (el: HTMLElement) => { document.body.append(el); return { destroy: () => el.remove() } }
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && cerrar()} />

<div class="fondo capa4" style={tokens(T)} use:alCuerpo role="presentation" onclick={(e) => e.target === e.currentTarget && cerrar()}>
  <div class="placa vacio tarjeta" role="dialog" aria-modal="true" aria-labelledby="capa4-pregunta">
    <h2 id="capa4-pregunta">{titulo}</h2>
    <dl>{#each tabla as [rot, que]}<div><dt>{rot}</dt><dd>{que}</dd></div>{/each}</dl>
    {#if error}<p role="alert">{error}</p>{/if}
    <div class="acciones">
      <button class="gema vacio" use:enfocar onclick={aceptar}>{si}</button>
      <button class="secundario" onclick={cerrar}>{no}</button>
    </div>
  </div>
</div>

<style>
  .fondo { position: fixed; inset: 0; z-index: 8; display: grid; place-items: center; padding: 1rem; background: rgb(0 0 0 / 0.78); animation: entrar 0.25s ease-out; }
  .tarjeta { --f: 1.25rem; display: grid; gap: 0.9rem; width: min(100%, 30rem); max-height: 100%; overflow-y: auto; padding: 1.5rem; color: var(--c4-tinta); text-align: left; }
  h2 { margin: 0; font-size: 1.375rem; font-weight: 600; }
  dl { display: grid; gap: 0.6rem; margin: 0; }
  dt { font-weight: 600; color: var(--c4-estrella); }
  dd { margin: 0.1rem 0 0; color: var(--c4-media); font-size: 0.9375rem; }
  p { margin: 0; color: #ff9a8a; font-size: 0.9375rem; }
  .acciones { display: flex; gap: 0.75rem; flex-wrap: wrap; }
  .gema { min-height: 2.75rem; padding: 0 1.25rem; font-weight: 600; }
  .secundario { min-height: 2.75rem; padding: 0 1rem; border: 1px solid var(--c4-linea); background: none; color: var(--c4-tinta); font: inherit; cursor: var(--mano, pointer); }
  @keyframes entrar { from { opacity: 0; } }
</style>
