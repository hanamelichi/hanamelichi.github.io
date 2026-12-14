// Fictional demo entries, not actual livestream schedules.
export interface EventItem {
  date: string
  type: string
  title: string
  rec?: string
  cancelled?: boolean
  reason?: string
}
interface WeekItem { year: number; week: number; bilibili_url?: string; events: EventItem[] }
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date())
const start = new Date(today + 'T00:00:00Z')
start.setUTCDate(start.getUTCDate() - (start.getUTCDay() + 6) % 7)
const types = ['rest', 'game', 'rest', 'watch', 'collab', 'sub', 'fitness']
const titles = ['演示休息', '演示游戏', '演示休息', '演示观影', '演示联动', '演示投稿', '演示健身']
const eventsInWeek = types.map((type, i) => {
  const day = new Date(start)
  day.setUTCDate(day.getUTCDate() + i)
  return { date: `${day.toISOString().slice(0, 10)} 20:00+08:00`, type, title: titles[i] || '演示日程' }
})
const thursday = new Date(start)
thursday.setUTCDate(thursday.getUTCDate() + 3)
const year = thursday.getUTCFullYear()
const week = Math.ceil(((thursday.getTime() - Date.UTC(year, 0, 1)) / 86400000 + 1) / 7)
export const events: WeekItem[] = [{ year, week, events: eventsInWeek }]
