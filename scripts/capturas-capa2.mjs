// Capa 2 (beta): revisión de pantallas y capturas para itch (marketing/itch/capa2/), con Playwright sobre el build de producción.
// Las partidas son reales: el bot de tests/balance_capa2.test.ts guardadas al llegar a cada Fundición (con la marca de beta).
// uso: npm run build · npx vite preview --port 4173
//      node scripts/capturas-capa2.mjs revisar <url> <carpeta-partidas> <salida>   (todas las pantallas en 390×844, 360×640, 1366×768, 1920×1080)
//      node scripts/capturas-capa2.mjs itch    <url> <carpeta-partidas> <salida>   (PC 1920×1080 es/en, celular 1080×1920, GIF de la Fundición)
import { chromium } from 'playwright-core'
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const [modo, url, dirPartidas, out] = process.argv.slice(2)
const PARTIDA = process.env.PARTIDA ?? 'f99'
mkdirSync(out, { recursive: true })
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] })
const errores = []

/** Página nueva con la partida `nombre` cargada, en el idioma y tamaño pedidos, ya pasada la pantalla de título. */
async function abrir(nombre, idioma, W, H, dpr = 2, cambiar = (p) => {}) {
  const movil = W < 768
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: dpr, isMobile: movil, hasTouch: movil })
  const p = JSON.parse(readFileSync(`${dirPartidas}/${nombre}.json`, 'utf8'))
  p.guardadoEn = Date.now()
  cambiar(p)
  // Las guías de primera vez (txt.guia.indicador): un jugador con esta partida ya las vio.
  for (const k of 'tienda color0 color1 color2 color3 anillos compresion cascada mutaciones auto_compresion_auto auto c1_cristales c1_relicario c1_red c1_estratos c1_romper c1_automat c1_defectos c1_escarcha c1_anillo3 c1_pulido c1_defectos2'.split(' ')) p.vistos[k] = true
  // Antes de que cargue el juego: partida, ajustes (sin ahorro de batería para que se vea todo) y sin carteles de instalar/comunidad.
  await ctx.addInitScript(([partida, ajustes]) => {
    if (sessionStorage.getItem('cargada')) return
    sessionStorage.setItem('cargada', '1')
    localStorage.clear()
    localStorage.setItem('avalancha.instalar', '1'); localStorage.setItem('avalancha.comunidad', '1')
    localStorage.setItem('avalancha.ajustes', ajustes)
    localStorage.setItem('avalancha.guardado', partida)
  }, [JSON.stringify(p), JSON.stringify({ idioma, bateria: false, marco: 'ninguno' })])
  const pag = await ctx.newPage()
  pag.on('pageerror', (e) => errores.push(`${nombre} ${W}: ${e.message}`))
  pag.on('console', (m) => m.type() === 'error' && errores.push(`${nombre} ${W}: ${m.text()}`))
  await pag.goto(url); await espera(2500)
  await pag.click('.titulo button'); await espera(2500)
  await pag.addStyleTag({ content: '.avisos{display:none!important}' }) // los logros y avisos que salen al cargar
  await espera(3000) // la pila se llena: el resumen de la Capa 2 toma su foto de ella
  // Aviso de ausencia u otro cartel con botón: cerrarlo.
  for (let i = 0; i < 3; i++) { const b = pag.locator('[role=dialog] button').first(); if (await b.count()) { await b.click().catch(() => {}); await espera(600) } }
  return pag
}

const PANTALLAS = {
  arena: (p) => p.click('.capas .arena'),
  fundicion: (p) => p.click('.capas .capa2'),
  motor: (p) => p.click('.capas .motor'),
  ...Object.fromEntries(['red', 'estratos', 'escarcha', 'defectos', 'relicario'].map((k) => [k, async (p) => { await p.click('.capas .cristal'); await espera(800); await p.click(`nav.sistemas [data-guia="c1_${k}"]`) }])),
  automatizacion: (p) => p.click('.capas .auto'),
}

/** Lo que se puede medir: scroll de la página, cajas que scrollean, textos pisados, cortados o fuera de la pantalla, letra chica. */
const medir = (p) => p.evaluate(() => {
  const r = { pagina: document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1, scrollean: [], pisados: [], fuera: [], cortados: [], chicos: [] }
  const nombre = (e) => (e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/)[0] : '')) + ` "${(e.textContent ?? '').trim().slice(0, 30)}"`
  const vis = (e) => { const s = getComputedStyle(e); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 && e.getClientRects().length > 0 }
  const todos = [...document.querySelectorAll('body *')].filter(vis)
  for (const e of todos) {
    const s = getComputedStyle(e)
    if ((s.overflowY === 'auto' || s.overflowY === 'scroll') && e.scrollHeight > e.clientHeight + 1) r.scrollean.push(nombre(e))
    if ((s.overflowX === 'hidden' || s.textOverflow === 'ellipsis') && e.scrollWidth > e.clientWidth + 2 && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) r.cortados.push(nombre(e))
  }
  // Textos: elementos con texto propio, en la pantalla, que no estén dentro de una caja que scrollea (esos se pueden mover).
  const textos = todos.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && !e.closest('svg'))
  const cajas = textos.map((e) => { const rg = document.createRange(); rg.selectNodeContents(e); return { e, b: rg.getBoundingClientRect() } }).filter((x) => x.b.width > 0 && x.b.height > 0)
  for (const { e, b } of cajas) {
    if (b.right > innerWidth + 1 || b.bottom > innerHeight + 1 || b.left < -1 || b.top < -1) r.fuera.push(nombre(e))
    const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 11) r.chicos.push(`${nombre(e)} ${fs}px`)
  }
  for (let i = 0; i < cajas.length; i++) for (let j = i + 1; j < cajas.length; j++) {
    const a = cajas[i], c = cajas[j]
    if (a.e.contains(c.e) || c.e.contains(a.e)) continue
    const w = Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left), h = Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top)
    if (w > 3 && h > 3 && w * h > 0.15 * Math.min(a.b.width * a.b.height, c.b.width * c.b.height)) r.pisados.push(`${nombre(a.e)} ⟷ ${nombre(c.e)}`)
  }
  return r
})

if (modo === 'revisar') {
  for (const [W, H] of [[390, 844], [360, 640], [1366, 768], [1920, 1080]]) {
    const pag = await abrir(PARTIDA, process.env.IDIOMA ?? 'es', W, H, W < 768 ? 2 : 1)
    for (const [k, ir] of Object.entries(PANTALLAS).filter(([k]) => !process.env.SOLO || process.env.SOLO.split(',').includes(k))) {
      await ir(pag); await espera(k === 'estratos' || k === 'red' ? 3000 : 1500)
      await pag.screenshot({ path: `${out}/${W}x${H}-${k}.png` })
      console.log(`${W}x${H} ${k}`, JSON.stringify(await medir(pag)))
    }
    await pag.context().close()
  }
}

if (modo === 'itch') {
  const crudas = `${out}/crudas`; mkdirSync(crudas, { recursive: true })
  // PC: 1280×720 con densidad 2 (2560×1440), después a 1920×1080 con Pillow (scripts/itch_final.py), como las de la 1.0.
  // El reparto del bot en el momento de fundir es todo a Pila (los otros sectores en ×1,00); un jugador lo tiene repartido.
  // Y la pila del bot está casi vacía (acaba de hacer un Infinito): llena, como en las capturas de la 1.0, para la foto del
  // resumen y la cinemática.
  const repartido = (p) => { p.estado.fuego.repartos[0] = [0.35, 0.2, 0.2, 0.15, 0.1]; p.estado.fuego.reparto = 0; p.estado.granos = 3e7 }
  const pc = [['1-fundicion', 'fundicion'], ['2-motor', 'motor'], ['3-horno', 'estratos'], ['4-red-de-fuego', 'red']]
  for (const idioma of ['es', 'en']) {
    const pag = await abrir(PARTIDA, idioma, 1280, 720, 2, repartido)
    for (const [archivo, k] of pc) { await PANTALLAS[k](pag); await espera(3500); await pag.screenshot({ path: `${crudas}/capa2-${idioma}-${archivo}.png` }); console.log(idioma, archivo) }
    await pag.context().close()
  }
  // Celular: 540×960 con densidad 2 = 1080×1920.
  {
    const pag = await abrir(PARTIDA, 'es', 540, 960, 2, repartido)
    for (const [archivo, k] of [['1-fundicion', 'fundicion'], ['2-motor', 'motor'], ['3-horno', 'estratos']]) { await PANTALLAS[k](pag); await espera(3500); await pag.screenshot({ path: `${crudas}/celular-capa2-${archivo}.png` }); console.log('celular', archivo) }
    await pag.context().close()
  }
  // GIF: tocar Fundir y la cinemática entera (6 s), cuadro por cuadro.
  {
    const gif = `${crudas}/gif`; rmSync(gif, { recursive: true, force: true }); mkdirSync(gif, { recursive: true })
    const pag = await abrir(PARTIDA, 'es', 1280, 720, 1, repartido)
    await PANTALLAS.fundicion(pag); await espera(2500)
    // Screencast de CDP (cuadros a medida que se pintan; capturas sueltas daban ~4 por segundo): 1 s de la placa, tocar Fundir, la cinemática.
    const cdp = await pag.context().newCDPSession(pag), cuadros = []
    cdp.on('Page.screencastFrame', (f) => { cuadros.push({ data: f.data, t: f.metadata.timestamp }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) })
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, everyNthFrame: 1 })
    await espera(1000); await pag.click('.fundicion .gema')
    await espera(Number(process.env.GIF_MS ?? 6500))
    await cdp.send('Page.stopScreencast')
    // Cada cuadro dura hasta el siguiente (ffconcat), así el GIF va a la velocidad real aunque los cuadros lleguen desparejos.
    const lineas = ['ffconcat version 1.0']
    cuadros.forEach((c, k) => {
      const f = `${String(k).padStart(4, '0')}.jpg`; writeFileSync(`${gif}/${f}`, Buffer.from(c.data, 'base64'))
      lineas.push(`file ${f}`, `duration ${((cuadros[k + 1]?.t ?? c.t + 0.1) - c.t).toFixed(4)}`)
    })
    writeFileSync(`${gif}/lista.txt`, lineas.join('\n'))
    const n = cuadros.length, dur = cuadros.at(-1).t - cuadros[0].t
    console.log('cuadros del GIF', n, 'en', dur.toFixed(2), 's')
    await pag.context().close()
  }
}
console.log('errores', JSON.stringify(errores, null, 1))
await browser.close()
