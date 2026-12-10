<script setup lang="ts">
import { computed, ref } from 'vue'
import { WButton, WCard, WChip, WIcon, WInput, WTable } from 'w-design-vue'
import { dictList, dictItemData } from '@/mock/data'

defineOptions({ name: 'DictPage' })

const activeDict = ref(dictList[0]?.id || '')
const keyword = ref('')

const current = computed(() => dictList.find(d => d.id === activeDict.value))
const filteredItems = computed(() => {
  const items = current.value ? dictItemData[current.value.id] || [] : []
  return items.filter(i => !keyword.value || i.label.includes(keyword.value))
})

const dictColumns = [
  { key: 'label', label: '标签', name: '标签', width: '140px' },
  { key: 'value', label: '值', name: '值', width: '120px' },
  { key: 'sort', label: '排序', name: '排序', width: '80px' },
  { key: 'active', label: '状态', name: '状态', width: '80px', scopedSlot: 'status' },
  { key: 'actions', label: '操作', name: '操作', width: '120px', scopedSlot: 'actions' }
]
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="font-semibold">字典管理</h3>
          <div class="flex gap-2">
            <WButton>
              <WIcon name="plus" class="mr-1" />
              新建字典
            </WButton>
          </div>
        </div>
      </template>
      <div class="flex gap-4">
        <div class="w-60 shrink-0">
          <div class="text-xs font-medium text-gray-500 mb-2">字典列表</div>
          <div class="space-y-1 max-h-96 overflow-y-auto">
            <button
              v-for="d in dictList"
              :key="d.id"
              class="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2"
              :class="
                activeDict === d.id
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'hover:bg-gray-50 text-gray-600'
              "
              @click="activeDict = d.id"
            >
              <WIcon name="book" class="text-sm" />
              <div class="flex-1 min-w-0">
                <div class="truncate">{{ d.name }}</div>
                <div class="text-xs text-gray-400 truncate font-mono">{{ d.code }}</div>
              </div>
            </button>
          </div>
        </div>
        <div class="flex-1 min-w-0 border-l border-gray-100 dark:border-gray-800 pl-4">
          <div class="flex items-center justify-between mb-3">
            <div>
              <div class="text-sm font-medium">{{ current?.name }}</div>
              <div class="text-xs text-gray-500 font-mono">{{ current?.code }}</div>
            </div>
            <WInput v-model="keyword" placeholder="搜索" clearable class="w-40" size="small">
              <template #prefix><WIcon name="search" class="text-xs" /></template>
            </WInput>
          </div>
          <WTable :columns="dictColumns" :rows="filteredItems" striped>
            <template #status="{ row }">
              <WChip :type="row.active ? 'success' : 'info'" size="small" flat>
                {{ row.active ? '启用' : '禁用' }}
              </WChip>
            </template>
            <template #actions>
              <div class="flex gap-2">
                <button class="text-blue-500 text-xs">编辑</button>
                <button class="text-red-500 text-xs">删除</button>
              </div>
            </template>
          </WTable>
        </div>
      </div>
    </WCard>
  </div>
</template>
