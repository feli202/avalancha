// Capa 4, prompt 13B: las capturas de la página de itch (marketing/itch/capa4/), del build de producción. 4 de PC por idioma, 3 de celular y un GIF de un Colapso.
// La partida se arma en el servidor de desarrollo (guardado y núcleo reales), se carga en el build y se navega a clics.
// uso: npm run dev · npm run build && npx vite preview --port 4173 · node scripts/capturas-itch-capa4.mjs [dev] [prod] [carpeta]   (pide ffmpeg)
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'

const [dev = 'http://localhost:5173', prod = 'http://localhost:4173', out = 'marketing/itch/capa4'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8'), espera = (ms) => new Promise((r) => setTimeout(r, ms)), errores = []
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

// ---- la partida: a mitad de la Capa 4, con lo que se abre hasta el Argón ----
const d = await b.newPage(); await d.goto(dev)
await d.waitForFunction(() => performance.getEntriesByType('resource').some((e) => /ui\/juego\.svelte\.ts/.test(e.name)))
const guias = readFileSync('src/strings/es.ts', 'utf8').match(/\bc[34]_\w+/g) // vistas: que no salga ninguna en la foto
const guardado = await d.evaluate(async ([real, guias]) => {
  const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts')
  const j = await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)
  const r = g.importar(real), e = r.estado, i = c.estadoInicial(), o = (radio, xp) => ({ xp, radio, quieta: 4000 })
  const estado = { ...e, infinitos: 12, compresiones: 9, auto: Object.fromEntries(Object.keys(e.auto).map((k) => [k, false])), escarcha: { ...e.escarcha, abierta: true },
    fuego: { ...e.fuego, brasas: 5e4, brasasTotales: 4e5, fundiciones: 40, nodos: Object.keys(i.red).filter((k) => c.NODOS_FUEGO.includes(k)), vidrio: e.cristales.constructor.pow10(60), temple: 120, tAct: 31000, tMax: 31200 },
    estrella: { ...i.estrella, encendida: true, colapsos: 15, masa: 41200, masaTotal: 163000, elementos: 17, fusion: 0.62, tRecord: 2.1e6, tVuelta: 14000,
      orbitas: { cauce: o(1, 4e5), cascada: o(1.587, 2.4e5), mutaciones: o(2.52, 9e4) }, cometa: 90, neb: 7.5, nebulosa: { ...i.estrella.nebulosa, condensacion: 3, brillo: 2 },
      vacio: { ...i.estrella.vacio, cifras: 4, rad: 2300, radTotal: 9e4, record: 44, mejoras: { fuerza: 6, redondeo: 5 } } } }
  const vistos = { ...j.yaVisto(estado, r.vistos), ...Object.fromEntries(guias.map((k) => [k, true])), cristales: true, capa3: true, capa4: true, temple: true, optica: true, red_anillo3: true }
  return g.serializar({ ...r, estado, vistos, guardadoEn: Date.now(), beta: { codigo: 'ABCD2345', desde: 1.71e12 }, logros: { ...r.logros, ...Object.fromEntries(Object.keys(c.RECOMPENSAS).map((k) => [k, true])) } })
}, [REAL, guias])
await d.close()

async function abrir(op, locale) {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage()
  p.on('pageerror', (e) => errores.push(e.message))
  await p.goto(`${prod}/privacidad.html`)
  await p.evaluate((t) => { localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.comunidad', '1'); localStorage.setItem('avalancha.instalar', '1'); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) }, guardado)
  await p.goto(prod); await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(2500)
  await p.locator('[data-capa=capa4], button', { hasText: /^\s*(Vacío|Void)/ }).first().click(); await espera(1500)
  return p
}
const ir = async (p, i) => { await p.locator('main.capa4 .pestanas-hielo button').nth(i).click(); await espera(2500); await p.mouse.move(2, 2); await espera(400) }
const PANTALLAS = [['colapso', 0], ['elementos', 1], ['planetas', 2], ['cuadratura', 3], ['espacio', 4]]
async function tanda(op, locale, nombre, cuales) {
  const p = await abrir(op, locale)
  for (const [k, [s, i]] of cuales.entries()) {
    await ir(p, i)
    if (s === 'elementos') { await p.locator('.el').nth(10).click(); await espera(900) } // la ficha del Sodio
    await p.screenshot({ path: `${out}/${nombre(k + 1, s)}.png` })
  }
  await p.context().close()
}
// ---- el GIF: un Colapso entero, con el Núcleo y las Masas solares cambiando; va primero y solo: fluido, y antes del minuto en que el juego cuenta la ausencia ----
const p = await abrir({ viewport: { width: 1280, height: 720 } }, 'en-US'); await ir(p, 0)
const dir = mkdtempSync(`${tmpdir()}/colapso-`), cdp = await p.context().newCDPSession(p), cuadros = []
cdp.on('Page.screencastFrame', (f) => { writeFileSync(`${dir}/${cuadros.length}.jpg`, Buffer.from(f.data, 'base64')); cuadros.push(f.metadata.timestamp); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }) })
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 95, everyNthFrame: 2 }); await espera(1000)
await p.locator('main.capa4 footer .gema').click({ timeout: 5000 }); await espera(150)
const si = p.locator('[role=dialog] button', { hasText: /^\s*(Colapsar|Collapse)/ }); if (await si.count()) await si.first().click()
await espera(5600); await cdp.send('Page.stopScreencast'); cdp.removeAllListeners('Page.screencastFrame') // un cuadro tardío escribía en la carpeta ya borrada
writeFileSync(`${dir}/lista.txt`, cuadros.map((t, i) => `file '${i}.jpg'\nduration ${Math.max(0.001, (cuadros[i + 1] ?? t + 0.05) - t).toFixed(4)}`).join('\n'))
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', `${dir}/lista.txt`, '-vf', 'fps=15,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle', '-loop', '0', `${out}/capa4-colapso-720.gif`])
rmSync(dir, { recursive: true }); await p.context().close()

// ---- las fotos ----
const PC = { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 } // 1920×1080
// De a una: tres pestañas con WebGL a la vez agotaban la memoria.
for (const [i, l] of [['en', 'en-US'], ['es', 'es-AR']]) await tanda(PC, l, (k, s) => `capa4-${i}-${k}-${s}-1920x1080`, PANTALLAS)
await tanda({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true }, 'en-US', (k, s) => `celular-capa4-${k}-${s}-1080x1920`, PANTALLAS.slice(0, 3))
await b.close()
console.log(`${cuadros.length} cuadros en ${(cuadros.at(-1) - cuadros[0]).toFixed(1)} s`, errores.length ? errores : 'sin errores')
