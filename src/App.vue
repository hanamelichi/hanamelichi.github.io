<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { events, type EventItem } from './data/events'
import { eventTypeMap } from './data/maps'
import { parseMonthHash, formatMonthHash } from './monthLink'

type CalendarDay = { key: string; day: number; month: number; inMonth: boolean; items: EventItem[] }
const zone = 'Asia/Shanghai'
const dateInBeijing = new Intl.DateTimeFormat('sv-SE', { timeZone: zone })
const hourInBeijing = new Intl.DateTimeFormat('en-GB', {
  timeZone: zone, hour: '2-digit', hourCycle: 'h23'
})
const now = ref(new Date())
const todayKey = computed(() => dateInBeijing.format(now.value))

const themeKey = 'hanamelichi.schedule.theme'
const themeOptions = [
  { value: 'auto', label: '自动' },
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' }
] as const
type ThemeMode = typeof themeOptions[number]['value']

function readTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(themeKey)
    return saved === 'light' || saved === 'dark' ? saved : 'auto'
  } catch {
    return 'auto'
  }
}
const themeMode = ref<ThemeMode>(readTheme())
function setTheme(mode: ThemeMode) {
  themeMode.value = mode
  try {
    localStorage.setItem(themeKey, mode)
  } catch {
    // Storage can be disabled. Keep the selection for this page.
  }
}
const isNight = computed(() => {
  if (themeMode.value !== 'auto') return themeMode.value === 'dark'
  const hour = Number(hourInBeijing.format(now.value))
  return hour >= 18 || hour < 7
})
function currentMonth() {
  const [year, monthNumber] = todayKey.value.split('-').map(Number)
  return new Date(Date.UTC(year, monthNumber - 1, 1))
}
const month = ref(parseMonthHash(window.location.hash) ?? currentMonth())

// Beijing's offset is a whole number of hours. Re-align after sleep and page restores.
const hourMs = 60 * 60 * 1000
let clockTimer: number | undefined
function syncClock() {
  window.clearTimeout(clockTimer)
  now.value = new Date()
  clockTimer = window.setTimeout(syncClock, hourMs - now.value.getTime() % hourMs)
}

// Load the decorative mascot only when a desktop has a usable side gutter.
const showDesktopMascot = ref(false)
let mascotMedia: MediaQueryList | undefined
function syncMascot() { showDesktopMascot.value = mascotMedia?.matches ?? false }

const query = ref('')
const showRest = ref(true)
const use24h = ref(true)
const settingsOpen = ref(false)
const settingsWrap = ref<HTMLElement | null>(null)
const settingsButton = ref<HTMLButtonElement | null>(null)
const selected = ref<EventItem | null>(null)
const detailPanel = ref<HTMLElement | null>(null)
const detailPosition = ref({ left: '0px', top: '0px', visibility: 'hidden' as 'hidden' | 'visible' })
let activeAnchor: HTMLElement | null = null

function closeDetail(restoreFocus = false) {
  const anchor = activeAnchor
  selected.value = null
  activeAnchor = null
  if (restoreFocus && anchor?.isConnected) anchor.focus({ preventScroll: true })
}
function positionDetail() {
  const panel = detailPanel.value
  if (!activeAnchor || !panel) return
  if (!activeAnchor.isConnected) { closeDetail(); return }
  const rect = activeAnchor.getBoundingClientRect()
  const margin = 8, gap = 5
  const vw = document.documentElement.clientWidth
  const vh = document.documentElement.clientHeight
  const width = panel.offsetWidth, height = panel.offsetHeight
  const left = Math.max(margin, Math.min(rect.left, vw - width - margin))
  let top = rect.bottom + gap
  if (top + height > vh - margin && rect.top - gap - height >= margin) top = rect.top - gap - height
  top = Math.max(margin, Math.min(top, vh - height - margin))
  detailPosition.value = { left: left + 'px', top: top + 'px', visibility: 'visible' }
}
async function openDetail(event: EventItem, click: MouseEvent) {
  const anchor = click.currentTarget as HTMLElement
  if (selected.value && activeAnchor === anchor) { closeDetail(); return }
  activeAnchor = anchor
  detailPosition.value = { left: '0px', top: '0px', visibility: 'hidden' }
  selected.value = event
  settingsOpen.value = false
  await nextTick()
  positionDetail()
  await nextTick()
  detailPanel.value?.focus({ preventScroll: true })
}
function outsideDetail(event: PointerEvent) {
  const target = event.target
  if (selected.value && target instanceof Node &&
      !detailPanel.value?.contains(target) && !activeAnchor?.contains(target)) closeDetail()
}
function outsideSettings(event: Event) {
  if (settingsOpen.value && event.target instanceof Node && !settingsWrap.value?.contains(event.target)) {
    settingsOpen.value = false
  }
}
function onEscape(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (settingsOpen.value) {
    settingsOpen.value = false
    settingsButton.value?.focus({ preventScroll: true })
  } else if (selected.value) {
    closeDetail(true)
  }
}
function onDetailScroll(event: Event) {
  if (selected.value && !(event.target instanceof Node && detailPanel.value?.contains(event.target))) closeDetail()
}
function onDetailResize() { if (selected.value) positionDetail() }
onMounted(() => {
  syncClock()
  mascotMedia = window.matchMedia('(min-width: 1121px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  syncMascot()
  mascotMedia.addEventListener('change', syncMascot)
  document.addEventListener('visibilitychange', syncClock)
  window.addEventListener('pageshow', syncClock)
  window.addEventListener('focus', syncClock)
  document.addEventListener('pointerdown', outsideDetail)
  document.addEventListener('pointerdown', outsideSettings, true)
  document.addEventListener('focusin', outsideSettings)
  document.addEventListener('keydown', onEscape)
  window.addEventListener('scroll', onDetailScroll, true)
  window.addEventListener('resize', onDetailResize)
  window.addEventListener('hashchange', syncMonthFromLink)
  window.addEventListener('popstate', syncMonthFromLink)
})
onUnmounted(() => {
  mascotMedia?.removeEventListener('change', syncMascot)
  window.clearTimeout(clockTimer)
  document.removeEventListener('visibilitychange', syncClock)
  window.removeEventListener('pageshow', syncClock)
  window.removeEventListener('focus', syncClock)
  document.removeEventListener('pointerdown', outsideDetail)
  document.removeEventListener('pointerdown', outsideSettings, true)
  document.removeEventListener('focusin', outsideSettings)
  document.removeEventListener('keydown', onEscape)
  window.removeEventListener('scroll', onDetailScroll, true)
  window.removeEventListener('resize', onDetailResize)
  window.removeEventListener('hashchange', syncMonthFromLink)
  window.removeEventListener('popstate', syncMonthFromLink)
})
function detailDate(event: EventItem) {
  const date = new Date(event.date.slice(0, 10) + 'T00:00:00Z')
  if (Number.isNaN(date.getTime())) return event.date
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', timeZone: 'UTC'
  }).format(date)
}
function detailTime(event: EventItem) {
  const offset = event.date.match(/([+-])(\d{2}):(\d{2})$/)
  const tz = offset ? 'GMT' + offset[1] + Number(offset[2]) + (offset[3] === '00' ? '' : ':' + offset[3]) : 'GMT+8'
  return tz + ' ' + event.date.slice(11, 16)
}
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
function syncMonthFromLink() {
  const target = parseMonthHash(window.location.hash) ?? currentMonth()
  if (target.getTime() !== month.value.getTime()) {
    closeDetail()
    month.value = target
  }
}
function navigateMonth(target: Date) {
  closeDetail()
  month.value = target
  const hash = formatMonthHash(target)
  if (window.location.hash !== hash) window.history.pushState(window.history.state, '', hash)
}
function shiftMonth(n: number) {
  navigateMonth(new Date(Date.UTC(month.value.getUTCFullYear(), month.value.getUTCMonth() + n, 1)))
}
function goToday() { navigateMonth(currentMonth()) }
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
const missingReplay = (event: EventItem) => !event.cancelled && event.type !== 'rest' && !safeLink(event.rec)
const dynamicLink = computed(() => {
  const id = selected.value && weekLinks.get(selected.value.date)
  return id && /^\d+$/.test(id) ? `https://t.bilibili.com/${id}` : undefined
})
</script>

<template>
  <main class="schedule-page winter-schedule" :class="{ 'is-night': isNight }">
    <header class="page-header">
      <h1>schedule</h1>
      <p class="winter-sr-only">活动/直播日程</p>
    </header>

    <img v-if="showDesktopMascot" class="desktop-mascot" src="/mascot-idle-50be5671.webp" width="210" height="290" alt="" aria-hidden="true" draggable="false" decoding="async">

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
          <div ref="settingsWrap" class="settings-wrap">
            <button ref="settingsButton" type="button" class="icon-button settings-button" aria-label="日历设置"
              :aria-expanded="settingsOpen" aria-controls="calendar-settings" @click="settingsOpen = !settingsOpen">⚙</button>
            <div v-show="settingsOpen" id="calendar-settings" class="settings-menu">
              <div class="theme-picker" role="group" aria-labelledby="theme-heading" aria-describedby="theme-note">
                <div id="theme-heading">外观</div>
                <div class="theme-options">
                  <button v-for="option in themeOptions" :key="option.value" type="button"
                    :aria-pressed="themeMode === option.value" @click="setTheme(option.value)">
                    {{ option.label }}
                  </button>
                </div>
                <p id="theme-note">{{ themeMode === 'auto'
                  ? '北京时间 18:00 至次日 07:00 使用深色'
                  : '已固定为' + (isNight ? '深色' : '浅色') + '，不随时间切换' }}</p>
              </div>
              <label><input v-model="showRest" type="checkbox" /> 显示休息日</label>
              <label><input v-model="use24h" type="checkbox" /> 24 小时制</label>
            </div>
          </div>
        </div>
      </div>
      <div v-if="query" class="search-note">搜索筛选应用于全部月份，切换月份可查看对应结果。</div>
      <p class="winter-scroll-hint">左右滑动查看完整月历</p>
      <div class="calendar-scroll" role="region" aria-label="日程月历，可横向滚动" tabindex="0">
        <div class="calendar-grid" :style="{ '--week-count': weeks.length }">
          <div class="week-header" v-for="day in weekdays" :key="day">{{ day }}</div>
          <template v-for="week in weeks" :key="week.days[0]?.key">
            <div v-for="(day, column) in week.days" :key="day.key" class="day-cell" :class="{ 'outside-month': !day.inMonth, 'current-day': day.key === todayKey }">
              <div class="date-line">
                <span v-if="column === 0" class="week-number">{{ week.number }}</span>
                <span v-if="day.day === 1 && day.key === todayKey" class="today-month">{{ day.month }}月</span>
                <span class="day-number" :class="{ 'today-number': day.key === todayKey }">{{ day.day === 1 && day.key !== todayKey ? `${day.month}月1日` : day.day }}</span>
              </div>
              <button v-for="event in day.items" :key="event.date + event.title" class="event-chip" :class="[`type-${event.type}`, { cancelled: event.cancelled }]" :title="label(event) + (event.title && event.title !== label(event) ? ' · ' + event.title : '') + (missingReplay(event) ? ' · 暂无录播' : '')" :aria-expanded="selected === event" aria-haspopup="dialog" @click="openDetail(event, $event)">
                <span class="event-kind">{{ label(event) }}</span>
                <span class="event-title">{{ event.title && event.title !== label(event) ? event.title : "" }}</span>
                <span v-if="event.type !== 'rest'" class="event-time">{{ formatTime(event) }}</span>
                <svg v-if="missingReplay(event)" class="no-replay-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="暂无录播">
                  <title>暂无录播</title>
                  <rect x="3" y="5" width="18" height="14" rx="3"/>
                  <path d="m10 9 5 3-5 3Z"/>
                  <path d="M3 3l18 18" stroke="var(--event-bg)" stroke-width="4"/>
                  <path d="M3 3l18 18"/>
                </svg>
              </button>
            </div>
          </template>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <section v-if="selected" ref="detailPanel" class="event-popover winter-popover" :class="['type-' + selected.type, { 'is-night': isNight }]" :style="detailPosition" role="dialog" aria-label="日程详情" tabindex="-1">
        <div class="popover-content">
          <span class="popover-label">{{ label(selected) }}</span>
          <h2>{{ title(selected) }}</h2>
          <div class="popover-date">{{ detailDate(selected) }}</div>
          <div v-if="selected.type !== 'rest'" class="popover-date">{{ detailTime(selected) }}</div>
          <p v-if="selected.cancelled" class="popover-cancelled">已取消 · {{ selected.reason || '未注明原因' }}</p>
        </div>
        <div v-if="safeLink(selected.rec) || dynamicLink" class="popover-links">
          <a v-if="safeLink(selected.rec)" :href="safeLink(selected.rec)" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/></svg>观看录播
          </a>
          <a v-if="dynamicLink" :href="dynamicLink" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M7 11h10m-10 4h5"/></svg>哔哩哔哩动态
          </a>
        </div>
      </section>
    </Teleport>
  </main>
</template>

<style scoped>
.event-popover {
  --event-color: #c4d0c3;
  position: fixed;
  z-index: 20;
  width: min(290px, calc(100vw - 16px));
  max-height: calc(100dvh - 16px);
  overflow: auto;
  border: 1px solid rgba(202, 220, 200, .16);
  border-radius: 7px;
  background: rgba(18, 25, 19, .96);
  backdrop-filter: blur(12px);
  box-shadow: 0 5px 20px #0005;
  color: #cbd4c7;
  opacity: 1;
  overflow-wrap: anywhere;
}
.event-popover:focus { outline: none; }
.event-popover.type-game { --event-color: #94bdeb; }
.event-popover.type-watch { --event-color: #cfadee; }
.event-popover.type-collab { --event-color: #eeb082; }
.event-popover.type-fitness { --event-color: #ed9b9b; }
.event-popover.type-sub { --event-color: #8ad9a1; }
.event-popover.type-chat { --event-color: #86d7d2; }
.event-popover.type-special { --event-color: #ebc485; }
.event-popover.type-prayer { --event-color: #f2a8d0; }
.event-popover.type-noodles { --event-color: #f59ac4; }
.event-popover.type-bed { --event-color: #a4b4e8; }
.event-popover.type-rest { --event-color: #a8b2a5; }
.popover-content { padding: 11px 12px 13px; }
.popover-label { display: inline-block; padding: 1px 7px; border-radius: 9px; font-size: 11px; line-height: 15px; font-weight: 600; color: #18241e; background: var(--event-color); }
.popover-content h2 { margin: 5px 0; font-size: 19px; line-height: 1.3; font-weight: 750; }
.popover-date { font-size: 14px; line-height: 1.45; color: #929e90; }
.popover-cancelled { font-size: 13px; margin: 8px 0 0; color: #ed9b9b; }
.popover-links { border-top: 1px solid rgba(202,220,200,.10); padding: 3px 0; }
.popover-links a { display: flex; gap: 7px; align-items: center; padding: 7px 11px; color: #c2cbbf; font-size: 13px; text-decoration: none; }
.popover-links a:hover { background: rgba(215,235,211,.07); color: #edf5ea; }
.popover-links svg { width: 15px; height: 15px; flex: 0 0 15px; }
</style>
