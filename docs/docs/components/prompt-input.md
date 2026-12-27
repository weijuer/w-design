# PromptInput AI 提示词输入框 (Pro)

企业级 AI 智能对话输入器，内置附件预览与拖拽/粘贴上传、模型选择器、联网搜索与深度思考模式切换、快捷提示词推荐、自适应多行输入、`Enter` 发送 / `Shift+Enter` 换行及生成中停止控制。

## 完整 AI Composer 模式

```vue preview
<template>
  <div style="max-width: 720px;">
    <WPromptInput
      v-model="prompt"
      v-model:attachments="attachments"
      v-model:model="model"
      v-model:web-search="webSearch"
      v-model:deep-think="deepThink"
      :loading="loading"
      allow-attachments
      allow-web-search
      allow-deep-think
      :models="models"
      :suggestions="['总结本周运营数据', '生成小红书爆款标题', '优化 Table 虚拟滚动性能']"
      @submit="onSubmit"
      @stop="loading = false"
    >
      <template #header>
        <span>当前上下文：<strong>w-design-vue v5.0 组件库工作区</strong></span>
      </template>
    </WPromptInput>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { WMessage, WPromptInput } from 'w-design-vue'

const prompt = ref('')
const loading = ref(false)
const model = ref('w-ai-pro')
const webSearch = ref(true)
const deepThink = ref(false)
const attachments = ref([
  { id: 'demo-1', name: 'components-audit.md', type: 'text/markdown' }
])

const models = [
  { value: 'w-ai-pro', label: 'W-AI Pro', badge: '推荐' },
  { value: 'w-ai-fast', label: 'W-AI Flash' },
  { value: 'w-ai-reason', label: 'W-AI Reasoner' }
]

const onSubmit = (text: string) => {
  loading.value = true
  WMessage.info(`已通过 ${model.value} 发送：${text || '[仅附件]'}`)
  setTimeout(() => {
    loading.value = false
    prompt.value = ''
  }, 1200)
}
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `modelValue` (`v-model`) | 输入内容 | `string` | `''` |
| `placeholder` | 占位文案 | `string` | `'输入你的问题或指令，支持拖拽文件，Enter 发送...'` |
| `maxlength` | 最大字数限制 | `number` | `4000` |
| `rows` | 初始行数 | `number` | `2` |
| `maxRows` | 自适应增高的最大行数 | `number` | `8` |
| `suggestions` | 快捷提示词胶囊列表 | `string[]` | `[]` |
| `attachments` (`v-model:attachments`) | 已附加文件列表 | `PromptAttachment[]` | `[]` |
| `allowAttachments` | 是否启用附件上传、拖拽与粘贴文件 | `boolean` | `false` |
| `accept` | 文件选择器的 `accept` 类型 | `string` | `'image/*,.pdf,.txt,.md,.csv,.json'` |
| `models` | 可选 AI 模型列表 | `PromptModelOption[]` | `[]` |
| `model` (`v-model:model`) | 当前选中模型值 | `string` | `''` |
| `allowWebSearch` | 是否显示联网搜索切换按钮 | `boolean` | `false` |
| `webSearch` (`v-model:web-search`) | 联网搜索开关状态 | `boolean` | `false` |
| `allowDeepThink` | 是否显示深度思考切换按钮 | `boolean` | `false` |
| `deepThink` (`v-model:deep-think`) | 深度思考开关状态 | `boolean` | `false` |
| `showCount` | 是否显示字数统计 | `boolean` | `true` |
| `loading` | 是否处于生成中（显示停止按钮） | `boolean` | `false` |
| `disabled` | 是否禁用 | `boolean` | `false` |
| `glass` | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `true` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| `submit` | 提交指令时触发 | `(text: string, meta?: PromptSubmitMeta)` |
| `stop` | 点击停止生成按钮时触发 | `-` |
| `attach` | 新增附件时触发 | `(files: PromptAttachment[])` |
| `removeAttachment` | 移除附件时触发 | `(item: PromptAttachment)` |

### Slots

| 插槽名 | 说明 |
|---|---|
| `header` | 输入框顶部上下文区域 |
| `toolbar` | 底部左侧工具栏扩展区 |
| `toolbar-right` | 底部右侧发送按钮前扩展区 |
