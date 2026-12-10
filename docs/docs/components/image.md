# Image 图片

增强型图片容器，支持圆角、悬浮缩放、模糊背景与加载失败回退。

## 基础用法与填充模式

```vue preview
<script setup lang="ts">
import { WImage } from 'w-design-vue'

const src = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400'
</script>

<template>
  <div class="demo-row">
    <WImage :src="src" width="140" height="100" object-fit="cover" radius="medium" />
    <WImage :src="src" width="100" height="100" object-fit="cover" rounded />
    <WImage :src="src" width="140" height="100" object-fit="cover" radius="medium" zoomed />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## 懒加载与失败回退

```vue preview
<script setup lang="ts">
import { WImage } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WImage
      src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400"
      width="160"
      height="110"
      loading="lazy"
      radius="small"
    />
    <WImage
      src="https://invalid.example.com/not-found.png"
      fallback-src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400"
      width="160"
      height="110"
      radius="small"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| src | `string` | `''` | 图片地址 |
| fallback-src | `string` | `''` | 加载失败时的回退图片地址 |
| alt | `string` | `''` | 原生 alt 描述 |
| width | `number \| string` | - | 图片宽度 |
| height | `number \| string` | - | 图片高度 |
| object-fit | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` | 填充模式 |
| radius | `'none' \| 'tiny' \| 'small' \| 'medium' \| 'large' \| 'full'` | `'none'` | 圆角尺寸 |
| rounded | `boolean` | `false` | 是否为圆形/全圆角 |
| zoomed | `boolean` | `false` | 悬浮放大效果 |
| blurred | `boolean` | `false` | 背景模糊光晕效果 |
| loading | `'lazy' \| 'eager'` | - | 原生加载策略 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| load | 图片加载完成时触发 | `(event: Event)` |
| error | 图片加载失败时触发 | `(event: Event)` |

## Slots

| 名称 | 说明 |
|------|------|
| placeholder | 加载中自定义占位 |
| error | 加载失败自定义展示 |
