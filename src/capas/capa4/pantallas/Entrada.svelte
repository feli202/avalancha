<script lang="ts">
  // Capa 4 (beta): la entrada, en la pantalla que queda después de la Ignición. Dice qué se reinicia y qué queda antes de aceptar;
  // al aceptar se guarda una copia de la partida, y la cinemática y la estrella son de Colapso.svelte.
  import Decimal from 'break_infinity.js'
  import { CFG3, canalCon } from '../../../core'
  import { txt } from '../../../strings'
  import { formatoMult } from '../../../ui/formato'
  import { entrarCapa4Ya } from '../../../ui/juego.svelte'
  import { SHADERS_ESTRELLA } from '../render/estrella'
  import { calentar } from '../render/gl'
  import { SHADERS_POZO } from '../render/pozo'
  import Pregunta from './Pregunta.svelte'

  const v = txt.vacio
  $effect(() => calentar([SHADERS_POZO, SHADERS_ESTRELLA])) // mientras se lee: si no, la cinemática arranca trabada
  let preguntar = $state(false)
  let noSeEscribio = $state(false)
  const exp = (c: 'prod' | 'cris') => `^${formatoMult(1 + canalCon(0, c))}`
  const tabla = v.entrarTabla(exp('prod'), exp('cris'), txt.mult(formatoMult(Decimal.pow10(canalCon(0, 'bras')))))
</script>

<p>{v.entrarQue}</p>
<button class="gema" onclick={() => (preguntar = true)}>{v.entrar}</button>

{#if preguntar}
  <Pregunta T={CFG3.temperatura.ignicion} titulo={v.entrarTitulo} {tabla} si={v.encender} no={v.todaviaNo} cerrar={() => (preguntar = false)}
    aceptar={() => { noSeEscribio = !entrarCapa4Ya(); if (!noSeEscribio) preguntar = false }} error={noSeEscribio ? txt.beta.noSeEscribio : ''} />
{/if}

<style>
  p { margin: 0; font-size: 1.125rem; color: #d8ccff; text-wrap: balance; }
  .gema { min-height: 2.75rem; padding: 0 1.5rem; font-size: 1.0625rem; font-weight: 600; }
</style>
