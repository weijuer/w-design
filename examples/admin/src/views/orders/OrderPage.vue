<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  WButton,
  WCard,
  WChip,
  WForm,
  WFormItem,
  WIcon,
  WInput,
  WSelect,
  WTable
} from 'w-design-vue'
import { orderList } from '@/mock/business'

defineOptions({ name: 'OrderPage' })

const searchForm = ref({ keyword: '', status: '', dateRange: [] as string[] })
const loading = ref(false)
const tableData = ref(orderList)

const filteredData = computed(() => {
  return tableData.value.filter(item => {
    const kw = searchForm.value.keyword.toLowerCase()
    const matchKw =
      !kw ||
      item.orderNo.toLowerCase().includes(kw) ||
      item.customer.name.toLowerCase().includes(kw)
    const matchStatus = !searchForm.value.status || item.status === searchForm.value.status
    return matchKw && matchStatus
  })
})

const statusType: Record<string, 'warning' | 'primary' | 'info' | 'success' | 'danger'> = {
  pending: 'warning',
  paid: 'primary',
  shipped: 'info',
  completed: 'success',
  refunded: 'danger'
}
const statusLabel: Record<string, string> = {
  pending: '待付款',
  paid: '已付款',
  shipped: '已发货',
  completed: '已完成',
  refunded: '已退款'
}

const orderColumns = [
  { key: 'orderNo', label: '订单号', name: '订单号', width: '160px' },
  { key: 'customer', label: '客户', name: '客户', width: '120px' },
  { key: 'product', label: '商品', name: '商品', width: '180px' },
  { key: 'amount', label: '金额', name: '金额', width: '120px', scopedSlot: 'amount' },
  { key: 'status', label: '状态', name: '状态', width: '100px', scopedSlot: 'status' },
  { key: 'date', label: '下单时间', name: '下单时间', width: '180px' },
  { key: 'actions', label: '操作', name: '操作', width: '180px', scopedSlot: 'actions' }
]

const handleSearch = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const handleReset = () => {
  searchForm.value = { keyword: '', status: '', dateRange: [] }
}
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <WForm inline :model="searchForm" class="flex-wrap gap-x-4 gap-y-2">
        <WFormItem label="订单号">
          <WInput
            v-model="searchForm.keyword"
            placeholder="搜索订单号/客户"
            clearable
            class="w-48"
          />
        </WFormItem>
        <WFormItem label="状态">
          <WSelect v-model="searchForm.status" placeholder="全部状态" clearable class="w-36">
            <option value="pending">待付款</option>
            <option value="paid">已付款</option>
            <option value="shipped">已发货</option>
            <option value="completed">已完成</option>
            <option value="refunded">已退款</option>
          </WSelect>
        </WFormItem>
        <WFormItem>
          <WButton type="primary" :loading="loading" @click="handleSearch">
            <WIcon name="search" class="mr-1" />
            搜索
          </WButton>
          <WButton @click="handleReset" class="ml-2">重置</WButton>
        </WFormItem>
      </WForm>
    </WCard>

    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="font-semibold text-gray-800 dark:text-gray-100">订单列表</h3>
          <div class="flex gap-2">
            <WButton>
              <WIcon name="download" class="mr-1" />
              导出
            </WButton>
            <WButton type="primary">
              <WIcon name="plus" class="mr-1" />
              新建订单
            </WButton>
          </div>
        </div>
      </template>
      <WTable :columns="orderColumns" :rows="filteredData" :loading="loading" striped hoverable>
        <template #amount="{ row }">
          <span class="font-medium text-gray-800">¥{{ row.amount.toLocaleString() }}</span>
        </template>
        <template #status="{ row }">
          <WChip :type="statusType[row.status]" size="small" flat>
            {{ statusLabel[row.status] }}
          </WChip>
        </template>
        <template #actions="{ row }">
          <div class="flex gap-2">
            <button class="text-blue-500 hover:text-blue-600 text-xs">查看</button>
            <button
              class="text-green-500 hover:text-green-600 text-xs"
              v-if="row.status === 'paid'"
            >
              发货
            </button>
            <button class="text-red-500 hover:text-red-600 text-xs">取消</button>
          </div>
        </template>
      </WTable>
    </WCard>
  </div>
</template>
