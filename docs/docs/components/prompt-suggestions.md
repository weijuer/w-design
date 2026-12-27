# PromptSuggestions 提示词推荐卡片 (Pro)

面向 AI 对话空状态与工作台首页的提示词引导卡片网格，点击卡片即可自动填充或发送预设提示词，支持搭配 `WPromptInput` 使用。

## 搭配 PromptInput 联动

```vue preview
<template>
  <div style="display: flex; flex-direction: column; gap: 16px; max-width: 720px;">
    <w-prompt-suggestions
      glass
      :items="items"
      @select="onSelect"
    />
    <w-prompt-input
      v-model="prompt"
      placeholder="点击上方卡片自动填充，或直接输入问题..."
      @submit="onSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { WMessage, WPromptInput, WPromptSuggestions } from 'w-design-vue'

const prompt = ref('')

const items = [
  {
    key: 'weekly',
    title: '生成运营周报',
    tag: '效率',
    description: '汇总各渠道曝光、转化与 ROI 核心变化，输出管理层摘要。',
    prompt: '请根据本周数据生成一份包含核心指标与下周行动项的运营周报。'
  },
  {
    key: 'sql',
    title: '编写 SQL 查询',
    tag: '研发',
    description: '将自然语言需求转换为可执行的 PostgreSQL 聚合查询语句。',
    prompt: '帮我写一条统计近 30 天每日新增付费用户的 PostgreSQL 查询。'
  },
  {
    key: 'copy',
    title: '撰写产品发布文案',
    tag: '营销',
    description: '为新版本功能生成适合公众号与小红书的多风格推文。',
    prompt: '请为 W Design v5.0 Liquid Glass 特性撰写一段简洁有感染力的发布文案。'
  },
  {
    key: 'review',
    title: '代码性能巡检',
    tag: '质量',
    description: '排查大数据量列表渲染瓶颈并给出虚拟滚动优化方案。',
    prompt: '请帮我分析 Vue 3 大数据表格卡顿原因并提供虚拟滚动改造方案。'
  }
]

const onSelect = (item: { prompt: string }) => {
  prompt.value = item.prompt
}

const onSubmit = (text: string) => {
  WMessage.success(`已提交指令：${text}`)
}
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| title | 引导区块标题 | `string` | `'你可以这样向我提问'` |
| items | 推荐提示词列表 | `PromptSuggestionItem[]` | `[]` |
| columns | 网格列数 | `number` | `2` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| select | 点击任意推荐卡片时触发 | `(item: PromptSuggestionItem)` |
