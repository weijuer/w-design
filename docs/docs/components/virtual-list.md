# VirtualList 虚拟列表

面向万级以上长列表的高性能虚拟滚动组件，仅渲染可视区域及缓冲区 DOM 节点，保证首屏秒开与 60fps 流畅滚动。

## 万级数据虚拟滚动

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WSpace, WVirtualList } from 'w-design-vue'

const listRef = ref<InstanceType<typeof WVirtualList> | null>(null)
const items = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  title: `日志记录 #${String(i + 1).padStart(5, '0')}`,
  status: i % 3 === 0 ? '正常' : '已归档'
}))
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <WSpace>
      <WButton size="small" @click="listRef?.scrollToIndex(0)">回到顶部</WButton>
      <WButton type="primary" size="small" @click="listRef?.scrollToIndex(5000)">跳转到第 5000 条</WButton>
    </WSpace>
    <WVirtualList ref="listRef" :items="items" :height="280" :item-height="42" item-key="id">
      <template #default="{ item, index }">
        <div style="display: flex; justify-content: space-between; width: 100%;">
          <span>{{ item.title }}</span>
          <span style="opacity: 0.65; font-size: 12px;">索引 {{ index }} · {{ item.status }}</span>
        </div>
      </template>
    </WVirtualList>
  </div>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `items` | 列表数据源 | `any[]` | `[]` |
| `height` | 容器高度 | `number \| string` | `360` |
| `itemHeight` | 单行固定高度（px） | `number` | `44` |
| `overscan` | 上下缓冲区条数 | `number` | `6` |
| `itemKey` | 唯一标识字段名 | `string` | `'id'` |

## Expose Methods

| 方法名 | 说明 | 参数 |
|---|---|---|
| `scrollToIndex` | 滚动到指定索引位置 | `(index: number) => void` |
