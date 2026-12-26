# PageHeader 页头

标准化的页面顶部标题栏组件，内置语义化 `<header>` 与 `<h1>`，支持副标题、标签区、操作区与可选返回按钮。

## 基础用法

```vue preview
<script setup lang="ts">
import { WChip, WButton, WPageHeader } from 'w-design-vue'
</script>

<template>
  <w-page-header
    title="实时热点雷达"
    subtitle="聚合国内外 7 大平台飙升话题，支持一键收入灵感库与借势拆解。"
    show-back
  >
    <template #tags>
      <w-chip type="danger" size="small" flat>每 5 分钟自动更新</w-chip>
    </template>
    <template #extra>
      <w-button size="small">导出榜单</w-button>
      <w-button size="small" type="primary">+ 新建选题</w-button>
    </template>
  </w-page-header>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| title | 主标题 | `string` | — |
| subtitle | 副标题说明 | `string` | — |
| showBack | 是否显示返回按钮 | `boolean` | `false` |
| backAriaLabel | 返回按钮无障碍标签 | `string` | `'返回上一页'` |

## Slots

| 插槽名 | 说明 |
|---|---|
| tags | 标题右侧状态标签区 |
| subtitle | 自定义副标题内容 |
| extra | 右侧操作按钮区 |
