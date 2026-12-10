# Progress 进度条

用于展示操作进度或数据指标，支持线性、环形与仪表盘模式。

## 基础用法与语义色

```vue preview
<script setup lang="ts">
import { WProgress } from 'w-design-vue'
</script>

<template>
  <div class="demo-space">
    <WProgress :percent="50" />
    <WProgress :percent="80" type="success" />
    <WProgress :percent="30" type="warning" />
    <WProgress :percent="15" type="error" />
    <WProgress :percent="65" type="info" />
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
```

## 动态交互与尺寸

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WProgress, WButton } from 'w-design-vue'

const percent = ref(40)
const decrease = () => {
  percent.value = Math.max(0, percent.value - 10)
}
const increase = () => {
  percent.value = Math.min(100, percent.value + 10)
}
</script>

<template>
  <div class="demo-space">
    <WProgress :percent="percent" size="small" />
    <WProgress :percent="percent" size="default" />
    <WProgress :percent="percent" size="large" />
    <WProgress :percent="percent" :show-text="false" />
    <div class="demo-actions">
      <WButton size="small" @click="decrease">-10%</WButton>
      <WButton type="primary" size="small" @click="increase">+10%</WButton>
    </div>
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.demo-actions {
  display: flex;
  gap: 8px;
}
</style>
```

## 环形与仪表盘

```vue preview
<script setup lang="ts">
import { WProgress } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WProgress :percent="75" type="circle" />
    <WProgress :percent="60" type="circle" color="#52c41a" />
    <WProgress :percent="82" type="dashboard" />
    <WProgress :percent="90" type="circle">
      <template #default="{ percent }">已完成 {{ percent }}%</template>
    </WProgress>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| percent | `number \| string` | `0` | 进度百分比（0-100） |
| type | `'bar' \| 'line' \| 'circle' \| 'dashboard' \| 'success' \| 'warning' \| 'error' \| 'danger' \| 'info'` | `'bar'` | 进度条类型或语义色（默认使用主题色） |
| size | `number \| 'default' \| 'small' \| 'medium' \| 'large'` | `'default'` | 进度条尺寸 |
| color | `string` | `''` | 自定义进度条颜色 |
| show-text | `boolean` | `true` | 是否显示进度文字 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击时触发 | `(event: MouseEvent)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 自定义文字内容（作用域参数 `{ percent }`） |
