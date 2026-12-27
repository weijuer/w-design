# Drawer 抽屉

功能丰富的浮层抽屉面板，支持四个方向、尺寸预设（`xs`–`xl`/`full`）、悬浮边距模式（`detached`）、遮罩风格（`blur`/`opaque`/`transparent`）、副标题描述与 Liquid Glass 质感。

## 四个方向与悬浮模式（Detached）

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WDrawer } from 'w-design-vue'

const visible = ref(false)
const detachedVisible = ref(false)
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
    <WButton variant="outline" @click="detachedVisible = true">悬浮抽屉 (Detached)</WButton>
  </div>

  <WDrawer
    v-model="visible"
    :placement="placement"
    title="抽屉面板"
    description="支持 xs / sm / md / lg / xl / full 尺寸预设与毛玻璃遮罩"
    show-footer
    @ok="visible = false"
    @cancel="visible = false"
  >
    <p>当前弹出方向：{{ placement }}。支持通过 size 与 radius 属性自定义规格。</p>
  </WDrawer>

  <WDrawer
    v-model="detachedVisible"
    detached
    size="sm"
    radius="lg"
    backdrop="blur"
    title="悬浮抽屉面板"
    description="四周保留 12px 呼吸边距，呈现悬浮卡片质感"
    show-footer
    @ok="detachedVisible = false"
    @cancel="detachedVisible = false"
  >
    <p>Detached 模式适用于设置面板、详情预览与 AI 侧边助手。</p>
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
| description | `string` | `''` | 抽屉副标题描述 |
| placement | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` | 弹出方向 |
| size | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full' \| string \| number` | `'md'` | 抽屉尺寸预设或自定义宽高 |
| backdrop | `'opaque' \| 'blur' \| 'transparent'` | `'blur'` | 遮罩背景风格 |
| radius | `'none' \| 'sm' \| 'md' \| 'lg'` | `'lg'` | 面板圆角规格 |
| detached | `boolean` | `false` | 是否启用四周留白悬浮模式 |
| closable | `boolean` | `true` | 是否显示关闭按钮 |
| mask | `boolean` | `true` | 是否显示遮罩层 |
| mask-closable | `boolean` | `true` | 点击遮罩是否关闭 |
| close-on-esc | `boolean` | `true` | 按 Esc 是否关闭 |
| show-footer | `boolean` | `false` | 是否显示默认页脚操作栏 |
| glass | `boolean` | `true` | 是否启用 Liquid Glass 质感 |
