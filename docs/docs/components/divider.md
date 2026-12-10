# Divider 分割线

区隔内容的分割线，支持水平、垂直、虚线与标题对齐。

## 基础用法

```vue preview
<script setup lang="ts">
import { WDivider } from 'w-design-vue'
</script>

<template>
  <div class="demo-block">
    <p>第一段内容</p>
    <WDivider />
    <p>第二段内容（虚线分割）</p>
    <WDivider dashed />
    <p>第三段内容</p>
  </div>
</template>

<style scoped>
.demo-block {
  font-size: 14px;
  color: var(--w-text-color, #374151);
}
.demo-block p {
  margin: 0;
}
</style>
```

## 带文字与对齐方式

```vue preview
<script setup lang="ts">
import { WDivider } from 'w-design-vue'
</script>

<template>
  <div class="demo-block">
    <WDivider orientation="left">左对齐标题</WDivider>
    <WDivider orientation="center">居中标题</WDivider>
    <WDivider orientation="right">右对齐标题</WDivider>
  </div>
</template>
```

## 垂直分割线

```vue preview
<script setup lang="ts">
import { WDivider } from 'w-design-vue'
</script>

<template>
  <div class="demo-inline">
    <span>首页</span>
    <WDivider vertical />
    <span>组件库</span>
    <WDivider vertical dashed />
    <span>文档</span>
  </div>
</template>

<style scoped>
.demo-inline {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: var(--w-text-color, #374151);
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| orientation | `'left' \| 'center' \| 'right'` | `'center'` | 分割线文字的位置 |
| dashed | `boolean` | `false` | 是否为虚线 |
| vertical | `boolean` | `false` | 是否为垂直分割线 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 分割线中的文案 |
