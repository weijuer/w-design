# TimePicker 时间选择器

用于选择或输入时间点，支持最小/最大时间限制、步长控制与可清空。

## 基础用法与时间限制

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTimePicker } from 'w-design-vue'

const time = ref('09:30')
const workTime = ref('14:00')
</script>

<template>
  <div class="demo-col">
    <WTimePicker v-model="time" label="提醒时间" clearable />
    <WTimePicker v-model="workTime" label="工作时段（09:00 ~ 18:00）" min="09:00" max="18:00" :step="900" />
    <div class="demo-info">已选时间：{{ time || '未选择' }} / 工作时间：{{ workTime || '未选择' }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 340px;
}
.demo-info {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 只读与禁用

```vue preview
<script setup lang="ts">
import { WTimePicker } from 'w-design-vue'
</script>

<template>
  <div class="demo-col">
    <WTimePicker model-value="10:00" label="只读时间" readonly />
    <WTimePicker model-value="12:30" label="禁用时间" disabled />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 340px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `string` | `''` | 绑定时间（`HH:mm`，支持 `v-model`） |
| label | `string` | `''` | 标签文本 |
| min | `string` | `''` | 最小可选时间 |
| max | `string` | `''` | 最大可选时间 |
| step | `number \| string` | `undefined` | 时间步长（秒） |
| clearable | `boolean` | `true` | 是否可清空 |
| disabled | `boolean` | `false` | 是否禁用 |
| readonly | `boolean` | `false` | 是否只读 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 时间变化时触发 | `(value: string)` |
| change | 时间变化时触发 | `(value: string)` |
