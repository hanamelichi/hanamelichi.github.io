import type { WeekItem } from './data/events'

// Never treat a backup as a complete snapshot of the current online revision.
export function mergeBackup(current: WeekItem[], backup: WeekItem[]) {
  const weeks = current.map(w => ({ ...w, events: [...w.events] }))
  const slots = new Set(weeks.flatMap(w => w.events.map(e => e.date)))
  let added = 0, skipped = 0
  for (const source of backup) {
    let target = weeks.find(w => w.year === source.year && w.week === source.week)
    for (const event of source.events) {
      if (slots.has(event.date)) { skipped++; continue }
      if (!target) {
        target = { ...source, events: [] }
        weeks.push(target)
      }
      target.events.push(event)
      slots.add(event.date)
      added++
    }
  }
  for (const w of weeks) w.events.sort((a, b) => a.date.localeCompare(b.date))
  weeks.sort((a, b) => b.year - a.year || b.week - a.week)
  return { weeks, added, skipped }
}
