<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { PhArrowLeft, PhArrowSquareOut, PhCalendarDots, PhCheckCircle, PhCloudArrowUp, PhCloudCheck, PhFolderOpen, PhMagnifyingGlass, PhNotePencil, PhPlus, PhWarningCircle } from '@phosphor-icons/vue'
import { mergeBackup } from './mergeBackup'
import PublishReview from './PublishReview.vue'
import { scheduleChanges } from './editorChanges'
import { events } from './data/events'
import { eventTypeMap } from './data/maps'

type Item = { date: string; type: string; title: string; rec?: string; cancelled?: boolean; reason?: string; [key: string]: unknown }
type Week = { year: number; week: number; bilibili_url?: string; events: Item[]; [key: string]: unknown }
const storageKey = 'hanamelichi-editor-v2'
const legacyStorageKey = 'hanamelichi-editor-v1'
const API = 'https://api.hanamelichi.top'
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T
const published = () => clone(events) as unknown as Week[]
const notice = ref('')
const error = ref('')
const weeks = ref<Week[]>(published())
const onlineBase = ref<string | null>(null)
const movedFrom = ref<Record<string, string | null>>({})
const preview = ref<{ draft: Week[]; sha: string; changes: ReturnType<typeof scheduleChanges> } | null>(null)
try {
  const saved = localStorage.getItem(storageKey)
  if (saved) {
    const draft = JSON.parse(saved)
    weeks.value = validate(draft.weeks)
    if (typeof draft.sha === 'string' && /^[a-f0-9]{40}$/.test(draft.sha)) onlineBase.value = draft.sha
    if (onlineBase.value && draft.movedFrom && typeof draft.movedFrom === 'object') {
      movedFrom.value = Object.fromEntries(Object.entries(draft.movedFrom).filter(([date, origin]) =>
        /^\d{4}-\d{2}-\d{2} /.test(date) && (origin === null || typeof origin === 'string' && /^\d{4}-\d{2}-\d{2} /.test(origin)))) as Record<string, string | null>
    }
  } else {
    const legacy = localStorage.getItem(legacyStorageKey)
    if (legacy) weeks.value = validate(JSON.parse(legacy))
  }
} catch { notice.value = '无法读取本机草稿，已载入网站数据。'; onlineBase.value = null }
watch([weeks, onlineBase, movedFrom], () => {
  try { localStorage.setItem(storageKey, JSON.stringify({ weeks: weeks.value, sha: onlineBase.value, movedFrom: movedFrom.value })) }
  catch { error.value = '浏览器无法保存草稿，请及时导出。' }
}, { deep: true })
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date())
const emptyForm = (date = today) => ({ date, time: '20:00', type: 'chat', title: '', rec: '', dynamic: dynamicForDate(date), cancelled: false, reason: '' })
const form = ref(emptyForm())
const initialForm = ref(clone(form.value))
const formDirty = computed(() => JSON.stringify(form.value) !== JSON.stringify(initialForm.value))
// Refresh only on ISO week changes so unsaved input survives date changes within the same week.
watch(() => {
  const { year, week } = weekOf(form.value.date)
  return `${year}-${week}`
}, () => { form.value.dynamic = dynamicForDate(form.value.date) }, { flush: 'sync' })
const storedDynamic = computed(() => dynamicForDate(form.value.date))
const editing = ref<{ week: number; item: number } | null>(null)
const query = ref('')
const filterMonth = ref('')
const retiredTypes = new Set(['radio', 'video', 'video-collab', 'tbd', 'sing'])
const categories = computed(() => Array.from(new Set([...Object.keys(eventTypeMap), ...weeks.value.flatMap(w => w.events.map(e => e.type)), form.value.type])).filter(t => !retiredTypes.has(t) || t === form.value.type))
const records = computed(() => weeks.value.flatMap((w, wi) => w.events.map((e, ei) => ({ w, e, wi, ei })))
  .filter(({e}) => (!filterMonth.value || e.date.startsWith(filterMonth.value)) && (e.title + ' ' + e.date + ' ' + category(e.type)).toLowerCase().includes(query.value.trim().toLowerCase()))
  .sort((a,b) => b.e.date.localeCompare(a.e.date)))
const count = computed(() => weeks.value.reduce((n,w) => n+w.events.length,0))
const account = ref('')
const username = ref('')
const password = ref('')
const onlineBusy = ref(false)
const busyText = ref('正在检查登录状态…')
const reviewButton = ref<HTMLButtonElement>()
const reviewDialog = ref<InstanceType<typeof PublishReview>>()
const onlineError = ref('')
const onlineNotice = ref('')
async function api(path: string, method = 'GET', data?: unknown): Promise<any> {
  const res = await fetch(API + path, { method, credentials: 'include', cache: 'no-store', signal: AbortSignal.timeout(20000), ...(data === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }) })
  const result = await res.json().catch(() => ({}))
  if (res.status === 401) account.value = ''
  if (!res.ok) throw new Error(typeof result.error === 'string' ? result.error : 'API 请求失败（' + res.status + '）')
  return result
}
async function onlineAction(run: () => Promise<void>, label = '正在请求服务…') {
  if (onlineBusy.value) return
  busyText.value = label; onlineBusy.value = true; onlineError.value = ''; onlineNotice.value = ''
  try { await run() }
  catch(e) { onlineError.value = e instanceof Error ? e.message : '网络或服务异常，请重试。' }
  finally { onlineBusy.value = false }
}
onMounted(async () => {
  if (onlineBusy.value) return
  onlineBusy.value = true
  try { const result = await api('/api/auth/me'); account.value = typeof result.username === 'string' ? result.username : '' }
  catch { /* Local editor remains available even when the API is offline. */ }
  finally { onlineBusy.value = false }
})
function login() {
  if (!username.value.trim() || !password.value) return
  return onlineAction(async () => {
    try {
      const result = await api('/api/auth/login', 'POST', { username: username.value.trim(), password: password.value })
      if (typeof result.username !== 'string') throw Error('登录服务未正确配置。')
      account.value = result.username
      onlineNotice.value = onlineBase.value ? '已登录，可继续之前的草稿。' : '已登录，请先读取线上日程。'
    } finally { password.value = '' }
  })
}
function logout() { return onlineAction(async () => { await api('/api/auth/logout','POST',{}); account.value = ''; password.value = ''; onlineNotice.value = '已退出登录，本机草稿仍然保留。' }) }
function loadOnline() {
  if (!account.value || onlineBusy.value) return
  if (!window.confirm('读取线上日程会替换当前本机草稿。如有未发布修改，请先导出备份。是否继续？')) return
  return onlineAction(async () => {
    const result = await api('/api/events')
    if (typeof result.sha !== 'string' || !/^[a-f0-9]{40}$/.test(result.sha)) throw Error('无法读取线上版本号。')
    const latest = validate(result.events)
    weeks.value = clone(latest); onlineBase.value = result.sha; movedFrom.value = {}; reset()
    onlineNotice.value = '已读取最新线上日程，可以开始编辑。'
  }, '正在读取最新日程…')
}
function closeReview() {
  preview.value = null
  nextTick(() => reviewButton.value?.focus())
}

function publishOnline() {
  if (!account.value || !onlineBase.value || onlineBusy.value || preview.value) return
  const sha = onlineBase.value
  const draft = clone(weeks.value)
  return onlineAction(async () => {
    const result = await api('/api/events')
    if (typeof result.sha !== 'string' || !/^[a-f0-9]{40}$/.test(result.sha)) throw Error('无法读取线上版本号，请稍后重试。')
    const latest = validate(result.events)
    if (sha !== result.sha) throw Error('线上日程已被更新，本机草稿仍保留。请先导出备份，再读取最新日程并合并修改。')
    const changes = scheduleChanges(latest, draft, movedFrom.value)
    // Do not submit when the effective contents are identical.
    preview.value = { draft, sha, changes }
  }, '正在对比线上日程与本机草稿…').then(async () => {
    await nextTick()
    reviewDialog.value?.open()
  })
}
function confirmPublish() {
  const reviewed = preview.value
  if (!reviewed || !reviewed.changes.length || !account.value || onlineBusy.value) return
  return onlineAction(async () => {
    const removed = reviewed.changes.filter(change => change.kind === 'removed').length
    if (removed && window.prompt('本次发布会删除 ' + removed + ' 条线上日程。请输入删除条数确认，取消可返回预览。')?.trim() !== String(removed)) {
      onlineError.value = '未确认删除，未提交任何改动。'
      return
    }
    const result = await api('/api/events', 'PUT', { events: reviewed.draft, sha: reviewed.sha })
    if (typeof result.sha !== 'string' || !/^[a-f0-9]{40}$/.test(result.sha)) throw Error('未取得新版本号，请先备份草稿，再核对线上日程。')
    onlineBase.value = result.sha
    movedFrom.value = {}
    onlineNotice.value = result.unchanged ? '线上数据与草稿一致，无需重新部署。' : '日程已提交，网站将自动构建部署。'
    reviewDialog.value?.dismiss()
  }, '正在提交日程…')
}
function category(type: string) { return (eventTypeMap as Record<string,string>)[type] || type }
function weekOf(date: string) {
  const d = new Date(date + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7))
  const year = d.getUTCFullYear()
  return { year, week: Math.ceil(((d.getTime()-Date.UTC(year,0,1))/86400000+1)/7) }
}
function dynamicForDate(date: string): string {
  const { year, week } = weekOf(date)
  return weeks.value.find(w => w.year === year && w.week === week)?.bilibili_url || ''
}
function validate(value: unknown): Week[] {
  if (!Array.isArray(value)) throw new Error('数据必须是周日程数组。')
  for (const w of value) {
    if (!w || !Number.isInteger(w.year) || !Number.isInteger(w.week) || w.week < 1 || w.week > 53 || !Array.isArray(w.events)) throw new Error('周日程格式不正确。')
    if (w.bilibili_url !== undefined && typeof w.bilibili_url !== 'string') throw new Error('动态 ID 必须为字符串。')
    for (const e of w.events) {
      if (!e || typeof e.date !== 'string' || !/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(e.date) || !Number.isFinite(Date.parse(e.date.replace(' ','T'))) || typeof e.type !== 'string' || typeof e.title !== 'string') throw new Error('存在不正确的日程日期、类型或标题。')
    }
  }
  return value as Week[]
}
function nextDate(date: string): string {
  const d = new Date(date + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
}
function reset(date = today) { editing.value = null; form.value = emptyForm(date); initialForm.value = clone(form.value); error.value = '' }
function edit(wi: number, ei: number) {
  const w = weeks.value[wi], e = w?.events[ei]
  if (!w || !e) return
  editing.value = { week: wi, item: ei }
  form.value = { date: e.date.slice(0,10), time: e.date.slice(11,16), type: e.type, title: e.title, rec: e.rec || '', dynamic: dynamicForDate(e.date.slice(0,10)), cancelled: !!e.cancelled, reason: e.reason || '' }
  initialForm.value = clone(form.value); notice.value = ''; error.value = ''
  document.getElementById('editor-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
function save() {
  error.value = ''; notice.value = ''
  const f = form.value
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date) || !/^\d{2}:\d{2}$/.test(f.time) || !Number.isFinite(Date.parse(f.date+'T'+f.time+':00+08:00'))) { error.value = '请选择正确的日期和时间。'; return }
  if (!f.title.trim() && f.type !== 'rest' && f.type !== 'tbd') { error.value = '请填写日程标题。'; return }
  if (f.dynamic.trim() && !/^\d+$/.test(f.dynamic.trim())) { error.value = '动态 ID 只需要填写数字。'; return }
  if (f.rec.trim()) { try { if (!['http:','https:'].includes(new URL(f.rec).protocol)) throw Error() } catch { error.value = '请输入完整的 HTTP 或 HTTPS 录播链接。'; return } }
  const draft = clone(weeks.value)
  const old = editing.value
  const previous = old ? draft[old.week]?.events[old.item] : undefined
  const tz = previous?.date.slice(16) || '+08:00'
  const item: Item = { ...previous, date: f.date+' '+f.time+tz, type: f.type, title: f.title.trim() }
  if (f.rec.trim()) item.rec = f.rec.trim(); else delete item.rec
  if (f.cancelled) { item.cancelled = true; if (f.reason.trim()) item.reason = f.reason.trim(); else delete item.reason }
  else { delete item.cancelled; delete item.reason }
  const target = weekOf(f.date)
  if (old) draft[old.week]?.events.splice(old.item,1)
  let w = draft.find(w => w.year === target.year && w.week === target.week)
  if (!w) { w = { ...target, events: [] }; draft.push(w) }
  if (w.events.some(e => e.date === item.date)) { error.value = '这个时间已经存在一条日程，请修改时间。'; return }
  // The dynamic ID belongs to the week; an empty field must not erase an existing ID.
  if (f.dynamic.trim()) w.bilibili_url = f.dynamic.trim()
  w.events.push(item)
  w.events.sort((a,b)=>a.date.localeCompare(b.date))
  if (previous && previous.date !== item.date) {
    const moves = { ...movedFrom.value }
    const origin = Object.hasOwn(moves, previous.date) ? moves[previous.date] : previous.date
    delete moves[previous.date]
    if (origin !== item.date) moves[item.date] = origin
    movedFrom.value = moves
  } else if (!previous) {
    movedFrom.value[item.date] = null
  }
  weeks.value = draft.filter(w=>w.events.length).sort((a,b)=>b.year-a.year || b.week-a.week)
  reset(old ? f.date : nextDate(f.date)); notice.value = '已保存到本机草稿。点击「发布日程」可核对改动并更新公开网站。'
}
function remove(wi: number, ei: number) {
  if (!window.confirm('确定删除这条日程吗？')) return
  const draft = clone(weeks.value)
  const removed = draft[wi]?.events.splice(ei,1)[0]
  if (removed) delete movedFrom.value[removed.date]
  weeks.value = draft.filter(w=>w.events.length); reset(); notice.value = '已删除草稿中的日程。'
}
function restore() {
  if (!window.confirm('放弃本机草稿，重新载入当前网站数据？')) return
  weeks.value = published(); onlineBase.value = null; movedFrom.value = {}; reset(); notice.value = '已重新载入网站数据。'
}
function source() {
  return 'import type { eventTypeMap } from "./maps"\n\nexport type EventType = keyof typeof eventTypeMap\nexport interface EventItem {\n  date: string\n  type: EventType\n  title: string\n  rec?: string\n  cancelled?: boolean\n  reason?: string\n  fans_rec?: boolean\n  rawg?: string\n  steam?: number\n  bangumi?: number\n  [key: string]: unknown\n}\nexport interface WeekItem { year: number; week: number; bilibili_url?: string; events: EventItem[]; [key: string]: unknown }\n\nexport const events: WeekItem[] = ' + JSON.stringify(weeks.value,null,2) + '\n'
}
function download(kind: 'tsx'|'json') {
  const blob = new Blob([kind==='tsx' ? source() : JSON.stringify(weeks.value,null,2)], {type:'text/plain;charset=utf-8'})
  const url = URL.createObjectURL(blob), a = document.createElement('a')
  a.href=url; a.download='events.'+kind; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000)
}
async function copySource() {
  try { await navigator.clipboard.writeText(source()); notice.value='已复制完整 events.tsx。' }
  catch { error.value='复制失败，请使用下载按钮。' }
}
async function importFile(ev: Event) {
  const input = ev.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  error.value=''; notice.value=''
  try {
    if (file.size > 10*1024*1024) throw Error('文件过大。')
    const raw = await file.text()
    let value: unknown
    if (file.name.toLowerCase().endsWith('.json')) value=JSON.parse(raw)
    else {
      const ts = await import('typescript')
      const ast = ts.createSourceFile(file.name, raw, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
      function literal(n: import('typescript').Node): unknown {
        if (ts.isArrayLiteralExpression(n)) return n.elements.map(literal)
        if (ts.isObjectLiteralExpression(n)) {
          const obj: Record<string,unknown> = Object.create(null)
          for (const p of n.properties) {
            if (!ts.isPropertyAssignment(p) || !(ts.isIdentifier(p.name) || ts.isStringLiteral(p.name) || ts.isNumericLiteral(p.name))) throw Error('不支持动态对象表达式。')
            const key=p.name.text
            if (['__proto__','constructor','prototype'].includes(key)) throw Error('不安全的属性名。')
            obj[key]=literal(p.initializer)
          }
          return obj
        }
        if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return n.text
        if (ts.isNumericLiteral(n)) return Number(n.text)
        if (n.kind===ts.SyntaxKind.TrueKeyword) return true
        if (n.kind===ts.SyntaxKind.FalseKeyword) return false
        if (n.kind===ts.SyntaxKind.NullKeyword) return null
        if (ts.isPrefixUnaryExpression(n) && n.operator===ts.SyntaxKind.MinusToken && ts.isNumericLiteral(n.operand)) return -Number(n.operand.text)
        throw Error('只支持静态日程数组，不执行导入文件中的代码。')
      }
      let found=false
      for (const stmt of ast.statements) if (ts.isVariableStatement(stmt)) for (const d of stmt.declarationList.declarations) {
        if (ts.isIdentifier(d.name) && d.name.text==='events' && d.initializer) { value=literal(d.initializer); found=true }
      }
      if (!found) throw Error('未找到 events 数组。')
    }
    const imported=validate(value)
    if (onlineBusy.value || preview.value) throw Error('正在处理发布或读取请求，请稍后重新导入。')
    if (formDirty.value) throw Error('请先保存或取消当前表单的修改，再导入备份。')
    if (onlineBase.value) {
      const { weeks: merged, added, skipped } = mergeBackup(weeks.value, imported)
      const summary = '新增 ' + added + ' 条，跳过已有或重复时段 ' + skipped + ' 条。'
      if (!added) { notice.value = summary + '当前草稿未变更。'; return }
      if (!window.confirm(summary + '同一时段保留当前草稿，已有周的动态 ID 不变。请在发布前核对改期或曾删除的日程。是否合并？')) return
      weeks.value = merged
      reset()
      notice.value = '已合并到本机草稿。' + summary
    } else {
      if (!window.confirm('离线导入将替换本机草稿，不能直接发布。如需合并，请先读取最新线上日程再导入。是否继续？')) return
      weeks.value = clone(imported)
      movedFrom.value = {}
      reset()
      notice.value = '已离线导入 ' + count.value + ' 条日程。'
    }
  } catch(e) { error.value=e instanceof Error ? e.message : '导入失败。' }
  finally { input.value='' }
}
</script>

<template>
  <main class="editor">
    <header class="editor-header">
      <a class="back-link" href="/schedule/"><PhArrowLeft /> 返回日程</a>
      <div class="heading-row">
        <div><h1>日程编辑器</h1><p>管理花芽荔枝的直播日程</p></div>
        <div class="draft-indicator"><PhNotePencil :size="18" /> 本机草稿 <strong>{{ count }}</strong> 条</div>
      </div>
    </header>

    <section class="panel online-panel" aria-labelledby="online-heading">
      <div class="section-heading">
        <h2 id="online-heading"><PhCloudCheck /> 在线日程管理</h2>
        <span v-if="account" class="account"><PhCheckCircle /> {{ account }} 已登录</span>
      </div>
      <template v-if="!account">
        <p class="description">登录后即可直接发布日程，无需 GitHub 账号。未登录时也可以编辑和导出草稿。</p>
        <form class="login-form" @submit.prevent="login">
          <label>账号<input v-model="username" autocomplete="username" required :disabled="onlineBusy"></label>
          <label>密码<input v-model="password" type="password" autocomplete="current-password" required :disabled="onlineBusy"></label>
          <button class="primary" type="submit" :disabled="onlineBusy">登录</button>
        </form>
      </template>
      <template v-else>
        <p class="description">{{ onlineBase ? '草稿已关联线上版本。发布前会显示具体改动，供你确认。' : '请先读取最新日程，建立线上版本关联。' }}</p>
        <div class="actions online-actions">
          <button type="button" @click="loadOnline" :disabled="onlineBusy">读取最新日程</button>
          <button ref="reviewButton" class="primary" type="button" @click="publishOnline" :disabled="onlineBusy || !onlineBase"><PhCloudArrowUp /> 发布日程</button>
          <button class="text-button logout" type="button" @click="logout" :disabled="onlineBusy">退出登录</button>
        </div>
        <p class="helper warning"><PhWarningCircle /> 读取线上日程会覆盖本机草稿，请先备份未发布的修改。</p>
      </template>
      <p v-if="onlineBusy" class="feedback pending" role="status">{{ busyText }}</p>
      <p v-if="onlineNotice" class="feedback success" role="status"><PhCheckCircle /> {{ onlineNotice }}</p>
      <p v-if="onlineError && !preview" class="feedback failure" role="alert"><PhWarningCircle /> {{ onlineError }}</p>
    </section>

    <fieldset class="local-editor" :disabled="onlineBusy || !!preview">
      <section id="editor-form" class="panel">
        <div class="section-heading">
          <h2><PhNotePencil /> {{ editing ? '修改日程' : '新增日程' }}</h2>
          <span class="helper">北京时间 GMT+8</span>
        </div>
        <form @submit.prevent="save">
          <div class="fields">
            <div class="field"><label for="event-date">日期</label><input id="event-date" aria-describedby="date-hint" v-model="form.date" type="date" required><p class="helper" id="date-hint">新增后自动跳到下一天。</p></div>
            <div class="field"><label for="event-time">时间</label><input id="event-time" aria-describedby="time-hint" v-model="form.time" type="time" required><p class="helper" id="time-hint">编辑已有日程时保留原时区。</p></div>
            <div class="field"><label for="event-type">直播类型</label><select id="event-type" v-model="form.type"><option v-for="t in categories" :key="t" :value="t">{{ category(t) }}</option></select></div>
            <div class="field"><label for="event-title">标题</label><input id="event-title" v-model="form.title" placeholder="请输入日程标题"></div>
            <div class="field"><label for="event-dynamic">当周哔哩哔哩动态 ID <span class="optional">选填</span></label><input id="event-dynamic" v-model="form.dynamic" inputmode="numeric" placeholder="输入数字 ID" aria-describedby="dynamic-hint"><p id="dynamic-hint" class="helper"><strong>{{ storedDynamic ? '已自动带出当周 ID。' : '当周尚未设置 ID。' }}</strong> 留空保留已有 ID，填写新 ID 将更新整周。</p></div>
            <div class="field"><label for="event-rec">录播链接 <span class="optional">选填</span></label><input id="event-rec" v-model="form.rec" type="url" placeholder="https://..." aria-describedby="rec-hint"><p id="rec-hint" class="helper">填写完整的 HTTP 或 HTTPS 链接。</p></div>
          </div>
          <div class="cancel-fields">
            <label class="check"><input v-model="form.cancelled" type="checkbox"> 标记为已取消</label>
            <div v-if="form.cancelled" class="field"><label for="cancel-reason">取消原因 <span class="optional">选填</span></label><input id="cancel-reason" v-model="form.reason"></div>
          </div>
          <div class="form-footer">
            <div class="actions"><button class="primary" type="submit"><component :is="editing ? PhCheckCircle : PhPlus" /> {{ editing ? '保存修改' : '新增日程' }}</button><button type="button" @click="reset()">清空 / 取消编辑</button></div>
            <p class="helper">先保存至本机草稿，确认发布后更新网站。</p>
          </div>
          <p v-if="notice" class="feedback success" role="status"><PhCheckCircle /> {{ notice }}</p>
          <p v-if="error" class="feedback failure" role="alert"><PhWarningCircle /> {{ error }}</p>
        </form>
      </section>

      <details class="panel file-panel">
        <summary><PhFolderOpen /> 草稿备份与文件工具 <span>导入、导出与手动上传</span></summary>
        <p class="description">需要离线备份、恢复网站数据或手动上传时，使用下方工具。请只上传你有权发布的数据。</p>
        <div class="actions">
          <label class="button file-button">{{ onlineBase ? '合并备份（只新增）' : '离线导入 TSX / JSON' }}<input type="file" accept=".tsx,.ts,.json" @change="importFile"></label>
          <button @click="download('tsx')">下载 events.tsx</button>
          <button @click="download('json')">导出 JSON</button>
          <button @click="copySource">复制源码</button>
          <button class="danger" @click="restore">恢复网站数据</button>
          <a class="button" href="https://github.com/hanamelichi/hanamelichi.github.io/upload/main/src/data" target="_blank" rel="noopener">上传至 GitHub <PhArrowSquareOut /></a>
        </div>
        <p v-if="notice" class="feedback success">{{ notice }}</p>
        <p v-if="error" class="feedback failure">{{ error }}</p>
      </details>

      <section class="panel list-panel" aria-labelledby="list-heading">
        <div class="section-heading"><h2 id="list-heading"><PhCalendarDots /> 日程列表 <span class="count">{{ count }} 条</span></h2></div>
        <div class="filter-row">
          <div class="search-field"><PhMagnifyingGlass /><input v-model="query" type="search" aria-label="搜索日程" placeholder="搜索日期、标题、类型"></div>
          <input v-model="filterMonth" type="month" aria-label="筛选月份">
          <button @click="filterMonth=''">全部月份</button>
          <span class="helper result-count">显示 {{ records.length }} 条</span>
        </div>
        <div class="table-wrap" tabindex="0" role="region" aria-label="日程列表">
          <table><thead><tr><th>日期 / 时间</th><th>类型</th><th>标题</th><th>操作</th></tr></thead><tbody>
            <tr v-for="r in records" :key="r.wi+'-'+r.ei"><td class="event-date">{{ r.e.date.slice(0,16) }}</td><td class="event-category">{{ category(r.e.type) }}</td><td class="event-name">{{ r.e.title || category(r.e.type) }} <small v-if="r.e.cancelled" class="cancelled-label">已取消</small></td><td class="row-actions"><button :aria-label="'编辑 '+(r.e.title || category(r.e.type))+' '+r.e.date.slice(0,16)" @click="edit(r.wi,r.ei)">编辑</button><button class="danger" :aria-label="'删除 '+(r.e.title || category(r.e.type))+' '+r.e.date.slice(0,16)" @click="remove(r.wi,r.ei)">删除</button></td></tr>
            <tr v-if="!records.length"><td colspan="4" class="empty-list">没有符合条件的日程。可以清除搜索或月份筛选。</td></tr>
          </tbody></table>
        </div>
      </section>

    </fieldset>
    <PublishReview v-if="preview" ref="reviewDialog" :changes="preview.changes" :total="preview.draft.reduce((n,w) => n+w.events.length,0)" :busy="onlineBusy" :error="onlineError" :form-dirty="formDirty" :signed-in="!!account" @close="closeReview" @confirm="confirmPublish" />
  </main>
</template>

<style src="./editor.css" scoped></style>
