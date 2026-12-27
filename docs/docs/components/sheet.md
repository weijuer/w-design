# Sheet 底部/侧边面板

面向桌面端与移动端交互规范设计的轻量弹出面板组件，默认从底部滑出并配备顶部抓手条，同时支持四向滑出、毛玻璃质感、遮罩与 `Esc` 关闭。

## 基础用法与多方向滑出

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WSheet, WSpace } from 'w-design-vue'

const openBottom = ref(false)
const openRight = ref(false)
</script>

<template>
  <WSpace>
    <WButton type="primary" @click="openBottom = true">底部 Sheet</WButton>
    <WButton variant="outline" @click="openRight = true">右侧 Sheet</WButton>
  </WSpace>

  <WSheet
    v-model="openBottom"
    title="快捷操作面板"
    description="支持底部滑出、顶部抓手指示与自定义页脚按钮"
    show-footer
    @ok="openBottom = false"
  >
    <p style="margin: 0; line-height: 1.7;">
      适合移动端筛选器、快捷分享面板、参数配置等高频轻量交互场景。
    </p>
  </WSheet>

  <WSheet
    v-model="openRight"
    side="right"
    size="sm"
    title="右侧详情面板"
    description="右侧滑出不展示顶部抓手条"
  >
    <p style="margin: 0; line-height: 1.7;">右侧面板内容区域。</p>
  </WSheet>
</template>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `modelValue` (`v-model`) | 是否显示面板 | `boolean` | `false` |
| `title` | 标题文案 | `string` | `''` |
| `description` | 副标题/描述文案 | `string` | `''` |
| `side` | 滑出方向 | `'bottom' \| 'right' \| 'left' \| 'top'` | `'bottom'` |
| `size` | 面板尺寸预设或具体像素/百分比 | `'sm' \| 'md' \| 'lg' \| 'auto' \| string \| number` | `'md'` |
| `showHandle` | 上下方向时是否显示抓手条 | `boolean` | `true` |
| `closable` | 是否显示右上角关闭按钮 | `boolean` | `true` |
| `mask` | 是否显示遮罩层 | `boolean` | `true` |
| `maskClosable` | 点击遮罩是否关闭 | `boolean` | `true` |
| `closeOnEsc` | 按 `Escape` 是否关闭 | `boolean` | `true` |
| `showFooter` | 是否显示默认底部按钮栏 | `boolean` | `false` |
| `glass` | 是否启用 Liquid Glass 液态玻璃质感 | `boolean` | `true` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| `update:modelValue` | 显隐变化时触发 | `(value: boolean)` |
| `open` | 打开时触发 | `-` |
| `close` | 关闭时触发 | `-` |
| `ok` | 点击确认按钮时触发 | `-` |
| `cancel` | 点击取消按钮时触发 | `-` |
