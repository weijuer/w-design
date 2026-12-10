<script setup lang="ts">
import { computed, ref } from 'vue'
import { WButton, WCard, WChip, WIcon, WInput, WTable } from 'w-design-vue'
import { roleList } from '@/mock/users'

defineOptions({ name: 'RolePage' })

const keyword = ref('')
const filtered = computed(() =>
  roleList.filter(
    r => !keyword.value || r.name.includes(keyword.value) || r.code.includes(keyword.value)
  )
)

const roleColumns = [
  { key: 'name', label: '角色名', name: '角色名', width: '140px' },
  { key: 'code', label: '编码', name: '编码', width: '140px' },
  { key: 'description', label: '描述', name: '描述', width: '200px' },
  { key: 'memberCount', label: '成员数', name: '成员数', width: '100px' },
  { key: 'active', label: '状态', name: '状态', width: '100px', scopedSlot: 'status' },
  { key: 'actions', label: '操作', name: '操作', width: '180px', scopedSlot: 'actions' }
]
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <div class="flex flex-wrap gap-3 items-center">
        <WInput v-model="keyword" placeholder="搜索角色名/编码" clearable class="w-56">
          <template #prefix><WIcon name="search" /></template>
        </WInput>
        <div class="flex-1" />
        <WButton type="primary">
          <WIcon name="plus" class="mr-1" />
          新建角色
        </WButton>
      </div>
    </WCard>
    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header><h3 class="font-semibold">角色管理</h3></template>
      <WTable :columns="roleColumns" :rows="filtered" striped hoverable>
        <template #status="{ row }">
          <WChip :type="row.active ? 'success' : 'info'" size="small" flat>
            {{ row.active ? '启用' : '禁用' }}
          </WChip>
        </template>
        <template #actions>
          <div class="flex gap-2">
            <button class="text-blue-500 text-xs">权限</button>
            <button class="text-green-500 text-xs">编辑</button>
            <button class="text-red-500 text-xs">删除</button>
          </div>
        </template>
      </WTable>
    </WCard>
  </div>
</template>
