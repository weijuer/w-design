# KpiCard 指标卡片 (Pro)

企业级数据指标卡片，集成核心数值、涨跌趋势胶囊、`WSparkline` 迷你趋势图与 Liquid Glass 质感。

## 基础用法

```vue preview
<script setup lang="ts">
import { WKpiCard } from 'w-design-vue'
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
    <WKpiCard
      title="月度活跃用户 (MAU)"
      value="128,450"
      delta="+14.2%"
      trend="up"
      icon="appstore"
      :sparkline-data="[32, 45, 41, 68, 74, 92, 108]"
      description="较上月新增 16,020 名活跃用户"
    />
    <WKpiCard
      title="月度经常性收入 (MRR)"
      prefix="¥"
      value="386,200"
      delta="-2.1%"
      trend="down"
      icon="wallet"
      :sparkline-data="[95, 90, 88, 84, 86, 81]"
      description="受季节性促销折扣影响"
    />
  </div>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `title` | 指标标题 | `string` | `''` |
| `value` | 核心数值 | `string \| number` | `''` |
| `prefix` | 数值前缀 | `string` | `''` |
| `suffix` | 数值后缀 | `string` | `''` |
| `delta` | 涨跌幅度文案 | `string` | `''` |
| `trend` | 趋势方向 | `'up' \| 'down' \| 'neutral'` | `'neutral'` |
| `icon` | 右上角图标名称 | `string` | `''` |
| `sparklineData` | 迷你趋势图数据数组 | `number[]` | `[]` |
| `description` | 底部补充说明 | `string` | `''` |
| `glass` | 是否启用 Liquid Glass 质感 | `boolean` | `true` |
