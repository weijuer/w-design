# Steps 步骤条

引导用户按照流程完成任务的导航条，支持水平/垂直方向、状态定制与动态步进。

## 基础用法与动态步进

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSteps, WStep, WButton } from 'w-design-vue'

const active = ref(1)
const prev = () => {
  active.value = Math.max(0, active.value - 1)
}
const next = () => {
  active.value = active.value >= 3 ? 0 : active.value + 1
}
</script>

<template>
  <div class="demo-col">
    <WSteps :active="active">
      <WStep title="填写信息" description="录入基础资料" />
      <WStep title="确认订单" description="核对商品与金额" />
      <WStep title="完成支付" description="等待系统回调" />
    </WSteps>
    <div class="demo-actions">
      <WButton size="small" :disabled="active <= 0" @click="prev">上一步</WButton>
      <WButton type="primary" size="small" @click="next">
        {{ active >= 3 ? '重置' : '下一步' }}
      </WButton>
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-actions {
  display: flex;
  gap: 8px;
}
</style>
```

## 垂直方向与状态定制

```vue preview
<script setup lang="ts">
import { WSteps, WStep } from 'w-design-vue'
</script>

<template>
  <WSteps :active="2" direction="vertical">
    <WStep title="提交申请" description="2026-12-01 10:00 已提交" />
    <WStep title="部门审批" description="2026-12-01 14:30 已通过" />
    <WStep title="异常拦截" description="余额校验未通过" status="error" />
    <WStep title="完成归档" description="等待前置步骤完成" />
  </WSteps>
</template>
```

## Props

### WSteps Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| active | `number` | `0` | 当前激活步骤索引（从 0 开始） |
| direction | `'horizontal' \| 'vertical'` | `'horizontal'` | 步骤条方向 |
| finish-status | `'wait' \| 'process' \| 'finish' \| 'error'` | `'finish'` | 已完成步骤的状态 |
| process-status | `'wait' \| 'process' \| 'finish' \| 'error'` | `'process'` | 当前进行中步骤的状态 |

### WStep Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | `string` | `''` | 步骤标题 |
| description | `string` | `''` | 步骤描述 |
| icon | `string` | `''` | 自定义图标名称 |
| status | `'wait' \| 'process' \| 'finish' \| 'error' \| ''` | `''` | 单独覆盖当前步骤状态 |

## Slots

| 名称 | 说明 |
|------|------|
| icon | 自定义步骤图标 |
| title | 自定义标题 |
| description | 自定义描述 |
