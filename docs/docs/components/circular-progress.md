# CircularProgress 环形进度条

基于 SVG 的环形进度指示器，支持确定进度、平滑过渡动画、多语义颜色、三档尺寸与无限加载（`indeterminate`）模式。

## 基础用法、语义色与加载态

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WCircularProgress, WSpace } from 'w-design-vue'

const value = ref(68)
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <WSpace :size="20">
      <WCircularProgress :value="value" color="primary" label="存储占用" />
      <WCircularProgress :value="85" color="success" label="已完成" />
      <WCircularProgress :value="45" color="warning" label="待优化" />
      <WCircularProgress :value="25" color="danger" label="高风险" />
      <WCircularProgress indeterminate label="同步中..." />
    </WSpace>
    <WSpace>
      <WButton size="small" @click="value = Math.max(0, value - 15)">-15%</WButton>
      <WButton type="primary" size="small" @click="value = Math.min(100, value + 15)">+15%</WButton>
    </WSpace>
  </div>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `value` | 当前进度值 | `number` | `0` |
| `maxValue` | 最大值 | `number` | `100` |
| `size` | 尺寸 | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `color` | 语义色 | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | `'primary'` |
| `strokeWidth` | 环线宽度 | `number` | `3.5` |
| `showValueLabel` | 是否显示中间百分比 | `boolean` | `true` |
| `label` | 底部说明文案 | `string` | `''` |
| `indeterminate` | 是否开启无限旋转加载态 | `boolean` | `false` |
