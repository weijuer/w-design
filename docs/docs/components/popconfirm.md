# Popconfirm 气泡确认框

点击元素弹出轻量级确认气泡，常用于二次确认操作。

## 基础用法

```vue preview
<script setup lang="ts">
import { WPopconfirm, WButton, message } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WPopconfirm
      title="确认删除该条记录吗？"
      description="删除后数据将无法恢复，请谨慎操作。"
      confirm-type="danger"
      @confirm="message.success('已确认删除')"
      @cancel="message.info('已取消操作')"
    >
      <WButton type="danger">删除记录</WButton>
    </WPopconfirm>
    <WPopconfirm
      title="确认发布到生产环境？"
      confirm-text="立即发布"
      cancel-text="再想想"
      placement="bottom"
      @confirm="message.primary('已触发发布流程')"
    >
      <WButton type="primary">发布上线</WButton>
    </WPopconfirm>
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

## 禁用状态

```vue preview
<script setup lang="ts">
import { WPopconfirm, WButton } from 'w-design-vue'
</script>

<template>
  <WPopconfirm title="此提示不会弹出" disabled>
    <WButton disabled>已禁用确认</WButton>
  </WPopconfirm>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | `string` | 必填 | 确认标题 |
| description | `string` | `''` | 补充描述 |
| confirm-text | `string` | `'确定'` | 确认按钮文字 |
| cancel-text | `string` | `'取消'` | 取消按钮文字 |
| confirm-type | `'primary' \| 'danger' \| 'warning' \| 'success'` | `'primary'` | 确认按钮主题色 |
| icon | `string` | `'exclamation-outlined'` | 图标名称 |
| placement | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | 弹出位置 |
| disabled | `boolean` | `false` | 是否禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| confirm | 点击确认时触发 | 无 |
| cancel | 点击取消时触发 | 无 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 触发元素 |
| icon | 自定义图标 |
