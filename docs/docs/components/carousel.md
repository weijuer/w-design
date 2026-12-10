# Carousel 轮播图

旋转木马式的轮播容器，支持左右切换箭头、指示器圆点、自动轮播与自定义卡片模板。

## 基础用法与自动轮播

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WCarousel } from 'w-design-vue'

const active = ref(0)
const items = [
  { title: 'W.Design Vue 2.0', description: '统一设计令牌与暗黑模式自适应' },
  { title: '自定义交互组件', description: 'DatePicker、TimePicker、ColorPicker 全新自研' },
  { title: '高阶数据组件', description: 'Table、Tree、Cascader、Transfer 一站式覆盖' }
]
</script>

<template>
  <div class="demo-col">
    <WCarousel v-model="active" :items="items" autoplay :interval="4000" height="200px" />
    <div class="demo-info">当前幻灯片索引：{{ active + 1 }} / {{ items.length }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.demo-info {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `number` | `0` | 当前激活索引（支持 `v-model`） |
| items | `CarouselItem[]` | `[]` | 幻灯片数据数组 |
| autoplay | `boolean` | `false` | 是否自动切换 |
| interval | `number` | `3500` | 自动切换间隔（ms） |
| arrows | `boolean` | `true` | 是否显示左右箭头 |
| dots | `boolean` | `true` | 是否显示底部指示点 |
| height | `string \| number` | `'220px'` | 轮播容器高度 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 幻灯片切换时触发 | `(index: number)` |
| change | 幻灯片切换时触发 | `(index: number)` |

## Slots

| 名称 | 说明 |
|------|------|
| item | 自定义单张幻灯片内容（作用域参数 `{ item, index }`） |
