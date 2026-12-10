# Tooltip 文字提示

简单的文字提示气泡框，支持方向定位、主题色、箭头指示与触发方式。

## 基础用法与方向

```vue preview
<script setup lang="ts">
import { WTooltip, WButton } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WTooltip content="上方提示文字" placement="top">
      <WButton>Top</WButton>
    </WTooltip>
    <WTooltip content="下方提示文字" placement="bottom">
      <WButton>Bottom</WButton>
    </WTooltip>
    <WTooltip content="左侧提示文字" placement="left">
      <WButton>Left</WButton>
    </WTooltip>
    <WTooltip content="右侧提示文字" placement="right">
      <WButton>Right</WButton>
    </WTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
```

## 主题色、箭头与点击触发

```vue preview
<script setup lang="ts">
import { WTooltip, WButton } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WTooltip type="primary" content="品牌主题色提示" arrowed>
      <WButton type="primary">Primary</WButton>
    </WTooltip>
    <WTooltip type="success" content="成功状态提示" arrowed>
      <WButton type="success">Success</WButton>
    </WTooltip>
    <WTooltip trigger="click" content="点击按钮切换显隐">
      <WButton>Click 触发</WButton>
    </WTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| content | `string \| object` | `undefined` | 提示文字内容 |
| type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | `undefined` | 主题色 |
| trigger | `'hover' \| 'click'` | `'hover'` | 触发方式 |
| placement | `string` | `'top'` | 弹出位置（`top`/`bottom`/`left`/`right` 及其 `-start`/`-end`） |
| arrowed | `boolean` | `false` | 是否显示箭头 |
| color | `string` | `undefined` | 自定义背景色 |
| open-delay | `number \| string` | `0` | 延迟显示时间（ms） |
| close-delay | `number \| string` | `200` | 延迟隐藏时间（ms） |
| model-value | `boolean` | `false` | 受控显隐（支持 `v-model`） |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 显隐变化时触发 | `(visible: boolean)` |
| change | 状态变化时触发 | `(visible: boolean)` |
| close | 关闭时触发 | 无 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 触发提示的元素 |
| content | 自定义提示内容 |
