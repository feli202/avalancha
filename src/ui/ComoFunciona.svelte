<script lang="ts">
  // La Ayuda (Pantalla.svelte): una pestaña por capa alcanzada (la de fuego, solo en la beta) y una guía por mecánica
  // (ayudaCapas.ts). Lo no descubierto sale como "???" con su requisito. "Para curiosos" muestra la fórmula exacta con los
  // valores actuales; todo sale de CFG1 y del núcleo.
  import Decimal from 'break_infinity.js'
  import {
    CFG1, MUTACIONES, anillos, autoDisponible, caudal, cascadaC, costo, bono, densidad,
    limiteMutacion, multAnillos, multCascada, multColor, produccion, valor, type State,
    CFG2, ESTRATOS, NODOS, NIVEL_MAX_RED, cauceRel, cascadaRel, costoAbrir, cristalesAlInfinito, cristalesRedLog10, infinitoRoto, ordenesQ, espacios,
    gammaEstrato, memoria, mutacionesRel, nivelRed, presion, separacion,
    DEFECTOS, baseAnillo, colorSX, completo, hitoColor, metaLog10,
    puntoRuptura, aporteEscarcha, brilloEscarcha, crecimientoEscarcha, esquirlasAlRomper, efectoRed, umbralDe, umbralLog10,
  } from '../core'
  import { ALTURA_DE_COLOR, COLOR_CSS } from '../capas/capa1/render/pilaVisual'
  import { txt } from '../strings'
  import { quieto } from './ajustes.svelte'
  import { MECANICAS, capasAyuda, entrada, valores, type CapaAyuda } from './ayudaCapas'
  import { conGrav, efecto } from './ayudas.svelte'
  import { nombre as nombreDef, recompensa, regla } from './defectos'
  import { formato, formatoMult } from './formato'
  import Histograma from './Histograma.svelte'
  import IconoCapa from './IconoCapa.svelte'
  import { historial, juego, nombreAuto } from './juego.svelte'
  import MiniPila from './MiniPila.svelte'
  import Pantalla from './Pantalla.svelte'
  import PestanasCapa from './PestanasCapa.svelte'

  interface Formula { r: string; g: string; v: string }
  interface Seccion { id: string; f: Formula[] }

  const g = txt.guia
  const V = g.v
  const d = (x: number, dec = 3) => x.toLocaleString(txt.locale, { maximumFractionDigits: dec })
  /** Costo 10^(c0 + g·n + s·n²/2), escrito con los valores del nivel actual. */
  function curva(c: { c0: number; g: number; s?: number }, n: number, costo: Decimal, div = 0): Formula {
    const s2 = (c.s ?? 0) / 2
    const cuad = (x: string) => (s2 ? ` + ${d(s2)}·${x}²` : '')
    const e = c.c0 + c.g * n + s2 * n * n
    const menos = div ? ` ÷ 1e${div}` : '' // lo que baja un logro
    return {
      r: g.rotulo.costo,
      g: `10^(${d(c.c0)} + ${d(c.g)}·${V.nivel}${cuad(V.nivel)})${menos}`,
      v: `= 10^(${d(c.c0)} + ${d(c.g)}·${n}${cuad(String(n))}) = 10^${d(e)}${menos} = ${formato(costo)}`,
    }
  }

  function secciones(s: State): Seccion[] {
    const v = juego.vistos
    const C = CFG1.caudal, M = CFG1.mutaciones, K = CFG1.K_derrumbes_por_grano, H = CFG1.hito_colores, A = CFG1.anillos
    const G = formato(s.granos), D = densidad(s), a = anillos(s.granos), c = cascadaC(s)
    const meta = umbralLog10(s)
    const sec = (id: string, _abierta: unknown, _color: unknown, f: Formula[]): Seccion => ({ id, f })

    return [
      sec('pila', true, 'var(--ambar)', [
        { r: g.rotulo.total, g: `T(N) ≈ ${d(K / 2, 4)} · N²`, v: `→ dT/dN ≈ ${d(K)} · G` },
        { r: g.rotulo.derrumbes, g: `${d(K)} × G`, v: `= ${d(K)} × ${G} ${g.derrumbesUnidad(formato(K * s.granos))}` },
      ]),
      sec('caudal', !!v.tienda, 'var(--tinta)', [
        { r: g.rotulo.caudal, g: `F = ${d(C.granos_base)} × ${d(C.mult_por_nivel)}^${V.nivel} × ${d(M.caudal.por_nivel)}^${V.mut}`,
          v: `= ${d(C.granos_base)} × ${d(C.mult_por_nivel)}^${s.caudal} × ${d(M.caudal.por_nivel)}^${s.mutaciones.caudal} = ${txt.efectoCaudal(formato(caudal(s)))}` },
        curva(C, s.caudal, costo(s, 'caudal'), bono(s, 'div.caudal')),
        { r: g.rotulo.produccion, g: `${txt.energia}/s = F × (${d(K)} × G) × V^D`,
          v: `= ${conGrav(s, `${formato(caudal(s))} × (${d(K)} × ${G}) × ${formatoMult(valor(s))}^${d(D)}`)} = ${formato(produccion(s))}` },
      ]),
      ...CFG1.colores.map((col, i) => {
        const n = s.colores[i], hitos = Math.floor(n / H.cada), hm = hitoColor(s) // Vacancia sube el hito
        const de = (f: Formula): Formula => ({ ...f, r: `${txt.colores[i]} · ${f.r}` }) // la ficha Colores junta los cuatro: cada fila dice de cuál es
        return sec(`color${i}`, !!v[`color${i}`], COLOR_CSS[ALTURA_DE_COLOR[i]], [
          { r: g.rotulo.mult, g: `${d(col.mult_por_nivel)}^${V.nivel} × ${hm}^⌊${V.nivel} / ${H.cada}⌋`,
            v: `= ${d(col.mult_por_nivel)}^${n} × ${hm}^${hitos} = ×${formatoMult(multColor(i, n, hm))}` },
          curva({ ...col, s: col.s * colorSX(s) }, n, costo(s, `color${i}`), bono(s, `div.color${i}`)),
        ].map(de))
      }),
      sec('anillos', !!v.anillos, '#e8e9f3', [
        { r: g.rotulo.anillos, g: `G ≥ ${A.granos_primer_anillo} ? ⌊log₂(G / ${A.granos_primer_anillo})⌋ + 1 : 0`, v: `G = ${G} → ${a}` },
        { r: g.rotulo.multAnillos, g: `(${d(baseAnillo(s))} + ${d(M.expansion.por_nivel)} × ${V.expansion})^${V.anillos}`,
          v: `= (${d(baseAnillo(s))} + ${d(M.expansion.por_nivel)} × ${s.mutaciones.expansion})^${a} = ×${formatoMult(multAnillos(s))}` },
        { r: g.rotulo.proximoAnillo, g: `G = ${A.granos_primer_anillo} × 2^${V.anillos}`,
          v: `= ${A.granos_primer_anillo} × 2^${a} = ${g.granosUnidad(formato(A.granos_primer_anillo * 2 ** a))}` },
      ]),
      sec('compresion', !!v.compresion, 'var(--tinta)', [
        { r: g.rotulo.densidad, g: `D = 1 + ${d(CFG1.compresion.densidad_por_nivel)} × ${V.comp}`,
          v: `= 1 + ${d(CFG1.compresion.densidad_por_nivel)} × ${s.compresiones} = ${d(D)}` },
        { r: g.rotulo.meta, g: CFG1.compresion.umbrales_log10.map((_, i) => `1e${umbralDe(s, i)}`).join(' · '),
          v: meta === Infinity ? g.sinMetas : `${txt.compresion(s.compresiones + 1)}: 1e${Math.round(meta)}` },
      ]),
      sec('cascada', !!v.cascada, '#3cc8e8', [
        { r: g.rotulo.c, g: `c = ${d(CFG1.cascada.c_por_nivel)} × ${V.nivel} + (${V.nivel} ≥ 1 ? ${d(M.cascada.por_nivel)} × ${V.mut} : 0)`,
          v: `= ${d(c)}` },
        { r: g.rotulo.mult, g: `G^(${d(CFG1.cascada.exp_G)}·c) / 10^(${d(CFG1.cascada.exp_penal)}·c)`,
          v: `= ${G}^(${d(CFG1.cascada.exp_G)}·${d(c)}) / 10^(${d(CFG1.cascada.exp_penal)}·${d(c)}) = ×${formatoMult(multCascada(s))}` },
        curva(CFG1.cascada, s.cascada, costo(s, 'cascada'), bono(s, 'div.cascada')), // con Desborde, el costo con el softcap
      ]),
      sec('mutaciones', !!v.mutaciones, '#ff7ad9', MUTACIONES.map((m) => ({
        r: txt.mutaciones[m],
        g: `10^(${d(M[m].c0)} + ${d(M[m].g)}·${V.nivel})`,
        v: `${txt.nivel(s.mutaciones[m])} · ${efecto(s, `mut_${m}`)} · ${s.mutaciones[m] >= limiteMutacion(s) ? txt.nivelMaximo : formato(costo(s, `mut_${m}`))}`,
      }))),
      sec('auto', !!v.auto_caudal, 'var(--tenue)', Object.entries(CFG1.autocompradores).map(([k, n]) => ({
        r: k === 'compresion_auto' ? g.compresionAuto : nombreAuto(k),
        g: g.autoEn(n),
        v: autoDisponible(s, k) ? '✓' : '—',
      }))),
      ...(s.infinitos > 0 ? capa2(s) : []),
    ]
  }

  /** Correcciones, bloque 12: una sección por sistema de la Capa 2, con su fórmula (CFG2 y el núcleo). Defectos y Escarcha,
   * cerradas hasta sus hitos. */
  function capa2(s: State): Seccion[] {
    const c1 = g.c1, R = CFG2.red, E = CFG2.estratos, RL = CFG2.relicario, EC = CFG2.escarcha
    const sec = (id: string, f: Formula[]): Seccion => ({ id, f })
    const mult = cristalesRedLog10(s), D = densidad(s), P = presion(s)
    const ids = Object.keys(NODOS), completos = ids.filter((id) => nivelRed(s, id) >= NIVEL_MAX_RED).length
    const costoAnillo = (a: number) => `10^(${d(R.costo_anillo_log10[a])} + ${d(R.paso_nivel_log10[a])}·L)`
    const nMem = memoria(s), mem = txt.cristal.red.nodos.memoria
    const memX = Object.fromEntries(Object.entries(NODOS.memoria).flatMap(([k, x]) => (k !== 'pos' && Array.isArray(x) ? [[k, x[nMem - 1]]] : [])))
    const g1 = gammaEstrato(s, 0, Math.log10(Math.max(1, caudal(s))))
    const tipos = txt.cristal.relicario.tipos
    return [
      sec('c2_cristales', [
        { r: g.rotulo.cristales, g: `⌊10^(mult + ${d(CFG2.cristales.base_log10)})⌋`,
          v: s.infinitos === 0 && !s.estrella.encendida ? `= ${CFG2.cristales.primer_infinito}` : `= ${conGrav(s, `⌊10^(${d(mult)} + ${d(CFG2.cristales.base_log10)})⌋`, 'cris')} = ${formato(cristalesAlInfinito(s))}` },
        { r: g.rotulo.multRed, g: c1.multRed, v: `= ${d(mult)}` },
        { r: g.rotulo.totales, g: formato(s.cristalesTotales), v: '' },
      ]),
      sec('c2_romper', [
        { r: g.rotulo.roto, g: `lc = mult + ${d(CFG2.cristales.base_log10)} + (log₁₀E − ${d(CFG1.infinito_log10)}) / Q · Q = ${CFG2.cristales.Q_ordenes_por_x10} − ${txt.cristal.red.nodos.ruptura2[0]}`,
          v: infinitoRoto(s) ? `Q = ${d(ordenesQ(s))} · lc = ${d(cristalesAlInfinito(s).log10())} → ${formato(cristalesAlInfinito(s))}` : '' },
        { r: g.rotulo.blando, g: `lc > ${CFG2.cristales.blando_desde_log10} → ${CFG2.cristales.blando_desde_log10} + (lc − ${CFG2.cristales.blando_desde_log10}) × ${d(CFG2.cristales.blando_factor)}`, v: '' },
        { r: g.rotulo.softcap, g: `10^(exp(n) + n − n₁ₑ₃₀₈)`, v: '' },
      ]),
      sec('c2_red', [
        { r: g.rotulo.anillo, g: '|x| + |y|', v: R.costo_anillo_log10.slice(0, 3).map((_, a) => c1.anillo(a, costoAnillo(a))).join(' · ') },
        { r: g.rotulo.costoRed, g: c1.costoRed, v: '' },
        { r: g.rotulo.abre, g: c1.abre, v: '' },
        { r: g.rotulo.completos, g: `nv = ${NIVEL_MAX_RED}`, v: c1.completos(completos, ids.length) },
      ]),
      sec('c2_relicario', [
        { r: `${g.rotulo.efectoRel} · ${tipos.cauce[0]}`, g: c1.cauce(d(RL.cauce_colores_pct_por_nivel, 4)), v: tipos.cauce[1](cauceRel(s)) },
        { r: `${g.rotulo.efectoRel} · ${tipos.cascada[0]}`, g: `c + ${d(RL.cascada_c_por_nivel, 4)} × (n + 1)`, v: tipos.cascada[1](cascadaRel(s)) },
        { r: `${g.rotulo.efectoRel} · ${tipos.mutaciones[0]}`, g: `^(1 + ${d(RL.mutaciones_efecto_por_nivel, 4)} × (n + 1))`, v: tipos.mutaciones[1](mutacionesRel(s)) },
        { r: g.rotulo.fusion, g: c1.fusion, v: '' },
        { r: g.rotulo.engarces, g: c1.engarces(espacios(s)), v: '' },
        ...(s.escarcha.abierta ? [{ r: g.rotulo.pulido, g: `10^round(${d(EC.pulido.c0)} + ${d(EC.pulido.paso)} × n × pulido_x)`, v: `pulido_x = ${d(efectoRed(s, 'engarces2', 'pulido_x', 1))}` }] : []),
      ]),
      sec('c2_estratos', [
        { r: g.rotulo.presion, g: c1.presion(d(E.w_base_por_profundidad), d(E.presion.suma_w)),
          v: `= ${d(P)} → ×10^(${d(P)} × ${d(D)}) = ×${formato(Decimal.pow10(P * D))}` },
        { r: g.rotulo.velocidad, g: c1.gamma(d(E.gamma_log10_por_s, 5), d(E.permeabilidad.suma_gamma), d(E.empuje_por_estrato_inferior)),
          v: s.estratos.abiertos ? `= ${d(g1, 6)} → ${c1.porMinuto(formatoMult(10 ** (g1 * 60)))}` : '' },
        { r: g.rotulo.abrir, g: `s₁ = ${d(E.s1_inicial)} · s_k = s_(k−1) − ${d(separacion(s))}`,
          v: s.estratos.abiertos < ESTRATOS ? c1.proximo(s.estratos.abiertos + 1, formato(costoAbrir(s))) : c1.todos },
      ]),
      sec('c2_automat', [
        { r: g.rotulo.intervalo, g: c1.intervalo(CFG1.automatizacion.intervalo_s), v: '' },
        { r: g.rotulo.memoria, g: `nv ${nMem} / ${NIVEL_MAX_RED}`, v: nMem ? mem[2](memX, nMem) : '—' },
        { r: g.rotulo.infinitoAuto, g: c1.espera, v: nMem >= NIVEL_MAX_RED ? '✓' : '—' },
      ]),
      // §8: una fila por Defecto: regla → recompensa, y la meta.
      sec('c2_defectos', DEFECTOS.map((id) => ({
        r: nombreDef(id), g: `${regla(id)} → ${recompensa(id)}`, v: `${txt.cristal.defectos.meta(metaLog10(id))}${completo(s, id) ? ' ✓' : ''}`,
      }))),
      sec('c2_escarcha', [
        { r: g.rotulo.gEsc, g: c1.gEsc(d(EC.g_log10_por_s, 4), d(EC.g_por_presion, 4)), v: s.escarcha.abierta ? `= ${d(crecimientoEscarcha(s), 5)}` : '' },
        { r: g.rotulo.aporteEsc, g: c1.aporteEsc, v: s.escarcha.abierta ? `m = ${d(brilloEscarcha(s))} → +${d(aporteEscarcha(s))}` : '' },
        { r: g.rotulo.frenoEsc, g: c1.frenoEsc(d(EC.punto_ruptura)), v: s.escarcha.abierta ? `P = ${d(puntoRuptura(s))}` : '' },
        { r: g.rotulo.romperEsc, g: c1.romperEsc(EC.esquirlas_por_ruptura_div, d(EC.logX_tras_romper)), v: s.escarcha.abierta ? txt.cristal.cuantasEsquirlas(String(esquirlasAlRomper(s))) : '' },
      ]),
    ]
  }


  /** Las fórmulas de "Para curiosos" de cada mecánica (las de los colores, solo de los ya aparecidos). */
  const FORMULAS: Record<string, (s: State) => string[]> = {
    pila: () => ['pila'], caudal: () => ['caudal'], anillos: () => ['anillos'], compresion: () => ['compresion'],
    cascada: () => ['cascada'], mutaciones: () => ['mutaciones'], auto: () => ['auto'],
    colores: (s) => CFG1.colores.slice(0, Math.max(1, s.coloresDesbloqueados)).map((_, i) => `color${i}`),
    cristales: () => ['c2_cristales'], romper: () => ['c2_romper'], red: () => ['c2_red'], relicario: () => ['c2_relicario'],
    estratos: () => ['c2_estratos'], automat: () => ['c2_automat'], defectos: () => ['c2_defectos'], escarcha: () => ['c2_escarcha'],
  }
  function formulasDe(id: string, s: State): Formula[] {
    const ks = FORMULAS[id]?.(s)
    if (!ks) return []
    const todas = secciones(s)
    return ks.flatMap((k) => todas.find((x) => x.id === k)?.f ?? [])
  }

  const ACENTO: Record<string, string> = { pila: 'var(--ambar)', cristalizacion: 'var(--hielo)', fuego: '#ff8a3d', vacio: '#fff1e6' }
  const beta = true // la Capa 3 y la 4 son públicas; queda para la próxima
  const capas = $derived(capasAyuda(juego.s, beta))
  let capaElegida = $state<string>(recuerdo.capa)
  const capa = $derived<CapaAyuda>(capas.find((c) => c === capaElegida) ?? capas[0])
  const n = $derived(valores(juego.s))
  const lista = $derived(MECANICAS.filter((m) => m.capa === capa).map((m) => ({ m, e: entrada(m, juego.s, juego.vistos, n) })))
  const hechas = $derived(lista.filter((x) => x.e.abierta).length)
  let elegida = $state<string | null>(recuerdo.elegida[recuerdo.capa] ?? null)
  const actual = $derived(lista.find((x) => x.m.id === elegida) ?? lista.find((x) => x.e.abierta) ?? lista[0])
  const formulas = $derived(actual.e.abierta ? formulasDe(actual.m.id, juego.s) : [])
  /** Celular: la lista o la hoja, una a la vez. */
  let ficha = $state(false)
  let caja = $state<HTMLElement>()

  function elegirCapa(id: string) {
    capaElegida = recuerdo.capa = id
    elegida = recuerdo.elegida[id] ?? null
    ficha = false
  }
  function abrir(id: string) {
    elegida = recuerdo.elegida[capa] = id
    ficha = true
    caja?.scrollTo({ top: 0 })
  }
  // La tarjeta de una guía de la Capa 3 abre su página (juego.verAyuda).
  $effect(() => {
    const id = juego.ayudaEn
    if (!id || juego.panel !== 'ayuda') return
    juego.ayudaEn = null
    const m = MECANICAS.find((x) => x.id === id)
    if (!m || !capas.includes(m.capa)) return
    elegirCapa(m.capa)
    abrir(m.id)
  })
  const avalanchas = $derived.by(() => (void juego.verHistorial, historial.avalanchas.slice()))
</script>

<script lang="ts" module>
  // Lo elegido sobrevive a cerrar la pantalla (no va al guardado).
  export const recuerdo = { capa: 'pila', elegida: {} as Record<string, string> }
</script>

{#snippet candado()}
  <svg class="candado" width="11" height="13" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6" width="9" height="7" rx="1" /><path d="M3.5 6V4a2.5 2.5 0 0 1 5 0v2" /></svg>
{/snippet}

{#if juego.panel === 'ayuda'}
  <Pantalla titulo={txt.ayuda.titulo}>
    <!-- Con una sola capa no hay entre qué elegir: sin pestañas. -->
    {#snippet cabecera()}{#if capas.length > 1}<PestanasCapa pestanas={capas.map((id) => ({ id }))} activa={capa} elegir={elegirCapa} />{/if}{/snippet}
    <div class="ayuda" class:con-ficha={ficha} class:quieto={quieto()} style:--c={ACENTO[capa]}>
      <nav class="indice" aria-label={txt.logros.capas[capa]}>
        <p class="cuenta num" aria-hidden="true"><span class="barrita"><i style:width="{(hechas / lista.length) * 100}%"></i></span>{txt.ayuda.descubiertas(hechas, lista.length)}</p>
        <ol>
          {#each lista as { m, e }, i (m.id)}
            <li>
              <button class:bloqueada={!e.abierta} aria-current={actual.m.id === m.id ? 'true' : undefined} style:--p={m.color ?? 'var(--c)'} onclick={() => abrir(m.id)}>
                <span class="nro num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span class="punto" aria-hidden="true"></span>
                <span class="nombre">
                  <span class="t">{e.titulo}{#if !e.abierta}{@render candado()}{/if}</span>
                  {#if !e.abierta}<small>{e.req}</small>{/if}
                </span>
              </button>
            </li>
          {/each}
        </ol>
      </nav>

      <article class="ficha" bind:this={caja} aria-labelledby="ayuda-t">
        <button class="volver" onclick={() => (ficha = false)}>
          <svg width="8" height="12" viewBox="0 0 8 12" aria-hidden="true"><path d="M6.5 1 1.5 6l5 5" /></svg>{txt.ayuda.volver}
        </button>
        {#key actual.m.id}
          {@const e = actual.e}
          <div class="hoja" class:bloqueada={!e.abierta} style:--p={actual.m.color ?? 'var(--c)'}>
            <header>
              <p class="capa"><IconoCapa id={capa} />{txt.logros.capas[capa]}</p>
              <h2 id="ayuda-t"><span class="punto" aria-hidden="true"></span>{e.titulo}{#if !e.abierta}{@render candado()}{/if}</h2>
              <p class="desbloqueo"><span class="rot">{txt.ayuda.desbloqueo}</span>{e.req || txt.ayuda.siempre}</p>
            </header>
            {#if e.abierta}
              <p class="que">{e.que}</p>
              <section>
                <h3>{txt.ayuda.como}</h3>
                <p>{e.como}</p>
              </section>
              <section class="lectura">
                <h3>{txt.ayuda.numeros}</h3>
                <ul>{#each e.numeros as x}<li class="num">{x}</li>{/each}</ul>
              </section>
              <p class="consejo"><span class="rot">{txt.ayuda.consejo}</span>{e.consejo}</p>
              {#if formulas.length || actual.m.id === 'pila'}
                <details class="curiosos">
                  <summary>{g.curiosos}</summary>
                  {#if formulas.length}
                    <dl>
                      {#each formulas as x}
                        <dt>{x.r}</dt>
                        <dd><code>{x.g}</code>{#if x.v}<code class="valor num">{x.v}</code>{/if}</dd>
                      {/each}
                    </dl>
                  {/if}
                  {#if actual.m.id === 'pila'}
                    <h4>{g.derrumbesTitulo(d(CFG1.K_derrumbes_por_grano))}</h4>
                    <p>{g.derrumbesTexto}</p>
                    <h4>{g.potenciasTitulo}</h4>
                    <p>{g.potenciasTexto}</p>
                    <p class="ley"><code>{g.potenciasFormula}</code></p>
                    <Histograma {avalanchas} />
                    <h4>{g.ordenTitulo}</h4>
                    <p>{g.ordenTexto}</p>
                    <h4>{g.mini.titulo}</h4>
                    <p>{g.mini.ayuda}</p>
                    <MiniPila />
                  {/if}
                </details>
              {/if}
            {:else}
              <p class="aun">{txt.ayuda.bloqueada}</p>
            {/if}
          </div>
        {/key}
      </article>
    </div>
  </Pantalla>
{/if}

<style>
  /* Dos cajas fijas: el índice de la capa y la hoja de la mecánica. Scrollea cada una por su cuenta, nunca la pantalla. */
  .ayuda {
    display: grid; grid-template-columns: 17rem minmax(0, 40rem); justify-content: center; gap: 2.5rem;
    height: 100%; padding: 0.25rem 2rem 1.5rem;
  }
  .indice, .ficha { min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }

  /* ---- índice ---- */
  .cuenta { display: flex; align-items: center; gap: 0.625rem; margin: 0 0 0.5rem; padding-left: 0.25rem; font-size: 0.75rem; color: var(--apagado); }
  .barrita { flex: 1; height: 2px; background: var(--borde); }
  .barrita i { display: block; height: 100%; background: var(--c); box-shadow: 0 0 6px var(--c); }
  ol { display: grid; margin: 0; padding: 0; list-style: none; }
  .indice button {
    position: relative; display: grid; grid-template-columns: 1.5rem 0.5rem 1fr; align-items: center; gap: 0.625rem; width: 100%;
    min-height: 2.5rem; padding: 0.25rem 0.5rem 0.25rem 0.25rem; border: 0; background: none; color: var(--tenue);
    font: inherit; font-size: 0.9375rem; text-align: left; cursor: var(--mano, pointer); transition: color 0.15s, background-color 0.15s;
  }
  .indice button:hover { color: var(--tinta); }
  .indice button[aria-current='true'] { color: var(--tinta); background: linear-gradient(90deg, color-mix(in srgb, var(--c) 14%, transparent), transparent 85%); }
  .indice button[aria-current='true']::before { content: ''; position: absolute; left: 0; top: 0.375rem; bottom: 0.375rem; width: 2px; background: var(--c); }
  .nro { font-size: 0.6875rem; color: var(--apagado); text-align: right; }
  .punto { flex: none; width: 0.5rem; height: 0.5rem; border-radius: 1px; background: var(--p); }
  .bloqueada .punto { background: none; border: 1px dashed var(--apagado); }
  .nombre { display: grid; min-width: 0; }
  .t { display: flex; align-items: center; gap: 0.375rem; }
  .indice .bloqueada { color: var(--apagado); }
  .indice small { font-size: 0.75rem; line-height: 1.35; color: var(--apagado); text-wrap: pretty; }
  .candado { flex: none; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; opacity: 0.8; }

  /* ---- hoja ---- */
  .volver { display: none; }
  .hoja { padding: 0.25rem 0 2rem; animation: entrar 0.3s ease-out; }
  .quieto .hoja { animation: none; }
  @keyframes entrar { from { opacity: 0; translate: 0 0.375rem; } }
  .capa { display: flex; align-items: center; gap: 0.5rem; margin: 0 0 0.5rem; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--c); }
  .capa :global(svg) { width: 1.25rem; height: 1.25rem; }
  h2 { display: flex; align-items: center; gap: 0.75rem; margin: 0; font-size: 1.75rem; font-weight: 600; letter-spacing: -0.02em; text-wrap: balance; }
  h2 .punto { width: 0.75rem; height: 0.75rem; box-shadow: 0 0 0.875rem var(--p); }
  .quieto h2 .punto, .bloqueada h2 .punto { box-shadow: none; }
  .desbloqueo { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.25rem 0.625rem; margin: 0.625rem 0 0; font-size: 0.875rem; color: var(--tenue); }
  .rot { font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--apagado); }
  .bloqueada .desbloqueo { color: var(--tinta); }

  .que { margin: 1.5rem 0 0; font-size: 1.125rem; line-height: 1.5; color: var(--tinta); text-wrap: pretty; }
  section { margin-top: 1.5rem; }
  h3 { margin: 0 0 0.375rem; font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--apagado); }
  section p, .aun { margin: 0; font-size: 0.9375rem; line-height: 1.6; color: var(--tenue); text-wrap: pretty; }
  .aun { margin-top: 1.5rem; color: var(--apagado); }

  /* Los números, como una lectura de instrumento: renglones finos sobre un fondo más hondo. */
  .lectura ul {
    display: grid; margin: 0; padding: 0.25rem 0.875rem; list-style: none; border-left: 2px solid var(--c); background: rgb(0 0 0 / 0.22);
  }
  .lectura li { display: flex; align-items: center; min-height: 2.25rem; padding: 0.375rem 0; font-size: 0.9375rem; line-height: 1.4; color: var(--tinta); overflow-wrap: anywhere; }
  .lectura li + li { border-top: 1px solid rgb(255 255 255 / 0.05); }

  .consejo { display: grid; gap: 0.25rem; margin: 1.5rem 0 0; padding: 0.75rem 0 0; border-top: 1px solid var(--borde); font-size: 0.9375rem; line-height: 1.55; color: var(--tenue); }
  .consejo .rot { color: var(--c); }

  .curiosos { margin: 1.25rem 0 0; }
  .curiosos summary {
    display: inline-flex; align-items: center; gap: 0.5rem; min-height: 2.75rem; color: var(--c); font-size: 0.875rem;
    font-weight: 600; cursor: var(--mano, pointer); list-style: none;
  }
  .curiosos summary::-webkit-details-marker { display: none; }
  .curiosos summary::before { content: ''; width: 0.375rem; height: 0.375rem; border: solid currentColor; border-width: 0 1.5px 1.5px 0; rotate: -45deg; transition: rotate 0.2s; }
  .curiosos[open] summary::before { rotate: 45deg; }
  .curiosos dl { display: grid; gap: 0.875rem; margin: 0.25rem 0 0; padding-left: 1rem; border-left: 1px solid color-mix(in srgb, var(--c) 40%, transparent); }
  .curiosos dt { font-size: 0.75rem; color: var(--apagado); }
  .curiosos dd { display: grid; gap: 0.125rem; margin: 0.125rem 0 0; font-size: 0.875rem; overflow-wrap: anywhere; }
  .curiosos .valor { color: var(--tenue); }
  .curiosos h4 { margin: 1.75rem 0 0.375rem; font-size: 0.9375rem; font-weight: 600; text-wrap: balance; }
  .curiosos > p { margin: 0 0 0.5rem; font-size: 0.875rem; line-height: 1.6; color: var(--tenue); text-wrap: pretty; }
  code { font-family: inherit; font-variant-numeric: tabular-nums; }
  .ley { color: var(--tinta); }

  /* Celular: la lista o la hoja, una a la vez; la hoja vuelve con "‹ Mecánicas". */
  @media (max-width: 767px) {
    .ayuda { grid-template-columns: minmax(0, 1fr); gap: 0; padding: 0 1rem 0.75rem; }
    .ayuda.con-ficha .indice, .ayuda:not(.con-ficha) .ficha { display: none; }
    .indice button { min-height: 2.75rem; }
    .volver {
      display: inline-flex; align-items: center; gap: 0.5rem; min-height: 2.75rem; padding: 0 0.5rem 0 0; border: 0; background: none;
      color: var(--c); font: inherit; font-size: 0.875rem; font-weight: 600; cursor: var(--mano, pointer);
    }
    .volver svg { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
    .hoja { padding-top: 0; }
    h2 { font-size: 1.5rem; }
    .que { margin-top: 1.125rem; font-size: 1.0625rem; }
    section, .consejo { margin-top: 1.125rem; }
  }
</style>
