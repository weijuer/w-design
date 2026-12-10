# Message 全局提示

轻量级的全局反馈提示，支持主题色与函数式调用。

## 基础用法

```vue preview
<script setup lang="ts">
import { WButton, message } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WButton type="primary" @click="message.primary('这是一条主题色提示')">Primary</WButton>
    <WButton @click="message.info('这是一条普通提示')">Info</WButton>
    <WButton type="success" @click="message.success('操作成功')">Success</WButton>
    <WButton type="warning" @click="message.warning('请注意检查输入')">Warning</WButton>
    <WButton type="danger" @click="message.error('操作失败')">Error</WButton>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
```

## 可关闭与自定义时长

```vue preview
<script setup lang="ts">
import { WButton, message } from 'w-design-vue'

const showClosable = () => {
  message.primary({
    message: '可手动关闭的提示（5 秒后自动消失）',
    closable: true,
    duration: 5000
  })
}

const showPersistent = () => {
  message.warning({
    message: '不会自动关闭的提示，请点击右侧关闭',
    closable: true,
    duration: 0
  })
}
</script>

<template>
  <div class="demo-row">
    <WButton type="primary" @click="showClosable">可关闭提示</WButton>
    <WButton type="warning" @click="showPersistent">常驻提示</WButton>
    <WButton @click="message.closeAll()">关闭全部</WButton>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
```

## Options / Props

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| message | `string` | `''` | 提示文案 |
| type | `'primary' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'info'` | 提示类型 |
| duration | `number` | `3000` | 自动关闭延时（ms），设为 `0` 不自动关闭 |
| closable | `boolean` | `false` | 是否显示关闭按钮 |
| offset | `number` | `20` | 距视口顶部偏移量 |
| onClose | `() => void` | `undefined` | 关闭回调 |
