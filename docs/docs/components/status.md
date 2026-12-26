# Status 状态指示器

用于展示运行状态、在线状态、任务健康度或实时同步脉冲提示。

## 基础用法

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WStatus } from 'w-design-vue'
</script>
<template>
  <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: center;">
    <w-status type="success" label="实时同步中" pulse />
    <w-status type="primary" label="AI 生成中" pulse />
    <w-status type="warning" label="授权即将到期" />
    <w-status type="danger" label="发布失败" />
    <w-status type="info" label="等待审核" />
    <w-status type="default" label="已下线" />
  </div>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| type | 语义状态色 | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` |
| label | 状态文本 | `string` | — |
| pulse | 是否开启脉冲动效 | `boolean` | `false` |
| size | 圆点尺寸 | `'small' \| 'default' \| 'large'` | `'default'` |
