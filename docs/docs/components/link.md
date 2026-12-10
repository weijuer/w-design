# Link 链接

文字超链接组件，支持主题语义色、多种下划线交互、外链图标与禁用态。

## 基础用法与外链

```vue preview
<script setup lang="ts">
import { WLink, WSpace } from 'w-design-vue'
</script>

<template>
  <div class="demo-col">
    <WSpace :size="16" wrap>
      <WLink href="#link">默认主题链接</WLink>
      <WLink type="default" href="#link">中性色链接</WLink>
      <WLink type="success" href="#link">成功状态</WLink>
      <WLink type="warning" href="#link">警告状态</WLink>
      <WLink type="danger" href="#link">危险操作</WLink>
      <WLink type="info" href="#link">信息提示</WLink>
    </WSpace>
    <WSpace :size="16" wrap>
      <WLink underline="none" href="#link">无下划线</WLink>
      <WLink underline="always" href="#link">始终下划线</WLink>
      <WLink external href="https://vuejs.org">外部链接</WLink>
      <WLink disabled href="#link">禁用链接</WLink>
    </WSpace>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| href | `string` | `undefined` | 跳转地址 |
| type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'primary'` | 链接颜色类型 |
| underline | `'none' \| 'hover' \| 'always' \| 'active'` | `'hover'` | 下划线显示策略 |
| external | `boolean` | `false` | 是否为外部链接（自动添加 `target="_blank"` 与外链图标） |
| show-anchor-icon | `boolean` | `false` | 是否显示外链箭头图标 |
| disabled | `boolean` | `false` | 是否禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击链接时触发 | `(event: MouseEvent)` |
