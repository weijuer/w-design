# DatePicker 日期选择器

自研统一风格日历选择器，支持单日、日期时间（`show-time`）、日期区间（`range`）及日期时间区间选择。

## 基础用法与日期时间

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WDatePicker } from 'w-design-vue'

const date = ref('2026-12-09')
const dateTime = ref('2026-12-09 14:30')
</script>

<template>
  <div class="demo-col">
    <WDatePicker v-model="date" label="入职日期" clearable />
    <WDatePicker v-model="dateTime" type="datetime" show-time label="会议时间（日期+时间）" clearable />
    <div class="demo-info">日期：{{ date || '未选择' }} ｜ 日期时间：{{ dateTime || '未选择' }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 360px;
}
.demo-info {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 日期区间与日期时间区间

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WDatePicker } from 'w-design-vue'

const range = ref<string[]>(['2026-12-05', '2026-12-12'])
const timeRange = ref<string[]>(['2026-12-09 09:00', '2026-12-10 18:00'])
</script>

<template>
  <div class="demo-col">
    <WDatePicker v-model="range" range label="日期区间" />
    <WDatePicker v-model="timeRange" type="datetimerange" label="日期时间区间" />
    <div class="demo-info">
      日期区间：{{ range.join(' ~ ') || '未选择' }}<br />
      时间区间：{{ timeRange.join(' ~ ') || '未选择' }}
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 400px;
}
.demo-info {
  font-size: 13px;
  line-height: 1.6;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 范围限制、只读禁用与校验

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WDatePicker } from 'w-design-vue'

const limitedDate = ref('2026-12-15')
</script>

<template>
  <div class="demo-col">
    <WDatePicker
      v-model="limitedDate"
      label="限定范围（2026-12-01 ~ 2026-12-31）"
      min="2026-12-01"
      max="2026-12-31"
    />
    <WDatePicker model-value="2026-12-09" label="只读日期" readonly />
    <WDatePicker model-value="2026-12-09" label="禁用日期" disabled />
    <WDatePicker label="截止日期" invalid error-message="请选择有效的截止日期" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 360px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `string \| string[]` | `''` | 绑定值（单选为字符串，区间为 `[start, end]`） |
| type | `'date' \| 'datetime' \| 'daterange' \| 'datetimerange'` | `'date'` | 选择器模式 |
| range | `boolean` | `false` | 是否为区间选择模式 |
| show-time | `boolean` | `false` | 是否开启时间选择（`HH:mm`） |
| range-separator | `string` | `' 至 '` | 区间连接符 |
| start-placeholder | `string` | `'开始日期'` | 区间开始占位 |
| end-placeholder | `string` | `'结束日期'` | 区间结束占位 |
| label | `string` | `''` | 标签文本 |
| placeholder | `string` | `''` | 占位提示 |
| min | `string` | `''` | 最小可选日期 |
| max | `string` | `''` | 最大可选日期 |
| clearable | `boolean` | `true` | 是否可清空 |
| disabled | `boolean` | `false` | 是否禁用 |
| readonly | `boolean` | `false` | 是否只读 |
| invalid | `boolean` | `false` | 是否处于校验失败状态 |
| error-message | `string` | `''` | 错误提示文案 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 日期变化时触发 | `(value: string \| string[])` |
| change | 日期变化时触发 | `(value: string \| string[])` |
