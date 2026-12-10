# Pagination 分页

当数据量过多时，使用分页器分解数据，支持主题色、控制按钮、简洁模式与多种变体。

## 基础用法与主题色

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WPagination } from 'w-design-vue'

const current = ref(2)
</script>

<template>
  <div class="demo-col">
    <WPagination v-model:current="current" :total="100" type="primary" show-controls />
    <div class="demo-info">当前页码：{{ current }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.demo-info {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 变体与简洁模式

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WPagination } from 'w-design-vue'

const pageA = ref(3)
const pageB = ref(4)
const pageC = ref(1)
</script>

<template>
  <div class="demo-col">
    <WPagination v-model:current="pageA" :total="80" variant="bordered" type="primary" show-controls />
    <WPagination v-model:current="pageB" :total="80" variant="light" type="success" compact show-controls />
    <WPagination v-model:current="pageC" :total="50" simple show-controls />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| current | `number` | - | 当前页码（支持 `v-model:current`） |
| default-current | `number` | `1` | 默认初始页码 |
| default-page-size | `number` | `10` | 默认每页条数 |
| total | `number` | `0` | 总条目数 |
| page-count | `number` | `0` | 总页数（优先于 `total`） |
| type | `'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | - | 激活项主题色 |
| variant | `'flat' \| 'bordered' \| 'light' \| 'faded'` | `'flat'` | 视觉变体 |
| size | `'tiny' \| 'small' \| 'default' \| 'medium' \| 'large'` | `'default'` | 尺寸 |
| show-controls | `boolean` | `false` | 是否显示上一页/下一页控制按钮 |
| simple | `boolean` | `false` | 是否为简洁模式 |
| compact | `boolean` | `false` | 是否为紧凑模式 |
| siblings | `number` | `1` | 当前页两侧显示的页码数量 |
| boundaries | `number` | `1` | 首尾边界显示的页码数量 |
| disabled | `boolean` | `false` | 是否禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:current | 页码改变时触发 | `(page: number)` |
| change | 页码改变时触发 | `(page: number)` |
