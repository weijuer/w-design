<script setup lang="ts">
import { computed, ref } from 'vue'
import { WCard, WChip, WIcon, WInput, WSelect, WTable } from 'w-design-vue'
import { refundList } from '@/mock/business'

defineOptions({ name: 'RefundPage' })

const keyword = ref('')
const status = ref('')
const statusMap: Record<
  string,
  { type: 'warning' | 'primary' | 'success' | 'danger'; label: string }
> = {
  待处理: { type: 'warning', label: '待处理' },
  处理中: { type: 'primary', label: '处理中' },
  已完成: { type: 'success', label: '已完成' },
  已拒绝: { type: 'danger', label: '已拒绝' }
}

const filtered = computed(() =>
  refundList.filter(
    r =>
      (!keyword.value || r.orderNo.includes(keyword.value) || r.customer.includes(keyword.value)) &&
      (!status.value || r.status === status.value)
  )
)

const refundColumns = [
  { key: 'orderNo', label: '订单号', name: '订单号', width: '160px' },
  { key: 'customer', label: '客户', name: '客户', width: '120px' },
  { key: 'reason', label: '原因', name: '原因', width: '160px' },
  { key: 'amount', label: '金额', name: '金额', width: '120px', scopedSlot: 'amount' },
  { key: 'date', label: '申请时间', name: '申请时间', width: '180px' },
  { key: 'status', label: '状态', name: '状态', width: '100px', scopedSlot: 'status' },
  { key: 'actions', label: '操作', name: '操作', width: '180px', scopedSlot: 'actions' }
]
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <div class="flex flex-wrap gap-3 items-center">
        <WInput v-model="keyword" placeholder="搜索订单号/客户" clearable class="w-56">
          <template #prefix><WIcon name="search" /></template>
        </WInput>
        <WSelect v-model="status" placeholder="全部状态" clearable class="w-36">
          <option v-for="(s, k) in statusMap" :key="k" :value="k">{{ s.label }}</option>
        </WSelect>
      </div>
    </WCard>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-4">
      <WCard
        v-for="s in [
          {
            label: '待处理',
            value: refundList.filter(r => r.status === '待处理').length,
            icon: 'clock',
            bg: 'bg-orange-500'
          },
          {
            label: '已通过',
            value: refundList.filter(r => r.status === '已完成').length,
            icon: 'check',
            bg: 'bg-green-500'
          },
          {
            label: '已拒绝',
            value: refundList.filter(r => r.status === '已拒绝').length,
            icon: 'close',
            bg: 'bg-red-500'
          },
          {
            label: '总退款额',
            value: '¥' + refundList.reduce((a, r) => a + r.amount, 0).toLocaleString(),
            icon: 'money',
            bg: 'bg-blue-500'
          }
        ]"
        :key="s.label"
        class="rounded-xl border-0 shadow-sm"
      >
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

    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header><h3 class="font-semibold">退款申请</h3></template>
      <WTable :columns="refundColumns" :rows="filtered" striped hoverable>
        <template #amount="{ row }">
          <span class="font-medium text-red-500">-¥{{ row.amount.toLocaleString() }}</span>
        </template>
        <template #status="{ row }">
          <WChip :type="statusMap[row.status].type" size="small" flat>
            {{ statusMap[row.status].label }}
          </WChip>
        </template>
        <template #actions="{ row }">
          <div class="flex gap-2">
            <button class="text-blue-500 text-xs">详情</button>
            <button v-if="row.status === '待处理'" class="text-green-500 text-xs">通过</button>
            <button v-if="row.status === '待处理'" class="text-red-500 text-xs">拒绝</button>
          </div>
        </template>
      </WTable>
    </WCard>
  </div>
</template>
