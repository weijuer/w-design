# Snippet 代码片段

用于展示可一键复制的终端命令或短代码片段，支持主题色与多种风格变体。

## 基础用法与变体

```vue preview
<script setup lang="ts">
import { WSnippet, message } from 'w-design-vue'
</script>

<template>
  <div class="demo-col">
    <WSnippet code="pnpm add w-design-vue" @copy="(txt) => message.success(`已复制：${txt}`)" />
    <WSnippet type="primary" variant="flat" code="pnpm dev" />
    <WSnippet type="primary" variant="bordered" symbol=">" code="vite build" />
    <WSnippet type="primary" variant="solid" code="npx vitest run" />
    <WSnippet type="success" variant="flat" hide-symbol code="BUILD_STATUS=PASS" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| code | `string` | `''` | 待展示与复制的命令文本 |
| symbol | `string` | `'$'` | 前缀命令符号 |
| type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 主题语义色 |
| variant | `'flat' \| 'bordered' \| 'solid'` | `'flat'` | 风格变体 |
| hide-symbol | `boolean` | `false` | 是否隐藏前缀符号 |
| hide-copy-button | `boolean` | `false` | 是否隐藏复制按钮 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| copy | 点击复制按钮时触发 | `(code: string)` |
