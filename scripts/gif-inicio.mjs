// GIF del arranque de una partida nueva, jugada de verdad: toques y compras, en la build. uso: node scripts/gif-inicio.mjs [url de vite preview] [salida.gif]
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'

const [url = 'http://localhost:4173', salida = 'release/3.0/gifs/first-minute-720.gif'] = process.argv.slice(2), espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block', locale: 'en-US' })).newPage()
await p.goto(`${url}/privacidad.html`)
await p.evaluate(() => { localStorage.setItem('avalancha.comunidad', '1'); localStorage.setItem('avalancha.instalar', '1'); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) })
await p.goto(url); await espera(1500); await p.locator('.titulo button').first().click(); await espera(2500)
const dir = mkdtempSync(`${tmpdir()}/inicio-`), cdp = await p.context().newCDPSession(p), t = []
cdp.on('Page.screencastFrame', (f) => { writeFileSync(`${dir}/${t.length}.jpg`, Buffer.from(f.data, 'base64')); t.push(f.metadata.timestamp); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }) })
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, everyNthFrame: 3 })
for (const fin = Date.now() + 26000; Date.now() < fin;) {
  await p.mouse.click(600 + Math.random() * 80, 330 + Math.random() * 60); await espera(110)
  await p.evaluate(() => document.querySelector('.fila.puede')?.click())
}
await cdp.send('Page.stopScreencast'); cdp.removeAllListeners('Page.screencastFrame')
writeFileSync(`${dir}/lista.txt`, t.map((x, i) => `file '${i}.jpg'\nduration ${Math.max(0.001, (t[i + 1] ?? x + 0.05) - x).toFixed(4)}`).join('\n'))
// A ×2: 13 s de GIF.
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', `${dir}/lista.txt`, '-vf', 'setpts=PTS/2,fps=10,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=none:diff_mode=rectangle', '-loop', '0', salida])
rmSync(dir, { recursive: true }); await b.close()
