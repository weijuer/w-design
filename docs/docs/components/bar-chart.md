# BarChart 柱状图 (Charts)

基于纯 SVG 与设计令牌构建的响应式柱状图组件，零第三方图表库依赖，支持 SSR 渲染、明暗主题自动适配、悬浮数值提示、点击选中事件与 Liquid Glass 质感。

## 基础用法与交互

```vue preview
<template>
  <div style="max-width: 680px;">
    <w-bar-chart
      glass
      title="各渠道本周新增曝光量"
      unit=" 万"
      :data="chartData"
      @select="onSelect"
    />
  </div>
</template>

<script setup lang="ts">
import { WBarChart, WMessage } from 'w-design-vue'

const chartData = [
  { label: '小红书', value: 186 },
  { label: '抖音', value: 245 },
  { label: '视频号', value: 162 },
  { label: '公众号', value: 128 },
  { label: 'B站', value: 94 },
  { label: '知乎', value: 76 }
]

const onSelect = (item: { label: string; value: number }) => {
  WMessage.info(`选中 ${item.label}：${item.value} 万`)
}
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| title | 图表标题 | `string` | `''` |
| data | 数据项数组 | `BarChartDatum[]` | `[]` |
| height | 图表画布高度（px） | `number` | `240` |
| unit | 悬浮提示单位后缀 | `string` | `''` |
| showGrid | 是否显示背景网格线 | `boolean` | `true` |
| showValues | 是否在柱条上方显示数值 | `boolean` | `true` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| select | 点击柱条时触发 | `(item: BarChartDatum, index: number)` |
