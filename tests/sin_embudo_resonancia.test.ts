// galaxy.click: el Segundo embudo y la Resonancia (build de de0ebe8) se sacaron. Una partida guardada con ellos carga igual, sin esos campos.
import Decimal from 'break_infinity.js'
import { expect, it } from 'vitest'
import { estadoInicial, type State } from '../src/core'
import { deserializar, serializar } from '../src/guardado/guardado'

it('una partida con embudo y resonancia carga sin ellos y con lo demás igual', () => {
  const estado: State = { ...estadoInicial(), energia: new Decimal('1e20'), compresiones: 3, caudal: 12, colores: [5, 4, 3, 0] }
  const plano = JSON.parse(serializar({ estado, guardadoEn: 1, vistos: { embudo: true }, record: 0, logros: {} }))
  plano.estado.embudo = 1
  plano.estado.resonancia = 1
  const leido = deserializar(JSON.stringify(plano)).estado
  expect('embudo' in leido).toBe(false)
  expect('resonancia' in leido).toBe(false)
  expect(leido).toEqual(deserializar(serializar({ estado, guardadoEn: 1, vistos: {}, record: 0, logros: {} })).estado)
})
