import type { EventItem, WeekItem } from './data/events'

export type FieldChange = { key: string; before: unknown; after: unknown }
export type ScheduleChange = {
  kind: 'added' | 'edited' | 'removed' | 'week'
  item?: EventItem
  year: number
  week: number
  fields: FieldChange[]
}

type Data = Record<string, unknown>

// Object key order can differ between a TSX import and the JSON returned by the API.
function equal(a: unknown, b: unknown): boolean {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  return Object.keys(a).length === Object.keys(b).length &&
    Object.keys(a).every(k => Object.hasOwn(b, k) && equal((a as Data)[k], (b as Data)[k]))
}

function changedFields(before: Data, after: Data, skip: string[]): FieldChange[] {
  const keys = new Set([...Object.keys(before), ...Object.keys(after)])
  const fields = []
  for (const key of keys) {
    if (skip.includes(key)) continue
    const a = Object.hasOwn(before, key) ? before[key] : undefined
    const b = Object.hasOwn(after, key) ? after[key] : undefined
    if (!equal(a, b)) fields.push({ key, before: a, after: b })
  }
  return fields
}

function entries(weeks: WeekItem[]) {
  return weeks.flatMap(({ year, week, events }) => events.map(item => ({ year, week, item })))
}

const weekKey = (w: Pick<WeekItem, "year" | "week">) => w.year + '-' + w.week

export function scheduleChanges(base: WeekItem[], draft: WeekItem[], movedFrom: Record<string, string | null> = {}) {
  const changes: ScheduleChange[] = []
  const original = entries(base)
  const unmatched = new Set(original)
  // Match rescheduled entries first, before another item can reuse their old slot.
  const current = entries(draft).sort((a, b) => Number(!!movedFrom[b.item.date]) - Number(!!movedFrom[a.item.date]))
  for (const entry of current) {
    const { item, year, week } = entry
    const origin = Object.hasOwn(movedFrom, item.date) ? movedFrom[item.date] : item.date
    const candidates = [...unmatched].filter(entry => entry.item.date === (origin ?? item.date))
    const identical = candidates.find(entry => entry.year === year && entry.week === week && equal(entry.item, item))
    const old = identical || (origin === null ? undefined : candidates[0])
    if (!old || !unmatched.delete(old)) {
      changes.push({ kind: 'added', ...entry, fields: changedFields({}, item, ['date', 'title', 'type']) })
      continue
    }
    const fields = changedFields(old.item, item, [])
    if (old.item.date === item.date && (old.year !== year || old.week !== week)) {
      fields.push({ key: 'week', before: weekKey(old), after: weekKey(entry) })
    }
    if (fields.length) changes.push({ kind: 'edited', ...entry, fields })
  }
  for (const entry of unmatched) {
    changes.push({ kind: 'removed', ...entry, fields: changedFields(entry.item, {}, ['date', 'title', 'type']) })
  }

  // A weekly post belongs to the entire week. Report it once, including when the last event is deleted.
  const previous = new Map(base.map(w => [weekKey(w), w]))
  const next = new Map(draft.map(w => [weekKey(w), w]))
  for (const key of new Set([...previous.keys(), ...next.keys()])) {
    const a = previous.get(key), b = next.get(key)
    const { year, week } = (b || a)!
    const fields = changedFields(a || {}, b || {}, ['events', 'year', 'week'])
    if ((a && !b && !a.events.length) || (b && !a && !b.events.length)) {
      fields.push({ key: 'weekPresence', before: a ? '存在' : undefined, after: b ? '存在' : undefined })
    }
    if (fields.length) changes.push({ kind: 'week', year, week, fields })
  }
  return changes.sort((a, b) => b.year - a.year || b.week - a.week ||
    (b.item?.date || '').localeCompare(a.item?.date || ''))
}
