<script setup lang="ts">
import { ref } from 'vue'
import { WAvatar, WButton, WCard, WChip, WIcon, WInput, WSelect, WTable } from 'w-design-vue'
import { memberList, roleOptions } from '@/mock/users'

defineOptions({ name: 'UserPage' })

const keyword = ref('')
const role = ref('')

const statusMap: Record<string, 'success' | 'info' | 'danger'> = {
  active: 'success',
  inactive: 'info',
  banned: 'danger'
}
const statusLabel: Record<string, string> = { active: '活跃', inactive: '未激活', banned: '禁用' }

const userColumns = [
  { key: 'name', label: '用户', name: '用户', width: '200px', scopedSlot: 'user' },
  { key: 'role', label: '角色', name: '角色', width: '120px', scopedSlot: 'role' },
  { key: 'department', label: '部门', name: '部门', width: '140px' },
  { key: 'status', label: '状态', name: '状态', width: '100px', scopedSlot: 'status' },
  { key: 'createdAt', label: '注册时间', name: '注册时间', width: '180px' },
  { key: 'actions', label: '操作', name: '操作', width: '160px', scopedSlot: 'actions' }
]
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <div class="flex flex-wrap gap-3 items-center">
        <WInput v-model="keyword" placeholder="搜索用户名/邮箱" clearable class="w-56">
          <template #prefix><WIcon name="search" /></template>
        </WInput>
        <WSelect v-model="role" placeholder="全部角色" clearable class="w-40">
          <option v-for="r in roleOptions" :key="r.value" :value="r.value">{{ r.label }}</option>
        </WSelect>
        <div class="flex-1" />
        <WButton type="primary">
          <WIcon name="plus" class="mr-1" />
          添加用户
        </WButton>
      </div>
    </WCard>

    <WCard class="rounded-xl border-0 shadow-sm">
      <template #header>
        <h3 class="font-semibold text-gray-800 dark:text-gray-100">用户管理</h3>
      </template>
      <WTable :columns="userColumns" :rows="memberList" striped hoverable>
        <template #user="{ row }">
          <div class="flex items-center gap-2">
            <WAvatar :src="row.avatar" :alt="row.name" :size="32" />
            <div>
              <div class="text-sm font-medium">{{ row.name }}</div>
              <div class="text-xs text-gray-500">{{ row.email }}</div>
            </div>
          </div>
        </template>
        <template #role="{ row }">
          <WChip size="small" flat>{{ row.role }}</WChip>
        </template>
        <template #status="{ row }">
          <WChip :type="statusMap[row.status]" size="small" flat>
            {{ statusLabel[row.status] }}
          </WChip>
        </template>
        <template #actions>
          <div class="flex gap-2">
            <button class="text-blue-500 hover:text-blue-600 text-xs">编辑</button>
            <button class="text-orange-500 hover:text-orange-600 text-xs">重置密码</button>
            <button class="text-red-500 hover:text-red-600 text-xs">删除</button>
          </div>
        </template>
      </WTable>
    </WCard>
  </div>
</template>
