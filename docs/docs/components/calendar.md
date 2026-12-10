# Calendar 日历

独立内联日历面板，支持年月切换、选中日期绑定、不可用区间与自定义单元格插槽。

## 基础用法

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WCalendar } from 'w-design-vue'

const selected = ref('2026-12-10')
</script>

<template>
  <div class="demo-col">
    <WCalendar v-model="selected" min="2026-12-01" max="2026-12-31" />
    <div class="demo-info">当前选中日期：{{ selected || '未选择' }}</div>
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
| model-value | `string` | `''` | 选中的日期（`YYYY-MM-DD`，支持 `v-model`） |
| min | `string` | `''` | 最小可选日期 |
| max | `string` | `''` | 最大可选日期 |
| readonly | `boolean` | `false` | 是否只读 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 选中日期变化时触发 | `(date: string)` |
| change | 选中日期变化时触发 | `(date: string)` |

## Slots

| 名称 | 说明 |
|------|------|
| cell | 自定义日期单元格（参数 `{ date, day, inMonth }`） |
