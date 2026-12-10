# Preview 代码预览框

用于包裹组件演示与源码展示的预览容器。

## 基础用法

```vue preview
<script setup lang="ts">
import { WPreview, WButton } from 'w-design-vue'
</script>

<template>
  <WPreview title="按钮示例" desc="点击下方按钮触发交互">
    <WButton type="primary">示例按钮</WButton>
    <template #code>
      <pre style="margin: 0; font-size: 12px">&lt;WButton type="primary"&gt;示例按钮&lt;/WButton&gt;</pre>
    </template>
  </WPreview>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | `string` | `undefined` | 预览标题 |
| desc | `string \| Slot` | `undefined` | 描述说明 |
| size | `number \| 'default' \| 'small' \| 'medium' \| 'large'` | `''` | 容器尺寸 |
| status | `boolean` | `false` | 是否默认展开代码 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击预览容器时触发 | `(event: MouseEvent)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 预览区域内容 |
| desc | 自定义描述区域 |
| code | 自定义代码展示区域 |
