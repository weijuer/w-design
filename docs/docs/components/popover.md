# Popover 气泡卡片

点击或悬停元素时弹出气泡式的卡片浮层。

## 基础用法与触发方式

```vue preview
<script setup lang="ts">
import { WPopover, WButton } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WPopover title="点击触发" content="点击外部区域或再次点击按钮关闭。" trigger="click">
      <WButton type="primary">Click 触发</WButton>
    </WPopover>
    <WPopover title="悬停触发" content="鼠标移入立即展示气泡卡片。" trigger="hover">
      <WButton>Hover 触发</WButton>
    </WPopover>
    <WPopover title="聚焦触发" content="获得焦点时显示。" trigger="focus">
      <WButton>Focus 触发</WButton>
    </WPopover>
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

## 弹出方向与自定义内容

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WPopover, WButton } from 'w-design-vue'

const visible = ref(false)
</script>

<template>
  <div class="demo-row">
    <WPopover placement="top" content="上方弹出气泡">
      <WButton>Top</WButton>
    </WPopover>
    <WPopover placement="bottom" content="下方弹出气泡">
      <WButton>Bottom</WButton>
    </WPopover>
    <WPopover placement="bottom-end" content="右边缘对齐，靠近视口边缘时会自动调整位置。">
      <WButton>Bottom end</WButton>
    </WPopover>
    <WPopover placement="left" content="左侧弹出气泡">
      <WButton>Left</WButton>
    </WPopover>
    <WPopover placement="right" content="右侧弹出气泡">
      <WButton>Right</WButton>
    </WPopover>
    <WPopover v-model="visible" title="受控模式" :width="240">
      <WButton type="primary">自定义内容</WButton>
      <template #content>
        <p style="margin: 0 0 8px">支持自定义插槽内容与受控显隐。</p>
        <WButton type="primary" size="small" @click="visible = false">知道了</WButton>
      </template>
    </WPopover>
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

## 语义色、圆角与背景遮罩

支持 `color`、`radius`、`shadow` 与 `backdrop`（`transparent` / `opaque` / `blur`）配置。

```vue preview
<script setup lang="ts">
import { WPopover, WButton } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WPopover color="primary" radius="lg" title="主题色气泡" content="使用 primary 语义强调色展示重点提示。">
      <WButton type="primary">Primary 气泡</WButton>
    </WPopover>
    <WPopover color="success" radius="full" content="配置已同步至云端节点">
      <WButton type="success">Success 胶囊</WButton>
    </WPopover>
    <WPopover backdrop="blur" shadow="lg" title="毛玻璃遮罩" content="打开时在背景叠加 blur 模糊遮罩，突出当前操作。">
      <WButton>Blur 背景遮罩</WButton>
    </WPopover>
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

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `boolean` | `undefined` | 受控显隐（支持 `v-model`） |
| title | `string` | `''` | 卡片标题 |
| content | `string` | `''` | 卡片正文 |
| trigger | `'click' \| 'hover' \| 'focus'` | `'click'` | 触发方式 |
| placement | `'top' \| 'bottom' \| 'left' \| 'right' \| 'top-start' \| 'top-end' \| 'bottom-start' \| 'bottom-end'` | `'top'` | 弹出方向；`start` / `end` 可对齐触发器边缘 |
| width | `string \| number` | `undefined` | 气泡宽度 |
| offset | `number` | `8` | 偏移距离（px） |
| color | `'default' \| 'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 气泡配色风格 |
| radius | `'none' \| 'sm' \| 'md' \| 'lg' \| 'full'` | `'lg'` | 气泡圆角 |
| shadow | `'none' \| 'sm' \| 'md' \| 'lg'` | `'lg'` | 阴影等级 |
| backdrop | `'transparent' \| 'opaque' \| 'blur'` | `'transparent'` | 背景遮罩模式 |
| disabled | `boolean` | `false` | 是否禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 显隐变化时触发 | `(visible: boolean)` |
| open | 打开时触发 | 无 |
| close | 关闭时触发 | 无 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 触发元素 |
| title | 自定义标题 |
| content | 自定义正文 |
