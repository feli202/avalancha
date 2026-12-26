// Corre los bots de la Capa 4 (bot4.ts) a la vez, un hilo por bot. Lo usa balance_capa4.test.ts; a mano, para mirar vuelta por vuelta:
//   node tests/correr4.mjs normal 22      (bot y horas de juego)
import { mkdirSync, writeFileSync } from 'node:fs'
import { Worker } from 'node:worker_threads'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const DIR = 'node_modules/.cache/avalancha-bot4'
/** `bots`: [nombre, horas de tope]. */
export async function correr(bots, vivo = false) {
  mkdirSync(DIR, { recursive: true })
  await build({ configFile: false, logLevel: 'error', ssr: { noExternal: true }, define: { 'import.meta.env.MODE': '"lento"' }, build: { ssr: 'tests/bot4.worker.ts', outDir: DIR, emptyOutDir: false, minify: false, rollupOptions: { output: { entryFileNames: 'bot4.mjs' } } } })
  return Promise.all(bots.map(([bot, horas]) => new Promise((bien, mal) => {
    const w = new Worker(pathToFileURL(`${DIR}/bot4.mjs`), { workerData: { bot, tmax: horas * 3600, vivo } })
    w.on('message', (m) => (typeof m === 'string' ? console.log(m) : bien(m))); w.once('error', mal)
  })))
}
if (process.argv[1]?.endsWith('correr4.mjs')) {
  const [r] = await correr([[process.argv[2] ?? 'normal', +(process.argv[3] ?? 22)]], true)
  writeFileSync(`${DIR}/${r.bot}.json`, JSON.stringify(r))
  console.log(`${r.bot}: ${(r.t / 3600).toFixed(2)} h en ${r.reloj.toFixed(0)} s de reloj; ${JSON.stringify(r.s)}`)
}
