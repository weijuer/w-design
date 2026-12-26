# Command 命令面板

参考 shadcn/ui 与 Raycast 的全局命令面板组件，支持实时检索、上下方向键导航、回车触发以及 `ESC` 关闭。

## 基础用法

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WMessage, WCommand } from 'w-design-vue'

const open = ref(false)
const items = [
  { id: 'dashboard', title: '数据总览', desc: '查看全网核心指标', tag: '总览', icon: 'bar-chart', shortcut: 'G D' },
  { id: 'hotspots', title: '实时热点雷达', desc: '全网热榜与飙升话题', tag: '热点', icon: 'fire', shortcut: 'G H' },
  { id: 'studio', title: 'AI 创作工作台', desc: '一稿多端智能改写', tag: '创作', icon: 'sparkles', shortcut: 'G S' }
]

const onSelect = (item: { title: string }) => {
  WMessage.success(`已选择：${item.title}`)
}
</script>

<template>
  <div>
    <w-button type="primary" @click="open = true">打开命令面板 (⌘K)</w-button>
    <w-command v-model="open" :items="items" @select="onSelect" />
  </div>
</template>
```

## 空结果与工作流操作

命令项可以通过 `tag` 标识类别、通过 `shortcut` 展示快捷键。选中后可在 `select` 回调中跳转页面或启动工作流。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WCommand } from 'w-design-vue'

const open = ref(false)
const actions = [
  { id: 'draft', title: '新建内容草稿', desc: '打开多平台创作编辑器', tag: '创作', shortcut: '⌘ N' },
  { id: 'report', title: '查看账号周报', desc: '进入数据分析工作台', tag: '分析', shortcut: 'G R' }
]
const selected = ref('尚未执行操作')
</script>

<template>
  <div class="command-demo">
    <WButton @click="open = true">查找工作台操作</WButton>
    <span>{{ selected }}</span>
    <WCommand v-model="open" :items="actions" placeholder="搜索创作或分析" empty-text="没有匹配的工作台操作" @select="selected = $event.title" />
  </div>
</template>

<style scoped>
.command-demo { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
</style>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| modelValue | 是否显示 | `boolean` | `false` |
| items | 命令项列表 | `CommandItem[]` | `[]` |
| placeholder | 搜索框占位文本 | `string` | `'输入命令、页面或关键词...'` |
| emptyText | 无匹配结果文本 | `string` | `'未找到匹配命令'` |
| width | 面板宽度 | `string \| number` | `'560px'` |

## Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| update:modelValue | 开关状态变化 | `(visible: boolean)` |
| select | 选中命令项 | `(item: CommandItem)` |
