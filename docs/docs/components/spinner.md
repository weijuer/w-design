# Spinner 加载中

用于页面和区块的加载中状态，支持主题色、多种语义色与尺寸。

## 基础用法与主题色

```vue preview
<script setup lang="ts">
import { WSpinner } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WSpinner type="primary" label="加载中..." />
    <WSpinner type="success" />
    <WSpinner type="warning" />
    <WSpinner type="danger" />
    <WSpinner type="info" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## 不同尺寸与自定义颜色

```vue preview
<script setup lang="ts">
import { WSpinner } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WSpinner type="primary" size="small" />
    <WSpinner type="primary" size="medium" />
    <WSpinner type="primary" size="large" />
    <WSpinner color="#8b5cf6" label="自定义颜色" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | `undefined` | 主题语义色 |
| size | `'small' \| 'medium' \| 'large'` | `undefined` | 图标尺寸 |
| label | `string \| object` | `undefined` | 加载提示文字 |
| color | `string` | `undefined` | 自定义颜色 |
| class-name | `string` | `undefined` | 自定义类名 |
