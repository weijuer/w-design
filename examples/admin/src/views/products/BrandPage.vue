<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WCard, WChip, WIcon, WInput } from 'w-design-vue'
import { brandList } from '@/mock/business'

defineOptions({ name: 'BrandPage' })

const keyword = ref('')
const filtered = () => brandList.filter(b => !keyword.value || b.name.includes(keyword.value))
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="font-semibold">品牌管理</h3>
          <div class="flex gap-2">
            <WInput v-model="keyword" placeholder="搜索品牌" clearable class="w-40" size="small">
              <template #prefix><WIcon name="search" class="text-xs" /></template>
            </WInput>
            <WButton size="small" type="primary">
              <WIcon name="plus" class="mr-1" />
              新建品牌
            </WButton>
          </div>
        </div>
      </template>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        <div
          v-for="b in filtered()"
          :key="b.id"
          class="flex items-center gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-blue-200 hover:shadow-sm transition-all"
        >
          <div
            class="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg shrink-0"
            :class="b.bg"
          >
            {{ b.name.charAt(0) }}
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2">
              <span class="font-medium truncate">{{ b.name }}</span>
              <WChip v-if="b.hot" type="danger" size="small" flat>热门</WChip>
            </div>
            <div class="text-xs text-gray-500 mt-0.5">{{ b.desc }}</div>
            <div class="flex items-center gap-3 mt-1 text-xs text-gray-400">
              <span>
                <WIcon name="shopping-cart" class="mr-0.5" />
                {{ b.products }} 商品
              </span>
              <span>¥{{ b.sales.toLocaleString() }} 销售额</span>
            </div>
          </div>
          <div class="flex flex-col gap-1 shrink-0">
            <button class="text-blue-500 text-xs">编辑</button>
            <button class="text-red-500 text-xs">删除</button>
          </div>
        </div>
      </div>
    </WCard>
  </div>
</template>
