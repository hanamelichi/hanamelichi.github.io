import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mergeBackup } from '../src/mergeBackup.ts'

const slot = (day, title) => ({ date: '2026-12-' + day + ' 20:00+08:00', type: 'chat', title })
const week = (events, id = '123') => ({ year: 2026, week: 53, bilibili_url: id, events })

test('an older backup cannot remove events or revert titles and weekly links', () => {
  const current = [week([slot(28, 'updated'), slot(31, 'new')])]
  const backup = [week([slot(28, 'old')], '456')]
  for (const input of [backup, []]) {
    const result = mergeBackup(current, input)
    assert.deepEqual(result.weeks, current)
    assert.equal(result.added, 0)
    assert.equal(result.skipped, input.length)
  }
})

test('only missing slots are added once without mutating the current draft', () => {
  const current = [week([slot(31, 'new')])]
  const backup = [week([slot(28, 'first'), slot(28, 'duplicate')], '456')]
  const result = mergeBackup(current, backup)
  assert.equal(result.added, 1)
  assert.equal(result.skipped, 1)
  assert.deepEqual(result.weeks, [week([slot(28, 'first'), slot(31, 'new')])])
  assert.deepEqual(current, [week([slot(31, 'new')])])
  assert.equal(mergeBackup(result.weeks, backup).added, 0)
  assert.equal(mergeBackup([], backup).weeks[0].bilibili_url, '456')
})
