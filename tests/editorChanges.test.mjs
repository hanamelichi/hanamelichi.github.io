import { test } from 'node:test'
import assert from 'node:assert/strict'
import { scheduleChanges } from '../src/editorChanges.ts'

const a = { date: '2026-12-01 20:00+08:00', type: 'game', title: '原日程' }
const b = { date: '2026-12-02 20:00+08:00', type: 'chat', title: '杂谈' }
const base = [{ year: 2026, week: 49, bilibili_url: '123', events: [a,b] }]
const copy = () => structuredClone(base)
test('identical and reordered events/keys produce no changes', () => {
  const d = copy()
  d[0].events.reverse()
  d[0].events[1] = { title: a.title, type: a.type, date: a.date }
  assert.deepEqual(scheduleChanges(base,d), [])
})
test('addition, deletion, fields and week metadata are distinct', () => {
  const d = copy()
  d[0].events = [{ ...a, title: '新标题', rec: 'https://example.com/', cancelled: true, reason: '休息' }, { ...b, date: '2026-12-03 20:00+08:00' }]
  d[0].bilibili_url = '456'
  const c = scheduleChanges(base,d)
  assert.equal(c.length,4)
  assert.deepEqual(c.find(x=>x.kind==='edited').fields.map(x=>x.key), ['title','rec','cancelled','reason'])
  assert.equal(c.find(x=>x.kind==='added').item.date, d[0].events[1].date)
  assert.equal(c.find(x=>x.kind==='removed').item.date,b.date)
  assert.deepEqual(c.find(x=>x.kind==='week').fields,[{ key: 'bilibili_url', before:'123', after:'456' }])
})
test('reschedule across weeks and reuse original time', () => {
  const d = copy()
  const moved = { ...a,date:'2026-12-08 21:00+08:00' }
  d[0].events[0] = { ...a, title:'新日程' }
  d.push({ year:2026,week:50,events:[moved] })
  const c = scheduleChanges(base,d,{[moved.date]:a.date,[a.date]:null})
  assert.equal(c.length,2)
  assert.deepEqual(c.find(x=>x.kind==='edited').fields,[{key:'date',before:a.date,after:moved.date}])
  assert.equal(c.find(x=>x.kind==='added').item.title,'新日程')
})
test('deleting final event also shows removal of weekly dynamic ID', () => {
  const c = scheduleChanges(base,[])
  assert.equal(c.filter(x=>x.kind==='removed').length,2)
  assert.equal(c.find(x=>x.kind==='week').fields[0].before,'123')
})
test('a fresh empty week is still a change', () => {
  const d=copy()
  d.push({year:2026,week:50,events:[]})
  assert.equal(scheduleChanges(base,d)[0].fields[0].key,'weekPresence')
})
test('new entries that are subsequently rescheduled remain additions', () => {
  const d=copy()
  d[0].events.push({...b,date:'2026-12-03 20:00+08:00'})
  assert.deepEqual(scheduleChanges(base,d,{'2026-12-03 20:00+08:00':null}).map(x=>x.kind),['added'])
})
test('unknown metadata and removed fields are reported', () => {
  const d=copy()
  const old=copy()
  old[0].events[0].rec='https://example.com/'
  d[0].events[0].custom={key:'value'}
  const fields=scheduleChanges(old,d).find(x=>x.kind==='edited').fields
  assert.deepEqual(fields.map(x=>x.key),['rec','custom'])
})
