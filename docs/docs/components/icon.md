# Icon 图标

语义化的矢量图标组件，内置 50+ 个常用图标并支持自定义 SVG 插槽。

## 内置图标

```vue preview
<script setup lang="ts">
import { WIcon } from 'w-design-vue'

const icons = [
  'search',
  'plus',
  'minus',
  'check-outlined',
  'close-outlined',
  'info-outlined',
  'exclamation-outlined',
  'delete-outlined',
  'delete-filled',
  'trash',
  'loading',
  'upload',
  'download',
  'file',
  'image',
  'camera',
  'arrow-up',
  'arrow-down',
  'arrow-left',
  'arrow-right',
  'arrow-up-outlined',
  'arrow-down-outlined',
  'chevron-right',
  'chevron-up',
  'chevron-down',
  'home',
  'appstore',
  'heart',
  'heart-filled',
  'star-filled',
  'share',
  'copy',
  'lock',
  'unlock',
  'eye',
  'eye-off',
  'calendar',
  'location',
  'filter',
  'cart',
  'wallet',
  'scan',
  'phone',
  'mail',
  'shield-check',
  'tag',
  'link',
  'more',
  'play',
  'pause',
  'password-line',
  'password-on',
  'password-off',
  'sun',
  'moon',
  'github',
  'error'
]
</script>

<template>
  <div class="icon-grid">
    <div v-for="name in icons" :key="name" class="icon-item">
      <WIcon :name="name" size="large" />
      <span class="icon-name">{{ name }}</span>
    </div>
  </div>
</template>

<style scoped>
.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 12px;
}

.icon-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 8px;
  border: 1px solid var(--w-border-color, #e5e7eb);
  border-radius: 8px;
}

.icon-name {
  font-size: 12px;
  color: var(--w-text-secondary, #6b7280);
  text-align: center;
  word-break: break-all;
}
</style>
```

## 尺寸与颜色

```vue preview
<script setup lang="ts">
import { WIcon } from 'w-design-vue'
</script>

<template>
  <div class="demo-space">
    <WIcon name="search" size="small" />
    <WIcon name="search" size="medium" />
    <WIcon name="search" size="large" />
    <WIcon name="check-outlined" :size="28" color="var(--color-success, #52c41a)" />
    <WIcon name="exclamation-outlined" :size="28" color="var(--color-warning, #faad14)" />
    <WIcon>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="9" />
      </svg>
    </WIcon>
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  align-items: center;
  gap: 16px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| name | `string` | `''` | 内置图标名称 |
| size | `'small' \| 'medium' \| 'large' \| number \| string` | `'medium'` | 图标尺寸 |
| color | `string` | `''` | 图标颜色，默认继承父级文本颜色 |
| prefix | `string` | `'icon'` | 外部 SVG Symbol 前缀 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击图标时触发 | `(evt: MouseEvent)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 自定义 SVG 图标内容（未传 `name` 时生效） |
