# Result 结果

用于对用户的操作结果或者异常状态做反馈。

## 基础用法与状态切换

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WResult, WButton } from 'w-design-vue'

const status = ref<'success' | 'info' | 'warning' | 'error' | '404' | '403' | '500'>('success')
const titleMap = {
  success: '提交成功',
  info: '系统提示',
  warning: '操作预警',
  error: '提交失败',
  '404': '404 页面不存在',
  '403': '403 暂无权限',
  '500': '500 服务异常'
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-tabs">
      <WButton
        v-for="item in ['success', 'info', 'warning', 'error', '404', '403', '500'] as const"
        :key="item"
        size="small"
        :type="status === item ? 'primary' : 'default'"
        @click="status = item"
      >
        {{ item }}
      </WButton>
    </div>
    <WResult
      :status="status"
      :title="titleMap[status]"
      sub-title="请根据当前状态指引继续下一步操作，或返回首页。"
    >
      <template #extra>
        <WButton type="primary" size="small">返回控制台</WButton>
        <WButton size="small">查看详情</WButton>
      </template>
    </WResult>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| status | `'success' \| 'warning' \| 'info' \| 'error' \| '404' \| '403' \| '500'` | `'info'` | 结果状态类型 |
| title | `string` | `''` | 主标题 |
| sub-title | `string` | `''` | 副标题说明 |

## Slots

| 名称 | 说明 |
|------|------|
| icon | 自定义状态图标 |
| title | 自定义主标题 |
| subTitle | 自定义副标题 |
| extra | 底部操作按钮区 |
