# Modal 对话框

模态对话框，在保留当前页面状态的情况下告知用户并承载相关操作。

## 基础用法

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WModal, WButton } from 'w-design-vue'

const visible = ref(false)
</script>

<template>
  <WButton type="primary" @click="visible = true">打开对话框</WButton>
  <WModal v-model="visible" title="系统提示" @ok="visible = false" @cancel="visible = false">
    <p>这是对话框的正文内容，支持任意自定义组件与表单。</p>
  </WModal>
</template>
```

## 自定义头部与遮罩控制

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WModal, WButton } from 'w-design-vue'

const visible = ref(false)
</script>

<template>
  <WButton type="primary" @click="visible = true">禁用遮罩关闭</WButton>
  <WModal v-model="visible" :dismissable="false" @ok="visible = false" @cancel="visible = false">
    <template #header>
      <span style="color: var(--color-primary); font-weight: 600">自定义标题</span>
    </template>
    <p>点击遮罩层不会关闭此弹窗，请点击确定或取消按钮。</p>
  </WModal>
</template>
```

## 函数式调用（Imperative API）

```vue preview
<script setup lang="ts">
import { WButton, modal, message } from 'w-design-vue'

const openConfirm = async () => {
  const confirmed = await modal.confirm({
    title: '删除确认',
    content: '确认删除该配置项吗？此操作不可撤销。',
    okText: '确认删除',
    cancelText: '取消'
  })
  message.info(confirmed ? '用户点击了确认' : '用户取消了操作')
}

const openWarning = () => {
  modal.warning({
    title: '风险提示',
    content: '检测到未保存的变更，继续操作可能会丢失当前编辑内容。'
  })
}
</script>

<template>
  <div class="demo-row">
    <WButton type="primary" @click="openConfirm">Modal.confirm</WButton>
    <WButton type="warning" @click="openWarning">Modal.warning</WButton>
    <WButton type="danger" @click="modal.error({ title: '异常告警', content: '数据库连接超时，请稍后重试。' })">
      Modal.error
    </WButton>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `boolean` | `false` | 是否显示对话框（支持 `v-model`） |
| title | `string` | `''` | 标题 |
| size | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` | 对话框尺寸 |
| dismissable | `boolean` | `true` | 是否允许点击遮罩关闭 |
| backdrop | `'transparent' \| 'opaque' \| 'blur'` | `'opaque'` | 遮罩层风格 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 显隐变化时触发 | `(visible: boolean)` |
| ok | 点击确认按钮时触发 | 无 |
| cancel | 点击取消或关闭时触发 | 无 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 对话框内容 |
| header | 自定义头部内容 |
| footer | 自定义底部操作区 |
