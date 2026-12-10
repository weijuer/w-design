# ScrollShadow 滚动阴影

当容器内容溢出可滚动时，自动在边缘渲染渐变阴影以提示用户可继续滚动。

## 基础用法

```vue preview
<script setup lang="ts">
import { WScrollShadow } from 'w-design-vue'
</script>

<template>
  <WScrollShadow :size="48" class="demo-scroll">
    <div v-for="i in 16" :key="i" class="demo-item">
      第 {{ i }} 行滚动列表内容 — 向下滚动查看渐变阴影指示
    </div>
  </WScrollShadow>
</template>

<style scoped>
.demo-scroll {
  height: 180px;
  border: 1px solid var(--w-border-color, #e5e7eb);
  border-radius: 8px;
  padding: 8px 12px;
}
.demo-item {
  padding: 8px 4px;
  font-size: 14px;
  border-bottom: 1px dashed var(--w-border-color, #e5e7eb);
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| size | `number` | `40` | 阴影渐变区域尺寸（px） |
| offset | `number` | `0` | 触发阴影的滚动偏移阈值 |
| orientation | `'vertical' \| 'horizontal'` | `'vertical'` | 滚动方向 |
| hide-scroll-bar | `boolean` | `false` | 是否隐藏原生滚动条 |
| disabled | `boolean` | `false` | 是否禁用阴影 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 可滚动内容区域 |
