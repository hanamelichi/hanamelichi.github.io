<script setup lang="ts">
import { computed, ref } from 'vue'
import { events, type EventItem } from './data/events'
import { eventTypeMap } from './data/maps'

type CalendarDay = { key: string; day: number; month: number; inMonth: boolean; items: EventItem[] }
const zone = 'Asia/Shanghai'
const todayKey = new Intl.DateTimeFormat('sv-SE', { timeZone: zone }).format(new Date())
const [todayYear, todayMonth] = todayKey.split('-').map(Number)
const month = ref(new Date(Date.UTC(todayYear!, todayMonth! - 1, 1)))
const query = ref('')
const showRest = ref(true)
const use24h = ref(false)
const settingsOpen = ref(false)
const selected = ref<EventItem | null>(null)
const weekdays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const allEvents = events.flatMap(week => week.events)
const weekLinks = new Map(events.flatMap(week => week.events.map(event => [event.date, week.bilibili_url] as const)))
const label = (event: EventItem) => eventTypeMap[event.type] || event.type
const title = (event: EventItem) => event.title || label(event)
const matches = (event: EventItem) => (showRest.value || event.type !== 'rest') &&
  `${title(event)} ${label(event)} ${event.date}`.toLowerCase().includes(query.value.trim().toLowerCase())
const filtered = computed(() => allEvents.filter(matches))
const byDay = computed(() => {
  const map = new Map<string, EventItem[]>()
  for (const event of filtered.value) {
    const key = event.date.slice(0, 10)
    const list = map.get(key) || []
    list.push(event)
    map.set(key, list)
  }
  for (const list of map.values()) list.sort((a, b) => a.date.localeCompare(b.date))
  return map
})
const monthTitle = computed(() => `${month.value.getUTCFullYear()}年${month.value.getUTCMonth() + 1}月`)
function shiftMonth(n: number) {
  month.value = new Date(Date.UTC(month.value.getUTCFullYear(), month.value.getUTCMonth() + n, 1))
}
function goToday() { month.value = new Date(Date.UTC(todayYear!, todayMonth! - 1, 1)) }
function isoWeek(date: Date) {
  const d = new Date(date)
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7))
  const first = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  return Math.ceil(((d.getTime() - first.getTime()) / 86400000 + 1) / 7)
}
const weeks = computed(() => {
  const y = month.value.getUTCFullYear(), m = month.value.getUTCMonth()
  const first = new Date(Date.UTC(y, m, 1))
  const offset = (first.getUTCDay() + 6) % 7
  const count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
  const rows = Math.ceil((offset + count) / 7)
  return Array.from({ length: rows }, (_, row) => {
    const days: CalendarDay[] = Array.from({ length: 7 }, (_, col) => {
      const d = new Date(Date.UTC(y, m, 1 - offset + row * 7 + col))
      const key = d.toISOString().slice(0, 10)
      return { key, day: d.getUTCDate(), month: d.getUTCMonth() + 1,
        inMonth: d.getUTCMonth() === m, items: byDay.value.get(key) || [] }
    })
    return { number: isoWeek(new Date(Date.UTC(y, m, 1 - offset + row * 7))), days }
  })
})
function formatTime(event: EventItem) {
  const time = event.date.slice(11, 16)
  if (use24h.value) return time
  const h = Number(time.slice(0, 2)), min = time.slice(3)
  return `${h % 12 || 12}${min === '00' ? '' : ':' + min} ${h >= 12 ? 'PM' : 'AM'}`
}
function safeLink(url?: string) {
  if (!url) return undefined
  try { const parsed = new URL(url); return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : undefined }
  catch { return undefined }
}
const dynamicLink = computed(() => {
  const id = selected.value && weekLinks.get(selected.value.date)
  return id && /^\d+$/.test(id) ? `https://t.bilibili.com/${id}` : undefined
})
</script>

<template>
  <main class="schedule-page" @keydown.esc="selected = null; settingsOpen = false">
    <header class="page-header">
      <h1>Schedule</h1>
      <p>活动/直播日程</p>
    </header>

    <section class="calendar-panel" aria-label="直播月历">
      <div class="calendar-toolbar">
        <div class="month-navigation">
          <h2>{{ monthTitle }}</h2>
          <div class="navigation-buttons">
            <button class="icon-button" aria-label="上个月" @click="shiftMonth(-1)">‹</button>
            <button class="today-button" @click="goToday">今天</button>
            <button class="icon-button" aria-label="下个月" @click="shiftMonth(1)">›</button>
          </div>
        </div>
        <div class="tools">
          <label class="search-box">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg>
            <input v-model="query" placeholder="搜索日程" aria-label="搜索日程" />
            <button v-if="query" class="clear-search" aria-label="清空搜索" @click.prevent="query = ''">×</button>
            <span class="event-count">{{ filtered.length.toLocaleString('zh-CN') }} 场</span>
          </label>
          <div class="settings-wrap">
            <button class="icon-button settings-button" aria-label="日历设置" :aria-expanded="settingsOpen" @click="settingsOpen = !settingsOpen">⚙</button>
            <div v-if="settingsOpen" class="settings-menu">
              <label><input v-model="showRest" type="checkbox" /> 显示休息日</label>
              <label><input v-model="use24h" type="checkbox" /> 24 小时制</label>
            </div>
          </div>
        </div>
      </div>
      <div v-if="query" class="search-note">搜索筛选应用于全部月份，切换月份可查看对应结果。</div>
      <div class="calendar-scroll">
        <div class="calendar-grid" :style="{ '--week-count': weeks.length }">
          <div class="week-header" v-for="day in weekdays" :key="day">{{ day }}</div>
          <template v-for="week in weeks" :key="week.days[0]?.key">
            <div v-for="(day, column) in week.days" :key="day.key" class="day-cell" :class="{ 'outside-month': !day.inMonth, 'current-day': day.key === todayKey }">
              <div class="date-line">
                <span v-if="column === 0" class="week-number">{{ week.number }}</span>
                <span class="day-number" :class="{ 'today-number': day.key === todayKey }">{{ day.day === 1 ? `${day.month}月1日` : day.day }}</span>
              </div>
              <button v-for="event in day.items" :key="event.date + event.title" class="event-chip" :class="[`type-${event.type}`, { cancelled: event.cancelled }]" :title="title(event)" @click="selected = event">
                <span class="event-dot" aria-hidden="true"></span>
                <span class="event-title">{{ title(event) }}</span>
                <span v-if="event.type !== 'rest'" class="event-time">{{ formatTime(event) }}</span>
              </button>
            </div>
          </template>
        </div>
      </div>
    </section>
    <footer>非官方日程展示 · 日程参考：<a href="https://laplace.live/schedule" target="_blank" rel="noopener noreferrer">Laplace</a></footer>

    <div v-if="selected" class="modal-backdrop" @click.self="selected = null">
      <section class="event-dialog" role="dialog" aria-modal="true" aria-label="日程详情">
        <button class="dialog-close icon-button" aria-label="关闭详情" @click="selected = null">×</button>
        <p class="detail-label">{{ label(selected) }}</p>
        <h2>{{ title(selected) }}</h2>
        <p>{{ selected.date }}</p>
        <p v-if="selected.cancelled">已取消 · {{ selected.reason || '未注明原因' }}</p>
        <div class="detail-links">
          <a v-if="safeLink(selected.rec)" :href="safeLink(selected.rec)" target="_blank" rel="noopener noreferrer">观看录播</a>
          <a v-if="dynamicLink" :href="dynamicLink" target="_blank" rel="noopener noreferrer">查看周表动态</a>
        </div>
      </section>
    </div>
  </main>
</template>
