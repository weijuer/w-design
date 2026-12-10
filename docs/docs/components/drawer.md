# Drawer 抽屉

从屏幕边缘滑出的浮层面板，支持四个方向、自定义尺寸与页脚操作栏。

## 四个方向

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WDrawer, WButton } from 'w-design-vue'

const visible = ref(false)
const placement = ref<'right' | 'left' | 'top' | 'bottom'>('right')

const openDrawer = (dir: 'right' | 'left' | 'top' | 'bottom') => {
  placement.value = dir
  visible.value = true
}
</script>

<template>
  <div class="demo-row">
    <WButton type="primary" @click="openDrawer('right')">右侧抽屉</WButton>
    <WButton @click="openDrawer('left')">左侧抽屉</WButton>
    <WButton @click="openDrawer('top')">顶部抽屉</WButton>
    <WButton @click="openDrawer('bottom')">底部抽屉</WButton>
  </div>
  <WDrawer
    v-model="visible"
    :placement="placement"
    title="抽屉面板"
    show-footer
    @ok="visible = false"
    @cancel="visible = false"
  >
    <p>当前弹出方向：{{ placement }}。支持通过 size 属性自定义宽高。</p>
  </WDrawer>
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
| model-value | `boolean` | `false` | 是否显示抽屉（支持 `v-model`） |
| title | `string` | `''` | 抽屉标题 |
| placement | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` | 弹出方向 |
| size | `string \| number` | `'380px'` | 抽屉尺寸（宽度或高度） |
| closable | `boolean` | `true` | 是否显示关闭按钮 |
| mask | `boolean` | `true` | 是否显示遮罩层 |
| mask-closable | `boolean` | `true` | 点击遮罩是否关闭 |
| close-on-esc | `boolean` | `true` | 按 Esc 是否关闭 |
| show-footer | `boolean` | `false` | 是否显示内置底部按钮栏 |
| ok-text | `string` | `'确定'` | 确认按钮文字 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 显隐变化时触发 | `(visible: boolean)` |
| ok | 点击确认按钮时触发 | 无 |
| cancel | 点击取消/关闭时触发 | 无 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 抽屉正文 |
| header | 自定义头部 |
| footer | 自定义底部 |
