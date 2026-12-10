# Space 间距

设置组件之间的间距，避免组件紧贴在一起，支持水平/垂直排列、自动换行与填充对齐。

## 基础用法与垂直间距

```vue preview
<script setup lang="ts">
import { WSpace, WButton } from 'w-design-vue'
</script>

<template>
  <div class="demo-col">
    <WSpace :size="12">
      <WButton type="primary">主按钮</WButton>
      <WButton>次按钮</WButton>
      <WButton type="success">成功</WButton>
    </WSpace>
    <WSpace orientation="vertical" :size="10">
      <WButton type="primary">第一行</WButton>
      <WButton>第二行</WButton>
    </WSpace>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

## 自动换行与对齐

```vue preview
<script setup lang="ts">
import { WSpace, WChip } from 'w-design-vue'
</script>

<template>
  <WSpace wrap :size="[8, 12]" align="center">
    <WChip v-for="n in 10" :key="n" type="primary" flat>标签 {{ n }}</WChip>
  </WSpace>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| orientation | `'horizontal' \| 'vertical'` | `'horizontal'` | 排列方向 |
| size | `number \| string \| Array<number \| string>` | `undefined` | 间距大小（支持 `[水平, 垂直]` 数组） |
| align | `'start' \| 'end' \| 'center' \| 'baseline'` | `undefined` | 交叉轴对齐方式 |
| justify | `'start' \| 'end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'` | `undefined` | 主轴对齐方式 |
| wrap | `boolean` | `false` | 是否自动换行 |
| fill | `boolean` | `false` | 子元素是否填充整行 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 需要控制间距的子元素 |
