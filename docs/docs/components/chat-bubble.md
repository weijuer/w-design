# ChatBubble AI 对话气泡 (Pro)

面向 AI Copilot 与智能客服场景的多角色消息气泡组件，支持 `user`、`assistant`、`system` 三种角色样式、时间戳、加载动画与 Liquid Glass 质感。

## 对话流示例

```vue preview
<template>
  <div style="display: flex; flex-direction: column; gap: 16px; max-width: 680px;">
    <w-chat-bubble
      role="system"
      content="已接入 W-Design Pro 知识库上下文（v5.0）"
    />
    <w-chat-bubble
      role="user"
      name="Alex"
      time="10:24"
      content="帮我梳理一下组件库打包产物和文档同步流程。"
    />
    <w-chat-bubble
      role="assistant"
      name="W-Copilot"
      time="10:24"
      glass
      content="构建流程分三步：1) 执行 packages/design-vue 的 ES/CJS/UMD 构建；2) 同步 dist 至 docs/.vitepress/public/lib；3) 运行 vitepress build 验证文档渲染。"
    >
      <template #actions>
        <w-button size="small" variant="ghost">复制</w-button>
        <w-button size="small" variant="ghost">重新生成</w-button>
      </template>
    </w-chat-bubble>
    <w-chat-bubble
      role="assistant"
      name="W-Copilot"
      loading
    />
  </div>
</template>

<script setup lang="ts">
import { WButton, WChatBubble } from 'w-design-vue'
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| role | 消息角色 | `'user' \| 'assistant' \| 'system'` | `'assistant'` |
| name | 发送者名称 | `string` | `''` |
| avatar | 自定义头像文字或缩写 | `string` | `''` |
| content | 消息文本内容 | `string` | `''` |
| time | 时间戳文案 | `string` | `''` |
| loading | 是否显示思考中加载动画 | `boolean` | `false` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### Slots

| 插槽名 | 说明 |
|---|---|
| default | 自定义气泡正文内容 |
| actions | 气泡底部操作栏（如复制、点赞、重试） |
