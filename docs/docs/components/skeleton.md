# Skeleton 骨架屏

在需要等待加载内容的位置提供一个占位图形组合。

## 基础用法与加载切换

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSkeleton, WSwitch } from 'w-design-vue'

const loading = ref(true)
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <span>加载中状态：</span>
      <WSwitch v-model="loading" />
    </div>
    <WSkeleton :loading="loading" avatar :rows="3" animated>
      <div class="loaded-card">
        <h4>数据加载完成</h4>
        <p>当 loading 为 false 时，自动展示真实业务内容。</p>
      </div>
    </WSkeleton>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.demo-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}
.loaded-card h4 {
  margin: 0 0 6px;
}
.loaded-card p {
  margin: 0;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 静态与无标题模式

```vue preview
<script setup lang="ts">
import { WSkeleton } from 'w-design-vue'
</script>

<template>
  <WSkeleton :animated="false" :title="false" :rows="4" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| loading | `boolean` | `true` | 是否显示骨架屏（`false` 时展示默认插槽） |
| animated | `boolean` | `true` | 是否开启动画闪烁 |
| rows | `number` | `3` | 段落占位行数 |
| avatar | `boolean` | `false` | 是否显示头像占位 |
| title | `boolean` | `true` | 是否显示标题占位 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 加载完成后展示的真实内容 |
| template | 自定义骨架屏占位结构 |
