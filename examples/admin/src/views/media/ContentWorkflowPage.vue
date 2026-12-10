<script setup lang="ts">
import { computed, ref } from 'vue'
import { WButton, WCard, WChip, WInput, WMessage, WModal, WSelect, WTextarea } from 'w-design-vue'
import { type WorkflowStage, useWorkflowStore } from '@/stores/workflow'

defineOptions({ name: 'ContentWorkflowPage' })

const workflow = useWorkflowStore()
const search = ref('')
const activeStage = ref<'all' | WorkflowStage>('all')
const createOpen = ref(false)
const newTask = ref({ title: '', platform: '小红书 · 公众号', owner: 'Luna', due: '', brief: '' })

const stages: { key: WorkflowStage; label: string; hint: string; tone: string }[] = [
  { key: 'idea', label: '选题池', hint: '灵感收集与评估', tone: 'violet' },
  { key: 'drafting', label: '创作中', hint: '脚本、图文与素材', tone: 'blue' },
  { key: 'review', label: '待审核', hint: '合规与品牌检查', tone: 'amber' },
  { key: 'scheduled', label: '待发布', hint: '排期与账号确认', tone: 'green' },
  { key: 'published', label: '已发布', hint: '进入数据复盘', tone: 'slate' }
]

const filteredTasks = computed(() => {
  const query = search.value.trim().toLowerCase()
  return workflow.tasks.filter(task => {
    const matchesStage = activeStage.value === 'all' || task.stage === activeStage.value
    const matchesSearch =
      !query || `${task.title} ${task.platform} ${task.owner}`.toLowerCase().includes(query)
    return matchesStage && matchesSearch
  })
})

const tasksFor = (stage: WorkflowStage) => filteredTasks.value.filter(task => task.stage === stage)

function createTask() {
  if (!newTask.value.title.trim()) {
    WMessage.warning('请先填写选题或内容标题')
    return
  }
  workflow.addTask({ ...newTask.value, stage: 'idea' })
  newTask.value = { title: '', platform: '小红书 · 公众号', owner: 'Luna', due: '', brief: '' }
  createOpen.value = false
  WMessage.success('已加入选题池')
}

function nextStage(stage: WorkflowStage): WorkflowStage | null {
  const index = stages.findIndex(item => item.key === stage)
  return stages[index + 1]?.key ?? null
}
</script>

<template>
  <div class="media-page workflow-page">
    <div class="media-page-header">
      <div>
        <h2 class="media-page-title">
          内容生产看板
          <WChip type="primary" size="small" flat>从选题到复盘</WChip>
        </h2>
        <p class="media-page-subtitle">
          把灵感、创作、审核和分发排期放在一条可追踪的生产线上，让团队知道每篇内容下一步由谁推进。
        </p>
      </div>
      <WButton type="primary" @click="createOpen = true">+ 新建内容任务</WButton>
    </div>

    <div class="workflow-summary">
      <WCard class="workflow-summary__card">
        <span class="summary-label">本周内容产能</span>
        <strong>
          {{ workflow.tasks.length }}
          <small>篇在制内容</small>
        </strong>
        <span class="summary-note">发布后自动进入数据复盘</span>
      </WCard>
      <WCard class="workflow-summary__card">
        <span class="summary-label">待我处理</span>
        <strong>
          {{ workflow.stageCounts.review + workflow.stageCounts.drafting }}
          <small>项任务</small>
        </strong>
        <span class="summary-note">创作与审核环节优先推进</span>
      </WCard>
      <WCard class="workflow-summary__card">
        <span class="summary-label">待发布</span>
        <strong>
          {{ workflow.stageCounts.scheduled }}
          <small>篇内容</small>
        </strong>
        <span class="summary-note">确认账号授权与发布时间</span>
      </WCard>
      <WCard class="workflow-summary__card workflow-summary__card--action">
        <span class="summary-label">工作流建议</span>
        <strong>先完成审核，再锁定黄金时段</strong>
        <span class="summary-note">减少临时改稿和错过发布窗口</span>
      </WCard>
    </div>

    <WCard class="workflow-board-card">
      <div class="workflow-toolbar">
        <div>
          <strong>内容流水线</strong>
          <span class="workflow-toolbar__hint">按当前环节查看任务</span>
        </div>
        <div class="workflow-toolbar__controls">
          <WSelect v-model="activeStage" aria-label="按内容阶段筛选" class="workflow-stage-filter">
            <option value="all">全部阶段</option>
            <option v-for="stage in stages" :key="stage.key" :value="stage.key">
              {{ stage.label }}
            </option>
          </WSelect>
          <WInput
            v-model="search"
            placeholder="搜索标题、平台或负责人"
            clearable
            class="workflow-search"
          />
        </div>
      </div>

      <div class="workflow-columns">
        <section
          v-for="stage in stages"
          :key="stage.key"
          class="workflow-column"
          :class="`is-${stage.tone}`"
        >
          <header class="workflow-column__head">
            <div>
              <h3>
                {{ stage.label }}
                <span>{{ tasksFor(stage.key).length }}</span>
              </h3>
              <p>{{ stage.hint }}</p>
            </div>
          </header>

          <div class="workflow-column__list">
            <article v-for="task in tasksFor(stage.key)" :key="task.id" class="workflow-task">
              <div class="workflow-task__meta">
                <WChip size="small" flat>{{ task.platform }}</WChip>
                <span>{{ task.due || '待安排' }}</span>
              </div>
              <h4>{{ task.title }}</h4>
              <p>{{ task.brief }}</p>
              <footer>
                <span class="workflow-task__owner">
                  <span>{{ task.owner.slice(0, 1) }}</span>
                  {{ task.owner }}
                </span>
                <button
                  v-if="nextStage(stage.key)"
                  type="button"
                  class="workflow-task__advance"
                  :aria-label="`将「${task.title}」推进到${stages[stages.findIndex(item => item.key === stage.key) + 1]?.label}`"
                  @click="workflow.advanceTask(task.id)"
                >
                  推进 →
                </button>
                <span v-else class="workflow-task__done">已完成</span>
              </footer>
            </article>
            <div v-if="tasksFor(stage.key).length === 0" class="workflow-empty">暂无任务</div>
          </div>
        </section>
      </div>
    </WCard>

    <WModal v-model="createOpen" title="新建内容任务" width="560px">
      <div class="workflow-form">
        <label>
          选题 / 内容标题
          <WInput v-model="newTask.title" placeholder="例：拆解一个高互动内容的开场结构" />
        </label>
        <label>
          计划发布平台
          <WInput v-model="newTask.platform" placeholder="例：小红书 · 公众号" />
        </label>
        <label>
          负责人
          <WInput v-model="newTask.owner" placeholder="负责人姓名" />
        </label>
        <label>
          计划完成时间
          <WInput v-model="newTask.due" placeholder="例：周四 18:00" />
        </label>
        <label>
          内容 Brief
          <WTextarea
            v-model="newTask.brief"
            :rows="3"
            placeholder="受众、核心观点、素材或行动目标"
          />
        </label>
      </div>
      <template #footer>
        <WButton @click="createOpen = false">取消</WButton>
        <WButton type="primary" @click="createTask">加入选题池</WButton>
      </template>
    </WModal>
  </div>
</template>

<style scoped>
.workflow-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 16px;
}
.workflow-summary__card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 116px;
}
.summary-label,
.summary-note {
  color: var(--w-text-secondary, #64748b);
  font-size: 12px;
}
.workflow-summary__card strong {
  color: var(--w-text-color, #0f172a);
  font-size: 24px;
  line-height: 1.25;
}
.workflow-summary__card strong small {
  font-size: 12px;
  font-weight: 500;
}
.workflow-summary__card--action strong {
  font-size: 15px;
}
.workflow-board-card {
  overflow: hidden;
}
.workflow-toolbar,
.workflow-toolbar__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.workflow-toolbar {
  margin-bottom: 18px;
}
.workflow-toolbar strong {
  font-size: 15px;
}
.workflow-toolbar__hint {
  margin-left: 10px;
  color: var(--w-text-secondary, #64748b);
  font-size: 12px;
}
.workflow-stage-filter {
  width: 132px;
}
.workflow-search {
  width: 220px;
}
.workflow-columns {
  display: grid;
  grid-template-columns: repeat(5, minmax(210px, 1fr));
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 6px;
}
.workflow-column {
  min-width: 210px;
  padding: 12px;
  border-radius: 12px;
  background: var(--w-fill-light, #f4f5f9);
  border-top: 3px solid var(--stage-color);
}
.workflow-column.is-violet {
  --stage-color: #8b5cf6;
}
.workflow-column.is-blue {
  --stage-color: #3b82f6;
}
.workflow-column.is-amber {
  --stage-color: #f59e0b;
}
.workflow-column.is-green {
  --stage-color: #10b981;
}
.workflow-column.is-slate {
  --stage-color: #94a3b8;
}
.workflow-column__head {
  display: flex;
  justify-content: space-between;
  padding: 2px 2px 12px;
}
.workflow-column__head h3 {
  margin: 0;
  font-size: 13px;
}
.workflow-column__head h3 span {
  margin-left: 5px;
  color: var(--w-text-secondary, #64748b);
  font-weight: 500;
}
.workflow-column__head p {
  margin: 4px 0 0;
  color: var(--w-text-secondary, #64748b);
  font-size: 11px;
}
.workflow-column__list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
}
.workflow-task {
  padding: 12px;
  border: 1px solid var(--w-border-color, #e2e8f0);
  border-radius: 10px;
  background: var(--w-bg-color, #fff);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
}
.workflow-task__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  color: var(--w-text-secondary, #64748b);
  font-size: 10px;
}
.workflow-task h4 {
  margin: 10px 0 6px;
  color: var(--w-text-color, #0f172a);
  font-size: 13px;
  line-height: 1.5;
}
.workflow-task p {
  margin: 0;
  color: var(--w-text-secondary, #64748b);
  font-size: 11px;
  line-height: 1.55;
}
.workflow-task footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 12px;
  padding-top: 9px;
  border-top: 1px solid var(--w-border-color, #e2e8f0);
}
.workflow-task__owner {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--w-text-secondary, #64748b);
  font-size: 11px;
}
.workflow-task__owner span {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #ede9fe;
  color: #5b21b6;
  font-size: 10px;
  font-weight: 700;
}
.workflow-task__advance {
  padding: 4px 7px;
  border: 0;
  border-radius: 6px;
  background: color-mix(in srgb, var(--stage-color) 12%, transparent);
  color: var(--stage-color);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}
.workflow-task__advance:hover {
  background: color-mix(in srgb, var(--stage-color) 20%, transparent);
}
.workflow-task__advance:focus-visible {
  outline: 2px solid var(--color-primary, #4827ec);
  outline-offset: 2px;
}
.workflow-task__done {
  color: var(--w-text-secondary, #64748b);
  font-size: 11px;
}
.workflow-empty {
  display: grid;
  place-items: center;
  min-height: 100px;
  border: 1px dashed var(--w-border-color, #cbd5e1);
  border-radius: 8px;
  color: var(--w-text-secondary, #64748b);
  font-size: 12px;
}
.workflow-form {
  display: grid;
  gap: 14px;
}
.workflow-form label {
  display: grid;
  gap: 6px;
  color: var(--w-text-color, #334155);
  font-size: 12px;
  font-weight: 600;
}
@media (max-width: 960px) {
  .workflow-summary {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 600px) {
  .workflow-summary {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .workflow-summary__card {
    min-height: 100px;
  }
  .workflow-toolbar {
    align-items: flex-start;
    flex-direction: column;
  }
  .workflow-toolbar__controls {
    width: 100%;
  }
  .workflow-search {
    flex: 1;
    min-width: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .workflow-task__advance {
    transition: none;
  }
}
</style>
