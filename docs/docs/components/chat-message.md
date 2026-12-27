# ChatMessage AI 对话消息 (Pro)

面向大模型对话与智能 Copilot 的专业消息卡片，支持模型标识、可折叠深度思考过程（Chain-of-Thought）、参考来源引用胶囊、流式生成态及复制/重新生成/赞踩反馈操作栏。

## 完整对话示例

```vue preview
<template>
  <div style="display: flex; flex-direction: column; gap: 14px; max-width: 720px;">
    <w-chat-message
      role="user"
      name="Alex"
      time="14:30"
      content="帮我分析本周用户留存下滑原因，并给出优化建议。"
    />
    <w-chat-message
      role="assistant"
      name="W-Copilot"
      model="W-AI Pro"
      time="14:30"
      glass
      reasoning="1. 检索近 7 天 DAU 与次日留存率；2. 对比新老用户首屏耗时；3. 定位注册引导第 2 步流失率上升 6.4%。"
      content="本周次日留存小幅下降 2.3%，主要集中在移动端首次引导页加载耗时偏高。建议开启骨架屏预渲染，并精简注册表单字段。"
      :sources="[
        { title: '留存分析周报 #42', url: '#' },
        { title: '前端性能监控大盘', url: '#' }
      ]"
      @copy="onCopy"
      @regenerate="onRegenerate"
      @feedback="onFeedback"
    />
    <w-chat-message
      role="assistant"
      name="W-Copilot"
      model="W-AI Pro"
      loading
    />
  </div>
</template>

<script setup lang="ts">
import { WChatMessage, WMessage } from 'w-design-vue'

const onCopy = () => {
  WMessage.success('已复制回答内容')
}

const onRegenerate = () => {
  WMessage.info('正在重新生成回答...')
}

const onFeedback = (type: 'like' | 'dislike') => {
  WMessage.info(type === 'like' ? '感谢你的点赞反馈' : '已记录你的改进建议')
}
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| role | 消息角色 | `'user' \| 'assistant' \| 'system'` | `'assistant'` |
| name | 发送者名称 | `string` | `''` |
| avatar | 自定义头像地址 | `string` | `''` |
| model | AI 模型标识徽章 | `string` | `''` |
| content | 消息文本内容 | `string` | `''` |
| time | 时间戳 | `string` | `''` |
| reasoning | 可折叠思考过程文本 | `string` | `''` |
| reasoningTitle | 思考过程折叠标题 | `string` | `'深度思考过程'` |
| defaultReasoningOpen | 是否默认展开思考过程 | `boolean` | `false` |
| sources | 参考来源列表 | `ChatSource[]` | `[]` |
| loading | 是否处于流式生成加载态 | `boolean` | `false` |
| showActions | 是否显示底部操作栏 | `boolean` | `true` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| copy | 点击复制按钮时触发 | `(content: string)` |
| regenerate | 点击重新生成按钮时触发 | `-` |
| feedback | 点击赞或踩按钮时触发 | `(type: 'like' \| 'dislike')` |
