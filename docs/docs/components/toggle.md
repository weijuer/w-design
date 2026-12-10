# Toggle 切换按钮

用于在两个互斥状态间切换，例如编辑工具栏中的加粗、收藏或静音操作。组件使用原生按钮语义，并通过 `aria-pressed` 暴露当前状态。

## 基础用法

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WToggle } from 'w-design-vue'

const bold = ref(false)
</script>

<template>
  <WToggle v-model="bold" aria-label="加粗">
    <strong>B</strong>
    {{ bold ? '已加粗' : '加粗' }}
  </WToggle>
</template>
```

## 外框与尺寸

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WToggle } from 'w-design-vue'

const compact = ref(true)
const spacious = ref(false)
</script>

<template>
  <div class="toggle-examples">
    <WToggle v-model="compact" size="small" variant="outline">紧凑布局</WToggle>
    <WToggle v-model="spacious" size="large" variant="outline">宽松布局</WToggle>
    <WToggle :model-value="false" disabled>不可用</WToggle>
  </div>
</template>

<style scoped>
.toggle-examples { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `boolean` | `false` | 当前按下状态，支持 `v-model` |
| disabled | `boolean` | `false` | 禁用交互 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 控件尺寸 |
| variant | `'default' \| 'outline'` | `'default'` | 视觉样式 |
| aria-label | `string` | — | 图标按钮的可访问名称 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 状态变化时触发 | `(pressed: boolean)` |
| change | 状态变化时触发 | `(pressed: boolean)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 按钮内容；纯图标按钮应提供 `aria-label` |
