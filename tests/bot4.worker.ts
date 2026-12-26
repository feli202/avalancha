// Un bot de la Capa 4 en su propio hilo (correr4.mjs lo compila y lo arranca).
// @ts-expect-error: módulo de Node sin tipos (el proyecto no instala @types/node)
import { parentPort, workerData } from 'node:worker_threads'
import { jugar4 } from './bot4'
const { bot, tmax, vivo } = workerData
// @ts-expect-error: ídem
const t0 = process.hrtime.bigint()
const r = jugar4(bot, tmax, vivo ? (l) => parentPort.postMessage(l) : undefined)
// @ts-expect-error: ídem
parentPort.postMessage({ ...r, reloj: Number(process.hrtime.bigint() - t0) / 1e9 })
