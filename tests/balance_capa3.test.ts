// Capa 3 (beta), pulido fase 10: el bot de balance/sim_capa3.py jugando la Capa 3 entera con el núcleo real, desde la partida real de
// fin de Capa 2 (migrada a 1e308) hasta la Ignición (5.778 K), contra docs/capa3/pulido/ritmo.md (pulido.objetivos), con los bots
// de control del simulador (nunca enfría, siempre fuego).
// Lento (varios minutos): no corre con `npm test`; correrlo con `npm run test:capa3`.
import { beforeAll, describe, expect, it } from 'vitest'
import REAL from '../docs/capa3/partidas/mi_partida_fin_capa2.txt?raw'
import { BIFURCACIONES, HITOS, campoInvalido, cargas1, puedeFundir, topeCristales, type State } from '../src/core'
import { deserializar, importar, serializar } from '../src/guardado/guardado'
import { C2, H, PU, chequear, hm, jugar2, type Partida2 } from './bot3'

const lento = import.meta.env.MODE !== 'lento'

describe.skipIf(lento)('balance de la Capa 3 (pulido): núcleo real contra pulido/ritmo.md, revisa cada 15 s (lento)', () => {
  let p: Partida2, c: ReturnType<typeof chequear>, nunca: Partida2, fuego: Partida2
  const alFundir: State[] = [] // la partida al llegar a cada Fundición, para el guardado
  beforeAll(() => {
    p = jugar2(15, 14 * H, (s) => void alFundir.push(s))
    c = chequear(p)
    const tIgn = p.eventos.Ignicion ?? p.t, tm = PU.control.nunca_enfria_x * tIgn + 1800
    nunca = jugar2(15, tm, undefined, 'nunca_enfria')
    fuego = jugar2(15, tm, undefined, 'siempre_fuego')
    const ign = (x: Partida2) => (x.eventos.Ignicion !== undefined ? hm(x.eventos.Ignicion) : `> ${hm(x.t)}`)
    console.log([
      `Capa 3 (pulido) en el núcleo: ${hm(p.t)} h, ${p.s.fuego.fundiciones} Fundiciones, T máx ${Math.round(p.s.fuego.tMax)} K, Temple ${Math.round(p.s.fuego.temple)} (${p.s.fuego.ciclos} ciclos), Brasas totales ${p.s.fuego.brasasTotales}`,
      ...c.filas.map((f) => `  ${f.nombre.padEnd(44)} ${f.a === f.b ? hm(f.a * H) : `${hm(f.a * H)}-${hm(f.b * H)}`}  ${f.t === undefined ? '--' : hm(f.t)}  ${f.ok ? 'ok' : 'FUERA'}`),
      `  en rango: ${c.filas.filter((f) => f.ok).length}/${c.filas.length}`,
      `  fuente más pesada al fundir (desde la 2.ª vuelta): ${c.peor.k} ${(100 * c.peor.w).toFixed(1)} % (vuelta ${c.peor.nF}); sin la 2.ª: ${c.peorSin2.k} ${(100 * c.peorSin2.w).toFixed(1)} % (vuelta ${c.peorSin2.nF})`,
      `  hueco máximo: ${(c.hueco.d / 60).toFixed(1)} min (desde ${hm(c.hueco.desde)})`,
      `  hitos: ${Object.keys(HITOS).map((h) => `${h} ${p.eventos[`hito ${h}`] === undefined ? '--' : hm(p.eventos[`hito ${h}`])}`).join(', ')}`,
      `  lados que ganaron: ${BIFURCACIONES.map((k) => `${k} ${[...p.usados[k]].sort().join('+') || '-'}`).join(', ')}`,
      `  Óptica ${JSON.stringify(p.s.fuego.optica)}, Refrigerante nv${p.s.fuego.refrigerante}, Geoda nv${p.s.fuego.compras.geoda}`,
      `  nunca enfría: Ignición ${ign(nunca)} (${((nunca.eventos.Ignicion ?? nunca.t) / tIgn).toFixed(2)}x); siempre fuego: ${ign(fuego)} (${((fuego.eventos.Ignicion ?? fuego.t) / tIgn).toFixed(2)}x)`,
    ].join('\n'))
  }, 60 * 60_000)

  it('la partida real arranca en el tope y se puede fundir', () => {
    const r = importar(REAL).estado
    expect(r.cristalesTotales.eq(topeCristales(r))).toBe(true)
    expect(puedeFundir(r)).toBe(true)
  })
  it('llega a la Ignición (5.778 K) entre las 10 y las 12 h (±30 min)', () => {
    expect(p.eventos.Ignicion / H).toBeGreaterThanOrEqual(10 - C2.tolerancia_h)
    expect(p.eventos.Ignicion / H).toBeLessThanOrEqual(12 + C2.tolerancia_h)
  })
  it('cada hito de pulido/ritmo.md, en su ventana ±30 min', () => {
    expect(c.filas.filter((f) => !f.ok).map((f) => `${f.nombre} ${f.t === undefined ? '--' : hm(f.t)}`)).toEqual([])
  })
  it(`ninguna fuente pasa del ${100 * C2.fuente_max} % al fundir (desde la 3.ª vuelta: la 2.ª es la excepción aceptada)`, () => expect(c.peorSin2.w).toBeLessThanOrEqual(C2.fuente_max))
  it(`nunca más de ${C2.hueco_max_min} min sin algo nuevo`, () => expect(c.hueco.d).toBeLessThanOrEqual(C2.hueco_max_min * 60))
  it(`el Temple vale la pena: el bot que nunca enfría llega ×${PU.control.nunca_enfria_x} más tarde (o no llega)`, () => {
    if (nunca.eventos.Ignicion !== undefined) expect(nunca.eventos.Ignicion).toBeGreaterThanOrEqual(PU.control.nunca_enfria_x * p.eventos.Ignicion)
    else expect(nunca.t).toBeGreaterThanOrEqual(PU.control.nunca_enfria_x * p.eventos.Ignicion)
  })
  it('el bot que siempre elige fuego llega más tarde', () => expect(fuego.eventos.Ignicion ?? Infinity).toBeGreaterThan(p.eventos.Ignicion))
  it('en cada bifurcación ganan los dos lados en algún momento', () => {
    expect(BIFURCACIONES.filter((k) => p.usados[k].size < 2).map((k) => `${k} ${[...p.usados[k]].join('+') || 'nunca abierta'}`)).toEqual([])
  })
  it('la partida de cada Fundición se guarda y se carga igual (beta), sin nada que no sea un número', () => {
    expect(alFundir.length).toBeGreaterThan(20) // el guardado, no el balance (ese lo miran los otros tests)
    for (const s of alFundir) {
      expect(campoInvalido(s)).toBe('')
      const texto = serializar({ estado: s, guardadoEn: 1.7e12, vistos: {}, record: 0, logros: {}, beta: { codigo: 'ABCD2345', desde: 1 } })
      const l = deserializar(texto)
      expect(l.estado.fuego.nodos).toEqual(s.fuego.nodos)
      expect(l.estado.fuego.cargas).toEqual(cargas1(s).fuego.cargas) // al cargar, Fallas completa la carga 1 que el próximo tick haría
      expect([l.estado.fuego.brasas, l.estado.fuego.fundiciones, l.estado.escarcha.logX, l.estado.fuego.temple, l.estado.fuego.hielo, l.estado.fuego.optica])
        .toEqual([s.fuego.brasas, s.fuego.fundiciones, s.escarcha.logX, s.fuego.temple, s.fuego.hielo, s.fuego.optica])
      expect(l.estado.cristalesTotales.eq(s.cristalesTotales) && l.estado.fuego.vidrio.eq(s.fuego.vidrio)).toBe(true)
      const otra = serializar(l)
      expect(serializar(deserializar(otra))).toBe(otra)
    }
  })
})
