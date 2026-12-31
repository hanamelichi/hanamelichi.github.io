import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseMonthHash, formatMonthHash } from '../src/monthLink.ts'

test('short month links resolve in the 2000s without timezone drift', () => {
  assert.equal(parseMonthHash('#2612').toISOString(), '2026-12-01T00:00:00.000Z')
  assert.equal(parseMonthHash('#2701').toISOString(), '2027-01-01T00:00:00.000Z')
  assert.equal(parseMonthHash('#0001').toISOString(), '2000-01-01T00:00:00.000Z')
  assert.equal(parseMonthHash('#9912').toISOString(), '2099-12-01T00:00:00.000Z')
})
test('invalid or empty fragments are not interpreted as months', () => {
  for (const hash of ['', '#', '#2613', '#2600', '#261', '#abcd', '#2612abc', '#202600', '#000012']) {
    assert.equal(parseMonthHash(hash), undefined, hash)
  }
})
test('full year links are accepted and short links are canonical for modern years', () => {
  assert.equal(formatMonthHash(parseMonthHash('#202612')), '#2612')
  assert.equal(formatMonthHash(parseMonthHash('#199912')), '#199912')
  assert.equal(formatMonthHash(parseMonthHash('#210001')), '#210001')
  for (const hash of ['#2612', '#2701', '#9912', '#0001', '#199912', '#210001']) {
    assert.equal(formatMonthHash(parseMonthHash(hash)), hash)
  }
})
