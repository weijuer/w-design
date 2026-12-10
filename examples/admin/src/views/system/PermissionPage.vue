<script setup lang="ts">
import { computed, ref } from 'vue'
import { WCard, WChip, WIcon, WInput } from 'w-design-vue'
import { permGroups } from '@/mock/users'

defineOptions({ name: 'PermissionPage' })

const keyword = ref('')
const activeGroup = ref(permGroups[0]?.key || '')

const currentGroup = computed(() => permGroups.find(g => g.key === activeGroup.value))

const filteredPermissions = computed(() => {
  if (!currentGroup.value) return []
  if (!keyword.value) return currentGroup.value.items
  return currentGroup.value.items.filter(
    p => p.name.includes(keyword.value) || p.code.includes(keyword.value)
  )
})
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="font-semibold">权限管理</h3>
          <WInput v-model="keyword" placeholder="搜索权限" clearable class="w-56">
            <template #prefix><WIcon name="search" /></template>
          </WInput>
        </div>
      </template>
      <div class="flex gap-4">
        <div class="w-48 shrink-0">
          <div class="text-xs font-medium text-gray-500 mb-2">权限分组</div>
          <div class="space-y-1">
            <button
              v-for="g in permGroups"
              :key="g.key"
              class="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2"
              :class="
                activeGroup === g.key
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'hover:bg-gray-50 text-gray-600'
              "
              @click="activeGroup = g.key"
            >
              <WIcon :name="g.icon" class="text-sm" />
              {{ g.label }}
              <span class="ml-auto text-xs text-gray-400">{{ g.items.length }}</span>
            </button>
          </div>
        </div>
        <div class="flex-1 min-w-0 border-l border-gray-100 dark:border-gray-800 pl-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div
              v-for="perm in filteredPermissions"
              :key="perm.code"
              class="flex items-center justify-between p-3 rounded-lg border border-gray-100 dark:border-gray-800 hover:border-blue-200 hover:bg-blue-50/30 transition-colors"
            >
              <div class="min-w-0">
                <div class="text-sm font-medium text-gray-800 dark:text-gray-100">
                  {{ perm.name }}
                </div>
                <div class="text-xs text-gray-400 font-mono mt-0.5">{{ perm.code }}</div>
              </div>
              <WChip
                size="small"
                :type="perm.type === 'data' ? 'warning' : 'primary'"
                flat
                class="shrink-0"
              >
                {{ perm.type === 'data' ? '数据' : '功能' }}
              </WChip>
            </div>
          </div>
        </div>
      </div>
    </WCard>
  </div>
</template>
