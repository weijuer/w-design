# Toast 轻提示与通知卡片

全局通知与轻提示组件（融合原 Notification 通知能力），支持标题与正文（`description` / `message`）、语义状态色、四角/上下居中停靠（`placement` / `position`）、多条堆叠收纳（悬停自动展开）、操作按钮与函数式调用。

## 函数式调用、堆叠收纳与四角定位

```vue preview
<script setup lang="ts">
import { WButton, WSpace, WToast } from 'w-design-vue'

const showSuccess = () => {
  WToast.success({
    title: '保存成功',
    description: '工作区配置已同步至云端。',
    placement: 'bottom-right'
  })
}

const showAction = () => {
  WToast.primary({
    title: '发现新版本 v5.1',
    description: '包含全新 Drawer、Sheet 与融合通知能力的 Toast 组件。',
    actionText: '立即查看',
    onAction: () => {
      WToast.info('正在跳转更新日志...')
    }
  })
}

const showStacked = () => {
  WToast.info({ title: '任务 #1 已入队', message: '正在准备构建环境...', placement: 'bottom-right' })
  setTimeout(() => {
    WToast.primary({ title: '任务 #2 编译中', message: '正在生成 ES/CJS 产物...', placement: 'bottom-right' })
  }, 180)
  setTimeout(() => {
    WToast.success({ title: '任务 #3 已完成', message: '鼠标悬停可展开全部堆叠提示。', placement: 'bottom-right' })
  }, 360)
}

const showTopNotice = () => {
  WToast.error({
    title: '请求超时',
    message: '请检查网络连接后重试。',
    position: 'top-right'
  })
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <WSpace>
      <WButton type="success" @click="showSuccess">成功提示</WButton>
      <WButton type="primary" @click="showAction">带操作按钮</WButton>
      <WButton variant="outline" @click="showStacked">连续堆叠 3 条</WButton>
      <WButton type="danger" @click="showTopNotice">右上角通知</WButton>
      <WButton variant="flat" @click="WToast.closeAll()">关闭全部</WButton>
    </WSpace>

    <WToast
      color="primary"
      title="静态声明式 Toast 预览"
      description="支持直接作为组件渲染，也支持 WToast.show() 命令式调用。"
      action-text="撤销"
    />
  </div>
</template>
```

## API

### Props / Options

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `id` | 自定义唯一标识 | `string` | `''` |
| `modelValue` (`v-model`) | 是否显示 | `boolean` | `true` |
| `title` | 标题文案 | `string` | `''` |
| `description` / `message` | 描述正文文案 | `string` | `''` |
| `color` / `type` | 语义色彩 | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'error' \| 'info'` | `'default'` |
| `placement` / `position` | 停靠位置 | `'bottom-right' \| 'bottom-left' \| 'bottom-center' \| 'top-right' \| 'top-left' \| 'top-center'` | `'bottom-right'` |
| `duration` | 自动关闭延迟（ms，0 为不自动关闭） | `number` | `4000` |
| `offset` | 距视口边缘偏移量（px） | `number` | `-` |
| `closable` | 是否显示关闭按钮 | `boolean` | `true` |
| `actionText` | 操作按钮文案 | `string` | `''` |
| `glass` | 是否启用 Liquid Glass 质感 | `boolean` | `true` |
| `onClose` | 关闭回调（命令式） | `() => void` | `-` |

### 命令式方法

`WToast.show(options)`、`WToast.primary(options)`、`WToast.success(options)`、`WToast.warning(options)`、`WToast.danger(options)`、`WToast.error(options)`、`WToast.info(options)`、`WToast.closeAll()`
