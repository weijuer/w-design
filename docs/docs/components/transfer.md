# Transfer 穿梭框

双栏穿梭选择框，支持全选/半选统计、禁用项以及本地搜索过滤。

## 基础用法与搜索过滤

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTransfer } from 'w-design-vue'

const targetKeys = ref(['2', '4'])
const data = [
  { key: '1', label: '权限管理' },
  { key: '2', label: '用户列表' },
  { key: '3', label: '审计日志（禁用）', disabled: true },
  { key: '4', label: '系统配置' },
  { key: '5', label: '消息中心' }
]
</script>

<template>
  <div class="demo-col">
    <WTransfer
      v-model="targetKeys"
      :data="data"
      :titles="['未分配权限', '已分配权限']"
      filterable
    />
    <div class="demo-info">已分配 Key：{{ targetKeys.join(', ') || '无' }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.demo-info {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `Array<string \| number>` | `[]` | 右侧目标列表的 Key 集合（支持 `v-model`） |
| data | `TransferItem[]` | `[]` | 数据源（`{ key, label, disabled }`） |
| titles | `[string, string]` | `['源列表', '目标列表']` | 左右两栏标题 |
| filterable | `boolean` | `false` | 是否开启搜索框过滤 |
| filter-placeholder | `string` | `'请输入关键词搜索'` | 搜索框占位提示 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 穿梭后触发 | `(targetKeys)` |
| change | 选项在两栏之间移动时触发 | `(targetKeys, direction, movedKeys)` |
