// Capa 4, prompt 4: recorre la entrada y el Colapso con partidas guardadas ANTES de la Capa 4, en PC y celular, saca las capturas y
// controla que nada scrollee, tire errores ni pierda la partida.
// uso: npm run dev · node scripts/capturas-colapso.mjs [url base] [carpeta] [pc|celu]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_colapso', solo] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8'), MITAD = readFileSync('tests/fixtures/mitad_capa2.json', 'utf8')
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] })

/** El texto de un guardado de la versión anterior (sin nada de la Capa 4) ya en la Ignición: la partida real, llevada hasta ahí. */
const enIgnicion = (p, beta) => p.evaluate(async ([real, beta]) => {
  const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts')
  const r = g.importar(real), logros = Object.fromEntries(Object.keys(c.RECOMPENSAS).map((k) => [k, true]))
  const d = JSON.parse(g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, capa3: true, capa4: true }, logros: { ...r.logros, ...logros },
    beta: beta ? { codigo: 'ABCD2345', desde: 1.71e12 } : undefined,
    estado: { ...r.estado, infinitos: 12, compresiones: 9, fuego: { ...r.estado.fuego, brasas: 5e4, brasasTotales: 4e5, fundiciones: 40, nodos: [...c.NODOS_FUEGO], temple: 120, tAct: 5100, tMax: 5900 } } }))
  delete d.estado.estrella; delete d.estado.auto.colapso
  return JSON.stringify(d)
}, [REAL, beta])

await Promise.all([['pc', { viewport: { width: 1366, height: 768 } }], ['celu', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]].filter(([n]) => !solo || n === solo).map(async ([n, op]) => {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale: 'es-AR' }), p = await ctx.newPage(); p.setDefaultTimeout(20000); p.setDefaultNavigationTimeout(30000)
  const ok = (que, x) => x || fallas.push(`${n}: ${que}`)
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  const foto = async (nombre) => {
    ok(`${nombre}: la página scrollea`, !(await p.evaluate(() => document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1)))
    await p.screenshot({ path: `${out}/${nombre}-${n}.png` })
  }
  /** Carga el juego con ese guardado (null: el que haya) y pasa el título. */
  const abrir = async (texto) => {
    await p.goto(`${url}/privacidad.html`); await p.evaluate((t) => { if (t) { localStorage.clear(); localStorage.setItem('avalancha.guardado', t) }
      localStorage.setItem('avalancha.ajustes', JSON.stringify({ ...JSON.parse(localStorage.getItem('avalancha.ajustes') ?? '{}'), estadisticas: false, estadisticasElegidas: true })) }, texto)
    await p.goto(url); await p.addStyleTag({ content: 'details { display: none !important }' }) // el panel de debug, afuera de la foto
    await p.getByRole('button', { name: 'Continuar', exact: true }).click(); await espera(3200)
    await p.evaluate(async () => { // con la misma dirección que cargó el juego (Vite le agrega ?t= si se editó): otra sería otra copia del módulo
      window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; J.panel = J.ausencia = null; J.guias = [] })
  }
  const estado = () => p.evaluate(() => ({ e: { ...J.s.estrella }, cine: J.cinematica, inf: J.s.infinitos, fun: J.s.fuego.fundiciones, tMax: J.s.fuego.tMax, logros: J.s.logros.length }))
  const ir = async (capa) => { await p.evaluate((c) => (J.capa = c), capa); await espera(1500) }
  const poner = async (f) => { await p.evaluate(f); await espera(900) }
  await p.goto(`${url}/privacidad.html`) // una página sin el juego: si estuviera abierto, al salir pisaría el guardado

  // Una partida pública en la Ignición: sigue "Próximamente", sin entrada.
  await abrir(await enIgnicion(p, false)); await ir('capa4')
  ok('la pública ve la entrada', (await p.getByRole('button', { name: 'Encender la estrella' }).count()) === 0)
  await foto('0-publica')

  // Una partida beta que ya estaba en la Ignición: entra.
  await abrir(await enIgnicion(p, true)); await ir('capa4'); await foto('1-ignicion')
  const antes = await estado()
  await p.getByRole('button', { name: 'Encender la estrella' }).click(); await espera(400); await foto('2-pregunta')
  await p.getByRole('button', { name: 'Encender', exact: true }).click()
  for (const [i, ms] of [[1, 1500], [2, 1500], [3, 1500]]) { await espera(ms); await p.screenshot({ path: `${out}/3-entrada${i}-${n}.png` }) }
  await espera(5000); await foto('4-estrella')
  const d = await estado()
  ok('la entrada no reinició o no encendió', d.e.encendida && d.inf === 0 && d.fun === 0 && d.tMax === 300 && d.cine === '' && d.logros === antes.logros)
  ok('sin copia de antes', await p.evaluate(() => JSON.parse(localStorage.getItem('avalancha.copia.antesDeLaCapa4')).estado.fuego.fundiciones === 40))
  await ir('arena'); await espera(2500); await foto('5-arena')

  // Recargar conserva la estrella; con el Núcleo caliente, el desglose y el Colapso.
  await abrir(null); ok('recargar perdió la estrella', (await estado()).e.encendida)
  await ir('capa4'); await poner(() => (J.s = { ...J.s, fuego: { ...J.s.fuego, tAct: 5200, tMax: 7400 } })); await foto('6-listo')
  if (n === 'pc') {
    const t = await p.evaluate(() => new Promise((r) => { const v = []; let a = performance.now(); const f = (x) => { v.push(x - a); a = x; v.length < 180 ? requestAnimationFrame(f) : r(v.slice(2).sort((x, y) => x - y)) }; requestAnimationFrame(f) }))
    console.log(`pc: cuadro mediano ${t[88].toFixed(1)} ms, el 1 % peor ${t[175].toFixed(1)} ms`)
  }
  for (const r of ['Arena', 'Cristales', 'Brasas', 'Temperatura', 'Vidrio']) {
    const boton = p.locator('.rayo', { hasText: r }); await boton.click(); await espera(400)
    const c = await p.locator('.ficha').boundingBox(); ok(`la ficha de ${r} se sale`, c && c.x >= 0 && c.y >= 0 && c.x + c.width <= op.viewport.width && c.y + c.height <= op.viewport.height)
    await foto(`7-desglose-${r}`); await p.keyboard.press('Escape')
  }
  await p.getByRole('button', { name: /^Colapsar/ }).click(); await espera(400); await foto('8-pregunta')
  await p.getByRole('dialog').getByRole('button', { name: 'Colapsar' }).click()
  for (const i of [1, 2, 3, 4]) { await espera(500); await p.screenshot({ path: `${out}/9-colapso${i}-${n}.png` }) }
  await espera(4500); await foto('9-despues')
  const f = await estado(); ok(`el Colapso dio ${JSON.stringify(f.e)}`, f.e.colapsos === 1 && f.e.masa === 49 && f.e.masaTotal === 49 && f.tMax === 300)

  // Muy adelante: la ventana de la regla corre y los números largos entran.
  await poner(() => (J.s = { ...J.s, estrella: { encendida: true, colapsos: 40, masa: 1234567, masaTotal: 23456789 }, fuego: { ...J.s.fuego, tAct: 1.1e7, tMax: 1.3e7 } })); await foto('10-tarde')

  // Una partida de mitad de la Capa 2, de antes: ni rastro de la Capa 4.
  await abrir(MITAD); ok('la de mitad de la Capa 2 muestra la Capa 4', (await p.locator('nav.capas .capa4').count()) === 0 && !(await estado()).e.encendida)
  await foto('11-mitad-capa2')
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? fallas.join('\n') : 'sin fallas')
