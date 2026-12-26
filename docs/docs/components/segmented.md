# Segmented 分段控制器

分段式选项卡切换控件，内置 **滑动胶囊指示器（Sliding Thumb）** 过渡动效与 **Liquid Glass** 液态玻璃质感，常用于多个互斥视图或筛选条件的紧凑切换。

## 基础用法、尺寸与液态玻璃

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSegmented } from 'w-design-vue'

const period = ref('周')
const view = ref('grid')
const themeMode = ref('light')
const options = [
  { label: '列表视图', value: 'list' },
  { label: '卡片视图', value: 'grid' },
  { label: '看板（禁用）', value: 'board', disabled: true }
]
</script>

<template>
  <div class="demo-col">
    <WSegmented v-model="period" :options="['日', '周', '月', '年']" size="small" />
    <WSegmented v-model="period" :options="['日', '周', '月', '年']" />
    <WSegmented v-model="view" :options="options" size="large" block />
    <WSegmented
      v-model="themeMode"
      glass
      :options="[
        { label: '浅色模式', value: 'light' },
        { label: '暗黑模式', value: 'dark' },
        { label: '跟随系统', value: 'auto' }
      ]"
    />
    <div class="demo-info">当前周期：{{ period }} ｜ 当前视图：{{ view }} ｜ 模式：{{ themeMode }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: flex-start;
}
.demo-info {
  font-size: 13px;
  color: var(--w-text-secondary, #64748b);
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `string \| number` | `''` | 当前选中项的值（支持 `v-model`） |
| options | `Array<string \| number \| SegmentedOption>` | `[]` | 选项列表 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 控件尺寸 |
| block | `boolean` | `false` | 是否撑满父容器宽度 |
| disabled | `boolean` | `false` | 是否整组禁用 |
| glass | `boolean` | `false` | 是否开启 Liquid Glass 液态玻璃质感 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 选中项变化时触发 | `(value: string \| number)` |
| change | 选中项变化时触发 | `(value: string \| number)` |
