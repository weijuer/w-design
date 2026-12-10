<script setup lang="ts">
import { computed, ref } from 'vue'
import { WButton, WCard, WChip, WIcon, WProgress, WTable } from 'w-design-vue'
import { jobList } from '@/mock/data'

defineOptions({ name: 'JobPage' })

const keyword = ref('')
const statusMap: Record<
  string,
  { type: 'primary' | 'success' | 'danger' | 'warning'; label: string }
> = {
  running: { type: 'primary', label: '运行中' },
  success: { type: 'success', label: '已完成' },
  failed: { type: 'danger', label: '失败' },
  pending: { type: 'warning', label: '等待中' }
}

const filteredJobs = computed(() =>
  jobList.filter(j => !keyword.value || j.name.includes(keyword.value))
)

const jobColumns = [
  { key: 'name', label: '任务名', name: '任务名', width: '160px' },
  { key: 'cron', label: 'Cron', name: 'Cron', width: '140px', scopedSlot: 'cron' },
  { key: 'progress', label: '进度', name: '进度', width: '180px', scopedSlot: 'progress' },
  { key: 'nextRun', label: '下次执行', name: '下次执行', width: '180px' },
  { key: 'status', label: '状态', name: '状态', width: '100px', scopedSlot: 'status' },
  { key: 'actions', label: '操作', name: '操作', width: '180px', scopedSlot: 'actions' }
]
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="font-semibold">定时任务</h3>
          <WButton type="primary">
            <WIcon name="plus" class="mr-1" />
            新建任务
          </WButton>
        </div>
      </template>
      <WTable :columns="jobColumns" :rows="filteredJobs" striped hoverable>
        <template #cron="{ row }">
          <code class="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs">
            {{ row.cron }}
          </code>
        </template>
        <template #progress="{ row }">
          <div class="flex items-center gap-2">
            <WProgress
              :percent="row.progress"
              :stroke-color="row.progress === 100 ? '#10b981' : '#3b82f6'"
              :show-text="false"
              :stroke-width="6"
              class="flex-1"
            />
            <span class="text-xs text-gray-500 w-10 text-right">{{ row.progress }}%</span>
          </div>
        </template>
        <template #status="{ row }">
          <WChip :type="statusMap[row.status].type" size="small" flat>
            {{ statusMap[row.status].label }}
          </WChip>
        </template>
        <template #actions="{ row }">
          <div class="flex gap-2">
            <button class="text-blue-500 text-xs">立即执行</button>
            <button class="text-green-500 text-xs">{{ row.enabled ? '暂停' : '启用' }}</button>
            <button class="text-red-500 text-xs">删除</button>
          </div>
        </template>
      </WTable>
    </WCard>
  </div>
</template>
