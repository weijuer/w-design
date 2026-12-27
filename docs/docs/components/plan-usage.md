# PlanUsage 套餐配额卡 (Pro)

面向 SaaS 计费中心与资源控制台的配额用量卡片，支持多资源进度条、高水位自动变色（>= 80% 警告、>= 95% 异常）、升级按钮与 Liquid Glass 质感。

## 基础用法

```vue preview
<template>
  <div style="max-width: 560px;">
    <w-plan-usage
      glass
      plan-name="Pro 团队版"
      badge="自动续费"
      cycle-text="当前计费周期：2026-12-01 至 2026-12-31"
      :meters="meters"
      @upgrade="onUpgrade"
    />
  </div>
</template>

<script setup lang="ts">
import { WMessage, WPlanUsage } from 'w-design-vue'

const meters = [
  { key: 'seats', label: '团队成员席位', used: 8, limit: 20, unit: '人' },
  { key: 'tokens', label: 'AI 推理额度', used: 86, limit: 100, unit: '万' },
  { key: 'storage', label: '对象存储空间', used: 97, limit: 100, unit: 'GB' }
]

const onUpgrade = () => {
  WMessage.info('正在打开套餐升级弹窗...')
}
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| planName | 当前套餐名称 | `string` | `'Pro 团队版'` |
| badge | 套餐状态徽章 | `string` | `'使用中'` |
| cycleText | 计费周期说明 | `string` | `''` |
| meters | 配额用量列表 | `UsageMeter[]` | `[]` |
| upgradeText | 升级按钮文案 | `string` | `'升级套餐'` |
| showUpgrade | 是否显示升级按钮 | `boolean` | `true` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| upgrade | 点击升级按钮时触发 | `-` |
