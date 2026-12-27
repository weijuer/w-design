# DataToolbar 数据工具栏 (Pro)

面向后台表格与列表页面的高级工具栏，集成搜索框、筛选插槽、批量选择提示、操作区与刷新按钮，支持 Liquid Glass 质感。

## 基础用法与批量操作

```vue preview
<template>
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <w-data-toolbar
      v-model:search="keyword"
      :selected-count="selected"
      search-placeholder="搜索订单号或客户..."
      @refresh="onRefresh"
      @clear-selection="selected = 0"
    >
      <template #filters>
        <w-button size="small" variant="outline" @click="selected = 3">模拟选中 3 项</w-button>
      </template>
      <template #batch-actions>
        <w-button size="small" variant="flat" color="danger">批量归档</w-button>
      </template>
      <template #actions>
        <w-button size="small" color="primary">新建任务</w-button>
      </template>
    </w-data-toolbar>

    <w-data-toolbar
      v-model:search="keyword"
      glass
      search-placeholder="Liquid Glass 工具栏..."
      :show-refresh="false"
    >
      <template #actions>
        <w-button size="small" variant="outline">导出 CSV</w-button>
      </template>
    </w-data-toolbar>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WDataToolbar } from 'w-design-vue'

const keyword = ref('')
const selected = ref(2)

const onRefresh = () => {
  console.info('刷新列表数据:', keyword.value)
}
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| search | 搜索关键词（支持 `v-model:search`） | `string` | `''` |
| searchPlaceholder | 搜索框占位文本 | `string` | `'搜索关键词...'` |
| selectedCount | 当前已选中条目数量，大于 0 时展示批量操作栏 | `number` | `0` |
| showRefresh | 是否显示右侧刷新按钮 | `boolean` | `true` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| update:search | 搜索框输入变化时触发 | `(value: string)` |
| search | 按下回车键时触发 | `(value: string)` |
| refresh | 点击刷新按钮时触发 | `-` |
| clearSelection | 点击清空选中按钮时触发 | `-` |

### Slots

| 插槽名 | 说明 |
|---|---|
| filters | 左侧筛选控件区域 |
| batch-actions | 选中项大于 0 时出现的批量操作按钮区 |
| actions | 右侧主操作按钮区 |
