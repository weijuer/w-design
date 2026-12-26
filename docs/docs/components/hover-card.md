# HoverCard 悬停卡片

参考 shadcn/ui HoverCard 设计，悬停或聚焦触发元素时以平滑缩放过渡弹出富文本预览卡片，常用于账号主页预览、链接摘要与团队成员名片。

## 基础用法

```vue preview
<script setup lang="ts">
import { WHoverCard, WUser, WChip } from 'w-design-vue'
</script>
<template>
  <div style="padding: 24px 0; display: flex; justify-content: center;">
    <w-hover-card width="300px">
      <template #trigger>
        <w-user name="Luna" description="@product_luna · 小红书主理人" />
      </template>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>产品经理Luna</strong>
          <w-chip type="danger" size="small" flat>小红书 28.6w 粉</w-chip>
        </div>
        <p style="margin: 0; font-size: 13px; color: var(--w-text-secondary);">
          专注 AI 效率工作流、一人公司实战与高转化图文拆解，近 30 日爆款率 38%。
        </p>
      </div>
    </w-hover-card>
  </div>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| placement | 弹出方向 | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` |
| openDelay | 悬停展开延迟（ms） | `number` | `180` |
| closeDelay | 移出收起延迟（ms） | `number` | `140` |
| width | 卡片宽度 | `string \| number` | `'280px'` |

## Slots

| 插槽名 | 说明 |
|---|---|
| trigger | 触发悬停卡片的目标元素 |
| default | 卡片内部预览内容 |
