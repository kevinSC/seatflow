import test from 'node:test'
import assert from 'node:assert/strict'
import { empty, selection, update } from '../src/booking.ts'

const toggle = (state, id) => update(state, { type: 'toggle', id }, 100)
const chosen = toggle(toggle(empty, 'A1'), 'C1')
const held = update(chosen, { type: 'hold' }, 100)

test('rejects occupied or unknown seats and empty reservations', () => {
  assert.equal(toggle(empty, 'A2'), empty)
  assert.equal(toggle(empty, 'Z1'), empty)
  assert.equal(update(empty, { type: 'hold' }, 100), empty)
})

test('adds selected prices and subtracts deselected seats', () => {
  assert.equal(selection(chosen).total, 32000)
  assert.equal(selection(toggle(chosen, 'E1')).total, 42000)
  assert.equal(selection(toggle(chosen, 'A1')).total, 14000)
})

test('locks the selection without extending the deadline', () => {
  assert.equal(held.until, 60100)
  assert.equal(toggle(held, 'A1'), held)
  assert.equal(update(held, { type: 'hold' }, 60099), held)
})

test('expires after one minute even if the timer was suspended', () => {
  for (const time of [60100, 99000]) {
    const expired = update(held, { type: 'tick' }, time)
    assert.equal(expired.message, 'La reserva venció. Vuelve a elegir tus asientos.')
    assert.equal(expired.until, null)
    assert.equal(selection(expired).total, 0)
    assert.deepEqual(toggle(expired, 'A1').ids, ['A1'])
  }
})

test('releases seats before the deadline', () => {
  const released = update(held, { type: 'release' }, 200)
  assert.equal(released.until, null)
  assert.deepEqual(released.ids, [])
})
