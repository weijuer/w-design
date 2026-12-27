# ChecklistCard 任务清单卡 (Pro)

面向新手引导（Onboarding）、发布前检查（Launchpad）与项目里程碑的交互式进度清单卡片，内置完成率统计、进度条与双向勾选同步。

## 交互式发布清单

```vue preview
<template>
  <div style="max-width: 560px;">
    <w-checklist-card
      v-model:items="tasks"
      glass
      title="组件发布检查清单"
      description="完成以下步骤后即可发布新的组件库版本。"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { WChecklistCard } from 'w-design-vue'

const tasks = ref([
  {
    key: 'lint',
    title: '通过 ESLint 规范检查',
    description: '确保 0 errors 与 0 warnings',
    done: true
  },
  {
    key: 'test',
    title: '运行 Vitest 单元测试',
    description: '覆盖组件注册与 SSR 渲染断言',
    done: true
  },
  {
    key: 'docs',
    title: '同步文档预览资源',
    description: '构建 design-vue 并复制产物到 docs/.vitepress/public/lib',
    done: false
  }
])
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| title | 清单标题 | `string` | `'上线检查清单'` |
| description | 清单副标题或描述 | `string` | `''` |
| items | 任务列表（支持 `v-model:items`） | `ChecklistItem[]` | `[]` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### ChecklistItem

| 字段 | 说明 | 类型 |
|---|---|---|
| key | 唯一标识 | `string` |
| title | 任务标题 | `string` |
| description | 任务描述（可选） | `string` |
| done | 是否已完成 | `boolean` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| update:items | 任意条目切换完成状态时触发 | `(items: ChecklistItem[])` |
| toggle | 单个条目被点击切换时触发 | `(item: ChecklistItem)` |
