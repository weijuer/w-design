# Breadcrumb 面包屑

显示当前页面的路径，快速返回之前的任意页面。

## 基础用法

```vue preview
<script setup lang="ts">
import { WBreadcrumb, WBreadcrumbItem } from 'w-design-vue'
</script>

<template>
  <WBreadcrumb>
    <WBreadcrumbItem><a href="#/">首页</a></WBreadcrumbItem>
    <WBreadcrumbItem><a href="#/components">组件库</a></WBreadcrumbItem>
    <WBreadcrumbItem>Breadcrumb 面包屑</WBreadcrumbItem>
  </WBreadcrumb>
</template>
```

## 自定义分隔符

```vue preview
<script setup lang="ts">
import { WBreadcrumb, WBreadcrumbItem } from 'w-design-vue'
</script>

<template>
  <div class="demo-col">
    <WBreadcrumb separator="/">
      <WBreadcrumbItem><a href="#/">首页</a></WBreadcrumbItem>
      <WBreadcrumbItem><a href="#/guide">开发指南</a></WBreadcrumbItem>
      <WBreadcrumbItem>主题定制</WBreadcrumbItem>
    </WBreadcrumb>
    <WBreadcrumb separator="›">
      <WBreadcrumbItem><a href="#/">控制台</a></WBreadcrumbItem>
      <WBreadcrumbItem><a href="#/users">用户管理</a></WBreadcrumbItem>
      <WBreadcrumbItem>权限详情</WBreadcrumbItem>
    </WBreadcrumb>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
```

## Props

### WBreadcrumb Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| separator | `string` | `'•'` | 分隔符字符 |

## Slots

| 名称 | 说明 |
|------|------|
| default | `WBreadcrumbItem` 子项 |
