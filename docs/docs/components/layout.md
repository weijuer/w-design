# Layout 布局

用于页面布局。

## 基础用法

```vue preview
<script setup lang="ts">
import { WLayout, WHeader, WMain, WFooter, WAside } from 'w-design-vue'

</script>

<template>
  <WLayout class="demo-layout">
    <WHeader>Header</WHeader>
    <WLayout>
      <WAside>Aside</WAside>
      <WMain>Main</WMain>
    </WLayout>
    <WFooter>Footer</WFooter>
  </WLayout>
</template>

<style scoped>
.demo-layout {
  width: 100%;
  min-height: 220px;
}

.w-header,
.w-footer {
  background: var(--color-primary, #4827ec);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.w-aside {
  background: var(--color-info, #1890ff);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
}

.w-main {
  background: var(--w-fill-light, #f5f5f5);
  color: var(--w-text-color, #1f2937);
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
}
</style>
```

## Props

### Layout

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| direction | `string` | `'horizontal'` | 布局方向：`horizontal`、`vertical` |

### Header / Footer / Aside / Main

无额外属性。

## Slots

| 名称 | 说明 |
|------|------|
| default | 内容 |