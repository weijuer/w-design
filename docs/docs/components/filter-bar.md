# FilterBar 多维筛选栏 (Pro)

面向后台列表、内容库与分析看板的多维标签筛选栏，支持分组多选、计数角标、已启用筛选统计、一键重置与 Liquid Glass 质感。

## 基础用法

```vue preview
<template>
  <w-filter-bar
    v-model="filters"
    glass
    :groups="groups"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { WFilterBar } from 'w-design-vue'

const filters = ref<Record<string, string[]>>({
  platform: ['xhs'],
  status: ['published']
})

const groups = [
  {
    key: 'platform',
    label: '渠道平台',
    options: [
      { label: '小红书', value: 'xhs', count: 42 },
      { label: '抖音', value: 'dy', count: 28 },
      { label: '公众号', value: 'mp', count: 16 }
    ]
  },
  {
    key: 'status',
    label: '发布状态',
    options: [
      { label: '已发布', value: 'published', count: 64 },
      { label: '审核中', value: 'review', count: 12 },
      { label: '草稿箱', value: 'draft', count: 10 }
    ]
  }
]
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| groups | 筛选分组配置 | `FilterGroup[]` | `[]` |
| modelValue | 当前选中值映射（支持 `v-model`） | `Record<string, string[]>` | `{}` |
| showReset | 有选中项时是否显示重置栏 | `boolean` | `true` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| update:modelValue | 筛选项变更时触发 | `(value: Record<string, string[]>)` |
| change | 筛选项变更时触发 | `(value: Record<string, string[]>)` |
| reset | 点击重置全部时触发 | `-` |
