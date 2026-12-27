# ActivityFeed 动态时间流 (Pro)

面向团队协作、系统审计日志与运营工作台的活动流卡片，支持语义化状态头像、操作对象高亮、空状态与 Liquid Glass 质感。

## 基础用法

```vue preview
<template>
  <div style="max-width: 560px;">
    <w-activity-feed title="团队操作审计" glass :items="items">
      <template #extra>
        <w-button size="small" variant="ghost">查看全部</w-button>
      </template>
    </w-activity-feed>
  </div>
</template>

<script setup lang="ts">
import { WActivityFeed, WButton } from 'w-design-vue'

const items = [
  {
    id: '1',
    user: 'Alice',
    action: '发布了新版本',
    target: 'w-design-vue v5.0.0',
    time: '3 分钟前',
    type: 'success' as const
  },
  {
    id: '2',
    user: 'Bob',
    action: '更新了安全策略',
    target: 'SSO 登录白名单',
    time: '25 分钟前',
    type: 'info' as const
  },
  {
    id: '3',
    user: 'Carol',
    action: '触发了配额告警',
    target: 'AI Token 用量达 92%',
    time: '1 小时前',
    type: 'warning' as const
  }
]
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| title | 卡片标题 | `string` | `'最近动态'` |
| items | 动态条目列表 | `ActivityItem[]` | `[]` |
| emptyText | 无数据时的占位文案 | `string` | `'暂无动态记录'` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### Slots

| 插槽名 | 说明 |
|---|---|
| extra | 卡片右上角扩展操作区 |
