# BackTop 回到顶部

当页面内容较长需要快速返回顶部时使用，支持滚动阈值、视口定位与自定义容器。

## 基础用法

向下滚动当前文档页面，右下角将出现回到顶部按钮；也可自定义触发高度与按钮样式：

```vue preview
<script setup lang="ts">
import { WBackTop, WButton } from 'w-design-vue'
</script>

<template>
  <div class="demo-tip">
    <p>向下滚动页面超过 120px 后，右下角会出现自定义「返回顶部」按钮。</p>
    <WBackTop :visibility-height="120" :right="32" :bottom="32">
      <WButton type="primary" round>UP</WButton>
    </WBackTop>
  </div>
</template>

<style scoped>
.demo-tip {
  font-size: 14px;
  color: var(--w-text-secondary, #6b7280);
}
.demo-tip p {
  margin: 0;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| visibility-height | `number` | `200` | 滚动高度达到此值时显示按钮（px） |
| right | `number` | `40` | 距离视口右侧距离（px） |
| bottom | `number` | `40` | 距离视口底部距离（px） |
| target | `string` | `''` | 指定监听滚动的目标容器选择器 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击按钮时触发 | `(event: MouseEvent)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 自定义回到顶部按钮内容 |
