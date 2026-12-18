<script setup lang="ts">
import { computed, ref } from 'vue'
import { PhCheckCircle, PhCloudArrowUp, PhWarningCircle, PhX } from '@phosphor-icons/vue'
import { eventTypeMap } from './data/maps'
import type { ScheduleChange } from './editorChanges'

const props = defineProps<{ changes: ScheduleChange[]; total: number; busy: boolean; error: string; formDirty: boolean; signedIn: boolean }>()
const emit = defineEmits<{ close: []; confirm: [] }>()
const dialog = ref<HTMLDialogElement>()
const body = ref<HTMLDivElement>()
function jumpTo(kind: string) {
  const target = body.value?.querySelector<HTMLElement>('[data-group="' + kind + '"]')
  target?.scrollIntoView({ block: 'start' })
}
const groups = computed(() => [
  { kind: 'added', label: '新增', entries: props.changes.filter(c => c.kind === 'added') },
  { kind: 'edited', label: '修改', entries: props.changes.filter(c => c.kind === 'edited') },
  { kind: 'removed', label: '删除', entries: props.changes.filter(c => c.kind === 'removed') },
  { kind: 'week', label: '整周信息', entries: props.changes.filter(c => c.kind === 'week') }
])
const fieldLabels: Record<string, string> = {
  date: '日期 / 时间', type: '直播类型', title: '标题', rec: '录播链接',
  cancelled: '取消状态', reason: '取消原因', bilibili_url: '动态 ID',
  fans_rec: '舰长录播', rawg: 'RAWG 游戏 ID', steam: 'Steam 游戏 ID',
  bangumi: 'Bangumi 条目', week: '所属周', weekPresence: '周日程'
}
function format(key: string, value: unknown) {
  if (key === 'cancelled') return value ? '已取消' : '正常'
  if (value === undefined || value === null || value === '') return '未设置'
  if (key === 'type' && typeof value === 'string') return eventTypeMap[value] || value
  if (typeof value === 'boolean') return value ? '是' : '否'
  return typeof value === 'object' ? JSON.stringify(value) : String(value)
}
function open() { dialog.value?.showModal() }
function dismiss() { dialog.value?.close() }
function cancel(e: Event) { e.preventDefault(); if (!props.busy) dismiss() }
defineExpose({ open, dismiss })
</script>

<template>
  <dialog ref="dialog" class="review" aria-labelledby="review-title" @cancel="cancel" @close="emit('close')">
    <div class="review-header">
      <div>
        <h2 id="review-title">确认发布日程</h2>
        <p>对比最新线上日程与当前本机草稿</p>
      </div>
      <button type="button" class="close-button" aria-label="关闭预览" :disabled="busy" @click="dismiss"><PhX :size="20" /></button>
    </div>
    <div ref="body" class="review-body" tabindex="0" aria-label="改动详情">
      <div v-if="formDirty" class="message warning" role="status"><PhWarningCircle :size="20" /><p>表单还有未保存的内容。此次仅发布已保存的草稿，可以返回编辑器先保存。</p></div>
      <template v-if="changes.length">
        <div class="summary" aria-label="改动摘要">
          <button v-for="group in groups" :key="group.kind" type="button" :class="group.kind" :disabled="!group.entries.length || busy" :aria-label="group.label + ' ' + group.entries.length + ' 项，查看详情'" @click="jumpTo(group.kind)"><strong>{{ group.entries.length }}</strong><span>{{ group.label }}</span></button>
        </div>
        <section v-for="group in groups.filter(g => g.entries.length)" :key="group.kind" :data-group="group.kind" class="change-group">
          <h3 :class="group.kind">{{ group.label }} <span>{{ group.entries.length }} 项</span></h3>
          <article v-for="(change, index) in group.entries" :key="index" class="change-entry">
            <div v-if="change.item" class="change-heading">
              <span class="change-date">{{ change.item.date }}</span>
              <strong>{{ change.item.title || format('type', change.item.type) }}</strong>
              <span class="event-type">{{ format('type', change.item.type) }}</span>
            </div>
            <div v-else class="change-heading"><strong>{{ change.year }} 年第 {{ change.week }} 周</strong></div>
            <div v-for="field in change.fields" :key="field.key" class="field-row">
              <div class="field-name">{{ fieldLabels[field.key] || field.key }}</div>
              <template v-if="change.kind === 'edited' || change.kind === 'week'">
                <div class="value previous"><span>修改前</span><del>{{ format(field.key, field.before) }}</del></div>
                <div class="value next"><span>修改后</span><ins>{{ format(field.key, field.after) }}</ins></div>
              </template>
              <div v-else class="value" :class="change.kind === 'added' ? 'next' : 'previous'">{{ format(field.key, change.kind === 'added' ? field.after : field.before) }}</div>
            </div>
          </article>
        </section>
      </template>
      <div v-else class="no-changes"><PhCheckCircle :size="32" /><h3>没有需要发布的改动</h3><p>线上内容与本机草稿一致，无需重新部署。</p></div>
    </div>
    <div class="review-footer">
      <p v-if="error" class="message failure" role="alert"><PhWarningCircle :size="20" /> {{ error }}</p>
      <p v-if="busy" class="message pending" role="status">正在处理请求，请稍候…</p>
      <p v-if="changes.length">确认后将提交 {{ total }} 条日程并触发网站自动部署。</p>
      <div class="buttons">
        <button type="button" :disabled="busy" autofocus @click="dismiss">{{ changes.length ? '返回编辑' : '关闭' }}</button>
        <button v-if="changes.length" type="button" class="primary" :disabled="busy || !signedIn" @click="emit('confirm')"><PhCloudArrowUp :size="18" /> {{ busy ? '正在处理…' : '确认发布' }}</button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.review {
  color: var(--text, #edf3ed);
  background: #26342c;
  border: 1px solid #617766;
  border-radius: 12px;
  padding: 0;
  width: min(740px, calc(100% - 24px));
  max-height: min(86dvh, 850px);
  font: inherit;
  overflow: hidden;
}
.review[open] { display: flex; flex-direction: column; }
.review::backdrop { background: #09120dc9; }
.review-header, .review-footer { padding: 20px 24px; flex: none; }
.review-header { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; border-bottom: 1px solid #465b4c; }
h2 { margin: 0; font-size: 21px; line-height: 1.4; }
p { margin: 6px 0 0; color: #b4c6b7; font-size: 13px; line-height: 1.65; }
.review-body { padding: 20px 24px; overflow-y: auto; min-height: 0; overscroll-behavior: contain; }
.summary { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); border: 1px solid #465b4c; border-radius: 8px; background: #1d2c23; margin-bottom: 22px; }
.summary > button { display: flex; flex-direction: column; align-items: flex-start; gap: 0; padding: 12px 14px; border: 0; border-right: 1px solid #465b4c; border-radius: 0; background: transparent; text-align: left; }
.summary > button:first-child { border-radius: 7px 0 0 7px; }
.summary > button:last-child { border-radius: 0 7px 7px 0; }
.summary > button:disabled { opacity: .65; }
.summary > button:last-child { border-right: 0; }
.summary strong { font-size: 24px; font-weight: 650; line-height: 1.2; font-variant-numeric: tabular-nums; }
.summary span { font-size: 13px; margin-top: 4px; }
.added { color: #ace4ba; }
.edited { color: #efd29c; }
.removed { color: #f4b3b3; }
.week { color: #b7d6e9; }
.change-group + .change-group { margin-top: 22px; }
h3 { font-size: 15px; font-weight: 650; margin: 0 0 6px; }
h3 span { color: #b4c6b7; font-size: 12px; font-weight: 400; margin-left: 6px; }
.change-entry { padding: 12px 0; border-bottom: 1px solid #465b4c; }
.change-heading { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; min-width: 0; overflow-wrap: anywhere; }
.change-heading strong { font-weight: 600; min-width: 0; }
.change-date { color: #b4c6b7; font-size: 13px; font-variant-numeric: tabular-nums; }
.event-type { color: #b4c6b7; font-size: 12px; }
.field-row { display: grid; grid-template-columns: 100px minmax(0,1fr) minmax(0,1fr); gap: 8px; margin-top: 10px; font-size: 13px; align-items: stretch; }
.field-name { color: #cad8ca; padding: 8px 0; overflow-wrap: anywhere; }
.value { background: #1b2c23; border-radius: 6px; padding: 8px 10px; color: #dbeade; overflow-wrap: anywhere; }
.value span { display: block; color: #bac9bb; font-size: 12px; margin-bottom: 3px; }
.value.previous { background: #392a2b; color: #ffd0cf; }
.value.next { background: #1a3a29; color: #cdf2d7; }
del { text-decoration-color: #b98c8d; }
ins { text-decoration: none; }
.review-footer { border-top: 1px solid #465b4c; }
.review-footer p { margin: 0 0 12px; }
.review-footer .message { margin: 0 0 12px; max-height: 32dvh; overflow-y: auto; }
.buttons { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 8px; }
button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; background: #35493b; border: 1px solid #657b69; border-radius: 7px; padding: 8px 14px; min-height: 42px; font: inherit; font-weight: 550; color: #edf3ed; cursor: pointer; }
button:hover:not(:disabled) { background: #435b49; }
button.primary { background: #a7d8b4; color: #14291c; border-color: #a7d8b4; font-weight: 700; }
button.primary:hover:not(:disabled) { background: #c0e7cb; }
button:disabled { opacity: .55; cursor: not-allowed; }
.close-button { background: transparent; border-color: transparent; padding: 6px; min-width: 40px; min-height: 40px; }
button:focus-visible { outline: 2px solid #a7d8b4; outline-offset: 2px; }
.message { display: flex; align-items: flex-start; gap: 8px; padding: 10px 12px; border: 1px solid; border-radius: 7px; line-height: 1.65; font-size: 13px; overflow-wrap: anywhere; margin: 0 0 16px; }
.message svg { flex: none; margin-top: 2px; }
.message p { color: inherit; margin: 0; }
.warning { background: #393123; border-color: #85724b; color: #f1dbac; }
.failure { background: #402b2b; border-color: #906267; color: #ffd0cf; margin: 16px 0 0; }
.pending { background: #19271f; border-color: #465b4c; margin: 16px 0 0; }
.no-changes { padding: 24px 6px; text-align: center; }
.no-changes svg { color: #a7d8b4; margin-bottom: 10px; }
@media (max-width: 520px) {
  .review-header, .review-footer, .review-body { padding: 16px; }
  .summary > button { padding: 10px 7px; }
  .summary strong { font-size: 21px; }
  .summary span { font-size: 12px; }
  .field-row { grid-template-columns: minmax(0,1fr) minmax(0,1fr); }
  .field-name { grid-column: 1 / -1; padding: 0; }
  .buttons > button { flex: 1; }
  .review { max-height: 90dvh; }
}
</style>
