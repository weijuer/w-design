# Badge 徽标

图标或元素右上角的数字或状态点标记，支持主题色、上限封顶与自定义位置。

## 基础用法与数字封顶

```vue preview
<script setup lang="ts">
import { WBadge, WButton } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WBadge :count="5" status="primary">
      <WButton>主题消息</WButton>
    </WBadge>
    <WBadge :count="12" status="danger">
      <WButton>未读告警</WButton>
    </WBadge>
    <WBadge :count="100" :max="99" status="primary">
      <WButton>封顶 99+</WButton>
    </WBadge>
    <WBadge :count="0" show-zero status="info">
      <WButton>显示零</WButton>
    </WBadge>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## 状态点与自定义颜色

```vue preview
<script setup lang="ts">
import { WBadge, WButton } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WBadge dot status="primary">
      <WButton>Primary</WButton>
    </WBadge>
    <WBadge dot status="success">
      <WButton>Success</WButton>
    </WBadge>
    <WBadge dot status="warning">
      <WButton>Warning</WButton>
    </WBadge>
    <WBadge dot status="danger">
      <WButton>Danger</WButton>
    </WBadge>
    <WBadge count="NEW" color="#7c3aed">
      <WButton>自定义文本</WButton>
    </WBadge>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| count | `number \| string` | `0` | 显示的数字或文本 |
| max | `number` | `99` | 封顶数值，超出显示 `{max}+` |
| dot | `boolean` | `false` | 是否展示为小红点 |
| show-zero | `boolean` | `false` | 当 count 为 0 时是否显示 |
| status | `'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | `''` | 徽标状态颜色 |
| color | `string` | `''` | 自定义徽标背景色 |
| position | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `'top-right'` | 徽标定位角落 |
| offset | `[number, number]` | - | 位置偏移量 `[x, y]` |
| show-outline | `boolean` | `true` | 是否显示白色描边 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 宿主元素 |
| content | 自定义徽标内容 |
