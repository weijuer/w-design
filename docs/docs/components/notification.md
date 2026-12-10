# Notification 通知提醒

全局展示通知提醒信息，支持主题色、四角定位与函数式调用。

## 基础用法

```vue preview
<script setup lang="ts">
import { WButton, notification } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WButton type="primary" @click="notification.primary({ title: '主题通知', message: '已切换为品牌主题色通知样式' })">Primary</WButton>
    <WButton @click="notification.info({ title: '系统消息', message: '有一条新通知待查看' })">Info</WButton>
    <WButton type="success" @click="notification.success({ title: '发布成功', message: '版本已成功上线' })">Success</WButton>
    <WButton type="warning" @click="notification.warning({ title: '容量预警', message: '存储空间即将到达上限' })">Warning</WButton>
    <WButton type="danger" @click="notification.error({ title: '请求失败', message: '网络连接异常，请重试' })">Error</WButton>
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

## 四角弹出位置

```vue preview
<script setup lang="ts">
import { WButton, notification } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WButton @click="notification.primary({ title: '右上角', message: 'top-right 位置通知', position: 'top-right' })">右上角</WButton>
    <WButton @click="notification.info({ title: '左上角', message: 'top-left 位置通知', position: 'top-left' })">左上角</WButton>
    <WButton @click="notification.success({ title: '右下角', message: 'bottom-right 位置通知', position: 'bottom-right' })">右下角</WButton>
    <WButton @click="notification.warning({ title: '左下角', message: 'bottom-left 位置通知', position: 'bottom-left' })">左下角</WButton>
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

## 自定义时长与关闭

```vue preview
<script setup lang="ts">
import { WButton, notification } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WButton type="primary" @click="notification.primary({ title: '常驻通知', message: 'duration 设为 0 时不会自动关闭', duration: 0 })">不会自动关闭</WButton>
    <WButton @click="notification.closeAll()">关闭全部</WButton>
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
| title | `string` | `''` | 通知标题 |
| message | `string` | `''` | 通知正文 |
| type | `'primary' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'info'` | 通知类型 |
| position | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `'top-right'` | 弹出位置 |
| duration | `number` | `4500` | 自动关闭延时（ms），设为 `0` 不自动关闭 |
| closable | `boolean` | `true` | 是否显示关闭按钮 |
| offset | `number` | `16` | 距视口边缘偏移量 |
| onClose | `() => void` | `undefined` | 关闭回调 |

## 方法

| 方法 | 说明 |
|------|------|
| `notification.primary(options)` | 显示品牌色通知 |
| `notification.info(options)` | 显示信息通知 |
| `notification.success(options)` | 显示成功通知 |
| `notification.warning(options)` | 显示警告通知 |
| `notification.error(options)` | 显示错误通知 |
| `notification.closeAll()` | 关闭当前所有通知 |

通知由全局 API 创建，不提供组件插槽。重要状态应使用清晰标题和正文表达，不要只依靠颜色传达。
