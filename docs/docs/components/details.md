# Details 详情

用于展示可展开/收起的详情内容。

## 基础用法

```vue preview
<script setup lang="ts">
import { WDetails } from 'w-design-vue'
</script>

<template>
  <WDetails summary="点击展开查看详情">
    <p>这里是展开后的详细信息内容。</p>
    <p>支持任意自定义 HTML 或组件内容。</p>
  </WDetails>
</template>
```

## 默认展开

```vue preview
<script setup lang="ts">
import { WDetails } from 'w-design-vue'
</script>

<template>
  <WDetails summary="默认展开" open>
    <p>设置了 open 属性后，初始化时即处于展开状态。</p>
  </WDetails>
</template>
```

## 自定义摘要与状态监听

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WDetails, WChip } from 'w-design-vue'

const isOpen = ref(false)
</script>

<template>
  <div class="demo-col">
    <div class="demo-state">当前状态：{{ isOpen ? '已展开' : '已收起' }}</div>
    <WDetails @toggle="(val) => (isOpen = val)">
      <template #summary>
        <div class="custom-summary">
          <span>自定义摘要标题</span>
          <WChip type="primary" size="small">{{ isOpen ? '收起' : '展开' }}</WChip>
        </div>
      </template>
      <p>通过 #summary 插槽可以自定义标题布局与状态徽章。</p>
    </WDetails>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-state {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
.custom-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| summary | `string` | - | 摘要内容 |
| open | `boolean` | `false` | 是否默认展开 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| toggle | 切换时触发 | `(open: boolean)` |
| click | 点击摘要时触发 | `(event: MouseEvent)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 详情内容 |
| summary | 自定义摘要 |
