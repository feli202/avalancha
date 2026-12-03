// Marketing de la 2.0 (Capa 2: Fuego): capturas de cada pantalla nueva, GIFs y las piezas para el banner y el avatar.
// Partidas reales del bot de tests/balance_capa2.test.ts (jugar2), guardadas en varias Fundiciones.
// uso: npm run build · npx vite preview --port 4173
//      node scripts/capturas-2.0.mjs <url> <carpeta-partidas> <salida>
import { chromium } from 'playwright-core'
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'

const [url, dirPartidas, out] = process.argv.slice(2)
const crudas = `${out}/crudas`; mkdirSync(crudas, { recursive: true })
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] })
const errores = []
const SOLO = process.env.SOLO?.split(',')
const quiero = (k) => !SOLO || SOLO.includes(k)

/** Página nueva con la partida cargada (idioma inglés), ya pasada la pantalla de título y sin guías ni avisos. */
async function abrir(nombre, W, H, dpr = 2, cambiar = () => {}) {
  const movil = W < 768
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: dpr, isMobile: movil, hasTouch: movil })
  const p = JSON.parse(readFileSync(`${dirPartidas}/${nombre}.json`, 'utf8'))
  p.guardadoEn = Date.now()
  p.estado.energia = [2.7, 6]; p.estado.maxEnergia = [2.7, 6] // en la vuelta, no recién fundida
  p.estado.auto.infinito = false // el Infinito automático vacía la Energía a cada rato
  p.estado.granos = 3e7 // la pila llena, como la de un jugador (el bot la guarda recién vaciada)
  p.estado.fuego.repartos[0] = [0.35, 0.2, 0.2, 0.15, 0.1]; p.estado.fuego.reparto = 0
  // Las guías de primera vez y la intro de la Cristalización: un jugador con esta partida ya las vio.
  p.vistos ??= {}
  for (const k of 'guias cristales derrumbes cristales_s auto_caudal auto_ambar auto_coral auto_jade auto_violeta auto_cascada auto_mutaciones auto tienda color0 color1 color2 color3 anillos compresion cascada mutaciones auto_compresion_auto c1_cristales c1_relicario c1_red c1_romper c1_estratos c1_automat c1_defectos c1_escarcha c1_anillo3 c1_pulido c1_defectos2 c2_fundicion c2_calor_pila c2_liberaciones c2_motor c2_reparto c2_temple c2_flujo c2_hitos c2_bif c2_camino c2_brasas c2_conexiones c2_relicario c2_horno c2_optica c2_escarcha c2_giro'.split(' ')) p.vistos[k] = true
  cambiar(p)
  await ctx.addInitScript(([partida, ajustes]) => {
    if (sessionStorage.getItem('cargada')) return
    sessionStorage.setItem('cargada', '1')
    localStorage.clear()
    localStorage.setItem('avalancha.instalar', '1'); localStorage.setItem('avalancha.comunidad', '1')
    localStorage.setItem('avalancha.ajustes', ajustes)
    localStorage.setItem('avalancha.guardado', partida)
  }, [JSON.stringify(p), JSON.stringify({ idioma: 'en', bateria: false, marco: 'ninguno' })])
  const pag = await ctx.newPage()
  pag.on('pageerror', (e) => errores.push(`${nombre} ${W}: ${e.message}`))
  pag.on('console', (m) => m.type() === 'error' && errores.push(`${nombre} ${W}: ${m.text()}`))
  await pag.goto(url); await espera(2500)
  await pag.click('.titulo button'); await espera(2500)
  // Avisos, logros y tarjetas de guía: un jugador ya los vio; en las capturas tapan la pantalla.
  await pag.addStyleTag({ content: '.avisos,.guia-tarjeta,.indicador,[class*="anillo-guia"]{display:none!important}' })
  await pag.evaluate(() => { for (const k of Object.keys(localStorage)) void k })
  await espera(3000)
  for (let i = 0; i < 3; i++) { const b = pag.locator('[role=dialog] button').first(); if (await b.count()) { await b.click().catch(() => {}); await espera(600) } }
  return pag
}
const cristal = async (p, k) => { await p.click('.capas .cristal'); await espera(800); await p.click(`nav.sistemas [data-guia="c1_${k}"]`) }
const IR = {
  arena: (p) => p.click('.capas .arena'),
  motor: async (p) => { await espera(1000); await p.click('.capas .motor'); await espera(800); if (!(await p.locator('.vistas').count())) await p.click('.capas .motor') },
  hitos: async (p) => { await p.click('.capas .motor'); await espera(800); await p.click('.vistas [data-guia="c2_hitos"]') },
  bif: async (p) => { await p.click('.capas .motor'); await espera(800); await p.click('.vistas [data-guia="c2_bif"]') },
  red: (p) => cristal(p, 'red'),
  horno: async (p) => { await cristal(p, 'estratos'); await espera(1500); for (let i = 0; i < 10; i++) { await p.locator('.gema.paso').nth(1).click().catch(() => {}); await espera(250) } },
  estratos: (p) => cristal(p, 'estratos'),
  escarcha: (p) => cristal(p, 'escarcha'),
  defectos: (p) => cristal(p, 'defectos'),
  relicario: (p) => cristal(p, 'relicario'),
  automatizacion: async (p) => { await p.click('.capas .auto'); await espera(800); await p.getByRole('tab', { name: 'Fire' }).click().catch(() => p.getByText('Fire', { exact: true }).first().click().catch(() => {})) },
  ignicion: (p) => p.click('.capas .capa3'),
}
/** Cierra las guías que el juego haya puesto en cola (no se ven, pero bloquean clics). */
const sinGuias = (p) => p.evaluate(() => document.activeElement?.blur()) // sin el marco de foco del último clic

// PC: 1280×720 a densidad 2 (2560×1440), después a 1920×1080 con Pillow.
const PC = [
  ['01-smelt', 'f330', 'arena'], ['02-engine', 'f330', 'motor'], ['03-milestones', 'f330', 'hitos'], ['04-forks', 'f330', 'bif'],
  ['05-fire-lattice', 'f330', 'red'], ['06-kiln', 'f330', 'horno'], ['07-strata', 'f330', 'estratos'], ['08-eternal-frost', 'f330', 'escarcha'],
  ['09-defect-tiers', 'f330', 'defectos'], ['10-fire-reliquary', 'f330', 'relicario'], ['11-automation', 'f330', 'automatizacion'],
  ['12-ignition', 'final', 'ignicion'],
]
const porPartida = (lista) => Object.entries(lista.reduce((a, x) => ((a[x[1]] ??= []).push(x), a), {}))
if (quiero('pc')) for (const [nombre, xs] of porPartida(PC)) {
  const pag = await abrir(nombre, 1280, 720)
  for (const [archivo, , k] of xs) { await IR[k](pag); await espera(k === 'red' || k === 'estratos' || k === 'horno' ? 4000 : 2500); await sinGuias(pag); await pag.mouse.move(2, 2); await espera(300); await pag.screenshot({ path: `${crudas}/pc-${archivo}.png` }); console.log('pc', archivo) }
  await pag.context().close()
}
// Celular: 540×960 a densidad 2 = 1080×1920.
const CEL = [['1-sand-hot', 'f330', 'arena'], ['2-engine', 'f330', 'motor'], ['3-fire-lattice', 'f330', 'red'], ['4-reliquary', 'f330', 'relicario'], ['5-kiln', 'f330', 'horno']]
if (quiero('cel')) for (const [nombre, xs] of porPartida(CEL)) {
  const pag = await abrir(nombre, 540, 960)
  for (const [archivo, , k] of xs) { await IR[k](pag); await espera(k === 'red' || k === 'horno' ? 4000 : 2500); await sinGuias(pag); await pag.mouse.move(2, 2); await espera(300); await pag.screenshot({ path: `${crudas}/cel-${archivo}.png` }); console.log('cel', archivo) }
  await pag.context().close()
}
// Las pilas de cada capa, solas (para el banner y el avatar): el canvas de la Arena en cada etapa.
if (quiero('pilas')) for (const [archivo, nombre, cambiar] of [
  ['pila-capa2', 'f330', () => {}],
  ['pila-capa2-fria', 'f3', () => {}],
]) {
  const pag = await abrir(nombre, 1080, 1080, 1, cambiar)
  await IR.arena(pag); await espera(5000)
  const c = pag.locator('canvas').first()
  await c.screenshot({ path: `${crudas}/${archivo}.png` }).catch((e) => console.log('pila', archivo, e.message))
  console.log('pila', archivo)
  await pag.context().close()
}

// El círculo de plasma de la Capa 3, sin la placa de encima (para el banner y el avatar).
if (quiero('plasma')) {
  const pag = await abrir('final', 1280, 720)
  await IR.ignicion(pag); await espera(3000)
  await pag.addStyleTag({ content: '.placa.cierre{visibility:hidden!important}' }); await espera(800)
  await pag.mouse.move(2, 2); await pag.screenshot({ path: `${crudas}/plasma.png` }); console.log('plasma')
  await pag.context().close()
}

/** Graba la página `ms` milisegundos con el screencast de CDP y deja los cuadros con su duración (ffconcat) en `dir`. */
async function grabar(pag, dir, ms, accion = async () => {}) {
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true })
  const cdp = await pag.context().newCDPSession(pag), cuadros = []
  cdp.on('Page.screencastFrame', (f) => { cuadros.push({ data: f.data, t: f.metadata.timestamp }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, everyNthFrame: 1 })
  await espera(600); await accion(); await espera(ms)
  await cdp.send('Page.stopScreencast')
  const lineas = ['ffconcat version 1.0']
  cuadros.forEach((c, k) => {
    const f = `${String(k).padStart(4, '0')}.jpg`; writeFileSync(`${dir}/${f}`, Buffer.from(c.data, 'base64'))
    lineas.push(`file ${f}`, `duration ${((cuadros[k + 1]?.t ?? c.t + 0.1) - c.t).toFixed(4)}`)
  })
  writeFileSync(`${dir}/lista.txt`, lineas.join('\n'))
  console.log('gif', dir, cuadros.length, 'cuadros')
}
if (quiero('gif')) {
  if (process.env.GIF !== 'motor') {
  // 1) Fundir: tocar el botón de la Arena, confirmar y la cinemática.
  { const pag = await abrir('f330', 1280, 720, 1); await IR.arena(pag); await espera(1500)
    await grabar(pag, `${crudas}/gif-smelt`, 6500, async () => { await pag.click('button.fundir'); await espera(700); await pag.click('[role=dialog] .gema.fuego').catch(() => {}) })
    await pag.context().close() }
  // 2) La pila caliente en la Arena: avalanchas con la Temperatura alta.
  { const pag = await abrir('f330', 1280, 720, 1); await IR.arena(pag); await espera(2500); await grabar(pag, `${crudas}/gif-hot-pile`, 5000); await pag.context().close() }
  }
  // 3) Recorrido por el Motor: Reparto → Hitos → Bifurcaciones.
  { const pag = await abrir('f330', 1280, 720, 1); await IR.motor(pag); await espera(2500)
    await sinGuias(pag); await pag.mouse.move(2, 2)
    await grabar(pag, `${crudas}/gif-engine`, 4500, async () => { await espera(800); await pag.getByRole('button', { name: 'Heat', exact: true }).click().catch(() => {}); await espera(800); await pag.mouse.move(2, 2) })
    await pag.context().close() }
}
console.log('errores', JSON.stringify(errores, null, 1))
await browser.close()
