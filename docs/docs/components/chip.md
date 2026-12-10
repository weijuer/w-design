# Chip 标签

用于展示状态标记、分类标签或可移除项，支持主题色、多种变体与前后插槽。

## 基础用法与主题色

```vue preview
<script setup lang="ts">
import { WChip } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WChip>默认标签</WChip>
    <WChip type="primary">主题色</WChip>
    <WChip type="success">成功</WChip>
    <WChip type="warning">警告</WChip>
    <WChip type="danger">危险</WChip>
    <WChip type="info">信息</WChip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## 变体与尺寸

```vue preview
<script setup lang="ts">
import { WChip } from 'w-design-vue'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <WChip type="primary" outlined>Outlined</WChip>
      <WChip type="success" flat>Flat</WChip>
      <WChip type="warning" disabled>Disabled</WChip>
      <WChip color="#ec4899">自定义颜色</WChip>
    </div>
    <div class="demo-row">
      <WChip type="primary" size="tiny">Tiny</WChip>
      <WChip type="primary" size="small">Small</WChip>
      <WChip type="primary" size="default">Default</WChip>
      <WChip type="primary" size="large">Large</WChip>
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## 可关闭与图标插槽

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WChip, WIcon } from 'w-design-vue'

const tags = ref(['Vue 3', 'TypeScript', 'Design System'])
const removeTag = (idx: number) => {
  tags.value.splice(idx, 1)
}
</script>

<template>
  <div class="demo-row">
    <WChip
      v-for="(tag, idx) in tags"
      :key="tag"
      type="primary"
      flat
      closeable
      @close="removeTag(idx)"
    >
      <template #start>
        <WIcon name="check-outlined" />
      </template>
      {{ tag }}
    </WChip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | `'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | `''` | 标签语义类型 |
| size | `'tiny' \| 'small' \| 'default' \| 'medium' \| 'large'` | `'default'` | 标签尺寸 |
| color | `string` | `''` | 自定义背景/主题颜色 |
| outlined | `boolean` | `false` | 描边风格 |
| flat | `boolean` | `false` | 浅底柔和风格 |
| closeable | `boolean` | `false` | 是否可关闭 |
| disabled | `boolean` | `false` | 是否禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| close | 点击关闭按钮时触发 | `(event: MouseEvent)` |
| click | 点击标签时触发 | `(event: MouseEvent)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 标签文本内容 |
| start | 左侧前置图标/内容 |
| end | 右侧后置图标/内容 |
