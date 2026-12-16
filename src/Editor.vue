<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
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
try {
  const saved = localStorage.getItem(storageKey)
  if (saved) {
    const draft = JSON.parse(saved)
    weeks.value = validate(draft.weeks)
    if (typeof draft.sha === 'string' && /^[a-f0-9]{40}$/.test(draft.sha)) onlineBase.value = draft.sha
  } else {
    const legacy = localStorage.getItem(legacyStorageKey)
    if (legacy) weeks.value = validate(JSON.parse(legacy))
  }
} catch { notice.value = '无法读取本机草稿，已载入网站数据。'; onlineBase.value = null }
watch([weeks, onlineBase], () => {
  try { localStorage.setItem(storageKey, JSON.stringify({ weeks: weeks.value, sha: onlineBase.value })) }
  catch { error.value = '浏览器无法保存草稿，请及时导出。' }
}, { deep: true })
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date())
const emptyForm = (date = today) => ({ date, time: '20:00', type: 'game', title: '', rec: '', dynamic: dynamicForDate(date), cancelled: false, reason: '' })
const form = ref(emptyForm())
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
const onlineError = ref('')
const onlineNotice = ref('')
async function api(path: string, method = 'GET', data?: unknown): Promise<any> {
  const res = await fetch(API + path, { method, credentials: 'include', cache: 'no-store', signal: AbortSignal.timeout(20000), ...(data === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }) })
  const result = await res.json().catch(() => ({}))
  if (res.status === 401) account.value = ''
  if (!res.ok) throw new Error(typeof result.error === 'string' ? result.error : 'API 请求失败（' + res.status + '）')
  return result
}
async function onlineAction(run: () => Promise<void>) {
  if (onlineBusy.value) return
  onlineBusy.value = true; onlineError.value = ''; onlineNotice.value = ''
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
    weeks.value = clone(latest); onlineBase.value = result.sha; reset()
    onlineNotice.value = '已读取最新线上日程，可以开始编辑。'
  })
}
function publishOnline() {
  if (!account.value || !onlineBase.value || onlineBusy.value) return
  if (!window.confirm('确认发布当前草稿中的全部 '+count.value+' 条日程？发布后将触发网站自动部署。')) return
  return onlineAction(async () => {
    const result = await api('/api/events','PUT',{events:clone(weeks.value),sha:onlineBase.value})
    if (typeof result.sha !== 'string' || !/^[a-f0-9]{40}$/.test(result.sha)) throw Error('未取得新版本号，请先备份草稿，再核对线上日程。')
    onlineBase.value = result.sha
    onlineNotice.value = result.unchanged ? '线上数据与草稿一致，无需重新部署。' : '已提交日程，网站将自动构建部署。'
  })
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
function reset(date = today) { editing.value = null; form.value = emptyForm(date); error.value = '' }
function edit(wi: number, ei: number) {
  const w = weeks.value[wi], e = w?.events[ei]
  if (!w || !e) return
  editing.value = { week: wi, item: ei }
  form.value = { date: e.date.slice(0,10), time: e.date.slice(11,16), type: e.type, title: e.title, rec: e.rec || '', dynamic: dynamicForDate(e.date.slice(0,10)), cancelled: !!e.cancelled, reason: e.reason || '' }
  notice.value = ''; error.value = ''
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
  weeks.value = draft.filter(w=>w.events.length).sort((a,b)=>b.year-a.year || b.week-a.week)
  reset(old ? f.date : nextDate(f.date)); notice.value = '已保存到本机草稿。导出并上传 GitHub 后才会更新公开网站。'
}
function remove(wi: number, ei: number) {
  if (!window.confirm('确定删除这条日程吗？')) return
  const draft = clone(weeks.value); draft[wi]?.events.splice(ei,1)
  weeks.value = draft.filter(w=>w.events.length); reset(); notice.value = '已删除草稿中的日程。'
}
function restore() {
  if (!window.confirm('放弃本机草稿，重新载入当前网站数据？')) return
  weeks.value = published(); onlineBase.value = null; reset(); notice.value = '已重新载入网站数据。'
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
    if (!window.confirm('导入将替换当前草稿，是否继续？')) return
    weeks.value=clone(imported); reset(); notice.value='导入成功，共 '+count.value+' 条日程。'
  } catch(e) { error.value=e instanceof Error ? e.message : '导入失败。' }
  finally { input.value='' }
}
</script>

<template>
  <main class="editor">
    <header class="editor-header"><div><a href="/schedule/">← 返回日程</a><h1>Schedule Editor</h1><p>日程管理 · 本机草稿</p></div><a class="button" href="https://github.com/hanamelichi/hanamelichi.github.io/upload/main/src/data" target="_blank" rel="noopener">上传至 GitHub ↗</a></header>
    <section class="panel online-panel"><h2>在线日程管理</h2>
      <p class="hint">管理员登录后可直接发布日程，无需 GitHub 账号。本机编辑与导出功能不受登录影响。</p>
      <form v-if="!account" @submit.prevent="login"><div class="fields"><label>账号<input v-model="username" autocomplete="username" required :disabled="onlineBusy"></label><label>密码<input v-model="password" type="password" autocomplete="current-password" required :disabled="onlineBusy"></label></div><div class="actions"><button class="primary" type="submit" :disabled="onlineBusy">登录</button></div></form>
      <template v-else><p>已登录：{{account}} · {{onlineBase ? '草稿已关联线上版本' : '请先读取线上日程'}}</p><div class="actions"><button @click="loadOnline" :disabled="onlineBusy">读取最新日程</button><button class="primary" @click="publishOnline" :disabled="onlineBusy || !onlineBase">发布日程</button><button @click="logout" :disabled="onlineBusy">退出登录</button></div></template>
      <p v-if="onlineBusy" class="small" role="status">正在请求服务…</p><p v-if="onlineNotice" class="notice" role="status">{{onlineNotice}}</p><p v-if="onlineError" class="error" role="alert">{{onlineError}}</p>
    </section>
    <fieldset class="local-editor" :disabled="onlineBusy"><p class="hint">修改先保存在本机草稿；登录后可点击「发布日程」，也可以下载 events.tsx 手动上传 GitHub。读取线上数据前请备份未发布修改。请只上传你有权发布的数据。</p>
    <div class="actions"><label class="button">导入 TSX / JSON<input type="file" accept=".tsx,.ts,.json" hidden @change="importFile"></label><button @click="download('tsx')">下载 events.tsx</button><button @click="download('json')">导出 JSON</button><button @click="copySource">复制源码</button><button @click="restore">恢复网站数据</button></div>
    <p v-if="notice" class="notice" role="status">{{notice}}</p><p v-if="error" class="error" role="alert">{{error}}</p>
    <section id="editor-form" class="panel"><h2>{{editing ? '修改日程' : '新增日程'}}</h2>
      <form @submit.prevent="save">
        <div class="fields">
          <label>日期<input v-model="form.date" type="date" required></label>
          <label>时间<input v-model="form.time" type="time" required></label>
          <label>直播类型<select v-model="form.type"><option v-for="t in categories" :key="t" :value="t">{{category(t)}}</option></select></label>
          <label>标题<input v-model="form.title" placeholder="请输入日程标题"></label>
          <label>当周哔哩哔哩动态 ID（选填）<input v-model="form.dynamic" inputmode="numeric" placeholder="当周无 ID 时可填写数字"><span v-if="storedDynamic" class="small">已自动读取当周动态 ID，修改后保存将更新整周。</span><span v-else class="small">当周尚未设置动态 ID。</span></label>
          <label>录播链接（选填）<input v-model="form.rec" type="url" placeholder="https://..."></label>
        </div>
        <p class="small">新增日程使用 GMT+8，编辑已有日程保留其时区。新增成功后日期自动顺延一天。动态 ID 属于整周，选择日期后自动读取；留空保留已有 ID，填写新 ID 时更新整周。</p>
        <label class="check"><input v-model="form.cancelled" type="checkbox"> 已取消</label>
        <label v-if="form.cancelled">取消原因<input v-model="form.reason"></label>
        <div class="actions"><button class="primary" type="submit">{{editing ? '保存修改' : '新增日程'}}</button><button type="button" @click="reset()">清空 / 取消编辑</button></div>
      </form>
    </section>
    <section class="panel"><div class="list-head"><h2>日程列表 · {{count}} 条</h2><input v-model="query" placeholder="搜索日期、标题、类型"><input v-model="filterMonth" type="month"><button @click="filterMonth=''">全部月份</button></div>
      <div class="table-wrap"><table><thead><tr><th>日期 / 时间</th><th>类型</th><th>标题</th><th>操作</th></tr></thead><tbody>
        <tr v-for="r in records" :key="r.wi+'-'+r.ei"><td>{{r.e.date.slice(0,16)}}</td><td>{{category(r.e.type)}}</td><td>{{r.e.title || category(r.e.type)}} <small v-if="r.e.cancelled">（已取消）</small></td><td><button @click="edit(r.wi,r.ei)">编辑</button> <button class="danger" @click="remove(r.wi,r.ei)">删除</button></td></tr>
        <tr v-if="!records.length"><td colspan="4">没有符合条件的日程。</td></tr>
      </tbody></table></div>
    </section>
    </fieldset>
  </main>
</template>
<style scoped>
.local-editor{border:0;padding:0;margin:0;min-width:0}.online-panel button:disabled,.local-editor:disabled button{opacity:.55;cursor:not-allowed}.online-panel .actions{margin-top:16px}
.editor{max-width:1080px;margin:auto;padding:28px 20px 60px;color:#d3d9ce}.editor-header,.list-head,.actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.editor-header{justify-content:space-between}.editor-header h1{margin:10px 0 0;font-size:34px}.editor-header p,.small,.hint{color:#a2afa0;font-size:13px}.hint{line-height:1.7}.panel{border:1px solid #a6b5a133;border-radius:10px;background:#26332a;padding:20px;margin:18px 0}.panel h2{font-size:19px;margin:0 0 16px}.fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.editor label:not(.button){display:grid;gap:6px;font-size:13px;color:#bbc8b8}.editor input:not([type=checkbox]),.editor select{min-width:0;width:100%;padding:10px;border:1px solid #697c6b;border-radius:6px;background:#19251d;color:#e1eadf}.editor button,.button{border:1px solid #627461;border-radius:6px;background:#324337;color:#dce8d9;padding:9px 12px;text-decoration:none;font-size:13px;cursor:pointer}.editor button:hover,.button:hover{background:#435748}.editor .primary{background:#90c6a1;color:#13281a;font-weight:700}.editor .danger{color:#f4a9a9}.editor .check{display:flex!important;align-items:center;margin:14px 0}.editor form .actions{margin-top:16px}.list-head h2{margin:0;margin-right:auto}.list-head input:not([type=checkbox]){width:auto;max-width:100%}.table-wrap{overflow:auto;margin-top:14px}table{width:100%;border-collapse:collapse;font-size:13px;min-width:560px}th,td{padding:10px;text-align:left;border-bottom:1px solid #a6b5a124}td:last-child{white-space:nowrap}th{color:#a2afa0;font-weight:500}.notice{color:#a6dfb3}.error{color:#ffb3b3}.editor-header a{color:#c7d8c3}@media(max-width:650px){.fields{grid-template-columns:1fr}.editor{padding:16px 10px}.panel{padding:14px}}
</style>
