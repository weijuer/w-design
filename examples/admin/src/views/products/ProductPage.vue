<script setup lang="ts">
import { computed, ref } from 'vue'
import { WAvatar, WButton, WCard, WChip, WIcon, WInput, WSelect, WTable } from 'w-design-vue'
import { productList } from '@/mock/business'

defineOptions({ name: 'ProductPage' })

const keyword = ref('')
const category = ref('')
const statusMap: Record<string, { type: 'success' | 'info' | 'warning'; label: string }> = {
  on: { type: 'success', label: '上架' },
  off: { type: 'info', label: '下架' },
  low: { type: 'warning', label: '缺货' }
}

const filteredProducts = computed(() =>
  productList.filter(
    p => !keyword.value || p.name.includes(keyword.value) || p.sku.includes(keyword.value)
  )
)

const productColumns = [
  { key: 'name', label: '商品', name: '商品', width: '220px', scopedSlot: 'product' },
  { key: 'category', label: '分类', name: '分类', width: '120px' },
  { key: 'price', label: '价格', name: '价格', width: '120px', scopedSlot: 'price' },
  { key: 'stock', label: '库存', name: '库存', width: '100px' },
  { key: 'sales', label: '销量', name: '销量', width: '100px' },
  { key: 'status', label: '状态', name: '状态', width: '100px', scopedSlot: 'status' },
  { key: 'actions', label: '操作', name: '操作', width: '160px', scopedSlot: 'actions' }
]
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <div class="flex flex-wrap gap-3 items-center">
        <WInput v-model="keyword" placeholder="搜索商品名/编号" clearable class="w-56">
          <template #prefix><WIcon name="search" /></template>
        </WInput>
        <WSelect v-model="category" placeholder="全部分类" clearable class="w-40">
          <option value="electronics">电子产品</option>
          <option value="clothing">服装</option>
          <option value="food">食品</option>
          <option value="books">图书</option>
        </WSelect>
        <div class="flex-1" />
        <WButton type="primary">
          <WIcon name="plus" class="mr-1" />
          新建商品
        </WButton>
      </div>
    </WCard>
    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header><h3 class="font-semibold">商品列表</h3></template>
      <WTable :columns="productColumns" :rows="filteredProducts" striped hoverable>
        <template #product="{ row }">
          <div class="flex items-center gap-2">
            <WAvatar :src="row.image" :alt="row.name" :size="40" shape="square" />
            <div class="min-w-0">
              <div class="text-sm font-medium truncate">{{ row.name }}</div>
              <div class="text-xs text-gray-500 font-mono">{{ row.sku }}</div>
            </div>
          </div>
        </template>
        <template #price="{ row }">
          <span class="font-medium">¥{{ row.price }}</span>
        </template>
        <template #status="{ row }">
          <WChip :type="statusMap[row.status].type" size="small" flat>
            {{ statusMap[row.status].label }}
          </WChip>
        </template>
        <template #actions>
          <div class="flex gap-2">
            <button class="text-blue-500 text-xs">编辑</button>
            <button class="text-orange-500 text-xs">下架</button>
            <button class="text-red-500 text-xs">删除</button>
          </div>
        </template>
      </WTable>
    </WCard>
  </div>
</template>
