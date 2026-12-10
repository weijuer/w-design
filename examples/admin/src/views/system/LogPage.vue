<script setup lang="ts">
import { computed, ref } from 'vue'
import { WCard, WChip, WIcon, WInput, WSelect, WTable } from 'w-design-vue'
import { logList } from '@/mock/data'

defineOptions({ name: 'LogPage' })

const keyword = ref('')
const level = ref('')
const levelMap: Record<string, 'info' | 'warning' | 'danger' | undefined> = {
  info: 'info',
  warn: 'warning',
  error: 'danger',
  debug: undefined
}

const logColumns = [
  { key: 'time', label: '时间', name: '时间', width: '170px' },
  { key: 'level', label: '级别', name: '级别', width: '90px', scopedSlot: 'level' },
  { key: 'module', label: '模块', name: '模块', width: '140px', scopedSlot: 'module' },
  { key: 'message', label: '消息', name: '消息', width: '260px' },
  { key: 'user', label: '用户', name: '用户', width: '100px' },
  { key: 'ip', label: 'IP', name: 'IP', width: '130px' }
]

const filtered = computed(() =>
  logList.filter(
    l =>
      (!keyword.value || l.message.includes(keyword.value) || l.module.includes(keyword.value)) &&
      (!level.value || l.level === level.value)
  )
)
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="font-semibold">系统日志</h3>
          <div class="flex gap-2">
            <WInput v-model="keyword" placeholder="搜索消息/模块" clearable class="w-56">
              <template #prefix><WIcon name="search" /></template>
            </WInput>
            <WSelect v-model="level" placeholder="全部级别" clearable class="w-32">
              <option value="debug">Debug</option>
              <option value="info">Info</option>
              <option value="warn">Warn</option>
              <option value="error">Error</option>
            </WSelect>
          </div>
        </div>
      </template>
      <WTable :columns="logColumns" :rows="filtered" striped hoverable>
        <template #level="{ row }">
          <WChip :type="levelMap[row.level]" size="small" outlined>
            {{ row.level.toUpperCase() }}
          </WChip>
        </template>
        <template #module="{ row }">
          <code class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs">
            {{ row.module }}
          </code>
        </template>
      </WTable>
    </WCard>
  </div>
</template>
