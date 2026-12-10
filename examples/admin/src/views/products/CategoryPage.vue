<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WCard, WChip, WIcon, WInput } from 'w-design-vue'
import { categoryTree, categoryStats } from '@/mock/business'

defineOptions({ name: 'CategoryPage' })

const keyword = ref('')
const expanded = ref<number[]>(categoryTree.map(c => c.id))

const toggleExpand = (id: number) => {
  const idx = expanded.value.indexOf(id)
  if (idx > -1) expanded.value.splice(idx, 1)
  else expanded.value.push(id)
}

const allItems = ref([...categoryTree])
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="font-semibold">分类管理</h3>
          <div class="flex gap-2">
            <WInput v-model="keyword" placeholder="搜索分类" clearable class="w-40" size="small">
              <template #prefix><WIcon name="search" class="text-xs" /></template>
            </WInput>
            <WButton size="small" type="primary">
              <WIcon name="plus" class="mr-1" />
              新建分类
            </WButton>
          </div>
        </div>
      </template>

      <div class="space-y-1">
        <div
          v-for="cat in allItems"
          :key="cat.id"
          class="rounded-lg border border-gray-100 dark:border-gray-800 overflow-hidden"
        >
          <div
            class="flex items-center gap-3 px-3 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer"
            @click="toggleExpand(cat.id)"
          >
            <WIcon
              :name="expanded.includes(cat.id) ? 'chevron-down' : 'chevron-right'"
              class="text-xs text-gray-400 w-4"
            />
            <div
              class="w-8 h-8 rounded-lg flex items-center justify-center text-white"
              :class="cat.bg"
            >
              <WIcon :name="cat.icon" class="text-sm" />
            </div>
            <div class="flex-1">
              <div class="text-sm font-medium">{{ cat.name }}</div>
              <div class="text-xs text-gray-500">{{ cat.desc }}</div>
            </div>
            <WChip size="small" flat>{{ cat.count }} 商品</WChip>
            <div class="flex gap-2 ml-2">
              <button class="text-blue-500 text-xs">编辑</button>
              <button class="text-red-500 text-xs">删除</button>
            </div>
          </div>
          <div
            v-if="expanded.includes(cat.id) && cat.children?.length"
            class="pl-12 pb-2 space-y-1"
          >
            <div
              v-for="child in cat.children"
              :key="child.id"
              class="flex items-center justify-between px-3 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 text-sm"
            >
              <div class="flex items-center gap-2">
                <WIcon name="folder" class="text-xs text-gray-400" />
                <span>{{ child.name }}</span>
              </div>
              <div class="flex items-center gap-3">
                <span class="text-xs text-gray-400">{{ child.count }} 商品</span>
                <button class="text-blue-500 text-xs">编辑</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </WCard>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <WCard v-for="s in categoryStats" :key="s.label" class="rounded-xl border-0 shadow-sm">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center text-white"
            :class="s.bg"
          >
            <WIcon :name="s.icon" class="text-lg" />
          </div>
          <div>
            <div class="text-xl font-bold">{{ s.value }}</div>
            <div class="text-xs text-gray-500">{{ s.label }}</div>
          </div>
        </div>
      </WCard>
    </div>
  </div>
</template>
