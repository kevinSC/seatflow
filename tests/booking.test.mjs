import test from 'node:test'
import assert from 'node:assert/strict'
import { empty, selection, update } from '../src/booking.ts'

const toggle = (state, id) => update(state, { type: 'toggle', id }, 100)
const chosen = toggle(toggle(empty, 'A1'), 'C1')
const held = update(chosen, { type: 'hold' }, 100)

test('rechaza ocupados, asientos inexistentes y reservas vacías', () => {
  assert.equal(toggle(empty, 'A2'), empty)
  assert.equal(toggle(empty, 'Z1'), empty)
  assert.equal(update(empty, { type: 'hold' }, 100), empty)
})

test('suma tarifas y descuenta la localidad que se desmarca', () => {
  assert.equal(selection(chosen).total, 32000)
  assert.equal(selection(toggle(chosen, 'E1')).total, 42000)
  assert.equal(selection(toggle(chosen, 'A1')).total, 14000)
})

test('inmoviliza la reserva y no permite extenderla', () => {
  assert.equal(held.until, 60100)
  assert.equal(toggle(held, 'A1'), held)
  assert.equal(update(held, { type: 'hold' }, 60099), held)
})

test('vence al minuto aunque el navegador suspenda el contador', () => {
  for (const time of [60100, 99000]) {
    const expired = update(held, { type: 'tick' }, time)
    assert.equal(expired.until, null)
    assert.equal(selection(expired).total, 0)
    assert.deepEqual(toggle(expired, 'A1').ids, ['A1'])
  }
})

test('permite liberar antes del vencimiento', () => {
  const released = update(held, { type: 'release' }, 200)
  assert.equal(released.until, null)
  assert.deepEqual(released.ids, [])
})
