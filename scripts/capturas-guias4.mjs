// Capa 4, prompt 12: cada mecánica tiene su guía la primera vez que se mira y su página de ayuda con la fórmula, en PC y celular. Nada se sale.
// uso: npm run dev · node scripts/capturas-guias4.mjs [url base] [carpeta]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_guias'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
const PC = { viewport: { width: 1366, height: 768 } }, CELU = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
await Promise.all([['pc', PC, 'es-AR'], ['celu', CELU, 'es-AR'], ['en', PC, 'en-US'], ['celu-en', CELU, 'en-US']].map(async ([n, op, locale]) => {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage(); p.setDefaultTimeout(20000); p.setDefaultNavigationTimeout(40000)
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  await p.goto(`${url}/privacidad.html`)
  const guardado = await p.evaluate(async (real) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real), i = c.estadoInicial()
    const viejos = Object.keys(c.RECOMPENSAS).filter((k) => !(k in c.CFG4.logros)) // una beta de antes: con los de las Capas 1 a 3, ninguno de la 4
    return g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, guias: true, capa3: true, capa4: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 },
      logros: { ...r.logros, ...Object.fromEntries(viejos.map((k) => [k, true])) }, estado: { ...i, tiempoTotal: 9e5, infinitos: 2, granos: 3e6, caudal: 60, estrella: { ...i.estrella, encendida: true, colapsos: 26, masa: 200, masaTotal: 9e5, elementos: 19, vacio: { ...i.estrella.vacio, cifras: 3 }, tRecord: 3e9 } } })
  }, REAL)
  await p.evaluate((t) => { localStorage.clear(); localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) }, guardado)
  await p.goto(url); await p.addStyleTag({ content: 'details { display: none !important }' })
  await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(2500)
  await p.evaluate(async () => { window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; J.panel = J.ausencia = null; J.guias = [] }); await espera(1500)
  // Todo abierto: los 25 elementos antes del Hierro, los niveles estelares y las piezas del Telescopio
  await p.evaluate(async () => {
    const c = await import('/src/core/index.ts'), e = J.s.estrella
    J.s = { ...J.s, red: { ...J.s.red, defectos: 4, escarcha: 1 }, escarcha: { ...J.s.escarcha, abierta: true }, estrella: { ...e, elementos: 25, masa: 9e5, masaTotal: 9e6, estelar: Object.keys(c.CFG4.estelar.nodos), vacio: { ...e.vacio, cifras: 6 } } }
  }); await espera(800)
  const fuera = () => p.evaluate(() => {
    const r = []; if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) r.push('la página scrollea')
    for (const el of document.querySelectorAll('.ayuda *:not(svg *)')) if ([...el.childNodes].some((x) => x.nodeType === 3 && x.data.trim()) && el.clientWidth && !el.closest('.sr') && (el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > innerWidth + 1)) r.push(`se corta "${el.textContent.trim().slice(0, 40)}"`)
    return r
  })
  // Las guías nuevas: se borra lo visto de esa sola y se mira su pantalla
  for (const [k, capa, donde] of [['c4_colapso', 'capa4', 'colapso'], ['c4_gravedad', 'capa4', 'colapso'], ['c4_evolucion', 'cristalizacion', 'red'], ['c4_telescopio', 'cristalizacion', 'escarcha'], ['c4_gemelo', 'capa4', 'planetas']]) {
    await p.evaluate(async ([k, capa, donde]) => {
      const { GUIAS_C3 } = await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)
      J.panel = null; J.guias = []; J.vistos = { ...J.vistos, cristales: true, ...Object.fromEntries(Object.keys(GUIAS_C3).map((g) => [g, g !== k])), ...Object.fromEntries(['relicario', 'red', 'estratos', 'automat', 'romper', 'defectos', 'escarcha', 'anillo3', 'pulido', 'defectos2', 'cristales'].map((g) => [`c2_${g}`, true])) }
      J.capa = capa; if (capa === 'capa4') J.sistema = donde; else J.pantalla = donde
    }, [k, capa, donde])
    let salio = false
    for (let i = 0; i < 16 && !salio; i++) { await espera(250); salio = await p.evaluate((k) => J.guias.includes(k), k) }
    if (!salio) fallas.push(`${n}: no salió la guía ${k}`)
    await espera(900); await p.screenshot({ path: `${out}/${k}-${n}.png` })
  }
  // Las páginas de ayuda de la Capa 4
  await p.evaluate(() => { J.guias = []; J.capa = 'capa4'; J.sistema = 'colapso' })
  for (const id of await p.evaluate(async () => (await import('/src/ui/ayudaCapas.ts')).MECANICAS.filter((m) => m.capa === 'vacio').map((m) => m.id))) {
    await p.evaluate((id) => { J.panel = 'ayuda'; J.ayudaEn = id }, id); await espera(600)
    for (const x of await fuera()) fallas.push(`${n} ayuda ${id}: ${x}`)
    if (await p.evaluate(() => /undefined|\bNaN\b/.test(document.querySelector('.ayuda')?.textContent ?? 'undefined'))) fallas.push(`${n} ayuda ${id}: texto roto`)
    await p.screenshot({ path: `${out}/ayuda-${id}-${n}.png` })
  }
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
