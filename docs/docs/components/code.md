# Code 行内代码

语义化行内代码胶囊标签，支持多种语义色、尺寸与圆角形态。

## 基础用法

```vue preview
<script setup lang="ts">
import { WCode, WSpace } from 'w-design-vue'
</script>

<template>
  <WSpace wrap>
    <WCode>npm install w-design-vue</WCode>
    <WCode color="primary">pnpm add w-design-vue</WCode>
    <WCode color="success" size="md">SSR Ready</WCode>
    <WCode color="warning" radius="full">v5.0.0</WCode>
    <WCode color="danger" size="lg">Breaking Change</WCode>
  </WSpace>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `color` | 语义颜色 | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `size` | 尺寸 | `'sm' \| 'md' \| 'lg'` | `'sm'` |
| `radius` | 圆角大小 | `'sm' \| 'md' \| 'full'` | `'sm'` |
