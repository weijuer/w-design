# FloatButton 悬浮按钮

固定于页面角落的快捷悬浮操作按钮，支持 **Liquid Glass** 液态玻璃质感、圆形/方形切换、文字描述与一键返回顶部（`backTop`）。

## 基础用法

```vue preview
<script setup lang="ts">
import { WFloatButton, WMessage, WSpace } from 'w-design-vue'
</script>

<template>
  <WSpace :size="16">
    <WFloatButton
      style="position: static;"
      tooltip="新建文档"
      @click="WMessage.info('点击悬浮按钮')"
    />
    <WFloatButton
      type="primary"
      shape="square"
      icon="message"
      description="客服"
      style="position: static;"
      @click="WMessage.success('连接在线客服')"
    />
  </WSpace>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `type` | 按钮类型 | `'default' \| 'primary'` | `'default'` |
| `shape` | 按钮形状 | `'circle' \| 'square'` | `'circle'` |
| `icon` | 图标名称 | `string` | `'plus'` |
| `description` | 文字描述 | `string` | `''` |
| `tooltip` | 原生提示文案 | `string` | `''` |
| `glass` | 是否启用 Liquid Glass 质感 | `boolean` | `true` |
| `backTop` | 是否启用返回顶部模式 | `boolean` | `false` |
| `visibilityHeight` | `backTop` 模式下滚动显示阈值 | `number` | `200` |
