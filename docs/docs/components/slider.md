# Slider 滑块

通过拖动滑块在一个固定区间内进行数值选择，支持步长控制、数值展示与禁用态。

## 基础用法与数值展示

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSlider } from 'w-design-vue'

const volume = ref(45)
</script>

<template>
  <div class="demo-col">
    <WSlider v-model="volume" show-value />
    <div class="demo-tip">当前音量：{{ volume }}%</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.demo-tip {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 步长限制与禁用状态

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSlider } from 'w-design-vue'

const stepValue = ref(40)
</script>

<template>
  <div class="demo-col">
    <WSlider v-model="stepValue" :min="0" :max="100" :step="20" show-value />
    <WSlider :model-value="65" disabled show-value />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `number` | `0` | 绑定值（支持 `v-model`） |
| min | `number` | `0` | 最小值 |
| max | `number` | `100` | 最大值 |
| step | `number` | `1` | 步长 |
| disabled | `boolean` | `false` | 是否禁用 |
| show-value | `boolean` | `false` | 是否显示当前数值 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 数值变化时触发 | `(value: number)` |
| change | 数值变化时触发 | `(value: number)` |
